# Changed — Bundle Modifications Report (Part 077 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `77 / 97` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1458 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5396-L5398` → after: `L5427-L5429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5427-L5429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427-L5429) · [Before (L5396-L5398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5396-L5398)

```diff
-         for (let rZ = 0; rZ < hZ.hc; rZ++) {
-           const ZZ = hZ.ec + rZ * hZ.oc.BYTES,
-             fZ = null !== GZ && rZ < pZ ? hZ.oc.item(GZ, ZZ) : 0;
+         for (let Zh = 0; Zh < Kh.mc; Zh++) {
+           const hh = Kh.kc + Zh * Kh.tc.BYTES,
+             bh = null !== kh && Zh < Oh ? Kh.tc.item(kh, hh) : 0;
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5403-L5404` → after: `L5434-L5435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5434-L5435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5434-L5435) · [Before (L5403-L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5403-L5404)

```diff
-           const QZ = hZ.oc.amount(GZ, ZZ),
-             aZ = hZ.oc.attrVersion(GZ, ZZ);
+           const Bh = Kh.tc.amount(kh, hh),
+             xh = Kh.tc.attrVersion(kh, hh);
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5440` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5471) · [Before (L5440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5440)

```diff
-           rZ += 8 + (0, qZ.Le)(fZ);
+           Zh += 8 + (0, fh.Ce)(bh);
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5466-L5467` → after: `L5497-L5498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5497-L5498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5497-L5498) · [Before (L5466-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5466-L5467)

```diff
-           yZ = pZ === hZ.ad ? hZ.Lb : null !== (sZ = null === (GZ = this.extras()) || void 0 === GZ ? void 0 : GZ[1]) && void 0 !== sZ ? sZ : hZ.Lb;
-         return this.settle(pZ), yZ === hZ.Lb ? null : yZ
+           vh = Oh === Kh.kd ? Kh.Fb : null !== (Vh = null === (kh = this.extras()) || void 0 === kh ? void 0 : kh[1]) && void 0 !== Vh ? Vh : Kh.Fb;
+         return this.settle(Oh), vh === Kh.Fb ? null : vh
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5494` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5525) · [Before (L5494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5494)

```diff
-         const yZ = GZ === hZ.ad ? null : this.extras();
+         const vh = kh === Kh.kd ? null : this.extras();
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5498-L5499` → after: `L5529-L5530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5529-L5530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5529-L5530) · [Before (L5498-L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5498-L5499)

```diff
-             pI: ZZ,
-             jN: fZ === hZ.Lb ? null : fZ,
+             qZ: hh,
+             LZ: bh === Kh.Fb ? null : bh,
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5522` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5553) · [Before (L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5522)

```diff
-           if (pZ.length > 1024) return GZ(new Error(`The crafting station ${ZZ}'s name is over 1024 bytes`)), null;
+           if (Oh.length > 1024) return kh(new Error(`The crafting station ${hh}'s name is over 1024 bytes`)), null;
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5528-L5529` → after: `L5559-L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5559-L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5559-L5560) · [Before (L5528-L5529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5528-L5529)

```diff
-           rZ = sZ.queries.craftingView(null !== (aZ = null === pZ || void 0 === pZ ? void 0 : pZ.length) && void 0 !== aZ ? aZ : 0, yZ ? fZ : 0, yZ ? QZ : 0);
-         return rZ < hZ.ib.BYTES ? (sZ.reportCorruption(`crafting_view's answer of ${rZ} bytes`), null) : sZ.memoryData(sZ.scratch(), rZ, 1, "crafting_view's answer")
+           Zh = Vh.queries.craftingView(null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.length) && void 0 !== xh ? xh : 0, vh ? bh : 0, vh ? Bh : 0);
+         return Zh < Kh._.BYTES ? (Vh.reportCorruption(`crafting_view's answer of ${Zh} bytes`), null) : Vh.memoryData(Vh.scratch(), Zh, 1, "crafting_view's answer")
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5542-L5543` → after: `L5573-L5574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5573-L5574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5573-L5574) · [Before (L5542-L5543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5542-L5543)

```diff
-         if (ZZ === hZ._c)(0, yG.e)();
-         else if (ZZ !== hZ.ad) {
+         if (hh === Kh.hd)(0, Ok.c)();
+         else if (hh !== Kh.kd) {
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5546-L5547` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5577-L5578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5577-L5578) · [Before (L5546-L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5546-L5547)

```diff
-             return (0, yG.e)(), (0, hZ.vg)(ZZ, fZ, QZ)
-           }(fZ, 0, ZZ) || this.deps.onError(new Error(`Sync op ${ZZ}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Ok.c)(), (0, Kh.Fg)(hh, bh, Bh)
+           }(bh, 0, hh) || this.deps.onError(new Error(`Sync op ${hh}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5549` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5580) · [Before (L5549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5549)

```diff
-         return this.stopped || this.refresh(), ZZ !== hZ.ad
+         return this.stopped || this.refresh(), hh !== Kh.kd
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5556` → after: `L5587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5587) · [Before (L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556)

```diff
-       kG = 1.2 * kQ.h.uv,
+       zk = 1.2 * sB.l.cH,
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5564` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5595) · [Before (L5564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5564)

```diff
-       return fZ || (OG.size >= 64 && OG.clear(), fZ = VG.encode(`{"emitRate":${ZZ}}`), OG.set(ZZ, fZ)), fZ
+       return bh || (ek.size >= 64 && ek.clear(), bh = ck.encode(`{"emitRate":${hh}}`), ek.set(hh, bh)), bh
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5568` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5599) · [Before (L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5568)

```diff
-       return Number.isFinite(ZZ) && ZZ > 0 ? ZZ : 0
+       return Number.isFinite(hh) && hh > 0 ? hh : 0
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5584` → after: `L5615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5615) · [Before (L5584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5584)

```diff
-       return ZZ.length > hZ.yd.MaxOpts ? (QZ(new Error(`${fZ}'s particle opts are over ${hZ.yd.MaxOpts} bytes of JSON`)), null) : ZZ
+       return hh.length > Kh.Id.MaxOpts ? (Bh(new Error(`${bh}'s particle opts are over ${Kh.Id.MaxOpts} bytes of JSON`)), null) : hh
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5609-L5610` → after: `L5640-L5641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5640-L5641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5640-L5641) · [Before (L5609-L5610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5609-L5610)

```diff
-           sZ = null !== (QZ = fZ.half) && void 0 !== QZ ? QZ : PG;
-         if (!aZ || this.live >= hZ.yd.MaxLiveKeys || this.nextKey > hZ.yd.MaxKey || !RG(fZ.pos, sZ)) return xG;
+           Vh = null !== (Bh = bh.half) && void 0 !== Bh ? Bh : sk;
+         if (!xh || this.live >= Kh.Id.MaxLiveKeys || this.nextKey > Kh.Id.MaxKey || !Pk(bh.pos, Vh)) return Ak;
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5624-L5626` → after: `L5655-L5657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5655-L5657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5655-L5657) · [Before (L5624-L5626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5624-L5626)

```diff
-               gravity: null !== (fZ = ZZ.gravity) && void 0 !== fZ ? fZ : PG,
-               dir1: null !== (QZ = ZZ.dir1) && void 0 !== QZ ? QZ : HG,
-               dir2: null !== (aZ = ZZ.dir2) && void 0 !== aZ ? aZ : HG,
+               gravity: null !== (bh = hh.gravity) && void 0 !== bh ? bh : sk,
+               dir1: null !== (Bh = hh.dir1) && void 0 !== Bh ? Bh : Fk,
+               dir2: null !== (xh = hh.dir2) && void 0 !== xh ? xh : Fk,
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5633-L5634` → after: `L5664-L5665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5664-L5665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5664-L5665) · [Before (L5633-L5634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5633-L5634)

```diff
-           yZ = ZZ.isLocal ? hZ.yd.Local : 0;
-         return pZ && (0, hZ.mf)(aZ, 0, GZ, 0, hZ.yd.PresetNone, yZ, DG, YG, pZ) ? (this.nextKey++, this.live++, this.started = !0, new jG(this, this.session, GZ, ZZ, sZ)) : xG
+           vh = hh.isLocal ? Kh.Id.Local : 0;
+         return Oh && (0, Kh.nf)(xh, 0, kh, 0, Kh.Id.PresetNone, vh, Dk, jk, Oh) ? (this.nextKey++, this.live++, this.started = !0, new Ek(this, this.session, kh, hh, Vh)) : Ak
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5646` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5677) · [Before (L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5646)

```diff
-         sZ && (0, hZ.if)(fZ, 0, 0, hZ.yd.PresetNone, hZ.yd.HasBox, 0, DG, YG, sZ)
+         Vh && (0, Kh.gf)(bh, 0, 0, Kh.Id.PresetNone, Kh.Id.HasBox, 0, Dk, jk, Vh)
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5650-L5651` → after: `L5681-L5682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5681-L5682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5681-L5682) · [Before (L5650-L5651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650-L5651)

```diff
-           sZ = Math.min(Math.floor(QZ), hZ.yd.MaxBurst);
-         if (!aZ || !Object.hasOwn(hZ.Xb, ZZ) || !(sZ > 0)) return;
+           Vh = Math.min(Math.floor(Bh), Kh.Id.MaxBurst);
+         if (!xh || !Object.hasOwn(Kh.Zb, hh) || !(Vh > 0)) return;
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5654` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5685) · [Before (L5654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5654)

```diff
-         Number.isFinite(DG[0] + DG[1] + DG[2]) && (0, hZ.if)(aZ, 0, 0, hZ.Xb[ZZ], hZ.yd.HasBox, sZ, DG, YG, UG)
+         Number.isFinite(Dk[0] + Dk[1] + Dk[2]) && (0, Kh.gf)(xh, 0, 0, Kh.Zb[hh], Kh.Id.HasBox, Vh, Dk, jk, qk)
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5659` → after: `L5690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5690) · [Before (L5659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5659)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !ZZ || (0, hZ.qf)(ZZ, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !hh || (0, Kh.pf)(hh, 0)
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5669` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5700) · [Before (L5669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669)

```diff
-         QZ && (0, hZ.rf)(QZ, 0, fZ) && this.live--
+         Bh && (0, Kh.tf)(Bh, 0, bh) && this.live--
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5686` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5717) · [Before (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5686)

```diff
-           RG(ZZ, this.half) && (0, hZ.sf)(QZ, 0, this.key, hZ.yd.HasBox, DG, YG, UG)
+           Pk(hh, this.half) && (0, Kh.wf)(Bh, 0, this.key, Kh.Id.HasBox, Dk, jk, qk)
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5692` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5723) · [Before (L5692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5692)

```diff
-         fZ && QZ !== this.rate && (0, hZ.sf)(fZ, 0, this.key, 0, PG, PG, FG(QZ)) && (this.rate = QZ, this.emitted ||= QZ > 0)
+         bh && Bh !== this.rate && (0, Kh.wf)(bh, 0, this.key, 0, sk, sk, Gk(Bh)) && (this.rate = Bh, this.emitted ||= Bh > 0)
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5696-L5697` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5727-L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5727-L5728) · [Before (L5696-L5697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5696-L5697)

```diff
-           QZ = Math.min(Math.floor(ZZ), hZ.yd.MaxBurst);
-         fZ && QZ > 0 && (0, hZ.if)(fZ, 0, this.key, hZ.yd.PresetNone, 0, QZ, PG, PG, UG) && (this.emitted = !0)
+           Bh = Math.min(Math.floor(hh), Kh.Id.MaxBurst);
+         bh && Bh > 0 && (0, Kh.gf)(bh, 0, this.key, Kh.Id.PresetNone, 0, Bh, sk, sk, qk) && (this.emitted = !0)
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5701` → after: `L5732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5732) · [Before (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5701)

```diff
-           sZ = Math.min(Math.floor(QZ), hZ.yd.MaxPoints, Math.floor(fZ.length / 4));
+           Vh = Math.min(Math.floor(Bh), Kh.Id.MaxPoints, Math.floor(bh.length / 4));
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5703-L5704` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5734-L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5734-L5735) · [Before (L5703-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5703-L5704)

```diff
-         const GZ = new Uint8Array(fZ.buffer, fZ.byteOffset, sZ * hZ.yd.PointBytes);
-         (0, hZ.kf)(aZ, 0, this.key, sZ, ZZ, GZ) && (this.emitted = !0)
+         const kh = new Uint8Array(bh.buffer, bh.byteOffset, Vh * Kh.Id.PointBytes);
+         (0, Kh.jf)(xh, 0, this.key, Vh, hh, kh) && (this.emitted = !0)
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5713` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5744) · [Before (L5713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5713)

```diff
-         (0, hZ.sf)(QZ, 0, this.key, 0, PG, PG, aZ)
+         (0, Kh.wf)(Bh, 0, this.key, 0, sk, sk, xh)
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5717` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5748) · [Before (L5717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5717)

```diff
-         this.stopped = !0, ZZ && (this.emitted ? (this.rate > 0 && (0, hZ.sf)(ZZ, 0, this.key, 0, PG, PG, FG(0)), setTimeout((() => {
+         this.stopped = !0, hh && (this.emitted ? (this.rate > 0 && (0, Kh.wf)(hh, 0, this.key, 0, sk, sk, Gk(0)), setTimeout((() => {
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5731` → after: `L5762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5762) · [Before (L5731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5731)

```diff
-     const BG = vZ.m,
+     const uk = Hh.i,
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5742` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5773) · [Before (L5742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5742)

```diff
-         if (ZZ !== hZ.Uc && !WZ(aZ[GZ])) {
+         if (hh !== Kh.dd && !Qh(xh[kh])) {
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5757` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5788) · [Before (L5757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5757)

```diff
-       return ZZ.length >= fZ ? ZZ : new Int32Array(Math.max(fZ, 2 * ZZ.length))
+       return hh.length >= bh ? hh : new Int32Array(Math.max(bh, 2 * hh.length))
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5769-L5771` → after: `L5800-L5802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5800-L5802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5800-L5802) · [Before (L5769-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5769-L5771)

```diff
-         for (let ZZ = 0; ZZ + hZ.Ob.BYTES <= yZ;) {
-           const fZ = hZ.Ob.len(rZ, ZZ);
-           aZ(hZ.Ob.serverId(rZ, ZZ), sp(rZ, ZZ, fZ)), ZZ += hZ.Ob.BYTES + (0, qZ.Le)(fZ)
+         for (let hh = 0; hh + Kh.Nb.BYTES <= vh;) {
+           const bh = Kh.Nb.len(Zh, hh);
+           xh(Kh.Nb.serverId(Zh, hh), VO(Zh, hh, bh)), hh += Kh.Nb.BYTES + (0, fh.Ce)(bh)
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5779` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5810) · [Before (L5779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5779)

```diff
-       const pZ = hZ.Ob.kind(ZZ, fZ),
+       const Oh = Kh.Nb.kind(hh, bh),
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5782-L5786` → after: `L5813-L5817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5813-L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5813-L5817) · [Before (L5782-L5786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5782-L5786)

```diff
-       const rZ = hZ.Ob.variation(ZZ, fZ),
-         NZ = hZ.Ob.pose(ZZ, fZ),
-         gZ = hZ.Ob.meta(ZZ, fZ),
-         IZ = hZ.Ob.mesh(ZZ, fZ),
-         CZ = 0 !== (hZ.Ob.flags(ZZ, fZ) & hZ.Nb.HasOpts),
+       const Zh = Kh.Nb.variation(hh, bh),
+         Rh = Kh.Nb.pose(hh, bh),
+         nh = Kh.Nb.meta(hh, bh),
+         oh = Kh.Nb.mesh(hh, bh),
+         Wh = 0 !== (Kh.Nb.flags(hh, bh) & Kh.Mb.HasOpts),
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5790-L5794` → after: `L5821-L5825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5821-L5825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5821-L5825) · [Before (L5790-L5794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5790-L5794)

```diff
-         variation: rZ === hZ.Yc ? void 0 : null !== (aZ = null !== (sZ = null === KZ || void 0 === KZ ? void 0 : KZ[rZ]) && void 0 !== sZ ? sZ : null === KZ || void 0 === KZ ? void 0 : KZ[0]) && void 0 !== aZ ? aZ : "default",
-         pose: NZ === hZ.bc ? void 0 : null !== (GZ = hZ.Eb[NZ]) && void 0 !== GZ ? GZ : hZ.Eb[0],
-         metaInfo: gZ === hZ.bc ? void 0 : hZ.Lc[gZ],
-         meshKind: IZ === hZ.bc ? void 0 : hZ.Ic[IZ],
-         meshOpts: CZ ? Zp.decode(new Uint8Array(ZZ.buffer, ZZ.byteOffset + fZ + hZ.Ob.BYTES, QZ)) : void 0
+         variation: Zh === Kh.gd ? void 0 : null !== (xh = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th[Zh]) && void 0 !== Vh ? Vh : null === Th || void 0 === Th ? void 0 : Th[0]) && void 0 !== xh ? xh : "default",
+         pose: Rh === Kh.hc ? void 0 : null !== (kh = Kh.xb[Rh]) && void 0 !== kh ? kh : Kh.xb[0],
+         metaInfo: nh === Kh.hc ? void 0 : Kh.Tc[nh],
+         meshKind: oh === Kh.hc ? void 0 : Kh.Pc[oh],
+         meshOpts: Wh ? hO.decode(new Uint8Array(hh.buffer, hh.byteOffset + bh + Kh.Nb.BYTES, Bh)) : void 0
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5807` → after: `L5838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5838) · [Before (L5807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5807)

```diff
-         this.wanted = fZ ? this.wanted | ZZ : this.wanted & ~ZZ;
+         this.wanted = bh ? this.wanted | hh : this.wanted & ~hh;
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5811` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5842) · [Before (L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5811)

```diff
-         null !== aZ ? (0, hZ.Bg)(aZ, 0, QZ ? 1 : 0) ? (this.held = QZ, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== xh ? (0, Kh.Jg)(xh, 0, Bh ? 1 : 0) ? (this.held = Bh, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5820` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5851) · [Before (L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5820)

```diff
-         return this.complete || this.fill(), null !== (fZ = this.entries.get("string" === typeof ZZ ? ZZ : String(ZZ))) && void 0 !== fZ ? fZ : null
+         return this.complete || this.fill(), null !== (bh = this.entries.get("string" === typeof hh ? hh : String(hh))) && void 0 !== bh ? bh : null
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5879` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5910) · [Before (L5879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5879)

```diff
-     var Np = QZ(8385);
+     var RO = Bh(8393);
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5882-L5883` → after: `L5913-L5914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5913-L5914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5913-L5914) · [Before (L5882-L5883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5882-L5883)

```diff
-       if ("message" !== ZZ.type || ZZ.hg !== Np.Nc.NewClientOptions || ZZ.payloadKind !== qZ.Rc.Msgpack) return null;
-       const fZ = (0, LQ.d)(ZZ.payload);
+       if ("message" !== hh.type || hh.kv !== RO.Mc.NewClientOptions || hh.payloadKind !== fh.Bc.Msgpack) return null;
+       const bh = (0, QB.e)(hh.payload);
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5887-L5889` → after: `L5918-L5920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5918-L5920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5918-L5920) · [Before (L5887-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5887-L5889)

```diff
-     var Ip = QZ(764),
-       Cp = QZ(1762),
-       Kp = QZ(42922);
+     var oO = Bh(747),
+       WO = Bh(1757),
+       TO = Bh(42860);
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5894-L5896` → after: `L5925-L5932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5925-L5932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5925-L5932) · [Before (L5894-L5896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5894-L5896)

```diff
-         case hZ.de.ToggleMenu: {
-           const ZZ = hZ.I[fZ];
-           sZ.f.toggleDialog("inventory", null !== ZZ && void 0 !== ZZ ? ZZ : null);
+         case Kh.he.ToggleMenu: {
+           var Wh;
+           const hh = null !== (Wh = Kh.z[bh]) && void 0 !== Wh ? Wh : null;
+           kh.blockScreen = null === hh ? null : {
+             pos: Bh,
+             menu: "inventory",
+             opt: hh
+           }, Vh.f.toggleDialog("inventory", hh);
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5899-L5900` → after: `L5935-L5936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5935-L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935-L5936) · [Before (L5899-L5900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5899-L5900)

```diff
-         case hZ.de.EditBoard:
-           rZ.l.jI("EditBoard", {
+         case Kh.he.EditBoard:
+           Zh.i.OW("EditBoard", {
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5904-L5906` → after: `L5940-L5942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5940-L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5940-L5942) · [Before (L5904-L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5904-L5906)

```diff
-         case hZ.de.EditCodeBlock:
-         case hZ.de.ViewCodeBlock:
-           rZ.l.jI("EditCodeBlock", {
+         case Kh.he.EditCodeBlock:
+         case Kh.he.ViewCodeBlock:
+           Zh.i.OW("EditCodeBlock", {
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5908` → after: `L5944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5944) · [Before (L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5908)

```diff
-             canChangePos: ZZ === hZ.de.EditCodeBlock,
+             canChangePos: hh === Kh.he.EditCodeBlock,
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5912-L5913` → after: `L5948-L5949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5948-L5949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5948-L5949) · [Before (L5912-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5912-L5913)

```diff
-         case hZ.de.EditCustomLobbyBlock:
-           rZ.l.jI("EditCustomLobbyBlock", {
+         case Kh.he.EditCustomLobbyBlock:
+           Zh.i.OW("EditCustomLobbyBlock", {
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5917-L5918` → after: `L5953-L5958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5953-L5958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953-L5958) · [Before (L5917-L5918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5917-L5918)

```diff
-         case hZ.de.OpenIronChest:
-           rZ.l.jI("OpenIronChest", {
+         case Kh.he.OpenIronChest:
+           kh.blockScreen = {
+             pos: Bh,
+             menu: "ironChestPasskeyInput",
+             opt: null
+           }, Zh.i.OW("OpenIronChest", {
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5922-L5923` → after: `L5962-L5963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5962-L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5962-L5963) · [Before (L5922-L5923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5922-L5923)

```diff
-         case hZ.de.EditNameTag:
-           rZ.l.jI("EditNameTag", null !== (NZ = null === (gZ = GZ.held()) || void 0 === gZ || null === (IZ = gZ.attributes.customAttributes) || void 0 === IZ ? void 0 : IZ.text) && void 0 !== NZ ? NZ : "");
+         case Kh.he.EditNameTag:
+           Zh.i.OW("EditNameTag", null !== (Rh = null === (nh = kh.held()) || void 0 === nh || null === (oh = nh.attributes.customAttributes) || void 0 === oh ? void 0 : oh.text) && void 0 !== Rh ? Rh : "");
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5925-L5926` → after: `L5965-L5966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5965-L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5965-L5966) · [Before (L5925-L5926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5925-L5926)

```diff
-         case hZ.de.EditBook: {
-           var CZ, KZ, vZ;
+         case Kh.he.EditBook: {
+           var Th, Hh, th;
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5928-L5930` → after: `L5968-L5970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5968-L5970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5968-L5970) · [Before (L5928-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5928-L5930)

```diff
-           rZ.l.jI("EditBook", {
-             pages: (0, Ip.T)(null === ZZ || void 0 === ZZ || null === (KZ = ZZ.customAttributes) || void 0 === KZ ? void 0 : KZ.pages),
-             title: null !== (vZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.customDisplayName) && void 0 !== vZ ? vZ : "Title",
+           Zh.i.OW("EditBook", {
+             pages: (0, oO.Y)(null === hh || void 0 === hh || null === (Hh = hh.customAttributes) || void 0 === Hh ? void 0 : Hh.pages),
+             title: null !== (th = null === hh || void 0 === hh ? void 0 : hh.customDisplayName) && void 0 !== th ? th : "Title",
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5935-L5936` → after: `L5975-L5976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5975-L5976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5975-L5976) · [Before (L5935-L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935-L5936)

```diff
-         case hZ.de.CantChangeBlock:
-           0 === fZ && (0, Cp.f)(),
+         case Kh.he.CantChangeBlock:
+           0 === bh && (0, WO.i)(),
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5940-L5941` → after: `L5980-L5981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5980-L5981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980-L5981) · [Before (L5940-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5940-L5941)

```diff
-                 sZ = ZZ ? QZ : aZ;
-               (fZ.getClientOption("canChange") || sZ || "You cannot modify this block" !== QZ) && rZ.l.jI("showBottomMessage", {
+                 Vh = hh ? Bh : xh;
+               (bh.getClientOption("canChange") || Vh || "You cannot modify this block" !== Bh) && Zh.i.OW("showBottomMessage", {
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5947-L5948` → after: `L5987-L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5987-L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5987-L5988) · [Before (L5947-L5948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5947-L5948)

```diff
-         case hZ.de.MiddleBarStart:
-           rZ.l.jI("middleScreenBarInitiate", {
+         case Kh.he.MiddleBarStart:
+           Zh.i.OW("middleScreenBarInitiate", {
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5950` → after: `L5990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5990) · [Before (L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5950)

```diff
-             aa: 1 === QZ[0],
+             SO: 1 === Bh[0],
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5954-L5955` → after: `L5994-L5995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5994-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994-L5995) · [Before (L5954-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5954-L5955)

```diff
-         case hZ.de.MiddleBarStop:
-           rZ.l.jI("middleScreenBarRemove");
+         case Kh.he.MiddleBarStop:
+           Zh.i.OW("middleScreenBarRemove");
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5957-L5959` → after: `L5997-L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5997-L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5997-L5999) · [Before (L5957-L5959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5957-L5959)

```diff
-         case hZ.de.Hitmarker:
-           rZ.l.jI("localGunHitmarker", {
-             qa: 1 === fZ
+         case Kh.he.Hitmarker:
+           Zh.i.OW("localGunHitmarker", {
+             ck: 1 === bh
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5962-L5963` → after: `L6002-L6003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6002-L6003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6002-L6003) · [Before (L5962-L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5962-L5963)

```diff
-         case hZ.de.ShotsLeft:
-           rZ.l.jI("localPlayerNewShotsLeft", aZ);
+         case Kh.he.ShotsLeft:
+           Zh.i.OW("localPlayerNewShotsLeft", xh);
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5965-L5966` → after: `L6005-L6006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6005-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6005-L6006) · [Before (L5965-L5966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5965-L5966)

```diff
-         case hZ.de.AimingOverlay:
-           rZ.l.jI("aimingOverlay", 3 === (3 & fZ) ? "sniper" : "none");
+         case Kh.he.AimingOverlay:
+           Zh.i.OW("aimingOverlay", 3 === (3 & bh) ? "sniper" : "none");
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5968-L5969` → after: `L6008-L6009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6008-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6008-L6009) · [Before (L5968-L5969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5968-L5969)

```diff
-         case hZ.de.BottomMessage:
-           rZ.l.jI("showBottomMessage", JSON.parse(yZ()));
+         case Kh.he.BottomMessage:
+           Zh.i.OW("showBottomMessage", JSON.parse(vh()));
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5971-L5972` → after: `L6011-L6012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6011-L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6011-L6012) · [Before (L5971-L5972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5971-L5972)

```diff
-         case hZ.de.Crosshair:
-           GZ.inaccuracy = (0, eQ.c)(aZ), (0, Kp.d)().crosshairAccuracy(GZ.inaccuracy);
+         case Kh.he.Crosshair:
+           kh.inaccuracy = (0, LB.e)(xh), (0, TO.b)().crosshairAccuracy(kh.inaccuracy);
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5974` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6014) · [Before (L5974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5974)

```diff
-         case hZ.de.ChargeStage:
+         case Kh.he.ChargeStage:
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5976-L5977` → after: `L6016-L6017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6016-L6017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016-L6017) · [Before (L5976-L5977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5976-L5977)

```diff
-         case hZ.de.EmoteWheelClose:
-           rZ.l.jI("requestEmoteWheelClose");
+         case Kh.he.EmoteWheelClose:
+           Zh.i.OW("requestEmoteWheelClose");
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5979-L5980` → after: `L6019-L6020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6019-L6020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6019-L6020) · [Before (L5979-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5979-L5980)

```diff
-         case hZ.de.BlockMined:
-           rZ.l.jI("localBlockMined");
+         case Kh.he.BlockMined:
+           Zh.i.OW("localBlockMined");
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5983` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6023) · [Before (L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5983)

```diff
-           throw new zZ.e(`UiEvent of no kind: what ${ZZ}`)
+           throw new Xh.c(`UiEvent of no kind: what ${hh}`)
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5990` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6030) · [Before (L5990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5990)

```diff
-       const aZ = null !== (QZ = fZ.customAttributes) && void 0 !== QZ ? QZ : {};
+       const xh = null !== (Bh = bh.customAttributes) && void 0 !== Bh ? Bh : {};
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5992` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6032) · [Before (L5992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5992)

```diff
-       "Gun" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.type) && (aZ.shotsLeft = null !== (sZ = null !== (GZ = aZ.shotsLeft) && void 0 !== GZ ? GZ : null === (pZ = aZ.gunStats) || void 0 === pZ ? void 0 : pZ.clipSize) && void 0 !== sZ ? sZ : ZZ.clipSize);
+       "Gun" === (null === hh || void 0 === hh ? void 0 : hh.type) && (xh.shotsLeft = null !== (Vh = null !== (kh = xh.shotsLeft) && void 0 !== kh ? kh : null === (Oh = xh.gunStats) || void 0 === Oh ? void 0 : Oh.clipSize) && void 0 !== Vh ? Vh : hh.clipSize);
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6012-L6013` → after: `L6052-L6053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6052-L6053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6052-L6053) · [Before (L6012-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6012-L6013)

```diff
-           if ("string" !== typeof fZ) aZ.enchantmentData[IZ].icon = null !== (yZ = null === fZ || void 0 === fZ || null === (rZ = fZ.toString) || void 0 === rZ ? void 0 : rZ.call(fZ)) && void 0 !== yZ ? yZ : void 0;
-           if ("string" !== typeof QZ) aZ.enchantmentData[IZ].description = null !== (NZ = null === QZ || void 0 === QZ || null === (gZ = QZ.toString) || void 0 === gZ ? void 0 : gZ.call(QZ)) && void 0 !== NZ ? NZ : void 0
+           if ("string" !== typeof bh) xh.enchantmentData[oh].icon = null !== (vh = null === bh || void 0 === bh || null === (Zh = bh.toString) || void 0 === Zh ? void 0 : Zh.call(bh)) && void 0 !== vh ? vh : void 0;
+           if ("string" !== typeof Bh) xh.enchantmentData[oh].description = null !== (Rh = null === Bh || void 0 === Bh || null === (nh = Bh.toString) || void 0 === nh ? void 0 : nh.call(Bh)) && void 0 !== Rh ? Rh : void 0
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6017-L6021` → after: `L6057-L6061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6057-L6061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057-L6061) · [Before (L6017-L6021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017-L6021)

```diff
-     var zp = QZ(39803),
-       hp = QZ(2683),
-       op = QZ(42990),
-       np = QZ(39836),
-       Jp = QZ(8367);
+     var fO = Bh(39766),
+       XO = Bh(2692),
+       KO = Bh(42923),
+       mO = Bh(39790),
+       wO = Bh(8378);
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6046` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6086) · [Before (L6046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6046)

```diff
-       const GZ = () => (QZ = (0, hp.o)(QZ, fZ()), QZ);
+       const kh = () => (Bh = (0, XO.k)(Bh, bh()), Bh);
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6054` → after: `L6094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6094) · [Before (L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6054)

```diff
-           return null !== aZ && pZ.push((0, hp.p)((ZZ => {
+           return null !== xh && Oh.push((0, XO.o)((hh => {
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6099` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6139) · [Before (L6099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6099)

```diff
-             displayName: null !== (aZ = gZ.attributes.customDisplayName) && void 0 !== aZ ? aZ : fZ.getDisplayName(IZ),
+             displayName: null !== (xh = nh.attributes.customDisplayName) && void 0 !== xh ? xh : bh.getDisplayName(oh),
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6101` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6141) · [Before (L6101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6101)

```diff
-             clipSize: null !== (sZ = null !== (GZ = null === (pZ = gZ.attributes.customAttributes) || void 0 === pZ || null === (yZ = pZ.gunStats) || void 0 === yZ ? void 0 : yZ.clipSize) && void 0 !== GZ ? GZ : null === (rZ = fZ.getGunStats(IZ)) || void 0 === rZ ? void 0 : rZ.cl … [truncated]
+             clipSize: null !== (Vh = null !== (kh = null === (Oh = nh.attributes.customAttributes) || void 0 === Oh || null === (vh = Oh.gunStats) || void 0 === vh ? void 0 : vh.clipSize) && void 0 !== kh ? kh : null === (Zh = bh.getGunStats(oh)) || void 0 === Zh ? void 0 : Zh.cl … [truncated]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6133` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6173) · [Before (L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6133)

```diff
-               const CZ = ZZ.craftingView(QZ.station, IZ, null !== (yZ = null === (rZ = QZ.recipe) || void 0 === rZ ? void 0 : rZ.GI) && void 0 !== yZ ? yZ : 0);
+               const Wh = hh.craftingView(Bh.station, oh, null !== (vh = null === (Zh = Bh.recipe) || void 0 === Zh ? void 0 : Zh.sZ) && void 0 !== vh ? vh : 0);
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6140` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6180) · [Before (L6140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6140)

```diff
-                     let QZ = hZ.ib.BYTES;
+                     let Bh = Kh._.BYTES;
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6142-L6143` → after: `L6182-L6183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6182-L6183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6182-L6183) · [Before (L6142-L6143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6142-L6143)

```diff
-                     for (let sZ = hZ.ib.recipes(ZZ, 0); sZ > 0; sZ--) {
-                       const sZ = hZ.ab.flags(ZZ, QZ),
+                     for (let Vh = Kh._.recipes(hh, 0); Vh > 0; Vh--) {
+                       const Vh = Kh.U.flags(hh, Bh),
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6145-L6146` → after: `L6185-L6186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6185-L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6185-L6186) · [Before (L6145-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6145-L6146)

```diff
-                           name: fZ.nameOfId(hZ.ab.item(ZZ, QZ)),
-                           GI: hZ.ab.recipe(ZZ, QZ),
+                           name: bh.nameOfId(Kh.U.item(hh, Bh)),
+                           sZ: Kh.U.recipe(hh, Bh),
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6148-L6150` → after: `L6188-L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6188-L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6188-L6190) · [Before (L6148-L6150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6148-L6150)

```diff
-                           produces: hZ.ab.produces(ZZ, QZ),
-                           haveIngredients: 0 !== (sZ & hZ.Z.HaveIngredients),
-                           listed: 0 !== (sZ & hZ.Z.Listed)
+                           produces: Kh.U.produces(hh, Bh),
+                           haveIngredients: 0 !== (Vh & Kh.T.HaveIngredients),
+                           listed: 0 !== (Vh & Kh.T.Listed)
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6173-L6174` → after: `L6213-L6214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6213-L6214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6213-L6214) · [Before (L6173-L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6173-L6174)

```diff
-                 const yZ = hZ.ib.flags(ZZ, 0);
-                 if (null === QZ.recipe || 0 === (yZ & hZ.fb.Detail)) return {
+                 const vh = Kh._.flags(hh, 0);
+                 if (null === Bh.recipe || 0 === (vh & Kh.Z.Detail)) return {
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6181-L6186` → after: `L6221-L6226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6221-L6226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6221-L6226) · [Before (L6181-L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6181-L6186)

```diff
-                 for (let CZ = hZ.ib.ingredients(ZZ, 0); CZ > 0; CZ--) {
-                   const QZ = hZ.Y.item(ZZ, pZ),
-                     aZ = hZ.Y.from(ZZ, pZ),
-                     sZ = hZ.Y.amount(ZZ, pZ);
-                   pZ += hZ.Y.BYTES;
-                   const GZ = aZ === hZ.G ? null : tp(ZZ, pZ, aZ, fZ);
+                 for (let Wh = Kh._.ingredients(hh, 0); Wh > 0; Wh--) {
+                   const Bh = Kh.S.item(hh, Oh),
+                     xh = Kh.S.from(hh, Oh),
+                     Vh = Kh.S.amount(hh, Oh);
+                   Oh += Kh.S.BYTES;
+                   const kh = xh === Kh.y ? null : aO(hh, Oh, xh, bh);
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6193` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6233) · [Before (L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6193)

```diff
-                   GI: IZ
+                   sZ: oh
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6200-L6202` → after: `L6240-L6242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6240-L6242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6240-L6242) · [Before (L6200-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6200-L6202)

```diff
-                     GI: IZ,
-                     craftAllTimes: hZ.ib.craftAllTimes(ZZ, 0),
-                     roomForOne: 0 !== (yZ & hZ.fb.RoomForOne),
+                     sZ: oh,
+                     craftAllTimes: Kh._.craftAllTimes(hh, 0),
+                     roomForOne: 0 !== (vh & Kh.Z.RoomForOne),
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6225` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6265) · [Before (L6225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6225)

```diff
-             for (let fZ = 0; fZ < hZ.kd; fZ++) aZ.push(Lp(ZZ.slot(fZ)));
+             for (let bh = 0; bh < Kh.td; bh++) xh.push(LO(hh.slot(bh)));
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6232` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6272) · [Before (L6232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6232)

```diff
-             const pZ = (0, EZ.f)((ZZ => fZ.getClientOption(ZZ)));
+             const Oh = (0, ah.d)((hh => bh.getClientOption(hh)));
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6235-L6236` → after: `L6275-L6276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6275-L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6275-L6276) · [Before (L6235-L6236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6235-L6236)

```diff
-             if (QZ > hZ.kd) {
-               for (let fZ = hZ.kd; fZ < QZ; fZ++) yZ.push(Lp(ZZ.slot(fZ)));
+             if (Bh > Kh.td) {
+               for (let bh = Kh.td; bh < Bh; bh++) vh.push(LO(hh.slot(bh)));
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6239-L6240` → after: `L6279-L6280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6279-L6280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6279-L6280) · [Before (L6239-L6240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6239-L6240)

```diff
-                 pos: [...ZZ.Ds],
-                 numSlots: QZ - hZ.kd,
+                 pos: [...hh.yk],
+                 numSlots: Bh - Kh.td,
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6252` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6292) · [Before (L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6252)

```diff
-           }), (0, hp.i)(...EZ.e)),
+           }), (0, XO.f)(...ah.c)),
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6262` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6302) · [Before (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6262)

```diff
-           }), (0, hp.f)("DisplayName", "GunStats")),
+           }), (0, XO.d)("DisplayName", "GunStats")),
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6278` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6318) · [Before (L6278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6278)

```diff
-             return (0, Jp.x)((() => {
+             return (0, wO.r)((() => {
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6285-L6292` → after: `L6325-L6332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6325-L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6325-L6332) · [Before (L6285-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6285-L6292)

```diff
-           hotbarSlotRequested: (0, hp.c)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, hp.c)("ScrollInventorySlot"),
-           numberKeyPressed: (0, hp.c)("numkeyPressed"),
-           inventoryDropRequested: (0, hp.c)("DropInvenItem"),
-           chestToggled: (0, hp.c)("chestToggleFromServer"),
-           chestRefreshed: (0, hp.c)("chestRefreshedFromServer", Ep),
-           inventorySynced: (0, hp.c)("syncedInvenFromServer", Ep),
-           enchantingTableOpened: (0, hp.c)("enchantingTable", (ZZ => {
+           hotbarSlotRequested: (0, XO.b)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, XO.b)("ScrollInventorySlot"),
+           numberKeyPressed: (0, XO.b)("numkeyPressed"),
+           inventoryDropRequested: (0, XO.b)("DropInvenItem"),
+           chestToggled: (0, XO.b)("chestToggleFromServer"),
+           chestRefreshed: (0, XO.b)("chestRefreshedFromServer", SO),
+           inventorySynced: (0, XO.b)("syncedInvenFromServer", SO),
+           enchantingTableOpened: (0, XO.b)("enchantingTable", (hh => {
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6295` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6335) · [Before (L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6295)

```diff
-               ZI: aZ
+               iZ: xh
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6340` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6380) · [Before (L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6340)

```diff
-             ZZ.closeChest(), ZZ.flush(aZ), rZ.l.jI("chestClosedByPlayer")
+             hh.closeChest(), hh.flush(xh), Zh.i.OW("chestClosedByPlayer")
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6348` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6388) · [Before (L6348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6348)

```diff
-               GI: aZ,
+               sZ: xh,
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6378` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6418) · [Before (L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378)

```diff
-               if (!sZ || !fZ.getClientOption("canCraft") || !(0, zp.l)(aZ) || (0, zp.h)(sZ.attributes)) return dp;
+               if (!Vh || !bh.getClientOption("canCraft") || !(0, fO.n)(xh) || (0, fO.m)(Vh.attributes)) return JO;
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6382` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6422) · [Before (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6382)

```diff
-               for (let yZ = 0; yZ < op.f; yZ++) {
+               for (let vh = 0; vh < KO.i; vh++) {
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6390` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430) · [Before (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6390)

```diff
-                 } = (0, zp.e)(aZ, yZ);
+                 } = (0, fO.d)(xh, vh);
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6424-L6425` → after: `L6464-L6465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6464-L6465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6464-L6465) · [Before (L6424-L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6424-L6425)

```diff
-       let fZ = hZ.ib.BYTES;
-       for (let QZ = hZ.ib.recipes(ZZ, 0); QZ > 0; QZ--) fZ = Hp(ZZ, fZ);
+       let bh = Kh._.BYTES;
+       for (let Bh = Kh._.recipes(hh, 0); Bh > 0; Bh--) bh = gO(hh, bh);
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6430-L6433` → after: `L6470-L6473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6470-L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6470-L6473) · [Before (L6430-L6433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430-L6433)

```diff
-       let aZ = hZ.ab.requires(ZZ, fZ);
-       for (fZ += hZ.ab.BYTES; aZ > 0; aZ--) {
-         const aZ = hZ.cb.items(ZZ, fZ);
-         null === QZ || void 0 === QZ || QZ(aZ, fZ + hZ.cb.BYTES, hZ.cb.amount(ZZ, fZ)), fZ += hZ.cb.BYTES + 2 * aZ
+       let xh = Kh.U.requires(hh, bh);
+       for (bh += Kh.U.BYTES; xh > 0; xh--) {
+         const xh = Kh.V.items(hh, bh);
+         null === Bh || void 0 === Bh || Bh(xh, bh + Kh.V.BYTES, Kh.V.amount(hh, bh)), bh += Kh.V.BYTES + 2 * xh
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6440` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6480) · [Before (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6440)

```diff
-           fY: 0,
+           lG: 0,
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6443` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6483) · [Before (L6443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6443)

```diff
-           jH: [0, 0, 0]
+           bS: [0, 0, 0]
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6459-L6460` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6499-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6499-L6500) · [Before (L6459-L6460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6459-L6460)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (hZ.t.playerFlags(ZZ, 0) & hZ.Bd.Breaking) && hZ.t.breakingProgress(ZZ, 0) >= 0, this.isBreaking)
-           for (let fZ = 0; fZ < 3; fZ++) this.breaking[fZ] = hZ.t.breakingPos(ZZ, 0, fZ)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (Kh.r.playerFlags(hh, 0) & Kh.Ld.Breaking) && Kh.r.breakingProgress(hh, 0) >= 0, this.isBreaking)
+           for (let bh = 0; bh < 3; bh++) this.breaking[bh] = Kh.r.breakingPos(hh, 0, bh)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6464-L6465` → after: `L6504-L6505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6504-L6505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6504-L6505) · [Before (L6464-L6465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6464-L6465)

```diff
-           fZ = hZ.t.targetBlockId(ZZ, 0);
-         if (this.hasTarget = fZ !== hZ.Xc, this.hasTarget) {
+           bh = Kh.r.targetBlockId(hh, 0);
+         if (this.hasTarget = bh !== Kh.ed, this.hasTarget) {
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6467-L6468` → after: `L6507-L6508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6507-L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6507-L6508) · [Before (L6467-L6468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6467-L6468)

```diff
-           QZ.fY = fZ;
-           for (let fZ = 0; fZ < 3; fZ++) QZ.position[fZ] = hZ.t.targetBlock(ZZ, 0, fZ), QZ.normal[fZ] = hZ.t.targetNormal(ZZ, 0, fZ), QZ.jH[fZ] = hZ.t.targetAdjacent(ZZ, 0, fZ)
+           Bh.lG = bh;
+           for (let bh = 0; bh < 3; bh++) Bh.position[bh] = Kh.r.targetBlock(hh, 0, bh), Bh.normal[bh] = Kh.r.targetNormal(hh, 0, bh), Bh.bS[bh] = Kh.r.targetAdjacent(hh, 0, bh)
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6476-L6479` → after: `L6516-L6519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6516-L6519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6516-L6519) · [Before (L6476-L6479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6476-L6479)

```diff
-     var Up = QZ(44497),
-       kp = QZ(44476),
-       Vp = QZ(42628),
-       Dp = QZ(39577);
+     var sO = Bh(44424),
+       qO = Bh(44411),
+       zO = Bh(42588),
+       cO = Bh(39514);
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6484` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6524) · [Before (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6484)

```diff
-         this.game = new Dp.d, this.client = new Dp.d, this.held = 0, this.movesFly = null
+         this.game = new cO.e, this.client = new cO.e, this.held = 0, this.movesFly = null
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6498` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6538) · [Before (L6498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6498)

```diff
-         this.game = new Dp.d, this.movesFly = null
+         this.game = new cO.e, this.movesFly = null
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6504` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6544) · [Before (L6504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6504)

```diff
-         return (this.game._getTotalBooleanVal() ? Yp : 0) | (this.client._getTotalBooleanVal() ? Op : 0)
+         return (this.game._getTotalBooleanVal() ? DO : 0) | (this.client._getTotalBooleanVal() ? jO : 0)
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6512-L6513` → after: `L6552-L6553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6552-L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6552-L6553) · [Before (L6512-L6513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6512-L6513)

```diff
-         let aZ = hZ.Pb.Keep;
-         return null !== QZ && (aZ = QZ ? hZ.Pb.On : hZ.Pb.Off), !(!ZZ || !(0, hZ.Ee)(ZZ, 0, aZ, fZ, QZ ? 1 : 0)) && (this.held = fZ, this.movesFly = null, !0)
+         let xh = Kh.Rb.Keep;
+         return null !== Bh && (xh = Bh ? Kh.Rb.On : Kh.Rb.Off), !(!hh || !(0, Kh.Ie)(hh, 0, xh, bh, Bh ? 1 : 0)) && (this.held = bh, this.movesFly = null, !0)
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6516` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6556) · [Before (L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6516)

```diff
-     var Tp = QZ(44716);
+     var GO = Bh(44654);
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6521` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6561) · [Before (L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6521)

```diff
-           x: NZ.d,
+           x: Rh.e,
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6529` → after: `L6569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6569) · [Before (L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6529)

```diff
-           fZ = hZ.t.viewProj;
+           bh = Kh.r.viewProj;
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6537` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6577) · [Before (L6537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6537)

```diff
-         for (let QZ = 0; QZ < 3; QZ++) fZ[QZ] = hZ.t.eye(ZZ, 0, QZ);
+         for (let Bh = 0; Bh < 3; Bh++) bh[Bh] = Kh.r.eye(hh, 0, Bh);
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6542` → after: `L6582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6582) · [Before (L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6542)

```diff
-           fZ = hZ.t.viewProj,
+           bh = Kh.r.viewProj,
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6553` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6593) · [Before (L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6553)

```diff
-         return hZ.t.heading(this.api.apiView, 0)
+         return Kh.r.heading(this.api.apiView, 0)
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6556` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6596) · [Before (L6556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6556)

```diff
-         return hZ.t.pitch(this.api.apiView, 0)
+         return Kh.r.pitch(this.api.apiView, 0)
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6559` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6599) · [Before (L6559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6559)

```diff
-         return hZ.t.tanHalfFovX(this.api.apiView, 0)
+         return Kh.r.tanHalfFovX(this.api.apiView, 0)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6562` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6602) · [Before (L6562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6562)

```diff
-         return hZ.t.tanHalfFovY(this.api.apiView, 0)
+         return Kh.r.tanHalfFovY(this.api.apiView, 0)
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6585-L6587` → after: `L6625-L6627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6625-L6627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6625-L6627) · [Before (L6585-L6587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6585-L6587)

```diff
-           rZ = hZ.t.viewProj,
-           NZ = pZ > 0 ? QZ / pZ : 0,
-           gZ = pZ > 0 ? -aZ / pZ : 0,
+           Zh = Kh.r.viewProj,
+           Rh = Oh > 0 ? Bh / Oh : 0,
+           nh = Oh > 0 ? -xh / Oh : 0,
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6614` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6654) · [Before (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6614)

```diff
-         fZ && (0, Tp.d)();
+         bh && (0, GO.b)();
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6616-L6619` → after: `L6656-L6659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6656-L6659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6656-L6659) · [Before (L6616-L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6616-L6619)

```diff
-           aZ = ZZ[0] - hZ.t.origin(QZ, 0, 0),
-           sZ = ZZ[1] - hZ.t.origin(QZ, 0, 1),
-           GZ = ZZ[2] - hZ.t.origin(QZ, 0, 2),
-           pZ = hZ.t.viewProj;
+           xh = hh[0] - Kh.r.origin(Bh, 0, 0),
+           Vh = hh[1] - Kh.r.origin(Bh, 0, 1),
+           kh = hh[2] - Kh.r.origin(Bh, 0, 2),
+           Oh = Kh.r.viewProj;
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6626` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6666) · [Before (L6626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6626)

```diff
-     var mp = QZ(8393);
+     var PO = Bh(8408);
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6628` → after: `L6668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6668) · [Before (L6628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6628)

```diff
-       xp = new Uint8Array(hZ.L * hZ.J);
+       UO = new Uint8Array(Kh.F * Kh.D);
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6641-L6642` → after: `L6681-L6682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6681-L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6681-L6682) · [Before (L6641-L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6641-L6642)

```diff
-         const fZ = new Uint8Array(hZ.L),
-           QZ = new Uint8Array(hZ.L);
+         const bh = new Uint8Array(Kh.F),
+           Bh = new Uint8Array(Kh.F);
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6650` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6690) · [Before (L6650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6650)

```diff
-           if (aZ === hZ.L) break;
+           if (xh === Kh.F) break;
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6654` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6694) · [Before (L6654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6654)

```diff
-           } = lp.encodeInto(GZ, xp.subarray(sZ, sZ + hZ.J));
+           } = rO.encodeInto(kh, UO.subarray(Vh, Vh + Kh.D));
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6656-L6657` → after: `L6696-L6697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6696-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6696-L6697) · [Before (L6656-L6657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6656-L6657)

```diff
-           const rZ = mp.l[pZ];
-           fZ[aZ] = "number" === typeof rZ ? rZ : 0, QZ[aZ] = yZ, aZ++, sZ += yZ
+           const Zh = PO.k[Oh];
+           bh[xh] = "number" === typeof Zh ? Zh : 0, Bh[xh] = vh, xh++, Vh += vh
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6659` → after: `L6699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6699) · [Before (L6659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6659)

```diff
-         this.held = (0, hZ.ne)(ZZ, 0, aZ, fZ, QZ, xp.subarray(0, sZ))
+         this.held = (0, Kh.re)(hh, 0, xh, bh, Bh, UO.subarray(0, Vh))
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6665-L6666` → after: `L6705-L6706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6705-L6706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6705-L6706) · [Before (L6665-L6666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6665-L6666)

```diff
-       return aZ.length <= hZ.J && function(ZZ, fZ, QZ, aZ) {
-         return (0, yG.e)(), (0, hZ.xf)(ZZ, fZ, QZ, aZ)
+       return xh.length <= Kh.D && function(hh, bh, Bh, xh) {
+         return (0, Ok.c)(), (0, Kh.Df)(hh, bh, Bh, xh)
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6681-L6683` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6721-L6723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6721-L6723) · [Before (L6681-L6683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6681-L6683)

```diff
-         off: hZ.Cd.Off,
-         key: hZ.Cd.Key,
-         touch: hZ.Cd.Touch
+         off: Kh.Md.Off,
+         key: Kh.Md.Key,
+         touch: Kh.Md.Touch
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6688-L6689` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6728-L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6728-L6729) · [Before (L6688-L6689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6688-L6689)

```diff
-         this.options = ZZ, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, zZ.i)(ZZ)) throw ZZ;
+         this.options = hh, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, Xh.g)(hh)) throw hh;
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6691` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6731) · [Before (L6691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6691)

```diff
-         }, this.api = ZZ.api, this.tables = ZZ.tables, this.onError = null !== (fZ = ZZ.onError) && void 0 !== fZ ? fZ : ZZ => {
+         }, this.api = hh.api, this.tables = hh.tables, this.onError = null !== (bh = hh.onError) && void 0 !== bh ? bh : hh => {
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6697` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6737) · [Before (L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6697)

```diff
-             joins: ZZ => "message" === ZZ.type && ZZ.hg === Np.Nc.NewClientOptions,
+             joins: hh => "message" === hh.type && hh.kv === RO.Mc.NewClientOptions,
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6797` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6837) · [Before (L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6797)

```diff
-         return null !== fZ && (QZ = fZ, aZ = 0, sZ = ZZ[0], GZ = ZZ[1], pZ = ZZ[2], (0, yG.e)(), (0, hZ.ue)(QZ, aZ, sZ, GZ, pZ));
+         return null !== bh && (Bh = bh, xh = 0, Vh = hh[0], kh = hh[1], Oh = hh[2], (0, Ok.c)(), (0, Kh.ze)(Bh, xh, Vh, kh, Oh));
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6805` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6845) · [Before (L6805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6805)

```diff
-         return null === fZ ? (this.pendingZoom = ZZ, !1) : (this.pendingZoom = null, (0, hZ.sg)(fZ, 0, ZZ, 1))
+         return null === bh ? (this.pendingZoom = hh, !1) : (this.pendingZoom = null, (0, Kh.Eg)(bh, 0, hh, 1))
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6809` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6849) · [Before (L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6809)

```diff
-         return null !== fZ && (0, hZ.ng)(fZ, 0, ZZ ? 1 : 0)
+         return null !== bh && (0, Kh.zg)(bh, 0, hh ? 1 : 0)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6813` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6853) · [Before (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6813)

```diff
-         return null !== ZZ && (fZ = ZZ, QZ = 0, (0, yG.e)(), (0, hZ.Lf)(fZ, QZ));
+         return null !== hh && (bh = hh, Bh = 0, (0, Ok.c)(), (0, Kh.Vf)(bh, Bh));
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6828` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6868) · [Before (L6828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6828)

```diff
-         return null !== pZ && (0, hZ.ef)(pZ, 0, ZZ, fZ, QZ, aZ, sZ, GZ)
+         return null !== Oh && (0, Kh.cf)(Oh, 0, hh, bh, Bh, xh, Vh, kh)
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6832` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6872) · [Before (L6832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6832)

```diff
-         return null !== fZ && (0, hZ.zg)(fZ, 0, null !== ZZ && void 0 !== ZZ ? ZZ : 1 / 0)
+         return null !== bh && (0, Kh.Hg)(bh, 0, null !== hh && void 0 !== hh ? hh : 1 / 0)
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6836` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6876) · [Before (L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6836)

```diff
-         return null !== QZ && (0, hZ.tf)(QZ, 0, ZZ, fZ, 0)
+         return null !== Bh && (0, Kh.zf)(Bh, 0, hh, bh, 0)
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6840` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6880) · [Before (L6840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6840)

```diff
-         return null !== ZZ && (0, hZ.tf)(ZZ, 0, 0, 0, 1)
+         return null !== hh && (0, Kh.zf)(hh, 0, 0, 0, 1)
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6845` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6885) · [Before (L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6845)

```diff
-         return null !== aZ && rG(aZ, QZ ? qZ.Ld : 0, ZZ, (0, LQ.h)(fZ))
+         return null !== xh && vk(xh, Bh ? fh.Ad : 0, hh, (0, QB.i)(bh))
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6866` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6906) · [Before (L6866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6866)

```diff
-         this.overflowGen = hZ.t.eventOverflowGen(QZ, 0), this.resyncOwed = 0 !== hZ.t.eventOverflowMask(QZ, 0), ZZ.setGameHost(this), ZZ.setEventWalker((ZZ => {
+         this.overflowGen = Kh.r.eventOverflowGen(Bh, 0), this.resyncOwed = 0 !== Kh.r.eventOverflowMask(Bh, 0), hh.setGameHost(this), hh.setEventWalker((hh => {
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6874` → after: `L6914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6914) · [Before (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6874)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : py(hZ.t.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : kv(Kh.r.promptEntity(this.api.apiView, 0))
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6877` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6917) · [Before (L6877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6877)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? hZ.nc.None : hZ.t.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? Kh.sc.None : Kh.r.interactLabel(this.api.apiView, 0)
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6880` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6920) · [Before (L6880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6880)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : hZ.t.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : Kh.r.interactIcon(this.api.apiView, 0)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6890` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6930) · [Before (L6890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6890)

```diff
-         "connection" === ZZ.type ? ZZ.phase === qZ.X.Activated && ZZ.conn !== this.activeConn && ZZ.conn > this.closedThrough ? (this.endSession(), this.activeConn = ZZ.conn, this.endGameGrants(), this.dropGameCamera()) : ZZ.phase !== qZ.X.Left && ZZ.phase !== qZ.X.Closed || ZZ.c … [truncated]
+         "connection" === hh.type ? hh.phase === fh.T.Activated && hh.conn !== this.activeConn && hh.conn > this.closedThrough ? (this.endSession(), this.activeConn = hh.conn, this.endGameGrants(), this.dropGameCamera()) : hh.phase !== fh.T.Left && hh.phase !== fh.T.Closed || hh.c … [truncated]
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6911-L6912` → after: `L6951-L6952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6951-L6952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6951-L6952) · [Before (L6911-L6912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6911-L6912)

```diff
-             if ("message" !== ZZ.type || ZZ.hg !== Np.Nc.GameCodeMessage || ZZ.payloadKind !== qZ.Rc.Msgpack) return null;
-             const fZ = (0, LQ.d)(ZZ.payload);
+             if ("message" !== hh.type || hh.kv !== RO.Mc.GameCodeMessage || hh.payloadKind !== fh.Bc.Msgpack) return null;
+             const bh = (0, QB.e)(hh.payload);
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6924` → after: `L6964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6964) · [Before (L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6924)

```diff
-           if ((0, iZ.g)(ZZ)) return void this.guard((() => {
+           if ((0, gh.e)(hh)) return void this.guard((() => {
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6959` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6999) · [Before (L6959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6959)

```diff
-         this.highlightOwed = null === fZ ? !(0, hZ.Pe)(ZZ, 0, ay, ay, 0) : !(0, hZ.Pe)(ZZ, 0, fZ.pos, fZ.normal, 1)
+         this.highlightOwed = null === bh ? !(0, Kh.Qe)(hh, 0, Bv, Bv, 0) : !(0, Kh.Qe)(hh, 0, bh.pos, bh.normal, 1)
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6972` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7012) · [Before (L6972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6972)

```diff
-           sZ = ZZ.gameNameWithVariation, GZ = null !== (NZ = (0, pZ.Fb)(sZ)) && void 0 !== NZ ? NZ : void 0, yZ = (0, dZ.r)(ZZ.lobbyName), rZ = (0, dZ.F)(ZZ.lobbyName)
+           Vh = hh.gameNameWithVariation, kh = null !== (Rh = (0, Oh.ob)(Vh)) && void 0 !== Rh ? Rh : void 0, vh = (0, Sh.k)(hh.lobbyName), Zh = (0, Sh.t)(hh.lobbyName)
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6983` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7023) · [Before (L6983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6983)

```diff
-           IZ = null !== (KZ = null === (vZ = this.options.gameFactory((0, pZ.Lb)(sZ))) || void 0 === vZ ? void 0 : vZ(rZ, yZ, GZ, gZ)) && void 0 !== KZ ? KZ : {}
+           oh = null !== (Th = null === (Hh = this.options.gameFactory((0, Oh.wb)(Vh))) || void 0 === Hh ? void 0 : Hh(Zh, vh, kh, nh)) && void 0 !== Th ? Th : {}
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6999` → after: `L7039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7039) · [Before (L6999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6999)

```diff
-         this.owners = zZ, this.tickers = zZ.filter((ZZ => void 0 !== ZZ.oC)), this.renderers = zZ.filter((ZZ => void 0 !== ZZ.onAfterRender)), this.receivers = zZ.filter((ZZ => void 0 !== ZZ.onReceivedMessageFromServer)), this.writeAltVeto(zZ), this.writeHooks(zZ), this.writePubl … [truncated]
+         this.owners = Xh, this.tickers = Xh.filter((hh => void 0 !== hh.pW)), this.renderers = Xh.filter((hh => void 0 !== hh.onAfterRender)), this.receivers = Xh.filter((hh => void 0 !== hh.onReceivedMessageFromServer)), this.writeAltVeto(Xh), this.writeHooks(Xh), this.writePubl … [truncated]
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7006` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7046) · [Before (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7006)

```diff
-           (0, EZ.f)((ZZ => this.tables.getClientOption(ZZ))) && Mp(this.tables)
+           (0, ah.d)((hh => this.tables.getClientOption(hh))) && dO(this.tables)
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7027` → after: `L7067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7067) · [Before (L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7027)

```diff
-           this.round(this.tickers, yy), (0, Jp.c)(performance.now() - ZZ)
+           this.round(this.tickers, Ov), (0, wO.d)(performance.now() - hh)
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7037-L7039` → after: `L7077-L7079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7077-L7079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7077-L7079) · [Before (L7037-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7037-L7039)

```diff
-           aZ = hZ.t.frameMs(QZ, 0);
-         Vp.j.frame(aZ, hZ.t.heading(QZ, 0), hZ.t.pitch(QZ, 0), Vp.h[ZZ]);
-         const sZ = (0, Jp.j)(ZZ, aZ);
+           xh = Kh.r.frameMs(Bh, 0);
+         zO.k.frame(xh, Kh.r.heading(Bh, 0), Kh.r.pitch(Bh, 0), zO.f[hh]);
+         const Vh = (0, wO.i)(hh, xh);
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7043` → after: `L7083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7083) · [Before (L7043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7043)

```diff
-             (0, Kp.d)().turnDamageIndicators(ZZ.cameraHeading), (0, Kp.d)().turnSoundCues(ZZ.cameraHeading)
+             (0, TO.b)().turnDamageIndicators(hh.cameraHeading), (0, TO.b)().turnSoundCues(hh.cameraHeading)
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7058` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7098) · [Before (L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058)

```diff
-         this.ticks = 0, (0, Jp.f)(GZ, ZZ, sZ, this.report)
+         this.ticks = 0, (0, wO.h)(kh, hh, Vh, this.report)
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7065` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7105) · [Before (L7065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7065)

```diff
-           fZ = hZ.t.eventOverflowGen(ZZ, 0),
+           bh = Kh.r.eventOverflowGen(hh, 0),
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7069` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7109) · [Before (L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7069)

```diff
-         const aZ = hZ.t.eventOverflowMask(ZZ, 0),
+         const xh = Kh.r.eventOverflowMask(hh, 0),
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7071` → after: `L7111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7111) · [Before (L7071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7071)

```diff
-         0 === aZ || null === sZ || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, hZ.Ae)(sZ, 0, aZ);
+         0 === xh || null === Vh || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Kh.Fe)(Vh, 0, xh);
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7078` → after: `L7118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7118) · [Before (L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7078)

```diff
-         if (ZZ === hZ.ac.Director) try {
+         if (hh === Kh.dc.Director) try {
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7081` → after: `L7121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7121) · [Before (L7081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7081)

```diff
-           return this.report(NZ), hZ.lb.None
+           return this.report(Rh), Kh.cb.None
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7083` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7123) · [Before (L7083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7083)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return ZZ === hZ.ac.AltVeto ? hZ.k.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return hh === Kh.dc.AltVeto ? Kh.k.Allow : 0;
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7087` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7127) · [Before (L7087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7087)

```diff
-           throw (0, zZ.i)(NZ) && (this.fault = NZ), NZ
+           throw (0, Xh.g)(Rh) && (this.fault = Rh), Rh
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7100-L7101` → after: `L7140-L7141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7140-L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7140-L7141) · [Before (L7100-L7101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7100-L7101)

```diff
-           case hZ.ac.AltVeto:
-           case hZ.ac.AltAction: {
+           case Kh.dc.AltVeto:
+           case Kh.dc.AltAction: {
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7106` → after: `L7146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7146) · [Before (L7106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7106)

```diff
-             if (ZZ === hZ.ac.AltAction) return this.first((ZZ => {
+             if (hh === Kh.dc.AltAction) return this.first((hh => {
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7116` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7156) · [Before (L7116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7116)

```diff
-           case hZ.ac.Click: {
+           case Kh.dc.Click: {
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7118-L7119` → after: `L7158-L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7158-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7158-L7159) · [Before (L7118-L7119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7118-L7119)

```diff
-               gZ = 0 !== (ZZ & hZ.R.Alt),
-               IZ = 0 !== (ZZ & hZ.R.HasPos),
+               nh = 0 !== (hh & Kh.L.Alt),
+               oh = 0 !== (hh & Kh.L.HasPos),
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7123` → after: `L7163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7163) · [Before (L7123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7123)

```diff
-               zZ = 0 !== (ZZ & hZ.R.Up),
+               Xh = 0 !== (hh & Kh.L.Up),
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7125` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7165) · [Before (L7125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7125)

```diff
-             if (0 === (ZZ & hZ.R.AttackOnly) && this.first((ZZ => {
+             if (0 === (hh & Kh.L.AttackOnly) && this.first((hh => {
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7138` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178) · [Before (L7138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7138)

```diff
-           case hZ.ac.ChangeBlock: {
+           case Kh.dc.ChangeBlock: {
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7146` → after: `L7186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7186) · [Before (L7146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7146)

```diff
-           case hZ.ac.DropItem: {
+           case Kh.dc.DropItem: {
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7154` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7194) · [Before (L7154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7154)

```diff
-             return this.onError(new Error(`Unknown game call kind ${ZZ}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${hh}`)), 0
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7158` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7198) · [Before (L7158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7158)

```diff
-         const yZ = sZ === hZ.Qc ? null : Zy.decode(this.api.eventBytes(GZ, Math.min(sZ, pZ)));
+         const vh = Vh === Kh.Zc ? null : uO.decode(this.api.eventBytes(kh, Math.min(Vh, Oh)));
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7160-L7162` → after: `L7200-L7202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7200-L7202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7200-L7202) · [Before (L7160-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7160-L7162)

```diff
-           Ga: [ZZ, fZ, QZ],
-           pa: aZ,
-           ya: yZ
+           eh: [hh, bh, Bh],
+           Gh: xh,
+           yh: vh
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7170` → after: `L7210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7210) · [Before (L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7170)

```diff
-         })), this.jI("blockChangeRefused", null), this.jI("EditBoard", {
+         })), this.OW("blockChangeRefused", null), this.OW("EditBoard", {
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7172` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7212) · [Before (L7172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7172)

```diff
-         }), this.jI("EditCodeBlock", {
+         }), this.OW("EditCodeBlock", {
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7175` → after: `L7215-L7232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7215-L7232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7215-L7232) · [Before (L7175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7175)

```diff
-         })
+         }), this.guard((() => {
+           ! function(hh, bh) {
+             const {
+               blockScreen: Bh
+             } = bh;
+             if (null === Bh) return;
+             const [xh, kh, Oh] = Bh.pos;
+             if (!hh.some((hh => {
+                 let {
+                   eh: bh
+                 } = hh;
+                 return bh[0] === xh && bh[1] === kh && bh[2] === Oh
+               }))) return;
+             bh.blockScreen = null;
+             const vh = Vh.f.topDialog();
+             (null === vh || void 0 === vh ? void 0 : vh.menu) === Bh.menu && vh.opt === Bh.opt && Vh.f.closeDialog()
+ ... (2 more added lines; see GitHub link above)
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7178` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7235) · [Before (L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178)

```diff
-         ZZ === hZ.rc.ChestOpened ? this.items.chestOpened(QZ, aZ, sZ) : ZZ !== hZ.rc.Synced && ZZ !== hZ.rc.ChestClosed && ZZ !== hZ.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         hh === Kh.uc.ChestOpened ? this.items.chestOpened(Bh, xh, Vh) : hh !== Kh.uc.Synced && hh !== Kh.uc.ChestClosed && hh !== Kh.uc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7181-L7182` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7238-L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7238-L7239) · [Before (L7181-L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7181-L7182)

```diff
-               case hZ.rc.Synced:
-                 rZ.l.jI("syncedInvenFromServer");
+               case Kh.uc.Synced:
+                 Zh.i.OW("syncedInvenFromServer");
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7184-L7186` → after: `L7241-L7243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7241-L7243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7241-L7243) · [Before (L7184-L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7184-L7186)

```diff
-               case hZ.rc.ChestOpened:
-               case hZ.rc.ChestClosed:
-                 rZ.l.jI("chestToggleFromServer", ZZ === hZ.rc.ChestOpened, !0);
+               case Kh.uc.ChestOpened:
+               case Kh.uc.ChestClosed:
+                 Zh.i.OW("chestToggleFromServer", hh === Kh.uc.ChestOpened, !0);
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7188-L7189` → after: `L7245-L7246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7245-L7246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7245-L7246) · [Before (L7188-L7189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7188-L7189)

```diff
-               case hZ.rc.ChestRefreshed:
-                 rZ.l.jI("chestRefreshedFromServer");
+               case Kh.uc.ChestRefreshed:
+                 Zh.i.OW("chestRefreshedFromServer");
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7191-L7193` → after: `L7248-L7250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7248-L7250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7248-L7250) · [Before (L7191-L7193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7191-L7193)

```diff
-               case hZ.rc.EnchantingTable:
-                 rZ.l.jI("enchantingTable", {
-                   ZI: aZ,
+               case Kh.uc.EnchantingTable:
+                 Zh.i.OW("enchantingTable", {
+                   iZ: xh,
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7197-L7198` → after: `L7254-L7255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7254-L7255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7254-L7255) · [Before (L7197-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7197-L7198)

```diff
-               case hZ.rc.HotbarRequest:
-                 rZ.l.jI("setSelectedInventorySlotI", fZ, !0);
+               case Kh.uc.HotbarRequest:
+                 Zh.i.OW("setSelectedInventorySlotI", bh, !0);
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7200-L7201` → after: `L7257-L7258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7257-L7258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7257-L7258) · [Before (L7200-L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7200-L7201)

```diff
-               case hZ.rc.Scrolled:
-                 rZ.l.jI("ScrollInventorySlot", fZ);
+               case Kh.uc.Scrolled:
+                 Zh.i.OW("ScrollInventorySlot", bh);
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7203-L7204` → after: `L7260-L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7260-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7260-L7261) · [Before (L7203-L7204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7203-L7204)

```diff
-               case hZ.rc.NumberKey:
-                 rZ.l.jI("numkeyPressed", fZ + 1);
+               case Kh.uc.NumberKey:
+                 Zh.i.OW("numkeyPressed", bh + 1);
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7206-L7207` → after: `L7263-L7264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7263-L7264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7263-L7264) · [Before (L7206-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7206-L7207)

```diff
-               case hZ.rc.DropRequested:
-                 rZ.l.jI("DropInvenItem", 0 !== fZ);
+               case Kh.uc.DropRequested:
+                 Zh.i.OW("DropInvenItem", 0 !== bh);
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7210` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7267) · [Before (L7210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7210)

```diff
-                 throw new zZ.e(`InventoryEvent of no kind: what ${ZZ}`)
+                 throw new Xh.c(`InventoryEvent of no kind: what ${hh}`)
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7219` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7276) · [Before (L7219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7219)

```diff
-         this.jI("shotPlayer", {
+         this.OW("shotPlayer", {
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7227-L7228` → after: `L7284-L7285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7284-L7285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7284-L7285) · [Before (L7227-L7228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7227-L7228)

```diff
-         if (0 === (QZ & qZ.gc.Watched)) this.jI("closeShopOnDamaged", null);
-         else if (!(0, PZ.m)()) return;
+         if (0 === (Bh & fh.$b.Watched)) this.OW("closeShopOnDamaged", null);
+         else if (!(0, sh.k)()) return;
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7230-L7231` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7287-L7288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7287-L7288) · [Before (L7230-L7231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7230-L7231)

```diff
-           rZ.l.jI("damagedByOtherPlayer", {
-             yQ: null,
+           Zh.i.OW("damagedByOtherPlayer", {
+             OO: null,
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7233` → after: `L7290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7290) · [Before (L7233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7233)

```diff
-             TG: ZZ
+             YO: hh
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7239-L7240` → after: `L7296-L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7296-L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7296-L7297) · [Before (L7239-L7240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7239-L7240)

```diff
-           rZ.l.jI("yourAttackHit", {
-             qa: aZ,
+           Zh.i.OW("yourAttackHit", {
+             ck: xh,
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7247` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7304) · [Before (L7247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7247)

```diff
-         this.localPhysicsType = ZZ, this.jI("PlayerPhysicsTypeUpdate", ZZ)
+         this.localPhysicsType = hh, this.OW("PlayerPhysicsTypeUpdate", hh)
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7251` → after: `L7308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7308) · [Before (L7251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7251)

```diff
-           ZZ === qZ.Xd.UPDATE ? (0, UZ.g)(fZ, {
+           hh === fh.Nd.UPDATE ? (0, qh.l)(bh, {
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7263` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7320) · [Before (L7263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7263)

```diff
-         this.jI("showBottomMessage", {
+         this.OW("showBottomMessage", {
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7270` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7327) · [Before (L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7270)

```diff
-         this.jI("showBottomMessage", Bp)
+         this.OW("showBottomMessage", EO)
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7274` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7331) · [Before (L7274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7274)

```diff
-         !this.zoomUnshown || ZZ && this.zoomHeld || (this.zoomUnshown = !1, this.jI("cameraZoomSet", this.zoom)), this.zoomHeld = ZZ
+         !this.zoomUnshown || hh && this.zoomHeld || (this.zoomUnshown = !1, this.OW("cameraZoomSet", this.zoom)), this.zoomHeld = hh
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7279-L7283` → after: `L7336-L7340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7336-L7340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7336-L7340) · [Before (L7279-L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7279-L7283)

```diff
-             yQ: fZ,
-             rQ: QZ
-           } = (0, Up.b)(kp.r, ZZ);
-           rZ.l.jI("damagedByOtherPlayer", {
-             yQ: fZ,
+             OO: bh,
+             vO: Bh
+           } = (0, sO.e)(qO.s, hh);
+           Zh.i.OW("damagedByOtherPlayer", {
+             OO: bh,
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7304` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7361) · [Before (L7304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7304)

```diff
-                   mode: hZ.ge.All,
+                   mode: Kh.je.All,
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7308-L7309` → after: `L7365-L7366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7365-L7366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7365-L7366) · [Before (L7308-L7309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7308-L7309)

```diff
-               } return aZ ? QZ.size > hZ.Fc ? {
-               mode: hZ.ge.All,
+               } return xh ? Bh.size > Kh.Lc ? {
+               mode: Kh.je.All,
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7312` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7369) · [Before (L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7312)

```diff
-               mode: hZ.ge.Filter,
+               mode: Kh.je.Filter,
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7315` → after: `L7372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7372) · [Before (L7315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7315)

```diff
-               mode: hZ.ge.Off,
+               mode: Kh.je.Off,
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7321` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7378) · [Before (L7321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7321)

```diff
-             mode: hZ.ge.All,
+             mode: Kh.je.All,
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7325` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7382) · [Before (L7325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7325)

```diff
-         if (QZ.mode === hZ.ge.Off && !this.vetoSet) return;
+         if (Bh.mode === Kh.je.Off && !this.vetoSet) return;
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7327` → after: `L7384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7384) · [Before (L7327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7327)

```diff
-         (0, hZ.Sf)(fZ, 0, QZ.mode, QZ.roots.length, aZ) ? this.vetoSet = QZ.mode !== hZ.ge.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, Kh.eg)(bh, 0, Bh.mode, Bh.roots.length, xh) ? this.vetoSet = Bh.mode !== Kh.je.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7340` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7397) · [Before (L7340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7340)

```diff
-           for (const QZ of ZZ) QZ.onPlayerAltAction && (fZ |= 1 << hZ.ac.AltAction), (QZ.onPlayerClick || QZ.onPlayerClickUp || QZ.onPlayerAttackEntity) && (fZ |= 1 << hZ.ac.Click), QZ.onPlayerChangeBlock && (fZ |= 1 << hZ.ac.ChangeBlock), QZ.onPlayerDropItem && (fZ |= 1 << hZ.ac … [truncated]
+           for (const Bh of hh) Bh.onPlayerAltAction && (bh |= 1 << Kh.dc.AltAction), (Bh.onPlayerClick || Bh.onPlayerClickUp || Bh.onPlayerAttackEntity) && (bh |= 1 << Kh.dc.Click), Bh.onPlayerChangeBlock && (bh |= 1 << Kh.dc.ChangeBlock), Bh.onPlayerDropItem && (bh |= 1 << Kh.dc … [truncated]
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7343` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7400) · [Before (L7343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7343)

```diff
-         (0 !== QZ || this.hooksSet) && ((0, hZ.dg)(fZ, 0, QZ) ? this.hooksSet = 0 !== QZ : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== Bh || this.hooksSet) && ((0, Kh.pg)(bh, 0, Bh) ? this.hooksSet = 0 !== Bh : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7352` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7409) · [Before (L7352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7352)

```diff
-         fZ !== this.promptWatchSent && ZZ && !this.stopped() && (0, hZ.Cg)(ZZ, 0, sy[fZ]) && (this.promptWatchSent = fZ)
+         bh !== this.promptWatchSent && hh && !this.stopped() && (0, Kh.Mg)(hh, 0, xv[bh]) && (this.promptWatchSent = bh)
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7356` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7413) · [Before (L7356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7356)

```diff
-         fZ && ZZ !== this.writtenPublicLobby && ((0, hZ.rg)(fZ, 0, ZZ ? 1 : 0) ? this.writtenPublicLobby = ZZ : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         bh && hh !== this.writtenPublicLobby && ((0, Kh.Cg)(bh, 0, hh ? 1 : 0) ? this.writtenPublicLobby = hh : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7360` → after: `L7417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7417) · [Before (L7360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7360)

```diff
-         fZ && ((0, hZ.ig)(fZ, 0, null === ZZ ? 0 : 1, null === ZZ ? Qy : fy.encode(ZZ)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         bh && ((0, Kh.ug)(bh, 0, null === hh ? 0 : 1, null === hh ? bv : hv.encode(hh)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7376` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7433) · [Before (L7376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7376)

```diff
-           rZ.l.jI(ZZ, fZ)
+           Zh.i.OW(hh, bh)
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7395` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7452) · [Before (L7395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7395)

```diff
-         this.sessionLive = !1, this.localPhysicsType = XZ.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = Jh.r.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7449` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7506) · [Before (L7449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7449)

```diff
-       return ZZ === hZ.Tc ? null : String(ZZ)
+       return hh === Kh.ad ? null : String(hh)
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7453` → after: `L7510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7510) · [Before (L7453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7453)

```diff
-       ZZ.oC(qZ.Td)
+       hh.pW(fh.Hd)
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7482-L7485` → after: `L7539-L7542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7539-L7542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7539-L7542) · [Before (L7482-L7485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7482-L7485)

```diff
-     var uy = QZ(39554),
-       qy = QZ(39533),
-       zy = QZ(13968),
-       hy = QZ(39564);
+     var Hv = Bh(14162),
+       tv = Bh(39497),
+       fv = Bh(14148),
+       Xv = Bh(14142);
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7489` → after: `L7546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7546) · [Before (L7489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7489)

```diff
-           src: [...(0, zy.q)(ZZ).src],
+           src: [...(0, fv.r)(hh).src],
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7494` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7551) · [Before (L7494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7494)

```diff
-       return fZ.load = () => (fZ._preload = !0, (0, hy.c)(ZZ), QZ()), fZ
+       return bh.load = () => (bh._preload = !0, (0, Xv.e)(hh), Bh()), bh
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7522` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7579) · [Before (L7522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7522)

```diff
-         (0, Ns.k)(ZZ)
+         (0, nV.h)(hh)
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7554` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7611) · [Before (L7554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7554)

```diff
-     var by = QZ(42858);
+     var Cv = Bh(4642);
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7566` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7623) · [Before (L7566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7566)

```diff
-         this.hidesHud !== ZZ && (this.hidesHud = ZZ, Oa.e.set({
+         this.hidesHud !== hh && (this.hidesHud = hh, Gx.d.set({
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7579` → after: `L7636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7636) · [Before (L7579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7579)

```diff
-       return Sy ??= new Ay(new by.f(Ly)), Sy
+       return Qv ??= new iv(new Cv.h(Lv)), Qv
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7588` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7645) · [Before (L7588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7588)

```diff
-       Oa.e.get("scriptedCameraFacing") !== ZZ && Oa.e.set({
+       Gx.d.get("scriptedCameraFacing") !== hh && Gx.d.set({
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7592-L7597` → after: `L7649-L7654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7649-L7654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7649-L7654) · [Before (L7592-L7597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7592-L7597)

```diff
-     var dy = QZ(10380),
-       Ey = QZ(10310),
-       ty = QZ(44527),
-       iy = QZ(44896),
-       Hy = QZ(6709);
-     const Py = Object.entries(hZ.Zb).reduce(((ZZ, fZ) => {
+     var Jv = Bh(10422),
+       Sv = Bh(10324),
+       av = Bh(44450),
+       Nv = Bh(44839),
+       gv = Bh(6797);
+     const Fv = Object.entries(Kh.ac).reduce(((hh, bh) => {
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7604` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7661) · [Before (L7604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7604)

```diff
-       return 0 !== ((null !== (QZ = ZZ.itemFlags[fZ]) && void 0 !== QZ ? QZ : 0) & hZ.uc.Stackable)
+       return 0 !== ((null !== (Bh = hh.itemFlags[bh]) && void 0 !== Bh ? Bh : 0) & Kh.yc.Stackable)
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7619` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7676) · [Before (L7619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7619)

```diff
-           return QZ === hZ.zc ? void 0 : QZ
+           return Bh === Kh.Dc ? void 0 : Bh
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7623` → after: `L7680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7680) · [Before (L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7623)

```diff
-           const aZ = null !== (QZ = ZZ.itemHarvests[fZ]) && void 0 !== QZ ? QZ : 0;
+           const xh = null !== (Bh = hh.itemHarvests[bh]) && void 0 !== Bh ? Bh : 0;
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7628-L7629` → after: `L7685-L7686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7685-L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7685-L7686) · [Before (L7628-L7629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7628-L7629)

```diff
-           const sZ = null !== (QZ = ZZ.itemLevels[fZ]) && void 0 !== QZ ? QZ : hZ.zc;
-           return sZ !== hZ.zc ? sZ : null !== (aZ = (0, np.harvestsNullLevelOf)(fZ)) && void 0 !== aZ ? aZ : void 0
+           const Vh = null !== (Bh = hh.itemLevels[bh]) && void 0 !== Bh ? Bh : Kh.Dc;
+           return Vh !== Kh.Dc ? Vh : null !== (xh = (0, mO.harvestsNullLevelOf)(bh)) && void 0 !== xh ? xh : void 0
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7650` → after: `L7707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7707) · [Before (L7650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7650)

```diff
-           if (void 0 === fZ) throw new Error(`No item is named ${ZZ}, an item's root`);
+           if (void 0 === bh) throw new Error(`No item is named ${hh}, an item's root`);
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7661-L7668` → after: `L7718-L7725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7718-L7725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7718-L7725) · [Before (L7661-L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7661-L7668)

```diff
-           blockFlags: Dy(sZ, hZ.B.BYTES, hZ.B.flags),
-           blockHarvestTypes: Dy(sZ, hZ.B.BYTES, hZ.B.harvestType),
-           blockHarvestLevels: Dy(sZ, hZ.B.BYTES, hZ.B.harvestLevel),
-           blockAttachedTops: Yy(sZ, hZ.B.BYTES, hZ.B.attachedTop),
-           itemFlags: Dy(GZ, hZ.xc.BYTES, hZ.xc.flags),
-           itemHarvests: Dy(GZ, hZ.xc.BYTES, hZ.xc.harvests),
-           itemLevels: Dy(GZ, hZ.xc.BYTES, hZ.xc.level)
-         }, (0, Hy.k)(Object.freeze(aZ)), (0, iy.e)()
+           blockFlags: cv(Vh, Kh.v.BYTES, Kh.v.flags),
+           blockHarvestTypes: cv(Vh, Kh.v.BYTES, Kh.v.harvestType),
+           blockHarvestLevels: cv(Vh, Kh.v.BYTES, Kh.v.harvestLevel),
+           blockAttachedTops: Dv(Vh, Kh.v.BYTES, Kh.v.attachedTop),
+           itemFlags: cv(kh, Kh.Cc.BYTES, Kh.Cc.flags),
+           itemHarvests: cv(kh, Kh.Cc.BYTES, Kh.Cc.harvests),
+           itemLevels: cv(kh, Kh.Cc.BYTES, Kh.Cc.level)
+         }, (0, gv.f)(Object.freeze(xh)), (0, Nv.d)()
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7671-L7673` → after: `L7728-L7730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7728-L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7728-L7730) · [Before (L7671-L7673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7671-L7673)

```diff
-         if ("number" === typeof ZZ) return void 0 === (0, Hy.g)(ZZ) ? void 0 : ZZ;
-         const fZ = (0, Hy.d)(ZZ);
-         return void 0 === fZ && ky.test(ZZ) ? void 0 === (0, Hy.g)(+ZZ) ? void 0 : +ZZ : fZ
+         if ("number" === typeof hh) return void 0 === (0, gv.d)(hh) ? void 0 : hh;
+         const bh = (0, gv.b)(hh);
+         return void 0 === bh && qv.test(hh) ? void 0 === (0, gv.d)(+hh) ? void 0 : +hh : bh
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7678` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7735) · [Before (L7678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7678)

```diff
-         if (void 0 === fZ) throw new Error(`Item ${ZZ} not found in registry`);
+         if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7682` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7739) · [Before (L7682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7682)

```diff
-         return 0 !== ZZ && void 0 !== (0, Hy.g)(ZZ) ? this.metaOf(ZZ).rootId : ZZ
+         return 0 !== hh && void 0 !== (0, gv.d)(hh) ? this.metaOf(hh).rootId : hh
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7685` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7742) · [Before (L7685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7685)

```diff
-         return this.metas[ZZ] ??= (0, Ey.k)((0, Hy.g)(ZZ), ZZ, this.rootIdOf, (0, np.rootMetaDescOf)(ZZ))
+         return this.metas[hh] ??= (0, Sv.g)((0, gv.d)(hh), hh, this.rootIdOf, (0, mO.rootMetaDescOf)(hh))
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7690` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7747) · [Before (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7690)

```diff
-         if (void 0 === fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7696-L7697` → after: `L7753-L7754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7753-L7754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7753-L7754) · [Before (L7696-L7697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7696-L7697)

```diff
-         if (void 0 === fZ) throw new Error(`Item ${ZZ} not found in registry`);
-         return (0, Hy.g)(fZ)
+         if (void 0 === bh) throw new Error(`Item ${hh} not found in registry`);
+         return (0, gv.d)(bh)
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7705-L7706` → after: `L7762-L7763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7762-L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7762-L7763) · [Before (L7705-L7706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7705-L7706)

```diff
-             aZ = fZ > 0 ? (0, Hy.d)(ZZ.slice(0, fZ)) : void 0;
-           QZ = void 0 !== aZ && this.isBlockId(aZ) && (0, np.rootMetaDescOf)(aZ) === ZZ ? aZ : void 0
+             xh = bh > 0 ? (0, gv.b)(hh.slice(0, bh)) : void 0;
+           Bh = void 0 !== xh && this.isBlockId(xh) && (0, mO.rootMetaDescOf)(xh) === hh ? xh : void 0
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7709` → after: `L7766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7766) · [Before (L7709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7709)

```diff
-         if (!fZ) throw new Error(`Invalid block name. You sent ${ZZ}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!bh) throw new Error(`Invalid block name. You sent ${hh}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7716` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7773) · [Before (L7716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7716)

```diff
-         return 0 !== ZZ && (0, Hy.g)(ZZ) || dy.d
+         return 0 !== hh && (0, gv.d)(hh) || Jv.d
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7724` → after: `L7781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7781) · [Before (L7724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7724)

```diff
-           name: (0, Hy.g)(fZ),
+           name: (0, gv.d)(bh),
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7736` → after: `L7793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7793) · [Before (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7736)

```diff
-             aZ = this.options.get((0, ty.c)(QZ, fZ));
+             xh = this.options.get((0, av.e)(Bh, bh));
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7750-L7751` → after: `L7807-L7808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7807-L7808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7807-L7808) · [Before (L7750-L7751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7750-L7751)

```diff
-           throw new Error(`ClientApi.${ZZ} is not available yet in the wasm client (${fZ})`)
-         }(`getItemStat("${ZZ}")`, `a table of the stat: the wasm client answers ${Object.keys(Vy).join(", ")}`), fZ
+           throw new Error(`ClientApi.${hh} is not available yet in the wasm client (${bh})`)
+         }(`getItemStat("${hh}")`, `a table of the stat: the wasm client answers ${Object.keys(zv).join(", ")}`), bh
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7756` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7813) · [Before (L7756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7756)

```diff
-         return null !== sZ && void 0 !== sZ || "displayName" !== fZ ? sZ : this.getItemName(ZZ)
+         return null !== Vh && void 0 !== Vh || "displayName" !== bh ? Vh : this.getItemName(hh)
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7762` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7819) · [Before (L7762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7762)

```diff
-         return this.getClientOption(`${ZZ}GunStats`)
+         return this.getClientOption(`${hh}GunStats`)
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7769` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7826) · [Before (L7769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7769)

```diff
-         return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.Solid)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Solid)
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7776` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7833) · [Before (L7776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7776)

```diff
-         return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.Fluid)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.Fluid)
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7780` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7837) · [Before (L7780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7780)

```diff
-         return 0 !== ((null !== (fZ = this.props.blockFlags[ZZ]) && void 0 !== fZ ? fZ : 0) & hZ.y.PlaceOver)
+         return 0 !== ((null !== (bh = this.props.blockFlags[hh]) && void 0 !== bh ? bh : 0) & Kh.t.PlaceOver)
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7784` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7841) · [Before (L7784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7784)

```diff
-         return null !== (fZ = this.props.blockAttachedTops[ZZ]) && void 0 !== fZ ? fZ : 0
+         return null !== (bh = this.props.blockAttachedTops[hh]) && void 0 !== bh ? bh : 0
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7801-L7803` → after: `L7858-L7860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7858-L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7858-L7860) · [Before (L7801-L7803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7801-L7803)

```diff
-               for (let ZZ = 0; ZZ + hZ.Sd.BYTES <= GZ; ZZ += hZ.Sd.BYTES) yZ.push(Object.freeze({
-                 item: fZ.nameOfId(hZ.Sd.item(pZ, ZZ)),
-                 amt: hZ.Sd.amount(pZ, ZZ)
+               for (let hh = 0; hh + Kh.Wd.BYTES <= kh; hh += Kh.Wd.BYTES) vh.push(Object.freeze({
+                 item: bh.nameOfId(Kh.Wd.item(Oh, hh)),
+                 amt: Kh.Wd.amount(Oh, hh)
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7823-L7832` → after: `L7880-L7889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7880-L7889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7880-L7889) · [Before (L7823-L7832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7823-L7832)

```diff
-     var Ry = QZ(42398),
-       my = QZ(1614),
-       ly = QZ(39784),
-       xy = QZ(10671),
-       wy = QZ(10648),
-       jy = QZ(42760),
-       By = QZ(1224),
-       Zr = QZ(6401),
-       fr = QZ(43382),
-       Qr = QZ(54685);
+     var yv = Bh(42337),
+       Pv = Bh(1594),
+       rv = Bh(39730),
+       Uv = Bh(10701),
+       Av = Bh(10688),
+       Mv = Bh(42727),
+       Ev = Bh(1181),
+       uv = Bh(6479),
+       hZ = Bh(43273),
+       bZ = Bh(54799);
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7840` → after: `L7897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7897) · [Before (L7840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7840)

```diff
-       return fZ.byteLength < qZ.ed ? fZ : fZ.subarray(0, qZ.ed - 1)
+       return bh.byteLength < fh.Zc ? bh : bh.subarray(0, fh.Zc - 1)
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7848` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7905) · [Before (L7848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7848)

```diff
-         this.keyframesVersion = ar, this.reloadFrom = null !== (ZZ = null === (fZ = this.view()) || void 0 === fZ ? void 0 : fZ.version) && void 0 !== ZZ ? ZZ : ar
+         this.keyframesVersion = BZ, this.reloadFrom = null !== (hh = null === (bh = this.view()) || void 0 === bh ? void 0 : bh.version) && void 0 !== hh ? hh : BZ
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7851` → after: `L7908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7908) · [Before (L7851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7851)

```diff
-         const fZ = 1 === this.deps.core.e_(ZZ);
+         const bh = 1 === this.deps.core.dhh(hh);
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7876` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7933) · [Before (L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7876)

```diff
-         this.deps.replay.setCameraMode(Qr.d.indexOf(ZZ))
+         this.deps.replay.setCameraMode(bZ.c.indexOf(hh))
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7880` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937) · [Before (L7880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7880)

```diff
-         const fZ = hZ.t.replayViewPtr(this.deps.apiView(), 0);
+         const bh = Kh.r.replayViewPtr(this.deps.apiView(), 0);
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7882-L7883` → after: `L7939-L7940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7939-L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7939-L7940) · [Before (L7882-L7883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7882-L7883)

```diff
-         const QZ = new DataView(this.deps.buffer(), fZ, hZ.Kd.BYTES),
-           aZ = hZ.Kd.version(QZ, 0),
+         const Bh = new DataView(this.deps.buffer(), bh, Kh.Rd.BYTES),
+           xh = Kh.Rd.version(Bh, 0),
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7886` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7943) · [Before (L7886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7886)

```diff
-         const GZ = hZ.Kd.markIn(QZ, 0),
+         const kh = Kh.Rd.markIn(Bh, 0),
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7889-L7894` → after: `L7946-L7951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7946-L7951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7946-L7951) · [Before (L7889-L7894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7889-L7894)

```diff
-             state: hZ.Kd.state(QZ, 0),
-             cameraMode: null !== (ZZ = Qr.d[hZ.Kd.cameraMode(QZ, 0)]) && void 0 !== ZZ ? ZZ : "recording",
-             oC: hZ.Kd.oC(QZ, 0),
-             totalTicks: hZ.Kd.totalTicks(QZ, 0),
-             speed: hZ.Kd.speed(QZ, 0),
-             mark: GZ === hZ.Gd ? null : {
+             state: Kh.Rd.state(Bh, 0),
+             cameraMode: null !== (hh = bZ.c[Kh.Rd.cameraMode(Bh, 0)]) && void 0 !== hh ? hh : "recording",
+             pW: Kh.Rd.pW(Bh, 0),
+             totalTicks: Kh.Rd.totalTicks(Bh, 0),
+             speed: Kh.Rd.speed(Bh, 0),
+             mark: kh === Kh.Nd ? null : {
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7896` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7953) · [Before (L7896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7896)

```diff
-               outTick: hZ.Kd.markOut(QZ, 0)
+               outTick: Kh.Rd.markOut(Bh, 0)
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7898` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7955) · [Before (L7898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898)

```diff
-             editVersion: hZ.Kd.editVersion(QZ, 0)
+             editVersion: Kh.Rd.editVersion(Bh, 0)
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7906` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7963) · [Before (L7906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7906)

```diff
-         const fZ = this.reloadFrom === ar && ZZ.state !== qZ.Hd.Cropping && ZZ.state !== qZ.Hd.None,
+         const bh = this.reloadFrom === BZ && hh.state !== fh.yd.Cropping && hh.state !== fh.yd.None,
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7911` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7968) · [Before (L7911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7911)

```diff
-         } = this.deps, sZ = aZ.W4(), GZ = aZ.rv(), pZ = [];
+         } = this.deps, Vh = xh.ohh(), kh = xh.aH(), Oh = [];
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7913` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7970) · [Before (L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7913)

```diff
-           const ZZ = new DataView(this.deps.buffer(), GZ, sZ * qZ.Yc);
+           const hh = new DataView(this.deps.buffer(), kh, Vh * fh.Nc);
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7915` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7972) · [Before (L7915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7915)

```diff
-             const QZ = fZ * qZ.Yc,
+             const Bh = bh * fh.Nc,
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7918-L7921` → after: `L7975-L7978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7975-L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7975-L7978) · [Before (L7918-L7921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7918-L7921)

```diff
-               oC: ZZ.getUint32(QZ + qZ.dd, !0),
-               position: [aZ(qZ.cd), aZ(qZ.cd + 8), aZ(qZ.cd + 16)],
-               direction: [aZ(qZ.$c), aZ(qZ.$c + 8), aZ(qZ.$c + 16)],
-               easing: [aZ(qZ.bd), aZ(qZ.bd + 8), aZ(qZ.bd + 16), aZ(qZ.bd + 24)]
+               pW: hh.getUint32(Bh + fh.Xc, !0),
+               position: [xh(fh.Vc), xh(fh.Vc + 8), xh(fh.Vc + 16)],
+               direction: [xh(fh.Qc), xh(fh.Qc + 8), xh(fh.Qc + 16)],
+               easing: [xh(fh.Rc), xh(fh.Rc + 8), xh(fh.Rc + 16), xh(fh.Rc + 24)]
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7929` → after: `L7986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7986) · [Before (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7929)

```diff
-           fZ = [hZ.t.eye(ZZ, 0, 0), hZ.t.eye(ZZ, 0, 1), hZ.t.eye(ZZ, 0, 2)];
+           bh = [Kh.r.eye(hh, 0, 0), Kh.r.eye(hh, 0, 1), Kh.r.eye(hh, 0, 2)];
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7933` → after: `L7990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7990) · [Before (L7933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7933)

```diff
-         }(hZ.t.heading(ZZ, 0), hZ.t.pitch(ZZ, 0)))
+         }(Kh.r.heading(hh, 0), Kh.r.pitch(hh, 0)))
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7936` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7993) · [Before (L7936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7936)

```diff
-         return this.deps.replay.setKeyframe(ZZ.oC, Float64Array.from([...ZZ.position, ...ZZ.direction, ...ZZ.easing]))
+         return this.deps.replay.setKeyframe(hh.pW, Float64Array.from([...hh.position, ...hh.direction, ...hh.easing]))
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7946` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8003) · [Before (L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7946)

```diff
-         return this.deps.replay.setMark(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.inTick) && void 0 !== fZ ? fZ : -1, null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.outTick) && void 0 !== QZ ? QZ : -1)
+         return this.deps.replay.setMark(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.inTick) && void 0 !== bh ? bh : -1, null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.outTick) && void 0 !== Bh ? Bh : -1)
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7963` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8020) · [Before (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7963)

```diff
-         return null !== QZ && (0, hZ.Gf)(QZ, 0, ZZ, null === fZ ? sr : Gr.encode(fZ))
+         return null !== Bh && (0, Kh.Of)(Bh, 0, hh, null === bh ? xZ : VZ.encode(bh))
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7968` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8025) · [Before (L7968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7968)

```diff
-         return null !== sZ && (0, hZ.Af)(sZ, 0, fZ, QZ, GZ, Gr.encode(ZZ))
+         return null !== Vh && (0, Kh.Hf)(Vh, 0, bh, Bh, kh, VZ.encode(hh))
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7972` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8029) · [Before (L7972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7972)

```diff
-         return null !== sZ && (0, hZ.Hf)(sZ, 0, ZZ, fZ, Math.max(0, QZ), Gr.encode(aZ))
+         return null !== Vh && (0, Kh.Sf)(Vh, 0, hh, bh, Math.max(0, Bh), VZ.encode(xh))
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7980` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8037) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7980)

```diff
-                 return ZZ + Np.Sb + (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.byteLength) && void 0 !== QZ ? QZ : 0)
+                 return hh + RO.Rb + (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.byteLength) && void 0 !== Bh ? Bh : 0)
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7987` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8044) · [Before (L7987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7987)

```diff
-               aZ.setUint16(sZ, null !== (GZ = null === pZ || void 0 === pZ ? void 0 : pZ.byteLength) && void 0 !== GZ ? GZ : qZ.ed, !0), sZ += Np.Sb, null !== pZ && (QZ.set(pZ, sZ), sZ += pZ.byteLength)
+               xh.setUint16(Vh, null !== (kh = null === Oh || void 0 === Oh ? void 0 : Oh.byteLength) && void 0 !== kh ? kh : fh.Zc, !0), Vh += RO.Rb, null !== Oh && (Bh.set(Oh, Vh), Vh += Oh.byteLength)
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7991` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048) · [Before (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7991)

```diff
-         return null !== GZ && (0, hZ.Df)(GZ, 0, null !== (aZ = ZZ.id) && void 0 !== aZ ? aZ : hZ.Uc, null !== (sZ = fZ.id) && void 0 !== sZ ? sZ : hZ.Uc, pZ)
+         return null !== kh && (0, Kh.Lf)(kh, 0, null !== (xh = hh.id) && void 0 !== xh ? xh : Kh.dd, null !== (Vh = bh.id) && void 0 !== Vh ? Vh : Kh.dd, Oh)
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8002` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8059) · [Before (L8002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8002)

```diff
-         this.deps.core.f4()
+         this.deps.core.vhh()
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8015` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8072) · [Before (L8015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8015)

```diff
-         this.deps = ZZ, this.state = op.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (fZ = ZZ.now) && void 0 !== fZ ? fZ : () => performance.now()
+         this.deps = hh, this.state = KO.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (bh = hh.now) && void 0 !== bh ? bh : () => performance.now()
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8083) · [Before (L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-         this.live && (this.viewerShown(!0 === (null === (fZ = (QZ = this.deps).viewerOpen) || void 0 === fZ ? void 0 : fZ.call(QZ))), this.deps.client.recorderSession(ZZ, (0, Qr.e)()))
+         this.live && (this.viewerShown(!0 === (null === (bh = (Bh = this.deps).viewerOpen) || void 0 === bh ? void 0 : bh.call(Bh))), this.deps.client.recorderSession(hh, (0, bZ.f)()))
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8033` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8090) · [Before (L8033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033)

```diff
-         this.live && (this.state.recording || !0 !== (null === (ZZ = (fZ = this.deps).viewerOpen) || void 0 === ZZ ? void 0 : ZZ.call(fZ))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(qZ.pd.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (hh = (bh = this.deps).viewerOpen) || void 0 === hh ? void 0 : hh.call(bh))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(fh.gd.ToggleRecording)) : this. … [truncated]
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8036` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8093) · [Before (L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8036)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(qZ.pd.SaveClip) : this.deps.notify(wy.e.appCantSave) : this.deps.notify(wy.e.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(fh.gd.SaveClip) : this.deps.notify(Av.d.appCantSave) : this.deps.notify(Av.d.clippingNotOn)
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8039` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8096) · [Before (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8039)

```diff
-         this.live && this.deps.client.recorderControl(ZZ ? qZ.pd.ViewerOpened : qZ.pd.ViewerClosed)
+         this.live && this.deps.client.recorderControl(hh ? fh.gd.ViewerOpened : fh.gd.ViewerClosed)
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8065` → after: `L8122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8122) · [Before (L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8065)

```diff
-         this.deps.client.recorderOption(ZZ, void 0 === fZ || null === fZ ? null : null !== (QZ = JSON.stringify(fZ)) && void 0 !== QZ ? QZ : null)
+         this.deps.client.recorderOption(hh, void 0 === bh || null === bh ? null : null !== (Bh = JSON.stringify(bh)) && void 0 !== Bh ? Bh : null)
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8094` → after: `L8151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8151) · [Before (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8094)

```diff
-         } = this.deps, sZ = wy.e;
+         } = this.deps, Vh = Av.d;
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8096` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8153) · [Before (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8096)

```diff
-           case qZ.ld.RecordingStarted:
+           case fh.fd.RecordingStarted:
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8103-L8104` → after: `L8160-L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8160-L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8160-L8161) · [Before (L8103-L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8103-L8104)

```diff
-           case qZ.ld.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && aZ(sZ.recordingStopped), this.saveState(qZ.Ad.Recording, "saving");
+           case fh.fd.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && xh(Vh.recordingStopped), this.saveState(fh.sd.Recording, "saving");
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8106` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8163) · [Before (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8106)

```diff
-           case qZ.ld.RecordingDiscarded:
+           case fh.fd.RecordingDiscarded:
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8109` → after: `L8166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8166) · [Before (L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8109)

```diff
-           case qZ.ld.RecordingTurnedOff:
+           case fh.fd.RecordingTurnedOff:
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8112` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8169) · [Before (L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8112)

```diff
-           case qZ.ld.LimitReached:
+           case fh.fd.LimitReached:
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8115-L8116` → after: `L8172-L8173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8172-L8173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8172-L8173) · [Before (L8115-L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8115-L8116)

```diff
-           case qZ.ld.ClipSaved:
-             this.saveState(qZ.Ad.Clip, "saving");
+           case fh.fd.ClipSaved:
+             this.saveState(fh.sd.Clip, "saving");
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8118` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8175) · [Before (L8118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8118)

```diff
-           case qZ.ld.ClipEmpty:
+           case fh.fd.ClipEmpty:
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8121` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8178) · [Before (L8121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8121)

```diff
-           case qZ.ld.ClippingNotOn:
+           case fh.fd.ClippingNotOn:
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8124` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8181) · [Before (L8124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8124)

```diff
-           case qZ.ld.Disallowed:
+           case fh.fd.Disallowed:
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8127` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8184) · [Before (L8127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8127)

```diff
-           case qZ.ld.ClippingOn:
+           case fh.fd.ClippingOn:
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8134` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8191) · [Before (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8134)

```diff
-           case qZ.ld.ClippingOff:
+           case fh.fd.ClippingOff:
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8141` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8198) · [Before (L8141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8141)

```diff
-           case qZ.ld.ClipSettingsChanged:
+           case fh.fd.ClipSettingsChanged:
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8147` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8204) · [Before (L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8147)

```diff
-           case qZ.ld.SaveBusy:
+           case fh.fd.SaveBusy:
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8150` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8207) · [Before (L8150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8150)

```diff
-           case qZ.ld.CloseViewerFirst:
+           case fh.fd.CloseViewerFirst:
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8155-L8156` → after: `L8212-L8213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8212-L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8212-L8213) · [Before (L8155-L8156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8155-L8156)

```diff
-         if (!this.deps.canDownload()) return this.saveState(ZZ, "failed"), void this.deps.notify(wy.e.appCantSave);
-         this.deps.download(fZ), this.saveState(ZZ, "done"), this.deps.notify(ZZ === qZ.Ad.Clip ? wy.e.clipSaved : wy.e.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(hh, "failed"), void this.deps.notify(Av.d.appCantSave);
+         this.deps.download(bh), this.saveState(hh, "done"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipSaved : Av.d.recordingSaved)
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8159` → after: `L8216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8216) · [Before (L8159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8159)

```diff
-         this.saveState(ZZ, "failed"), this.deps.notify(ZZ === qZ.Ad.Clip ? wy.e.clipFailed : wy.e.recordingFailed)
+         this.saveState(hh, "failed"), this.deps.notify(hh === fh.sd.Clip ? Av.d.clipFailed : Av.d.recordingFailed)
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8162` → after: `L8219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8219) · [Before (L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8162)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(op.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(KO.e)
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8184` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8241) · [Before (L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8184)

```diff
-         if (fZ + Np.Sb > QZ) return null;
+         if (bh + RO.Rb > Bh) return null;
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8186` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8243) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8186)

```diff
-         if (fZ += Np.Sb, aZ !== qZ.ed) {
+         if (bh += RO.Rb, xh !== fh.Zc) {
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8191` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8248) · [Before (L8191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8191)

```diff
-       return fZ === QZ ? sZ : null
+       return bh === Bh ? Vh : null
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8208` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8265) · [Before (L8208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8208)

```diff
-               case qZ.Cd.Cleared:
+               case fh.wd.Cleared:
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8210` → after: `L8267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8267) · [Before (L8210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8210)

```diff
-               case qZ.Cd.Text:
+               case fh.wd.Text:
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8212` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8269) · [Before (L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8212)

```diff
-               case qZ.Cd.Int:
+               case fh.wd.Int:
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8214` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8271) · [Before (L8214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8214)

```diff
-               case qZ.Cd.Double:
+               case fh.wd.Double:
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8229` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8286) · [Before (L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8229)

```diff
-               case qZ.Dd.FlyingText: {
+               case fh.xd.FlyingText: {
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8233-L8234` → after: `L8290-L8291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8290-L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8290-L8291) · [Before (L8233-L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8233-L8234)

```diff
-                   xQ: QZ,
-                   lQ: aZ,
+                   kx: Bh,
+                   Vx: xh,
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8239` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8296) · [Before (L8239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8239)

```diff
-               case qZ.Dd.PlayerKilled: {
+               case fh.xd.PlayerKilled: {
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8249` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8306) · [Before (L8249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249)

```diff
-               case qZ.Dd.Killfeed: {
+               case fh.xd.Killfeed: {
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8291` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8348) · [Before (L8291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291)

```diff
-       return (ZZ, fZ, GZ, pZ) => !(ZZ < qZ.xb.ReplayFailed || ZZ > qZ.xb.RecorderEvent) && (QZ = fZ, aZ = !0, (0, hZ.le)(ZZ, fZ, GZ, pZ, sZ) && aZ)
+       return (hh, bh, kh, Oh) => !(hh < fh.lb.ReplayFailed || hh > fh.lb.RecorderEvent) && (Bh = bh, xh = !0, (0, Kh.ne)(hh, bh, kh, Oh, Vh) && xh)
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8307` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8364) · [Before (L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8307)

```diff
-               if (sZ + qZ.tb > QZ.byteLength) throw new Error(`the recorder module's events end mid-head at ${sZ}`);
+               if (Vh + fh.jb > Bh.byteLength) throw new Error(`the recorder module's events end mid-head at ${Vh}`);
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8311-L8313` → after: `L8368-L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8368-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8368-L8370) · [Before (L8311-L8313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8311-L8313)

```diff
-                 yZ = sZ + qZ.tb;
-               if (yZ + pZ > QZ.byteLength || !fZ(GZ, aZ, yZ, pZ)) throw new Error(`the recorder module wrote a malformed event ${GZ} (${pZ} bytes) at ${sZ}`);
-               sZ = yZ + (0, qZ.Le)(pZ)
+                 vh = Vh + fh.jb;
+               if (vh + Oh > Bh.byteLength || !bh(kh, xh, vh, Oh)) throw new Error(`the recorder module wrote a malformed event ${kh} (${Oh} bytes) at ${Vh}`);
+               Vh = vh + (0, fh.Ce)(Oh)
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8331` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8388) · [Before (L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8331)

```diff
-         const QZ = null !== (fZ = this.parts.get(ZZ.save)) && void 0 !== fZ ? fZ : [];
+         const Bh = null !== (bh = this.parts.get(hh.save)) && void 0 !== bh ? bh : [];
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8355` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8412) · [Before (L8355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8355)

```diff
-       return QZ.e(85).then((() => QZ(65941)))
+       return Bh.e(86).then((() => Bh(65954)))
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8376` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8433) · [Before (L8376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8376)

```diff
-           canDownload: null !== (fZ = ZZ.canDownload) && void 0 !== fZ ? fZ : () => !0,
+           canDownload: null !== (bh = hh.canDownload) && void 0 !== bh ? bh : () => !0,
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8382` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8439) · [Before (L8382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8382)

```diff
-             fZ === qZ.Ad.Edited ? null === (aZ = this.viewer) || void 0 === aZ || aZ.saveDone(QZ) : this.recorder.fileReady(fZ, QZ)
+             bh === fh.sd.Edited ? null === (xh = this.viewer) || void 0 === xh || xh.saveDone(Bh) : this.recorder.fileReady(bh, Bh)
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8414` → after: `L8471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8471) · [Before (L8414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8414)

```diff
-               case qZ.ld.FileDiscarded:
+               case fh.fd.FileDiscarded:
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8417` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8474) · [Before (L8417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8417)

```diff
-               case qZ.ld.SaveFailed:
+               case fh.fd.SaveFailed:
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8420` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8477) · [Before (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8420)

```diff
-               case qZ.ld.SaveBusy:
+               case fh.fd.SaveBusy:
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8443` → after: `L8500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8500) · [Before (L8443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8443)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ZZ = this.deps.loadViewer) && void 0 !== ZZ ? ZZ : ur)().catch((ZZ => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (hh = this.deps.loadViewer) && void 0 !== hh ? hh : HZ)().catch((hh => {
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8461` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8518) · [Before (L8461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8461)

```diff
-           ZZ > 0 && this.recorder.oC()
+           hh > 0 && this.recorder.pW()
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8473` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8530) · [Before (L8473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8473)

```diff
-         ZZ === qZ.Ad.Edited ? null === (fZ = this.viewer) || void 0 === fZ || fZ.saveFailed(!1) : this.recorder.failed(ZZ)
+         hh === fh.sd.Edited ? null === (bh = this.viewer) || void 0 === bh || bh.saveFailed(!1) : this.recorder.failed(hh)
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8476-L8479` → after: `L8533-L8536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8533-L8536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8533-L8536) · [Before (L8476-L8479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8476-L8479)

```diff
-     var zr = QZ(44481),
-       hr = QZ(44501),
-       or = QZ(8389),
-       nr = QZ(44718);
+     var fZ = Bh(44414),
+       XZ = Bh(44431),
+       KZ = Bh(8399),
+       mZ = Bh(44657);
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8488-L8489` → after: `L8545-L8546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8545-L8546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8545-L8546) · [Before (L8488-L8489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8488-L8489)

```diff
-         (0, nr.h)((() => {
-           (0, eQ.s)(qZ.Ub.MouseDown, 0, 0, 0, QZ), (0, eQ.s)(qZ.Ub.MouseMove, 0, ZZ * aZ, fZ * aZ, 0), (0, eQ.s)(qZ.Ub.MouseUp, 0, 0, 0, QZ)
+         (0, mZ.i)((() => {
+           (0, LB.w)(fh.Kb.MouseDown, 0, 0, 0, Bh), (0, LB.w)(fh.Kb.MouseMove, 0, hh * xh, bh * xh, 0), (0, LB.w)(fh.Kb.MouseUp, 0, 0, 0, Bh)
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8494` → after: `L8551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8551) · [Before (L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8494)

```diff
-         this.analogue[0] = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.x) && void 0 !== fZ ? fZ : 0, this.analogue[1] = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.y) && void 0 !== QZ ? QZ : 0, this.send()
+         this.analogue[0] = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.x) && void 0 !== bh ? bh : 0, this.analogue[1] = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.y) && void 0 !== Bh ? Bh : 0, this.send()
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8497-L8498` → after: `L8554-L8555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8554-L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8554-L8555) · [Before (L8497-L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8497-L8498)

```diff
-         const QZ = "freeCamUp" === ZZ ? hZ.Qb.Up : hZ.Qb.Down;
-         this.keys = fZ ? this.keys | QZ : this.keys & ~QZ, this.send()
+         const Bh = "freeCamUp" === hh ? Kh.Sb.Up : Kh.Sb.Down;
+         this.keys = bh ? this.keys | Bh : this.keys & ~Bh, this.send()
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8505` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8562) · [Before (L8505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8505)

```diff
-         this.unsent = null !== ZZ && !(0, hZ.Fe)(ZZ, 0, this.analogue, this.keys)
+         this.unsent = null !== hh && !(0, Kh.Je)(hh, 0, this.analogue, this.keys)
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8508-L8514` → after: `L8565-L8571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8565-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8565-L8571) · [Before (L8508-L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8508-L8514)

```diff
-     var cr = QZ(6982),
-       br = QZ(1158),
-       Ar = QZ(116),
-       Wr = QZ(13622),
-       Sr = QZ(39735),
-       Lr = QZ(13539),
-       er = QZ(6303);
+     var lZ = Bh(7045),
+       CZ = Bh(1109),
+       iZ = Bh(87),
+       YZ = Bh(13758),
+       QZ = Bh(39663),
+       LZ = Bh(13664),
+       pZ = Bh(6360);
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8517-L8518` → after: `L8574-L8575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8574-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8574-L8575) · [Before (L8517-L8518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8517-L8518)

```diff
-       const ZZ = Oa.e.get("clientEscMenuOptions"),
-         fZ = (0, br.r)(ZZ);
+       const hh = Gx.d.get("clientEscMenuOptions"),
+         bh = (0, CZ.v)(hh);
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8520` → after: `L8577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8577) · [Before (L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8520)

```diff
-         mouse: (0, Ar.isMobile)() ? fZ : ZZ.mouseSensitivity,
+         mouse: (0, iZ.isMobile)() ? bh : hh.mouseSensitivity,
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8522` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8579) · [Before (L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8522)

```diff
-         fovPercent: (0, br.j)(ZZ)
+         fovPercent: (0, CZ.n)(hh)
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8529` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8586) · [Before (L8529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8529)

```diff
-       return fZ > 0 ? ZZ / fZ : 1
+       return bh > 0 ? hh / bh : 1
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534` → after: `L8591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8591) · [Before (L8534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534)

```diff
-         ZZ.setSoundPrefs(Oa.e.get("soundVolume"), Oa.e.get("soundOnFromAd"))
+         hh.setSoundPrefs(Gx.d.get("soundVolume"), Gx.d.get("soundOnFromAd"))
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8543` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8600) · [Before (L8543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8543)

```diff
-         } = Oa.e.get("clientEscMenuOptions"), pZ = {
+         } = Gx.d.get("clientEscMenuOptions"), Oh = {
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8550` → after: `L8607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8607) · [Before (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8550)

```diff
-         QZ && (0, qZ.we)(QZ) === (0, qZ.we)(pZ) && QZ.fogChunks === sZ || (QZ = pZ, ZZ.setEnvPrefs(QZ))
+         Bh && (0, fh.re)(Bh) === (0, fh.re)(Oh) && Bh.fogChunks === Vh || (Bh = Oh, hh.setEnvPrefs(Bh))
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8555` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8612) · [Before (L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555)

```diff
-           const ZZ = Oa.e.get("clientEscMenuOptions");
+           const hh = Gx.d.get("clientEscMenuOptions");
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8557` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8614) · [Before (L8557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8557)

```diff
-             nametagsHidden: Oa.e.get("areNametagsHidden"),
+             nametagsHidden: Gx.d.get("areNametagsHidden"),
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8564` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8621) · [Before (L8564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8564)

```diff
-             touchWalk: !(0, Lr.g)(),
+             touchWalk: !(0, LZ.f)(),
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566-L8567` → after: `L8623-L8624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8623-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8623-L8624) · [Before (L8566-L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566-L8567)

```diff
-             nametagCutDistance: (0, Sr.c)(),
-             plainOthers: (0, er.k)()
+             nametagCutDistance: (0, QZ.g)(),
+             plainOthers: (0, pZ.h)()
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8570` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8627) · [Before (L8570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8570)

```diff
-         (0, pZ.fd)(sZ, fZ) || (sZ = fZ, ZZ.setUiPrefs(fZ))
+         (0, Oh.Wc)(Vh, bh) || (Vh = bh, hh.setUiPrefs(bh))
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8575` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8632) · [Before (L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8575)

```diff
-         (0, pZ.fd)(yZ, fZ) || (yZ = fZ, ZZ.setLookPrefs(fZ))
+         (0, Oh.Wc)(vh, bh) || (vh = bh, hh.setLookPrefs(bh))
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8578` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8635) · [Before (L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578)

```diff
-       const gZ = [(0, rZ.p)("appManagerUpdated|soundVolume", fZ), (0, rZ.p)("appManagerUpdated|soundOnFromAd", fZ), (0, rZ.p)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const nh = [(0, Zh.m)("appManagerUpdated|soundVolume", bh), (0, Zh.m)("appManagerUpdated|soundOnFromAd", bh), (0, Zh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8637) · [Before (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-       })), (0, rZ.p)(Lr.d, GZ), (0, rZ.p)("appManagerUpdated|enabledDebugFeatures", aZ), (0, rZ.p)("appManagerUpdated|areNametagsHidden", GZ), (0, rZ.p)("appManagerUpdated|showDistantNametags", GZ), (0, br.u)(NZ)];
+       })), (0, Zh.m)(LZ.b, kh), (0, Zh.m)("appManagerUpdated|enabledDebugFeatures", xh), (0, Zh.m)("appManagerUpdated|areNametagsHidden", kh), (0, Zh.m)("appManagerUpdated|showDistantNametags", kh), (0, CZ.y)(Rh)];
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8585-L8590` → after: `L8642-L8647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8642-L8647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8642-L8647) · [Before (L8585-L8590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8585-L8590)

```diff
-     var Er = QZ(44684),
-       tr = QZ(44693);
-     var ir = (0, tr.c)("lend"),
-       Hr = (0, tr.c)("starting"),
-       Pr = (0, tr.c)("generation"),
-       Ur = (0, tr.c)("end");
+     var SZ = Bh(44623),
+       aZ = Bh(44625);
+     var NZ = (0, aZ.e)("lend"),
+       gZ = (0, aZ.e)("starting"),
+       FZ = (0, aZ.e)("generation"),
+       sZ = (0, aZ.e)("end");
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8607` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8664) · [Before (L8607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8607)

```diff
-         return null !== (0, Er.b)(this, ir)[ir] || (0, Er.b)(this, Hr)[Hr]
+         return null !== (0, SZ.e)(this, NZ)[NZ] || (0, SZ.e)(this, gZ)[gZ]
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8611-L8612` → after: `L8668-L8669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8668-L8669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8668-L8669) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8611-L8612)

```diff
-         const fZ = (0, Er.b)(this, Pr)[Pr];
-         (0, Er.b)(this, Hr)[Hr] = !0;
+         const bh = (0, SZ.e)(this, FZ)[FZ];
+         (0, SZ.e)(this, gZ)[gZ] = !0;
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8616` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8673) · [Before (L8616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8616)

```diff
-           (0, Er.b)(this, Hr)[Hr] = !1
+           (0, SZ.e)(this, gZ)[gZ] = !1
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8618` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8675) · [Before (L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8618)

```diff
-         if (fZ !== (0, Er.b)(this, Pr)[Pr]) return "refused";
+         if (bh !== (0, SZ.e)(this, FZ)[FZ]) return "refused";
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8627-L8628` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8684-L8685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8684-L8685) · [Before (L8627-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8627-L8628)

```diff
-           0 !== yZ ? (new Uint8Array(fZ.buffer, yZ, pZ.length).set(pZ), ZZ.UZZ(QZ.headLen, aZ, sZ) && (GZ = "sealing")) : GZ = "tooLarge"
-         }), !0), "sealing" !== GZ ? (QZ.end(), GZ) : ((0, Er.b)(this, ir)[ir] = QZ, "sealing")
+           0 !== vh ? (new Uint8Array(bh.buffer, vh, Oh.length).set(Oh), hh.Sbh(Bh.headLen, xh, Vh) && (kh = "sealing")) : kh = "tooLarge"
+         }), !0), "sealing" !== kh ? (Bh.end(), kh) : ((0, SZ.e)(this, NZ)[NZ] = Bh, "sealing")
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8631` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8688) · [Before (L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8631)

```diff
-         const ZZ = (0, Er.b)(this, ir)[ir];
+         const hh = (0, SZ.e)(this, NZ)[NZ];
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8636-L8638` → after: `L8693-L8695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8693-L8695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8693-L8695) · [Before (L8636-L8638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636-L8638)

```diff
-             fZ = ZZ.kZZ(), fZ > 0 && (QZ = ZZ.VZZ())
-           }))) return (0, Er.b)(this, Ur)[Ur](ZZ, "stopped");
-         if (fZ < 0) return (0, Er.b)(this, Ur)[Ur](ZZ, "read");
+             bh = hh.abh(), bh > 0 && (Bh = hh.Nbh())
+           }))) return (0, SZ.e)(this, sZ)[sZ](hh, "stopped");
+         if (bh < 0) return (0, SZ.e)(this, sZ)[sZ](hh, "read");
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8648` → after: `L8705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8705) · [Before (L8648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8648)

```diff
-           ZZ.DZZ()
+           hh.gbh()
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8650` → after: `L8707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8707) · [Before (L8650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8650)

```diff
-         const pZ = (0, Er.b)(this, Ur)[Ur](ZZ, GZ ? "givenUp" : "stopped");
+         const Oh = (0, SZ.e)(this, sZ)[sZ](hh, kh ? "givenUp" : "stopped");
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8654-L8655` → after: `L8711-L8712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8711-L8712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8711-L8712) · [Before (L8654-L8655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8654-L8655)

```diff
-         (0, Er.b)(this, Pr)[Pr]++;
-         const ZZ = (0, Er.b)(this, ir)[ir];
+         (0, SZ.e)(this, FZ)[FZ]++;
+         const hh = (0, SZ.e)(this, NZ)[NZ];
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8657-L8658` → after: `L8714-L8715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8714-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8714-L8715) · [Before (L8657-L8658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8657-L8658)

```diff
-           ZZ.DZZ()
-         })), (0, Er.b)(this, Ur)[Ur](ZZ, "stopped"))
+           hh.gbh()
+         })), (0, SZ.e)(this, sZ)[sZ](hh, "stopped"))
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8663` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8720) · [Before (L8663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8663)

```diff
-       return (0, Er.b)(this, ir)[ir] = null, ZZ.end(), fZ
+       return (0, SZ.e)(this, NZ)[NZ] = null, hh.end(), bh
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8684` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8741) · [Before (L8684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8684)

```diff
-         if (ZZ.busy() || !Yr(ZZ.memoryBytes(), ZZ.clipSeconds())) return "ZC";
+         if (hh.busy() || !DZ(hh.memoryBytes(), hh.clipSeconds())) return "ZW";
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8692` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8749) · [Before (L8692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8692)

```diff
-         if (!QZ) return ZZ.trapped() ? "trapped" : ZZ.Jv() ? "Jv" : "failed";
+         if (!Bh) return hh.trapped() ? "trapped" : hh.UH() ? "UH" : "failed";
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8700` → after: `L8757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8757) · [Before (L8700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8700)

```diff
-       mr = new Set([qZ.pd.ToggleRecording, qZ.pd.SaveClip]);
+       PZ = new Set([fh.gd.ToggleRecording, fh.gd.SaveClip]);
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8703-L8751` → after: `L8760-L8808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8760-L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8760-L8808) · [Before (L8703-L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8703-L8751)

```diff
-     var wr = (0, tr.c)("bindings"),
-       jr = (0, tr.c)("module"),
-       Br = (0, tr.c)("memory"),
-       ZN = (0, tr.c)("trapped"),
-       fN = (0, tr.c)("busyAtStep"),
-       QN = (0, tr.c)("Jv"),
-       aN = (0, tr.c)("recycleDue"),
-       sN = (0, tr.c)("loading"),
-       GN = (0, tr.c)("generation"),
-       pN = (0, tr.c)("viewDrawn"),
-       yN = (0, tr.c)("refusedByGame"),
-       rN = (0, tr.c)("loadedAhead"),
-       NN = (0, tr.c)("clip"),
-       gN = (0, tr.c)("session"),
-       IN = (0, tr.c)("control"),
-       CN = (0, tr.c)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var AZ = (0, aZ.e)("bindings"),
+       MZ = (0, aZ.e)("module"),
+       EZ = (0, aZ.e)("memory"),
+       uZ = (0, aZ.e)("trapped"),
+       hR = (0, aZ.e)("busyAtStep"),
+       bR = (0, aZ.e)("UH"),
+       BR = (0, aZ.e)("recycleDue"),
+       xR = (0, aZ.e)("loading"),
+       VR = (0, aZ.e)("generation"),
+       kR = (0, aZ.e)("viewDrawn"),
+       OR = (0, aZ.e)("refusedByGame"),
+       vR = (0, aZ.e)("loadedAhead"),
+       ZR = (0, aZ.e)("clip"),
+       RR = (0, aZ.e)("session"),
+       nR = (0, aZ.e)("control"),
+       oR = (0, aZ.e)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8872-L8873` → after: `L8929-L8930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8929-L8930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8929-L8930) · [Before (L8872-L8873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8872-L8873)

```diff
-         }), (0, Er.b)(this, qN)[qN] = new kr({
-           ensureLoaded: () => (0, Er.b)(this, LN)[LN]("edited"),
+         }), (0, SZ.e)(this, tR)[tR] = new qZ({
+           ensureLoaded: () => (0, SZ.e)(this, LR)[LR]("edited"),
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8875-L8876` → after: `L8932-L8933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8932-L8933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8932-L8933) · [Before (L8875-L8876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8875-L8876)

```diff
-             fZ && (0, Er.b)(this, hN)[hN]("an edited save's stage");
-             const QZ = (0, Er.b)(this, FN)[FN](((fZ, QZ) => (ZZ(fZ, QZ), !0)));
+             bh && (0, SZ.e)(this, XR)[XR]("an edited save's stage");
+             const Bh = (0, SZ.e)(this, eR)[eR](((bh, Bh) => (hh(bh, Bh), !0)));
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8884` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8941) · [Before (L8884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8884)

```diff
-         return null !== (0, Er.b)(this, jr)[jr]
+         return null !== (0, SZ.e)(this, MZ)[MZ]
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8887` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8944) · [Before (L8887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8887)

```diff
-         return (0, Er.b)(this, ZN)[ZN]
+         return (0, SZ.e)(this, uZ)[uZ]
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8890` → after: `L8947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8947) · [Before (L8890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8890)

```diff
-         return (0, Er.b)(this, fN)[fN]
+         return (0, SZ.e)(this, hR)[hR]
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8893` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8950) · [Before (L8893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8893)

```diff
-         return null !== (0, Er.b)(this, sN)[sN]
+         return null !== (0, SZ.e)(this, xR)[xR]
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8896` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8953) · [Before (L8896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8896)

```diff
-         (0, Er.b)(this, QN)[QN] || (0, Er.b)(this, ZN)[ZN] || (0, Er.b)(this, jr)[jr] || (0, Er.b)(this, sN)[sN] || this.deps.prefetch()
+         (0, SZ.e)(this, bR)[bR] || (0, SZ.e)(this, uZ)[uZ] || (0, SZ.e)(this, MZ)[MZ] || (0, SZ.e)(this, xR)[xR] || this.deps.prefetch()
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8899` → after: `L8956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8956) · [Before (L8899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8899)

```diff
-         (0, Er.b)(this, pN)[pN] = !0, (0, Er.b)(this, JN)[JN]("clip")
+         (0, SZ.e)(this, kR)[kR] = !0, (0, SZ.e)(this, wR)[wR]("clip")
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8902` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8959) · [Before (L8902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8902)

```diff
-         (0, Er.b)(this, yN)[yN] && (0, Er.b)(this, JN)[JN]("gate")
+         (0, SZ.e)(this, OR)[OR] && (0, SZ.e)(this, wR)[wR]("gate")
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8905` → after: `L8962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8962) · [Before (L8905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8905)

```diff
-         (0, Er.b)(this, WN)[WN]()
+         (0, SZ.e)(this, YR)[YR]()
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8908` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8965) · [Before (L8908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8908)

```diff
-         (0, Er.b)(this, NN)[NN] = {
+         (0, SZ.e)(this, ZR)[ZR] = {
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8911` → after: `L8968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8968) · [Before (L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8911)

```diff
-         }, (0, Er.b)(this, HN)[HN](qZ.kd.Prefs, Dr(ZZ, fZ)), ZZ || (0, Er.b)(this, WN)[WN](), (0, Er.b)(this, JN)[JN]("clip")
+         }, (0, SZ.e)(this, gR)[gR](fh.ed.Prefs, cZ(hh, bh)), hh || (0, SZ.e)(this, YR)[YR](), (0, SZ.e)(this, wR)[wR]("clip")
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8918` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8975) · [Before (L8918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8918)

```diff
-           if (!(0, Er.b)(this, ZN)[ZN]) return (0, Er.b)(this, jr)[jr] ? void(0, Er.b)(this, HN)[HN](qZ.kd.Control, fZ) : ((0, Er.b)(this, IN)[IN] = fZ, void(0, Er.b)(this, SN)[SN]("press"));
+           if (!(0, SZ.e)(this, uZ)[uZ]) return (0, SZ.e)(this, MZ)[MZ] ? void(0, SZ.e)(this, gR)[gR](fh.ed.Control, bh) : ((0, SZ.e)(this, nR)[nR] = bh, void(0, SZ.e)(this, QR)[QR]("press"));
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8920` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8977) · [Before (L8920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8920)

```diff
-         } else(0, Er.b)(this, QN)[QN] || this.deps.coreCommand(qZ.kd.Control, fZ)
+         } else(0, SZ.e)(this, bR)[bR] || this.deps.coreCommand(fh.ed.Control, bh)
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8923` → after: `L8980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8980) · [Before (L8923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8923)

```diff
-         (0, Er.b)(this, gN)[gN] = ZZ, (0, Er.b)(this, zN)[zN](ZZ)
+         (0, SZ.e)(this, RR)[RR] = hh, (0, SZ.e)(this, fR)[fR](hh)
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8926` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8983) · [Before (L8926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8926)

```diff
-         (0, Er.b)(this, HN)[HN](qZ.kd.FilePartDone, function(ZZ, fZ) {
+         (0, SZ.e)(this, gR)[gR](fh.ed.FilePartDone, function(hh, bh) {
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8933` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8990) · [Before (L8933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8933)

```diff
-         return (0, Er.b)(this, HN)[HN](qZ.kd.FileDone, function(ZZ) {
+         return (0, SZ.e)(this, gR)[gR](fh.ed.FileDone, function(hh) {
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8936` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8993) · [Before (L8936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8936)

```diff
-         }(ZZ)), (0, Er.b)(this, MN)[MN]()
+         }(hh)), (0, SZ.e)(this, dR)[dR]()
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8939` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8996) · [Before (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8939)

```diff
-         return (0, Er.b)(this, hN)[hN]("saveEdited"), (0, Er.b)(this, qN)[qN].start(ZZ)
+         return (0, SZ.e)(this, XR)[XR]("saveEdited"), (0, SZ.e)(this, tR)[tR].start(hh)
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8942-L8948` → after: `L8999-L9005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8999-L9005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8999-L9005) · [Before (L8942-L8948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942-L8948)

```diff
-         if (!(0, Er.b)(this, jr)[jr]) return;
-         "read" === (0, Er.b)(this, qN)[qN].beforeRecorderStep() && (0, Er.b)(this, MN)[MN]();
-         const ZZ = (0, Er.b)(this, aN)[aN];
-         (0, Er.b)(this, aN)[aN] = null;
-         const fZ = (0, Er.b)(this, jr)[jr],
-           QZ = (0, Er.b)(this, Br)[Br];
-         if (!fZ || !QZ) return void(null === ZZ || void 0 === ZZ || ZZ.resolve((0, Er.b)(this, ZN)[ZN] ? "trapped" : "ZC"));
+         if (!(0, SZ.e)(this, MZ)[MZ]) return;
+         "read" === (0, SZ.e)(this, tR)[tR].beforeRecorderStep() && (0, SZ.e)(this, dR)[dR]();
+         const hh = (0, SZ.e)(this, BR)[BR];
+         (0, SZ.e)(this, BR)[BR] = null;
+         const bh = (0, SZ.e)(this, MZ)[MZ],
+           Bh = (0, SZ.e)(this, EZ)[EZ];
+         if (!bh || !Bh) return void(null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, uZ)[uZ] ? "trapped" : "ZW"));
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8951` → after: `L9008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9008) · [Before (L8951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8951)

```diff
-         } = this.deps, sZ = aZ.J9(2);
+         } = this.deps, Vh = xh.khh(2);
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8956-L8957` → after: `L9013-L9014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9013-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9013-L9014) · [Before (L8956-L8957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8956-L8957)

```diff
-           const ZZ = (0, Er.b)(this, DN)[DN]();
-           NZ = null !== (IZ = ZZ[sZ >>> 2]) && void 0 !== IZ ? IZ : 0, gZ = null !== (CZ = ZZ[1 + (sZ >>> 2)]) && void 0 !== CZ ? CZ : 0
+           const hh = (0, SZ.e)(this, cR)[cR]();
+           Rh = null !== (oh = hh[Vh >>> 2]) && void 0 !== oh ? oh : 0, nh = null !== (Wh = hh[1 + (Vh >>> 2)]) && void 0 !== Wh ? Wh : 0
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8962` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9019) · [Before (L8962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8962)

```diff
-             0 !== ZZ && (0, Er.b)(this, YN)[YN](QZ).set((0, Er.b)(this, VN)[VN]().subarray(NZ, NZ + gZ), ZZ)
+             0 !== hh && (0, SZ.e)(this, DR)[DR](Bh).set((0, SZ.e)(this, zR)[zR]().subarray(Rh, Rh + nh), hh)
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8964` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9021) · [Before (L8964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8964)

```diff
-           GZ = fZ.step(), pZ = fZ.TZZ(), yZ = fZ.RZZ(), rZ = fZ.mZZ()
+           kh = bh.step(), Oh = bh.zbh(), vh = bh.cbh(), Zh = bh.Dbh()
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8966` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9023) · [Before (L8966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8966)

```diff
-           if (!(0, Er.b)(this, RN)[RN](vZ)) throw null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"), vZ;
+           if (!(0, SZ.e)(this, yR)[yR](Hh)) throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh;
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8970-L8971` → after: `L9027-L9028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9027-L9028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9027-L9028) · [Before (L8970-L8971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8970-L8971)

```diff
-           const ZZ = aZ.R7(2, GZ);
-           0 !== ZZ && (0, Er.b)(this, VN)[VN]().set((0, Er.b)(this, YN)[YN](QZ).subarray(pZ, pZ + GZ), ZZ)
+           const hh = xh.xhh(2, kh);
+           0 !== hh && (0, SZ.e)(this, zR)[zR]().set((0, SZ.e)(this, DR)[DR](Bh).subarray(Oh, Oh + kh), hh)
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8974` → after: `L9031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9031) · [Before (L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8974)

```diff
-           (0, Er.b)(this, CN)[CN] = [];
+           (0, SZ.e)(this, oR)[oR] = [];
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8978` → after: `L9035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9035) · [Before (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978)

```diff
-             throw null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"), vZ
+             throw null === hh || void 0 === hh || hh.resolve("ZW"), Hh
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8980-L8982` → after: `L9037-L9039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9037-L9039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9037-L9039) · [Before (L8980-L8982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8980-L8982)

```diff
-             const ZZ = (0, Er.b)(this, CN)[CN];
-             (0, Er.b)(this, CN)[CN] = null;
-             for (const [fZ, QZ] of ZZ)(0, Er.b)(this, HN)[HN](fZ, QZ)
+             const hh = (0, SZ.e)(this, oR)[oR];
+             (0, SZ.e)(this, oR)[oR] = null;
+             for (const [bh, Bh] of hh)(0, SZ.e)(this, gR)[gR](bh, Bh)
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8985-L8987` → after: `L9042-L9044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9042-L9044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9042-L9044) · [Before (L8985-L8987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8985-L8987)

```diff
-         const KZ = (0, Er.b)(this, nN)[nN]();
-         if (!(0, Er.b)(this, oN)[oN]() && !KZ) return (0, Er.b)(this, PN)[PN](), void(null === ZZ || void 0 === ZZ || ZZ.resolve("ZC"));
-         KZ !== (0, Er.b)(this, fN)[fN] && null !== (0, Er.b)(this, jr)[jr] && ((0, Er.b)(this, fN)[fN] = KZ, this.deps.busyOrModuleChanged()), null === ZZ || void 0 === ZZ || ZZ.resolve((0, Er.b)(this, iN)[iN]())
+         const Th = (0, SZ.e)(this, mR)[mR]();
+         if (!(0, SZ.e)(this, KR)[KR]() && !Th) return (0, SZ.e)(this, FR)[FR](), void(null === hh || void 0 === hh || hh.resolve("ZW"));
+         Th !== (0, SZ.e)(this, hR)[hR] && null !== (0, SZ.e)(this, MZ)[MZ] && ((0, SZ.e)(this, hR)[hR] = Th, this.deps.busyOrModuleChanged()), null === hh || void 0 === hh || hh.resolve((0, SZ.e)(this, NR)[NR]())
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8990` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9047) · [Before (L8990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8990)

```diff
-         (0, Er.b)(this, QN)[QN] = !0, (0, Er.b)(this, PN)[PN]()
+         (0, SZ.e)(this, bR)[bR] = !0, (0, SZ.e)(this, FR)[FR]()
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8995` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9052) · [Before (L8995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8995)

```diff
-       (0, Er.b)(this, HN)[HN](qZ.kd.Session, function(ZZ) {
+       (0, SZ.e)(this, gR)[gR](fh.ed.Session, function(hh) {
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9017` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9074) · [Before (L9017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9017)

```diff
-       return null !== (ZZ = null === (fZ = (0, Er.b)(this, NN)[NN]) || void 0 === fZ ? void 0 : fZ.on) && void 0 !== ZZ && ZZ
+       return null !== (hh = null === (bh = (0, SZ.e)(this, ZR)[ZR]) || void 0 === bh ? void 0 : bh.on) && void 0 !== hh && hh
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9021` → after: `L9078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9078) · [Before (L9021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9021)

```diff
-       const ZZ = (0, Er.b)(this, jr)[jr];
+       const hh = (0, SZ.e)(this, MZ)[MZ];
```
