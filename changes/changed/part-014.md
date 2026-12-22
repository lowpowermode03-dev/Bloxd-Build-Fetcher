# Changed — Bundle Modifications Report (Part 014 / 139)

- **Updated at**: `2026-12-23T03:01 JST`
- **Part**: `14 / 139` (**433** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 80. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L818) · [Before (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L818)

```diff
-           this.Wh = null !== (Qk = Hk.Wh) && void 0 !== Qk ? Qk : .075, this.Vh = null !== (hk = Hk.Vh) && void 0 !== hk ? hk : 1, this.progress = null !== (ck = Hk.Nh) && void 0 !== ck ? ck : 30, this.zh = null !== (xk = Hk.zh) && void 0 !== xk && xk, this.parameters = Hk
+           this.zV = null !== (EF = pF.zV) && void 0 !== EF ? EF : .075, this.BV = null !== (VF = pF.BV) && void 0 !== VF ? VF : 1, this.progress = null !== (UF = pF.hV) && void 0 !== UF ? UF : 30, this.oV = null !== (ZF = pF.oV) && void 0 !== ZF && ZF, this.parameters = pF
```

#### 81. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L821) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L821)

```diff
-           kk && !this.isCompleted && (this.clickCount++, this.progress += this.Vh, this.progress >= 100 && this.complete(!0))
+           FF && !this.isCompleted && (this.clickCount++, this.progress += this.BV, this.progress >= 100 && this.complete(!0))
```

#### 82. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L825)

```diff
-             if (this.progress -= this.Wh, this.zh && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.zV, this.oV && this.progress <= 0) this.complete(!1);
```

#### 83. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L850)

```diff
-           this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Qk = this.parameters.Fh) && void … [truncated]
+           this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = FF, this.timeWindowMs = null !== (EF = this.parameters.lV) && void … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L871)

```diff
-               Fh: this.timeWindowMs
+               lV: this.timeWindowMs
```

#### 85. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L887-L888` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L887-L888) · [Before (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L887-L888)

```diff
-             kc: ck.d.clamp(hk.kc, .05, 1)
-           }, this.progress = null !== (Qk = hk.Nh) && void 0 !== Qk ? Qk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             xV: UF.b.clamp(VF.xV, .05, 1)
+           }, this.progress = null !== (EF = VF.hV) && void 0 !== EF ? EF : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 86. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L899) · [Before (L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L899)

```diff
-           this.moverPosition += kk * this.parameters.mc * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += FF * this.parameters.TV * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 87. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L905)

```diff
-           const kk = ck.d.clamp(1 - .7 * this.parameters.Gc, 0, 1.4);
+           const FF = UF.b.clamp(1 - .7 * this.parameters.iV, 0, 1.4);
```

#### 88. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L909-L910) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L909-L910)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Qc : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ck.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const kk = this.parameters.kc / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.dV : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = UF.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const FF = this.parameters.xV / 2,
```

#### 89. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L916) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L916)

```diff
-           const kk = this.parameters.kc / 2;
+           const FF = this.parameters.xV / 2;
```

#### 90. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L920) · [Before (L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L920)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.hc * kk : this.progress -= this.parameters.xc * kk, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.zh && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.FU * FF : this.progress -= this.parameters.LU * FF, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.oV && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L931)

```diff
-               kc: this.parameters.kc,
+               xV: this.parameters.xV,
```

#### 92. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L946) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L946)

```diff
-           this.resolveRequest = mk, this.tearDownNotification = Gk, this.startTime = void 0, this.speed = void 0, this.Jc = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = LF, this.tearDownNotification = yF, this.startTime = void 0, this.speed = void 0, this.EU = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 93. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L950-L952` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L950-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L950-L952) · [Before (L950-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L950-L952)

```diff
-             speed: null !== (Qk = dk.speed) && void 0 !== Qk ? Qk : .5,
-             Jc: ck.d.clamp(dk.Jc, .05, 1),
-             label: null !== (hk = dk.label) && void 0 !== hk ? hk : [{
+             speed: null !== (EF = HF.speed) && void 0 !== EF ? EF : .5,
+             EU: UF.b.clamp(HF.EU, .05, 1),
+             label: null !== (VF = HF.label) && void 0 !== VF ? VF : [{
```

#### 94. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L955-L958` → after: `L955-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L955-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L955-L958) · [Before (L955-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L955-L958)

```diff
-             icon: null !== (xk = dk.icon) && void 0 !== xk ? xk : null,
-             scale: null !== (Hk = dk.scale) && void 0 !== Hk ? Hk : 1,
-             rotation: null !== (Jk = dk.rotation) && void 0 !== Jk ? Jk : 0
-           }, this.speed = this.parameters.speed, this.Jc = this.parameters.Jc, this.startTime = Date.now()
+             icon: null !== (ZF = HF.icon) && void 0 !== ZF ? ZF : null,
+             scale: null !== (pF = HF.scale) && void 0 !== pF ? pF : 1,
+             rotation: null !== (uF = HF.rotation) && void 0 !== uF ? uF : 0
+           }, this.speed = this.parameters.speed, this.EU = this.parameters.EU, this.startTime = Date.now()
```

#### 95. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L963) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L963)

```diff
-             const kk = Math.abs(this.markerPosition - .5) <= this.Jc / 2;
+             const FF = Math.abs(this.markerPosition - .5) <= this.EU / 2;
```

#### 96. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L972) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L972)

```diff
-           this.markerPosition = kk <= .5 ? 2 * kk : 2 - 2 * kk
+           this.markerPosition = FF <= .5 ? 2 * FF : 2 - 2 * FF
```

#### 97. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L998-L999) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L998-L999)

```diff
-           if (mk <= this.parameters.Mc && mk >= -this.parameters.Mc) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Zc) return void this.complete(!0)
+           if (LF <= this.parameters.pU && LF >= -this.parameters.pU) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UU) return void this.complete(!0)
```

#### 98. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1004) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1004)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, xk.F)(this.parameters.nc) && this.misses > this.parameters.nc ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, ZF.J)(this.parameters.uU) && this.misses > this.parameters.uU ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 99. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1008) · [Before (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1008)

```diff
-           this.getOuterCircleProgress() < -this.parameters.Mc && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.pU && this.handleMiss()
```

#### 100. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1011) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1011)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.jc
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ZU
```

#### 101. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1023) · [Before (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1023)

```diff
-               Zc: this.parameters.Zc,
+               UU: this.parameters.UU,
```

#### 102. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1037) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1037)

```diff
-       (0, Zk.j)(Hk.z.Qte, Uk ? Hk.z.Qte : 0), Uk ? hk.l.Ij("qteStateUpdated", Uk.getState()) : hk.l.Ij("qteStateUpdated", {
+       (0, NF.e)(pF.s.Qte, eF ? pF.s.Qte : 0), eF ? VF.j.Hr("qteStateUpdated", eF.getState()) : VF.j.Hr("qteStateUpdated", {
```

#### 103. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1104) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1104)

```diff
-   7842: (kk, mk, Gk) => {
+   7823: (FF, LF, yF) => {
```

#### 104. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1108-L1110` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1109-L1110) · [Before (L1108-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1108-L1110)

```diff
-       j: () => ck,
-       k: () => Jk,
-       l: () => xk
+       i: () => uF,
+       j: () => ZF
```

#### 105. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/118.js#L1254) · [Before (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/118.js#L1254)

```diff
-       return "string" !== typeof kk ? kk : Object.hasOwn(ck, kk) ? ck[kk] : null
+       return "string" !== typeof FF ? FF : Object.hasOwn(UF, FF) ? UF[FF] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L4)

```diff
-   7791: (kk, mk, Gk) => {
+   7760: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L11-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L8)

```diff
-       Cb: () => rk,
+       D: () => PF,
+       Db: () => oF,
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L14) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L10)

```diff
-       Fb: () => yk,
+       F: () => ZF,
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12-L15` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L16-L20) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L12-L15)

```diff
-       I: () => Sk,
-       Ib: () => Nk,
-       L: () => xk,
-       Mb: () => zk,
+       Gb: () => lF,
+       Hb: () => sF,
+       J: () => EF,
+       Lb: () => aF,
+       M: () => UF,
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L17-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L22-L24) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L17-L19)

```diff
-       P: () => Qk,
-       Pb: () => Wk,
-       Qb: () => Rk,
+       Nb: () => RF,
+       O: () => UL,
+       Q: () => AF,
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L29) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L22)

```diff
-       T: () => Tk,
+       V: () => NF,
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L29-L30` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L34) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L29-L30)

```diff
-       ab: () => jk,
-       ac: () => Ak,
+       b: () => QF,
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L36-L42` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L41-L45) · [Before (L36-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L36-L42)

```diff
-       fb: () => vk,
-       fc: () => fk,
-       h: () => gk,
-       hb: () => dk,
-       hc: () => ak,
-       jc: () => wk,
-       l: () => Xk,
+       gb: () => MF,
+       gc: () => DF,
+       i: () => GF,
+       ib: () => cF,
+       kc: () => FL,
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L49-L51` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L49-L51) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L49-L51)

```diff
-       p: () => ik,
-       qb: () => bk,
-       rc: () => cm,
+       oc: () => VF,
+       pb: () => mF,
+       q: () => gF,
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L634)

```diff
-   7786: (kk, mk, Gk) => {
+   7751: (FF, LF, yF) => {
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L636-L640` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L636) · [Before (L636-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L636-L640)

```diff
-       $c: () => lm,
-       $d: () => Nk,
-       Ab: () => Qk.R,
-       B: () => Mm,
-       Bc: () => qk,
+       Bb: () => EF.J,
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L642` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L638-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L638-L639) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L642)

```diff
-       Cd: () => Qk.ac,
+       Cd: () => EF.Rb,
+       D: () => qF,
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L644-L648` → after: `L641-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L641-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L641-L645) · [Before (L644-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L644-L648)

```diff
-       Eb: () => Bk,
-       Ec: () => hk.m,
-       Ed: () => Qk.bc,
-       F: () => Ik,
-       Fe: () => wk,
+       Dd: () => EF.Sb,
+       De: () => KF,
+       Ed: () => EF.Vb,
+       F: () => EF.t,
+       Fb: () => EF.M,
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L652-L659` → after: `L648-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L648-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L648-L657) · [Before (L652-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L652-L659)

```diff
-       Gd: () => Qk.fc,
-       Id: () => Mk,
-       J: () => Qk.v,
-       Jb: () => Zk,
-       Jd: () => Tk,
-       Je: () => Jk,
-       Kc: () => xm,
-       Kd: () => Qk.hc,
+       Hd: () => EF._b,
+       He: () => WF,
+       Ib: () => BF,
+       Id: () => EF.$b,
+       J: () => kF,
+       Jc: () => MF,
+       Kd: () => EF.bc,
+       L: () => ZF,
+       Lb: () => pL,
+       Lc: () => JL,
```

#### 15. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L665-L669` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L661-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L661-L663) · [Before (L665-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L665-L669)

```diff
-       Nc: () => Qk.ob,
-       Ob: () => Gm,
-       Od: () => Qk.nc,
-       P: () => Sk,
-       Pe: () => qm,
+       Nd: () => AF,
+       Oe: () => uF,
+       Pc: () => VF.j,
```

#### 16. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L671-L686` → after: `L665-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L665-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L665-L680) · [Before (L671-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L671-L686)

```diff
-       Rc: () => Qk.qb,
-       Re: () => ek,
-       Sb: () => rk,
-       Sd: () => ck,
-       T: () => ak,
-       Tb: () => Qk.Y,
-       Vc: () => Qk.ub,
-       Vd: () => gk,
-       Wc: () => Qk.wb,
-       X: () => gm,
-       Xb: () => Qm,
-       Yb: () => cm,
-       Yc: () => Qk.yb,
-       Yd: () => jm,
-       Zc: () => Qk.Fb,
-       Zd: () => tk,
+       Qe: () => cF,
+       Rb: () => EF.N,
+       Rd: () => tF,
+       Sc: () => vF,
+       Tb: () => SF,
+       U: () => iF,
+       Ue: () => QL,
+       Vb: () => LL,
+       Vc: () => UL,
+       Vd: () => EF.dc,
+       Wb: () => TF,
+       Xd: () => EF.gc,
+       Xe: () => JF,
+       Y: () => EF.w,
+       Yd: () => EF.oc,
+       Zc: () => EF.ib,
```

#### 17. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L688-L692` → after: `L682-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L682-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L682-L686) · [Before (L688-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L688-L692)

```diff
-       _b: () => Qk.$,
-       ab: () => Qk.x,
-       ac: () => nm,
-       bb: () => dk,
-       bc: () => Qk.eb,
+       _b: () => EF.Q,
+       _c: () => EF.lb,
+       _d: () => UF,
+       ab: () => EF.A,
+       ae: () => bF,
```

#### 18. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L694-L699` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L688-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L688-L692) · [Before (L694-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L694-L699)

```diff
-       cb: () => Qk.y,
-       cc: () => hk.g,
-       cd: () => em,
-       d: () => Qk.e,
-       ec: () => ik,
-       ed: () => Hm,
+       cc: () => yL,
+       cd: () => EF.ob,
+       ce: () => zF,
+       db: () => FL,
+       e: () => EF.b,
```

#### 19. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L701-L702` → after: `L694-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L694-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L694-L697) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L701-L702)

```diff
-       fd: () => Qk.Ib,
-       gb: () => mm,
+       f: () => EF.e,
+       fc: () => VL,
+       fd: () => EF.pb,
+       ge: () => hF,
```

#### 20. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L704-L708` → after: `L699-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L699-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L699-L703) · [Before (L704-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L704-L708)

```diff
-       hd: () => Qk.Mb,
-       ib: () => Qk.C,
-       ic: () => Kk,
-       ie: () => Wk,
-       k: () => Qk.h,
+       hb: () => EF.B,
+       hd: () => EF.tb,
+       ic: () => EF.R,
+       id: () => EF.zb,
+       jc: () => AL,
```

#### 21. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L710-L714` → after: `L705-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L705-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L705-L711) · [Before (L710-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L710-L714)

```diff
-       lc: () => uk,
-       ld: () => Qk.Pb,
-       le: () => yk,
-       me: () => Ak,
-       ne: () => Zm,
+       kd: () => bL,
+       ke: () => lF,
+       l: () => EL,
+       lb: () => EF.E,
+       mc: () => EF.Y,
+       nc: () => VF.e,
+       nd: () => CL,
```

#### 22. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L716-L718` → after: `L713-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L713-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L713-L715) · [Before (L716-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L716-L718)

```diff
-       ob: () => Qk.I,
-       pc: () => vk,
-       pd: () => km,
+       oc: () => gF,
+       p: () => EF.i,
+       pb: () => EF.F,
```

#### 23. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L720-L725` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L717-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L717-L722) · [Before (L720-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L720-L725)

```diff
-       q: () => Uk,
-       qc: () => Qk.fb,
-       rb: () => Qk.L,
-       sb: () => Qk.N,
-       sd: () => Qk.Vb,
-       t: () => Qk.l,
+       qc: () => mF,
+       qd: () => ZL,
+       qe: () => jF,
+       rb: () => EF.G,
+       sd: () => EF.Db,
+       t: () => EF.m,
```

#### 24. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L728-L733` → after: `L726-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L726-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L726-L732) · [Before (L728-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L728-L733)

```diff
-       ub: () => pk,
-       uc: () => Dk,
-       ud: () => Qk.Yb,
-       w: () => Qk.m,
-       wc: () => Rk,
-       x: () => Xk,
+       v: () => GF,
+       ve: () => HL,
+       w: () => rL,
+       wd: () => EF.Gb,
+       xb: () => QF,
+       xc: () => XF,
+       xd: () => EF.Hb,
```

#### 25. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L735-L738` → after: `L734-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L734-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L734-L738) · [Before (L735-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L735-L738)

```diff
-       yb: () => Qk.P,
-       yc: () => dm,
-       yd: () => Qk.Zb,
-       ye: () => Yk
+       yc: () => EF.$,
+       ye: () => wF,
+       z: () => fF,
+       zc: () => nF,
+       zd: () => dF
```

#### 26. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L740-L742` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L740-L742) · [Before (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L740-L742)

```diff
-     var Qk = Gk(7791),
-       hk = Gk(4210);
-     const ck = Math.round(1e3 / Qk.nc),
+     var EF = yF(7760),
+       VF = yF(4195);
+     const UF = Math.round(1e3 / EF.oc),
```

#### 27. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L997) · [Before (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L997)

```diff
-       for (const [mk, Gk] of Object.entries(Qk.x))
+       for (const [LF, yF] of Object.entries(EF.w))
```

#### 28. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L999) · [Before (L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L999)

```diff
-       return `Unknown${kk}`
+       return `Unknown${FF}`
```

#### 29. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1004-L1012` → after: `L1004-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1004-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1004-L1012) · [Before (L1004-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1004-L1012)

```diff
-         status: kk[Qk.R.Status],
-         lastError: kk[Qk.R.LastError],
-         lastErrorDetail: kk[Qk.R.LastErrorDetail],
-         errorCount: kk[Qk.R.ErrorCount],
-         frameIndex: kk[Qk.R.FrameIndex],
-         tickIndex: kk[Qk.R.TickIndex],
-         renderPending: kk[Qk.R.RenderPending],
-         firstView: kk[Qk.R.FirstView],
-         chunksCancelled: kk[Qk.R.ChunksCancelled]
+         status: FF[EF.M.Status],
+         lastError: FF[EF.M.LastError],
+         lastErrorDetail: FF[EF.M.LastErrorDetail],
+         errorCount: FF[EF.M.ErrorCount],
+         frameIndex: FF[EF.M.FrameIndex],
+         tickIndex: FF[EF.M.TickIndex],
+         renderPending: FF[EF.M.RenderPending],
+         firstView: FF[EF.M.FirstView],
+         chunksCancelled: FF[EF.M.ChunksCancelled]
```

#### 30. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1016) · [Before (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1016)

```diff
-   7777: (kk, mk, Gk) => {
+   7747: (FF, LF, yF) => {
```

#### 31. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1019-L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1020) · [Before (L1019-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1019-L1020)

```diff
-       g: () => ck,
-       k: () => hk
+       i: () => VF
```

#### 32. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1022) · [Before (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1022)

```diff
-     var Qk = Gk(7786);
+     var EF = yF(7751);
```

#### 33. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1031) · [Before (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1031)

```diff
-         case Qk.sb.Drawn:
+         case EF.rb.Drawn:
```

#### 34. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/119.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/119.js#L1033)

```diff
-         case Qk.sb.Paced:
+         case EF.rb.Paced:
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   7791: (kk, mk, Gk) => {
+   7760: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L11-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L8)

```diff
-       Cb: () => rk,
+       D: () => PF,
+       Db: () => oF,
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L14) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L10)

```diff
-       Fb: () => yk,
+       F: () => ZF,
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L12-L15` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L16-L20) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L12-L15)

```diff
-       I: () => Sk,
-       Ib: () => Nk,
-       L: () => xk,
-       Mb: () => zk,
+       Gb: () => lF,
+       Hb: () => sF,
+       J: () => EF,
+       Lb: () => aF,
+       M: () => UF,
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L22-L24) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L17-L19)

```diff
-       P: () => Qk,
-       Pb: () => Wk,
-       Qb: () => Rk,
+       Nb: () => RF,
+       O: () => UL,
+       Q: () => AF,
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L29) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L22)

```diff
-       T: () => Tk,
+       V: () => NF,
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29-L30` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L34) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L29-L30)

```diff
-       ab: () => jk,
-       ac: () => Ak,
+       b: () => QF,
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L36-L42` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L41-L45) · [Before (L36-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L36-L42)

```diff
-       fb: () => vk,
-       fc: () => fk,
-       h: () => gk,
-       hb: () => dk,
-       hc: () => ak,
-       jc: () => wk,
-       l: () => Xk,
+       gb: () => MF,
+       gc: () => DF,
+       i: () => GF,
+       ib: () => cF,
+       kc: () => FL,
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L49-L51` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/120.js#L49-L51) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/120.js#L49-L51)

```diff
-       p: () => ik,
-       qb: () => bk,
-       rc: () => cm,
+       oc: () => VF,
+       pb: () => mF,
+       q: () => gF,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   44107: (kk, mk, Gk) => {
+   44193: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L7-L9) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L7-L9)

```diff
-       f: () => xk
-     });
-     var Qk = Gk(27);
+       d: () => ZF
+     });
+     var EF = yF(22);
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L17-L20` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L17-L20) · [Before (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L17-L20)

```diff
-       hk !== kk && (hk = kk, Qk.l.Ij("replayViewer|videoExportChanged"))
-     }
-   },
-   10204: (kk, mk, Gk) => {
+       VF !== FF && (VF = FF, EF.j.Hr("replayViewer|videoExportChanged"))
+     }
+   },
+   10157: (FF, LF, yF) => {
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L23)

```diff
-       e: () => ck,
+       f: () => UF,
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L44)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => Gk(2300))), Promise.resolve().then((() => Gk(1757)))]);
+           }] = await Promise.all([Promise.resolve().then((() => yF(2378))), Promise.resolve().then((() => yF(1789)))]);
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L60-L70` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L60-L70) · [Before (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L60-L70)

```diff
-   42077: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       h: () => Zk,
-       k: () => nk,
-       n: () => jk
-     });
-     var Qk = Gk(450),
-       hk = Gk(1098),
-       ck = Gk(1173),
-       xk = Gk(39);
+   42209: (FF, LF, yF) => {
+     yF.d(LF, {
+       c: () => AF,
+       e: () => NF,
+       g: () => CF,
+       k: () => rF
+     });
+     var EF = yF(439),
+       VF = yF(1056),
+       UF = yF(1162),
+       ZF = yF(36);
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L80-L95` → after: `L80-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L80-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L80-L95) · [Before (L80-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L80-L95)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
-       (0, ck.h)(kk, Hk)
-     }
- 
-     function jk() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
-     }
- 
-     function Mk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
-       return (0, ck.c)(kk, Hk)
-     }
- 
-     function nk(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
-       const Gk = (0, ck.c)(mk, Hk),
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
+       (0, UF.f)(FF, pF)
+     }
+ 
+     function rF() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).setItem(HF, !0)
+     }
+ 
+     function AF() {
+       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j;
+       return (0, UF.d)(FF, pF)
+     }
+ 
+     function CF(FF) {
+       let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZF.j;
+       const yF = (0, UF.d)(LF, pF),
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L101)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).getItem(HF)
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L104)

```diff
-       return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
+       return AF = null !== yF && null !== NF && (0, UF.e)(LF, pF) && function(FF, LF, yF) {
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L110)

```diff
-         }(Zk, kk, jk) ? Gk : (0, hk.h)(), (0, ck.j)(mk, Hk, Mk), mk.setItem(Jk, kk),
+         }(NF, FF, rF) ? yF : (0, VF.f)(), (0, UF.g)(LF, pF, AF), LF.setItem(uF, FF),
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L112)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).removeItem(dk)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF.j).removeItem(HF)
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L116)

```diff
-   44183: (kk, mk, Gk) => {
+   44258: (FF, LF, yF) => {
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L120-L125` → after: `L120-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L120-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L120-L125) · [Before (L120-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L120-L125)

```diff
-       i: () => Zk,
-       m: () => xk,
-       o: () => Jk,
-       p: () => jk
-     });
-     var Qk = Gk(5919);
+       g: () => NF,
+       j: () => ZF,
+       l: () => uF,
+       n: () => rF
+     });
+     var EF = yF(5899);
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L151)

```diff
-         return null === kk ? mk : null === mk ? kk : Math.min(kk, mk)
+         return null === FF ? LF : null === LF ? FF : Math.min(FF, LF)
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L156-L161` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L156-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L156-L161) · [Before (L156-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L156-L161)

```diff
-         return Gk >= 1 && Gk <= 64 ? Gk : null
-       }(location.search), (0, Qk.l)() ? dk : null)
-     }
- 
-     function jk(kk, mk) {
-       return null === mk ? kk : {
+         return yF >= 1 && yF <= 64 ? yF : null
+       }(location.search), (0, EF.j)() ? HF : null)
+     }
+ 
+     function rF(FF, LF) {
+       return null === LF ? FF : {
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L168)

```diff
-       return null === mk ? kk : jk(null !== kk && void 0 !== kk ? kk : {
+       return null === LF ? FF : rF(null !== FF && void 0 !== FF ? FF : {
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L174)

```diff
-   7799: (kk, mk, Gk) => {
+   7766: (FF, LF, yF) => {
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L177-L181` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L177-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L177-L181) · [Before (L177-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L177-L181)

```diff
-       e: () => ck,
-       h: () => Hk
-     });
-     var Qk = Gk(4210),
-       hk = Gk(7801);
+       g: () => UF,
+       k: () => pF
+     });
+     var EF = yF(4195),
+       VF = yF(7774);
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L188) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L188)

```diff
-       return "mid-fire" === mk && 0 !== (Gk & Qk.d.AltLeftClick)
+       return "mid-fire" === LF && 0 !== (yF & EF.c.AltLeftClick)
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L199)

```diff
-       const mk = hk.d[255 & kk];
+       const LF = VF.c[255 & FF];
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L204)

```diff
-           down: 0 !== (Gk & Qk.d.Down),
+           down: 0 !== (yF & EF.c.Down),
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L211-L213` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L211-L213) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L211-L213)

```diff
-   44207: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk,
+   44285: (FF, LF, yF) => {
+     yF.d(LF, {
+       c: () => VF,
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L231) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L231)

```diff
-   41587: (kk, mk, Gk) => {
+   41706: (FF, LF, yF) => {
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L234-L238` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L234-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L234-L238) · [Before (L234-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L234-L238)

```diff
-       e: () => Jk,
-       i: () => Hk,
-       l: () => dk
-     });
-     var Qk = Gk(2586);
+       c: () => uF,
+       g: () => pF,
+       j: () => HF
+     });
+     var EF = yF(2651);
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L252) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L252)

```diff
-       hk = kk, ck++, (0, Qk.b)();
+       VF = FF, UF++, (0, EF.c)();
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L260-L263` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L260-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/121.js#L260-L263) · [Before (L260-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/121.js#L260-L263)

```diff
-   44289: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       f: () => hk
+   44378: (FF, LF, yF) => {
+     yF.d(LF, {
+       c: () => UF,
+       e: () => VF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   39186: (kk, mk, Gk) => {
+   39353: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L6-L8)

```diff
-       c: () => dk,
-       d: () => Jk,
-       h: () => Hk
+       e: () => HF,
+       f: () => uF,
+       i: () => pF
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L10)

```diff
-     var Qk = Gk(151);
+     var EF = yF(144);
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L18) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L18)

```diff
-       return null !== (mk = (0, Qk.e)(ck, kk)) && void 0 !== mk ? mk : null
+       return null !== (LF = (0, EF.b)(UF, FF)) && void 0 !== LF ? LF : null
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L23)

```diff
-       return null !== (mk = (0, Qk.e)(xk, kk)) && void 0 !== mk ? mk : null
+       return null !== (LF = (0, EF.b)(ZF, FF)) && void 0 !== LF ? LF : null
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L31)

```diff
-   42366: (kk, mk, Gk) => {
+   42474: (FF, LF, yF) => {
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L44-L46) · [Before (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L44-L46)

```diff
-       b: () => ck,
-       f: () => hk,
-       h: () => Qk
+       c: () => UF,
+       e: () => VF,
+       f: () => EF
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L49)

```diff
-   42374: (kk, mk, Gk) => {
+   42479: (FF, LF, yF) => {
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L52)

```diff
-       d: () => xk
+       f: () => ZF
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L93)

```diff
-   39098: (kk, mk, Gk) => {
+   39257: (FF, LF, yF) => {
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L97-L98) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L98)

```diff
-       j: () => dk,
+       g: () => uF,
+       k: () => HF,
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L101-L102` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L101-L102) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L101-L102)

```diff
-     var Qk = Gk(110),
-       hk = Gk(2316);
+     var EF = yF(104),
+       VF = yF(2389);
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L107) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L107)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ck}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UF}`
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L116)

```diff
-       return (0, hk.c)(new Blob([kk], {
+       return (0, VF.b)(new Blob([FF], {
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L121) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L121)

```diff
-   39059: (kk, mk, Gk) => {
+   39218: (FF, LF, yF) => {
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L124)

```diff
-       i: () => hk
+       f: () => VF
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L126)

```diff
-     var Qk = Gk(19);
+     var EF = yF(15);
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L136)

```diff
-   12781: (kk, mk, Gk) => {
+   12761: (FF, LF, yF) => {
```

#### 19. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L138-L139` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L138-L139) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L138-L139)

```diff
-       e: () => Hk,
-       g: () => ck,
+       d: () => pF,
+       h: () => UF,
```

#### 20. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L143)

```diff
-     var Qk = Gk(2600);
+     var EF = yF(2669);
```

#### 21. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L147)

```diff
-       return null !== (kk = null === (mk = Qk.c.get("_spectatorHud")) || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null
+       return null !== (FF = null === (LF = EF.c.get("_spectatorHud")) || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null
```

#### 22. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L163)

```diff
-       return null === Gk ? mk(kk) : `${kk}` === `${Gk}`
+       return null === yF ? LF(FF) : `${FF}` === `${yF}`
```

#### 23. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L174)

```diff
-   42469: (kk, mk, Gk) => {
+   42566: (FF, LF, yF) => {
```

#### 24. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L177-L178` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L178-L180) · [Before (L177-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L177-L178)

```diff
-       b: () => dk,
-       f: () => Xk,
+       F: () => gF,
+       c: () => HF,
+       d: () => GF,
```

#### 25. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L184-L187` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L185-L187) · [Before (L184-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L184-L187)

```diff
-       p: () => ek,
-       r: () => lk,
-       t: () => Lk,
-       x: () => Pk
+       q: () => eF,
+       u: () => JF,
+       w: () => vF
```

#### 26. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L189-L191` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L189-L191) · [Before (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L189-L191)

```diff
-     var Qk = Gk(1835),
-       hk = Gk(42474),
-       ck = Gk(27);
+     var EF = yF(1851),
+       VF = yF(42569),
+       UF = yF(22);
```

#### 27. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L206)

```diff
-       (0, hk.b)(mk, Zk) || (Zk = mk, ck.l.Ij(xk, Zk))
+       (0, VF.b)(LF, NF) || (NF = LF, UF.j.Hr(ZF, NF))
```

#### 28. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L214) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L214)

```diff
-       0 === kk.size && 0 === jk.size || (jk = new Map(kk), ck.l.Ij(Hk, jk))
+       0 === FF.size && 0 === rF.size || (rF = new Map(FF), UF.j.Hr(pF, rF))
```

#### 29. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L222)

```diff
-       kk.length === Mk.size && kk.every(((kk, mk) => Mk.get(kk) === mk)) || (Mk = new Map(kk.map(((kk, mk) => [kk, mk]))), ck.l.Ij(Jk, Mk))
+       FF.length === AF.size && FF.every(((FF, LF) => AF.get(FF) === LF)) || (AF = new Map(FF.map(((FF, LF) => [FF, LF]))), UF.j.Hr(uF, AF))
```

#### 30. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L232)

```diff
-         return Qk ? null !== (hk = Qk.stepsAway) && void 0 !== hk ? hk : 1 : mk.has(kk.name) ? -1 : 0
+         return EF ? null !== (VF = EF.stepsAway) && void 0 !== VF ? VF : 1 : LF.has(FF.name) ? -1 : 0
```

#### 31. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L256) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L256)

```diff
-       ck.l.Ij(dk, Gk)
+       UF.j.Hr(HF, yF)
```

#### 32. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L264) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L264)

```diff
-       return (0, Qk.b)(xk, nk)
+       return (0, EF.d)(ZF, CF)
```

#### 33. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L268)

```diff
-       return (0, Qk.b)(Hk, Xk)
+       return (0, EF.d)(pF, GF)
```

#### 34. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L272)

```diff
-       return (0, Qk.b)(Jk, gk)
+       return (0, EF.d)(uF, bF)
```

#### 35. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L275)

```diff
-   42195: (kk, mk, Gk) => {
+   42307: (FF, LF, yF) => {
```

#### 36. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L278-L282` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L278-L282) · [Before (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L278-L282)

```diff
-       h: () => Xk,
-       j: () => hk,
-       l: () => Hk,
-       p: () => dk,
-       t: () => Mk
+       e: () => GF,
+       i: () => VF,
+       k: () => pF,
+       n: () => HF,
+       q: () => AF
```

#### 37. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L284) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L284)

```diff
-     var Qk = Gk(42199);
+     var EF = yF(42312);
```

#### 38. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L308) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L308)

```diff
-       return mk.style[kk] = "0", mk.style.height = 100 * Qk.e + "%", mk.style.background = "#000000", mk.style.pointerEvents = "auto", Mk(mk), mk
+       return LF.style[FF] = "0", LF.style.height = 100 * EF.c + "%", LF.style.background = "#000000", LF.style.pointerEvents = "auto", AF(LF), LF
```

#### 39. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L340)

```diff
-         } = this.getElements(), hk = null !== (Gk = Jk) && void 0 !== Gk ? Gk : this.getContainer();
+         } = this.getElements(), VF = null !== (yF = uF) && void 0 !== yF ? yF : this.getContainer();
```

#### 40. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L342) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L342)

```diff
-         const ck = this.markHost(mk > 0 ? Jk : null, mk >= 1);
+         const UF = this.markHost(LF > 0 ? uF : null, LF >= 1);
```

#### 41. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L392) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L392)

```diff
-   42382: (kk, mk, Gk) => {
+   42484: (FF, LF, yF) => {
```

#### 42. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L394-L397` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L394-L395) · [Before (L394-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L394-L397)

```diff
-       A: () => Zk,
-       c: () => Qk,
-       d: () => hk,
-       e: () => Mk,
+       b: () => EF,
+       f: () => VF,
```

#### 43. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L399-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L399-L400) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L400)

```diff
-       m: () => ek,
+       n: () => JF,
+       p: () => GF,
```

#### 44. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L402-L403` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L402-L403) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L402-L403)

```diff
-       u: () => dk,
-       y: () => Jk
+       t: () => uF,
+       u: () => NF
```

#### 45. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L422) · [Before (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L422)

```diff
-       return mk < ck ? mk : 0
+       return LF < UF ? LF : 0
```

#### 46. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L451) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L451)

```diff
-   42706: (kk, mk, Gk) => {
+   42796: (FF, LF, yF) => {
```

#### 47. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L456` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L454-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L454-L456) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L456)

```diff
-       i: () => Zk
+       h: () => HF,
+       l: () => rF,
+       p: () => NF
```

#### 48. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L458)

```diff
-     var Qk = Gk(42382);
+     var EF = yF(42484);
```

#### 49. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L466) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L466)

```diff
-       const hk = Gk * Qk.d;
+       const VF = yF * EF.f;
```

#### 50. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L483-L484` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L483-L484) · [Before (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L483-L484)

```diff
-         const hk = null !== (mk = kk.dragHeading) && void 0 !== mk ? mk : 0,
-           ck = null !== (Gk = kk.dragPitch) && void 0 !== Gk ? Gk : 0;
+         const VF = null !== (LF = FF.dragHeading) && void 0 !== LF ? LF : 0,
+           UF = null !== (yF = FF.dragPitch) && void 0 !== yF ? yF : 0;
```

#### 51. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L486) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L486)

```diff
-         this.yaw = (0, Qk.y)(0, this.yaw + hk);
+         this.yaw = (0, EF.t)(0, this.yaw + VF);
```

#### 52. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L493) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L493)

```diff
-       Hmk(kk) {
+       KLF(FF) {
```

#### 53. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L516-L519` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L516-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L516-L519) · [Before (L516-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L516-L519)

```diff
-         const hk = Gk > 0 ? kk.pitch + this.pitch - Qk.c : kk.pitch + this.pitch + Qk.c;
-         (Gk > 0 ? hk > 0 : Gk < 0 && hk < 0) && (this.pitch -= Gk > 0 ? Math.min(hk, Gk) : Math.max(hk, Gk)), Number.isFinite(kk.pitch) && (this.pitch = Math.max(-Qk.c - xk - kk.pitch, Math.min(Qk.c + xk - kk.pitch, this.pitch)));
-         const ck = (0, Qk.i)(kk.pitch + this.pitch);
-         return mk.heading = (0, Qk.u)(kk.heading + this.yaw), mk.pitch = ck, mk
+         const VF = yF > 0 ? FF.pitch + this.pitch - EF.b : FF.pitch + this.pitch + EF.b;
+         (yF > 0 ? VF > 0 : yF < 0 && VF < 0) && (this.pitch -= yF > 0 ? Math.min(VF, yF) : Math.max(VF, yF)), Number.isFinite(FF.pitch) && (this.pitch = Math.max(-EF.b - ZF - FF.pitch, Math.min(EF.b + ZF - FF.pitch, this.pitch)));
+         const UF = (0, EF.k)(FF.pitch + this.pitch);
+         return LF.heading = (0, EF.q)(FF.heading + this.yaw), LF.pitch = UF, LF
```

#### 54. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L523) · [Before (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L523)

```diff
-   42704: (kk, mk, Gk) => {
+   42789: (FF, LF, yF) => {
```

#### 55. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L526-L531` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L527-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L527-L531) · [Before (L526-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L526-L531)

```diff
-       h: () => hk,
-       l: () => ck,
-       o: () => Qk,
-       s: () => Zk,
-       v: () => jk,
-       w: () => Jk
+       i: () => UF,
+       j: () => EF,
+       n: () => NF,
+       r: () => rF,
+       v: () => uF
```

#### 56. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L580)

```diff
-           Gk > hk ? kk = Zk : mk = Zk, Zk = (kk + mk) / 2
+           yF > VF ? FF = NF : LF = NF, NF = (FF + LF) / 2
```

#### 57. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L601)

```diff
-   42199: (kk, mk, Gk) => {
+   42312: (FF, LF, yF) => {
```

#### 58. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L603-L604` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L603-L604) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L603-L604)

```diff
-       e: () => Qk,
-       i: () => hk
+       c: () => EF,
+       f: () => VF
```

#### 59. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L609) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L609)

```diff
-   42118: (kk, mk, Gk) => {
+   42246: (FF, LF, yF) => {
```

#### 60. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L611)

```diff
-     (0, Gk(1424).c)(Qk)
+     (0, yF(1469).d)(EF)
```

#### 61. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L613) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L613)

```diff
-   42474: (kk, mk, Gk) => {
+   42569: (FF, LF, yF) => {
```

#### 62. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L621) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L621)

```diff
-   42387: (kk, mk, Gk) => {
+   42490: (FF, LF, yF) => {
```

#### 63. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L623-L625` → after: `L623-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L623-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L623-L625) · [Before (L623-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L623-L625)

```diff
-       e: () => ck,
-       h: () => Hk,
-       l: () => xk
+       b: () => UF,
+       d: () => pF,
+       e: () => ZF
```

#### 64. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L648) · [Before (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L648)

```diff
-   7799: (kk, mk, Gk) => {
+   7766: (FF, LF, yF) => {
```

#### 65. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L651-L652` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L651-L652) · [Before (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L651-L652)

```diff
-       e: () => ck,
-       h: () => Hk
+       g: () => UF,
+       k: () => pF
```

#### 66. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L654-L655` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L654-L655) · [Before (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L654-L655)

```diff
-     var Qk = Gk(4210),
-       hk = Gk(7801);
+     var EF = yF(4195),
+       VF = yF(7774);
```

#### 67. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L662)

```diff
-       return "mid-fire" === mk && 0 !== (Gk & Qk.d.AltLeftClick)
+       return "mid-fire" === LF && 0 !== (yF & EF.c.AltLeftClick)
```

#### 68. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L673) · [Before (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L673)

```diff
-       const mk = hk.d[255 & kk];
+       const LF = VF.c[255 & FF];
```

#### 69. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L678)

```diff
-           down: 0 !== (Gk & Qk.d.Down),
+           down: 0 !== (yF & EF.c.Down),
```

#### 70. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L685` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L685) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L685)

```diff
-   42333: (kk, mk, Gk) => {
+   42425: (FF, LF, yF) => {
```

#### 71. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L688-L691` → after: `L689-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L689-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L689-L691) · [Before (L688-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L688-L691)

```diff
-       h: () => Mk,
-       i: () => Xk,
-       m: () => qk,
-       q: () => jk
+       f: () => GF,
+       g: () => MF,
+       k: () => rF
```

#### 72. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L693-L698` → after: `L693-L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L693-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L693-L698) · [Before (L693-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L693-L698)

```diff
-     var Qk = Gk(19),
-       hk = Gk(4210),
-       ck = Gk(4216),
-       xk = Gk(4225),
-       Hk = Gk(4408),
-       Jk = Gk(27);
+     var EF = yF(15),
+       VF = yF(4195),
+       UF = yF(4200),
+       ZF = yF(4203),
+       pF = yF(4380),
+       uF = yF(22);
```

#### 73. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L703-L704` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L703-L704) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L703-L704)

```diff
-       if (dk = 0 !== kk || 0 !== mk, (0, xk.d)() && dk) return !1;
-       const Gk = (0, ck.l)(hk.j.Joystick, 0, kk, mk, 0);
+       if (HF = 0 !== FF || 0 !== LF, (0, ZF.e)() && HF) return !1;
+       const yF = (0, UF.r)(VF.g.Joystick, 0, FF, LF, 0);
```

#### 74. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L736) · [Before (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L736)

```diff
-       return document.documentElement.classList.contains(Hk.j)
+       return document.documentElement.classList.contains(pF.k)
```

#### 75. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L800)

```diff
-         if (!mk) return void this.write(hk.j.TouchZone, kk, 0, 0, 0);
+         if (!LF) return void this.write(VF.g.TouchZone, FF, 0, 0, 0);
```

#### 76. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L805)

```diff
-         this.write(hk.j.TouchZone, kk, ck.x - this.canvasLeft, ck.y - this.canvasTop, lk(Gk.width, Gk.height));
+         this.write(VF.g.TouchZone, FF, UF.x - this.canvasLeft, UF.y - this.canvasTop, vF(yF.width, yF.height));
```

#### 77. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L807)

```diff
-         this.write(hk.j.TouchZone, 256 | kk, 0, 0, xk ? lk(xk.width, xk.height) : 0)
+         this.write(VF.g.TouchZone, 256 | FF, 0, 0, ZF ? vF(ZF.width, ZF.height) : 0)
```

#### 78. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L819-L820` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L819-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L819-L820) · [Before (L819-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L819-L820)

```diff
-     }(ck.l);
-     (0, Jk.n)(Hk.d, (() => {
+     }(UF.r);
+     (0, uF.l)(pF.f, (() => {
```

#### 79. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L824) · [Before (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L824)

```diff
-   39117: (kk, mk, Gk) => {
+   39278: (FF, LF, yF) => {
```

#### 80. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L826) · [Before (L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L826)

```diff
-       d: () => jk,
+       e: () => rF,
```

#### 81. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L828-L829` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L828-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L828-L829) · [Before (L828-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L828-L829)

```diff
-       k: () => dk,
-       o: () => Jk
+       l: () => HF,
+       n: () => uF
```

#### 82. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L831) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L831)

```diff
-     var Qk = Gk(450);
+     var EF = yF(439);
```

#### 83. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L910) · [Before (L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L910)

```diff
-       return null !== (mk = ck[kk]) && void 0 !== mk ? mk : {
+       return null !== (LF = UF[FF]) && void 0 !== LF ? LF : {
```

#### 84. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L1010) · [Before (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L1010)

```diff
-       } = Hk[kk][mk], ck = Qk.d.sampleUniformIntDistribution(Gk, hk, "includeMax");
+       } = pF[FF][LF], UF = EF.b.sampleUniformIntDistribution(yF, VF, "includeMax");
```

#### 85. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L1017` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L1017) · [Before (L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L1017)

```diff
-   42649: (kk, mk, Gk) => {
+   42738: (FF, LF, yF) => {
```

#### 86. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L1022-L1025` → after: `L1022-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L1022-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/122.js#L1022-L1025) · [Before (L1022-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/122.js#L1022-L1025)

```diff
-       j: () => ck,
-       l: () => dk,
-       o: () => Qk,
-       r: () => Hk
+       i: () => UF,
+       k: () => HF,
+       n: () => EF,
+       p: () => pF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (193 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   9685: (kk, mk, Gk) => {
+   9623: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L8-L16) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L8-L16)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1424),
-       ck = Gk(1922),
-       xk = Gk(1762),
-       Hk = Gk(1913),
-       Jk = Gk(7970),
-       dk = Gk(1355),
-       Zk = Gk(7884),
-       jk = Gk(1322);
+     var EF = yF(70),
+       VF = yF(1469),
+       UF = yF(1945),
+       ZF = yF(1798),
+       pF = yF(1936),
+       uF = yF(7948),
+       HF = yF(1374),
+       NF = yF(7869),
+       rF = yF(1343);
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L26)

```diff
-       } = (0, hk.F)(), {
+       } = (0, VF.H)(), {
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L28)

```diff
-       } = (0, dk.b)(), [Xk, Uk] = (0, Qk.useState)(null), [gk, lk] = (0, Qk.useState)(0), [pk, qk] = (0, Qk.useState)(null), [Ck, Rk] = (0, Qk.useState)(!1), [Pk, Lk] = (0, Qk.useState)(null), ik = "ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) ? Xk.agreement.versi … [truncated]
+       } = (0, HF.e)(), [GF, eF] = (0, EF.useState)(null), [bF, vF] = (0, EF.useState)(0), [QF, MF] = (0, EF.useState)(null), [wF, aF] = (0, EF.useState)(!1), [RF, qF] = (0, EF.useState)(null), gF = "ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) ? GF.agreement.versi … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L35)

```diff
-         return Uk(null), Zk.e.load(ek).then((mk => {
+         return eF(null), NF.g.load(JF).then((LF => {
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L45)

```diff
-       return (0, jk.jsxs)(xk.i, {
+       return (0, rF.jsxs)(ZF.h, {
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L53)

```diff
-             date: (0, hk.e)(nk.code, "creatorMonetise:agreementAcceptedOn", Tk.acceptedAt, {
+             date: (0, VF.f)(CF.code, "creatorMonetise:agreementAcceptedOn", tF.acceptedAt, {
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L64)

```diff
-             "ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (Rk(!0), Lk(null), (0, Zk.b)(ek, Xk.agreement.version).then((kk => {
+             "ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (aF(!0), qF(null), (0, NF.e)(JF, GF.agreement.version).then((FF => {
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L75)

```diff
-               "failed" !== kk.outcome && Zk.j.answered(ek, kk.status)
+               "failed" !== FF.outcome && NF.o.answered(JF, FF.status)
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L91)

```diff
-         children: ["ok" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (0, jk.jsx)(Jk.c, {
+         children: ["ok" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (0, rF.jsx)(uF.d, {
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L110)

```diff
-           children: [null === Xk && (0, jk.jsx)(ck.b, {}), "refused" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && Mk("creatorMonetise:acceptRefused"), "failed" === (null === Xk || void 0 === Xk ? void 0 : Xk.outcome) && (0, jk.jsxs)(jk.Fragment, {
+           children: [null === GF && (0, rF.jsx)(UF.c, {}), "refused" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && AF("creatorMonetise:acceptRefused"), "failed" === (null === GF || void 0 === GF ? void 0 : GF.outcome) && (0, rF.jsxs)(rF.Fragment, {
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L121) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L121)

```diff
-   9692: (kk, mk, Gk) => {
+   9628: (FF, LF, yF) => {
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L123)

```diff
-       c: () => Hk
+       b: () => pF
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L125-L128` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L125-L128) · [Before (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L125-L128)

```diff
-     Gk(9701);
-     var Qk = Gk(1424),
-       hk = Gk(9703),
-       ck = Gk(1322);
+     yF(9635);
+     var EF = yF(1469),
+       VF = yF(9642),
+       UF = yF(1343);
```

#### 15. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L132)

```diff
-         date: (0, Qk.e)(mk, "creatorMonetise:heldBannedUntil", Gk.until, {
+         date: (0, EF.f)(LF, "creatorMonetise:heldBannedUntil", yF.until, {
```

#### 16. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L145)

```diff
-       } = (0, Qk.F)();
+       } = (0, EF.H)();
```

#### 17. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L157) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L157)

```diff
-   9947: (kk, mk, Gk) => {
+   9892: (FF, LF, yF) => {
```

#### 18. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L159) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L159)

```diff
-       d: () => Jk
+       e: () => uF
```

#### 19. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L161-L165` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L161-L165) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L161-L165)

```diff
-     var Qk = Gk(68),
-       hk = Gk(9736),
-       ck = Gk(1807),
-       xk = Gk(2777),
-       Hk = Gk(1322);
+     var EF = yF(70),
+       VF = yF(9670),
+       UF = yF(1824),
+       ZF = yF(2806),
+       pF = yF(1343);
```

#### 20. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L172-L173` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L172-L173) · [Before (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L172-L173)

```diff
-       const dk = (0, hk.j)(Gk),
-         Zk = dk ? null : null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.getItemIconUrl(Gk)) && void 0 !== mk ? mk : null,
+       const HF = (0, VF.m)(yF),
+         NF = HF ? null : null !== (LF = null === uF || void 0 === uF ? void 0 : uF.getItemIconUrl(yF)) && void 0 !== LF ? LF : null,
```

#### 21. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L176)

```diff
-         ek = null !== Zk && Zk !== Mk ? Zk : null,
+         JF = null !== NF && NF !== AF ? NF : null,
```

#### 22. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L178)

```diff
-           console.warn(`Creator product icon: could not load ${Gk}'s texture`), nk(ek)
+           console.warn(`Creator product icon: could not load ${yF}'s texture`), CF(JF)
```

#### 23. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L182)

```diff
-         children: [dk && (0, Hk.jsx)(ck.c, {
+         children: [HF && (0, pF.jsx)(UF.b, {
```

#### 24. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L184) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L184)

```diff
-         }), null !== ek && null !== jk && (0, Hk.jsx)(xk.b, {
+         }), null !== JF && null !== rF && (0, pF.jsx)(ZF.e, {
```

#### 25. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L186) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L186)

```diff
-           colour: `rgb(${jk.join(", ")})`,
+           colour: `rgb(${rF.join(", ")})`,
```

#### 26. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L198) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L198)

```diff
-   9954: (kk, mk, Gk) => {
+   9901: (FF, LF, yF) => {
```

#### 27. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L200-L201) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L200-L201)

```diff
-       b: () => ck,
-       f: () => xk
+       e: () => UF,
+       g: () => ZF
```

#### 28. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L203-L204` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L203-L204) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L203-L204)

```diff
-     var Qk = Gk(4204),
-       hk = Gk(1322);
+     var EF = yF(4183),
+       VF = yF(1343);
```

#### 29. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L210) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L210)

```diff
-       return "product" === mk ? (0, hk.jsx)(Qk.g, {}) : (0, hk.jsx)(Qk.e, {})
+       return "product" === LF ? (0, VF.jsx)(EF.n, {}) : (0, VF.jsx)(EF.h, {})
```

#### 30. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L226) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L226)

```diff
-   9930: (kk, mk, Gk) => {
+   9866: (FF, LF, yF) => {
```

#### 31. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L228) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L228)

```diff
-       b: () => Tk
+       e: () => tF
```

#### 32. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L230)

```diff
-     var Qk = Gk(1291),
+     var EF = yF(1302),
```

#### 33. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L232-L245` → after: `L232-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L232-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L232-L245) · [Before (L232-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L232-L245)

```diff
-       ck = Gk(68),
-       xk = Gk(9720),
-       Hk = Gk(1424),
-       Jk = Gk(1807),
-       dk = Gk(1500),
-       Zk = Gk(1913),
-       jk = Gk(1355),
-       Mk = Gk(9933),
-       nk = Gk(9947),
-       ek = Gk(9954),
-       Xk = Gk(9957),
-       Uk = Gk(9939),
-       gk = Gk(9913);
-     var lk = Gk(1322);
+       UF = yF(70),
+       ZF = yF(9652),
+       pF = yF(1469),
+       uF = yF(1824),
+       HF = yF(1546),
+       NF = yF(1936),
+       rF = yF(1374),
+       AF = yF(9875),
+       CF = yF(9892),
+       JF = yF(9901),
+       GF = yF(9903),
+       eF = yF(9884),
+       bF = yF(9851);
+     var vF = yF(1343);
```

#### 34. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L255) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L255)

```diff
-       } = (0, Hk.F)();
+       } = (0, pF.H)();
```

#### 35. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L260) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L260)

```diff
-           children: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : Qk
+           children: null !== (LF = null === yF || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : EF
```

#### 36. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L282)

```diff
-       } = (0, Hk.F)();
+       } = (0, pF.H)();
```

#### 37. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L293)

```diff
-           return (0, lk.jsx)(nk.d, {
+           return (0, vF.jsx)(CF.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L298)

```diff
-           return (0, lk.jsx)(ek.f, {
+           return (0, vF.jsx)(JF.g, {
```

#### 39. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L314` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L314) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L314)

```diff
-       } = (0, Hk.F)();
+       } = (0, pF.H)();
```

#### 40. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L317)

```diff
-         children: (0, gk.i)(Gk, Qk).map((kk => (0, lk.jsxs)(ck.Fragment, {
+         children: (0, bF.e)(yF, EF).map((FF => (0, vF.jsxs)(UF.Fragment, {
```

#### 41. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L319)

```diff
-             children: xk(`creatorMonetise:devNew_${kk}`)
+             children: ZF(`creatorMonetise:devNew_${FF}`)
```

#### 42. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L340) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L340)

```diff
-       } = (0, Hk.F)(), {
+       } = (0, pF.H)(), {
```

#### 43. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L342) · [Before (L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L342)

```diff
-       } = (0, jk.b)(), {
+       } = (0, rF.e)(), {
```

#### 44. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L348) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L348)

```diff
-       return (0, xk.e)(mk) ? (0, lk.jsxs)("div", {
+       return (0, ZF.h)(LF) ? (0, vF.jsxs)("div", {
```

#### 45. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L357) · [Before (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L357)

```diff
-           children: [(0, lk.jsxs)(Zk.k, {
+           children: [(0, vF.jsxs)(NF.i, {
```

#### 46. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L361) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L361)

```diff
-               nk((0, Uk.v)(ck, mk, "approve"))
+               CF((0, eF.x)(UF, LF, "approve"))
```

#### 47. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L363) · [Before (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L363)

```diff
-             children: [(0, lk.jsx)(Jk.c, {
+             children: [(0, vF.jsx)(uF.b, {
```

#### 48. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L366) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L366)

```diff
-           }), (0, lk.jsxs)(Zk.S, {
+           }), (0, vF.jsxs)(NF.I, {
```

#### 49. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L369-L370` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L369-L370) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L369-L370)

```diff
-               ek((0, Uk.h)(mk), (kk => {
-                 null !== kk && nk((0, Uk.v)(ck, mk, "reject", kk))
+               JF((0, eF.e)(LF), (FF => {
+                 null !== FF && CF((0, eF.x)(UF, LF, "reject", FF))
```

#### 50. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L373) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L373)

```diff
-             children: [(0, lk.jsx)(Jk.c, {
+             children: [(0, vF.jsx)(uF.b, {
```

#### 51. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L382) · [Before (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L382)

```diff
-       return !mk || Qk || Gk && !kk.disabledByDeveloper ? Gk && (0, gk.e)(kk, !1) ? "owner" : null : "developer"
+       return !LF || EF || yF && !FF.disabledByDeveloper ? yF && (0, bF.d)(FF, !1) ? "owner" : null : "developer"
```

#### 52. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L393) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L393)

```diff
-       } = (0, jk.b)(), {
+       } = (0, rF.e)(), {
```

#### 53. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L399)

```diff
-       return null === Gk ? null : (0, lk.jsx)(Mk.b, {
+       return null === yF ? null : (0, vF.jsx)(AF.e, {
```

#### 54. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L404-L405` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L404-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L404-L405) · [Before (L404-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L404-L405)

```diff
-           Jk((0, Uk.m)(mk), (kk => {
-             kk && Hk((0, Uk.w)(hk, mk, !1))
+           uF((0, eF.l)(LF), (FF => {
+             FF && pF((0, eF.A)(VF, LF, !1))
```

#### 55. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L419)

```diff
-       } = (0, Hk.F)(), {
+       } = (0, pF.H)(), {
```

#### 56. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L421) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L421)

```diff
-       } = (0, jk.b)(), {
+       } = (0, rF.e)(), {
```

#### 57. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L427) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L427)

```diff
-       return (0, lk.jsxs)(Zk.V, {
+       return (0, vF.jsxs)(NF.M, {
```

#### 58. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L435) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L435)

```diff
-         children: [(0, lk.jsx)(Jk.c, {
+         children: [(0, vF.jsx)(uF.b, {
```

#### 59. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L448) · [Before (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L448)

```diff
-       } = (0, Hk.F)();
+       } = (0, pF.H)();
```

#### 60. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L451) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L451)

```diff
-         ck = "membership" === mk.kind ? hk : "creatorMonetise:rowSales";
+         UF = "membership" === LF.kind ? VF : "creatorMonetise:rowSales";
```

#### 61. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L473) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L473)

```diff
-       } = (0, Hk.F)(), Sk = function(kk, mk) {
+       } = (0, pF.H)(), kF = function(FF, LF) {
```

#### 62. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L485) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L485)

```diff
-               null !== hk && kk(hk), null !== ck && (0, Uk.e)(ck)
+               null !== VF && FF(VF), null !== UF && (0, eF.b)(UF)
```

#### 63. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L494-L495)

```diff
-       }(qk, Ck), uk = null !== (mk = Gk.live) && void 0 !== mk ? mk : Gk.draft;
-       return (0, lk.jsxs)(dk.c, {
+       }(MF, wF), PF = null !== (LF = yF.live) && void 0 !== LF ? LF : yF.draft;
+       return (0, vF.jsxs)(HF.d, {
```

#### 64. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L500) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L500)

```diff
-           CreatorProductRowReviewing: Mk && (0, xk.e)(Gk)
+           CreatorProductRowReviewing: AF && (0, ZF.h)(yF)
```

#### 65. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L504) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L504)

```diff
-           children: [null !== uk && (0, lk.jsx)(nk.d, {
+           children: [null !== PF && (0, vF.jsx)(CF.e, {
```

#### 66. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L515) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L515)

```diff
-             }), null !== uk && (0, lk.jsx)(ek.f, {
+             }), null !== PF && (0, vF.jsx)(JF.g, {
```

#### 67. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L518) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L518)

```diff
-             }), (0, lk.jsx)(Xk.d, {
+             }), (0, vF.jsx)(GF.b, {
```

#### 68. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L528)

```diff
-             children: [(0, xk.d)(Gk) && (0, lk.jsx)(ik, {
+             children: [(0, ZF.e)(yF) && (0, vF.jsx)(gF, {
```

#### 69. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L531) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L531)

```diff
-             }), (0, lk.jsxs)(Zk.ab, {
+             }), (0, vF.jsxs)(NF.R, {
```

#### 70. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L535) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L535)

```diff
-               children: [(0, lk.jsx)(Jk.c, {
+               children: [(0, vF.jsx)(uF.b, {
```

#### 71. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L540) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L540)

```diff
-         }), (0, lk.jsx)(Xk.h, {
+         }), (0, vF.jsx)(GF.d, {
```

#### 72. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L550) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L550)

```diff
-   9933: (kk, mk, Gk) => {
+   9875: (FF, LF, yF) => {
```

#### 73. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L552-L553` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L552-L553) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L552-L553)

```diff
-       b: () => jk,
-       e: () => Mk
+       e: () => rF,
+       g: () => AF
```

#### 74. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L555-L561` → after: `L555-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L555-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L555-L561) · [Before (L555-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L555-L561)

```diff
-     var Qk = Gk(1424),
-       hk = Gk(1762),
-       ck = Gk(1913),
-       xk = Gk(1355),
-       Hk = Gk(9939),
-       Jk = Gk(9913),
-       dk = Gk(1322);
+     var EF = yF(1469),
+       VF = yF(1798),
+       UF = yF(1936),
+       ZF = yF(1374),
+       pF = yF(9884),
+       uF = yF(9851),
+       HF = yF(1343);
```

#### 75. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L571) · [Before (L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L571)

```diff
-       } = (0, Qk.F)(), {
+       } = (0, EF.H)(), {
```

#### 76. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L573) · [Before (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L573)

```diff
-       } = (0, xk.b)();
+       } = (0, ZF.e)();
```

#### 77. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L577) · [Before (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L577)

```diff
-           hk((0, Hk.w)(Zk, mk, !0))
+           VF((0, pF.A)(NF, LF, !0))
```

#### 78. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L593)

```diff
-       } = (0, Qk.F)(), {
+       } = (0, EF.H)(), {
```

#### 79. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L595-L596` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L595-L596) · [Before (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L595-L596)

```diff
-       } = (0, xk.b)();
-       return (0, Jk.w)(mk, hk) ? (0, dk.jsxs)("div", {
+       } = (0, ZF.e)();
+       return (0, uF.p)(LF, VF) ? (0, HF.jsxs)("div", {
```

#### 80. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L598) · [Before (L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L598)

```diff
-         children: ["approved" === mk.status && (0, dk.jsx)(ck.V, {
+         children: ["approved" === LF.status && (0, HF.jsx)(UF.M, {
```

#### 81. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L603)

```diff
-         }), (0, Jk.e)(mk, hk) && (0, dk.jsx)(Zk, {
+         }), (0, uF.d)(LF, VF) && (0, HF.jsx)(NF, {
```

#### 82. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L607)

```diff
-         }), hk && (0, Jk.y)(mk) && (0, dk.jsx)(ck.V, {
+         }), VF && (0, uF.r)(LF) && (0, HF.jsx)(UF.M, {
```

#### 83. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L611)

```diff
-             Mk((0, Hk.w)(ek, mk, !1))
+             AF((0, pF.A)(JF, LF, !1))
```

#### 84. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L628) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L628)

```diff
-       } = (0, xk.b)(), {
+       } = (0, ZF.e)(), {
```

#### 85. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L632-L633) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L632-L633)

```diff
-       } = (0, Hk.r)(mk, !1);
-       return (0, dk.jsx)(hk.i, {
+       } = (0, pF.t)(LF, !1);
+       return (0, HF.jsx)(VF.h, {
```

#### 86. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L642) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L642)

```diff
-             ck((0, Hk.w)(Zk, mk, !1))
+             UF((0, pF.A)(NF, LF, !1))
```

#### 87. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L654) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L654)

```diff
-   9957: (kk, mk, Gk) => {
+   9903: (FF, LF, yF) => {
```

#### 88. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L657-L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L658) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L657-L658)

```diff
-       h: () => jk,
-       k: () => Mk
+       h: () => AF
```

#### 89. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L660) · [Before (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L660)

```diff
-     var Qk = Gk(1291),
+     var EF = yF(1302),
```

#### 90. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L662-L666` → after: `L662-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L662-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L662-L666) · [Before (L662-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L662-L666)

```diff
-       ck = Gk(1424),
-       xk = Gk(9913),
-       Hk = Gk(9954),
-       Jk = Gk(9703),
-       dk = Gk(1322);
+       UF = yF(1469),
+       ZF = yF(9851),
+       pF = yF(9901),
+       uF = yF(9642),
+       HF = yF(1343);
```

#### 91. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L675) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L675)

```diff
-       } = (0, ck.F)();
+       } = (0, UF.H)();
```

#### 92. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L678-L680` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L678-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L678-L680) · [Before (L678-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L678-L680)

```diff
-         children: (0, xk.l)(mk, Gk).map((kk => (0, dk.jsx)("span", {
-           className: hk()("CreatorProductBadge", `CreatorProductBadge_${kk}`),
-           children: Qk(`creatorMonetise:badge_${kk}`)
+         children: (0, ZF.i)(LF, yF).map((FF => (0, HF.jsx)("span", {
+           className: VF()("CreatorProductBadge", `CreatorProductBadge_${FF}`),
+           children: EF(`creatorMonetise:badge_${FF}`)
```

#### 93. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L691)

```diff
-       } = (0, ck.F)();
+       } = (0, UF.H)();
```

#### 94. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L707-L709` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L707-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L707-L709) · [Before (L707-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L707-L709)

```diff
-       } = (0, ck.F)(), hk = function(kk) {
-         return "approved" === kk.status ? null !== kk.draft ? null : (0, xk.s)(kk) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, xk.C)(kk) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === kk.status ? "creatorMonetis … [truncated]
-       }(mk), Mk = (0, xk.C)(mk);
+       } = (0, UF.H)(), VF = function(FF) {
+         return "approved" === FF.status ? null !== FF.draft ? null : (0, ZF.l)(FF) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, ZF.u)(FF) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === FF.status ? "creatorMonetis … [truncated]
+       }(LF), AF = (0, ZF.u)(LF);
```

#### 95. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L724)

```diff
-           }), (0, dk.jsx)(Hk.f, {
+           }), (0, HF.jsx)(pF.g, {
```

#### 96. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L734) · [Before (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L734)

```diff
-   9703: (kk, mk, Gk) => {
+   9642: (FF, LF, yF) => {
```

#### 97. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L738-L741` → after: `L738-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L738-L741) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L738-L741)

```diff
-     Gk(9701);
-     var Qk = Gk(1424),
-       hk = Gk(2222),
-       ck = Gk(1322);
+     yF(9635);
+     var EF = yF(1469),
+       VF = yF(2303),
+       UF = yF(1343);
```

#### 98. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L750) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L750)

```diff
-       } = (0, Qk.F)(), [Hk, Jk] = (0, hk.b)(Gk, mk, "email");
+       } = (0, EF.H)(), [pF, uF] = (0, VF.d)(yF, LF, "email");
```

#### 99. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L754) · [Before (L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L754)

```diff
-           href: `mailto:${xk}`,
+           href: `mailto:${ZF}`,
```

#### 100. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L760) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L760)

```diff
-   9939: (kk, mk, Gk) => {
+   9884: (FF, LF, yF) => {
```

#### 101. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L765` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L766) · [Before (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L765)

```diff
-       m: () => nk,
+       l: () => CF,
```

#### 102. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L767-L769` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L768-L769) · [Before (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L767-L769)

```diff
-       r: () => Mk,
-       v: () => Zk,
-       w: () => Hk
+       t: () => AF,
+       x: () => NF
```

#### 103. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L771-L773` → after: `L771-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L771-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L771-L773) · [Before (L771-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L771-L773)

```diff
-     var Qk = Gk(1757),
-       hk = Gk(9729),
-       ck = Gk(9708);
+     var EF = yF(1789),
+       VF = yF(9657),
+       UF = yF(9648);
```

#### 104. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L784) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L784)

```diff
-           problemKey: (0, hk.o)(kk)
+           problemKey: (0, VF.i)(FF)
```

#### 105. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L787)

```diff
-         return console.error(`Failed to ${kk} a creator product`, Qk), {
+         return console.error(`Failed to ${FF} a creator product`, EF), {
```

#### 106. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L794) · [Before (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L794)

```diff
-       return await xk("turn on or off", mk, (() => (0, ck.h)(kk, {
+       return await ZF("turn on or off", LF, (() => (0, UF.l)(FF, {
```

#### 107. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L802) · [Before (L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L802)

```diff
-       return await xk("delete", mk, (() => (0, ck.b)(kk, {
+       return await ZF("delete", LF, (() => (0, UF.e)(FF, {
```

#### 108. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L816) · [Before (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L816)

```diff
-             name: null !== (mk = null === (Gk = kk.draft) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : kk.sku
+             name: null !== (LF = null === (yF = FF.draft) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : FF.sku
```

#### 109. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L825)

```diff
-       return await xk(Gk, mk, (() => (0, ck.g)(kk, {
+       return await ZF(yF, LF, (() => (0, UF.k)(FF, {
```

#### 110. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L841)

```diff
-             name: null !== (mk = null === (Gk = kk.draft) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== mk ? mk : kk.sku
+             name: null !== (LF = null === (yF = FF.draft) || void 0 === yF ? void 0 : yF.name) && void 0 !== LF ? LF : FF.sku
```

#### 111. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L858) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L858)

```diff
-         subtitle: `creatorMonetise:${mk?"stopLineDev":"stopLine"}_${kk.kind}`,
+         subtitle: `creatorMonetise:${LF?"stopLineDev":"stopLine"}_${FF.kind}`,
```

#### 112. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L861) · [Before (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L861)

```diff
-             name: null !== (Gk = null === (Qk = kk.live) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : kk.sku
+             name: null !== (yF = null === (EF = FF.live) || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : FF.sku
```

#### 113. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L879) · [Before (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L879)

```diff
-   9729: (kk, mk, Gk) => {
+   9657: (FF, LF, yF) => {
```

#### 114. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L881-L882` → after: `L881-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L881-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L881-L884) · [Before (L881-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L881-L882)

```diff
-       d: () => Mk,
-       g: () => Hk,
+       c: () => AF,
+       e: () => pF,
+       f: () => eF,
+       h: () => GF,
```

#### 115. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L884-L886` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L886-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L886-L888) · [Before (L884-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L884-L886)

```diff
-       l: () => Xk,
-       o: () => pk,
-       r: () => dk,
+       m: () => HF,
+       p: () => CF,
+       q: () => MF,
```

#### 116. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L891) · [Before (L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L891)

```diff
-       x: () => Zk
+       y: () => NF
```

#### 117. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L893-L896` → after: `L893-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L893-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L893-L896) · [Before (L893-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L893-L896)

```diff
-     var Qk = Gk(9720),
-       hk = Gk(9736),
-       ck = Gk(9732),
-       xk = Gk(9913);
+     var EF = yF(9652),
+       VF = yF(9670),
+       UF = yF(9666),
+       ZF = yF(9851);
```

#### 118. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L898-L905` → after: `L898-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L898-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L898-L905) · [Before (L898-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L898-L905)

```diff
-         nameMax: Qk.p,
-         descriptionMax: Qk.f,
-         productMin: Qk.t.product.min.toLocaleString(),
-         productMax: Qk.t.product.max.toLocaleString(),
-         membershipMin: Qk.t.membership.min,
-         membershipMax: Qk.t.membership.max,
-         skusMax: Qk.l,
-         pendingMax: Qk.g
+         nameMax: EF.v,
+         descriptionMax: EF.k,
+         productMin: EF.x.product.min.toLocaleString(),
+         productMax: EF.x.product.max.toLocaleString(),
+         membershipMin: EF.x.membership.min,
+         membershipMax: EF.x.membership.max,
+         skusMax: EF.s,
+         pendingMax: EF.l
```

#### 119. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L914) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L914)

```diff
-       return null !== (Gk = (0, ck.q)(mk)) && void 0 !== Gk ? Gk : Jk[kk]
+       return null !== (yF = (0, UF.l)(LF)) && void 0 !== yF ? yF : uF[FF]
```

#### 120. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L923) · [Before (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L923)

```diff
-         price: String(Qk.t[kk].min)
+         price: String(EF.x[FF].min)
```

#### 121. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L929) · [Before (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L929)

```diff
-       return null !== (mk = kk.draft) && void 0 !== mk ? mk : kk.live
+       return null !== (LF = FF.draft) && void 0 !== LF ? LF : FF.live
```

#### 122. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L947) · [Before (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L947)

```diff
-       return kk.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, Qk.v).replace(/_+$/, "")
+       return FF.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, EF.A).replace(/_+$/, "")
```

#### 123. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L966) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L966)

```diff
-       null !== Gk && ((0, Qk.y)(mk.sku) ? Gk.some((kk => kk.sku === mk.sku)) && (ck.sku = "creatorMonetise:skuTaken") : ck.sku = "" === mk.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       null !== yF && ((0, EF.B)(LF.sku) ? yF.some((FF => FF.sku === LF.sku)) && (UF.sku = "creatorMonetise:skuTaken") : UF.sku = "" === LF.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
```

#### 124. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L968` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L968) · [Before (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L968)

```diff
-       "" === xk ? ck.name = "creatorMonetise:nameMissing" : xk.length > Qk.p && (ck.name = "creatorMonetise:nameTooLong"), mk.description.trim().length > Qk.f && (ck.description = "creatorMonetise:descriptionTooLong");
+       "" === ZF ? UF.name = "creatorMonetise:nameMissing" : ZF.length > EF.v && (UF.name = "creatorMonetise:nameTooLong"), LF.description.trim().length > EF.k && (UF.description = "creatorMonetise:descriptionTooLong");
```

#### 125. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L972-L973` → after: `L972-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L972-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L972-L973) · [Before (L972-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L972-L973)

```diff
-       } = Qk.t[kk], dk = ek(mk.price);
-       return dk >= Hk && dk <= Jk || (ck.price = `creatorMonetise:priceRange_${kk}`), (0, hk.k)(mk.icon) || (ck.icon = "creatorMonetise:iconMissing"), ck
+       } = EF.x[FF], HF = JF(LF.price);
+       return HF >= pF && HF <= uF || (UF.price = `creatorMonetise:priceRange_${FF}`), (0, VF.q)(LF.icon) || (UF.icon = "creatorMonetise:iconMissing"), UF
```

#### 126. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L978) · [Before (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L978)

```diff
-       return null !== Gk && 0 === (0, xk.i)(Gk, mk).length
+       return null !== yF && 0 === (0, ZF.e)(yF, LF).length
```

#### 127. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L990` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L990) · [Before (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L990)

```diff
-           return `creatorMonetise:limit_${kk.limit}`;
+           return `creatorMonetise:limit_${FF.limit}`;
```

#### 128. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1007` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1007) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1007)

```diff
-             field: kk.problem, key: `creatorMonetise:invalid_${kk.problem}`
+             field: FF.problem, key: `creatorMonetise:invalid_${FF.problem}`
```

#### 129. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1027) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1027)

```diff
-   9715: (kk, mk, Gk) => {
+   9650: (FF, LF, yF) => {
```

#### 130. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1029-L1030` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1029-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1029-L1030) · [Before (L1029-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1029-L1030)

```diff
-       d: () => ck,
-       f: () => hk
+       c: () => UF,
+       d: () => VF
```

#### 131. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1032)

```diff
-     var Qk = Gk(9720);
+     var EF = yF(9652);
```

#### 132. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1035) · [Before (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1035)

```diff
-       return kk.some((kk => kk.sku === mk.sku)) ? kk.map((kk => kk.sku === mk.sku ? mk : kk)) : [...kk, mk]
+       return FF.some((FF => FF.sku === LF.sku)) ? FF.map((FF => FF.sku === LF.sku ? LF : FF)) : [...FF, LF]
```

#### 133. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1039) · [Before (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1039)

```diff
-       return kk.reduce(((kk, mk) => kk + mk.products.filter(Qk.e).length), 0)
+       return FF.reduce(((FF, LF) => FF + LF.products.filter(EF.h).length), 0)
```

#### 134. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1042) · [Before (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1042)

```diff
-   9732: (kk, mk, Gk) => {
+   9666: (FF, LF, yF) => {
```

#### 135. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1044-L1045` → after: `L1044-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1044-L1046) · [Before (L1044-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1044-L1045)

```diff
-       c: () => Zk,
-       g: () => Xk,
+       e: () => NF,
+       h: () => GF,
+       j: () => pF,
```

#### 136. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1047-L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1048) · [Before (L1047-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1047-L1048)

```diff
-       m: () => Jk,
-       q: () => gk
+       l: () => bF
```

#### 137. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1050-L1052` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1050-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1050-L1052) · [Before (L1050-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1050-L1052)

```diff
-     var Qk = Gk(9736),
-       hk = Gk(9740),
-       ck = Gk(9586);
+     var EF = yF(9670),
+       VF = yF(9676),
+       UF = yF(9517);
```

#### 138. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1078) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1078)

```diff
-         const mk = "items" === kk ? (0, Qk.c)() : hk.e;
+         const LF = "items" === FF ? (0, EF.d)() : VF.e;
```

#### 139. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1084) · [Before (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1084)

```diff
-       const Gk = dk((0, Qk.c)(), mk),
+       const yF = HF((0, EF.d)(), LF),
```

#### 140. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1115) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1115)

```diff
-         items: nk((0, Qk.c)()),
+         items: CF((0, EF.d)()),
```

#### 141. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1125` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1125) · [Before (L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1125)

```diff
-           for (const kk of new Set([(0, ck.n)(xk), xk])) {
+           for (const FF of new Set([(0, UF.m)(ZF), ZF])) {
```

#### 142. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1138` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1138) · [Before (L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1138)

```diff
-       return null !== (mk = null !== (Gk = Uk(ck, Qk)) && void 0 !== Gk ? Gk : Uk(ck, hk)) && void 0 !== mk ? mk : null
+       return null !== (LF = null !== (yF = eF(UF, EF)) && void 0 !== yF ? yF : eF(UF, VF)) && void 0 !== LF ? LF : null
```

#### 143. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1141) · [Before (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1141)

```diff
-   9913: (kk, mk, Gk) => {
+   9851: (FF, LF, yF) => {
```

#### 144. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1143-L1144` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1143) · [Before (L1143-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1143-L1144)

```diff
-       C: () => Jk,
-       D: () => nk,
+       d: () => HF,
```

#### 145. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1149-L1152` → after: `L1149-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1149-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1149-L1152) · [Before (L1149-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1149-L1152)

```diff
-       s: () => ck,
-       w: () => Zk,
-       y: () => Hk,
-       z: () => xk
+       r: () => pF,
+       t: () => ZF,
+       u: () => uF,
+       y: () => CF
```

#### 146. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1154` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1154) · [Before (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1154)

```diff
-     var Qk = Gk(9720);
+     var EF = yF(9652);
```

#### 147. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1186` → after: `L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1186) · [Before (L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1186)

```diff
-       return (0, Qk.e)(kk) || Zk(kk, !0)
+       return (0, EF.h)(FF) || NF(FF, !0)
```

#### 148. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1199-L1200` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1199-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1199-L1200) · [Before (L1199-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1199-L1200)

```diff
-           ck = (0, Qk.e)(kk) ? 0 : 1,
-           Hk = (0, Qk.e)(mk) ? 0 : 1;
+           UF = (0, EF.h)(FF) ? 0 : 1,
+           pF = (0, EF.h)(LF) ? 0 : 1;
```

#### 149. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1215` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1215) · [Before (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1215)

```diff
-   9708: (kk, mk, Gk) => {
+   9648: (FF, LF, yF) => {
```

#### 150. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1224-L1225` → after: `L1222-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1222-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1222-L1225) · [Before (L1224-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1224-L1225)

```diff
-       o: () => ek,
-       s: () => nk
+       q: () => GF,
+       r: () => eF,
+       v: () => JF,
+       w: () => CF
```

#### 151. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1227-L1231` → after: `L1227-L1231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1227-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1227-L1231) · [Before (L1227-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1227-L1231)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1958),
-       ck = Gk(1355),
-       xk = Gk(9507),
-       Hk = Gk(9715);
+     var EF = yF(70),
+       VF = yF(1984),
+       UF = yF(1374),
+       ZF = yF(9448),
+       pF = yF(9650);
```

#### 152. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1250) · [Before (L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1250)

```diff
-       if ("ok" !== Gk.outcome) throw new Error(`Creator product review queue answered ${Gk.outcome}`);
+       if ("ok" !== yF.outcome) throw new Error(`Creator product review queue answered ${yF.outcome}`);
```

#### 153. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1261-L1262` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1261-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1261-L1262) · [Before (L1261-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1261-L1262)

```diff
-       } = (0, ck.b)();
-       return (0, xk.g)((async () => {
+       } = (0, UF.e)();
+       return (0, ZF.d)((async () => {
```

#### 154. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1268)

```diff
-         if ("ok" !== Gk.outcome) throw new Error(`Creator sales summary answered ${Gk.outcome}`);
+         if ("ok" !== yF.outcome) throw new Error(`Creator sales summary answered ${yF.outcome}`);
```

#### 155. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1277-L1278)

```diff
-       } = (0, ck.b)();
-       return (0, xk.g)((async () => {
+       } = (0, UF.e)();
+       return (0, ZF.d)((async () => {
```

#### 156. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1284` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1284) · [Before (L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1284)

```diff
-         if ("ok" !== mk.outcome) throw new Error(`Creator payout progress answered ${mk.outcome}`);
+         if ("ok" !== LF.outcome) throw new Error(`Creator payout progress answered ${LF.outcome}`);
```

#### 157. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1293) · [Before (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1293)

```diff
-       } = (0, ck.b)(), [Jk, dk] = (0, xk.k)((async () => await async function(kk, mk) {
+       } = (0, UF.e)(), [uF, HF] = (0, ZF.f)((async () => await async function(FF, LF) {
```

#### 158. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1299) · [Before (L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1299)

```diff
-         if ("ok" !== Gk.outcome) throw new Error(`Creator products answered ${Gk.outcome}`);
+         if ("ok" !== yF.outcome) throw new Error(`Creator products answered ${yF.outcome}`);
```

#### 159. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1313) · [Before (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1313)

```diff
-             products: (0, Hk.f)(mk.products, kk)
+             products: (0, pF.d)(LF.products, FF)
```

#### 160. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1332) · [Before (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1332)

```diff
-       } = (0, ck.b)(), [dk, Zk] = (0, xk.k)((async () => await async function(kk, mk) {
+       } = (0, UF.e)(), [HF, NF] = (0, ZF.f)((async () => await async function(FF, LF) {
```

#### 161. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1338) · [Before (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1338)

```diff
-         if ("ok" !== Gk.outcome) throw new Error(`Creator product games answered ${Gk.outcome}`);
+         if ("ok" !== yF.outcome) throw new Error(`Creator product games answered ${yF.outcome}`);
```

#### 162. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1344) · [Before (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1344)

```diff
-           Zk((mk => mk.map((mk => mk.schematicId !== kk.schematicId ? mk : {
+           NF((LF => LF.map((LF => LF.schematicId !== FF.schematicId ? LF : {
```

#### 163. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1346) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1346)

```diff
-             products: (0, Hk.f)(mk.products, kk)
+             products: (0, pF.d)(LF.products, FF)
```

#### 164. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1352` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1352) · [Before (L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1352)

```diff
-   9920: (kk, mk, Gk) => {
+   9854: (FF, LF, yF) => {
```

#### 165. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1354-L1356` → after: `L1354-L1356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1354-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1354-L1356) · [Before (L1354-L1356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1354-L1356)

```diff
-       c: () => xk,
-       d: () => ck,
-       h: () => Hk
+       b: () => ZF,
+       f: () => UF,
+       i: () => pF
```

#### 166. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1358-L1359` → after: `L1358-L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1358-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1358-L1359) · [Before (L1358-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1358-L1359)

```diff
-     var Qk = Gk(1266),
-       hk = Gk(2005);
+     var EF = yF(1275),
+       VF = yF(2038);
```

#### 167. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1366` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1366) · [Before (L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1366)

```diff
-       return `${hk.u.monetise}/${encodeURIComponent(kk)}`
+       return `${VF.r.monetise}/${encodeURIComponent(FF)}`
```

#### 168. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1370` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1370) · [Before (L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1370)

```diff
-   7810: (kk, mk, Gk) => {
+   7780: (FF, LF, yF) => {
```

#### 169. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1372` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1372) · [Before (L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1372)

```diff
-       e: () => ck
+       d: () => UF
```

#### 170. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1374) · [Before (L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1374)

```diff
-     var Qk = Gk(68);
+     var EF = yF(70);
```

#### 171. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1381` → after: `L1381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1381) · [Before (L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1381)

```diff
-         return hk ??= Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(39), Gk.e(176)]).then((() => Gk(43021))), hk.then((Gk => {
+         return VF ??= Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(39), yF.e(176)]).then((() => yF(43122))), VF.then((yF => {
```

#### 172. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1391)

```diff
-   9745: (kk, mk, Gk) => {
+   9684: (FF, LF, yF) => {
```

#### 173. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1403` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1403) · [Before (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1403)

```diff
-       b: () => ck,
+       e: () => UF,
```

#### 174. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1432) · [Before (L1432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1432)

```diff
-   9903: (kk, mk, Gk) => {
+   9838: (FF, LF, yF) => {
```

#### 175. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1434) · [Before (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1434)

```diff
-       b: () => Qk
+       e: () => EF
```

#### 176. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1596)

```diff
-   9736: (kk, mk, Gk) => {
+   9670: (FF, LF, yF) => {
```

#### 177. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1598) · [Before (L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1598)

```diff
-       c: () => Uk,
+       d: () => eF,
```

#### 178. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1602` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1601-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1601-L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1602)

```diff
-       k: () => Mk
+       m: () => rF,
+       q: () => AF
```

#### 179. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1604-L1607` → after: `L1604-L1607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1604-L1607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1604-L1607) · [Before (L1604-L1607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1604-L1607)

```diff
-     var Qk = Gk(9740),
-       hk = Gk(9752),
-       ck = Gk(9745),
-       xk = Gk(151);
+     var EF = yF(9676),
+       VF = yF(9686),
+       UF = yF(9684),
+       ZF = yF(144);
```

#### 180. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1614` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1614) · [Before (L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1614)

```diff
-       return !Hk.has(kk) && !Jk.test(kk) && (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.name) === kk
+       return !pF.has(FF) && !uF.test(FF) && (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.name) === FF
```

#### 181. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1632` → after: `L1632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1632) · [Before (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1632)

```diff
-       return Xk ??= Object.keys(hk.f).filter(Zk).sort(((kk, mk) => Number(void 0 === hk.f[kk].type) - Number(void 0 === hk.f[mk].type))), Xk
+       return GF ??= Object.keys(VF.g).filter(NF).sort(((FF, LF) => Number(void 0 === VF.g[FF].type) - Number(void 0 === VF.g[LF].type))), GF
```

#### 182. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1637)

```diff
-       return ("GrayscaleArmour" === (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.type) || Object.hasOwn(ck.b, kk)) && null !== (Gk = (0, ck.f)(kk)) && void 0 !== Gk ? Gk : null
+       return ("GrayscaleArmour" === (null === (LF = (0, ZF.b)(VF.g, FF)) || void 0 === LF ? void 0 : LF.type) || Object.hasOwn(UF.e, FF)) && null !== (yF = (0, UF.f)(FF)) && void 0 !== yF ? yF : null
```

#### 183. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1640) · [Before (L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1640)

```diff
-   9720: (kk, mk, Gk) => {
+   9652: (FF, LF, yF) => {
```

#### 184. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1642` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1642-L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1642-L1643) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1642)

```diff
-       d: () => nk,
+       A: () => EF,
+       B: () => UF,
```

#### 185. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1649) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1649)

```diff
-       t: () => Jk,
+       s: () => NF,
```

#### 186. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1651` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1651) · [Before (L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1651)

```diff
-       y: () => ck
+       x: () => uF
```

#### 187. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1654` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1654) · [Before (L1654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1654)

```diff
-       hk = new RegExp(`^[a-z0-9_]{1,${Qk}}$`);
+       VF = new RegExp(`^[a-z0-9_]{1,${EF}}$`);
```

#### 188. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1686` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1686) · [Before (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1686)

```diff
-   9740: (kk, mk, Gk) => {
+   9676: (FF, LF, yF) => {
```

#### 189. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1694) · [Before (L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1694)

```diff
-   9886: (kk, mk, Gk) => {
+   9810: (FF, LF, yF) => {
```

#### 190. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1697` → after: `L1697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1697) · [Before (L1697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1697)

```diff
-       d: () => ck
+       e: () => UF
```

#### 191. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1699) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1699)

```diff
-     var Qk = Gk(9799);
+     var EF = yF(9733);
```

#### 192. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1701) · [Before (L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1701)

```diff
-       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 193. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1703` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/123.js#L1703) · [Before (L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/123.js#L1703)

```diff
-   9701: () => {}
+   9635: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (1243 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   54886: (kk, mk, Gk) => {
+   54927: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L9)

```diff
-       k: () => dk,
+       j: () => HF,
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L11-L12) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L11-L12)

```diff
-       p: () => Zk,
-       s: () => Hk
+       n: () => NF,
+       r: () => pF
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L14-L16) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L14-L16)

```diff
-     var Qk = Gk(68),
-       hk = Gk(54845),
-       ck = Gk(54863);
+     var EF = yF(70),
+       VF = yF(54888),
+       UF = yF(54900);
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L44-L45) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L44-L45)

```diff
-       const Gk = (0, ck.I)(kk.resetsAt, mk);
-       return null === Gk ? "" : ` ${Gk}.`
+       const yF = (0, UF.H)(FF.resetsAt, LF);
+       return null === yF ? "" : ` ${yF}.`
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L55)

```diff
-           return `Bot.xd unlocks in ${(0,ck.e)((null!==(mk=kk.availableFrom)&&void 0!==mk?mk:Gk)-Gk)}.`;
+           return `Bot.xd unlocks in ${(0,UF.d)((null!==(LF=FF.availableFrom)&&void 0!==LF?LF:yF)-yF)}.`;
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L57)

```diff
-           return `You've used this week's Bot.xd usage.${Jk(kk,Gk)}`;
+           return `You've used this week's Bot.xd usage.${uF(FF,yF)}`;
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L71)

```diff
-           return (null !== (mk = kk.availableFrom) && void 0 !== mk ? mk : 0) > Gk;
+           return (null !== (LF = FF.availableFrom) && void 0 !== LF ? LF : 0) > yF;
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Jk(kk,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${uF(FF,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L90-L91` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L90-L91) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L90-L91)

```diff
-       const Qk = null === kk ? "" : null !== (mk = dk(kk)) && void 0 !== mk ? mk : "ok" === kk.availability ? (0, ck.s)(kk) : "";
-       return null !== (Gk = Mk(kk)) && void 0 !== Gk ? Gk : `Bloxd's own AI. ${Qk}`.trim()
+       const EF = null === FF ? "" : null !== (LF = HF(FF)) && void 0 !== LF ? LF : "ok" === FF.availability ? (0, UF.u)(FF) : "";
+       return null !== (yF = AF(FF)) && void 0 !== yF ? yF : `Bloxd's own AI. ${EF}`.trim()
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L94)

```diff
-   54832: (kk, mk, Gk) => {
+   54877: (FF, LF, yF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L97)

```diff
-       g: () => gk,
+       f: () => bF,
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L101-L104` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L101-L104) · [Before (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L101-L104)

```diff
-       o: () => pk,
-       p: () => Rk,
-       t: () => Uk,
-       x: () => ek,
+       q: () => QF,
+       r: () => aF,
+       u: () => eF,
+       y: () => JF,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L107-L109` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L107-L109) · [Before (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L107-L109)

```diff
-     Gk(1450);
-     var Qk = Gk(54800);
-     Gk(54841);
+     yF(1494);
+     var EF = yF(54841);
+     yF(54883);
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L123)

```diff
-         this.fullUntil.set(kk, Math.max(null !== (mk = this.fullUntil.get(kk)) && void 0 !== mk ? mk : 0, Gk + Math.max(Qk, hk)))
+         this.fullUntil.set(FF, Math.max(null !== (LF = this.fullUntil.get(FF)) && void 0 !== LF ? LF : 0, yF + Math.max(EF, VF)))
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L133-L134)

```diff
-           ck = Qk.length < 2 ? Gk : Qk[Qk.length - 2] + hk;
-         return Math.max(ck, null !== (mk = this.fullUntil.get(kk)) && void 0 !== mk ? mk : 0, Gk)
+           UF = EF.length < 2 ? yF : EF[EF.length - 2] + VF;
+         return Math.max(UF, null !== (LF = this.fullUntil.get(FF)) && void 0 !== LF ? LF : 0, yF)
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L145)

```diff
-         return (null !== (Gk = this.calls.get(kk)) && void 0 !== Gk ? Gk : []).filter((kk => mk - kk < hk))
+         return (null !== (yF = this.calls.get(FF)) && void 0 !== yF ? yF : []).filter((FF => LF - FF < VF))
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L161) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L161)

```diff
-       const Gk = null !== (mk = xk(kk, "retry-after")) && void 0 !== mk ? mk : xk(kk, "ratelimit-reset");
+       const yF = null !== (LF = ZF(FF, "retry-after")) && void 0 !== LF ? LF : ZF(FF, "ratelimit-reset");
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L166) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L166)

```diff
-       return `${function(kk){var mk;if("string"===typeof kk)return kk;if(429!==kk.status)return`http-${kk.status}`;if(ck(null!==(mk=Hk(kk))&&void 0!==mk?mk:0))return"yearly-limit";const Gk=xk(kk,"retry-after");return null===Gk?"busy":`busy-ra${Gk}`}(mk)}__${kk.replace(/[^A-Za-z0- … [truncated]
+       return `${function(FF){var LF;if("string"===typeof FF)return FF;if(429!==FF.status)return`http-${FF.status}`;if(UF(null!==(LF=pF(FF))&&void 0!==LF?LF:0))return"yearly-limit";const yF=ZF(FF,"retry-after");return null===yF?"busy":`busy-ra${yF}`}(LF)}__${FF.replace(/[^A-Za-z0- … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L178)

```diff
-           Qk("ai_helper_failed", `World Code AI: ${kk} failed`, Gk)
+           EF("ai_helper_failed", `World Code AI: ${FF} failed`, yF)
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L183-L184` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L183-L184) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L183-L184)

```diff
-     }((() => Gk.e(301).then((() => Gk(41403)))));
-     var dk = Gk(54736);
+     }((() => yF.e(301).then((() => yF(41551)))));
+     var HF = yF(54780);
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L187-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L187-L188) · [Before (L187-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L187-L188)

```diff
-     var Mk = Gk(54794),
-       nk = Gk(54817);
+     var AF = yF(54835),
+       CF = yF(54867);
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L193)

```diff
-         format: null !== (mk = kk.callFormat) && void 0 !== mk ? mk : "simple",
+         format: null !== (LF = FF.callFormat) && void 0 !== LF ? LF : "simple",
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L199)

```diff
-         super(`World Code AI ${kk}`), this.reason = kk, this.why = mk
+         super(`World Code AI ${FF}`), this.reason = FF, this.why = LF
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L223)

```diff
-       const Hk = kk[null !== (Gk = mk.index) && void 0 !== Gk ? Gk : 0] ??= {
+       const pF = FF[null !== (yF = LF.index) && void 0 !== yF ? yF : 0] ??= {
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L227)

```diff
-       Hk.name += null !== (Qk = null === (hk = mk.function) || void 0 === hk ? void 0 : hk.name) && void 0 !== Qk ? Qk : "", Hk.args += null !== (ck = null === (xk = mk.function) || void 0 === xk ? void 0 : xk.arguments) && void 0 !== ck ? ck : ""
+       pF.name += null !== (EF = null === (VF = LF.function) || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : "", pF.args += null !== (UF = null === (ZF = LF.function) || void 0 === ZF ? void 0 : ZF.arguments) && void 0 !== UF ? UF : ""
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L241-L242) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L241-L242)

```diff
-         const mk = (0, Mk.j)(kk.name, kk.args);
-         return null === mk ? [] : [(0, nk.i)((0, Qk.c)(hk), mk.name, mk.args)]
+         const LF = (0, AF.i)(FF.name, FF.args);
+         return null === LF ? [] : [(0, CF.l)((0, EF.c)(VF), LF.name, LF.args)]
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L245)

```diff
-       return 0 !== xk.length || 0 !== (0, Mk.m)(kk, hk).length || kk.includes("```") || (xk.push(...ck ? [] : (0, Mk.d)(mk, hk, dk.B)), Hk = xk.length > 0), {
+       return 0 !== ZF.length || 0 !== (0, AF.j)(FF, VF).length || FF.includes("```") || (ZF.push(...UF ? [] : (0, AF.d)(LF, VF, HF.q)), pF = ZF.length > 0), {
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L303)

```diff
-       }(Hk)) && void 0 !== Jk ? Jk : Hk);
+       }(pF)) && void 0 !== uF ? uF : pF);
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L305) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L305)

```diff
-       const dk = qk(Hk, Gk, Qk, null !== (ck = kk.callFormat) && void 0 !== ck ? ck : "simple", hk);
+       const HF = MF(pF, yF, EF, null !== (UF = FF.callFormat) && void 0 !== UF ? UF : "simple", VF);
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L320)

```diff
-   54841: (kk, mk, Gk) => {
+   54883: (FF, LF, yF) => {
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L322)

```diff
-       c: () => Zk
+       b: () => NF
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L324-L325) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L324-L325)

```diff
-     var Qk = Gk(54854),
-       hk = Gk(54845);
+     var EF = yF(54891),
+       VF = yF(54888);
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L327) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L327)

```diff
-       xk = Qk.d;
+       ZF = EF.b;
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L356)

```diff
-   54845: (kk, mk, Gk) => {
+   54888: (FF, LF, yF) => {
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L361) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L361)

```diff
-     var Qk = Gk(27);
+     var EF = yF(22);
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L369) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L369)

```diff
-       }] = await Promise.all([Promise.resolve().then((() => Gk(1439))), Promise.resolve().then((() => Gk(1362))), Promise.resolve().then((() => Gk(2579)))]), Hk = xk.latest("connectedGame").websocketUrl;
+       }] = await Promise.all([Promise.resolve().then((() => yF(1484))), Promise.resolve().then((() => yF(1379))), Promise.resolve().then((() => yF(2639)))]), pF = ZF.latest("connectedGame").websocketUrl;
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L371)

```diff
-       const Jk = `${hk.getHttpUrlFromWebSocketUrl(Hk)}${kk}`;
+       const uF = `${VF.getHttpUrlFromWebSocketUrl(pF)}${FF}`;
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L380)

```diff
-         this.path = kk, this.botName = mk, this.onStatus = Gk, this.pending = null, Qk.l.subscribe("userContextUpdated", (kk => {
+         this.path = FF, this.botName = LF, this.onStatus = yF, this.pending = null, EF.j.subscribe("userContextUpdated", (FF => {
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L399)

```diff
-   54863: (kk, mk, Gk) => {
+   54900: (FF, LF, yF) => {
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L401) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L401)

```diff
-       A: () => Tk,
+       C: () => cF,
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L405-L406` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L405) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L405-L406)

```diff
-       J: () => Ck,
-       K: () => uk,
+       M: () => PF,
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L408-L410` → after: `L407-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L407-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L407-L411) · [Before (L408-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L408-L410)

```diff
-       Q: () => gk,
-       b: () => ek,
-       e: () => wk,
+       P: () => bF,
+       c: () => JF,
+       d: () => DF,
+       g: () => CF,
+       h: () => KF,
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L412-L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L413) · [Before (L412-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L412-L413)

```diff
-       k: () => Yk,
-       l: () => Kk,
+       m: () => fF,
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L415-L417` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L415-L416) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L415-L417)

```diff
-       o: () => vk,
-       p: () => Sk,
-       s: () => Dk,
+       q: () => kF,
+       u: () => nF,
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L419` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L418-L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L419)

```diff
-       x: () => Jk
+       w: () => uF,
+       z: () => tF
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L421-L425` → after: `L421-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L421-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L421-L425) · [Before (L421-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L421-L425)

```diff
-     var Qk = Gk(68),
-       hk = Gk(450),
-       ck = Gk(54868),
-       xk = Gk(5182),
-       Hk = Gk(54845);
+     var EF = yF(70),
+       VF = yF(439),
+       UF = yF(54909),
+       ZF = yF(5124),
+       pF = yF(54888);
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L449)

```diff
-       return dk[null !== kk && void 0 !== kk ? kk : "ovh"]
+       return HF[null !== FF && void 0 !== FF ? FF : "ovh"]
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L491-L492` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L491-L492) · [Before (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L491-L492)

```diff
-         }, ck.q.subscribe((() => {
-           null !== ck.q.getState().selected && this.state.picked && this.update({
+         }, UF.n.subscribe((() => {
+           null !== UF.n.getState().selected && this.state.picked && this.update({
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L502) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L502)

```diff
-         ck.q.select(null), this.update({
+         UF.n.select(null), this.update({
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L573) · [Before (L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L573)

```diff
-           return kk.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(kk,mk){const Gk=Math.ceil((kk-mk)/36e5);if(Gk<=24)return Gk<=1?"within the hour":`in ${Gk} hours`;return`in ${wk(kk-mk)}`}(kk.resetsAt,mk)}.` : lk;
+           return FF.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(FF,LF){const yF=Math.ceil((FF-LF)/36e5);if(yF<=24)return yF<=1?"within the hour":`in ${yF} hours`;return`in ${DF(FF-LF)}`}(FF.resetsAt,LF)}.` : vF;
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L589) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L589)

```diff
-       return (!1 !== Qk || !0 === hk) && (null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.usagePointsPerGem) && void 0 !== Gk ? Gk : 0) > 0
+       return (!1 !== EF || !0 === VF) && (null !== (yF = null === FF || void 0 === FF ? void 0 : FF.usagePointsPerGem) && void 0 !== yF ? yF : 0) > 0
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L613) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L613)

```diff
-       return null !== mk && void 0 !== mk ? mk : `Bloxd's better AI. ${kk.status?Dk(kk.status):""}`.trim()
+       return null !== LF && void 0 !== LF ? LF : `Bloxd's better AI. ${FF.status?nF(FF.status):""}`.trim()
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L634)

```diff
-       return `Usage left: ${uk(kk)}`
+       return `Usage left: ${PF(FF)}`
```

#### 55. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L638) · [Before (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L638)

```diff
-       return kk <= mk ? null : `Limit resets in ${(0,xk.e)(Math.ceil((kk-mk)/6e4))}`
+       return FF <= LF ? null : `Limit resets in ${(0,ZF.d)(Math.ceil((FF-LF)/6e4))}`
```

#### 56. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L642-L643` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L642-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L642-L643) · [Before (L642-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L642-L643)

```diff
-       const mk = Math.max(1, Math.ceil(kk / hk.h));
-       return 1 === mk ? "1 day" : `${mk} days`
+       const LF = Math.max(1, Math.ceil(FF / VF.e));
+       return 1 === LF ? "1 day" : `${LF} days`
```

#### 57. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L664) · [Before (L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L664)

```diff
-       return Gk ? `${Gk} Bot.xd is answering instead.` : "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
+       return yF ? `${yF} Bot.xd is answering instead.` : "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
```

#### 58. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L667) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L667)

```diff
-   54771: (kk, mk, Gk) => {
+   54809: (FF, LF, yF) => {
```

#### 59. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L671-L674` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/28c52102035dfb251d75ea8c4b86d68ef61120b7...build/bloxd.io/txy4so.c1788b14#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/124.js#L672-L673) · [Before (L671-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/28c52102035dfb251d75ea8c4b86d68ef61120b7/bundles/bloxd.io/chunks/js/124.js#L671-L674)

```diff
-       e: () => nk,
-       f: () => Hk,
-       g: () => jk,
-       i: () => lk,
+       d: () => CF,
+       h: () => pF,
```
