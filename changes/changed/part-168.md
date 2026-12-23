# Changed — Bundle Modifications Report (Part 168 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `168 / 199` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 167](part-167.md) · [Part 169 →](part-169.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41)

#### 86. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3984-L3985` → after: `L3984-L3985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R3984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L3984-L3985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L3984-L3985) · [Before (L3984-L3985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L3984-L3985)

```diff
-             mk.debug(`Removing "${kk.name}" transport`);
-             const Gk = ck.indexOf(kk); - 1 !== Gk ? ck.splice(Gk, 1) : mk.warn(`Transport "${kk.name}" is not added`)
+             GV.debug(`Removing "${VV.name}" transport`);
+             const FV = lV.indexOf(VV); - 1 !== FV ? lV.splice(FV, 1) : GV.warn(`Transport "${VV.name}" is not added`)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4010) · [Before (L4010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4010)

```diff
-       return Wc = null !== (mk = kk.unpatchedConsole) && void 0 !== mk ? mk : Wc, Wc
+       return nl = null !== (GV = VV.unpatchedConsole) && void 0 !== GV ? GV : nl, nl
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4030) · [Before (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4030)

```diff
-       zc = null !== (Hk = Gk.parseStacktrace) && void 0 !== Hk ? Hk : zc;
+       sl = null !== (KV = FV.parseStacktrace) && void 0 !== KV ? KV : sl;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4032) · [Before (L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4032)

```diff
-           mk.debug("Changing stacktrace parser"), zc = null !== kk && void 0 !== kk ? kk : zc
+           GV.debug("Changing stacktrace parser"), sl = null !== VV && void 0 !== VV ? VV : sl
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4061` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4061) · [Before (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4061)

```diff
-             }(Zk, null !== Uk && void 0 !== Uk ? Uk : kk)) try {
+             }(dV, null !== eV && void 0 !== eV ? eV : VV)) try {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4070` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4070) · [Before (L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4070)

```diff
-               }(null !== Uk && void 0 !== Uk ? Uk : kk)), null !== nk && void 0 !== nk ? nk : {})),
+               }(null !== eV && void 0 !== eV ? eV : VV)), null !== LV && void 0 !== LV ? LV : {})),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4088) · [Before (L4088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4088)

```diff
-             dk = null !== (pk = dk) && void 0 !== pk ? pk : kk.stack ? null === zc || void 0 === zc ? void 0 : zc(kk).frames : void 0, (null === dk || void 0 === dk ? void 0 : dk.length) && (Rk.stacktrace = {
+             IV = null !== (wV = IV) && void 0 !== wV ? wV : VV.stack ? null === sl || void 0 === sl ? void 0 : sl(VV).frames : void 0, (null === IV || void 0 === IV ? void 0 : IV.length) && (tV.stacktrace = {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4232` → after: `L4232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4232) · [Before (L4232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4232)

```diff
-                     domain: null !== dk && void 0 !== dk ? dk : Gk.eventDomain,
+                     domain: null !== IV && void 0 !== IV ? IV : FV.eventDomain,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4314` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4314) · [Before (L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4314)

```diff
-             const Gk = Rk(kk) ? kG(kG({}, null !== (mk = null === hk || void 0 === hk ? void 0 : hk.page) && void 0 !== mk ? mk : jk()), {}, {
+             const FV = tV(VV) ? hG(hG({}, null !== (GV = null === iV || void 0 === iV ? void 0 : iV.page) && void 0 !== GV ? GV : XV()), {}, {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4335` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4335) · [Before (L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4335)

```diff
-         const dk = null !== (Hk = Gk.logArgsSerializer) && void 0 !== Hk ? Hk : DG;
+         const IV = null !== (KV = FV.logArgsSerializer) && void 0 !== KV ? KV : mF;
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4350` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4350) · [Before (L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4350)

```diff
-                   level: null !== Zk && void 0 !== Zk ? Zk : "log",
+                   level: null !== dV && void 0 !== dV ? dV : "log",
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4469) · [Before (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4469)

```diff
-                 hk = null !== (mk = Gk) && void 0 !== mk ? mk : ck;
+                 iV = null !== (GV = FV) && void 0 !== GV ? GV : lV;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4503) · [Before (L4503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4503)

```diff
-                 mk.debug(`Adding "${Hk.name}" instrumentation`), xk.some((kk => kk.name === Hk.name)) ? mk.warn(`Instrumentation ${Hk.name} is already added`) : (Hk.unpatchedConsole = kk, Hk.internalLogger = mk, Hk.config = Gk, Hk.metas = Qk, Hk.transports = hk, Hk.api = ck, xk.p … [truncated]
+                 GV.debug(`Adding "${KV.name}" instrumentation`), fV.some((VV => VV.name === KV.name)) ? GV.warn(`Instrumentation ${KV.name} is already added`) : (KV.unpatchedConsole = VV, KV.internalLogger = GV, KV.config = FV, KV.metas = kV, KV.transports = iV, KV.api = lV, fV.p … [truncated]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4514-L4516` → after: `L4514-L4516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4514-L4516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4514-L4516) · [Before (L4514-L4516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4514-L4516)

```diff
-                 mk.debug(`Removing "${kk.name}" instrumentation`);
-                 const hk = xk.reduce(((mk, Gk, Qk) => null === mk && Gk.name === kk.name ? Qk : null), null);
-                 null !== hk ? (null === (Gk = (Qk = xk[hk]).destroy) || void 0 === Gk || Gk.call(Qk), xk.splice(hk, 1)) : mk.warn(`Instrumentation "${kk.name}" is not added`)
+                 GV.debug(`Removing "${VV.name}" instrumentation`);
+                 const iV = fV.reduce(((GV, FV, kV) => null === GV && FV.name === VV.name ? kV : null), null);
+                 null !== iV ? (null === (FV = (kV = fV[iV]).destroy) || void 0 === FV || FV.call(kV), fV.splice(iV, 1)) : GV.warn(`Instrumentation "${VV.name}" is not added`)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4536` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4536) · [Before (L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4536)

```diff
-   10454: function(kk, mk, Gk) {
+   10474: function(VV, GV, FV) {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4593` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4593) · [Before (L4593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4593)

```diff
-           if (typeof kk === dk) return kk = kk.replace(/^\s\s*/, ""), typeof mk === Hk ? kk : kk.substring(0, 500)
+           if (typeof VV === IV) return VV = VV.replace(/^\s\s*/, ""), typeof GV === KV ? VV : VV.substring(0, 500)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4601` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4601) · [Before (L4601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4601)

```diff
-                 for (hk = 0; hk < nk.length; hk++) Zk = dk[++Qk], typeof(Hk = nk[hk]) === Jk && Hk.length > 0 ? 2 === Hk.length ? typeof Hk[1] == xk ? this[Hk[0]] = Hk[1].call(this, Zk) : this[Hk[0]] = Hk[1] : 3 === Hk.length ? typeof Hk[1] !== xk || Hk[1].exec && Hk[1].test ? th … [truncated]
+                 for (iV = 0; iV < LV.length; iV++) dV = IV[++kV], typeof(KV = LV[iV]) === yV && KV.length > 0 ? 2 === KV.length ? typeof KV[1] == fV ? this[KV[0]] = KV[1].call(this, dV) : this[KV[0]] = KV[1] : 3 === KV.length ? typeof KV[1] !== fV || KV[1].exec && KV[1].test ? th … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4609-L4610` → after: `L4609-L4610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R4609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L4609-L4610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4609-L4610) · [Before (L4609-L4610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L4609-L4610)

```diff
-                 if (sk(mk[Gk][Qk], kk)) return "?" === Gk ? ck : Gk
-             } else if (sk(mk[Gk], kk)) return "?" === Gk ? ck : Gk;
+                 if (hV(GV[FV][kV], VV)) return "?" === FV ? lV : FV
+             } else if (hV(GV[FV], VV)) return "?" === FV ? lV : FV;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R5339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L5339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L5339) · [Before (L5339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L5339)

```diff
-           }, this.rU = function() {
+           }, this.JR = function() {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41R5349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b218be20cfcaf8ab5f565687b15d6b36e441d8f467d949e0f0a37601bb8fcf41) · [After (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L5349) · [Before (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/errorLogging.js#L5349)

```diff
-               engine: this.rU(),
+               engine: this.JR(),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1)

```diff
- /*! For license information please see n07lhx.fa-renderer.18e88599.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.fa-renderer.4291b4ab.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L5) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L5)

```diff
-   10560: (kk, mk, Gk) => {
+   10571: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L9-L10)

```diff
-     var Qk = Gk(10553),
-       hk = Gk(7997),
+     var kV = FV(10565),
+       iV = FV(8078),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L12)

```diff
-       xk = Gk(68);
+       fV = FV(76);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L32)

```diff
-         return "symbol" == typeof mk ? mk : mk + ""
+         return "symbol" == typeof GV ? GV : GV + ""
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L122)

```diff
-       var Uk = Gk(10567);
+       var eV = FV(10573);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L193) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L193)

```diff
-         return Ik[kk] ? kk : null
+         return cV[VV] ? VV : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L200)

```diff
-       return mk = kk, (mk -= 0) === mk ? kk : (kk = kk.replace(/[\-_\s]+(.)?/g, (function(kk, mk) {
+       return GV = VV, (GV -= 0) === GV ? VV : (VV = VV.replace(/[\-_\s]+(.)?/g, (function(VV, GV) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L212)

```diff
-       return kk && "object" === nk(kk) && kk.prefix && kk.iconName && kk.icon ? kk : Qk.parse.icon ? Qk.parse.icon(kk) : null === kk ? null : kk && "object" === nk(kk) && kk.prefix && kk.iconName ? kk : Array.isArray(kk) && 2 === kk.length ? {
+       return VV && "object" === LV(VV) && VV.prefix && VV.iconName && VV.icon ? VV : kV.parse.icon ? kV.parse.icon(VV) : null === VV ? null : VV && "object" === LV(VV) && VV.prefix && VV.iconName ? VV : Array.isArray(VV) && 2 === VV.length ? {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L337)

```diff
-                 return hk.startsWith("webkit") ? kk[(Gk = hk, Gk.charAt(0).toUpperCase() + Gk.slice(1))] = ck : kk[hk] = ck, kk
+                 return iV.startsWith("webkit") ? VV[(FV = iV, FV.charAt(0).toUpperCase() + FV.slice(1))] = lV : VV[iV] = lV, VV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L341) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L341)

```diff
-               0 === mk.indexOf("aria-") || 0 === mk.indexOf("data-") ? kk.attrs[mk.toLowerCase()] = Qk : kk.attrs[lk(mk)] = Qk
+               0 === GV.indexOf("aria-") || 0 === GV.indexOf("data-") ? VV.attrs[GV.toLowerCase()] = kV : VV.attrs[YV(GV)] = kV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L369-L370` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L369-L370) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L369-L370)

```diff
-   8002: (kk, mk, Gk) => {
-     var Qk = Gk(8008);
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L413-L414` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L413-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L413-L414) · [Before (L413-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L413-L414)

```diff
-   7997: (kk, mk, Gk) => {
-     kk.exports = Gk(8002)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L416) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L416)

```diff
-   8008: kk => {
+   8090: VV => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L419) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L419)

```diff
-   10553: (kk, mk, Gk) => {
+   10565: (VV, GV, FV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L565)

```diff
-       return "symbol" == typeof mk ? mk : mk + ""
+       return "symbol" == typeof GV ? GV : GV + ""
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1586)

```diff
-         Gk = void 0 === mk ? Dk : mk,
+         FV = void 0 === GV ? DV : GV,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1590) · [Before (L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1590)

```diff
-         ck = kk in xG.styles ? kk : null;
+         lV = VV in iF.styles ? VV : null;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1631)

```diff
-             Qk ? Gk = Qk : kk && mk.push(kk)
+             kV ? FV = kV : VV && GV.push(VV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1834) · [Before (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1834)

```diff
-           mk = void 0 === kk ? Lk : kk;
+           GV = void 0 === VV ? AV : VV;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1871) · [Before (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L1871)

```diff
-         nk = Qk.found ? Qk : Gk,
+         LV = kV.found ? kV : FV,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2056) · [Before (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2056)

```diff
-       JQ = Wm.measurePerformance && Ik && Ik.mark && Ik.measure ? Ik : {
+       fk = SG.measurePerformance && cV && cV.mark && cV.measure ? cV : {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2086) · [Before (L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2086)

```diff
-         Gk = void 0 === mk ? "svg" === kk.tag ? eQ : XQ : mk;
+         FV = void 0 === GV ? "svg" === VV.tag ? Mk : Lk : GV;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2137` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2137) · [Before (L2137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2137)

```diff
-       var Gk = "function" === typeof mk ? mk : MQ;
+       var FV = "function" === typeof GV ? GV : dk;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2162) · [Before (L2162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2162)

```diff
-           Gk = void 0 === mk ? MQ : mk,
+           FV = void 0 === GV ? dk : GV,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2164) · [Before (L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2164)

```diff
-           hk = void 0 === Qk ? MQ : Qk,
+           iV = void 0 === kV ? dk : kV,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2166) · [Before (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2166)

```diff
-           xk = void 0 === ck ? MQ : ck,
+           fV = void 0 === lV ? dk : lV,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2168) · [Before (L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2168)

```diff
-           Jk = void 0 === Hk ? Lk : Hk;
+           yV = void 0 === KV ? AV : KV;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2307` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2307) · [Before (L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2307)

```diff
-           Qk = void 0 === Gk ? Am : Gk,
+           kV = void 0 === FV ? nG : FV,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2359` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2359) · [Before (L2359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2359)

```diff
-                 Qk = (mk || {}).icon ? mk : yG(mk || {}),
+                 kV = (GV || {}).icon ? GV : xF(GV || {}),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2361) · [Before (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2361)

```diff
-               return hk && (hk = (hk || {}).icon ? hk : yG(hk || {})), kk(Qk, Jk(Jk({}, Gk), {}, {
+               return iV && (iV = (iV || {}).icon ? iV : xF(iV || {})), VV(kV, yV(yV({}, FV), {}, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2378) · [Before (L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2378)

```diff
-               Gk = void 0 === mk ? Lk : mk,
+               FV = void 0 === GV ? AV : GV,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2518` → after: `L2518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2518) · [Before (L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2518)

```diff
-                 Qk = void 0 === Gk ? Am : Gk,
+                 kV = void 0 === FV ? nG : FV,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2821` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2821) · [Before (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2821)

```diff
-           return kk.includes("(") ? kk : kk.split(",").map((function(kk) {
+           return VV.includes("(") ? VV : VV.split(",").map((function(VV) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2914` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR2914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L2914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2914) · [Before (L2914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L2914)

```diff
-               Gk = void 0 === mk ? Lk : mk;
+               FV = void 0 === GV ? AV : GV;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L3280` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5efR3280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4399ae2e4e577c592746531224b91bf113457285ed100e98d939788a2dd0b5ef) · [After (L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L3280) · [Before (L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/fa-renderer.js#L3280)

```diff
-   10567: kk => {
+   10573: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/figurePictureWorker.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/figurePictureWorker.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-63710576b0c88005519da72e62f35b4c3a60dbca6c894e7e9b1a30a28eceac45)

#### 1. `bundles/preprod.bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-63710576b0c88005519da72e62f35b4c3a60dbca6c894e7e9b1a30a28eceac45R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-63710576b0c88005519da72e62f35b4c3a60dbca6c894e7e9b1a30a28eceac45) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/figurePictureWorker.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/figurePictureWorker.js#L57)

```diff
-                 Gk(null !== (kk = Qk.error) && void 0 !== kk ? kk : new Error("the picture did not encode"))
+                 FV(null !== (VV = kV.error) && void 0 !== VV ? VV : new Error("the picture did not encode"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L4)

```diff
-   42183: (kk, mk, Gk) => {
+   42215: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L6-L8)

```diff
-       e: () => Jk,
-       f: () => Xk,
-       g: () => Zk,
+       d: () => yV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L8) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L10)

```diff
-       i: () => jk,
+       l: () => dV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L12-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L10-L13) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L12-L13)

```diff
-       o: () => xk,
-       p: () => nk
+       q: () => XV,
+       t: () => jV,
+       x: () => fV,
+       z: () => LV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L15)

```diff
-     var Qk = Gk(2300);
+     var kV = FV(2423);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L59)

```diff
-   12923: (kk, mk, Gk) => {
+   12951: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L68)

```diff
-       c: () => hk,
+       b: () => iV,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L72)

```diff
-   65352: (kk, mk, Gk) => {
+   65237: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L83-L90` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L83-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L83-L90) · [Before (L83-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L83-L90)

```diff
-     var Qk = Gk(7791),
-       hk = Gk(7777),
-       ck = Gk(12923),
-       xk = Gk(1612),
-       Hk = Gk(7625),
-       Jk = Gk(1307),
-       dk = Gk(1298),
-       Zk = Gk(1633),
+     var kV = FV(7867),
+       iV = FV(7854),
+       lV = FV(12951),
+       fV = FV(1754),
+       KV = FV(7724),
+       yV = FV(1428),
+       IV = FV(1422),
+       dV = FV(1766),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L92)

```diff
-       Mk = Gk(44292);
+       MV = FV(44273);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L109)

```diff
-         return `${kk.slice(0,mk)}...${kk.slice(kk.length-(67-mk))}`
+         return `${VV.slice(0,GV)}...${VV.slice(VV.length-(67-GV))}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L116)

```diff
-         invoker: (0, Zk.l)(kk.invoker, kk.invokerType, 1 / 0)
+         invoker: (0, dV.n)(VV.invoker, VV.invokerType, 1 / 0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L125-L127` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L125-L127) · [Before (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L125-L127)

```diff
-       Gk !== mk && Qk.push(Uk(Gk)), Qk.push(`src ${""===mk?"-":Uk(mk)}`), kk.sourceCharPosition >= 0 && Qk.push(`@${kk.sourceCharPosition}`);
-       const hk = (0, Zk.h)(kk.sourceFunctionName).slice(0, 70);
-       return "" !== hk && Qk.push(`fn ${hk}`), Qk.join(" ")
+       FV !== GV && kV.push(eV(FV)), kV.push(`src ${""===GV?"-":eV(GV)}`), VV.sourceCharPosition >= 0 && kV.push(`@${VV.sourceCharPosition}`);
+       const iV = (0, dV.j)(VV.sourceFunctionName).slice(0, 70);
+       return "" !== iV && kV.push(`fn ${iV}`), kV.join(" ")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L153)

```diff
-         }, this.marks = null !== (mk = kk.marks) && void 0 !== mk ? mk : Xk, this.afterNextFrame = null !== (Gk = kk.afterNextFrame) && void 0 !== Gk ? Gk : ek
+         }, this.marks = null !== (GV = VV.marks) && void 0 !== GV ? GV : RV, this.afterNextFrame = null !== (FV = VV.afterNextFrame) && void 0 !== FV ? FV : jV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L160-L161) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L160-L161)

```diff
-         if (null !== Qk && qk(Qk, kk) ? this.addToWindow(Qk, kk) : null !== Gk && qk(Gk, kk) ? this.addToWindow(Gk, kk) : null !== hk && qk(hk, kk) && hk.lateFrames < 3 && (hk.lateFrames++, this.logLateFrame(hk, kk)), Math.max(kk.blockingDuration, (0, Zk.q)(kk)) < 1e3) return;
-         const ck = this.marks(Mk.g)[0];
+         if (null !== kV && oV(kV, VV) ? this.addToWindow(kV, VV) : null !== FV && oV(FV, VV) ? this.addToWindow(FV, VV) : null !== iV && oV(iV, VV) && iV.lateFrames < 3 && (iV.lateFrames++, this.logLateFrame(iV, VV)), Math.max(VV.blockingDuration, (0, dV.r)(VV)) < 1e3) return;
+         const lV = this.marks(MV.f)[0];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L169)

```diff
-         const Gk = null !== (mk = this.marks(Mk.g).at(-1)) && void 0 !== mk ? mk : kk;
+         const FV = null !== (GV = this.marks(MV.f).at(-1)) && void 0 !== GV ? GV : VV;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L177)

```diff
-         const Gk = this.marks(Mk.e).at(-1);
+         const FV = this.marks(MV.d).at(-1);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L187) · [Before (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L187)

```diff
-         const mk = this.marks(Mk.g).at(-1);
+         const GV = this.marks(MV.f).at(-1);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L190) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L190)

```diff
-           Qk = this.marks(Mk.e).at(-1);
+           kV = this.marks(MV.d).at(-1);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L226) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L226)

```diff
-         kk.frames++, kk.durationMs += mk.duration, kk.blockingMs += mk.blockingDuration, kk.scriptMs += (0, Zk.q)(mk);
+         VV.frames++, VV.durationMs += GV.duration, VV.blockingMs += GV.blockingDuration, VV.scriptMs += (0, dV.r)(GV);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L243) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L243)

```diff
-         this.deps.log(`join late frame (window from ${Math.round(kk.joinMs)} ms): ${Math.round(mk.duration)} ms at ${Math.round(mk.startTime)} ms, blocking ${Math.round(mk.blockingDuration)}, script ${Math.round((0,Zk.q)(mk))}`);
+         this.deps.log(`join late frame (window from ${Math.round(VV.joinMs)} ms): ${Math.round(GV.duration)} ms at ${Math.round(GV.startTime)} ms, blocking ${Math.round(GV.blockingDuration)}, script ${Math.round((0,dV.r)(GV))}`);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L245)

```diff
-         void 0 !== Gk && this.deps.log(`join late s1 ${Math.round(Gk.duration)} ms ${lk(Gk)}`)
+         void 0 !== FV && this.deps.log(`join late s1 ${Math.round(FV.duration)} ms ${YV(FV)}`)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L249-L251` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L249-L251) · [Before (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L249-L251)

```diff
-         const Qk = null !== (Gk = kk.endedAtMs) && void 0 !== Gk ? Gk : performance.now(),
-           hk = [null === kk.firstView ? "no first view yet" : `first view +${((kk.firstView.atMs-kk.joinMs)/1e3).toFixed(1)} s (${kk.firstView.anchor})`, `window ${((Qk-kk.joinMs)/1e3).toFixed(1)} s`, `${kk.frames} frames ${Math.round(kk.durationMs)} ms, blocking ${Math.round(kk. … [truncated]
-         null !== mk && hk.push(mk), this.deps.log(`join loafs${kk.lateStart?" (late start)":""}: ${hk.join(", ")}`);
+         const kV = null !== (FV = VV.endedAtMs) && void 0 !== FV ? FV : performance.now(),
+           iV = [null === VV.firstView ? "no first view yet" : `first view +${((VV.firstView.atMs-VV.joinMs)/1e3).toFixed(1)} s (${VV.firstView.anchor})`, `window ${((kV-VV.joinMs)/1e3).toFixed(1)} s`, `${VV.frames} frames ${Math.round(VV.durationMs)} ms, blocking ${Math.round(VV. … [truncated]
+         null !== GV && iV.push(GV), this.deps.log(`join loafs${VV.lateStart?" (late start)":""}: ${iV.join(", ")}`);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L253)

```diff
-           this.deps.log(`join s${mk+1} ${Math.round(kk.ms)} ms x${kk.count} ${kk.names}`)
+           this.deps.log(`join s${GV+1} ${Math.round(VV.ms)} ms x${VV.count} ${VV.names}`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L260) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L260)

```diff
-         this.deps.log(`loaf ${Math.round(kk.duration)} ms at ${Math.round(kk.startTime)} ms: blocking ${Math.round(kk.blockingDuration)}, script ${Math.round((0,Zk.q)(kk))}, render ${Math.round(Gk)}, style/layout ${Math.round(Qk)}, ${kk.scripts.length} scripts, menus ${this.deps. … [truncated]
+         this.deps.log(`loaf ${Math.round(VV.duration)} ms at ${Math.round(VV.startTime)} ms: blocking ${Math.round(VV.blockingDuration)}, script ${Math.round((0,dV.r)(VV))}, render ${Math.round(FV)}, style/layout ${Math.round(kV)}, ${VV.scripts.length} scripts, menus ${this.deps. … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L262) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L262)

```diff
-           this.deps.log(`loaf s${mk+1} ${Math.round(kk.duration)} ms forced ${Math.round(kk.forcedStyleAndLayoutDuration)} ${lk(kk)}`)
+           this.deps.log(`loaf s${GV+1} ${Math.round(VV.duration)} ms forced ${Math.round(VV.forcedStyleAndLayoutDuration)} ${YV(VV)}`)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L266) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L266)

```diff
-     var Rk = Gk(1636);
+     var tV = FV(1771);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L272)

```diff
-           this.add(Gk.startTime, Gk.duration, Gk.blockingDuration, (0, Zk.q)(Gk)), null === (mk = this.listener) || void 0 === mk || mk.call(this, Gk)
+           this.add(FV.startTime, FV.duration, FV.blockingDuration, (0, dV.r)(FV)), null === (GV = this.listener) || void 0 === GV || GV.call(this, FV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L275)

```diff
-         }, this.loafObserver = (0, Rk.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, Rk.e)("longtask", this.onLongTask) ? "longtask" : null
+         }, this.loafObserver = (0, tV.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, tV.d)("longtask", this.onLongTask) ? "longtask" : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L298-L299) · [Before (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L298-L299)

```diff
-         const xk = "loaf" === this.kind && Gk > 0 ? ` (blocking ${hk.toFixed(0)}, script ${ck.toFixed(0)})` : "";
-         return `${Gk} ${this.kind} ${Qk.toFixed(0)} ms${xk}`
+         const fV = "loaf" === this.kind && FV > 0 ? ` (blocking ${iV.toFixed(0)}, script ${lV.toFixed(0)})` : "";
+         return `${FV} ${this.kind} ${kV.toFixed(0)} ms${fV}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L302)

```diff
-     var Lk = Gk(44350);
+     var AV = FV(44317);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L310) · [Before (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L310)

```diff
-       return kk < 0 ? "not yet" : kk < mk ? "before the join" : `+${((kk-mk)/1e3).toFixed(1)} s`
+       return VV < 0 ? "not yet" : VV < GV ? "before the join" : `+${((VV-GV)/1e3).toFixed(1)} s`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L316) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L316)

```diff
-       (0, xk.m)("frame", function(kk, mk, Gk, Qk, hk) {
+       (0, fV.l)("frame", function(VV, GV, FV, kV, iV) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L323) · [Before (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L323)

```diff
-         return `icons ${kk} (${Tk(hk,Qk)}): page ${dk+Zk} drawn (models ${Zk}), ${Ik(ck+xk+Hk+Jk)} ms main thread (textures ${Ik(ck)}, raster ${Ik(xk)}, encode ${Ik(Hk)}, models ${Ik(Jk)}), longest piece ${Ik(Gk.maxMs)} ms; worker ${Gk.workerDraws-mk.workerDraws} drawn, asked ${T … [truncated]
+         return `icons ${VV} (${pV(iV,kV)}): page ${IV+dV} drawn (models ${dV}), ${cV(lV+fV+KV+yV)} ms main thread (textures ${cV(lV)}, raster ${cV(fV)}, encode ${cV(KV)}, models ${cV(yV)}), longest piece ${cV(FV.maxMs)} ms; worker ${FV.workerDraws-GV.workerDraws} drawn, asked ${p … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L326-L327` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L326-L327) · [Before (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L326-L327)

```diff
-     var Dk = Gk(12910),
-       ak = Gk(42183);
+     var DV = FV(12943),
+       CV = FV(42215);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L337)

```diff
-         mk >= kk || (mk++, (0, xk.m)("frame", `${Gk}${mk===kk?" (last of these lines)":""}`))
+         GV >= VV || (GV++, (0, fV.l)("frame", `${FV}${GV===VV?" (last of these lines)":""}`))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L356) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L356)

```diff
-         null !== Zk && (clearTimeout(Zk), Zk = null), 0 !== Jk && (Gk(`chat keys ${Jk} in ${(0,ck.c)(performance.now()-dk)} ms from ${(0,ck.c)(dk)} ms`), Jk = 0, Hk++)
+         null !== dV && (clearTimeout(dV), dV = null), 0 !== yV && (FV(`chat keys ${yV} in ${(0,lV.b)(performance.now()-IV)} ms from ${(0,lV.b)(IV)} ms`), yV = 0, KV++)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L361-L363` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L361-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L361-L363) · [Before (L361-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L361-L363)

```diff
-         Qk = performance.now(), hk = !1, xk = 0, Hk = 0, kk(`chat ${mk?"already open":"opened"} at ${(0,ck.c)(Qk)} ms`)
-       }(0, ak.h)((() => {
-         (0, ak.e)() ? Mk(): function() {
+         kV = performance.now(), iV = !1, fV = 0, KV = 0, VV(`chat ${GV?"already open":"opened"} at ${(0,lV.b)(kV)} ms`)
+       }(0, CV.m)((() => {
+         (0, CV.d)() ? MV(): function() {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L366) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L366)

```diff
-           mk(`chat closed (${hk?"sent":"not sent"}) at ${(0,ck.c)(kk)} ms: open ${(0,ck.c)(kk-Qk)} ms, ${xk} keys in ${Hk} batches`)
+           GV(`chat closed (${iV?"sent":"not sent"}) at ${(0,lV.b)(VV)} ms: open ${(0,lV.b)(VV-kV)} ms, ${fV} keys in ${KV} batches`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L368-L369` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L368-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L368-L369) · [Before (L368-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L368-L369)

```diff
-       })), (0, ak.i)((() => {
-         (0, ak.e)() && (hk = !0)
+       })), (0, CV.q)((() => {
+         (0, CV.d)() && (iV = !0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L371) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L371)

```diff
-         (0, ak.e)() && kk.target instanceof HTMLElement && kk.target.classList.contains(Ok) && (xk++, 0 === Jk && (dk = performance.now(), Zk = setTimeout(jk, wk)), Jk++)
+         (0, CV.d)() && VV.target instanceof HTMLElement && VV.target.classList.contains(uV) && (fV++, 0 === yV && (IV = performance.now(), dV = setTimeout(XV, UV)), yV++)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L375) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L375)

```diff
-       }), (0, ak.e)() && Mk(!0)
+       }), (0, CV.d)() && MV(!0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L377-L378` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L377-L378) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L377-L378)

```diff
-     var Bk = Gk(55351),
-       Nk = Gk(54220);
+     var vV = FV(55223),
+       SV = FV(54027);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L399) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L399)

```diff
-         }, this.lastMs = 0, this.hidden = new Bk.d, this.hiddenBefore = {
+         }, this.lastMs = 0, this.hidden = new vV.b, this.hiddenBefore = {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L424-L427` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L424-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L424-L427) · [Before (L424-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L424-L427)

```diff
-             const Gk = [`chunks +${(0,Nk.b)(kk.chunksReceived,mk.chunksReceived)} got`, `+${(0,Nk.b)(kk.chunksCancelled,mk.chunksCancelled)} cancelled`];
-             kk.chunksStored >= 0 && Gk.push(`${kk.chunksStored} stored`);
-             const Qk = `jobs +${(0,Nk.b)(kk.jobsSent,mk.jobsSent)} sent, +${(0,Nk.b)(kk.jobsDone,mk.jobsDone)} done, ${kk.jobsInFlight} in flight`;
-             return `${Gk.join(", ")}; ${Qk}; workers ${kk.workersLive} live, ${kk.workersRetired} retired`
+             const FV = [`chunks +${(0,SV.e)(VV.chunksReceived,GV.chunksReceived)} got`, `+${(0,SV.e)(VV.chunksCancelled,GV.chunksCancelled)} cancelled`];
+             VV.chunksStored >= 0 && FV.push(`${VV.chunksStored} stored`);
+             const kV = `jobs +${(0,SV.e)(VV.jobsSent,GV.jobsSent)} sent, +${(0,SV.e)(VV.jobsDone,GV.jobsDone)} done, ${VV.jobsInFlight} in flight`;
+             return `${FV.join(", ")}; ${kV}; workers ${VV.workersLive} live, ${VV.workersRetired} retired`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L436) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L436)

```diff
-         if ((xk > 0 || Hk > 0) && (Gk.push((0, Bk.f)({
+         if ((fV > 0 || KV > 0) && (FV.push((0, vV.d)({
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L440)

```diff
-         const Jk = `load ${Math.round((kk-this.lastMs)/1e3)}s: ${Gk.join("; ")}`;
+         const yV = `load ${Math.round((VV-this.lastMs)/1e3)}s: ${FV.join("; ")}`;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L457)

```diff
-         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${kk} other, longest ${this.longest} in ${(0,ck.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
+         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${VV} other, longest ${this.longest} in ${(0,lV.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L490) · [Before (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L490)

```diff
-       return [null !== (kk = null === (mk = (0, Hk.c)(Gk)) || void 0 === mk ? void 0 : mk.toLowerCase()) && void 0 !== kk ? kk : null, (0, Jk.p)(Gk)].filter((kk => null !== kk)).join("+") || "none"
+       return [null !== (VV = null === (GV = (0, KV.d)(FV)) || void 0 === GV ? void 0 : GV.toLowerCase()) && void 0 !== VV ? VV : null, (0, yV.x)(FV)].filter((VV => null !== VV)).join("+") || "none"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L498) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L498)

```diff
-               (0, xk.m)("frame", kk)
+               (0, fV.l)("frame", VV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L506) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L506)

```diff
-           })), jk.l.subscribe("gameJoined", (() => {
+           })), XV.i.subscribe("gameJoined", (() => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L508)

```diff
-           })), jk.l.subscribe("gamePlayable", (() => {
+           })), XV.i.subscribe("gamePlayable", (() => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L510) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L510)

```diff
-           })), (0, xk.D)((() => {
+           })), (0, fV.y)((() => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L520)

```diff
-           this.ahead = kk.headerWord(Qk.R.Pacing) & Qk.hb.AheadMask, this.frame(mk, Gk, hk, ck, kk.headerWord(Qk.R.RenderUs) / 1e3, kk.headerWord(Qk.R.TicksRun), xk, kk.headerWord(Qk.R.RenderPending))
+           this.ahead = VV.headerWord(kV.S.Pacing) & kV.ib.AheadMask, this.frame(GV, FV, iV, lV, VV.headerWord(kV.S.RenderUs) / 1e3, VV.headerWord(kV.S.TicksRun), fV, VV.headerWord(kV.S.RenderPending))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L537-L538` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L537-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L537-L538) · [Before (L537-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L537-L538)

```diff
-             const Qk = [`long frame ${(0,ck.c)(Gk.intervalMs)} ms ending at ${(0,ck.c)(Gk.endMs)} ms: main ${(0,ck.c)(Gk.mainMs)} (render ${(0,ck.c)(Gk.renderMs)}, ${Gk.ticks} ticks ${(0,ck.c)(Gk.tickMs)}), outside ${(0,ck.c)(Gk.intervalMs-Gk.mainMs)}`, `${Gk.rafs} rafs`];
-             Gk.pendingBefore >= 0 && Qk.push(`pending ${Gk.pendingBefore} -> ${Gk.pendingAfter} (max ${Gk.pendingMax})`), Qk.push(this.longTasks.describe(Gk.endMs - Gk.intervalMs, Gk.endMs)), (0, xk.m)("frame", Qk.join("; "))
+             const kV = [`long frame ${(0,lV.b)(FV.intervalMs)} ms ending at ${(0,lV.b)(FV.endMs)} ms: main ${(0,lV.b)(FV.mainMs)} (render ${(0,lV.b)(FV.renderMs)}, ${FV.ticks} ticks ${(0,lV.b)(FV.tickMs)}), outside ${(0,lV.b)(FV.intervalMs-FV.mainMs)}`, `${FV.rafs} rafs`];
+             FV.pendingBefore >= 0 && kV.push(`pending ${FV.pendingBefore} -> ${FV.pendingAfter} (max ${FV.pendingMax})`), kV.push(this.longTasks.describe(FV.endMs - FV.intervalMs, FV.endMs)), (0, fV.l)("frame", kV.join("; "))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L548) · [Before (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L548)

```diff
-             null !== mk && (0, xk.m)("frame", mk)
+             null !== GV && (0, fV.l)("frame", GV)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L555) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L555)

```diff
-         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, xk.m)("frame", `start: ${kk} client, ${mk}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Gk=this.longTasks.kind)&& … [truncated]
+         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, fV.l)("frame", `start: ${VV} client, ${GV}, dpr ${window.devicePixelRatio}, long tasks ${null!==(FV=this.longTasks.kind)&& … [truncated]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L569)

```diff
-         this.flushTimer = setTimeout(this.flush, kk ? Ak : zk)
+         this.flushTimer = setTimeout(this.flush, VV ? xV : nV)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L574)

```diff
-         (0, hk.e)(Gk) ? (this.lastDrawnStartMs >= 0 && (dk.pendingAfter = this.lastPending, this.closeInterval(kk - this.lastDrawnStartMs, kk)), this.lastDrawnStartMs = kk, km(dk).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this … [truncated]
+         (0, iV.c)(FV) ? (this.lastDrawnStartMs >= 0 && (IV.pendingAfter = this.lastPending, this.closeInterval(VV - this.lastDrawnStartMs, VV)), this.lastDrawnStartMs = VV, QV(IV).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L579) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L579)

```diff
-         Gk.frames < sk && (Gk.intervals[Gk.frames] = kk), Gk.frames++, Gk.maxMs = Math.max(Gk.maxMs, kk), (0, Dk.y)(kk);
+         FV.frames < hV && (FV.intervals[FV.frames] = VV), FV.frames++, FV.maxMs = Math.max(FV.maxMs, VV), (0, DV.s)(VV);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L595)

```diff
-         if (0 === mk.frames) return mk.undrawn.count > 0 && (0, xk.m)("frame", `${kk}s: no frames drawn, ${mk.undrawn.describe()}; pending max ${Gk.pendingMax}`), mk.undrawn.count > 0;
+         if (0 === GV.frames) return GV.undrawn.count > 0 && (0, fV.l)("frame", `${VV}s: no frames drawn, ${GV.undrawn.describe()}; pending max ${FV.pendingMax}`), GV.undrawn.count > 0;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L597-L598` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L597-L598) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L597-L598)

```diff
-           hk = [`${mk.frames} frames, median ${(0,ck.c)((0,ck.d)(Qk,.5))} p95 ${(0,ck.c)((0,ck.d)(Qk,.95))} max ${(0,ck.c)(mk.maxMs)} ms, ${mk.slow} over 50, ${mk.shown+mk.dropped} over ${Fk}`, `${Gk.rafs} rafs, ${mk.undrawn.describe()}`, `main ${(0,ck.c)(Gk.mainMs)} ms (render $ … [truncated]
-         return Gk.pendingMax >= 0 && hk.push(`pending max ${Gk.pendingMax}`), this.ahead >= 0 && hk.push(`${this.ahead} frames ahead`), hk.push(`outliers ${mk.shown} logged, ${mk.dropped} dropped`), this.loafScripts.dropped > 0 && hk.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
+           iV = [`${GV.frames} frames, median ${(0,lV.b)((0,lV.d)(kV,.5))} p95 ${(0,lV.b)((0,lV.d)(kV,.95))} max ${(0,lV.b)(GV.maxMs)} ms, ${GV.slow} over 50, ${GV.shown+GV.dropped} over ${NV}`, `${FV.rafs} rafs, ${GV.undrawn.describe()}`, `main ${(0,lV.b)(FV.mainMs)} ms (render $ … [truncated]
+         return FV.pendingMax >= 0 && iV.push(`pending max ${FV.pendingMax}`), this.ahead >= 0 && iV.push(`${this.ahead} frames ahead`), iV.push(`outliers ${GV.shown} logged, ${GV.dropped} dropped`), this.loafScripts.dropped > 0 && iV.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L604) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L604)

```diff
-       return cm ??= new hm, (0, Dk.M)(mk.split(",", 1)[0]), vk || (vk = !0, jk.l.subscribe("gameJoined", (() => {
+       return iG ??= new kG, (0, DV.E)(GV.split(",", 1)[0]), aV || (aV = !0, XV.i.subscribe("gameJoined", (() => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L606-L607` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L606-L607) · [Before (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L606-L607)

```diff
-       })), jk.l.subscribe("gamePlayable", (() => {
-         const kk = (0, Lk.e)();
+       })), XV.i.subscribe("gamePlayable", (() => {
+         const VV = (0, AV.g)();
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L610-L611` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L610-L611) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L610-L611)

```diff
-         }), ik)) : (0, xk.m)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
-       }))), (0, Dk.O)(), tk(), cm.start(kk, mk), cm
+         }), TV)) : (0, fV.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
+       }))), (0, DV.H)(), WV(), iG.start(VV, GV), iG
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L614) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L614)

```diff
-   12910: (kk, mk, Gk) => {
+   12943: (VV, GV, FV) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L616-L621` → after: `L616-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L616-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L616-L618) · [Before (L616-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L616-L621)

```diff
-       C: () => lk,
-       F: () => pk,
-       I: () => ek,
-       M: () => Sk,
-       O: () => nk,
-       b: () => Uk,
+       B: () => jV,
+       E: () => BV,
+       H: () => LV,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L623-L624` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L620-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L620-L623) · [Before (L623-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L623-L624)

```diff
-       h: () => qk,
-       l: () => Ek,
+       e: () => RV,
+       i: () => oV,
+       j: () => JV,
+       m: () => gV,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L627-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L626-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L626-L628) · [Before (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L627-L628)

```diff
-       v: () => wk,
-       y: () => Lk
+       s: () => AV,
+       w: () => YV,
+       x: () => wV
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L631-L633` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L631-L633) · [Before (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L631-L633)

```diff
-       hk = Gk(12919),
-       ck = Gk(12923),
-       xk = Gk(1612);
+       iV = FV(12947),
+       lV = FV(12951),
+       fV = FV(1754);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L643) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L643)

```diff
-         kk >= Hk || (kk++, (0, xk.m)("frame", `${mk} at ${(0,ck.c)(performance.now())} ms${kk===Hk?" (last of these lines)":""}`))
+         VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L653-L654) · [Before (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L653-L654)

```diff
-       Qk.l.subscribe("cameraZoomSet", (mk => {
-         0 === jk && mk > 0 ? kk(`zoom left first person (to ${mk.toFixed(1)})`) : jk > 0 && 0 === mk && kk("zoom back to first person"), jk = mk
+       kV.i.subscribe("cameraZoomSet", (GV => {
+         0 === XV && GV > 0 ? VV(`zoom left first person (to ${GV.toFixed(1)})`) : XV > 0 && 0 === GV && VV("zoom back to first person"), XV = GV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L663-L664` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L663-L664) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L663-L664)

```diff
-       for (const [hk, ck] of Object.entries(Gk)) Qk.l.subscribe(hk, (() => {
-         mk(`emote wheel asked for (${ck})`)
+       for (const [iV, lV] of Object.entries(FV)) kV.i.subscribe(iV, (() => {
+         GV(`emote wheel asked for (${lV})`)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L669) · [Before (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L669)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `${kk} prewarm ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `${VV} prewarm ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L673) · [Before (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L673)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${mk.join(", ")}], at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `chat effect prewarm scope ${VV}, worn in the room: [${GV.join(", ")}], at ${(0,lV.b)(performance.now())} ms`)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L677) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L677)

```diff
-       if ((0, xk.u)("frame")) {
+       if ((0, fV.o)("frame")) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L679) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L679)

```diff
-         (0, xk.m)("frame", `chat effect prewarm drew ${kk} ${Qk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
+         (0, fV.l)("frame", `chat effect prewarm drew ${VV} ${kV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L684) · [Before (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L684)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel drawn closed (opacity ${Gk}) ${kk} after ${Math.round(mk)} ms, at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel drawn closed (opacity ${FV}) ${VV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L688) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L688)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm ${kk} ${mk} after ${Math.round(Gk)} ms, at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm ${VV} ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L692) · [Before (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L692)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `join wait prewarm off (${kk}), at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm off (${VV}), at ${(0,lV.b)(performance.now())} ms`)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L696) · [Before (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L696)

```diff
-       (0, xk.u)("frame") && (0, xk.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ck.c)(performance.now())} ms`)
+       (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,lV.b)(performance.now())} ms`)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L742-L745` → after: `L742-L745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L742-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L742-L745) · [Before (L742-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L742-L745)

```diff
-         Jk = null !== (kk = mk.closedMs) && void 0 !== kk ? kk : hk,
-         dk = `to ${Math.round(hk-Jk)} ms after its close ${Math.round(Jk-mk.openedMs)} ms in`,
-         Zk = 0 === Qk ? "no drawn frames counted" : `longest frame ${(0,ck.c)(Gk)} ms of ${Qk}`;
-       vk++, (0, xk.m)("frame", `${mk.text}; ${Zk} ${dk}${vk===Hk?" (last of these lines)":""}`)
+         yV = null !== (VV = GV.closedMs) && void 0 !== VV ? VV : iV,
+         IV = `to ${Math.round(iV-yV)} ms after its close ${Math.round(yV-GV.openedMs)} ms in`,
+         dV = 0 === kV ? "no drawn frames counted" : `longest frame ${(0,lV.b)(FV)} ms of ${kV}`;
+       aV++, (0, fV.l)("frame", `${GV.text}; ${dV} ${IV}${aV===KV?" (last of these lines)":""}`)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L750) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L750)

```diff
-       if (ak(), !(0, xk.u)("frame") || vk >= Hk) return;
+       if (CV(), !(0, fV.o)("frame") || aV >= KV) return;
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L752-L756` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L752-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L752-L756) · [Before (L752-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L752-L756)

```diff
-         Jk = (0, hk.c)(),
-         jk = [`emote wheel opened (${kk}) at ${(0,ck.c)(Qk)} ms`];
-       null === Ik ? jk.push("never drawn before", null === Jk ? "no render loss" : "a render loss before") : jk.push(`last drawn ${Math.round(Qk-Ik.atMs)} ms before (${Ik.by})`, Ik.slots === uk(mk) ? "slots same" : "slots changed", null !== Jk && Jk >= Ik.atMs ? "a render loss si … [truncated]
-         return null === dk ? "page not hidden since the frame topic started" : null === Zk ? `page hidden ${Math.round(kk-dk)} ms before, not shown since` : `page last hidden ${Math.round(kk-dk)} ms before (for ${Math.round(Zk-dk)} ms)`
-       }(Qk), `backend ${ik}`), Tk = {
+         yV = (0, iV.b)(),
+         XV = [`emote wheel opened (${VV}) at ${(0,lV.b)(kV)} ms`];
+       null === cV ? XV.push("never drawn before", null === yV ? "no render loss" : "a render loss before") : XV.push(`last drawn ${Math.round(kV-cV.atMs)} ms before (${cV.by})`, cV.slots === mV(GV) ? "slots same" : "slots changed", null !== yV && yV >= cV.atMs ? "a render loss si … [truncated]
+         return null === IV ? "page not hidden since the frame topic started" : null === dV ? `page hidden ${Math.round(VV-IV)} ms before, not shown since` : `page last hidden ${Math.round(VV-IV)} ms before (for ${Math.round(dV-IV)} ms)`
+       }(kV), `backend ${TV}`), pV = {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L773) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L773)

```diff
-   7625: (kk, mk, Gk) => {
+   7724: (VV, GV, FV) => {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L777` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L776-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L776-L777) · [Before (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L777)

```diff
-       d: () => nk
+       d: () => IV,
+       h: () => LV
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L779-L780` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L779-L780) · [Before (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L779-L780)

```diff
-     var Qk = Gk(2308),
-       hk = Gk(1307);
+     var kV = FV(2429),
+       iV = FV(1428);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L788) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L788)

```diff
-       return void 0 === mk ? null : (0, hk.o)(mk)
+       return void 0 === GV ? null : (0, iV.t)(GV)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L792) · [Before (L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L792)

```diff
-       const mk = (null !== kk && void 0 !== kk ? kk : "").trim().replace(/[\s=,:]+/g, ".").slice(0, Jk);
+       const GV = (null !== VV && void 0 !== VV ? VV : "").trim().replace(/[\s=,:]+/g, ".").slice(0, yV);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L812) · [Before (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L812)

```diff
-               if (Gk === ck) return Mk = !0, void kk.log(`menu line cap reached: ${ck} lines logged this page load`);
+               if (FV === lV) return MV = !0, void VV.log(`menu line cap reached: ${lV} lines logged this page load`);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L815)

```diff
-           })(`${Qk} ${function(kk,mk){const Gk=[...kk].filter((kk=>{let[,Gk]=kk;return mk-Gk<=xk})).sort(((kk,mk)=>mk[1]-kk[1])).map((kk=>{let[Gk,Qk]=kk;return`
+           })(`${kV} ${function(VV,GV){const FV=[...VV].filter((VV=>{let[,FV]=VV;return GV-FV<=fV})).sort(((VV,GV)=>GV[1]-VV[1])).map((VV=>{let[FV,kV]=VV;return`
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L821) · [Before (L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L821)

```diff
-             `}));return Gk.length>0?`
+             `}));return FV.length>0?`
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L825)

```diff
-             `:"via=programmatic"}(mk,kk.now())} ${(()=>{const mk=kk.page();return`locked=${jk(mk.locked)} hidden=${jk(mk.hidden)} focus=${jk(mk.focused)}`})()}`)
+             `:"via=programmatic"}(GV,VV.now())} ${(()=>{const GV=VV.page();return`locked=${XV(GV.locked)} hidden=${XV(GV.hidden)} focus=${XV(GV.focused)}`})()}`)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L834) · [Before (L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L834)

```diff
-           Qk = kk, null === mk && null !== kk ? nk(`menu open name=${Zk(kk)}`) : null !== mk && null === kk && nk(`menu close name=${Zk(mk)}`)
+           kV = VV, null === GV && null !== VV ? LV(`menu open name=${dV(VV)}`) : null !== GV && null === VV && LV(`menu close name=${dV(GV)}`)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L840) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L840)

```diff
-           Jk = !1, Qk && nk(`chest close to=${Zk(mk)} menu=${Zk(kk.everythingMenu())} alive=${jk(kk.alive())}`)
+           yV = !1, kV && LV(`chest close to=${dV(GV)} menu=${dV(VV.everythingMenu())} alive=${XV(VV.alive())}`)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L845) · [Before (L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L845)

```diff
-           nk(`chest open again=${jk("inventory"===hk)}`)
+           LV(`chest open again=${XV("inventory"===iV)}`)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L851` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L851) · [Before (L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L851)

```diff
-       return "Escape" === kk.key ? "escape" : (0, Qk.f)(kk.target) ? null : "Tab" === kk.key ? "tab" : "key"
+       return "Escape" === VV.key ? "escape" : (0, kV.e)(VV.target) ? null : "Tab" === VV.key ? "tab" : "key"
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L854) · [Before (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L854)

```diff
-   55351: (kk, mk, Gk) => {
+   55223: (VV, GV, FV) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L856) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L856)

```diff
-       return `hidden ${kk.changes} changes, ${Math.round(kk.hiddenMs)} ms`
+       return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L859-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L859-L860) · [Before (L859-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L859-L860)

```diff
-       d: () => hk,
-       f: () => Qk
+       b: () => iV,
+       d: () => kV
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L867) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L867)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = kk : this.hiddenSinceMs >= 0 && (this.hiddenMs += kk - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L877) · [Before (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L877)

```diff
-   44350: (kk, mk, Gk) => {
+   44317: (VV, GV, FV) => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L880-L882` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L880-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L880-L882) · [Before (L880-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L880-L882)

```diff
-       e: () => nk,
-       f: () => Zk,
-       i: () => jk,
+       g: () => LV,
+       h: () => dV,
+       l: () => XV,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L884-L885` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L884-L885) · [Before (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L884-L885)

```diff
-       p: () => dk,
-       s: () => Hk
+       n: () => IV,
+       r: () => KV
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L887)

```diff
-     var Qk = Gk(1612),
+     var kV = FV(1754),
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L903) · [Before (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L903)

```diff
-       return (0, Qk.u)("frame")
+       return (0, kV.o)("frame")
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L943) · [Before (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L943)

```diff
-     hk.l.subscribe("gameJoined", (() => {
+     iV.i.subscribe("gameJoined", (() => {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L950) · [Before (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L950)

```diff
-   12919: (kk, mk, Gk) => {
+   12947: (VV, GV, FV) => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L952-L953` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L952-L953) · [Before (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L952-L953)

```diff
-       c: () => ck,
-       g: () => hk
+       b: () => lV,
+       e: () => iV
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L965) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L965)

```diff
-   44292: (kk, mk, Gk) => {
+   44273: (VV, GV, FV) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L967-L968` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078eR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d9962d3e1b9e6d1f09e8f0f0a1f0dfe78dbd8cc4abed67ec0ead7a2e552b078e) · [After (L967-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L967-L968) · [Before (L967-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/frameDebug.js#L967-L968)

```diff
-       e: () => hk,
-       g: () => Qk
+       d: () => iV,
+       f: () => kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/glLookClassic.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1c94855cf77f71e3575d6df52d206dc7d149c850b492a3c04d903a7ea514af0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/glLookClassic.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/glLookClassic.js#L4)

```diff
-   45192: kk => {
+   45210: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/glLookLow.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-17a117fe5bd0c2a37c052f66d51b3be5e73a8fd7df066cafff76d9c8e7facbcf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/glLookLow.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/glLookLow.js#L4)

```diff
-   45185: kk => {
+   45207: VV => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L4)

```diff
-   12117: (kk, mk, Gk) => {
+   12154: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L8-L18` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L8-L18) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L8-L18)

```diff
-     var Qk = Gk(12121),
-       hk = Gk(12123),
-       ck = Gk(12130),
-       xk = Gk(12137),
-       Hk = Gk(12144),
-       Jk = Gk(12147),
-       dk = Gk(12152),
-       Zk = Gk(12159),
-       jk = Gk(12161),
-       Mk = Gk(12168),
-       nk = Gk(12177);
+     var kV = FV(12157),
+       iV = FV(12162),
+       lV = FV(12164),
+       fV = FV(12170),
+       KV = FV(12174),
+       yV = FV(12180),
+       IV = FV(12183),
+       dV = FV(12190),
+       XV = FV(12196),
+       MV = FV(12204),
+       LV = FV(12210);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L20-L27` → after: `L20-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L20-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L20-L27) · [Before (L20-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L20-L27)

```diff
-       apple: Qk.d,
-       chrome: hk.f,
-       discord: ck.f,
-       "google-play": xk.e,
-       instagram: Hk.e,
-       "reddit-alien": Jk.g,
-       tiktok: dk.g,
-       twitch: Zk.f,
+       apple: kV.f,
+       chrome: iV.h,
+       discord: lV.g,
+       "google-play": fV.d,
+       instagram: KV.h,
+       "reddit-alien": yV.d,
+       tiktok: IV.h,
+       twitch: dV.d,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L29)

```diff
-       "x-twitter": Mk.d,
+       "x-twitter": MV.g,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L33)

```diff
-   12121: (kk, mk) => {
+   12157: (VV, GV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L38)

```diff
-     mk.c = {
+     GV.d = {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L42)

```diff
-     }, mk.d = mk.c
+     }, GV.f = GV.d
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L44)

```diff
-   12123: (kk, mk) => {
+   12162: (VV, GV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L49) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L49)

```diff
-     mk.c = {
+     GV.e = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L53)

```diff
-     }, mk.f = mk.c
+     }, GV.h = GV.e
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L55)

```diff
-   12130: (kk, mk) => {
+   12164: (VV, GV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L60)

```diff
-     mk.e = {
+     GV.c = {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L64)

```diff
-     }, mk.f = mk.e
+     }, GV.g = GV.c
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L66)

```diff
-   12137: (kk, mk) => {
+   12170: (VV, GV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L71)

```diff
-     mk.b = {
+     GV.c = {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L75)

```diff
-     }, mk.e = mk.b
+     }, GV.d = GV.c
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L77)

```diff
-   12144: (kk, mk) => {
+   12174: (VV, GV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L82)

```diff
-     mk.b = {
+     GV.d = {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L86) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L86)

```diff
-     }, mk.e = mk.b
+     }, GV.h = GV.d
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L88)

```diff
-   12147: (kk, mk) => {
+   12180: (VV, GV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L93)

```diff
-     mk.e = {
+     GV.b = {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L97)

```diff
-     }, mk.g = mk.e
+     }, GV.d = GV.b
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L99)

```diff
-   12152: (kk, mk) => {
+   12183: (VV, GV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L104)

```diff
-     mk.d = {
+     GV.e = {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L108)

```diff
-     }, mk.g = mk.d
+     }, GV.h = GV.e
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L110)

```diff
-   12159: (kk, mk) => {
+   12190: (VV, GV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L115)

```diff
-     mk.e = {
+     GV.c = {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L119)

```diff
-     }, mk.f = mk.e
+     }, GV.d = GV.c
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L121) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L121)

```diff
-   12161: (kk, mk) => {
+   12196: (VV, GV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L132)

```diff
-   12168: (kk, mk) => {
+   12204: (VV, GV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L141)

```diff
-     }, mk.d = mk.c
+     }, GV.g = GV.c
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L143)

```diff
-   12177: (kk, mk) => {
+   12210: (VV, GV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L148)

```diff
-     mk.b = {
+     GV.d = {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ea1d94038385ca8f2d6aebc01f453fe6bdeb894228708df65cfb84fa41e8b2e1) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L152) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-brands.js#L152)

```diff
-     }, mk.f = mk.b
+     }, GV.f = GV.d
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L4)

```diff
-   12094: (kk, mk, Gk) => {
+   12140: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L8-L9)

```diff
-     var Qk = Gk(12101),
-       hk = Gk(12109);
+     var kV = FV(12147),
+       iV = FV(12150);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L11-L12) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L11-L12)

```diff
-       "hat-santa": Qk.f,
-       "planet-ringed": hk.g
+       "hat-santa": kV.g,
+       "planet-ringed": iV.d
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L15)

```diff
-   12101: (kk, mk) => {
+   12147: (VV, GV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L24)

```diff
-     }, mk.f = mk.c
+     }, GV.g = GV.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L26)

```diff
-   12109: (kk, mk) => {
+   12150: (VV, GV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L31)

```diff
-     mk.d = {
+     GV.b = {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94bR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d29514b61e395f3dacfb795b59ef55b3a109fc9a41c32034eae586fcee83b94b) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-duotone.js#L35)

```diff
-     }, mk.g = mk.d
+     }, GV.d = GV.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L4)

```diff
-   12067: (kk, mk, Gk) => {
+   12105: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L8-L12) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L8-L12)

```diff
-     var Qk = Gk(12070),
-       hk = Gk(12075),
-       ck = Gk(12077),
-       xk = Gk(12080),
-       Hk = Gk(12085);
+     var kV = FV(12113),
+       iV = FV(12121),
+       lV = FV(12127),
+       fV = FV(12129),
+       KV = FV(12131);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L14)

```diff
-       copy: Qk.d,
+       copy: kV.e,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L16-L17)

```diff
-       heart: ck.g,
-       "user-friends": xk.h,
+       heart: lV.e,
+       "user-friends": fV.f,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L21)

```diff
-   12070: (kk, mk) => {
+   12113: (VV, GV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L30)

```diff
-     }, mk.d = mk.b
+     }, GV.e = GV.b
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L32)

```diff
-   12075: (kk, mk) => {
+   12121: (VV, GV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L37)

```diff
-     mk.e = {
+     GV.b = {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L41)

```diff
-     }, mk.f = mk.e
+     }, GV.f = GV.b
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L43)

```diff
-   12077: (kk, mk) => {
+   12127: (VV, GV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L48)

```diff
-     mk.d = {
+     GV.b = {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L52)

```diff
-     }, mk.g = mk.d
+     }, GV.e = GV.b
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L54-L56` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L54-L56) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L54-L56)

```diff
-   12080: (kk, mk, Gk) => {
-     var Qk = Gk(12085);
-     mk.d = {
+   12129: (VV, GV, FV) => {
+     var kV = FV(12131);
+     GV.e = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L60)

```diff
-     }, mk.h = mk.d, Qk.prefix, Qk.iconName, Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData, Qk.aliases
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefbR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a0cd7634b755ed49966b8e99e5f043440d28ee29f384afaef161124b8dbefb) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-regular.js#L62)

```diff
-   12085: (kk, mk) => {
+   12131: (VV, GV) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65)

#### 1. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L4)

```diff
-   10572: (kk, mk, Gk) => {
+   10580: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L8-L11` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L8-L10) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L8-L11)

```diff
-     var Qk = Gk(10580),
-       hk = Gk(10588),
-       ck = Gk(10592),
-       xk = Gk(10600),
+     var kV = FV(10582),
+       iV = FV(10598),
+       lV = FV(10601),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L13-L14` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L12-L15) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L13-L14)

```diff
-       Jk = Gk(10598),
-       dk = Gk(10616),
+       KV = FV(10611),
+       yV = FV(10605),
+       IV = FV(10617),
+       dV = FV(10620),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L16-L21` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L17-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L17-L23) · [Before (L16-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L16-L21)

```diff
-       jk = Gk(10629),
-       Mk = Gk(10634),
-       nk = Gk(10639),
-       ek = Gk(10647),
-       Xk = Gk(10651),
-       Uk = Gk(10655),
+       MV = FV(10626),
+       LV = FV(10630),
+       jV = FV(10633),
+       RV = FV(10641),
+       eV = FV(10649),
+       gV = FV(10660),
+       YV = FV(10662),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L23-L28` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L25-L31) · [Before (L23-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L23-L28)

```diff
-       lk = Gk(10675),
-       pk = Gk(10682),
-       qk = Gk(10664),
-       Ck = Gk(10689),
-       Rk = Gk(10694),
-       Pk = Gk(10703),
+       oV = FV(10657),
+       OV = FV(10669),
+       tV = FV(10676),
+       qV = FV(10683),
+       AV = FV(10690),
+       TV = FV(10698),
+       cV = FV(10707),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L30-L33` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L33-L35) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L30-L33)

```diff
-       ik = Gk(10717),
-       Ik = Gk(10726),
-       Tk = Gk(10728),
-       vk = Gk(10731),
+       aV = FV(10715),
+       BV = FV(10724),
+       mV = FV(10730),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L35-L41` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L37-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L37-L43) · [Before (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L35-L41)

```diff
-       uk = Gk(10738),
-       Dk = Gk(10744),
-       ak = Gk(10748),
-       wk = Gk(10757),
-       Ek = Gk(10762),
-       Yk = Gk(10764),
-       Ok = Gk(10770),
+       CV = FV(10739),
+       UV = FV(10743),
+       JV = FV(10745),
+       EV = FV(10753),
+       uV = FV(10760),
+       rV = FV(10771),
+       ZV = FV(10774),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L44-L45` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L46-L47) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L44-L45)

```diff
-       tk = Gk(10795),
-       Bk = Gk(10799),
+       SV = FV(10791),
+       PV = FV(10797),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L47` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L49-L50) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L47)

```diff
-       Wk = Gk(10811),
+       nV = FV(10805),
+       xV = FV(10814),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L49-L53` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L52-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L52-L54) · [Before (L49-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L49-L53)

```diff
-       zk = Gk(10821),
-       Ak = Gk(10828),
-       yk = Gk(10830),
-       Fk = Gk(10837),
-       fk = Gk(10839),
+       NV = FV(10825),
+       zV = FV(10834),
+       bV = FV(10838),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L55-L61` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L56-L60) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L55-L61)

```diff
-       sk = Gk(10848),
-       km = Gk(1812),
-       mm = Gk(10853),
-       Gm = Gk(10855),
-       Qm = Gk(10857),
-       hm = Gk(10863),
-       cm = Gk(10865),
+       QV = FV(1900),
+       VG = FV(10850),
+       GG = FV(10854),
+       FG = FV(10861),
+       kG = FV(10866),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L63-L65` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L62-L63) · [Before (L63-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L63-L65)

```diff
-       Hm = Gk(10875),
-       Jm = Gk(10877),
-       dm = Gk(10880),
+       lG = FV(10878),
+       fG = FV(10884),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L67-L68` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L65-L66) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L67-L68)

```diff
-       jm = Gk(10897),
-       Mm = Gk(10904),
+       yG = FV(10893),
+       IG = FV(10905),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L71-L78` → after: `L70-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L70-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L70-L77) · [Before (L71-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L71-L78)

```diff
-       Xm = Gk(10928),
-       Um = Gk(10931),
-       gm = Gk(10933),
-       lm = Gk(10941),
-       pm = Gk(10945),
-       qm = Gk(10953),
-       Cm = Gk(10961),
-       om = Gk(10967),
+       LG = FV(10929),
+       jG = FV(10934),
+       RG = FV(10940),
+       eG = FV(10944),
+       gG = FV(10947),
+       YG = FV(10955),
+       wG = FV(10962),
+       oG = FV(10970),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L80-L95` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L79-L80) · [Before (L80-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L80-L95)

```diff
-       Pm = Gk(10981),
-       Lm = Gk(10988),
-       im = Gk(10998),
-       Im = Gk(11004),
-       Tm = Gk(11007),
-       Sm = Gk(11014),
-       um = Gk(11019),
-       Dm = Gk(11025),
-       am = Gk(11028),
-       wm = Gk(11033),
-       Em = Gk(11043),
-       Ym = Gk(11046),
-       Om = Gk(11055),
-       Km = Gk(11063),
-       bm = Gk(11072),
-       tm = Gk(11075),
+       tG = FV(10983),
+       qG = FV(10989),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L99` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L96-L97) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L99)

```diff
-       Vm = Gk(11095),
+       WG = FV(11096),
+       vG = FV(11002),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L101-L104` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L99-L102) · [Before (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L101-L104)

```diff
-       Am = Gk(11107),
-       ym = Gk(11112),
-       Fm = Gk(11118),
-       fm = Gk(11115),
+       PG = FV(11106),
+       HG = FV(11114),
+       nG = FV(11122),
+       xG = FV(11124),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L106-L107` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L104-L105) · [Before (L106-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L106-L107)

```diff
-       sm = Gk(11132),
-       kG = Gk(11139),
+       NG = FV(11143),
+       zG = FV(11135),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L109-L113` → after: `L107-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L107-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L107-L113) · [Before (L109-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L109-L113)

```diff
-       GG = Gk(11161),
-       QG = Gk(11167),
-       hG = Gk(11171),
-       cG = Gk(11179),
-       xG = Gk(11187),
+       hG = FV(11152),
+       QG = FV(11154),
+       VF = FV(11162),
+       GF = FV(11174),
+       FF = FV(11182),
+       kF = FV(11188),
+       iF = FV(11192),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L115-L117` → after: `L115-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L115-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L115-L119) · [Before (L115-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L115-L117)

```diff
-       JG = Gk(11203),
-       dG = Gk(11210),
-       ZG = Gk(10884),
+       fF = FV(11201),
+       KF = FV(11205),
+       yF = FV(11208),
+       IF = FV(10899),
+       dF = FV(11216),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L119-L122` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L121-L124) · [Before (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L119-L122)

```diff
-       MG = Gk(11224),
-       nG = Gk(11228),
-       eG = Gk(11236),
-       XG = Gk(11240),
+       MF = FV(11223),
+       LF = FV(11231),
+       jF = FV(11237),
+       RF = FV(11243),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L124-L156` → after: `L126-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L126-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L126-L161) · [Before (L124-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L124-L156)

```diff
-       gG = Gk(11250),
-       lG = Gk(11256),
-       pG = Gk(11154),
-       qG = Gk(11258),
-       CG = Gk(11262),
-       oG = Gk(11264),
-       RG = Gk(11271),
-       PG = Gk(11274),
-       LG = Gk(11283),
-       iG = Gk(11292),
-       IG = Gk(11299),
-       TG = Gk(11304),
-       vG = Gk(11311),
-       SG = Gk(11317),
-       uG = Gk(11330),
-       DG = Gk(11336),
- ... (17 more removed lines; see GitHub link above)
+       gF = FV(11251),
+       YF = FV(11169),
+       wF = FV(11255),
+       oF = FV(11263),
+       OF = FV(11267),
+       tF = FV(11272),
+       qF = FV(11278),
+       AF = FV(11285),
+       TF = FV(11287),
+       cF = FV(11291),
+       pF = FV(11293),
+       aF = FV(11298),
+       BF = FV(11302),
+       mF = FV(11314),
+       DF = FV(11318),
+       CF = FV(11322),
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L158-L165` → after: `L163-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L163-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L163-L170) · [Before (L158-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L158-L165)

```diff
-       sG = Gk(11432),
-       kQ = Gk(11437),
-       mQ = Gk(11442),
-       GQ = Gk(11451),
-       QQ = Gk(11457),
-       hQ = Gk(11465),
-       cQ = Gk(11472),
-       xQ = Gk(11481),
+       Fk = FV(11435),
+       kk = FV(11443),
+       ik = FV(11449),
+       lk = FV(11461),
+       fk = FV(11466),
+       Kk = FV(11468),
+       yk = FV(11474),
+       Ik = FV(11479),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L167-L173` → after: `L172-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L172-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L172-L182) · [Before (L167-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L167-L173)

```diff
-       JQ = Gk(11495),
-       dQ = Gk(11501),
-       ZQ = Gk(11507),
-       jQ = Gk(11509),
-       MQ = Gk(11512),
-       nQ = Gk(11527),
-       eQ = Gk(11535),
+       Xk = FV(11493),
+       Mk = FV(11498),
+       Lk = FV(11502),
+       jk = FV(11505),
+       Rk = FV(11508),
+       ek = FV(11514),
+       gk = FV(11519),
+       Yk = FV(11522),
+       wk = FV(11525),
+       Ok = FV(11528),
+       tk = FV(11533),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L175-L176` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L184-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L184-L186) · [Before (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L175-L176)

```diff
-       UQ = Gk(11544),
-       gQ = Gk(11551),
+       Ak = FV(11145),
+       Tk = FV(11543),
+       ck = FV(11552),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L178` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L188-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L188-L190) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L178)

```diff
-       pQ = Gk(11559),
+       ak = FV(11560),
+       Bk = FV(11031),
+       mk = FV(11456),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L180-L185` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L192-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L192-L195) · [Before (L180-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L180-L185)

```diff
-       CQ = Gk(11573),
-       oQ = Gk(11577),
-       RQ = Gk(11121),
-       PQ = Gk(11579),
-       LQ = Gk(11584),
-       iQ = Gk(11587),
+       Ck = FV(11571),
+       Uk = FV(11580),
+       Jk = FV(11588),
+       Ek = FV(11590),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L187-L203` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L197-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L197-L207) · [Before (L187-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L187-L203)

```diff
-       TQ = Gk(11017),
-       vQ = Gk(11479),
-       SQ = Gk(11601),
-       uQ = Gk(11603),
-       DQ = Gk(11607),
-       aQ = Gk(11613),
-       wQ = Gk(11618),
-       EQ = Gk(11625),
-       YQ = Gk(11628),
-       OQ = Gk(11630),
-       KQ = Gk(10584),
-       bQ = Gk(11636),
-       tQ = Gk(11644),
-       BQ = Gk(11652),
-       NQ = Gk(11654),
-       WQ = Gk(11657),
- ... (1 more removed lines; see GitHub link above)
+       rk = FV(11604),
+       Zk = FV(11609),
+       Wk = FV(10590),
+       vk = FV(11612),
+       Sk = FV(11617),
+       Pk = FV(11622),
+       Hk = FV(11626),
+       nk = FV(11632),
+       xk = FV(11641),
+       sk = FV(11648),
+       Nk = FV(11658),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L205-L208` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L209-L210) · [Before (L205-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L205-L208)

```diff
-       AQ = Gk(11672),
-       yQ = Gk(11674),
-       FQ = Gk(11676),
-       fQ = Gk(11682),
+       bk = FV(11675),
+       hk = FV(11684),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L210-L214` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L212-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L212-L216) · [Before (L210-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L210-L214)

```diff
-       sQ = Gk(11697),
-       kh = Gk(11669),
-       mh = Gk(11702),
-       Gh = Gk(10969),
-       Qh = Gk(11707),
+       Vi = FV(11694),
+       Gi = FV(11651),
+       Fi = FV(11698),
+       ki = FV(10978),
+       ii = FV(11706),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L218-L238` → after: `L220-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L220-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L220-L238) · [Before (L218-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L218-L238)

```diff
-       Hh = Gk(11723),
-       Jh = Gk(11735),
-       dh = Gk(11738),
-       Zh = Gk(11744),
-       jh = Gk(11750),
-       Mh = Gk(11754),
-       nh = Gk(11763),
-       eh = Gk(11765),
-       Xh = Gk(11770),
-       Uh = Gk(11772),
-       gh = Gk(11776),
-       lh = Gk(11782),
-       ph = Gk(11788),
-       qh = Gk(11520),
-       Ch = Gk(11791),
-       oh = Gk(11794),
- ... (5 more removed lines; see GitHub link above)
+       yi = FV(11724),
+       Ii = FV(11740),
+       di = FV(11748),
+       Xi = FV(11751),
+       Mi = FV(11755),
+       Li = FV(11760),
+       ji = FV(11762),
+       Ri = FV(11766),
+       ei = FV(11773),
+       gi = FV(11777),
+       Yi = FV(11783),
+       wi = FV(11785),
+       oi = FV(11793),
+       Oi = FV(11495),
+       ti = FV(11797),
+       qi = FV(11806),
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L241-L250` → after: `L241-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L241-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L241-L248) · [Before (L241-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L241-L250)

```diff
-       Sh = Gk(11843),
-       uh = Gk(11852),
-       Dh = Gk(11861),
-       ah = Gk(11863),
-       wh = Gk(11869),
-       Eh = Gk(11874),
-       Yh = Gk(11879),
-       Oh = Gk(11881),
-       Kh = Gk(11038),
-       bh = Gk(11888),
+       mi = FV(11846),
+       Di = FV(11851),
+       Ci = FV(11858),
+       Ui = FV(11864),
+       Ji = FV(11867),
+       Ei = FV(11871),
+       ui = FV(11877),
+       ri = FV(11886),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L252` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L250-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L250-L251) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L252)

```diff
-       Bh = Gk(11896),
+       Wi = FV(11894),
+       vi = FV(11063),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L254-L255` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L253) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L254-L255)

```diff
-       Wh = Gk(11905),
-       Vh = Gk(11913),
+       Pi = FV(11909),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L257` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L255) · [Before (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L257)

```diff
-       Ah = Gk(11924),
+       ni = FV(11920),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L259-L260` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L257-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L257-L259) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L259-L260)

```diff
-       Fh = Gk(11937),
-       fh = Gk(11944),
+       si = FV(11933),
+       Ni = FV(11941),
+       zi = FV(11943),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L262-L263` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L261-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L261-L263) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L262-L263)

```diff
-       sh = Gk(11952),
-       kc = Gk(11954),
+       Qi = FV(11953),
+       Vl = FV(11955),
+       Gl = FV(11959),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L267-L269` → after: `L266-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L266-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L266-L268) · [Before (L267-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L267-L269)

```diff
-       hc = Gk(11970),
-       cc = Gk(11975),
-       xc = Gk(11980),
+       il = FV(11973),
+       ll = FV(11981),
+       fl = FV(11983),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L271` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L270) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L271)

```diff
-       Jc = Gk(11996),
+       yl = FV(11990),
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L276-L279` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L274-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L274-L276) · [Before (L276-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L276-L279)

```diff
-       nc = Gk(12008),
-       ec = Gk(12017),
-       Xc = Gk(12023),
-       Uc = Gk(12028),
+       Ml = FV(12014),
+       Ll = FV(12020),
+       jl = FV(12026),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L281-L283` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L278-L280) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L281-L283)

```diff
-       lc = Gk(12041),
-       pc = Gk(12046),
-       qc = Gk(12052),
+       el = FV(12037),
+       gl = FV(12043),
+       Yl = FV(12049),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L285-L286` → after: `L282-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L282-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L282-L288) · [Before (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L285-L286)

```diff
-       oc = Gk(12057),
-       Rc = Gk(12062);
+       ol = FV(12060),
+       Ol = FV(12068),
+       tl = FV(12073),
+       ql = FV(12080),
+       Al = FV(12082),
+       Tl = FV(12090),
+       cl = FV(12099);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L288-L289` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L290-L291) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L288-L289)

```diff
-       add: Qk.e,
-       "alarm-clock": hk.i,
+       add: kV.g,
+       "alarm-clock": iV.g,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L291-L292` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L293-L294) · [Before (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L291-L292)

```diff
-       "angle-down": xk.h,
-       "angle-up": Hk.f,
+       "angle-down": fV.e,
+       "angle-up": KV.g,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L294-L296` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L296-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L296-L298) · [Before (L294-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L294-L296)

```diff
-       archway: dk.c,
-       "arrow-down-to-line": Zk.e,
-       "arrow-left": jk.f,
+       archway: IV.d,
+       "arrow-down-to-line": dV.d,
+       "arrow-left": XV.d,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L298-L299` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L300-L301) · [Before (L298-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L298-L299)

```diff
-       "arrow-up": nk.d,
-       "arrow-up-from-line": ek.g,
+       "arrow-up": LV.h,
+       "arrow-up-from-line": jV.h,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L301-L302` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L303-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L303-L304) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L301-L302)

```diff
-       arrows: Uk.i,
-       "arrows-h": gk.d,
+       arrows: eV.h,
+       "arrows-h": gV.f,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L306-L308` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L308-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L308-L310) · [Before (L306-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L306-L308)

```diff
-       award: Ck.e,
-       backpack: Rk.f,
-       ban: Pk.g,
+       award: OV.f,
+       backpack: tV.g,
+       ban: qV.f,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L310-L315` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L312-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L312-L317) · [Before (L310-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L310-L315)

```diff
-       bed: ik.h,
-       bee: Ik.d,
-       bell: Tk.f,
-       bells: vk.h,
-       "block-brick": Sk.g,
-       "block-question": uk.d,
+       bed: TV.e,
+       bee: cV.c,
+       bell: pV.e,
+       bells: aV.f,
+       "block-brick": BV.f,
+       "block-question": mV.g,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L317-L325` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L319-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L319-L327) · [Before (L317-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L317-L325)

```diff
-       bookmark: ak.g,
-       boot: wk.f,
-       bug: Ek.d,
-       calendar: Yk.f,
-       "camera-alt": Ok.h,
-       "candy-cane": Kk.d,
-       "caret-down": bk.f,
-       "caret-left": tk.f,
-       "caret-right": Bk.d,
+       bookmark: CV.d,
+       boot: UV.h,
+       bug: JV.f,
+       calendar: EV.e,
+       "camera-alt": uV.i,
+       "candy-cane": rV.h,
+       "caret-down": ZV.c,
+       "caret-left": WV.i,
+       "caret-right": vV.f,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L328-L329` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L330-L331) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L328-L329)

```diff
-       check: Vk.d,
-       "chess-knight": zk.f,
+       check: HV.c,
+       "chess-knight": nV.g,
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L331-L332` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L333-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L333-L334) · [Before (L331-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L331-L332)

```diff
-       "child-reaching": yk.f,
-       circle: Fk.i,
+       "child-reaching": sV.h,
+       circle: NV.c,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L336-L337` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L338-L339) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L336-L337)

```diff
-       "circle-question": km.d,
-       "circle-xmark": mm.g,
+       "circle-question": QV.g,
+       "circle-xmark": VG.h,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L339` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L341) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L339)

```diff
-       clover: Qm.f,
+       clover: FG.d,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L341-L344` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L343-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L343-L346) · [Before (L341-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L341-L344)

```diff
-       "cloud-fog": cm.f,
-       "cloud-rain": xm.e,
-       "cloud-snow": Hm.g,
-       code: Jm.d,
+       "cloud-fog": iG.g,
+       "cloud-rain": lG.h,
+       "cloud-snow": fG.f,
+       code: KG.e,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L346` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L348) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L346)

```diff
-       coins: Zm.h,
+       coins: IG.f,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L348` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L350) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L348)

```diff
-       "comment-smile": Mm.e,
+       "comment-smile": XG.i,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L350` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L352) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L350)

```diff
-       compress: em.d,
+       compress: LG.f,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L353-L360` → after: `L355-L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L355-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L355-L363) · [Before (L353-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L353-L360)

```diff
-       copy: gm.c,
-       crosshairs: lm.g,
-       crown: pm.h,
-       cube: qm.c,
-       cubes: Cm.g,
-       cut: om.e,
-       deer: Rm.i,
-       dice: Pm.c,
+       copy: eG.f,
+       crosshairs: gG.d,
+       crown: YG.c,
+       cube: wG.i,
+       cubes: oG.e,
+       cut: OG.f,
+       deer: tG.e,
+       desktop: qG.f,
+       dice: AG.g,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L362-L363` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L365-L366) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L362-L363)

```diff
-       "door-closed": im.h,
-       "door-open": Im.e,
+       "door-closed": cG.i,
+       "door-open": pG.g,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L365` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L368) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L365)

```diff
-       edit: Sm.e,
+       edit: BG.i,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L367-L368` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L370-L371) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L367-L368)

```diff
-       "ellipsis-h": Dm.d,
-       exclamation: am.f,
+       "ellipsis-h": DG.e,
+       exclamation: CG.g,
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L371-L374` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L374-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L374-L377) · [Before (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L371-L374)

```diff
-       "external-link": Ym.h,
-       eye: Om.h,
-       "eye-slash": bm.f,
-       eyes: Km.g,
+       "external-link": EG.e,
+       eye: uG.c,
+       "eye-slash": ZG.g,
+       eyes: rG.h,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L377` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L380) · [Before (L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L377)

```diff
-       "face-raised-eyebrow": Nm.e,
+       "face-raised-eyebrow": SG.d,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L379-L380` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L382-L383) · [Before (L379-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L379-L380)

```diff
-       "face-worried": Vm.h,
-       "feather-alt": zm.d,
+       "face-worried": HG.c,
+       "feather-alt": nG.f,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L382-L383` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L385-L386) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L382-L383)

```diff
-       "file-alt": ym.e,
-       "file-clipboard": Fm.d,
+       "file-alt": sG.f,
+       "file-clipboard": NG.e,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L385-L386` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L388-L389) · [Before (L385-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L385-L386)

```diff
-       "file-text": rm.g,
-       film: sm.d,
+       "file-text": bG.e,
+       film: hG.f,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L389-L391` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L392-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L392-L394) · [Before (L389-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L389-L391)

```diff
-       flag: GG.i,
-       folder: QG.d,
-       "folder-image": hG.i,
+       flag: GF.f,
+       folder: FF.i,
+       "folder-image": kF.h,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L393-L394` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L396-L397) · [Before (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L393-L394)

```diff
-       gamepad: xG.h,
-       "gamepad-modern": HG.f,
+       gamepad: lF.f,
+       "gamepad-modern": fF.i,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L396` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L399) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L396)

```diff
-       gavel: dG.h,
+       gavel: yF.f,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L398-L405` → after: `L401-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L401-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L401-L408) · [Before (L398-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L398-L405)

```diff
-       gem: jG.f,
-       gift: MG.f,
-       "gingerbread-man": nG.h,
-       globe: eG.e,
-       "grip-dots-vertical": XG.d,
-       "grid-2": UG.g,
-       hammer: gG.f,
-       "hand-back-point-up": lG.e,
+       gem: dF.e,
+       gift: XF.c,
+       "gingerbread-man": MF.e,
+       globe: LF.d,
+       "grip-dots-vertical": jF.c,
+       "grid-2": RF.f,
+       hammer: eF.d,
+       "hand-back-point-up": gF.g,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L407-L408` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L410-L411) · [Before (L407-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L407-L408)

```diff
-       "hand-holding-medical": qG.e,
-       "hand-point-left": CG.i,
+       "hand-holding-medical": wF.f,
+       "hand-point-left": oF.g,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L410` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L413) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L410)

```diff
-       "hands-clapping": RG.c,
+       "hands-clapping": tF.e,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L412-L416` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L415-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L415-L419) · [Before (L412-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L412-L416)

```diff
-       "hat-winter": LG.h,
-       "hat-witch": iG.d,
-       "hat-wizard": IG.g,
-       heart: TG.f,
-       "heart-crack": vG.d,
+       "hat-winter": AF.e,
+       "hat-witch": TF.h,
+       "hat-wizard": cF.c,
+       heart: pF.e,
+       "heart-crack": aF.f,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L418-L419` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L421-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L421-L422) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L418-L419)

```diff
-       history: uG.f,
-       "horse-saddle": DG.f,
+       history: mF.g,
+       "horse-saddle": DF.c,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L421-L425` → after: `L424-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L424-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L424-L428) · [Before (L421-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L421-L425)

```diff
-       "hourglass-clock": wG.f,
-       "hourglass-empty": EG.c,
-       house: Rc.f,
-       "ice-skate": YG.h,
-       icicles: OG.h,
+       "hourglass-clock": UF.e,
+       "hourglass-empty": JF.g,
+       house: cl.g,
+       "ice-skate": EF.e,
+       icicles: uF.e,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L427-L428` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L430-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L430-L431) · [Before (L427-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L427-L428)

```diff
-       image: bG.f,
-       "image-slash": tG.f,
+       image: ZF.i,
+       "image-slash": WF.d,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L430-L435` → after: `L433-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L433-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L433-L438) · [Before (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L430-L435)

```diff
-       joystick: NG.f,
-       "lamp-street": WG.e,
-       "layer-group": VG.e,
-       "left-from-bracket": zG.i,
-       lightbulb: AG.f,
-       link: yG.d,
+       joystick: SF.e,
+       "lamp-street": PF.f,
+       "layer-group": HF.f,
+       "left-from-bracket": nF.g,
+       lightbulb: xF.e,
+       link: sF.g,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L437` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L440) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L437)

```diff
-       "list-squares": fG.e,
+       "list-squares": zF.c,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L441` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L444) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L441)

```diff
-       "lock-open": mQ.g,
+       "lock-open": Vk.c,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L443-L450` → after: `L446-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L446-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L446-L453) · [Before (L443-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L443-L450)

```diff
-       "magnifying-glass-plus": QQ.g,
-       "hand-holding-box": hQ.c,
-       male: cQ.f,
-       "map-marker-check": xQ.c,
-       "map-marker-times": HQ.e,
-       "map-marker-xmark": JQ.g,
-       "masks-theater": dQ.h,
-       "message-lines": ZQ.d,
+       "magnifying-glass-plus": Fk.d,
+       "hand-holding-box": kk.e,
+       male: ik.g,
+       "map-marker-check": lk.f,
+       "map-marker-times": fk.h,
+       "map-marker-xmark": Kk.f,
+       "masks-theater": yk.d,
+       "message-lines": Ik.e,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L452` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L455) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L452)

```diff
-       "minus-square": MQ.g,
+       "minus-square": Xk.f,
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L454-L460` → after: `L457-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L457-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L457-L464) · [Before (L454-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L454-L460)

```diff
-       moon: eQ.e,
-       mouse: XQ.i,
-       "mug-hot": UQ.e,
-       music: gQ.e,
-       "music-slash": lQ.i,
-       navicon: pQ.f,
-       palette: qQ.e,
+       "mobile-screen-button": Lk.e,
+       moon: jk.i,
+       mouse: Rk.f,
+       "mug-hot": ek.d,
+       music: gk.d,
+       "music-slash": Yk.e,
+       navicon: wk.e,
+       palette: Ok.g,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L462` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L466) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L462)

```diff
-       "party-horn": oQ.d,
+       "party-horn": qk.e,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L464` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L468) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L464)

```diff
-       pause: PQ.f,
+       pause: Tk.g,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L466-L467` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L470-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L470-L471) · [Before (L466-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L466-L467)

```diff
-       pen: iQ.h,
-       "pen-field": IQ.d,
+       pen: pk.f,
+       "pen-field": ak.f,
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L470-L477` → after: `L474-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L474-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L474-L481) · [Before (L470-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L470-L477)

```diff
-       "person-arrow-down-to-line": SQ.f,
-       "person-arrow-up-from-line": uQ.f,
-       "person-falling-burst": DQ.g,
-       "person-military-pointing": aQ.d,
-       "person-skiing": wQ.h,
-       "person-running": EQ.f,
-       "person-walking": YQ.g,
-       play: OQ.c,
+       "person-arrow-down-to-line": Dk.c,
+       "person-arrow-up-from-line": Ck.i,
+       "person-falling-burst": Uk.f,
+       "person-military-pointing": Jk.f,
+       "person-skiing": Ek.i,
+       "person-running": uk.h,
+       "person-walking": rk.d,
+       play: Zk.e,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L479-L480` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L483-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L483-L484) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L479-L480)

```diff
-       "plus-circle": bQ.e,
-       "power-off": tQ.i,
+       "plus-circle": vk.i,
+       "power-off": Sk.e,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L483-L486` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L487-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L487-L490) · [Before (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L483-L486)

```diff
-       "ranking-star": WQ.e,
-       recycle: VQ.e,
-       "redo-alt": zQ.g,
-       refresh: AQ.e,
+       "ranking-star": nk.h,
+       recycle: xk.h,
+       "redo-alt": sk.f,
+       refresh: Nk.f,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L488-L489` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L492-L493) · [Before (L488-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L488-L489)

```diff
-       robot: FQ.g,
-       "rocket-launch": fQ.e,
+       robot: bk.d,
+       "rocket-launch": hk.f,
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L491` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L495) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L491)

```diff
-       "rotate-left": sQ.e,
+       "rotate-left": Vi.f,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L493` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L497) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L493)

```diff
-       scarf: mh.c,
+       scarf: Fi.h,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L495` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L499) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L495)

```diff
-       search: Qh.g,
+       search: ii.e,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L497-L498` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L501-L502) · [Before (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L497-L498)

```diff
-       "shield-alt": ch.i,
-       "shield-blank": xh.d,
+       "shield-alt": fi.f,
+       "shield-blank": Ki.f,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L500-L505` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L504-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L504-L509) · [Before (L500-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L500-L505)

```diff
-       shirt: Jh.h,
-       shoe: dh.h,
-       "shopping-cart": Zh.g,
-       "sign-out-alt": jh.e,
-       skull: Mh.c,
-       smile: nh.g,
+       shirt: Ii.i,
+       shoe: di.e,
+       "shopping-cart": Xi.e,
+       "sign-out-alt": Mi.f,
+       skull: Li.h,
+       smile: ji.h,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L507-L509` → after: `L511-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L511-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L511-L513) · [Before (L507-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L507-L509)

```diff
-       snowflake: Xh.h,
-       snowman: Uh.h,
-       sparkle: gh.f,
+       snowflake: ei.f,
+       snowman: gi.g,
+       sparkle: Yi.e,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L512-L513` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L516-L517) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L512-L513)

```diff
-       star: Ch.i,
-       "star-christmas": lh.e,
+       star: ti.e,
+       "star-christmas": wi.g,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L515-L521` → after: `L519-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L519-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L519-L525) · [Before (L515-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L515-L521)

```diff
-       store: Rh.e,
-       subtract: Ph.g,
-       "sun-bright": Lh.g,
-       sword: ih.e,
-       swords: Ih.h,
-       sync: Th.e,
-       "t-shirt": oc.c,
+       store: Ai.d,
+       subtract: Ti.d,
+       "sun-bright": ci.h,
+       sword: ai.f,
+       swords: Bi.i,
+       sync: mi.f,
+       "t-shirt": Tl.d,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L523-L524` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L527-L528) · [Before (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L523-L524)

```diff
-       "tachometer-alt-fast": Sh.g,
-       "teddy-bear": uh.g,
+       "tachometer-alt-fast": Ci.f,
+       "teddy-bear": Ui.f,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L527-L528` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L531-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L531-L532) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L527-L528)

```diff
-       "ticket-perforated": wh.f,
-       "trash-alt": Eh.e,
+       "ticket-perforated": ui.g,
+       "trash-alt": ri.f,
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L530` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L534) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L530)

```diff
-       "tree-christmas": Oh.h,
+       "tree-christmas": Wi.e,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L533-L541` → after: `L537-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L537-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L537-L545) · [Before (L533-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L533-L541)

```diff
-       truck: th.c,
-       tshirt: oc.f,
-       "up-from-bracket": Bh.f,
-       upload: Nh.d,
-       user: Wh.g,
-       "user-astronaut": Vh.f,
-       "user-check": zh.f,
-       "user-clock": Ah.e,
-       "user-friends": yh.e,
+       truck: Pi.g,
+       tshirt: Tl.e,
+       "up-from-bracket": Hi.e,
+       upload: ni.c,
+       user: xi.f,
+       "user-astronaut": si.c,
+       "user-check": Ni.h,
+       "user-clock": zi.g,
+       "user-friends": bi.d,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L544-L545` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L548-L549) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L544-L545)

```diff
-       "user-magnifying-glass": rh.f,
-       "user-minus": sh.e,
+       "user-magnifying-glass": Gl.d,
+       "user-minus": Fl.g,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L547-L551` → after: `L551-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L551-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L551-L555) · [Before (L547-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L547-L551)

```diff
-       "user-secret": mc.d,
-       "user-slash": Gc.d,
-       "user-unlock": Qc.f,
-       "users-crown": hc.h,
-       "users-gear": cc.e,
+       "user-secret": il.e,
+       "user-slash": ll.i,
+       "user-unlock": fl.h,
+       "users-crown": Kl.f,
+       "users-gear": yl.h,
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L553` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L557) · [Before (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L553)

```diff
-       "video-camera": Hc.f,
+       "video-camera": dl.g,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L555` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L559) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L555)

```diff
-       "volume-down": dc.f,
+       "volume-down": Ml.e,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L557` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L561) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L557)

```diff
-       "volume-medium": jc.e,
+       "volume-medium": jl.f,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L560` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L564) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L560)

```diff
-       warning: ec.e,
+       warning: gl.f,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/icons-solid.js` (Changed code · before: `L562-L567` → after: `L566-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ee9f1abf508da867c7a9aef677d980b2d6e531257e1be07280602f44e66df65) · [After (L566-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L566-L571) · [Before (L562-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/icons-solid.js#L562-L567)

```diff
-       "wifi-3": Uc.g,
-       "wifi-strong": gc.g,
-       wrench: lc.e,
-       x: pc.g,
-       xmark: qc.f,
-       zap: Cc.f
+       "wifi-3": wl.e,
+       "wifi-strong": ol.f,
+       wrench: Ol.f,
+       x: tl.f,
+       xmark: ql.e,
+       zap: Al.h
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (1781 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L4)

```diff
-   55432: (kk, mk, Gk) => {
+   55312: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L6-L1778` → after: `L6-L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L6-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L6-L1778) · [Before (L6-L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L6-L1778)

```diff
-       "./67.png": 55437,
-       "./67_projectile_base.png": 55439,
-       "./67_projectile_boosted.png": 55447,
-       "./AK-47.png": 55452,
-       "./AWP.png": 55460,
-       "./Block-19.png": 55464,
-       "./DMR.png": 55468,
-       "./Deagle.png": 55474,
-       "./Double-barreled.png": 55480,
-       "./FMR.png": 55482,
-       "./GPMG.png": 55486,
-       "./M16.png": 55489,
-       "./M1911.png": 55494,
-       "./MP40.png": 55500,
-       "./Mini Izu.png": 55508,
-       "./Minigun.png": 55514,
- ... (1757 more removed lines; see GitHub link above)
+       "./67.png": 55319,
+       "./67_projectile_base.png": 55328,
+       "./67_projectile_boosted.png": 55334,
+       "./AK-47.png": 55343,
+       "./AWP.png": 55346,
+       "./Block-19.png": 55351,
+       "./DMR.png": 55359,
+       "./Deagle.png": 55364,
+       "./Double-barreled.png": 55367,
+       "./FMR.png": 55371,
+       "./GPMG.png": 55380,
+       "./M16.png": 55386,
+       "./M1911.png": 55393,
+       "./MP40.png": 55398,
+       "./Mini Izu.png": 55401,
+       "./Minigun.png": 55403,
+ ... (1757 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1795) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1795)

```diff
-     }, hk.resolve = ck, kk.exports = hk, hk.id = 55432
+     }, iV.resolve = lV, VV.exports = iV, iV.id = 55312
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1797) · [Before (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1797)

```diff
-   55429: (kk, mk, Gk) => {
+   55304: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1803-L1805` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1803-L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1803-L1805) · [Before (L1803-L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1803-L1805)

```diff
-       hk = [149, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 8, 8, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 17, 65, 6, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, … [truncated]
-       ck = [1425, 1582, 442, 1242, 1300, 1225, 1662, 1162, 1164, 164, 409, 26, 104, 952, 1408, 667, 667, 667, 667, 1701, 1701, 1701, 1701, 1034, 1034, 1039, 70, 1038, 884, 1233, 1210, 335, 908, 908, 908, 908, 1628, 1628, 1628, 1628, 860, 860, 860, 860, 63, 1646, 1645, 442, 1242,  … [truncated]
-       xk = 12795,
+       iV = [149, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 8, 8, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 17, 65, 6, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, … [truncated]
+       lV = [1425, 1582, 442, 1242, 1300, 1225, 1662, 1162, 1164, 164, 409, 26, 104, 952, 1408, 667, 667, 667, 667, 1701, 1701, 1701, 1701, 1034, 1034, 1039, 70, 1038, 884, 1233, 1210, 335, 908, 908, 908, 908, 1628, 1628, 1628, 1628, 860, 860, 860, 860, 63, 1646, 1645, 442, 1242,  … [truncated]
+       fV = 14759,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1817) · [Before (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1817)

```diff
-       return null !== (mk = Jk.get(kk)) && void 0 !== mk ? mk : ""
+       return null !== (GV = yV.get(VV)) && void 0 !== GV ? GV : ""
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1822` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1822) · [Before (L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1822)

```diff
-       return null === mk ? null : "" === mk ? Gk(54096) : Gk(55432)(`./${mk}.png`)
+       return null === GV ? null : "" === GV ? FV(53901) : FV(55312)(`./${GV}.png`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1825` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1825) · [Before (L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1825)

```diff
-   55437: (kk, mk, Gk) => {
+   55319: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1828` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1828) · [Before (L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1828)

```diff
-   55439: (kk, mk, Gk) => {
+   55328: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1831` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1831) · [Before (L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1831)

```diff
-   55447: (kk, mk, Gk) => {
+   55334: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1834) · [Before (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1834)

```diff
-   55452: (kk, mk, Gk) => {
+   55343: (VV, GV, FV) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1837) · [Before (L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1837)

```diff
-   55460: (kk, mk, Gk) => {
+   55346: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1840` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1840) · [Before (L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1840)

```diff
-   55464: (kk, mk, Gk) => {
+   55351: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1843` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1843) · [Before (L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1843)

```diff
-   55468: (kk, mk, Gk) => {
+   55359: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1846` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1846) · [Before (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1846)

```diff
-   55474: (kk, mk, Gk) => {
+   55364: (VV, GV, FV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1849` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1849) · [Before (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1849)

```diff
-   55480: (kk, mk, Gk) => {
+   55367: (VV, GV, FV) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1852` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1852) · [Before (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1852)

```diff
-   55482: (kk, mk, Gk) => {
+   55371: (VV, GV, FV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1855` → after: `L1855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1855) · [Before (L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1855)

```diff
-   55486: (kk, mk, Gk) => {
+   55380: (VV, GV, FV) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1858` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1858) · [Before (L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1858)

```diff
-   55489: (kk, mk, Gk) => {
+   55386: (VV, GV, FV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1861` → after: `L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1861) · [Before (L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1861)

```diff
-   55494: (kk, mk, Gk) => {
+   55393: (VV, GV, FV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1864)

```diff
-   55500: (kk, mk, Gk) => {
+   55398: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1867) · [Before (L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1867)

```diff
-   55508: (kk, mk, Gk) => {
+   55401: (VV, GV, FV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1870` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1870) · [Before (L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1870)

```diff
-   55514: (kk, mk, Gk) => {
+   55403: (VV, GV, FV) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1873) · [Before (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1873)

```diff
-   55523: (kk, mk, Gk) => {
+   55409: (VV, GV, FV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1876` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1876) · [Before (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1876)

```diff
-   55525: (kk, mk, Gk) => {
+   55411: (VV, GV, FV) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1879` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1879) · [Before (L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1879)

```diff
-   55527: (kk, mk, Gk) => {
+   55419: (VV, GV, FV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1882) · [Before (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1882)

```diff
-   55531: (kk, mk, Gk) => {
+   55427: (VV, GV, FV) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1885` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1885) · [Before (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1885)

```diff
-   55540: (kk, mk, Gk) => {
+   55433: (VV, GV, FV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1888` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1888) · [Before (L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1888)

```diff
-   55542: (kk, mk, Gk) => {
+   55438: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1891` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1891) · [Before (L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1891)

```diff
-   55548: (kk, mk, Gk) => {
+   55446: (VV, GV, FV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1894` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1894) · [Before (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1894)

```diff
-   55551: (kk, mk, Gk) => {
+   55451: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1897` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1897) · [Before (L1897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1897)

```diff
-   55556: (kk, mk, Gk) => {
+   55458: (VV, GV, FV) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1900` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1900) · [Before (L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1900)

```diff
-   55560: (kk, mk, Gk) => {
+   55467: (VV, GV, FV) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1903` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1903) · [Before (L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1903)

```diff
-   55563: (kk, mk, Gk) => {
+   55473: (VV, GV, FV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1906) · [Before (L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1906)

```diff
-   55571: (kk, mk, Gk) => {
+   55481: (VV, GV, FV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1909` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1909) · [Before (L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1909)

```diff
-   55573: (kk, mk, Gk) => {
+   55484: (VV, GV, FV) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1912) · [Before (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1912)

```diff
-   55582: (kk, mk, Gk) => {
+   55490: (VV, GV, FV) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1915` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1915) · [Before (L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1915)

```diff
-   55590: (kk, mk, Gk) => {
+   55494: (VV, GV, FV) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1918` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1918) · [Before (L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1918)

```diff
-   55596: (kk, mk, Gk) => {
+   55498: (VV, GV, FV) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1921` → after: `L1921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1921) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1921)

```diff
-   55603: (kk, mk, Gk) => {
+   55500: (VV, GV, FV) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1924) · [Before (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1924)

```diff
-   55611: (kk, mk, Gk) => {
+   55502: (VV, GV, FV) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1927) · [Before (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1927)

```diff
-   55618: (kk, mk, Gk) => {
+   55510: (VV, GV, FV) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1930)

```diff
-   55627: (kk, mk, Gk) => {
+   55515: (VV, GV, FV) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1933) · [Before (L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1933)

```diff
-   55631: (kk, mk, Gk) => {
+   55524: (VV, GV, FV) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1936` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1936) · [Before (L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1936)

```diff
-   55633: (kk, mk, Gk) => {
+   55528: (VV, GV, FV) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1939) · [Before (L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1939)

```diff
-   55635: (kk, mk, Gk) => {
+   55533: (VV, GV, FV) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1942) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1942)

```diff
-   55644: (kk, mk, Gk) => {
+   55541: (VV, GV, FV) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1945` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1945) · [Before (L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1945)

```diff
-   55650: (kk, mk, Gk) => {
+   55544: (VV, GV, FV) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1948) · [Before (L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1948)

```diff
-   55659: (kk, mk, Gk) => {
+   55546: (VV, GV, FV) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1951` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1951) · [Before (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1951)

```diff
-   55666: (kk, mk, Gk) => {
+   55549: (VV, GV, FV) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1954) · [Before (L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1954)

```diff
-   55672: (kk, mk, Gk) => {
+   55557: (VV, GV, FV) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1957) · [Before (L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1957)

```diff
-   55680: (kk, mk, Gk) => {
+   55560: (VV, GV, FV) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1960) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1960)

```diff
-   55686: (kk, mk, Gk) => {
+   55564: (VV, GV, FV) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1963` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1963) · [Before (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1963)

```diff
-   55689: (kk, mk, Gk) => {
+   55568: (VV, GV, FV) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1966) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1966)

```diff
-   55694: (kk, mk, Gk) => {
+   55572: (VV, GV, FV) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1969` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1969) · [Before (L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1969)

```diff
-   55697: (kk, mk, Gk) => {
+   55574: (VV, GV, FV) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1972` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1972) · [Before (L1972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1972)

```diff
-   55704: (kk, mk, Gk) => {
+   55582: (VV, GV, FV) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1975) · [Before (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1975)

```diff
-   55709: (kk, mk, Gk) => {
+   55590: (VV, GV, FV) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1978) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1978)

```diff
-   55712: (kk, mk, Gk) => {
+   55593: (VV, GV, FV) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1981` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1981) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1981)

```diff
-   55715: (kk, mk, Gk) => {
+   55602: (VV, GV, FV) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/itemSprites.js` (Changed code · before: `L1984` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bdR1984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f1e774d8792acce6e29f9a5d26351767de96105e5382e037d5d7d1a1601df0bd) · [After (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1984) · [Before (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/itemSprites.js#L1984)

```diff
-   55718: (kk, mk, Gk) => {
+   55607: (VV, GV, FV) => {
```
