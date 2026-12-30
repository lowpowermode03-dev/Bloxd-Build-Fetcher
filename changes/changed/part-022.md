# Changed — Bundle Modifications Report (Part 022 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `22 / 182` (**278** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 14. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L281-L283` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L97-L100) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L281-L283)

```diff
-       _applyRefill(mm, Hm) {
-         const Um = Math.floor((Hm - mm.lastAccess) / this._refillInterval);
-         Um > 0 && (mm.tokens = Math.min(mm.tokens + Um * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Um * this._refillInterval)
+       putTelemetry(mm) {
+         this.write(["telemetry"], (xm => {
+           xm.objectStore("telemetry").put(mm)
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L285-L293` → after: `L102-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L102-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L102-L124) · [Before (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L285-L293)

```diff
-       consumeRateLimit(mm) {
-         var Hm;
-         const Um = Date.now(),
-           dm = String(mm);
-         let xm = this._buckets[dm];
-         return xm ? this._applyRefill(xm, Um) : (xm = {
-           tokens: this._bucketSize,
-           lastAccess: Um
-         }, this._buckets[dm] = xm), 0 === xm.tokens || (xm.tokens--, 0 === xm.tokens && (null === (Hm = this._onBucketRateLimited) || void 0 === Hm || Hm.call(this, mm)), 0 === xm.tokens)
+       removeTelemetry(mm, xm) {
+         this.write(["telemetry"], (Qm => {
+           Qm.objectStore("telemetry").delete([mm, xm])
+         }))
+       }
+       putDom(mm) {
+         this.write(["dom"], (xm => {
+           xm.objectStore("dom").put(mm)
+         }))
+       }
+       queueDom(mm, xm, Qm) {
+         this.write(["recordings", "dom", "domTail"], (am => {
+           am.objectStore("recordings").put(mm), am.objectStore("dom").put(xm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+         }), (am => {
+           console.warn(`Session replay couldn't journal page recording chunk ${xm.sequence}; a closing tab may lose it.`, am), this.write(["recordings", "domTail"], (am => {
+             am.objectStore("recordings").put(mm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L295-L296` → after: `L126-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L126-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L126-L149) · [Before (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       removeDomTail(mm, xm) {
+         this.write(["domTail"], (Qm => {
+           Qm.objectStore("domTail").delete(Ym(mm, xm))
+         }))
+       }
+       removeDom(mm, xm) {
+         this.write(["dom"], (Qm => {
+           Qm.objectStore("dom").delete([mm, xm])
+         }))
+       }
+       putTimeline(mm) {
+         this.write(["timeline"], (xm => {
+           xm.objectStore("timeline").put(mm)
+         }))
+       }
+       removeTimeline(mm, xm) {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L151-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L151-L170) · [Before (L298-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L298-L404)

```diff
-     };
-     const wU = "Mobile",
-       YU = "Android",
-       iU = "Tablet",
-       md = "Android Tablet",
-       Hd = "iPad",
-       Ud = "Apple Watch",
-       dd = "Safari",
-       xd = "BlackBerry",
-       Ad = "Samsung Internet",
-       Dd = "Chrome",
-       Bd = "Chrome iOS",
-       Pd = "Internet Explorer",
-       Ld = "Internet Explorer Mobile",
-       Fd = "Opera",
-       hd = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(mm) {
+         const xm = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           Qm = gm(mm.recordingId),
+           am = mm => Om(xm.objectStore(mm).getAll(Qm)),
+           [Xm, nm, Ym, cm, Km, ym, em, Fm] = await Promise.all([am("videoHeaders"), am("videoChunks"), am("videoSequences"), am("videoProgress"), am("telemetry"), am("dom"), am("domTail"), am("timeline")]);
+         return {
+           recording: mm,
+           telemetry: Km,
+           dom: ym,
+           domTails: em,
+           timeline: Fm,
+           video: Xm.map((mm => {
+             var xm, Qm, am;
+             return {
+               header: mm,
+               sequence: null !== (xm = null === (Qm = Ym.find((xm => xm.segmentId === mm.segmentId))) || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== xm ? xm : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L172-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L172-L203) · [Before (L406-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L406-L419)

```diff
-         return null
-       },
-       wd = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), mm => [Id, mm && mm[1] || ""]],
-         [new RegExp(Rd, "i"), [Rd, ""]],
-         [new RegExp(ld, "i"), [ld, ""]],
-         [Vd, [xd, ""]],
-         [new RegExp(pd, "i"), (mm, Hm) => {
-           if (/Phone/.test(Hm) || /WPDesktop/.test(Hm)) return [Md, ""];
-           if (new RegExp(wU).test(Hm) && !/IEMobile\b/.test(Hm)) return ["Windows Mobile", ""];
-           const Um = /Windows NT ([0-9.]+)/i.exec(Hm);
-           if (Um && Um[1]) {
-             let mm = Wd[Um[1]] || "";
-             return /arm/i.test(Hm) && (mm = "RT"), [pd, mm]
+       }
+       async deleteRecording(mm) {
+         const xm = (await this.open()).transaction([...Xm], "readwrite");
+         xm.objectStore("recordings").delete(mm);
+         for (const Qm of Xm.slice(1)) xm.objectStore(Qm).delete(gm(mm));
+         await nm(xm)
+       }
+       async forgetSent(mm, xm) {
+         const Qm = (await this.open()).transaction([...Xm], "readwrite"),
+           {
+             recordingId: am
+           } = mm;
+         Qm.objectStore("recordings").put(mm);
+         for (const Xm of xm.videoSegmentIds) Qm.objectStore("videoHeaders").delete([am, Xm]), Qm.objectStore("videoChunks").delete(Ym(am, Xm)), Qm.objectStore("videoSequences").delete([am, Xm]), Qm.objectStore("videoProgress").delete([am, Xm]);
+         for (const Xm of xm.telemetrySequences) Qm.objectStore("telemetry").delete([am, Xm]);
+         for (const Xm of xm.domSequences) Qm.objectStore("dom").delete([am, Xm]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L205-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L205-L223) · [Before (L421-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L421-L483)

```diff
-           return [pd, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, mm => mm && mm[3] ? ["iOS", [mm[3], mm[4], mm[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, mm => {
-           let Hm = "";
-           return mm && mm.length >= 3 && (Hm = qU(mm[2]) ? mm[3] : mm[2]), ["watchOS", Hm]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), mm => mm && mm[2] ? [YU, [mm[2], mm[3], mm[4] || "0"].join(".")] : [YU, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, mm => {
-           const Hm = ["Mac OS X", ""];
-           return mm && mm[1] && (Hm[1] = [mm[1], mm[2], mm[3] || "0"].join(".")), Hm
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(am, (mm => {
+           this.fail(mm)
+         })) : am(this.db)
+       }
+       fail(mm) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const mm = mm => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
+         };
+         try {
+           const xm = this.db.transaction(["domTail"], "readwrite");
+           for (const mm of this.tailRecordings) xm.objectStore("domTail").delete(gm(mm));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L226-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L226-L263) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L486)

```diff
-       return Hm
+       open() {
+         return this.opening ??= new Promise(((mm, xm) => {
+           const Qm = indexedDB.open(am.k, 5);
+           Qm.onupgradeneeded = mm => {
+             const xm = Qm.result;
+             mm.oldVersion < 1 && (xm.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), xm.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), xm.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), xm.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), mm.oldVersion < 2 && xm.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L276-L283) · [Before (L490-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L490-L495)

```diff
-       if (!Hm) return mm;
-       let Um = [];
-       try {
-         Um = Object.keys(Hm)
-       } catch (mm) {
-         Um = []
+       return new Blob([Xm.encode(`${JSON.stringify(mm)}\n`), xm], {
+         type: "text/plain"
+       })
+     }
+     class nm {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = mm, this.relay = xm, this.nowMs = Qm, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L285-L299) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L497)

```diff
-       for (const dm of Um) {
+       async send(mm, xm, Qm, Xm, nm) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const gm = Om({
+             token: this.token,
+             contentType: Qm,
+             target: mm
+           }, xm),
+           Ym = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: gm,
+             signal: Xm
+           };
```

#### 23. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L302-L304) · [Before (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L500)

```diff
-           Um = Hm[dm]
+           const mm = xm.byteLength <= am.e ? await am.g.fetch(this.relay.url, Ym, gm.size, Qm) : await fetch(this.relay.url, Ym);
+           if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
+           if (cm = await mm.json(), "refused" !== cm.outcome && ("forwarded" !== cm.outcome || !Number.isInteger(cm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cm)}`)
```

#### 24. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L306-L307) · [Before (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L502)

```diff
-           Um = Ax
+           if (!0 === (null === nm || void 0 === nm ? void 0 : nm.aborted)) throw Km;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Km), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L504-L530` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L309) · [Before (L504-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L504-L530)

```diff
-         Object.defineProperty(mm, dm, {
-           value: Um,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return mm
-     }
-     Date, Date;
-     const Px = 3e5;
-     var Lx = class {
-       record(mm) {
-         if ("too-large" === mm.kind) return;
-         if ("retry-later" !== mm.kind) return void this.reset();
-         if (!mm.retryAfterMs) return;
- ... (11 more removed lines; see GitHub link above)
+         return "refused" === cm.outcome ? (console.info(`Session replay's part joiner refused to relay (${cm.reason}); uploading straight to storage.`), this.refused = !0, null) : cm.status
```

#### 26. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L532-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L311-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L311-L318) · [Before (L532-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L532-L536)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(mm, xm, Qm, am) {
+         if (this.goesDirect(xm, Qm)) return null;
+         const Xm = Om({
+           token: this.token,
+           contentType: Qm,
+           target: mm
+         }, xm);
+         return am.sendUploadBeacon(this.relay.url, Xm, Xm.size)
```

#### 27. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L320-L321) · [Before (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(mm, xm) {
+         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === xm
```

#### 28. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L326) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L563)

```diff
-       return mm ? mm.split("#")[0] : mm
+       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new nm(mm.token, mm.relay)
```

#### 29. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L328-L334) · [Before (L565-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L565-L570)

```diff
- 
-     function kx(mm) {
-       try {
-         return mm()
-       } catch (mm) {
-         return
+     class Ym {
+       constructor() {
+         this.relays = new Map
+       }
+       for (mm) {
+         let xm = this.relays.get(mm.recordingId);
+         return void 0 === xm && (xm = gm(mm.partJoiner), this.relays.set(mm.recordingId, xm)), xm
```

#### 30. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L337-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L337-L347) · [Before (L573-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L573-L600)

```diff
- 
-     function Rx(mm, Hm) {
-       const Um = setTimeout(mm, Hm);
-       return null != Um && Um.unref && (null == Um || Um.unref()), Um
-     }
- 
-     function lx(mm, Hm, Um) {
-       return Ix.apply(this, arguments)
-     }
- 
-     function Ix() {
-       return (Ix = EU((function*(mm, Hm, Um) {
-         let dm;
-         try {
-           return yield Promise.race([mm, new Promise(((mm, xm) => {
-             dm = Rx((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43252: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => bm,
+       f: () => Fm,
+       g: () => Ym
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493),
+       Om = Qm(43249);
+     const nm = 1024;
```

#### 31. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L350) · [Before (L603-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L603-L607)

```diff
-       return Nx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
-         return typeof mm
-       } : function(mm) {
-         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
-       }, Nx(mm)
+       return 6e4 + Math.ceil(mm / 16384 * 1e3)
```

#### 32. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L354-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L354-L361) · [Before (L611-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L611-L637)

```diff
-       return (Hm = function(mm) {
-         var Hm = function(mm) {
-           if ("object" != Nx(mm) || !mm) return mm;
-           var Hm = mm[Symbol.toPrimitive];
-           if (void 0 !== Hm) {
-             var Um = Hm.call(mm, "string");
-             if ("object" != Nx(Um)) return Um;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(mm)
-         }(mm);
-         return "symbol" == Nx(Hm) ? Hm : Hm + ""
-       }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
-         value: Um,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const Xm = new FormData;
+       let Om = xm.byteLength + nm;
+       for (const [nm, gm] of Object.entries(mm.fields)) Xm.append(nm, gm), Om += (0, am.i)(nm) + (0, am.i)(gm);
+       return Xm.append("file", new Blob([xm], {
+         type: Qm
+       })), {
+         form: Xm,
+         byteLength: Om
```

#### 33. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L365-L366) · [Before (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L642-L651)

```diff
-     function Mx(mm) {
-       for (var Hm = 1; arguments.length > Hm; Hm++) {
-         var Um = null != arguments[Hm] ? arguments[Hm] : {};
-         Hm % 2 ? px(Object(Um), !0).forEach((function(Hm) {
-           sx(mm, Hm, Um[Hm])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Um)) : px(Object(Um)).forEach((function(Hm) {
-           Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(Um, Hm))
-         }))
-       }
-       return mm
+     function cm(mm, xm, Qm) {
+       return new Om.b(`Segment ${mm} failed with ${xm}${null===Qm?"":` (${Qm})`}`, xm, Qm)
```

#### 34. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L370) · [Before (L656-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L656-L684)

```diff
-       var Hm;
-       const Um = globalThis._posthogChunkIds,
-         dm = globalThis._debugIds;
-       if (!Um && !dm) return;
-       const xm = Um ? Object.keys(Um) : [],
-         Am = dm ? Object.keys(dm) : [];
-       if (cx && Xx(Um, xm, Qx) && Xx(dm, Am, qx)) return cx;
-       Qx = Um ? Mx({}, Um) : void 0, qx = dm ? Mx({}, dm) : void 0, cx = {}, null !== (Hm = Kx) && void 0 !== Hm || (Kx = {});
-       const Dm = (Hm, Um) => {
-         for (const xm of Hm) {
-           const Hm = Um[xm];
-           if (!Hm) continue;
-           const Am = null == Kx ? void 0 : Kx[xm];
-           if (Am) {
-             cx[Am] = Hm;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (mm < 200 || mm > 299) throw cm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L373-L374) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L687-L688)

```diff
-     function Xx(mm, Hm, Um) {
-       return mm && Um ? Hm.length === Object.keys(Um).length && Hm.every((Hm => mm[Hm] === Um[Hm])) : mm === Um
+     function ym(mm, xm) {
+       if ((mm < 200 || mm > 299) && (!xm || 412 !== mm)) throw cm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L376-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L376-L383) · [Before (L690-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L690-L693)

```diff
-     var tx = class {
-       constructor(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = mm, this.stackParser = Hm, this.modifiers = Um
+     async function em(mm) {
+       var xm, Qm;
+       if (mm.ok) return null;
+       let am;
+       try {
+         am = await mm.text()
+       } catch (Xm) {
+         return console.warn("Session replay couldn't read storage's error answer", Xm), null
```

#### 37. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L385-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L385-L389) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L695)

```diff
-       buildFromUnknown(mm) {
+       return null !== (xm = null === (Qm = /<Code>([^<]+)<\/Code>/.exec(am)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
+     }
+     class Fm {
+       constructor(mm) {
+         var xm;
```

#### 38. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L391) · [Before (L697-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L697-L707)

```diff
-         const Um = Hm && Hm.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           dm = this.buildCoercingContext(Um, Hm, 0).apply(mm),
-           xm = this.buildParsingContext(Hm),
-           Am = this.parseStacktrace(dm, xm);
-         return {
-           $exception_list: this.convertToExceptionList(Am, Um),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Qm.deadline, this.relay = null !== (xm = Qm.relay) && void 0 !== xm ? xm : null
```

#### 39. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L393-L394) · [Before (L709-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L709-L714)

```diff
-       modifyFrames(mm) {
-         var Hm = this;
-         return EU((function*() {
-           for (const Um of mm) Um.stacktrace && Um.stacktrace.frames && pU(Um.stacktrace.frames) && (Um.stacktrace.frames = yield Hm.applyModifiers(Um.stacktrace.frames));
-           return mm
-         }))()
+       requestPutUrl(mm) {
+         return this.presign(mm)
```

#### 40. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L396-L397) · [Before (L716-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L716-L723)

```diff
-       coerceFallback(mm) {
-         var Hm;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (Hm = mm.syntheticException) || void 0 === Hm ? void 0 : Hm.stack,
-           synthetic: !0
-         }
+       requestPostTargets(mm) {
+         return this.presign(mm)
```

#### 41. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L399-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L399-L430) · [Before (L725-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L725-L735)

```diff
-       parseStacktrace(mm, Hm) {
-         var Um;
-         let dm, xm;
-         if (null != mm.cause && (dm = this.parseStacktrace(mm.cause, Hm)), "" != mm.stack && null != mm.stack) try {
-           xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? Hm.skipFirstLines : 0), Hm.chunkIdMap)
-         } catch (mm) {}
-         return Mx(Mx({}, mm), {}, {
-           cause: dm,
-           stack: xm,
-           errors: null === (Um = mm.errors) || void 0 === Um ? void 0 : Um.map((mm => this.parseStacktrace(mm, Hm)))
-         })
+       async presign(mm) {
+         const xm = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(mm),
+           signal: this.signal(6e4)
+         });
+         if (!xm.ok) throw new Om.b(`Segment presign failed with ${xm.status}`, xm.status);
+         return await xm.json()
+       }
+       async put(mm, xm, Qm, Xm) {
+         const Om = await this.sendThroughRelay({
+           method: "PUT",
+           url: mm,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L432-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L432-L447) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L737-L738)

```diff
-       applyChunkIds(mm, Hm) {
-         return mm.map((mm => (mm.filename && Hm && (mm.chunk_id = Hm[mm.filename]), mm)))
+       async post(mm, xm, Qm) {
+         const Xm = await this.sendThroughRelay({
+           method: "POST",
+           url: mm.url,
+           fields: mm.fields
+         }, xm, Qm);
+         if (null !== Xm) return void Km(Xm);
+         const {
+           form: Om,
+           byteLength: nm
+         } = Ym(mm, xm, Qm), cm = {
+           method: "POST",
+           body: Om,
+           signal: this.signal(gm(nm))
+         }, ym = nm <= am.e ? await am.g.fetch(mm.url, cm, nm, Qm) : await fetch(mm.url, cm);
+         Km(ym.status, await em(ym))
```

#### 43. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L449-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L449-L450) · [Before (L740-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L740-L743)

```diff
-       applyCoercers(mm, Hm) {
-         for (const Um of this.coercers)
-           if (Um.match(mm)) return Um.coerce(mm, Hm);
-         return this.coerceFallback(Hm)
+       async sendThroughRelay(mm, xm, Qm) {
+         return null === this.relay ? null : await this.relay.send(mm, xm, Qm, this.signal(gm(xm.byteLength)), this.deadline)
```

#### 44. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L452-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L452-L454) · [Before (L745-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L745-L751)

```diff
-       applyModifiers(mm) {
-         var Hm = this;
-         return EU((function*() {
-           let Um = mm;
-           for (const mm of Hm.modifiers) Um = yield mm(Um);
-           return Um
-         }))()
+       signal(mm) {
+         const xm = (0, Xm.y)(mm);
+         return void 0 === this.deadline ? xm : (0, Xm.o)([this.deadline, xm])
```

#### 45. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L456-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L456-L462) · [Before (L753-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L753-L785)

```diff
-       convertToExceptionList(mm, Hm) {
-         const Um = [],
-           dm = (mm, xm, Am) => {
-             var Dm;
-             const Bm = Um.length,
-               Pm = void 0 === xm ? Mx(Mx({
-                 type: "string" == typeof Hm.type && Hm.type.length > 0 ? Hm.type : "generic"
-               }, "boolean" == typeof Hm.handled ? {
-                 handled: Hm.handled
-               } : void 0 === Hm.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof Hm.synthetic ? Hm.synthetic : mm.synthetic,
-                 exception_id: Bm
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class bm {
+       async requestPutUrl(mm) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L464) · [Before (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L787-L788)

```diff
-       buildParsingContext(mm) {
-         var Hm;
+       async requestPostTargets(mm) {
```

#### 47. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L466-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L466-L472) · [Before (L790-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L790-L791)

```diff
-           chunkIdMap: vx(this.stackParser),
-           skipFirstLines: null !== (Hm = mm.skipFirstLines) && void 0 !== Hm ? Hm : 1
+           targets: Array.from({
+             length: mm.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L475-L476) · [Before (L794-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L794-L808)

```diff
-       getAggregateErrors(mm) {
-         try {
-           if (uU(mm)) {
-             let Um = Object.getPrototypeOf(mm);
-             for (let dm = 0; Um && 100 > dm; dm++) {
-               var Hm;
-               const dm = null === (Hm = Object.getOwnPropertyDescriptor(Um, "constructor")) || void 0 === Hm ? void 0 : Hm.value;
-               if ("function" == typeof dm && "AggregateError" === dm.name) {
-                 const Hm = mm.errors;
-                 return pU(Hm) ? Hm : void 0
-               }
-               Um = Object.getPrototypeOf(Um)
-             }
-           }
-         } catch (mm) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L478-L479) · [Before (L810-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L810-L885)

```diff
-       buildCoercingContext(mm, Hm) {
-         var Um = this;
-         let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           xm = 0,
-           Am = 0,
-           Dm = !1;
-         const Bm = new Set,
-           Pm = [],
-           Lm = {},
-           Fm = function(mm, Hm) {
-             let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Fm = hm(Hm, dm),
-               bm = Fm.apply;
-             if (Fm.apply = Hm => {
-                 Pm.push(mm);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L490-L491) · [Before (L897-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L897-L904)

```diff
-     function nx(mm, Hm, Um, dm, xm) {
-       const Am = {
-         platform: mm,
-         filename: Hm,
-         function: "<anonymous>" === Um ? "?" : Um,
-         in_app: Cx(Hm)
-       };
-       return qU(dm) || (Am.lineno = dm), qU(xm) || (Am.colno = xm), Am
+     function Om() {
+       return Xm()('(()=>{var mm={4:(mm,xm,Qm)=>{function am(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Xm(mm){return mm instanceof Uint8Array&&(!am()||!Buffer.isBuffer(mm))}function Om(mm){return mm i … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L493-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L493-L526) · [Before (L906-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L906-L927)

```diff
-     const ox = (mm, Hm) => {
-         const Um = -1 !== mm.indexOf("safari-extension"),
-           dm = -1 !== mm.indexOf("safari-web-extension");
-         return Um || dm ? [-1 !== mm.indexOf("@") ? mm.split("@")[0] : "?", Um ? `safari-extension:${Hm}` : `safari-web-extension:${Hm}`] : [mm, Hm]
-       },
-       zx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       Jx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       ux = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Tx = (mm, Hm) => {
-         const Um = zx.exec(mm);
-         if (Um) {
-           const [, mm, dm, xm] = Um;
-           return nx(Hm, mm, "?", +dm, +xm)
-         }
-         const dm = Jx.exec(mm);
-         if (dm) {
- ... (6 more removed lines; see GitHub link above)
+     class nm {
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = mm, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(mm) {
+         return new Promise(((xm, Qm) => {
+           var am;
+           const Xm = null !== (am = this.worker) && void 0 !== am ? am : this.start();
+           if (null === Xm) return void Qm(this.failure);
+           const Om = this.nextId++;
+           this.waiting.set(Om, {
+             resolve: xm,
+             reject: Qm
+           });
+           const nm = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L528-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L528-L561) · [Before (L929-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L929-L937)

```diff
-       },
-       ex = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Sx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       rx = (mm, Hm) => {
-         const Um = ex.exec(mm);
-         if (Um) {
-           if (Um[3] && Um[3].indexOf(" > eval") > -1) {
-             const mm = Sx.exec(Um[3]);
-             mm && (Um[1] = Um[1] || "eval", Um[3] = mm[1], Um[4] = mm[2], Um[5] = "")
+         return this.worker.onmessage = mm => {
+           const {
+             id: xm,
+             bytes: Qm,
+             inflatedBytes: am
+           } = mm.data, Xm = this.waiting.get(xm);
+           this.waiting.delete(xm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Xm || void 0 === Xm || Xm.resolve({
+             bytes: Qm,
+             inflatedBytes: am
+           })
+         }, this.worker.onerror = mm => {
+           this.broke(mm.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L563-L565) · [Before (L939-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L939-L947)

```diff
-           let mm = Um[3],
-             dm = Um[1] || "?";
-           return [dm, mm] = ox(dm, mm), nx(Hm, mm, dm, Um[4] ? +Um[4] : void 0, Um[5] ? +Um[5] : void 0)
-         }
-       },
-       gx = /\(error: (.*)\)/;
- 
-     function yx(mm, Hm) {
-       return mm.filename === Hm.filename && mm.function === Hm.function && mm.module === Hm.module && mm.lineno === Hm.lineno && mm.colno === Hm.colno
+           of this.waiting.values()) Qm(mm);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L575-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L575-L578) · [Before (L951-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L951-L965)

```diff
-       for (let Hm = 1; 10 >= Hm; Hm++) {
-         const Um = mm.length - 2 * Hm;
-         if (0 > Um) break;
-         let dm = !0;
-         for (let xm = 0; Hm > xm; xm++)
-           if (!yx(mm[Um + xm], mm[Um + Hm + xm])) {
-             dm = !1;
-             break
-           } if (dm) {
-           for (let dm = 0; Hm > dm; dm++) mm[Um + dm] = mm[Um + Hm + dm];
-           return mm.length = Um + Hm, {
-             start: Um,
-             length: Hm
-           }
-         }
+       const xm = (new TextEncoder).encode(mm);
+       return {
+         bytes: (0, am.c)(xm),
+         inflatedBytes: xm.byteLength
```

#### 55. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L589-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L589-L592) · [Before (L969-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L969-L992)

```diff
-     function Vx(mm, Hm) {
-       const Um = Hm.start + Hm.length,
-         dm = Ox(mm, Hm);
-       dm && mm.splice(Um + dm === mm.length ? Um : Hm.start, dm)
-     }
- 
-     function Wx(mm, Hm) {
-       let Um = Hm.start;
-       for (; Um > 0 && yx(mm[Um - 1], mm[Um - 1 + Hm.length]);) Um--;
-       return Hm.start - Um
-     }
- 
-     function Ox(mm, Hm) {
-       const Um = Hm.start + Hm.length;
-       let dm = Um;
-       for (; mm.length > dm && yx(mm[dm], mm[dm - Hm.length]);) dm++;
- ... (8 more removed lines; see GitHub link above)
+     function Om() {
+       const mm = performance.now(),
+         xm = Date.now();
+       return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
```

#### 56. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L603-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L603-L610) · [Before (L995-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L995-L1102)

```diff
-     function Gx(mm, Hm, Um) {
-       for (let dm = 0; mm.length > dm; dm++) {
-         const xm = mm[(Hm + dm) % mm.length],
-           Am = mm[(Um + dm) % mm.length];
-         if (xm !== Am) return Am > xm
-       }
-       return !1
-     }
-     var wx = class {
-         match(mm) {
-           return this.isDOMException(mm) || this.isDOMError(mm)
-         }
-         coerce(mm, Hm) {
-           const Um = cU(mm.stack);
-           return {
-             type: this.getType(mm),
- ... (92 more removed lines; see GitHub link above)
+     function nm() {
+       return {
+         segmentUploadUrl: `${Om.clientSideServerUrls.indexUrl}${am.n}`,
+         manifestUrl: `${Om.clientSideServerUrls.indexUrl}${am.k}`,
+         timeline: {
+           url: `${Om.clientSideServerUrls.indexUrl}${Xm.q}`,
+           maxEvents: Xm.e,
+           maxBodyBytes: Xm.d
```

#### 57. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L614-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L614-L622) · [Before (L1124-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1124-L1245)

```diff
-     var xA = class {
-         match(mm) {
-           return "object" == typeof mm && null !== mm
-         }
-         coerce(mm, Hm) {
-           var Um, dm;
-           const xm = this.getErrorPropertyFromObject(mm);
-           return xm ? Hm.apply(xm) : {
-             type: this.getType(mm),
-             value: this.getValue(mm),
-             stack: null !== (Um = this.getStack(mm)) && void 0 !== Um ? Um : null === (dm = Hm.syntheticException) || void 0 === dm ? void 0 : dm.stack,
-             level: this.isSeverityLevel(mm.level) ? mm.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(mm) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43233: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => nm,
+       i: () => Om
+     });
+     var am = Qm(2253);
+     const Xm = 32768;
```

#### 58. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1248-L1318` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L625) · [Before (L1248-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1248-L1318)

```diff
-       var Hm;
-       return mm ? {
-         enabled: null !== (Hm = mm.enabled) && void 0 !== Hm ? Hm : hA.enabled,
-         max_bytes: kA(mm.max_bytes, hA.max_bytes)
-       } : Mx({}, hA)
-     }
-     var aA = class {
-       constructor(mm) {
-         this._entries = [], this._totalBytes = 0, this._config = bA(mm)
-       }
-       setConfig(mm) {
-         this._config = bA(mm), this._trimToMaxBytes()
-       }
-       add(mm) {
-         const Hm = function(mm) {
-           let Hm;
- ... (55 more removed lines; see GitHub link above)
+       return (new TextEncoder).encode(mm).byteLength
```

#### 59. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1320-L1325` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L627-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L627-L629) · [Before (L1320-L1325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1320-L1325)

```diff
-     const RA = mm => {
-       if ("string" != typeof mm) return mm;
-       try {
-         return JSON.parse(mm)
-       } catch (xm) {
-         return mm
+     const nm = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1327-L1375` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L631-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L631-L637) · [Before (L1327-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1327-L1375)

```diff
-     };
- 
-     function lA(mm) {
-       return "string" == typeof mm || mm
-     }
- 
-     function IA(mm) {
-       return "string" == typeof mm ? mm : void 0
-     }
-     const NA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       sA = "NativeGzipValidationError",
-       pA = mm => mm.length >= 2 && 31 === mm[0] && 139 === mm[1],
-       MA = (mm, Hm) => mm === FU.GZipJS || Hm === FU.GZipJS || "gzip" === Hm,
-       KA = mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : "");
-     let QA;
-     const qA = mm => {
- ... (33 more removed lines; see GitHub link above)
+       async fetch(mm, xm, Qm, Xm, Om) {
+         if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
+         this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
+         const nm = () => {
+           this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
+         };
+         let gm;
```

#### 61. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1377-L1390` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L639-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L639-L642) · [Before (L1377-L1390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1377-L1390)

```diff
-           const Hm = (new TextEncoder).encode(mm),
-             Um = new globalThis.CompressionStream("gzip"),
-             xm = Um.writable.getWriter(),
-             Am = xm.write(Hm).then((() => xm.close())).catch((dm = EU((function*(mm) {
-               try {
-                 yield xm.abort(mm)
-               } catch (mm) {}
-               throw mm
-             })), function(mm) {
-               return dm.apply(this, arguments)
-             })),
-             Dm = new Response(Um.readable).blob(),
-             [Bm] = yield Promise.all([Dm, Am]);
-           return yield cA(Bm, Hm), Bm
+           gm = await fetch(mm, {
+             ...xm,
+             keepalive: !0
+           })
```

#### 62. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1392-L1393` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L644-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L644-L646) · [Before (L1392-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1392-L1393)

```diff
-           if (null == Um ? void 0 : Um.rethrow) throw mm;
-           return Hm && console.error("Failed to gzip compress data", mm), null
+           var Ym;
+           if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
```

#### 63. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1395-L1470` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L648) · [Before (L1395-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1395-L1470)

```diff
-         var dm
-       })), XA.apply(this, arguments)
-     }
- 
-     function tA(mm, Hm) {
-       if (null == mm) return {};
-       var Um, dm, xm = function(mm, Hm) {
-         if (null == mm) return {};
-         var Um = {};
-         for (var dm in mm)
-           if ({}.hasOwnProperty.call(mm, dm)) {
-             if (Hm.includes(dm)) continue;
-             Um[dm] = mm[dm]
-           } return Um
-       }(mm, Hm);
-       if (Object.getOwnPropertySymbols) {
- ... (60 more removed lines; see GitHub link above)
+         return nm(), gm
```

#### 64. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1472-L1475` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L650-L652) · [Before (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1472-L1475)

```diff
-       return {
-         changed: dm,
-         lastFieldSensitive: xm,
-         serialized: Um.toString()
+       isInFlight(mm) {
+         var xm;
+         return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
```

#### 65. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1477-L1487` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L654-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L654-L658) · [Before (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1477-L1487)

```diff
-     }
- 
-     function DD(mm, Hm) {
-       if (!mm.includes("=")) return {
-         value: BD(mm, Hm),
-         lastFieldSensitive: !1
-       };
-       const Um = AD(mm, Hm);
-       return {
-         value: Um.changed ? Um.serialized : mm,
-         lastFieldSensitive: Um.lastFieldSensitive
+       sendBeacon(mm, xm) {
+         const Qm = Om(xm);
+         return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
+           type: "text/plain"
+         })), Qm)
```

#### 66. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1489-L1523` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L660-L661) · [Before (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1489-L1523)

```diff
-     }
- 
-     function BD(mm, Hm) {
-       return Hm ? FD(mm, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : SA.test(mm) ? jA : mm
-     }
- 
-     function PD(mm, Hm, Um) {
-       return "#" === mm ? !Hm.fragment && (Hm.fragment = !0) : "?" === mm && (Hm.fragment ? "=" !== Um && !Hm.fragmentQuery && (Hm.fragmentQuery = !0) : !Hm.query && (Hm.query = !0))
-     }
- 
-     function LD(mm, Hm) {
-       var Um;
-       if (mm.length > 8192 && gA.test(mm)) return jA;
- ... (19 more removed lines; see GitHub link above)
+       sendUploadBeacon(mm, xm, Qm) {
+         return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
```

#### 67. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1525-L1598` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L663-L665) · [Before (L1525-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1525-L1598)

```diff
-       const Dm = Am.search.slice(1),
-         Bm = "" !== Am.hash,
-         Pm = function(mm) {
-           const Hm = mm.slice(1),
-             Um = Hm.indexOf("?");
-           return 0 > Um ? {
-             head: Hm,
-             tail: null
-           } : {
-             head: Hm.slice(0, Um),
-             tail: Hm.slice(Um + 1)
-           }
-         }(Am.hash);
-       if (dD(Dm) || dD(Pm.head) || dD(null !== (Um = Pm.tail) && void 0 !== Um ? Um : "")) return jA + xm;
-       let Lm = !1;
-       (Am.username || Am.password) && (Am.username = jA, Am.password = "", Lm = !0);
- ... (58 more removed lines; see GitHub link above)
+       countLabel(mm, xm) {
+         var Qm;
+         void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
```

#### 68. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1600-L1617` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L667-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L667-L670) · [Before (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1600-L1617)

```diff
-       return Hm % 10 == 0
-     }
- 
-     function aD(mm) {
-       const Hm = [];
-       for (let Am = iA.exec(mm); null !== Am; Am = iA.exec(mm)) Hm.push({
-         digits: Am[0],
-         start: Am.index,
-         end: Am.index + Am[0].length
-       });
-       let Um = "",
-         dm = 0,
-         xm = 0;
-       for (; Hm.length > xm;) {
-         let Am = "",
-           Dm = -1;
- ... (2 more removed lines; see GitHub link above)
+       beaconSent(mm, xm) {
+         return mm && (this.inFlightBytes += xm, setTimeout((() => {
+           this.inFlightBytes -= xm
+         }), 1e4)), mm
```

#### 69. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1621-L1623` → after: `L673-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L673-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L673-L682) · [Before (L1621-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1621-L1623)

```diff
-     const kD = {}.propertyIsEnumerable;
- 
-     function RD(mm, Hm) {
+   },
+   43237: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm
+     });
+     var am = Qm(43233),
+       Xm = Qm(1493);
+     const Om = 6e4;
+     async function nm(mm, xm) {
+       const Qm = JSON.stringify(xm);
```

#### 70. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1625-L1628` → after: `L684-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L684-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L684-L696) · [Before (L1625-L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1625-L1628)

```diff
-         return ND(mm, Hm, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
+         const xm = await am.g.fetch(mm, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: Qm,
+           signal: (0, Xm.y)(Om)
+         }, (0, am.i)(Qm));
+         return await async function(mm) {
+           if (!mm.ok) return 413 === mm.status ? "refused" : "retryLater";
+           const xm = await mm.json();
+           return "rejected" in xm ? (console.warn(`Session replay manifest refused: ${xm.reason}`), xm.retryable ? "retryLater" : "refused") : "uploaded"
+         }(xm)
```

#### 71. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1630` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L698) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1630)

```diff
-         return []
+         return console.warn("Session replay manifest upload failed.", nm), "retryLater"
```

#### 72. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1634-L1716` → after: `L712-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L712-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L712-L773) · [Before (L1634-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1634-L1716)

```diff
-     function lD(mm, Hm, Um, dm) {
-       if (0 >= Um.remainingNodes) return {
-         stringValue: xx
-       };
-       if (Um.remainingNodes--, CU(mm)) return {
-         boolValue: mm
-       };
-       if ("bigint" == typeof mm) return function(mm, Hm) {
-         const Um = mm.toString(),
-           dm = BigInt("9223372036854775808");
-         return mm >= dm || -dm > mm ? (null == Hm || Hm.debug(`Attribute ${Um} is outside the int64 range; encoding it as a string`), {
-           stringValue: Um
-         }) : {
-           intValue: Um
-         }
-       }(mm, Hm);
- ... (67 more removed lines; see GitHub link above)
+     function gm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
+       const {
+         domSegments: gm,
+         ...Ym
+       } = mm.manifest, cm = () => ({
+         ...mm,
+         manifest: {
+           ...Ym,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), Km = (0, am.i)(JSON.stringify(cm())), ym = [];
+       let em = {
+ ... (46 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1718-L1730` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L775-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L775-L783) · [Before (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1718-L1730)

```diff
- 
-     function ID(mm, Hm, Um, dm) {
-       const xm = [],
-         Am = Math.min(mm.length, 1e3);
-       let Dm = 0;
-       for (; Am > Dm && Um.remainingNodes > 0; Dm++) try {
-         const Am = Dm in mm ? mm[Dm] : void 0;
-         if (tU(Am)) continue;
-         xm.push(lD(Am, Hm, Um, dm))
-       } catch (mm) {
-         xm.push({
-           stringValue: Ax
-         })
+   },
+   43249: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(mm), this.status = xm, this.storageCode = Qm
```

#### 74. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1779-L1827` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L786-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L786-L812) · [Before (L1779-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1779-L1827)

```diff
-     const pD = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
- 
-     function MD(mm, Hm) {
-       const Um = Bx({}, mm),
-         dm = {};
-       for (const xm of pD)({}).hasOwnProperty.call(Um, xm) && (dm[xm] = Um[xm], delete Um[xm]);
-       return [...RD(Um, Hm), ...RD(dm, Hm)]
-     }
-     const KD = {
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
- ... (33 more removed lines; see GitHub link above)
+   },
+   43224: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       e: () => Om,
+       i: () => nm,
+       m: () => gm,
+       q: () => am
+     });
+     const am = "/index/replay/timeline",
+       Xm = 102400,
+       Om = 100,
+       nm = 64,
+       gm = 32768
+   },
+   43219: (mm, xm, Qm) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1833` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L815-L817) · [Before (L1830-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1830-L1833)

```diff
-       try {
-         return Dx(String(mm))
-       } catch (mm) {
-         return Ax
+       return {
+         count: Math.ceil(mm.segmentDurationMs / mm.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * mm.bitrate / 8 * (mm.partDurationMs / 1e3)) + 32768
```

#### 76. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L12783` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L820-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/336.js#L820-L821) · [Before (L1836-L12783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/336.js#L1836-L12783)

```diff
- 
-     function vD(mm, Hm, Um, dm) {
-       const xm = mm.level || "info",
-         {
-           text: Am,
-           number: Dm
-         } = QD[xm] || qD,
-         Bm = function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(mm) + "000000"
-         }(jU(dm) ? dm : void 0),
-         Pm = {};
-       Hm.distinctId && (Pm.posthogDistinctId = Hm.distinctId), Hm.sessionId && (Pm.sessionId = Hm.sessionId), Hm.windowId && (Pm["window.id"] = Hm.windowId), tU(Hm.sessionStartTimestamp) || (Pm.sessionStartTimestamp = String(Hm.sessionStartTimestamp)), tU(Hm.lastActivityTimestamp … [truncated]
-       const Lm = Mx({}, Pm),
-         Fm = mm.attributes;
-       if (Fm) {
- ... (10932 more removed lines; see GitHub link above)
+     const gm = 24576,
+       Ym = (Math.ceil(gm / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   43763: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       playDocsSound: () => Pm
+   44448: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L26` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L9-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L9-L87) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L8-L26)

```diff
-     var dm = Um(8652),
-       xm = Um(14223),
-       Am = Um(1478),
-       Dm = Um(14212);
-     const Bm = new Map;
- 
-     function Pm(mm, Hm, Um, Pm, Lm) {
-       let Fm, hm = 0;
-       if (Hm) Fm = new dm.Howl({
-         src: [`${Am.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
-         html5: !0,
-         volume: Um
-       });
-       else {
-         const Hm = (0, xm.u)(mm);
-         hm = Hm.ms / 1e3, Fm = Bm.get(mm), Fm || (Fm = new dm.Howl({
- ... (3 more removed lines; see GitHub link above)
+     const am = "The world isn't loaded, so no blocks can be seen.",
+       Xm = "The world isn't loaded, so nothing in it can be seen."
+   },
+   44548: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Gm,
+       F: () => Lm,
+       H: () => wm,
+       L: () => Bm,
+       P: () => Em,
+       R: () => vx,
+       V: () => Nm,
+       Z: () => lm,
+       _: () => pm,
+       ab: () => Um,
+       d: () => Ox,
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L36` → after: `L89-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L89-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L89-L362) · [Before (L28-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L28-L36)

```diff
-       const bm = Hm ? Fm.play() : Fm.play(Dm.e);
-       (0, Dm.i)(Fm, Um, bm), Pm > 0 && Fm.seek(Pm, bm);
-       const am = () => {
-         const mm = Fm.duration();
-         return Hm || mm > 0 ? mm : hm
-       };
-       let km = !1;
-       const Rm = mm => {
-           km || (km = !0, Fm.off("play", lm, bm), Fm.off("end", Im, bm), Fm.off("loaderror", sm), Fm.off("playerror", Nm, bm), Hm && Fm.unload(), Lm.onEnd(mm))
+     }
+ 
+     function wm(mm) {
+       return sm.add(mm), () => {
+         sm.delete(mm)
+       }
+     }
+ 
+     function Im() {
+       (0, Ym.e)(gm.t.Menu, (0, nm.H)() ? 0 : gm.t.Menu)
+     }
+ 
+     function Em() {
+       Zm = !1, km = 0, Im(), ax()
+     }
+ 
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L38-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L364-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L364-L424) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L38-L39)

```diff
-         lm = () => {
-           Lm.onPlay(am())
+         events: {
+           hotbarSlotRequested: {
+             watch: () => () => {}
+           },
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L41-L42` → after: `L426-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L426-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L426-L501) · [Before (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L41-L42)

```diff
-         Im = () => {
-           Rm(!1)
+         commands: {
+           selectHotbarSlot: nm,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: nm,
+           setInventoryOpen: nm,
+           changeIronChestPasskey: nm,
+           dragReplayCamera: nm,
+           applyTemporaryThirdPerson: nm,
+           holdEmoteWheel: nm,
+           recordFlyingMiddleText: nm,
+           focusCrafting: nm,
+           craftRecipe: () => ({
+             YY: 0,
+ ... (60 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L44-L45` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L503-L509) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L44-L45)

```diff
-         Nm = (Hm, Um) => {
-           console.error(`Could not play docs sound ${mm}`, Um), Rm(!0)
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => am.c,
+           worldCodeAiGameState: () => am.f
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L47-L71` → after: `L511-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L511-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/337.js#L511-L526) · [Before (L47-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/337.js#L47-L71)

```diff
-         sm = (Um, dm) => {
-           Hm || Bm.get(mm) !== Fm || (Bm.delete(mm), Fm.unload()), Nm(Um, dm)
-         };
-       return Fm.on("play", lm, bm), Fm.once("end", Im, bm), Fm.once("loaderror", sm), Fm.once("playerror", Nm, bm), {
-         pause: () => {
-           Fm.pause(bm)
-         },
-         resume: () => {
-           Fm.play(bm)
-         },
-         seek: mm => {
-           const Hm = am(),
-             Um = Math.max(mm, 0);
-           Fm.seek(Hm > 0 ? Math.min(Um, Hm) : Um, bm)
-         },
-         zN: () => {
- ... (9 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => gm,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4)

```diff
-   44380: (mm, Hm, Um) => {
+   43304: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6-L7) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L6-L8)

```diff
-       b: () => Bm,
-       c: () => Lm,
-       e: () => Pm
+       e: () => Pv,
+       g: () => We
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L9-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L9-L159) · [Before (L10-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L10-L55)

```diff
-     var dm = Um(44191),
-       xm = Um(44114),
-       Am = Um(44303),
-       Dm = Um(44214);
-     class Bm {
-       get BUm() {
-         return this._isDisposed
-       }
-       constructor(mm, Hm, Um) {
-         let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Bm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Pm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Lm = arguments.length > 7 ? arguments[7] : void 0,
-           Fm = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Dm.c)(), mm && mm.xUm ? this._engine = mm.xUm().JR() : this._engine = mm, this._updatable = Um, this._instanced = Bm, this._divisor = Lm || 1, this._label = Fm, Hm instanceof dm.c ? (this._data = null, this._buffer = H … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const am = "0.9.4",
+       Xm = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: am
+       };
+     var Om = Xm;
+     const nm = "$early_access_features",
+       gm = "$active_feature_flags",
+       Ym = "$feature_flag_details",
+       cm = "$feature_flag_errors",
+       Km = "$feature_flag_evaluated_at",
+       ym = "$feature_flag_request_id",
+       em = "$minimal_flag_called_events",
+       Fm = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L161) · [Before (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L57-L70)

```diff
-       }
-       update(mm) {
-         this.create(mm)
-       }
-       updateDirectly(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, mm, dm ? Hm : Hm * Float32Array.BYTES_PER_ELEMENT, Um ? Um * this.byteStride : void 0), this._data = 0 === Hm && void 0 === Um ? mm : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== xm ? xm : "null"
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L163-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L163-L175) · [Before (L72-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L72-L118)

```diff
-     class Pm {
-       get BUm() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(mm) {
-         const Hm = 0 != mm;
-         this._instanceDivisor = mm, Hm !== this._instanced && (this._instanced = Hm, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const mm = this.getData();
-         return mm ? Array.isArray(mm) ? mm.length / (this.byteStride / 4) - this.byteOffset / 4 : (mm.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(mm, Hm, Um, dm, xm, Dm, hm, bm, am, km) {
- ... (31 more removed lines; see GitHub link above)
+     const DQ = Object.prototype,
+       uQ = DQ.hasOwnProperty,
+       PQ = DQ.toString,
+       tQ = Array.isArray || function(mm) {
+         return "[object Array]" === PQ.call(mm)
+       },
+       JQ = mm => "function" == typeof mm,
+       AQ = mm => mm === Object(mm) && !tQ(mm),
+       ZQ = mm => {
+         if (AQ(mm)) {
+           for (const xm in mm)
+             if (uQ.call(mm, xm)) return !1;
+           return !0
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L209-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L209-L219) · [Before (L121-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (Pm._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(mm, Hm) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function IQ(mm) {
+       return "u" > typeof Event && EQ(mm, Event)
+     }
+ 
+     function EQ(mm, xm) {
+       try {
+         return mm instanceof xm
+       } catch (mm) {
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L221-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L221-L231) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const BQ = [!0, "true", 1, "1", "yes"],
+       pQ = mm => eQ(BQ, mm),
+       lQ = [!1, "false", 0, "0", "no"];
+ 
+     function MQ(mm, xm, Qm, am, Xm, Om, nm) {
+       try {
+         var gm = mm[Om](nm),
+           Ym = gm.value
+       } catch (mm) {
+         return void Qm(mm)
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L233-L251) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
+     }
+ 
+     function iQ(mm) {
+       return function() {
+         var xm = this,
+           Qm = arguments;
+         return new Promise((function(am, Xm) {
+           var Om = mm.apply(xm, Qm);
+ 
+           function nm(mm) {
+             MQ(Om, am, Xm, nm, gm, "next", mm)
+           }
+ 
+           function gm(mm) {
+             MQ(Om, am, Xm, nm, gm, "throw", mm)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L253-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L253-L279) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, Am.o)(this.type)
+     }
+     const WQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       jQ = new Map,
+       qQ = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!mm) return !1;
+         const Qm = function(mm, xm) {
+             let Qm = "";
+             for (let am = 0; xm.length > am; am++) {
+               const mm = xm[am];
+               Qm += mm.length + ":" + mm
+             }
+             return mm.length + ":" + mm + "|" + xm.length + ":" + Qm
+           }(mm, xm),
+           am = jQ.get(Qm);
+         if (void 0 !== am) return am;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L281-L283) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L149-L150)

```diff
-       lUm() {
-         return this.byteOffset / (0, Am.o)(this.type)
+       _applyRefill(mm, xm) {
+         const Qm = Math.floor((xm - mm.lastAccess) / this._refillInterval);
+         Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Qm * this._refillInterval)
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L285-L293) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Am.o)(this.type) : this._size
+       consumeRateLimit(mm) {
+         var xm;
+         const Qm = Date.now(),
+           am = String(mm);
+         let Xm = this._buckets[am];
+         return Xm ? this._applyRefill(Xm, Qm) : (Xm = {
+           tokens: this._bucketSize,
+           lastAccess: Qm
+         }, this._buckets[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this._onBucketRateLimited) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L295-L296) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L298-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L298-L484) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const CQ = "Mobile",
+       RQ = "Android",
+       HQ = "Tablet",
+       ma = "Android Tablet",
+       xa = "iPad",
+       Qa = "Apple Watch",
+       aa = "Safari",
+       Xa = "BlackBerry",
+       Oa = "Samsung Internet",
+       na = "Chrome",
+       ga = "Chrome iOS",
+       Ya = "Internet Explorer",
+       va = "Internet Explorer Mobile",
+       ca = "Opera",
+       Ka = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L486-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L486-L495) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L161-L162)

```diff
-       create(mm) {
-         this._buffer.create(mm), this._alignBuffer()
+       return xm
+     }
+ 
+     function OX(mm, xm) {
+       if (!xm) return mm;
+       let Qm = [];
+       try {
+         Qm = Object.keys(xm)
+       } catch (mm) {
+         Qm = []
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L497-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L497-L509) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L164-L165)

```diff
-       update(mm) {
-         this._buffer.update(mm), this._alignBuffer()
+       for (const am of Qm) {
+         let Qm;
+         try {
+           Qm = xm[am]
+         } catch (mm) {
+           Qm = aX
+         }
+         Object.defineProperty(mm, am, {
+           value: Qm,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L511-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L511-L533) · [Before (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L167-L169)

```diff
-       updateDirectly(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(mm, Hm, void 0, Um), this._alignBuffer()
+       return mm
+     }
+     Date, Date;
+     const nX = 3e5;
+     var gX = class {
+       record(mm) {
+         if ("too-large" === mm.kind) return;
+         if ("retry-later" !== mm.kind) return void this.reset();
+         if (!mm.retryAfterMs) return;
+         const xm = this.isOpen(),
+           Qm = Date.now(),
+           am = Math.min(mm.retryAfterMs, nX);
+         if (!xm) return this._installedAt = Qm, void(this._until = Qm + am);
+         this._until = Math.max(this._until, Math.min(Qm + am, this._installedAt + nX))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L535-L536) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L538-L539) · [Before (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L174-L177)

```diff
-       forEach(mm, Hm) {
-         (0, Am.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, mm, this.normalized, ((mm, Um) => {
-           for (let dm = 0; dm < this._size; dm++) Hm(mm[dm], Um + dm)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L541-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L541-L546) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const YX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function vX(mm, xm) {
+       return "string" == typeof(Qm = mm) && YX.test(Qm) ? mm : xm();
+       var Qm
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L549-L559) · [Before (L182-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L182-L204)

```diff
-     function Lm(mm) {
-       switch (mm) {
-         case Pm.UVKind:
-         case Pm.UV2Kind:
-         case Pm.UV3Kind:
-         case Pm.UV4Kind:
-         case Pm.UV5Kind:
-         case Pm.UV6Kind:
-           return 2;
-         case Pm.NormalKind:
-         case Pm.PositionKind:
-           return 3;
-         case Pm.ColorKind:
-         case Pm.ColorInstanceKind:
-         case Pm.MatricesIndicesKind:
-         case Pm.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function cX(mm, xm) {
+       const Qm = new Error(xm);
+       try {
+         Object.defineProperty(Qm, "name", {
+           value: mm,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (mm) {}
+       return Qm
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L563) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L208)

```diff
-       return mm instanceof Int8Array ? Pm.BYTE : mm instanceof Uint8Array ? Pm.UNSIGNED_BYTE : mm instanceof Int16Array ? Pm.SHORT : mm instanceof Uint16Array ? Pm.UNSIGNED_SHORT : mm instanceof Int32Array ? Pm.INT : mm instanceof Uint32Array ? Pm.UNSIGNED_INT : Pm.FLOAT
+       return mm ? mm.split("#")[0] : mm
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L566-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L566-L570) · [Before (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L224-L251)

```diff
-     function Am(mm, Hm, Um, dm) {
-       switch (Hm) {
-         case 5120: {
-           let Hm = mm.getInt8(Um);
-           return dm && (Hm = Math.max(Hm / 127, -1)), Hm
-         }
-         case 5121: {
-           let Hm = mm.getUint8(Um);
-           return dm && (Hm /= 255), Hm
-         }
-         case 5122: {
-           let Hm = mm.getInt16(Um, !0);
-           return dm && (Hm = Math.max(Hm / 32767, -1)), Hm
-         }
-         case 5123: {
-           let Hm = mm.getUint16(Um, !0);
- ... (12 more removed lines; see GitHub link above)
+     function yX(mm) {
+       try {
+         return mm()
+       } catch (mm) {
+         return
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L574-L576) · [Before (L255-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L255-L283)

```diff
-     function Dm(mm, Hm, Um, dm, Am) {
-       switch (Hm) {
-         case 5120:
-           dm && (Am = Math.round(127 * Am)), mm.setInt8(Um, Am);
-           break;
-         case 5121:
-           dm && (Am = Math.round(255 * Am)), mm.setUint8(Um, Am);
-           break;
-         case 5122:
-           dm && (Am = Math.round(32767 * Am)), mm.setInt16(Um, Am, !0);
-           break;
-         case 5123:
-           dm && (Am = Math.round(65535 * Am)), mm.setUint16(Um, Am, !0);
-           break;
-         case 5131:
-           mm.setUint16(Um, (0, xm.g)(Am), !0);
- ... (13 more removed lines; see GitHub link above)
+     function eX(mm, xm) {
+       const Qm = setTimeout(mm, xm);
+       return null != Qm && Qm.unref && (null == Qm || Qm.unref()), Qm
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L579-L580) · [Before (L286-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L286-L301)

```diff
-     function Bm(mm) {
-       switch (mm) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${mm}'`)
-       }
+     function FX(mm, xm, Qm) {
+       return bX.apply(this, arguments)
```

#### 25. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L583-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L583-L597) · [Before (L304-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L304-L323)

```diff
-     function Pm(mm, Hm, Um, dm, xm, Pm, Lm, Fm) {
-       const hm = new Array(dm),
-         bm = new Array(dm);
-       if (mm instanceof Array) {
-         let xm = Hm / 4;
-         const Am = Um / 4;
-         for (let Hm = 0; Hm < Pm; Hm += dm) {
-           for (let Hm = 0; Hm < dm; Hm++) hm[Hm] = bm[Hm] = mm[xm + Hm];
-           Fm(bm, Hm);
-           for (let Hm = 0; Hm < dm; Hm++) hm[Hm] !== bm[Hm] && (mm[xm + Hm] = bm[Hm]);
-           xm += Am
-         }
-       } else {
-         const am = ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
-           km = Bm(xm);
-         for (let mm = 0; mm < Pm; mm += dm) {
- ... (4 more removed lines; see GitHub link above)
+     function bX() {
+       return (bX = iQ((function*(mm, xm, Qm) {
+         let am;
+         try {
+           return yield Promise.race([mm, new Promise(((mm, Xm) => {
+             am = eX((() => {
+               try {
+                 null == Qm || Qm(), mm()
+               } catch (mm) {
+                 Xm(mm)
+               }
+             }), xm)
+           }))])
+         } finally {
+           clearTimeout(am)
```

#### 26. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L599) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L602-L607) · [Before (L328-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L328-L348)

```diff
-     function Lm(mm, Hm, Um, xm, Am, Dm, Lm, Fm) {
-       const hm = Hm * Bm(Um),
-         bm = Lm * Hm;
-       if (5126 !== Um || Am !== hm) {
-         const dm = new Float32Array(bm);
-         return Pm(mm, xm, Am, Hm, Um, bm, Dm, ((mm, Um) => {
-           for (let xm = 0; xm < Hm; xm++) dm[Um + xm] = mm[xm]
-         })), dm
-       }
-       if (!(mm instanceof Array || mm instanceof Float32Array) || 0 !== xm || mm.length !== bm) {
-         if (mm instanceof Array) {
-           const Hm = xm / 4;
-           return mm.slice(Hm, Hm + bm)
-         }
-         if (ArrayBuffer.isView(mm)) {
-           const Hm = mm.byteOffset + xm;
- ... (5 more removed lines; see GitHub link above)
+     function VX(mm) {
+       return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, VX(mm)
```

#### 28. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L610-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L610-L628) · [Before (L351-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L351-L402)

```diff
-     function Fm(mm, Hm, Um, xm, Am, Dm, Lm) {
-       const Fm = Bm(Um),
-         hm = function(mm) {
-           switch (mm) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function DX(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm) {
+           if ("object" != VX(mm) || !mm) return mm;
+           var xm = mm[Symbol.toPrimitive];
+           if (void 0 !== xm) {
+             var Qm = xm.call(mm, "string");
+             if ("object" != VX(Qm)) return Qm;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(mm)
+         }(mm);
+         return "symbol" == VX(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L631-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L631-L639) · [Before (L405-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L405-L423)

```diff
-     function hm(mm, Hm, Um, xm, Am, Dm, Lm, Fm) {
-       const hm = Hm * Bm(Um),
-         bm = Lm * Hm;
-       if (Fm.length !== bm) throw new Error("Output length is not valid");
-       if (5126 === Um && Am === hm)
-         if (mm instanceof Array) {
-           const Hm = xm / 4;
-           Fm.set(mm, Hm)
-         } else if (ArrayBuffer.isView(mm)) {
-         const Hm = mm.byteOffset + xm;
-         if (0 !== (3 & Hm)) return dm.c.Warn("Float array must be aligned to 4-bytes border"), void Fm.set(new Float32Array(mm.buffer.slice(Hm, Hm + bm * Float32Array.BYTES_PER_ELEMENT)));
-         const Um = new Float32Array(mm.buffer, Hm, bm);
-         Fm.set(Um)
-       } else {
-         const Hm = new Float32Array(mm, xm, bm);
-         Fm.set(Hm)
- ... (3 more removed lines; see GitHub link above)
+     function uX(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 30. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L643-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L643-L649) · [Before (L427-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L427-L442)

```diff
-       const Hm = mm.buffer;
-       if (Hm instanceof ArrayBuffer) return mm;
-       const Um = new ArrayBuffer(mm.byteLength);
-       return new Uint8Array(Um).set(new Uint8Array(Hm, mm.byteOffset, mm.byteLength)), Um
-     }
-   },
-   44191: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     class dm {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = dm._Counter++
+       for (var xm = 1; arguments.length > xm; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? uX(Object(Qm), !0).forEach((function(xm) {
+           DX(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : uX(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 31. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L653-L655) · [Before (L445-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L445-L463)

```diff
-     dm._Counter = 0
-   },
-   44462: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm
-     });
-     var dm = Um(44259),
-       xm = Um(44264),
-       Am = Um(44351),
-       Dm = Um(44085),
-       Bm = Um(44226),
-       Pm = Um(44464),
-       Lm = Um(44114),
-       Fm = Um(44136),
-       hm = Um(44466),
-       bm = Um(44440),
- ... (3 more removed lines; see GitHub link above)
+     let tX, JX, AX, ZX;
+ 
+     function kX(mm) {
```

#### 32. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L657-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L657-L680) · [Before (L465-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L465-L510)

```diff
-       let Hm, Um, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm, Xm, tm, jm, Zm, Cm, nm = Pm.e,
-         om = [],
-         zm = [],
-         Jm = [],
-         um = [],
-         Tm = [],
-         em = [],
-         Sm = [],
-         rm = [],
-         gm = [],
-         ym = [],
-         Em = [],
-         Vm = [],
-         Wm = [],
-         Om = [],
-         fm = [],
- ... (30 more removed lines; see GitHub link above)
+       const Qm = globalThis._posthogChunkIds,
+         am = globalThis._debugIds;
+       if (!Qm && !am) return;
+       const Xm = Qm ? Object.keys(Qm) : [],
+         Om = am ? Object.keys(am) : [];
+       if (ZX && oX(Qm, Xm, JX) && oX(am, Om, AX)) return ZX;
+       JX = Qm ? PX({}, Qm) : void 0, AX = am ? PX({}, am) : void 0, ZX = {}, null !== (xm = tX) && void 0 !== xm || (tX = {});
+       const nm = (xm, Qm) => {
+         for (const Xm of xm) {
+           const xm = Qm[Xm];
+           if (!xm) continue;
+           const Om = null == tX ? void 0 : tX[Xm];
+           if (Om) {
+             ZX[Om] = xm;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L549-L550` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L683-L706) · [Before (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L549-L550)

```diff
-         set inertia(mm) {
-           this._baseInertia = mm
+       };
+       return am && nm(Om, am), Qm && nm(Xm, Qm), ZX
+     }
+ 
+     function oX(mm, xm, Qm) {
+       return mm && Qm ? xm.length === Object.keys(Qm).length && xm.every((xm => mm[xm] === Qm[xm])) : mm === Qm
+     }
+     var SX = class {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = mm, this.stackParser = xm, this.modifiers = Qm
+       }
+       buildFromUnknown(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qm = xm && xm.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L552-L554` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L708-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L708-L722) · [Before (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L552-L554)

```diff
-         set mode(mm) {
-           this._mode = mm;
-           for (const Hm of this._rigCameras) Hm.mode = mm
+       }
+       modifyFrames(mm) {
+         var xm = this;
+         return iQ((function*() {
+           for (const Qm of mm) Qm.stacktrace && Qm.stacktrace.frames && tQ(Qm.stacktrace.frames) && (Qm.stacktrace.frames = yield xm.applyModifiers(Qm.stacktrace.frames));
+           return mm
+         }))()
+       }
+       coerceFallback(mm) {
+         var xm;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (xm = mm.syntheticException) || void 0 === xm ? void 0 : xm.stack,
+           synthetic: !0
```

#### 35. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L556-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L724-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L724-L749) · [Before (L556-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L556-L584)

```diff
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(Hm, Um, xm) {
-           let Pm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, am.e)(), super(Hm, xm, !1), this.inputs = (0, dm.i)(this, om), this._position = (0, dm.i)(this, zm, Bm.m.Zero()), this._upVector = ((0, dm.i)(this, Jm), (0, dm.i)(this, um, Bm.m.Up())), this.oblique = ((0, dm.i)(this, Tm), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
-         }
-         hasStateStored() {
-           return !!this._stateStored
-         }
- ... (13 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(mm, xm) {
+         var Qm;
+         let am, Xm;
+         if (null != mm.cause && (am = this.parseStacktrace(mm.cause, xm)), "" != mm.stack && null != mm.stack) try {
+           Xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? xm.skipFirstLines : 0), xm.chunkIdMap)
+         } catch (mm) {}
+         return PX(PX({}, mm), {}, {
+           cause: am,
+           stack: Xm,
+           errors: null === (Qm = mm.errors) || void 0 === Qm ? void 0 : Qm.map((mm => this.parseStacktrace(mm, xm)))
+         })
+       }
+       applyChunkIds(mm, xm) {
+         return mm.map((mm => (mm.filename && xm && (mm.chunk_id = xm[mm.filename]), mm)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L793-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L793-L918) · [Before (L587-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const mm = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(mm) {
+         try {
+           if (wQ(mm)) {
+             let Qm = Object.getPrototypeOf(mm);
+             for (let am = 0; Qm && 100 > am; am++) {
+               var xm;
+               const am = null === (xm = Object.getOwnPropertyDescriptor(Qm, "constructor")) || void 0 === xm ? void 0 : xm.value;
+               if ("function" == typeof am && "AggregateError" === am.name) {
+                 const xm = mm.errors;
+                 return tQ(xm) ? xm : void 0
+               }
+               Qm = Object.getPrototypeOf(Qm)
+             }
+           }
+         } catch (mm) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L920-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L920-L927) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const am = hX.exec(mm);
+         if (am) {
+           if (am[2] && 0 === am[2].indexOf("eval")) {
+             const mm = UX.exec(am[2]);
+             mm && (am[2] = mm[1], am[3] = mm[2], am[4] = mm[3])
+           }
+           const [mm, Qm] = GX(am[1] || "?", am[2]);
+           return sX(xm, Qm, mm, am[3] ? +am[3] : void 0, am[4] ? +am[4] : void 0)
```

#### 38. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L929-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L929-L941) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L597-L598)

```diff
-         isActiveMesh(mm) {
-           return -1 !== this._activeMeshes.indexOf(mm)
+       },
+       wX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       IX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       EX = (mm, xm) => {
+         const Qm = wX.exec(mm);
+         if (Qm) {
+           if (Qm[3] && Qm[3].indexOf(" > eval") > -1) {
+             const mm = IX.exec(Qm[3]);
+             mm && (Qm[1] = Qm[1] || "eval", Qm[3] = mm[1], Qm[4] = mm[2], Qm[5] = "")
+           }
+           let mm = Qm[3],
+             am = Qm[1] || "?";
+           return [am, mm] = GX(am, mm), sX(xm, mm, am, Qm[4] ? +Qm[4] : void 0, Qm[5] ? +Qm[5] : void 0)
```

#### 39. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L943-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L943-L964) · [Before (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L600-L605)

```diff
-         isReady() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (mm)
-             for (const Hm of this._postProcesses)
-               if (Hm && !Hm.isReady()) return !1;
-           return super.isReady(mm)
+       },
+       BX = /\(error: (.*)\)/;
+ 
+     function pX(mm, xm) {
+       return mm.filename === xm.filename && mm.function === xm.function && mm.module === xm.module && mm.lineno === xm.lineno && mm.colno === xm.colno
+     }
+ 
+     function lX(mm) {
+       for (let xm = 1; 10 >= xm; xm++) {
+         const Qm = mm.length - 2 * xm;
+         if (0 > Qm) break;
+         let am = !0;
+         for (let Xm = 0; xm > Xm; Xm++)
+           if (!pX(mm[Qm + Xm], mm[Qm + xm + Xm])) {
+             am = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L966-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L966-L1005) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new Bm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Bm.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function MX(mm, xm) {
+       const Qm = xm.start + xm.length,
+         am = WX(mm, xm);
+       am && mm.splice(Qm + am === mm.length ? Qm : xm.start, am)
+     }
+ 
+     function iX(mm, xm) {
+       let Qm = xm.start;
+       for (; Qm > 0 && pX(mm[Qm - 1], mm[Qm - 1 + xm.length]);) Qm--;
+       return xm.start - Qm
+     }
+ 
+     function WX(mm, xm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1007-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1007-L1015) · [Before (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L610-L611)

```diff
-         _updateCache(mm) {
-           mm || super._updateCache(), this._cache.position.LHm(this.position), this._cache.upVector.LHm(this.upVector)
+         coerce(mm, xm) {
+           const Qm = oQ(mm.stack);
+           return {
+             type: this.getType(mm),
+             value: this.getValue(mm),
+             stack: Qm ? mm.stack : void 0,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1017-L1018) · [Before (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(mm) {
+           return this.isDOMError(mm) ? "DOMError" : "DOMException"
```

#### 43. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1020-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1020-L1022) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(mm) {
+           const xm = mm.name || (this.isDOMError(mm) ? "DOMError" : "DOMException");
+           return mm.message ? `${xm}: ${mm.message}` : xm
```

#### 44. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1024-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1024-L1025) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const Hm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let Um = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === Hm;
-           if (!Um) return !1;
-           const dm = this.JR();
-           return this.mode === mm.PERSPECTIVE_CAMERA ? Um = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === dm.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Um = this._cache.orthoLeft == … [truncated]
+         isDOMException(mm) {
+           return NQ(mm, "DOMException")
```

#### 45. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1027-L1028) · [Before (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L626-L629)

```diff
-         attachControl(mm, Hm) {}
-         detachControl(mm) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(mm) {
+           return NQ(mm, "DOMError")
```

#### 46. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1030-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1030-L1033) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       LX = class {
+         match(mm) {
+           return wQ(mm)
```

#### 47. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1035-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1035-L1046) · [Before (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getStack(mm),
+             Xm = void 0 === am ? null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack : void 0,
+             Om = !!Xm;
+           return {
+             type: this.getType(mm),
+             value: this.getMessage(mm, xm),
+             stack: null != am ? am : Xm,
+             cause: mm.cause ? xm.next(mm.cause) : void 0,
+             synthetic: Om
+           }
```

#### 48. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1048-L1049) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(mm) {
+           return mm.name || mm.constructor.name
```

#### 49. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1051-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1051-L1053) · [Before (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let mm = 0; mm < this._postProcesses.length; mm++)
-             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
-           return null
+         getMessage(mm, xm) {
+           const Qm = mm.message;
+           return String(Qm.error && "string" == typeof Qm.error.message ? Qm.error.message : Qm)
```

#### 50. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1055-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1055-L1062) · [Before (L645-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const mm = this._getFirstPostProcess();
-           mm && mm.markTextureDirty();
-           for (let Hm = 0, Um = this._rigCameras.length; Hm < Um; Hm++) {
-             const mm = this._rigCameras[Hm],
-               Um = mm._rigPostProcess;
-             if (Um) {
-               "pass" === Um.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Um), Um.markTextureDirty()
-             } else mm._postProcesses = this._postProcesses.slice(0)
+         getStack(mm) {
+           try {
+             const xm = mm.stacktrace;
+             if ("string" == typeof xm && xm.length > 0) return xm;
+             const Qm = mm.stack;
+             return "string" == typeof Qm && Qm.length > 0 ? Qm : void 0
+           } catch (mm) {
+             return
```

#### 51. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1065-L1068) · [Before (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L656-L658)

```diff
-         attachPostProcess(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (Lm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Hm || Hm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[Hm] ? this._postProcesses[Hm] = mm : … [truncated]
+       },
+       CX = class {
+         match(mm) {
+           return !!NQ(mm, "ErrorEvent") && (null != mm.error || this._hasUsableMessage(mm))
```

#### 52. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1070-L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1070-L1077) · [Before (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L660-L661)

```diff
-         detachPostProcess(mm) {
-           const Hm = this._postProcesses.indexOf(mm); - 1 !== Hm && (this._postProcesses[Hm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
+         coerce(mm, xm) {
+           var Qm;
+           if (null != mm.error) return xm.apply(mm.error);
+           const am = xm.apply(mm.message);
+           return PX(PX({}, am), {}, {
+             stack: null !== (Qm = this._buildLocationStack(mm)) && void 0 !== Qm ? Qm : am.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1079-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1079-L1080) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(mm) {
+           return oQ(mm.message) && mm.message.length > 0
```

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1082-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1082-L1087) · [Before (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return Bm.c.Identity()
+         _buildLocationStack(mm) {
+           var xm, Qm;
+           const am = mm,
+             Xm = null !== (xm = am.lineno) && void 0 !== xm ? xm : 0,
+             Om = null !== (Qm = am.colno) && void 0 !== Qm ? Qm : 0;
+           if (oQ(am.filename) && 0 !== am.filename.length && 0 !== Xm) return `Error\n    at ${am.filename}:${Xm}:${Om}`
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1089-L1102) · [Before (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L669-L670)

```diff
-         getViewMatrix(mm) {
-           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.xUm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const RX = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var HX = class {
+       match(mm) {
+         return "string" == typeof mm
+       }
+       coerce(mm, xm) {
+         var Qm;
+         const [am, Xm] = this.getInfos(mm);
+         return {
+           type: null != am ? am : "Error",
+           value: null != Xm ? Xm : mm,
+           stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+           synthetic: !0
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1104-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1104-L1161) · [Before (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L672-L673)

```diff
-         freezeProjectionMatrix(mm) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
+       }
+       getInfos(mm) {
+         let xm = "Error",
+           Qm = mm;
+         const am = mm.match(RX);
+         return am && (xm = am[1], Qm = am[2]), [xm, Qm]
+       }
+     };
+     const mO = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function xO(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const Qm = Object.keys(mm);
+       if (Qm.sort(), !Qm.length) return "[object has no keys]";
+       for (let am = Qm.length; am > 0; am--) {
+         const mm = Qm.slice(0, am).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1163-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1163-L1168) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(mm) {
+           for (const xm in mm)
+             if ({}.hasOwnProperty.call(mm, xm)) {
+               const Qm = mm[xm];
+               if (wQ(Qm)) return Qm
+             }
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1170-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1170-L1175) · [Before (L678-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L678-L691)

```diff
-         getProjectionMatrix(Hm) {
-           if (this._doNotComputeProjectionMatrix || !Hm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const Um = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Um, this._refreshFrustumPlanes = !0;
-           const dm = this.JR(),
-             xm = this.xUm(),
-             Am = dm.useReverseDepthBuffer;
-           if (this.mode === mm.PERSPECTIVE_CAMERA) {
-             let Hm;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = dm.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Hm = xm.useRightHandedSystem ? Bm.c.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const mm = dm.getRenderWidth() / 2,
-               Hm = dm.getRenderHeight() / 2;
-             xm.useRightHandedSystem ? this.oblique ? Bm.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -Hm, this.orthoTop ?? Hm, Am ? Um : this.minZ, Am ? this.minZ : Um, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(mm) {
+           try {
+             const xm = Object.getPrototypeOf(mm);
+             return xm ? xm.constructor.name : void 0
+           } catch (mm) {
+             return
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1178-L1181) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       aO = class {
+         match(mm) {
+           return IQ(mm)
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1183-L1191) · [Before (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L698-L699)

```diff
-         _computeObliqueDistance(mm) {
-           return (this.radius || (this.target ? Bm.m.Distance(this.position, this.target) : this.position.length())) + mm
+         coerce(mm, xm) {
+           var Qm;
+           const am = mm.constructor.name;
+           return {
+             type: am,
+             value: `${am} captured as exception with keys: ${xO(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1193-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1193-L1196) · [Before (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? bm.b.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = bm.b.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       XO = class {
+         match(mm) {
+           return UQ(mm)
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1198-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1198-L1204) · [Before (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L704-L709)

```diff
-         isInFrustum(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), Hm && this.rigCameras.length > 0) {
-             let Hm = !1;
-             for (const Um of this.rigCameras) Um._updateFrustumPlanes(), Hm = Hm || mm.isInFrustum(Um._frustumPlanes);
-             return Hm
+         coerce(mm, xm) {
+           var Qm;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(mm)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1207-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1207-L1210) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L713-L714)

```diff
-         isCompletelyInFrustum(mm) {
-           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       OO = class {
+         match(mm) {
+           return NQ(mm, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(mm)
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1212-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1212-L1219) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, Fm.j)("Ray")
+         isCustomEventWrappingRejection(mm) {
+           if (!IQ(mm)) return !1;
+           try {
+             const xm = mm.detail;
+             return null != xm && "object" == typeof xm && "reason" in xm
+           } catch (mm) {
+             return !1
+           }
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1221-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1221-L1236) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L719-L720)

```diff
-         getForwardRayToRef(mm) {
-           throw (0, Fm.j)("Ray")
+         coerce(mm, xm) {
+           var Qm;
+           const am = this.getUnhandledRejectionReason(mm);
+           return UQ(am) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(am)}`,
+             stack: null === (Qm = xm.syntheticException) || void 0 === Qm ? void 0 : Qm.stack,
+             synthetic: !0
+           } : xm.apply(am)
+         }
+         getUnhandledRejectionReason(mm) {
+           try {
+             if ("reason" in mm) return mm.reason;
+             if ("detail" in mm && null != mm.detail && "object" == typeof mm.detail && "reason" in mm.detail) return mm.detail.reason
+           } catch (mm) {}
+           return mm
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1238-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1238-L1267) · [Before (L722-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L722-L730)

```diff
-         dispose(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.xUm().stopAnimation(this), this.xUm().removeCame … [truncated]
-             const mm = this._rigCameras.pop();
-             mm && mm.dispose()
-           }
-           if (this._parentContainer) {
-             const mm = this._parentContainer.cameras.indexOf(this);
-             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
+       };
+     const nO = "$message",
+       gO = "$timestamp",
+       YO = new Set([nO, gO]),
+       vO = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function cO(mm) {
+       var xm;
+       return mm ? {
+         enabled: null !== (xm = mm.enabled) && void 0 !== xm ? xm : vO.enabled,
+         max_bytes: yO(mm.max_bytes, vO.max_bytes)
+       } : PX({}, vO)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1269-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1269-L1279) · [Before (L732-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let mm = this._postProcesses.length;
-             for (; --mm >= 0;) {
-               const Hm = this._postProcesses[mm];
-               Hm && Hm.dispose(this)
+           try {
+             const mm = JSON.parse(xm);
+             if (!AQ(mm)) return;
+             const Qm = mm,
+               am = Qm[nO],
+               Xm = Qm[gO];
+             if (!oQ(am) || 0 === am.trim().length) return;
+             if (!oQ(Xm) && !dQ(Xm)) return;
+             return {
+               step: Qm,
+               json: xm
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1284-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1284-L1310) · [Before (L741-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L741-L761)

```diff
-           let dm = this.customRenderTargets.length;
-           for (; --dm >= 0;) this.customRenderTargets[dm].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.xUm().JR().releaseRenderPassId(this.renderPassId), super.dispose(Hm, Um)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(mm);
+         if (!xm) return;
+         const Qm = function(mm) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(mm).length;
+           const xm = encodeURIComponent(mm);
+           let Qm = 0;
+           for (let am = 0; xm.length > am; am++) "%" === xm[am] ? (Qm += 1, am += 2) : Qm += 1;
+           return Qm
+         }(xm.json);
+         Qm > this._config.max_bytes || (this._entries.push({
+           step: xm.step,
+           bytes: Qm
+         }), this._totalBytes += Qm, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((mm => mm.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1312-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1312-L1357) · [Before (L763-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L763-L773)

```diff
-         setCameraRigMode(Hm, Um) {
-           if (this.cameraRigMode !== Hm) {
-             for (; this._rigCameras.length > 0;) {
-               const mm = this._rigCameras.pop();
-               mm && mm.dispose()
-             }
-             if (this.cameraRigMode = Hm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Um.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
-               const mm = this.createRigCamera(this.name + "_L", 0);
-               mm && (mm._isLeftCamera = !0);
-               const Hm = this.createRigCamera(this.name + "_R", 1);
-               Hm && (Hm._isRightCamera = !0), mm && Hm && (this._rigCameras.push(mm), this._rigCameras.push(Hm))
+       }
+     };
+ 
+     function yO(mm, xm) {
+       if (!dQ(mm) || 1 / 0 === mm || -1 / 0 === mm) return xm;
+       const Qm = Math.floor(mm);
+       return 0 > Qm ? xm : Qm
+     }
+     const eO = mm => {
+       if ("string" != typeof mm) return mm;
+       try {
+         return JSON.parse(mm)
+       } catch (Xm) {
+         return mm
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L775-L807` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1359-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1359-L1393) · [Before (L775-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L775-L807)

```diff
-             this._setRigMode(Um), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(mm) {}
-         _getVRProjectionMatrix() {
-           return Bm.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(mm, Hm) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = Hm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = Hm / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(mm, Hm) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.LHm(this.upVector);
-           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (17 more removed lines; see GitHub link above)
+             return JO
+           })();
+           let Qm = 4294967295;
+           for (let am = 0; mm.length > am; am++) Qm = xm[255 & (Qm ^ mm[am])] ^ Qm >>> 8;
+           return (4294967295 ^ Qm) >>> 0
+         })(xm) && AO("invalid-crc");
+         const Xm = xm.length >>> 0;
+         am.getUint32(4, !0) !== Xm && AO("invalid-size")
+       })), function(mm, xm) {
+         return kO.apply(this, arguments)
+       });
+     var kO;
+ 
+     function oO() {
+       return oO = iQ((function*(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L809-L1088` → after: `L1395-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1395-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1395-L1412) · [Before (L809-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L809-L1088)

```diff
-         getDirectionToRef(mm, Hm) {
-           Bm.m.TransformNormalToRef(mm, this.getWorldMatrix(), Hm)
-         }
-         static GetConstructorFromName(Hm, Um, dm) {
-           let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Am = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Dm = Pm.e.Construct(Hm, Um, dm, {
-             interaxial_distance: xm,
-             isStereoscopicSideBySide: Am
-           });
-           return Dm || (() => mm._CreateDefaultParsedCamera(Um, dm))
-         }
-         computeWorldMatrix() {
-           return this.getWorldMatrix()
-         }
-         _calculateHandednessMultiplier() {
- ... (264 more removed lines; see GitHub link above)
+         var am
+       })), oO.apply(this, arguments)
+     }
+ 
+     function SO(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm = {};
+         for (var am in mm)
+           if ({}.hasOwnProperty.call(mm, am)) {
+             if (xm.includes(am)) continue;
+             Qm[am] = mm[am]
+           } return Qm
+       }(mm, xm);
+       if (Object.getOwnPropertySymbols) {
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1090-L1094` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1414-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1414-L1470) · [Before (L1090-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1090-L1094)

```diff
-       getFrameIndependentDecay(mm) {
-         const Hm = this._scene.JR().getDeltaTime(),
-           Um = this._getEffectiveDeltaMs(Hm),
-           dm = 1e3 / this.referenceFrameRate;
-         return Math.pow(mm, Um / dm)
+       return Xm
+     }
+     const TO = "[redacted]",
+       rO = /^[A-Za-z0-9+/\n\r]+=*$/,
+       dO = /^[A-Za-z0-9_-]+={0,2}$/,
+       sO = /[-_]/,
+       GO = /^data:[^,\s]*;base64,/i,
+       fO = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       hO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       UO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       NO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       wO = /[\s<>"]/,
+       IO = new RegExp(NO.source, "i"),
+       EO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       BO = new RegExp(`^${EO.source}`, "i"),
+       pO = new RegExp(EO.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1096-L1099` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1472-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1472-L1475) · [Before (L1096-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1096-L1099)

```diff
-       getFrameIndependentInputScale(mm) {
-         const Hm = 1 - mm;
-         if (Hm <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(mm)) / Hm
+       return {
+         changed: am,
+         lastFieldSensitive: Xm,
+         serialized: Qm.toString()
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1101-L1102` → after: `L1477-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1477-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1477-L1487) · [Before (L1101-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1101-L1102)

```diff
-       _getEffectiveDeltaMs(mm) {
-         return mm > 0 ? mm : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+     }
+ 
+     function Xn(mm, xm) {
+       if (!mm.includes("=")) return {
+         value: On(mm, xm),
+         lastFieldSensitive: !1
+       };
+       const Qm = an(mm, xm);
+       return {
+         value: Qm.changed ? Qm.serialized : mm,
+         lastFieldSensitive: Qm.lastFieldSensitive
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1104-L1114` → after: `L1489-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1489-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1489-L1523) · [Before (L1104-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1104-L1114)

```diff
-       _calculateCurrentVelocity(mm, Hm, Um) {
-         let dm = mm;
-         const xm = this._scene.JR().getDeltaTime(),
-           Am = this._getEffectiveDeltaMs(xm);
-         if (0 === Am) return dm;
-         const Dm = this.getFrameIndependentDecay(Um);
-         if (dm *= Dm, 0 !== Hm || this.activeInput) {
-           const mm = 1 - Um;
-           dm += Hm / Am * (mm > 0 ? (1 - Dm) / mm : 1)
-         } else Math.abs(dm) < 1e-6 && (dm = 0);
-         return dm
+     }
+ 
+     function On(mm, xm) {
+       return xm ? Yn(mm, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : IO.test(mm) ? TO : mm
+     }
+ 
+     function nn(mm, xm, Qm) {
+       return "#" === mm ? !xm.fragment && (xm.fragment = !0) : "?" === mm && (xm.fragment ? "=" !== Qm && !xm.fragmentQuery && (xm.fragmentQuery = !0) : !xm.query && (xm.query = !0))
+     }
+ 
+     function gn(mm, xm) {
+       var Qm;
+       if (mm.length > 8192 && BO.test(mm)) return TO;
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1117-L1119` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1554-L1598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1554-L1598) · [Before (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1117-L1119)

```diff
-     class Fm {
-       constructor(mm, Hm) {
-         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = Hm, this.resetInputMap()
+ 
+     function Yn(mm, xm) {
+       return mm.replace(NO, (Qm => function(mm, xm) {
+         const Qm = function(mm) {
+           if (!mm.includes("://")) return [];
+           const xm = [...mm.matchAll(pO)].map((mm => mm.index)),
+             Qm = [],
+             am = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Xm = 0,
+             Om = !1,
+             nm = "";
+           for (let gm = 0; mm.length > gm && xm.length > Xm; gm++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1121-L1124` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1600-L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1600-L1617) · [Before (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1121-L1124)

```diff
-       resolveInteraction(mm, Hm) {
-         for (const Um of this.inputMap)
-           if (Um.source === mm && this._entryMatches(Um, Hm)) return Um;
-         return null
+       return xm % 10 == 0
+     }
+ 
+     function Kn(mm) {
+       const xm = [];
+       for (let Om = CO.exec(mm); null !== Om; Om = CO.exec(mm)) xm.push({
+         digits: Om[0],
+         start: Om.index,
+         end: Om.index + Om[0].length
+       });
+       let Qm = "",
+         am = 0,
+         Xm = 0;
+       for (; xm.length > Xm;) {
+         let Om = "",
+           nm = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1126-L1127` → after: `L1619-L1630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1619-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1619-L1630) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1126-L1127)

```diff
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
+       return Qm + mm.slice(am)
+     }
+     const yn = {}.propertyIsEnumerable;
+ 
+     function en(mm, xm) {
+       try {
+         return Vn(mm, xm, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (mm) {
+         return []
```

#### 79. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1129-L1133` → after: `L1632-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1632-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1632-L1647) · [Before (L1129-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1129-L1133)

```diff
-       getEntry(mm, Hm, Um) {
-         const dm = this.inputMap;
-         for (let xm = 0; xm < dm.length; xm++) {
-           const Am = dm[xm];
-           if (Am.source === mm && Am.interaction === Hm && this._entryConditionsMatch(Am, Um)) return Am
+     }
+ 
+     function Fn(mm, xm, Qm, am) {
+       if (0 >= Qm.remainingNodes) return {
+         stringValue: QX
+       };
+       if (Qm.remainingNodes--, GQ(mm)) return {
+         boolValue: mm
+       };
+       if ("bigint" == typeof mm) return function(mm, xm) {
+         const Qm = mm.toString(),
+           am = BigInt("9223372036854775808");
+         return mm >= am || -am > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+           stringValue: Qm
+         }) : {
+           intValue: Qm
```

#### 80. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1135-L1141` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1649-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1649-L1666) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1135-L1141)

```diff
-       }
-       getEntries(mm, Hm, Um) {
-         const dm = [],
-           xm = this.inputMap;
-         for (let Am = 0; Am < xm.length; Am++) {
-           const Dm = xm[Am];
-           Dm.source === mm && Dm.interaction === Hm && this._entryConditionsMatch(Dm, Um) && dm.push(Dm)
+       }(mm, xm);
+       if ("number" == typeof mm) {
+         if (!Number.isFinite(mm)) return {
+           stringValue: String(mm)
+         };
+         if (Number.isInteger(mm)) {
+           if (Number.isSafeInteger(mm)) return {
+             intValue: String(mm)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(mm)
+           };
+           const Qm = BigInt(mm).toString();
+           return mm >= 0x8000000000000000 || -0x8000000000000000 > mm ? (null == xm || xm.debug(`Attribute ${Qm} is outside the int64 range; encoding it as a string`), {
+             stringValue: Qm
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1143-L1172` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1668-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1668-L1669) · [Before (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1143-L1172)

```diff
-         return dm
-       }
-       addEntry(mm) {
-         const Hm = this._entrySpecificity(mm);
-         let Um = this.inputMap.length;
-         for (let dm = 0; dm < this.inputMap.length; dm++)
-           if (this._entrySpecificity(this.inputMap[dm]) < Hm) {
-             Um = dm;
-             break
-           } this.inputMap.splice(Um, 0, mm)
-       }
-       setInteraction(mm, Hm, Um) {
-         const dm = this.resolveInteraction(mm, Hm);
-         return dm && this._entryCoversAllConditionsOf(dm, Hm) ? (dm.interaction = Um, !0) : (this.addEntry({
-           source: mm,
-           ...Hm ?? {},
- ... (14 more removed lines; see GitHub link above)
+         return {
+           doubleValue: mm
```

#### 82. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1176-L1181` → after: `L1672-L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1672-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1672-L1693) · [Before (L1176-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1176-L1181)

```diff
-       setInteractions(mm, Hm, Um) {
-         let dm = 0;
-         const xm = this.inputMap;
-         for (let Am = 0; Am < xm.length; Am++) {
-           const Dm = xm[Am];
-           Dm.source === mm && this._entryMatches(Dm, Hm) && (Dm.interaction = Um, dm++)
+       if ("string" == typeof mm) return {
+         stringValue: XX(mm)
+       };
+       if ("function" == typeof mm) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof mm) return {
+         stringValue: String(mm)
+       };
+       if ("object" == typeof mm && null !== mm) {
+         if (Qm.ancestors.has(mm)) return {
+           stringValue: "[Circular]"
+         };
+         if (am >= 20) return {
+           stringValue: QX
+         };
+ ... (6 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1183-L1209` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1695-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1695-L1703) · [Before (L1183-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1183-L1209)

```diff
-         return dm
-       }
-       _entryMatches(mm, Hm) {
-         switch (mm.source) {
-           case "pointer":
-             return (void 0 === mm.button || mm.button === Hm?.button) && this._matchModifiers(mm.modifiers, Hm?.modifiers);
-           case "wheel":
-             return this._matchModifiers(mm.modifiers, Hm?.modifiers);
-           case "touch":
-             return void 0 === mm.touchCount || mm.touchCount === Hm?.touchCount;
-           case "keyboard":
-             return (void 0 === mm.key || (Array.isArray(mm.key) ? -1 !== mm.key.indexOf(Hm?.key ?? -1) : mm.key === Hm?.key)) && this._matchModifiers(mm.modifiers, Hm?.modifiers)
-         }
-       }
-       _entryConditionsMatch(mm, Hm) {
-         if (!Hm) return !0;
- ... (11 more removed lines; see GitHub link above)
+         Qm.ancestors.add(mm);
+         try {
+           try {
+             const Xm = mm.toJSON;
+             if ("function" == typeof Xm) return Fn(Xm.call(mm), xm, Qm, am + 1)
+           } catch (mm) {}
+           return tQ(mm) ? {
+             arrayValue: {
+               values: bn(mm, xm, Qm, am + 1)
```

#### 84. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1211` → after: `L1705-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1705-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1705-L1711) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1211)

```diff
-             return !("modifiers" in Hm) || this._entryModifiersMatch(mm.modifiers, Hm.modifiers)
+           } : {
+             kvlistValue: {
+               values: Vn(mm, xm, Qm, am + 1)
+             }
+           }
+         } finally {
+           Qm.ancestors.delete(mm)
```

#### 85. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1214-L1223` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1714-L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1714-L1715) · [Before (L1214-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1214-L1223)

```diff
-       _entrySpecificity(mm) {
-         let Hm = 0;
-         return "button" in mm && void 0 !== mm.button && Hm++, "key" in mm && void 0 !== mm.key && Hm++, "touchCount" in mm && void 0 !== mm.touchCount && Hm++, "modifiers" in mm && mm.modifiers && Hm++, Hm
-       }
-       _matchModifiers(mm, Hm) {
-         return !mm || (void 0 === mm.ctrl || mm.ctrl === (Hm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (Hm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (Hm?.alt ?? !1)))
-       }
-       _entryModifiersMatch(mm, Hm) {
-         if (!Hm) return !mm;
-         return void 0 !== Hm.ctrl || void 0 !== Hm.shift || void 0 !== Hm.alt ? (void 0 === Hm.ctrl || mm?.ctrl === Hm.ctrl) && ((void 0 === Hm.shift || mm?.shift === Hm.shift) && (void 0 === Hm.alt || mm?.alt === Hm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
+       return {
+         stringValue: XX(String(mm))
```

#### 86. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1226-L1253` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1718-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1718-L1730) · [Before (L1226-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1226-L1253)

```diff
-     class hm extends Lm {
-       constructor(mm, Hm, Um) {
-         super(mm, Hm, Um), this.input = new Fm({
-           translate: (mm, Hm, Um) => {
-             this.panAccumulatedPixels.x += mm, this.panAccumulatedPixels.y += Hm, this.panAccumulatedPixels.z += Um
-           },
-           rotate: (mm, Hm) => {
-             this.rotationAccumulatedPixels.x += mm, this.rotationAccumulatedPixels.y += Hm
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function bn(mm, xm, Qm, am) {
+       const Xm = [],
+         Om = Math.min(mm.length, 1e3);
+       let nm = 0;
+       for (; Om > nm && Qm.remainingNodes > 0; nm++) try {
+         const Om = nm in mm ? mm[nm] : void 0;
+         if (rQ(Om)) continue;
+         Xm.push(Fn(Om, xm, Qm, am))
+       } catch (mm) {
+         Xm.push({
+           stringValue: aX
+         })
```

#### 87. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1256-L1353` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1736-L1743) · [Before (L1256-L1353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1256-L1353)

```diff
-     const bm = Am.c.Zero(),
-       am = Am.e.Identity();
-     let km = (() => {
-       var mm;
-       let Hm, Um, Lm, Fm, km = Dm.e,
-         Rm = [],
-         lm = [],
-         Im = [],
-         Nm = [],
-         sm = [],
-         pm = [],
-         Mm = [],
-         Km = [];
-       return mm = class extends km {
-         get inertia() {
-           return this._targetInertia
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Vn(mm, xm, Qm, am) {
+       const Xm = [];
+       for (const Om in mm)
+         if (yn.call(mm, Om)) {
+           if (!Om) {
+             null == xm || xm.debug("Dropping an attribute with an empty key");
+             continue
```

#### 88. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1355-L1369` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1745-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1745-L1747) · [Before (L1355-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1355-L1369)

```diff
-           this.cameraDirection.setAll(0), this.cameraRotation.set(0, 0), super._checkInputs()
-         }
-         _updateCameraRotationMatrix() {
-           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Am.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
-         }
-         _rotateUpVectorWithCameraRotationMatrix() {
-           return Am.m.TransformNormalToRef(Am.m.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
-         }
-         _getViewMatrix() {
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
-         }
-         _computeViewMatrix(mm, Hm, Um) {
-           if (this.xUm().useRightHandedSystem ? Am.c.LookAtRHToRef(mm, Hm, Um, this._viewMatrix) : Am.c.LookAtLHToRef(mm, Hm, Um, this._viewMatrix), this.parent) {
-             const mm = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           if (Xm.length >= 1e3 || 0 >= Qm.remainingNodes) {
+             null == xm || xm.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
```

#### 89. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1371-L1375` → after: `L1749-L1762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1749-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1749-L1762) · [Before (L1371-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1371-L1375)

```diff
-         }
-         createRigCamera(Hm, Um) {
-           if (this.cameraRigMode !== Dm.e.RIG_MODE_NONE) {
-             const Um = new mm(Hm, this.position.clone(), this.xUm());
-             return Um.isRigCamera = !0, Um.rigParent = this, this.cameraRigMode === Dm.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Am.e), Um._cameraRigParams = {}, Um.rotationQuaternion = new Am.e), Um.mode = this.mode, Um.orthoLeft = this.orthoLef … [truncated]
+           try {
+             const nm = mm[Om];
+             if (TQ(nm) || kQ(nm)) continue;
+             Xm.push({
+               key: XX(Om),
+               value: Fn(nm, xm, Qm, am)
+             })
+           } catch (mm) {
+             Xm.push({
+               key: XX(Om),
+               value: {
+                 stringValue: aX
+               }
+             })
```

#### 90. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1377` → after: `L1764-L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1764-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1764-L1824) · [Before (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1377)

```diff
-           return null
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

#### 91. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1379-L1477` → after: `L1826-L1833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1826-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1826-L1833) · [Before (L1379-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1379-L1477)

```diff
-         _updateRigCameras() {
-           const mm = this._rigCameras[0],
-             Hm = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case Dm.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case Dm.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Um = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 dm = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Um, mm), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * dm, Hm);
-               break
-             }
-             case Dm.e.RIG_MODE_VR:
-               mm.rotationQuaternion && Hm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.LHm(this.rotationQuaternion), Hm.rotationQuaternion.LHm(this.rotationQuaternion)) : (mm.rotation.LHm(this.rotation), Hm.rotation.LHm(this.rotation)), mm.position.LHm(t … [truncated]
- ... (83 more removed lines; see GitHub link above)
+       },
+       An = Jn.info;
+ 
+     function Zn(mm) {
+       try {
+         return XX(String(mm))
+       } catch (mm) {
+         return aX
```

#### 92. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1479-L1482` → after: `L1835-L1856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1835-L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1835-L1856) · [Before (L1479-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1479-L1482)

```diff
-       remove(mm) {
-         for (const Hm in this.attached) {
-           const Um = this.attached[Hm];
-           if (Um === mm) return Um.detachControl(), Um.camera = null, delete this.attached[Hm], void this.rebuildInputCheck()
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

#### 93. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1484-L1488` → after: `L1858-L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1858-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1858-L1870) · [Before (L1484-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1484-L1488)

```diff
-       }
-       removeByType(mm) {
-         for (const Hm in this.attached) {
-           const Um = this.attached[Hm];
-           Um.getClassName() === mm && (Um.detachControl(), Um.camera = null, delete this.attached[Hm], this.rebuildInputCheck())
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

#### 94. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1491-L1495` → after: `L1873-L1903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1873-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1873-L1903) · [Before (L1491-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1491-L1495)

```diff
-       _addCheckInputs(mm) {
-         const Hm = this.checkInputs;
-         return () => {
-           Hm(), mm()
-         }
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

#### 95. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1497-L1498` → after: `L1905-L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1905-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1905-L1908) · [Before (L1497-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1497-L1498)

```diff
-       attachInput(mm) {
-         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+     }
+     var rn = class {
+       constructor(mm) {
+         this._onFire = mm, this._firesAt = 0
```

#### 96. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1500-L1505` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1910-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1910-L1911) · [Before (L1500-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1500-L1505)

```diff
-       attachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           mm = !Dm.e.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
-           for (const Hm in this.attached) this.attached[Hm].attachControl(mm)
-         }
+       get pending() {
+         return !!this._timer
```

#### 97. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1507-L1510` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1913-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1913-L1916) · [Before (L1507-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1507-L1510)

```diff
-       detachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Hm in this.attached) this.attached[Hm].detachControl(), mm && (this.attached[Hm].camera = null);
-         this.attachedToElement = !1
+       arm(mm) {
+         this.clear(), this._firesAt = Date.now() + mm, this._timer = eX((() => {
+           this._timer = void 0, this._onFire()
+         }), mm)
```

#### 98. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1512-L1517` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1918-L1919) · [Before (L1512-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1512-L1517)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const mm in this.attached) {
-           const Hm = this.attached[mm];
-           Hm.checkInputs && (this.checkInputs = this._addCheckInputs(Hm.checkInputs.bind(Hm)))
-         }
+       armNoEarlierThan(mm) {
+         this._timer && Date.now() + mm <= this._firesAt || this.arm(mm)
```

#### 99. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1520` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1922) · [Before (L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1520)

```diff
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 100. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1522-L1527` → after: `L1924-L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1924-L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1924-L1975) · [Before (L1522-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1522-L1527)

```diff
-       serialize(mm) {
-         const Hm = {};
-         for (const Um in this.attached) {
-           const mm = this.attached[Um],
-             dm = lm.b.Serialize(mm);
-           Hm[mm.getClassName()] = dm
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

#### 101. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1529` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1977) · [Before (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1529)

```diff
-         mm.inputsmgr = Hm
+         return am
```

#### 102. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1531-L1548` → after: `L1979-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1979-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L1979-L2014) · [Before (L1531-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1531-L1548)

```diff
-       parse(mm) {
-         const Hm = mm.inputsmgr;
-         if (Hm) {
-           this.clear();
-           for (const mm in Hm) {
-             const Um = Im[mm];
-             if (Um) {
-               const dm = Hm[mm],
-                 xm = lm.b.Parse((() => new Um), dm, null);
-               this.add(xm)
-             }
-           }
-         } else
-           for (const Um in this.attached) {
-             const Hm = Im[this.attached[Um].getClassName()];
-             if (Hm) {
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

#### 103. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1553-L1781` → after: `L2079-L2098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2079-L2098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2079-L2098) · [Before (L1553-L1781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1553-L1781)

```diff
-     var sm = Um(44423),
-       pm = Um(44330);
-     let Mm = (() => {
-       var mm;
-       let Hm, Um, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm = [],
-         lm = [],
-         Im = [],
-         Nm = [],
-         Mm = [],
-         Km = [],
-         Qm = [],
-         qm = [],
-         cm = [],
-         Xm = [],
-         tm = [],
-         jm = [],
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

#### 104. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1783-L1903` → after: `L2100-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2100-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2100-L2107) · [Before (L1783-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1783-L1903)

```diff
-       })(), mm
-     })();
-     Im.FreeCameraKeyboardMoveInput = Mm;
-     var Km = Um(44085),
-       Qm = Um(44420);
-     let qm = (() => {
-       var mm;
-       let Hm, Um, Am = [],
-         Dm = [],
-         Bm = [],
-         Pm = [];
-       return mm = class {
-         _applyPointerRotation(mm, Hm) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const Um = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!Um || "rotate" !== Um.interaction) return;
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

#### 105. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1905-L1990` → after: `L2109-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2109-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2109-L2116) · [Before (L1905-L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1905-L1990)

```diff
-       })(), mm
-     })();
-     Im.FreeCameraMouseInput = qm;
-     var cm = Um(44432);
-     let Xm = (() => {
-       var mm;
-       let Hm, Um, Am, Dm = [],
-         Bm = [],
-         Pm = [],
-         Lm = [],
-         Fm = [],
-         hm = [];
-       return mm = class {
-         constructor() {
-           this.wheelPrecisionX = (0, dm.i)(this, Dm, 3), this.wheelPrecisionY = ((0, dm.i)(this, Bm), (0, dm.i)(this, Pm, 3)), this.wheelPrecisionZ = ((0, dm.i)(this, Lm), (0, dm.i)(this, Fm, 3)), this.onChangedObservable = ((0, dm.i)(this, hm), new Km.c), this._wheelDeltaX = 0,  … [truncated]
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

#### 106. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1992-L2055` → after: `L2118-L2153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2118-L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2118-L2153) · [Before (L1992-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L1992-L2055)

```diff
-       })(), mm
-     })();
-     var tm;
-     ! function(mm) {
-       mm[mm.MoveRelative = 0] = "MoveRelative", mm[mm.RotateRelative = 1] = "RotateRelative", mm[mm.MoveScene = 2] = "MoveScene"
-     }(tm || (tm = {}));
-     let jm = (() => {
-       var mm;
-       let Hm, Um, Dm, Bm, Pm, Lm, Fm, hm, bm, am = Xm,
-         km = [];
-       return mm = class extends am {
-         constructor() {
-           super(...arguments), this.camera = (0, dm.i)(this, km), this._moveRelative = Am.m.Zero(), this._rotateRelative = Am.m.Zero(), this._moveScene = Am.m.Zero(), this._wheelXAction = tm.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = tm.MoveRelative, thi … [truncated]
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

#### 107. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2057-L2058` → after: `L2155-L2164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2155-L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2155-L2164) · [Before (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2057-L2058)

```diff
-         set wheelZMoveScene(mm) {
-           null === mm && this._wheelZAction !== tm.MoveScene || (this._wheelZAction = tm.MoveScene, this._wheelZActionCoordinate = mm)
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

#### 108. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2060-L2061` → after: `L2166-L2196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2166-L2196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2166-L2196) · [Before (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2060-L2061)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== tm.MoveScene ? null : this._wheelZActionCoordinate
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

#### 109. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2063-L2069` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2198-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2198-L2209) · [Before (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2063-L2069)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.xUm().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const mm = Am.c.Zero();
-           this.camera.getViewMatrix().invertToRef(mm);
-           const Hm = Am.m.Zero();
-           Am.m.TransformNormalToRef(this._moveRelative, mm, Hm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Hm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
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

#### 110. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2071-L2072` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2211-L2308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2211-L2308) · [Before (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2071-L2072)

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

#### 111. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2074-L2090` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2310-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2310-L2318) · [Before (L2074-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2074-L2090)

```diff
-         _updateCameraProperty(mm, Hm, Um) {
-           if (0 === mm) return;
-           if (null === Hm || null === Um) return;
-           let dm = null;
-           switch (Hm) {
-             case tm.MoveRelative:
-               dm = this._moveRelative;
-               break;
-             case tm.RotateRelative:
-               dm = this._rotateRelative;
-               break;
-             case tm.MoveScene:
-               dm = this._moveScene
-           }
-           switch (Um) {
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

#### 112. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2092-L2093` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2320) · [Before (L2092-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2092-L2093)

```diff
-             case 1:
-               dm.set(0, mm, 0);
+             case "gauge":
```

#### 113. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2095-L2133` → after: `L2322-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2322-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2322-L2342) · [Before (L2095-L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2095-L2133)

```diff
-             case 2:
-               dm.set(0, 0, mm)
-           }
-         }
-       }, (() => {
-         const Am = "function" === typeof Symbol && Symbol.metadata ? Object.create(am[Symbol.metadata] ?? null) : void 0;
-         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], (0, dm.h)(mm, null, Hm, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXMoveRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXMoveRelative = Hm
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

#### 114. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2136-L2146` → after: `L2347-L2349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2347-L2349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2347-L2349) · [Before (L2136-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2136-L2146)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Bm, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXRotateRelative = Hm
-             }
+           debug() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("debug", ...xm)
```

#### 115. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2148-L2158` → after: `L2351-L2353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2351-L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2351-L2353) · [Before (L2148-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2148-L2158)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Pm, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelYRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelYRotateRelative = Hm
-             }
+           info() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("log", ...xm)
```

#### 116. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2160-L2170` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2355-L2357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2355-L2357) · [Before (L2160-L2170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2160-L2170)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Lm, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelZRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelZRotateRelative = Hm
-             }
+           warn() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("warn", ...xm)
```

#### 117. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2172-L2182` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2359-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2359-L2361) · [Before (L2172-L2182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2172-L2182)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Fm, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXMoveScene = Hm
-             }
+           error() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("error", ...xm)
```

#### 118. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2184-L2194` → after: `L2363-L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2363-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2363-L2365) · [Before (L2184-L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2184-L2194)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, hm, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelYMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelYMoveScene = Hm
-             }
+           critical() {
+             for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
+             console.error(mm, ...Qm)
```

#### 119. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2196-L2206` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2367-L2368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2367-L2368) · [Before (L2196-L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2196-L2206)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, bm, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelZMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelZMoveScene = Hm
-             }
+           uninitializedWarning(mm) {
+             Qm.error(`You must initialize PostHog before calling ${mm}`)
```

#### 120. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2208-L2619` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2370) · [Before (L2208-L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2208-L2619)

```diff
-           metadata: Am
-         }, null, km), Am && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Am
-         })
-       })(), mm
-     })();
-     Im.FreeCameraMouseWheelInput = jm;
-     let Zm = (() => {
-       var mm;
-       let Hm, Um, Dm = [],
-         Bm = [],
-         Pm = [],
-         Lm = [];
- ... (396 more removed lines; see GitHub link above)
+           createLogger: (xm, Qm) => wn(`${mm} ${xm}`, Qm)
```

#### 121. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2621-L2638` → after: `L2372-L2378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2372-L2378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2372-L2378) · [Before (L2621-L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2621-L2638)

```diff
-         if (mm && Lm(this.pickedMesh, Um), this.ray) {
-           const Hm = dm.g.hC[0].LHm(Um);
-           mm || Lm(this.pickedMesh, Hm), dm.m.Dot(Hm, this.ray.direction) > 0 && Um.negateInPlace()
-         }
-         return Um.normalize(), Um
-       }
-       getTextureCoordinates() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.e.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(mm)) return null;
-         const Hm = this.pickedMesh.NUm();
-         if (!Hm) return null;
-         const Um = this.pickedMesh.getVerticesData(mm);
-         if (!Um) return null;
-         let Am = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId]),
-           Dm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 1]),
-           Bm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 2]);
- ... (2 more removed lines; see GitHub link above)
+         return Qm
+       },
+       In = wn("[PostHog.js]"),
+       En = In.createLogger;
+ 
+     function Bn(mm, xm) {
+       tQ(mm) && mm.forEach(xm)
```

#### 122. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2640-L2773` → after: `L2380-L2400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2380-L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2380-L2400) · [Before (L2640-L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2640-L2773)

```diff
-   },
-   44593: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     let dm = !1
-   },
-   44498: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(44243),
-       xm = Um(44226),
-       Am = Um(44234);
-     class Dm {
-       constructor(mm, Hm, Um) {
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

#### 123. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2775-L2804` → after: `L2402-L2409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2402-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2402-L2409) · [Before (L2775-L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2775-L2804)

```diff
-     Dm._TmpVector3 = (0, dm.e)(3, xm.m.Zero);
-     class Bm {
-       constructor(mm, Hm, Um) {
-         this.center = xm.m.Zero(), this.centerWorld = xm.m.Zero(), this.minimum = xm.m.Zero(), this.maximum = xm.m.Zero(), this.reConstruct(mm, Hm, Um)
-       }
-       reConstruct(mm, Hm, Um) {
-         this.minimum.LHm(mm), this.maximum.LHm(Hm);
-         const dm = xm.m.Distance(mm, Hm);
-         Hm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * dm, this._update(Um || xm.c.IdentityReadOnly)
-       }
-       scale(mm) {
-         const Hm = Bm._TmpVector3,
-           Um = this.maximum.subtractToRef(this.minimum, Hm[0]),
-           dm = Um.length();
-         Um.normalizeFromLength(dm);
-         const xm = dm * mm,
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

#### 124. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2849-L2917` → after: `L2412-L2424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2412-L2424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2412-L2424) · [Before (L2849-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2849-L2917)

```diff
-       hm = (mm, Hm, Um) => (Fm(mm, Hm, Pm), Fm(mm, Um, Lm), !(Pm.min > Lm.max || Lm.min > Pm.max));
-     class bm {
-       constructor(mm, Hm, Um) {
-         this._isLocked = !1, this.boundingBox = new Dm(mm, Hm, Um), this.boundingSphere = new Bm(mm, Hm, Um)
-       }
-       reConstruct(mm, Hm, Um) {
-         this.boundingBox.reConstruct(mm, Hm, Um), this.boundingSphere.reConstruct(mm, Hm, Um)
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

#### 125. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2919-L2926` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2426) · [Before (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2919-L2926)

```diff
-     bm._TmpVector3 = (0, dm.e)(2, xm.m.Zero)
-   },
-   44212: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am
-     });
-     var dm = Um(44157);
-     let xm = !1;
+     const Ln = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 126. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2928-L2949` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2428-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2428-L2434) · [Before (L2928-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2928-L2949)

```diff
-     function Am() {
-       xm || (xm = !0, dm.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, dm.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, dm.e.prototype.createRenderPassId = function(mm) {
-         const Hm = ++dm.e._RenderPassIdCounter;
-         return this._renderPassNames[Hm] = mm ?? "NONAME", Hm
-       }, dm.e.prototype.releaseRenderPassId = function(mm) {
-         this._renderPassNames[mm] = void 0;
-         for (let Hm = 0; Hm < this.scenes.length; ++Hm) {
-           const Um = this.scenes[Hm];
-           for (let Hm = 0; Hm < Um.meshes.length; ++Hm) {
-             const dm = Um.meshes[Hm];
-             if (dm._releaseRenderPassId(mm), dm.DUm)
-               for (let Hm = 0; Hm < dm.DUm.length; ++Hm) {
- ... (6 more removed lines; see GitHub link above)
+     function Cn(mm) {
+       const xm = null == mm ? void 0 : mm.hostname;
+       if (!oQ(xm)) return !1;
+       const Qm = xm.split(".").slice(-2).join(".");
+       for (const am of Ln)
+         if (Qm === am) return !1;
+       return !0
```

#### 127. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2959-L2966` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2437-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2437-L2444) · [Before (L2959-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2959-L2966)

```diff
-     function Am() {
-       xm || (xm = !0, dm.ThinEngine.prototype.updateDynamicIndexBuffer = function(mm, Hm) {
-         let Um;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Um = mm.is32Bits ? Hm instanceof Uint32Array ? Hm : new Uint32Array(Hm) : Hm instanceof Uint16Array ? Hm : new Uint16Array(Hm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Um, … [truncated]
-       }, dm.ThinEngine.prototype.updateDynamicVertexBuffer = function(mm, Hm, Um, dm) {
-         this.bindArrayBuffer(mm), void 0 === Um && (Um = 0);
-         const xm = Hm.byteLength || Hm.length;
-         void 0 === dm || dm >= xm && 0 === Um ? Hm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, new Float32Array(Hm)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, Hm) : Hm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, new Floa … [truncated]
+     function Rn(mm, xm, Qm, am) {
+       const {
+         capture: Xm = !1,
+         passive: Om = !0
+       } = null != am ? am : {};
+       null == mm || mm.addEventListener(xm, Qm, {
+         capture: Xm,
+         passive: Om
```

#### 128. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2969-L3008` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2447-L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2447-L2449) · [Before (L2969-L3008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L2969-L3008)

```diff
-   },
-   44139: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => qm,
-       e: () => Km,
-       k: () => Qm,
-       h: () => nm,
-       m: () => om
-     });
-     class dm {
-       constructor() {
-         this.children = []
-       }
-       isValid(mm) {
-         return !0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Hn(mm) {
+       return "ph_toolbar_internal" === mm.name
```

#### 129. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3010-L3018` → after: `L2451-L2463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2451-L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2451-L2463) · [Before (L3010-L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3010-L3018)

```diff
-     class xm {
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

#### 130. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3020-L3026` → after: `L2465-L2495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2465-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2465-L2495) · [Before (L3020-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3020-L3026)

```diff
-       set lines(mm) {
-         this._lines.length = 0;
-         for (const Hm of mm) {
-           if (!Hm || "\r" === Hm) continue;
-           if ("#" === Hm[0]) {
-             this._lines.push(Hm);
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

#### 131. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3028-L3032` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2497-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2497-L2508) · [Before (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3028-L3032)

```diff
-           const mm = Hm.trim();
-           if (!mm) continue;
-           if (mm.startsWith("//")) {
-             this._lines.push(Hm);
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

#### 132. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3034-L3036` → after: `L2510-L2516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2510-L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2510-L2516) · [Before (L3034-L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3034-L3036)

```diff
-           const Um = mm.indexOf(";");
-           if (-1 === Um) this._lines.push(mm);
-           else if (Um === mm.length - 1) mm.length > 1 && this._lines.push(mm);
+         }
+         generateOrAbort() {
+           const mm = (() => {
+             const mm = Date.now();
+             return dQ(mm) && isFinite(mm) ? Math.min(Math.max(Math.floor(mm), 0), 0xffffffffffff) : 0
+           })();
+           if (mm > this._timestamp) this._timestamp = mm, this._resetCounter();
```

#### 133. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3038-L3042` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2518-L2519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2518-L2519) · [Before (L3038-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3038-L3042)

```diff
-             const mm = Hm.split(";");
-             for (let Hm = 0; Hm < mm.length; Hm++) {
-               let Um = mm[Hm];
-               Um && (Um = Um.trim(), Um && this._lines.push(Um + (Hm !== mm.length - 1 ? ";" : "")))
-             }
+             if (this._timestamp >= mm + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 134. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3045-L3051` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2523-L2524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2523-L2524) · [Before (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3045-L3051)

```diff
-       }
-     }
-     class Am extends dm {
-       process(mm, Hm, Um) {
-         for (let dm = 0; dm < this.children.length; dm++) {
-           const xm = this.children[dm];
-           if (xm.isValid(mm)) return xm.process(mm, Hm, Um)
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 135. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3053-L3108` → after: `L2526-L2538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2526-L2538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2526-L2538) · [Before (L3053-L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3053-L3108)

```diff
-         return ""
-       }
-     }
-     class Dm extends dm {
-       isValid(mm) {
-         return this.testExpression.isTrue(mm)
-       }
-     }
-     class Bm {
-       isTrue(mm) {
-         return !0
-       }
-       static postfixToInfix(mm) {
-         const Hm = [];
-         for (const Um of mm)
-           if (void 0 === Bm._OperatorPriority[Um]) Hm.push(Um);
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

#### 136. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3110-L3112` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2540-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2540-L2541) · [Before (L3110-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3110-L3112)

```diff
-       static ClearCache() {
-         const mm = Array.from(Bm._InfixToPostfixCache.entries()).sort(((mm, Hm) => mm[1].accessTime - Hm[1].accessTime));
-         for (let Hm = 0; Hm < Bm.InfixToPostfixCacheCleanupSize; Hm++) Bm._InfixToPostfixCache.delete(mm[Hm][0])
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 137. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3114-L3124` → after: `L2543-L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2543-L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2543-L2784) · [Before (L3114-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3114-L3124)

```diff
-     }
-     Bm.InfixToPostfixCacheLimitSize = 5e4, Bm.InfixToPostfixCacheCleanupSize = 25e3, Bm._InfixToPostfixCache = new Map, Bm._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, Bm._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class Pm extends Bm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = mm, this.not = Hm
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

#### 138. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3126-L3128` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2786-L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2786-L2787) · [Before (L3126-L3128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3126-L3128)

```diff
-       isTrue(mm) {
-         let Hm = void 0 !== mm[this.define];
-         return this.not && (Hm = !Hm), Hm
+       get _config() {
+         return this._instance.config
```

#### 139. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3130-L3133` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2789-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2789-L2790) · [Before (L3130-L3133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3130-L3133)

```diff
-     }
-     class Lm extends Bm {
-       isTrue(mm) {
-         return this.leftOperand.isTrue(mm) || this.rightOperand.isTrue(mm)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 140. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3135-L3138` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2792-L2793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2792-L2793) · [Before (L3135-L3138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3135-L3138)

```diff
-     }
-     class Fm extends Bm {
-       isTrue(mm) {
-         return this.leftOperand.isTrue(mm) && this.rightOperand.isTrue(mm)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 141. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3140-L3143` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2795-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2795-L2796) · [Before (L3140-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3140-L3143)

```diff
-     }
-     class hm extends Bm {
-       constructor(mm, Hm, Um) {
-         super(), this.define = mm, this.operand = Hm, this.testValue = Um
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 142. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3145-L3146` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2798-L2799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2798-L2799) · [Before (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3145-L3146)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 143. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3148-L3172` → after: `L2801-L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2801-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2801-L2846) · [Before (L3148-L3172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3148-L3172)

```diff
-       isTrue(mm) {
-         let Hm = !1;
-         const Um = parseInt(void 0 != mm[this.define] ? mm[this.define] : this.define),
-           dm = parseInt(void 0 != mm[this.testValue] ? mm[this.testValue] : this.testValue);
-         if (isNaN(Um) || isNaN(dm)) return !1;
-         switch (this.operand) {
-           case ">":
-             Hm = Um > dm;
-             break;
-           case "<":
-             Hm = Um < dm;
-             break;
-           case "<=":
-             Hm = Um <= dm;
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

#### 144. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3187` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2851-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2851-L2852) · [Before (L3187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3187)

```diff
-       mm.processor && mm.processor.initializeShaders && mm.processor.initializeShaders(mm.processingContext)
+       var xm;
+       return mm instanceof Element && ("__POSTHOG_TOOLBAR__" === mm.id || !!(null === (xm = mm.closest) || void 0 === xm ? void 0 : xm.call(mm, ".toolbar-global-fade-container")))
```

#### 145. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3190-L3212` → after: `L2855-L2856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2855-L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2855-L2856) · [Before (L3190-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3190-L3212)

```diff
-     function Qm(mm, Hm, Um, dm) {
-       Hm.processor?.preProcessShaderCode && (mm = Hm.processor.preProcessShaderCode(mm, Hm.isFragment)), nm(mm, Hm, (mm => {
-         Hm.processCodeAfterIncludes && (mm = Hm.processCodeAfterIncludes(Hm.isFragment ? "fragment" : "vertex", mm, Hm.defines));
-         const xm = function(mm, Hm, Um) {
-           let dm = function(mm, Hm) {
-             if (Hm.processor?.noPrecision) return mm;
-             const Um = Hm.shouldUseHighPrecisionShader; - 1 === mm.indexOf("precision highp float") ? mm = Um ? "precision highp float;\n" + mm : "precision mediump float;\n" + mm : Um || (mm = mm.replace("precision highp float", "precision mediump float"));
-             return mm
-           }(mm, Hm);
-           if (!Hm.processor) return dm;
-           if (0 === Hm.processor.shaderLanguage && -1 !== dm.indexOf("#version 3") && (dm = dm.replace("#version 300 es", ""), !Hm.processor.parseGLES3)) return dm;
-           const xm = Hm.defines,
-             Am = Cm(Hm, Um);
-           Hm.processor.preProcessor && (dm = Hm.processor.preProcessor(dm, xm, Am, Hm.isFragment, Hm.processingContext));
-           const Dm = {};
-           dm = Zm(dm, Am, Hm, Dm), Hm.processor.postProcessor && (dm = Hm.processor.postProcessor(dm, xm, Hm.isFragment, Hm.processingContext, Um ? {
- ... (7 more removed lines; see GitHub link above)
+     function Gg(mm) {
+       return !!mm && 1 === mm.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3215-L3219` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2859-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2859-L2860) · [Before (L3215-L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3215-L3219)

```diff
-     function qm(mm, Hm, Um) {
-       return Um.processor && Um.processor.finalizeShaders ? Um.processor.finalizeShaders(mm, Hm, Um.processingContext) : {
-         vertexCode: mm,
-         fragmentCode: Hm
-       }
+     function fg(mm, xm) {
+       return !!mm && !!mm.tagName && mm.tagName.toLowerCase() === xm.toLowerCase()
```

#### 147. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3223-L3233` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2864) · [Before (L3223-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3223-L3233)

```diff
-       const Hm = /defined\((.+)\)/.exec(mm);
-       if (Hm && Hm.length) return new Pm(Hm[1].trim(), "!" === mm[0]);
-       const Um = ["==", "!=", ">=", "<=", "<", ">"];
-       let dm = "",
-         xm = 0;
-       for (dm of Um)
-         if (xm = mm.indexOf(dm), xm > -1) break;
-       if (-1 === xm) return new Pm(mm);
-       const Am = mm.substring(0, xm).trim(),
-         Dm = mm.substring(xm + dm.length).trim();
-       return new hm(Am, dm, Dm)
+       return !!mm && 3 === mm.nodeType
```

#### 148. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3236-L3255` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2867-L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2867-L2868) · [Before (L3236-L3255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3236-L3255)

```diff
-     function Xm(mm, Hm) {
-       const Um = new Dm,
-         dm = mm.substring(0, Hm);
-       let xm = mm.substring(Hm);
-       return xm = xm.substring(0, (xm.indexOf("//") + 1 || xm.length + 1) - 1).trim(), Um.testExpression = "#ifdef" === dm ? new Pm(xm) : "#ifndef" === dm ? new Pm(xm, !0) : function(mm) {
-         mm = mm.replace(km, "defined[$1]");
-         const Hm = Bm.infixToPostfix(mm),
-           Um = [];
-         for (const xm of Hm)
-           if ("||" !== xm && "&&" !== xm) Um.push(xm);
-           else if (Um.length >= 2) {
-           let mm = Um[Um.length - 1],
-             Hm = Um[Um.length - 2];
-           Um.length -= 2;
-           const dm = "&&" == xm ? new Fm : new Lm;
-           "string" === typeof mm && (mm = mm.replace(Rm, "defined($1)")), "string" === typeof Hm && (Hm = Hm.replace(Rm, "defined($1)")), dm.leftOperand = "string" === typeof Hm ? cm(Hm) : Hm, dm.rightOperand = "string" === typeof mm ? cm(mm) : mm, Um.push(dm)
- ... (4 more removed lines; see GitHub link above)
+     function Ug(mm) {
+       return !!mm && 11 === mm.nodeType && Gg(mm.host)
```

#### 149. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3258-L3271` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2871-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2871-L2872) · [Before (L3258-L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3258-L3271)

```diff
-     function tm(mm, Hm, Um, xm) {
-       let Am;
-       for (; jm(mm, Um, xm);) {
-         Am = mm.currentLine;
-         const Dm = Am.substring(0, 5).toLowerCase();
-         if ("#else" === Dm) {
-           const Um = new dm;
-           return Hm.children.push(Um), void jm(mm, Um, xm)
-         }
-         if ("#elif" === Dm) {
-           const mm = Xm(Am, 5);
-           Hm.children.push(mm), Um = mm
-         }
-       }
+     function Ng(mm) {
+       return mm ? FQ(mm).split(/\s+/) : []
```

#### 150. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3274-L3317` → after: `L2875-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2875-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2875-L2881) · [Before (L3274-L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3274-L3317)

```diff
-     function jm(mm, Hm, Um) {
-       for (; mm.canRead;) {
-         mm.lineIndex++;
-         const xm = mm.currentLine;
-         if (xm.indexOf("#") >= 0) {
-           const dm = Mm.exec(xm);
-           if (dm && dm.length) {
-             switch (dm[0]) {
-               case "#ifdef": {
-                 const dm = new Am;
-                 Hm.children.push(dm);
-                 const Dm = Xm(xm, 6);
-                 dm.children.push(Dm), tm(mm, dm, Dm, Um);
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

#### 151. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3320-L3323` → after: `L2884-L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2884-L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2884-L2896) · [Before (L3320-L3323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3320-L3323)

```diff
-     function Zm(mm, Hm, Um, Am) {
-       const Dm = new dm,
-         Bm = new xm;
-       return Bm.lineIndex = -1, Bm.lines = mm.split("\n"), jm(Bm, Dm, Am), Dm.process(Hm, Um, Am)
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

#### 152. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3326-L3333` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2899-L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2899-L2900) · [Before (L3326-L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3326-L3333)

```diff
-     function Cm(mm, Hm) {
-       const Um = mm.defines,
-         dm = {};
-       for (const xm of Um) {
-         const mm = xm.replace("#define", "").replace(";", "").trim().split(" ");
-         dm[mm[0]] = mm.length > 1 ? mm[1] : ""
-       }
-       return 0 === mm.processor?.shaderLanguage && (dm.GL_ES = "true"), dm.__VERSION__ = mm.version, dm[mm.platformName] = "true", (0, am.f)(dm, Hm?.isNDCHalfZRange, Hm?.useReverseDepthBuffer, Hm?.useExactSrgbConversions), dm
+     function Eg(mm) {
+       return rQ(mm) ? null : FQ(mm).split(/(\s+)/).filter((mm => VY(mm))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 153. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3336-L3380` → after: `L2903-L2908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2903-L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2903-L2908) · [Before (L3336-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3336-L3380)

```diff
-     function nm(mm, Hm, Um) {
-       let dm;
-       for (pm.length = 0; null !== (dm = lm.exec(mm));) pm.push(dm);
-       let xm = [mm],
-         Am = !1;
-       for (const Bm of pm) {
-         let mm = Bm[1];
-         if (-1 !== mm.indexOf("__decl__") && (mm = mm.replace(Im, ""), Hm.supportsUniformBuffers && (mm = mm.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), mm += "Declaration"), !Hm.includesShadersStore[mm]) {
-           const dm = Hm.shadersRepository + "ShadersInclude/" + mm + ".fx";
-           return void om.loadFile(dm, (dm => {
-             Hm.includesShadersStore[mm] = dm, nm(xm.join(""), Hm, Um)
-           }))
-         } {
-           let Um = Hm.includesShadersStore[mm];
-           if (Bm[2]) {
-             const mm = Bm[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function Bg(mm) {
+       let xm = "";
+       return gY(mm) && !YY(mm) && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
+         var Qm;
+         hg(mm) && mm.textContent && (xm += null !== (Qm = Eg(mm.textContent)) && void 0 !== Qm ? Qm : "")
+       })), FQ(xm)
```

#### 154. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3382-L3385` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2910-L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2910-L2913) · [Before (L3382-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3382-L3385)

```diff
-     const om = {
-       loadFile: (mm, Hm, Um, dm, xm, Am) => {
-         throw (0, bm.j)("FileTools")
-       }
+ 
+     function pg(mm) {
+       var xm;
+       return kQ(mm.target) ? mm.srcElement || null : (null === (xm = mm.target) || void 0 === xm ? void 0 : xm.shadowRoot) ? mm.composedPath()[0] || null : mm.target || null
```

#### 155. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3387-L3423` → after: `L2915-L2922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2915-L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2915-L2922) · [Before (L3387-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3387-L3423)

```diff
-   },
-   44204: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
-     });
-     class dm {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Hm = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Hm, !mm && (mm = Hm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
-         this.set(mm)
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

#### 156. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3439` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2927-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2927-L2930) · [Before (L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Hm ? Hm + "\n" : "") + mm
+       if (kQ(xm)) return !0;
+       for (const Qm of mm)
+         if (xm.some((mm => Mg(Qm, mm)))) return !0;
+       return !1
```

#### 157. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3442-L3446` → after: `L2933-L2944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2933-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2933-L2944) · [Before (L3442-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3442-L3446)

```diff
-     function Dm(mm, Hm, Um, Am, Dm, Bm, Pm) {
-       const Lm = Pm || xm.loadFile;
-       if (!Lm) throw (0, dm.j)("FileTools");
-       return Lm(mm, Hm, Um, Am, Dm, Bm)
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

#### 158. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3448-L3452` → after: `L2946-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2946-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2946-L2957) · [Before (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3448-L3452)

```diff
-     function Bm(mm, Hm, Um, dm) {
-       if (mm) return Hm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Um ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(dm ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let mm = "";
-         return Hm && (mm += "#define IS_NDC_HALF_ZRANGE"), Um && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), dm && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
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

#### 159. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3457-L3499` → after: `L2964-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2964-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2964-L3004) · [Before (L3457-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3457-L3499)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         dm = arguments.length > 3 ? arguments[3] : void 0;
-       switch (mm) {
-         case 3: {
-           const mm = new Int8Array(Hm);
-           return dm && mm.set(new Int8Array(dm)), mm
-         }
-         case 0: {
-           const mm = new Uint8Array(Hm);
-           return dm && mm.set(new Uint8Array(dm)), mm
-         }
-         case 4: {
-           const mm = "number" !== typeof Hm ? new Int16Array(Hm) : new Int16Array(Um ? Hm / 2 : Hm);
-           return dm && mm.set(new Int16Array(dm)), mm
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

#### 160. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3501-L3572` → after: `L3006-L3049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3006-L3049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3006-L3049) · [Before (L3501-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3501-L3572)

```diff
-   },
-   44157: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Nm
-     });
-     var dm = Um(44085),
-       xm = Um(44105),
-       Am = Um(44094),
-       Dm = Um(44114),
-       Bm = Um(44162),
-       Pm = Um(44164);
-     class Lm {
-       constructor() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, mm && this.reset()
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

#### 161. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3575-L3662` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3054-L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3054-L3056) · [Before (L3575-L3662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3575-L3662)

```diff
-     class Fm {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(mm) {
-         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(mm) {
-         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function YY(mm) {
+       return !!(fg(mm, "input") && !["button", "checkbox", "submit", "reset"].includes(mm.type) || fg(mm, "select") || fg(mm, "textarea") || "true" === mm.getAttribute("contenteditable"))
```

#### 162. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3664-L3741` → after: `L3058-L3070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3058-L3070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3058-L3070) · [Before (L3664-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3664-L3741)

```diff
-     class hm {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = hm.ALWAYS, this.opStencilFail = hm.KEEP, this.opDepthFail = hm.KEEP, this.opStencilDepthPass = hm.REPLACE, this.backFunc = hm.ALWAYS, this.backOpStencilFail = hm.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(mm) {
-         this.func = mm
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

#### 163. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3751-L3756` → after: `L3075-L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3075-L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3075-L3104) · [Before (L3751-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3751-L3756)

```diff
-     function Im(mm, Hm) {
-       if (Hm) {
-         const {
-           requestAnimationFrame: Um
-         } = Hm;
-         if ("function" === typeof Um) return Um(mm)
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

#### 164. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3758-L3764` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3106) · [Before (L3758-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3758-L3764)

```diff
-       if ((0, Rm.k)()) {
-         const {
-           requestAnimationFrame: Um
-         } = Hm || window;
-         if ("function" === typeof Um) return Um(mm)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(mm);
-       return setTimeout(mm, 16)
+       return !0
```

#### 165. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3766-L3874` → after: `L3108-L3122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3108-L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3108-L3122) · [Before (L3766-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3766-L3874)

```diff
-     class Nm {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(mm) {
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

#### 166. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3876` → after: `L3124-L3145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3124-L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3124-L3145) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3876)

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

#### 167. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3878-L3879` → after: `L3147-L3166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3147-L3166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3147-L3166) · [Before (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm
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

#### 168. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3881-L3882` → after: `L3168-L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3168-L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3168-L3175) · [Before (L3881-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3881-L3882)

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

#### 169. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3884-L3887` → after: `L3177-L3178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3177-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3177-L3178) · [Before (L3884-L3887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3884-L3887)

```diff
-       stopRenderLoop(mm) {
-         if (!mm) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const Hm = this._activeRenderLoops.indexOf(mm);
-         Hm >= 0 && (this._activeRenderLoops.splice(Hm, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, JY.info("stopping..."))
```

#### 170. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3889-L3896` → after: `L3180-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3180-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3180-L3305) · [Before (L3889-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: mm
-             } = this.customAnimationFrameRequester;
-             mm && mm(this.customAnimationFrameRequester.sUm), delete this.customAnimationFrameRequester.sUm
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

#### 171. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3908-L3929` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3308-L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3308-L3320) · [Before (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3908-L3929)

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
-       set maxFPS(mm) {
-         this._maxFPS = mm, void 0 !== mm && (this._minFrameTime = mm <= 0 ? Number.MAX_VALUE : 1e3 / mm)
-       }
-       _isOverFrameTime(mm) {
-         if (!mm || void 0 === this._maxFPS) return !1;
-         const Hm = mm - this._lastFrameTime;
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

#### 172. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3931-L3937` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3322-L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3322-L3324) · [Before (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3931-L3937)

```diff
-       }
-       _renderLoop(mm) {
-         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
-           (0, this._activeRenderLoops[mm])()
+         destroy() {
+           var mm;
+           null === (mm = this._unsubscribeSessionId) || void 0 === mm || mm.call(this), this._unsubscribeSessionId = void 0
```

#### 173. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3939-L4048` → after: `L3326-L3348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3326-L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3326-L3348) · [Before (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(mm, Hm) {
-         return Im(mm, Hm)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.sUm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(mm) {
-         -1 === this._activeRenderLoops.indexOf(mm) && (this._activeRenderLoops.push(mm), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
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

#### 174. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4050-L4070` → after: `L3350-L3352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3350-L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3350-L3352) · [Before (L4050-L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4050-L4070)

```diff
-           if (hm) {
-             const mm = async mm => {
-               try {
-                 await Hm(mm)
-               } catch (Um) {
-                 Zm("Failed to parse texture data", Um)
-               }
-             };
-             hm instanceof ArrayBuffer ? mm(new Uint8Array(hm)) : ArrayBuffer.isView(hm) ? mm(hm) : Pm && Pm("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(mm, (async mm => {
-             try {
-               await Hm(new Uint8Array(mm))
-             } catch (Um) {
-               Zm("Failed to parse texture data", Um)
-             }
-           }), void 0, dm ? dm.offlineProvider : void 0, !0, ((mm, Hm) => {
- ... (5 more removed lines; see GitHub link above)
+           let am = {
+             $pageview_id: xm,
+             $prev_pageview_id: Qm.pageViewId
```

#### 175. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4072-L4076` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3354-L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3354-L3382) · [Before (L4072-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4072-L4076)

```diff
-           !pm || Km ? hm && ("string" === typeof hm.decoding || hm.close) ? Um(hm) : Nm._FileToolsLoadImage(mm || "", Um, Zm, dm ? dm.offlineProvider : null, lm, Qm.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof hm || hm instanceof ArrayBuffer || ArrayBuffer.isView(hm) || hm instanceof Blob ? Nm._FileToolsLoadImage(hm, Um, Zm, dm ? dm.offlineProvider : null, lm, Qm.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : hm && Um(hm)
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

#### 176. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4078-L4277` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3384-L3629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3384-L3629) · [Before (L4078-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4078-L4277)

```diff
-         return Qm
-       }
-       _rebuildBuffers() {
-         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Rm.f)() ? document : null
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

#### 177. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4279-L4281` → after: `L3631-L3654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3631-L3654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3631-L3654) · [Before (L4279-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4279-L4281)

```diff
-       }
-       static GetCompatibleTextureLoader(mm, Hm) {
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

#### 178. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4284-L4304` → after: `L3657-L3669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3657-L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3657-L3669) · [Before (L4284-L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4284-L4304)

```diff
-     Nm._RenderPassIdCounter = 0, Nm._RescalePostProcessFactory = null, Nm.CollisionsEpsilon = .001, Nm.QueueNewFrame = Im
-   },
-   44070: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Km
-     });
-     var dm = Um(44079),
-       xm = Um(44094),
-       Am = Um(44097),
-       Dm = Um(44164);
-     class Bm {
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new Pm(mm)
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

#### 179. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4306` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3671) · [Before (L4306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4306)

```diff
-           this._lastFrameTimeMs = mm
+           return xm
```

#### 180. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4308-L4384` → after: `L3673-L3675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3673-L3675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3673-L3675) · [Before (L4308-L4384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4308-L4384)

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
-         const mm = this._rollingFrameTime.history(0);
-         return 0 === mm ? 0 : 1e3 / mm
- ... (61 more removed lines; see GitHub link above)
+         return 0
+       },
+       BY = (mm, xm) => {
```

#### 181. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4386-L4388` → after: `L3677-L3683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3677-L3683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3677-L3683) · [Before (L4386-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4386-L4388)

```diff
-           Am = Um.getBoundingClientRect().top - Hm.getBoundingClientRect().top, Um.style.verticalAlign = "baseline", xm = Um.getBoundingClientRect().top - Hm.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(dm)
+           let Qm;
+           return JSON.stringify(mm, ((mm, xm) => {
+             var am;
+             return wQ(xm) ? (null !== (am = Qm) && void 0 !== am || (Qm = new WeakMap), Qm.has(xm) || Qm.set(xm, zn(xm)), Qm.get(xm)) : "bigint" == typeof xm ? xm.toString() : xm
+           }), xm)
+         } catch (xm) {
+           return VQ(mm)
```

#### 182. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4390-L4418` → after: `L3685-L3698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3685-L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3685-L3698) · [Before (L4390-L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4390-L4418)

```diff
-         const Dm = {
-           ascent: xm,
-           height: Am,
-           descent: Am - xm
-         };
-         return Rm(Dm) ? Dm : null
-       }(mm);
-       if (Hm) return Hm;
-       const Um = function(mm) {
-         let Hm = null;
-         try {
-           "undefined" !== typeof OffscreenCanvas ? Hm = new OffscreenCanvas(64, 64) : (0, am.f)() && "function" === typeof document.createElement && (Hm = document.createElement("canvas"), Hm.width = 64, Hm.height = 64);
-           const Um = Hm?.getContext("2d");
-           if (!Um) return null;
-           Um.font = mm;
-           const dm = Um.measureText("Hg"),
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

#### 183. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4420-L4431` → after: `L3700-L3722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3700-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3700-L3722) · [Before (L4420-L4431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4420-L4431)

```diff
-       }(mm);
-       return Um || function(mm) {
-         const Hm = Math.max(1, function(mm) {
-             const Hm = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(mm || ""));
-             return Hm ? Number(Hm[1]) : 16
-           }(mm)),
-           Um = .8 * Hm,
-           dm = .2 * Hm;
-         return {
-           ascent: Um,
-           height: Um + dm,
-           descent: dm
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

#### 184. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4433` → after: `L3724-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3724-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3724-L3747) · [Before (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4433)

```diff
-       }(mm)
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

#### 185. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4436-L4437` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3750-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3750-L3756) · [Before (L4436-L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4436-L4437)

```diff
-     function Rm(mm) {
-       return Number.isFinite(mm.ascent) && Number.isFinite(mm.height) && Number.isFinite(mm.descent) && mm.height > 0
+     function CY(mm, xm) {
+       const Qm = jY.concat(xm || []),
+         am = {};
+       return pn(Qm, (function(xm) {
+         const Qm = lY(mm, xm);
+         am[xm] = Qm || null
+       })), am
```

#### 186. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4441-L4445` → after: `L3760-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3760-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3760-L3768) · [Before (L4441-L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4441-L4445)

```diff
-       if (mm.requestPointerLock) {
-         const Hm = mm.requestPointerLock();
-         Hm instanceof Promise ? Hm.then((() => {
-           mm.focus()
-         })).catch((() => {})) : mm.focus()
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

#### 187. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4453-L4467` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3774) · [Before (L4453-L4467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4453-L4467)

```diff
-       sm || (sm = !0, bm.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, bm.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, bm.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, bm.e.prototype.getAspectRatio = function(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Um = mm.viewport;
-         return this.getRenderWidth(Hm) * Um.width / (this.getRenderHeight(Hm) * Um.height)
-       }, bm.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, bm.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return navigator.language || navigator.userLanguage
```

#### 188. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4469-L4490` → after: `L3776-L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3776-L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3776-L3794) · [Before (L4469-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4469-L4490)

```diff
-     var Mm = Um(44212);
-     class Km extends Am.ThinEngine {
-       static get NpmPackage() {
-         return bm.e.NpmPackage
-       }
-       static get Version() {
-         return bm.e.Version
-       }
-       static get Instances() {
-         return xm.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return xm.e.LastCreatedEngine
-       }
-       static get LastCreatedScene() {
-         return xm.e.LastCreatedScene
- ... (6 more removed lines; see GitHub link above)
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

#### 189. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4492-L4493` → after: `L3796-L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3796-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3796-L3813) · [Before (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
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

#### 190. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4495-L4496` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3815-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3815-L3817) · [Before (L4495-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       if (am) {
+         const mm = RY(am);
+         Mn(nm, mm)
```

#### 191. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4498-L4552` → after: `L3819-L3826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3819-L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3819-L3826) · [Before (L4498-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4498-L4552)

```diff
-       constructor(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         pm(), (0, Mm.e)(), super(mm, Hm, Um, dm), this._performanceMonitor = new Bm, this._drawCalls = new Im.e, mm && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(mm) {
-         super._sharedInit(mm),
-           function(mm, Hm, Um) {
-             mm._onCanvasFocus = () => {
-               mm.onCanvasFocusObservable.notifyObservers(mm)
-             }, mm._onCanvasBlur = () => {
-               mm.onCanvasBlurObservable.notifyObservers(mm)
-             }, mm._onCanvasContextMenu = Hm => {
-               mm.disableContextMenu && Hm.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       return nm
+     }
+ 
+     function Ov() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (am) {
+         return
```

#### 192. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4554-L4555` → after: `L3828-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3828-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3828-L3900) · [Before (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4554-L4555)

```diff
-       switchFullscreen(mm) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(mm)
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
+ ... (57 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4557-L4561` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3902-L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3902-L3903) · [Before (L4557-L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4557-L4561)

```diff
-       enterFullscreen(mm) {
-         this.isFullscreen || (this._pointerLockRequested = mm, this._renderingCanvas && function(mm) {
-           const Hm = mm.requestFullscreen || mm.webkitRequestFullscreen;
-           Hm && Hm.call(mm)
-         }(this._renderingCanvas))
+       onCrossTabFeatureFlagChange(mm) {
+         return this._crossTabFeatureFlagHandlers.add(mm), () => this._crossTabFeatureFlagHandlers.delete(mm)
```

#### 194. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4563-L4567` → after: `L3905-L3906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3905-L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3905-L3906) · [Before (L4563-L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const mm = document;
-           document.exitFullscreen ? document.exitFullscreen() : mm.webkitCancelFullScreen && mm.webkitCancelFullScreen()
-         }()
+       destroy() {
+         this._onStorage && Cx && (Cx.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 195. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4569-L4570` → after: `L3908-L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3908-L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3908-L3923) · [Before (L4569-L4570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4569-L4570)

```diff
-       setDitheringState(mm) {
-         mm ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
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
+         if (Om && this._hasCrossTabFeatureFlagIdentityMismatch(Om)) return !1;
+         const nm = this._mergeCrossTabFeatureFlagProperties(Qm, xm, Xm);
+         return xm === cv && this._splitStorage && !bv(this._partitionProps().main, Qm) || this._rememberCrossTabStorageFingerprint(Qm, xm, !0, am), nm
```

#### 196. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4572-L4573` → after: `L3925-L3928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3925-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3925-L3928) · [Before (L4572-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4572-L4573)

```diff
-       setRasterizerState(mm) {
-         mm ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _hasCrossTabFeatureFlagIdentityMismatch(mm) {
+         const xm = this.props[km],
+           Qm = mm[km];
+         return !kQ(xm) && !kQ(Qm) && xm !== Qm
```

#### 197. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4575-L4577` → after: `L3930-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3930-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3930-L3937) · [Before (L4575-L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4575-L4577)

```diff
-       setDirectViewport(mm, Hm, Um, dm) {
-         const xm = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(mm, Hm, Um, dm), xm
+       _rememberCrossTabStorageFingerprint(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(xm);
+         Xm.storageValue = am, xm !== cv && (Xm.persisted = Qm);
+         try {
+           Xm.fingerprint = this._entryFingerprint(mm, xm)
+         } catch (mm) {
+           Xm.fingerprint = void 0
+         }
```

#### 198. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4579-L4580` → after: `L3939-L3979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3939-L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3939-L3979) · [Before (L4579-L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4579-L4580)

```diff
-       scissorClear(mm, Hm, Um, dm, xm) {
-         this.enableScissor(mm, Hm, Um, dm), this.clear(xm, !0, !0, !0), this.disableScissor()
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

#### 199. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4582-L4584` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3981-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3981-L3984) · [Before (L4582-L4584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4582-L4584)

```diff
-       getVertexShaderSource(mm) {
-         const Hm = this._gl.getAttachedShaders(mm);
-         return Hm ? this._gl.getShaderSource(Hm[0]) : null
+       _setCrossTabFeatureFlagChangesPending(mm, xm) {
+         this._pendingCrossTabFeatureFlagChanges.set(mm, xm);
+         const Qm = UY(mm);
+         (null == Qm ? void 0 : Qm.volatile) || (this._slotWriteState((this._splitStorage ? null == Qm ? void 0 : Qm.storageGroup : void 0) || cv).fingerprint = void 0, this._markGroupDirty(mm))
```

#### 200. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4586-L4588` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3986-L3987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3986-L3987) · [Before (L4586-L4588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4586-L4588)

```diff
-       getFragmentShaderSource(mm) {
-         const Hm = this._gl.getAttachedShaders(mm);
-         return Hm ? this._gl.getShaderSource(Hm[1]) : null
+       _markAllCrossTabFeatureFlagChangesPending() {
+         Kv.forEach((mm => this._pendingCrossTabFeatureFlagChanges.set(mm, !0)))
```

#### 201. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4590-L4591` → after: `L3989-L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3989-L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3989-L4004) · [Before (L4590-L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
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

#### 202. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4593-L4596` → after: `L4006-L4019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4006-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4006-L4019) · [Before (L4593-L4596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const mm of this.scenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         for (const mm of this._virtualScenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         super._rebuildBuffers()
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

#### 203. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4598-L4599` → after: `L4021-L4074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4021-L4074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4021-L4074) · [Before (L4598-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4598-L4599)

```diff
-       getFontOffset(mm) {
-         return km(mm)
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
+ ... (38 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4601-L4602` → after: `L4076-L4077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4076-L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4076-L4077) · [Before (L4601-L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && lm(this._renderingCanvas)
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 205. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4604-L4605` → after: `L4079-L4127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4079-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4079-L4127) · [Before (L4604-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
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

#### 206. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4607-L4608` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4129-L4130) · [Before (L4607-L4608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4607-L4608)

```diff
-       beginFrame() {
-         this._measureFps(), super.beginFrame()
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[cv], this._writeNow(!0))
```

#### 207. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4610-L4660` → after: `L4132-L4204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4132-L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4132-L4204) · [Before (L4610-L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4610-L4660)

```diff
-       _deletePipelineContext(mm) {
-         const Hm = mm;
-         Hm && Hm.program && Hm.transformFeedback && (this.deleteTransformFeedback(Hm.transformFeedback), Hm.transformFeedback = null), super._deletePipelineContext(mm)
-       }
-       createShaderProgram(mm, Hm, Um, dm, xm) {
-         let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         xm = xm || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const Dm = super.createShaderProgram(mm, Hm, Um, dm, xm, Am);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), Dm
-       }
-       _createShaderProgram(mm, Hm, Um, dm) {
-         let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Am = dm.createProgram();
-         if (mm.program = Am, !Am) throw new Error("Unable to create program");
-         if (dm.attachShader(Am, Hm), dm.attachShader(Am, Um), this.webGLVersion > 1 && xm) {
-           const Hm = this.createTransformFeedback();
- ... (35 more removed lines; see GitHub link above)
+       _endCookieSyncSuppression() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           mm ? this._publishSuppressedCookieSnapshot() : kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
+       }
+       isDisabled() {
+         return !!this._disabled
+       }
+       _buildStorage(mm) {
+         -1 === gv.indexOf(mm.persistence.toLowerCase()) && (In.critical("Unknown persistence type " + mm.persistence + "; falling back to localStorage+cookie"), mm.persistence = "localStorage+cookie");
+         const xm = function() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+ ... (57 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4662-L4664` → after: `L4206-L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4206-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4206-L4245) · [Before (L4662-L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/338.js#L4662-L4664)

```diff
-             Bm = this._rescalePostProcess.getEffect();
-           Bm ? Bm.executeWhenCompiled(Dm) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((mm => {
-             mm.executeWhenCompiled(Dm)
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
