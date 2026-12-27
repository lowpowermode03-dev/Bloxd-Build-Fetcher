# Changed — Bundle Modifications Report (Part 041 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `41 / 123` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (356 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 122. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4392) · [Before (L4392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4392)

```diff
-           if (Nt = this._entryFingerprint(Bt, kt), Nt === St.fingerprint) return St.gC = !1, "skipped"
+           if (GZ = this._entryFingerprint(QZ, aZ), GZ === sZ.fingerprint) return sZ.WU = !1, "skipped"
```

#### 123. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4396` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4396) · [Before (L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4396)

```diff
-         return tt._set(rt, Bt, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (St.gC = !1, kt !== YD && (St.persisted = !0), OB(Nt) || (St.fingerprint = Nt), this._splitStorageEligible && (St.storageValue = xL._get(rt)), "written") : (this._config.d … [truncated]
+         return ZZ._set(fZ, QZ, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sZ.WU = !1, aZ !== CN && (sZ.persisted = !0), WQ(GZ) || (sZ.fingerprint = GZ), this._splitStorageEligible && (sZ.storageValue = uy._get(fZ)), "written") : (this._config.d … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4402` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4402) · [Before (L4402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4402)

```diff
-         if (this._markAllCrossTabFeatureFlagChangesPending(), OB(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.NBt._remove(this._name, !1), this.NBt._remove(this._name, !0), !tt && this._ownsSplitStorage)
+         if (this._markAllCrossTabFeatureFlagChangesPending(), WQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.PfZ._remove(this._name, !1), this.PfZ._remove(this._name, !0), !ZZ && this._ownsSplitStorage)
```

#### 125. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4441) · [Before (L4441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4441)

```diff
-         return Bt && this.register(rt), this._campaign_params_url = tt, Bt ? rt : void 0
+         return QZ && this.register(fZ), this._campaign_params_url = ZZ, QZ ? fZ : void 0
```

#### 126. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4480` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4480) · [Before (L4480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4480)

```diff
-               Bt[`$initial_${iB(rt)}`] = tt
+               QZ[`$initial_${qQ(fZ)}`] = ZZ
```

#### 127. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4507) · [Before (L4507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4507)

```diff
-         const Dt = Nt || gt ? this._buildStorage(tt) : this.NBt;
+         const NZ = GZ || pZ ? this._buildStorage(ZZ) : this.PfZ;
```

#### 128. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4516-L4517` → after: `L4516-L4517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4516-L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4516-L4517) · [Before (L4516-L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4516-L4517)

```diff
-             this.clear(), this.NBt = Dt, this._splitStorage = dt, this.props = tt, this.save()
-           } else gt && (this.NBt = Dt, Lt || (delete this._slotState[YD], this._writeNow()))
+             this.clear(), this.PfZ = NZ, this._splitStorage = gZ, this.props = ZZ, this.save()
+           } else pZ && (this.PfZ = NZ, yZ || (delete this._slotState[CN], this._writeNow()))
```

#### 129. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4573) · [Before (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4573)

```diff
-         Bt && (this._slotWriteState(Bt).gC = !0)
+         QZ && (this._slotWriteState(QZ).WU = !0)
```

#### 130. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4619` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4619) · [Before (L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4619)

```diff
-               CD.info(`${tt||"events"} is quota limited.`), this.serverLimits[tt] = (new Date).getTime() + 6e4
+               VN.info(`${ZZ||"events"} is quota limited.`), this.serverLimits[ZZ] = (new Date).getTime() + 6e4
```

#### 131. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4622` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4622) · [Before (L4622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4622)

```diff
-             return void CD.warn(`could not rate limit - continuing. Error: "${null==tt?void 0:tt.message}"`, {
+             return void VN.warn(`could not rate limit - continuing. Error: "${null==ZZ?void 0:ZZ.message}"`, {
```

#### 132. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4642` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4642) · [Before (L4642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4642)

```diff
-         } = this, gt = (new Date).getTime(), Lt = null !== (rt = null === (Bt = this.instance.persistence) || void 0 === Bt ? void 0 : Bt.get_property("$capture_rate_limit")) && void 0 !== rt ? rt : {
+         } = this, pZ = (new Date).getTime(), yZ = null !== (fZ = null === (QZ = this.instance.persistence) || void 0 === QZ ? void 0 : QZ.get_property("$capture_rate_limit")) && void 0 !== fZ ? fZ : {
```

#### 133. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4663) · [Before (L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4663)

```diff
-         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == rB ? void 0 : rB.pathname)) return `${null!==(tt=rB.origin)&&void 0!==tt?tt:""}${rB.pathname}`
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == QQ ? void 0 : QQ.pathname)) return `${null!==(ZZ=QQ.origin)&&void 0!==ZZ?ZZ:""}${QQ.pathname}`
```

#### 134. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4670` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4670) · [Before (L4670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4670)

```diff
-         } = this, Nt = this._triggeringPage(), gt = this._isPropertyAllowed("$session_id") ? null === (rt = (Bt = this.instance).get_session_id) || void 0 === rt ? void 0 : rt.call(Bt) : void 0, Lt = [`${tt} event(s) dropped since the last warning`, Nt ? `triggered on ${Nt}` : vo … [truncated]
+         } = this, GZ = this._triggeringPage(), pZ = this._isPropertyAllowed("$session_id") ? null === (fZ = (QZ = this.instance).get_session_id) || void 0 === fZ ? void 0 : fZ.call(QZ) : void 0, yZ = [`${ZZ} event(s) dropped since the last warning`, GZ ? `triggered on ${GZ}` : vo … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4672` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4672) · [Before (L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4672)

```diff
-           $$client_ingestion_warning_message: `posthog-js client rate limited: ${Lt}. Config is set to ${St} events per second and ${kt} events burst limit.`
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${yZ}. Config is set to ${sZ} events per second and ${aZ} events burst limit.`
```

#### 136. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4784` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4784) · [Before (L4784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4784)

```diff
-         var kt = new(tt instanceof AD ? AD : tt instanceof qD ? qD : JD)(Bt - rt);
+         var aZ = new(ZZ instanceof TN ? TN : ZZ instanceof RN ? RN : FN)(QZ - fZ);
```

#### 137. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4937) · [Before (L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4937)

```diff
-         return `${St}${gt?`?${gt}`:""}${kt?`#${kt}`:""}`
+         return `${sZ}${pZ?`?${pZ}`:""}${aZ?`#${aZ}`:""}`
```

#### 138. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4944-L4946` → after: `L4944-L4946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4944-L4946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4944-L4946) · [Before (L4944-L4946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4944-L4946)

```diff
-           const [kt, St] = tt.split("="), Nt = Bt && null !== (rt = gt[kt]) && void 0 !== rt ? rt : St;
-           return delete gt[kt], `${kt}=${Nt}`
-         }))) && void 0 !== kt ? kt : [], Yt = function(tt) {
+           const [aZ, sZ] = ZZ.split("="), GZ = QZ && null !== (fZ = pZ[aZ]) && void 0 !== fZ ? fZ : sZ;
+           return delete pZ[aZ], `${aZ}=${GZ}`
+         }))) && void 0 !== aZ ? aZ : [], rZ = function(ZZ) {
```

#### 139. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4953` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L4953) · [Before (L4953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L4953)

```diff
-         return Yt && Lt.push(Yt), Lt.length > 0 ? `${St}?${Lt.join("&")}` : St
+         return rZ && yZ.push(rZ), yZ.length > 0 ? `${sZ}?${yZ.join("&")}` : sZ
```

#### 140. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5068` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5068) · [Before (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5068)

```diff
-             Bt = (tt => "data=" + encodeURIComponent("string" == typeof tt ? tt : TY(tt)))(tt);
+             QZ = (ZZ => "data=" + encodeURIComponent("string" == typeof ZZ ? ZZ : Yr(ZZ)))(ZZ);
```

#### 141. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5154) · [Before (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5154)

```diff
-               return tt > 0 ? tt : void 0
+               return ZZ > 0 ? ZZ : void 0
```

#### 142. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5179` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5179) · [Before (L5179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5179)

```diff
-         } = null != St ? St : {};
+         } = null != sZ ? sZ : {};
```

#### 143. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5206` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5206) · [Before (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5206)

```diff
-         } = null != kt ? kt : {}, Lt = new Headers;
+         } = null != aZ ? aZ : {}, yZ = new Headers;
```

#### 144. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5219) · [Before (L5219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5219)

```diff
-                 rt.abort(xS("AbortError", "PostHog request timed out" + ((Bt = tt.timeout) ? ` after ${Bt}ms` : "")))
+                 fZ.abort(Is("AbortError", "PostHog request timed out" + ((QZ = ZZ.timeout) ? ` after ${QZ}ms` : "")))
```

#### 145. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5247) · [Before (L5247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5247)

```diff
-             kt = null != gt ? gt : OB(Nt) ? 0 : void 0;
+             aZ = null != pZ ? pZ : WQ(GZ) ? 0 : void 0;
```

#### 146. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5278) · [Before (L5278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5278)

```diff
-           } = null != kt ? kt : {};
+           } = null != aZ ? aZ : {};
```

#### 147. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5280) · [Before (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5280)

```diff
-           const Lt = Nt instanceof Blob ? Nt : new Blob([Nt], {
+           const yZ = GZ instanceof Blob ? GZ : new Blob([GZ], {
```

#### 148. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5285` → after: `L5285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5285) · [Before (L5285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5285)

```diff
-           if (XB(Yt) && Yt.length > 1 && (null != gt ? gt : 0) > 16384) {
+           if (JQ(rZ) && rZ.length > 1 && (null != pZ ? pZ : 0) > 16384) {
```

#### 149. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5287` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5287) · [Before (L5287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5287)

```diff
-               Bt = rt => XB(tt.data) ? rt : XS(XS({}, tt.data), {}, {
+               QZ = fZ => JQ(ZZ.data) ? fZ : ns(ns({}, ZZ.data), {}, {
```

#### 150. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5296` → after: `L5296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5296) · [Before (L5296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5296)

```diff
-           Tg.warn(`Beacon of ~${null!=gt?gt:0} bytes was rejected by the browser, falling back to ${BB?"fetch":"XHR"}`), BB ? Cd(XS(XS({}, tt), {}, {
+           Yp.warn(`Beacon of ~${null!=pZ?pZ:0} bytes was rejected by the browser, falling back to ${aQ?"fetch":"XHR"}`), aQ ? Ug(ns(ns({}, ZZ), {}, {
```

#### 151. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5332` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5332) · [Before (L5332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5332)

```diff
-       })) : (rt.transport = rt.transport || tt.config.api_transport, rt.headers = XS(XS({}, tt.config.request_headers), rt.headers), rt.compression = "best-available" === rt.compression ? null !== (kt = tt.compression) && void 0 !== kt ? kt : rt.compressionFallback : rt.compressi … [truncated]
+       })) : (fZ.transport = fZ.transport || ZZ.config.api_transport, fZ.headers = ns(ns({}, ZZ.config.request_headers), fZ.headers), fZ.compression = "best-available" === fZ.compression ? null !== (aZ = ZZ.compression) && void 0 !== aZ ? aZ : fZ.compressionFallback : fZ.compressi … [truncated]
```

#### 152. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5335` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5335) · [Before (L5335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5335)

```diff
-           callback: null != rt ? rt : rt => {
+           callback: null != fZ ? fZ : fZ => {
```

#### 153. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5341` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5341) · [Before (L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5341)

```diff
-         const gt = null !== (Bt = Nt.transport) && void 0 !== Bt ? Bt : "fetch";
+         const pZ = null !== (QZ = GZ.transport) && void 0 !== QZ ? QZ : "fetch";
```

#### 154. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5344` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5344) · [Before (L5344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5344)

```diff
-           const kt = (XB(tt) ? tt : [tt]).map((tt => XS(XS({}, tt), tt.timestamp instanceof Date && !isNaN(tt.timestamp.getTime()) ? {
+           const aZ = (JQ(ZZ) ? ZZ : [ZZ]).map((ZZ => ns(ns({}, ZZ), ZZ.timestamp instanceof Date && !isNaN(ZZ.timestamp.getTime()) ? {
```

#### 155. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5349) · [Before (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5349)

```diff
-             api_key: null !== (rt = null == St || null === (Bt = St.properties) || void 0 === Bt ? void 0 : Bt.token) && void 0 !== rt ? rt : null == St ? void 0 : St.token,
+             api_key: null !== (fZ = null == sZ || null === (QZ = sZ.properties) || void 0 === QZ ? void 0 : QZ.token) && void 0 !== fZ ? fZ : null == sZ ? void 0 : sZ.token,
```

#### 156. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5365) · [Before (L5365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5365)

```diff
-           }(Lt, (tt => tt.transport === gt))) || void 0 === St ? void 0 : St.method) && void 0 !== kt ? kt : Lt[0].method;
+           }(yZ, (ZZ => ZZ.transport === pZ))) || void 0 === sZ ? void 0 : sZ.method) && void 0 !== aZ ? aZ : yZ[0].method;
```

#### 157. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5445) · [Before (L5445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5445)

```diff
-             Nt = ((St ? St.batchKey : null) || St.url) + (St.batchGroup ? `:${St.batchGroup}` : "");
+             GZ = ((sZ ? sZ.batchKey : null) || sZ.url) + (sZ.batchGroup ? `:${sZ.batchGroup}` : "");
```

#### 158. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5490) · [Before (L5490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5490)

```diff
-               if ((0 === tt.statusCode ? 3 : 10) > (null != Bt ? Bt : 0)) return void this._enqueue(XS({
+               if ((0 === ZZ.statusCode ? 3 : 10) > (null != QZ ? QZ : 0)) return void this._enqueue(ns({
```

#### 159. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5493) · [Before (L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5493)

```diff
-               0 === tt.statusCode && Tg.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Bt?Bt:0} retries.`)
+               0 === ZZ.statusCode && Yp.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=QZ?QZ:0} retries.`)
```

#### 160. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5507) · [Before (L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5507)

```diff
-             }(Bt), null != rt ? rt : 0),
+             }(QZ), null != fZ ? fZ : 0),
```

#### 161. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5513) · [Before (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5513)

```diff
-           let Nt = `Enqueued failed request for retry in ${kt}`;
+           let GZ = `Enqueued failed request for retry in ${aZ}`;
```

#### 162. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5558` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5558) · [Before (L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5558)

```diff
-             this._context.lastScrollY = Math.ceil(Nt), this._context.maxScrollY = Math.max(Nt, null !== (tt = this._context.maxScrollY) && void 0 !== tt ? tt : 0), this._context.maxScrollHeight = Math.max(gt, null !== (rt = this._context.maxScrollHeight) && void 0 !== rt ? rt : 0 … [truncated]
+             this._context.lastScrollY = Math.ceil(GZ), this._context.maxScrollY = Math.max(GZ, null !== (ZZ = this._context.maxScrollY) && void 0 !== ZZ ? ZZ : 0), this._context.maxScrollHeight = Math.max(pZ, null !== (fZ = this._context.maxScrollHeight) && void 0 !== fZ ? fZ : 0 … [truncated]
```

#### 163. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5617` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5617) · [Before (L5617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5617)

```diff
-               [Xr]: Bt
+               [of]: QZ
```

#### 164. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5622) · [Before (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5622)

```diff
-           return this._persistence.props[Xr]
+           return this._persistence.props[of]
```

#### 165. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5640` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5640) · [Before (L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5640)

```diff
-             "$current_url" === Bt && (Bt = "url"), tt[`$session_entry_${iB(Bt)}`] = rt
+             "$current_url" === QZ && (QZ = "url"), ZZ[`$session_entry_${qQ(QZ)}`] = fZ
```

#### 166. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5675) · [Before (L5675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5675)

```diff
-           tt && !rt ? this._windowId = tt : jL._remove(this._window_id_storage_key), jL._set(this._primary_window_exists_storage_key, !0)
+           ZZ && !fZ ? this._windowId = ZZ : My._remove(this._window_id_storage_key), My._set(this._primary_window_exists_storage_key, !0)
```

#### 167. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5720` → after: `L5720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5720) · [Before (L5720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5720)

```diff
-           [Et]: [this._sessionActivityTimestamp, null !== (tt = this._sessionId) && void 0 !== tt ? tt : null, this._sessionStartTimestamp]
+           [jZ]: [this._sessionActivityTimestamp, null !== (ZZ = this._sessionId) && void 0 !== ZZ ? ZZ : null, this._sessionStartTimestamp]
```

#### 168. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5724` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5724) · [Before (L5724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5724)

```diff
-         const [tt] = this._getSessionId(), rt = yB(tt) ? tt : 0, Bt = yB(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         const [ZZ] = this._getSessionId(), fZ = dQ(ZZ) ? ZZ : 0, QZ = dQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
```

#### 169. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5788` → after: `L5788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5788) · [Before (L5788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5788)

```diff
-           Mt = nt ? Ut : yB(Yt) && Math.abs(kt - Yt) > Gd;
+           vZ = CZ ? KZ : dQ(rZ) && Math.abs(aZ - rZ) > Bg;
```

#### 170. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5813-L5814` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5813-L5814) · [Before (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5813-L5814)

```diff
-         const Xt = yB(dt) && tt && !Mt ? dt : kt,
-           Qt = yB(Yt) ? Yt : (new Date).getTime();
+         const nZ = dQ(gZ) && ZZ && !vZ ? gZ : aZ,
+           JZ = dQ(rZ) ? rZ : (new Date).getTime();
```

#### 171. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5826` → after: `L5826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5826) · [Before (L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5826)

```diff
-           changeReason: it ? wt : void 0,
+           changeReason: uZ ? cZ : void 0,
```

#### 172. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5858) · [Before (L5858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5858)

```diff
-           return jB(Bt) && Bt.length > 0 ? Bt : void 0
+           return SQ(QZ) && QZ.length > 0 ? QZ : void 0
```

#### 173. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5866-L5867` → after: `L5866-L5867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5866-L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5866-L5867) · [Before (L5866-L5867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5866-L5867)

```diff
-       let Bt = `$survey_${rt}/${tt.id}`;
-       return tt.current_iteration && tt.current_iteration > 0 && (Bt = `$survey_${rt}/${tt.id}/${tt.current_iteration}`), Bt
+       let QZ = `$survey_${fZ}/${ZZ.id}`;
+       return ZZ.current_iteration && ZZ.current_iteration > 0 && (QZ = `$survey_${fZ}/${ZZ.id}/${ZZ.current_iteration}`), QZ
```

#### 174. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5943) · [Before (L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5943)

```diff
-         return rt || (rt = this.apiHost.replace(`.${Dx}`, ".posthog.com")), "https://app.posthog.com" === rt ? "https://us.posthog.com" : rt
+         return fZ || (fZ = this.apiHost.replace(`.${II}`, ".posthog.com")), "https://app.posthog.com" === fZ ? "https://us.posthog.com" : fZ
```

#### 175. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5987` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5987) · [Before (L5987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5987)

```diff
-         if (rt && (rt = "/" === rt[0] ? rt : `/${rt}`), "ui" === tt) return this._prepareEndpoint(tt, rt, this.uiHost + rt);
+         if (fZ && (fZ = "/" === fZ[0] ? fZ : `/${fZ}`), "ui" === ZZ) return this._prepareEndpoint(ZZ, fZ, this.uiHost + fZ);
```

#### 176. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5991) · [Before (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5991)

```diff
-           if (Bt) return this._prepareEndpoint(tt, rt, `${Bt}${rt}`)
+           if (QZ) return this._prepareEndpoint(ZZ, fZ, `${QZ}${fZ}`)
```

#### 177. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5997` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5997) · [Before (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5997)

```diff
-             return this._prepareEndpoint(tt, rt, `https://${this.region}-assets.${Bt}`);
+             return this._prepareEndpoint(ZZ, fZ, `https://${this.region}-assets.${QZ}`);
```

#### 178. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5999` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L5999) · [Before (L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L5999)

```diff
-             return this._prepareEndpoint(tt, rt, `https://${this.region}.${Bt}`)
+             return this._prepareEndpoint(ZZ, fZ, `https://${this.region}.${QZ}`)
```

#### 179. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6006` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6006) · [Before (L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6006)

```diff
-           const rt = (tt => ((tt, rt) => `seenSurvey_${function(tt){return tt.current_iteration&&tt.current_iteration>0?`${tt.id}_${tt.current_iteration}`:tt.id}(rt)}`)(0, tt))(tt);
+           const fZ = (ZZ => ((ZZ, fZ) => `seenSurvey_${function(ZZ){return ZZ.current_iteration&&ZZ.current_iteration>0?`${ZZ.id}_${ZZ.current_iteration}`:ZZ.id}(fZ)}`)(0, ZZ))(ZZ);
```

#### 180. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6037) · [Before (L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6037)

```diff
-         for (const [St, Nt] of Object.entries(null !== (tt = this._instance.config.integrations) && void 0 !== tt ? tt : {})) {
+         for (const [sZ, GZ] of Object.entries(null !== (ZZ = this._instance.config.integrations) && void 0 !== ZZ ? ZZ : {})) {
```

#### 181. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6107` → after: `L6107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6107) · [Before (L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6107)

```diff
-           return null !== (tt = this.instance.get_property("$device_id")) && void 0 !== tt ? tt : this.distinctId
+           return null !== (ZZ = this.instance.get_property("$device_id")) && void 0 !== ZZ ? ZZ : this.distinctId
```

#### 182. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6111` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6111) · [Before (L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6111)

```diff
-           return "string" == typeof tt ? tt : void 0
+           return "string" == typeof ZZ ? ZZ : void 0
```

#### 183. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6121) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6121)

```diff
-           return null !== (tt = null === (rt = this.instance.persistence) || void 0 === rt ? void 0 : rt.get_initial_props()) && void 0 !== tt ? tt : {}
+           return null !== (ZZ = null === (fZ = this.instance.persistence) || void 0 === fZ ? void 0 : fZ.get_initial_props()) && void 0 !== ZZ ? ZZ : {}
```

#### 184. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6131-L6134` → after: `L6131-L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6131-L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6131-L6134) · [Before (L6131-L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6131-L6134)

```diff
-               sessionId: null !== (rt = null == Nt ? void 0 : Nt.sessionId) && void 0 !== rt ? rt : "",
-               windowId: null !== (Bt = null == Nt ? void 0 : Nt.windowId) && void 0 !== Bt ? Bt : "",
-               sessionStartTimestamp: null !== (kt = null == Nt ? void 0 : Nt.sessionStartTimestamp) && void 0 !== kt ? kt : 0,
-               lastActivityTimestamp: null !== (St = null == Nt ? void 0 : Nt.lastActivityTimestamp) && void 0 !== St ? St : 0
+               sessionId: null !== (fZ = null == GZ ? void 0 : GZ.sessionId) && void 0 !== fZ ? fZ : "",
+               windowId: null !== (QZ = null == GZ ? void 0 : GZ.windowId) && void 0 !== QZ ? QZ : "",
+               sessionStartTimestamp: null !== (aZ = null == GZ ? void 0 : GZ.sessionStartTimestamp) && void 0 !== aZ ? aZ : 0,
+               lastActivityTimestamp: null !== (sZ = null == GZ ? void 0 : GZ.lastActivityTimestamp) && void 0 !== sZ ? sZ : 0
```

#### 185. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6157` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6157) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6157)

```diff
-             case Qx:
+             case bI:
```

#### 186. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6161` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6161) · [Before (L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6161)

```diff
-             case wx:
+             case AI:
```

#### 187. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6164` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6164) · [Before (L6164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6164)

```diff
-             case hx:
+             case WI:
```

#### 188. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6167` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6167) · [Before (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6167)

```diff
-             case Xx:
+             case cI:
```

#### 189. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6188` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6188) · [Before (L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6188)

```diff
-             const St = null !== (kt = Bt.target) && void 0 !== kt ? kt : "api",
+             const sZ = null !== (aZ = QZ.target) && void 0 !== aZ ? aZ : "api",
```

#### 190. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6251` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6251) · [Before (L6251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6251)

```diff
-           defaults: null != tt ? tt : "unset",
+           defaults: null != ZZ ? ZZ : "unset",
```

#### 191. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6385` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6385) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6385)

```diff
-           tt ? (rt = `persistence is set to '${this.config.persistence}'`, Bt = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", kt = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID t … [truncated]
+           ZZ ? (fZ = `persistence is set to '${this.config.persistence}'`, QZ = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", aZ = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID t … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6420) · [Before (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6420)

```diff
-           const Bt = null !== (rt = tt.__defaultExtensionClasses) && void 0 !== rt ? rt : {};
+           const QZ = null !== (fZ = ZZ.__defaultExtensionClasses) && void 0 !== fZ ? fZ : {};
```

#### 193. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6434` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6434) · [Before (L6434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6434)

```diff
-           }, this.on("eventCaptured", (tt => Tg.info(`send "${null==tt?void 0:tt.event}"`, tt)))
+           }, this.on("eventCaptured", (ZZ => Yp.info(`send "${null==ZZ?void 0:ZZ.event}"`, ZZ)))
```

#### 194. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6439` → after: `L6439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6439) · [Before (L6439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6439)

```diff
-             const Nt = null !== (St = Px[kt]) && void 0 !== St ? St : new tt;
+             const GZ = null !== (sZ = eI[aZ]) && void 0 !== sZ ? sZ : new ZZ;
```

#### 195. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6451` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6451) · [Before (L6451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6451)

```diff
-           if (this.__loaded) return Lt !== (null === (Yt = this.config) || void 0 === Yt ? void 0 : Yt.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           if (this.__loaded) return yZ !== (null === (rZ = this.config) || void 0 === rZ ? void 0 : rZ.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6499-L6500` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6499-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6499-L6500) · [Before (L6499-L6500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6499-L6500)

```diff
-                 kt = rt.bootstrap.isIdentifiedID ? Bt : tt;
-               this.persistence.set_property(Zr, rt.bootstrap.isIdentifiedID ? zr : qr), this.register({
+                 aZ = fZ.bootstrap.isIdentifiedID ? QZ : ZZ;
+               this.persistence.set_property(hf, fZ.bootstrap.isIdentifiedID ? Ff : Of), this.register({
```

#### 197. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6540` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6540) · [Before (L6540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6540)

```diff
-               Tg.error(`Failed to set up extension "${tt.name}"`, Bt);
+               Yp.error(`Failed to set up extension "${ZZ.name}"`, QZ);
```

#### 198. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6545` → after: `L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6545) · [Before (L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6545)

```diff
-                 Tg.error(`Failed to dispose extension "${tt.name}"`, rt)
+                 Yp.error(`Failed to dispose extension "${ZZ.name}"`, fZ)
```

#### 199. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6552` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6552) · [Before (L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6552)

```diff
-           const Nt = null !== (rt = null === (Bt = this.config.__extensionClasses) || void 0 === Bt ? void 0 : Bt.featureFlags) && void 0 !== rt ? rt : null === (kt = tt.__defaultExtensionClasses) || void 0 === kt ? void 0 : kt.featureFlags;
+           const GZ = null !== (fZ = null === (QZ = this.config.__extensionClasses) || void 0 === QZ ? void 0 : QZ.featureFlags) && void 0 !== fZ ? fZ : null === (aZ = ZZ.__defaultExtensionClasses) || void 0 === aZ ? void 0 : aZ.featureFlags;
```

#### 200. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6588` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6588) · [Before (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6588)

```diff
-           kt.exceptions && this._extensions.push(this.exceptions = null !== (Nt = this.exceptions) && void 0 !== Nt ? Nt : new kt.exceptions(this)), kt.historyAutocapture && this._extensions.push(this.historyAutocapture = new kt.historyAutocapture(this)), kt.tracingHeaders && thi … [truncated]
+           aZ.exceptions && this._extensions.push(this.exceptions = null !== (GZ = this.exceptions) && void 0 !== GZ ? GZ : new aZ.exceptions(this)), aZ.historyAutocapture && this._extensions.push(this.historyAutocapture = new aZ.historyAutocapture(this)), aZ.tracingHeaders && thi … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6590) · [Before (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6590)

```diff
-           })), kt.autocapture && this._enrollExtension(this.autocapture = new kt.autocapture(this), St), kt.surveys && this._enrollExtension(this.surveys = null !== (gt = this.surveys) && void 0 !== gt ? gt : new kt.surveys(this), St), kt.logs && this._enrollExtension(this.logs = … [truncated]
+           })), aZ.autocapture && this._enrollExtension(this.autocapture = new aZ.autocapture(this), sZ), aZ.surveys && this._enrollExtension(this.surveys = null !== (pZ = this.surveys) && void 0 !== pZ ? pZ : new aZ.surveys(this), sZ), aZ.logs && this._enrollExtension(this.logs = … [truncated]
```

#### 202. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6621` → after: `L6621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6621) · [Before (L6621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6621)

```diff
-           }), this.config.__preview_deferred_init_extensions && Tg.info(`PostHog extensions initialized (${Bt}ms)`)
+           }), this.config.__preview_deferred_init_extensions && Yp.info(`PostHog extensions initialized (${QZ}ms)`)
```

#### 203. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6648` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6648) · [Before (L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6648)

```diff
-             ("string" == typeof rt ? tt === rt : rt.test(tt)) && this.setInternalOrTestUser()
+             ("string" == typeof fZ ? ZZ === fZ : fZ.test(ZZ)) && this.setInternalOrTestUser()
```

#### 204. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6781` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6781) · [Before (L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6781)

```diff
-           return jB(rt) && tt.pattern.test(rt) ? rt : void 0
+           return SQ(fZ) && ZZ.pattern.test(fZ) ? fZ : void 0
```

#### 205. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6790) · [Before (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6790)

```diff
-           const gt = jB(tt) && Vx.test(tt) ? tt : void 0,
+           const pZ = SQ(ZZ) && kI.test(ZZ) ? ZZ : void 0,
```

#### 206. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6801` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6801) · [Before (L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6801)

```diff
-           } : this._storeMetaIdentifier(St, `fb.1.${Date.now()}.${gt}`, Nt) : Nt ? {
+           } : this._storeMetaIdentifier(sZ, `fb.1.${Date.now()}.${pZ}`, GZ) : GZ ? {
```

#### 207. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6925` → after: `L6925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6925) · [Before (L6925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6925)

```diff
-               [`${aD}/${tt}`]: (new Date).toISOString()
+               [`${UN}/${ZZ}`]: (new Date).toISOString()
```

#### 208. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6941` → after: `L6941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6941) · [Before (L6941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6941)

```diff
-             const gt = null !== (kt = null === (St = xt.$set) || void 0 === St ? void 0 : St[rt.property]) && void 0 !== kt ? kt : wB(null === (Nt = xt.properties) || void 0 === Nt ? void 0 : Nt.$set) ? xt.properties.$set[rt.property] : void 0;
+             const pZ = null !== (aZ = null === (sZ = IZ.$set) || void 0 === sZ ? void 0 : sZ[fZ.property]) && void 0 !== aZ ? aZ : bQ(null === (GZ = IZ.properties) || void 0 === GZ ? void 0 : GZ.$set) ? IZ.properties.$set[fZ.property] : void 0;
```

#### 209. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6945) · [Before (L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6945)

```diff
-           const jt = null !== (kt = null == Bt ? void 0 : Bt._url) && void 0 !== kt ? kt : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+           const WZ = null !== (aZ = null == QZ ? void 0 : QZ._url) && void 0 !== aZ ? aZ : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
```

#### 210. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6956` → after: `L6956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6956) · [Before (L6956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6956)

```diff
-               batchGroup: xt.properties.$session_id + (xt.properties.$window_id ? `-${xt.properties.$window_id}` : "")
+               batchGroup: IZ.properties.$session_id + (IZ.properties.$window_id ? `-${IZ.properties.$window_id}` : "")
```

#### 211. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6973` → after: `L6973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6973) · [Before (L6973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6973)

```diff
-             !ct.transport && !ct.callback && hB(null !== (mt = this.config.request_headers) && void 0 !== mt ? mt : {}) && this._isPageUnloading && (tt = "sendBeacon"), this._send_retriable_request(ct, tt)
+             !LZ.transport && !LZ.callback && AQ(null !== (MZ = this.config.request_headers) && void 0 !== MZ ? MZ : {}) && this._isPageUnloading && (ZZ = "sendBeacon"), this._send_retriable_request(LZ, ZZ)
```

#### 212. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6986` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L6986) · [Before (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L6986)

```diff
-           return null !== (tt = this._browserClientAdapter) && void 0 !== tt ? tt : this._browserClientAdapter = new jx(this)
+           return null !== (ZZ = this._browserClientAdapter) && void 0 !== ZZ ? ZZ : this._browserClientAdapter = new LI(this)
```

#### 213. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7100) · [Before (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7100)

```diff
-           wB(Ut) && !hB(Ut) && (Lt.$groups = XS(XS({}, wB(Mt) ? Mt : {}), Ut)), Ag(["$referrer", "$referring_domain"], (tt => {
+           bQ(KZ) && !AQ(KZ) && (yZ.$groups = ns(ns({}, bQ(vZ) ? vZ : {}), KZ)), Tp(["$referrer", "$referring_domain"], (ZZ => {
```

#### 214. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7182` → after: `L7182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7182) · [Before (L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7182)

```diff
-           return null !== (tt = null === (rt = this.featureFlags) || void 0 === rt ? void 0 : rt.getAllFeatureFlags()) && void 0 !== tt ? tt : []
+           return null !== (ZZ = null === (fZ = this.featureFlags) || void 0 === fZ ? void 0 : fZ.getAllFeatureFlags()) && void 0 !== ZZ ? ZZ : []
```

#### 215. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7186` → after: `L7186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7186) · [Before (L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7186)

```diff
-           return null !== (Bt = null === (kt = this.featureFlags) || void 0 === kt ? void 0 : kt.isFeatureEnabled(tt, rt)) && void 0 !== Bt ? Bt : null == rt ? void 0 : rt.defaultValue
+           return null !== (QZ = null === (aZ = this.featureFlags) || void 0 === aZ ? void 0 : aZ.isFeatureEnabled(ZZ, fZ)) && void 0 !== QZ ? QZ : null == fZ ? void 0 : fZ.defaultValue
```

#### 216. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7222` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7222) · [Before (L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7222)

```diff
-           return null !== (rt = null === (Bt = this.sessionManager) || void 0 === Bt ? void 0 : Bt.onSessionId(tt)) && void 0 !== rt ? rt : () => {}
+           return null !== (fZ = null === (QZ = this.sessionManager) || void 0 === QZ ? void 0 : QZ.onSessionId(ZZ)) && void 0 !== fZ ? fZ : () => {}
```

#### 217. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7259` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7259) · [Before (L7259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7259)

```diff
-           return null !== (rt = null === (Bt = this.surveys) || void 0 === Bt ? void 0 : Bt.canRenderSurvey(tt)) && void 0 !== rt ? rt : {
+           return null !== (fZ = null === (QZ = this.surveys) || void 0 === QZ ? void 0 : QZ.canRenderSurvey(ZZ)) && void 0 !== fZ ? fZ : {
```

#### 218. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7267` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7267) · [Before (L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7267)

```diff
-           return null !== (Bt = null === (kt = this.surveys) || void 0 === kt ? void 0 : kt.canRenderSurveyAsync(tt, rt)) && void 0 !== Bt ? Bt : Promise.resolve({
+           return null !== (QZ = null === (aZ = this.surveys) || void 0 === aZ ? void 0 : aZ.canRenderSurveyAsync(ZZ, fZ)) && void 0 !== QZ ? QZ : Promise.resolve({
```

#### 219. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7273` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7273) · [Before (L7273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7273)

```diff
-           return !tt || PB(tt) ? (Tg.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === tt ? (Tg.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+           return !ZZ || LQ(ZZ) ? (Yp.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ZZ ? (Yp.critical(`The string "${ZZ}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
```

#### 220. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7344` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7344) · [Before (L7344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7344)

```diff
-           const Bt = (XB(tt) ? tt : [tt]).filter((tt => jB(tt) && tt.length > 0));
+           const QZ = (JQ(ZZ) ? ZZ : [ZZ]).filter((ZZ => SQ(ZZ) && ZZ.length > 0));
```

#### 221. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7395` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7395) · [Before (L7395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7395)

```diff
-           const rt = FB(tt) ? tt : null == tt ? void 0 : tt.resetDeviceID,
+           const fZ = EQ(ZZ) ? ZZ : null == ZZ ? void 0 : ZZ.resetDeviceID,
```

#### 222. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7428` → after: `L7428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7428) · [Before (L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7428)

```diff
-                 $device_id: tt ? rt : dt
+                 $device_id: ZZ ? fZ : gZ
```

#### 223. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7517` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7517) · [Before (L7517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7517)

```diff
-           return null !== (tt = null === (rt = this.sessionManager) || void 0 === rt ? void 0 : rt.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== tt ? tt : ""
+           return null !== (ZZ = null === (fZ = this.sessionManager) || void 0 === fZ ? void 0 : fZ.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== ZZ ? ZZ : ""
```

#### 224. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7525` → after: `L7525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7525) · [Before (L7525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7525)

```diff
-           let kt = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${rt}`);
+           let aZ = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${fZ}`);
```

#### 225. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7528` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7528) · [Before (L7528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7528)

```diff
-             const rt = null !== (St = tt.timestampLookBack) && void 0 !== St ? St : 10;
+             const fZ = null !== (sZ = ZZ.timestampLookBack) && void 0 !== sZ ? sZ : 10;
```

#### 226. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7530` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7530) · [Before (L7530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7530)

```diff
-             kt += `?t=${Math.max(Math.floor(((new Date).getTime()-Bt)/1e3)-rt,0)}`
+             aZ += `?t=${Math.max(Math.floor(((new Date).getTime()-QZ)/1e3)-fZ,0)}`
```

#### 227. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7618) · [Before (L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7618)

```diff
-           return null !== (rt = null === (Bt = this.logs) || void 0 === Bt ? void 0 : Bt.logger) && void 0 !== rt ? rt : tt._noopLogger
+           return null !== (fZ = null === (QZ = this.logs) || void 0 === QZ ? void 0 : QZ.logger) && void 0 !== fZ ? fZ : ZZ._noopLogger
```

#### 228. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7644` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7644) · [Before (L7644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7644)

```diff
-           let rt = null !== (tt = this.config.name) && void 0 !== tt ? tt : Ax;
+           let fZ = null !== (ZZ = this.config.name) && void 0 !== ZZ ? ZZ : OI;
```

#### 229. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7688` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7688) · [Before (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7688)

```diff
-               const rt = null !== (gt = null === (Lt = this.config.__extensionClasses) || void 0 === Lt ? void 0 : Lt.sessionRecording) && void 0 !== gt ? gt : null === (Yt = tt.__defaultExtensionClasses) || void 0 === Yt ? void 0 : Yt.sessionRecording;
+               const fZ = null !== (pZ = null === (yZ = this.config.__extensionClasses) || void 0 === yZ ? void 0 : yZ.sessionRecording) && void 0 !== pZ ? pZ : null === (rZ = ZZ.__defaultExtensionClasses) || void 0 === rZ ? void 0 : rZ.sessionRecording;
```

#### 230. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7693` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7693) · [Before (L7693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7693)

```diff
-             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Bt = this.sessionRecording) || void 0 === Bt || Bt.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (xt = this.surveys) || void  … [truncated]
+             this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (QZ = this.sessionRecording) || void 0 === QZ || QZ.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (IZ = this.surveys) || void  … [truncated]
```

#### 231. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7749` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7749) · [Before (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7749)

```diff
-             return Nt ? tt[rt] : !!gt && (St && St.warn(`Config field '${Bt}' is deprecated. Please use '${rt}' instead. The old field will be removed in a future major version.`), tt[Bt])
+             return GZ ? ZZ[fZ] : !!pZ && (sZ && sZ.warn(`Config field '${QZ}' is deprecated. Please use '${fZ}' instead. The old field will be removed in a future major version.`), ZZ[QZ])
```

#### 232. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7755` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7755) · [Before (L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7755)

```diff
-           const Bt = Object.keys(null !== (rt = tt.properties) && void 0 !== rt ? rt : {}).filter(aB),
+           const QZ = Object.keys(null !== (fZ = ZZ.properties) && void 0 !== fZ ? fZ : {}).filter(iQ),
```

#### 233. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7760-L7761` → after: `L7760-L7761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7760-L7761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7760-L7761) · [Before (L7760-L7761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7760-L7761)

```diff
-               const rt = `Event '${tt.event}' was rejected in beforeSend function`;
-               return pB(tt.event) ? Tg.warn(`${rt}. This can cause unexpected behavior.`) : Tg.info(rt), null
+               const fZ = `Event '${ZZ.event}' was rejected in beforeSend function`;
+               return tQ(ZZ.event) ? Yp.warn(`${fZ}. This can cause unexpected behavior.`) : Yp.info(fZ), null
```

#### 234. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7763` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7763) · [Before (L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7763)

```diff
-             St.properties && !hB(St.properties) || Tg.warn(`Event '${tt.event}' has no properties after beforeSend function, this is likely an error.`)
+             sZ.properties && !AQ(sZ.properties) || Yp.warn(`Event '${ZZ.event}' has no properties after beforeSend function, this is likely an error.`)
```

#### 235. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7765` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7765) · [Before (L7765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7765)

```diff
-             return Tg.error(`Error in beforeSend function for event '${tt.event}':`, rt), null
+             return Yp.error(`Error in beforeSend function for event '${ZZ.event}':`, fZ), null
```

#### 236. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7768` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7768) · [Before (L7768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7768)

```diff
-             if (St.properties && bB(St.properties[Nt])) return Tg.warn(`Event '${tt.event}' had its '${Nt}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
+             if (sZ.properties && MQ(sZ.properties[GZ])) return Yp.warn(`Event '${ZZ.event}' had its '${GZ}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
```

#### 237. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7811` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7811) · [Before (L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7811)

```diff
-         const rt = wB(tt) ? tt : {};
+         const fZ = bQ(ZZ) ? ZZ : {};
```

#### 238. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7853` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7853) · [Before (L7853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7853)

```diff
-           const Bt = null !== (rt = this._refreshConfig().css_selector_ignorelist) && void 0 !== rt ? rt : lL,
+           const QZ = null !== (fZ = this._refreshConfig().css_selector_ignorelist) && void 0 !== fZ ? fZ : ly,
```

#### 239. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7863` → after: `L7863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7863) · [Before (L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7863)

```diff
-             St = pL(Nt) ? Nt.host : Nt && mL(Nt) ? Nt : null
+             sZ = Py(GZ) ? GZ.host : GZ && ty(GZ) ? GZ : null
```

#### 240. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7894` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L7894) · [Before (L7894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L7894)

```diff
-             const tt = null !== (St = this._refreshConfig().css_selector_ignorelist) && void 0 !== St ? St : lL;
+             const ZZ = null !== (sZ = this._refreshConfig().css_selector_ignorelist) && void 0 !== sZ ? sZ : ly;
```

#### 241. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8016` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8016) · [Before (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8016)

```diff
-           const gt = null !== (rt = this._isDisabledServerSide) && void 0 !== rt ? rt : !!Bt;
+           const pZ = null !== (fZ = this._isDisabledServerSide) && void 0 !== fZ ? fZ : !!QZ;
```

#### 242. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8053` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8053) · [Before (L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8053)

```diff
-               if (qL(Yt, null !== (gt = null == Bt ? void 0 : Bt.css_selector_ignorelist) && void 0 !== gt ? gt : lL)) return !1;
+               if (Ry(rZ, null !== (pZ = null == QZ ? void 0 : QZ.css_selector_ignorelist) && void 0 !== pZ ? pZ : ly)) return !1;
```

#### 243. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8177` → after: `L8177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8177) · [Before (L8177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8177)

```diff
-                         for (const rt of tt.attr_class) kt += `.${rt.replace(/"/g,"")}`
+                         for (const fZ of ZZ.attr_class) aZ += `.${fZ.replace(/"/g,"")}`
```

#### 244. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8182-L8183` → after: `L8182-L8183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8182-L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8182-L8183) · [Before (L8182-L8183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8182-L8183)

```diff
-                           "nth-child": null !== (rt = tt.nth_child) && void 0 !== rt ? rt : 0,
-                           "nth-of-type": null !== (Bt = tt.nth_of_type) && void 0 !== Bt ? Bt : 0
+                           "nth-child": null !== (fZ = ZZ.nth_child) && void 0 !== fZ ? fZ : 0,
+                           "nth-of-type": null !== (QZ = ZZ.nth_of_type) && void 0 !== QZ ? QZ : 0
```

#### 245. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8200` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8200) · [Before (L8200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8200)

```diff
-                         return `${rt}="${Bt}"`
+                         return `${fZ}="${QZ}"`
```

#### 246. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8250) · [Before (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8250)

```diff
-                 Bt.$selected_content = rt, Bt.$clipboard_text_length = null !== (dt = null == tt ? void 0 : tt.length) && void 0 !== dt ? dt : 0
+                 QZ.$selected_content = fZ, QZ.$clipboard_text_length = null !== (gZ = null == ZZ ? void 0 : ZZ.length) && void 0 !== gZ ? gZ : 0
```

#### 247. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8275` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8275) · [Before (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8275)

```diff
-         if (QB(tt)) return null !== (rt = tt.__posthog_layer__) && void 0 !== rt ? rt : tt.__rrweb_layer__
+         if (cQ(ZZ)) return null !== (fZ = ZZ.__posthog_layer__) && void 0 !== fZ ? fZ : ZZ.__rrweb_layer__
```

#### 248. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8347` → after: `L8347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8347) · [Before (L8347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8347)

```diff
-           this._isSurveysEnabled = FB(rt) ? rt : rt.length > 0, Ux.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
+           this._isSurveysEnabled = EQ(fZ) ? fZ : fZ.length > 0, uI.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
```

#### 249. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8421` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8421) · [Before (L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8421)

```diff
-         const St = null === (Bt = null !== (kt = this._client) && void 0 !== kt ? kt : this._initialClientState) || void 0 === Bt ? void 0 : Bt.kv.get(Lr);
+         const sZ = null === (QZ = null !== (aZ = this._client) && void 0 !== aZ ? aZ : this._initialClientState) || void 0 === QZ ? void 0 : QZ.kv.get(pf);
```

#### 250. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8445` → after: `L8445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8445) · [Before (L8445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8445)

```diff
-         const kt = null !== (Bt = this._client) && void 0 !== Bt ? Bt : this._initialClientState;
+         const aZ = null !== (QZ = this._client) && void 0 !== QZ ? QZ : this._initialClientState;
```

#### 251. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8504` → after: `L8504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8504) · [Before (L8504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8504)

```diff
-           const tt = `Surveys API could not be loaded, status: ${Bt}`;
+           const ZZ = `Surveys API could not be loaded, status: ${QZ}`;
```

#### 252. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8540` → after: `L8540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8540) · [Before (L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8540)

```diff
-         const Bt = null === (tt = null !== (rt = this._client) && void 0 !== rt ? rt : this._initialClientState) || void 0 === tt ? void 0 : tt.kv.get(Yr);
+         const QZ = null === (ZZ = null !== (fZ = this._client) && void 0 !== fZ ? fZ : this._initialClientState) || void 0 === ZZ ? void 0 : ZZ.kv.get(yf);
```

#### 253. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8550` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8550) · [Before (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8550)

```diff
-           current_iteration: null !== (Bt = null == rt ? void 0 : rt.iteration) && void 0 !== Bt ? Bt : null
+           current_iteration: null !== (QZ = null == fZ ? void 0 : fZ.iteration) && void 0 !== QZ ? QZ : null
```

#### 254. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8580` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8580) · [Before (L8580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8580)

```diff
-         const St = null === (rt = null !== (Bt = this._client) && void 0 !== Bt ? Bt : this._initialClientState) || void 0 === rt ? void 0 : rt.kv.get(Lr);
+         const sZ = null === (fZ = null !== (QZ = this._client) && void 0 !== QZ ? QZ : this._initialClientState) || void 0 === fZ ? void 0 : fZ.kv.get(pf);
```

#### 255. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8597` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8597) · [Before (L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8597)

```diff
-               const Bt = null != rt ? rt : {
+               const QZ = null != fZ ? fZ : {
```

#### 256. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8617` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8617) · [Before (L8617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8617)

```diff
-           rt = null !== (kt = Bt.find((rt => rt.id === tt))) && void 0 !== kt ? kt : null
+           fZ = null !== (aZ = QZ.find((fZ => fZ.id === ZZ))) && void 0 !== aZ ? aZ : null
```

#### 257. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8664) · [Before (L8664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8664)

```diff
-             const St = null !== (kt = rt.find((rt => rt.id === tt))) && void 0 !== kt ? kt : null;
+             const sZ = null !== (aZ = fZ.find((fZ => fZ.id === ZZ))) && void 0 !== aZ ? aZ : null;
```

#### 258. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8684` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8684) · [Before (L8684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8684)

```diff
-         if (!ix.includes(St.type)) return void Ux.warn(`Surveys of type ${St.type} cannot be rendered in the app`);
+         if (!zI.includes(sZ.type)) return void uI.warn(`Surveys of type ${sZ.type} cannot be rendered in the app`);
```

#### 259. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8688` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8688) · [Before (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8688)

```diff
-             Ux.info(`Rendering survey ${St.id} with delay of ${St.appearance.surveyPopupDelaySeconds} seconds`);
+             uI.info(`Rendering survey ${sZ.id} with delay of ${sZ.appearance.surveyPopupDelaySeconds} seconds`);
```

#### 260. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8691` → after: `L8691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8691) · [Before (L8691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8691)

```diff
-               this._renderTimeouts.delete(tt), !this._disposed && this._configSource.isCapturing() && (Ux.info(`Rendering survey ${St.id} with delay of ${null===(rt=St.appearance)||void 0===rt?void 0:rt.surveyPopupDelaySeconds} seconds`), null === (kt = this._surveyManager) || vo … [truncated]
+               this._renderTimeouts.delete(ZZ), !this._disposed && this._configSource.isCapturing() && (uI.info(`Rendering survey ${sZ.id} with delay of ${null===(fZ=sZ.appearance)||void 0===fZ?void 0:fZ.surveyPopupDelaySeconds} seconds`), null === (aZ = this._surveyManager) || vo … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8922` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8922) · [Before (L8922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8922)

```diff
-                 const kt = null !== (Bt = this._actionToItems.get(rt.name)) && void 0 !== Bt ? Bt : [];
+                 const aZ = null !== (QZ = this._actionToItems.get(fZ.name)) && void 0 !== QZ ? QZ : [];
```

#### 262. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8931` → after: `L8931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L8931) · [Before (L8931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L8931)

```diff
-             const St = null !== (kt = tt.get(Bt)) && void 0 !== kt ? kt : [];
+             const sZ = null !== (aZ = ZZ.get(QZ)) && void 0 !== aZ ? aZ : [];
```

#### 263. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9025` → after: `L9025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9025) · [Before (L9025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9025)

```diff
-           return Bt && "object" == typeof Bt ? Bt : {}
+           return QZ && "object" == typeof QZ ? QZ : {}
```

#### 264. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9048` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9048) · [Before (L9048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9048)

```diff
-           return mB(rt) ? rt : void 0
+           return XQ(fZ) ? fZ : void 0
```

#### 265. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9061` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9061) · [Before (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9061)

```diff
-           return Nt && St === Nt ? kt : []
+           return GZ && sZ === GZ ? aZ : []
```

#### 266. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9281-L9282` → after: `L9281-L9282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9281-L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9281-L9282) · [Before (L9281-L9282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9281-L9282)

```diff
-             kt = null !== (tt = this._dueRefreshIntervalMs) && void 0 !== tt ? tt : Bt;
-           OB(Bt) || OB(kt) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (rt = this._lastRefreshAt) && void 0 !== rt ? rt : 0) < kt || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
+             aZ = null !== (ZZ = this._dueRefreshIntervalMs) && void 0 !== ZZ ? ZZ : QZ;
+           WQ(QZ) || WQ(aZ) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (fZ = this._lastRefreshAt) && void 0 !== fZ ? fZ : 0) < aZ || (this._dueRefreshIntervalMs = this._hadUserInteraction || !t … [truncated]
```

#### 267. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9316` → after: `L9316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9316) · [Before (L9316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9316)

```diff
-           Bt = !this._config.remoteRequestsDisabled && this._document && !OB(rt) && rt > 0 ? rt : void 0;
+           QZ = !this._config.remoteRequestsDisabled && this._document && !WQ(fZ) && fZ > 0 ? fZ : void 0;
```

#### 268. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9343` → after: `L9343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9343) · [Before (L9343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9343)

```diff
-         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "PB"), this._settleReloads(this._activeReloads, "PB"), this._client && (this._clearDebouncer(), null … [truncated]
+         this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "GZ"), this._settleReloads(this._activeReloads, "GZ"), this._client && (this._clearDebouncer(), null … [truncated]
```

#### 269. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9378` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9378) · [Before (L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9378)

```diff
-           Mt = Dt ? gt : Bt && !XB(Nt) ? Object.keys(Nt || {}) : Array.from(new Set([...Object.keys(kt), ...Object.keys(St)])),
+           vZ = NZ ? pZ : QZ && !JQ(GZ) ? Object.keys(GZ || {}) : Array.from(new Set([...Object.keys(aZ), ...Object.keys(sZ)])),
```

#### 270. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9381` → after: `L9381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9381) · [Before (L9381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9381)

```diff
-           ft = Dt || Bt ? Mt : Array.from(new Set([...Object.keys(it), ...Object.keys(Wt)])),
+           zZ = NZ || QZ ? vZ : Array.from(new Set([...Object.keys(uZ), ...Object.keys(qZ)])),
```

#### 271. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9417` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9417) · [Before (L9417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9417)

```diff
-           for (const [kt, St] of Object.entries(Bt)) rt[`$feature/${kt}`] = St;
+           for (const [aZ, sZ] of Object.entries(QZ)) fZ[`$feature/${aZ}`] = sZ;
```

#### 272. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9446` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9446) · [Before (L9446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9446)

```diff
-           kt = null !== (tt = null === (rt = Bt.bootstrap) || void 0 === rt ? void 0 : rt.featureFlags) && void 0 !== tt ? tt : {};
+           aZ = null !== (ZZ = null === (fZ = QZ.bootstrap) || void 0 === fZ ? void 0 : fZ.featureFlags) && void 0 !== ZZ ? ZZ : {};
```

#### 273. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9449` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9449) · [Before (L9449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9449)

```diff
-           const tt = null !== (St = null === (Nt = Bt.bootstrap) || void 0 === Nt ? void 0 : Nt.featureFlagPayloads) && void 0 !== St ? St : {},
+           const ZZ = null !== (sZ = null === (GZ = QZ.bootstrap) || void 0 === GZ ? void 0 : GZ.featureFlagPayloads) && void 0 !== sZ ? sZ : {},
```

#### 274. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9462-L9463` → after: `L9462-L9463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9462-L9463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9462-L9463) · [Before (L9462-L9463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9462-L9463)

```diff
-         const Nt = (null == Bt ? void 0 : Bt.merge) && null !== (kt = this._prop("$enabled_feature_flags")) && void 0 !== kt ? kt : {},
-           gt = (null == Bt ? void 0 : Bt.merge) && null !== (St = this._prop("$feature_flag_payloads")) && void 0 !== St ? St : {},
+         const GZ = (null == QZ ? void 0 : QZ.merge) && null !== (aZ = this._prop("$enabled_feature_flags")) && void 0 !== aZ ? aZ : {},
+           pZ = (null == QZ ? void 0 : QZ.merge) && null !== (sZ = this._prop("$feature_flag_payloads")) && void 0 !== sZ ? sZ : {},
```

#### 275. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9500-L9501` → after: `L9500-L9501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9500-L9501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9500-L9501) · [Before (L9500-L9501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9500-L9501)

```diff
-             Yt = OB(St) ? null !== (Nt = null == tt ? void 0 : tt.enabled) && void 0 !== Nt && Nt : !!St,
-             Dt = OB(St) ? null == tt ? void 0 : tt.variant : "string" == typeof St ? St : void 0,
+             rZ = WQ(sZ) ? null !== (GZ = null == ZZ ? void 0 : ZZ.enabled) && void 0 !== GZ && GZ : !!sZ,
+             NZ = WQ(sZ) ? null == ZZ ? void 0 : ZZ.variant : "string" == typeof sZ ? sZ : void 0,
```

#### 276. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9505` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9505) · [Before (L9505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9505)

```diff
-               variant: Yt ? null != Dt ? Dt : null == tt ? void 0 : tt.variant : void 0
+               variant: rZ ? null != NZ ? NZ : null == ZZ ? void 0 : ZZ.variant : void 0
```

#### 277. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9633` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9633) · [Before (L9633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9633)

```diff
-             const St = null !== (rt = tt.json) && void 0 !== rt ? rt : {},
+             const sZ = null !== (fZ = ZZ.json) && void 0 !== fZ ? fZ : {},
```

#### 278. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9639` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9639) · [Before (L9639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9639)

```diff
-             tt.error ? Lt.push(tt.error instanceof Error && "AbortError" === tt.error.name ? "timeout" : tt.error instanceof Error ? zn : "unknown_error") : 200 !== tt.statusCode && Lt.push(`api_error_${tt.statusCode}`), St.errorsWhileComputingFlags && Lt.push("errors_while_compu … [truncated]
+             ZZ.error ? yZ.push(ZZ.error instanceof Error && "AbortError" === ZZ.error.name ? "timeout" : ZZ.error instanceof Error ? FC : "unknown_error") : 200 !== ZZ.statusCode && yZ.push(`api_error_${ZZ.statusCode}`), sZ.errorsWhileComputingFlags && yZ.push("errors_while_compu … [truncated]
```

#### 279. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9652` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9652) · [Before (L9652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9652)

```diff
-         let it = null !== (rt = this._config.requestMaxRetries) && void 0 !== rt ? rt : 1;
+         let uZ = null !== (fZ = this._config.requestMaxRetries) && void 0 !== fZ ? fZ : 1;
```

#### 280. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9687` → after: `L9687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9687) · [Before (L9687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9687)

```diff
-         return null !== (Bt = null == kt ? void 0 : kt.variant) && void 0 !== Bt ? Bt : null == kt ? void 0 : kt.enabled
+         return null !== (QZ = null == aZ ? void 0 : aZ.variant) && void 0 !== QZ ? QZ : null == aZ ? void 0 : aZ.enabled
```

#### 281. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9733` → after: `L9733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9733) · [Before (L9733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9733)

```diff
-             Bt = [...null !== (nt = this._prop("$feature_flag_errors")) && void 0 !== nt ? nt : []];
+             QZ = [...null !== (CZ = this._prop("$feature_flag_errors")) && void 0 !== CZ ? CZ : []];
```

#### 282. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9738` → after: `L9738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9738) · [Before (L9738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9738)

```diff
-             $feature_flag_payload: null != Nt ? Nt : null,
+             $feature_flag_payload: null != GZ ? GZ : null,
```

#### 283. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9741-L9742` → after: `L9741-L9742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9741-L9742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9741-L9742) · [Before (L9741-L9742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9741-L9742)

```diff
-             $feature_flag_bootstrapped_response: null !== (Ut = null === (Mt = this._config.bootstrap) || void 0 === Mt || null === (Mt = Mt.featureFlags) || void 0 === Mt ? void 0 : Mt[tt]) && void 0 !== Ut ? Ut : null,
-             $feature_flag_bootstrapped_payload: null !== (it = null === (Kt = this._config.bootstrap) || void 0 === Kt || null === (Kt = Kt.featureFlagPayloads) || void 0 === Kt ? void 0 : Kt[tt]) && void 0 !== it ? it : null,
+             $feature_flag_bootstrapped_response: null !== (KZ = null === (vZ = this._config.bootstrap) || void 0 === vZ || null === (vZ = vZ.featureFlags) || void 0 === vZ ? void 0 : vZ[ZZ]) && void 0 !== KZ ? KZ : null,
+             $feature_flag_bootstrapped_payload: null !== (uZ = null === (hZ = this._config.bootstrap) || void 0 === hZ || null === (hZ = hZ.featureFlagPayloads) || void 0 === hZ ? void 0 : hZ[ZZ]) && void 0 !== uZ ? uZ : null,
```

#### 284. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9746` → after: `L9746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9746) · [Before (L9746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9746)

```diff
-           const xt = null !== (Qt = null == rt || null === (wt = rt.reason) || void 0 === wt ? void 0 : wt.description) && void 0 !== Qt ? Qt : null == rt || null === (ht = rt.reason) || void 0 === ht ? void 0 : ht.code;
+           const IZ = null !== (JZ = null == fZ || null === (cZ = fZ.reason) || void 0 === cZ ? void 0 : cZ.description) && void 0 !== JZ ? JZ : null == fZ || null === (bZ = fZ.reason) || void 0 === bZ ? void 0 : bZ.code;
```

#### 285. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9752` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9752) · [Before (L9752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9752)

```diff
-           variant: "string" == typeof St ? St : void 0,
+           variant: "string" == typeof sZ ? sZ : void 0,
```

#### 286. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9836` → after: `L9836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9836) · [Before (L9836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9836)

```diff
-                     return [tt, null !== (rt = Bt[tt].variant) && void 0 !== rt ? rt : Bt[tt].enabled]
+                     return [ZZ, null !== (fZ = QZ[ZZ].variant) && void 0 !== fZ ? fZ : QZ[ZZ].enabled]
```

#### 287. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9978` → after: `L9978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L9978) · [Before (L9978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L9978)

```diff
-             [`$feature_enrollment/${tt}`]: rt
+             [`$feature_enrollment/${ZZ}`]: fZ
```

#### 288. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10016` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10016) · [Before (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10016)

```diff
-           const St = rt ? `&${rt.map((tt=>`stage=${tt}`)).join("&")}` : "";
+           const sZ = fZ ? `&${fZ.map((ZZ=>`stage=${ZZ}`)).join("&")}` : "";
```

#### 289. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10019` → after: `L10019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10019) · [Before (L10019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10019)

```diff
-             const tt = yield kt.sendRequest(`/api/early_access_features/?token=${kt.projectToken}${St}`, {
+             const ZZ = yield aZ.sendRequest(`/api/early_access_features/?token=${aZ.projectToken}${sZ}`, {
```

#### 290. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10111` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10111) · [Before (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10111)

```diff
-         this._requestGeneration++, this._settleReloads(this._pendingReloads, "PB"), this._settleReloads(this._activeReloads, "PB"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
+         this._requestGeneration++, this._settleReloads(this._pendingReloads, "GZ"), this._settleReloads(this._activeReloads, "GZ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this. … [truncated]
```

#### 291. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10125-L10126` → after: `L10125-L10126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10125-L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10125-L10126) · [Before (L10125-L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10125-L10126)

```diff
-               featureFlags: null !== (Bt = null === (kt = tt.bootstrap) || void 0 === kt ? void 0 : kt.featureFlags) && void 0 !== Bt ? Bt : void 0,
-               featureFlagPayloads: null !== (St = null === (Nt = tt.bootstrap) || void 0 === Nt ? void 0 : Nt.featureFlagPayloads) && void 0 !== St ? St : void 0
+               featureFlags: null !== (QZ = null === (aZ = ZZ.bootstrap) || void 0 === aZ ? void 0 : aZ.featureFlags) && void 0 !== QZ ? QZ : void 0,
+               featureFlagPayloads: null !== (sZ = null === (GZ = ZZ.bootstrap) || void 0 === GZ ? void 0 : GZ.featureFlagPayloads) && void 0 !== sZ ? sZ : void 0
```

#### 292. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10133` → after: `L10133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10133) · [Before (L10133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10133)

```diff
-             refreshIntervalMs: null !== (gt = tt.remote_config_refresh_interval_ms) && void 0 !== gt ? gt : 3e5,
+             refreshIntervalMs: null !== (pZ = ZZ.remote_config_refresh_interval_ms) && void 0 !== pZ ? pZ : 3e5,
```

#### 293. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10136` → after: `L10136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10136) · [Before (L10136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10136)

```diff
-             requestMaxRetries: Math.max(0, null !== (Lt = tt.feature_flag_request_max_retries) && void 0 !== Lt ? Lt : 1),
+             requestMaxRetries: Math.max(0, null !== (yZ = ZZ.feature_flag_request_max_retries) && void 0 !== yZ ? yZ : 1),
```

#### 294. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10138` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10138) · [Before (L10138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10138)

```diff
-             evaluationContexts: null !== (Yt = null !== (Dt = tt.evaluation_contexts) && void 0 !== Dt ? Dt : tt.evaluation_environments) && void 0 !== Yt ? Yt : [],
+             evaluationContexts: null !== (rZ = null !== (NZ = ZZ.evaluation_contexts) && void 0 !== NZ ? NZ : ZZ.evaluation_environments) && void 0 !== rZ ? rZ : [],
```

#### 295. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10173-L10175` → after: `L10173-L10175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10173-L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10173-L10175) · [Before (L10173-L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10173-L10175)

```diff
-       const Dt = null !== (Bt = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== Bt ? Bt : 3e3,
-         dt = null !== (kt = null == tt ? void 0 : tt.maxBufferSize) && void 0 !== kt ? kt : 100,
-         xt = (null == rt ? void 0 : rt.consoleCapture) ? void 0 : null !== (St = null == tt ? void 0 : tt.maxLogsPerInterval) && void 0 !== St ? St : 1e3,
+       const NZ = null !== (QZ = null == ZZ ? void 0 : ZZ.flushIntervalMs) && void 0 !== QZ ? QZ : 3e3,
+         gZ = null !== (aZ = null == ZZ ? void 0 : ZZ.maxBufferSize) && void 0 !== aZ ? aZ : 100,
+         IZ = (null == fZ ? void 0 : fZ.consoleCapture) ? void 0 : null !== (sZ = null == ZZ ? void 0 : ZZ.maxLogsPerInterval) && void 0 !== sZ ? sZ : 1e3,
```

#### 296. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10198-L10200` → after: `L10198-L10200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10198-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10198-L10200) · [Before (L10198-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10198-L10200)

```diff
-         serviceName: null !== (Nt = null !== (gt = null == Ut ? void 0 : Ut["service.name"]) && void 0 !== gt ? gt : null == tt ? void 0 : tt.serviceName) && void 0 !== Nt ? Nt : null == rt ? void 0 : rt.serviceNameDefault,
-         serviceVersion: null !== (Lt = null == Ut ? void 0 : Ut["service.version"]) && void 0 !== Lt ? Lt : null == tt ? void 0 : tt.serviceVersion,
-         environment: null !== (Yt = null == Ut ? void 0 : Ut["deployment.environment"]) && void 0 !== Yt ? Yt : null == tt ? void 0 : tt.environment,
+         serviceName: null !== (GZ = null !== (pZ = null == KZ ? void 0 : KZ["service.name"]) && void 0 !== pZ ? pZ : null == ZZ ? void 0 : ZZ.serviceName) && void 0 !== GZ ? GZ : null == fZ ? void 0 : fZ.serviceNameDefault,
+         serviceVersion: null !== (yZ = null == KZ ? void 0 : KZ["service.version"]) && void 0 !== yZ ? yZ : null == ZZ ? void 0 : ZZ.serviceVersion,
+         environment: null !== (rZ = null == KZ ? void 0 : KZ["deployment.environment"]) && void 0 !== rZ ? rZ : null == ZZ ? void 0 : ZZ.environment,
```

#### 297. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10221` → after: `L10221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10221) · [Before (L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10221)

```diff
-         const Bt = tt instanceof Error ? tt : new Error(rt);
+         const QZ = ZZ instanceof Error ? ZZ : new Error(fZ);
```

#### 298. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10465) · [Before (L10465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10465)

```diff
-             tt === DB.LogsQueue && rt(null != Bt ? Bt : [])
+             ZZ === gQ.LogsQueue && fZ(null != QZ ? QZ : [])
```

#### 299. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10506` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10506) · [Before (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10506)

```diff
-               error: new Error(`logs request failed with status ${Bt}`)
+               error: new Error(`logs request failed with status ${QZ}`)
```

#### 300. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10512` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10512) · [Before (L10512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10512)

```diff
-               error: null !== (rt = tt.error) && void 0 !== rt ? rt : new Error(`logs request failed with status ${Bt}`)
+               error: null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error(`logs request failed with status ${QZ}`)
```

#### 301. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10585` → after: `L10585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10585) · [Before (L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10585)

```diff
-               const rt = ZU.has(tt) ? tt : "_OTHER";
+               const fZ = hK.has(ZZ) ? ZZ : "_OTHER";
```

#### 302. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10623` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10623) · [Before (L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10623)

```diff
-           const [Bt, kt] = St, Nt = XU(null !== (Yt = null !== (Dt = null == kt ? void 0 : kt.method) && void 0 !== Dt ? Dt : null == Bt ? void 0 : Bt.method) && void 0 !== Yt ? Yt : "GET", null !== (dt = null == Bt ? void 0 : Bt.url) && void 0 !== dt ? dt : Bt);
+           const [QZ, aZ] = sZ, GZ = oK(null !== (rZ = null !== (NZ = null == aZ ? void 0 : aZ.method) && void 0 !== NZ ? NZ : null == QZ ? void 0 : QZ.method) && void 0 !== rZ ? rZ : "GET", null !== (gZ = null == QZ ? void 0 : QZ.url) && void 0 !== gZ ? gZ : QZ);
```

#### 303. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10735) · [Before (L10735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10735)

```diff
-           return rt = rt.replace(eN, bN), rt = rt.replace(HN, bN), rt = rt.replace(vN, `$1${bN}`), rt = rt.replace(GN, ng), rt = rt.replace(IN, bN), rt = rt.replace(EN, `$1${bN}`), rt = rt.replace(tg, `$1${bN}`), rt
+           return fZ = fZ.replace(xG, dG), fZ = fZ.replace(wG, dG), fZ = fZ.replace(jG, `$1${dG}`), fZ = fZ.replace(Zp, qp), fZ = fZ.replace(BG, dG), fZ = fZ.replace(Qp, `$1${dG}`), fZ = fZ.replace(ap, `$1${dG}`), fZ
```

#### 304. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10775` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10775) · [Before (L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10775)

```diff
-             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (tt = null === (rt = this._lazyLoadedSessionRecording) || void 0 === rt ? void 0 : rt.status) && void 0 !== tt ? tt : this._recordingSta … [truncated]
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ZZ = null === (fZ = this._lazyLoadedSessionRecording) || void 0 === fZ ? void 0 : fZ.status) && void 0 !== ZZ ? ZZ : this._recordingSta … [truncated]
```

#### 305. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10846-L10847` → after: `L10846-L10847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10846-L10847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10846-L10847) · [Before (L10846-L10847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10846-L10847)

```diff
-             const Bt = mB(tt) ? tt : parseFloat(tt);
-             return "number" != typeof(kt = Bt) || !Number.isFinite(kt) || 0 > kt || kt > 1 ? (Mn.warn(`${rt} must be between 0 and 1. Ignoring invalid value:`, tt), null) : Bt;
+             const QZ = XQ(ZZ) ? ZZ : parseFloat(ZZ);
+             return "number" != typeof(aZ = QZ) || !Number.isFinite(aZ) || 0 > aZ || aZ > 1 ? (qC.warn(`${fZ} must be between 0 and 1. Ignoring invalid value:`, ZZ), null) : QZ;
```

#### 306. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10859` → after: `L10859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10859) · [Before (L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10859)

```diff
-                     gt = null != St ? St : Nt;
+                     pZ = null != sZ ? sZ : GZ;
```

#### 307. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10910` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L10910) · [Before (L10910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L10910)

```diff
-               rt = "object" == typeof tt ? tt : JSON.parse(tt)
+               fZ = "object" == typeof ZZ ? ZZ : JSON.parse(ZZ)
```

#### 308. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11024` → after: `L11024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11024) · [Before (L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11024)

```diff
-             } : wB(tt) ? tt : {}
+             } : bQ(ZZ) ? ZZ : {}
```

#### 309. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11048` → after: `L11048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11048) · [Before (L11048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11048)

```diff
-               Tg.error(`Error capturing ${tt} pageview`, rt)
+               Yp.error(`Error capturing ${ZZ} pageview`, fZ)
```

#### 310. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11112` → after: `L11112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11112) · [Before (L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11112)

```diff
-               clearInterval(null !== (tt = this._flushInterval) && void 0 !== tt ? tt : void 0), this._removeListeners(), this.getAndClearBuffer()
+               clearInterval(null !== (ZZ = this._flushInterval) && void 0 !== ZZ ? ZZ : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 311. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11160` → after: `L11160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11160) · [Before (L11160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11160)

```diff
-                     Lt = null === (St = null !== (Nt = null === (gt = kt.ownerDocument) || void 0 === gt ? void 0 : gt.defaultView) && void 0 !== Nt ? Nt : Gr) || void 0 === St ? void 0 : St.getComputedStyle(kt).position
+                     yZ = null === (sZ = null !== (GZ = null === (pZ = aZ.ownerDocument) || void 0 === pZ ? void 0 : pZ.defaultView) && void 0 !== GZ ? GZ : jf) || void 0 === sZ ? void 0 : sZ.getComputedStyle(aZ).position
```

#### 312. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11217-L11218` → after: `L11217-L11218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11217-L11218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11217-L11218) · [Before (L11217-L11218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11217-L11218)

```diff
-                 [`$web_vitals_${rt.name}_event`]: XS({}, rt),
-                 [`$web_vitals_${rt.name}_value`]: rt.value
+                 [`$web_vitals_${fZ.name}_event`]: ns({}, fZ),
+                 [`$web_vitals_${fZ.name}_value`]: fZ.value
```

#### 313. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11236` → after: `L11236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11236) · [Before (L11236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11236)

```diff
-               const St = mB(tt.navigationId) || "string" == typeof tt.navigationId ? `navigation:${tt.navigationId}` : `url:${kt}`;
+               const sZ = XQ(ZZ.navigationId) || "string" == typeof ZZ.navigationId ? `navigation:${ZZ.navigationId}` : `url:${aZ}`;
```

#### 314. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11282` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11282) · [Before (L11282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11282)

```diff
-             return bB(Bt) ? (null === (rt = this._instance.persistence) || void 0 === rt ? void 0 : rt.props.$web_vitals_allowed_metrics) || Dn : Bt
+             return MQ(QZ) ? (null === (fZ = this._instance.persistence) || void 0 === fZ ? void 0 : fZ.props.$web_vitals_allowed_metrics) || IC : QZ
```

#### 315. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11289` → after: `L11289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11289) · [Before (L11289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11289)

```diff
-             return FB(tt) ? tt ? Dn : [] : XB(tt) ? tt : dn
+             return EQ(ZZ) ? ZZ ? IC : [] : JQ(ZZ) ? ZZ : CC
```

#### 316. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11300` → after: `L11300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11300) · [Before (L11300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11300)

```diff
-             return tt > 0 && 6e4 >= tt ? Yn : tt
+             return ZZ > 0 && 6e4 >= ZZ ? gC : ZZ
```

#### 317. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11306` → after: `L11306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11306) · [Before (L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11306)

```diff
-             return FB(rt) ? rt : this._enabledServerSide
+             return EQ(fZ) ? fZ : this._enabledServerSide
```

#### 318. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11364-L11365` → after: `L11364-L11365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11364-L11365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11364-L11365) · [Before (L11364-L11365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11364-L11365)

```diff
-                 refillRate: null !== (rt = null !== (Bt = tt.exceptionRateLimiterRefillRate) && void 0 !== Bt ? Bt : tt.__exceptionRateLimiterRefillRate) && void 0 !== rt ? rt : 1,
-                 bucketSize: null !== (kt = null !== (St = tt.exceptionRateLimiterBucketSize) && void 0 !== St ? St : tt.__exceptionRateLimiterBucketSize) && void 0 !== kt ? kt : 10
+                 refillRate: null !== (fZ = null !== (QZ = ZZ.exceptionRateLimiterRefillRate) && void 0 !== QZ ? QZ : ZZ.__exceptionRateLimiterRefillRate) && void 0 !== fZ ? fZ : 1,
+                 bucketSize: null !== (aZ = null !== (sZ = ZZ.exceptionRateLimiterBucketSize) && void 0 !== sZ ? sZ : ZZ.__exceptionRateLimiterBucketSize) && void 0 !== aZ ? aZ : 10
```

#### 319. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11414` → after: `L11414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11414) · [Before (L11414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11414)

```diff
-               const St = null !== (rt = null == tt || null === (Bt = tt.$exception_list) || void 0 === Bt || null === (Bt = Bt[0]) || void 0 === Bt ? void 0 : Bt.type) && void 0 !== rt ? rt : "Exception";
+               const sZ = null !== (fZ = null == ZZ || null === (QZ = ZZ.$exception_list) || void 0 === QZ || null === (QZ = QZ[0]) || void 0 === QZ ? void 0 : QZ.type) && void 0 !== fZ ? fZ : "Exception";
```

#### 320. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11466` → after: `L11466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11466) · [Before (L11466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11466)

```diff
-                     const rt = tt.map((tt => `${tt.function}|${tt.filename}|${tt.lineno}|${tt.colno}|${tt.module}`));
+                     const fZ = ZZ.map((ZZ => `${ZZ.function}|${ZZ.filename}|${ZZ.lineno}|${ZZ.colno}|${ZZ.module}`));
```

#### 321. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11483` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11483) · [Before (L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11483)

```diff
-             }("web:javascript", VS, JS)), this._instance = tt, this._suppressionRules = null !== (rt = null === (Bt = this._instance.persistence) || void 0 === Bt ? void 0 : Bt.get_property("$error_tracking_suppression_rules")) && void 0 !== rt ? rt : [], this._exceptionStepsConf … [truncated]
+             }("web:javascript", ks, Ys)), this._instance = ZZ, this._suppressionRules = null !== (fZ = null === (QZ = this._instance.persistence) || void 0 === QZ ? void 0 : QZ.get_property("$error_tracking_suppression_rules")) && void 0 !== fZ ? fZ : [], this._exceptionStepsConf … [truncated]
```

#### 322. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11493` → after: `L11493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11493) · [Before (L11493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11493)

```diff
-             const Nt = null !== (rt = null === (Bt = St.errorTracking) || void 0 === Bt ? void 0 : Bt.suppressionRules) && void 0 !== rt ? rt : [],
+             const GZ = null !== (fZ = null === (QZ = sZ.errorTracking) || void 0 === QZ ? void 0 : QZ.suppressionRules) && void 0 !== fZ ? fZ : [],
```

#### 323. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11504` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11504) · [Before (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11504)

```diff
-             return null !== (tt = null != Bt ? Bt : rt) && void 0 !== tt && tt
+             return null !== (ZZ = null != QZ ? QZ : fZ) && void 0 !== ZZ && ZZ
```

#### 324. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11566` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11566) · [Before (L11566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11566)

```diff
-                   return "string" == typeof rt && rt.length > 0 ? rt : void 0
+                   return "string" == typeof fZ && fZ.length > 0 ? fZ : void 0
```

#### 325. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11586` → after: `L11586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11586) · [Before (L11586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11586)

```diff
-               return 0 === rt.length ? tt : XS(XS({}, tt), {}, {
+               return 0 === fZ.length ? ZZ : ns(ns({}, ZZ), {}, {
```

#### 326. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11604` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11604) · [Before (L11604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11604)

```diff
-             return null !== (tt = null === (rt = this._instance.config.error_tracking) || void 0 === rt ? void 0 : rt.exception_steps) && void 0 !== tt ? tt : {}
+             return null !== (ZZ = null === (fZ = this._instance.config.error_tracking) || void 0 === fZ ? void 0 : fZ.exception_steps) && void 0 !== ZZ ? ZZ : {}
```

#### 327. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11636` → after: `L11636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11636) · [Before (L11636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11636)

```diff
-                 return null !== (rt = null === (Bt = tt.stacktrace) || void 0 === Bt ? void 0 : Bt.frames) && void 0 !== rt ? rt : []
+                 return null !== (fZ = null === (QZ = ZZ.stacktrace) || void 0 === QZ ? void 0 : QZ.frames) && void 0 !== fZ ? fZ : []
```

#### 328. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11659) · [Before (L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11659)

```diff
-                 return kt ? Bt === rt : Bt.includes(rt)
+                 return aZ ? QZ === fZ : QZ.includes(fZ)
```

#### 329. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11680` → after: `L11680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11680) · [Before (L11680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11680)

```diff
-               const Nt = null !== (rt = null === (Bt = tt[0].stacktrace) || void 0 === Bt ? void 0 : Bt.frames) && void 0 !== rt ? rt : [],
+               const GZ = null !== (fZ = null === (QZ = ZZ[0].stacktrace) || void 0 === QZ ? void 0 : QZ.frames) && void 0 !== fZ ? fZ : [],
```

#### 330. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11748` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11748) · [Before (L11748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11748)

```diff
-                   const Bt = `Product Tours API could not be loaded, status: ${kt}`;
+                   const QZ = `Product Tours API could not be loaded, status: ${aZ}`;
```

#### 331. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11852` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11852) · [Before (L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11852)

```diff
-                   $set: XS(XS({}, null !== (rt = null === (Bt = tt.properties) || void 0 === Bt ? void 0 : Bt.$set) && void 0 !== rt ? rt : {}), nt)
+                   $set: ns(ns({}, null !== (fZ = null === (QZ = ZZ.properties) || void 0 === QZ ? void 0 : QZ.$set) && void 0 !== fZ ? fZ : {}), CZ)
```

#### 332. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11854` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11854) · [Before (L11854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11854)

```diff
-                   $set_once: XS(XS({}, null !== (kt = null === (St = tt.properties) || void 0 === St ? void 0 : St.$set_once) && void 0 !== kt ? kt : {}), xt)
+                   $set_once: ns(ns({}, null !== (aZ = null === (sZ = ZZ.properties) || void 0 === sZ ? void 0 : sZ.$set_once) && void 0 !== aZ ? aZ : {}), IZ)
```

#### 333. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11856` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11856) · [Before (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11856)

```diff
-                 elements_chain: null !== (Nt = null === (gt = tt.properties) || void 0 === gt ? void 0 : gt.$elements_chain) && void 0 !== Nt ? Nt : "",
+                 elements_chain: null !== (GZ = null === (pZ = ZZ.properties) || void 0 === pZ ? void 0 : pZ.$elements_chain) && void 0 !== GZ ? GZ : "",
```

#### 334. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11892` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11892) · [Before (L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11892)

```diff
-               it = tt => tt.map((tt => "string" == typeof tt ? tt : Mt(tt))).filter((tt => !cB(tt)));
+               uZ = ZZ => ZZ.map((ZZ => "string" == typeof ZZ ? ZZ : vZ(ZZ))).filter((ZZ => !eQ(ZZ)));
```

#### 335. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11950` → after: `L11950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11950) · [Before (L11950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11950)

```diff
-                 !rt.errored && this._bufferedInvocations.length && (wn.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${tt.id}`), this._bufferedInvocations.forEach((tt => this._runWithPreparedSiteAppElements((() => {
+                 !fZ.errored && this._bufferedInvocations.length && (bC.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${ZZ.id}`), this._bufferedInvocations.forEach((ZZ => this._runWithPreparedSiteAppElements((() => {
```

#### 336. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11957` → after: `L11957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11957) · [Before (L11957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11957)

```diff
-               rt.errored = !St, rt.loaded = !0, wn.info(`Site app with id ${tt.id} ${St?"loaded":"errored"}`), kt && Bt()
+               fZ.errored = !sZ, fZ.loaded = !0, bC.info(`Site app with id ${ZZ.id} ${sZ?"loaded":"errored"}`), aZ && QZ()
```

#### 337. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11975` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11975) · [Before (L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11975)

```diff
-               wn.error(`Error while processing buffered events PostHog app with config id ${tt.id}`, Bt), rt.errored = !0
+               bC.error(`Error while processing buffered events PostHog app with config id ${ZZ.id}`, QZ), fZ.errored = !0
```

#### 338. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11997` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L11997) · [Before (L11997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L11997)

```diff
-               wn.error(`Error while processing event ${tt.event} for site app ${Bt.id}`, rt)
+               bC.error(`Error while processing event ${ZZ.event} for site app ${QZ.id}`, fZ)
```

#### 339. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12013` → after: `L12013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12013) · [Before (L12013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12013)

```diff
-                   YB[`__$$ph_site_app_${Lt}`] = this._instance, null === (Nt = YB.__PosthogExtensions__) || void 0 === Nt || null === (gt = Nt.loadSiteApp) || void 0 === gt || gt.call(Nt, this._instance, Yt, (tt => {
+                   NQ[`__$$ph_site_app_${yZ}`] = this._instance, null === (GZ = NQ.__PosthogExtensions__) || void 0 === GZ || null === (pZ = GZ.loadSiteApp) || void 0 === pZ || pZ.call(GZ, this._instance, rZ, (ZZ => {
```

#### 340. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12041` → after: `L12041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12041) · [Before (L12041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12041)

```diff
-             return null !== (tt = null !== (rt = this._instance.config.tracing_headers) && void 0 !== rt ? rt : this._instance.config.addTracingHeaders) && void 0 !== tt ? tt : this._instance.config.__add_tracing_headers
+             return null !== (ZZ = null !== (fZ = this._instance.config.tracing_headers) && void 0 !== fZ ? fZ : this._instance.config.addTracingHeaders) && void 0 !== ZZ ? ZZ : this._instance.config.__add_tracing_headers
```

#### 341. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12073` → after: `L12073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12073) · [Before (L12073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12073)

```diff
-                 url: this._instance.requestRouter.endpointFor(null !== (kt = rt.target) && void 0 !== kt ? kt : "api", Bt),
+                 url: this._instance.requestRouter.endpointFor(null !== (aZ = fZ.target) && void 0 !== aZ ? aZ : "api", QZ),
```

#### 342. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12097` → after: `L12097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12097) · [Before (L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12097)

```diff
-             return null !== (tt = YB.ph_toolbar_state) && void 0 !== tt ? tt : 0
+             return null !== (ZZ = NQ.ph_toolbar_state) && void 0 !== ZZ ? ZZ : 0
```

#### 343. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12109` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12109) · [Before (L12109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12109)

```diff
-             tt = null !== (kt = tt) && void 0 !== kt ? kt : Gr.location, Bt = null !== (St = Bt) && void 0 !== St ? St : Gr.history;
+             ZZ = null !== (aZ = ZZ) && void 0 !== aZ ? aZ : jf.location, QZ = null !== (sZ = QZ) && void 0 !== sZ ? sZ : jf.history;
```

#### 344. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12215) · [Before (L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12215)

```diff
-               Bt && kt && (tt._logInfo(`previewing web experiments ${Bt} && ${kt}`), this.getWebExperiments((tt => {
+               QZ && aZ && (ZZ._logInfo(`previewing web experiments ${QZ} && ${aZ}`), this.getWebExperiments((ZZ => {
```

#### 345. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12236` → after: `L12236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12236) · [Before (L12236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12236)

```diff
-             St && St.length > 0 && (tt._logInfo(`Previewing web experiment [${St[0].name}] with variant [${Bt}]`), this._applyTransforms(St[0].name, Bt, St[0].variants[Bt].transforms))
+             sZ && sZ.length > 0 && (ZZ._logInfo(`Previewing web experiment [${sZ[0].name}] with variant [${QZ}]`), this._applyTransforms(sZ[0].name, QZ, sZ[0].variants[QZ].transforms))
```

#### 346. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12248` → after: `L12248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12248) · [Before (L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12248)

```diff
-               return !(null === (Nt = rt.conditions) || void 0 === Nt ? void 0 : Nt.url) || NU[null !== (gt = null === (Lt = rt.conditions) || void 0 === Lt ? void 0 : Lt.urlMatchType) && void 0 !== gt ? gt : "icontains"](rt.conditions.url, tt)
+               return !(null === (GZ = fZ.conditions) || void 0 === GZ ? void 0 : GZ.url) || sK[null !== (pZ = null === (yZ = fZ.conditions) || void 0 === yZ ? void 0 : yZ.urlMatchType) && void 0 !== pZ ? pZ : "icontains"](fZ.conditions.url, ZZ)
```

#### 347. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12271` → after: `L12271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12271) · [Before (L12271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12271)

```diff
-             Tg.info(`[WebExperiments] ${tt}`, Bt)
+             Yp.info(`[WebExperiments] ${ZZ}`, QZ)
```

#### 348. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12277` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12277) · [Before (L12277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12277)

```diff
-                 tt._logInfo(`applying transform of variant ${Bt} for experiment ${rt} `, kt);
+                 ZZ._logInfo(`applying transform of variant ${QZ} for experiment ${fZ} `, aZ);
```

#### 349. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12303) · [Before (L12303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12303)

```diff
-             bB(rt) || (FB(rt) ? this._isConversationsEnabled = rt : (this._isConversationsEnabled = rt.enabled, this._remoteConfig = rt), this.loadIfEnabled())
+             MQ(fZ) || (EQ(fZ) ? this._isConversationsEnabled = fZ : (this._isConversationsEnabled = fZ.enabled, this._remoteConfig = fZ), this.loadIfEnabled())
```

#### 350. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12402` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12402) · [Before (L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12402)

```diff
-             return null !== (tt = null === (rt = this._conversationsManager) || void 0 === rt ? void 0 : rt.getCurrentTicketId()) && void 0 !== tt ? tt : null
+             return null !== (ZZ = null === (fZ = this._conversationsManager) || void 0 === fZ ? void 0 : fZ.getCurrentTicketId()) && void 0 !== ZZ ? ZZ : null
```

#### 351. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12406) · [Before (L12406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12406)

```diff
-             return null !== (tt = null === (rt = this._conversationsManager) || void 0 === rt ? void 0 : rt.getWidgetSessionId()) && void 0 !== tt ? tt : null
+             return null !== (ZZ = null === (fZ = this._conversationsManager) || void 0 === fZ ? void 0 : fZ.getWidgetSessionId()) && void 0 !== ZZ ? ZZ : null
```

#### 352. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12508-L12510` → after: `L12508-L12510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12508-L12510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12508-L12510) · [Before (L12508-L12510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12508-L12510)

```diff
-                 serviceName: null !== (rt = null == gt ? void 0 : gt["service.name"]) && void 0 !== rt ? rt : null == tt ? void 0 : tt.serviceName,
-                 serviceVersion: null !== (Bt = null == gt ? void 0 : gt["service.version"]) && void 0 !== Bt ? Bt : null == tt ? void 0 : tt.serviceVersion,
-                 environment: null !== (kt = null == gt ? void 0 : gt["deployment.environment"]) && void 0 !== kt ? kt : null == tt ? void 0 : tt.environment,
+                 serviceName: null !== (fZ = null == pZ ? void 0 : pZ["service.name"]) && void 0 !== fZ ? fZ : null == ZZ ? void 0 : ZZ.serviceName,
+                 serviceVersion: null !== (QZ = null == pZ ? void 0 : pZ["service.version"]) && void 0 !== QZ ? QZ : null == ZZ ? void 0 : ZZ.serviceVersion,
+                 environment: null !== (aZ = null == pZ ? void 0 : pZ["deployment.environment"]) && void 0 !== aZ ? aZ : null == ZZ ? void 0 : ZZ.environment,
```

#### 353. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12513-L12514` → after: `L12513-L12514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12513-L12514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12513-L12514) · [Before (L12513-L12514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12513-L12514)

```diff
-                 flushIntervalMs: null !== (St = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== St ? St : 1e4,
-                 maxSeriesPerFlush: null !== (Nt = null == tt ? void 0 : tt.maxSeriesPerFlush) && void 0 !== Nt ? Nt : 1e3
+                 flushIntervalMs: null !== (sZ = null == ZZ ? void 0 : ZZ.flushIntervalMs) && void 0 !== sZ ? sZ : 1e4,
+                 maxSeriesPerFlush: null !== (GZ = null == ZZ ? void 0 : ZZ.maxSeriesPerFlush) && void 0 !== GZ ? GZ : 1e3
```

#### 354. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12590` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12590) · [Before (L12590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12590)

```diff
-                     error: new Error(`metrics request failed with status ${rt}`)
+                     error: new Error(`metrics request failed with status ${fZ}`)
```

#### 355. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12596` → after: `L12596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12596) · [Before (L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12596)

```diff
-                       error: null !== (Bt = tt.error) && void 0 !== Bt ? Bt : new Error(`metrics request failed with status ${rt}`)
+                       error: null !== (QZ = ZZ.error) && void 0 !== QZ ? QZ : new Error(`metrics request failed with status ${fZ}`)
```

#### 356. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L12729` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/333.js#L12729) · [Before (L12729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/333.js#L12729)

```diff
-                   nt = Bt.apply(this === St ? tt : this, xt)
+                   CZ = QZ.apply(this === sZ ? ZZ : this, IZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43051: (tt, rt, Bt) => {
+   43529: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L8-L11)

```diff
-     var kt = Bt(8159),
-       St = Bt(13672),
-       Nt = Bt(1465),
-       gt = Bt(13665);
+     var aZ = QZ(8451),
+       sZ = QZ(13968),
+       GZ = QZ(1514),
+       pZ = QZ(13962);
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L17)

```diff
-         src: [`${Nt.clientSideServerUrls.staticUrl}/sounds/music/${tt}.mp3`],
+         src: [`${GZ.clientSideServerUrls.staticUrl}/sounds/music/${ZZ}.mp3`],
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L22)

```diff
-         const rt = (0, St.v)(tt);
+         const fZ = (0, sZ.q)(ZZ);
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L28)

```diff
-       const nt = rt ? dt.play() : dt.play(gt.e);
+       const CZ = fZ ? gZ.play() : gZ.play(pZ.b);
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L32)

```diff
-         return rt || tt > 0 ? tt : xt
+         return fZ || ZZ > 0 ? ZZ : IZ
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L45)

```diff
-           console.error(`Could not play docs sound ${tt}`, Bt), it(!0)
+           console.error(`Could not play docs sound ${ZZ}`, QZ), uZ(!0)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/334.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/334.js#L62)

```diff
-         wZ: () => {
+         eW: () => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (2282 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   43657: (tt, rt, Bt) => {
+   44138: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7-L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L7-L8)

```diff
-       e: () => Dt,
-       h: () => Yt
+       f: () => rZ
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10-L13) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L10-L13)

```diff
-     var kt = Bt(43462),
-       St = Bt(43394),
-       Nt = Bt(43596),
-       gt = Bt(43492);
+     var aZ = QZ(43913),
+       sZ = QZ(43838),
+       GZ = QZ(44086),
+       pZ = QZ(43952);
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L15)

```diff
-       get Irt() {
+       get efZ() {
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L25)

```diff
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, gt.e)(), tt && tt.ert ? this._engine = tt.ert().eW() : this._engine = tt, this._updatable = Bt, this._instanced = Lt, this._divisor = Dt || 1, this._label = dt, rt instanceof kt.d ? (this._data = null, this._buffer = r … [truncated]
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, pZ.e)(), ZZ && ZZ.WfZ ? this._engine = ZZ.WfZ().qJ() : this._engine = ZZ, this._updatable = QZ, this._instanced = yZ, this._divisor = NZ || 1, this._label = gZ, fZ instanceof aZ.d ? (this._data = null, this._buffer = f … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L30-L31) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L30-L31)

```diff
-         const Lt = Nt ? rt : rt * Float32Array.BYTES_PER_ELEMENT,
-           Dt = kt ? Nt ? kt : kt * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         const yZ = GZ ? fZ : fZ * Float32Array.BYTES_PER_ELEMENT,
+           NZ = aZ ? GZ ? aZ : aZ * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L55)

```diff
-           St.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+           sZ.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L63)

```diff
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, tt, kt ? rt : rt * Float32Array.BYTES_PER_ELEMENT, Bt ? Bt * this.byteStride : void 0), this._data = 0 === rt && void 0 === Bt ? tt : null)
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ZZ, aZ ? fZ : fZ * Float32Array.BYTES_PER_ELEMENT, QZ ? QZ * this.byteStride : void 0), this._data = 0 === fZ && void 0 === QZ ? ZZ : null)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L73)

```diff
-       get Irt() {
+       get efZ() {
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L96-L97` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L96-L97) · [Before (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L96-L97)

```diff
-         const Xt = (0, Nt.o)(this.type);
-         ft ? (this._size = Ut || (gt ? gt / Xt : Dt(Bt)), this.byteStride = gt || this._buffer.byteStride || this._size * Xt, this.byteOffset = nt || 0) : (this._size = Ut || gt || Dt(Bt), this.byteStride = gt ? gt * Xt : this._buffer.byteStride || this._size * Xt, this.byteOffse … [truncated]
+         const nZ = (0, GZ.m)(this.type);
+         zZ ? (this._size = KZ || (pZ ? pZ / nZ : NZ(QZ)), this.byteStride = pZ || this._buffer.byteStride || this._size * nZ, this.byteOffset = CZ || 0) : (this._size = KZ || pZ || NZ(QZ), this.byteStride = pZ ? pZ * nZ : this._buffer.byteStride || this._size * nZ, this.byteOffse … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L118) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L118)

```diff
-             throw new Error(`Invalid vertex buffer type '${tt}'`)
+             throw new Error(`Invalid vertex buffer type '${ZZ}'`)
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L138)

```diff
-         return Bt ? (0, Nt.n)(Bt, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, tt, rt) : null
+         return QZ ? (0, GZ.j)(QZ, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ZZ, fZ) : null
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L147)

```diff
-         return this.byteStride / (0, Nt.o)(this.type)
+         return this.byteStride / (0, GZ.m)(this.type)
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L149-L150` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L149-L150) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L149-L150)

```diff
-       gBt() {
-         return this.byteOffset / (0, Nt.o)(this.type)
+       UfZ() {
+         return this.byteOffset / (0, GZ.m)(this.type)
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L153)

```diff
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Nt.o)(this.type) : this._size
+         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, GZ.m)(this.type) : this._size
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L175)

```diff
-         (0, Nt.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, tt, this.normalized, ((tt, Bt) => {
+         (0, GZ.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ZZ, this.normalized, ((ZZ, QZ) => {
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L212)

```diff
-   43596: (tt, rt, Bt) => {
+   44086: (ZZ, fZ, QZ) => {
```

#### 18. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L217-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L218-L219) · [Before (L217-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L217-L219)

```diff
-       n: () => Dt,
-       o: () => Lt,
-       r: () => dt
+       m: () => yZ,
+       o: () => gZ
```

#### 19. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L222` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L221-L222) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L221-L222)

```diff
-     var kt = Bt(43394),
-       St = Bt(43603);
+     var aZ = QZ(43838),
+       sZ = QZ(44092);
```

#### 20. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L228) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L228)

```diff
-           return kt && (rt = Math.max(rt / 127, -1)), rt
+           return aZ && (fZ = Math.max(fZ / 127, -1)), fZ
```

#### 21. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L232)

```diff
-           return kt && (rt /= 255), rt
+           return aZ && (fZ /= 255), fZ
```

#### 22. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L236) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L236)

```diff
-           return kt && (rt = Math.max(rt / 32767, -1)), rt
+           return aZ && (fZ = Math.max(fZ / 32767, -1)), fZ
```

#### 23. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L240)

```diff
-           return kt && (rt /= 65535), rt
+           return aZ && (fZ /= 65535), fZ
```

#### 24. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L243) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L243)

```diff
-           return (0, St.b)(tt.getUint16(Bt, !0));
+           return (0, sZ.d)(ZZ.getUint16(QZ, !0));
```

#### 25. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L251)

```diff
-           throw new Error(`Invalid component type ${rt}`)
+           throw new Error(`Invalid component type ${fZ}`)
```

#### 26. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L270) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L270)

```diff
-           tt.setUint16(Bt, (0, St.h)(Nt), !0);
+           ZZ.setUint16(QZ, (0, sZ.f)(GZ), !0);
```

#### 27. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L282)

```diff
-           throw new Error(`Invalid component type ${rt}`)
+           throw new Error(`Invalid component type ${fZ}`)
```

#### 28. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L300) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L300)

```diff
-           throw new Error(`Invalid type '${tt}'`)
+           throw new Error(`Invalid type '${ZZ}'`)
```

#### 29. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L344) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L344)

```diff
-           return 0 !== (3 & rt) && (kt.d.Warn("Float array must be aligned to 4-bytes border"), dt = !0), dt ? new Float32Array(tt.buffer.slice(rt, rt + nt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, rt, nt)
+           return 0 !== (3 & fZ) && (aZ.b.Warn("Float array must be aligned to 4-bytes border"), gZ = !0), gZ ? new Float32Array(ZZ.buffer.slice(fZ, fZ + CZ * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(ZZ.buffer, fZ, CZ)
```

#### 30. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L371)

```diff
-               throw new Error(`Invalid component type '${tt}'`)
+               throw new Error(`Invalid component type '${ZZ}'`)
```

#### 31. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L402)

```diff
-       return 1 !== dt && 0 !== (Mt & dt - 1) && (kt.d.Warn("Array must be aligned to border of element size. Data will be copied."), Dt = !0), Dt ? new xt(Ut.slice(Mt, Mt + nt * dt)) : new xt(Ut, Mt, nt)
+       return 1 !== gZ && 0 !== (vZ & gZ - 1) && (aZ.b.Warn("Array must be aligned to border of element size. Data will be copied."), NZ = !0), NZ ? new IZ(KZ.slice(vZ, vZ + CZ * gZ)) : new IZ(KZ, vZ, CZ)
```

#### 32. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L415` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L415) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L415)

```diff
-         if (0 !== (3 & rt)) return kt.d.Warn("Float array must be aligned to 4-bytes border"), void dt.set(new Float32Array(tt.buffer.slice(rt, rt + nt * Float32Array.BYTES_PER_ELEMENT)));
+         if (0 !== (3 & fZ)) return aZ.b.Warn("Float array must be aligned to 4-bytes border"), void gZ.set(new Float32Array(ZZ.buffer.slice(fZ, fZ + CZ * Float32Array.BYTES_PER_ELEMENT)));
```

#### 33. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L433)

```diff
-   43462: (tt, rt, Bt) => {
+   43913: (ZZ, fZ, QZ) => {
```

#### 34. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L447)

```diff
-   43724: (tt, rt, Bt) => {
+   44201: (ZZ, fZ, QZ) => {
```

#### 35. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L449) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L449)

```diff
-       b: () => it
+       c: () => uZ
```

#### 36. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L462` → after: `L451-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L451-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L451-L462) · [Before (L451-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L451-L462)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43631),
-       gt = Bt(43367),
-       Lt = Bt(43504),
-       Yt = Bt(43732),
-       Dt = Bt(43394),
-       dt = Bt(43417),
-       xt = Bt(43734),
-       nt = Bt(43706),
-       Ut = Bt(43486),
-       Mt = Bt(43558);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(44115),
+       pZ = QZ(43819),
+       yZ = QZ(43968),
+       rZ = QZ(44209),
+       NZ = QZ(43838),
+       gZ = QZ(43862),
+       IZ = QZ(44215),
+       CZ = QZ(44180),
+       KZ = QZ(43946),
+       vZ = QZ(44045);
```

#### 37. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L465) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L465)

```diff
-       let rt, Bt, it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot, jt, Pt, ct, bt, mt, yt, Ft = Yt.d,
+       let fZ, QZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ, XZ, dZ = rZ.e,
```

#### 38. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L506) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L506)

```diff
-           if (this.mode === tt.PERSPECTIVE_CAMERA) this.fovMode === tt.FOVMODE_VERTICAL_FIXED ? (Bt = 2 * this.minZ * Math.tan(this.fov / 2), rt = this.eW().getAspectRatio(this) * Bt) : (rt = 2 * this.minZ * Math.tan(this.fov / 2), Bt = rt / this.eW().getAspectRatio(this));
+           if (this.mode === ZZ.PERSPECTIVE_CAMERA) this.fovMode === ZZ.FOVMODE_VERTICAL_FIXED ? (QZ = 2 * this.minZ * Math.tan(this.fov / 2), fZ = this.qJ().getAspectRatio(this) * QZ) : (fZ = 2 * this.minZ * Math.tan(this.fov / 2), QZ = fZ / this.qJ().getAspectRatio(this));
```

#### 39. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L508-L509` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L508-L509) · [Before (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L508-L509)

```diff
-             const tt = this.eW().getRenderWidth() / 2,
-               kt = this.eW().getRenderHeight() / 2;
+             const ZZ = this.qJ().getRenderWidth() / 2,
+               aZ = this.qJ().getRenderHeight() / 2;
```

#### 40. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L564)

```diff
-           (0, Ut.b)(), super(rt, St, !1), this.inputs = (0, kt.k)(this, pt), this._position = (0, kt.k)(this, st, Lt.o.Zero()), this._upVector = ((0, kt.k)(this, Ct), (0, kt.k)(this, Vt, Lt.o.Up())), this.oblique = ((0, kt.k)(this, Tt), null), this._orthoLeft = null, this._orthoR … [truncated]
+           (0, KZ.c)(), super(fZ, sZ, !1), this.inputs = (0, aZ.i)(this, EZ), this._position = (0, aZ.i)(this, tZ, yZ.l.Zero()), this._upVector = ((0, aZ.i)(this, iZ), (0, aZ.i)(this, HZ, yZ.l.Up())), this.oblique = ((0, aZ.i)(this, PZ), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L579)

```diff
-           return "vU"
+           return "Nv"
```

#### 42. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L608)

```diff
-           super._initCache(), this._cache.position = new Lt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Lt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+           super._initCache(), this._cache.position = new yZ.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new yZ.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L611)

```diff
-           tt || super._updateCache(), this._cache.position.Htt(this.position), this._cache.upVector.Htt(this.upVector)
+           ZZ || super._updateCache(), this._cache.position.MZZ(this.position), this._cache.upVector.MZZ(this.upVector)
```

#### 44. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L623) · [Before (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L623)

```diff
-           const kt = this.eW();
+           const aZ = this.qJ();
```

#### 45. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L658) · [Before (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L658)

```diff
-           return !tt.isReusable() && this._postProcesses.indexOf(tt) > -1 ? (Dt.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == rt || rt < 0 ? this._postProcesses.push(tt) : null === this._postProcesses[rt] ? this._postProcesses[rt] = tt : … [truncated]
+           return !ZZ.isReusable() && this._postProcesses.indexOf(ZZ) > -1 ? (NZ.b.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == fZ || fZ < 0 ? this._postProcesses.push(ZZ) : null === this._postProcesses[fZ] ? this._postProcesses[fZ] = ZZ : … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L667) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L667)

```diff
-           return Lt.b.Identity()
+           return yZ.c.Identity()
```

#### 47. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L670) · [Before (L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L670)

```diff
-           return !tt && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.ert().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+           return !ZZ && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.WfZ().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L682-L683` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L682-L683) · [Before (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L682-L683)

```diff
-           const kt = this.eW(),
-             St = this.ert(),
+           const aZ = this.qJ(),
+             sZ = this.WfZ(),
```

#### 49. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L687)

```diff
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = kt.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), rt = St.useRightHandedSystem ? Lt.b.PerspectiveFovRHToRef … [truncated]
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = aZ.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), fZ = sZ.useRightHandedSystem ? yZ.c.PerspectiveFovRHToRef … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L691)

```diff
-             St.useRightHandedSystem ? this.oblique ? Lt.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -tt, this.orthoRight ?? tt, this.orthoBottom ?? -rt, this.orthoTop ?? rt, Nt ? Bt : this.minZ, Nt ? this.minZ : Bt, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             sZ.useRightHandedSystem ? this.oblique ? yZ.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ZZ, this.orthoRight ?? ZZ, this.orthoBottom ?? -fZ, this.orthoTop ?? fZ, GZ ? QZ : this.minZ, GZ ? this.minZ : QZ, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L699) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L699)

```diff
-           return (this.radius || (this.target ? Lt.o.Distance(this.position, this.target) : this.position.length())) + tt
+           return (this.radius || (this.target ? yZ.l.Distance(this.position, this.target) : this.position.length())) + ZZ
```

#### 52. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L717) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L717)

```diff
-           throw (0, dt.m)("Ray")
+           throw (0, gZ.i)("Ray")
```

#### 53. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L720) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L720)

```diff
-           throw (0, dt.m)("Ray")
+           throw (0, gZ.i)("Ray")
```

#### 54. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L724)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.ert().stopAnimation(this), this.ert().removeCame … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.WfZ().stopAnimation(this), this.WfZ().removeCame … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L743)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.ert().eW().releaseRenderPassId(this.renderPassId), super.dispose(rt, Bt)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.WfZ().qJ().releaseRenderPassId(this.renderPassId), super.dispose(fZ, QZ)
```

#### 56. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L780)

```diff
-           return Lt.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.eW().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return yZ.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.qJ().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L789) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L789)

```diff
-           for (let tt = 0; tt < this._rigCameras.length; tt++) this._rigCameras[tt].minZ = this.minZ, this._rigCameras[tt].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[tt].fov = this.fov, this._rigCameras[tt].upVector.Htt(this.upVector);
+           for (let ZZ = 0; ZZ < this._rigCameras.length; ZZ++) this._rigCameras[ZZ].minZ = this.minZ, this._rigCameras[ZZ].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ZZ].fov = this.fov, this._rigCameras[ZZ].upVector.MZZ(this.upVector);
```

#### 58. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L794-L795` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L794-L795) · [Before (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L794-L795)

```diff
-           const tt = Mt.c.Serialize(this);
-           return tt.uniqueId = this.uniqueId, tt.type = this.getClassName(), this.parent && this.parent._serializeAsParent(tt), this.inputs && this.inputs.serialize(tt), Mt.c.AppendSerializedAnimations(this, tt), tt.Kn = this.serializeAnimationRanges(), tt.isEnabled = this.isEnab … [truncated]
+           const ZZ = vZ.b.Serialize(this);
+           return ZZ.uniqueId = this.uniqueId, ZZ.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ZZ), this.inputs && this.inputs.serialize(ZZ), vZ.b.AppendSerializedAnimations(this, ZZ), ZZ.PC = this.serializeAnimationRanges(), ZZ.isEnabled = this.isEnab … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L799)

```diff
-           const kt = Mt.c.Clone(tt.GetConstructorFromName(this.getClassName(), rt, this.ert(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const aZ = vZ.b.Clone(ZZ.GetConstructorFromName(this.getClassName(), fZ, this.WfZ(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 60. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L803) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L803)

```diff
-           const rt = Lt.o.Zero();
+           const fZ = yZ.l.Zero();
```

#### 61. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L810) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L810)

```diff
-           Lt.o.TransformNormalToRef(tt, this.getWorldMatrix(), rt)
+           yZ.l.TransformNormalToRef(ZZ, this.getWorldMatrix(), fZ)
```

#### 62. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L815)

```diff
-           const gt = Yt.d.Construct(rt, Bt, kt, {
+           const pZ = rZ.e.Construct(fZ, QZ, aZ, {
```

#### 63. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L825)

```diff
-           let tt = this.ert().useRightHandedSystem ? -1 : 1;
+           let ZZ = this.WfZ().useRightHandedSystem ? -1 : 1;
```

#### 64. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L830)

```diff
-         rt = [(0, St.C)("position")], Bt = [(0, St.C)("upVector")], it = [(0, St.G)()], Wt = [(0, St.G)()], ft = [(0, St.G)()], Kt = [(0, St.G)()], Zt = [(0, St.G)()], Xt = [(0, St.G)()], Qt = [(0, St.G)()], wt = [(0, St.G)()], ht = [(0, St.G)()], Ot = [(0, St.G)()], jt = [(0, St … [truncated]
+         fZ = [(0, sZ.A)("position")], QZ = [(0, sZ.A)("upVector")], uZ = [(0, sZ.B)()], qZ = [(0, sZ.B)()], zZ = [(0, sZ.B)()], hZ = [(0, sZ.B)()], oZ = [(0, sZ.B)()], nZ = [(0, sZ.B)()], JZ = [(0, sZ.B)()], cZ = [(0, sZ.B)()], bZ = [(0, sZ.B)()], AZ = [(0, sZ.B)()], WZ = [(0, sZ … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L840) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L840)

```diff
-         }, null, pt), (0, kt.g)(tt, null, Wt, {
+         }, null, EZ), (0, aZ.h)(ZZ, null, qZ, {
```

#### 66. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L850)

```diff
-         }, null, pt), (0, kt.g)(tt, null, ft, {
+         }, null, EZ), (0, aZ.h)(ZZ, null, zZ, {
```

#### 67. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L860) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L860)

```diff
-         }, null, pt), (0, kt.g)(tt, null, Kt, {
+         }, null, EZ), (0, aZ.h)(ZZ, null, hZ, {
```

#### 68. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L870) · [Before (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L870)

```diff
-         }, null, pt), (0, kt.g)(tt, null, ht, {
+         }, null, EZ), (0, aZ.h)(ZZ, null, bZ, {
```

#### 69. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L880)

```diff
-         }, null, pt), (0, kt.g)(tt, null, Ot, {
+         }, null, EZ), (0, aZ.h)(ZZ, null, AZ, {
```

#### 70. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L890) · [Before (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L890)

```diff
-         }, null, pt), (0, kt.g)(null, null, rt, {
+         }, null, EZ), (0, aZ.h)(null, null, fZ, {
```

#### 71. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L903) · [Before (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L903)

```diff
-         }, st, Ct), (0, kt.g)(null, null, Bt, {
+         }, tZ, iZ), (0, aZ.h)(null, null, QZ, {
```

#### 72. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L916) · [Before (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L916)

```diff
-         }, Vt, Tt), (0, kt.g)(null, null, Zt, {
+         }, HZ, PZ), (0, aZ.h)(null, null, oZ, {
```

#### 73. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L929) · [Before (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L929)

```diff
-         }, ut, Jt), (0, kt.g)(null, null, Xt, {
+         }, UZ, kZ), (0, aZ.h)(null, null, nZ, {
```

#### 74. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L942) · [Before (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L942)

```diff
-         }, At, qt), (0, kt.g)(null, null, Qt, {
+         }, VZ, DZ), (0, aZ.h)(null, null, JZ, {
```

#### 75. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L955) · [Before (L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L955)

```diff
-         }, zt, lt), (0, kt.g)(null, null, wt, {
+         }, YZ, OZ), (0, aZ.h)(null, null, cZ, {
```

#### 76. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L968` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L968) · [Before (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L968)

```diff
-         }, ot, et), (0, kt.g)(null, null, jt, {
+         }, FZ, TZ), (0, aZ.h)(null, null, WZ, {
```

#### 77. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L981) · [Before (L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L981)

```diff
-         }, Ht, vt), (0, kt.g)(null, null, Pt, {
+         }, RZ, mZ), (0, aZ.h)(null, null, SZ, {
```

#### 78. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L994) · [Before (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L994)

```diff
-         }, It, Gt), (0, kt.g)(null, null, ct, {
+         }, lZ, xZ), (0, aZ.h)(null, null, LZ, {
```

#### 79. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1007` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1007) · [Before (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1007)

```diff
-         }, Rt, Et), (0, kt.g)(null, null, bt, {
+         }, wZ, jZ), (0, aZ.h)(null, null, eZ, {
```

#### 80. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1020) · [Before (L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1020)

```diff
-         }, tr, rr), (0, kt.g)(null, null, mt, {
+         }, BZ, Zf), (0, aZ.h)(null, null, MZ, {
```

#### 81. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1033) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1033)

```diff
-         }, Br, kr), (0, kt.g)(null, null, yt, {
+         }, ff, Qf), (0, aZ.h)(null, null, XZ, {
```

#### 82. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1053) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1053)

```diff
-         throw (0, dt.m)("UniversalCamera")
+         throw (0, gZ.i)("UniversalCamera")
```

#### 83. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1057) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1057)

```diff
-   43720: (tt, rt, Bt) => {
+   44194: (ZZ, fZ, QZ) => {
```

#### 84. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1061-L1066` → after: `L1061-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1061-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1061-L1066) · [Before (L1061-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1061-L1066)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43504),
-       gt = Bt(43724),
-       Lt = Bt(43508),
-       Yt = Bt(43738);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(43968),
+       pZ = QZ(44201),
+       yZ = QZ(43977),
+       rZ = QZ(44220);
```

#### 85. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1069)

```diff
-         this._cameraPosition = rt, this._behavior = Bt, this.activeInput = !1, this.speed = 1, this.zoomSpeed = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panIner … [truncated]
+         this._cameraPosition = fZ, this._behavior = QZ, this.activeInput = !1, this.speed = 1, this.zoomSpeed = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panIner … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1072` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1072) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1072)

```diff
-         const tt = this._scene.eW().getDeltaTime(),
+         const ZZ = this._scene.qJ().getDeltaTime(),
```

#### 87. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1091) · [Before (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1091)

```diff
-         const rt = this._scene.eW().getDeltaTime(),
+         const fZ = this._scene.qJ().getDeltaTime(),
```

#### 88. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1102) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1102)

```diff
-         return tt > 0 ? tt : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+         return ZZ > 0 ? ZZ : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
```

#### 89. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1106) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1106)

```diff
-         const St = this._scene.eW().getDeltaTime(),
+         const sZ = this._scene.qJ().getDeltaTime(),
```

#### 90. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1112` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1112) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1112)

```diff
-           kt += rt / Nt * (tt > 0 ? (1 - gt) / tt : 1)
+           aZ += fZ / GZ * (ZZ > 0 ? (1 - pZ) / ZZ : 1)
```

#### 91. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1256-L1257` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1256-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1256-L1257) · [Before (L1256-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1256-L1257)

```diff
-     const nt = Nt.b.Zero(),
-       Ut = Nt.c.Identity();
+     const CZ = GZ.c.Zero(),
+       KZ = GZ.e.Identity();
```

#### 92. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1260) · [Before (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1260)

```diff
-       let rt, Bt, Dt, dt, Mt = gt.b,
+       let fZ, QZ, NZ, gZ, vZ = pZ.c,
```

#### 93. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1277) · [Before (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1277)

```diff
-           super(tt, rt, Bt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Nt.o(0, 0, 0), this.cameraRotation = new Nt.k(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, kt.k)(this, it, !1), this.rotation = (( … [truncated]
+           super(ZZ, fZ, QZ, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new GZ.l(0, 0, 0), this.cameraRotation = new GZ.j(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, aZ.i)(this, uZ, !1), this.rotation = (( … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1281-L1282` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1281-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1281-L1282) · [Before (L1281-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1281-L1282)

```diff
-           const rt = Nt.h.uF[0],
-             Bt = Nt.h.uF[1];
+           const fZ = GZ.h.lH[0],
+             QZ = GZ.h.lH[1];
```

#### 95. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1300) · [Before (L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1300)

```diff
-           super._initCache(), this._cache.lockedTarget = new Nt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Nt.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Nt.c(Number.MAX_VALUE, Number.MAX_V … [truncated]
+           super._initCache(), this._cache.lockedTarget = new GZ.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new GZ.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new GZ.e(Number.MAX_VALUE, Number.MAX_V … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1305) · [Before (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1305)

```diff
-           rt ? this._cache.lockedTarget ? this._cache.lockedTarget.Htt(rt) : this._cache.lockedTarget = rt.clone() : this._cache.lockedTarget = null, this._cache.rotation.Htt(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.Htt(this.rotationQuaternion)
+           fZ ? this._cache.lockedTarget ? this._cache.lockedTarget.MZZ(fZ) : this._cache.lockedTarget = fZ.clone() : this._cache.lockedTarget = null, this._cache.rotation.MZZ(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.MZZ(this.rotationQuaternion)
```

#### 97. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1313) · [Before (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1313)

```diff
-           const tt = this.eW();
+           const ZZ = this.qJ();
```

#### 98. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1317) · [Before (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1317)

```diff
-           this.upVector.normalize(), this._initialFocalDistance = tt.subtract(this.position).length(), this.position.z === tt.z && (this.position.z += Lt.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.ert().useRightHandedSystem ? Nt.b.LookAtRH … [truncated]
+           this.upVector.normalize(), this._initialFocalDistance = ZZ.subtract(this.position).length(), this.position.z === ZZ.z && (this.position.z += yZ.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.WfZ().useRightHandedSystem ? GZ.c.LookAtRH … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1319` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1319) · [Before (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1319)

```diff
-           Nt.c.FromRotationMatrixToRef(nt, rt), rt.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
+           GZ.e.FromRotationMatrixToRef(CZ, fZ), fZ.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 100. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1334-L1335` → after: `L1334-L1335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1334-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1334-L1335) · [Before (L1334-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1334-L1335)

```diff
-           if (this.parent) return this.parent.getWorldMatrix().invertToRef(Nt.h.Matrix[0]), Nt.o.TransformNormalToRef(this.cameraDirection, Nt.h.Matrix[0], Nt.h.uF[0]), this._deferredPositionUpdate.addInPlace(Nt.h.uF[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
-           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.Htt(this._deferredPositionUpdate)
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(GZ.h.Matrix[0]), GZ.l.TransformNormalToRef(this.cameraDirection, GZ.h.Matrix[0], GZ.h.lH[0]), this._deferredPositionUpdate.addInPlace(GZ.h.lH[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.MZZ(this._deferredPositionUpdate)
```

#### 101. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1340` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1340) · [Before (L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1340)

```diff
-           tt.panAccumulatedPixels.addInPlace(this.cameraDirection), tt.rotationAccumulatedPixels.x += this.cameraRotation.x, tt.rotationAccumulatedPixels.y += this.cameraRotation.y, tt.computeCurrentFrameDeltas(), this.cameraDirection.Htt(tt.panDeltaCurrentFrame), this.cameraRota … [truncated]
+           ZZ.panAccumulatedPixels.addInPlace(this.cameraDirection), ZZ.rotationAccumulatedPixels.x += this.cameraRotation.x, ZZ.rotationAccumulatedPixels.y += this.cameraRotation.y, ZZ.computeCurrentFrameDeltas(), this.cameraDirection.MZZ(ZZ.panDeltaCurrentFrame), this.cameraRota … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1346) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1346)

```diff
-           if (this._deferredUpdated = !1, this._deferredRotationUpdate.Htt(this.rotation), this._deferredPositionUpdate.Htt(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.Htt(this.rotationQuaternion), St && this._updatePosition(), gt) {
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.MZZ(this.rotation), this._deferredPositionUpdate.MZZ(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.MZZ(this.rotationQuaternion), sZ && this._updatePosition(), pZ) {
```

#### 103. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1351-L1352` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1351-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1351-L1352) · [Before (L1351-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1351-L1352)

```diff
-             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.Htt(this._deferredRotationUpdate), this.rotationQuaternion) {
-               this._deferredRotationUpdate.lengthSquared() && (Nt.c.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.MZZ(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (GZ.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1358) · [Before (L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1358)

```diff
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Nt.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : GZ.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 105. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1361) · [Before (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1361)

```diff
-           return Nt.o.TransformNormalToRef(Nt.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           return GZ.l.TransformNormalToRef(GZ.l.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 106. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1364) · [Before (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1364)

```diff
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1367) · [Before (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1367)

```diff
-           if (this.ert().useRightHandedSystem ? Nt.b.LookAtRHToRef(tt, rt, Bt, this._viewMatrix) : Nt.b.LookAtLHToRef(tt, rt, Bt, this._viewMatrix), this.parent) {
+           if (this.WfZ().useRightHandedSystem ? GZ.c.LookAtRHToRef(ZZ, fZ, QZ, this._viewMatrix) : GZ.c.LookAtLHToRef(ZZ, fZ, QZ, this._viewMatrix), this.parent) {
```

#### 108. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1373-L1375` → after: `L1373-L1375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1373-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1373-L1375) · [Before (L1373-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1373-L1375)

```diff
-           if (this.cameraRigMode !== gt.b.RIG_MODE_NONE) {
-             const Bt = new tt(rt, this.position.clone(), this.ert());
-             return Bt.isRigCamera = !0, Bt.rigParent = this, this.cameraRigMode === gt.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Nt.c), Bt._cameraRigParams = {}, Bt.rotationQuaternion = new Nt.c), Bt.mode = this.mode, Bt.orthoLeft = this.orthoLef … [truncated]
+           if (this.cameraRigMode !== pZ.c.RIG_MODE_NONE) {
+             const QZ = new ZZ(fZ, this.position.clone(), this.WfZ());
+             return QZ.isRigCamera = !0, QZ.rigParent = this, this.cameraRigMode === pZ.c.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new GZ.e), QZ._cameraRigParams = {}, QZ.rotationQuaternion = new GZ.e), QZ.mode = this.mode, QZ.orthoLeft = this.orthoLef … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1383-L1389` → after: `L1383-L1389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1383-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1383-L1389) · [Before (L1383-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1383-L1389)

```diff
-             case gt.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case gt.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case gt.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case gt.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case gt.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Bt = this.cameraRigMode === gt.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 kt = this.cameraRigMode === gt.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+             case pZ.c.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case pZ.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case pZ.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case pZ.c.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case pZ.c.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const QZ = this.cameraRigMode === pZ.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 aZ = this.cameraRigMode === pZ.c.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
```

#### 110. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1393-L1394` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1393-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1393-L1394) · [Before (L1393-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1393-L1394)

```diff
-             case gt.b.RIG_MODE_VR:
-               tt.rotationQuaternion && rt.rotationQuaternion && this.rotationQuaternion ? (tt.rotationQuaternion.Htt(this.rotationQuaternion), rt.rotationQuaternion.Htt(this.rotationQuaternion)) : (tt.rotation.Htt(this.rotation), rt.rotation.Htt(this.rotation)), tt.position.Htt(t … [truncated]
+             case pZ.c.RIG_MODE_VR:
+               ZZ.rotationQuaternion && fZ.rotationQuaternion && this.rotationQuaternion ? (ZZ.rotationQuaternion.MZZ(this.rotationQuaternion), fZ.rotationQuaternion.MZZ(this.rotationQuaternion)) : (ZZ.rotation.MZZ(this.rotation), fZ.rotation.MZZ(this.rotation)), ZZ.position.MZZ(t … [truncated]
```

#### 111. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1401) · [Before (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1401)

```diff
-           Nt.b.TranslationToRef(-kt.x, -kt.y, -kt.z, tt._TargetTransformMatrix), tt._TargetTransformMatrix.multiplyToRef(Nt.b.RotationAxis(Bt.upVector, rt), tt._RigCamTransformMatrix), Nt.b.TranslationToRef(kt.x, kt.y, kt.z, tt._TargetTransformMatrix), tt._RigCamTransformMatrix.m … [truncated]
+           GZ.c.TranslationToRef(-aZ.x, -aZ.y, -aZ.z, ZZ._TargetTransformMatrix), ZZ._TargetTransformMatrix.multiplyToRef(GZ.c.RotationAxis(QZ.upVector, fZ), ZZ._RigCamTransformMatrix), GZ.c.TranslationToRef(aZ.x, aZ.y, aZ.z, ZZ._TargetTransformMatrix), ZZ._RigCamTransformMatrix.m … [truncated]
```

#### 112. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1408) · [Before (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1408)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.C)()], Dt = [(0, St.G)()], dt = [(0, St.s)("lockedTargetId")], (0, kt.g)(null, null, rt, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.A)()], NZ = [(0, sZ.B)()], gZ = [(0, sZ.t)("lockedTargetId")], (0, aZ.h)(null, null, fZ, {
```

#### 113. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1421) · [Before (L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1421)

```diff
-         }, it, Wt), (0, kt.g)(null, null, Bt, {
+         }, uZ, qZ), (0, aZ.h)(null, null, QZ, {
```

#### 114. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1434) · [Before (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1434)

```diff
-         }, ft, Kt), (0, kt.g)(null, null, Dt, {
+         }, zZ, hZ), (0, aZ.h)(null, null, NZ, {
```

#### 115. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1447` → after: `L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1447) · [Before (L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1447)

```diff
-         }, Zt, Xt), (0, kt.g)(null, null, dt, {
+         }, oZ, nZ), (0, aZ.h)(null, null, gZ, {
```

#### 116. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1466` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1466) · [Before (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1466)

```diff
-       })(), tt._RigCamTransformMatrix = new Nt.b, tt._TargetTransformMatrix = new Nt.b, tt._TargetFocalPoint = new Nt.o, tt
+       })(), ZZ._RigCamTransformMatrix = new GZ.c, ZZ._TargetTransformMatrix = new GZ.c, ZZ._TargetFocalPoint = new GZ.l, ZZ
```

#### 117. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1468-L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1468-L1469)

```diff
-     var it = Bt(43394),
-       Wt = Bt(43558),
+     var uZ = QZ(43838),
+       qZ = QZ(44045),
```

#### 118. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1477) · [Before (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1477)

```diff
-         this.attached[rt] ? it.d.Warn("camera input of type " + rt + " already exists on camera") : (this.attached[rt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+         this.attached[fZ] ? uZ.b.Warn("camera input of type " + fZ + " already exists on camera") : (this.attached[fZ] = ZZ, ZZ.camera = this.camera, ZZ.checkInputs && (this.checkInputs = this._addCheckInputs(ZZ.checkInputs.bind(ZZ))), this.attachedToElement && ZZ.attachControl(t … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1503) · [Before (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1503)

```diff
-           tt = !gt.b.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
+           ZZ = !pZ.c.ForceAttachControlToAlwaysPreventDefault && ZZ, this.attachedToElement = !0, this.noPreventDefault = ZZ;
```

#### 120. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1526) · [Before (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1526)

```diff
-             kt = Wt.c.Serialize(tt);
+             aZ = qZ.b.Serialize(ZZ);
```

#### 121. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1539) · [Before (L1539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1539)

```diff
-                 St = Wt.c.Parse((() => new Bt), kt, null);
+                 sZ = qZ.b.Parse((() => new QZ), aZ, null);
```

#### 122. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1547) · [Before (L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1547)

```diff
-               const kt = Wt.c.Parse((() => new rt), tt, null);
+               const aZ = qZ.b.Parse((() => new fZ), ZZ, null);
```

#### 123. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1553-L1554` → after: `L1553-L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1553-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1553-L1554) · [Before (L1553-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1553-L1554)

```diff
-     var Zt = Bt(43690),
-       Xt = Bt(43616);
+     var oZ = QZ(44168),
+       nZ = QZ(44107);
```

#### 124. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1581) · [Before (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1581)

```diff
-           this.keysUp = (0, kt.k)(this, it, [38]), this.keysUpward = ((0, kt.k)(this, Wt), (0, kt.k)(this, ft, [33])), this.keysDown = ((0, kt.k)(this, Kt), (0, kt.k)(this, Qt, [40])), this.keysDownward = ((0, kt.k)(this, wt), (0, kt.k)(this, ht, [34])), this.keysLeft = ((0, kt.k … [truncated]
+           this.keysUp = (0, aZ.i)(this, uZ, [38]), this.keysUpward = ((0, aZ.i)(this, qZ), (0, aZ.i)(this, zZ, [33])), this.keysDown = ((0, aZ.i)(this, hZ), (0, aZ.i)(this, JZ, [40])), this.keysDownward = ((0, aZ.i)(this, cZ), (0, aZ.i)(this, bZ, [34])), this.keysLeft = ((0, aZ.i … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1584) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1584)

```diff
-           tt = Xt.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.ert(), this._engine = this._scene.eW(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           ZZ = nZ.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.WfZ(), this._engine = this._scene.qJ(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 126. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1615) · [Before (L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1615)

```diff
-               gt.normalize().scaleInPlace(rt), tt.ert().useRightHandedSystem && (gt.z *= -1), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), Nt.o.TransformNormalToRef(gt, tt._cameraTransformMatrix, tt._transformedDirection), tt.cameraDirection.addInPlace(tt._transform … [truncated]
+               pZ.normalize().scaleInPlace(fZ), ZZ.WfZ().useRightHandedSystem && (pZ.z *= -1), ZZ.getViewMatrix().invertToRef(ZZ._cameraTransformMatrix), GZ.l.TransformNormalToRef(pZ, ZZ._cameraTransformMatrix, ZZ._transformedDirection), ZZ.cameraDirection.addInPlace(ZZ._transform … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1634) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1634)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.G)()], gt = [(0, St.G)()], Lt = [(0, St.G)()], Yt = [(0, St.G)()], Dt = [(0, St.G)()], dt = [(0, St.G)()], xt = [(0, St.G)()], nt = [(0, St.G)()], Ut = [(0, St.G)()], Mt = [(0, St.G)()], (0, kt.g)(null, null, rt, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], pZ = [(0, sZ.B)()], yZ = [(0, sZ.B)()], rZ = [(0, sZ.B)()], NZ = [(0, sZ.B)()], gZ = [(0, sZ.B)()], IZ = [(0, sZ.B)()], CZ = [(0, sZ.B)()], KZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], (0, aZ.h)(null, null, fZ, {
```

#### 128. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1647)

```diff
-         }, it, Wt), (0, kt.g)(null, null, Bt, {
+         }, uZ, qZ), (0, aZ.h)(null, null, QZ, {
```

#### 129. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1660) · [Before (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1660)

```diff
-         }, ft, Kt), (0, kt.g)(null, null, gt, {
+         }, zZ, hZ), (0, aZ.h)(null, null, pZ, {
```

#### 130. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1673) · [Before (L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1673)

```diff
-         }, Qt, wt), (0, kt.g)(null, null, Lt, {
+         }, JZ, cZ), (0, aZ.h)(null, null, yZ, {
```

#### 131. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1686` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1686) · [Before (L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1686)

```diff
-         }, ht, Ot), (0, kt.g)(null, null, Yt, {
+         }, bZ, AZ), (0, aZ.h)(null, null, rZ, {
```

#### 132. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1699` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1699) · [Before (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1699)

```diff
-         }, jt, Pt), (0, kt.g)(null, null, Dt, {
+         }, WZ, SZ), (0, aZ.h)(null, null, NZ, {
```

#### 133. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1712` → after: `L1712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1712) · [Before (L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1712)

```diff
-         }, ct, bt), (0, kt.g)(null, null, dt, {
+         }, LZ, eZ), (0, aZ.h)(null, null, gZ, {
```

#### 134. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1725) · [Before (L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1725)

```diff
-         }, mt, yt), (0, kt.g)(null, null, xt, {
+         }, MZ, XZ), (0, aZ.h)(null, null, IZ, {
```

#### 135. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1738` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1738) · [Before (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1738)

```diff
-         }, Ft, pt), (0, kt.g)(null, null, nt, {
+         }, dZ, EZ), (0, aZ.h)(null, null, CZ, {
```

#### 136. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1751) · [Before (L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1751)

```diff
-         }, st, Ct), (0, kt.g)(null, null, Ut, {
+         }, tZ, iZ), (0, aZ.h)(null, null, KZ, {
```

#### 137. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1764) · [Before (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1764)

```diff
-         }, Vt, Tt), (0, kt.g)(null, null, Mt, {
+         }, HZ, PZ), (0, aZ.h)(null, null, vZ, {
```

#### 138. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1786-L1787` → after: `L1786-L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1786-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1786-L1787) · [Before (L1786-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1786-L1787)

```diff
-     var wt = Bt(43367),
-       ht = Bt(43687);
+     var cZ = QZ(43819),
+       bZ = QZ(44163);
```

#### 139. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1805)

```diff
-           this.touchEnabled = tt, this.buttons = (0, kt.k)(this, Nt, [0, 1, 2]), this.angularSensibility = ((0, kt.k)(this, gt), (0, kt.k)(this, Lt, 2e3)), this._pointerInput = (0, kt.k)(this, Yt), this._previousPosition = null, this.onPointerMovedObservable = new wt.c, this._all … [truncated]
+           this.touchEnabled = ZZ, this.buttons = (0, aZ.i)(this, GZ, [0, 1, 2]), this.angularSensibility = ((0, aZ.i)(this, pZ), (0, aZ.i)(this, yZ, 2e3)), this._pointerInput = (0, aZ.i)(this, rZ), this._previousPosition = null, this.onPointerMovedObservable = new cZ.e, this._all … [truncated]
```

#### 140. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1808-L1809` → after: `L1808-L1809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1808-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1808-L1809) · [Before (L1808-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1808-L1809)

```diff
-           tt = Xt.f.BackCompatCameraNoPreventDefault(arguments);
-           const rt = this.camera.eW(),
+           ZZ = nZ.e.BackCompatCameraNoPreventDefault(arguments);
+           const fZ = this.camera.qJ(),
```

#### 141. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1850` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1850) · [Before (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1850)

```diff
-           }, this._observer = this.camera.ert()._inputManager._addCameraPointerObserver(this._pointerInput, ht.d.POINTERDOWN | ht.d.POINTERUP | ht.d.POINTERMOVE), Bt && (this._contextMenuBind = tt => this.onContextMenu(tt), Bt.addEventListener("contextmenu", this._contextMenuBind … [truncated]
+           }, this._observer = this.camera.WfZ()._inputManager._addCameraPointerObserver(this._pointerInput, bZ.d.POINTERDOWN | bZ.d.POINTERUP | bZ.d.POINTERMOVE), QZ && (this._contextMenuBind = ZZ => this.onContextMenu(ZZ), QZ.addEventListener("contextmenu", this._contextMenuBind … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1857-L1858` → after: `L1857-L1858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1857-L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1857-L1858) · [Before (L1857-L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1857-L1858)

```diff
-             if (this.camera.ert()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const tt = this.camera.eW().getInputElement();
+             if (this.camera.WfZ()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const ZZ = this.camera.qJ().getInputElement();
```

#### 143. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1873) · [Before (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1873)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.G)()], (0, kt.g)(null, null, rt, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], (0, aZ.h)(null, null, fZ, {
```

#### 144. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1886` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1886) · [Before (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1886)

```diff
-         }, Nt, gt), (0, kt.g)(null, null, Bt, {
+         }, GZ, pZ), (0, aZ.h)(null, null, QZ, {
```

#### 145. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1908) · [Before (L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1908)

```diff
-     var jt = Bt(43697);
+     var WZ = QZ(44175);
```

#### 146. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1919) · [Before (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1919)

```diff
-           this.wheelPrecisionX = (0, kt.k)(this, gt, 3), this.wheelPrecisionY = ((0, kt.k)(this, Lt), (0, kt.k)(this, Yt, 3)), this.wheelPrecisionZ = ((0, kt.k)(this, Dt), (0, kt.k)(this, dt, 3)), this.onChangedObservable = ((0, kt.k)(this, xt), new wt.c), this._wheelDeltaX = 0,  … [truncated]
+           this.wheelPrecisionX = (0, aZ.i)(this, pZ, 3), this.wheelPrecisionY = ((0, aZ.i)(this, yZ), (0, aZ.i)(this, rZ, 3)), this.wheelPrecisionZ = ((0, aZ.i)(this, NZ), (0, aZ.i)(this, gZ, 3)), this.onChangedObservable = ((0, aZ.i)(this, IZ), new cZ.e), this._wheelDeltaX = 0,  … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1922) · [Before (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1922)

```diff
-           tt = Xt.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = rt => {
+           ZZ = nZ.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = fZ => {
```

#### 148. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1925` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1925) · [Before (L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1925)

```diff
-               kt = Bt.deltaMode === jt.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+               aZ = QZ.deltaMode === WZ.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
```

#### 149. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L1927) · [Before (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/335.js#L1927)

```diff
-           }, this._observer = this.camera.ert()._inputManager._addCameraPointerObserver(this._wheel, ht.d.POINTERWHEEL)
+           }, this._observer = this.camera.WfZ()._inputManager._addCameraPointerObserver(this._wheel, bZ.d.POINTERWHEEL)
```
