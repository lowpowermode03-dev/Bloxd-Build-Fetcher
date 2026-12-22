# Changed — Bundle Modifications Report (Part 123 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `123 / 139` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 122](part-122.md) · [Part 124 →](part-124.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1414 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1662` → after: `L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1621) · [Before (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1662)

```diff
-         return null !== (mk = jG(this.lastLookHeadings, kk, this.hM.getEntityLookHeading(kk))) && void 0 !== mk ? mk : this.heading(kk)
+         return null !== (LF = Hy(this.lastLookHeadings, FF, this.zr.getEntityLookHeading(FF))) && void 0 !== LF ? LF : this.heading(FF)
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1667` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1626) · [Before (L1667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1667)

```diff
-         return Qk && qm(Qk, 3) ? (hk || (hk = [0, 0, 0], Gk.set(kk, hk)), hk[0] = Qk[0], hk[1] = Qk[1], hk[2] = Qk[2], hk) : hk || (kk === this.hM.localPlayerId ? null : this.resolve(this.hM.localPlayerId, mk, Gk))
+         return EF && QL(EF, 3) ? (VF || (VF = [0, 0, 0], yF.set(FF, VF)), VF[0] = EF[0], VF[1] = EF[1], VF[2] = EF[2], VF) : VF || (FF === this.zr.localPlayerId ? null : this.resolve(this.zr.localPlayerId, LF, yF))
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1683` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1642) · [Before (L1683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1683)

```diff
-           Hk = xk < 0 || ck <= xk ? ck : ck + (xk - ck) * Math.exp(-Qk / 150);
+           pF = ZF < 0 || UF <= ZF ? UF : UF + (ZF - UF) * Math.exp(-EF / 150);
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1689` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1648) · [Before (L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1689)

```diff
-       Hmk(kk) {
+       KLF(FF) {
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1718` → after: `L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1677) · [Before (L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1718)

```diff
-       if (mk) return void(0, bk.m)(mk, hk);
+       if (LF) return void(0, hF.n)(LF, VF);
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1720` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1679) · [Before (L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1720)

```diff
-       ck && (0, bk.q)(kk, ck, hk)
+       UF && (0, hF.p)(FF, UF, VF)
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1724` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1683) · [Before (L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1724)

```diff
-         this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.base = UG(Qk)
+         this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.base = Jy(EF)
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1729` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1688) · [Before (L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1729)

```diff
-         lm(hk.position, Gk.position), lG(hk.position, hk.lookDirection, null !== (Qk = hk.lookAt) && void 0 !== Qk ? Qk : this.hM.localPlayerId, this.targets, this.base), mk.apply(this.base, Gk), Gk.fov = zm(hk, this.hM)
+         bL(VF.position, yF.position), ey(VF.position, VF.lookDirection, null !== (EF = VF.lookAt) && void 0 !== EF ? EF : this.zr.localPlayerId, this.targets, this.base), LF.apply(this.base, yF), yF.fov = SL(VF, this.zr)
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1740` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1699) · [Before (L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1740)

```diff
-         this.settings = kk, this.hM = mk, this.targets = Gk, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.qD = [0, 0, 0], this.started = !1, this.pull = new XG, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = FF, this.zr = LF, this.targets = yF, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.eD = [0, 0, 0], this.started = !1, this.pull = new Cy, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1748` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1707) · [Before (L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1748)

```diff
-           Hk = null !== (hk = xk.target) && void 0 !== hk ? hk : this.hM.localPlayerId,
+           pF = null !== (VF = ZF.target) && void 0 !== VF ? VF : this.zr.localPlayerId,
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1755-L1757` → after: `L1714-L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1714-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1714-L1716) · [Before (L1755-L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1755-L1757)

```diff
-         Jk && (jk = this.foundFeet && mG(this.lastFeet, Jk) > 32 + .1 * kk, lm(Jk, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Mk = dk ? this.targets.aimPoint(Hk) : null) && void 0 !== Mk ? Mk : Jk, Hk), Zk || this.drag.orbit(this.goal, null !== (nk = this.targe … [truncated]
-         const ek = null !== (ck = xk.smoothMs) && void 0 !== ck ? ck : 0;
-         !this.started || ek < 1 || jk ? (lm(this.goal, this.smoothed), this.qD.fill(0), this.started = !0) : Am(this.smoothed, this.qD, this.goal, ek, kk), jk && this.pull.reset(), lm(this.smoothed, Gk.position);
+         uF && (rF = this.foundFeet && dL(this.lastFeet, uF) > 32 + .1 * FF, bL(uF, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (AF = HF ? this.targets.aimPoint(pF) : null) && void 0 !== AF ? AF : uF, pF), NF || this.drag.orbit(this.goal, null !== (CF = this.targe … [truncated]
+         const JF = null !== (UF = ZF.smoothMs) && void 0 !== UF ? UF : 0;
+         !this.started || JF < 1 || rF ? (bL(this.goal, this.smoothed), this.eD.fill(0), this.started = !0) : lL(this.smoothed, this.eD, this.goal, JF, FF), rF && this.pull.reset(), bL(this.smoothed, yF.position);
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1769` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1728) · [Before (L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1769)

```diff
-             hk = (0, bk.u)(this.eyeHeading + (0, bk.y)(this.eyeHeading, mk) * Qk),
+             VF = (0, hF.q)(this.eyeHeading + (0, hF.t)(this.eyeHeading, LF) * EF),
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1771-L1772` → after: `L1730-L1731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1730-L1731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1730-L1731) · [Before (L1771-L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1771-L1772)

```diff
-             xk = Hk !== this.hM.localPlayerId && Number.isFinite(hk) && Number.isFinite(ck) && !jk;
-           this.eyeHeading = xk ? hk : (0, bk.u)(mk), this.eyePitch = xk ? ck : Gk, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             ZF = pF !== this.zr.localPlayerId && Number.isFinite(VF) && Number.isFinite(UF) && !rF;
+           this.eyeHeading = ZF ? VF : (0, hF.q)(LF), this.eyePitch = ZF ? UF : yF, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1775` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1734) · [Before (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1775)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, lG(Uk, xk.lookDirection, null !== (gk = xk.lookAt) && void 0 !== gk ? gk : Hk, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, ey(eF, ZF.lookDirection, null !== (bF = ZF.lookAt) && void 0 !== bF ? bF : pF, this.targets, this.base)
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1777` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1736) · [Before (L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1777)

```diff
-         mk.apply(Zk && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Gk), Gk.fov = zm(xk, this.hM)
+         LF.apply(NF && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, yF), yF.fov = SL(ZF, this.zr)
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1780` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1739) · [Before (L1780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1780)

```diff
-         kk instanceof qG && Vk(kk.settings.target, this.settings.target) && ((0, bk.l)(kk.base, this.base), lm(kk.goal, this.goal), lm(kk.lastFeet, this.lastFeet), this.foundFeet = kk.foundFeet, lm(kk.smoothed, this.smoothed), lm(kk.qD, this.qD), this.started = kk.started, this.e … [truncated]
+         FF instanceof vy && SF(FF.settings.target, this.settings.target) && ((0, hF.l)(FF.base, this.base), bL(FF.goal, this.goal), bL(FF.lastFeet, this.lastFeet), this.foundFeet = FF.foundFeet, bL(FF.smoothed, this.smoothed), bL(FF.eD, this.eD), this.started = FF.started, this.e … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1783` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1742) · [Before (L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1783)

```diff
-         gG(this.base, kk), this.qD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         Gy(this.base, FF), this.eD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1795` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1754) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1795)

```diff
-         }(this.hM, Qk, xk, ck), ck, xk, mk);
+         }(this.zr, EF, ZF, UF), UF, ZF, LF);
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1816` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1775) · [Before (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1816)

```diff
-         this.settings = kk, this.hM = mk, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = kk.keyframes.length > 0 ? new ZG(kk.keyframes, null === (hk = kk.smooth) || void 0 === hk || hk, null !== (ck = kk.loop) && void 0  … [truncated]
+         this.settings = FF, this.zr = LF, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = FF.keyframes.length > 0 ? new uy(FF.keyframes, null === (VF = FF.smooth) || void 0 === VF || VF, null !== (UF = FF.loop) && void 0  … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1825` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1784) · [Before (L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825)

```diff
-         const Qk = zm(this.settings, this.hM);
+         const EF = SL(this.settings, this.zr);
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1844` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1803) · [Before (L1844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1844)

```diff
-         this.settings = kk, this.hM = mk, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = FF, this.zr = LF, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1857` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1816) · [Before (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1857)

```diff
-         }), this.look = new Fm(kk.playerLook), this.targets = null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.targets) && void 0 !== Qk ? Qk : new MG(mk);
+         }), this.look = new jL(FF.playerLook), this.targets = null !== (EF = null === yF || void 0 === yF ? void 0 : yF.targets) && void 0 !== EF ? EF : new Ny(LF);
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1878` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1837) · [Before (L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1878)

```diff
-         return this.look.update(kk, mk), this.mode.update(kk, this.look, this.pose, mk), Cm(this.pose) ? pm(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(FF, LF), this.mode.update(FF, this.look, this.pose, LF), ML(this.pose) ? vL(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1887` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1846) · [Before (L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1887)

```diff
-         this.hM = kk, this.settings = {
+         this.zr = FF, this.settings = {
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1923` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1882) · [Before (L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1923)

```diff
-             playerFacing: (hk = kk.playerFacing, Rm.includes(hk) ? hk : void 0),
+             playerFacing: (VF = FF.playerFacing, aL.includes(VF) ? VF : void 0),
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1934` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1934)

```diff
-                 ...kk, ...Qk, target: "string" === typeof kk.target ? kk.target : void 0, anchor: (xk = kk.anchor, Pm.includes(xk) ? xk : void 0), lookAt: Tm(kk.lookAt), offset: (ck = kk.offset, Array.isArray(ck) ? [Lm(ck[0], -Fk, Fk, 0), Lm(ck[1], -Fk, Fk, 0), Lm(ck[2], -Fk, Fk, … [truncated]
+                 ...FF, ...EF, target: "string" === typeof FF.target ? FF.target : void 0, anchor: (ZF = FF.anchor, RL.includes(ZF) ? ZF : void 0), lookAt: tL(FF.lookAt), offset: (UF = FF.offset, Array.isArray(UF) ? [qL(UF[0], -YF, YF, 0), qL(UF[1], -YF, YF, 0), qL(UF[2], -YF, YF, … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1952` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1911) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1952)

```diff
-           shot: "default" === mk.mode ? null : new RG(mk, this.hM, null)
+           shot: "default" === LF.mode ? null : new wy(LF, this.zr, null)
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1963` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1922) · [Before (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1963)

```diff
-           xk = pm(this.hasOutput ? this.output : this.hM.getDefaultPose(), {
+           ZF = vL(this.hasOutput ? this.output : this.zr.getDefaultPose(), {
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1969-L1970` → after: `L1928-L1929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1928-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1928-L1929) · [Before (L1969-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1969-L1970)

```diff
-         if (this.shot = "default" === kk.mode ? null : new RG(kk, this.hM, mk ? null : this.shot), hk) return;
-         const Hk = mk || !this.shot && !this.hasOutput ? 0 : null !== (Gk = kk.blendInMs) && void 0 !== Gk ? Gk : 0;
+         if (this.shot = "default" === FF.mode ? null : new wy(FF, this.zr, LF ? null : this.shot), VF) return;
+         const pF = LF || !this.shot && !this.hasOutput ? 0 : null !== (yF = FF.blendInMs) && void 0 !== yF ? yF : 0;
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1972` → after: `L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1931) · [Before (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1972)

```diff
-         const Jk = (0, em.v)(null !== (Qk = kk.blendEasing) && void 0 !== Qk ? Qk : "easeInOut");
+         const uF = (0, CL.r)(null !== (EF = FF.blendEasing) && void 0 !== EF ? EF : "easeInOut");
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1995` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1954) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1995)

```diff
-         const Gk = Number.isFinite(kk) && kk > 0 ? kk : 0;
+         const yF = Number.isFinite(FF) && FF > 0 ? FF : 0;
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2009` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1968) · [Before (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2009)

```diff
-         const hk = this.shot ? this.shot.update(Gk, mk) : this.hM.getDefaultPose();
+         const VF = this.shot ? this.shot.update(yF, LF) : this.zr.getDefaultPose();
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2015` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1974) · [Before (L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2015)

```diff
-         if (ck.headingDelta = Number.isFinite(ck.headingDelta) ? (0, bk.A)(ck.headingDelta, hk.heading - ck.from.heading) : (0, bk.y)(ck.from.heading, hk.heading), function(kk, mk, Gk, Qk, hk) {
+         if (UF.headingDelta = Number.isFinite(UF.headingDelta) ? (0, hF.u)(UF.headingDelta, VF.heading - UF.from.heading) : (0, hF.t)(UF.from.heading, VF.heading), function(FF, LF, yF, EF, VF) {
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2017-L2018` → after: `L1976-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1976-L1977) · [Before (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2017-L2018)

```diff
-             hk.heading = (0, bk.u)(kk.heading + Gk * Qk), hk.pitch = kk.pitch + (mk.pitch - kk.pitch) * Qk, hk.fov = kk.fov + (mk.fov - kk.fov) * Qk
-           }(ck.from, hk, ck.headingDelta, (0, em.s)(xk, ck.easing), this.mixed), xk >= 1) {
+             VF.heading = (0, hF.q)(FF.heading + yF * EF), VF.pitch = FF.pitch + (LF.pitch - FF.pitch) * EF, VF.fov = FF.fov + (LF.fov - FF.fov) * EF
+           }(UF.from, VF, UF.headingDelta, (0, CL.n)(ZF, UF.easing), this.mixed), ZF >= 1) {
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2031-L2032` → after: `L1990-L1991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1990-L1991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1990-L1991) · [Before (L2031-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031-L2032)

```diff
-         Cm(kk) ? pm(kk, mk) : this.hasOutput || pm(this.hM.getDefaultPose(), mk), mk.pitch = (0, bk.i)(mk.pitch);
-         const Gk = this.hM.getDefaultFov(),
+         ML(FF) ? vL(FF, LF) : this.hasOutput || vL(this.zr.getDefaultPose(), LF), LF.pitch = (0, hF.k)(LF.pitch);
+         const yF = this.zr.getDefaultFov(),
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2039-L2041` → after: `L1998-L2000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1998-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1998-L2000) · [Before (L2039-L2041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2039-L2041)

```diff
-     var iG = Gk(44004),
-       IG = Gk(4216),
-       TG = Gk(439);
+     var qy = yF(44086),
+       gy = yF(4200),
+       fy = yF(430);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2045` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2004) · [Before (L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2045)

```diff
-         case TG.s.next:
+         case fy.q.next:
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2047` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2006) · [Before (L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2047)

```diff
-         case TG.s.previous:
+         case fy.q.previous:
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2049` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2008) · [Before (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049)

```diff
-         case TG.s.view:
+         case fy.q.view:
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2061` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2020) · [Before (L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2061)

```diff
-         return null !== (kk = null === (mk = this.predicted) || void 0 === mk ? void 0 : mk.settings) && void 0 !== kk ? kk : null
+         return null !== (FF = null === (LF = this.predicted) || void 0 === LF ? void 0 : LF.settings) && void 0 !== FF ? FF : null
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2066` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2066)

```diff
-         const Gk = "number" === typeof mk && Number.isInteger(mk) && mk >= 0 ? mk : void 0,
+         const yF = "number" === typeof LF && Number.isInteger(LF) && LF >= 0 ? LF : void 0,
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2068` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2027) · [Before (L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2068)

```diff
-         if (this.serverSeq = Gk, void 0 === Gk || void 0 !== Qk && Gk < Qk) return this.sent = null !== Gk && void 0 !== Gk ? Gk : 0, this.drop(), !0;
+         if (this.serverSeq = yF, void 0 === yF || void 0 !== EF && yF < EF) return this.sent = null !== yF && void 0 !== yF ? yF : 0, this.drop(), !0;
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2085` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2044) · [Before (L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2085)

```diff
-             const xk = (0, TG.Ac)(ck, Gk.target, hk);
+             const ZF = (0, fy.Fc)(UF, yF.target, VF);
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2089` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2048) · [Before (L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2089)

```diff
-             const [Jk, dk, Zk] = Hk, jk = ck.includes(Gk.target) ? Qk(Gk.target) : null, Mk = null !== jk && Math.hypot(jk[0] - Jk, jk[1] - dk, jk[2] - Zk) <= TG.t;
+             const [uF, HF, NF] = pF, rF = UF.includes(yF.target) ? EF(yF.target) : null, AF = null !== rF && Math.hypot(rF[0] - uF, rF[1] - HF, rF[2] - NF) <= fy.s;
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2093` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2052) · [Before (L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2093)

```diff
-               blendInMs: Mk ? TG.u : 0
+               blendInMs: AF ? fy.v : 0
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2095` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2054) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2095)

```diff
-           }(kk, mk, null !== (hk = null === (ck = this.predicted) || void 0 === ck ? void 0 : ck.settings) && void 0 !== hk ? hk : Gk, Qk);
+           }(FF, LF, null !== (VF = null === (UF = this.predicted) || void 0 === UF ? void 0 : UF.settings) && void 0 !== VF ? VF : yF, EF);
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2121` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2080) · [Before (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2121)

```diff
-       return (0 | mk) === mk ? mk : null
+       return (0 | LF) === LF ? LF : null
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2130` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2089) · [Before (L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2130)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.vc = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wU = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2133-L2135` → after: `L2092-L2094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2092-L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2092-L2094) · [Before (L2133-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2133-L2135)

```diff
-         this.defaultPoseRead = !1, this.vc = null;
-         const kk = this.api.queries.directorView() >= lk.Bb.BYTES ? this.api.scratchData(lk.Bb.BYTES, "the director's view") : null;
-         null !== kk && (this.defaultFov = (0, Kk.s)(lk.Bb.fov(kk, 0)), this.baseFov = (0, Kk.s)(lk.Bb.baseFov(kk, 0)), this.aspect = lk.Bb.aspect(kk, 0), this.bodyHeading = lk.Bb.bodyHeading(kk, 0))
+         this.defaultPoseRead = !1, this.wU = null;
+         const FF = this.api.queries.directorView() >= vF.sb.BYTES ? this.api.scratchData(vF.sb.BYTES, "the director's view") : null;
+         null !== FF && (this.defaultFov = (0, mF.t)(vF.sb.fov(FF, 0)), this.baseFov = (0, mF.t)(vF.sb.baseFov(FF, 0)), this.aspect = vF.sb.aspect(FF, 0), this.bodyHeading = vF.sb.bodyHeading(FF, 0))
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2144` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2103) · [Before (L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2144)

```diff
-         const kk = lk.r.localId(this.api.apiView, 0);
+         const FF = vF.v.localId(this.api.apiView, 0);
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2156-L2157` → after: `L2115-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2115-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2115-L2116) · [Before (L2156-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2156-L2157)

```diff
-         const Gk = lk.r.localId(this.api.apiView, 0);
-         return mk === Gk && Gk !== lk._c ? this.viewHeading : this.readEntity(kk) ? this.entityHeading : null
+         const yF = vF.v.localId(this.api.apiView, 0);
+         return LF === yF && yF !== vF.Wc ? this.viewHeading : this.readEntity(FF) ? this.entityHeading : null
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2167` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2126) · [Before (L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2167)

```diff
-         return Qk < Gk - 1e-6 ? Qk : null
+         return EF < yF - 1e-6 ? EF : null
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2174` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2133) · [Before (L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2174)

```diff
-         const mk = this.api.queries.directorDefaultPose() >= lk.tb.BYTES ? this.api.scratchData(lk.tb.BYTES, "the director's default pose") : null;
+         const LF = this.api.queries.directorDefaultPose() >= vF.jb.BYTES ? this.api.scratchData(vF.jb.BYTES, "the director's default pose") : null;
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2176-L2177` → after: `L2135-L2136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2135-L2136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2135-L2136) · [Before (L2176-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2176-L2177)

```diff
-         for (let Gk = 0; Gk < 3; Gk++) kk.position[Gk] = lk.tb.eye(mk, 0, Gk);
-         return kk.heading = lk.tb.heading(mk, 0), kk.pitch = lk.tb.pitch(mk, 0), kk
+         for (let yF = 0; yF < 3; yF++) FF.position[yF] = vF.jb.eye(LF, 0, yF);
+         return FF.heading = vF.jb.heading(LF, 0), FF.pitch = vF.jb.pitch(LF, 0), FF
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2191-L2193` → after: `L2150-L2152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2150-L2152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2150-L2152) · [Before (L2191-L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191-L2193)

```diff
-         if (mk === this.vc) return this.entityLive;
-         this.vc = mk;
-         const Gk = this.api.queries.directorEntity(mk) >= lk.vb.BYTES ? this.api.scratchData(lk.vb.BYTES, "the director's entity") : null;
+         if (LF === this.wU) return this.entityLive;
+         this.wU = LF;
+         const yF = this.api.queries.directorEntity(LF) >= vF.mb.BYTES ? this.api.scratchData(vF.mb.BYTES, "the director's entity") : null;
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2195-L2197` → after: `L2154-L2156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2154-L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2154-L2156) · [Before (L2195-L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2195-L2197)

```diff
-         for (let ck = 0; ck < 3; ck++) this.entityFeet[ck] = lk.vb.feet(Gk, 0, ck), this.entityAim[ck] = this.entityFeet[ck];
-         this.entityAim[1] += lk.vb.eyeHeight(Gk, 0), this.entityHeading = lk.vb.heading(Gk, 0);
-         const Qk = lk.vb.pitch(Gk, 0);
+         for (let UF = 0; UF < 3; UF++) this.entityFeet[UF] = vF.mb.feet(yF, 0, UF), this.entityAim[UF] = this.entityFeet[UF];
+         this.entityAim[1] += vF.mb.eyeHeight(yF, 0), this.entityHeading = vF.mb.heading(yF, 0);
+         const EF = vF.mb.pitch(yF, 0);
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2199` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2158) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2199)

```diff
-         const hk = lk.vb.lookHeading(Gk, 0);
+         const VF = vF.mb.lookHeading(yF, 0);
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2216-L2218` → after: `L2175-L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2175-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2175-L2177) · [Before (L2216-L2218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216-L2218)

```diff
-         this.options = kk, this.hM = void 0, this.director = void 0, this.latest = aG, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           mY: 0,
-           ZY: 0
+         this.options = FF, this.zr = void 0, this.director = void 0, this.latest = ny, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           rK: 0,
+           GK: 0
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2227` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2186) · [Before (L2227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2227)

```diff
-         }, this.lastAnswer = lk.qb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Gw = new Int32Array(3 * lk.Kd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * lk.Kd), this.switchPrediction = void 0, this.hM = new DG(kk.api … [truncated]
+         }, this.lastAnswer = vF.ib.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.mD = new Int32Array(3 * vF.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * vF.Id), this.switchPrediction = void 0, this.zr = new Py(FF.api … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2232` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191) · [Before (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2232)

```diff
-           mk = (0, iG.e)(kk)
+           LF = (0, qy.d)(FF)
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2237` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2196) · [Before (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2237)

```diff
-         const Gk = this.switchPrediction.click(kk, mk, this.latest, (kk => this.hM.getEntityPosition(kk)));
+         const yF = this.switchPrediction.click(FF, LF, this.latest, (FF => this.zr.getEntityPosition(FF)));
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2243` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2202) · [Before (L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2243)

```diff
-         const Jk = this.answeredPose && 0 === (Qk & lk.xb.Held);
+         const uF = this.answeredPose && 0 === (EF & vF.pb.Held);
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2249` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2208) · [Before (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2249)

```diff
-           dk = !this.threw && this.answeredPose && !Jk ? this.sendLastPose() : lk.qb.None, this.threw = !0
+           HF = !this.threw && this.answeredPose && !uF ? this.sendLastPose() : vF.ib.None, this.threw = !0
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2251` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2210) · [Before (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2251)

```diff
-         return this.answeredPose = dk !== lk.qb.None, this.holding = this.answeredPose && !Jk, null === (xk = (Hk = this.options).showFacing) || void 0 === xk || xk.call(Hk, this.holding ? this.facing : null), dk
+         return this.answeredPose = HF !== vF.ib.None, this.holding = this.answeredPose && !uF, null === (ZF = (pF = this.options).showFacing) || void 0 === ZF || ZF.call(pF, this.holding ? this.facing : null), HF
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2259` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218) · [Before (L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2259)

```diff
-           hM: xk
+           zr: ZF
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2262` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2221) · [Before (L2262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2262)

```diff
-         if (0 !== (Qk & lk.xb.Held) || xk.setViewHeading((0, bk.u)(xk.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (EF & vF.pb.Held) || ZF.setViewHeading((0, hF.q)(ZF.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2266` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2225) · [Before (L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2266)

```diff
-         this.readLook((0, IG.b)(mk), (0, IG.b)(Gk), Qk, (0, IG.b)(hk), (0, IG.b)(ck));
+         this.readLook((0, gy.d)(LF), (0, gy.d)(yF), EF, (0, gy.d)(VF), (0, gy.d)(UF));
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2268` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2227) · [Before (L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2268)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Hk) return lk.qb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !pF) return vF.ib.None;
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2270` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2229) · [Before (L2270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2270)

```diff
-         return lm(Hk.position, Jk.position), Jk.heading = (0, bk.u)(Hk.heading), Jk.pitch = (0, bk.i)(Hk.pitch), Jk.fovRadians = (0, Kk.j)(Hk.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return bL(pF.position, uF.position), uF.heading = (0, hF.q)(pF.heading), uF.pitch = (0, hF.k)(pF.pitch), uF.fovRadians = (0, mF.h)(pF.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2273` → after: `L2232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2232) · [Before (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2273)

```diff
-         if ("default" === this.director.getSettings().mode) return lk.qb.Pose;
+         if ("default" === this.director.getSettings().mode) return vF.ib.Pose;
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2276` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2235) · [Before (L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2276)

```diff
-             return lk.qb.FaceCamera;
+             return vF.ib.FaceCamera;
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2278` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2237) · [Before (L2278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2278)

```diff
-             return lk.qb.FaceCursor;
+             return vF.ib.FaceCursor;
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2280` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2239) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2280)

```diff
-             return lk.qb.FaceMovement
+             return vF.ib.FaceMovement
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2290` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2249) · [Before (L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2290)

```diff
-         return 0 === this.options.api.queries.directorPose(kk[0], kk[1], kk[2], mk, Gk, Qk) ? lk.qb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(FF[0], FF[1], FF[2], LF, yF, EF) ? vF.ib.None : this.lastAnswer
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2304` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2263) · [Before (L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2304)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new LG(this.hM), this.pending = null !== (kk = this.switchPrediction.shown()) && void 0 !== kk ? kk : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ry(this.zr), this.pending = null !== (FF = this.switchPrediction.shown()) && void 0 !== FF ? FF : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2312` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2271) · [Before (L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2312)

```diff
-           const Gk = "default" === kk.mode ? "movement" : null !== (mk = kk.playerFacing) && void 0 !== mk ? mk : "movement";
+           const yF = "default" === FF.mode ? "movement" : null !== (LF = FF.playerFacing) && void 0 !== LF ? LF : "movement";
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2325-L2327` → after: `L2284-L2286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2284-L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2284-L2286) · [Before (L2325-L2327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2325-L2327)

```diff
-         (0, Nm.i)(ck);
-         const xk = 0 !== (Gk & lk.xb.LookPointed);
-         if (null === this.mouseTurns && !xk) return ck.mY = 0, ck.ZY = 0, void(ck.pointedAt = void 0);
+         (0, BL.p)(UF);
+         const ZF = 0 !== (yF & vF.pb.LookPointed);
+         if (null === this.mouseTurns && !ZF) return UF.rK = 0, UF.GK = 0, void(UF.pointedAt = void 0);
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2331` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2290) · [Before (L2331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2331)

```diff
-           hM: Jk
+           zr: uF
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2334` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2293) · [Before (L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2334)

```diff
-           return ck.mY = 0, ck.ZY = 0, ck.pointedAt = void 0, void 0 !== Qk ? hk ? (ck.pointedAt = Qk, kk) : (0, bk.u)(Qk.heading) : hk ? (ck.mY = mk, ck.ZY = Gk, kk) : (0, bk.u)(kk + mk)
+           return UF.rK = 0, UF.GK = 0, UF.pointedAt = void 0, void 0 !== EF ? VF ? (UF.pointedAt = EF, FF) : (0, hF.q)(EF.heading) : VF ? (UF.rK = LF, UF.GK = yF, FF) : (0, hF.q)(FF + LF)
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2339` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2298) · [Before (L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339)

```diff
-           Gk = Math.min(kk.length, lk.Kd);
+           yF = Math.min(FF.length, vF.Id);
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2341` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2300) · [Before (L2341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2341)

```diff
-           for (let Gk = 0; Gk < 3; Gk++) mk[3 * Qk + Gk] = Math.floor(kk[Qk][Gk] / lk.E);
+           for (let yF = 0; yF < 3; yF++) LF[3 * EF + yF] = Math.floor(FF[EF][yF] / vF.G);
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2346` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305) · [Before (L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2346)

```diff
-           Gw: mk,
+           mD: LF,
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2355` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2314) · [Before (L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2355)

```diff
-         null !== kk && (0, lk.Jf)(kk, 0, this.Gw, this.centresLen) && (this.centresUnsent = !1)
+         null !== FF && (0, vF.xf)(FF, 0, this.mD, this.centresLen) && (this.centresUnsent = !1)
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2359` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2318) · [Before (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2359)

```diff
-         return null !== (kk = null === (mk = (Gk = this.options).screen) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : wG
+         return null !== (FF = null === (LF = (yF = this.options).screen) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : Iy
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2363` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2322) · [Before (L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2363)

```diff
-         return (null !== (kk = this.options.isPageHidden) && void 0 !== kk ? kk : EG)()
+         return (null !== (FF = this.options.isPageHidden) && void 0 !== FF ? FF : Dy)()
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2367` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2326) · [Before (L2367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2367)

```diff
-         return null !== (kk = null === (mk = (Gk = this.options).now) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : performance.now()
+         return null !== (FF = null === (LF = (yF = this.options).now) || void 0 === LF ? void 0 : LF.call(yF)) && void 0 !== FF ? FF : performance.now()
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2370-L2374` → after: `L2329-L2333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2329-L2333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329-L2333) · [Before (L2370-L2374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2370-L2374)

```diff
-     var OG = Gk(906);
-     var KG = Gk(41761);
-     const bG = lk.E * lk.E * lk.E,
-       tG = Math.log2(lk.E),
-       BG = lk.E - 1,
+     var Ky = yF(870);
+     var cy = yF(41889);
+     const my = vF.G * vF.G * vF.G,
+       hy = Math.log2(vF.G),
+       zy = vF.G - 1,
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2376` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2335) · [Before (L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2376)

```diff
-       WG = lk.S.BYTES / 4,
+       oy = vF.O.BYTES / 4,
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2380` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339) · [Before (L2380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2380)

```diff
-       return kk * lk.E * lk.E + mk * lk.E + Gk
+       return FF * vF.G * vF.G + LF * vF.G + yF
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2400` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2359) · [Before (L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2400)

```diff
-         this.table = kk, this.slot = mk, this.generation = Gk, this.epoch = Qk, this.Yn = new AG(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = VG, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = FF, this.slot = LF, this.generation = yF, this.epoch = EF, this.aC = new ly(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = sy, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2402` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2361) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2402)

```diff
-       get Mmk() {
+       get zLF() {
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2405` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2364) · [Before (L2405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2405)

```diff
-       get Jmk() {
+       get cLF() {
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2407` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2366) · [Before (L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2407)

```diff
-           mk = this.layers ??= new Uint16Array(lk.E);
+           LF = this.layers ??= new Uint16Array(vF.G);
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2464-L2465` → after: `L2423-L2424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2423-L2424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2423-L2424) · [Before (L2464-L2465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2464-L2465)

```diff
-       const Gk = kk[mk * lk.E];
-       for (let Qk = 0; Qk < lk.E; Qk++) {
+       const yF = FF[LF * vF.G];
+       for (let EF = 0; EF < vF.G; EF++) {
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2467` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2426) · [Before (L2467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2467)

```diff
-         for (let mk = 0; mk < lk.E; mk++)
+         for (let LF = 0; LF < vF.G; LF++)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2482-L2484` → after: `L2441-L2443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2441-L2443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441-L2443) · [Before (L2482-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2482-L2484)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, ck === lk.U.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (ck !== lk.U.Stored && ck !== lk.U.Unloaded) throw new gk.e(`ChunkSlot flags ${ck}`);
-         const xk = (0, KG.c)(kk, mk, Gk);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, UF === vF.S.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (UF !== vF.S.Stored && UF !== vF.S.Unloaded) throw new bF.c(`ChunkSlot flags ${UF}`);
+         const ZF = (0, cy.d)(FF, LF, yF);
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2486` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2445) · [Before (L2486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486)

```diff
-         if (ck === lk.U.Unloaded) return this.chunks.delete(xk), null;
+         if (UF === vF.S.Unloaded) return this.chunks.delete(ZF), null;
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2496-L2497` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2455-L2456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2455-L2456) · [Before (L2496-L2497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2496-L2497)

```diff
-           mk = lk.r.chunkSlotsPtr(kk, 0),
-           Gk = lk.r.chunkSlotsLen(kk, 0);
+           LF = vF.v.chunkSlotsPtr(FF, 0),
+           yF = vF.v.chunkSlotsLen(FF, 0);
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2502-L2503` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2461-L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2461-L2462) · [Before (L2502-L2503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2502-L2503)

```diff
-           mk = lk.r.walkThroughPtr(kk, 0),
-           Gk = lk.r.walkThroughLen(kk, 0);
+           LF = vF.v.walkThroughPtr(FF, 0),
+           yF = vF.v.walkThroughLen(FF, 0);
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2516` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475) · [Before (L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2516)

```diff
-         kk !== this.slotsBuffer && (this.slotsBuffer = kk, this.slots = null !== (mk = (0, gk.r)(Uint32Array, kk, this.slotsPtr, this.slotsLen * WG, "the chunk directory")) && void 0 !== mk ? mk : rG);
+         FF !== this.slotsBuffer && (this.slotsBuffer = FF, this.slots = null !== (LF = (0, bF.q)(Uint32Array, FF, this.slotsPtr, this.slotsLen * oy, "the chunk directory")) && void 0 !== LF ? LF : xy);
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2522` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481) · [Before (L2522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2522)

```diff
-           return null !== (Gk = (0, gk.r)(Uint16Array, kk, mk, bG, "a chunk's voxels")) && void 0 !== Gk ? Gk : VG
+           return null !== (yF = (0, bF.q)(Uint16Array, FF, LF, my, "a chunk's voxels")) && void 0 !== yF ? yF : sy
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2524` → after: `L2483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2483) · [Before (L2524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524)

```diff
-           if (!(Qk instanceof gk.e)) throw Qk;
+           if (!(EF instanceof bF.c)) throw EF;
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2530` → after: `L2489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2489) · [Before (L2530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2530)

```diff
-         return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
+         return null !== (EF = this.chunks.get((0, cy.d)(FF, LF, yF))) && void 0 !== EF ? EF : null
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2543` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2502) · [Before (L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2543)

```diff
-         return null !== (Qk = Hk.written(Jk)) && void 0 !== Qk ? Qk : Hk.voxelData()[Jk]
+         return null !== (EF = pF.written(uF)) && void 0 !== EF ? EF : pF.voxelData()[uF]
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2552` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2511) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2552)

```diff
-         return null !== (Qk = null === (hk = this.chunks.get((0, KG.c)(kk, mk, Gk))) || void 0 === hk ? void 0 : hk.Mmk) && void 0 !== Qk ? Qk : null
+         return null !== (EF = null === (VF = this.chunks.get((0, cy.d)(FF, LF, yF))) || void 0 === VF ? void 0 : VF.zLF) && void 0 !== EF ? EF : null
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2555` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2514) · [Before (L2555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2555)

```diff
-         const Jk = lk.E;
+         const uF = vF.G;
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2564` → after: `L2523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2523) · [Before (L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2564)

```diff
-               const Xk = this.chunks.get((0, KG.c)(hk, Zk, Qk));
+               const GF = this.chunks.get((0, cy.d)(VF, NF, EF));
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2569` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2528) · [Before (L2569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569)

```diff
-                 pk = Xk.Jmk,
+                 QF = GF.cLF,
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2591` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2550) · [Before (L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2591)

```diff
-           const jk = OG.f.Nj,
+           const rF = Ky.g.qr,
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2608-L2609` → after: `L2567-L2568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2567-L2568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2567-L2568) · [Before (L2608-L2609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2608-L2609)

```diff
-                   Lk = qk.Jmk,
-                   ik = qk.Yn,
+                   qF = MF.cLF,
+                   gF = MF.aC,
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2630` → after: `L2589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2589) · [Before (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2630)

```diff
-           return null !== (Qk = this.chunks.get((0, KG.c)(kk, mk, Gk))) && void 0 !== Qk ? Qk : null
+           return null !== (EF = this.chunks.get((0, cy.d)(FF, LF, yF))) && void 0 !== EF ? EF : null
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2649` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2608) · [Before (L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2649)

```diff
-         kk !== this.walkBuffer && (this.walkBuffer = kk, this.walk = null !== (mk = (0, gk.r)(Uint32Array, kk, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== mk ? mk : rG);
+         FF !== this.walkBuffer && (this.walkBuffer = FF, this.walk = null !== (LF = (0, bF.q)(Uint32Array, FF, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== LF ? LF : xy);
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2654` → after: `L2613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2613) · [Before (L2654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2654)

```diff
-         const Qk = (0, KG.c)(kk >> tG, mk >> tG, Gk >> tG);
+         const EF = (0, cy.d)(FF >> hy, LF >> hy, yF >> hy);
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2658-L2661` → after: `L2617-L2620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2617-L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2617-L2620) · [Before (L2658-L2661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2658-L2661)

```diff
-     var mQ = Gk(45244),
-       GQ = Gk(54200),
-       QQ = Gk(9761),
-       hQ = Gk(54207);
+     var dy = yF(45386),
+       FE = yF(54209),
+       LE = yF(9693),
+       yE = yF(54216);
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2663` → after: `L2622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2622) · [Before (L2663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2663)

```diff
-         ZJ: .25,
+         Sp: .25,
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2673` → after: `L2632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2632) · [Before (L2673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2673)

```diff
-         canAutoStepByBlock: Object.fromEntries(xk.cc.map((kk => [kk, !0]))),
+         canAutoStepByBlock: Object.fromEntries(ZF.ec.map((FF => [FF, !0]))),
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2682` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2641) · [Before (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2682)

```diff
-         speedMultiplierByBlock: Object.fromEntries(xk.cc.map((kk => [kk, 40]))),
+         speedMultiplierByBlock: Object.fromEntries(ZF.ec.map((FF => [FF, 40]))),
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2689-L2690` → after: `L2648-L2649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2648-L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2648-L2649) · [Before (L2689-L2690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2689-L2690)

```diff
-         [uk.d.WOOD]: {},
-         [uk.d.OBSIDIAN]: {
+         [PF.g.WOOD]: {},
+         [PF.g.OBSIDIAN]: {
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2696` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2655) · [Before (L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2696)

```diff
-         [uk.d.SPEED]: {
+         [PF.g.SPEED]: {
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2722` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2681) · [Before (L2722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2722)

```diff
-         ZJ: 2.5,
+         Sp: 2.5,
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2753` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2712) · [Before (L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2753)

```diff
-         ZJ: 3,
+         Sp: 3,
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2795` → after: `L2754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2754) · [Before (L2795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2795)

```diff
-         ZJ: 2.75,
+         Sp: 2.75,
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2825` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2784) · [Before (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2825)

```diff
-         ZJ: 4.5,
+         Sp: 4.5,
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2878` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2837) · [Before (L2878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2878)

```diff
-           activeMovementType: uk.l.GLIDING,
+           activeMovementType: PF.k.GLIDING,
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2885-L2886` → after: `L2844-L2845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2844-L2845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2844-L2845) · [Before (L2885-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2885-L2886)

```diff
-         [uk.j.WOOD]: {},
-         [uk.j.IRON]: {
+         [PF.i.WOOD]: {},
+         [PF.i.IRON]: {
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2889` → after: `L2848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2848) · [Before (L2889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2889)

```diff
-         [uk.j.GOLD]: {
+         [PF.i.GOLD]: {
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2892` → after: `L2851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2851) · [Before (L2892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2892)

```diff
-         [uk.j.DIAMOND]: {
+         [PF.i.DIAMOND]: {
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2901` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2860) · [Before (L2901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2901)

```diff
-           activeMovementType: uk.l.FLOATING,
+           activeMovementType: PF.k.FLOATING,
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2915-L2930` → after: `L2874-L2889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2874-L2889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2874-L2889) · [Before (L2915-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2915-L2930)

```diff
-         [uk.b.YELLOW]: lQ("Yellow"),
-         [uk.b.WHITE]: lQ("White"),
-         [uk.b.RED]: lQ("Red"),
-         [uk.b.PURPLE]: lQ("Purple"),
-         [uk.b.PINK]: lQ("Pink"),
-         [uk.b.ORANGE]: lQ("Orange"),
-         [uk.b.MAGENTA]: lQ("Magenta"),
-         [uk.b.LIME]: lQ("Lime"),
-         [uk.b.LIGHT_GRAY]: lQ("Light Gray"),
-         [uk.b.LIGHT_BLUE]: lQ("Light Blue"),
-         [uk.b.GREEN]: lQ("Green"),
-         [uk.b.GRAY]: lQ("Gray"),
-         [uk.b.CYAN]: lQ("Cyan"),
-         [uk.b.BROWN]: lQ("Brown"),
-         [uk.b.BLUE]: lQ("Blue"),
-         [uk.b.BLACK]: lQ("Black")
+         [PF.d.YELLOW]: eE("Yellow"),
+         [PF.d.WHITE]: eE("White"),
+         [PF.d.RED]: eE("Red"),
+         [PF.d.PURPLE]: eE("Purple"),
+         [PF.d.PINK]: eE("Pink"),
+         [PF.d.ORANGE]: eE("Orange"),
+         [PF.d.MAGENTA]: eE("Magenta"),
+         [PF.d.LIME]: eE("Lime"),
+         [PF.d.LIGHT_GRAY]: eE("Light Gray"),
+         [PF.d.LIGHT_BLUE]: eE("Light Blue"),
+         [PF.d.GREEN]: eE("Green"),
+         [PF.d.GRAY]: eE("Gray"),
+         [PF.d.CYAN]: eE("Cyan"),
+         [PF.d.BROWN]: eE("Brown"),
+         [PF.d.BLUE]: eE("Blue"),
+         [PF.d.BLACK]: eE("Black")
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2937` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2896) · [Before (L2937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2937)

```diff
-           icon: `${kk} Balloon`,
+           icon: `${FF} Balloon`,
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2943` → after: `L2902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2902) · [Before (L2943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2943)

```diff
-       [uk.r.ROTATION_1]: {
+       [PF.p.ROTATION_1]: {
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2946` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2905) · [Before (L2946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2946)

```diff
-       [uk.r.ROTATION_2]: {
+       [PF.p.ROTATION_2]: {
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2949` → after: `L2908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2908) · [Before (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2949)

```diff
-       [uk.r.ROTATION_3]: {
+       [PF.p.ROTATION_3]: {
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2952` → after: `L2911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2911) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2952)

```diff
-       [uk.r.ROTATION_4]: {
+       [PF.p.ROTATION_4]: {
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2962` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2921) · [Before (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2962)

```diff
-           ...hQ.e,
+           ...yE.d,
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3029` → after: `L2988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2988) · [Before (L3029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3029)

```diff
-           hk[xk] = Hk === Gk ? Qk : mk(Hk)
+           VF[ZF] = pF === yF ? EF : LF(pF)
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3039` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2998) · [Before (L3039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3039)

```diff
-       return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
+       return (0, ZF.lc)(FF) ? null : (0, ZF.O)(LE.m, (LF => {
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3041` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3000) · [Before (L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3041)

```diff
-         return null !== (Gk = kk[(0, QQ.f)(mk)]) && void 0 !== Gk ? Gk : 1
+         return null !== (yF = FF[(0, LE.c)(LF)]) && void 0 !== yF ? yF : 1
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3046-L3047` → after: `L3005-L3006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3005-L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3005-L3006) · [Before (L3046-L3047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3046-L3047)

```diff
-       return (0, xk.ic)(kk) ? null : (0, xk.P)(QQ.j, (mk => {
-         const Gk = kk[(0, QQ.f)(mk)];
+       return (0, ZF.lc)(FF) ? null : (0, ZF.O)(LE.m, (LF => {
+         const yF = FF[(0, LE.c)(LF)];
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3052-L3056` → after: `L3011-L3015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3011-L3015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3011-L3015) · [Before (L3052-L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3052-L3056)

```diff
-       [uk.o.DEFAULT]: new CQ(hQ.e, {}),
-       [uk.o.BOAT]: new CQ(cQ, xQ),
-       [uk.o.GLIDER]: new CQ(eQ, XQ),
-       [uk.o.BALLOON]: new CQ(UQ, gQ),
-       [uk.o.SLEEPING]: new CQ({
+       [PF.n.DEFAULT]: new QE(yE.d, {}),
+       [PF.n.BOAT]: new QE(EE, VE),
+       [PF.n.GLIDER]: new QE(AE, CE),
+       [PF.n.BALLOON]: new QE(JE, GE),
+       [PF.n.SLEEPING]: new QE({
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3068-L3069` → after: `L3027-L3028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3027-L3028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3027-L3028) · [Before (L3068-L3069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3068-L3069)

```diff
-       [uk.o.RIDING_MOB]: new CQ({
-         ZJ: 1,
+       [PF.n.RIDING_MOB]: new QE({
+         Sp: 1,
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3084-L3086` → after: `L3043-L3045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3043-L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3043-L3045) · [Before (L3084-L3086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3084-L3086)

```diff
-       [uk.o.CAR]: new CQ(JQ, MQ),
-       [uk.o.HOVERCRAFT]: new CQ({
-         ZJ: .5,
+       [PF.n.CAR]: new QE(ZE, NE),
+       [PF.n.HOVERCRAFT]: new QE({
+         Sp: .5,
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3109-L3111` → after: `L3068-L3070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3068-L3070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3068-L3070) · [Before (L3109-L3111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3109-L3111)

```diff
-     const LQ = (0, QQ.h)("Water"),
-       iQ = (0, QQ.h)("Lava"),
-       IQ = ((0, QQ.h)("Air"), (0, QQ.h)("River Water"), {
+     const RE = (0, LE.i)("Water"),
+       qE = (0, LE.i)("Lava"),
+       gE = ((0, LE.i)("Air"), (0, LE.i)("River Water"), {
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3113` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3072) · [Before (L3113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3113)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3132` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3091) · [Before (L3132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3132)

```diff
-         meshItemName: `INTERNAL_MESH_${kk}`,
+         meshItemName: `INTERNAL_MESH_${FF}`,
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3134` → after: `L3093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3093) · [Before (L3134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3134)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3153` → after: `L3112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3112) · [Before (L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3153)

```diff
-     const SQ = (uQ = uk.o.CAR, DQ = uk.h.OFF_ROADER, PQ[uQ].getAllSettingsForTier(DQ));
+     const XE = (kE = PF.n.CAR, PE = PF.h.OFF_ROADER, aE[kE].getAllSettingsForTier(PE));
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3159-L3160` → after: `L3118-L3119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3118-L3119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3118-L3119) · [Before (L3159-L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3159-L3160)

```diff
-           type: uk.o.BOAT,
-           tier: uk.d.WOOD
+           type: PF.n.BOAT,
+           tier: PF.g.WOOD
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3169-L3170` → after: `L3128-L3129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3128-L3129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3128-L3129) · [Before (L3169-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3169-L3170)

```diff
-           type: uk.o.BOAT,
-           tier: uk.d.OBSIDIAN
+           type: PF.n.BOAT,
+           tier: PF.g.OBSIDIAN
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3179-L3180` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3138-L3139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3138-L3139) · [Before (L3179-L3180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3179-L3180)

```diff
-           type: uk.o.BOAT,
-           tier: uk.d.SPEED
+           type: PF.n.BOAT,
+           tier: PF.g.SPEED
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3189` → after: `L3148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3148) · [Before (L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3189)

```diff
-           type: uk.o.HOVERCRAFT,
+           type: PF.n.HOVERCRAFT,
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3263` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3222) · [Before (L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3263)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3281` → after: `L3240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3240) · [Before (L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3281)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3289` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3248) · [Before (L3289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3289)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3297` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3256) · [Before (L3297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3297)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3305` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3264) · [Before (L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3305)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3312` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3271) · [Before (L3312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3312)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3329` → after: `L3288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3288) · [Before (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3329)

```diff
-           type: uk.o.CAR,
+           type: PF.n.CAR,
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3344-L3345` → after: `L3303-L3304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3303-L3304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3303-L3304) · [Before (L3344-L3345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3344-L3345)

```diff
-           ZJ: .5,
-           jumpMultiplier: .5 * SQ.jumpMultiplier / SQ.ZJ,
+           Sp: .5,
+           jumpMultiplier: .5 * XE.jumpMultiplier / XE.Sp,
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3374-L3375` → after: `L3333-L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3333-L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3333-L3334) · [Before (L3374-L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3374-L3375)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.YELLOW
+             type: PF.n.BALLOON,
+             tier: PF.d.YELLOW
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3381-L3382` → after: `L3340-L3341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3340-L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3340-L3341) · [Before (L3381-L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3381-L3382)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.WHITE
+             type: PF.n.BALLOON,
+             tier: PF.d.WHITE
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3388-L3389` → after: `L3347-L3348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3347-L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3347-L3348) · [Before (L3388-L3389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3388-L3389)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.RED
+             type: PF.n.BALLOON,
+             tier: PF.d.RED
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3395-L3396` → after: `L3354-L3355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3354-L3355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3354-L3355) · [Before (L3395-L3396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3395-L3396)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.PURPLE
+             type: PF.n.BALLOON,
+             tier: PF.d.PURPLE
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3402-L3403` → after: `L3361-L3362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3361-L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3361-L3362) · [Before (L3402-L3403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3402-L3403)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.PINK
+             type: PF.n.BALLOON,
+             tier: PF.d.PINK
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3409-L3410` → after: `L3368-L3369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3368-L3369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3368-L3369) · [Before (L3409-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3409-L3410)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.ORANGE
+             type: PF.n.BALLOON,
+             tier: PF.d.ORANGE
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3416-L3417` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3375-L3376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3375-L3376) · [Before (L3416-L3417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3416-L3417)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.MAGENTA
+             type: PF.n.BALLOON,
+             tier: PF.d.MAGENTA
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3423-L3424` → after: `L3382-L3383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3382-L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3382-L3383) · [Before (L3423-L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3423-L3424)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.LIME
+             type: PF.n.BALLOON,
+             tier: PF.d.LIME
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3430-L3431` → after: `L3389-L3390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3389-L3390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3389-L3390) · [Before (L3430-L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3430-L3431)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.LIGHT_GRAY
+             type: PF.n.BALLOON,
+             tier: PF.d.LIGHT_GRAY
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3437-L3438` → after: `L3396-L3397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3396-L3397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3396-L3397) · [Before (L3437-L3438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3437-L3438)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.LIGHT_BLUE
+             type: PF.n.BALLOON,
+             tier: PF.d.LIGHT_BLUE
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3444-L3445` → after: `L3403-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3403-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3403-L3404) · [Before (L3444-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3444-L3445)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.GREEN
+             type: PF.n.BALLOON,
+             tier: PF.d.GREEN
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3451-L3452` → after: `L3410-L3411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3410-L3411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3410-L3411) · [Before (L3451-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3451-L3452)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.GRAY
+             type: PF.n.BALLOON,
+             tier: PF.d.GRAY
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3458-L3459` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3417-L3418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3417-L3418) · [Before (L3458-L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3458-L3459)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.CYAN
+             type: PF.n.BALLOON,
+             tier: PF.d.CYAN
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3465-L3466` → after: `L3424-L3425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3424-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3424-L3425) · [Before (L3465-L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3465-L3466)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.BROWN
+             type: PF.n.BALLOON,
+             tier: PF.d.BROWN
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3472-L3473` → after: `L3431-L3432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3431-L3432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3431-L3432) · [Before (L3472-L3473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3472-L3473)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.BLUE
+             type: PF.n.BALLOON,
+             tier: PF.d.BLUE
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3479-L3480` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3438-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3438-L3439) · [Before (L3479-L3480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3479-L3480)

```diff
-             type: uk.o.BALLOON,
-             tier: uk.b.BLACK
+             type: PF.n.BALLOON,
+             tier: PF.d.BLACK
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3495-L3496` → after: `L3454-L3455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3454-L3455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3454-L3455) · [Before (L3495-L3496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3495-L3496)

```diff
-             type: uk.o.GLIDER,
-             tier: uk.j.WOOD
+             type: PF.n.GLIDER,
+             tier: PF.i.WOOD
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3502-L3503` → after: `L3461-L3462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3461-L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3461-L3462) · [Before (L3502-L3503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3502-L3503)

```diff
-             type: uk.o.GLIDER,
-             tier: uk.j.IRON
+             type: PF.n.GLIDER,
+             tier: PF.i.IRON
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3509-L3510` → after: `L3468-L3469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3468-L3469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3468-L3469) · [Before (L3509-L3510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3509-L3510)

```diff
-             type: uk.o.GLIDER,
-             tier: uk.j.GOLD
+             type: PF.n.GLIDER,
+             tier: PF.i.GOLD
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3516-L3517` → after: `L3475-L3476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3475-L3476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3475-L3476) · [Before (L3516-L3517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3516-L3517)

```diff
-             type: uk.o.GLIDER,
-             tier: uk.j.DIAMOND
+             type: PF.n.GLIDER,
+             tier: PF.i.DIAMOND
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3525` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3484) · [Before (L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3525)

```diff
-       return kk === uk.o.DEFAULT || function(kk) {
+       return FF === PF.n.DEFAULT || function(FF) {
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3529-L3533` → after: `L3488-L3492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3488-L3492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3488-L3492) · [Before (L3529-L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3529-L3533)

```diff
-     var BQ = Gk(19),
-       NQ = Gk(45249),
-       WQ = Gk(42366),
-       VQ = Gk(39059),
-       zQ = Gk(45253);
+     var zE = yF(15),
+       BE = yF(45388),
+       oE = yF(42474),
+       sE = yF(39218),
+       SE = yF(45394);
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3543` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3502) · [Before (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3543)

```diff
-       yQ = zQ.g / zQ.l * 1e3 + 200;
+       OE = SE.d / SE.i * 1e3 + 200;
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3549-L3550` → after: `L3508-L3509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3508-L3509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3508-L3509) · [Before (L3549-L3550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3549-L3550)

```diff
-         const Gk = (0, zQ.n)(kk, mk);
-         null !== Gk && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(kk)}: 100 are already waiting to be sent`) : (this.held.push({
+         const yF = (0, SE.l)(FF, LF);
+         null !== yF && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(FF)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3559` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3518) · [Before (L3559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3559)

```diff
-         return this.sentAt.length < zQ.g || this.clock.now() - this.sentAt[0] >= yQ
+         return this.sentAt.length < SE.d || this.clock.now() - this.sentAt[0] >= OE
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3562` → after: `L3521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3521) · [Before (L3562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3562)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > zQ.g && this.sentAt.shift(), this.send(kk)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > SE.d && this.sentAt.shift(), this.send(FF)
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3565` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3524) · [Before (L3565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3565)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= zQ.i) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= SE.h) return;
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3570` → after: `L3529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3529) · [Before (L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3570)

```diff
-           return mk.YJ
+           return LF.Qu
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3572` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3531) · [Before (L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3572)

```diff
-         this.held.length = 0, console.warn(`Dropping ${kk.length} game messages, the oldest held over ${zQ.i} ms: ${JSON.stringify(kk)}`)
+         this.held.length = 0, console.warn(`Dropping ${FF.length} game messages, the oldest held over ${SE.h} ms: ${JSON.stringify(FF)}`)
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3586` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3545) · [Before (L3586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3586)

```diff
-     var fQ = Gk(4338),
+     var YE = yF(4308),
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3596` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3555) · [Before (L3596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3596)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${kk}":`, mk), [...sQ]
+         return console.warn(`Invalid groundArrowPath colour "${FF}":`, LF), [...TE]
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3599-L3600` → after: `L3558-L3559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3558-L3559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3558-L3559) · [Before (L3599-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3599-L3600)

```diff
-     var mh = Gk(7847),
-       Gh = Gk(932);
+     var dE = yF(7838),
+       FV = yF(894);
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3653` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3612) · [Before (L3653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3653)

```diff
-     var Jh = Gk(38871);
+     var ZV = yF(39011);
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4184-L4187` → after: `L4143-L4146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4143-L4146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4143-L4146) · [Before (L4184-L4187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4184-L4187)

```diff
-     var Uh = Gk(13473),
-       gh = Gk(38841),
-       lh = Gk(1612),
-       ph = Gk(42387);
+     var JV = yF(13456),
+       GV = yF(38979),
+       eV = yF(1669),
+       bV = yF(42490);
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4227` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4186) · [Before (L4227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4227)

```diff
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gh.h;
+         let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FV.i;
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4270` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4229) · [Before (L4270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4270)

```diff
-     var uh = Gk(44162);
+     var kV = yF(44236);
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4292` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4251) · [Before (L4292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4292)

```diff
-       return 1 === Gk ? mk : mk + Math.floor(Qk() * Gk)
+       return 1 === yF ? LF : LF + Math.floor(EF() * yF)
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4325` → after: `L4284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4284) · [Before (L4325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4325)

```diff
-       Kh = OG.f.Ze * OG.f.playerEyeToHeightRatio,
+       cV = Ky.g.YC * Ky.g.playerEyeToHeightRatio,
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4364-L4365` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4323-L4324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4323-L4324) · [Before (L4364-L4365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4364-L4365)

```diff
-             const dk = 0 !== (hk & lk.Td.Loop);
-             (0, lh.u)("audio") && jh[Qk].startsWith("water") && (0, lh.m)("audio", `water: play ${jh[Qk]} volume ${xk.toFixed(2)}${dk?" loop":""}${hk&lk.Td.TwoD?"":" spatial (not the local player's)"}`), hk & lk.Td.TwoD ? this.start(Qk, !1, xk, ck, Hk, dk, wh(Qk)) : this.startSpa … [truncated]
+             const HF = 0 !== (VF & vF.Vd.Loop);
+             (0, eV.o)("audio") && HV[EF].startsWith("water") && (0, eV.i)("audio", `water: play ${HV[EF]} volume ${ZF.toFixed(2)}${HF?" loop":""}${VF&vF.Vd.TwoD?"":" spatial (not the local player's)"}`), VF & vF.Vd.TwoD ? this.start(EF, !1, ZF, UF, pF, HF, IV(EF)) : this.startSpa … [truncated]
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4403` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4362) · [Before (L4403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4403)

```diff
-           if (gh.b.has(dh[Mh[kk]])) continue;
+           if (GV.d.has(pV[NV[FF]])) continue;
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4423` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4382) · [Before (L4423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4423)

```diff
-               of mk) this.howls.delete(kk), "loaded" === Gk.state() ? (0, Uh.g)(Gk) : Gk.unload()
+               of LF) this.howls.delete(FF), "loaded" === yF.state() ? (0, JV.h)(yF) : yF.unload()
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4427` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4386) · [Before (L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4427)

```diff
-         if (kk < lk.m.PlaySound || kk > lk.m.SoundReset) return !1;
+         if (FF < vF.r.PlaySound || FF > vF.r.SoundReset) return !1;
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4435` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4394) · [Before (L4435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4435)

```diff
-         const mk = 0 !== lk.v.underwater(kk, 0);
+         const LF = 0 !== vF.x.underwater(FF, 0);
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4437` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4396) · [Before (L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4437)

```diff
-         const Gk = 0 !== lk.v.waterNear(kk, 0);
+         const yF = 0 !== vF.x.waterNear(FF, 0);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4447` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4406) · [Before (L4447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4447)

```diff
-         for (let xk = 0; xk < 3; xk++) Qk[2 - xk] = lk.v.listener(kk, 0, xk), Qk[5 - xk] = lk.v.forward(kk, 0, xk), Qk[8 - xk] = lk.v.up(kk, 0, xk);
+         for (let ZF = 0; ZF < 3; ZF++) EF[2 - ZF] = vF.x.listener(FF, 0, ZF), EF[5 - ZF] = vF.x.forward(FF, 0, ZF), EF[8 - ZF] = vF.x.up(FF, 0, ZF);
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4461` → after: `L4420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4420) · [Before (L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4461)

```diff
-         if (null === Hk) return uh.b;
+         if (null === pF) return kV.e;
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4463` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4422) · [Before (L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4463)

```diff
-           dk = Hk[1] > 1 ? Hk : null;
+           HF = pF[1] > 1 ? pF : null;
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4474` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4433) · [Before (L4474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4474)

```diff
-         if (!Number.isFinite(Zk) || !Number.isFinite(jk) || !Number.isFinite(Mk)) return uh.b;
+         if (!Number.isFinite(NF) || !Number.isFinite(rF) || !Number.isFinite(AF)) return kV.e;
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4480` → after: `L4439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4439) · [Before (L4480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4480)

```diff
-           if (nk = kk * kk + mk * mk + Gk * Gk, nk > hk * hk) return uh.b
+           if (CF = FF * FF + LF * LF + yF * yF, CF > VF * VF) return kV.e
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4483` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4442) · [Before (L4483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4483)

```diff
-         return ek ? this.gameSound(ek.howl, ek.id, !0) : uh.b
+         return JF ? this.gameSound(JF.howl, JF.id, !0) : kV.e
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4490` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4449) · [Before (L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4490)

```diff
-           for (const [kk, mk] of this.live) mk.fadeMs = 0, mk.gain = mk.rel * this.master, (0, Uh.e)(mk.howl, mk.gain, kk)
+           for (const [FF, LF] of this.live) LF.fadeMs = 0, LF.gain = LF.rel * this.master, (0, JV.d)(LF.howl, LF.gain, FF)
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4513` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4472) · [Before (L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4513)

```diff
-             const Hk = this.level > 0 ? Gk / this.level : Gk > 0 && null !== (ck = null === (xk = this.live.get(mk)) || void 0 === xk ? void 0 : xk.rel) && void 0 !== ck ? ck : 0;
+             const pF = this.level > 0 ? yF / this.level : yF > 0 && null !== (UF = null === (ZF = this.live.get(LF)) || void 0 === ZF ? void 0 : ZF.rel) && void 0 !== UF ? UF : 0;
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4519` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4478) · [Before (L4519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4519)

```diff
-               return kk > 0 && kk < 1 / 0 ? kk : 1
+               return FF > 0 && FF < 1 / 0 ? FF : 1
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4524` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4483) · [Before (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4524)

```diff
-             return (null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0) * this.level
+             return (null !== (FF = null === (yF = this.live.get(LF)) || void 0 === yF ? void 0 : yF.rel) && void 0 !== FF ? FF : 0) * this.level
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4528` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4487) · [Before (L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4528)

```diff
-             return null !== (kk = null === (Gk = this.live.get(mk)) || void 0 === Gk ? void 0 : Gk.rel) && void 0 !== kk ? kk : 0
+             return null !== (FF = null === (yF = this.live.get(LF)) || void 0 === yF ? void 0 : yF.rel) && void 0 !== FF ? FF : 0
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4576` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4535) · [Before (L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4576)

```diff
-         }, ek.id), jk.pos(Hk, xk, ck, ek.id), !hk && this.posed && (0, ph.l)() && (0, ph.h)(dh[Mh[kk]], jh[kk], ck - this.pose[2], Hk - this.pose[0]), ek
+         }, JF.id), rF.pos(pF, ZF, UF, JF.id), !VF && this.posed && (0, bV.e)() && (0, bV.d)(pV[NV[FF]], HV[FF], UF - this.pose[2], pF - this.pose[0]), JF
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4598` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4557) · [Before (L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4598)

```diff
-         return (0, Uh.e)(Jk, Zk, dk), this.live.set(dk, {
+         return (0, JV.d)(uF, NF, HF), this.live.set(HF, {
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4647` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4606) · [Before (L4647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4647)

```diff
-         Gk && (zh(Gk), Gk.fadeMs = 0, Gk.rel = Bh(mk), Gk.gain = Gk.rel * this.master, (0, Uh.e)(Gk.howl, Gk.gain, kk))
+         yF && (SV(yF), yF.fadeMs = 0, yF.rel = zV(LF), yF.gain = yF.rel * this.master, (0, JV.d)(yF.howl, yF.gain, FF))
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4660` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4619) · [Before (L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4660)

```diff
-         hk.fadeMs = dk ? 0 : Hk, dk ? (0, Uh.e)(ck, hk.gain, kk) : (hk.fadeFrom = xk, hk.fadeAt = this.now(), ck.fade(xk, hk.gain, Hk, kk)), Qk && (dk ? ck.stop(kk) : hk.stopTimer = setTimeout((() => {
+         VF.fadeMs = HF ? 0 : pF, HF ? (0, JV.d)(UF, VF.gain, FF) : (VF.fadeFrom = ZF, VF.fadeAt = this.now(), UF.fade(ZF, VF.gain, pF, FF)), EF && (HF ? UF.stop(FF) : VF.stopTimer = setTimeout((() => {
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4686` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4645) · [Before (L4686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4686)

```diff
-     var Ah = Gk(43988);
+     var lV = yF(44070);
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4693` → after: `L4652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4652) · [Before (L4693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4693)

```diff
-         this.key = kk, this.model = mk, this.host = Qk, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.VY = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = FF, this.model = LF, this.host = EF, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.iK = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4699` → after: `L4658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4658) · [Before (L4699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4699)

```diff
-         !this.Xe && kk >= 0 && kk < this.capacity && kk < lk.uc.Max && this.kE(kk, kk + 1)
+         !this.yJ && FF >= 0 && FF < this.capacity && FF < vF.ic.Max && this.FW(FF, FF + 1)
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4702-L4703` → after: `L4661-L4662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4661-L4662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4661-L4662) · [Before (L4702-L4703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4702-L4703)

```diff
-         if (this.Xe) return;
-         (kk = Math.min(Math.max(Math.floor(kk), 0), this.capacity, lk.uc.Max)) > this.count && this.kE(this.count, kk), this.count = kk;
+         if (this.yJ) return;
+         (FF = Math.min(Math.max(Math.floor(FF), 0), this.capacity, vF.ic.Max)) > this.count && this.FW(this.count, FF), this.count = FF;
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4708` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667) · [Before (L4708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4708)

```diff
-         } = this, hk = this.VY !== kk, ck = Gk[0] !== mk[0] || Gk[1] !== mk[1] || Gk[2] !== mk[2];
+         } = this, VF = this.iK !== FF, UF = yF[0] !== LF[0] || yF[1] !== LF[1] || yF[2] !== LF[2];
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4719-L4721` → after: `L4678-L4680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4678-L4680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4678-L4680) · [Before (L4719-L4721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4719-L4721)

```diff
-             mk = kk * mQ.b,
-             Gk = Zk * lk.uc.Bytes,
-             hk = 0 !== Jk[mk + mQ.f] ? lk.uc.Hidden : 0;
+             LF = FF * dy.e,
+             yF = NF * vF.ic.Bytes,
+             VF = 0 !== uF[LF + dy.g] ? vF.ic.Hidden : 0;
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4724` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4724)

```diff
-         if ((0, lk.De)(xk, 0, this.key, kk, mk, Hk, this.tailOf(Hk))) {
+         if ((0, vF.Fe)(ZF, 0, this.key, FF, LF, pF, this.tailOf(pF))) {
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4726` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4726)

```diff
-           Qk.length = 0, this.VY = kk, Gk[0] = mk[0], Gk[1] = mk[1], Gk[2] = mk[2]
+           EF.length = 0, this.iK = FF, yF[0] = LF[0], yF[1] = LF[1], yF[2] = LF[2]
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4730` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4689) · [Before (L4730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4730)

```diff
-         (kk = Math.ceil(kk)) <= this.capacity || this.Xe || (this.records = yh(this.records, new Float32Array(kk * mQ.b)), this.isDirty = yh(this.isDirty, new Uint8Array(kk)), this.tail = new Uint8Array(kk * lk.uc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (FF = Math.ceil(FF)) <= this.capacity || this.yJ || (this.records = OV(this.records, new Float32Array(FF * dy.e)), this.isDirty = OV(this.isDirty, new Uint8Array(FF)), this.tail = new Uint8Array(FF * vF.ic.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4733` → after: `L4692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4692) · [Before (L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4733)

```diff
-         this.Xe || (this.Xe = !0, this.host.Xe(this, this.made ? this.key : null))
+         this.yJ || (this.yJ = !0, this.host.yJ(this, this.made ? this.key : null))
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4747` → after: `L4706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4706) · [Before (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4747)

```diff
-         const mk = kk * lk.uc.Bytes;
+         const LF = FF * vF.ic.Bytes;
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4758` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4717) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4758)

```diff
-     var fh = Gk(45258);
+     var YV = yF(45398);
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4777` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4736) · [Before (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4777)

```diff
-           return ek.i.includes(kk)
+           return JF.l.includes(FF)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4779` → after: `L4738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4738) · [Before (L4779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4779)

```diff
-           lifeform: Mk.g.indexOf(kk)
+           lifeform: AF.e.indexOf(FF)
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4804` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4763) · [Before (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4804)

```diff
-         this.key = kk, this.source = mk, this.scale = Gk, this.host = Qk, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = sh, this.perch = null, this.opacity = 1, this.owed = 1, this.Xe = !1, this.sync()
+         this.key = FF, this.source = LF, this.scale = yF, this.host = EF, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = TV, this.perch = null, this.opacity = 1, this.owed = 1, this.yJ = !1, this.sync()
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4807` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4766) · [Before (L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4807)

```diff
-         this.Xe || (this.feet[0] = kk[0], this.feet[1] = kk[1], this.feet[2] = kk[2], this.yaw = mk, this.owed |= 2, this.sync())
+         this.yJ || (this.feet[0] = FF[0], this.feet[1] = FF[1], this.feet[2] = FF[2], this.yaw = LF, this.owed |= 2, this.sync())
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4810` → after: `L4769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4769) · [Before (L4810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4810)

```diff
-         this.Xe || kk === this.visible || (this.visible = kk, this.owed |= 4, this.sync())
+         this.yJ || FF === this.visible || (this.visible = FF, this.owed |= 4, this.sync())
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4813` → after: `L4772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4772) · [Before (L4813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4813)

```diff
-         this.Xe || kk === this.clip || (this.clip = kk, this.clipBytes = null === kk ? sh : rh.encode(kk), this.owed |= 16, this.sync())
+         this.yJ || FF === this.clip || (this.clip = FF, this.clipBytes = null === FF ? TV : xV.encode(FF), this.owed |= 16, this.sync())
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4816` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775) · [Before (L4816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4816)

```diff
-         this.Xe || (this.perch = kk, this.owed |= 32, this.sync())
+         this.yJ || (this.perch = FF, this.owed |= 32, this.sync())
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4819` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4778) · [Before (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819)

```diff
-         !this.Xe && kk !== this.opacity && Number.isFinite(kk) && (this.opacity = kk, this.owed |= 64, this.sync())
+         !this.yJ && FF !== this.opacity && Number.isFinite(FF) && (this.opacity = FF, this.owed |= 64, this.sync())
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4822` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4781) · [Before (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4822)

```diff
-         this.Xe || (this.Xe = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.yJ || (this.yJ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4826` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4785) · [Before (L4826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826)

```diff
-         return this.write(kk) ? (this.host.settled(this, this.Xe), !0) : (this.host.owes(this), !1)
+         return this.write(FF) ? (this.host.settled(this, this.yJ), !0) : (this.host.owes(this), !1)
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4831` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4790) · [Before (L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831)

```diff
-           if (!("lifeform" in this.source ? (0, lk.Te)(kk, 0, this.key, this.source.lifeform, this.scale) : (0, lk.me)(kk, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, vF.Re)(FF, 0, this.key, this.source.lifeform, this.scale) : (0, vF.me)(FF, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4837` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4796) · [Before (L4837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4837)

```diff
-         } = this, Qk = (2 & mk ? lk.Rc.Pose : 0) | (4 & mk ? lk.Rc.Visible : 0) | (16 & mk ? lk.Rc.Clip : 0) | (32 & mk ? lk.Rc.Perch : 0) | (64 & mk ? lk.Rc.Opacity : 0);
+         } = this, EF = (2 & LF ? vF.Mc.Pose : 0) | (4 & LF ? vF.Mc.Visible : 0) | (16 & LF ? vF.Mc.Clip : 0) | (32 & LF ? vF.Mc.Perch : 0) | (64 & LF ? vF.Mc.Opacity : 0);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4840` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4799) · [Before (L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4840)

```diff
-           if (!(0, lk.Pe)(kk, 0, this.key, Qk, this.visible ? 1 : 0, Gk ? 1 : 0, this.feet, this.yaw, Gk ? this.host.serverId(Gk.vc) : 0, null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.offset) && void 0 !== hk ? hk : kc, null !== (ck = null === Gk || void 0 === Gk ? vo … [truncated]
+           if (!(0, vF.Qe)(FF, 0, this.key, EF, this.visible ? 1 : 0, yF ? 1 : 0, this.feet, this.yaw, yF ? this.host.serverId(yF.wU) : 0, null !== (VF = null === yF || void 0 === yF ? void 0 : yF.offset) && void 0 !== VF ? VF : iV, null !== (UF = null === yF || void 0 === yF ? vo … [truncated]
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4809) · [Before (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850)

```diff
-     var Qc = Gk(44306);
+     var LU = yF(44388);
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4853` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4812) · [Before (L4853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4853)

```diff
-       return (0, Qc.c)(), (0, lk.Kf)(kk, mk, Gk, Qk)
+       return (0, LU.c)(), (0, vF.zf)(FF, LF, yF, EF)
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4855-L4856` → after: `L4814-L4815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4814-L4815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4814-L4815) · [Before (L4855-L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4855-L4856)

```diff
-     var cc = Gk(43975),
-       xc = Gk(44317);
+     var EU = yF(44061),
+       VU = yF(44399);
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4869` → after: `L4828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4828) · [Before (L4869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4869)

```diff
-     const Uc = GQ.e;
+     const JU = FE.f;
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4872-L4873` → after: `L4831-L4832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4831-L4832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831-L4832) · [Before (L4872-L4873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4872-L4873)

```diff
-       const mk = GQ.d[kk],
-         Gk = mk && GQ.e[mk.mainMultiblock];
+       const LF = FE.c[FF],
+         yF = LF && FE.f[LF.mainMultiblock];
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4883` → after: `L4842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4842) · [Before (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4883)

```diff
-       if (null === kk || void 0 === kk) return lk._c;
+       if (null === FF || void 0 === FF) return vF.Wc;
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4885` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4844) · [Before (L4885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4885)

```diff
-       return Number.isInteger(mk) && mk >= -2147483648 && mk <= 2147483647 && String(mk) === String(kk) ? mk : lk._c
+       return Number.isInteger(LF) && LF >= -2147483648 && LF <= 2147483647 && String(LF) === String(FF) ? LF : vF.Wc
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4889` → after: `L4848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4848) · [Before (L4889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4889)

```diff
-       return (0, lk.Qf)(kk, 0, mk, null !== Gk && void 0 !== Gk ? Gk : Number.NaN)
+       return (0, vF.Hf)(FF, 0, LF, null !== yF && void 0 !== yF ? yF : Number.NaN)
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4893` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852) · [Before (L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4893)

```diff
-         this.deps = kk, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new mc((() => thi … [truncated]
+         this.deps = FF, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new dV((() => thi … [truncated]
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4897` → after: `L4856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4856) · [Before (L4897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4897)

```diff
-           null !== mk && hc(mk, 0, cc.b.GameCodeMessage, (0, iG.h)((0, cc.u)(kk)))
+           null !== LF && yU(LF, 0, EU.d.GameCodeMessage, (0, qy.h)((0, EU.B)(FF)))
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4900` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4859) · [Before (L4900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4900)

```diff
-           Xe: (kk, mk) => {
+           yJ: (FF, LF) => {
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4909` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4868) · [Before (L4909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909)

```diff
-         if (!this.isLocal(kk)) throw new Error(`Attempted to ${mk} for a player that is not the local player`)
+         if (!this.isLocal(FF)) throw new Error(`Attempted to ${LF} for a player that is not the local player`)
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4912-L4913` → after: `L4871-L4872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4871-L4872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871-L4872) · [Before (L4912-L4913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4912-L4913)

```diff
-         const mk = this.api.zC(kk);
-         if (!mk) throw new Error(`Entity ${kk} has no replicated position`);
+         const LF = this.api.YM(FF);
+         if (!LF) throw new Error(`Entity ${FF} has no replicated position`);
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4931` → after: `L4890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4890) · [Before (L4931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4931)

```diff
-         this.assertLocal(kk, "open shop"), Jk.l.Ij("showShopFromServer", {
+         this.assertLocal(FF, "open shop"), uF.j.Hr("showShopFromServer", {
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4933` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4892) · [Before (L4933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4933)

```diff
-           fk: Gk
+           TF: yF
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4942` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901) · [Before (L4942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4942)

```diff
-         Jk.l.Ij("chat", {
+         uF.j.Hr("chat", {
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4951` → after: `L4910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4910) · [Before (L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4951)

```diff
-         return mk === lk._c ? void 0 : (0, Ah.g)(this.api, mk)
+         return LF === vF.Wc ? void 0 : (0, lV.f)(this.api, LF)
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4955` → after: `L4914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4914) · [Before (L4955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4955)

```diff
-         return Gk !== lk._c && (0, Ah.f)(this.api, Gk, mk)
+         return yF !== vF.Wc && (0, lV.e)(this.api, yF, LF)
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4964` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4923) · [Before (L4964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4964)

```diff
-         if (!this.chunks.dataCleared(kk, mk, Gk)) return (0, Ah.d)(this.api, kk, mk, Gk)
+         if (!this.chunks.dataCleared(FF, LF, yF)) return (0, lV.b)(this.api, FF, LF, yF)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4971-L4972` → after: `L4930-L4931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4930-L4931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4930-L4931) · [Before (L4971-L4972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4971-L4972)

```diff
-         if (!Object.hasOwn(lk.ld, Gk)) throw new Error(`Unknown other-entity setting ${Gk}`);
-         const hk = lk.ld[Gk],
+         if (!Object.hasOwn(vF.bd, yF)) throw new Error(`Unknown other-entity setting ${yF}`);
+         const VF = vF.bd[yF],
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4974` → after: `L4933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4933) · [Before (L4974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974)

```diff
-         if (ck === lk._c || !this.deps.beforeWrite()) return;
+         if (UF === vF.Wc || !this.deps.beforeWrite()) return;
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4976` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4935) · [Before (L4976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4976)

```diff
-         if (xk.length > 16384) throw new Error(`The other-entity setting ${Gk}'s value is over 16384 bytes`);
+         if (ZF.length > 16384) throw new Error(`The other-entity setting ${yF}'s value is over 16384 bytes`);
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4989` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4948) · [Before (L4989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4989)

```diff
-         if (1 === lk.vb.headingIsDrawn(mk, 0)) return lk.vb.heading(mk, 0);
+         if (1 === vF.mb.headingIsDrawn(LF, 0)) return vF.mb.heading(LF, 0);
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4991` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4950) · [Before (L4991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4991)

```diff
-         return this.isLocal(kk) && 0 === (lk.r.playerFlags(Gk, 0) & lk.Dd.FreeCam) ? lk.r.heading(Gk, 0) : null
+         return this.isLocal(FF) && 0 === (vF.v.playerFlags(yF, 0) & vF.xd.FreeCam) ? vF.v.heading(yF, 0) : null
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4995-L4996` → after: `L4954-L4955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4954-L4955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4954-L4955) · [Before (L4995-L4996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4995-L4996)

```diff
-           Gk = mk ? lk.vb.eyeHeight(mk, 0) : 0;
-         return Gk > 0 ? Gk : null
+           yF = LF ? vF.mb.eyeHeight(LF, 0) : 0;
+         return yF > 0 ? yF : null
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5000` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4959) · [Before (L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5000)

```diff
-         return mk ? lk.vb.opacity(mk, 0) : 1
+         return LF ? vF.mb.opacity(LF, 0) : 1
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5004` → after: `L4963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4963) · [Before (L5004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5004)

```diff
-         return null !== Gk && 0 !== (lk.vb.armourWorn(Gk, 0) & 1 << Mk.e.indexOf(mk))
+         return null !== yF && 0 !== (vF.mb.armourWorn(yF, 0) & 1 << AF.b.indexOf(LF))
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5008` → after: `L4967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4967) · [Before (L5008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5008)

```diff
-         return mk === lk._c || this.api.queries.directorEntity(mk) < lk.vb.BYTES ? null : this.api.scratchData(lk.vb.BYTES, "the drawn DirectorEntity")
+         return LF === vF.Wc || this.api.queries.directorEntity(LF) < vF.mb.BYTES ? null : this.api.scratchData(vF.mb.BYTES, "the drawn DirectorEntity")
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5012` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4971) · [Before (L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5012)

```diff
-         return mk !== lk._c && 1 === this.api.queries.entityDrawn(mk)
+         return LF !== vF.Wc && 1 === this.api.queries.entityDrawn(LF)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5015` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974) · [Before (L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5015)

```diff
-         return xc.h.ids()
+         return VU.g.ids()
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5019` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4978) · [Before (L5019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5019)

```diff
-         return null !== (mk = (0, xc.i)(kk)) && void 0 !== mk ? mk : null
+         return null !== (LF = (0, VU.h)(FF)) && void 0 !== LF ? LF : null
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5022-L5025` → after: `L4981-L4984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4981-L4984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4981-L4984) · [Before (L5022-L5025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5022-L5025)

```diff
-         const kk = lk.r.playerFlags(this.api.apiView, 0);
-         return 0 === (kk & lk.Dd.Replay) && this.api.readDrawnPosition(this.api.localId, dc) ? {
-           onGround: 0 !== (kk & lk.Dd.OnGround),
-           jumpHeld: 0 !== (kk & lk.Dd.JumpHeld)
+         const FF = vF.v.playerFlags(this.api.apiView, 0);
+         return 0 === (FF & vF.xd.Replay) && this.api.readDrawnPosition(this.api.localId, pU) ? {
+           onGround: 0 !== (FF & vF.xd.OnGround),
+           jumpHeld: 0 !== (FF & vF.xd.JumpHeld)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5029` → after: `L4988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4988) · [Before (L5029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5029)

```diff
-         return !tQ(kk = this.deps.localPhysicsType()) && kk !== uk.o.SLEEPING;
+         return !hE(FF = this.deps.localPhysicsType()) && FF !== PF.n.SLEEPING;
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5047` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5006) · [Before (L5047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5047)

```diff
-         const Gk = (0, WQ.b)(BQ.b.get("crosshairGameView"), BQ.b.get("crosshairShownOverride"));
+         const yF = (0, oE.c)(zE.b.get("crosshairGameView"), zE.b.get("crosshairShownOverride"));
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5052-L5054` → after: `L5011-L5013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5011-L5013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5011-L5013) · [Before (L5052-L5054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5052-L5054)

```diff
-           xk = 0 === (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.ZoomFirstPerson),
-           Hk = null !== (mk = this.tables.getClientOption("gunshotOrigin")) && void 0 !== mk ? mk : null;
-         return (0, WQ.h)({
+           ZF = 0 === (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.ZoomFirstPerson),
+           pF = null !== (LF = this.tables.getClientOption("gunshotOrigin")) && void 0 !== LF ? LF : null;
+         return (0, oE.f)({
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5077` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036) · [Before (L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5077)

```diff
-         if (this.isLocal(kk)) return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.Crouching);
+         if (this.isLocal(FF)) return 0 !== (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.Crouching);
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5079` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5038) · [Before (L5079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5079)

```diff
-         return mk !== lk._c && 1 === this.api.queries.entityCrouching(mk)
+         return LF !== vF.Wc && 1 === this.api.queries.entityCrouching(LF)
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5085` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5044) · [Before (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5085)

```diff
-         return 0 !== (lk.r.playerFlags(this.api.apiView, 0) & lk.Dd.AttemptingBreak)
+         return 0 !== (vF.v.playerFlags(this.api.apiView, 0) & vF.xd.AttemptingBreak)
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5088` → after: `L5047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5047) · [Before (L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5088)

```diff
-         return this.live.jB()
+         return this.live.VY()
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5092` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5051) · [Before (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5092)

```diff
-         for (let mk = 0; mk < 3; mk++) jc.origin[mk] = lk.r.emk(kk, 0, mk), jc.direction[mk] = lk.r.actionDir(kk, 0, mk);
+         for (let LF = 0; LF < 3; LF++) HU.origin[LF] = vF.v.oLF(FF, 0, LF), HU.direction[LF] = vF.v.actionDir(FF, 0, LF);
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5108-L5109` → after: `L5067-L5068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5067-L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5067-L5068) · [Before (L5108-L5109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5108-L5109)

```diff
-       Xmk(kk, mk, Gk, Qk, hk) {
-         return 1 === this.api.queries.terrainBlocked(Qk, kk, mk, Gk, lc(null !== hk && void 0 !== hk ? hk : null))
+       sLF(FF, LF, yF, EF, VF) {
+         return 1 === this.api.queries.terrainBlocked(EF, FF, LF, yF, eU(null !== VF && void 0 !== VF ? VF : null))
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5127` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5086) · [Before (L5127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5127)

```diff
-         return this.chunks.vH(kk, mk, Gk)
+         return this.chunks.Hp(FF, LF, yF)
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5133` → after: `L5092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5092) · [Before (L5133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5133)

```diff
-         return 1 === Qk ? xk : xk.rate(Qk)
+         return 1 === EF ? ZF : ZF.rate(EF)
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5142` → after: `L5101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5101) · [Before (L5142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5142)

```diff
-             (0, Gh.h)((() => {
+             (0, FV.i)((() => {
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5153` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5112) · [Before (L5153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5153)

```diff
-         (0, Jh.h)(kk)
+         (0, ZV.g)(FF)
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5158-L5161` → after: `L5117-L5120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5117-L5120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5117-L5120) · [Before (L5158-L5161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5158-L5161)

```diff
-         if (!xk) return uh.b;
-         const Hk = null === Gk || void 0 === Gk ? void 0 : Gk.Ek,
-           Jk = null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.maxHearDist) && void 0 !== hk ? hk : 15,
-           dk = null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.refDistance) && void 0 !== ck ? ck : 3;
+         if (!ZF) return kV.e;
+         const pF = null === yF || void 0 === yF ? void 0 : yF.WF,
+           uF = null !== (VF = null === yF || void 0 === yF ? void 0 : yF.maxHearDist) && void 0 !== VF ? VF : 15,
+           HF = null !== (UF = null === yF || void 0 === yF ? void 0 : yF.refDistance) && void 0 !== UF ? UF : 3;
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5167` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5126) · [Before (L5167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167)

```diff
-             if (!this.api.readPosition(kk, Hc)) return uh.b;
+             if (!this.api.readPosition(FF, UU)) return kV.e;
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5177-L5178` → after: `L5136-L5137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5136-L5137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5136-L5137) · [Before (L5177-L5178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5177-L5178)

```diff
-           if (0 === lk.r.viewProj(kk, 0, 3) && 0 === lk.r.viewProj(kk, 0, 7) && 0 === lk.r.viewProj(kk, 0, 11)) return null;
-           for (let mk = 0; mk < 3; mk++) Jc[mk] = lk.r.eye(kk, 0, mk)
+           if (0 === vF.v.viewProj(FF, 0, 3) && 0 === vF.v.viewProj(FF, 0, 7) && 0 === vF.v.viewProj(FF, 0, 11)) return null;
+           for (let LF = 0; LF < 3; LF++) ZU[LF] = vF.v.eye(FF, 0, LF)
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5180` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5139) · [Before (L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5180)

```diff
-         return Number.isFinite(Jc[0] + Jc[1] + Jc[2]) ? Jc : null
+         return Number.isFinite(ZU[0] + ZU[1] + ZU[2]) ? ZU : null
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5183` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5142) · [Before (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5183)

```diff
-         if (!Number.isInteger(Qk) || Qk < 0 || Qk > 65535) throw new Error(`Invalid block id ${Qk}`);
+         if (!Number.isInteger(EF) || EF < 0 || EF > 65535) throw new Error(`Invalid block id ${EF}`);
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5189` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148) · [Before (L5189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5189)

```diff
-         if (1 === this.api.queries.IM(hk, ck, xk, Qk)) {
+         if (1 === this.api.queries.eA(VF, UF, ZF, EF)) {
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5198` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5157) · [Before (L5198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5198)

```diff
-         return (0, NQ.c)(BQ.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, kk)
+         return (0, BE.i)(zE.b.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, FF)
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5221` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5180) · [Before (L5221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5221)

```diff
-                 look: lk.$b.FlatOnTop,
+                 look: vF.Nb.FlatOnTop,
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5224` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5183) · [Before (L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5224)

```diff
-                 look: lk.$b.FlatOpaque,
+                 look: vF.Nb.FlatOpaque,
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5227` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5186) · [Before (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227)

```diff
-                 look: lk.$b.Flat,
+                 look: vF.Nb.Flat,
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5232` → after: `L5191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5191) · [Before (L5232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5232)

```diff
-                 look: lk.$b.Chevrons, colour: [...kh(kk.colour), kk.alpha]
+                 look: vF.Nb.Chevrons, colour: [...iE(FF.colour), FF.alpha]
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5236` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5195) · [Before (L5236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5236)

```diff
-                 look: lk.$b.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: vF.Nb.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5248` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207) · [Before (L5248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5248)

```diff
-             const mk = null !== (Hk = kk.uvs) && void 0 !== Hk ? Hk : [];
+             const LF = null !== (pF = FF.uvs) && void 0 !== pF ? pF : [];
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5251` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5210) · [Before (L5251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5251)

```diff
-               xk.setFloat32(4 * (3 * Gk + kk), null !== (Jk = mk[kk]) && void 0 !== Jk ? Jk : 0, !0)
+               ZF.setFloat32(4 * (3 * yF + FF), null !== (uF = LF[FF]) && void 0 !== uF ? uF : 0, !0)
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5256-L5257` → after: `L5215-L5216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5215-L5216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5215-L5216) · [Before (L5256-L5257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5256-L5257)

```diff
-         }(kk, (0, mQ.k)(mk));
-         return (0, lk.te)(hk, 0, Qk, ck, xk, Gk, Hk, kk.indices.length, Jk) && this.liveMeshes.add(Qk), Qk
+         }(FF, (0, dy.n)(LF));
+         return (0, vF.xe)(VF, 0, EF, UF, ZF, yF, pF, FF.indices.length, uF) && this.liveMeshes.add(EF), EF
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5264-L5266` → after: `L5223-L5225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5223-L5225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5223-L5225) · [Before (L5264-L5266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5264-L5266)

```diff
-         mk.anchor && (hk |= lk.cc.Anchor, Mc[0] = mk.anchor[0], Mc[1] = mk.anchor[1], Mc[2] = mk.anchor[2]), void 0 !== mk.visible && (hk |= lk.cc.Visible), mk.uvOffset && (hk |= lk.cc.UvOffset, nc[0] = mk.uvOffset[0], nc[1] = mk.uvOffset[1]);
-         const ck = null !== (Gk = mk.visibility) && void 0 !== Gk ? Gk : 1;
-         void 0 !== mk.visibility && (hk |= lk.cc.Visibility), mk.scale && (hk |= lk.cc.Scale, ec[0] = mk.scale[0], ec[1] = mk.scale[1], ec[2] = mk.scale[2]), 0 !== hk && (0, lk.we)(Qk, 0, kk, hk, mk.visible ? 1 : 0, Mc, nc, ck, ec)
+         LF.anchor && (VF |= vF.Qb.Anchor, NU[0] = LF.anchor[0], NU[1] = LF.anchor[1], NU[2] = LF.anchor[2]), void 0 !== LF.visible && (VF |= vF.Qb.Visible), LF.uvOffset && (VF |= vF.Qb.UvOffset, rU[0] = LF.uvOffset[0], rU[1] = LF.uvOffset[1]);
+         const UF = null !== (yF = LF.visibility) && void 0 !== yF ? yF : 1;
+         void 0 !== LF.visibility && (VF |= vF.Qb.Visibility), LF.scale && (VF |= vF.Qb.Scale, AU[0] = LF.scale[0], AU[1] = LF.scale[1], AU[2] = LF.scale[2]), 0 !== VF && (0, vF.Ae)(EF, 0, FF, VF, LF.visible ? 1 : 0, NU, rU, UF, AU)
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5270` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5229) · [Before (L5270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5270)

```diff
-         mk && !(0, lk.ue)(mk, 0, kk) || this.liveMeshes.delete(kk)
+         LF && !(0, vF.ze)(LF, 0, FF) || this.liveMeshes.delete(FF)
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5325` → after: `L5284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5284) · [Before (L5325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5325)

```diff
-         const mk = `${kk.colour} ${kk.alpha}`;
+         const LF = `${FF.colour} ${FF.alpha}`;
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5361` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5320) · [Before (L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5361)

```diff
-         const Gk = 4 * Math.max(0, Math.min(mk, mQ.j));
+         const yF = 4 * Math.max(0, Math.min(LF, dy.k));
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5372` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5331) · [Before (L5372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5372)

```diff
-         for (; Gk < kk.length && (0, lk.He)(mk, 0, kk[Gk]);) Gk++;
+         for (; yF < FF.length && (0, vF.Ge)(LF, 0, FF[yF]);) yF++;
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5376` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5335) · [Before (L5376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5376)

```diff
-           (Qk ? (0, lk.Sf)(mk, 0, Qk.width, Qk.alpha, 1, Qk.endAtSolidFace ? 1 : 0) : (0, lk.Sf)(mk, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (EF ? (0, vF.Lf)(LF, 0, EF.width, EF.alpha, 1, EF.endAtSolidFace ? 1 : 0) : (0, vF.Lf)(LF, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5379` → after: `L5338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5338) · [Before (L5379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5379)

```diff
-         void 0 !== hk && (0, lk.Nf)(mk, 0, null !== hk && void 0 !== hk ? hk : 0, null === hk ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== VF && (0, vF.Ef)(LF, 0, null !== VF && void 0 !== VF ? VF : 0, null === VF ? 1 : 0) && (this.pendingFar = void 0);
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5381` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5340) · [Before (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381)

```diff
-         void 0 !== ck && (0, lk.ge)(mk, 0, ck.direction, ck.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, lk.Wf)(mk, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== UF && (0, vF.fe)(LF, 0, UF.direction, UF.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, vF.Sf)(LF, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5386` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5345) · [Before (L5386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5386)

```diff
-         Gk && Qk !== lk._c && (0, lk.bg)(Gk, 0, Qk, mk)
+         yF && EF !== vF.Wc && (0, vF.Zf)(yF, 0, EF, LF)
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5391` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5350) · [Before (L5391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5391)

```diff
-         Gk && Qk !== lk._c && pc(Gk, Qk, mk)
+         yF && EF !== vF.Wc && bU(yF, EF, LF)
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5407` → after: `L5366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5366) · [Before (L5407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5407)

```diff
-         return mk !== lk._c && 1 === this.api.queries.entityInteractable(mk)
+         return LF !== vF.Wc && 1 === this.api.queries.entityInteractable(LF)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5420` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5379) · [Before (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5420)

```diff
-           return null !== kk && void 0 !== kk ? kk : null
+           return null !== FF && void 0 !== FF ? FF : null
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5427` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5386) · [Before (L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427)

```diff
-         return Zc[0] = lk.r.eye(kk, 0, 0), Zc[1] = lk.r.eye(kk, 0, 1), Zc[2] = lk.r.eye(kk, 0, 2), Zc
+         return uU[0] = vF.v.eye(FF, 0, 0), uU[1] = vF.v.eye(FF, 0, 1), uU[2] = vF.v.eye(FF, 0, 2), uU
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5430` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5389) · [Before (L5430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5430)

```diff
-         return lk.r.cameraFar(this.api.apiView, 0)
+         return vF.v.cameraFar(this.api.apiView, 0)
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5443` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5402) · [Before (L5443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5443)

```diff
-         this.pendingTurn = mk && !(0, lk.ge)(mk, 0, kk.direction, kk.ms) ? kk : void 0
+         this.pendingTurn = LF && !(0, vF.fe)(LF, 0, FF.direction, FF.ms) ? FF : void 0
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5448` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5407) · [Before (L5448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5448)

```diff
-         mk && Gk !== lk._c && (0, lk.ie)(mk, 0, Gk)
+         LF && yF !== vF.Wc && (0, vF.ie)(LF, 0, yF)
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5453-L5455` → after: `L5412-L5414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5412-L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5412-L5414) · [Before (L5453-L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5453-L5455)

```diff
-         return null !== Gk && hc(Gk, 0, cc.b.Chat, (0, iG.h)((0, cc.j)({
-           ej: kk,
-           Xj: mk
+         return null !== yF && yU(yF, 0, EU.d.Chat, (0, qy.h)((0, EU.q)({
+           xN: FF,
+           TN: LF
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5467` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5426) · [Before (L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5467)

```diff
-           Hk = hk.vH(kk, mk, Gk),
+           pF = VF.Hp(FF, LF, yF),
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5470-L5471` → after: `L5429-L5430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5429-L5430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5429-L5430) · [Before (L5470-L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5470-L5471)

```diff
-           const [Qk, ck, dk] = [kk - Jk.x, mk - Jk.y, Gk - Jk.z], Zk = Uc[hk.vH(Qk, ck, dk)], jk = null === Zk || void 0 === Zk ? void 0 : Zk.positions.some((kk => kk.id === Hk && kk.x === Jk.x && kk.y === Jk.y && kk.z === Jk.z));
-           for (const kk of (jk && Zk ? Zk : Jk.main).positions) hk.vH(Qk + kk.x, ck + kk.y, dk + kk.z) === kk.id && xk(Qk + kk.x, ck + kk.y, dk + kk.z, 0, kk.id)
+           const [EF, UF, HF] = [FF - uF.x, LF - uF.y, yF - uF.z], NF = JU[VF.Hp(EF, UF, HF)], rF = null === NF || void 0 === NF ? void 0 : NF.positions.some((FF => FF.id === pF && FF.x === uF.x && FF.y === uF.y && FF.z === uF.z));
+           for (const FF of (rF && NF ? NF : uF.main).positions) VF.Hp(EF + FF.x, UF + FF.y, HF + FF.z) === FF.id && ZF(EF + FF.x, UF + FF.y, HF + FF.z, 0, FF.id)
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5477` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5436) · [Before (L5477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5477)

```diff
-             xk(Qk, ck, Hk, jk.id, hk.vH(Qk, ck, Hk))
+             ZF(EF, UF, pF, rF.id, VF.Hp(EF, UF, pF))
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5481` → after: `L5440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5440) · [Before (L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5481)

```diff
-           let Jk = hk.vH(kk, mk + 1, Gk);
+           let uF = VF.Hp(FF, LF + 1, yF);
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5493` → after: `L5452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5452) · [Before (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5493)

```diff
-         return 0 !== hk && 0 !== ck && Qk.blockRootId(kk) === Qk.blockRootId(mk) ? xk && Gk !== ck ? ck : void 0 : 0 === ck || !xk && 0 !== Gk ? xk ? 0 : void 0 : ck
+         return 0 !== VF && 0 !== UF && EF.blockRootId(FF) === EF.blockRootId(LF) ? ZF && yF !== UF ? UF : void 0 : 0 === UF || !ZF && 0 !== yF ? ZF ? 0 : void 0 : UF
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5496` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5455) · [Before (L5496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5496)

```diff
-     const Cc = lk.qc + lk.tc * lk.zc.BYTES,
+     const QU = vF.dc + vF.hc * vF.nc.BYTES,
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5501-L5502` → after: `L5460-L5461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5460-L5461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5460-L5461) · [Before (L5501-L5502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5501-L5502)

```diff
-         UH: 0,
-         AJ: null,
+         xZ: 0,
+         ku: null,
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5506` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5465) · [Before (L5506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5506)

```diff
-         get: () => () => lk.hd
+         get: () => () => vF.ad
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5518` → after: `L5477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5477) · [Before (L5518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5518)

```diff
-         this.deps = kk, this.am = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(lk.tc), this.ids = new Uint16Array(lk.tc), this.amounts = new Uint16Array(lk.tc), this.attrRead = new Float64Array(lk.tc).fill(-1 … [truncated]
+         this.deps = FF, this.kL = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(vF.hc), this.ids = new Uint16Array(vF.hc), this.amounts = new Uint16Array(vF.hc), this.attrRead = new Float64Array(vF.hc).fill(-1 … [truncated]
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5534` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5493) · [Before (L5534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5534)

```diff
-         return Number.isInteger(kk) && kk >= 0 && kk < this.len && 0 !== this.ids[kk] && null !== (mk = this.facades[kk]) && void 0 !== mk ? mk : null
+         return Number.isInteger(FF) && FF >= 0 && FF < this.len && 0 !== this.ids[FF] && null !== (LF = this.facades[FF]) && void 0 !== LF ? LF : null
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5541` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5500) · [Before (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541)

```diff
-         for (let mk = 0; mk < Math.min(lk.rd, this.len); mk++) kk.push(this.slot(mk));
+         for (let LF = 0; LF < Math.min(vF.gd, this.len); LF++) FF.push(this.slot(LF));
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5546` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5505) · [Before (L5546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5546)

```diff
-         for (let mk = 0; mk < Math.min(lk.rd - lk.f, this.len); mk++) 0 === this.ids[mk] && kk++;
+         for (let LF = 0; LF < Math.min(vF.gd - vF.i, this.len); LF++) 0 === this.ids[LF] && FF++;
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5551` → after: `L5510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5510) · [Before (L5551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5551)

```diff
-         for (let Qk = 0; Qk < Math.min(lk.rd, this.len); Qk++) {
+         for (let EF = 0; EF < Math.min(vF.gd, this.len); EF++) {
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5554` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5513) · [Before (L5554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5554)

```diff
-           if ((null === hk || void 0 === hk ? void 0 : hk.name) === kk) mk += null !== (Gk = hk.amount) && void 0 !== Gk ? Gk : 1
+           if ((null === VF || void 0 === VF ? void 0 : VF.name) === FF) LF += null !== (yF = VF.amount) && void 0 !== yF ? yF : 1
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5560` → after: `L5519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5519) · [Before (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5560)

```diff
-         return null !== (mk = this.instances[kk]) && void 0 !== mk ? mk : 0
+         return null !== (LF = this.instances[FF]) && void 0 !== LF ? LF : 0
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5581` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5540) · [Before (L5581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5581)

```diff
-         this.am[0] = kk, this.am[1] = mk, this.am[2] = Gk, this.version++
+         this.kL[0] = FF, this.kL[1] = LF, this.kL[2] = yF, this.version++
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5585-L5587` → after: `L5544-L5546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5544-L5546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5544-L5546) · [Before (L5585-L5587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5585-L5587)

```diff
-           mk = lk.r.inventoryViewPtr(kk, 0),
-           Gk = lk.r.inventoryVersion(kk, 0),
-           Qk = lk.r.selectedSlot(kk, 0);
+           LF = vF.v.inventoryViewPtr(FF, 0),
+           yF = vF.v.inventoryVersion(FF, 0),
+           EF = vF.v.selectedSlot(FF, 0);
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5589` → after: `L5548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5548) · [Before (L5589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5589)

```diff
-         const hk = lk.r.slotIcon(kk, 0);
+         const VF = vF.v.slotIcon(FF, 0);
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5593` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5552) · [Before (L5593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593)

```diff
-           xk = ck ? Math.min(ck.getUint32(0, !0), lk.tc) : 0;
+           ZF = UF ? Math.min(UF.getUint32(0, !0), vF.hc) : 0;
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5596-L5598` → after: `L5555-L5557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5555-L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5555-L5557) · [Before (L5596-L5598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5596-L5598)

```diff
-         for (let Jk = 0; Jk < lk.tc; Jk++) {
-           const kk = lk.qc + Jk * lk.zc.BYTES,
-             mk = null !== ck && Jk < xk ? lk.zc.item(ck, kk) : 0;
+         for (let uF = 0; uF < vF.hc; uF++) {
+           const FF = vF.dc + uF * vF.nc.BYTES,
+             LF = null !== UF && uF < ZF ? vF.nc.item(UF, FF) : 0;
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5603-L5604` → after: `L5562-L5563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5562-L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5562-L5563) · [Before (L5603-L5604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5603-L5604)

```diff
-           const Gk = lk.zc.amount(ck, kk),
-             Qk = lk.zc.attrVersion(ck, kk);
+           const yF = vF.nc.amount(UF, FF),
+             EF = vF.nc.attrVersion(UF, FF);
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5640` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5599) · [Before (L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5640)

```diff
-           Jk += 8 + (0, Uk.Le)(mk);
+           uF += 8 + (0, eF.Qe)(LF);
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5666-L5667` → after: `L5625-L5626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5625-L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5625-L5626) · [Before (L5666-L5667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5666-L5667)

```diff
-           Hk = xk === lk.hd ? lk.Pb : null !== (hk = null === (ck = this.extras()) || void 0 === ck ? void 0 : ck[1]) && void 0 !== hk ? hk : lk.Pb;
-         return this.settle(xk), Hk === lk.Pb ? null : Hk
+           pF = ZF === vF.ad ? vF.Db : null !== (VF = null === (UF = this.extras()) || void 0 === UF ? void 0 : UF[1]) && void 0 !== VF ? VF : vF.Db;
+         return this.settle(ZF), pF === vF.Db ? null : pF
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5694` → after: `L5653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5653) · [Before (L5694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5694)

```diff
-         const Hk = ck === lk.hd ? null : this.extras();
+         const pF = UF === vF.ad ? null : this.extras();
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5698-L5699` → after: `L5657-L5658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5657-L5658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5657-L5658) · [Before (L5698-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5698-L5699)

```diff
-             UH: kk,
-             AJ: mk === lk.Pb ? null : mk,
+             xZ: FF,
+             ku: LF === vF.Db ? null : LF,
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5722` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5681) · [Before (L5722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5722)

```diff
-           if (xk.length > 1024) return ck(new Error(`The crafting station ${kk}'s name is over 1024 bytes`)), null;
+           if (ZF.length > 1024) return UF(new Error(`The crafting station ${FF}'s name is over 1024 bytes`)), null;
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5728-L5729` → after: `L5687-L5688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5687-L5688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5687-L5688) · [Before (L5728-L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5728-L5729)

```diff
-           Jk = hk.queries.craftingView(null !== (Qk = null === xk || void 0 === xk ? void 0 : xk.length) && void 0 !== Qk ? Qk : 0, Hk ? mk : 0, Hk ? Gk : 0);
-         return Jk < lk.mb.BYTES ? (hk.reportCorruption(`crafting_view's answer of ${Jk} bytes`), null) : hk.memoryData(hk.scratch(), Jk, 1, "crafting_view's answer")
+           uF = VF.queries.craftingView(null !== (EF = null === ZF || void 0 === ZF ? void 0 : ZF.length) && void 0 !== EF ? EF : 0, pF ? LF : 0, pF ? yF : 0);
+         return uF < vF.eb.BYTES ? (VF.reportCorruption(`crafting_view's answer of ${uF} bytes`), null) : VF.memoryData(VF.scratch(), uF, 1, "crafting_view's answer")
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5742-L5743` → after: `L5701-L5702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5701-L5702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5701-L5702) · [Before (L5742-L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5742-L5743)

```diff
-         if (kk === lk.gd)(0, Qc.c)();
-         else if (kk !== lk.hd) {
+         if (FF === vF.Zc)(0, LU.c)();
+         else if (FF !== vF.ad) {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5746-L5747` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5705-L5706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5705-L5706) · [Before (L5746-L5747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5746-L5747)

```diff
-             return (0, Qc.c)(), (0, lk.mg)(kk, mk, Gk)
-           }(mk, 0, kk) || this.deps.onError(new Error(`Sync op ${kk}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, LU.c)(), (0, vF.fg)(FF, LF, yF)
+           }(LF, 0, FF) || this.deps.onError(new Error(`Sync op ${FF}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5749` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5708) · [Before (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5749)

```diff
-         return this.stopped || this.refresh(), kk !== lk.hd
+         return this.stopped || this.refresh(), FF !== vF.ad
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5756` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5715) · [Before (L5756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5756)

```diff
-       wc = 1.2 * OG.f.de,
+       IU = 1.2 * Ky.g.jC,
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5764` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5723) · [Before (L5764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5764)

```diff
-       return mk || (Kc.size >= 64 && Kc.clear(), mk = Ec.encode(`{"emitRate":${kk}}`), Kc.set(kk, mk)), mk
+       return LF || (cU.size >= 64 && cU.clear(), LF = DU.encode(`{"emitRate":${FF}}`), cU.set(FF, LF)), LF
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5768` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5727) · [Before (L5768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5768)

```diff
-       return Number.isFinite(kk) && kk > 0 ? kk : 0
+       return Number.isFinite(FF) && FF > 0 ? FF : 0
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5784` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5743) · [Before (L5784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5784)

```diff
-       return kk.length > lk.zd.MaxOpts ? (Gk(new Error(`${mk}'s particle opts are over ${lk.zd.MaxOpts} bytes of JSON`)), null) : kk
+       return FF.length > vF.td.MaxOpts ? (yF(new Error(`${LF}'s particle opts are over ${vF.td.MaxOpts} bytes of JSON`)), null) : FF
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5809-L5810` → after: `L5768-L5769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5768-L5769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5768-L5769) · [Before (L5809-L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5809-L5810)

```diff
-           hk = null !== (Gk = mk.half) && void 0 !== Gk ? Gk : Dc;
-         if (!Qk || this.live >= lk.zd.MaxLiveKeys || this.nextKey > lk.zd.MaxKey || !Bc(mk.pos, hk)) return Vc;
+           VF = null !== (yF = LF.half) && void 0 !== yF ? yF : PU;
+         if (!EF || this.live >= vF.td.MaxLiveKeys || this.nextKey > vF.td.MaxKey || !zU(LF.pos, VF)) return sU;
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5824-L5826` → after: `L5783-L5785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5783-L5785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5783-L5785) · [Before (L5824-L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5824-L5826)

```diff
-               gravity: null !== (mk = kk.gravity) && void 0 !== mk ? mk : Dc,
-               dir1: null !== (Gk = kk.dir1) && void 0 !== Gk ? Gk : uc,
-               dir2: null !== (Qk = kk.dir2) && void 0 !== Qk ? Qk : uc,
+               gravity: null !== (LF = FF.gravity) && void 0 !== LF ? LF : PU,
+               dir1: null !== (yF = FF.dir1) && void 0 !== yF ? yF : kU,
+               dir2: null !== (EF = FF.dir2) && void 0 !== EF ? EF : kU,
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5833-L5834` → after: `L5792-L5793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5792-L5793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5792-L5793) · [Before (L5833-L5834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5833-L5834)

```diff
-           Hk = kk.isLocal ? lk.zd.Local : 0;
-         return xk && (0, lk.ef)(Qk, 0, ck, 0, lk.zd.PresetNone, Hk, Yc, Oc, xk) ? (this.nextKey++, this.live++, this.started = !0, new Ac(this, this.session, ck, kk, hk)) : Vc
+           pF = FF.isLocal ? vF.td.Local : 0;
+         return ZF && (0, vF.$e)(EF, 0, UF, 0, vF.td.PresetNone, pF, WU, KU, ZF) ? (this.nextKey++, this.live++, this.started = !0, new lU(this, this.session, UF, FF, VF)) : sU
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5846` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5805) · [Before (L5846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5846)

```diff
-         hk && (0, lk.$e)(mk, 0, 0, lk.zd.PresetNone, lk.zd.HasBox, 0, Yc, Oc, hk)
+         VF && (0, vF.We)(LF, 0, 0, vF.td.PresetNone, vF.td.HasBox, 0, WU, KU, VF)
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5850-L5851` → after: `L5809-L5810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5809-L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5809-L5810) · [Before (L5850-L5851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5850-L5851)

```diff
-           hk = Math.min(Math.floor(Gk), lk.zd.MaxBurst);
-         if (!Qk || !Object.hasOwn(lk.ec, kk) || !(hk > 0)) return;
+           VF = Math.min(Math.floor(yF), vF.td.MaxBurst);
+         if (!EF || !Object.hasOwn(vF.Tb, FF) || !(VF > 0)) return;
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5854` → after: `L5813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5813) · [Before (L5854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5854)

```diff
-         Number.isFinite(Yc[0] + Yc[1] + Yc[2]) && (0, lk.$e)(Qk, 0, 0, lk.ec[kk], lk.zd.HasBox, hk, Yc, Oc, ac)
+         Number.isFinite(WU[0] + WU[1] + WU[2]) && (0, vF.We)(EF, 0, 0, vF.Tb[FF], vF.td.HasBox, VF, WU, KU, nU)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5859` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5818) · [Before (L5859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5859)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !kk || (0, lk.if)(kk, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !FF || (0, vF.df)(FF, 0)
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5869` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5828) · [Before (L5869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5869)

```diff
-         Gk && (0, lk.jf)(Gk, 0, mk) && this.live--
+         yF && (0, vF.ff)(yF, 0, LF) && this.live--
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5886` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5845) · [Before (L5886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5886)

```diff
-           Bc(kk, this.half) && (0, lk.lf)(Gk, 0, this.key, lk.zd.HasBox, Yc, Oc, ac)
+           zU(FF, this.half) && (0, vF.if)(yF, 0, this.key, vF.td.HasBox, WU, KU, nU)
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5892` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5851) · [Before (L5892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5892)

```diff
-         mk && Gk !== this.rate && (0, lk.lf)(mk, 0, this.key, 0, Dc, Dc, bc(Gk)) && (this.rate = Gk, this.emitted ||= Gk > 0)
+         LF && yF !== this.rate && (0, vF.if)(LF, 0, this.key, 0, PU, PU, mU(yF)) && (this.rate = yF, this.emitted ||= yF > 0)
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5896-L5897` → after: `L5855-L5856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5855-L5856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5855-L5856) · [Before (L5896-L5897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5896-L5897)

```diff
-           Gk = Math.min(Math.floor(kk), lk.zd.MaxBurst);
-         mk && Gk > 0 && (0, lk.$e)(mk, 0, this.key, lk.zd.PresetNone, 0, Gk, Dc, Dc, ac) && (this.emitted = !0)
+           yF = Math.min(Math.floor(FF), vF.td.MaxBurst);
+         LF && yF > 0 && (0, vF.We)(LF, 0, this.key, vF.td.PresetNone, 0, yF, PU, PU, nU) && (this.emitted = !0)
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5901` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5860) · [Before (L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5901)

```diff
-           hk = Math.min(Math.floor(Gk), lk.zd.MaxPoints, Math.floor(mk.length / 4));
+           VF = Math.min(Math.floor(yF), vF.td.MaxPoints, Math.floor(LF.length / 4));
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5903-L5904` → after: `L5862-L5863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5862-L5863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5862-L5863) · [Before (L5903-L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5903-L5904)

```diff
-         const ck = new Uint8Array(mk.buffer, mk.byteOffset, hk * lk.zd.PointBytes);
-         (0, lk.af)(Qk, 0, this.key, hk, kk, ck) && (this.emitted = !0)
+         const UF = new Uint8Array(LF.buffer, LF.byteOffset, VF * vF.td.PointBytes);
+         (0, vF._e)(EF, 0, this.key, VF, FF, UF) && (this.emitted = !0)
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5913` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5872) · [Before (L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5913)

```diff
-         (0, lk.lf)(Gk, 0, this.key, 0, Dc, Dc, Qk)
+         (0, vF.if)(yF, 0, this.key, 0, PU, PU, EF)
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5917` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5876) · [Before (L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917)

```diff
-         this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, lk.lf)(kk, 0, this.key, 0, Dc, Dc, bc(0)), setTimeout((() => {
+         this.stopped = !0, FF && (this.emitted ? (this.rate > 0 && (0, vF.if)(FF, 0, this.key, 0, PU, PU, mU(0)), setTimeout((() => {
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5931` → after: `L5890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5890) · [Before (L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5931)

```diff
-     const yc = ek.j,
+     const OU = JF.p,
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5942` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5901) · [Before (L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5942)

```diff
-         if (kk !== lk._c && !ik(Qk[ck])) {
+         if (FF !== vF.Wc && !gF(EF[UF])) {
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5957` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5916) · [Before (L5957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5957)

```diff
-       return kk.length >= mk ? kk : new Int32Array(Math.max(mk, 2 * kk.length))
+       return FF.length >= LF ? FF : new Int32Array(Math.max(LF, 2 * FF.length))
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5969-L5971` → after: `L5928-L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5928-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5928-L5930) · [Before (L5969-L5971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5969-L5971)

```diff
-         for (let kk = 0; kk + lk.Xb.BYTES <= Hk;) {
-           const mk = lk.Xb.len(Jk, kk);
-           Qk(lk.Xb.serverId(Jk, kk), kx(Jk, kk, mk)), kk += lk.Xb.BYTES + (0, Uk.Le)(mk)
+         for (let FF = 0; FF + vF.Hb.BYTES <= pF;) {
+           const LF = vF.Hb.len(uF, FF);
+           EF(vF.Hb.serverId(uF, FF), iU(uF, FF, LF)), FF += vF.Hb.BYTES + (0, eF.Qe)(LF)
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5979` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5938) · [Before (L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5979)

```diff
-       const xk = lk.Xb.kind(kk, mk),
+       const ZF = vF.Hb.kind(FF, LF),
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5982-L5986` → after: `L5941-L5945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5941-L5945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5941-L5945) · [Before (L5982-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982-L5986)

```diff
-       const Jk = lk.Xb.variation(kk, mk),
-         dk = lk.Xb.pose(kk, mk),
-         Zk = lk.Xb.meta(kk, mk),
-         jk = lk.Xb.mesh(kk, mk),
-         Mk = 0 !== (lk.Xb.flags(kk, mk) & lk.Ub.HasOpts),
+       const uF = vF.Hb.variation(FF, LF),
+         HF = vF.Hb.pose(FF, LF),
+         NF = vF.Hb.meta(FF, LF),
+         rF = vF.Hb.mesh(FF, LF),
+         AF = 0 !== (vF.Hb.flags(FF, LF) & vF.Fb.HasOpts),
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5990-L5994` → after: `L5949-L5953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5949-L5953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5949-L5953) · [Before (L5990-L5994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5990-L5994)

```diff
-         variation: Jk === lk.fd ? void 0 : null !== (Qk = null !== (hk = null === nk || void 0 === nk ? void 0 : nk[Jk]) && void 0 !== hk ? hk : null === nk || void 0 === nk ? void 0 : nk[0]) && void 0 !== Qk ? Qk : "default",
-         pose: dk === lk.mc ? void 0 : null !== (ck = lk.Jb[dk]) && void 0 !== ck ? ck : lk.Jb[0],
-         metaInfo: Zk === lk.mc ? void 0 : lk.Pc[Zk],
-         meshKind: jk === lk.mc ? void 0 : lk.Lc[jk],
-         meshOpts: Mk ? Fc.decode(new Uint8Array(kk.buffer, kk.byteOffset + mk + lk.Xb.BYTES, Gk)) : void 0
+         variation: uF === vF.Yc ? void 0 : null !== (EF = null !== (VF = null === CF || void 0 === CF ? void 0 : CF[uF]) && void 0 !== VF ? VF : null === CF || void 0 === CF ? void 0 : CF[0]) && void 0 !== EF ? EF : "default",
+         pose: HF === vF.bc ? void 0 : null !== (UF = vF.Ab[HF]) && void 0 !== UF ? UF : vF.Ab[0],
+         metaInfo: NF === vF.bc ? void 0 : vF.Jc[NF],
+         meshKind: rF === vF.bc ? void 0 : vF.Fc[rF],
+         meshOpts: AF ? jU.decode(new Uint8Array(FF.buffer, FF.byteOffset + LF + vF.Hb.BYTES, yF)) : void 0
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6007` → after: `L5966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5966) · [Before (L6007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6007)

```diff
-         this.wanted = mk ? this.wanted | kk : this.wanted & ~kk;
+         this.wanted = LF ? this.wanted | FF : this.wanted & ~FF;
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6011` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5970) · [Before (L6011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011)

```diff
-         null !== Qk ? (0, lk.rg)(Qk, 0, Gk ? 1 : 0) ? (this.held = Gk, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== EF ? (0, vF.kg)(EF, 0, yF ? 1 : 0) ? (this.held = yF, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6020` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5979) · [Before (L6020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6020)

```diff
-         return this.complete || this.fill(), null !== (mk = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== mk ? mk : null
+         return this.complete || this.fill(), null !== (LF = this.entries.get("string" === typeof FF ? FF : String(FF))) && void 0 !== LF ? LF : null
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6079` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6038) · [Before (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6079)

```diff
-     var cx = Gk(7791);
+     var EZ = yF(7760);
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6082-L6083` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6041-L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6041-L6042) · [Before (L6082-L6083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6082-L6083)

```diff
-       if ("message" !== kk.type || kk.ej !== cx.rc.NewClientOptions || kk.payloadKind !== Uk.Dc.Msgpack) return null;
-       const mk = (0, iG.e)(kk.payload);
+       if ("message" !== FF.type || FF.xN !== EZ.sc.NewClientOptions || FF.payloadKind !== eF.Lc.Msgpack) return null;
+       const LF = (0, qy.d)(FF.payload);
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6087-L6088` → after: `L6046-L6047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6046-L6047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6046-L6047) · [Before (L6087-L6088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6087-L6088)

```diff
-     var Hx = Gk(767),
-       Jx = Gk(42374);
+     var UZ = yF(727),
+       ZZ = yF(42479);
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093-L6095` → after: `L6052-L6054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6052-L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6052-L6054) · [Before (L6093-L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093-L6095)

```diff
-         case lk.Vd.ToggleMenu: {
-           const kk = lk.J[mk];
-           hk.f.toggleDialog("inventory", null !== kk && void 0 !== kk ? kk : null);
+         case vF.Wd.ToggleMenu: {
+           const FF = vF.K[LF];
+           VF.e.toggleDialog("inventory", null !== FF && void 0 !== FF ? FF : null);
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6098-L6099` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6057-L6058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057-L6058) · [Before (L6098-L6099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6098-L6099)

```diff
-         case lk.Vd.EditBoard:
-           Jk.l.Ij("EditBoard", {
+         case vF.Wd.EditBoard:
+           uF.j.Hr("EditBoard", {
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6103-L6105` → after: `L6062-L6064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6062-L6064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6062-L6064) · [Before (L6103-L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6103-L6105)

```diff
-         case lk.Vd.EditCodeBlock:
-         case lk.Vd.ViewCodeBlock:
-           Jk.l.Ij("EditCodeBlock", {
+         case vF.Wd.EditCodeBlock:
+         case vF.Wd.ViewCodeBlock:
+           uF.j.Hr("EditCodeBlock", {
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6107` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6066) · [Before (L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6107)

```diff
-             canChangePos: kk === lk.Vd.EditCodeBlock,
+             canChangePos: FF === vF.Wd.EditCodeBlock,
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6111-L6112` → after: `L6070-L6071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6070-L6071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6070-L6071) · [Before (L6111-L6112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6111-L6112)

```diff
-         case lk.Vd.EditCustomLobbyBlock:
-           Jk.l.Ij("EditCustomLobbyBlock", {
+         case vF.Wd.EditCustomLobbyBlock:
+           uF.j.Hr("EditCustomLobbyBlock", {
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6116-L6117` → after: `L6075-L6076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6075-L6076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6075-L6076) · [Before (L6116-L6117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6116-L6117)

```diff
-         case lk.Vd.OpenIronChest:
-           Jk.l.Ij("OpenIronChest", {
+         case vF.Wd.OpenIronChest:
+           uF.j.Hr("OpenIronChest", {
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6121-L6122` → after: `L6080-L6081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6080-L6081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6080-L6081) · [Before (L6121-L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6121-L6122)

```diff
-         case lk.Vd.EditNameTag:
-           Jk.l.Ij("EditNameTag", null !== (dk = null === (Zk = ck.held()) || void 0 === Zk || null === (jk = Zk.attributes.customAttributes) || void 0 === jk ? void 0 : jk.text) && void 0 !== dk ? dk : "");
+         case vF.Wd.EditNameTag:
+           uF.j.Hr("EditNameTag", null !== (HF = null === (NF = UF.held()) || void 0 === NF || null === (rF = NF.attributes.customAttributes) || void 0 === rF ? void 0 : rF.text) && void 0 !== HF ? HF : "");
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6124-L6125` → after: `L6083-L6084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6083-L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6083-L6084) · [Before (L6124-L6125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6124-L6125)

```diff
-         case lk.Vd.EditBook: {
-           var Mk, nk, ek;
+         case vF.Wd.EditBook: {
+           var AF, CF, JF;
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6127-L6129` → after: `L6086-L6088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6086-L6088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6086-L6088) · [Before (L6127-L6129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6127-L6129)

```diff
-           Jk.l.Ij("EditBook", {
-             pages: (0, Hx.W)(null === kk || void 0 === kk || null === (nk = kk.customAttributes) || void 0 === nk ? void 0 : nk.pages),
-             title: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== ek ? ek : "Title",
+           uF.j.Hr("EditBook", {
+             pages: (0, UZ.U)(null === FF || void 0 === FF || null === (CF = FF.customAttributes) || void 0 === CF ? void 0 : CF.pages),
+             title: null !== (JF = null === FF || void 0 === FF ? void 0 : FF.customDisplayName) && void 0 !== JF ? JF : "Title",
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6134` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6134)

```diff
-         case lk.Vd.CantChangeBlock:
+         case vF.Wd.CantChangeBlock:
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6138-L6139` → after: `L6097-L6098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6097-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6097-L6098) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6138-L6139)

```diff
-               hk = kk ? Gk : Qk;
-             (mk.getClientOption("canChange") || hk || "You cannot modify this block" !== Gk) && Jk.l.Ij("showBottomMessage", {
+               VF = FF ? yF : EF;
+             (LF.getClientOption("canChange") || VF || "You cannot modify this block" !== yF) && uF.j.Hr("showBottomMessage", {
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6145-L6146` → after: `L6104-L6105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6104-L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6104-L6105) · [Before (L6145-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6145-L6146)

```diff
-         case lk.Vd.MiddleBarStart:
-           Jk.l.Ij("middleScreenBarInitiate", {
+         case vF.Wd.MiddleBarStart:
+           uF.j.Hr("middleScreenBarInitiate", {
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6148` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6107) · [Before (L6148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6148)

```diff
-             IQ: 1 === Gk[0],
+             fE: 1 === yF[0],
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6152-L6153` → after: `L6111-L6112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6111-L6112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6111-L6112) · [Before (L6152-L6153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6152-L6153)

```diff
-         case lk.Vd.MiddleBarStop:
-           Jk.l.Ij("middleScreenBarRemove");
+         case vF.Wd.MiddleBarStop:
+           uF.j.Hr("middleScreenBarRemove");
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6155-L6157` → after: `L6114-L6116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6114-L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6114-L6116) · [Before (L6155-L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6155-L6157)

```diff
-         case lk.Vd.Hitmarker:
-           Jk.l.Ij("localGunHitmarker", {
-             Im: 1 === mk
+         case vF.Wd.Hitmarker:
+           uF.j.Hr("localGunHitmarker", {
+             qL: 1 === LF
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6160-L6161` → after: `L6119-L6120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6119-L6120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6119-L6120) · [Before (L6160-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6160-L6161)

```diff
-         case lk.Vd.ShotsLeft:
-           Jk.l.Ij("localPlayerNewShotsLeft", Qk);
+         case vF.Wd.ShotsLeft:
+           uF.j.Hr("localPlayerNewShotsLeft", EF);
```
