# Changed — Bundle Modifications Report (Part 111 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `111 / 182` (**248** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 110](part-110.md) · [Part 112 →](part-112.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (533 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 89. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1377-L1482` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1764-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1764-L1824) · [Before (L1377-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1377-L1482)

```diff
-           return null
-         }
-         _updateRigCameras() {
-           const hh = this._rigCameras[0],
-             bh = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case Oh.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case Oh.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case Oh.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case Oh.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case Oh.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Bh = this.cameraRigMode === Oh.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 xh = this.cameraRigMode === Oh.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Bh, hh), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * xh, bh);
-               break
-             }
- ... (90 more removed lines; see GitHub link above)
+         } return Xm
+     }
+ 
+     function Dn(mm, xm, Qm) {
+       return PX(PX(PX(PX({}, OX({}, mm.resourceAttributes)), {}, {
+         "service.name": mm.serviceName || "unknown_service"
+       }, mm.environment && {
+         "deployment.environment": mm.environment
+       }), mm.serviceVersion && {
+         "service.version": mm.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": xm,
+         "telemetry.sdk.version": Qm
+       })
+     }
+     const un = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
+ ... (45 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1485-L1488` → after: `L1835-L1856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1835-L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1835-L1856) · [Before (L1485-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1485-L1488)

```diff
-       removeByType(hh) {
-         for (const bh in this.attached) {
-           const Bh = this.attached[bh];
-           Bh.getClassName() === hh && (Bh.detachControl(), Bh.camera = null, delete this.attached[bh], this.rebuildInputCheck())
+     }
+ 
+     function kn(mm, xm, Qm, am) {
+       const Xm = mm.level || "info",
+         {
+           text: Om,
+           number: nm
+         } = Jn[Xm] || An,
+         gm = function() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(mm) + "000000"
+         }(dQ(am) ? am : void 0),
+         Ym = {};
+       xm.distinctId && (Ym.posthogDistinctId = xm.distinctId), xm.sessionId && (Ym.sessionId = xm.sessionId), xm.windowId && (Ym["window.id"] = xm.windowId), rQ(xm.sessionStartTimestamp) || (Ym.sessionStartTimestamp = String(xm.sessionStartTimestamp)), rQ(xm.lastActivityTimestamp … [truncated]
+       const cm = PX({}, Ym),
+         Km = mm.attributes;
+ ... (6 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1490-L1494` → after: `L1858-L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1858-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1858-L1870) · [Before (L1490-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1490-L1494)

```diff
-       }
-       _addCheckInputs(hh) {
-         const bh = this.checkInputs;
-         return () => {
-           bh(), hh()
+         for (const Qm of mm) {
+           let mm;
+           try {
+             mm = Km[Qm]
+           } catch (xm) {
+             mm = aX
+           }
+           Object.defineProperty(cm, Qm, {
+             value: mm,
+             enumerable: !0,
+             writable: !0,
+             configurable: !0
+           })
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1497-L1498` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1873-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1873-L1903) · [Before (L1497-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1497-L1498)

```diff
-       attachInput(hh) {
-         this.attachedToElement && hh.attachControl(this.noPreventDefault)
+       const ym = {
+         timeUnixNano: gm,
+         observedTimeUnixNano: gm,
+         severityNumber: nm,
+         severityText: Om,
+         body: {
+           stringValue: Zn(mm.body)
+         },
+         attributes: en(cm, Qm)
+       };
+       return mm.trace_id && (ym.traceId = mm.trace_id), mm.span_id && (ym.spanId = mm.span_id), kQ(mm.trace_flags) || (ym.flags = mm.trace_flags), ym
+     }
+ 
+     function Sn(mm, xm, Qm) {
+       return Dn(mm, xm, Qm)
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1500-L1505` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1905-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1905-L1908) · [Before (L1500-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1500-L1505)

```diff
-       attachElement() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           hh = !Oh.d.ForceAttachControlToAlwaysPreventDefault && hh, this.attachedToElement = !0, this.noPreventDefault = hh;
-           for (const bh in this.attached) this.attached[bh].attachControl(hh)
-         }
+     }
+     var rn = class {
+       constructor(mm) {
+         this._onFire = mm, this._firesAt = 0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1507-L1510` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1910-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1910-L1911) · [Before (L1507-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1507-L1510)

```diff
-       detachElement() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const bh in this.attached) this.attached[bh].detachControl(), hh && (this.attached[bh].camera = null);
-         this.attachedToElement = !1
+       get pending() {
+         return !!this._timer
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1512-L1517` → after: `L1913-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1913-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1913-L1919) · [Before (L1512-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const hh in this.attached) {
-           const bh = this.attached[hh];
-           bh.checkInputs && (this.checkInputs = this._addCheckInputs(bh.checkInputs.bind(bh)))
-         }
+       arm(mm) {
+         this.clear(), this._firesAt = Date.now() + mm, this._timer = eX((() => {
+           this._timer = void 0, this._onFire()
+         }), mm)
+       }
+       armNoEarlierThan(mm) {
+         this._timer && Date.now() + mm <= this._firesAt || this.arm(mm)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1922) · [Before (L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1924-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1522-L1527)

```diff
-       serialize(hh) {
-         const bh = {};
-         for (const Bh in this.attached) {
-           const hh = this.attached[Bh],
-             xh = fh.d.Serialize(hh);
-           bh[hh.getClassName()] = xh
+     };
+ 
+     function dn() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function sn(mm, xm, Qm, am) {
+       const Xm = Math.min(Math.max(0, xm - 1), 6),
+         Om = mm * Math.pow(2, Xm);
+       return Math.round((void 0 === am ? Om : Math.min(Om, Math.max(am, mm))) * Qm)
+     }
+     var Gn = class {
+       constructor(mm, xm, Qm, am, Xm) {
+         let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           nm = arguments.length > 6 ? arguments[6] : void 0;
+         var gm;
+ ... (36 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1977) · [Before (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1529)

```diff
-         hh.inputsmgr = bh
+         return am
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1979-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1531-L1548)

```diff
-       parse(hh) {
-         const bh = hh.inputsmgr;
-         if (bh) {
-           this.clear();
-           for (const hh in bh) {
-             const Bh = Xh[hh];
-             if (Bh) {
-               const xh = bh[hh],
-                 Vh = fh.d.Parse((() => new Bh), xh, null);
-               this.add(Vh)
-             }
-           }
-         } else
-           for (const Bh in this.attached) {
-             const bh = Xh[this.attached[Bh].getClassName()];
-             if (bh) {
- ... (2 more removed lines; see GitHub link above)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const mm = Date.now(),
+           xm = mm - this._intervalWindowStart;
+         return this._rateCapWindowMs > xm && xm >= 0 || (this._intervalWindowStart = mm, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var mm = this;
+         return iQ((function*() {
+           if (!mm._instance.isDisabled) return mm._flushPromise || (mm._flushPromise = mm._flushInner().finally((() => {
+             mm._flushPromise = null
+           }))), mm._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var mm = this;
+ ... (20 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2079-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1553-L1781)

```diff
-     var mh = Bh(44068),
-       wh = Bh(43999);
-     let lh = (() => {
-       var hh;
-       let bh, Bh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th = [],
-         fh = [],
-         Xh = [],
-         Kh = [],
-         lh = [],
-         Ch = [],
-         ih = [],
-         Yh = [],
-         Qh = [],
-         Lh = [],
-         ph = [],
-         dh = [],
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Un(mm, xm, Qm, am) {
+       let Xm = "";
+       return am && (Xm = Object.keys(am).sort().map((mm => `${JSON.stringify(mm)}:${JSON.stringify(am[mm])}`)).join(",")), `${mm}\0${xm}\0${null!=Qm?Qm:""}\0${Xm}`
+     }
+     var Nn = class {
+       constructor(mm, xm, Qm) {
+         this._instance = mm, this._config = xm, this._logger = Qm, this._series = new Map, this._flushTimer = new rn((() => this.flush().catch((mm => {
+           this._logger.error("Metrics flush failed:", mm)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new gX, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Qm = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: mm,
+ ... (4 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1783-L1903` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2100-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2100-L2107) · [Before (L1783-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1783-L1903)

```diff
-       })(), hh
-     })();
-     Xh.FreeCameraKeyboardMoveInput = lh;
-     var Ch = Bh(43744),
-       ih = Bh(44060);
-     let Yh = (() => {
-       var hh;
-       let bh, Bh, kh = [],
-         Oh = [],
-         vh = [],
-         Zh = [];
-       return hh = class {
-         _applyPointerRotation(hh, bh) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const Bh = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!Bh || "rotate" !== Bh.interaction) return;
- ... (105 more removed lines; see GitHub link above)
+       }
+       gauge(mm, xm, Qm) {
+         this._capture({
+           name: mm,
+           type: "gauge",
+           value: xm,
+           unit: null == Qm ? void 0 : Qm.unit,
+           attributes: null == Qm ? void 0 : Qm.attributes
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1905-L1990` → after: `L2109-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2109-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2109-L2116) · [Before (L1905-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1905-L1990)

```diff
-       })(), hh
-     })();
-     Xh.FreeCameraMouseInput = Yh;
-     var Qh = Bh(44076);
-     let Lh = (() => {
-       var hh;
-       let bh, Bh, kh, Oh = [],
-         vh = [],
-         Zh = [],
-         Rh = [],
-         nh = [],
-         oh = [];
-       return hh = class {
-         constructor() {
-           this.wheelPrecisionX = (0, xh.j)(this, Oh, 3), this.wheelPrecisionY = ((0, xh.j)(this, vh), (0, xh.j)(this, Zh, 3)), this.wheelPrecisionZ = ((0, xh.j)(this, Rh), (0, xh.j)(this, nh, 3)), this.onChangedObservable = ((0, xh.j)(this, oh), new Ch.c), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (70 more removed lines; see GitHub link above)
+       }
+       histogram(mm, xm, Qm) {
+         this._capture({
+           name: mm,
+           type: "histogram",
+           value: xm,
+           unit: null == Qm ? void 0 : Qm.unit,
+           attributes: null == Qm ? void 0 : Qm.attributes
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1992-L2055` → after: `L2118-L2153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2118-L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2118-L2153) · [Before (L1992-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L1992-L2055)

```diff
-       })(), hh
-     })();
-     var ph;
-     ! function(hh) {
-       hh[hh.MoveRelative = 0] = "MoveRelative", hh[hh.RotateRelative = 1] = "RotateRelative", hh[hh.MoveScene = 2] = "MoveScene"
-     }(ph || (ph = {}));
-     let dh = (() => {
-       var hh;
-       let bh, Bh, Oh, vh, Zh, Rh, nh, oh, Wh, Th = Lh,
-         Hh = [];
-       return hh = class extends Th {
-         constructor() {
-           super(...arguments), this.camera = (0, xh.j)(this, Hh), this._moveRelative = kh.l.Zero(), this._rotateRelative = kh.l.Zero(), this._moveScene = kh.l.Zero(), this._wheelXAction = ph.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ph.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (48 more removed lines; see GitHub link above)
+       }
+       flush() {
+         var mm = this;
+         const xm = this._flushPromise,
+           Qm = function() {
+             var Qm = iQ((function*() {
+               xm && (yield xm.catch((() => {}))), yield mm._doFlush()
+             }));
+             return function() {
+               return Qm.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Qm && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Qm, Qm
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2057-L2058` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2155-L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2155-L2164) · [Before (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2057-L2058)

```diff
-         set wheelZMoveScene(hh) {
-           null === hh && this._wheelZAction !== ph.MoveScene || (this._wheelZAction = ph.MoveScene, this._wheelZActionCoordinate = hh)
+         let Xm = this._series.get(am);
+         if (!Xm) {
+           if (!this._admitNewSeries()) return;
+           Xm = {
+             name: xm.name,
+             type: xm.type,
+             unit: xm.unit,
+             attributes: Qm,
+             windowStartMs: Date.now()
+           }, this._series.set(am, Xm)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2060-L2061` → after: `L2166-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2166-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2166-L2196) · [Before (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2060-L2061)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== ph.MoveScene ? null : this._wheelZActionCoordinate
+         const Om = this._typeByName.get(xm.name);
+         void 0 === Om ? this._typeByName.set(xm.name, xm.type) : Om === xm.type || this._typeCollisionWarned.has(xm.name) || (this._typeCollisionWarned.add(xm.name), this._logger.warn(`Metric name '${xm.name}' is already used as a ${Om}; recording it as a ${xm.type} too will blen … [truncated]
+       }
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       }
+       _fold(mm, xm) {
+         switch (mm.type) {
+           case "count":
+             var Qm;
+             mm.total = (null !== (Qm = mm.total) && void 0 !== Qm ? Qm : 0) + xm;
+             break;
+           case "gauge":
+             mm.last = xm;
+             break;
+           case "histogram": {
+ ... (15 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2063-L2069` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2198-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2198-L2209) · [Before (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2063-L2069)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.KBh().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const hh = kh.d.Zero();
-           this.camera.getViewMatrix().invertToRef(hh);
-           const bh = kh.l.Zero();
-           kh.l.TransformNormalToRef(this._moveRelative, hh, bh), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(bh), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       }
+       _runBeforeSend(mm) {
+         const xm = this._config.beforeSend;
+         if (!xm) return mm;
+         const Qm = tQ(xm) ? xm : [xm];
+         let am = mm;
+         for (const Xm of Qm) try {
+           const mm = Xm(am);
+           if (!mm) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           am = mm
+         } catch (mm) {
+           return this._logger.error("Error in beforeSend function for metric:", mm), null
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2071-L2072` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2211-L2308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2211-L2308) · [Before (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2071-L2072)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return am
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+       }
+       _nextFlushDelay() {
+         return Math.max(sn(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var mm = this;
+         return iQ((function*() {
+           if (mm._flushTimer.clear(), 0 === mm._series.size) return;
+           const xm = mm._series;
+           mm._series = new Map, mm._seriesCapWarned = !1, mm._typeByName = new Map, mm._typeCollisionWarned = new Set;
+           const Qm = mm._generation,
+             am = yield mm._instance._sendMetricsBatch(mm._buildPayload(xm));
+ ... (82 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2074-L2090` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2310-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2310-L2318) · [Before (L2074-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2074-L2090)

```diff
-         _updateCameraProperty(hh, bh, Bh) {
-           if (0 === hh) return;
-           if (null === bh || null === Bh) return;
-           let xh = null;
-           switch (bh) {
-             case ph.MoveRelative:
-               xh = this._moveRelative;
-               break;
-             case ph.RotateRelative:
-               xh = this._rotateRelative;
-               break;
-             case ph.MoveScene:
-               xh = this._moveScene
-           }
-           switch (Bh) {
-             case 0:
- ... (1 more removed lines; see GitHub link above)
+         return Array.from(Qm.values())
+       }
+       _mergeWindowBack(mm) {
+         for (const [am, Xm] of mm) {
+           const mm = this._series.get(am);
+           if (mm) switch (mm.windowStartMs = Math.min(mm.windowStartMs, Xm.windowStartMs), mm.type) {
+             case "count":
+               var xm, Qm;
+               mm.total = (null !== (xm = mm.total) && void 0 !== xm ? xm : 0) + (null !== (Qm = Xm.total) && void 0 !== Qm ? Qm : 0);
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2092-L2093` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2320) · [Before (L2092-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2092-L2093)

```diff
-             case 1:
-               xh.set(0, hh, 0);
+             case "gauge":
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2095-L2133` → after: `L2322-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2322-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2322-L2342) · [Before (L2095-L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2095-L2133)

```diff
-             case 2:
-               xh.set(0, 0, hh)
-           }
-         }
-       }, (() => {
-         const kh = "function" === typeof Symbol && Symbol.metadata ? Object.create(Th[Symbol.metadata] ?? null) : void 0;
-         bh = [(0, Vh.A)()], Bh = [(0, Vh.A)()], Oh = [(0, Vh.A)()], vh = [(0, Vh.A)()], Zh = [(0, Vh.A)()], Rh = [(0, Vh.A)()], nh = [(0, Vh.A)()], oh = [(0, Vh.A)()], Wh = [(0, Vh.A)()], (0, xh.h)(hh, null, bh, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelXMoveRelative" in hh,
-             set: (hh, bh) => {
-               hh.wheelXMoveRelative = bh
-             }
- ... (23 more removed lines; see GitHub link above)
+             case "histogram":
+               if (Xm.hist)
+                 if (mm.hist) {
+                   mm.hist.count += Xm.hist.count, mm.hist.sum += Xm.hist.sum, mm.hist.min = Math.min(mm.hist.min, Xm.hist.min), mm.hist.max = Math.max(mm.hist.max, Xm.hist.max);
+                   for (let xm = 0; mm.hist.bucketCounts.length > xm; xm++) mm.hist.bucketCounts[xm] += Xm.hist.bucketCounts[xm]
+                 } else mm.hist = Xm.hist
+           } else this._admitNewSeries() && this._series.set(am, Xm)
+         }
+       }
+     };
+     const wn = function(mm) {
+         let {
+           debugEnabled: xm
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qm = {
+           _log(Qm) {
+ ... (5 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2136-L2146` → after: `L2347-L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2347-L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2347-L2349) · [Before (L2136-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2136-L2146)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, vh, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelXRotateRelative" in hh,
-             set: (hh, bh) => {
-               hh.wheelXRotateRelative = bh
-             }
+           debug() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("debug", ...xm)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2148-L2158` → after: `L2351-L2353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2351-L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2351-L2353) · [Before (L2148-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2148-L2158)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, Zh, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelYRotateRelative" in hh,
-             set: (hh, bh) => {
-               hh.wheelYRotateRelative = bh
-             }
+           info() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("log", ...xm)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2160-L2170` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2355-L2357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2355-L2357) · [Before (L2160-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2160-L2170)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, Rh, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelZRotateRelative" in hh,
-             set: (hh, bh) => {
-               hh.wheelZRotateRelative = bh
-             }
+           warn() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("warn", ...xm)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2172-L2182` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2359-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2359-L2361) · [Before (L2172-L2182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2172-L2182)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, nh, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelXMoveScene" in hh,
-             set: (hh, bh) => {
-               hh.wheelXMoveScene = bh
-             }
+           error() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("error", ...xm)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2184-L2194` → after: `L2363-L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2363-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2363-L2365) · [Before (L2184-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2184-L2194)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, oh, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelYMoveScene" in hh,
-             set: (hh, bh) => {
-               hh.wheelYMoveScene = bh
-             }
+           critical() {
+             for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
+             console.error(mm, ...Qm)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2196-L2206` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2367-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2367-L2368) · [Before (L2196-L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2196-L2206)

```diff
-           metadata: kh
-         }, null, Hh), (0, xh.h)(hh, null, Wh, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: hh => "wheelZMoveScene" in hh,
-             set: (hh, bh) => {
-               hh.wheelZMoveScene = bh
-             }
+           uninitializedWarning(mm) {
+             Qm.error(`You must initialize PostHog before calling ${mm}`)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2208-L2619` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2370) · [Before (L2208-L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2208-L2619)

```diff
-           metadata: kh
-         }, null, Hh), kh && Object.defineProperty(hh, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: kh
-         })
-       })(), hh
-     })();
-     Xh.FreeCameraMouseWheelInput = dh;
-     let Ih = (() => {
-       var hh;
-       let bh, Bh, Oh = [],
-         vh = [],
-         Zh = [],
-         Rh = [];
- ... (396 more removed lines; see GitHub link above)
+           createLogger: (xm, Qm) => wn(`${mm} ${xm}`, Qm)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2621-L2638` → after: `L2372-L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2372-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2372-L2378) · [Before (L2621-L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2621-L2638)

```diff
-         if (hh && Rh(this.pickedMesh, Bh), this.ray) {
-           const bh = xh.i.AJ[0].Cbh(Bh);
-           hh || Rh(this.pickedMesh, bh), xh.l.Dot(bh, this.ray.direction) > 0 && Bh.negateInPlace()
-         }
-         return Bh.normalize(), Bh
-       }
-       getTextureCoordinates() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh.g.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(hh)) return null;
-         const bh = this.pickedMesh.NBh();
-         if (!bh) return null;
-         const Bh = this.pickedMesh.getVerticesData(hh);
-         if (!Bh) return null;
-         let kh = xh.k.FromArray(Bh, 2 * bh[3 * this.faceId]),
-           Oh = xh.k.FromArray(Bh, 2 * bh[3 * this.faceId + 1]),
-           vh = xh.k.FromArray(Bh, 2 * bh[3 * this.faceId + 2]);
- ... (2 more removed lines; see GitHub link above)
+         return Qm
+       },
+       In = wn("[PostHog.js]"),
+       En = In.createLogger;
+ 
+     function Bn(mm, xm) {
+       tQ(mm) && mm.forEach(xm)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2640-L2773` → after: `L2380-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2380-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2380-L2400) · [Before (L2640-L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2640-L2773)

```diff
-   },
-   44246: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => xh
-     });
-     let xh = !1
-   },
-   44150: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Wh
-     });
-     var xh = Bh(43890),
-       Vh = Bh(43880),
-       kh = Bh(43882);
-     class Oh {
-       constructor(hh, bh, Bh) {
- ... (118 more removed lines; see GitHub link above)
+ 
+     function pn(mm, xm) {
+       if (!rQ(mm))
+         if (tQ(mm)) mm.forEach(xm);
+         else if ((mm => mm instanceof FormData)(mm)) mm.forEach(((mm, Qm) => xm(mm, Qm)));
+       else
+         for (const Qm in mm) uQ.call(mm, Qm) && xm(mm[Qm], Qm)
+     }
+     const Mn = function(mm) {
+       for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
+       for (const Xm of Qm)
+         for (const xm in Xm) void 0 !== Xm[xm] && (mm[xm] = Xm[xm]);
+       return mm
+     };
+ 
+     function Wn(mm) {
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2775-L2804` → after: `L2402-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2402-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2402-L2409) · [Before (L2775-L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2775-L2804)

```diff
-     Oh._TmpVector3 = (0, xh.e)(3, Vh.l.Zero);
-     class vh {
-       constructor(hh, bh, Bh) {
-         this.center = Vh.l.Zero(), this.centerWorld = Vh.l.Zero(), this.minimum = Vh.l.Zero(), this.maximum = Vh.l.Zero(), this.reConstruct(hh, bh, Bh)
-       }
-       reConstruct(hh, bh, Bh) {
-         this.minimum.Cbh(hh), this.maximum.Cbh(bh);
-         const xh = Vh.l.Distance(hh, bh);
-         bh.addToRef(hh, this.center).scaleInPlace(.5), this.radius = .5 * xh, this._update(Bh || Vh.d.IdentityReadOnly)
-       }
-       scale(hh) {
-         const bh = vh._TmpVector3,
-           Bh = this.maximum.subtractToRef(this.minimum, bh[0]),
-           xh = Bh.length();
-         Bh.normalizeFromLength(xh);
-         const Vh = xh * hh,
- ... (14 more removed lines; see GitHub link above)
+     const jn = function(mm) {
+         return function() {
+           try {
+             for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
+             return mm.apply(this, Qm)
+           } catch (mm) {
+             In.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), In.critical(mm)
+           }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2849-L2917` → after: `L2412-L2424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2412-L2424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2412-L2424) · [Before (L2849-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2849-L2917)

```diff
-       oh = (hh, bh, Bh) => (nh(hh, bh, Zh), nh(hh, Bh, Rh), !(Zh.min > Rh.max || Rh.min > Zh.max));
-     class Wh {
-       constructor(hh, bh, Bh) {
-         this._isLocked = !1, this.boundingBox = new Oh(hh, bh, Bh), this.boundingSphere = new vh(hh, bh, Bh)
-       }
-       reConstruct(hh, bh, Bh) {
-         this.boundingBox.reConstruct(hh, bh, Bh), this.boundingSphere.reConstruct(hh, bh, Bh)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
- ... (53 more removed lines; see GitHub link above)
+       qn = function(mm) {
+         const xm = {};
+         return pn(mm, (function(mm, Qm) {
+           (oQ(mm) && mm.length > 0 || dQ(mm)) && (xm[Qm] = mm)
+         })), xm
+       };
+ 
+     function zn(mm) {
+       const xm = PX({}, mm);
+       for (const Qm of ["name", "message", "stack", "cause", "errors"]) try {
+         Qm in mm && (xm[Qm] = mm[Qm])
+       } catch (mm) {}
+       return xm
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2919-L2926` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2426) · [Before (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2919-L2926)

```diff
-     Wh._TmpVector3 = (0, xh.e)(2, Vh.l.Zero)
-   },
-   43861: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh
-     });
-     var xh = Bh(43803);
-     let Vh = !1;
+     const Ln = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2928-L2949` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2428-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2428-L2434) · [Before (L2928-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2928-L2949)

```diff
-     function kh() {
-       Vh || (Vh = !0, xh.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, xh.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, xh.e.prototype.createRenderPassId = function(hh) {
-         const bh = ++xh.e._RenderPassIdCounter;
-         return this._renderPassNames[bh] = hh ?? "NONAME", bh
-       }, xh.e.prototype.releaseRenderPassId = function(hh) {
-         this._renderPassNames[hh] = void 0;
-         for (let bh = 0; bh < this.scenes.length; ++bh) {
-           const Bh = this.scenes[bh];
-           for (let bh = 0; bh < Bh.meshes.length; ++bh) {
-             const xh = Bh.meshes[bh];
-             if (xh._releaseRenderPassId(hh), xh.wBh)
-               for (let bh = 0; bh < xh.wBh.length; ++bh) {
- ... (6 more removed lines; see GitHub link above)
+     function Cn(mm) {
+       const xm = null == mm ? void 0 : mm.hostname;
+       if (!oQ(xm)) return !1;
+       const Qm = xm.split(".").slice(-2).join(".");
+       for (const am of Ln)
+         if (Qm === am) return !1;
+       return !0
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2959-L2966` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2437-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2437-L2444) · [Before (L2959-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2959-L2966)

```diff
-     function kh() {
-       Vh || (Vh = !0, xh.ThinEngine.prototype.updateDynamicIndexBuffer = function(hh, bh) {
-         let Bh;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(hh), Bh = hh.is32Bits ? bh instanceof Uint32Array ? bh : new Uint32Array(bh) : bh instanceof Uint16Array ? bh : new Uint16Array(bh), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Bh, … [truncated]
-       }, xh.ThinEngine.prototype.updateDynamicVertexBuffer = function(hh, bh, Bh, xh) {
-         this.bindArrayBuffer(hh), void 0 === Bh && (Bh = 0);
-         const Vh = bh.byteLength || bh.length;
-         void 0 === xh || xh >= Vh && 0 === Bh ? bh instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Bh, new Float32Array(bh)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Bh, bh) : bh instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Bh, new Floa … [truncated]
+     function Rn(mm, xm, Qm, am) {
+       const {
+         capture: Xm = !1,
+         passive: Om = !0
+       } = null != am ? am : {};
+       null == mm || mm.addEventListener(xm, Qm, {
+         capture: Xm,
+         passive: Om
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L2969-L3008` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2447-L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2447-L2449) · [Before (L2969-L3008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L2969-L3008)

```diff
-   },
-   43796: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Yh,
-       e: () => Ch,
-       l: () => ih,
-       h: () => Sh,
-       m: () => ah
-     });
-     class xh {
-       constructor() {
-         this.children = []
-       }
-       isValid(hh) {
-         return !0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Hn(mm) {
+       return "ph_toolbar_internal" === mm.name
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3010-L3018` → after: `L2451-L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2451-L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2451-L2463) · [Before (L3010-L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3010-L3018)

```diff
-     class Vh {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+     const mg = mm => {
+       if (mQ) {
+         try {
+           const xm = mm + "=",
+             Qm = mQ.cookie.split(";").filter((mm => mm.length));
+           for (let mm = 0; Qm.length > mm; mm++) {
+             let am = Qm[mm];
+             for (;
+               " " == am.charAt(0);) am = am.substring(1, am.length);
+             if (0 === am.indexOf(xm)) return decodeURIComponent(am.substring(xm.length, am.length))
+           }
+         } catch (mm) {}
+         return null
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3020-L3026` → after: `L2465-L2495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2465-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2465-L2495) · [Before (L3020-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3020-L3026)

```diff
-       set lines(hh) {
-         this._lines.length = 0;
-         for (const bh of hh) {
-           if (!bh || "\r" === bh) continue;
-           if ("#" === bh[0]) {
-             this._lines.push(bh);
-             continue
+     };
+     Math.trunc || (Math.trunc = function(mm) {
+       return 0 > mm ? Math.ceil(mm) : Math.floor(mm)
+     }), Number.isInteger || (Number.isInteger = function(mm) {
+       return dQ(mm) && isFinite(mm) && Math.floor(mm) === mm
+     });
+     var xg = class mm {
+         constructor(mm) {
+           if (this.bytes = mm, 16 !== mm.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(xm, Qm, am, Xm) {
+           if (!Number.isInteger(xm) || !Number.isInteger(Qm) || !Number.isInteger(am) || !Number.isInteger(Xm) || 0 > xm || 0 > Qm || 0 > am || 0 > Xm || xm > 0xffffffffffff || Qm > 4095 || am > 1073741823 || Xm > 4294967295) throw new RangeError("invalid field value");
+           const Om = new Uint8Array(16);
+           return Om[0] = xm / Math.pow(2, 40), Om[1] = xm / Math.pow(2, 32), Om[2] = xm / Math.pow(2, 24), Om[3] = xm / Math.pow(2, 16), Om[4] = xm / 256, Om[5] = xm, Om[6] = 112 | Qm >>> 8, Om[7] = Qm, Om[8] = 128 | am >>> 24, Om[9] = am >>> 16, Om[10] = am >>> 8, Om[11] = am, O … [truncated]
+         }
+         toString() {
+ ... (15 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3028-L3032` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2497-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2497-L2508) · [Before (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3028-L3032)

```diff
-           const hh = bh.trim();
-           if (!hh) continue;
-           if (hh.startsWith("//")) {
-             this._lines.push(bh);
-             continue
+           return 0
+         }
+       },
+       Qg = class {
+         generate() {
+           const mm = this.generateOrAbort();
+           if (!kQ(mm)) return mm;
+           {
+             this._timestamp = 0;
+             const mm = this.generateOrAbort();
+             if (kQ(mm)) throw new Error("Could not generate UUID after timestamp reset");
+             return mm
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3034-L3036` → after: `L2510-L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2510-L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2510-L2516) · [Before (L3034-L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3034-L3036)

```diff
-           const Bh = hh.indexOf(";");
-           if (-1 === Bh) this._lines.push(hh);
-           else if (Bh === hh.length - 1) hh.length > 1 && this._lines.push(hh);
+         }
+         generateOrAbort() {
+           const mm = (() => {
+             const mm = Date.now();
+             return dQ(mm) && isFinite(mm) ? Math.min(Math.max(Math.floor(mm), 0), 0xffffffffffff) : 0
+           })();
+           if (mm > this._timestamp) this._timestamp = mm, this._resetCounter();
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3038-L3042` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2518-L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2518-L2519) · [Before (L3038-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3038-L3042)

```diff
-             const hh = bh.split(";");
-             for (let bh = 0; bh < hh.length; bh++) {
-               let Bh = hh[bh];
-               Bh && (Bh = Bh.trim(), Bh && this._lines.push(Bh + (bh !== hh.length - 1 ? ";" : "")))
-             }
+             if (this._timestamp >= mm + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3045-L3051` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2523-L2524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2523-L2524) · [Before (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3045-L3051)

```diff
-       }
-     }
-     class kh extends xh {
-       process(hh, bh, Bh) {
-         for (let xh = 0; xh < this.children.length; xh++) {
-           const Vh = this.children[xh];
-           if (Vh.isValid(hh)) return Vh.process(hh, bh, Bh)
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3053-L3108` → after: `L2526-L2538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2526-L2538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2526-L2538) · [Before (L3053-L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3053-L3108)

```diff
-         return ""
-       }
-     }
-     class Oh extends xh {
-       isValid(hh) {
-         return this.testExpression.isTrue(hh)
-       }
-     }
-     class vh {
-       isTrue(hh) {
-         return !0
-       }
-       static postfixToInfix(hh) {
-         const bh = [];
-         for (const Bh of hh)
-           if (void 0 === vh._OperatorPriority[Bh]) bh.push(Bh);
- ... (40 more removed lines; see GitHub link above)
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new Xg
+         }
+       };
+     let ag = mm => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let xm = 0; mm.length > xm; xm++) mm[xm] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return mm
+     };
+     Cx && !kQ(Cx.crypto) && crypto.getRandomValues && (ag = mm => crypto.getRandomValues(mm));
+     var Xg = class {
+       nextUint32() {
+         return this._buffer.length > this._cursor || (ag(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3110-L3112` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2540-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2540-L2541) · [Before (L3110-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3110-L3112)

```diff
-       static ClearCache() {
-         const hh = Array.from(vh._InfixToPostfixCache.entries()).sort(((hh, bh) => hh[1].accessTime - bh[1].accessTime));
-         for (let bh = 0; bh < vh.InfixToPostfixCacheCleanupSize; bh++) vh._InfixToPostfixCache.delete(hh[bh][0])
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3114-L3124` → after: `L2543-L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2543-L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2543-L2784) · [Before (L3114-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3114-L3124)

```diff
-     }
-     vh.InfixToPostfixCacheLimitSize = 5e4, vh.InfixToPostfixCacheCleanupSize = 25e3, vh._InfixToPostfixCache = new Map, vh._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, vh._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class Zh extends vh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = hh, this.not = bh
+     };
+     let Og;
+     const ng = () => gg().toString(),
+       gg = () => (Og || (Og = new Qg)).generate();
+     let Yg = "";
+     const vg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let cg = null;
+     const Kg = {
+       _is_supported() {
+         if (!TQ(cg)) return cg;
+         if (cg = !1, mQ) try {
+           const mm = `__ph_cookie_support_${ng()}`;
+           Kg._set(mm, "xyz"), cg = '"xyz"' === mg(mm), Kg._remove(mm)
+         } catch (am) {
+           cg = !1
+         }
+ ... (226 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3126-L3128` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2786-L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2786-L2787) · [Before (L3126-L3128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3126-L3128)

```diff
-       isTrue(hh) {
-         let bh = void 0 !== hh[this.define];
-         return this.not && (bh = !bh), bh
+       get _config() {
+         return this._instance.config
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3130-L3133` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2789-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2789-L2790) · [Before (L3130-L3133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3130-L3133)

```diff
-     }
-     class Rh extends vh {
-       isTrue(hh) {
-         return this.leftOperand.isTrue(hh) || this.rightOperand.isTrue(hh)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3135-L3138` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2792-L2793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2792-L2793) · [Before (L3135-L3138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3135-L3138)

```diff
-     }
-     class nh extends vh {
-       isTrue(hh) {
-         return this.leftOperand.isTrue(hh) && this.rightOperand.isTrue(hh)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3140-L3143` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2795-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2795-L2796) · [Before (L3140-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3140-L3143)

```diff
-     }
-     class oh extends vh {
-       constructor(hh, bh, Bh) {
-         super(), this.define = hh, this.operand = bh, this.testValue = Bh
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3145-L3146` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2798-L2799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2798-L2799) · [Before (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3145-L3146)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3148-L3172` → after: `L2801-L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2801-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2801-L2846) · [Before (L3148-L3172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3148-L3172)

```diff
-       isTrue(hh) {
-         let bh = !1;
-         const Bh = parseInt(void 0 != hh[this.define] ? hh[this.define] : this.define),
-           xh = parseInt(void 0 != hh[this.testValue] ? hh[this.testValue] : this.testValue);
-         if (isNaN(Bh) || isNaN(xh)) return !1;
-         switch (this.operand) {
-           case ">":
-             bh = Bh > xh;
-             break;
-           case "<":
-             bh = Bh < xh;
-             break;
-           case "<=":
-             bh = Bh <= xh;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       }
+       optInOut(mm) {
+         this.Txm._set(this._storageKey, mm ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.Txm._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: mm,
+           opt_out_capturing_cookie_prefix: xm,
+           consent_persistence_name: Qm
+         } = this._instance.config;
+         return Qm || (xm ? xm + mm : "__ph_opt_in_out_" + mm)
+ ... (30 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3187` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2851-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2851-L2852) · [Before (L3187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3187)

```diff
-       hh.processor && hh.processor.initializeShaders && hh.processor.initializeShaders(hh.processingContext)
+       var xm;
+       return mm instanceof Element && ("__POSTHOG_TOOLBAR__" === mm.id || !!(null === (xm = mm.closest) || void 0 === xm ? void 0 : xm.call(mm, ".toolbar-global-fade-container")))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3190-L3212` → after: `L2855-L2856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2855-L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2855-L2856) · [Before (L3190-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3190-L3212)

```diff
-     function ih(hh, bh, Bh, xh) {
-       bh.processor?.preProcessShaderCode && (hh = bh.processor.preProcessShaderCode(hh, bh.isFragment)), Sh(hh, bh, (hh => {
-         bh.processCodeAfterIncludes && (hh = bh.processCodeAfterIncludes(bh.isFragment ? "fragment" : "vertex", hh, bh.defines));
-         const Vh = function(hh, bh, Bh) {
-           let xh = function(hh, bh) {
-             if (bh.processor?.noPrecision) return hh;
-             const Bh = bh.shouldUseHighPrecisionShader; - 1 === hh.indexOf("precision highp float") ? hh = Bh ? "precision highp float;\n" + hh : "precision mediump float;\n" + hh : Bh || (hh = hh.replace("precision highp float", "precision mediump float"));
-             return hh
-           }(hh, bh);
-           if (!bh.processor) return xh;
-           if (0 === bh.processor.shaderLanguage && -1 !== xh.indexOf("#version 3") && (xh = xh.replace("#version 300 es", ""), !bh.processor.parseGLES3)) return xh;
-           const Vh = bh.defines,
-             kh = Jh(bh, Bh);
-           bh.processor.preProcessor && (xh = bh.processor.preProcessor(xh, Vh, kh, bh.isFragment, bh.processingContext));
-           const Oh = {};
-           xh = Ih(xh, kh, bh, Oh), bh.processor.postProcessor && (xh = bh.processor.postProcessor(xh, Vh, bh.isFragment, bh.processingContext, Bh ? {
- ... (7 more removed lines; see GitHub link above)
+     function Gg(mm) {
+       return !!mm && 1 === mm.nodeType
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3215-L3219` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2859-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2859-L2860) · [Before (L3215-L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3215-L3219)

```diff
-     function Yh(hh, bh, Bh) {
-       return Bh.processor && Bh.processor.finalizeShaders ? Bh.processor.finalizeShaders(hh, bh, Bh.processingContext) : {
-         vertexCode: hh,
-         fragmentCode: bh
-       }
+     function fg(mm, xm) {
+       return !!mm && !!mm.tagName && mm.tagName.toLowerCase() === xm.toLowerCase()
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3223-L3233` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2864) · [Before (L3223-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3223-L3233)

```diff
-       const bh = /defined\((.+)\)/.exec(hh);
-       if (bh && bh.length) return new Zh(bh[1].trim(), "!" === hh[0]);
-       const Bh = ["==", "!=", ">=", "<=", "<", ">"];
-       let xh = "",
-         Vh = 0;
-       for (xh of Bh)
-         if (Vh = hh.indexOf(xh), Vh > -1) break;
-       if (-1 === Vh) return new Zh(hh);
-       const kh = hh.substring(0, Vh).trim(),
-         Oh = hh.substring(Vh + xh.length).trim();
-       return new oh(kh, xh, Oh)
+       return !!mm && 3 === mm.nodeType
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3236-L3255` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2867-L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2867-L2868) · [Before (L3236-L3255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3236-L3255)

```diff
-     function Lh(hh, bh) {
-       const Bh = new Oh,
-         xh = hh.substring(0, bh);
-       let Vh = hh.substring(bh);
-       return Vh = Vh.substring(0, (Vh.indexOf("//") + 1 || Vh.length + 1) - 1).trim(), Bh.testExpression = "#ifdef" === xh ? new Zh(Vh) : "#ifndef" === xh ? new Zh(Vh, !0) : function(hh) {
-         hh = hh.replace(Hh, "defined[$1]");
-         const bh = vh.infixToPostfix(hh),
-           Bh = [];
-         for (const Vh of bh)
-           if ("||" !== Vh && "&&" !== Vh) Bh.push(Vh);
-           else if (Bh.length >= 2) {
-           let hh = Bh[Bh.length - 1],
-             bh = Bh[Bh.length - 2];
-           Bh.length -= 2;
-           const xh = "&&" == Vh ? new nh : new Rh;
-           "string" === typeof hh && (hh = hh.replace(th, "defined($1)")), "string" === typeof bh && (bh = bh.replace(th, "defined($1)")), xh.leftOperand = "string" === typeof bh ? Qh(bh) : bh, xh.rightOperand = "string" === typeof hh ? Qh(hh) : hh, Bh.push(xh)
- ... (4 more removed lines; see GitHub link above)
+     function Ug(mm) {
+       return !!mm && 11 === mm.nodeType && Gg(mm.host)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3258-L3271` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2871-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2871-L2872) · [Before (L3258-L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3258-L3271)

```diff
-     function ph(hh, bh, Bh, Vh) {
-       let kh;
-       for (; dh(hh, Bh, Vh);) {
-         kh = hh.currentLine;
-         const Oh = kh.substring(0, 5).toLowerCase();
-         if ("#else" === Oh) {
-           const Bh = new xh;
-           return bh.children.push(Bh), void dh(hh, Bh, Vh)
-         }
-         if ("#elif" === Oh) {
-           const hh = Lh(kh, 5);
-           bh.children.push(hh), Bh = hh
-         }
-       }
+     function Ng(mm) {
+       return mm ? FQ(mm).split(/\s+/) : []
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3274-L3317` → after: `L2875-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2875-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2875-L2881) · [Before (L3274-L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3274-L3317)

```diff
-     function dh(hh, bh, Bh) {
-       for (; hh.canRead;) {
-         hh.lineIndex++;
-         const Vh = hh.currentLine;
-         if (Vh.indexOf("#") >= 0) {
-           const xh = lh.exec(Vh);
-           if (xh && xh.length) {
-             switch (xh[0]) {
-               case "#ifdef": {
-                 const xh = new kh;
-                 bh.children.push(xh);
-                 const Oh = Lh(Vh, 6);
-                 xh.children.push(Oh), ph(hh, xh, Oh, Bh);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function wg(mm, xm) {
+       const Qm = function(mm) {
+         var xm;
+         const Qm = null == Cx || null === (xm = Cx.location) || void 0 === xm ? void 0 : xm.href;
+         return kQ(Qm) ? void 0 : dg(mm, Qm)
+       }(xm);
+       return !!(Qm && mm && mm.some((mm => Qm.match(mm))))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3320-L3323` → after: `L2884-L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2884-L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2884-L2896) · [Before (L3320-L3323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3320-L3323)

```diff
-     function Ih(hh, bh, Bh, kh) {
-       const Oh = new xh,
-         vh = new Vh;
-       return vh.lineIndex = -1, vh.lines = hh.split("\n"), dh(vh, Oh, kh), Oh.process(bh, Bh, kh)
+     function Ig(mm) {
+       let xm = "";
+       switch (typeof mm.className) {
+         case "string":
+           xm = mm.className;
+           break;
+         case "object":
+           xm = (mm.className && "baseVal" in mm.className ? mm.className.baseVal : null) || mm.getAttribute("class") || "";
+           break;
+         default:
+           xm = ""
+       }
+       return Ng(xm)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3326-L3333` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2899-L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2899-L2900) · [Before (L3326-L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3326-L3333)

```diff
-     function Jh(hh, bh) {
-       const Bh = hh.defines,
-         xh = {};
-       for (const Vh of Bh) {
-         const hh = Vh.replace("#define", "").replace(";", "").trim().split(" ");
-         xh[hh[0]] = hh.length > 1 ? hh[1] : ""
-       }
-       return 0 === hh.processor?.shaderLanguage && (xh.GL_ES = "true"), xh.__VERSION__ = hh.version, xh[hh.platformName] = "true", (0, Th.j)(xh, bh?.isNDCHalfZRange, bh?.useReverseDepthBuffer, bh?.useExactSrgbConversions), xh
+     function Eg(mm) {
+       return rQ(mm) ? null : FQ(mm).split(/(\s+)/).filter((mm => VY(mm))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3336-L3380` → after: `L2903-L2908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2903-L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2903-L2908) · [Before (L3336-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3336-L3380)

```diff
-     function Sh(hh, bh, Bh) {
-       let xh;
-       for (wh.length = 0; null !== (xh = fh.exec(hh));) wh.push(xh);
-       let Vh = [hh],
-         kh = !1;
-       for (const vh of wh) {
-         let hh = vh[1];
-         if (-1 !== hh.indexOf("__decl__") && (hh = hh.replace(Xh, ""), bh.supportsUniformBuffers && (hh = hh.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), hh += "Declaration"), !bh.includesShadersStore[hh]) {
-           const xh = bh.shadersRepository + "ShadersInclude/" + hh + ".fx";
-           return void ah.loadFile(xh, (xh => {
-             bh.includesShadersStore[hh] = xh, Sh(Vh.join(""), bh, Bh)
-           }))
-         } {
-           let Bh = bh.includesShadersStore[hh];
-           if (vh[2]) {
-             const hh = vh[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function Bg(mm) {
+       let xm = "";
+       return gY(mm) && !YY(mm) && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
+         var Qm;
+         hg(mm) && mm.textContent && (xm += null !== (Qm = Eg(mm.textContent)) && void 0 !== Qm ? Qm : "")
+       })), FQ(xm)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3382-L3385` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2910-L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2910-L2913) · [Before (L3382-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3382-L3385)

```diff
-     const ah = {
-       loadFile: (hh, bh, Bh, xh, Vh, kh) => {
-         throw (0, Wh.m)("FileTools")
-       }
+ 
+     function pg(mm) {
+       var xm;
+       return kQ(mm.target) ? mm.srcElement || null : (null === (xm = mm.target) || void 0 === xm ? void 0 : xm.shadowRoot) ? mm.composedPath()[0] || null : mm.target || null
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3387-L3423` → after: `L2915-L2922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2915-L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2915-L2922) · [Before (L3387-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3387-L3423)

```diff
-   },
-   43844: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => xh
-     });
-     class xh {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           bh = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = bh, !hh && (hh = bh.createTexture(), !hh)) throw new Error("Unable to create webGL texture");
-         this.set(hh)
-       }
-       setUsage() {}
- ... (21 more removed lines; see GitHub link above)
+     const lg = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function Mg(mm, xm) {
+       const Qm = mm.matches || mm.matchesSelector || mm.msMatchesSelector || mm.mozMatchesSelector || mm.webkitMatchesSelector || mm.oMatchesSelector;
+       try {
+         return !!Qm && Qm.call(mm, xm)
+       } catch (mm) {
+         return !1
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3439` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2927-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2927-L2930) · [Before (L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (bh ? bh + "\n" : "") + hh
+       if (kQ(xm)) return !0;
+       for (const Qm of mm)
+         if (xm.some((mm => Mg(Qm, mm)))) return !0;
+       return !1
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3442-L3446` → after: `L2933-L2944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2933-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2933-L2944) · [Before (L3442-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3442-L3446)

```diff
-     function Oh(hh, bh, Bh, kh, Oh, vh, Zh) {
-       const Rh = Zh || Vh.loadFile;
-       if (!Rh) throw (0, xh.m)("FileTools");
-       return Rh(hh, bh, Bh, kh, Oh, vh)
-     }
+     function Wg(mm) {
+       const xm = mm.parentNode;
+       return !(!xm || !Gg(xm)) && xm
+     }
+     const jg = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       qg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       zg = [...qg, "+", "-", "\u2212", "\u2013"],
+       Lg = zg.length + 10,
+       Cg = ["button", "a", "input", "select", "textarea", "label"],
+       Rg = ["button", "link", "tab", "menuitem", "option"],
+       Hg = (mm, xm) => /[a-z0-9]/i.test(xm) ? eQ(zg, xm) ? new RegExp(`\\b${xm}\\b`).test(mm) : mm.includes(xm) : mm === xm,
+       mY = mm => eQ(Cg, mm.tagName.toLowerCase()) || eQ(Rg, (mm.getAttribute("role") || "").toLowerCase());
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3448-L3452` → after: `L2946-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2946-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2946-L2957) · [Before (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3448-L3452)

```diff
-     function vh(hh, bh, Bh, xh) {
-       if (hh) return bh ? hh.IS_NDC_HALF_ZRANGE = "" : delete hh.IS_NDC_HALF_ZRANGE, Bh ? hh.USE_REVERSE_DEPTHBUFFER = "" : delete hh.USE_REVERSE_DEPTHBUFFER, void(xh ? hh.USE_EXACT_SRGB_CONVERSIONS = "" : delete hh.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let hh = "";
-         return bh && (hh += "#define IS_NDC_HALF_ZRANGE"), Bh && (hh && (hh += "\n"), hh += "#define USE_REVERSE_DEPTHBUFFER"), xh && (hh && (hh += "\n"), hh += "#define USE_EXACT_SRGB_CONVERSIONS"), hh
+     function xY(mm) {
+       let xm = "",
+         Qm = "";
+       const am = mm => {
+         Gg(mm) && gY(mm) && !YY(mm) && (xm += ` ${Bg(mm)}`, Qm = Qm || mm.getAttribute("aria-label") || "", pn(mm.childNodes, am))
+       };
+       am(mm), xm = FQ(xm.replace(/\s+/g, " "));
+       const Xm = (VY(xm) ? xm : "").toLowerCase(),
+         Om = mm.getAttribute("aria-label") || (Xm ? "" : Qm);
+       return {
+         safeText: Xm,
+         ariaLabel: FQ(Om).toLowerCase()
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3457-L3499` → after: `L2964-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R2964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L2964-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L2964-L3004) · [Before (L3457-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3457-L3499)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         xh = arguments.length > 3 ? arguments[3] : void 0;
-       switch (hh) {
-         case 3: {
-           const hh = new Int8Array(bh);
-           return xh && hh.set(new Int8Array(xh)), hh
-         }
-         case 0: {
-           const hh = new Uint8Array(bh);
-           return xh && hh.set(new Uint8Array(xh)), hh
-         }
-         case 4: {
-           const hh = "number" !== typeof bh ? new Int16Array(bh) : new Int16Array(Bh ? bh / 2 : bh);
-           return xh && hh.set(new Int16Array(xh)), hh
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       if (!Cx || OY(mm)) return !1;
+       let Qm, am, Xm;
+       var Om, nm;
+       if (GQ(xm) ? (Qm = !!xm && QY, am = void 0, Xm = !1) : (Qm = null !== (Om = null == xm ? void 0 : xm.css_selector_ignorelist) && void 0 !== Om ? Om : QY, am = null == xm ? void 0 : xm.content_ignorelist, Xm = null !== (nm = null == xm ? void 0 : xm.ignore_text_selection) && … [truncated]
+       if (Xm && function(mm) {
+           return !(!mm || !Gg(mm)) && (!!fg(mm, "textarea") || (fg(mm, "input") ? eQ(aY, (mm.getAttribute("type") || "").toLowerCase()) : function(mm) {
+             var xm;
+             if (mm.isContentEditable) return !0;
+             const Qm = null === (xm = mm.getAttribute) || void 0 === xm ? void 0 : xm.call(mm, "contenteditable");
+             return "true" === Qm || "" === Qm
+           }(mm)))
+         }(mm)) return !1;
+       const {
+         targetElementList: gm
+       } = nY(mm, !1);
+       return !(am && function(mm, xm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3501-L3572` → after: `L3006-L3049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3006-L3049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3006-L3049) · [Before (L3501-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3501-L3572)

```diff
-   },
-   43803: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Kh
-     });
-     var xh = Bh(43744),
-       Vh = Bh(43755),
-       kh = Bh(43747),
-       Oh = Bh(43759),
-       vh = Bh(43812),
-       Zh = Bh(43817);
-     class Rh {
-       constructor() {
-         let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, hh && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+     const OY = mm => !mm || fg(mm, "html") || !Gg(mm),
+       nY = (mm, xm) => {
+         if (!Cx || OY(mm)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let Qm = !1;
+         const am = [mm];
+         let Xm = mm;
+         for (; Xm.parentNode && !fg(Xm, "body");) {
+           if (Ug(Xm.parentNode)) {
+             am.push(Xm.parentNode.host), Xm = Xm.parentNode.host;
+             continue
+           }
+           const Om = Wg(Xm);
+           if (!Om) break;
+ ... (28 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3575-L3662` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3054-L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3054-L3056) · [Before (L3575-L3662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3575-L3662)

```diff
-     class nh {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(hh) {
-         this._func !== hh && (this._func = hh, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(hh) {
-         this._backFunc !== hh && (this._backFunc = hh, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function YY(mm) {
+       return !!(fg(mm, "input") && !["button", "checkbox", "submit", "reset"].includes(mm.type) || fg(mm, "select") || fg(mm, "textarea") || "true" === mm.getAttribute("contenteditable"))
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3664-L3741` → after: `L3058-L3070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3058-L3070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3058-L3070) · [Before (L3664-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3664-L3741)

```diff
-     class oh {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = oh.ALWAYS, this.opStencilFail = oh.KEEP, this.opDepthFail = oh.KEEP, this.opStencilDepthPass = oh.REPLACE, this.backFunc = oh.ALWAYS, this.backOpStencilFail = oh.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(hh) {
-         this.func = hh
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (62 more removed lines; see GitHub link above)
+     const vY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       cY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       KY = [16, 15, 14, 13],
+       yY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       eY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       FY = /[0-9A-Za-z_]/;
+ 
+     function bY(mm) {
+       let xm = 0,
+         Qm = !1;
+       for (let am = mm.length - 1; am >= 0; am--) {
+         let Xm = mm.charCodeAt(am) - 48;
+         Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3751-L3756` → after: `L3075-L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3075-L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3075-L3104) · [Before (L3751-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3751-L3756)

```diff
-     function Xh(hh, bh) {
-       if (bh) {
-         const {
-           requestAnimationFrame: Bh
-         } = bh;
-         if ("function" === typeof Bh) return Bh(hh)
+     function VY(mm) {
+       let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (rQ(mm)) return !1;
+       if (oQ(mm)) {
+         if (mm = FQ(mm), xm ? vY.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
+             let xm;
+             for (cY.lastIndex = 0; xm = cY.exec(mm);) {
+               const mm = xm[2];
+               if (!mm) continue;
+               const Qm = mm.replace(/[- ]/g, "");
+               for (let xm = 0; Qm.length > xm; xm++)
+                 for (const mm of KY) {
+                   const am = xm + mm;
+                   if (Qm.length >= am) {
+                     const mm = Qm.slice(xm, am);
+                     if (vY.test(mm) && bY(mm)) return !0
+ ... (14 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3758-L3764` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3106) · [Before (L3758-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3758-L3764)

```diff
-       if ((0, th.f)()) {
-         const {
-           requestAnimationFrame: Bh
-         } = bh || window;
-         if ("function" === typeof Bh) return Bh(hh)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(hh);
-       return setTimeout(hh, 16)
+       return !0
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3766-L3874` → after: `L3108-L3122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3108-L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3108-L3122) · [Before (L3766-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3766-L3874)

```diff
-     class Kh {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(hh) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (93 more removed lines; see GitHub link above)
+ 
+     function DY(mm) {
+       let xm = Bg(mm);
+       return xm = `${xm} ${uY(mm)}`.trim(), VY(xm) ? xm : ""
+     }
+ 
+     function uY(mm) {
+       let xm = "";
+       return mm && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
+         var Qm;
+         if (mm && "span" === (null === (Qm = mm.tagName) || void 0 === Qm ? void 0 : Qm.toLowerCase())) try {
+           const Qm = Bg(mm);
+           xm = `${xm} ${Qm}`.trim(), mm.childNodes && mm.childNodes.length && (xm = `${xm} ${uY(mm)}`.trim())
+         } catch (mm) {
+           In.error("[AutoCapture]", mm)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3876` → after: `L3124-L3145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3124-L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3124-L3145) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), xm
+     }
+ 
+     function PY(mm) {
+       return mm.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function tY(mm) {
+       const xm = mm.attr__class;
+       if (xm) return tQ(xm) ? xm : Ng(xm)
+     }
+     const JY = En("[Dead Clicks]"),
+       AY = () => !0,
+       ZY = mm => {
+         var xm;
+         const Qm = !!(null === (xm = mm.instance.persistence) || void 0 === xm ? void 0 : xm.get_property(pm)),
+ ... (6 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3878-L3879` → after: `L3147-L3166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3147-L3166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3147-L3166) · [Before (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(hh) {
-         this._framebufferDimensionsObject = hh
+       constructor(mm, xm, Qm) {
+         this.instance = mm, this.isEnabled = xm, this.onCapture = Qm, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(mm) {
+         if (!mm.ok) return;
+         const xm = mm.config;
+         "captureDeadClicks" in xm && (this.instance.persistence && this.instance.persistence.register({
+           [pm]: xm.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3881-L3882` → after: `L3168-L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3168-L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3168-L3175) · [Before (L3881-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var mm;
+         if (mQ) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.initDeadClicksAutocapture)) {
+             const mm = AQ(this.instance.config.capture_dead_clicks) ? PX({}, this.instance.config.capture_dead_clicks) : {};
+             mm.__onCapture = this.onCapture, this.onCapture && (mm.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = YQ.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, mm), this._lazyLoadedDeadClicksAutocapture.start(mQ), JY.info("starting...")
+           }
+         } else JY.error("`document` not found. Cannot start.")
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3884-L3887` → after: `L3177-L3178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3177-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3177-L3178) · [Before (L3884-L3887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3884-L3887)

```diff
-       stopRenderLoop(hh) {
-         if (!hh) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const bh = this._activeRenderLoops.indexOf(hh);
-         bh >= 0 && (this._activeRenderLoops.splice(bh, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, JY.info("stopping..."))
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3889-L3896` → after: `L3180-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3180-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3180-L3305) · [Before (L3889-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: hh
-             } = this.customAnimationFrameRequester;
-             hh && hh(this.customAnimationFrameRequester.gBh), delete this.customAnimationFrameRequester.gBh
+     };
+     const oY = En("[SegmentIntegration]");
+ 
+     function SY(mm, xm) {
+       let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const am = mm.config.segment;
+       if (!am) return xm();
+       const {
+         analytics: Xm,
+         filterProperties: Om
+       } = (mm => JQ(mm.register))(nm = am) ? {
+         analytics: nm
+       } : nm;
+       var nm;
+       ! function(mm, xm, Qm, am) {
+         const Xm = xm => {
+ ... (110 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3908-L3929` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3308-L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3308-L3320) · [Before (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3908-L3929)

```diff
-       }
-       beginFrame() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       endFrame() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(hh) {
-         this._maxFPS = hh, void 0 !== hh && (this._minFrameTime = hh <= 0 ? Number.MAX_VALUE : 1e3 / hh)
-       }
-       _isOverFrameTime(hh) {
-         if (!hh || void 0 === this._maxFPS) return !1;
-         const bh = hh - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       sY = class {
+         constructor(mm) {
+           this._onSessionIdChange = (mm, xm, Qm) => {
+             Qm && (Qm.noSessionId || Qm.activityTimeout || Qm.sessionPastMaximumLength || Qm.crossTabAdoption) && (In.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: mm,
+               changeReason: Qm
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = mm, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var mm;
+           this._unsubscribeSessionId = null === (mm = this._instance.sessionManager) || void 0 === mm ? void 0 : mm.onSessionId(this._onSessionIdChange)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3931-L3937` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3322-L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3322-L3324) · [Before (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3931-L3937)

```diff
-       }
-       _renderLoop(hh) {
-         this._processFrame(hh), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let hh = 0; hh < this._activeRenderLoops.length; hh++) {
-           (0, this._activeRenderLoops[hh])()
+         destroy() {
+           var mm;
+           null === (mm = this._unsubscribeSessionId) || void 0 === mm || mm.call(this), this._unsubscribeSessionId = void 0
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L3939-L4048` → after: `L3326-L3348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3326-L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3326-L3348) · [Before (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(hh, bh) {
-         return Xh(hh, bh)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.gBh = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(hh) {
-         -1 === this._activeRenderLoops.indexOf(hh) && (this._activeRenderLoops.push(hh), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(mm, xm) {
+           var Qm;
+           const am = this._previousPageViewProperties(mm, xm);
+           return this._currentPageview = {
+             pathname: null !== (Qm = null == Cx ? void 0 : Cx.location.pathname) && void 0 !== Qm ? Qm : "",
+             pageViewId: xm,
+             timestamp: mm
+           }, this._instance.scrollManager.resetContext(), am
+         }
+         doPageLeave(mm) {
+           var xm;
+           return this._previousPageViewProperties(mm, null === (xm = this._currentPageview) || void 0 === xm ? void 0 : xm.pageViewId)
+         }
+         doEvent() {
+           var mm;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4050-L4070` → after: `L3350-L3352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3350-L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3350-L3352) · [Before (L4050-L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4050-L4070)

```diff
-           if (oh) {
-             const hh = async hh => {
-               try {
-                 await bh(hh)
-               } catch (Bh) {
-                 Ih("Failed to parse texture data", Bh)
-               }
-             };
-             oh instanceof ArrayBuffer ? hh(new Uint8Array(oh)) : ArrayBuffer.isView(oh) ? hh(oh) : Zh && Zh("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(hh, (async hh => {
-             try {
-               await bh(new Uint8Array(hh))
-             } catch (Bh) {
-               Ih("Failed to parse texture data", Bh)
-             }
-           }), void 0, xh ? xh.offlineProvider : void 0, !0, ((hh, bh) => {
- ... (5 more removed lines; see GitHub link above)
+           let am = {
+             $pageview_id: xm,
+             $prev_pageview_id: Qm.pageViewId
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4072-L4076` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3354-L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3354-L3382) · [Before (L4072-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4072-L4076)

```diff
-           !wh || Ch ? oh && ("string" === typeof oh.decoding || oh.close) ? Bh(oh) : Kh._FileToolsLoadImage(hh || "", Bh, Ih, xh ? xh.offlineProvider : null, fh, ih.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof oh || oh instanceof ArrayBuffer || ArrayBuffer.isView(oh) || oh instanceof Blob ? Kh._FileToolsLoadImage(oh, Bh, Ih, xh ? xh.offlineProvider : null, fh, ih.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : oh && Bh(oh)
+           const Xm = this._instance.scrollManager.getContext();
+           if (Xm && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: mm,
+               lastScrollY: xm,
+               maxScrollY: Qm,
+               maxContentHeight: Om,
+               lastContentY: nm,
+               maxContentY: gm
+             } = Xm;
+             if (!(kQ(mm) || kQ(xm) || kQ(Qm) || kQ(Om) || kQ(nm) || kQ(gm))) {
+               mm = Math.ceil(mm), xm = Math.ceil(xm), Qm = Math.ceil(Qm), Om = Math.ceil(Om), nm = Math.ceil(nm), gm = Math.ceil(gm);
+               const Xm = mm > 1 ? zQ(xm / mm, 0, 1, In) : 1,
+                 Ym = mm > 1 ? zQ(Qm / mm, 0, 1, In) : 1,
+                 cm = Om > 1 ? zQ(nm / Om, 0, 1, In) : 1,
+                 Km = Om > 1 ? zQ(gm / Om, 0, 1, In) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4078-L4277` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3384-L3629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3384-L3629) · [Before (L4078-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4078-L4277)

```diff
-         return ih
-       }
-       _rebuildBuffers() {
-         for (const hh of this._uniformBuffers) hh._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, th.d)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (184 more removed lines; see GitHub link above)
+       };
+     const GY = ["flags", "surveys"],
+       fY = {
+         [Zm]: {
+           exposure: "hidden"
+         },
+         [Tm]: {
+           exposure: "hidden"
+         },
+         [rm]: {
+           exposure: "hidden"
+         },
+         [hm]: {
+           exposure: "hidden"
+         },
+         [sm]: {
+ ... (230 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4279-L4281` → after: `L3631-L3654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3631-L3654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3631-L3654) · [Before (L4279-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4279-L4281)

```diff
-       }
-       static GetCompatibleTextureLoader(hh, bh) {
-         return null
+       },
+       hY = [
+         ["$posthog_sr_group_event_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_url_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_sampling_", {
+           exposure: "hidden"
+         }]
+       ],
+       UY = mm => {
+         const xm = fY[mm];
+         if (xm) return xm;
+         for (const [Qm, am] of hY)
+ ... (8 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4284-L4304` → after: `L3657-L3669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3657-L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3657-L3669) · [Before (L4284-L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4284-L4304)

```diff
-     Kh._RenderPassIdCounter = 0, Kh._RescalePostProcessFactory = null, Kh.CollisionsEpsilon = .001, Kh.QueueNewFrame = Xh
-   },
-   43730: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Ch
-     });
-     var xh = Bh(43736),
-       Vh = Bh(43747),
-       kh = Bh(43751),
-       Oh = Bh(43817);
-     class vh {
-       constructor() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new Zh(hh)
-       }
-       sampleFrame() {
- ... (5 more removed lines; see GitHub link above)
+     const wY = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (am) {
+           return !1
+         }
+       },
+       IY = (mm, xm) => mm >= xm && wY(),
+       EY = (mm, xm, Qm, am) => {
+         if (0 === mm) {
+           if (wY()) {
+             const mm = xm + 1;
+             return mm === Qm && am(), mm
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4306` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3671) · [Before (L4306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4306)

```diff
-           this._lastFrameTimeMs = hh
+           return xm
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4308-L4384` → after: `L3673-L3675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3673-L3675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3673-L3675) · [Before (L4308-L4384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4308-L4384)

```diff
-       }
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
-       }
-       get instantaneousFPS() {
-         const hh = this._rollingFrameTime.history(0);
-         return 0 === hh ? 0 : 1e3 / hh
- ... (61 more removed lines; see GitHub link above)
+         return 0
+       },
+       BY = (mm, xm) => {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4386-L4388` → after: `L3677-L3683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3677-L3683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3677-L3683) · [Before (L4386-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4386-L4388)

```diff
-           kh = Bh.getBoundingClientRect().top - bh.getBoundingClientRect().top, Bh.style.verticalAlign = "baseline", Vh = Bh.getBoundingClientRect().top - bh.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(xh)
+           let Qm;
+           return JSON.stringify(mm, ((mm, xm) => {
+             var am;
+             return wQ(xm) ? (null !== (am = Qm) && void 0 !== am || (Qm = new WeakMap), Qm.has(xm) || Qm.set(xm, zn(xm)), Qm.get(xm)) : "bigint" == typeof xm ? xm.toString() : xm
+           }), xm)
+         } catch (xm) {
+           return VQ(mm)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4390-L4418` → after: `L3685-L3698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3685-L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3685-L3698) · [Before (L4390-L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4390-L4418)

```diff
-         const Oh = {
-           ascent: Vh,
-           height: kh,
-           descent: kh - Vh
-         };
-         return th(Oh) ? Oh : null
-       }(hh);
-       if (bh) return bh;
-       const Bh = function(hh) {
-         let bh = null;
-         try {
-           "undefined" !== typeof OffscreenCanvas ? bh = new OffscreenCanvas(64, 64) : (0, Th.d)() && "function" === typeof document.createElement && (bh = document.createElement("canvas"), bh.width = 64, bh.height = 64);
-           const Bh = bh?.getContext("2d");
-           if (!Bh) return null;
-           Bh.font = hh;
-           const xh = Bh.measureText("Hg"),
- ... (13 more removed lines; see GitHub link above)
+       },
+       pY = mm => {
+         const xm = null == mQ ? void 0 : mQ.createElement("a");
+         return kQ(xm) ? null : (xm.href = mm, xm)
+       },
+       lY = function(mm, xm) {
+         const Qm = ((mm.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
+         let am;
+         for (let Xm = 0; Qm.length > Xm; Xm++) {
+           const mm = Qm[Xm].split("=");
+           if (mm[0] === xm) {
+             am = mm;
+             break
+           }
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4420-L4431` → after: `L3700-L3722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3700-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3700-L3722) · [Before (L4420-L4431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4420-L4431)

```diff
-       }(hh);
-       return Bh || function(hh) {
-         const bh = Math.max(1, function(hh) {
-             const bh = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(hh || ""));
-             return bh ? Number(bh[1]) : 16
-           }(hh)),
-           Bh = .8 * bh,
-           xh = .2 * bh;
-         return {
-           ascent: Bh,
-           height: Bh + xh,
-           descent: xh
+         if (!tQ(am) || 2 > am.length) return "";
+         {
+           let mm = am[1];
+           try {
+             mm = decodeURIComponent(mm)
+           } catch (xm) {
+             In.error("Skipping decoding for malformed query param: " + mm)
+           }
+           return mm.replace(/\+/g, " ")
+         }
+       },
+       MY = function(mm, xm, Qm) {
+         if (!mm || !xm || !xm.length) return mm;
+         const am = mm.split("#"),
+           Xm = am[1],
+           Om = (am[0] || "").split("?"),
+ ... (7 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4433` → after: `L3724-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3724-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3724-L3747) · [Before (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4433)

```diff
-       }(hh)
+         let Km = gm;
+         return null != nm && (Km += "?" + cm.join("&")), null != Xm && (Km += "#" + Xm), Km
+       },
+       iY = function(mm, xm) {
+         const Qm = mm.match(new RegExp(xm + "=([^&]*)"));
+         return Qm ? Qm[1] : null
+       },
+       WY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       jY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...WY],
+       qY = "<masked>",
+       zY = ["li_fat_id"];
+ 
+     function LY(mm, xm, Qm) {
+       if (!mQ) return {};
+       const am = xm ? [...WY, ...Qm || []] : [],
+         Xm = CY(MY(mQ.URL, am, qY), mm),
+ ... (8 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4436-L4437` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3750-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3750-L3756) · [Before (L4436-L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4436-L4437)

```diff
-     function th(hh) {
-       return Number.isFinite(hh.ascent) && Number.isFinite(hh.height) && Number.isFinite(hh.descent) && hh.height > 0
+     function CY(mm, xm) {
+       const Qm = jY.concat(xm || []),
+         am = {};
+       return pn(Qm, (function(xm) {
+         const Qm = lY(mm, xm);
+         am[xm] = Qm || null
+       })), am
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4441-L4445` → after: `L3760-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3760-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3760-L3768) · [Before (L4441-L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4441-L4445)

```diff
-       if (hh.requestPointerLock) {
-         const bh = hh.requestPointerLock();
-         bh instanceof Promise ? bh.then((() => {
-           hh.focus()
-         })).catch((() => {})) : hh.focus()
+       const xm = function(mm) {
+           return mm ? 0 === mm.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === mm.search("https?://(.*)bing.com") ? "bing" : 0 === mm.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === mm.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
+         }(mm),
+         Qm = "yahoo" != xm ? "q" : "p",
+         am = {};
+       if (!TQ(xm)) {
+         am.$search_engine = xm;
+         const mm = mQ ? lY(mQ.referrer, Qm) : "";
+         mm.length && (am.ph_keyword = mm)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4453-L4467` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3774) · [Before (L4453-L4467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4453-L4467)

```diff
-       mh || (mh = !0, Wh.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, Wh.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, Wh.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, Wh.e.prototype.getAspectRatio = function(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Bh = hh.viewport;
-         return this.getRenderWidth(bh) * Bh.width / (this.getRenderHeight(bh) * Bh.height)
-       }, Wh.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, Wh.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return navigator.language || navigator.userLanguage
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4469-L4487` → after: `L3776-L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3776-L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3776-L3794) · [Before (L4469-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4469-L4487)

```diff
-     var lh = Bh(43861);
-     class Ch extends kh.ThinEngine {
-       static get NpmPackage() {
-         return Wh.e.NpmPackage
-       }
-       static get Version() {
-         return Wh.e.Version
-       }
-       static get Instances() {
-         return Vh.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return Vh.e.LastCreatedEngine
-       }
-       static get LastCreatedScene() {
-         return Vh.e.LastCreatedScene
- ... (3 more removed lines; see GitHub link above)
+ 
+     function mv() {
+       const mm = HY();
+       return "string" == typeof mm ? mm.split("-")[0] : void 0
+     }
+     const xv = "$direct";
+ 
+     function Qv() {
+       return (null == mQ ? void 0 : mQ.referrer) || xv
+     }
+ 
+     function av(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const am = mm ? [...WY, ...xm || []] : [],
+         Xm = Qm ? KX(null == xQ ? void 0 : xQ.href) : null == xQ ? void 0 : xQ.href,
+         Om = null == Xm ? void 0 : Xm.substring(0, 1e3);
+ ... (3 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4489-L4490` → after: `L3796-L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3796-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3796-L3813) · [Before (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4489-L4490)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!Ch._RescalePostProcessFactory
+     }
+ 
+     function Xv(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var Qm;
+       const {
+         r: am,
+         u: Xm
+       } = mm, Om = xm ? KX(Xm) : Xm, nm = {
+         $referrer: am,
+         $referring_domain: null == am ? void 0 : am == xv ? xv : null === (Qm = pY(am)) || void 0 === Qm ? void 0 : Qm.host
+       };
+       if (Om) {
+         nm.$current_url = Om;
+         const mm = pY(Om);
+         nm.$host = null == mm ? void 0 : mm.host, nm.$pathname = null == mm ? void 0 : mm.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4492-L4493` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3815-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3815-L3817) · [Before (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       if (am) {
+         const mm = RY(am);
+         Mn(nm, mm)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4495-L4496` → after: `L3819-L3826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3819-L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3819-L3826) · [Before (L4495-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       return nm
+     }
+ 
+     function Ov() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (am) {
+         return
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4498-L4552` → after: `L3828-L3903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3828-L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3828-L3903) · [Before (L4498-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4498-L4552)

```diff
-       constructor(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         wh(), (0, lh.d)(), super(hh, bh, Bh, xh), this._performanceMonitor = new vh, this._drawCalls = new Xh.c, hh && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(hh) {
-         super._sharedInit(hh),
-           function(hh, bh, Bh) {
-             hh._onCanvasFocus = () => {
-               hh.onCanvasFocusObservable.notifyObservers(hh)
-             }, hh._onCanvasBlur = () => {
-               hh.onCanvasBlurObservable.notifyObservers(hh)
-             }, hh._onCanvasContextMenu = bh => {
-               hh.disableContextMenu && bh.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+     }
+     const nv = {
+         flags: Km,
+         surveys: Yx
+       },
+       gv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       Yv = mm => `${mm}_cookie_identity_change_pending`,
+       vv = mm => {
+         let xm = "",
+           Qm = 0;
+         for (const am of mm) {
+           const mm = encodeURIComponent(JSON.stringify(am).slice(1, -1)).length;
+           if (Qm + mm > 1e3) break;
+           xm += am, Qm += mm
+         }
+         return xm
+ ... (60 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4554-L4555` → after: `L3905-L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3905-L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3905-L3923) · [Before (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4554-L4555)

```diff
-       switchFullscreen(hh) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(hh)
+       destroy() {
+         this._onStorage && Cx && (Cx.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
+       }
+       _syncCrossTabFeatureFlagProperties(mm, xm) {
+         let Qm, am, Xm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (am = eg._get(mm), TQ(am)) {
+             const mm = this._slotWriteState(xm);
+             return mm.storageValue = null, xm !== cv && (mm.persisted = !1), !1
+           }
+           Qm = Vv(am)
+         } catch (mm) {
+           return !1
+         }
+         const Om = xm === cv ? Qm : eg._parse(this._name);
+ ... (3 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4557-L4561` → after: `L3925-L3928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3925-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3925-L3928) · [Before (L4557-L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4557-L4561)

```diff
-       enterFullscreen(hh) {
-         this.isFullscreen || (this._pointerLockRequested = hh, this._renderingCanvas && function(hh) {
-           const bh = hh.requestFullscreen || hh.webkitRequestFullscreen;
-           bh && bh.call(hh)
-         }(this._renderingCanvas))
+       _hasCrossTabFeatureFlagIdentityMismatch(mm) {
+         const xm = this.props[km],
+           Qm = mm[km];
+         return !kQ(xm) && !kQ(Qm) && xm !== Qm
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4563-L4567` → after: `L3930-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3930-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3930-L3937) · [Before (L4563-L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const hh = document;
-           document.exitFullscreen ? document.exitFullscreen() : hh.webkitCancelFullScreen && hh.webkitCancelFullScreen()
-         }()
+       _rememberCrossTabStorageFingerprint(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(xm);
+         Xm.storageValue = am, xm !== cv && (Xm.persisted = Qm);
+         try {
+           Xm.fingerprint = this._entryFingerprint(mm, xm)
+         } catch (mm) {
+           Xm.fingerprint = void 0
+         }
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4569-L4570` → after: `L3939-L3979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3939-L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3939-L3979) · [Before (L4569-L4570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4569-L4570)

```diff
-       setDitheringState(hh) {
-         hh ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+       _mergeCrossTabFeatureFlagProperties(mm, xm, Qm) {
+         let am = !1;
+         return Kv.forEach((Qm => {
+           var Xm;
+           const Om = null === (Xm = UY(Qm)) || void 0 === Xm ? void 0 : Xm.storageGroup;
+           if (xm === cv && this._splitStorage && Om || xm !== cv && Om !== xm) return;
+           const nm = Qm in mm,
+             gm = this._mergePendingCrossTabFeatureFlagChanges(Qm, nm ? mm[Qm] : void 0),
+             Ym = this._pendingCrossTabFeatureFlagChanges.has(Qm) ? Qm in this.props : nm;
+           Ym === Qm in this.props && bv(gm, this.props[Qm]) || (Ym ? this._setProp(Qm, gm, !1) : this._deleteProp(Qm, !1), am = !0)
+         })), am && Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())), am
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4572-L4573` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3981-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3981-L3984) · [Before (L4572-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4572-L4573)

```diff
-       setRasterizerState(hh) {
-         hh ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _setCrossTabFeatureFlagChangesPending(mm, xm) {
+         this._pendingCrossTabFeatureFlagChanges.set(mm, xm);
+         const Qm = UY(mm);
+         (null == Qm ? void 0 : Qm.volatile) || (this._slotWriteState((this._splitStorage ? null == Qm ? void 0 : Qm.storageGroup : void 0) || cv).fingerprint = void 0, this._markGroupDirty(mm))
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4575-L4577` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3986-L3987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3986-L3987) · [Before (L4575-L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4575-L4577)

```diff
-       setDirectViewport(hh, bh, Bh, xh) {
-         const Vh = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(hh, bh, Bh, xh), Vh
+       _markAllCrossTabFeatureFlagChangesPending() {
+         Kv.forEach((mm => this._pendingCrossTabFeatureFlagChanges.set(mm, !0)))
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4579-L4580` → after: `L3989-L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R3989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L3989-L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L3989-L4004) · [Before (L4579-L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4579-L4580)

```diff
-       scissorClear(hh, bh, Bh, xh, Vh) {
-         this.enableScissor(hh, bh, Bh, xh), this.clear(Vh, !0, !0, !0), this.disableScissor()
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const mm = eg._get(this._name),
+             xm = Vv(mm);
+           this._slotWriteState(cv).storageValue = mm, Kv.forEach((mm => {
+             var Qm;
+             const am = this._splitStorage ? null === (Qm = UY(mm)) || void 0 === Qm ? void 0 : Qm.storageGroup : void 0,
+               Xm = am ? eg._get(this._groupEntryName(am)) : null;
+             if (am) {
+               const mm = this._slotWriteState(am);
+               mm.storageValue = Xm, mm.persisted = !TQ(Xm)
+             }
+             const Om = am && !TQ(Xm) ? Vv(Xm) : xm;
+             mm in this.props ? this._markPendingCrossTabFeatureFlagChanges(mm, Om[mm], this.props[mm]) : mm in Om && this._setCrossTabFeatureFlagChangesPending(mm, !0)
+           }))
+         } catch (am) {}
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4582-L4584` → after: `L4006-L4019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4006-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4006-L4019) · [Before (L4582-L4584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4582-L4584)

```diff
-       getVertexShaderSource(hh) {
-         const bh = this._gl.getAttachedShaders(hh);
-         return bh ? this._gl.getShaderSource(bh[0]) : null
+       _mergePendingCrossTabFeatureFlagChanges(mm, xm) {
+         const Qm = this._pendingCrossTabFeatureFlagChanges.get(mm);
+         if (!Qm) return xm;
+         if (!0 === Qm) return this.props[mm];
+         if ("$active_feature_flags" === mm) {
+           const am = new Set(tQ(xm) ? xm : []),
+             Xm = new Set(tQ(this.props[mm]) ? this.props[mm] : []);
+           return Qm.forEach((mm => Xm.has(mm) ? am.add(mm) : am.delete(mm))), Array.from(am)
+         }
+         const am = AQ(xm) ? PX({}, xm) : {},
+           Xm = AQ(this.props[mm]) ? this.props[mm] : {};
+         return Qm.forEach((mm => {
+           mm in Xm ? am[mm] = Xm[mm] : delete am[mm]
+         })), am
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4586-L4588` → after: `L4021-L4056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4021-L4056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4021-L4056) · [Before (L4586-L4588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4586-L4588)

```diff
-       getFragmentShaderSource(hh) {
-         const bh = this._gl.getAttachedShaders(hh);
-         return bh ? this._gl.getShaderSource(bh[1]) : null
+       _markPendingCrossTabFeatureFlagChanges(mm, xm, Qm) {
+         if (!yv(mm)) return;
+         const am = this._pendingCrossTabFeatureFlagChanges.get(mm);
+         if (!0 === am) return;
+         let Xm = xm;
+         if (this._splitStorageEligible) try {
+           var Om;
+           const xm = this._splitStorage ? null === (Om = UY(mm)) || void 0 === Om ? void 0 : Om.storageGroup : void 0,
+             Qm = xm ? this._groupEntryName(xm) : this._name;
+           Xm = Vv(eg._get(Qm))[mm]
+         } catch (mm) {}
+         const nm = new Set(am || []);
+         if ("$active_feature_flags" === mm) {
+           if (!kQ(xm) && !tQ(xm) || !kQ(Xm) && !tQ(Xm) || !tQ(Qm)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
+           const am = new Set(xm || []),
+             Om = new Set(Xm || []),
+ ... (20 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4590-L4591` → after: `L4058-L4074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4058-L4074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4058-L4074) · [Before (L4590-L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(hh) {
-         this._framebufferDimensionsObject = hh, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _saveDebounceMs() {
+         var mm;
+         const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
+         return dQ(xm) && xm > 0 ? xm : 0
+       }
+       _rememberCurrentCookieProperties(mm) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (mm) try {
+             const xm = Pg(mm, this._config.cookie_persisted_properties || []),
+               Qm = Jg(xm, this._config.cookie_persisted_properties || []),
+               am = JSON.stringify(xm) + "|" + JSON.stringify(Qm),
+               Xm = Kg._get(this._name) || void 0;
+             Xm && Zg(this._name, Xm) === am && (this._lastSeenCookiePropertiesFingerprint = am, this._lastSeenMainCookieValue = Xm)
+           } catch (mm) {} else try {
+             const mm = Kg._get(this._name) || void 0;
+             this._lastSeenCookiePropertiesFingerprint = mm ? Zg(this._name, mm) : void 0, this._lastSeenMainCookieValue = mm
+ ... (1 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4593-L4596` → after: `L4076-L4077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4076-L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4076-L4077) · [Before (L4593-L4596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const hh of this.scenes) hh.resetCachedMaterial(), hh._rebuildGeometries();
-         for (const hh of this._virtualScenes) hh.resetCachedMaterial(), hh._rebuildGeometries();
-         super._rebuildBuffers()
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4598-L4599` → after: `L4079-L4127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4079-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4079-L4127) · [Before (L4598-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4598-L4599)

```diff
-       getFontOffset(hh) {
-         return Hh(hh)
+       _syncCookieProperties(mm) {
+         let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !Qm || this._cookieSyncSuppressed || !mm.cookieWinsOnConflict || "localstorage+cookie" !== mm.persistence.toLowerCase()) return !1;
+         try {
+           xm = Kg._get(this._name) || void 0
+         } catch (mm) {}
+         if (!xm || xm === this._lastSeenMainCookieValue) return !1;
+         const am = Zg(this._name, xm);
+         let Xm;
+         try {
+           Xm = ug(JSON.parse(xm))
+         } catch (mm) {
+           return !1
+         }
+         if ((Kg._get(this._name) || void 0) !== xm) return !1;
+         this._lastSeenCookiePropertiesFingerprint = am, this._lastSeenMainCookieValue = xm;
+ ... (33 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4601-L4602` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4129-L4130) · [Before (L4601-L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && fh(this._renderingCanvas)
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[cv], this._writeNow(!0))
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4604-L4605` → after: `L4132-L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4132-L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4132-L4138) · [Before (L4604-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _endCookieSyncSuppression() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           mm ? this._publishSuppressedCookieSnapshot() : kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4607-L4608` → after: `L4140-L4141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4140-L4141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4140-L4141) · [Before (L4607-L4608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4607-L4608)

```diff
-       beginFrame() {
-         this._measureFps(), super.beginFrame()
+       isDisabled() {
+         return !!this._disabled
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4610-L4660` → after: `L4143-L4204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4143-L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4143-L4204) · [Before (L4610-L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4610-L4660)

```diff
-       _deletePipelineContext(hh) {
-         const bh = hh;
-         bh && bh.program && bh.transformFeedback && (this.deleteTransformFeedback(bh.transformFeedback), bh.transformFeedback = null), super._deletePipelineContext(hh)
-       }
-       createShaderProgram(hh, bh, Bh, xh, Vh) {
-         let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         Vh = Vh || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const Oh = super.createShaderProgram(hh, bh, Bh, xh, Vh, kh);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), Oh
-       }
-       _createShaderProgram(hh, bh, Bh, xh) {
-         let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const kh = xh.createProgram();
-         if (hh.program = kh, !kh) throw new Error("Unable to create program");
-         if (xh.attachShader(kh, bh), xh.attachShader(kh, Bh), this.webGLVersion > 1 && Vh) {
-           const bh = this.createTransformFeedback();
- ... (35 more removed lines; see GitHub link above)
+       _buildStorage(mm) {
+         -1 === gv.indexOf(mm.persistence.toLowerCase()) && (In.critical("Unknown persistence type " + mm.persistence + "; falling back to localStorage+cookie"), mm.persistence = "localStorage+cookie");
+         const xm = function() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
+           const am = [...bg, ...mm];
+           return PX(PX({}, eg), {}, {
+             _parse(mm) {
+               try {
+                 let Om, nm = {};
+                 try {
+                   Om = Kg._get(mm) || void 0, nm = Om ? ug(JSON.parse(Om)) : {}
+                 } catch (mm) {}
+                 const gm = JSON.parse(eg._get(mm) || "{}");
+                 let Ym;
+ ... (46 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4662-L4664` → after: `L4206-L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4206-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4206-L4245) · [Before (L4662-L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4662-L4664)

```diff
-             vh = this._rescalePostProcess.getEffect();
-           vh ? vh.executeWhenCompiled(Oh) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((hh => {
-             hh.executeWhenCompiled(Oh)
+             _remove(mm, xm) {
+               try {
+                 null == Cx || Cx.localStorage.removeItem(mm), Kg._remove(mm, xm), Kg._remove(Vg(mm), xm)
+               } catch (mm) {
+                 eg._error(mm)
+               }
+             }
+           })
+         }(mm.cookie_persisted_properties || [], mm.cookieWinsOnConflict, (() => !!this._disabled));
+         let Qm, am = !1,
+           Xm = !1;
+         const Om = mm.persistence.toLowerCase();
+         return "localstorage" === Om && eg._is_supported() ? (Qm = eg, Xm = !0) : "localstorage+cookie" === Om && xm._is_supported() ? (Qm = xm, Xm = !0, am = !0) : "sessionstorage" === Om && Tg._is_supported() ? Qm = Tg : "memory" === Om ? Qm = og : "cookie" === Om && Kg._is_sup … [truncated]
+       }
+       _groupEntryName(mm) {
+         return `${this._name}__${mm}`
+ ... (24 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4668-L4695` → after: `L4279-L4285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4279-L4285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4279-L4285) · [Before (L4668-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4668-L4695)

```diff
-       wrapWebGLTexture(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Oh = new oh.d(hh, this._gl),
-           vh = new xh.c(this, 15, !0);
-         return vh._hardwareTexture = Oh, vh.baseWidth = Vh, vh.baseHeight = kh, vh.width = Vh, vh.height = kh, vh.isReady = !0, vh.useMipMaps = bh, this.updateTextureSamplingMode(Bh, vh), vh
-       }
-       updateWrappedWebGLTexture(hh, bh) {
-         if (15 !== hh.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const xh of this._renderTargetWrapperCache)
-           if (xh.textures?.includes(hh)) {
-             if (xh.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (xh._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } hh._hardwareTexture = new oh.d(bh, this._gl), hh.isReady = !0, hh._cachedCoordinatesMode = null, hh._cachedWrapU = null, hh._cachedWrapV = null, hh._cachedWrapR = null, hh._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const mm of GY) {
+           const xm = eg._parse(this._groupEntryName(mm));
+           if (xm && !ZQ(xm)) {
+             const Qm = this._slotWriteState(mm);
+             Qm.persisted = !0, this._mainCarriesGroupKey(mm) || (Qm.fingerprint = this._entryFingerprint(xm, mm)), this._groupEntryIsStale(mm, xm) || Mn(this.props, xm)
+           }
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4698-L4733` → after: `L4288-L4291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4288-L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4288-L4291) · [Before (L4698-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4698-L4733)

```diff
-       _uploadImageToTexture(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const Vh = this._gl,
-           kh = this._getWebGLTextureType(hh.type),
-           Oh = this._getInternalFormat(hh.format),
-           vh = this._getRGBABufferInternalSizedFormat(hh.type, Oh),
-           Zh = hh.isCube ? Vh.TEXTURE_CUBE_MAP : Vh.TEXTURE_2D;
-         this._bindTextureDirectly(Zh, hh, !0), this._unpackFlipY(hh.invertY);
-         let Rh = Vh.TEXTURE_2D;
-         hh.isCube && (Rh = Vh.TEXTURE_CUBE_MAP_POSITIVE_X + Bh), Vh.texImage2D(Rh, xh, vh, Oh, kh, bh), this._bindTextureDirectly(Zh, null, !0)
-       }
-       updateTextureComparisonFunction(hh, bh) {
-         if (1 === this.webGLVersion) return void nh.c.Error("WebGL 1 does not support texture comparison.");
-         const Bh = this._gl;
-         hh.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hh, !0), 0 === bh ? (Bh.texParameteri(Bh.TEXTURE_CUBE_MAP, Bh.TEXTURE_COMPARE_FUNC, 515), Bh.texParameteri(Bh.TEXTURE_CUBE_MAP, Bh.TEXTURE_COMPARE_MODE, Bh.NONE)) : (Bh.texParameteri(Bh.TEXTURE_CUBE_MAP, Bh … [truncated]
- ... (20 more removed lines; see GitHub link above)
+       _mainCarriesGroupKey(mm) {
+         return Object.keys(this.props).some((xm => {
+           var Qm;
+           return (null === (Qm = UY(xm)) || void 0 === Qm ? void 0 : Qm.storageGroup) === mm
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4736-L4750` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4294-L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4294-L4299) · [Before (L4736-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4736-L4750)

```diff
-       _readPixelsAsync(hh, bh, Bh, xh, Vh, kh, Oh) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const vh = this._gl,
-           Zh = vh.createBuffer();
-         vh.bindBuffer(vh.PIXEL_PACK_BUFFER, Zh), vh.bufferData(vh.PIXEL_PACK_BUFFER, Oh.byteLength, vh.STREAM_READ), vh.readPixels(hh, bh, Bh, xh, Vh, kh, 0), vh.bindBuffer(vh.PIXEL_PACK_BUFFER, null);
-         const Rh = vh.fenceSync(vh.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return Rh ? (vh.flush(), this._clientWaitAsync(Rh, 0, 10).then((() => (vh.deleteSync(Rh), vh.bindBuffer(vh.PIXEL_PACK_BUFFER, Zh), vh.getBufferSubData(vh.PIXEL_PACK_BUFFER, 0, Oh), vh.bindBuffer(vh.PIXEL_PACK_BUFFER, null), vh.deleteBuffer(Zh), Oh)))) : null
-       }
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(hh, bh) {
-             1 === Vh.e.Instances.length && Wh.e.audioEngine && (Wh.e.audioEngine.dispose(), Wh.e.audioEngine = null);
-             const Bh = hh.getHostWindow();
-             Bh && "function" === typeof Bh.removeEventListener && (Bh.removeEventListener("blur", hh._onBlur), Bh.removeEventListener("focus", hh._onFocus)), bh && (bh.removeEventListener("focus", hh._onCanvasFocus), bh.removeEventListener("blur", hh._onCanvasBlur), bh.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       _groupEntryIsStale(mm, xm) {
+         const Qm = nv[mm];
+         if (!Qm) return !1;
+         const am = xm[Qm],
+           Xm = this.props[Qm];
+         return dQ(am) && dQ(Xm) && Xm > am
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4752-L4761` → after: `L4301-L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4301-L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4301-L4313) · [Before (L4752-L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4752-L4761)

```diff
-     }
-     Ch.ALPHA_DISABLE = 0, Ch.ALPHA_ADD = 1, Ch.ALPHA_COMBINE = 2, Ch.ALPHA_SUBTRACT = 3, Ch.ALPHA_MULTIPLY = 4, Ch.ALPHA_MAXIMIZED = 5, Ch.ALPHA_ONEONE = 6, Ch.ALPHA_PREMULTIPLIED = 7, Ch.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Ch.ALPHA_INTERPOLATE = 9, Ch.ALPHA_SCREENMODE = 10, Ch.D … [truncated]
-     let ih = !1;
-     ih || (ih = !0, kh.ThinEngine.prototype.setAlphaMode = function(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       if (this._alphaMode[Bh] === hh) {
-         if (!bh) {
-           const bh = 0 === hh;
-           this.depthCullingState.depthMask !== bh && (this.depthCullingState.depthMask = bh)
+       refreshKey(mm) {
+         var xm;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(mm)) return;
+         const Qm = this._splitStorage ? null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup : void 0,
+           am = Qm ? eg._parse(this._groupEntryName(Qm)) : this.Txm._parse(this._name);
+         if (am && mm in am) this._setProp(mm, am[mm], !1);
+         else {
+           if (Qm) {
+             const xm = this.Txm._parse(this._name);
+             if (xm && mm in xm) return void this._setProp(mm, xm[mm], !1)
+           }
+           this._deleteProp(mm, !1)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4765-L4800` → after: `L4316-L4321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4316-L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4316-L4321) · [Before (L4765-L4800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4765-L4800)

```diff
-       const xh = 0 === hh;
-       this._alphaState.setAlphaBlend(!xh, Bh), this._alphaState.setAlphaMode(hh, Bh), bh || (this.depthCullingState.depthMask = xh), this._alphaMode[Bh] = hh
-     });
-     let Yh = !1;
-     ! function() {
-       if (Yh) return;
-       Yh = !0;
-       const hh = new WeakMap,
-         bh = new WeakMap,
-         Bh = new WeakMap,
-         xh = new WeakMap;
-       kh.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return hh.get(this) ?? !1
-       }, kh.ThinEngine.prototype.setAlphaToCoverage = function(Bh) {
-         (hh.get(this) !== Bh || this._gl && bh.get(this) !== this._gl) && (hh.set(this, Bh), this._gl && (Bh ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), bh.set(this, this._gl)))
-       }, Object.defineProperty(kh.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+       save() {
+         if (this._disabled) return;
+         const mm = this._saveDebounceMs();
+         mm > 0 ? kQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), mm)) : this._writeNow()
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4802-L4813` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4323-L4324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4323-L4324) · [Before (L4802-L4813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4802-L4813)

```diff
- 
-       function bh(hh) {
-         return function(bh, Bh, Vh, kh, Oh, vh, Zh, Rh) {
-           let nh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             oh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const Wh = hh ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Th = hh ? 10 : 11,
-             Hh = new xh.c(this, Th);
-           Hh.baseWidth = Bh, Hh.baseHeight = Vh, Hh.baseDepth = kh, Hh.width = Bh, Hh.height = Vh, Hh.depth = kh, Hh.format = Oh, Hh.type = oh, Hh.generateMipMaps = vh, Hh.samplingMode = Rh, hh ? Hh.is3D = !0 : Hh.is2DArray = !0, this._doNotHandleContextLost || (Hh._bufferView =  … [truncated]
-           const th = this._getSamplingParameters(Rh, vh);
-           return this._gl.texParameteri(Wh, this._gl.TEXTURE_MAG_FILTER, th.mag), this._gl.texParameteri(Wh, this._gl.TEXTURE_MIN_FILTER, th.min), vh && this._gl.generateMipmap(Wh), this._bindTextureDirectly(Wh, null), this._internalTexturesCache.push(Hh), Hh
-         }
+       flush() {
+         kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4815-L4892` → after: `L4326-L4358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4326-L4358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4326-L4358) · [Before (L4815-L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4815-L4892)

```diff
- 
-       function Bh(hh) {
-         return function(bh, Bh, xh, Vh) {
-           let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const vh = hh ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Zh = this._getWebGLTextureType(Oh),
-             Rh = this._getInternalFormat(xh),
-             nh = this._getRGBABufferInternalSizedFormat(Oh, xh);
-           this._bindTextureDirectly(vh, bh, !0), this._unpackFlipY(void 0 === Vh || !!Vh), this._doNotHandleContextLost || (bh._bufferView = Bh, bh.format = xh, bh.invertY = Vh, bh._compression = kh), bh.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), kh && … [truncated]
-         }
-       }
-       Lh || (Lh = !0, kh.ThinEngine.prototype.updateRawTexture = function(hh, bh, Bh, xh) {
-         let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Oh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (62 more removed lines; see GitHub link above)
+       _writeNow() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !mm) return;
+         mm || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || ev.forEach((mm => this.refreshKey(mm))));
+         const xm = !mm && !this._storageMigrationInProgress;
+         xm || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const Qm = !!xm && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && In.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())));
+         const am = this._writeEntry(this.Txm, this._name, this.props, cv);
+         "written" === am && this._rememberCurrentCookieProperties(this.props), "failed" !== am && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Qm && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: mm,
+           groups: xm
+ ... (17 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4894-L4917` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4360) · [Before (L4894-L4917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4894-L4917)

```diff
-             if (!xh) return;
-             const Oh = xh instanceof Promise ? await xh : xh,
-               nh = Hh.width;
-             if (Zh) {
-               const bh = this._getWebGLTextureType(kh);
-               let Bh = this._getInternalFormat(Vh);
-               const xh = this._getRGBABufferInternalSizedFormat(kh);
-               let vh = !1;
-               Bh === Th.RGB && (Bh = Th.RGBA, vh = !0), this._bindTextureDirectly(Th.TEXTURE_CUBE_MAP, Hh, !0), this._unpackFlipY(!1);
-               const Rh = Zh(Oh);
-               for (let Vh = 0; Vh < Rh.length; Vh++) {
-                 const Oh = nh >> Vh;
-                 for (let Zh = 0; Zh < 6; Zh++) {
-                   let nh = Rh[Vh][Zh];
-                   vh && (nh = hh(nh, Oh, Oh, kh)), Th.texImage2D(Zh, Vh, xh, Oh, Oh, 0, Bh, bh, nh)
-                 }
- ... (8 more removed lines; see GitHub link above)
+             (null == xm ? void 0 : xm.storageGroup) !== Xm || "written" !== Qm && xm.volatile || this._pendingCrossTabFeatureFlagChanges.delete(mm)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4919-L5000` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4362) · [Before (L4919-L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L4919-L5000)

```diff
-         }), void 0, Bh?.offlineProvider, !0, th), Hh
-       }, kh.ThinEngine.prototype.createRawTexture2DArray = bh(!1), kh.ThinEngine.prototype.createRawTexture3D = bh(!0), kh.ThinEngine.prototype.updateRawTexture2DArray = Bh(!1), kh.ThinEngine.prototype.updateRawTexture3D = Bh(!0))
-     }();
-     var ph = Bh(43785);
-     let dh = !1;
-     dh || (dh = !0, kh.ThinEngine.prototype._readTexturePixelsSync = function(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Oh = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         vh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Zh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         Rh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       const nh = this._gl;
-       if (!nh) throw new Error("Engine does not have gl rendering context.");
-       if (!this._dummyFramebuffer) {
- ... (66 more removed lines; see GitHub link above)
+         }
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5002-L5006` → after: `L4364-L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4364-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4364-L4377) · [Before (L5002-L5006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5002-L5006)

```diff
-     });
-     var Jh = Bh(43853);
-     class Sh {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
+       _partitionProps() {
+         const mm = {},
+           xm = {
+             flags: {},
+             surveys: {}
+           };
+         return pn(this.props, ((Qm, am) => {
+           var Xm;
+           const Om = null === (Xm = UY(am)) || void 0 === Xm ? void 0 : Xm.storageGroup;
+           Om ? xm[Om][am] = Qm : mm[am] = Qm
+         })), {
+           main: mm,
+           groups: xm
+         }
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5008-L5009` → after: `L4379-L4385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4379-L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4379-L4385) · [Before (L5008-L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5008-L5009)

```diff
-       setDepthStencilTexture(hh) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = hh, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, h … [truncated]
+       _entryFingerprint(mm, xm) {
+         if (xm === cv) return JSON.stringify(mm) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const Qm = {};
+         return pn(mm, ((mm, xm) => {
+           var am;
+           Qm[xm] = (null === (am = UY(xm)) || void 0 === am ? void 0 : am.volatile) ? "__volatile__" : mm
+         })), JSON.stringify(Qm)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5011-L5012` → after: `L4387-L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4387-L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4387-L4396) · [Before (L5011-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5011-L5012)

```diff
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       _writeEntry(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(am);
+         if (am !== cv && !Xm.iG && !kQ(Xm.fingerprint)) return "skipped";
+         let Om;
+         try {
+           if (Om = this._entryFingerprint(Qm, am), Om === Xm.fingerprint) return Xm.iG = !1, "skipped"
+         } catch (mm) {
+           Om = void 0
+         }
+         return mm._set(xm, Qm, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Xm.iG = !1, am !== cv && (Xm.persisted = !0), kQ(Om) || (Xm.fingerprint = Om), this._splitStorageEligible && (Xm.storageValue = eg._get(xm)), "written") : (this._config.d … [truncated]
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5014-L5015` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4398-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4398-L4404) · [Before (L5014-L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5014-L5015)

```diff
-       get isCube() {
-         return this._isCube
+       remove() {
+         let {
+           keepGroupEntries: mm = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Txm._remove(this._name, !1), this.Txm._remove(this._name, !0), !mm && this._ownsSplitStorage)
+           for (const xm of GY) eg._remove(this._groupEntryName(xm));
+         mm ? delete this._slotState[cv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5017-L5018` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4406-L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4406-L4407) · [Before (L5017-L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5017-L5018)

```diff
-       get isMulti() {
-         return this._isMulti
+       clear() {
+         this.remove(), this.props = {}
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5020-L5021` → after: `L4409-L4417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4409-L4417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4409-L4417) · [Before (L5020-L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5020-L5021)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       register_once(mm, xm, Qm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), kQ(xm) && (xm = "None"), this._expire_days = kQ(Qm) ? this._default_expiry : Qm;
+           let am = !1;
+           if (pn(mm, ((mm, Qm) => {
+               this.props.hasOwnProperty(Qm) && this.props[Qm] !== xm || (this._setProp(Qm, mm), am = !0)
+             })), am) return this.save(), !0
+         }
+         return !1
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5023-L5024` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4419-L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4419-L4427) · [Before (L5023-L5024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5023-L5024)

```diff
-       get is3D() {
-         return this.depth > 0
+       register(mm, xm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), this._expire_days = kQ(xm) ? this._default_expiry : xm;
+           let Qm = !1;
+           if (pn(mm, ((xm, am) => {
+               mm.hasOwnProperty(am) && (this.props[am] !== xm || AQ(xm) || tQ(xm)) && (this._setProp(am, xm), Qm = !0)
+             })), Qm) return this.save(), !0
+         }
+         return !1
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5026-L5027` → after: `L4429-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4429-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4429-L4485) · [Before (L5026-L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5026-L5027)

```diff
-       get size() {
-         return this.width
+       unregister(mm) {
+         this.syncCookieProperties();
+         const xm = "string" == typeof mm ? [mm] : mm;
+         let Qm = !1;
+         for (const am of xm) am in this.props && (this._deleteProp(am), Qm = !0);
+         Qm && this.save()
+       }
+       update_campaign_params() {
+         const mm = null == mQ ? void 0 : mQ.URL;
+         if (mm === this._campaign_params_url) return;
+         const xm = LY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           Qm = !ZQ(qn(xm));
+         return Qm && this.register(xm), this._campaign_params_url = mm, Qm ? xm : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (41 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5029-L5030` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4487-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4487-L4490) · [Before (L5029-L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5029-L5030)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       safe_merge(mm) {
+         return pn(this.props, (function(xm, Qm) {
+           Qm in mm || (mm[Qm] = xm)
+         })), mm
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5032-L5033` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4492-L4520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4492-L4520) · [Before (L5032-L5033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5032-L5033)

```diff
-       get height() {
-         return this._size.height ?? this._size
+       update_config(mm, xm, Qm) {
+         const am = mm.persistence !== xm.persistence,
+           Xm = !((mm, xm) => {
+             if (mm.length !== xm.length) return !1;
+             const Qm = [...mm].sort(),
+               am = [...xm].sort();
+             return Qm.every(((mm, xm) => mm === am[xm]))
+           })(mm.cookie_persisted_properties || [], xm.cookie_persisted_properties || []),
+           Om = am || Xm,
+           nm = mm.cookieWinsOnConflict !== xm.cookieWinsOnConflict,
+           gm = mm.disable_persistence || !!Qm,
+           Ym = !!this._disabled && !gm;
+         gm || this._syncCookieProperties(xm, Ym), this._config = mm, !gm && (am || Xm || nm) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(PX(PX({}, mm), {}, {
+           cookie_persisted_properties: xm.cookie_persisted_properties
+         }), Ym));
+         const cm = Om || nm ? this._buildStorage(mm) : this.Txm;
+ ... (13 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5035-L5036` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4522-L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4522-L4530) · [Before (L5035-L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5035-L5036)

```diff
-       get layers() {
-         return this._size.layers || 0
+       _truncateExistingPersonInfoForCookie() {
+         const mm = this.props[kx];
+         if (!this._storesIdentityInCookie || !AQ(mm) || "string" != typeof mm.r) return;
+         const xm = vv(mm.r),
+           Qm = "string" == typeof mm.u ? vv(mm.u) : mm.u;
+         xm === mm.r && Qm === mm.u || this._setProp(kx, PX(PX({}, mm), {}, {
+           r: xm,
+           u: Qm
+         }))
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5038-L5039` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4532-L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4532-L4533) · [Before (L5038-L5039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5038-L5039)

```diff
-       get depth() {
-         return this._size.depth || 0
+       set_disabled(mm) {
+         this._disabled = mm, this._disabled ? this.remove() : this.save()
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5041-L5042` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4535-L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4535-L4538) · [Before (L5041-L5042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5041-L5042)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       set_cross_subdomain(mm) {
+         mm !== this._cross_subdomain && (this._cross_subdomain = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5044-L5045` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4540-L4543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4540-L4543) · [Before (L5044-L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5044-L5045)

```diff
-       get textures() {
-         return this._textures
+       set_secure(mm) {
+         mm !== this._secure && (this._secure = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5047-L5048` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4545-L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4545-L4547) · [Before (L5047-L5048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5047-L5048)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       set_event_timer(mm, xm) {
+         const Qm = this.props.__timers || {};
+         Qm[mm] = xm, this._setProp(hm, Qm), this.save()
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5050-L5051` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4549-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4549-L4552) · [Before (L5050-L5051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5050-L5051)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       remove_event_timer(mm) {
+         const xm = this.props.__timers || {},
+           Qm = xm[mm];
+         return kQ(Qm) || (delete xm[mm], this._setProp(hm, xm), this.save()), Qm
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5053-L5058` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4554-L4555) · [Before (L5053-L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5053-L5058)

```diff
-       getBaseArrayLayer(hh) {
-         if (!this._textures) return -1;
-         const bh = this._textures[hh],
-           Bh = this._layerIndices?.[hh] ?? 0,
-           xh = this._faceIndices?.[hh] ?? 0;
-         return bh.isCube ? 6 * Bh + xh : bh.is3D ? 0 : Bh
+       get_property(mm) {
+         return this.props[mm]
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5060-L5061` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4557-L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4557-L4558) · [Before (L5060-L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5060-L5061)

```diff
-       get samples() {
-         return this._samples
+       set_property(mm, xm) {
+         this._setProp(mm, xm), this.save()
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5063-L5068` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4560-L4564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4560-L4564) · [Before (L5063-L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5063-L5068)

```diff
-       setSamples(hh) {
-         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === hh && !Bh) return hh;
-         const xh = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, hh, bh) : this._engine.updateRenderTargetTextureSampleCount(this, hh);
-         return this._samples = hh, xh
+       _setProp(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const Xm = this.props[mm];
+         this.props[mm] = xm, Qm && ("distinct_id" !== mm && "$user_state" !== mm || Xm === xm || (this._localIdentityChangePending = !0), Fv(mm) && !bv(Xm, xm) && this._metaIdentifierChangePending.add(mm), this._markPendingCrossTabFeatureFlagChanges(mm, Xm, xm), (null === (am = U … [truncated]
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5070-L5071` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4566-L4568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4566-L4568) · [Before (L5070-L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5070-L5071)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       _deleteProp(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[mm], xm && (yv(mm) && this._setCrossTabFeatureFlagChangesPending(mm, !0), Fv(mm) && this._metaIdentifierChangePending.add(mm), this._markGroupDirty(mm))
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5073-L5074` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4570-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4570-L4573) · [Before (L5073-L5074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5073-L5074)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       _markGroupDirty(mm) {
+         var xm;
+         const Qm = null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup;
+         Qm && (this._slotWriteState(Qm).iG = !0)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5076-L5077` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4575-L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4575-L4576) · [Before (L5076-L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5076-L5077)

```diff
-       constructor(hh, bh, Bh, xh, Vh) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       _slotWriteState(mm) {
+         return this._slotState[mm] || (this._slotState[mm] = {})
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5079-L5080` → after: `L4578-L4606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4578-L4606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4578-L4606) · [Before (L5079-L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5079-L5080)

```diff
-       setTextures(hh) {
-         Array.isArray(hh) ? this._textures = hh : this._textures = hh ? [hh] : null
+     };
+     const Pv = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       tv = "events",
+       Jv = "cancelEvents",
+       Av = "popover",
+       Zv = "api",
+       kv = "widget",
+       ov = "survey shown",
+       Sv = "survey dismissed",
+       Tv = "survey sent",
+       rv = "$survey_id",
+       dv = "$survey_iteration",
+       sv = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5082-L5085` → after: `L4608-L4626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4608-L4626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4608-L4626) · [Before (L5082-L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5082-L5085)

```diff
-       setTexture(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[bh] !== hh && (this._textures[bh] && Bh && this._textures[bh].dispose(), this._textures[bh] = hh)
+     }
+     const Uv = "product tour shown",
+       Nv = "$product_tour_last_seen_date",
+       wv = "$product_tour_type",
+       Iv = En("[RateLimiter]");
+     var Ev = class {
+       constructor(mm) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = mm => {
+           const xm = mm.text;
+           if (xm && xm.length) try {
+             (JSON.parse(xm).quota_limited || []).forEach((mm => {
+               Iv.info(`${mm||"events"} is quota limited.`), this.serverLimits[mm] = (new Date).getTime() + 6e4
+             }))
+           } catch (mm) {
+             return void Iv.warn(`could not rate limit - continuing. Error: "${null==mm?void 0:mm.message}"`, {
+               text: xm
+ ... (3 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5087-L5088` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4628-L4630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4628-L4630) · [Before (L5087-L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5087-L5088)

```diff
-       setLayerAndFaceIndices(hh, bh) {
-         this._layerIndices = hh, this._faceIndices = bh
+       get captureEventsPerSecond() {
+         var mm;
+         return (null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_per_second) || 10
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5090-L5191` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4632-L4634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4632-L4634) · [Before (L5090-L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5090-L5191)

```diff
-       setLayerAndFaceIndex() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           bh = arguments.length > 1 ? arguments[1] : void 0,
-           Bh = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== bh && bh >= 0 && (this._layerIndices[hh] = bh), void 0 !== Bh && Bh >= 0 && (this._faceIndices[hh] = Bh)
-       }
-       createDepthStencilTexture() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           kh = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Bh, this._depthStencilTextureLabel = kh, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: bh,
-           comparisonFunction: hh,
- ... (86 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var mm;
+         return Math.max((null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5193-L5202` → after: `L4636-L4654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4636-L4654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4636-L4654) · [Before (L5193-L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5193-L5202)

```diff
-       _rebuild() {
-         const hh = this._cloneRenderTargetWrapper();
-         if (hh) {
-           if (this._depthStencilTexture) {
-             const bh = this._depthStencilTexture.samplingMode,
-               Bh = this._depthStencilTexture.format,
-               xh = 2 === bh || 3 === bh || 11 === bh;
-             hh.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, xh, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Bh, this._depthStencilTextureLabel)
-           }
-           this.samples > 1 && hh.setSamples(this.samples), hh._swapRenderTargetWrapper(this), hh.dispose()
+       clientRateLimitContext() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var xm, Qm, am;
+         const {
+           captureEventsBurstLimit: Xm,
+           captureEventsPerSecond: Om
+         } = this, nm = (new Date).getTime(), gm = null !== (xm = null === (Qm = this.instance.persistence) || void 0 === Qm ? void 0 : Qm.get_property("$capture_rate_limit")) && void 0 !== xm ? xm : {
+           tokens: Xm,
+           last: nm
+         };
+         gm.tokens += (nm - gm.last) / 1e3 * Om, gm.last = nm, gm.tokens > Xm && (gm.tokens = Xm);
+         const Ym = 1 > gm.tokens;
+         if (Ym || mm || (gm.tokens = Math.max(0, gm.tokens - 1)), Ym && !mm) {
+           const mm = (dQ(gm.dropped) ? gm.dropped : 0) + 1;
+           gm.dropped = mm, !this.lastEventRateLimited && this._captureWarning(mm) && (gm.dropped = 0)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5205-L5208` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4657-L4659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4657-L4659) · [Before (L5205-L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let hh = 0; hh < this._textures.length; ++hh) this._textures[hh].dispose();
-         this._textures = null
+       _isPropertyAllowed(mm) {
+         const xm = this.instance.config.property_denylist;
+         return !tQ(xm) || !xm.includes(mm)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5210-L5211` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4661-L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4661-L4663) · [Before (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _triggeringPage() {
+         var mm;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xQ ? void 0 : xQ.pathname)) return `${null!==(mm=xQ.origin)&&void 0!==mm?mm:""}${xQ.pathname}`
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5213-L5224` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4665-L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4665-L4675) · [Before (L5213-L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5213-L5224)

```diff
-     }
-     class ah extends Sh {
-       setDepthStencilTexture(hh) {
-         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(hh, bh), !hh) return;
-         const Bh = this._engine,
-           xh = this._context,
-           Vh = hh._hardwareTexture;
-         if (Vh && hh._autoMSAAManagement && this._MSAAFramebuffer) {
-           const bh = Bh._currentFramebuffer;
-           Bh._bindUnboundFramebuffer(this._MSAAFramebuffer), xh.framebufferRenderbuffer(xh.FRAMEBUFFER, (0, Jh.c)(hh.format) ? xh.DEPTH_STENCIL_ATTACHMENT : xh.DEPTH_ATTACHMENT, xh.RENDERBUFFER, Vh.getMSAARenderBuffer()), Bh._bindUnboundFramebuffer(bh)
-         }
+       _captureWarning(mm) {
+         var xm, Qm;
+         const {
+           captureEventsBurstLimit: am,
+           captureEventsPerSecond: Xm
+         } = this, Om = this._triggeringPage(), nm = this._isPropertyAllowed("$session_id") ? null === (xm = (Qm = this.instance).get_session_id) || void 0 === xm ? void 0 : xm.call(Qm) : void 0, gm = [`${mm} event(s) dropped since the last warning`, Om ? `triggered on ${Om}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${gm}. Config is set to ${Xm} events per second and ${am} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5226-L5227` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4677-L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4677-L4679) · [Before (L5226-L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5226-L5227)

```diff
-       constructor(hh, bh, Bh, xh, Vh) {
-         super(hh, bh, Bh, xh), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Vh
+       isServerRateLimited(mm) {
+         const xm = this.serverLimits[mm || "events"] || !1;
+         return !1 !== xm && (new Date).getTime() < xm
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5229-L5284` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4681-L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4681-L4685) · [Before (L5229-L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5229-L5284)

```diff
-       _cloneRenderTargetWrapper() {
-         let hh;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (hh = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), hh.texture.isReady = !0) : hh = super._cloneRenderTargetWrapper(), hh
-       }
-       _swapRenderTargetWrapper(hh) {
-         super._swapRenderTargetWrapper(hh), hh._framebuffer = this._framebuffer, hh._depthStencilBuffer = this._depthStencilBuffer, hh._MSAAFramebuffer = this._MSAAFramebuffer, hh._colorTextureArray = this._colorTextureArray, hh._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           kh = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const hh = this._engine,
- ... (40 more removed lines; see GitHub link above)
+     };
+     const Bv = En("[RemoteConfig]");
+     var pv = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5286-L5289` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4687-L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4687-L4689) · [Before (L5286-L5289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5286-L5289)

```diff
-       setTexture(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(hh, bh, Bh), this._bindTextureRenderTarget(hh, bh)
+       get remoteConfig() {
+         var mm;
+         return null === (mm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.config
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5291-L5297` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4691-L4693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4691-L4693) · [Before (L5291-L5297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5291-L5297)

```diff
-       setLayerAndFaceIndices(hh, bh) {
-         if (super.setLayerAndFaceIndices(hh, bh), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Bh = this._attachments?.length ?? this.textures.length;
-         for (let xh = 0; xh < Bh; xh++) {
-           const hh = this.textures[xh];
-           hh && (hh.is2DArray || hh.is3D ? this._bindTextureRenderTarget(hh, xh, this.layerIndices[xh]) : hh.isCube ? this._bindTextureRenderTarget(hh, xh, this.faceIndices[xh]) : this._bindTextureRenderTarget(hh, xh))
-         }
+       _loadRemoteConfigJs(mm) {
+         var xm, Qm, am;
+         (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.loadExternalDependency) ? null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "remote-config", (() = … [truncated]
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5299-L5305` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4695-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4695-L4700) · [Before (L5299-L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5299-L5305)

```diff
-       setLayerAndFaceIndex() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           bh = arguments.length > 1 ? arguments[1] : void 0,
-           Bh = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(hh, bh, Bh), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const xh = this.textures[hh];
-         xh.is2DArray || xh.is3D ? this._bindTextureRenderTarget(this.textures[hh], hh, this.layerIndices[hh]) : xh.isCube && this._bindTextureRenderTarget(this.textures[hh], hh, this.faceIndices[hh])
+       _loadRemoteConfigJSON(mm) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: mm
+         })
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5307-L5310` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4702-L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4702-L4714) · [Before (L5307-L5310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5307-L5310)

```diff
-       resolveMSAATextures() {
-         const hh = this._engine,
-           bh = hh._currentFramebuffer;
-         hh._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), hh._bindUnboundFramebuffer(bh)
+       load() {
+         try {
+           if (this.remoteConfig) return Bv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void Bv.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((mm => {
+             if (!mm) return Bv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((mm => {
+               this._onRemoteConfig(mm.json, mm)
+             }));
+             this._onRemoteConfig(mm)
+           }))
+         } catch (am) {
+           Bv.error("Error loading remote config", am), this._onRemoteConfig()
+         }
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5312-L5315` → after: `L4716-L4733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4716-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4716-L4733) · [Before (L5312-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5312-L5315)

```diff
-       dispose() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const bh = this._context;
-         hh || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _onRemoteConfig(mm, xm) {
+         !mm && xm && (0 === xm.statusCode ? xm.error || Bv.warn("Failed to fetch remote config from PostHog.") : Bv.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(mm ? {
+             ok: !0,
+             config: mm
+           } : {
+             ok: !1
+           })
+         } catch (mm) {
+           Bv.error("Error applying remote config", mm)
+         }
+         if (!1 !== (null == mm ? void 0 : mm.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var Qm;
+           null === (Qm = this._instance.featureFlags) || void 0 === Qm || Qm.ensureFlagsLoaded()
+         } catch (mm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5317-L5492` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4735-L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4735-L4747) · [Before (L5317-L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5317-L5492)

```diff
-     }
-     let Nh = !1;
-     Nh || (Nh = !0, kh.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(hh, bh, Bh) {
-       const xh = new ah(hh, bh, Bh, this, this._gl);
-       return this._renderTargetWrapperCache.push(xh), xh
-     }, kh.ThinEngine.prototype.createRenderTargetTexture = function(hh, bh) {
-       const Bh = this._createHardwareRenderTargetWrapper(!1, !1, hh);
-       let xh, Vh, kh = !0,
-         Oh = !1,
-         vh = !1,
-         Zh = 1;
-       void 0 !== bh && "object" === typeof bh && (kh = bh.generateDepthBuffer ?? !0, Oh = !!bh.generateStencilBuffer, vh = !!bh.noColorAttachment, xh = bh.colorAttachment, Zh = bh.samples ?? 1, Vh = bh.label);
-       const Rh = xh || (vh ? null : this._createInternalTexture(hh, bh, !0, 5)),
-         nh = hh.width || hh,
-         oh = hh.height || hh,
-         Wh = this._currentFramebuffer,
- ... (160 more removed lines; see GitHub link above)
+     };
+     var lv = Uint8Array,
+       Mv = Uint16Array,
+       iv = Uint32Array,
+       Wv = new lv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       jv = new lv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       qv = new lv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       zv = function(mm, xm) {
+         for (var Qm = new Mv(31), am = 0; 31 > am; ++am) Qm[am] = xm += 1 << mm[am - 1];
+         var Xm = new iv(Qm[30]);
+         for (am = 1; 30 > am; ++am)
+           for (var Om = Qm[am]; Qm[am + 1] > Om; ++Om) Xm[Om] = Om - Qm[am] << 5 | am;
+         return [Qm, Xm]
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5494-L5495` → after: `L4749-L4768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4749-L4768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4749-L4768) · [Before (L5494-L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5494-L5495)

```diff
-       set: function(hh) {
-         this._loadingScreen = hh
+       Lv = zv(Wv, 2),
+       Cv = Lv[1];
+     Lv[0][28] = 258, Cv[258] = 28;
+     for (var Rv = zv(jv, 0)[1], Hv = new Mv(32768), mc = 0; 32768 > mc; ++mc) {
+       var xc = (43690 & mc) >>> 1 | (21845 & mc) << 1;
+       Hv[mc] = ((65280 & (xc = (61680 & (xc = (52428 & xc) >>> 2 | (13107 & xc) << 2)) >>> 4 | (3855 & xc) << 4)) >>> 8 | (255 & xc) << 8) >>> 1
+     }
+     var Qc = function(mm, xm, Qm) {
+         for (var am = mm.length, Xm = 0, Om = new Mv(xm); am > Xm; ++Xm) ++Om[mm[Xm] - 1];
+         var nm, gm = new Mv(xm);
+         for (Xm = 0; xm > Xm; ++Xm) gm[Xm] = gm[Xm - 1] + Om[Xm - 1] << 1;
+         if (Qm) {
+           nm = new Mv(1 << xm);
+           var Ym = 15 - xm;
+           for (Xm = 0; am > Xm; ++Xm)
+             if (mm[Xm])
+ ... (4 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5497-L5501` → after: `L4770-L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4770-L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4770-L4780) · [Before (L5497-L5501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5497-L5501)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(Wh.e.prototype, "loadingUIText", {
-       set: function(hh) {
-         this.loadingScreen.loadingUIText = hh
+       ac = new lv(288);
+     for (mc = 0; 144 > mc; ++mc) ac[mc] = 8;
+     for (mc = 144; 256 > mc; ++mc) ac[mc] = 9;
+     for (mc = 256; 280 > mc; ++mc) ac[mc] = 7;
+     for (mc = 280; 288 > mc; ++mc) ac[mc] = 8;
+     var Xc = new lv(32);
+     for (mc = 0; 32 > mc; ++mc) Xc[mc] = 5;
+     var Oc = Qc(ac, 9, 0),
+       nc = Qc(Xc, 5, 0),
+       gc = function(mm) {
+         return (mm / 8 | 0) + (7 & mm && 1)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5503-L5507` → after: `L4782-L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4782-L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4782-L4785) · [Before (L5503-L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(Wh.e.prototype, "loadingUIBackgroundColor", {
-       set: function(hh) {
-         this.loadingScreen.loadingUIBackgroundColor = hh
+       Yc = function(mm, xm, Qm) {
+         (null == xm || 0 > xm) && (xm = 0), (null == Qm || Qm > mm.length) && (Qm = mm.length);
+         var am = new(mm instanceof Mv ? Mv : mm instanceof iv ? iv : lv)(Qm - xm);
+         return am.set(mm.subarray(xm, Qm)), am
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5509-L5663` → after: `L4787-L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4787-L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4787-L4851) · [Before (L5509-L5663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), wh();
-     let jh = !1;
-     jh || (jh = !0, Wh.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, Wh.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, Wh.e.prototype.setDepthFunction = function(hh) {
-       this._depthCullingState.depthFunc = hh
-     }, Wh.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, Wh.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, Wh.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       vc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8
+       },
+       cc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8, mm[am + 2] |= Qm >>> 16
+       },
+       Kc = function(mm, xm) {
+         for (var Qm = [], am = 0; mm.length > am; ++am) mm[am] && Qm.push({
+           s: am,
+           f: mm[am]
+         });
+         var Xm = Qm.length,
+           Om = Qm.slice();
+         if (!Xm) return [new lv(0), 0];
+ ... (49 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5665-L5725` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4853) · [Before (L5665-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5665-L5725)

```diff
-         xh.MatrixUse64Bits = hh, xh.MatrixCurrentType = xh.MatrixUse64Bits ? Array : Float32Array, xh.MatrixTrackedMatrices = null
-       }
-     }
-     xh.MatrixUse64Bits = !1, xh.MatrixTrackPrecisionChange = !0, xh.MatrixCurrentType = Float32Array, xh.MatrixTrackedMatrices = []
-   },
-   43762: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => xh
-     });
-     class xh {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? xh.ShadersRepository : xh.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? xh.ShadersStore : xh.ShadersStoreWGSL
-       }
- ... (45 more removed lines; see GitHub link above)
+           bm = xm
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5727` → after: `L4855-L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4855-L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4855-L4920) · [Before (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5727)

```diff
-         Vh.forEach(((hh, bh) => {
+         return [new lv(Fm), bm]
+       },
+       yc = function(mm, xm, Qm) {
+         return -1 == mm.s ? Math.max(yc(mm.l, xm, Qm + 1), yc(mm.r, xm, Qm + 1)) : xm[mm.s] = Qm
+       },
+       ec = function(mm) {
+         for (var xm = mm.length; xm && !mm[--xm];);
+         for (var Qm = new Mv(++xm), am = 0, Xm = mm[0], Om = 1, nm = function(mm) {
+             Qm[am++] = mm
+           }, gm = 1; xm >= gm; ++gm)
+           if (mm[gm] == Xm && gm != xm) ++Om;
+           else {
+             if (!Xm && Om > 2) {
+               for (; Om > 138; Om -= 138) nm(32754);
+               Om > 2 && (nm(Om > 10 ? Om - 11 << 5 | 28690 : Om - 3 << 5 | 12305), Om = 0)
+             } else if (Om > 3) {
+ ... (50 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5749-L5888` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4923-L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4923-L4926) · [Before (L5749-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5749-L5888)

```diff
-         return void 0 === kh && (kh = this._matrixValueCache[hh] = new Float32Array(16)), kh.set(Vh), this._valueCache[hh] = xh, !0
-       }
-       _cacheFloat2(hh, bh, Bh) {
-         let xh = this._valueCache[hh];
-         if (!xh || 2 !== xh.length) return xh = [bh, Bh], this._valueCache[hh] = xh, !0;
-         let Vh = !1;
-         return xh[0] !== bh && (xh[0] = bh, Vh = !0), xh[1] !== Bh && (xh[1] = Bh, Vh = !0), Vh
-       }
-       _cacheFloat3(hh, bh, Bh, xh) {
-         let Vh = this._valueCache[hh];
-         if (!Vh || 3 !== Vh.length) return Vh = [bh, Bh, xh], this._valueCache[hh] = Vh, !0;
-         let kh = !1;
-         return Vh[0] !== bh && (Vh[0] = bh, kh = !0), Vh[1] !== Bh && (Vh[1] = Bh, kh = !0), Vh[2] !== xh && (Vh[2] = xh, kh = !0), kh
-       }
-       _cacheFloat4(hh, bh, Bh, xh, Vh) {
-         let kh = this._valueCache[hh];
- ... (124 more removed lines; see GitHub link above)
+         return mm
+       }()),
+       Pc = function(mm, xm, Qm) {
+         for (; Qm; ++xm) mm[xm] = Qm, Qm >>>= 8
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5890-L5893` → after: `L4928-L4934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4928-L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4928-L4934) · [Before (L5890-L5893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5890-L5893)

```diff
- 
-     function vh(hh) {
-       let bh = kh.get(hh);
-       if (!bh) {
+     const tc = !!aQ || !!QQ,
+       Jc = new WeakMap,
+       Ac = "text/plain";
+     let Zc = 0,
+       kc = !1;
+     const oc = (mm, xm) => {
+         const [Qm, am] = mm.split("#"), [Xm, Om] = Qm.split("?");
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5895-L5965` → after: `L4936-L5062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4936-L5062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L4936-L5062) · [Before (L5895-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5895-L5965)

```diff
-         bh = {
-           _webGLVersion: hh.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: hh,
-           parallelShaderCompile: hh.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, kh.set(hh, bh)
-       }
-       return bh
-     }
- 
-     function Zh(hh) {
-       kh.delete(hh)
-     }
- 
-     function Rh(hh, bh, Bh, xh, Vh, kh) {
-       const Oh = vh(xh);
- ... (55 more removed lines; see GitHub link above)
+         const nm = Om.split("&").filter((mm => mm.split("=")[0] !== xm)).join("&");
+         return `${Xm}${nm?`?${nm}`:""}${am?`#${am}`:""}`
+       },
+       Sc = function(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const [Xm, Om] = mm.split("?"), nm = PX({}, xm), gm = null !== (am = null == Om ? void 0 : Om.split("&").map((mm => {
+           var xm;
+           const [am, Xm] = mm.split("="), Om = Qm && null !== (xm = nm[am]) && void 0 !== xm ? xm : Xm;
+           return delete nm[am], `${am}=${Om}`
+         }))) && void 0 !== am ? am : [], Ym = function(mm) {
+           let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Xm = [];
+           return pn(mm, (function(mm, am) {
+             kQ(mm) || kQ(am) || "undefined" === am || (xm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Qm = encodeURIComponent(am), Xm[Xm.length] = Qm + "=" + xm)
+           })), Xm.join(am)
+ ... (111 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5967-L6026` → after: `L5064-L5073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5064-L5073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5064-L5073) · [Before (L5967-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L5967-L6026)

```diff
-       }
-       xh.deleteShader(Vh), xh.deleteShader(kh), hh.vertexShader = void 0, hh.fragmentShader = void 0, hh.onCompiled && (hh.onCompiled(), hh.onCompiled = void 0)
-     }
- 
-     function th(hh, bh, Bh, xh, Vh, kh, Oh, Zh, oh) {
-       let Wh = arguments.length > 10 ? arguments[10] : void 0,
-         Th = arguments.length > 11 ? arguments[11] : void 0,
-         Hh = arguments.length > 12 ? arguments[12] : void 0;
-       const th = vh(hh.context);
-       Th || (Th = th.createRawShaderProgramInjection ?? Rh), Hh || (Hh = th.createShaderProgramInjection ?? nh);
-       const fh = hh;
-       fh.program = xh ? Th(fh, bh, Bh, fh.context, oh) : Hh(fh, bh, Bh, Zh, fh.context, oh), fh.program.__SPECTOR_rebuildProgram = Oh, Wh()
-     }
- 
-     function fh(hh, bh, Bh, xh, kh, Oh) {
-       return Xh((0, Vh.f)(hh, Bh, xh), bh, kh, Oh)
- ... (44 more removed lines; see GitHub link above)
+         if (Qm === Pv.Base64) {
+           const mm = function(mm) {
+               return mm ? btoa(encodeURIComponent(mm).replace(/%([0-9A-F]{2})/g, ((mm, xm) => String.fromCharCode(parseInt(xm, 16))))) : mm
+             }(BY(xm)),
+             Qm = (mm => "data=" + encodeURIComponent("string" == typeof mm ? mm : BY(mm)))(mm);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: Qm,
+             estimatedSize: new Blob([Qm]).size
+           }
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6028-L6029` → after: `L5075-L5396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5075-L5396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5075-L5396) · [Before (L6028-L6029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6028-L6029)

```diff
-         return hh
-       }
+         const am = BY(xm);
+         return {
+           contentType: "application/json",
+           body: am,
+           estimatedSize: new Blob([am]).size
+         }
+       },
+       rc = mm => {
+         const xm = () => "sendBeacon" === mm.transport ? {
+           url: Sc(mm.url, {
+             compression: Pv.Base64
+           }),
+           encodedBody: Tc(PX(PX({}, mm), {}, {
+             compression: Pv.Base64,
+             _encodedBody: void 0
+           }))
+ ... (306 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6031-L6034` → after: `L5398-L5413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5398-L5413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5398-L5413) · [Before (L6031-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6031-L6034)

```diff
-     const nh = /(flat\s)?\s*varying\s*.*/;
-     class oh {
-       constructor() {
-         this.shaderLanguage = 0
+     var lc = class {
+       constructor(mm, xm) {
+         this._isPaused = !0, this._queue = [], this._flushTimeoutMs = zQ((null == xm ? void 0 : xm.flush_interval_ms) || 3e3, 250, 5e3, In.createLogger("flush interval"), 3e3), this._sendRequest = mm
+       }
+       enqueue(mm) {
+         this._queue.push(mm), this._flushTimeout || this._setFlushTimeout()
+       }
+       unload() {
+         this._clearFlushTimeout();
+         const mm = this._queue.length > 0 ? this._formatQueue() : {},
+           xm = Object.values(mm);
+         [...xm.filter((mm => 0 === mm.url.indexOf("/e"))), ...xm.filter((mm => 0 !== mm.url.indexOf("/e")))].map((mm => {
+           this._sendRequestSafely(PX(PX({}, mm), {}, {
+             callback: void 0
+           }), "sendBeacon")
+         }))
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6036-L6037` → after: `L5415-L5416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5415-L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5415-L5416) · [Before (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6036-L6037)

```diff
-       attributeProcessor(hh) {
-         return hh.replace("attribute", "in")
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6039-L6040` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5418-L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5418-L5421) · [Before (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6039-L6040)

```diff
-       varyingCheck(hh, bh) {
-         return nh.test(hh)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6042-L6043` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5423-L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5423-L5427) · [Before (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6042-L6043)

```diff
-       varyingProcessor(hh, bh) {
-         return hh.replace("varying", bh ? "in" : "out")
+       _flush() {
+         if (this._queue.length > 0) {
+           const mm = this._formatQueue();
+           for (const xm in mm) this._sendRequestSafely(mm[xm])
+         }
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6045-L6054` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5429-L5433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5429-L5433) · [Before (L6045-L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6045-L6054)

```diff
-       postProcessor(hh, bh, Bh) {
-         const xh = -1 !== hh.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (hh = (hh = hh.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Bh) {
-           const Bh = -1 !== hh.search(/layout *\(location *= *0\) *out/g),
-             Vh = -1 !== bh.indexOf("#define DUAL_SOURCE_BLENDING"),
-             kh = Vh ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           Vh && (hh = "#extension GL_EXT_blend_func_extended : require\n" + hh), hh = (hh = (hh = (hh = (hh = (hh = (hh = hh.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           bh.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (hh = "invariant gl_Position;\n" + hh);
-           if (-1 !== bh.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + hh
+       _sendRequestSafely(mm, xm) {
+         try {
+           this._sendRequest(mm, xm)
+         } catch (mm) {
+           In.error(mm)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6058-L6091` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5436-L5437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5436-L5437) · [Before (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6058-L6091)

```diff
-     }
-     var Wh = Bh(43828),
-       Th = Bh(43839),
-       Hh = Bh(43844),
-       th = Bh(43736),
-       fh = Bh(43785),
-       Xh = Bh(43767),
-       Kh = Bh(43853),
-       mh = Bh(43819);
-     class wh {}
-     class lh extends kh.e {
-       get name() {
-         return this._name
-       }
-       set name(hh) {
-         this._name = hh
- ... (18 more removed lines; see GitHub link above)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6093-L6094` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5439-L5458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5439-L5458) · [Before (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       _formatQueue() {
+         const mm = {},
+           xm = {};
+         pn(this._queue, (Qm => {
+           var am;
+           const Xm = Qm,
+             Om = ((Xm ? Xm.batchKey : null) || Xm.url) + (Xm.batchGroup ? `:${Xm.batchGroup}` : "");
+           kQ(mm[Om]) && (mm[Om] = PX(PX({}, Xm), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), xm[Om] = []), null === (am = mm[Om].data) || void 0 === am || am.push(Xm.data), Xm.callback && xm[Om].push(Xm.callback)
+         }));
+         for (const Qm in xm) {
+           const am = xm[Qm];
+           am.length && (mm[Qm].callback = mm => {
+ ... (4 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6096-L6128` → after: `L5460-L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5460-L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5460-L5493) · [Before (L6096-L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6096-L6128)

```diff
-       constructor(hh, bh, Bh, xh) {
-         if (Bh = Bh || {}, super(bh ?? Bh.antialias, Bh, xh), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let kh;
-         if (hh.getContext) {
-           if (kh = hh, void 0 === Bh.preserveDrawingBuffer && (Bh.preserveDrawingBuffer = !1), void 0 === Bh.xrCompatible && (Bh.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const hh = navigator.userAgent;
-             for (const bh of lh.ExceptionList) {
-               const xh = bh.key,
-                 Vh = bh.targets;
-               if (new RegExp(xh).test(hh)) {
-                 if (bh.capture && bh.captureConstraint) {
-                   const Bh = bh.capture,
-                     xh = bh.captureConstraint,
-                     Vh = new RegExp(Bh).exec(hh);
-                   if (Vh && Vh.length > 0) {
- ... (17 more removed lines; see GitHub link above)
+     };
+     const Mc = ["retriesPerformedSoFar"];
+     var ic = class {
+         constructor(mm) {
+           this._instance = mm, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!kQ(Cx) && "onLine" in Cx.navigator) {
+             if (this._areWeOnline = Cx.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, Rn(Cx, "online", this._onlineListener), Rn(Cx, "offline", this._offlineListener)
+           }
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6130-L6147` → after: `L5495-L5535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5495-L5535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5495-L5535) · [Before (L6130-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6130-L6147)

```diff
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, Vh.z)(this._gl)
-             } : (this._onContextLost = hh => {
-               hh.preventDefault(), this._contextWasLost = !0, (0, Vh.z)(this._gl), vh.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, kh.addEventListener("webglcontextrestored", this._onContextRestored, !1), Bh.powerPreference = Bh.powerPreference || "high-performance"), kh.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Bh.xrCompatible = !1), !Bh.disableWebG … [truncated]
-             this._gl = kh.getContext("webgl2", Bh) || kh.getContext("experimental-webgl2", Bh), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (nh) {}
-           if (!this._gl) {
-             if (!kh) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = kh.getContext("webgl", Bh) || kh.getContext("experimental-webgl", Bh)
-             } catch (nh) {
-               throw new Error("WebGL not supported", {
- ... (2 more removed lines; see GitHub link above)
+             null === (Xm = am.callback) || void 0 === Xm || Xm.call(am, mm)
+           }))
+         }
+         _enqueue(mm, xm) {
+           const Qm = mm.retriesPerformedSoFar || 0;
+           mm.retriesPerformedSoFar = Qm + 1;
+           const am = Math.max(function(mm) {
+               const xm = 3e3 * Math.pow(2, mm),
+                 Qm = xm / 2,
+                 am = Math.min(18e5, xm),
+                 Xm = (Math.random() - .5) * (am - Qm);
+               return Math.ceil(am + Xm)
+             }(Qm), null != xm ? xm : 0),
+             Xm = Date.now() + am;
+           this._queue.push({
+             retryAt: Xm,
+ ... (25 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6150-L6172` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5545) · [Before (L6150-L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6150-L6172)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = hh, kh = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const bh = this._gl.getContextAttributes();
-           bh && (Bh.stencil = bh.stencil)
-         }
-         this._sharedInit(kh), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Bh.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Bh.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let Vh = 0; Vh < this._caps.maxVertexAttribs; Vh++) this._currentBufferPointers[Vh] = new wh;
-         this._shaderProcessor = this.webGLVersion > 1 ? new oh : new Rh;
-         const Oh = `Babylon.js v${lh.Version}`;
-         vh.c.Log(Oh + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Oh);
-         const Zh = (0, Vh.B)(this._gl);
-         Zh.validateShaderPrograms = this.validateShaderPrograms, Zh.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
-       _clearEmptyResources() {
-         this._dummyFramebuffer = null, super._clearEmptyResources()
- ... (7 more removed lines; see GitHub link above)
+           this._queue = []
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6174-L6249` → after: `L5547-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5547-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5547-L5558) · [Before (L6174-L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+       },
+       Wc = class {
+         constructor(mm) {
+           this._instance = mm, this._updateScrollData = () => {
+             var mm, xm, Qm, am;
+             this._context || (this._context = {});
+             const Xm = this.scrollElement(),
+               Om = this.scrollY(),
+               nm = Xm ? Math.max(0, Xm.scrollHeight - Xm.clientHeight) : 0,
+               gm = Om + ((null == Xm ? void 0 : Xm.clientHeight) || 0),
+               Ym = (null == Xm ? void 0 : Xm.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(Om), this._context.maxScrollY = Math.max(Om, null !== (mm = this._context.maxScrollY) && void 0 !== mm ? mm : 0), this._context.maxScrollHeight = Math.max(nm, null !== (xm = this._context.maxScrollHeight) && void 0 !== xm ? xm : 0 … [truncated]
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6252-L6255` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5561-L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5561-L5562) · [Before (L6252-L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const hh = this._gl.getExtension("WEBGL_depth_texture");
-           null != hh && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = hh.UNSIGNED_INT_24_8_WEBGL)
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6257-L6261` → after: `L5564-L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5564-L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5564-L5565) · [Before (L6257-L6261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const hh = this._gl.getExtension("OES_vertex_array_object");
-           null != hh && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = hh.createVertexArrayOES.bind(hh), this._gl.bindVertexArray = hh.bindVertexArrayOES.bind(hh), this._gl.deleteVertexArray = hh.deleteVertexArrayOES.bind(hh))
+         getContext() {
+           return this._context
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6263-L6266` → after: `L5567-L5588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5567-L5588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5567-L5588) · [Before (L6263-L6266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const hh = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != hh ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = hh.drawArraysInstancedANGLE.bind(hh), this._gl.drawElementsInstanced = hh.drawElementsInstancedANGLE.bind(hh), this._gl.vertexAttribDivisor = hh.vertexAttribDivisorANGLE.bind(hh)) : this._caps … [truncated]
+         resetContext() {
+           const mm = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), mm
+         }
+         startMeasuringScrollPosition() {
+           Rn(Cx, "scroll", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "scrollend", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "resize", this._updateScrollData)
+         }
+         scrollElement() {
+           var mm;
+           if (!this._scrollRoot) return null == Cx || null === (mm = Cx.document) || void 0 === mm ? void 0 : mm.documentElement;
+           {
+             const mm = tQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
+ ... (6 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6268-L6274` → after: `L5590-L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5590-L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5590-L5595) · [Before (L6268-L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const hh = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             bh = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (hh && bh && (this._caps.highPrecisionShaderSupported = 0 !== hh.precision && 0 !== bh.precision, this._caps.shaderFloatPrecision = Math.min(hh.precision, bh.precision)), !this._shouldUseHighPrecisionShader) {
-             const hh = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               bh = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             hh && bh && (this._caps.shaderFloatPrecision = Math.min(hh.precision, bh.precision))
+         _scrollPosition(mm) {
+           var xm, Qm;
+           const am = "y" === mm ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const mm = this.scrollElement();
+             return mm && mm[am] || 0
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6276` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5597) · [Before (L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return Cx ? "y" === mm ? Cx.scrollY || Cx.pageYOffset || (null === (xm = Cx.document) || void 0 === xm || null === (xm = xm.documentElement) || void 0 === xm ? void 0 : xm.scrollTop) || 0 : Cx.scrollX || Cx.pageXOffset || (null === (Qm = Cx.document) || void 0 === Qm || … [truncated]
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6278-L6294` → after: `L5599-L5617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5599-L5617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5599-L5617) · [Before (L6278-L6294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6278-L6294)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const hh = this._gl.getExtension("EXT_blend_minmax");
-           null != hh && (this._caps.blendMinMax = !0, this._gl.MAX = hh.MAX_EXT, this._gl.MIN = hh.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const hh = this._gl.getExtension("EXT_sRGB");
-             null != hh && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: hh.SRGB_EXT,
-               SRGB8: hh.SRGB_ALPHA_EXT,
- ... (1 more removed lines; see GitHub link above)
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const jc = mm => av(null == mm ? void 0 : mm.config.mask_personal_data_properties, null == mm ? void 0 : mm.config.custom_personal_data_properties, null == mm ? void 0 : mm.config.disable_capture_url_hashes);
+     var qc = class {
+         constructor(mm, xm, Qm, am) {
+           this._onSessionIdCallback = mm => {
+             const xm = this._getStored();
+             if (xm && xm.sessionId === mm) return;
+             const Qm = {
+               sessionId: mm,
+               props: this._sessionSourceParamGenerator(this._instance)
+ ... (3 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6296-L6355` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5619) · [Before (L6296-L6355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6296-L6355)

```diff
-           }
-           if (this._creationOptions) {
-             const hh = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== hh && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && hh)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let Bh = 0; Bh < this._maxSimultaneousTextures; Bh++) this._nextFreeTextureSlots.push(Bh);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
- ... (44 more removed lines; see GitHub link above)
+           }, this._instance = mm, this._sessionIdManager = xm, this._persistence = Qm, this._sessionSourceParamGenerator = am || jc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6357-L6381` → after: `L5621-L5647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5621-L5647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5621-L5647) · [Before (L6357-L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6357-L6381)

```diff
-       }
-       extractDriverInfo() {
-         const hh = this.getGlInfo();
-         return hh && hh.renderer ? hh.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const kh = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = kh;
- ... (9 more removed lines; see GitHub link above)
+         _getStored() {
+           return this._persistence.props[tx]
+         }
+         getSetOnceProps() {
+           var mm;
+           const xm = null === (mm = this._getStored()) || void 0 === mm ? void 0 : mm.props;
+           return xm ? "r" in xm ? Xv(xm, this._instance.config.disable_capture_url_hashes) : {
+             $referring_domain: xm.referringDomain,
+             $pathname: xm.initialPathName,
+             utm_source: xm.utm_source,
+             utm_campaign: xm.utm_campaign,
+             utm_medium: xm.utm_medium,
+             utm_content: xm.utm_content,
+             utm_term: xm.utm_term
+           } : {}
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6385-L6391` → after: `L5650-L5652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5650-L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5650-L5652) · [Before (L6385-L6391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6385-L6391)

```diff
-         Bh && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Oh |= this._gl.DEPTH_BUFFER_BIT), xh && (this._gl.clearStencil(Vh), Oh |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Oh)
-       }
-       _clearColorAttachment(hh, bh, Bh, xh) {
-         if ((0, Kh.h)(Bh)) {
-           const Bh = (0, Kh.l)(xh),
-             Vh = Bh ? lh._TempClearColorUint32 : lh._TempClearColorInt32;
-           return Vh[0] = bh.r, Vh[1] = bh.g, Vh[2] = bh.b, Vh[3] = bh.a, void(Bh ? this._gl.clearBufferuiv(this._gl.COLOR, hh, Vh) : this._gl.clearBufferiv(this._gl.COLOR, hh, Vh))
+         emit(mm, xm) {
+           for (const Qm of this._events[mm] || []) Qm(xm);
+           for (const Qm of this._events["*"] || []) Qm(mm, xm)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6393-L6454` → after: `L5654-L5662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5654-L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5654-L5662) · [Before (L6393-L6454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6393-L6454)

```diff
-         lh._TempClearColorFloat32[0] = bh.r, lh._TempClearColorFloat32[1] = bh.g, lh._TempClearColorFloat32[2] = bh.b, lh._TempClearColorFloat32[3] = bh.a, this._gl.clearBufferfv(this._gl.COLOR, hh, lh._TempClearColorFloat32)
-       }
-       _viewport(hh, bh, Bh, xh) {
-         hh === this._viewportCached.x && bh === this._viewportCached.y && Bh === this._viewportCached.z && xh === this._viewportCached.w || (this._viewportCached.x = hh, this._viewportCached.y = bh, this._viewportCached.z = Bh, this._viewportCached.w = xh, this._gl.viewport(hh, b … [truncated]
-       }
-       endFrame() {
-         super.endFrame(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Bh = arguments.length > 2 ? arguments[2] : void 0,
-           xh = arguments.length > 3 ? arguments[3] : void 0,
-           Vh = arguments.length > 4 ? arguments[4] : void 0,
- ... (46 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const Lc = En("[SessionId]"),
+       Cc = 864e5;
+     var Rc = class {
+       on(mm, xm) {
+         return this._eventEmitter.on(mm, xm)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6456-L6457` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5664-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5664-L5704) · [Before (L6456-L6457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6456-L6457)

```diff
-       generateMipMapsFramebuffer(hh) {
-         hh.isMulti || !hh.texture?.generateMipMaps || hh.isCube || this.generateMipmaps(hh.texture)
+       constructor(mm, xm, Qm) {
+         var am;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zc, this._sessionHasBeenIdleTooLong = (mm, xm) => !(!sQ(mm) || ! … [truncated]
+         if ("always" === mm.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = mm.config, this._persistence = mm.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = xm || ng, this._w … [truncated]
+         const Xm = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * zQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Lc.createLogger("session_idle_timeout_seconds"), 1800), mm.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Xm + "_window_id", this._primary_window_exists_storage_key = "ph_" + Xm + "_primary_window_exists", this._canUseSessionStorage()) {
+           const mm = Tg._parse(this._window_id_storage_key),
+             xm = Tg._parse(this._primary_window_exists_storage_key);
+           mm && !xm ? this._windowId = mm : Tg._remove(this._window_id_storage_key), Tg._set(this._primary_window_exists_storage_key, !0)
+         }(null === (am = this._config.bootstrap) || void 0 === am ? void 0 : am.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6459-L6464` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5706-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5706-L5709) · [Before (L6459-L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6459-L6464)

```diff
-       resolveFramebuffer(hh) {
-         const bh = hh,
-           Bh = this._gl;
-         if (!bh._MSAAFramebuffer || bh.isMulti) return;
-         let xh = bh.resolveMSAAColors ? Bh.COLOR_BUFFER_BIT : 0;
-         xh |= bh._generateDepthBuffer && bh.resolveMSAADepth ? Bh.DEPTH_BUFFER_BIT : 0, xh |= bh._generateStencilBuffer && bh.resolveMSAAStencil ? Bh.STENCIL_BUFFER_BIT : 0, Bh.bindFramebuffer(Bh.READ_FRAMEBUFFER, bh._MSAAFramebuffer), Bh.bindFramebuffer(Bh.DRAW_FRAMEBUFFER, bh._ … [truncated]
+       _useCrossTabRefreshHardening() {
+         var mm;
+         const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
+         return sQ(xm) && xm > 0
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6466-L6467` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5711-L5712) · [Before (L6466-L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6466-L6467)

```diff
-       flushFramebuffer() {
-         this._gl.flush()
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Hm) : (this._persistence.flush(), this._persistence.load())
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6469-L6470` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5714-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5714-L5721) · [Before (L6469-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6469-L6470)

```diff
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
+       _flushPendingActivityTimestamp() {
+         var mm;
+         if (TQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, xm, Qm] = this._getSessionId();
+         xm === this._sessionId && Qm === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [Hm]: [this._sessionActivityTimestamp, null !== (mm = this._sessionId) && void 0 !== mm ? mm : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6472-L6473` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5723-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5723-L5725) · [Before (L6472-L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6472-L6473)

```diff
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
+       _freshestActivityTimestamp() {
+         const [mm] = this._getSessionId(), xm = sQ(mm) ? mm : 0, Qm = sQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(xm, Qm)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6475-L6476` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5727-L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5727-L5728) · [Before (L6475-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6475-L6476)

```diff
-       createVertexBuffer(hh, bh, Bh) {
-         return this._createVertexBuffer(hh, this._gl.STATIC_DRAW)
+       _isSessionIdleAfterCrossTabRefresh(mm) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(mm, this._freshestActivityTimestamp())
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6478-L6482` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5730-L5732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5730-L5732) · [Before (L6478-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6478-L6482)

```diff
-       _createVertexBuffer(hh, bh) {
-         const Bh = this._gl.createBuffer();
-         if (!Bh) throw new Error("Unable to create vertex buffer");
-         const xh = new Wh.b(Bh);
-         return this.bindArrayBuffer(xh), "number" !== typeof hh ? hh instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(hh), bh), xh.capacity = 4 * hh.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, hh, bh), xh.capacity = hh.byteLength) : (this. … [truncated]
+       _getSessionId() {
+         const mm = this._persistence.props[Hm];
+         return tQ(mm) && 2 === mm.length && mm.push(mm[0]), mm || [0, null, 0]
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6484-L6485` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5734-L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5734-L5735) · [Before (L6484-L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6484-L6485)

```diff
-       createDynamicVertexBuffer(hh, bh) {
-         return this._createVertexBuffer(hh, this._gl.DYNAMIC_DRAW)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6487-L6488` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5737-L5768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5737-L5768) · [Before (L6487-L6488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6487-L6488)

```diff
-       _resetIndexBufferBinding() {
-         this.bindIndexBuffer(null), this._cachedIndexBuffer = null
+       setBootstrapSessionId(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = function(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const Qm = (mm => {
+               const xm = mm.replace(/-/g, "");
+               if (32 !== xm.length) throw new Error("Not a valid UUID");
+               if ("7" !== xm[12]) throw new Error("Not a UUIDv7");
+               return parseInt(xm.substring(0, 12), 16)
+             })(mm);
+             return Qm > xm + 6e4 ? void Lc.error("Bootstrap sessionID cannot be in the future") : Qm
+           } catch (mm) {
+             return void Lc.error("Invalid sessionID in bootstrap", mm)
+           }
+         }(mm);
+ ... (16 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6490-L6496` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5770-L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5770-L5839) · [Before (L6490-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6490-L6496)

```diff
-       createIndexBuffer(hh, bh, Bh) {
-         const xh = this._gl.createBuffer(),
-           Vh = new Wh.b(xh);
-         if (!xh) throw new Error("Unable to create index buffer");
-         this.bindIndexBuffer(Vh);
-         const kh = this._normalizeIndexData(hh);
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, kh, bh ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), Vh.references = 1, Vh.is32Bits = 4 === kh.BYTES_PER_ELEMENT, Vh
+       checkAndGetSessionAndWindowId() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const am = xm || (new Date).getTime(),
+           Xm = this._sessionId;
+         if (Qm) this._lastCookieSyncTimestamp = am;
+         else if (TQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > am || am - this._lastCookieSyncTimestamp >= 1e3) {
+           var Om, nm;
+           null === (Om = (nm = this._persistence).syncCookieProperties) || void 0 === Om || Om.call(nm), this._lastCookieSyncTimestamp = am
+         }
+         let [, gm, Ym] = this._getSessionId();
+         const cm = !kQ(Xm) && gm !== Xm,
+           Km = this._freshestActivityTimestamp();
+         let ym = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6498-L6546` → after: `L5841-L5860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5841-L5860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5841-L5860) · [Before (L6498-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6498-L6546)

```diff
-       _normalizeIndexData(hh) {
-         if (2 === hh.BYTES_PER_ELEMENT) return hh;
-         if (this._caps.uintIndices) {
-           if (hh instanceof Uint32Array) return hh;
-           for (let bh = 0; bh < hh.length; bh++)
-             if (hh[bh] >= 65535) return new Uint32Array(hh);
-           return new Uint16Array(hh)
-         }
-         return new Uint16Array(hh)
-       }
-       bindArrayBuffer(hh) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(hh, this._gl.ARRAY_BUFFER)
-       }
-       bindUniformBlock(hh, bh, Bh) {
-         const xh = hh.program,
-           Vh = this._gl.getUniformBlockIndex(xh, bh);
- ... (33 more removed lines; see GitHub link above)
+     };
+     const Hc = function(mm, xm) {
+       if (!mm) return !1;
+       const Qm = mm.userAgent;
+       if (Qm && qQ(Qm, xm)) return !0;
+       try {
+         const Qm = null == mm ? void 0 : mm.userAgentData;
+         if ((null == Qm ? void 0 : Qm.brands) && Qm.brands.some((mm => qQ(null == mm ? void 0 : mm.brand, xm)))) return !0
+       } catch (mm) {}
+       return !!mm.webdriver
+     };
+ 
+     function mK() {
+       return (mK = iQ((function*() {
+         const mm = null == Hx ? void 0 : Hx.userAgentData;
+         if (null == mm ? void 0 : mm.getHighEntropyValues) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6548-L6566` → after: `L5862-L5879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5862-L5879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5862-L5879) · [Before (L6548-L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(hh, bh, Bh, xh) {
-         const Vh = this._gl.createVertexArray();
-         if (!Vh) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Vh), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(hh, Bh, xh), this.bindIndexBuffer(bh), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Vh
-       }
-       bindVertexArrayObject(hh, bh) {
-         this._cachedVertexArrayObject !== hh && (this._cachedVertexArrayObject = hh, this._gl.bindVertexArray(hh), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != bh && bh.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(hh, bh, Bh, xh, Vh) {
-         if (this._cachedVertexBuffers !== hh || this._cachedEffectForVertexBuffers !== Vh) {
-           this._cachedVertexBuffers = hh, this._cachedEffectForVertexBuffers = Vh;
-           const bh = Vh.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let kh = 0;
-           for (let Oh = 0; Oh < bh; Oh++)
- ... (3 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
+     }
+ 
+     function xK(mm, xm) {
+       let Qm = `$survey_${xm}/${mm.id}`;
+       return mm.current_iteration && mm.current_iteration > 0 && (Qm = `$survey_${xm}/${mm.id}/${mm.current_iteration}`), Qm
+     }
+ 
+     function QK(mm) {
+       var xm;
+       return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
+     }
+     const aK = (mm, xm) => {
+         if (!(mm => {
+             try {
+               new RegExp(mm)
+ ... (2 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6569-L6572` → after: `L5888-L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5888-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5888-L5930) · [Before (L6569-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6569-L6572)

```diff
-         this._bindIndexBufferWithCache(bh)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       },
+       XK = mm => mm.toLowerCase(),
+       OK = {
+         exact: (mm, xm) => xm.some((xm => mm.some((mm => xm === mm)))),
+         is_not: (mm, xm) => xm.every((xm => mm.every((mm => xm !== mm)))),
+         regex: (mm, xm) => xm.some((xm => mm.some((mm => aK(xm, mm))))),
+         not_regex: (mm, xm) => xm.every((xm => mm.every((mm => !aK(xm, mm))))),
+         icontains: (mm, xm) => xm.map(XK).some((xm => mm.map(XK).some((mm => xm.includes(mm))))),
+         not_icontains: (mm, xm) => xm.map(XK).every((xm => mm.map(XK).every((mm => !xm.includes(mm))))),
+         gt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm > parseFloat(mm)))
+         })),
+         lt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm < parseFloat(mm)))
+ ... (27 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6574-L6575` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5932-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5932-L5934) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6574-L6575)

```diff
-       bindBuffers(hh, bh, Bh, xh) {
-         this._cachedVertexBuffers === hh && this._cachedEffectForVertexBuffers === Bh || (this._cachedVertexBuffers = hh, this._cachedEffectForVertexBuffers = Bh, this._bindVertexBuffersAttributes(hh, Bh, xh)), this._bindIndexBufferWithCache(bh)
+       get apiHost() {
+         const mm = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === mm ? "https://us.i.posthog.com" : mm
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6577-L6585` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5936-L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5936-L5938) · [Before (L6577-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6577-L6585)

```diff
-       unbindInstanceAttributes() {
-         let hh;
-         for (let bh = 0, Bh = this._currentInstanceLocations.length; bh < Bh; bh++) {
-           const Bh = this._currentInstanceBuffers[bh];
-           hh != Bh && Bh.references && (hh = Bh, this.bindArrayBuffer(Bh));
-           const xh = this._currentInstanceLocations[bh];
-           this._gl.vertexAttribDivisor(xh, 0)
-         }
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       get flagsApiHost() {
+         const mm = this.instance.config.flags_api_host;
+         return mm ? mm.trim().replace(/\/$/, "") : this.apiHost
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6587-L6588` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5940-L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5940-L5943) · [Before (L6587-L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6587-L6588)

```diff
-       releaseVertexArrayObject(hh) {
-         this._gl.deleteVertexArray(hh)
+       get uiHost() {
+         var mm;
+         let xm = null === (mm = this.instance.config.ui_host) || void 0 === mm ? void 0 : mm.replace(/\/$/, "");
+         return xm || (xm = this.apiHost.replace(`.${vK}`, ".posthog.com")), "https://app.posthog.com" === xm ? "https://us.posthog.com" : xm
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6590-L6591` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5945-L5946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5945-L5946) · [Before (L6590-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6590-L6591)

```diff
-       _releaseBuffer(hh) {
-         return hh.references--, 0 === hh.references && (this._deleteBuffer(hh), !0)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : YK), this._regionCache[this.apiHost]
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6593-L6594` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5948-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5948-L5951) · [Before (L6593-L6594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6593-L6594)

```diff
-       _deleteBuffer(hh) {
-         this._gl.deleteBuffer(hh.underlyingResource)
+       _staticAssetHostOverride(mm) {
+         if (!cK.test(mm)) return;
+         const xm = this.instance.config.asset_host;
+         return "string" == typeof xm && xm.trim().replace(/\/$/, "") || void 0
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6596-L6602` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5953-L5955) · [Before (L6596-L6602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6596-L6602)

```diff
-       updateAndBindInstancesBuffer(hh, bh, Bh) {
-         if (this.bindArrayBuffer(hh), bh && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, bh), void 0 !== Bh[0].index) this.bindInstancesBuffer(hh, Bh, !0);
-         else
-           for (let xh = 0; xh < 4; xh++) {
-             const bh = Bh[xh];
-             this._vertexAttribArraysEnabled[bh] || (this._gl.enableVertexAttribArray(bh), this._vertexAttribArraysEnabled[bh] = !0), this._vertexAttribPointer(hh, bh, 4, this._gl.FLOAT, !1, 64, 16 * xh), this._gl.vertexAttribDivisor(bh, 1), this._currentInstanceLocations.push(bh) … [truncated]
-           }
+       _urlKey(mm) {
+         const xm = pY(mm);
+         return xm ? xm.protocol + "//" + xm.host + xm.pathname : void 0
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6604-L6610` → after: `L5957-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5957-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5957-L5975) · [Before (L6604-L6610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6604-L6610)

```diff
-       bindInstancesBuffer(hh, bh) {
-         let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(hh);
-         let xh = 0;
-         if (Bh)
-           for (let Vh = 0; Vh < bh.length; Vh++) {
-             xh += 4 * bh[Vh].attributeSize
+       _prepareEndpoint(mm, xm, Qm) {
+         if ("ui" === mm) return Qm;
+         let am = Qm;
+         const Xm = this.instance.config.rewriteRequestPath;
+         if (Xm) {
+           var Om;
+           const mm = (null === (Om = pY(Qm)) || void 0 === Om ? void 0 : Om.href) || Qm;
+           am = Xm(new URL(mm)).toString()
+         }
+         if (Xm && "api" === mm && KK.some((mm => 0 === xm.indexOf(mm)))) {
+           const mm = this._urlKey(am);
+           if (mm) {
+             const xm = this.apiHost;
+             let Qm = this._ingestionEndpoints;
+             (null == Qm ? void 0 : Qm.apiHost) === xm && Qm.rewriteRequestPath === Xm || (Qm = {
+               apiHost: xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6718-L6720` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5980-L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L5980-L5999) · [Before (L6718-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6718-L6720)

```diff
-       createPipelineContext(hh) {
-         if (this._gl) {
-           (0, Vh.B)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       isIngestionEndpoint(mm) {
+         const xm = this._ingestionEndpoints,
+           Qm = this._urlKey(mm);
+         return (null == xm ? void 0 : xm.apiHost) === this.apiHost && xm.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Qm && xm.urls.has(Qm)
+       }
+       endpointFor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (xm && (xm = "/" === xm[0] ? xm : `/${xm}`), "ui" === mm) return this._prepareEndpoint(mm, xm, this.uiHost + xm);
+         if ("flags" === mm) return this._prepareEndpoint(mm, xm, this.flagsApiHost + xm);
+         if ("assets" === mm) {
+           const Qm = this._staticAssetHostOverride(xm);
+           if (Qm) return this._prepareEndpoint(mm, xm, `${Qm}${xm}`)
+         }
+         if (this.region === YK) return this._prepareEndpoint(mm, xm, this.apiHost + xm);
+         const Qm = vK + xm;
+         switch (mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6738-L6754` → after: `L6002-L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6002-L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6002-L6008) · [Before (L6738-L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6738-L6754)

```diff
-       _isRenderingStateCompiled(hh) {
-         return !this._isDisposed && (0, Vh.l)(hh, this._gl, this.validateShaderPrograms)
-       }
-       _executeWhenRenderingStateIsCompiled(hh, bh) {
-         (0, Vh.g)(hh, bh)
-       }
-       getUniforms(hh, bh) {
-         const Bh = new Array,
-           xh = hh;
-         for (let Vh = 0; Vh < bh.length; Vh++) Bh.push(this._gl.getUniformLocation(xh.program, bh[Vh]));
-         return Bh
-       }
-       getAttributes(hh, bh) {
-         const Bh = [],
-           xh = hh;
-         for (let kh = 0; kh < bh.length; kh++) try {
- ... (1 more removed lines; see GitHub link above)
+     };
+     const eK = En("[Surveys]"),
+       FK = mm => {
+         try {
+           const xm = (mm => ((mm, xm) => `seenSurvey_${function(mm){return mm.current_iteration&&mm.current_iteration>0?`${mm.id}_${mm.current_iteration}`:mm.id}(xm)}`)(0, mm))(mm);
+           if (localStorage.getItem(xm)) return;
+           localStorage.setItem(xm, "true")
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6756` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6010) · [Before (L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6756)

```diff
-           Bh.push(-1)
+           eK.error("Failed to persist survey seen state", mm)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6758-L6839` → after: `L6012-L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6012-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6012-L6026) · [Before (L6758-L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6758-L6839)

```diff
-         return Bh
-       }
-       enableEffect(hh) {
-         (hh = null !== hh && (0, Oh.c)(hh) ? hh.effect : hh) && hh !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(hh), this._currentEffect = hh, hh.onBind && hh.onBind(hh), hh._onBindObservable && hh._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(hh, bh) {
-         return !!hh && (this._gl.uniform1i(hh, bh), !0)
-       }
-       setInt2(hh, bh, Bh) {
-         return !!hh && (this._gl.uniform2i(hh, bh, Bh), !0)
-       }
-       setInt3(hh, bh, Bh, xh) {
-         return !!hh && (this._gl.uniform3i(hh, bh, Bh, xh), !0)
-       }
-       setInt4(hh, bh, Bh, xh, Vh) {
-         return !!hh && (this._gl.uniform4i(hh, bh, Bh, xh, Vh), !0)
- ... (66 more removed lines; see GitHub link above)
+       },
+       bK = [Av, kv, Zv],
+       VK = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: Gv
+       },
+       DK = En("[PostHog ExternalIntegrations]"),
+       uK = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
+       };
+     var PK = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6841-L6842` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6028-L6033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6028-L6033) · [Before (L6841-L6842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6841-L6842)

```diff
-       setFloat4(hh, bh, Bh, xh, Vh) {
-         return !!hh && (this._gl.uniform4f(hh, bh, Bh, xh, Vh), !0)
+       _loadScript(mm, xm) {
+         var Qm, am;
+         null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, mm, (mm => {
+           if (mm) return DK.error("failed to load script", mm);
+           xm()
+         }))
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6844-L6848` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6035-L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6035-L6042) · [Before (L6844-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6844-L6848)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const hh = this._colorWrite;
-           this._gl.colorMask(hh, hh, hh, hh)
+       startIfEnabledOrStop() {
+         var mm;
+         for (const [Xm, Om] of Object.entries(null !== (mm = this._instance.config.integrations) && void 0 !== mm ? mm : {})) {
+           var xm, Qm, am;
+           Om && !(null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.integrations) || void 0 === xm ? void 0 : xm[Xm]) && this._loadScript(uK[Xm], (() => {
+             var mm;
+             null === (mm = YQ.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.integrations) || void 0 === mm || null === (mm = mm[Xm]) || void 0 === mm || mm.start(this._instance)
+           })), !Om && (null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (Qm = Qm.integrations) || void 0 === Qm ? void 0 : Qm[Xm]) && (null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (am = am.integrations) || void 0 === am || null === (a … [truncated]
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6851-L6897` → after: `L6045-L6052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6045-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6045-L6052) · [Before (L6851-L6897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6851-L6897)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(hh) {
-         this.preventCacheWipeBetweenFrames && !hh || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), hh && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(hh, bh) {
-         const Bh = this._gl;
-         let xh = Bh.NEAREST,
-           Vh = Bh.NEAREST,
-           kh = !1;
-         switch (hh) {
-           case 11:
-             xh = Bh.LINEAR, Vh = bh ? Bh.LINEAR_MIPMAP_NEAREST : Bh.LINEAR;
-             break;
-           case 3:
- ... (31 more removed lines; see GitHub link above)
+     };
+     const tK = "autocapture",
+       JK = "featureFlags",
+       AK = "logs",
+       ZK = "surveys";
+     var kK = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6899-L6902` → after: `L6054-L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6054-L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6054-L6063) · [Before (L6899-L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6899-L6902)

```diff
-         return {
-           min: Vh,
-           mag: xh,
-           hasMipMaps: kh
+         initialize() {}
+         get(mm) {
+           const xm = this._instance.persistence;
+           if ("string" == typeof mm) return null == xm ? void 0 : xm.get_property(mm);
+           const Qm = {};
+           for (const am of mm) {
+             const mm = null == xm ? void 0 : xm.get_property(am);
+             kQ(mm) || (Qm[am] = mm)
+           }
+           return Qm
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6904-L6949` → after: `L6065-L6069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6065-L6069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6065-L6069) · [Before (L6904-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const hh = this._gl.createTexture();
-         if (!hh) throw new Error("Unable to create texture");
-         return hh
-       }
-       _createHardwareTexture() {
-         return new Hh.d(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(hh, bh) {
-         let Bh, xh, Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           kh = !1,
-           Oh = 0,
-           Zh = 3,
-           Rh = 5,
-           nh = !1,
- ... (30 more removed lines; see GitHub link above)
+         set(mm, xm) {
+           var Qm;
+           null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6951-L7088` → after: `L6071-L6073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6071-L6073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6071-L6073) · [Before (L6951-L7088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L6951-L7088)

```diff
-         return wh
-       }
-       _getUseSRGBBuffer(hh, bh) {
-         return hh && this._caps.supportSRGBBuffers && (this.webGLVersion > 1 || bh)
-       }
-       createTexture(hh, bh, Bh, xh) {
-         var Vh = this;
-         let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           Zh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           Rh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           nh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           oh = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           Wh = arguments.length > 11 ? arguments[11] : void 0,
-           Th = arguments.length > 12 ? arguments[12] : void 0,
- ... (122 more removed lines; see GitHub link above)
+         remove(mm) {
+           var xm;
+           null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister(mm)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7090-L7256` → after: `L6075-L6096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6075-L6096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6075-L6096) · [Before (L7090-L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7090-L7256)

```diff
-         if (hh.generateMipMaps) {
-           const kh = hh._hardwareTexture;
-           kh.memoryAllocated || (vh.texStorage2D(hh.isCube ? vh.TEXTURE_CUBE_MAP : vh.TEXTURE_2D, Math.floor(Math.log2(Math.max(Bh, xh))) + 1, bh, hh.width, hh.height), kh.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Zh, Oh, 0, 0, Bh, xh, bh, Vh)
-         } else this._gl.compressedTexImage2D(Zh, Oh, bh, Bh, xh, 0, Vh)
-       }
-       _uploadDataToTextureDirectly(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Vh = arguments.length > 4 ? arguments[4] : void 0,
-           kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const Oh = this._gl,
-           vh = this._getWebGLTextureType(hh.type),
-           Zh = this._getInternalFormat(hh.format),
-           Rh = void 0 === Vh ? this._getRGBABufferInternalSizedFormat(hh.type, hh.format, hh._useSRGBBuffer) : this._getInternalFormat(Vh, hh._useSRGBBuffer);
-         this._unpackFlipY(hh.invertY);
-         let nh = Oh.TEXTURE_2D;
- ... (151 more removed lines; see GitHub link above)
+       },
+       oK = class {
+         constructor(mm) {
+           this.instance = mm, this._logger = In, this.kv = new kK(mm), this.onEvent = mm => hv(this.instance._addCaptureHook(((xm, Qm) => {
+             if (Qm) try {
+               mm({
+                 event: xm,
+                 properties: Qm.properties
+               })
+             } catch (mm) {
+               this._logger.error("Browser extension event listener failed", mm)
+             }
+           }))), this.onRemoteConfig = mm => {
+             const xm = xm => {
+                 try {
+                   mm(xm)
+ ... (6 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7260-L7270` → after: `L6099-L6100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6099-L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6099-L6100) · [Before (L7260-L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7260-L7270)

```diff
-         return !0
-       }
-       setTextureArray(hh, bh, Bh, xh) {
-         if (void 0 !== hh && bh) {
-           this._textureUnits && this._textureUnits.length === Bh.length || (this._textureUnits = new Int32Array(Bh.length));
-           for (let bh = 0; bh < Bh.length; bh++) {
-             const xh = Bh[bh].getInternalTexture();
-             xh ? (this._textureUnits[bh] = hh + bh, xh._associatedChannel = hh + bh) : this._textureUnits[bh] = -1
-           }
-           this._gl.uniform1iv(bh, this._textureUnits);
-           for (let hh = 0; hh < Bh.length; hh++) this._setTexture(this._textureUnits[hh], Bh[hh], !0)
+         get logger() {
+           return this._logger
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7272-L7346` → after: `L6102-L6103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6102-L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6102-L6103) · [Before (L7272-L7346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7272-L7346)

```diff
-       }
-       _setAnisotropicLevel(hh, bh, Bh) {
-         const xh = this._caps.textureAnisotropicFilterExtension;
-         11 !== bh.samplingMode && 3 !== bh.samplingMode && 2 !== bh.samplingMode && (Bh = 1), xh && bh._cachedAnisotropicFilteringLevel !== Bh && (this._setTextureParameterFloat(hh, xh.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Bh, this._caps.maxAnisotropy), bh), bh._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(hh, bh, Bh, xh) {
-         this._bindTextureDirectly(hh, xh, !0, !0), this._gl.texParameterf(hh, bh, Bh)
-       }
-       _setTextureParameterInteger(hh, bh, Bh, xh) {
-         xh && this._bindTextureDirectly(hh, xh, !0, !0), this._gl.texParameteri(hh, bh, Bh)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let hh = 0; hh < this._caps.maxVertexAttribs; hh++) this.disableAttributeByIndex(hh)
-         } else
- ... (59 more removed lines; see GitHub link above)
+         get distinctId() {
+           return this.instance.get_distinct_id()
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7348-L7428` → after: `L6105-L6107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6105-L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6105-L6107) · [Before (L7348-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7348-L7428)

```diff
-         switch (hh) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         get anonymousId() {
+           var mm;
+           return null !== (mm = this.instance.get_property("$device_id")) && void 0 !== mm ? mm : this.distinctId
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7430-L7445` → after: `L6109-L6111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6109-L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6109-L6111) · [Before (L7430-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7430-L7445)

```diff
-         return Bh
-       }
-       _getRGBABufferInternalSizedFormat(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== bh) switch (bh) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return Bh ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+         get deviceId() {
+           const mm = this.instance.get_property(om);
+           return "string" == typeof mm ? mm : void 0
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7447-L7465` → after: `L6113-L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6113-L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6113-L6134) · [Before (L7447-L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7447-L7465)

```diff
-         switch (hh) {
-           case 3:
-             switch (bh) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (3 more removed lines; see GitHub link above)
+         get library() {
+           return {
+             name: Om.LIB_NAME,
+             version: Om.LIB_VERSION
+           }
+         }
+         get initialPersonProperties() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.get_initial_props()) && void 0 !== mm ? mm : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var mm, xm, Qm, am, Xm;
+ ... (6 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7467-L7592` → after: `L6136-L6141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6136-L6141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6136-L6141) · [Before (L7467-L7592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7467-L7592)

```diff
-           case 0:
-             switch (bh) {
-               case 6:
-                 return this._gl.R8;
-               case 7:
-                 return this._gl.RG8;
-               case 4:
-                 return Bh ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
-               case 5:
-                 return Bh ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
-               case 8:
-                 return this._gl.R8UI;
-               case 9:
-                 return this._gl.RG8UI;
-               case 10:
-                 return this._gl.RGB8UI;
- ... (110 more removed lines; see GitHub link above)
+           } catch (mm) {
+             return {
+               sessionId: "",
+               windowId: "",
+               sessionStartTimestamp: 0,
+               lastActivityTimestamp: 0
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7595-L7622` → after: `L6145-L6146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6145-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6145-L6146) · [Before (L7595-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7595-L7622)

```diff
-         return Bh ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(hh, bh, Bh, xh) {
-         let Vh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           kh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const Zh = Vh ? 4 : 3,
-           Rh = Vh ? this._gl.RGBA : this._gl.RGB,
-           nh = Bh * xh * Zh;
-         if (Oh) {
-           if (Oh.length < nh) return vh.c.Error(`Data buffer is too small to store the read pixels (${Oh.length} should be more than ${nh})`), Promise.resolve(Oh)
-         } else Oh = new Uint8Array(nh);
-         return kh && this.flushFramebuffer(), this._gl.readPixels(hh, bh, Bh, xh, Rh, this._gl.UNSIGNED_BYTE, Oh), Promise.resolve(Oh)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7624-L7636` → after: `L6148-L6149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6148-L6149) · [Before (L7624-L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const hh = kh.e._CreateCanvas(1, 1),
-             bh = hh.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || hh.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !bh
-         } catch (hh) {
-           this._HasMajorPerformanceCaveat = !1
+         get canCapture() {
+           return JQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7638-L7876` → after: `L6151-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6151-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6151-L6168) · [Before (L7638-L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7638-L7876)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     lh._TempClearColorUint32 = new Uint32Array(4), lh._TempClearColorInt32 = new Int32Array(4), lh._TempClearColorFloat32 = new Float32Array(4), lh.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (223 more removed lines; see GitHub link above)
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(mm) {
+           let xm;
+           switch (mm) {
+             case JK:
+             case "featureFlagsCommon":
+               xm = this.instance.featureFlags;
+               break;
+             case AK:
+               xm = this.instance.logs;
+               break;
+             case ZK:
+               xm = this.instance.surveys;
+               break;
+ ... (2 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7878-L7879` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6170-L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6170-L6440) · [Before (L7878-L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7878-L7879)

```diff
-           transferTexturesToEffect(hh, bh) {
-             return this
+           return xm
+         }
+         capture(mm, xm, Qm) {
+           Qm ? this.instance.capture(mm, xm, {
+             timestamp: Qm.timestamp,
+             uuid: Qm.uuid,
+             $set: Qm.set,
+             $set_once: Qm.setOnce
+           }) : this.instance.capture(mm, xm)
+         }
+         registerDynamicEventProperties(mm) {
+           return hv(this.instance._registerExtensionEventProperties(mm))
+         }
+         sendRequest(mm) {
+           var xm = this;
+           return iQ((function*(mm) {
+ ... (255 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7881-L7892` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6442-L6503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6442-L6503) · [Before (L7881-L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7881-L7892)

```diff
-           _bindLight(hh, bh, Bh, xh) {
-             let Vh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const kh = hh.toString();
-             let vh = !1;
-             if (this._uniformBuffer.bindToEffect(Bh, "Light" + kh), this._renderId !== bh.getRenderId() || this._lastUseSpecular !== xh || !this._uniformBuffer.useUbo) {
-               this._renderId = bh.getRenderId(), this._lastUseSpecular = xh;
-               const hh = this.getScaledIntensity();
-               this.transferToEffect(Bh, kh), this.diffuse.scaleToRef(hh, Oh.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Oh.k.Color3[0], this.range, kh), xh && (this.specular.scaleToRef(hh, Oh.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Oh. … [truncated]
-             }
-             if (this.transferTexturesToEffect(Bh, kh), bh.shadowsEnabled && this.shadowEnabled && Vh) {
-               const hh = this.getShadowGenerator(bh.activeCamera) ?? this.getShadowGenerator();
-               hh && (hh.bindShadowLight(kh, Bh), vh = !0)
+           return this._init(xm, Qm, am)
+         }
+         _init(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am, Xm, nm;
+           const gm = oQ(mm) ? mm.trim() : "";
+           if (!gm) return In.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var Ym;
+           if (this.__loaded) return gm !== (null === (Ym = this.config) || void 0 === Ym ? void 0 : Ym.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = MK(xm.defaults), xm.debug = this._checkLocalStorageForDebug(xm.debug), this._originalUserConfig = xm, this._triggered_notifs = [], xm.person_profiles ? this._initialPersonProfilesConfig = xm.person_profiles : xm.process_person && (this. … [truncated]
+           const cm = MK(xm.defaults),
+             Km = WK(xm),
+             ym = Mn({}, cm, Km, {
+               name: Qm,
+               token: gm
+ ... (46 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7911-L7929` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6506-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6506-L6545) · [Before (L7911-L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7911-L7929)

```diff
-           getShadowGenerator() {
-             let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             return null === this._shadowGenerators ? null : this._shadowGenerators.get(hh) ?? null
-           }
-           getShadowGenerators() {
-             return this._shadowGenerators
-           }
-           getAbsolutePosition() {
-             return kh.l.Zero()
-           }
-           canAffectMesh(hh) {
-             return !hh || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(hh)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(hh)) && ((0 === this.includeOnlyWithLayerMask … [truncated]
-           }
-           dispose(hh) {
-             let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this._shadowGenerators) {
- ... (3 more removed lines; see GitHub link above)
+           if (Dm) this.register_once({
+             distinct_id: Sx,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const mm = this.config.get_device_id(ng());
+             this.register_once({
+               distinct_id: mm,
+               $device_id: mm
+             }, ""), this.persistence.set_property(Px, lx)
+           }
+           return Rn(Cx, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), Rn(Cx, "pageshow", (() => {
+             var mm;
+             this._isPageUnloading = !1, this._isShutdown || null === (mm = this._retryQueue) || void 0 === mm || mm.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7959-L7978` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6548-L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6548-L6579) · [Before (L7959-L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7959-L7978)

```diff
-             if (this.includedOnlyMeshes.length > 0) {
-               hh.includedOnlyMeshesIds = [];
-               for (const bh of this.includedOnlyMeshes) hh.includedOnlyMeshesIds.push(bh.id)
-             }
-             return oh.d.AppendSerializedAnimations(this, hh), hh.eW = this.serializeAnimationRanges(), hh.isEnabled = this.isEnabled(), hh
-           }
-           static GetConstructorFromName(hh, bh, Bh) {
-             const xh = vh.b.Construct("Light_Type_" + hh, bh, Bh);
-             return xh || null
-           }
-           static Parse(bh, Bh) {
-             let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-             const Vh = hh.GetConstructorFromName(bh.type, bh.name, Bh);
-             if (!Vh) return null;
-             const kh = oh.d.Parse(Vh, bh, Bh, xh);
-             if (bh.excludedMeshesIds && (kh._excludedMeshesIds = bh.excludedMeshesIds), bh.includedOnlyMeshesIds && (kh._includedOnlyMeshesIds = bh.includedOnlyMeshesIds), void 0 !== bh.parentId && (kh._waitingParentId = bh.parentId), void 0 !== bh.parentInstanceIndex && (kh._wai … [truncated]
- ... (4 more removed lines; see GitHub link above)
+           }))) : this._extensions.push(mm)
+         }
+         _enrollFeatureFlags() {
+           var xm, Qm, am, Xm = this;
+           const Om = null !== (xm = null === (Qm = this.config.__extensionClasses) || void 0 === Qm ? void 0 : Qm.featureFlags) && void 0 !== xm ? xm : null === (am = mm.__defaultExtensionClasses) || void 0 === am ? void 0 : am.featureFlags;
+           var nm, gm, Ym;
+           if (Om)
+             if (this.featureFlags && this.featureFlags instanceof Om || (null === (nm = this._featureFlagsReloadingUnsubscribe) || void 0 === nm || nm.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Om(this)), JQ(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const mm = this.featureFlags;
+                 iQ((function*() {
+                   try {
+                     yield mm.setup(Xm._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7980` → after: `L6581-L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6581-L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6581-L6614) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7980)

```diff
-               vh.b.ParseAnimationRanges(kh, bh, Bh)
+             } else null === (gm = (Ym = this.featureFlags).initialize) || void 0 === gm || gm.call(Ym)
+         }
+         _initExtensions(xm) {
+           const Qm = performance.now(),
+             am = PX(PX({}, mm.__defaultExtensionClasses), this.config.__extensionClasses),
+             Xm = [];
+           var Om, nm, gm, Ym, cm, Km, ym, em;
+           am.exceptions && this._extensions.push(this.exceptions = null !== (Om = this.exceptions) && void 0 !== Om ? Om : new am.exceptions(this)), am.historyAutocapture && this._extensions.push(this.historyAutocapture = new am.historyAutocapture(this)), am.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), am.autocapture && this._enrollExtension(this.autocapture = new am.autocapture(this), Xm), am.surveys && this._enrollExtension(this.surveys = null !== (nm = this.surveys) && void 0 !== nm ? nm : new am.surveys(this), Xm), am.logs && this._enrollExtension(this.logs = … [truncated]
+             mm.initialize && Xm.push((() => {
+               var xm;
+               null === (xm = mm.initialize) || void 0 === xm || xm.call(mm)
+             }))
+           })), Xm.push((() => {
+             if (this._pendingRemoteConfig) {
+ ... (18 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L7984-L8001` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6617-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6617-L6630) · [Before (L7984-L8001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L7984-L8001)

```diff
-           _onParsed(hh, bh) {}
-           _hookArrayForExcluded(hh) {
-             var bh = this;
-             const Bh = hh.push;
-             hh.push = function() {
-               for (var xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
-               const Oh = Bh.apply(hh, Vh);
-               if (bh._clusteredContainer) return Oh;
-               for (const hh of Vh) hh._resyncLightSource(bh);
-               return Oh
-             };
-             const xh = hh.splice;
-             hh.splice = (bh, Bh) => {
-               const Vh = xh.call(hh, bh, Bh ?? hh.length);
-               if (this._clusteredContainer) return Vh;
-               for (const hh of Vh) hh._resyncLightSource(this);
- ... (2 more removed lines; see GitHub link above)
+           const Qm = Math.round(performance.now() - xm);
+           this.register_for_session({
+             [rx]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [dx]: Qm
+           }), this.config.__preview_deferred_init_extensions && In.info(`PostHog extensions initialized (${Qm}ms)`)
+         }
+         _onRemoteConfig(mm) {
+           if (!mQ || !mQ.body) return In.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(mm)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = mm), this._lastRemoteConfig = mm, this.compression = void 0, mm.ok) {
+             var xm;
+             const Qm = mm.config;
+             Qm.supportedCompression && !this.config.disable_compression && (this.compression = eQ(Qm.supportedCompression, Pv.GZipJS) ? Pv.GZipJS : eQ(Qm.supportedCompression, Pv.Base64) ? Pv.Base64 : void 0), (null === (xm = Qm.analytics) || void 0 === xm ? void 0 : xm.endpoint) … [truncated]
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8003-L8042` → after: `L6632-L6701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6632-L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6632-L6701) · [Before (L8003-L8042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8003-L8042)

```diff
-           _hookArrayForIncludedOnly(hh) {
-             var bh = this;
-             const Bh = hh.push;
-             hh.push = function() {
-               for (var xh = arguments.length, Vh = new Array(xh), kh = 0; kh < xh; kh++) Vh[kh] = arguments[kh];
-               const Oh = Bh.apply(hh, Vh);
-               return bh._resyncMeshes(), Oh
-             };
-             const xh = hh.splice;
-             hh.splice = (bh, Bh) => {
-               const Vh = xh.call(hh, bh, Bh ?? hh.length);
-               return this._resyncMeshes(), Vh
-             }, this._resyncMeshes()
-           }
-           _resyncMeshes() {
-             if (!this._clusteredContainer)
- ... (24 more removed lines; see GitHub link above)
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : ix
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", mm), this._extensions.forEach((xm => {
+             var Qm;
+             return null === (Qm = xm.onRemoteConfig) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (mm) {
+             In.critical("`loaded` function failed", mm)
+           }
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xQ ? void 0 : xQ.hostname)) {
+             const mm = xQ.hostname,
+               xm = this.config.internal_or_test_user_hostname;
+ ... (54 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8044-L8055` → after: `L6703-L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6703-L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6703-L6727) · [Before (L8044-L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8044-L8055)

```diff
-                 break;
-               case hh.LIGHTTYPEID_DIRECTIONALLIGHT:
-                 switch (xh) {
-                   case hh.INTENSITYMODE_ILLUMINANCE:
-                     bh = 1;
-                     break;
-                   case hh.INTENSITYMODE_LUMINANCE: {
-                     let hh = this.radius;
-                     hh = Math.max(hh, .001);
-                     bh = 2 * Math.PI * (1 - Math.cos(hh));
-                     break
-                   }
+               }))
+             };
+             Om(Qm, this), Om(am, this), Om(Xm, this)
+           } finally {
+             TK--
+           }
+         }
+         push(xm) {
+           if (TK > 0 && tQ(xm) && oQ(xm[0])) {
+             const Qm = mm.prototype[xm[0]];
+             JQ(Qm) && Qm.apply(this, xm.slice(1))
+           } else this._execute_array([xm])
+         }
+         get _facebookClickIdChannel() {
+           return {
+             property: dm,
+ ... (9 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8057-L8060` → after: `L6729-L6733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6729-L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6729-L6733) · [Before (L8057-L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8057-L8060)

```diff
-                 break;
-               case hh.LIGHTTYPEID_HEMISPHERICLIGHT:
-               case hh.LIGHTTYPEID_RECT_AREALIGHT:
-                 bh = 1
+               })
+             },
+             unregister: () => {
+               var mm;
+               return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(sm)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8064-L8066` → after: `L6736-L6755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6736-L6755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6736-L6755) · [Before (L8064-L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8064-L8066)

```diff
-           _reorderLightsInScene() {
-             const hh = this.KBh();
-             0 != this._renderPriority && (hh.requireLightSorting = !0), this.KBh().sortLightsByPriority()
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: Gm,
+             persistenceKey: fm,
+             cookieName: "_fbp",
+             pattern: EK,
+             register: (mm, xm) => {
+               var Qm;
+               return null === (Qm = this.persistence) || void 0 === Qm ? void 0 : Qm.register({
+                 [fm]: {
+                   value: mm,
+                   delivered: xm
+                 }
+               })
+             },
+ ... (4 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L8068-L8069` → after: `L6757-L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6757-L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/338.js#L6757-L6926) · [Before (L8068-L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/338.js#L8068-L8069)

```diff
-           areLightTexturesReady() {
-             return !0
+         }
+         _getPersistedMetaIdentifier(mm) {
+           var xm;
+           const Qm = null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.get_property(mm.persistenceKey);
+           return oQ(Qm) && mm.pattern.test(Qm) ? {
+             value: Qm,
+             delivered: !1
+           } : AQ(Qm) && oQ(Qm.value) && mm.pattern.test(Qm.value) ? {
+             value: Qm.value,
+             delivered: !0 === Qm.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(mm, xm, Qm) {
+           return xm === (null == Qm ? void 0 : Qm.value) ? {
+             value: xm,
+             pending: !Qm.delivered
+ ... (154 more added lines; see GitHub link above)
```
