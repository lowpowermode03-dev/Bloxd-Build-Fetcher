export const id = 72;
export const ids = [72];
export const modules = {
  42722: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      SessionReplayRecorder: () => IF
    });
    const kV = {
        maxFps: 10,
        bitrate: 89e4,
        minBitrate: 5e5,
        maxMacroblocks: 3600,
        keyframeIntervalMs: 2e3,
        segmentDurationMs: 3e4,
        manifestIntervalMs: 3e4,
        partDurationMs: 4e3,
        captureBudgetMsPerSecond: 20,
        captureFrameCostFloorMs: .6,
        softwareEncoderPlatforms: ["windows", "macos"],
        videoFrameGrabPlatforms: ["android"],
        streamGrabEngines: ["gecko"],
        lowMemoryVideo: {}
      },
      iV = {
        ...kV,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        lowMemoryVideo: {
          maxFps: 4,
          bitrate: 96e3,
          minBitrate: 24e3,
          maxMacroblocks: 510
        }
      },
      lV = {
        desktop: kV,
        mobile: {
          ...iV,
          maxFps: 5
        },
        tablet: iV
      };
    var fV = FV(5734),
      KV = FV(1841),
      yV = FV(27),
      IV = FV(39055);
    const dV = [2, 4, 9, 3],
      XV = fV.d,
      MV = [XV.MouseInteraction, XV.MouseMove, XV.TouchMove],
      LV = [XV.MouseMove, XV.MouseInteraction, XV.Scroll, XV.ViewportResize, XV.Input, XV.TouchMove, XV.MediaInteraction, XV.Drag],
      jV = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function RV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return !1;
      const GV = VV.timestamp;
      return "number" === typeof GV && GV > 0 && GV <= 864e13
    }

    function eV(VV) {
      var GV;
      return VV.type === fV.c.IncrementalSnapshot ? null === (GV = VV.data) || void 0 === GV ? void 0 : GV.source : void 0
    }
    class gV {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(VV) {
        this.eventCount++;
        const GV = eV(VV);
        this.timestamps.push(VV.timestamp), this.active.push(function(VV) {
          var GV;
          return LV.includes(eV(VV)) || VV.type === fV.c.Custom && (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.tag) === fV.k.active
        }(VV));
        const FV = function(VV) {
          var GV;
          const FV = VV.data;
          if (VV.type === fV.c.Custom && "$json_ld" === (null === FV || void 0 === FV ? void 0 : FV.tag)) return;
          const kV = "string" === typeof(null === FV || void 0 === FV ? void 0 : FV.href) ? FV.href.trim() : void 0,
            iV = "string" === typeof(null === FV || void 0 === FV || null === (GV = FV.payload) || void 0 === GV ? void 0 : GV.href) ? FV.payload.href.trim() : void 0;
          return kV || iV || void 0
        }(VV);
        FV && this.addUrl(FV), GV === XV.MouseInteraction && dV.includes(VV.data.type) && this.clickCount++, GV === XV.Input && this.keypressCount++, MV.includes(GV) && this.mouseActivityCount++;
        const kV = VV.data;
        if (VV.type === fV.c.Plugin && "rrweb/console@1" === (null === kV || void 0 === kV ? void 0 : kV.plugin)) {
          var iV;
          const VV = jV.get(null === (iV = kV.payload) || void 0 === iV ? void 0 : iV.level);
          "warn" === VV ? this.consoleWarnCount++ : "error" === VV ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(VV) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: VV,
          clickCount: this.clickCount,
          keypressCount: this.keypressCount,
          mouseActivityCount: this.mouseActivityCount,
          activeMs: this.activeMs(),
          consoleLogCount: this.consoleLogCount,
          consoleWarnCount: this.consoleWarnCount,
          consoleErrorCount: this.consoleErrorCount,
          firstUrl: this.firstUrl,
          urls: [...this.urls]
        }
      }
      addUrl(VV) {
        const GV = VV.slice(0, IV.n);
        this.firstUrl ??= GV, this.urls.size < IV.m && !this.urls.has(GV) && this.urlsLength + GV.length <= IV.l && (this.urls.add(GV), this.urlsLength += GV.length)
      }
      activeMs() {
        var VV;
        const GV = this.timestamps.map(((VV, GV) => GV)).sort(((VV, GV) => this.timestamps[VV] - this.timestamps[GV]));
        let FV = 0,
          kV = null,
          iV = 0;
        for (const fV of GV) {
          const VV = this.timestamps[fV],
            GV = this.active[fV],
            KV = !kV || GV && !kV.isActive || kV.isActive && iV + 5e3 < VV;
          var lV;
          if (iV = GV ? VV : iV, KV) null !== (lV = kV) && void 0 !== lV && lV.isActive && (FV += Math.max(1, kV.end - kV.start)), kV = {
            start: VV,
            end: VV,
            isActive: GV
          };
          else kV.end = VV
        }
        return null !== (VV = kV) && void 0 !== VV && VV.isActive && (FV += Math.max(1, kV.end - kV.start)), Math.floor(FV)
      }
    }
    const YV = IV.h / 3;
    class wV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = VV, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gV, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(VV) {
        const GV = VV.events.filter(RV),
          FV = GV.map((GV => JSON.stringify([VV.windowId, GV]) + "\n"));
        if (0 === FV.length) return [];
        const kV = [],
          iV = FV.reduce(((VV, GV) => VV + GV.length), 0);
        !this.isEmpty && this.chars + iV > this.chunkChars && kV.push(this.finish());
        let lV = !1;
        return GV.forEach(((VV, GV) => {
          const iV = FV[GV];
          !this.isEmpty && this.chars + iV.length > this.chunkChars && (kV.push(this.finish()), lV = !1), lV || (this.counter.addMessage(), lV = !0), this.counter.addEvent(VV), this.lines.push(iV), this.chars += iV.length, this.startMs = Math.min(this.startMs, VV.timestamp), this.endMs = Math.max(this.endMs, VV.timestamp), this.holdsSnapshot ||= VV.type === fV.c.FullSnapshot || VV.type === fV.c.Meta
        })), kV.filter((VV => null !== VV))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: VV,
          endMs: GV,
          counter: FV,
          holdsSnapshot: kV,
          chunkIndex: iV,
          tailedChars: lV
        } = this, fV = {
          text: this.lines.join(""),
          startMs: VV,
          endMs: GV,
          counter: FV,
          holdsSnapshot: kV,
          chunkIndex: iV,
          tailedChars: lV
        };
        return this.reset(), fV
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > YV) return null;
        const VV = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, VV
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gV, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function oV(VV) {
      let {
        text: GV
      } = VV;
      return GV.length <= YV
    }

    function OV(VV) {
      const {
        text: GV,
        startMs: FV,
        endMs: kV,
        counter: iV,
        chunkIndex: lV,
        tailedChars: fV
      } = VV;
      return fV !== GV.length && oV(VV) ? {
        chunkIndex: lV,
        fromChar: fV,
        text: GV.slice(fV),
        startMs: FV,
        endMs: kV,
        summary: iV.finish(0)
      } : null
    }

    function tV(VV, GV) {
      let {
        startMs: FV,
        endMs: kV,
        counter: iV,
        holdsSnapshot: lV
      } = VV, {
        bytes: fV,
        inflatedBytes: KV
      } = GV;
      return fV.byteLength > IV.e || KV > IV.h ? (console.warn(`Session replay: dropped a ${KV}-byte page recording chunk, over the size limits`), null) : {
        bytes: fV,
        startMs: FV,
        endMs: kV,
        summary: iV.finish(KV),
        holdsSnapshot: lV
      }
    }
    var qV = FV(42730);
    class AV {
      constructor(VV, GV, FV, kV, iV) {
        this.uploader = VV, this.timing = GV, this.journal = FV, this.packer = kV, this.exit = iV, this.writer = new wV, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(VV) {
        this.pack(this.writer.add(VV)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const GV = this.journal;
        null === GV || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const VV = this.writer.takeTail();
          null !== VV && GV.domTail(VV)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const VV = this.writer.finish();
        this.pack(null === VV ? [] : [VV])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const VV = this.packing[this.packing.length - 1];
        return void 0 !== VV ? new Promise((GV => {
          const FV = VV.onQueued;
          VV.onQueued = () => {
            null === FV || void 0 === FV || FV(), GV()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(VV) {
        const GV = VV.filter((VV => {
            const GV = function(VV) {
              let {
                text: GV
              } = VV;
              return GV.length <= IV.h || (console.warn(`Session replay: dropped a page recording chunk of ${GV.length} characters, over the size limits`), !1)
            }(VV);
            var FV;
            GV || (null === (FV = this.journal) || void 0 === FV || FV.domTailDropped(VV.chunkIndex));
            return GV
          })),
          FV = this.journalWorks() && GV.every((VV => oV(VV))) && this.packing.every((VV => VV.journalled));
        if (this.timing.packsNow(FV)) {
          for (const VV of GV) this.packing.push({
            text: VV,
            packed: null,
            journalled: this.tailHolds(VV)
          });
          for (const VV of [...this.packing]) this.packHere(VV);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const kV of GV) {
          const VV = null === this.journal ? null : OV(kV);
          null !== VV && this.journal.domTail(VV);
          const GV = {
            text: kV,
            packed: null,
            journalled: this.tailHolds(kV)
          };
          this.packing.push(GV), this.packer.pack(kV.text).then((VV => {
            GV.packed = VV, this.queuePacked()
          }), (() => {
            this.packHere(GV), this.queuePacked()
          }))
        }
      }
      packHere(VV) {
        const GV = this.packing.indexOf(VV);
        if (!(GV < 0)) try {
          VV.packed ??= (0, qV.c)(VV.text.text)
        } catch (iV) {
          var FV, kV;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", iV), this.packing.splice(GV, 1), null === (FV = this.journal) || void 0 === FV || FV.domTailDropped(VV.text.chunkIndex), null === (kV = VV.onQueued) || void 0 === kV || kV.call(VV)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(VV) {
        return this.journalWorks() && oV(VV)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: VV,
            packed: GV,
            onQueued: FV
          } = this.packing.shift();
          this.enqueue(VV.chunkIndex, tV(VV, GV)), null === FV || void 0 === FV || FV()
        }
      }
      enqueue(VV, GV) {
        var FV, kV;
        if (null === GV) return void(null === (kV = this.journal) || void 0 === kV || kV.domTailDropped(VV));
        const {
          startMs: iV,
          endMs: lV,
          summary: fV,
          holdsSnapshot: KV
        } = GV, yV = GV.bytes.buffer, IV = {
          startMs: iV,
          endMs: lV,
          byteLength: yV.byteLength,
          summary: fV
        }, dV = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: yV,
          meta: {
            type: "dom",
            chunk: IV
          },
          dropLast: KV
        };
        if (null !== (FV = this.exit) && void 0 !== FV && FV.takes(yV.byteLength)) return void this.exit.send(dV, VV);
        const XV = this.uploader.enqueue(dV);
        var MV, LV;
        null === XV ? null === (MV = this.journal) || void 0 === MV || MV.domTailDropped(VV) : null === (LV = this.journal) || void 0 === LV || LV.domQueued(XV, yV, IV, VV)
      }
    }
    var TV = FV(42742),
      cV = FV(42754),
      pV = FV(6223),
      aV = FV(42744),
      BV = FV(9686),
      mV = FV(42749),
      DV = FV(42766),
      CV = FV(42770),
      UV = FV(42774);

    function JV() {
      return (0, mV.b)().manifestUrl
    }
    const EV = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class uV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = GV, this.sendEnabled = FV, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...EV,
          ...kV
        };
        const iV = Math.round((0, aV.e)());
        this.manifest = {
          recordingId: VV,
          startedAtMs: iV,
          endedAtMs: iV,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(VV, GV, FV) {
        const kV = {
            sequence: VV,
            ...GV,
            startMs: Math.round(GV.startMs),
            endMs: Math.round(GV.endMs),
            ...null === FV ? {} : {
              parts: FV
            }
          },
          iV = this.manifest.videoSegments.findIndex((GV => GV.sequence === VV)); - 1 === iV ? this.manifest.videoSegments.push(kV) : this.manifest.videoSegments[iV] = kV, this.sendSoon()
      }
      setStill(VV, GV) {
        var FV, kV;
        VV > (null !== (FV = null === (kV = this.manifest.still) || void 0 === kV ? void 0 : kV.atMs) && void 0 !== FV ? FV : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(VV),
          sequence: GV
        }, this.sendSoon())
      }
      addTelemetrySegment(VV, GV, FV) {
        this.manifest.telemetrySegments.push({
          sequence: VV,
          startMs: Math.round(GV),
          endMs: Math.round(FV)
        }), this.sendSoon()
      }
      addDomSegment(VV) {
        this.pendingDom.add(VV), this.sendSoon(2e3)
      }
      addCreatorGrant(VV, GV) {
        this.creatorGrants.set(VV, GV)
      }
      gameJoined(VV) {
        this.gameLeft(), this.manifest.games.push({
          ...VV,
          joinedAtMs: Math.round((0, aV.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(VV) {
        const GV = this.manifest.games.at(-1);
        return !(!GV || (null === VV ? null !== GV.leftAtMs : GV.gameNameWithVariation !== VV)) && (GV.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(VV) {
        const GV = this.manifest.games.at(-1);
        GV && null === GV.leftAtMs && (GV[VV] = !0)
      }
      updateCurrentStay(VV) {
        var GV, FV, kV;
        const iV = this.manifest.games.at(-1);
        if (!iV || null !== iV.leftAtMs) return !1;
        const lV = (0, BV.m)(iV.furthestStep, VV.furthestStep),
          fV = Math.max(null !== (GV = iV.unboundKeyPresses) && void 0 !== GV ? GV : 0, null !== (FV = VV.unboundKeyPresses) && void 0 !== FV ? FV : 0);
        return (lV !== iV.furthestStep || fV !== (null !== (kV = iV.unboundKeyPresses) && void 0 !== kV ? kV : 0)) && (void 0 !== lV && (iV.furthestStep = lV), fV > 0 && (iV.unboundKeyPresses = fV), !0)
      }
      gameLeft() {
        const VV = this.manifest.games.at(-1);
        VV && null === VV.leftAtMs && (VV.leftAtMs = Math.round((0, aV.e)()))
      }
      sendSoon() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(VV, (() => []))
      }
      sendShortly(VV) {
        this.schedule(1e3, VV)
      }
      send() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var GV;
        if (this.sending) return void(this.queuedSend = rV(null !== (GV = this.queuedSend) && void 0 !== GV ? GV : [], VV));
        const FV = this.prepareSend(VV);
        null !== FV && (this.sending = !0, this.postInTurn(FV).then((VV => {
          this.sending = !1, this.retries = "retryLater" === VV ? this.retries + 1 : 0;
          const GV = this.queuedSend;
          null !== GV ? (this.queuedSend = null, this.send(GV)) : "retryLater" === VV && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: FV
          }
          of null !== (GV = this.prepareSend(VV)) && void 0 !== GV ? GV : []) {
          var GV;
          DV.f.sendBeacon(JV(), JSON.stringify(FV)) || (0, CV.d)(JV(), FV)
        }
      }
      async postInTurn(VV) {
        for (const {
            request: GV,
            items: FV
          }
          of VV) {
          const VV = await (0, CV.d)(JV(), GV);
          if ("retryLater" === VV) return VV;
          for (const GV of FV) GV.ack("uploaded" === VV);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(VV, GV) {
        const FV = Date.now() + VV;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= FV) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const kV = setTimeout((() => {
          this.send(GV())
        }), VV);
        this.sendTimer = {
          timer: kV,
          dueMs: FV
        }
      }
      prepareSend(VV) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, aV.e)());
        const GV = this.pendingItems(VV);
        return this.options.onSend({
          ...this.manifest,
          games: GV.flatMap((VV => "games" === VV.list ? [VV.value] : []))
        }), (0, UV.c)(this.requestBase(this.manifest.endedAtMs), GV)
      }
      requestBase(VV) {
        const {
          recordingId: GV,
          startedAtMs: FV,
          still: kV
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: GV,
            startedAtMs: FV,
            endedAtMs: VV,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === kV ? {} : {
              still: kV
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(VV) {
        const GV = [];
        for (const kV of this.creatorGrants.values()) this.ackedGrants.has(kV) || GV.push({
          list: "creatorGrants",
          value: kV,
          ack: () => {
            this.ackedGrants.add(kV)
          }
        });
        for (const kV of this.manifest.games) {
          const VV = JSON.stringify(kV);
          this.ackedGames.get(kV) !== VV && GV.push({
            list: "games",
            value: {
              ...kV
            },
            ack: () => {
              this.ackedGames.set(kV, VV)
            }
          })
        }
        for (const kV of this.manifest.videoSegments) this.ackedVideo.get(kV.sequence) !== kV && GV.push({
          list: "videoSegments",
          value: kV,
          ack: VV => {
            this.ackedVideo.set(kV.sequence, kV), VV && this.options.onListed({
              list: "videoSegments",
              value: kV
            })
          }
        });
        const FV = new Set;
        for (const kV of this.manifest.telemetrySegments) FV.add(kV.sequence), this.ackedTelemetry.has(kV) || GV.push({
          list: "telemetrySegments",
          value: kV,
          ack: VV => {
            this.ackedTelemetry.add(kV), VV && this.options.onListed({
              list: "telemetrySegments",
              value: kV
            })
          }
        });
        for (const kV of this.pendingDom) GV.push({
          list: "domSegments",
          value: kV,
          ack: VV => {
            this.pendingDom.delete(kV), VV && this.options.onListed({
              list: "domSegments",
              value: kV
            })
          }
        });
        for (const kV of rV([], VV)) FV.has(kV.sequence) || GV.push({
          list: "telemetrySegments",
          value: kV,
          ack: () => {}
        });
        return GV
      }
    }

    function rV(VV, GV) {
      const FV = [...VV];
      for (const kV of GV) FV.some((VV => VV.sequence === kV.sequence)) || FV.push({
        sequence: kV.sequence,
        startMs: Math.round(kV.startMs),
        endMs: Math.round(kV.endMs)
      });
      return FV
    }
    class ZV {
      constructor(VV, GV, FV, kV) {
        this.manifest = VV, this.uploader = GV, this.journal = FV, this.leaving = kV
      }
      takes(VV) {
        return this.leaving() && VV <= cV.d
      }
      send(VV, GV) {
        var FV;
        const kV = this.uploader.takeSequence("dom"),
          {
            chunk: iV
          } = VV.meta;
        null === (FV = this.journal) || void 0 === FV || FV.domQueued(kV, VV.bytes, iV, GV);
        const lV = this.manifest.requestBase(Math.max(Math.round((0, aV.e)()), iV.endMs)),
          fV = {
            ...lV,
            manifest: {
              ...lV.manifest,
              domSegments: [{
                sequence: kV,
                ...iV
              }]
            },
            domChunks: [(0, pV.f)(new Uint8Array(VV.bytes))]
          };
        (0, CV.d)(JV(), fV).then((GV => {
          var FV;
          "uploaded" === GV ? null === (FV = this.journal) || void 0 === FV || FV.domSettled(kV) : this.uploader.enqueue({
            ...VV,
            sequence: kV
          })
        }))
      }
    }
    var WV = FV(5877),
      vV = FV(116),
      SV = FV(130),
      PV = FV(36),
      HV = FV(7304);
    const nV = {
      logStats: !1
    };

    function xV(VV) {
      const GV = PV.j.getItem(VV);
      return "number" === typeof GV && Number.isFinite(GV) ? GV : null
    }

    function sV(VV, GV, FV, kV) {
      const iV = PV.j.getItem(VV);
      return iV === GV ? [(0, vV.getOperatingSystem)()] : iV === FV ? [] : kV
    }

    function NV(VV) {
      const GV = PV.j.getItem("replayGrab");
      return "stream" === GV ? [(0, WV.e)()] : "videoFrame" === GV || "bitmap" === GV ? [] : VV
    }
    var zV = FV(39050),
      bV = FV(1591),
      hV = FV(42778),
      QV = FV(42783);

    function VG(VV) {
      return `replayJoiner/${VV}`
    }
    class GG {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DV.f;
        this.baseUrl = VV, this.keepalive = GV
      }
      postPart(VV, GV) {
        const FV = (0, hV.g)(VV, GV),
          kV = zV.w + (0, zV.C)(FV.size);
        return this.post(zV.k, FV, FV.size, kV, VV.sequence)
      }
      finish(VV) {
        const GV = JSON.stringify(VV);
        return this.post(zV.d, GV, (0, DV.h)(GV), 2 * zV.w, VV.sequence)
      }
      release(VV) {
        return !this.keepalive.isInFlight(VG(VV.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${zV.s}`, JSON.stringify(VV))
      }
      async post(VV, GV, FV, kV, iV) {
        const lV = `${this.baseUrl}${VV}`,
          fV = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: GV,
            signal: (0, bV.w)(kV)
          },
          KV = FV <= DV.d ? await this.keepalive.fetch(lV, fV, FV, VG(iV)) : await fetch(lV, fV);
        if (!KV.ok) throw new QV.d(`Part joiner ${VV} failed with ${KV.status}`, KV.status);
        return await KV.json()
      }
    }

    function FG(VV) {
      return {
        releaseUrl: `${VV.url}${zV.s}`,
        token: VV.token,
        relay: {
          url: `${VV.url}${zV.o}`,
          maxBytes: zV.g
        }
      }
    }
    var kG = FV(7312);

    function iG(VV) {
      return {
        ...VV,
        videoSegments: [],
        telemetrySegments: [],
        games: VV.games.map((VV => ({
          ...VV
        })))
      }
    }
    class lG {
      constructor(VV, GV, FV, kV) {
        var iV;
        this.journal = VV, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: GV.recordingId,
          uploadToken: GV.uploadToken,
          expiresAtMs: GV.expiresAtMs,
          nextVideoSequence: 0,
          manifest: iG(FV),
          endpoints: kV,
          lateUploadUntilMs: GV.expiresAtMs + cV.f,
          ...void 0 === GV.partJoiner ? {} : {
            partJoiner: FG(GV.partJoiner)
          }
        }, null === (iV = navigator.locks) || void 0 === iV || iV.request((0, kG.q)(GV.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(VV) {
        this.record.manifest = iG(VV), this.putRecording()
      }
      videoQueued(VV, GV) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, GV + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), VV, GV)
      }
      videoPartLanded(VV, GV, FV) {
        this.landedVideo.set(VV, {
          segmentId: VV,
          ...GV
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: VV,
          ...GV
        }, FV)
      }
      telemetryQueued(VV, GV, FV, kV) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: VV,
          startMs: FV,
          endMs: kV,
          bytes: GV
        })
      }
      videoUploaded(VV) {
        this.journal.removeVideoChunks(this.record.recordingId, VV)
      }
      videoSettled(VV) {
        this.landedVideo.delete(VV), this.journal.removeVideo(this.record.recordingId, VV)
      }
      telemetryLanded(VV, GV, FV, kV) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: VV,
          startMs: FV,
          endMs: kV,
          bytes: GV,
          landed: !0
        })
      }
      telemetrySettled(VV) {
        this.journal.removeTelemetry(this.record.recordingId, VV)
      }
      domQueued(VV, GV, FV, kV) {
        var iV;
        this.record.nextDomSequence = Math.max(null !== (iV = this.record.nextDomSequence) && void 0 !== iV ? iV : 0, VV + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: VV,
          chunk: FV,
          bytes: GV
        }, kV)
      }
      domTail(VV) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...VV
        })
      }
      domTailDropped(VV) {
        this.journal.removeDomTail(this.record.recordingId, VV)
      }
      domLanded(VV, GV) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: VV,
          chunk: GV,
          bytes: null
        })
      }
      domSettled(VV) {
        this.journal.removeDom(this.record.recordingId, VV)
      }
      timelineQueued(VV) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: VV.uuid,
          event: VV
        })
      }
      timelineSettled(VV) {
        this.journal.removeTimeline(this.record.recordingId, VV)
      }
      setMarker() {
        PV.j.setItem(kG.i, !0)
      }
      putRecording() {
        this.setMarker(), this.journal.putRecording(this.snapshot())
      }
      snapshot() {
        return {
          ...this.record,
          videoProgress: [...this.landedVideo.values()]
        }
      }
    }
    class fG {
      constructor(VV) {
        this.deps = VV, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(VV) {
        document.addEventListener("visibilitychange", (() => {
          const VV = document.hidden;
          this.deps.writeEvent(VV ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: VV
          }), VV ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: VV
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: VV
        }), window.addEventListener("pagehide", (VV => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), VV.persisted || this.deps.releaseJoined()
        }), {
          signal: VV
        })
      }
      flushTelemetryOnExit() {
        const VV = performance.now();
        VV - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = VV)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((VV => {
          let {
            sequence: GV,
            meta: FV
          } = VV;
          return "telemetry" === FV.type ? [{
            sequence: GV,
            startMs: FV.startMs,
            endMs: FV.endMs
          }] : []
        }))
      }
    }
    var KG = FV(41449),
      yG = FV.n(KG);

    function IG() {
      return yG()('/*! For license information please see sessionReplayVideo.worker.e94725a7.worker.js.LICENSE.txt */\n(()=>{var VV={5:()=>{}},GV={};function FV(kV){var iV=GV[kV];if(void 0!==iV)return iV.exports;var lV=GV[kV]={exports:{}};return VV[kV](lV,lV.exports,FV),lV.exports}(()=>{var VV,GV=Object.getPrototypeOf?VV=>Object.getPrototypeOf(VV):VV=>VV.__proto__;FV.t=function(kV,iV){if(1&iV&&(kV=this(kV)),8&iV)return kV;if("object"===typeof kV&&kV){if(4&iV&&kV.__esModule)return kV;if(16&iV&&"function"===typeof kV.then)return kV}var lV=Object.create(null);FV.r(lV);var fV={};VV=VV||[null,GV({}),GV([]),GV(GV)];for(var KV=2&iV&&kV;"object"==typeof KV&&!~VV.indexOf(KV);KV=GV(KV))Object.getOwnPropertyNames(KV).forEach((VV=>fV[VV]=()=>kV[VV]));return fV.default=()=>kV,FV.d(lV,fV),lV}})(),FV.d=(VV,GV)=>{for(var kV in GV)FV.o(GV,kV)&&!FV.o(VV,kV)&&Object.defineProperty(VV,kV,{enumerable:!0,get:GV[kV]})},FV.o=(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),FV.r=VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(VV,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(VV,"__esModule",{value:!0})};let kV=Date.now()-performance.now();function iV(){const VV=performance.now(),GV=Date.now();return Math.abs(GV-(VV+kV))>20&&(kV=GV-VV),VV+kV}class lV{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(VV){const GV=iV()-VV;(GV<this.offsetMs||GV-this.offsetMs>1e3)&&(this.offsetMs=GV)}recordingMs(VV){return VV/1e3+this.offsetMs}}const fV=[66,88,70,80];function KV(VV){return 8+VV}function yV(VV){const GV=new Uint8Array(function(VV){return VV.reduce(((VV,GV)=>VV+KV(GV.bytes.byteLength)),9)}(VV)),FV=new DataView(GV.buffer);GV.set(fV,0),FV.setUint8(4,1),FV.setUint32(5,VV.length,!0);let kV=9,iV=9+8*VV.length;for(const lV of VV)FV.setUint32(kV,Math.max(0,Math.round(lV.offsetMs)),!0),FV.setUint32(kV+4,lV.bytes.byteLength,!0),GV.set(new Uint8Array(lV.bytes),iV),kV+=8,iV+=lV.bytes.byteLength;return GV.buffer}const IV=[...[.7,.6,.5,.42,.35].map((VV=>({width:640,quality:VV}))),{width:480,quality:.35},{width:360,quality:.35}],dV=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function XV(){return new MV(IV,28e3)}class MV{constructor(VV,GV){this.steps=VV,this.targetBytes=GV,this.index=0}get step(){return this.steps[this.index]}record(VV){VV>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):VV<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class LV{constructor(VV){this.post=VV,this.full=XV(),this.small=new MV(dV,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(VV,GV){if(this.due(VV.timestamp))try{this.start(jV(VV,VV.displayWidth,VV.displayHeight,this.full.step.width),null,GV)}catch(FV){this.fail(FV)}}offerEncoded(VV,GV,FV,kV){if(this.due(FV))try{this.start(VV,GV.slice(0),kV)}catch(iV){this.fail(iV)}}due(VV){return!(this.failed||this.encoding||VV-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=VV,!0)}start(VV,GV,FV){const kV=jV(VV,VV.width,VV.height,this.small.step.width);this.encoding=!0,this.encode(VV,GV,kV,FV).finally((()=>{this.encoding=!1}))}async encode(VV,GV,FV,kV){try{const[iV,lV]=await Promise.all([null!==GV&&void 0!==GV?GV:this.encodeFull(VV),FV.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(lV.size);const fV=lV.size<=8192?await lV.arrayBuffer():null;this.post({type:"still",bytes:iV,small:fV,atMs:kV},null===fV?[iV]:[iV,fV])}catch(iV){this.fail(iV)}}async encodeFull(VV){const GV=await VV.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(GV.size),GV.arrayBuffer()}fail(VV){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",VV)}}function jV(VV,GV,FV,kV){const iV=Math.min(kV,GV),lV=Math.max(1,Math.round(FV*iV/GV)),fV=new OffscreenCanvas(iV,lV),KV=fV.getContext("2d");if(null===KV)throw new Error("no 2D context");return KV.drawImage(VV,0,0,iV,lV),fV}class RV{constructor(VV,GV){this.plan=VV,this.post=GV,this.ladder=XV(),this.clock=new lV,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new LV(GV)}handleFrame(VV,GV,FV){if(this.clock.noteArrival(GV/1e3),this.stopped||this.encoding||this.hidden)return void VV.close();const kV=this.clock.recordingMs(GV),iV=this.pack,lV=null===iV||this.endsPack(iV,kV)?this.ladder.step.width:iV.maxWidth;let fV;try{if(fV=jV(VV,VV.width,VV.height,lV),function(VV){const GV=jV(VV,VV.width,VV.height,16),FV=GV.getContext("2d");if(null===FV)return!1;const{data:kV}=FV.getImageData(0,0,GV.width,GV.height);for(let iV=0;iV<kV.length;iV+=4)if(0!==kV[iV]||0!==kV[iV+1]||0!==kV[iV+2])return!1;return!0}(fV))return void(null!==iV&&this.endsPack(iV,kV)&&this.flush())}catch(KV){return void this.fail(KV)}finally{VV.close()}this.encoding=!0,this.encode(fV,{atMs:kV,timestampUs:GV,maxWidth:lV,generation:this.generation},FV).finally((()=>{this.encoding=!1}))}setHidden(VV){this.hidden=VV,VV&&this.flush()}flush(){this.generation++;const VV=this.pack;if(this.pack=null,null===VV||0===VV.frames.length)return;const GV=this.nextJournalId++,FV=yV(VV.frames);this.post({type:"videoSegmentOpened",journalId:GV}),this.post({type:"videoPart",journalId:GV,index:0,bytes:FV,meta:{startMs:VV.startMs,endMs:VV.lastMs+VV.frameMs,width:VV.width,height:VV.height,codec:"jpeg"},completeUntilUs:VV.lastUs,completeUntilIndex:null},[FV]),this.post({type:"videoSegmentClosed",journalId:GV,parts:1})}endsPack(VV,GV){return GV-VV.startMs>=this.plan.segmentDurationMs||VV.frames.length>=this.plan.maxFrames}async encode(VV,GV,FV){try{const kV=await VV.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});GV.maxWidth===this.ladder.step.width&&this.ladder.record(kV.size);const iV=await kV.arrayBuffer();if(this.stopped)return;null===FV||this.hidden||GV.generation!==this.generation?null===FV&&null!==this.pack&&this.endsPack(this.pack,GV.atMs)&&this.flush():this.add(iV,GV,FV,VV),this.still.offerEncoded(VV,iV,GV.timestampUs,GV.atMs)}catch(kV){this.fail(kV)}}add(VV,GV,FV,kV){var iV;let{atMs:lV,timestampUs:fV,maxWidth:yV}=GV;const IV=KV(VV.byteLength),dV=this.pack;if(null!==dV&&(dV.width!==kV.width||dV.height!==kV.height||this.endsPack(dV,lV)||dV.bytes+IV>this.plan.maxBytes)&&this.flush(),9+IV>this.plan.maxBytes)return;const XV=null!==(iV=this.pack)&&void 0!==iV?iV:{startMs:lV,lastMs:lV,lastUs:fV,frameMs:0,maxWidth:yV,width:kV.width,height:kV.height,bytes:9,frames:[]};XV.frames.push({offsetMs:lV-XV.startMs,bytes:VV}),XV.bytes+=IV,XV.lastMs=lV,XV.lastUs=fV,XV.frameMs=1e3/FV,this.pack=XV}fail(VV){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${VV instanceof Error?VV.message:String(VV)}`}))}}const eV="bloxdSessionReplayTails";const gV=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function YV(VV){return new Promise(((GV,FV)=>{VV.onsuccess=()=>{GV(VV.result)},VV.onerror=()=>{FV(VV.error)}}))}function wV(VV){return new Promise(((GV,FV)=>{VV.oncomplete=()=>{GV()},VV.onerror=()=>{FV(VV.error)},VV.onabort=()=>{var GV;FV(null!==(GV=VV.error)&&void 0!==GV?GV:new Error("IndexedDB transaction aborted"))}}))}function oV(VV){return IDBKeyRange.bound([VV],[VV,[]])}function OV(VV,GV){return IDBKeyRange.bound([VV,GV],[VV,GV,[]])}class tV{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(VV){this.write(["recordings"],(GV=>{GV.objectStore("recordings").put(VV)}))}putVideoSequence(VV,GV,FV){this.write(["recordings","videoSequences"],(kV=>{kV.objectStore("recordings").put(VV),kV.objectStore("videoSequences").put({recordingId:VV.recordingId,segmentId:GV,sequence:FV})}))}appendVideo(VV,GV){this.write(["videoHeaders","videoChunks"],(FV=>{FV.objectStore("videoHeaders").put(VV);const kV=FV.objectStore("videoChunks");for(const VV of GV)kV.put(VV)}))}putVideoProgress(VV,GV){this.write(["videoProgress","videoChunks"],(FV=>{if(FV.objectStore("videoProgress").put(VV),GV>0){const{recordingId:kV,segmentId:iV}=VV;FV.objectStore("videoChunks").delete(IDBKeyRange.bound([kV,iV,0],[kV,iV,GV],!1,!0))}}))}removeVideoChunks(VV,GV){this.write(["videoChunks"],(FV=>{FV.objectStore("videoChunks").delete(OV(VV,GV))}))}removeVideo(VV,GV){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(FV=>{FV.objectStore("videoHeaders").delete([VV,GV]),FV.objectStore("videoChunks").delete(OV(VV,GV)),FV.objectStore("videoSequences").delete([VV,GV]),FV.objectStore("videoProgress").delete([VV,GV])}))}putTelemetry(VV){this.write(["telemetry"],(GV=>{GV.objectStore("telemetry").put(VV)}))}removeTelemetry(VV,GV){this.write(["telemetry"],(FV=>{FV.objectStore("telemetry").delete([VV,GV])}))}putDom(VV){this.write(["dom"],(GV=>{GV.objectStore("dom").put(VV)}))}queueDom(VV,GV,FV){this.write(["recordings","dom","domTail"],(kV=>{kV.objectStore("recordings").put(VV),kV.objectStore("dom").put(GV),kV.objectStore("domTail").delete(OV(GV.recordingId,FV))}),(kV=>{console.warn(`Session replay couldn\'t journal page recording chunk ${GV.sequence}; a closing tab may lose it.`,kV),this.write(["recordings","domTail"],(kV=>{kV.objectStore("recordings").put(VV),kV.objectStore("domTail").delete(OV(GV.recordingId,FV))}))}))}putDomTail(VV){this.tailRecordings.add(VV.recordingId),this.write(["domTail"],(GV=>{GV.objectStore("domTail").put(VV)}))}removeDomTail(VV,GV){this.write(["domTail"],(FV=>{FV.objectStore("domTail").delete(OV(VV,GV))}))}removeDom(VV,GV){this.write(["dom"],(FV=>{FV.objectStore("dom").delete([VV,GV])}))}putTimeline(VV){this.write(["timeline"],(GV=>{GV.objectStore("timeline").put(VV)}))}removeTimeline(VV,GV){0!==GV.length&&this.write(["timeline"],(FV=>{const kV=FV.objectStore("timeline");for(const iV of GV)kV.delete([VV,iV])}))}async listRecordings(){const VV=await this.open();return await YV(VV.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(VV){const GV=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),FV=oV(VV.recordingId),kV=VV=>YV(GV.objectStore(VV).getAll(FV)),[iV,lV,fV,KV,yV,IV,dV,XV]=await Promise.all([kV("videoHeaders"),kV("videoChunks"),kV("videoSequences"),kV("videoProgress"),kV("telemetry"),kV("dom"),kV("domTail"),kV("timeline")]);return{recording:VV,telemetry:yV,dom:IV,domTails:dV,timeline:XV,video:iV.map((VV=>{var GV,FV,kV;return{header:VV,sequence:null!==(GV=null===(FV=fV.find((GV=>GV.segmentId===VV.segmentId)))||void 0===FV?void 0:FV.sequence)&&void 0!==GV?GV:null,progress:null!==(kV=KV.find((GV=>GV.segmentId===VV.segmentId)))&&void 0!==kV?kV:null,chunks:lV.filter((GV=>GV.segmentId===VV.segmentId))}}))}}async deleteRecording(VV){const GV=(await this.open()).transaction([...gV],"readwrite");GV.objectStore("recordings").delete(VV);for(const FV of gV.slice(1))GV.objectStore(FV).delete(oV(VV));await wV(GV)}async forgetSent(VV,GV){const FV=(await this.open()).transaction([...gV],"readwrite"),{recordingId:kV}=VV;FV.objectStore("recordings").put(VV);for(const iV of GV.videoSegmentIds)FV.objectStore("videoHeaders").delete([kV,iV]),FV.objectStore("videoChunks").delete(OV(kV,iV)),FV.objectStore("videoSequences").delete([kV,iV]),FV.objectStore("videoProgress").delete([kV,iV]);for(const iV of GV.telemetrySequences)FV.objectStore("telemetry").delete([kV,iV]);for(const iV of GV.domSequences)FV.objectStore("dom").delete([kV,iV]);for(const iV of GV.domTailChunks)FV.objectStore("domTail").delete(OV(kV,iV));for(const iV of GV.timelineUuids)FV.objectStore("timeline").delete([kV,iV]);await wV(FV)}write(VV,GV){let FV=arguments.length>2&&void 0!==arguments[2]?arguments[2]:VV=>{this.fail(VV)};if(this.failed)return;const kV=kV=>{try{var iV;const lV=kV.transaction(VV,"readwrite");GV(lV),null===(iV=lV.commit)||void 0===iV||iV.call(lV),wV(lV).catch(FV)}catch(lV){FV(lV)}};null===this.db?this.open().then(kV,(VV=>{this.fail(VV)})):kV(this.db)}fail(VV){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",VV),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const VV=VV=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",VV)};try{const GV=this.db.transaction(["domTail"],"readwrite");for(const VV of this.tailRecordings)GV.objectStore("domTail").delete(oV(VV));wV(GV).catch(VV)}catch(GV){VV(GV)}}open(){return this.opening??=new Promise(((VV,GV)=>{const FV=indexedDB.open(eV,5);FV.onupgradeneeded=VV=>{const GV=FV.result;VV.oldVersion<1&&(GV.createObjectStore("recordings",{keyPath:"recordingId"}),GV.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),GV.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),GV.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),GV.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),VV.oldVersion<2&&GV.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),VV.oldVersion<3&&GV.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),VV.oldVersion<4&&GV.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),GV.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let kV=!1;FV.onblocked=()=>{kV=!0,GV(new Error("An older tab holds the upload journal at an earlier version"))},FV.onsuccess=()=>{kV?FV.result.close():(this.db=FV.result,this.db.onversionchange=()=>{var VV;this.dropTails(),null===(VV=this.db)||void 0===VV||VV.close(),this.db=null,this.opening=null},VV(FV.result))},FV.onerror=()=>{GV(FV.error)}})),this.opening}}const qV=.56,AV=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:qV},{fpsScale:.5,areaScale:qV},{fpsScale:1/3,areaScale:qV},{fpsScale:1/6,areaScale:qV},{fpsScale:0,areaScale:qV}];function TV(VV,GV){const{maxFps:FV,maxMacroblocks:kV}=VV;return{maxFps:Math.max(Math.min(2,FV),Math.round(FV*GV.fpsScale)),maxMacroblocks:Math.max(Math.min(510,kV),Math.floor(kV*GV.areaScale))}}class cV{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:AV.length-1;this.lowestLevel=VV,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return AV[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(VV){this.firstSampleMs??=VV.nowMs;const GV=null!==VV.pingMs&&VV.pingMs>300,FV=VV.nowMs-this.firstSampleMs>=3e4;FV&&(null!==VV.gameFps&&VV.gameFps<24||GV)?this.gameStrugglingSinceMs??=VV.nowMs:this.gameStrugglingSinceMs=null,FV&&VV.encoderBackpressureDrops>0?this.backpressureSinceMs??=VV.nowMs:this.backpressureSinceMs=null;const kV=null!==this.backpressureSinceMs&&VV.nowMs-this.backpressureSinceMs>=3e3,iV=kV||null!==this.gameStrugglingSinceMs&&VV.nowMs-this.gameStrugglingSinceMs>=1e4,lV=this.steppedDownForGameFps?45:24,fV=0===VV.encoderBackpressureDrops&&!GV&&(null===VV.gameFps||VV.gameFps>=lV);return iV?(this.healthySinceMs=null,this.level<this.lowestLevel&&VV.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=VV.nowMs,this.lastChangeReason=kV?"encoderBackpressure":GV?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):fV&&0!==this.level?(this.healthySinceMs??=VV.nowMs,VV.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=VV.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function pV(VV,GV){return VV.width===GV.width&&VV.height===GV.height}function aV(VV){return Math.max(2,2*Math.floor(VV/2))}function BV(VV){return Math.ceil(VV.width/16)*Math.ceil(VV.height/16)}function mV(VV,GV,FV){const kV=VV.bitrate*BV(GV)/VV.maxMacroblocks;return FV*Math.min(VV.bitrate,Math.max(VV.minBitrate,kV/FV))}class DV{constructor(VV){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/VV}setMaxFps(VV){const GV=1e3/VV;this.nextDueMs+=GV-this.intervalMs,this.intervalMs=GV}shouldKeep(VV){return!(VV<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=VV-this.nextDueMs>this.intervalMs?VV+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const CV=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],UV=["variable","constant"],JV=["realtime","quality"],EV=["quality","realtime"];class uV{constructor(){this.canvas=null,this.context=null}scale(VV,GV){if(VV.displayWidth===GV.width&&VV.displayHeight===GV.height)return VV;return this.contextFor(GV).drawImage(VV,0,0,GV.width,GV.height),new VideoFrame(this.canvas,{timestamp:VV.timestamp,alpha:"discard"})}contextFor(VV){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(VV.width,VV.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===VV.width&&this.canvas.height===VV.height||(this.canvas.width=VV.width,this.canvas.height=VV.height),this.context}}function rV(VV){if(!VV)throw new Error("Assertion failed.")}const ZV=Math.PI/180,WV=(Math.PI,[1,0,0,0,1,0,0,0,1]),vV=VV=>{const GV=VV*ZV,FV=Math.round(Math.cos(GV)),kV=Math.round(Math.sin(GV));return[FV,kV,0,-kV,FV,0,0,0,1]},SV=(VV,GV)=>[1,0,0,0,1,0,VV,GV,1],PV=(VV,GV)=>{const FV=new Array(9);for(let kV=0;kV<3;kV++)for(let iV=0;iV<3;iV++)FV[3*kV+iV]=VV[3*kV]*GV[iV]+VV[3*kV+1]*GV[3+iV]+VV[3*kV+2]*GV[6+iV];return FV},HV=VV=>VV&&VV[VV.length-1],nV=VV=>VV>=0&&VV<2**32,xV=VV=>{let GV=0;for(;0===VV.readBits(1)&&GV<32;)GV++;if(GV>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<GV)-1+VV.readBits(GV)},sV=VV=>{const GV=xV(VV);return 0===(1&GV)?-(GV>>1):GV+1>>1},NV=VV=>VV.constructor===Uint8Array?VV:ArrayBuffer.isView(VV)?new Uint8Array(VV.buffer,VV.byteOffset,VV.byteLength):new Uint8Array(VV),zV=VV=>VV.constructor===DataView?VV:ArrayBuffer.isView(VV)?new DataView(VV.buffer,VV.byteOffset,VV.byteLength):new DataView(VV),bV="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const GV=new Uint8Array(3*VV.length);let FV=0;for(let kV=0;kV<VV.length;kV++){let iV=VV.charCodeAt(kV);if(iV<128)GV[FV++]=iV;else if(iV<2048)GV[FV++]=192|iV>>6,GV[FV++]=128|63&iV;else if(iV<55296||iV>57343)GV[FV++]=224|iV>>12,GV[FV++]=128|iV>>6&63,GV[FV++]=128|63&iV;else{const lV=kV+1<VV.length?VV.charCodeAt(kV+1):0;iV<56320&&lV>=56320&&lV<=57343?(iV=65536+(iV-55296<<10)+(lV-56320),kV++,GV[FV++]=240|iV>>18,GV[FV++]=128|iV>>12&63,GV[FV++]=128|iV>>6&63,GV[FV++]=128|63&iV):(GV[FV++]=239,GV[FV++]=191,GV[FV++]=189)}}return GV.slice(0,FV)}},hV=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new bV),QV={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},VG={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},GG={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},FG=VV=>!VV||null==VV.primaries&&null==VV.transfer&&null==VV.matrix&&null==VV.fullRange,kG=VV=>VV instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&VV instanceof SharedArrayBuffer||ArrayBuffer.isView(VV);class iG{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let VV;const GV=new Promise((GV=>{let FV=!1;VV=()=>{FV||(GV(),this.pending--,FV=!0)}})),FV=this.currentPromise;return this.currentPromise=GV,this.pending++,await FV,VV}}const lG=()=>{let VV,GV;return{promise:new Promise(((FV,kV)=>{VV=FV,GV=kV})),resolve:VV,reject:GV}},fG=VV=>{throw new Error(`Unexpected value: ${VV}`)},KG=(VV,GV,FV,kV)=>{FV>>>=0,FV&=16777215,kV?(VV.setUint8(GV,255&FV),VV.setUint8(GV+1,FV>>>8&255),VV.setUint8(GV+2,FV>>>16&255)):(VV.setUint8(GV,FV>>>16&255),VV.setUint8(GV+1,FV>>>8&255),VV.setUint8(GV+2,255&FV))},yG="und",IG=VV=>{let GV=0;for(;0!==VV;)VV&=VV-1,GV++;return GV},dG=/^[a-z]{3}$/,XG=1e6*(1+Number.EPSILON);const MG=(async()=>{})().constructor,LG=VV=>VV instanceof MG||VV instanceof Promise||"function"===typeof VV?.then,jG=function*(VV){for(const GV in VV){const FV=VV[GV];void 0!==FV&&(yield{key:GV,value:FV})}},RG=VV=>"number"===typeof VV&&!Number.isNaN(VV),eG=VV=>{rV(Number.isInteger(VV.num)),rV(Number.isInteger(VV.den)),rV(0!==VV.den);let GV=Math.abs(VV.num),FV=Math.abs(VV.den);for(;0!==FV;){const VV=GV%FV;GV=FV,FV=VV}const kV=GV||1;return{num:VV.num/kV,den:VV.den/kV}};new Map,new Map;const gG=VV=>Array.isArray(VV)?VV:[VV];class YG{constructor(){this._listeners=new Map}on(VV,GV,FV){this._listeners.has(VV)||this._listeners.set(VV,new Set);const kV={cX:GV,once:FV?.once??!1};return this._listeners.get(VV).add(kV),()=>{this._listeners.get(VV)?.delete(kV)}}_emit(){for(var VV=arguments.length,GV=new Array(VV),FV=0;FV<VV;FV++)GV[FV]=arguments[FV];const[kV,iV]=GV,lV=this._listeners.get(kV);if(lV)for(const KV of lV){try{KV.cX(iV)}catch(fV){console.error(fV)}KV.once&&lV.delete(KV)}}}const wG=VV=>null!==VV&&"object"===typeof VV&&Object.getPrototypeOf(VV)===Object.prototype&&Object.values(VV).every((VV=>"string"===typeof VV));class oG{constructor(VV,GV){if(this.data=VV,this.mimeType=GV,!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof GV)throw new TypeError("mimeType must be a string.")}}class OG{constructor(VV,GV,FV,kV){if(this.data=VV,this.mimeType=GV,this.name=FV,this.description=kV,!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==GV&&"string"!==typeof GV)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==FV&&"string"!==typeof FV)throw new TypeError("name, when provided, must be a string.");if(void 0!==kV&&"string"!==typeof kV)throw new TypeError("description, when provided, must be a string.")}}class tG{constructor(VV){this.bytes=VV,this.pos=0}seekToByte(VV){this.pos=8*VV}readBit(){const VV=Math.floor(this.pos/8),GV=this.bytes[VV]??0,FV=7-(7&this.pos),kV=(GV&1<<FV)>>FV;return this.pos++,kV}readBits(VV){if(1===VV)return this.readBit();let GV=0;for(let FV=0;FV<VV;FV++)GV<<=1,GV|=this.readBit();return GV}writeBits(VV,GV){const FV=this.pos+VV;for(let kV=this.pos;kV<FV;kV++){const VV=Math.floor(kV/8);let iV=this.bytes[VV];const lV=7-(7&kV);iV&=~(1<<lV),iV|=(GV&1<<FV-kV-1)>>FV-kV-1<<lV,this.bytes[VV]=iV}this.pos=FV}copyBits(VV,GV){let FV=0;for(;FV<VV-7;FV+=8)this.writeBits(8,GV.readBits(8));const kV=VV-FV;kV>0&&this.writeBits(kV,GV.readBits(kV))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const VV=this.pos/8,GV=this.bytes[VV]??0;return this.pos+=8,GV}skipBits(VV){this.pos+=VV}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const VV=new tG(this.bytes);return VV.pos=this.pos,VV}}const qG=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],AG=[-1,1,2,3,4,5,6,8],TG=VV=>{const GV=5===VV.objectType||29===VV.objectType,FV=29===VV.objectType,kV=GV?VV.outputSampleRate/2:VV.outputSampleRate,iV=FV?1:VV.outputNumberOfChannels,lV=AG.indexOf(iV);if(-1===lV)throw new TypeError(`Unsupported number of channels: ${VV.outputNumberOfChannels}`);let fV=16;VV.objectType>=32&&(fV+=6),15===aG(kV)&&(fV+=24),GV&&(fV+=9,15===aG(VV.outputSampleRate)&&(fV+=24));const KV=Math.ceil(fV/8),yV=new Uint8Array(KV),IV=new tG(yV);return cG(IV,VV.objectType),pG(IV,kV),IV.writeBits(4,lV),GV&&(pG(IV,VV.outputSampleRate),cG(IV,2)),IV.writeBits(3,0),yV},cG=(VV,GV)=>{GV<32?VV.writeBits(5,GV):(VV.writeBits(5,31),VV.writeBits(6,GV-32))},pG=(VV,GV)=>{const FV=aG(GV);VV.writeBits(4,FV),15===FV&&VV.writeBits(24,GV)},aG=VV=>{const GV=qG.indexOf(VV);return-1===GV?15:GV};var BG;!function(VV){VV[VV.Silent=0]="Silent",VV[VV.Errors=1]="Errors",VV[VV.Warnings=2]="Warnings",VV[VV.Info=3]="Info"}(BG||(BG={}));class mG{constructor(){}static get level(){return mG._level}static set level(VV){if(VV!==BG.Silent&&VV!==BG.Errors&&VV!==BG.Warnings&&VV!==BG.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");mG._level=VV}static get _emitter(){return mG._emitterInstance??=new YG}static on(VV,GV,FV){return mG._emitter.on(VV,GV,FV)}static _error(){for(var VV=arguments.length,GV=new Array(VV),FV=0;FV<VV;FV++)GV[FV]=arguments[FV];mG._emitter._emit("error",GV),mG._level>=BG.Errors&&console.error(...GV)}static _warn(){for(var VV=arguments.length,GV=new Array(VV),FV=0;FV<VV;FV++)GV[FV]=arguments[FV];mG._emitter._emit("warn",GV),mG._level>=BG.Warnings&&console.warn(...GV)}static _info(){for(var VV=arguments.length,GV=new Array(VV),FV=0;FV<VV;FV++)GV[FV]=arguments[FV];mG._emitter._emit("info",GV),mG._level>=BG.Info&&console.info(...GV)}}mG._level=BG.Info,mG._emitterInstance=null;const DG=[48e3,44100,32e3],CG=[24e3,22050,16e3],UG="Mediabunny v1.61.3";var JG,EG;!function(VV){VV[VV.NON_IDR_SLICE=1]="NON_IDR_SLICE",VV[VV.SLICE_DPA=2]="SLICE_DPA",VV[VV.SLICE_DPB=3]="SLICE_DPB",VV[VV.SLICE_DPC=4]="SLICE_DPC",VV[VV.IDR=5]="IDR",VV[VV.SEI=6]="SEI",VV[VV.SPS=7]="SPS",VV[VV.PPS=8]="PPS",VV[VV.AUD=9]="AUD",VV[VV.SPS_EXT=13]="SPS_EXT"}(JG||(JG={})),function(VV){VV[VV.RASL_N=8]="RASL_N",VV[VV.RASL_R=9]="RASL_R",VV[VV.BLA_W_LP=16]="BLA_W_LP",VV[VV.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",VV[VV.VPS_NUT=32]="VPS_NUT",VV[VV.SPS_NUT=33]="SPS_NUT",VV[VV.PPS_NUT=34]="PPS_NUT",VV[VV.AUD_NUT=35]="AUD_NUT",VV[VV.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",VV[VV.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(EG||(EG={}));const uG=function*(VV){let GV=0,FV=-1;for(;GV<VV.length-2;){const kV=VV.indexOf(0,GV);if(-1===kV||kV>=VV.length-2)break;GV=kV;let iV=0;GV+3<VV.length&&0===VV[GV+1]&&0===VV[GV+2]&&1===VV[GV+3]?iV=4:0===VV[GV+1]&&1===VV[GV+2]&&(iV=3),0!==iV?(-1!==FV&&GV>FV&&(yield{offset:FV,length:GV-FV}),FV=GV+iV,GV=FV):GV++}-1!==FV&&FV<VV.length&&(yield{offset:FV,length:VV.length-FV})},rG=VV=>31&VV,ZG=VV=>{const GV=[],FV=VV.length;for(let kV=0;kV<FV;kV++)kV+2<FV&&0===VV[kV]&&0===VV[kV+1]&&3===VV[kV+2]?(GV.push(0,0),kV+=2):GV.push(VV[kV]);return new Uint8Array(GV)},WG=(new Uint8Array([0,0,0,1]),(VV,GV)=>{const FV=VV.reduce(((VV,FV)=>VV+GV+FV.byteLength),0),kV=new Uint8Array(FV);let iV=0;for(const lV of VV){const VV=new DataView(kV.buffer,kV.byteOffset,kV.byteLength);switch(GV){case 1:VV.setUint8(iV,lV.byteLength);break;case 2:VV.setUint16(iV,lV.byteLength,!1);break;case 3:KG(VV,iV,lV.byteLength,!1);break;case 4:VV.setUint32(iV,lV.byteLength,!1)}iV+=GV,kV.set(lV,iV),iV+=lV.byteLength}return kV}),vG=VV=>{try{const GV=[],FV=[],kV=[];for(const KV of uG(VV)){const iV=VV.subarray(KV.offset,KV.offset+KV.length),lV=rG(iV[0]);lV===JG.SPS?GV.push(iV):lV===JG.PPS?FV.push(iV):lV===JG.SPS_EXT&&kV.push(iV)}if(0===GV.length)return null;if(0===FV.length)return null;const iV=GV[0],lV=PG(iV);rV(null!==lV);const fV=100===lV.profileIdc||110===lV.profileIdc||122===lV.profileIdc||144===lV.profileIdc;return{configurationVersion:1,avcProfileIndication:lV.profileIdc,profileCompatibility:lV.constraintFlags,avcLevelIndication:lV.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:GV,pictureParameterSets:FV,chromaFormat:fV?lV.chromaFormatIdc:null,bitDepthLumaMinus8:fV?lV.bitDepthLumaMinus8:null,bitDepthChromaMinus8:fV?lV.bitDepthChromaMinus8:null,sequenceParameterSetExt:fV?kV:null}}catch(GV){return mG._error("Error building AVC Decoder Configuration Record:",GV),null}},SG={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},PG=VV=>{try{const GV=ZG(VV),FV=new tG(GV);FV.skipBits(1),FV.skipBits(2);if(7!==FV.readBits(5))return null;const kV=FV.readAlignedByte(),iV=FV.readAlignedByte(),lV=FV.readAlignedByte();xV(FV);let fV=1,KV=0,yV=0,IV=0;if(100===kV||110===kV||122===kV||244===kV||44===kV||83===kV||86===kV||118===kV||128===kV){fV=xV(FV),3===fV&&(IV=FV.readBits(1)),KV=xV(FV),yV=xV(FV),FV.skipBits(1);if(FV.readBits(1))for(let VV=0;VV<(3!==fV?8:12);VV++){if(FV.readBits(1)){const GV=VV<6?16:64;let kV=8,iV=8;for(let VV=0;VV<GV;VV++){if(0!==iV){iV=(kV+sV(FV)+256)%256}kV=0===iV?kV:iV}}}}xV(FV);const dV=xV(FV);if(0===dV)xV(FV);else if(1===dV){FV.skipBits(1),sV(FV),sV(FV);const VV=xV(FV);for(let GV=0;GV<VV;GV++)sV(FV)}xV(FV),FV.skipBits(1);const XV=xV(FV),MV=xV(FV),LV=16*(XV+1),jV=16*(MV+1);let RV=LV,eV=jV;const gV=FV.readBits(1);gV||FV.skipBits(1),FV.skipBits(1);if(FV.readBits(1)){const VV=xV(FV),GV=xV(FV),kV=xV(FV),iV=xV(FV);let lV,KV;if(0===(0===IV?fV:0))lV=1,KV=2-gV;else{lV=3===fV?1:2,KV=(1===fV?2:1)*(2-gV)}RV-=lV*(VV+GV),eV-=KV*(kV+iV)}let YV=2,wV=2,oV=2,OV=0,tV={num:1,den:1},qV=null,AV=null,TV=null,cV=null;const pV=FV.pos;if(FV.readBits(1)){if(FV.readBits(1)){const VV=FV.readBits(8);if(255===VV)tV={num:FV.readBits(16),den:FV.readBits(16)};else{const GV=SG[VV];GV&&(tV=GV)}}FV.readBits(1)&&FV.skipBits(1);if(FV.readBits(1)){FV.skipBits(3),OV=FV.readBits(1);FV.readBits(1)&&(YV=FV.readBits(8),wV=FV.readBits(8),oV=FV.readBits(8))}FV.readBits(1)&&(xV(FV),xV(FV));FV.readBits(1)&&(FV.skipBits(32),FV.skipBits(32),FV.skipBits(1));const VV=FV.readBits(1);VV&&HG(FV);const GV=FV.readBits(1);GV&&HG(FV),(VV||GV)&&FV.skipBits(1),FV.skipBits(1),TV=FV.pos,cV=FV.readBits(1),cV&&(FV.skipBits(1),xV(FV),xV(FV),xV(FV),xV(FV),qV=xV(FV),AV=xV(FV))}if(null===qV){rV(null===AV);if(44!==kV&&86!==kV&&100!==kV&&110!==kV&&122!==kV&&244!==kV||!(16&iV)){const VV=XV+1,GV=(2-gV)*(MV+1),FV=tF.find((VV=>VV.level>=lV))??HV(tF),kV=Math.min(Math.floor(FV.maxDpbMbs/(VV*GV)),16);qV=kV,AV=kV}else qV=0,AV=0}return rV(null!==AV),{emulationUnpreventedBytes:GV,profileIdc:kV,constraintFlags:iV,levelIdc:lV,frameMbsOnlyFlag:gV,chromaFormatIdc:fV,bitDepthLumaMinus8:KV,bitDepthChromaMinus8:yV,codedWidth:LV,codedHeight:jV,displayWidth:RV,displayHeight:eV,pixelAspectRatio:tV,colourPrimaries:YV,matrixCoefficients:oV,transferCharacteristics:wV,fullRangeFlag:OV,numReorderFrames:qV,maxDecFrameBuffering:AV,vuiParametersFlagBitOffset:pV,bitstreamRestrictionFlagBitOffset:TV,bitstreamRestrictionFlag:cV}}catch(GV){return mG._error("Error parsing AVC SPS:",GV),null}},HG=VV=>{const GV=xV(VV);VV.skipBits(4),VV.skipBits(4);for(let FV=0;FV<=GV;FV++)xV(VV),xV(VV),VV.skipBits(1);VV.skipBits(5),VV.skipBits(5),VV.skipBits(5),VV.skipBits(5)},nG=VV=>VV>>1&63,xG=VV=>{try{const GV=[],FV=[],kV=[],iV=[];for(const yV of uG(VV)){const lV=VV.subarray(yV.offset,yV.offset+yV.length),fV=nG(lV[0]);fV===EG.VPS_NUT?GV.push(lV):fV===EG.SPS_NUT?FV.push(lV):fV===EG.PPS_NUT?kV.push(lV):fV!==EG.PREFIX_SEI_NUT&&fV!==EG.SUFFIX_SEI_NUT||iV.push(lV)}if(0===FV.length||0===kV.length)return null;const lV=(VV=>{try{const GV=new tG(ZG(VV));GV.skipBits(16),GV.readBits(4);const FV=GV.readBits(3),kV=GV.readBits(1),{general_profile_space:iV,general_tier_flag:lV,general_profile_idc:fV,general_profile_compatibility_flags:KV,general_constraint_indicator_flags:yV,general_level_idc:IV}=sG(GV,FV);xV(GV);const dV=xV(GV);let XV=0;3===dV&&(XV=GV.readBits(1));const MV=xV(GV),LV=xV(GV);let jV=MV,RV=LV;if(GV.readBits(1)){const VV=xV(GV),FV=xV(GV),kV=xV(GV),iV=xV(GV);let lV=1,fV=1;const KV=0===XV?dV:0;1===KV?(lV=2,fV=2):2===KV&&(lV=2,fV=1),jV-=(VV+FV)*lV,RV-=(kV+iV)*fV}const eV=xV(GV),gV=xV(GV);xV(GV);const YV=GV.readBits(1);let wV=0;for(let VV=YV?0:FV;VV<=FV;VV++)xV(GV),wV=xV(GV),xV(GV);xV(GV),xV(GV),xV(GV),xV(GV),xV(GV),xV(GV),GV.readBits(1)&&GV.readBits(1)&&NG(GV),GV.skipBits(1),GV.skipBits(1),GV.readBits(1)&&(GV.skipBits(4),GV.skipBits(4),xV(GV),xV(GV),GV.skipBits(1));const oV=xV(GV);if(zG(GV,oV),GV.readBits(1)){const VV=xV(GV);for(let FV=0;FV<VV;FV++)xV(GV),GV.skipBits(1)}GV.skipBits(1),GV.skipBits(1);let OV=2,tV=2,qV=2,AV=0,TV=0,cV={num:1,den:1};if(GV.readBits(1)){const VV=hG(GV,FV);cV=VV.pixelAspectRatio,OV=VV.colourPrimaries,tV=VV.transferCharacteristics,qV=VV.matrixCoefficients,AV=VV.fullRangeFlag,TV=VV.minSpatialSegmentationIdc}return{displayWidth:jV,displayHeight:RV,pixelAspectRatio:cV,colourPrimaries:OV,transferCharacteristics:tV,matrixCoefficients:qV,fullRangeFlag:AV,maxDecFrameBuffering:wV+1,spsMaxSubLayersMinus1:FV,spsTemporalIdNestingFlag:kV,generalProfileSpace:iV,generalTierFlag:lV,generalProfileIdc:fV,generalProfileCompatibilityFlags:KV,generalConstraintIndicatorFlags:yV,generalLevelIdc:IV,chromaFormatIdc:dV,bitDepthLumaMinus8:eV,bitDepthChromaMinus8:gV,minSpatialSegmentationIdc:TV}}catch(GV){return mG._error("Error parsing HEVC SPS:",GV),null}})(FV[0]);if(!lV)return null;let fV=0;if(kV.length>0){const VV=kV[0],GV=new tG(ZG(VV));GV.skipBits(16),xV(GV),xV(GV),GV.skipBits(1),GV.skipBits(1),GV.skipBits(3),GV.skipBits(1),GV.skipBits(1),xV(GV),xV(GV),sV(GV),GV.skipBits(1),GV.skipBits(1),GV.readBits(1)&&xV(GV),sV(GV),sV(GV),GV.skipBits(1),GV.skipBits(1),GV.skipBits(1),GV.skipBits(1);const FV=GV.readBits(1),iV=GV.readBits(1);fV=FV||iV?FV&&!iV?2:!FV&&iV?3:0:0}const KV=[...GV.length?[{arrayCompleteness:1,nalUnitType:EG.VPS_NUT,nalUnits:GV}]:[],...FV.length?[{arrayCompleteness:1,nalUnitType:EG.SPS_NUT,nalUnits:FV}]:[],...kV.length?[{arrayCompleteness:1,nalUnitType:EG.PPS_NUT,nalUnits:kV}]:[],...iV.length?[{arrayCompleteness:1,nalUnitType:nG(iV[0][0]),nalUnits:iV}]:[]];return{configurationVersion:1,generalProfileSpace:lV.generalProfileSpace,generalTierFlag:lV.generalTierFlag,generalProfileIdc:lV.generalProfileIdc,generalProfileCompatibilityFlags:lV.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:lV.generalConstraintIndicatorFlags,generalLevelIdc:lV.generalLevelIdc,minSpatialSegmentationIdc:lV.minSpatialSegmentationIdc,parallelismType:fV,chromaFormatIdc:lV.chromaFormatIdc,bitDepthLumaMinus8:lV.bitDepthLumaMinus8,bitDepthChromaMinus8:lV.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:lV.spsMaxSubLayersMinus1+1,temporalIdNested:lV.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:KV}}catch(GV){return mG._error("Error building HEVC Decoder Configuration Record:",GV),null}},sG=(VV,GV)=>{const FV=VV.readBits(2),kV=VV.readBits(1),iV=VV.readBits(5);let lV=0;for(let dV=0;dV<32;dV++)lV=lV<<1|VV.readBits(1);const fV=new Uint8Array(6);for(let dV=0;dV<6;dV++)fV[dV]=VV.readBits(8);const KV=VV.readBits(8),yV=[],IV=[];for(let dV=0;dV<GV;dV++)yV.push(VV.readBits(1)),IV.push(VV.readBits(1));if(GV>0)for(let dV=GV;dV<8;dV++)VV.skipBits(2);for(let dV=0;dV<GV;dV++)yV[dV]&&VV.skipBits(88),IV[dV]&&VV.skipBits(8);return{general_profile_space:FV,general_tier_flag:kV,general_profile_idc:iV,general_profile_compatibility_flags:lV,general_constraint_indicator_flags:fV,general_level_idc:KV}},NG=VV=>{for(let GV=0;GV<4;GV++)for(let FV=0;FV<(3===GV?2:6);FV++){if(VV.readBits(1)){const FV=Math.min(64,1<<4+(GV<<1));GV>1&&sV(VV);for(let GV=0;GV<FV;GV++)sV(VV)}else xV(VV)}},zG=(VV,GV)=>{const FV=[];for(let kV=0;kV<GV;kV++)FV[kV]=bG(VV,kV,GV,FV)},bG=(VV,GV,FV,kV)=>{let iV=0,lV=0,fV=0;if(0!==GV&&(lV=VV.readBits(1)),lV){if(GV===FV){fV=GV-(xV(VV)+1)}else fV=GV-1;VV.readBits(1),xV(VV);const lV=kV[fV]??0;for(let GV=0;GV<=lV;GV++){VV.readBits(1)||VV.readBits(1)}iV=kV[fV]}else{const GV=xV(VV),FV=xV(VV);for(let kV=0;kV<GV;kV++)xV(VV),VV.readBits(1);for(let kV=0;kV<FV;kV++)xV(VV),VV.readBits(1);iV=GV+FV}return iV},hG=(VV,GV)=>{let FV=2,kV=2,iV=2,lV=0,fV=0,KV={num:1,den:1};if(VV.readBits(1)){const GV=VV.readBits(8);if(255===GV)KV={num:VV.readBits(16),den:VV.readBits(16)};else{const VV=SG[GV];VV&&(KV=VV)}}return VV.readBits(1)&&VV.readBits(1),VV.readBits(1)&&(VV.readBits(3),lV=VV.readBits(1),VV.readBits(1)&&(FV=VV.readBits(8),kV=VV.readBits(8),iV=VV.readBits(8))),VV.readBits(1)&&(xV(VV),xV(VV)),VV.readBits(1),VV.readBits(1),VV.readBits(1),VV.readBits(1)&&(xV(VV),xV(VV),xV(VV),xV(VV)),VV.readBits(1)&&(VV.readBits(32),VV.readBits(32),VV.readBits(1)&&xV(VV),VV.readBits(1)&&QG(VV,!0,GV)),VV.readBits(1)&&(VV.readBits(1),VV.readBits(1),VV.readBits(1),fV=xV(VV),xV(VV),xV(VV),xV(VV),xV(VV)),{pixelAspectRatio:KV,colourPrimaries:FV,transferCharacteristics:kV,matrixCoefficients:iV,fullRangeFlag:lV,minSpatialSegmentationIdc:fV}},QG=(VV,GV,FV)=>{let kV=!1,iV=!1,lV=!1;GV&&(kV=1===VV.readBits(1),iV=1===VV.readBits(1),(kV||iV)&&(lV=1===VV.readBits(1),lV&&(VV.readBits(8),VV.readBits(5),VV.readBits(1),VV.readBits(5)),VV.readBits(4),VV.readBits(4),lV&&VV.readBits(4),VV.readBits(5),VV.readBits(5),VV.readBits(5)));for(let fV=0;fV<=FV;fV++){let GV=!0;1===VV.readBits(1)||(GV=1===VV.readBits(1));let FV=!1;GV?xV(VV):FV=1===VV.readBits(1);let fV=1;if(!FV){fV=xV(VV)+1}kV&&VF(VV,fV,lV),iV&&VF(VV,fV,lV)}},VF=(VV,GV,FV)=>{for(let kV=0;kV<GV;kV++)xV(VV),xV(VV),FV&&(xV(VV),xV(VV)),VV.readBits(1)};var GF;!function(VV){VV[VV.audAllowed=0]="audAllowed",VV[VV.beforeFirstVcl=1]="beforeFirstVcl",VV[VV.afterFirstVcl=2]="afterFirstVcl",VV[VV.eoBitstreamAllowed=3]="eoBitstreamAllowed",VV[VV.noMoreDataAllowed=4]="noMoreDataAllowed"}(GF||(GF={}));const FF=VV=>{const GV=zV(VV),FV=GV.getUint8(9),kV=GV.getUint16(10,!0),iV=GV.getUint32(12,!0),lV=GV.getInt16(16,!0),fV=GV.getUint8(18);let KV=null;return fV&&(KV=VV.subarray(19,21+FV)),{outputChannelCount:FV,preSkip:kV,inputSampleRate:iV,outputGain:lV,channelMappingFamily:fV,channelMappingTable:KV}};var kF;!function(VV){VV[VV.STREAMINFO=0]="STREAMINFO",VV[VV.VORBIS_COMMENT=4]="VORBIS_COMMENT",VV[VV.PICTURE=6]="PICTURE"}(kF||(kF={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const iF=[1,2,3,6],lF=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],fF=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],KF=[16,16,20,20,0,24,24,0],yF=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],IF=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],dF=[32e3,44100,48e3,0],XF=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],MF=[512,1024,2048,4096],LF=VV=>{const GV=jF(VV),FV=zV(VV);let kV=GV?4*Math.ceil(GV.frameSize/4):0,iV=null;for(;kV+4<=VV.length&&1683496997===FV.getUint32(kV);){const GV=RF(VV.subarray(kV));if(!GV)break;iV??=GV,kV+=GV.frameSize}if(GV)return{frameSize:iV?kV:GV.frameSize,sampleRate:GV.sampleRate,numberOfChannels:GV.numberOfChannels,sampleCount:GV.sampleCount,channelLayout:GV.channelLayout,pcmResolution:GV.pcmResolution,bitRate:GV.bitRate,core:GV,hasExtensions:null!==iV};if(!iV?.asset)return null;const{asset:lV}=iV;return{frameSize:kV,sampleRate:lV.sampleRate,numberOfChannels:lV.numberOfChannels,sampleCount:lV.sampleCount,channelLayout:lV.channelLayout,pcmResolution:lV.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},jF=VV=>{if(VV.length<18)return null;if(127!==VV[0]||254!==VV[1]||128!==VV[2]||1!==VV[3])return null;const GV=new tG(VV);if(GV.skipBits(32),GV.skipBits(1),31!==GV.readBits(5))return null;const FV=GV.readBits(1),kV=GV.readBits(7)+1;if(kV%8!==0)return null;const iV=GV.readBits(14)+1;if(iV<96)return null;const lV=GV.readBits(6);if(lV>=yF.length)return null;const fV=lF[GV.readBits(4)];if(0===fV)return null;const KV=fF[GV.readBits(5)];if(0!==GV.readBits(1))return null;GV.skipBits(4),GV.skipBits(5);const yV=GV.readBits(2);if(3===yV)return null;GV.skipBits(1),FV&&GV.skipBits(16),GV.skipBits(7);const IV=KF[GV.readBits(3)];if(0===IV)return null;const dV=0!==yV;return{frameSize:iV,sampleRate:fV,numberOfChannels:yF[lV]+(dV?1:0),sampleCount:32*kV,channelLayout:IF[lV]|(dV?8:0),amode:lV,lfePresent:dV,bitRate:KV,pcmResolution:IV}},RF=VV=>{if(VV.length<10)return null;if(100!==VV[0]||88!==VV[1]||32!==VV[2]||37!==VV[3])return null;const GV=new tG(VV);GV.skipBits(32),GV.skipBits(8);const FV=GV.readBits(2),kV=GV.readBits(1),iV=8+4*kV,lV=16+4*kV;GV.skipBits(iV);const fV=GV.readBits(lV)+1,KV={frameSize:fV,asset:null};if(!GV.readBits(1))return KV;const yV=dF[GV.readBits(2)],IV=512*(GV.readBits(3)+1);GV.readBits(1)&&GV.skipBits(36);const dV=GV.readBits(3)+1,XV=GV.readBits(3)+1,MV=[];for(let gV=0;gV<dV;gV++)MV.push(GV.readBits(FV+1));for(const gV of MV)GV.skipBits(8*IG(gV));if(GV.readBits(1)){GV.skipBits(2);const VV=GV.readBits(2)+1<<2,FV=GV.readBits(2)+1;GV.skipBits(FV*VV)}for(let gV=0;gV<XV;gV++)GV.skipBits(lV);GV.skipBits(9),GV.skipBits(3),GV.readBits(1)&&GV.skipBits(4),GV.readBits(1)&&GV.skipBits(24),GV.readBits(1)&&GV.skipBits(8*(GV.readBits(10)+1));const LV=GV.readBits(5)+1,jV=XF[GV.readBits(4)],RV=GV.readBits(8)+1;let eV=0;if(GV.readBits(1)&&(RV>2&&GV.skipBits(1),RV>6&&GV.skipBits(1),GV.readBits(1))){const VV=GV.readBits(2)+1<<2;eV=GV.readBits(VV)}return 0===yV||GV.getBitsLeft()<0?KV:{frameSize:fV,asset:{sampleRate:jV,numberOfChannels:RV,sampleCount:Math.round(IV*jV/yV),channelLayout:eV,pcmResolution:LV}}},eF=VV=>{const GV=new Uint8Array(20),FV=zV(GV);FV.setUint32(0,VV.sampleRate),FV.setUint32(4,VV.bitRate),FV.setUint32(8,VV.bitRate),GV[12]=VV.pcmResolution;const kV=VV.core&&!VV.hasExtensions?1:0,iV=new tG(GV);return iV.seekToByte(13),iV.writeBits(2,Math.max(MF.indexOf(VV.sampleCount),0)),iV.writeBits(5,kV),iV.writeBits(1,VV.core?.lfePresent?1:0),iV.writeBits(6,VV.core?.amode??0),iV.writeBits(14,VV.core?VV.core.frameSize-1:0),iV.writeBits(1,0),iV.writeBits(3,0),iV.writeBits(16,VV.channelLayout),iV.writeBits(1,0),iV.writeBits(1,0),iV.writeBits(1,0),iV.writeBits(5,0),GV},gF=["avc","hevc","vp9","av1","vp8","prores"],YF=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],wF=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],oF=[...wF,...YF],OF=["webvtt"],tF=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],qF=["ap4x","ap4h","apch","apcn","apcs","apco"],AF=["dtsc","dtsh","dtsl","dtse"],TF=VV=>{const GV=VV.split("."),FV=Number(GV[1]),kV=GV[2],iV=(FV<<5)+Number(kV.slice(0,-1)),lV="H"===kV.slice(-1)?1:0,fV=Number(GV[3]);return[129,iV,(lV<<7)+((8===fV?0:1)<<6)+((12===fV?1:0)<<5)+((GV[4]?Number(GV[4]):0)<<4)+((GV[5]?Number(GV[5][0]):1)<<3)+((GV[5]?Number(GV[5][1]):1)<<2)+(GV[5]?Number(GV[5][2]):0),0]},cF=/^pcm-([usf])(\\d+)(be)?$/,pF=VV=>{if(rV(YF.includes(VV)),"ulaw"===VV)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===VV)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const GV=cF.exec(VV);let FV;rV(GV),FV="u"===GV[1]?"unsigned":"s"===GV[1]?"signed":"float";return{dataType:FV,sampleSize:Number(GV[2])/8,littleEndian:"be"!==GV[3],silentValue:"pcm-u8"===VV?128:0}},aF=VV=>VV.startsWith("avc1")||VV.startsWith("avc3")?"avc":VV.startsWith("hev1")||VV.startsWith("hvc1")?"hevc":"vp8"===VV?"vp8":VV.startsWith("vp09")?"vp9":VV.startsWith("av01")?"av1":qF.includes(VV)?"prores":"mp3"===VV||"mp4a.69"===VV||"mp4a.6B"===VV||"mp4a.6b"===VV||"mp4a.40.34"===VV?"mp3":VV.startsWith("mp4a.40.")||"mp4a.67"===VV?"aac":"opus"===VV||"Opus"===VV?"opus":"vorbis"===VV?"vorbis":"flac"===VV?"flac":"ac-3"===VV||"ac3"===VV?"ac3":"ec-3"===VV||"eac3"===VV?"eac3":AF.includes(VV)?"dts":"ulaw"===VV?"ulaw":"alaw"===VV?"alaw":cF.test(VV)?VV:"webvtt"===VV?"webvtt":null,BF=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...qF],mF=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,DF=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,CF=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,UF=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,JF=(VV,GV)=>{if(!VV)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Video chunk metadata must be an object.");if(!VV.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof VV.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof VV.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!BF.some((GV=>VV.decoderConfig.codec.startsWith(GV))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(VV.decoderConfig.codedWidth)||VV.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(VV.decoderConfig.codedHeight)||VV.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==VV.decoderConfig.displayAspectWidth&&(!Number.isInteger(VV.decoderConfig.displayAspectWidth)||VV.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==VV.decoderConfig.displayAspectHeight&&(!Number.isInteger(VV.decoderConfig.displayAspectHeight)||VV.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==VV.decoderConfig.displayAspectWidth!==(void 0!==VV.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==VV.decoderConfig.description&&!kG(VV.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==VV.decoderConfig.colorSpace){const{colorSpace:GV}=VV.decoderConfig;if("object"!==typeof GV)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const FV=Object.keys(QV);if(null!=GV.primaries&&!FV.includes(GV.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${FV.join(", ")}.`);const kV=Object.keys(VG);if(null!=GV.transfer&&!kV.includes(GV.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kV.join(", ")}.`);const iV=Object.keys(GG);if(null!=GV.matrix&&!iV.includes(GV.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${iV.join(", ")}.`);if(null!=GV.fullRange&&"boolean"!==typeof GV.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(VV.decoderConfig.codec.startsWith("avc1")||VV.decoderConfig.codec.startsWith("avc3")){if(!mF.test(VV.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(VV.decoderConfig.codec.startsWith("hev1")||VV.decoderConfig.codec.startsWith("hvc1")){if(!DF.test(VV.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(VV.decoderConfig.codec.startsWith("vp8")){if("vp8"!==VV.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(VV.decoderConfig.codec.startsWith("vp09")){if(!CF.test(VV.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(VV.decoderConfig.codec.startsWith("av01")){if(!UF.test(VV.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(qF.some((GV=>VV.decoderConfig.codec.startsWith(GV)))&&!qF.some((GV=>VV.decoderConfig.codec===GV)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${qF.join(", ")}.`);if(null!==GV&&aF(VV.decoderConfig.codec)!==GV)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${VV.decoderConfig.codec}\' does not fit to the track codec \'${GV}\'.`)},EF=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],uF=(VV,GV)=>{if(!VV)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Audio chunk metadata must be an object.");if(!VV.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof VV.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof VV.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!EF.some((GV=>VV.decoderConfig.codec.startsWith(GV))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(VV.decoderConfig.sampleRate)||VV.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(VV.decoderConfig.numberOfChannels)||VV.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==VV.decoderConfig.description&&!kG(VV.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(VV.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==VV.decoderConfig.codec&&"mp4a.6B"!==VV.decoderConfig.codec&&"mp4a.6b"!==VV.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(VV.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("mp3")||VV.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==VV.decoderConfig.codec&&"mp4a.69"!==VV.decoderConfig.codec&&"mp4a.6B"!==VV.decoderConfig.codec&&"mp4a.6b"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(VV.decoderConfig.codec.startsWith("opus")){if("opus"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(VV.decoderConfig.description&&VV.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(VV.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!VV.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("flac")){if("flac"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const GV=42;if(!VV.decoderConfig.description||VV.decoderConfig.description.byteLength<GV)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(VV.decoderConfig.codec.startsWith("ac-3")||VV.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(VV.decoderConfig.codec.startsWith("ec-3")||VV.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==VV.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(VV.decoderConfig.codec.startsWith("dts")){if(!AF.includes(VV.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${AF.join(", ")}.`)}else if((VV.decoderConfig.codec.startsWith("pcm")||VV.decoderConfig.codec.startsWith("ulaw")||VV.decoderConfig.codec.startsWith("alaw"))&&!YF.includes(VV.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${YF.join(", ")}).`);if(null!==GV&&aF(VV.decoderConfig.codec)!==GV)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${VV.decoderConfig.codec}\' does not fit to the track codec \'${GV}\'.`)},rF=VV=>{if(!VV)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof VV)throw new TypeError("Subtitle metadata must be an object.");if(!VV.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof VV.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof VV.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var ZF;!function(VV){VV[VV.FrameCount=1]="FrameCount",VV[VV.FileSize=2]="FileSize",VV[VV.Toc=4]="Toc"}(ZF||(ZF={}));class WF{constructor(VV,GV,FV,kV,iV){this.bytes=VV,this.view=GV,this.offset=FV,this.start=kV,this.end=iV,this.bufferPos=kV-FV}static tempFromBytes(VV){return new WF(VV,zV(VV),0,0,VV.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(VV){this.bufferPos=VV-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(VV){this.bufferPos+=VV}slice(VV){let GV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-VV;if(VV<this.start||VV+GV>this.end)throw new RangeError("Slicing outside of original slice.");return new WF(this.bytes,this.view,this.offset,VV,VV+GV)}}const vF=(VV,GV)=>{if(VV.filePos<VV.start||VV.filePos+GV>VV.end)throw new RangeError(`Tried reading [${VV.filePos}, ${VV.filePos+GV}), but slice is [${VV.start}, ${VV.end}). This is likely an internal error, please report it alongside the file that caused it.`)},SF=(VV,GV)=>{vF(VV,GV);const FV=VV.bytes.subarray(VV.bufferPos,VV.bufferPos+GV);return VV.bufferPos+=GV,FV};var PF,HF;!function(VV){VV[VV.Unsynchronisation=128]="Unsynchronisation",VV[VV.ExtendedHeader=64]="ExtendedHeader",VV[VV.ExperimentalIndicator=32]="ExperimentalIndicator",VV[VV.Footer=16]="Footer"}(PF||(PF={})),function(VV){VV[VV.ISO_8859_1=0]="ISO_8859_1",VV[VV.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",VV[VV.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",VV[VV.UTF_8=3]="UTF_8"}(HF||(HF={}));class nF{constructor(VV){this.mutex=new iG,this.trackTimestampInfo=new WeakMap,this.output=VV}onTrackClose(VV){}validateTimestamp(VV,GV,FV){let kV=this.trackTimestampInfo.get(VV);if(kV){if(FV&&(kV.maxTimestampBeforeLastKeyPacket=kV.maxTimestamp),null!==kV.maxTimestampBeforeLastKeyPacket&&GV<kV.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${GV}s, but largest timestamp is ${kV.maxTimestampBeforeLastKeyPacket}s.`);kV.maxTimestamp=Math.max(kV.maxTimestamp,GV)}else{if(!FV)throw new Error("First packet must be a key packet.");kV={maxTimestamp:GV,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(VV,kV)}}}const xF=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const sF=VV=>{const GV=Math.floor(VV/36e5),FV=Math.floor(VV%36e5/6e4),kV=Math.floor(VV%6e4/1e3),iV=VV%1e3;return GV.toString().padStart(2,"0")+":"+FV.toString().padStart(2,"0")+":"+kV.toString().padStart(2,"0")+"."+iV.toString().padStart(3,"0")};class NF{constructor(VV){this.writer=VV,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(VV){this.helperView.setUint32(0,VV,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(VV){this.helperView.setUint32(0,Math.floor(VV/2**32),!1),this.helperView.setUint32(4,VV,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(VV){for(let GV=0;GV<VV.length;GV++)this.helperView.setUint8(GV%8,VV.charCodeAt(GV)),GV%8===7&&this.writer.write(this.helper);VV.length%8!==0&&this.writer.write(this.helper.subarray(0,VV.length%8))}writeBox(VV){if(this.offsets.set(VV,this.writer.getPos()),VV.contents&&!VV.children)this.writeBoxHeader(VV,VV.size??VV.contents.byteLength+8),this.writer.write(VV.contents);else{const GV=this.writer.getPos();if(this.writeBoxHeader(VV,0),VV.contents&&this.writer.write(VV.contents),VV.children)for(const iV of VV.children)iV&&this.writeBox(iV);const FV=this.writer.getPos(),kV=VV.size??FV-GV;this.writer.seek(GV),this.writeBoxHeader(VV,kV),this.writer.seek(FV)}}writeBoxHeader(VV,GV){this.writeU32(VV.largeSize?1:GV),this.writeAscii(VV.type),VV.largeSize&&this.writeU64(GV)}measureBoxHeader(VV){return 8+(VV.largeSize?8:0)}patchBox(VV){const GV=this.offsets.get(VV);rV(void 0!==GV);const FV=this.writer.getPos();this.writer.seek(GV),this.writeBox(VV),this.writer.seek(FV)}measureBox(VV){if(VV.contents&&!VV.children){return this.measureBoxHeader(VV)+VV.contents.byteLength}{let GV=this.measureBoxHeader(VV);if(VV.contents&&(GV+=VV.contents.byteLength),VV.children)for(const FV of VV.children)FV&&(GV+=this.measureBox(FV));return GV}}}const zF=new Uint8Array(8),bF=new DataView(zF.buffer),hF=VV=>[(VV%256+256)%256],QF=VV=>(bF.setUint16(0,VV,!1),[zF[0],zF[1]]),Vk=VV=>(bF.setInt16(0,VV,!1),[zF[0],zF[1]]),Gk=VV=>(bF.setUint32(0,VV,!1),[zF[1],zF[2],zF[3]]),Fk=VV=>(bF.setUint32(0,VV,!1),[zF[0],zF[1],zF[2],zF[3]]),kk=VV=>(bF.setInt32(0,VV,!1),[zF[0],zF[1],zF[2],zF[3]]),ik=VV=>(bF.setUint32(0,Math.floor(VV/2**32),!1),bF.setUint32(4,VV,!1),[zF[0],zF[1],zF[2],zF[3],zF[4],zF[5],zF[6],zF[7]]),lk=VV=>(bF.setInt32(0,Math.floor(VV/2**32),!1),bF.setUint32(4,VV,!1),[zF[0],zF[1],zF[2],zF[3],zF[4],zF[5],zF[6],zF[7]]),fk=VV=>(bF.setInt16(0,256*VV,!1),[zF[0],zF[1]]),Kk=VV=>(bF.setInt32(0,65536*VV,!1),[zF[0],zF[1],zF[2],zF[3]]),yk=VV=>(bF.setInt32(0,2**30*VV,!1),[zF[0],zF[1],zF[2],zF[3]]),Ik=(VV,GV)=>{const FV=[];let kV=VV;do{let VV=127&kV;kV>>=7,FV.length>0&&(VV|=128),FV.push(VV),void 0!==GV&&GV--}while(kV>0||GV);return FV.reverse()},dk=function(VV){let GV=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const FV=Array(VV.length).fill(null).map(((GV,FV)=>VV.charCodeAt(FV)));return GV&&FV.push(0),FV},Xk=VV=>[Kk(VV[0]),Kk(VV[1]),yk(VV[2]),Kk(VV[3]),Kk(VV[4]),yk(VV[5]),Kk(VV[6]),Kk(VV[7]),yk(VV[8])],Mk=(VV,GV,FV)=>({type:VV,contents:GV&&new Uint8Array(GV.flat(10)),children:FV}),Lk=(VV,GV,FV,kV,iV)=>Mk(VV,[hF(GV),Gk(FV),kV??[]],iV),jk=()=>Mk("styp",[dk("iso5"),Fk(0),dk("iso5"),dk("iso6"),dk("mp41"),dk("cmfc"),dk("dash")]),Rk=(VV,GV)=>{const FV=Math.max(0,VV.minWrittenTimestamp);let kV=Math.max(0,VV.maxWrittenEndTimestamp-FV);return Number.isFinite(kV)||(kV=0),Lk("sidx",1,0,[Fk(1),Fk(si),ik(zi(FV,si)),ik(0),QF(0),QF(1),Fk(2147483647&GV),Fk(zi(kV,si)),Fk(0)])},ek=VV=>({type:"mdat",largeSize:VV}),gk=VV=>Mk("moov",void 0,[Yk(VV.creationTime,VV.trackDatas),...VV.trackDatas.map((GV=>wk(GV,VV.creationTime))),VV.isFragmented?Ki(VV.trackDatas):null,Oi(VV)]),Yk=(VV,GV)=>{const FV=Math.max(0,...GV.map((VV=>Math.max(0,zi(bi(VV),si)+zi(VV.startTimestampOffset??0,si))))),kV=Math.max(0,...GV.map((VV=>VV.track.id)))+1,iV=!nV(VV)||!nV(FV),lV=iV?ik:Fk;return Lk("mvhd",+iV,0,[lV(VV),lV(VV),Fk(si),lV(FV),Kk(1),fk(1),Array(10).fill(0),Xk(WV),Array(24).fill(0),Fk(kV)])},wk=(VV,GV)=>{const FV=Ni(VV),kV=null!==VV.startTimestampOffset&&0!==VV.startTimestampOffset;return Mk("trak",void 0,[Ok(VV,GV),kV?tk(VV):null,qk(VV,GV),void 0!==FV.name?Mk("udta",void 0,[Mk("name",[...hV.encode(FV.name)])]):null])},Ok=(VV,GV)=>{const FV=Math.max(0,zi(bi(VV),si)+zi(VV.startTimestampOffset??0,si)),kV=!nV(GV)||!nV(FV),iV=kV?ik:Fk;let lV;if("video"===VV.type&&VV.track.metadata.transformationMatrix)lV=VV.track.metadata.transformationMatrix;else if("video"===VV.type){const{rotation:GV,flip:FV}=VV.track.metadata;lV=((VV,GV,FV)=>{const[kV,iV,,lV,fV]=VV,KV=Math.abs(kV)*GV+Math.abs(lV)*FV,yV=Math.abs(iV)*GV+Math.abs(fV)*FV;return PV(PV(SV(-GV/2,-FV/2),VV),SV(KV/2,yV/2))})(PV(vV(GV??0),[FV?-1:1,0,0,0,1,0,0,0,1]),VV.info.width,VV.info.height)}else lV=WV;let fV=2;!1!==VV.track.metadata.disposition?.default&&(fV|=1);const KV="video"===VV.type?0:"audio"===VV.type?1:"subtitle"===VV.type?2:fG(VV);return Lk("tkhd",+kV,fV,[iV(GV),iV(GV),Fk(VV.track.id),Fk(0),iV(FV),Array(8).fill(0),QF(0),QF(KV),fk("audio"===VV.type?1:0),QF(0),Xk(lV),Kk("video"===VV.type?VV.info.width:0),Kk("video"===VV.type?VV.info.height:0)])},tk=VV=>{const GV=VV.startTimestampOffset;if(rV(null!==GV),GV>0){const FV=zi(GV,si),kV=zi(bi(VV),si),iV=!nV(FV)||!nV(kV),lV=iV?ik:Fk,fV=iV?lk:kk;return Mk("edts",void 0,[Lk("elst",iV?1:0,0,[Fk(2),lV(FV),fV(-1),Kk(1),lV(kV),fV(0),Kk(1)])])}{const kV=zi(-GV,VV.timescale),iV=Math.max(0,zi(bi(VV),si)+zi(GV,si)),lV=!((FV=kV)>=-(2**31)&&FV<2**31)||!nV(iV),fV=lV?ik:Fk,KV=lV?lk:kk;return Mk("edts",void 0,[Lk("elst",lV?1:0,0,[Fk(1),fV(iV),KV(kV),Kk(1)])])}var FV},qk=(VV,GV)=>Mk("mdia",void 0,[Ak(VV,GV),pk(!0,Tk[VV.type],ck[VV.type]),ak(VV)]),Ak=(VV,GV)=>{const FV=zi(bi(VV),VV.timescale),kV=!nV(GV)||!nV(FV),iV=kV?ik:Fk;return Lk("mdhd",+kV,0,[iV(GV),iV(GV),Fk(VV.timescale),iV(FV),QF(ui(VV.track.metadata.languageCode??yG)),QF(0)])},Tk={video:"vide",audio:"soun",subtitle:"text"},ck={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},pk=function(VV,GV,FV){let kV=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Lk("hdlr",0,0,[VV?dk("mhlr"):Fk(0),dk(GV),dk(kV),Fk(0),Fk(0),dk(FV,!0)])},ak=VV=>Mk("minf",void 0,[Bk[VV.type](),mk(),Uk(VV)]),Bk={video:()=>Lk("vmhd",0,1,[QF(0),QF(0),QF(0),QF(0)]),audio:()=>Lk("smhd",0,0,[QF(0),QF(0)]),subtitle:()=>Lk("nmhd",0,0)},mk=()=>Mk("dinf",void 0,[Dk()]),Dk=()=>Lk("dref",0,0,[Fk(1)],[Ck()]),Ck=()=>Lk("url ",0,1),Uk=VV=>{const GV=VV.compositionTimeOffsetTable.length>1||VV.compositionTimeOffsetTable.some((VV=>0!==VV.sampleCompositionTimeOffset));return Mk("stbl",void 0,[Jk(VV),Vi(VV),GV?li(VV):null,GV?fi(VV):null,Fi(VV),ki(VV),ii(VV),Gi(VV)])},Jk=VV=>{let GV;if("video"===VV.type)GV=Ek(mi(VV.track.source._codec,VV.info.decoderConfig.codec),VV);else if("audio"===VV.type){const FV=Ci(VV.track.source._codec,VV.info.decoderConfig.codec,VV.muxer.isQuickTime);rV(FV),GV=vk(FV,VV)}else"subtitle"===VV.type&&(GV=Qk(Ji[VV.track.source._codec],VV));return rV(GV),Lk("stsd",0,0,[Fk(1)],[GV])},Ek=(VV,GV)=>Mk(VV,[Array(6).fill(0),QF(1),QF(0),QF(0),Array(12).fill(0),QF(GV.info.width),QF(GV.info.height),Fk(4718592),Fk(4718592),Fk(0),QF(1),hF(18),dk(UG),Array(13).fill(0),QF(GV.info.hasAlphaChannel?32:24),Vk(65535)],[Di[GV.track.source._codec]?.(GV)??null,rk(GV),FG(GV.info.decoderConfig.colorSpace)?null:Zk(GV),uk(GV)]),uk=VV=>0===VV.avgBitrate&&0===VV.maxBitrate?null:Mk("btrt",[Fk(0),Fk(VV.maxBitrate),Fk(VV.avgBitrate)]),rk=VV=>VV.info.pixelAspectRatio.num===VV.info.pixelAspectRatio.den?null:Mk("pasp",[Fk(VV.info.pixelAspectRatio.num),Fk(VV.info.pixelAspectRatio.den)]),Zk=VV=>{const GV=VV.info.decoderConfig.colorSpace;return Mk("colr",[dk(VV.muxer.isQuickTime?"nclc":"nclx"),QF(null!=GV?.primaries?QV[GV.primaries]:2),QF(null!=GV?.transfer?VG[GV.transfer]:2),QF(null!=GV?.matrix?GG[GV.matrix]:2),VV.muxer.isQuickTime?[]:hF((GV?.fullRange?1:0)<<7)])},Wk=VV=>{if(!VV.info.decoderConfig)return null;const GV=VV.info.decoderConfig,FV=GV.codec.split("."),kV=Number(FV[1]),iV=Number(FV[2]),lV=(Number(FV[3])<<4)+((FV[4]?Number(FV[4]):1)<<1)+(FV[8]?Number(FV[8]):Number(GV.colorSpace?.fullRange??0)),fV=FV[5]?Number(FV[5]):GV.colorSpace?.primaries?QV[GV.colorSpace.primaries]:1,KV=FV[6]?Number(FV[6]):GV.colorSpace?.transfer?VG[GV.colorSpace.transfer]:1,yV=FV[7]?Number(FV[7]):GV.colorSpace?.matrix?GG[GV.colorSpace.matrix]:1;return Lk("vpcC",1,0,[hF(kV),hF(iV),hF(lV),hF(fV),hF(KV),hF(yV),QF(0)])},vk=(VV,GV)=>{let FV,kV=0,iV=16;const lV=YF.includes(GV.track.source._codec);if(lV){const VV=GV.track.source._codec,{sampleSize:FV}=pF(VV);iV=8*FV,iV>16&&(kV=1)}if(GV.muxer.isQuickTime&&(kV=1),0===kV)FV=[Array(6).fill(0),QF(1),QF(kV),QF(0),Fk(0),QF(GV.info.numberOfChannels),QF(iV),QF(0),QF(0),QF(GV.info.sampleRate<65536?GV.info.sampleRate:0),QF(0)];else{const VV=lV?0:-2;FV=[Array(6).fill(0),QF(1),QF(kV),QF(0),Fk(0),QF(GV.info.numberOfChannels),QF(Math.min(iV,16)),Vk(VV),QF(0),QF(GV.info.sampleRate<65536?GV.info.sampleRate:0),QF(0),lV?[Fk(1),Fk(iV/8),Fk(GV.info.numberOfChannels*iV/8)]:[Fk(0),Fk(0),Fk(0)],Fk(2)]}return Mk(VV,FV,[Ui(GV.track.source._codec,GV.muxer.isQuickTime)?.(GV)??null,uk(GV)])},Sk=VV=>{let GV;switch(VV.track.source._codec){case"aac":GV=64;break;case"mp3":GV=107;break;case"vorbis":GV=221;break;default:throw new Error(`Unhandled audio codec: ${VV.track.source._codec}`)}let FV=[...hF(GV),...hF(21),...Gk(0),...Fk(VV.maxBitrate),...Fk(VV.avgBitrate)];if(VV.info.decoderConfig.description){const GV=NV(VV.info.decoderConfig.description);FV=[...FV,...hF(5),...Ik(GV.byteLength),...GV]}return FV=[...QF(1),...hF(0),...hF(4),...Ik(FV.length),...FV,...hF(6),...hF(1),...hF(2)],FV=[...hF(3),...Ik(FV.length),...FV],Lk("esds",0,0,FV)},Pk=VV=>Mk("wave",void 0,[Hk(VV),nk(VV),Mk("\\0\\0\\0\\0")]),Hk=VV=>Mk("frma",[dk(Ci(VV.track.source._codec,VV.info.decoderConfig.codec,VV.muxer.isQuickTime))]),nk=VV=>{const{littleEndian:GV}=pF(VV.track.source._codec);return Mk("enda",[QF(+GV)])},xk=VV=>{let GV=VV.info.numberOfChannels,FV=3840,kV=VV.info.sampleRate,iV=0,lV=0,fV=new Uint8Array(0);const KV=VV.info.decoderConfig?.description;if(KV){rV(KV.byteLength>=18);const VV=NV(KV),yV=FF(VV);GV=yV.outputChannelCount,FV=yV.preSkip,kV=yV.inputSampleRate,iV=yV.outputGain,lV=yV.channelMappingFamily,yV.channelMappingTable&&(fV=yV.channelMappingTable)}return Mk("dOps",[hF(0),hF(GV),QF(FV),Fk(kV),Vk(iV),hF(lV),...fV])},sk=VV=>{const GV=VV.info.decoderConfig?.description;rV(GV);const FV=NV(GV);return Lk("dfLa",0,0,[...FV.subarray(4)])},Nk=VV=>{const{littleEndian:GV,sampleSize:FV}=pF(VV.track.source._codec);return Lk("pcmC",0,0,[hF(+GV),hF(8*FV)])},zk=VV=>{rV(VV.info.primingPacket);const GV=(VV=>{if(VV.length<7)return null;if(11!==VV[0]||119!==VV[1])return null;const GV=new tG(VV);GV.skipBits(16),GV.skipBits(16);const FV=GV.readBits(2);if(3===FV)return null;const kV=GV.readBits(6),iV=GV.readBits(5);if(iV>8)return null;const lV=GV.readBits(3),fV=GV.readBits(3);return 0!==(1&fV)&&1!==fV&&GV.skipBits(2),0!==(4&fV)&&GV.skipBits(2),2===fV&&GV.skipBits(2),{fscod:FV,bsid:iV,bsmod:lV,acmod:fV,lfeon:GV.readBits(1),bitRateCode:Math.floor(kV/2)}})(VV.info.primingPacket.data);if(!GV)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const FV=new Uint8Array(3),kV=new tG(FV);return kV.writeBits(2,GV.fscod),kV.writeBits(5,GV.bsid),kV.writeBits(3,GV.bsmod),kV.writeBits(3,GV.acmod),kV.writeBits(1,GV.lfeon),kV.writeBits(5,GV.bitRateCode),kV.writeBits(5,0),Mk("dac3",[...FV])},bk=VV=>{rV(VV.info.primingPacket);const GV=(VV=>{if(VV.length<6)return null;if(11!==VV[0]||119!==VV[1])return null;const GV=new tG(VV);GV.skipBits(16);const FV=GV.readBits(2);if(GV.skipBits(3),0!==FV&&2!==FV)return null;const kV=GV.readBits(11),iV=GV.readBits(2);let lV,fV=0;3===iV?(fV=GV.readBits(2),lV=3):lV=GV.readBits(2);const KV=GV.readBits(3),yV=GV.readBits(1),IV=GV.readBits(5);if(IV<11||IV>16)return null;const dV=iF[lV];let XV;return XV=iV<3?DG[iV]/1e3:CG[fV]/1e3,{dataRate:Math.round((kV+1)*XV/(16*dV)),substreams:[{fscod:iV,fscod2:fV,bsid:IV,bsmod:0,acmod:KV,lfeon:yV,numDepSub:0,chanLoc:0}]}})(VV.info.primingPacket.data);if(!GV)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let FV=16;for(const fV of GV.substreams)FV+=23,fV.numDepSub>0?FV+=9:FV+=1;const kV=Math.ceil(FV/8),iV=new Uint8Array(kV),lV=new tG(iV);lV.writeBits(13,GV.dataRate),lV.writeBits(3,GV.substreams.length-1);for(const fV of GV.substreams)lV.writeBits(2,fV.fscod),lV.writeBits(5,fV.bsid),lV.writeBits(1,0),lV.writeBits(1,0),lV.writeBits(3,fV.bsmod),lV.writeBits(3,fV.acmod),lV.writeBits(1,fV.lfeon),lV.writeBits(3,0),lV.writeBits(4,fV.numDepSub),fV.numDepSub>0?lV.writeBits(9,fV.chanLoc):lV.writeBits(1,0);return Mk("dec3",[...iV])},hk=VV=>{rV(VV.info.primingPacket);const GV=LF(VV.info.primingPacket.data);if(!GV)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Mk("ddts",[...eF(GV)])},Qk=(VV,GV)=>Mk(VV,[Array(6).fill(0),QF(1)],[Ei[GV.track.source._codec](GV),uk(GV)]),Vi=VV=>Lk("stts",0,0,[Fk(VV.timeToSampleTable.length),VV.timeToSampleTable.map((VV=>[Fk(VV.sampleCount),Fk(VV.sampleDelta)]))]),Gi=VV=>{if(VV.samples.every((VV=>"key"===VV.type)))return null;const GV=[...VV.samples.entries()].filter((VV=>{let[,GV]=VV;return"key"===GV.type}));return Lk("stss",0,0,[Fk(GV.length),GV.map((VV=>{let[GV]=VV;return Fk(GV+1)}))])},Fi=VV=>Lk("stsc",0,0,[Fk(VV.compactlyCodedChunkTable.length),VV.compactlyCodedChunkTable.map((VV=>[Fk(VV.firstChunk),Fk(VV.samplesPerChunk),Fk(1)]))]),ki=VV=>{if("audio"===VV.type&&VV.info.requiresPcmTransformation){const{sampleSize:GV}=pF(VV.track.source._codec);return Lk("stsz",0,0,[Fk(GV*VV.info.numberOfChannels),Fk(VV.samples.reduce(((GV,FV)=>GV+zi(FV.duration,VV.timescale)),0))])}return Lk("stsz",0,0,[Fk(0),Fk(VV.samples.length),VV.samples.map((VV=>Fk(VV.size)))])},ii=VV=>VV.finalizedChunks.length>0&&HV(VV.finalizedChunks).offset>=2**32?Lk("co64",0,0,[Fk(VV.finalizedChunks.length),VV.finalizedChunks.map((VV=>ik(VV.offset)))]):Lk("stco",0,0,[Fk(VV.finalizedChunks.length),VV.finalizedChunks.map((VV=>Fk(VV.offset)))]),li=VV=>Lk("ctts",1,0,[Fk(VV.compositionTimeOffsetTable.length),VV.compositionTimeOffsetTable.map((VV=>[Fk(VV.sampleCount),kk(VV.sampleCompositionTimeOffset)]))]),fi=VV=>{let GV=1/0,FV=-1/0,kV=1/0,iV=-1/0;rV(VV.compositionTimeOffsetTable.length>0),rV(VV.samples.length>0);for(let fV=0;fV<VV.compositionTimeOffsetTable.length;fV++){const kV=VV.compositionTimeOffsetTable[fV];GV=Math.min(GV,kV.sampleCompositionTimeOffset),FV=Math.max(FV,kV.sampleCompositionTimeOffset)}for(let fV=0;fV<VV.samples.length;fV++){const GV=VV.samples[fV];kV=Math.min(kV,zi(GV.timestamp,VV.timescale)),iV=Math.max(iV,zi(GV.timestamp+GV.duration,VV.timescale))}const lV=Math.max(-GV,0);return iV>=2**31?null:Lk("cslg",0,0,[kk(lV),kk(GV),kk(FV),kk(kV),kk(iV)])},Ki=VV=>Mk("mvex",void 0,VV.map(yi)),yi=VV=>Lk("trex",0,0,[Fk(VV.track.id),Fk(1),Fk(0),Fk(0),Fk(0)]),Ii=(VV,GV)=>Mk("moof",void 0,[di(VV),...GV.map(Mi)]),di=VV=>Lk("mfhd",0,0,[Fk(VV)]),Xi=VV=>{let GV=0,FV=0;const kV="delta"===VV.type;return FV|=+kV,GV|=kV?1:2,GV<<24|FV<<16},Mi=VV=>Mk("traf",void 0,[Li(VV),ji(VV),Ri(VV)]),Li=VV=>{rV(VV.currentChunk);let GV=0;GV|=8,GV|=16,GV|=32,GV|=131072;const FV=VV.currentChunk.samples[1]??VV.currentChunk.samples[0],kV={duration:FV.timescaleUnitsToNextSample,size:FV.size,flags:Xi(FV)};return Lk("tfhd",0,131128,[Fk(VV.track.id),Fk(kV.duration),Fk(kV.size),Fk(kV.flags)])},ji=VV=>(rV(VV.currentChunk),Lk("tfdt",1,0,[ik(zi(VV.currentChunk.startTimestamp,VV.timescale))])),Ri=VV=>{rV(VV.currentChunk);const GV=VV.currentChunk.samples.map((VV=>VV.timescaleUnitsToNextSample)),FV=VV.currentChunk.samples.map((VV=>VV.size)),kV=VV.currentChunk.samples.map(Xi),iV=VV.currentChunk.samples.map((GV=>zi(GV.timestamp-GV.decodeTimestamp,VV.timescale))),lV=new Set(GV),fV=new Set(FV),KV=new Set(kV),yV=new Set(iV),IV=2===KV.size&&kV[0]!==kV[1],dV=lV.size>1,XV=fV.size>1,MV=!IV&&KV.size>1,LV=yV.size>1||[...yV].some((VV=>0!==VV));let jV=0;return jV|=1,jV|=4*+IV,jV|=256*+dV,jV|=512*+XV,jV|=1024*+MV,jV|=2048*+LV,Lk("trun",1,jV,[Fk(VV.currentChunk.samples.length),Fk(VV.currentChunk.offset-VV.currentChunk.moofOffset||0),IV?Fk(kV[0]):[],VV.currentChunk.samples.map(((VV,lV)=>[dV?Fk(GV[lV]):[],XV?Fk(FV[lV]):[],MV?Fk(kV[lV]):[],LV?kk(iV[lV]):[]]))])},ei=VV=>Lk("tfra",1,0,[Fk(VV.track.id),Fk(63),Fk(VV.finalizedChunks.length),VV.finalizedChunks.map((GV=>[ik(zi(GV.samples[0].timestamp,VV.timescale)),ik(GV.moofOffset),Fk(GV.trafIndex+1),Fk(1),Fk(1)]))]),gi=()=>Lk("mfro",0,0,[Fk(0)]),Yi=()=>Mk("vtte"),wi=(VV,GV,FV,kV,iV)=>Mk("vttc",void 0,[null!==iV?Mk("vsid",[kk(iV)]):null,null!==FV?Mk("iden",[...hV.encode(FV)]):null,null!==GV?Mk("ctim",[...hV.encode(sF(GV))]):null,null!==kV?Mk("sttg",[...hV.encode(kV)]):null,Mk("payl",[...hV.encode(VV)])]),oi=VV=>Mk("vtta",[...hV.encode(VV)]),Oi=VV=>{const GV=[],FV=VV.format._options.metadataFormat??"auto",kV=VV.output._metadataTags;if("mdir"===FV||"auto"===FV&&!VV.isQuickTime){const VV=ci(kV);VV&&GV.push(VV)}else if("mdta"===FV){const VV=ai(kV);VV&&GV.push(VV)}else("udta"===FV||"auto"===FV&&VV.isQuickTime)&&ti(GV,VV.output._metadataTags);return 0===GV.length?null:Mk("udta",void 0,GV)},ti=(VV,GV)=>{for(const{key:FV,value:kV}of jG(GV))switch(FV){case"title":VV.push(qi("\\xa9nam",kV));break;case"description":VV.push(qi("\\xa9des",kV));break;case"artist":VV.push(qi("\\xa9ART",kV));break;case"album":VV.push(qi("\\xa9alb",kV));break;case"albumArtist":VV.push(qi("albr",kV));break;case"genre":VV.push(qi("\\xa9gen",kV));break;case"date":VV.push(qi("\\xa9day",kV.toISOString().slice(0,10)));break;case"comment":VV.push(qi("\\xa9cmt",kV));break;case"lyrics":VV.push(qi("\\xa9lyr",kV));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:fG(FV)}if(GV.raw)for(const FV in GV.raw){const kV=GV.raw[FV];null==kV||4!==FV.length||VV.some((VV=>VV.type===FV))||("string"===typeof kV?VV.push(qi(FV,kV)):kV instanceof Uint8Array&&VV.push(Mk(FV,Array.from(kV))))}},qi=(VV,GV)=>{const FV=hV.encode(GV);return Mk(VV,[QF(FV.length),QF(ui("und")),Array.from(FV)])},Ai={"image/jpeg":13,"image/png":14,"image/bmp":27},Ti=(VV,GV)=>{const FV=[];for(const{key:kV,value:iV}of jG(VV))switch(kV){case"title":FV.push({key:GV?"title":"\\xa9nam",value:Bi(iV)});break;case"description":FV.push({key:GV?"description":"\\xa9des",value:Bi(iV)});break;case"artist":FV.push({key:GV?"artist":"\\xa9ART",value:Bi(iV)});break;case"album":FV.push({key:GV?"album":"\\xa9alb",value:Bi(iV)});break;case"albumArtist":FV.push({key:GV?"album_artist":"aART",value:Bi(iV)});break;case"comment":FV.push({key:GV?"comment":"\\xa9cmt",value:Bi(iV)});break;case"genre":FV.push({key:GV?"genre":"\\xa9gen",value:Bi(iV)});break;case"beatsPerMinute":GV||FV.push({key:"tmpo",value:Mk("data",[Fk(21),Fk(0),QF(iV)])});break;case"lyrics":FV.push({key:GV?"lyrics":"\\xa9lyr",value:Bi(iV)});break;case"date":FV.push({key:GV?"date":"\\xa9day",value:Bi(iV.toISOString().slice(0,10))});break;case"images":for(const VV of iV)"coverFront"===VV.kind&&FV.push({key:"covr",value:Mk("data",[Fk(Ai[VV.mimeType]??0),Fk(0),Array.from(VV.data)])});break;case"trackNumber":if(GV){const GV=void 0!==VV.tracksTotal?`${iV}/${VV.tracksTotal}`:iV.toString();FV.push({key:"track",value:Bi(GV)})}else FV.push({key:"trkn",value:Mk("data",[Fk(0),Fk(0),QF(0),QF(iV),QF(VV.tracksTotal??0),QF(0)])});break;case"discNumber":GV||FV.push({key:"disc",value:Mk("data",[Fk(0),Fk(0),QF(0),QF(iV),QF(VV.discsTotal??0),QF(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:fG(kV)}if(VV.raw)for(const kV in VV.raw){const iV=VV.raw[kV];null==iV||!GV&&4!==kV.length||FV.some((VV=>VV.key===kV))||("string"===typeof iV?FV.push({key:kV,value:Bi(iV)}):iV instanceof Uint8Array?FV.push({key:kV,value:Mk("data",[Fk(0),Fk(0),Array.from(iV)])}):iV instanceof oG&&FV.push({key:kV,value:Mk("data",[Fk(Ai[iV.mimeType]??0),Fk(0),Array.from(iV.data)])}))}return FV},ci=VV=>{const GV=Ti(VV,!1);return 0===GV.length?null:Lk("meta",0,0,void 0,[pk(!1,"mdir","","appl"),Mk("ilst",void 0,GV.map((VV=>Mk(VV.key,void 0,[VV.value]))))])},ai=VV=>{const GV=Ti(VV,!0);return 0===GV.length?null:Mk("meta",void 0,[pk(!1,"mdta",""),Lk("keys",0,0,[Fk(GV.length)],GV.map((VV=>Mk("mdta",[...hV.encode(VV.key)])))),Mk("ilst",void 0,GV.map(((VV,GV)=>{const FV=String.fromCharCode(...Fk(GV+1));return Mk(FV,void 0,[VV.value])})))])},Bi=VV=>Mk("data",[Fk(1),Fk(0),...hV.encode(VV)]),mi=(VV,GV)=>{switch(VV){case"avc":return GV.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return GV}},Di={avc:VV=>VV.info.decoderConfig&&Mk("avcC",[...NV(VV.info.decoderConfig.description)]),hevc:VV=>VV.info.decoderConfig&&Mk("hvcC",[...NV(VV.info.decoderConfig.description)]),vp8:Wk,vp9:Wk,av1:VV=>Mk("av1C",TF(VV.info.decoderConfig.codec)),prores:null},Ci=(VV,GV,FV)=>{switch(VV){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return GV}if(FV)switch(VV){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(VV){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Ui=(VV,GV)=>{switch(VV){case"aac":case"mp3":case"vorbis":return Sk;case"opus":return xk;case"flac":return sk;case"ac3":return zk;case"eac3":return bk;case"dts":return hk}if(GV)switch(VV){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Pk}else switch(VV){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Nk}return null},Ji={webvtt:"wvtt"},Ei={webvtt:VV=>Mk("vttC",[...hV.encode(VV.info.config.description)])},ui=VV=>{rV(3===VV.length);let GV=0;for(let FV=0;FV<3;FV++)GV<<=5,GV+=VV.charCodeAt(FV)-96;return GV};class ri{constructor(VV,GV){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,VV._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=VV,VV._setMonotonicity(GV),VV._writerAcquired=!0}start(){rV(!this.started),this.target._start(),this.started=!0}write(VV){rV(this.started&&!this.finalized),this.maybeTrackWrites(VV),this.target._write(VV,this.pos),this.pos+=VV.byteLength}seek(VV){this.pos=VV}getPos(){return this.pos}async flush(){return rV(this.started&&!this.finalized),this.target._flush()}async finalize(){rV(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(VV){if(!this.trackedWrites)return;let GV=this.getPos();if(GV<this.trackedStart){if(GV+VV.byteLength<=this.trackedStart)return;VV=VV.subarray(this.trackedStart-GV),GV=0}const FV=GV+VV.byteLength-this.trackedStart;let kV=this.trackedWrites.byteLength;for(;kV<FV;)kV*=2;if(kV!==this.trackedWrites.byteLength){const VV=new Uint8Array(kV);VV.set(this.trackedWrites,0),this.trackedWrites=VV}this.trackedWrites.set(VV,GV-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,GV+VV.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const VV={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,VV}}FV(5);class Zi extends YG{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(VV){!1!==this._monotonicity&&(this._monotonicity=VV)}_dispatchWrite(VV,GV){this.onwrite?.(VV,GV),this._emit("write",{start:VV,end:GV})}slice(VV){if(!Number.isInteger(VV)||VV<0)throw new TypeError("offset must be a non-negative integer.");return new Hi(this,VV)}}const Wi=65536,vi=2**32;class Si extends Zi{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!VV||"object"!==typeof VV)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==VV.onFinalize&&"function"!==typeof VV.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=VV,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Wi,{maxByteLength:vi})}catch{this._buffer=new ArrayBuffer(Wi),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Wi);this._bytes=new Uint8Array(this._buffer)}_ensureSize(VV){let GV=this._buffer.byteLength;for(;GV<VV;)GV*=2;if(GV!==this._buffer.byteLength){if(GV>vi)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(GV);else{const VV=new ArrayBuffer(GV),FV=new Uint8Array(VV);FV.set(this._bytes,0),this._buffer=VV,this._bytes=FV}}}_start(){}_write(VV,GV){this._ensureSize(GV+VV.byteLength),this._bytes.set(VV,GV),this._maxPos=Math.max(this._maxPos,GV+VV.byteLength),this._dispatchWrite(GV,GV+VV.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(VV,GV){return this._bytes.slice(VV,GV)}}class Pi extends Zi{_start(){}_write(VV,GV){this._dispatchWrite(GV,GV+VV.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Hi extends Zi{constructor(VV,GV){super(),this._baseTarget=VV,this._offset=GV}_start(){}_write(VV,GV){this._baseTarget._write(VV,this._offset+GV),this._dispatchWrite(GV,GV+VV.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(VV){super._setMonotonicity(VV),this._baseTarget._setMonotonicity(VV)}}class ni{constructor(VV,GV){if(this.rootPath=VV,this.getTarget=GV,"string"!==typeof VV)throw new TypeError("rootPath must be a string.");if("function"!==typeof GV)throw new TypeError("getTarget must be a function.")}}const xi=VV=>{const GV=VV.filePos,FV=SF(VV,9),kV=new tG(FV);if(4095!==kV.readBits(12))return null;kV.skipBits(1);if(0!==kV.readBits(2))return null;const iV=kV.readBits(1),lV=kV.readBits(2)+1,fV=kV.readBits(4);if(15===fV)return null;kV.skipBits(1);const KV=kV.readBits(3);if(0===KV)throw new Error("ADTS frames with channel configuration 0 are not supported.");kV.skipBits(1),kV.skipBits(1),kV.skipBits(1),kV.skipBits(1);const yV=kV.readBits(13);kV.skipBits(11);const IV=kV.readBits(2)+1;if(1!==IV)throw new Error("ADTS frames with more than one AAC frame are not supported.");let dV=null;return 1===iV?VV.filePos-=2:dV=kV.readBits(16),{objectType:lV,samplingFrequencyIndex:fV,channelConfiguration:KV,frameLength:yV,numberOfAacFrames:IV,crcCheck:dV,startPos:GV}},si=57600,Ni=VV=>{const GV={},FV=VV.track;return void 0!==FV.metadata.name&&(GV.name=FV.metadata.name),GV},zi=function(VV,GV){const FV=VV*GV;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(FV):FV},bi=VV=>{if(0===VV.samples.length)return 0;let GV=1/0,FV=-1/0;for(let kV=0;kV<VV.samples.length;kV++){const iV=VV.samples[kV];iV.timestamp<GV&&(GV=iV.timestamp),iV.timestamp+iV.duration>FV&&(FV=iV.timestamp+iV.duration)}return GV===1/0?0:FV-GV};class Qi extends nF{constructor(VV,GV){super(VV),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Si,this.auxWriter=new ri(this.auxTarget,!1),this.auxBoxWriter=new NF(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=lG(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=GV,this.formatOptions={...GV._options},this.isQuickTime=GV instanceof tl,this.isCmaf=GV instanceof Ol,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(GV instanceof Ol?1/0:1),this.auxWriter.start()}async start(){const VV=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((VV=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:VV instanceof Si)),this.boxWriter=new NF(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Si&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const VV=await this.output._getInitTarget(),GV=new ri(VV,!0);GV.start(),this.initWriter=GV,this.initBoxWriter=new NF(GV)}const GV=this.output.tracks.some((VV=>VV.isVideoTrack()&&"avc"===VV.source._codec));{const VV=this.initBoxWriter??this.boxWriter;if(rV(VV),this.formatOptions.onFtyp&&VV.writer.startTrackingWrites(),VV.writeBox((VV=>{const GV=512;return VV.isQuickTime?Mk("ftyp",[dk("qt  "),Fk(GV),dk("qt  ")]):VV.fragmented?VV.cmaf?Mk("ftyp",[dk("iso5"),Fk(GV),dk("iso5"),dk("iso6"),dk("mp41"),dk("cmfc"),dk("dash")]):Mk("ftyp",[dk("iso5"),Fk(GV),dk("iso5"),dk("iso6"),dk("mp41")]):Mk("ftyp",[dk("isom"),Fk(GV),dk("isom"),VV.holdsAvc?dk("avc1"):[],dk("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:GV,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:GV,start:FV}=VV.writer.stopTrackingWrites();this.formatOptions.onFtyp(GV,FV)}this.ftypSize=VV.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const FV of this.output.tracks)if(void 0===FV.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(rV(this.writer),rV(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ek(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const FV of this.output.tracks)FV.isVideoTrack()&&FV.metadata.decoderConfig?this.getVideoTrackData(FV,FV.metadata.primingPacket??null,{decoderConfig:FV.metadata.decoderConfig}):FV.isAudioTrack()&&FV.metadata.decoderConfig&&this.getAudioTrackData(FV,FV.metadata.primingPacket??null,{decoderConfig:FV.metadata.decoderConfig});VV()}allTracksAreKnown(){for(const VV of this.output.tracks)if(!VV.source._closed&&!this.trackDatas.some((GV=>GV.track===VV)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const VV=this.trackDatas.map((VV=>{if("video"===VV.type)return VV.info.decoderConfig.codec;if("audio"===VV.type)return VV.info.decoderConfig.codec;return{webvtt:"wvtt"}[VV.track.source._codec]}));return(VV=>{let GV=(VV.hasVideo?"video/":VV.hasAudio?"audio/":"application/")+(VV.isQuickTime?"quicktime":"mp4");VV.codecStrings.length>0&&(GV+=`; codecs="${[...new Set(VV.codecStrings)].join(", ")}"`);return GV})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((VV=>"video"===VV.type)),hasAudio:this.trackDatas.some((VV=>"audio"===VV.type)),codecStrings:VV})}getVideoTrackData(VV,GV,FV){const kV=this.trackDatas.find((GV=>GV.track===VV));if(kV)return kV;JF(FV,VV.source._codec),rV(FV),rV(FV.decoderConfig);const iV={...FV.decoderConfig};rV(void 0!==iV.codedWidth),rV(void 0!==iV.codedHeight);let lV=!1;if("avc"!==VV.source._codec||iV.description){if("hevc"===VV.source._codec&&!iV.description){if(!GV)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const VV=xG(GV.data);if(!VV)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");iV.description=(VV=>{const GV=[];GV.push(VV.configurationVersion),GV.push((3&VV.generalProfileSpace)<<6|(1&VV.generalTierFlag)<<5|31&VV.generalProfileIdc),GV.push(VV.generalProfileCompatibilityFlags>>>24&255),GV.push(VV.generalProfileCompatibilityFlags>>>16&255),GV.push(VV.generalProfileCompatibilityFlags>>>8&255),GV.push(255&VV.generalProfileCompatibilityFlags),GV.push(...VV.generalConstraintIndicatorFlags),GV.push(255&VV.generalLevelIdc),GV.push(240|VV.minSpatialSegmentationIdc>>8&15),GV.push(255&VV.minSpatialSegmentationIdc),GV.push(252|3&VV.parallelismType),GV.push(252|3&VV.chromaFormatIdc),GV.push(248|7&VV.bitDepthLumaMinus8),GV.push(248|7&VV.bitDepthChromaMinus8),GV.push(VV.avgFrameRate>>8&255),GV.push(255&VV.avgFrameRate),GV.push((3&VV.constantFrameRate)<<6|(7&VV.numTemporalLayers)<<3|(1&VV.temporalIdNested)<<2|3&VV.lengthSizeMinusOne),GV.push(255&VV.arrays.length);for(const FV of VV.arrays){GV.push((1&FV.arrayCompleteness)<<7|63&FV.nalUnitType),GV.push(FV.nalUnits.length>>8&255),GV.push(255&FV.nalUnits.length);for(const VV of FV.nalUnits){GV.push(VV.length>>8&255),GV.push(255&VV.length);for(let FV=0;FV<VV.length;FV++)GV.push(VV[FV])}}return new Uint8Array(GV)})(VV),lV=!0}}else{if(!GV)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const VV=vG(GV.data);if(!VV)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");iV.description=(VV=>{const GV=[];GV.push(VV.configurationVersion),GV.push(VV.avcProfileIndication),GV.push(VV.profileCompatibility),GV.push(VV.avcLevelIndication),GV.push(252|3&VV.lengthSizeMinusOne),GV.push(224|31&VV.sequenceParameterSets.length);for(const FV of VV.sequenceParameterSets){const VV=FV.byteLength;GV.push(VV>>8),GV.push(255&VV);for(let kV=0;kV<VV;kV++)GV.push(FV[kV])}GV.push(VV.pictureParameterSets.length);for(const FV of VV.pictureParameterSets){const VV=FV.byteLength;GV.push(VV>>8),GV.push(255&VV);for(let kV=0;kV<VV;kV++)GV.push(FV[kV])}if((100===VV.avcProfileIndication||110===VV.avcProfileIndication||122===VV.avcProfileIndication||144===VV.avcProfileIndication)&&null!==VV.chromaFormat){rV(null!==VV.bitDepthLumaMinus8),rV(null!==VV.bitDepthChromaMinus8),rV(null!==VV.sequenceParameterSetExt),GV.push(252|3&VV.chromaFormat),GV.push(248|7&VV.bitDepthLumaMinus8),GV.push(248|7&VV.bitDepthChromaMinus8),GV.push(VV.sequenceParameterSetExt.length);for(const FV of VV.sequenceParameterSetExt){const VV=FV.byteLength;GV.push(VV>>8),GV.push(255&VV);for(let kV=0;kV<VV;kV++)GV.push(FV[kV])}}return new Uint8Array(GV)})(VV),lV=!0}const fV=((VV,GV)=>{const FV=VV<0?-1:1;let kV=0,iV=1,lV=1,fV=0,KV=VV=Math.abs(VV);for(;;){const VV=Math.floor(KV),yV=VV*lV+kV,IV=VV*fV+iV;if(IV>GV)return{num:FV*lV,den:fV};if(kV=lV,iV=fV,lV=yV,fV=IV,KV=1/(KV-VV),!isFinite(KV))break}return{num:FV*lV,den:fV}})(1/(VV.metadata.frameRate??si),1e6).den,KV=iV.displayAspectWidth,yV=iV.displayAspectHeight,IV=void 0===KV||void 0===yV?{num:1,den:1}:eG({num:KV*iV.codedHeight,den:yV*iV.codedWidth}),dV="ap4h"===iV.codec||"ap4x"===iV.codec,XV={muxer:this,track:VV,type:"video",info:{width:iV.codedWidth,height:iV.codedHeight,pixelAspectRatio:IV,decoderConfig:iV,requiresAnnexBTransformation:lV,hasAlphaChannel:dV},timescale:fV,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0};return this.trackDatas.push(XV),this.trackDatas.sort(((VV,GV)=>VV.track.id-GV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),XV}getAudioTrackData(VV,GV,FV){const kV=this.trackDatas.find((GV=>GV.track===VV));if(kV)return kV;uF(FV,VV.source._codec),rV(FV),rV(FV.decoderConfig);const iV={...FV.decoderConfig};let lV=!1;if("aac"===VV.source._codec&&!iV.description){if(!GV)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const VV=xi(WF.tempFromBytes(GV.data));if(!VV)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const FV=qG[VV.samplingFrequencyIndex],kV=AG[VV.channelConfiguration];if(void 0===FV||void 0===kV)throw new Error("Invalid ADTS frame header.");iV.description=TG({objectType:VV.objectType,outputSampleRate:FV,outputNumberOfChannels:kV}),lV=!0}if(!GV){if("ac3"===VV.source._codec||"eac3"===VV.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===VV.source._codec)throw new Error("DTS requires a priming packet.")}const fV={muxer:this,track:VV,type:"audio",info:{numberOfChannels:FV.decoderConfig.numberOfChannels,sampleRate:FV.decoderConfig.sampleRate,decoderConfig:iV,requiresPcmTransformation:!this.isFragmented&&YF.includes(VV.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:lV,primingPacket:GV},timescale:iV.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0};return this.trackDatas.push(fV),this.trackDatas.sort(((VV,GV)=>VV.track.id-GV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),fV}getSubtitleTrackData(VV,GV){const FV=this.trackDatas.find((GV=>GV.track===VV));if(FV)return FV;rF(GV),rV(GV),rV(GV.config);const kV={muxer:this,track:VV,type:"subtitle",info:{config:GV.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:VV.source._nominalBitrate??VV.metadata.averageBitrate??0,maxBitrate:VV.source._nominalBitrate??VV.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(kV),this.trackDatas.sort(((VV,GV)=>VV.track.id-GV.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),kV}async addEncodedVideoPacket(VV,GV,FV){const kV=await this.mutex.acquire();try{const kV=this.getVideoTrackData(VV,GV,FV);let iV=GV.data;if(kV.info.requiresAnnexBTransformation){const VV=[...uG(iV)].map((VV=>iV.subarray(VV.offset,VV.offset+VV.length)));if(0===VV.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");iV=WG(VV,4)}this.validateTimestamp(kV.track,GV.timestamp,"key"===GV.type);const lV=this.createSampleForTrack(kV,iV,GV.timestamp,GV.duration,GV.type);await this.registerSample(kV,lV)}finally{kV()}}async addEncodedAudioPacket(VV,GV,FV){const kV=await this.mutex.acquire();try{const kV=this.getAudioTrackData(VV,GV,FV);let iV=GV.data;if(kV.info.requiresAdtsStripping){const VV=xi(WF.tempFromBytes(iV));if(!VV)throw new Error("Expected ADTS frame, didn\'t get one.");const GV=null===VV.crcCheck?7:9;iV=iV.subarray(GV)}this.validateTimestamp(kV.track,GV.timestamp,"key"===GV.type);let lV=GV.timestamp,fV=GV.duration;if(kV.info.requiresPcmTransformation){const VV=pF(kV.info.decoderConfig.codec).sampleSize*kV.info.numberOfChannels;if(fV=iV.byteLength/VV/kV.info.sampleRate,null!==kV.info.expectedNextPcmPacketTimestamp){const VV=lV-kV.info.expectedNextPcmPacketTimestamp;if(VV<.01)lV=kV.info.expectedNextPcmPacketTimestamp;else{const GV=await this.padWithSilence(kV,kV.info.expectedNextPcmPacketTimestamp,VV);lV=kV.info.expectedNextPcmPacketTimestamp+GV}}kV.info.expectedNextPcmPacketTimestamp=lV+fV}const KV=this.createSampleForTrack(kV,iV,lV,fV,GV.type);await this.registerSample(kV,KV)}finally{kV()}}async padWithSilence(VV,GV,FV){const kV=zi(FV,VV.timescale);if(FV=kV/VV.timescale,kV>0){const{sampleSize:iV,silentValue:lV}=pF(VV.info.decoderConfig.codec),fV=kV*VV.info.numberOfChannels,KV=new Uint8Array(iV*fV).fill(lV),yV=this.createSampleForTrack(VV,new Uint8Array(KV.buffer),GV,FV,"key");await this.registerSample(VV,yV)}return FV}async addSubtitleCue(VV,GV,FV){const kV=await this.mutex.acquire();try{const kV=this.getSubtitleTrackData(VV,FV);this.validateTimestamp(kV.track,GV.timestamp,!0),"webvtt"===VV.source._codec&&(kV.cueQueue.push(GV),await this.processWebVTTCues(kV,GV.timestamp))}finally{kV()}}async processWebVTTCues(VV,GV){for(;VV.cueQueue.length>0;){VV.lastCueEndTimestamp??=Math.min(0,VV.cueQueue[0].timestamp);const FV=new Set([]);for(const yV of VV.cueQueue)rV(yV.timestamp<=GV),rV(VV.lastCueEndTimestamp<=yV.timestamp+yV.duration),FV.add(Math.max(yV.timestamp,VV.lastCueEndTimestamp)),FV.add(yV.timestamp+yV.duration);const kV=[...FV].sort(((VV,GV)=>VV-GV)),iV=kV[0],lV=kV[1]??iV;if(GV<lV)break;if(VV.lastCueEndTimestamp<iV){this.auxWriter.seek(0);const GV=Yi();this.auxBoxWriter.writeBox(GV);const FV=this.auxTarget._getSlice(0,this.auxWriter.getPos()),kV=this.createSampleForTrack(VV,FV,VV.lastCueEndTimestamp,iV-VV.lastCueEndTimestamp,"key");await this.registerSample(VV,kV),VV.lastCueEndTimestamp=iV}this.auxWriter.seek(0);for(let GV=0;GV<VV.cueQueue.length;GV++){const FV=VV.cueQueue[GV];if(FV.timestamp>=lV)break;xF.lastIndex=0;const kV=xF.test(FV.text),fV=FV.timestamp+FV.duration;let KV=VV.cueToSourceId.get(FV);if(void 0===KV&&lV<fV&&(KV=VV.nextSourceId++,VV.cueToSourceId.set(FV,KV)),FV.notes){const VV=oi(FV.notes);this.auxBoxWriter.writeBox(VV)}const yV=wi(FV.text,kV?iV:null,FV.identifier??null,FV.settings??null,KV??null);this.auxBoxWriter.writeBox(yV),fV===lV&&VV.cueQueue.splice(GV--,1)}const fV=this.auxTarget._getSlice(0,this.auxWriter.getPos()),KV=this.createSampleForTrack(VV,fV,iV,lV-iV,"key");await this.registerSample(VV,KV),VV.lastCueEndTimestamp=lV}}createSampleForTrack(VV,GV,FV,kV,iV){return{timestamp:FV,decodeTimestamp:FV,duration:kV,data:GV,size:GV.byteLength,type:iV,timescaleUnitsToNextSample:zi(kV,VV.timescale)}}processTimestamps(VV,GV){if(0===VV.timestampProcessingQueue.length)return;if("audio"===VV.type&&VV.info.requiresPcmTransformation){rV(!this.isFragmented),VV.startTimestampOffset??=VV.timestampProcessingQueue[0].timestamp;let GV=0;for(let FV=0;FV<VV.timestampProcessingQueue.length;FV++){const kV=VV.timestampProcessingQueue[FV];GV+=zi(kV.duration,VV.timescale)}if(0===VV.timeToSampleTable.length)VV.timeToSampleTable.push({sampleCount:GV,sampleDelta:1});else{HV(VV.timeToSampleTable).sampleCount+=GV}return void(VV.timestampProcessingQueue.length=0)}const FV=VV.timestampProcessingQueue.map((VV=>VV.timestamp)).sort(((VV,GV)=>VV-GV));this.isFragmented?VV.startTimestampOffset??=Math.min(FV[0],0):VV.startTimestampOffset??=FV[0];for(let kV=0;kV<VV.timestampProcessingQueue.length;kV++){const GV=VV.timestampProcessingQueue[kV];GV.decodeTimestamp=FV[kV];const iV=zi(GV.timestamp-GV.decodeTimestamp,VV.timescale),lV=zi(GV.duration,VV.timescale);if(null!==VV.lastTimescaleUnits){rV(VV.lastSample);const FV=zi(GV.decodeTimestamp,VV.timescale,!1),kV=Math.round(FV-VV.lastTimescaleUnits);if(rV(kV>=0),VV.lastTimescaleUnits+=kV,VV.lastSample.timescaleUnitsToNextSample=kV,!this.isFragmented){let GV=HV(VV.timeToSampleTable);if(rV(GV),1===GV.sampleCount){GV.sampleDelta=kV;const FV=VV.timeToSampleTable[VV.timeToSampleTable.length-2];FV&&FV.sampleDelta===kV&&(FV.sampleCount++,VV.timeToSampleTable.pop(),GV=FV)}else GV.sampleDelta!==kV&&(GV.sampleCount--,VV.timeToSampleTable.push(GV={sampleCount:1,sampleDelta:kV}));GV.sampleDelta===lV?GV.sampleCount++:VV.timeToSampleTable.push({sampleCount:1,sampleDelta:lV});const FV=HV(VV.compositionTimeOffsetTable);rV(FV),FV.sampleCompositionTimeOffset===iV?FV.sampleCount++:VV.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:iV})}}else VV.lastTimescaleUnits=zi(GV.decodeTimestamp,VV.timescale,!1),this.isFragmented||(VV.timeToSampleTable.push({sampleCount:1,sampleDelta:lV}),VV.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:iV}));VV.lastSample=GV}if(VV.timestampProcessingQueue.length=0,rV(VV.lastSample),rV(null!==VV.lastTimescaleUnits),void 0!==GV&&0===VV.lastSample.timescaleUnitsToNextSample){rV("key"===GV.type);const FV=zi(GV.timestamp,VV.timescale,!1),kV=Math.round(FV-VV.lastTimescaleUnits);VV.lastSample.timescaleUnitsToNextSample=kV}}async registerSample(VV,GV){"key"===GV.type&&this.processTimestamps(VV,GV),VV.timestampProcessingQueue.push(GV),this.isFragmented?(VV.sampleQueue.push(GV),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(VV,GV):await this.addSampleToTrack(VV,GV)}async addSampleToTrack(VV,GV){if(!this.isFragmented&&(VV.samples.push(GV),"reserve"===this.fastStart)){const GV=VV.track.metadata.maximumPacketCount;if(rV(void 0!==GV),VV.samples.length>GV)throw new Error(`Track #${VV.track.id} has already reached the maximum packet count (${GV}). Either add less packets or increase the maximum packet count.`)}let FV=!1;if(VV.currentChunk){VV.currentChunk.startTimestamp=Math.min(VV.currentChunk.startTimestamp,GV.timestamp);const kV=GV.timestamp-VV.currentChunk.startTimestamp;if(this.isFragmented){const iV=this.trackDatas.every((FV=>{if(VV===FV)return"key"===GV.type;const kV=FV.sampleQueue[0];return kV?"key"===kV.type:FV.closed}));kV>=this.minimumFragmentDuration&&iV&&GV.timestamp>this.maxWrittenTimestamp&&(FV=!0,await this.finalizeFragment())}else FV=kV>=.5}else FV=!0;FV&&(VV.currentChunk&&await this.finalizeCurrentChunk(VV),VV.currentChunk={startTimestamp:GV.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),rV(VV.currentChunk),VV.currentChunk.samples.push(GV),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,GV.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,GV.timestamp+GV.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,GV.timestamp))}async finalizeCurrentChunk(VV){if(rV(!this.isFragmented),rV(this.writer),!VV.currentChunk)return;VV.finalizedChunks.push(VV.currentChunk),this.finalizedChunks.push(VV.currentChunk);let GV=VV.currentChunk.samples.length;if("audio"===VV.type&&VV.info.requiresPcmTransformation&&(GV=VV.currentChunk.samples.reduce(((GV,FV)=>GV+zi(FV.duration,VV.timescale)),0)),0!==VV.compactlyCodedChunkTable.length&&HV(VV.compactlyCodedChunkTable).samplesPerChunk===GV||VV.compactlyCodedChunkTable.push({firstChunk:VV.finalizedChunks.length,samplesPerChunk:GV}),"in-memory"!==this.fastStart){VV.currentChunk.offset=this.writer.getPos();for(const GV of VV.currentChunk.samples)rV(GV.data),this.writer.write(GV.data),GV.data=null;await this.writer.flush()}else VV.currentChunk.offset=0}async interleaveSamples(){let VV=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(rV(this.isFragmented),VV||this.allTracksAreKnown())VV:for(;;){let GV=null,FV=1/0;for(const iV of this.trackDatas){if(!VV&&0===iV.sampleQueue.length&&!iV.closed)break VV;iV.sampleQueue.length>0&&iV.sampleQueue[0].timestamp<FV&&(GV=iV,FV=iV.sampleQueue[0].timestamp)}if(!GV)break;const kV=GV.sampleQueue.shift();await this.addSampleToTrack(GV,kV)}}async finalizeFragment(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(rV(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const VV=this.initBoxWriter??this.boxWriter;rV(VV),this.formatOptions.onMoov&&VV.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const GV=gk(this);if(VV.writeBox(GV),this.formatOptions.onMoov){const{data:GV,start:FV}=VV.writer.stopTrackingWrites();this.formatOptions.onMoov(GV,FV)}if(this.isCmaf){rV(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new NF(this.writer);const VV=this.boxWriter.measureBox(jk()),GV=this.boxWriter.measureBox(Rk(this,0));this.segmentHeaderSize=VV+GV,this.writer.seek(this.segmentHeaderSize)}}rV(this.writer),rV(this.boxWriter);const GV=this.trackDatas.filter((VV=>VV.currentChunk));if(0===GV.length)return void(VV&&await this.writer.flush());const FV=this.nextFragmentNumber++,kV=Ii(FV,GV),iV=this.writer.getPos(),lV=iV+this.boxWriter.measureBox(kV);let fV=lV+8,KV=1/0;for(let MV=0;MV<GV.length;MV++){const VV=GV[MV];rV(VV.currentChunk),rV(null!==VV.startTimestampOffset),VV.currentChunk.offset=fV,VV.currentChunk.moofOffset=iV,VV.currentChunk.trafIndex=MV,VV.currentChunk.startTimestamp-=VV.startTimestampOffset;for(const GV of VV.currentChunk.samples)fV+=GV.size,GV.timestamp-=VV.startTimestampOffset,GV.decodeTimestamp-=VV.startTimestampOffset;KV=Math.min(KV,VV.currentChunk.startTimestamp)}const yV=fV-lV,IV=yV>=2**32;if(IV)for(const MV of GV)MV.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const dV=Ii(FV,GV);if(this.boxWriter.writeBox(dV),this.formatOptions.onMoof){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(VV,GV,KV)}rV(this.writer.getPos()===lV),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const XV=ek(IV);XV.size=yV,this.boxWriter.writeBox(XV),this.writer.seek(lV+(IV?16:8));for(const MV of GV)for(const VV of MV.currentChunk.samples)this.writer.write(VV.data),VV.data=null;if(this.formatOptions.onMdat){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,GV)}for(const MV of GV)MV.finalizedChunks.push(MV.currentChunk),this.finalizedChunks.push(MV.currentChunk),MV.currentChunk=null;VV&&await this.writer.flush()}async registerSampleFastStartReserve(VV,GV){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(VV,GV)):VV.sampleQueue.push(GV)}async createFastStartReserveMdat(){rV(this.writer),rV(this.boxWriter),this.ensureOneEnabledTrack();const VV=gk(this),GV=this.boxWriter.measureBox(VV)+this.computeSampleTableSizeUpperBound()+4096;rV(null!==this.ftypSize),this.writer.seek(this.ftypSize+GV),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ek(!0),this.boxWriter.writeBox(this.mdat);for(const FV of this.trackDatas){for(const VV of FV.sampleQueue)await this.addSampleToTrack(FV,VV);FV.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){rV("reserve"===this.fastStart);let VV=0;for(const GV of this.trackDatas){const FV=GV.track.metadata.maximumPacketCount;rV(void 0!==FV),VV+=8*Math.ceil(2/3*FV),VV+=4*FV,VV+=8*Math.ceil(2/3*FV),VV+=12*Math.ceil(2/3*FV),VV+=4*FV,VV+=8*FV}return VV}async onTrackClose(VV){const GV=await this.mutex.acquire(),FV=this.trackDatas.find((GV=>GV.track===VV));FV&&(FV.closed=!0,"subtitle"===FV.type&&"webvtt"===VV.source._codec&&await this.processWebVTTCues(FV,1/0),this.processTimestamps(FV)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),GV()}ensureOneEnabledTrack(){for(const VV of["video","audio","subtitle"]){const GV=this.trackDatas.filter((GV=>GV.type===VV));if(0===GV.length)continue;if(!GV.some((VV=>!1!==VV.track.metadata.disposition?.default))){const VV=GV[0];VV.track.metadata.disposition={...VV.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){rV(this.isFragmented);const VV=await this.mutex.acquire();try{for(const VV of this.trackDatas)"subtitle"===VV.type&&"webvtt"===VV.track.source._codec&&await this.processWebVTTCues(VV,1/0),this.processTimestamps(VV);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{VV()}}async finalize(){const VV=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const FV of this.trackDatas)FV.closed=!0,"subtitle"===FV.type&&"webvtt"===FV.track.source._codec&&await this.processWebVTTCues(FV,1/0),this.processTimestamps(FV);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const FV of this.trackDatas){await this.finalizeCurrentChunk(FV);const VV=bi(FV);if(VV>0){let GV=0;for(const VV of FV.samples)GV+=VV.size;FV.avgBitrate=Math.round(8*GV/VV)}else FV.avgBitrate=0;let GV=0,kV=0,iV=0;for(let lV=0;lV<FV.samples.length;lV++){const VV=FV.samples[lV];for(kV+=VV.size;VV.decodeTimestamp-FV.samples[GV].decodeTimestamp>=1;)kV-=FV.samples[GV].size,GV++;iV=Math.max(iV,kV)}if(FV.maxBitrate=8*iV,null!==FV.startTimestampOffset)for(let lV=0;lV<FV.samples.length;lV++){const VV=FV.samples[lV];VV.timestamp-=FV.startTimestampOffset,VV.decodeTimestamp-=FV.startTimestampOffset}}if(rV(this.writer),rV(this.boxWriter),"in-memory"===this.fastStart){let VV;this.mdat=ek(!1);for(let FV=0;FV<2;FV++){const GV=gk(this),FV=this.boxWriter.measureBox(GV);VV=this.boxWriter.measureBox(this.mdat);let kV=this.writer.getPos()+FV+VV;for(const iV of this.finalizedChunks){iV.offset=kV;for(const{data:GV}of iV.samples)rV(GV),kV+=GV.byteLength,VV+=GV.byteLength}if(kV<2**32)break;VV>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const GV=gk(this);if(this.boxWriter.writeBox(GV),this.formatOptions.onMoov){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(VV,GV)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=VV,this.boxWriter.writeBox(this.mdat);for(const FV of this.finalizedChunks)for(const VV of FV.samples)rV(VV.data),this.writer.write(VV.data),VV.data=null;if(this.formatOptions.onMdat){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,GV)}}else if(this.isFragmented)if(this.isCmaf){const VV=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(jk()),this.boxWriter.writeBox(Rk(this,VV))}else{const VV=this.writer.getPos(),FV=(GV=this.trackDatas,Mk("mfra",void 0,[...GV.map(ei),gi()]));this.boxWriter.writeBox(FV);const kV=this.writer.getPos()-VV;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(kV)}else{rV(this.mdat);const VV=this.boxWriter.offsets.get(this.mdat);rV(void 0!==VV);const GV=this.writer.getPos()-VV;if(this.mdat.size=GV,this.mdat.largeSize=GV>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(VV,GV)}const FV=gk(this);if("reserve"===this.fastStart){rV(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FV);const VV=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:VV})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(FV);if(this.formatOptions.onMoov){const{data:VV,start:GV}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(VV,GV)}}var GV;VV()}}var Vl;!function(VV){VV[VV.EBML=440786851]="EBML",VV[VV.EBMLVersion=17030]="EBMLVersion",VV[VV.EBMLReadVersion=17143]="EBMLReadVersion",VV[VV.EBMLMaxIDLength=17138]="EBMLMaxIDLength",VV[VV.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",VV[VV.DocType=17026]="DocType",VV[VV.DocTypeVersion=17031]="DocTypeVersion",VV[VV.DocTypeReadVersion=17029]="DocTypeReadVersion",VV[VV.Void=236]="Void",VV[VV.Segment=408125543]="Segment",VV[VV.SeekHead=290298740]="SeekHead",VV[VV.Seek=19899]="Seek",VV[VV.SeekID=21419]="SeekID",VV[VV.SeekPosition=21420]="SeekPosition",VV[VV.Duration=17545]="Duration",VV[VV.Info=357149030]="Info",VV[VV.TimestampScale=2807729]="TimestampScale",VV[VV.MuxingApp=19840]="MuxingApp",VV[VV.WritingApp=22337]="WritingApp",VV[VV.Tracks=374648427]="Tracks",VV[VV.TrackEntry=174]="TrackEntry",VV[VV.TrackNumber=215]="TrackNumber",VV[VV.TrackUID=29637]="TrackUID",VV[VV.TrackType=131]="TrackType",VV[VV.FlagEnabled=185]="FlagEnabled",VV[VV.FlagDefault=136]="FlagDefault",VV[VV.FlagForced=21930]="FlagForced",VV[VV.FlagOriginal=21934]="FlagOriginal",VV[VV.FlagHearingImpaired=21931]="FlagHearingImpaired",VV[VV.FlagVisualImpaired=21932]="FlagVisualImpaired",VV[VV.FlagCommentary=21935]="FlagCommentary",VV[VV.FlagLacing=156]="FlagLacing",VV[VV.Name=21358]="Name",VV[VV.Language=2274716]="Language",VV[VV.LanguageBCP47=2274717]="LanguageBCP47",VV[VV.CodecID=134]="CodecID",VV[VV.CodecPrivate=25506]="CodecPrivate",VV[VV.CodecDelay=22186]="CodecDelay",VV[VV.SeekPreRoll=22203]="SeekPreRoll",VV[VV.DefaultDuration=2352003]="DefaultDuration",VV[VV.Video=224]="Video",VV[VV.PixelWidth=176]="PixelWidth",VV[VV.PixelHeight=186]="PixelHeight",VV[VV.DisplayWidth=21680]="DisplayWidth",VV[VV.DisplayHeight=21690]="DisplayHeight",VV[VV.DisplayUnit=21682]="DisplayUnit",VV[VV.AlphaMode=21440]="AlphaMode",VV[VV.Audio=225]="Audio",VV[VV.SamplingFrequency=181]="SamplingFrequency",VV[VV.Channels=159]="Channels",VV[VV.BitDepth=25188]="BitDepth",VV[VV.SimpleBlock=163]="SimpleBlock",VV[VV.BlockGroup=160]="BlockGroup",VV[VV.Block=161]="Block",VV[VV.BlockAdditions=30113]="BlockAdditions",VV[VV.BlockMore=166]="BlockMore",VV[VV.BlockAdditional=165]="BlockAdditional",VV[VV.BlockAddID=238]="BlockAddID",VV[VV.BlockDuration=155]="BlockDuration",VV[VV.ReferenceBlock=251]="ReferenceBlock",VV[VV.Cluster=524531317]="Cluster",VV[VV.Timestamp=231]="Timestamp",VV[VV.Cues=475249515]="Cues",VV[VV.CuePoint=187]="CuePoint",VV[VV.CueTime=179]="CueTime",VV[VV.CueTrackPositions=183]="CueTrackPositions",VV[VV.CueTrack=247]="CueTrack",VV[VV.CueClusterPosition=241]="CueClusterPosition",VV[VV.Colour=21936]="Colour",VV[VV.MatrixCoefficients=21937]="MatrixCoefficients",VV[VV.TransferCharacteristics=21946]="TransferCharacteristics",VV[VV.Primaries=21947]="Primaries",VV[VV.Range=21945]="Range",VV[VV.Projection=30320]="Projection",VV[VV.ProjectionType=30321]="ProjectionType",VV[VV.ProjectionPoseYaw=30323]="ProjectionPoseYaw",VV[VV.ProjectionPosePitch=30324]="ProjectionPosePitch",VV[VV.ProjectionPoseRoll=30325]="ProjectionPoseRoll",VV[VV.Attachments=423732329]="Attachments",VV[VV.AttachedFile=24999]="AttachedFile",VV[VV.FileDescription=18046]="FileDescription",VV[VV.FileName=18030]="FileName",VV[VV.FileMediaType=18016]="FileMediaType",VV[VV.FileData=18012]="FileData",VV[VV.FileUID=18094]="FileUID",VV[VV.Chapters=272869232]="Chapters",VV[VV.Tags=307544935]="Tags",VV[VV.Tag=29555]="Tag",VV[VV.Targets=25536]="Targets",VV[VV.TargetTypeValue=26826]="TargetTypeValue",VV[VV.TargetType=25546]="TargetType",VV[VV.TagTrackUID=25541]="TagTrackUID",VV[VV.TagEditionUID=25545]="TagEditionUID",VV[VV.TagChapterUID=25540]="TagChapterUID",VV[VV.TagAttachmentUID=25542]="TagAttachmentUID",VV[VV.SimpleTag=26568]="SimpleTag",VV[VV.TagName=17827]="TagName",VV[VV.TagLanguage=17530]="TagLanguage",VV[VV.TagString=17543]="TagString",VV[VV.TagBinary=17541]="TagBinary",VV[VV.ContentEncodings=28032]="ContentEncodings",VV[VV.ContentEncoding=25152]="ContentEncoding",VV[VV.ContentEncodingOrder=20529]="ContentEncodingOrder",VV[VV.ContentEncodingScope=20530]="ContentEncodingScope",VV[VV.ContentCompression=20532]="ContentCompression",VV[VV.ContentCompAlgo=16980]="ContentCompAlgo",VV[VV.ContentCompSettings=16981]="ContentCompSettings",VV[VV.ContentEncryption=20533]="ContentEncryption"}(Vl||(Vl={}));Vl.EBML,Vl.Segment,Vl.SeekHead,Vl.Info,Vl.Cluster,Vl.Tracks,Vl.Cues,Vl.Attachments,Vl.Chapters,Vl.Tags;const Gl=new Uint32Array(256);for(let Sl=0;Sl<256;Sl++){let VV=Sl<<24;for(let GV=0;GV<8;GV++)VV=2147483648&VV?VV<<1^79764919:VV<<1;Gl[Sl]=VV>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Fl=new Uint32Array(256);for(let Sl=0;Sl<256;Sl++){let VV=Sl<<24;for(let GV=0;GV<8;GV++)VV=2147483648&VV?VV<<1^79764919:VV<<1;Fl[Sl]=VV>>>0&4294967295}const kl=VV=>{let GV=4294967295;for(let FV=0;FV<VV.length;FV++){const kV=VV[FV];GV=(GV<<8^Fl[GV>>>24^kV])>>>0}return GV},il=new Uint8Array(16);{const VV=zV(il);il[0]=0,VV.setUint16(1,45069,!1),VV.setUint16(3,1,!1),il[5]=193,il[6]=0,il[7]=0,VV.setUint16(8,1,!1),VV.setUint16(10,61440,!1),VV.setUint32(12,kl(il.subarray(0,12)),!1)}const ll=new Uint8Array(0);class fl{constructor(VV,GV,FV,kV){let iV=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,lV=arguments.length>5?arguments[5]:void 0,fV=arguments.length>6?arguments[6]:void 0;if(this.data=VV,this.type=GV,this.timestamp=FV,this.duration=kV,this.sequenceNumber=iV,VV===ll&&void 0===lV)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===lV&&(lV=VV.byteLength),!(VV instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==GV&&"delta"!==GV)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(FV))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(kV)||kV<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(iV))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(lV)||lV<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==fV&&("object"!==typeof fV||!fV))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==fV?.alpha&&!(fV.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==fV?.alphaByteLength&&(!Number.isInteger(fV.alphaByteLength)||fV.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=lV,this.sideData=fV??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ll}get microsecondTimestamp(){return Math.trunc(XG*this.timestamp)}get microsecondDuration(){return Math.trunc(XG*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:VV,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(VV,GV){if(!(VV instanceof EncodedVideoChunk||VV instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const FV=new Uint8Array(VV.byteLength);return VV.copyTo(FV),new fl(FV,VV.type,VV.timestamp/1e6,(VV.duration??0)/1e6,void 0,void 0,GV)}clone(VV){if(void 0!==VV&&("object"!==typeof VV||null===VV))throw new TypeError("options, when provided, must be an object.");if(void 0!==VV?.data&&!(VV.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==VV?.type&&"key"!==VV.type&&"delta"!==VV.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==VV?.timestamp&&!Number.isFinite(VV.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==VV?.duration&&!Number.isFinite(VV.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==VV?.sequenceNumber&&!Number.isFinite(VV.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==VV?.sideData&&("object"!==typeof VV.sideData||null===VV.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new fl(VV?.data??this.data,VV?.type??this.type,VV?.timestamp??this.timestamp,VV?.duration??this.duration,VV?.sequenceNumber??this.sequenceNumber,this.byteLength,VV?.sideData??this.sideData)}}var Kl;!function(VV){VV[VV.PCM=1]="PCM",VV[VV.IEEE_FLOAT=3]="IEEE_FLOAT",VV[VV.ALAW=6]="ALAW",VV[VV.MULAW=7]="MULAW",VV[VV.EXTENSIBLE=65534]="EXTENSIBLE"}(Kl||(Kl={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let yl=-1/0,Il=-1/0,dl=null;"undefined"!==typeof FinalizationRegistry&&(dl=new FinalizationRegistry((VV=>{const GV=performance.now();"video"===VV.type?(GV-yl>=1e3&&(mG._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),yl=GV),"undefined"!==typeof VideoFrame&&VV.data instanceof VideoFrame&&VV.data.close()):(GV-Il>=1e3&&(mG._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Il=GV),"undefined"!==typeof AudioData&&VV.data instanceof AudioData&&VV.data.close())})));const Xl=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Xl);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ml{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(VV){}close(){if(this._closingPromise)return;const VV=this._connectedTrack;if(!VV)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===VV.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==VV.output.state&&"finalized"!==VV.output.state&&VV.output._muxer.onTrackClose(VV)})()}async _flushOrWaitForOngoingClose(VV){return this._closingPromise??=(async()=>{await this._flushAndClose(VV),this._closed=!0})()}}class Ll extends Ml{constructor(VV){if(super(),!gF.includes(VV))throw new TypeError(`Invalid video codec \'${VV}\'. Must be one of: ${gF.join(", ")}.`);this._codec=VV}}const jl=(VV,GV)=>{if(VV.metadata.hasOnlyKeyPackets&&"key"!==GV.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Rl extends Ll{constructor(VV){super(VV)}add(VV,GV){if(!(VV instanceof fl))throw new TypeError("packet must be an EncodedPacket.");if(VV.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==GV&&(!GV||"object"!==typeof GV))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),jl(this._connectedTrack,VV),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,VV,GV)}}class el extends Ml{constructor(VV){if(super(),!oF.includes(VV))throw new TypeError(`Invalid audio codec \'${VV}\'. Must be one of: ${oF.join(", ")}.`);this._codec=VV}}class gl extends Ml{constructor(VV){if(super(),!OF.includes(VV))throw new TypeError(`Invalid subtitle codec \'${VV}\'. Must be one of: ${OF.join(", ")}.`);this._codec=VV}}class Yl{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((VV=>gF.includes(VV)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((VV=>oF.includes(VV)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((VV=>OF.includes(VV)))}_codecUnsupportedHint(VV){return""}_isFragmentedIsobmff(){return!1}}class wl extends Yl{constructor(){let VV=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!VV||"object"!==typeof VV)throw new TypeError("options must be an object.");if(void 0!==VV.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(VV.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==VV.minimumFragmentDuration&&(!RG(VV.minimumFragmentDuration)||VV.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==VV.onFtyp&&"function"!==typeof VV.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==VV.onMoov&&"function"!==typeof VV.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==VV.onMdat&&"function"!==typeof VV.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==VV.onMoof&&"function"!==typeof VV.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==VV.metadataFormat&&!["mdir","mdta","udta","auto"].includes(VV.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=VV}getSupportedTrackCounts(){const VV=2**32-1;return{video:{min:0,max:VV},audio:{min:0,max:VV},subtitle:{min:0,max:VV},total:{min:0,max:VV}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(VV){return new Qi(VV,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class ol extends wl{constructor(VV){super(VV)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...gF,...wF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...OF]}_codecUnsupportedHint(VV){return(new tl).getSupportedCodecs().includes(VV)?" Switching to MOV will grant support for this codec.":""}}class Ol extends wl{constructor(VV){super(VV)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...gF,...wF,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...OF]}}class tl extends wl{constructor(VV){super(VV)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...gF,...oF]}_codecUnsupportedHint(VV){return(new ol).getSupportedCodecs().includes(VV)?" Switching to MP4 will grant support for this codec.":""}}const ql=["video","audio","subtitle"];class Al{constructor(VV,GV,FV,kV,iV){this.id=VV,this.output=GV,this.type=FV,this.source=kV,this.metadata=iV}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(VV){if(!(VV instanceof Al))throw new TypeError("other must be an OutputTrack.");if(this===VV)return!1;const GV=gG(this.metadata.group),FV=gG(VV.metadata.group);for(const kV of GV){if(this.type!==VV.type&&FV.some((VV=>kV===VV)))return!0;if(FV.some((VV=>kV._pairedGroups.has(VV))))return!0}return!1}}class Tl extends Al{constructor(VV,GV,FV,kV){super(VV,GV,"video",FV,kV)}}class cl extends Al{constructor(VV,GV,FV,kV){super(VV,GV,"audio",FV,kV)}}class pl extends Al{constructor(VV,GV,FV,kV){super(VV,GV,"subtitle",FV,kV)}}class al{constructor(){this._pairedGroups=new Set}pairWith(VV){if(!(VV instanceof al))throw new TypeError("other must be an OutputTrackGroup.");if(this===VV)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(VV),VV._pairedGroups.add(this)}}const Bl=VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("metadata must be an object.");if(void 0!==VV.languageCode&&(GV=VV.languageCode,!dG.test(GV)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var GV;if(void 0!==VV.name&&"string"!==typeof VV.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==VV.disposition&&(VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("disposition must be an object.");if(void 0!==VV.default&&"boolean"!==typeof VV.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==VV.primary&&"boolean"!==typeof VV.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==VV.forced&&"boolean"!==typeof VV.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==VV.original&&"boolean"!==typeof VV.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==VV.commentary&&"boolean"!==typeof VV.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==VV.hearingImpaired&&"boolean"!==typeof VV.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==VV.visuallyImpaired&&"boolean"!==typeof VV.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(VV.disposition),void 0!==VV.maximumPacketCount&&(!Number.isInteger(VV.maximumPacketCount)||VV.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==VV.bitrate&&(!Number.isFinite(VV.bitrate)||VV.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==VV.averageBitrate&&(!Number.isFinite(VV.averageBitrate)||VV.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==VV.group&&!(VV.group instanceof al)&&(!Array.isArray(VV.group)||VV.group.some((VV=>!(VV instanceof al)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class ml extends YG{get target(){const VV="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(VV);const GV=this._getRootTarget();if(LG(GV))throw new TypeError(VV);return GV}constructor(VV){if(super(),this.state="pending",this.defaultTrackGroup=new al,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new iG,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!VV||"object"!==typeof VV)throw new TypeError("options must be an object.");if(!(VV.format instanceof Yl))throw new TypeError("options.format must be an OutputFormat.");if(!(VV.target instanceof Zi||VV.target instanceof ni))throw new TypeError("options.target must be a Target or a PathedTarget.");if(VV.target instanceof Zi&&this._rememberTarget(VV.target),void 0!==VV.initTarget&&!(VV.initTarget instanceof Zi)&&"function"!==typeof VV.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==VV.onFinalize&&"function"!==typeof VV.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=VV.format,this.HX=VV.target,this._onFinalize=VV.onFinalize??null,this._initTarget=VV.initTarget??null,this._initTarget instanceof Zi&&this._rememberTarget(this._initTarget),this._muxer=VV.format._createMuxer(this)}_getTargetValidated(VV){rV(this.HX instanceof ni);const GV=this.HX.getTarget(VV),FV=VV=>{if(!(VV instanceof Zi))throw new TypeError("getTarget must return a Target.");return VV};return LG(GV)?GV.then(FV):FV(GV)}async _getTarget(VV){rV(this.HX instanceof ni);const GV=await this._getTargetValidated(VV);return this._emit("target",{target:GV,request:VV,isRoot:VV.isRoot}),"canceled"===this.state?await GV._close():this._rememberTarget(GV),GV}_rememberTarget(VV){this._unfinalizedTargets.add(VV),VV.on("finalized",(()=>this._unfinalizedTargets.delete(VV)),{once:!0})}async _getInitTarget(){if(rV(null!==this._initTarget),this._initTarget instanceof Zi)return this._initTarget;const VV=await this._initTarget();return"canceled"===this.state?await VV._close():this._rememberTarget(VV),VV}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.HX instanceof Zi)return this._emit("target",{target:this.HX,request:null,isRoot:!0}),this._rootTarget=this.HX,this.HX;const VV={path:this.HX.rootPath,isRoot:!0,mimeType:this.format.mimeType},GV=this._getTargetValidated(VV),FV=GV=>("canceled"===this.state?GV._close():this._rememberTarget(GV),this._emit("target",{target:GV,request:VV,isRoot:!0}),this._rootTarget=GV,GV);return LG(GV)?this._rootTargetPromise=GV.then(FV):FV(GV)}_getRootWriter(VV){return this._rootWriterPromise??=(async()=>{const GV=await this._getRootTarget(),FV=new ri(GV,"boolean"===typeof VV?VV:VV(GV));return FV.start(),FV})()}addVideoTrack(VV){let GV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof Ll))throw new TypeError("source must be a VideoSource.");if(Bl(GV),void 0!==GV.rotation&&![0,90,180,270].includes(GV.rotation))throw new TypeError(`Invalid video rotation: ${GV.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==GV.flip&&"boolean"!==typeof GV.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==GV.transformationMatrix&&(!Array.isArray(GV.transformationMatrix)||9!==GV.transformationMatrix.length||!GV.transformationMatrix.every((VV=>Number.isFinite(VV)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==GV.frameRate&&(!Number.isFinite(GV.frameRate)||GV.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${GV.frameRate}. Must be a positive number.`);if(void 0!==GV.hasOnlyKeyPackets&&"boolean"!==typeof GV.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==GV.canBeTransparent&&"boolean"!==typeof GV.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==GV.decoderConfig&&JF({decoderConfig:GV.decoderConfig},VV._codec),void 0!==GV.primingPacket){if(!(GV.primingPacket instanceof fl))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===GV.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FV={...GV};return FV.group??=this.defaultTrackGroup,this._addTrack(new Tl(this.tracks.length+1,this,VV,FV))}addAudioTrack(VV){let GV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof el))throw new TypeError("source must be an AudioSource.");if(Bl(GV),void 0!==GV.decoderConfig&&uF({decoderConfig:GV.decoderConfig},VV._codec),void 0!==GV.primingPacket){if(!(GV.primingPacket instanceof fl))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===GV.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const FV={...GV};return FV.group??=this.defaultTrackGroup,this._addTrack(new cl(this.tracks.length+1,this,VV,FV))}addSubtitleTrack(VV){let GV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(VV instanceof gl))throw new TypeError("source must be a SubtitleSource.");Bl(GV);const FV={...GV};return FV.group??=this.defaultTrackGroup,this._addTrack(new pl(this.tracks.length+1,this,VV,FV))}setMetadataTags(VV){if((VV=>{if(!VV||"object"!==typeof VV)throw new TypeError("tags must be an object.");if(void 0!==VV.title&&"string"!==typeof VV.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==VV.description&&"string"!==typeof VV.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==VV.artist&&"string"!==typeof VV.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==VV.album&&"string"!==typeof VV.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==VV.albumArtist&&"string"!==typeof VV.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==VV.trackNumber&&(!Number.isInteger(VV.trackNumber)||VV.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==VV.tracksTotal&&(!Number.isInteger(VV.tracksTotal)||VV.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==VV.discNumber&&(!Number.isInteger(VV.discNumber)||VV.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==VV.discsTotal&&(!Number.isInteger(VV.discsTotal)||VV.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==VV.genre&&"string"!==typeof VV.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==VV.date&&(!(VV.date instanceof Date)||Number.isNaN(VV.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==VV.beatsPerMinute&&(!Number.isInteger(VV.beatsPerMinute)||VV.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==VV.lyrics&&"string"!==typeof VV.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==VV.images){if(!Array.isArray(VV.images))throw new TypeError("tags.images, when provided, must be an array.");for(const GV of VV.images){if(!GV||"object"!==typeof GV)throw new TypeError("Each image in tags.images must be an object.");if(!(GV.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof GV.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(GV.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==VV.comment&&"string"!==typeof VV.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==VV.raw){if(!VV.raw||"object"!==typeof VV.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const GV of Object.values(VV.raw))if(null!==GV&&"string"!==typeof GV&&(!Array.isArray(GV)||!GV.every((VV=>"string"===typeof VV)))&&!(GV instanceof Uint8Array)&&!(GV instanceof oG)&&!(GV instanceof OG)&&!wG(GV))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(VV),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=VV}_addTrack(VV){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(VV.source._connectedTrack)throw new Error("Source is already used for a track.");const GV=this.format.getSupportedTrackCounts(),FV=this.tracks.reduce(((GV,FV)=>GV+(FV.type===VV.type?1:0)),0),kV=GV[VV.type].max;if(FV===kV)throw new Error(0===kV?`${this.format._name} does not support ${VV.type} tracks.`:`${this.format._name} does not support more than ${kV} ${VV.type} track`+(1===kV?"":"s")+".");const iV=GV.total.max;if(this.tracks.length===iV)throw new Error(`${this.format._name} does not support more than ${iV} tracks`+(1===iV?"":"s")+" in total.");if(VV.isVideoTrack()){const GV=this.format.getSupportedVideoCodecs();if(0===GV.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!GV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${GV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}else if(VV.isAudioTrack()){const GV=this.format.getSupportedAudioCodecs();if(0===GV.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!GV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${GV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}else if(VV.isSubtitleTrack()){const GV=this.format.getSupportedSubtitleCodecs();if(0===GV.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(VV.source._codec));if(!GV.includes(VV.source._codec))throw new Error(`Codec \'${VV.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${GV.map((VV=>`\'${VV}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(VV.source._codec))}return this.tracks.push(VV),VV.source._connectedTrack=VV,VV}hasEnoughTracks(){const VV=this.format.getSupportedTrackCounts();for(const FV of ql){if(this.tracks.reduce(((VV,GV)=>VV+(GV.type===FV?1:0)),0)<VV[FV].min)return!1}const GV=VV.total.min;return!(this.tracks.length<GV)}async start(){const VV=this.format.getSupportedTrackCounts();for(const FV of ql){const GV=this.tracks.reduce(((VV,GV)=>VV+(GV.type===FV?1:0)),0),kV=VV[FV].min;if(GV<kV)throw new Error(kV===VV[FV].max?`${this.format._name} requires exactly ${kV} ${FV} track${1===kV?"":"s"}.`:`${this.format._name} requires at least ${kV} ${FV} track${1===kV?"":"s"}.`)}const GV=VV.total.min;if(this.tracks.length<GV)throw new Error(GV===VV.total.max?`${this.format._name} requires exactly ${GV} track`+(1===GV?"":"s")+".":`${this.format._name} requires at least ${GV} track`+(1===GV?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(mG._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const VV=this._mutex.acquire();try{await this._muxer.start();const VV=this.tracks.map((VV=>VV.source._start()));await Promise.all(VV)}finally{(await VV)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const VV=await this._mutex.acquire();try{const VV=this.tracks.map((VV=>VV.source._flushOrWaitForOngoingClose(!0)));await Promise.all(VV),await Promise.all([...this._unfinalizedTargets].map((VV=>VV._close()))),this._unfinalizedTargets.clear()}finally{VV()}})():void("finalized"===this.state&&mG._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(mG._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const VV=await this._mutex.acquire();try{const VV=this.tracks.map((VV=>VV.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(VV),await this._muxer.finalize(),this._rootWriterPromise){const VV=await this._rootWriterPromise;VV.finalized||(await VV.flush(),await VV.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(GV){throw this.state="canceled",GV}finally{await Promise.all([...this._unfinalizedTargets].map((VV=>VV._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),VV()}})()}}class Dl{constructor(VV,GV,FV,kV,iV){this.frameDurationS=FV,this.onFragment=iV,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=GV,this.lastTimestampUs=GV;const lV=VV=>{this.boxes.push(VV)};this.output=new ml({format:new ol({fastStart:"fragmented",minimumFragmentDuration:kV,onFtyp:lV,onMoov:lV,onMoof:lV,onMdat:VV=>{lV(VV),this.fragmentDone()}}),target:new Pi}),this.source=new Rl(VV),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(VV,GV){const FV=new Uint8Array(VV.byteLength);VV.copyTo(FV),this.addData(FV,VV.type,VV.timestamp,GV)}addData(VV,GV,FV,kV){const iV=new fl(VV,GV,(FV-this.firstTimestampUs)/1e6,this.frameDurationS),lV=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,FV),this.pending=this.pending.then((()=>(this.addingTimestampUs=FV,this.source.add(iV,lV?{decoderConfig:kV}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var VV;const GV=Cl(this.boxes);this.boxes=[],this.onFragment({bytes:GV,endUs:null!==(VV=this.addingTimestampUs)&&void 0!==VV?VV:this.lastTimestampUs+1e6*this.frameDurationS})}}function Cl(VV){const GV=new Uint8Array(VV.reduce(((VV,GV)=>VV+GV.byteLength),0));let FV=0;for(const kV of VV)GV.set(kV,FV),FV+=kV.byteLength;return GV}class Ul{constructor(VV,GV,FV,kV){this.plan=VV,this.emit=FV,this.onSlotsLow=kV,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=GV}get partCount(){return this.nextIndex}addFragment(VV){let{bytes:GV,endUs:FV}=VV;this.pendingBytes>0&&this.pendingBytes+GV.byteLength>this.plan.maxBytes&&this.emitPending();let kV=0;for(;GV.byteLength-kV>this.plan.maxBytes-this.pendingBytes;){const VV=this.plan.maxBytes-this.pendingBytes;this.hold(GV.subarray(kV,kV+VV)),kV+=VV,this.emitPending()}this.hold(GV.subarray(kV)),this.completeUntilUs=FV,FV-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(VV){this.pending.push(VV),this.pendingBytes+=VV.byteLength}emitPending(){var VV;const GV=Cl(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(VV=this.completeUntilUs)&&void 0!==VV?VV:this.partStartUs,this.emit({index:this.nextIndex++,bytes:GV,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Jl{constructor(VV,GV,FV,kV){let iV=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,fV=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=VV,this.partPlan=GV,this.post=FV,this.onSegmentEncoded=kV,this.journal=iV,this.onMuxFailed=fV,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new lV,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(VV){this.clock.noteArrival(VV)}recordingMs(VV){return this.clock.recordingMs(VV)}requestCut(){this.cutRequested=!0}needsKeyFrame(VV){const GV=null===this.segment?0:(VV-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||GV>=this.segmentDurationMs))&&(this.pendingCutUs=VV);const FV=this.keyFrameMissed||this.pendingCutUs===VV;return this.cutRequested=!1,this.keyFrameMissed=!1,FV}onChunk(VV,GV,FV){if(null!==GV&&void 0!==GV&&GV.decoderConfig&&(this.decoderConfig=GV.decoderConfig),null!==this.pendingCutUs&&VV.timestamp>=this.pendingCutUs){if("key"!==VV.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(VV.timestamp,FV),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const kV=this.segment;if(null===kV.journalHeader)return kV.mp4.add(VV,this.decoderConfig),VV.byteLength;const iV=new Uint8Array(VV.byteLength);return VV.copyTo(iV),kV.mp4.addData(iV,VV.type,VV.timestamp,this.decoderConfig),kV.chunkTimestampsUs.push(VV.timestamp),kV.unjournaled.push({recordingId:kV.journalHeader.recordingId,segmentId:kV.journalId,index:kV.chunkCount++,timestampUs:VV.timestamp,key:"key"===VV.type,data:iV}),performance.now()-kV.lastJournalMs>=250&&this.journalChunks(kV),VV.byteLength}openSegment(VV,GV){const FV=this.nextJournalId++,kV=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:FV,containerCodec:GV.containerCodec,codec:GV.codec,width:GV.width,height:GV.height,fps:GV.fps,decoderConfig:this.decoderConfig,firstTimestampUs:VV,epochOffsetMs:this.clock.epochOffsetMs}:null,iV=[],lV=new Ul(this.partPlan,VV,(lV=>{this.postPart(FV,GV,VV,lV,null===kV?null:iV)}),(()=>{var VV;(null===(VV=this.segment)||void 0===VV?void 0:VV.journalId)===FV&&this.requestCut()})),fV=this.partPlan.keyframeIntervalMs/1e3*.9,KV=new Dl(GV.containerCodec,VV,1/GV.fps,fV,(VV=>{lV.addFragment(VV)}));return this.post({type:"videoSegmentOpened",journalId:FV}),{mp4:KV,parts:lV,format:GV,journalId:FV,journalHeader:kV,unjournaled:[],chunkTimestampsUs:iV,chunkCount:0,lastJournalMs:performance.now()}}postPart(VV,GV,FV,kV,iV){const{width:lV,height:fV,codec:KV,fps:yV}=GV,{startMs:IV}=function(VV,GV,FV,kV){const iV=VV/1e3+FV;return{startMs:iV,endMs:iV+GV/1e3+1e3/kV}}(FV,0,this.clock.epochOffsetMs,yV),{completeUntilUs:dV}=kV,XV=null===dV?IV:this.recordingMs(dV),MV=kV.bytes.buffer,LV=null===iV||null===dV?null:function(VV,GV){let FV=0,kV=VV.length;for(;FV<kV;){const iV=FV+kV>>1;VV[iV]<GV?FV=iV+1:kV=iV}return FV}(iV,dV);this.post({type:"videoPart",journalId:VV,index:kV.index,bytes:MV,meta:{startMs:IV,endMs:XV,width:lV,height:fV,codec:KV},completeUntilUs:dV,completeUntilIndex:LV},[MV])}journalChunks(VV){const GV=VV.journalHeader;null!==this.journal&&null!==GV&&0!==VV.unjournaled.length&&(GV.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...GV},VV.unjournaled),VV.unjournaled=[],VV.lastJournalMs=performance.now())}closeSegment(VV){const GV=this.segment;this.segment=null,this.pendingCutUs=null,null!==GV&&(VV&&this.onSegmentEncoded(),this.journalChunks(GV),this.finishing=this.finishing.then((async()=>{let VV=null;try{await GV.mp4.finish()}catch(FV){VV=FV}GV.parts.finish(),this.post({type:"videoSegmentClosed",journalId:GV.journalId,parts:GV.parts.partCount}),null!==VV&&(console.error("Failed to finish a session replay video segment.",VV),this.onMuxFailed(VV instanceof Error?VV.message:String(VV)))})).catch((VV=>{console.error("Failed to close a session replay video segment.",VV)})))}whenFinished(){return this.finishing}}function El(VV,GV){return null!==VV&&GV>=VV}class ul{constructor(VV,GV,FV,kV,iV){let lV=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=VV,this.cssSize=FV,this.post=kV,this.encoderPreference=iV,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new uV,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new cV(function(VV){const GV=AV.map((GV=>TV(VV,GV)));let FV=GV.length-1;for(;FV>0&&GV[FV].maxFps===GV[FV-1].maxFps&&GV[FV].maxMacroblocks===GV[FV-1].maxMacroblocks;)FV--;return FV}(VV)),this.limiter=new DV(VV.maxFps),this.captureFps=VV.maxFps,this.segmenter=new Jl(VV.segmentDurationMs,GV,kV,(()=>{this.encoderFailures=0}),lV,(VV=>{this.stopVideo(`Muxer failed: ${VV}`)})),this.still=new LV(kV),this.stats=this.emptyStats()}handleFrame(VV,GV,FV){const kV=performance.now();try{this.stats.deliveredFrames++;const iV=VV.timestamp/1e3;if(this.segmenter.noteFrameArrival(iV),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(iV))return void this.stats.droppedForFpsCap++;if(this.still.offer(VV,this.segmenter.recordingMs(VV.timestamp)),null===FV)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(GV),this.noteCaptureFps(FV,kV),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(El(this.rebuildDueMs,kV)||El(this.fpsRebuildDueMs,kV)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=El(this.rebuildDueMs,kV)?null:this.rebuildDueMs,this.fpsRebuildDueMs=El(this.fpsRebuildDueMs,kV)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,VV)}finally{VV.close();const GV=performance.now()-kV;this.stats.workerBusyMs+=GV,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,GV),this.maybePostStats(kV)}}resize(VV){0!==VV.width&&0!==VV.height&&(this.cssSize=VV,this.scheduleRebuildIfSizeChanged())}updateHealth(VV,GV){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const FV=this.quality.getLevelIndex(),kV=this.levelLimits().maxMacroblocks,iV=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:VV,pingMs:GV});if(this.backpressureDropsSinceHealth=0,iV){const{maxFps:VV,maxMacroblocks:GV}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:VV,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(VV),this.quality.getLevelIndex()<FV?this.rebuildDueMs=performance.now()+2e3:(null===this.active||GV!==kV||VV<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(VV){return this.hidden=VV,VV?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(VV){this.suspended=!0;const GV=this.operations.then(VV).catch((VV=>{console.error("Session replay encoder operation failed.",VV)})).finally((()=>{this.operations===GV&&(this.suspended=!1)}));return this.operations=GV,GV}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var VV;null===(VV=this.active)||void 0===VV||VV.encoder.close(),this.active=null}async drainAndCloseSegment(){const VV=this.active;null===VV||await async function(VV,GV){let FV;const kV=new Promise((VV=>{FV=setTimeout((()=>{VV(!1)}),GV)}));try{return await Promise.race([VV.then((()=>!0)),kV])}finally{clearTimeout(FV)}}(VV.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(VV,"flush timed out")}encode(VV,GV){const FV=this.segmenter.needsKeyFrame(GV.timestamp)||GV.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;FV&&(this.lastKeyframeUs=GV.timestamp);const kV=this.scaleToEncoder(VV,GV);try{VV.encoder.encode(kV,{keyFrame:FV})}catch(iV){return void(iV instanceof DOMException&&("InvalidStateError"===iV.name||"EncodingError"===iV.name)?this.failEncoder(VV,iV.message):++this.refusedFrames>=30?this.failEncoder(VV,`refused 30 frames in a row: ${String(iV)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",iV))}finally{kV!==GV&&kV.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(VV,GV){let FV=GV;if(!this.scalerFailed)try{FV=this.scaler.scale(GV,VV.size)}catch(kV){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",kV)}return FV.displayWidth===VV.size.width&&FV.displayHeight===VV.size.height||(VV.sentMismatchedFrame=!0),FV}onEncoderOutput(VV,GV,FV){const kV=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(VV,GV,{containerCodec:FV.candidate.containerCodec,codec:FV.candidate.config.codec,width:FV.size.width,height:FV.size.height,fps:FV.fps}),this.stats.workerBusyMs+=performance.now()-kV}noteBackingSize(VV){null!==this.backingSize&&pV(this.backingSize,VV)||(this.backingSize=VV,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(VV,GV){this.captureFps=VV,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=GV+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(VV){return!pV(VV.size,this.targetSize())||VV.maxMacroblocks!==this.levelLimits().maxMacroblocks||VV.fps!==this.encodeFps()}targetSize(){var VV;return function(VV,GV,FV){const kV=GV.width*GV.height<VV.width*VV.height?GV:VV;let iV=aV(Math.max(kV.width,64)),lV=aV(Math.max(kV.height,64));if(BV({width:iV,height:lV})>FV){const VV=iV,GV=lV;for(iV=aV(iV*Math.sqrt(16*FV*16/(iV*lV))),lV=aV(iV*GV/VV);BV({width:iV,height:lV})>FV;)iV-=2,lV=aV(iV*GV/VV)}return{width:iV,height:lV}}(this.cssSize,null!==(VV=this.backingSize)&&void 0!==VV?VV:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||pV(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const VV=performance.now(),GV=this.encodeFps(),FV=this.targetSize(),{maxMacroblocks:kV}=this.levelLimits(),iV=kV/this.config.maxMacroblocks,lV=function(VV){const GV={width:VV.width,height:VV.height,bitrate:VV.bitrate,framerate:VV.maxFps},FV=[],kV=[VV.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],iV=VV.preferQualityLatency?EV:JV;for(const lV of kV)for(const VV of CV)for(const kV of UV)for(const fV of iV)FV.push({config:{...GV,codec:VV,hardwareAcceleration:lV,bitrateMode:kV,latencyMode:fV,avc:{format:"avc"}},containerCodec:"avc"});return FV.push({config:{...GV,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),FV}({...FV,bitrate:Math.round(mV(this.config,FV,iV)*GV/this.config.maxFps),maxFps:GV,...this.encoderPreference});let fV=null,KV=0;for(let XV=this.firstViableCandidate;XV<lV.length&&null===fV;XV++){const VV=await VideoEncoder.isConfigSupported(lV[XV].config).catch((VV=>(console.warn("VideoEncoder.isConfigSupported threw.",lV[XV].config,VV),null)));null!==VV&&void 0!==VV&&VV.supported&&(fV=lV[XV],KV=XV,this.firstViableCandidate=XV)}if(null===fV)return void this.markUnavailable(`No supported encoder config at ${FV.width}x${FV.height}`);const yV=new VideoEncoder({output:(VV,GV)=>{this.onEncoderOutput(VV,GV,IV)},error:VV=>{this.failEncoder(IV,VV.message)}}),IV={encoder:yV,candidates:lV,candidateIndex:KV,candidate:fV,size:FV,fps:GV,maxMacroblocks:kV,sentMismatchedFrame:!1};this.active=IV,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=El(this.rebuildDueMs,VV)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{yV.configure(fV.config)}catch(dV){return void this.failEncoder(IV,dV instanceof Error?dV.message:String(dV))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return TV(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(VV,GV){console.error("Session replay encoder failed.",VV.candidate.config,GV),this.active===VV&&(this.active=null,"closed"!==VV.encoder.state&&VV.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(VV,GV,FV){var kV;let iV=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const lV=null===(kV=VV[GV])||void 0===kV?void 0:kV.config.hardwareAcceleration;if(!("prefer-hardware"===lV&&FV||"no-preference"!==lV&&iV))return GV+1;for(let fV=GV+1;fV<VV.length;fV++)if(VV[fV].config.hardwareAcceleration!==lV)return fV;return VV.length}(VV.candidates,VV.candidateIndex,VV.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${GV}`))}stopVideo(VV){if(this.unavailable)return;const GV=this.active;this.active=null,null!==GV&&"closed"!==GV.encoder.state&&GV.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(VV)}markUnavailable(VV){console.warn(`Session replay video stopped: ${VV}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:VV})}))}maybePostStats(VV){var GV,FV,kV,iV;const lV=VV-this.statsWindowStartMs;if(lV<5e3)return;const fV=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:lV,qualityLevel:this.quality.getLevelIndex(),codec:null!==(GV=null===fV||void 0===fV?void 0:fV.candidate.config.codec)&&void 0!==GV?GV:null,hardwareAcceleration:null!==(FV=null===fV||void 0===fV?void 0:fV.candidate.config.hardwareAcceleration)&&void 0!==FV?FV:null,encodeWidth:null!==(kV=null===fV||void 0===fV?void 0:fV.size.width)&&void 0!==kV?kV:0,encodeHeight:null!==(iV=null===fV||void 0===fV?void 0:fV.size.height)&&void 0!==iV?iV:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=VV}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let rl=null,Zl=null,Wl=0;function vl(VV){let GV=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(VV,{transfer:GV})}self.onmessage=VV=>{const GV=VV.data;if("stillsInit"!==GV.type)if(null===Zl)switch(GV.type){case"init":rl=new ul(GV.videoConfig,GV.partPlan,GV.cssSize,vl,GV.encoderPreference,GV.journalRecordingId&&tV.supported?{recordingId:GV.journalRecordingId,journal:new tV}:null);break;case"frame":if(null===rl){console.warn("Session replay video worker got a frame before its pipeline started"),GV.image.close();break}!function(VV,GV,FV,kV,iV){if(GV instanceof VideoFrame)return void VV.handleFrame(GV,kV,iV);let lV;try{lV=new VideoFrame(GV,{timestamp:FV})}catch(fV){return 0===Wl++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",fV),void(30===Wl&&VV.stopVideo(`Bitmap frames keep failing: ${fV instanceof Error?fV.message:String(fV)}`))}finally{GV.close()}Wl=0,VV.handleFrame(lV,kV,iV)}(rl,GV.image,GV.timestampUs,GV.zX,GV.captureFps);break;case"resize":rl.resize(GV.cssSize);break;case"health":rl.updateHealth(GV.gameFps,GV.pingMs);break;case"hidden":rl.setHidden(GV.hidden);break;case"flush":rl.flushSegment();break;case"cut":rl.cutAtNextFrame();break;case"gameJoined":rl.gameJoined()}else!function(VV,GV){switch(GV.type){case"frame":GV.image instanceof ImageBitmap?VV.handleFrame(GV.image,GV.timestampUs,GV.captureFps):GV.image.close();break;case"hidden":VV.setHidden(GV.hidden);break;case"flush":case"cut":case"gameJoined":VV.flush()}}(Zl,GV);else Zl=new RV(GV.plan,vl)}})();', "Worker", void 0, FV.p + "sessionReplayVideo.worker.e94725a7.worker.js")
    }

    function dG(VV) {
      return Math.max(2, 2 * Math.floor(VV / 2))
    }

    function XG(VV) {
      return Math.ceil(VV.width / 16) * Math.ceil(VV.height / 16)
    }
    class MG {
      constructor(VV) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / VV
      }
      setMaxFps(VV) {
        const GV = 1e3 / VV;
        this.nextDueMs += GV - this.intervalMs, this.intervalMs = GV
      }
      shouldKeep(VV) {
        return !(VV < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = VV - this.nextDueMs > this.intervalMs ? VV + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class LG {
      constructor(VV, GV, FV) {
        this.budgetMsPerSecond = VV, this.minFps = GV, this.smoothedCostMs = FV
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(VV) {
        const GV = this.paused ? .5 : .05;
        this.smoothedCostMs += (VV - this.smoothedCostMs) * GV
      }
      maxFps(VV) {
        return this.paused ? .1 : Math.min(VV, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class jG {
      static isSupported() {
        const VV = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== VV && "requestFrame" in VV.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(VV, GV, FV) {
        this.onFrame = GV, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = VV.captureStream(0);
        const kV = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in kV ? kV : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(FV), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const VV of this.stream.getTracks()) VV.stop();
        this.video.srcObject = null
      }
    }
    class RG {
      constructor(VV, GV, FV, kV, iV) {
        this.worker = VV, this.grab = kV, this.events = iV, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = FV.msPerSecond, this.frameCostFloorMs = FV.frameCostFloorMs, this.budget = new LG(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = GV, this.captureFps = this.budgetedFps(), this.frameLimiter = new MG(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(VV) {
        if (this.stop(), this.render = VV, "stream" === this.grab.path) {
          const GV = new jG(VV.canvas, (VV => {
            this.onStreamFrame(VV)
          }), (VV => {
            this.stream === GV && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${VV instanceof Error?VV.message:String(VV)}`))
          }));
          this.stream = GV
        }
      }
      stop() {
        var VV;
        this.render = null, this.pendingGrab = null, null === (VV = this.stream) || void 0 === VV || VV.close(), this.stream = null
      }
      setMaxFps(VV) {
        this.wantedFps = VV, this.applyFps()
      }
      onAfterRender() {
        const VV = performance.timeOrigin + performance.now(),
          GV = this.render;
        if (null === GV) return;
        const FV = performance.now();
        if (null !== this.pendingGrab) {
          if (FV - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(VV)) return;
        const kV = {
          startMs: FV,
          timestampUs: Math.round(1e3 * VV),
          zX: {
            width: GV.canvas.width,
            height: GV.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, kV) : "bitmap" === this.grab.path ? this.grabBitmap(GV.canvas, kV) : this.grabVideoFrame(GV.canvas, kV)
      }
      requestStreamFrame(VV, GV) {
        this.pendingGrab = GV;
        try {
          VV.request()
        } catch (FV) {
          return this.pendingGrab = null, void this.grabFailed(FV)
        }
        GV.syncMs = performance.now() - GV.startMs
      }
      grabVideoFrame(VV, GV) {
        let FV;
        try {
          FV = new VideoFrame(VV, {
            timestamp: GV.timestampUs
          })
        } catch (kV) {
          return void this.grabFailed(kV)
        }
        this.deliver(FV, GV), this.recordCost(Math.max(2 * (performance.now() - GV.startMs), this.frameCostFloorMs))
      }
      grabBitmap(VV, GV) {
        const FV = this.grab.cssSize(),
          kV = function(VV, GV, FV) {
            const kV = GV.width * GV.height < VV.width * VV.height ? GV : VV;
            let iV = dG(Math.max(kV.width, 64)),
              lV = dG(Math.max(kV.height, 64));
            if (XG({
                width: iV,
                height: lV
              }) > FV) {
              const VV = iV,
                GV = lV;
              for (iV = dG(iV * Math.sqrt(16 * FV * 16 / (iV * lV))), lV = dG(iV * GV / VV); XG({
                  width: iV,
                  height: lV
                }) > FV;) iV -= 2, lV = dG(iV * GV / VV)
            }
            return {
              width: iV,
              height: lV
            }
          }(0 === FV.width ? GV.zX : FV, GV.zX, this.grab.maxMacroblocks);
        this.pendingGrab = GV, createImageBitmap(VV, {
          resizeWidth: kV.width,
          resizeHeight: kV.height,
          resizeQuality: "low"
        }).then((VV => {
          this.pendingGrab === GV ? (this.pendingGrab = null, this.deliverMeasured(VV, GV)) : VV.close()
        }), (VV => {
          this.pendingGrab === GV && (this.pendingGrab = null, this.grabFailed(VV))
        })), GV.syncMs = performance.now() - GV.startMs
      }
      onStreamFrame(VV) {
        const GV = this.pendingGrab;
        if (null === GV) return;
        this.pendingGrab = null;
        const FV = performance.now();
        let kV;
        try {
          kV = new VideoFrame(VV, {
            timestamp: GV.timestampUs
          })
        } catch (iV) {
          return void this.grabFailed(iV)
        }
        GV.syncMs += performance.now() - FV, this.deliverMeasured(kV, GV)
      }
      deliverMeasured(VV, GV) {
        const FV = performance.now();
        this.deliver(VV, GV), this.recordCost(Math.max(GV.syncMs + performance.now() - FV, this.frameCostFloorMs))
      }
      deliver(VV, GV) {
        const FV = {
          type: "frame",
          image: VV,
          timestampUs: GV.timestampUs,
          zX: GV.zX,
          captureFps: GV.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(FV, [VV])
        } catch (kV) {
          return VV.close(), void this.grabFailed(kV)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(VV) {
        this.budget.record(VV), this.applyFps()
      }
      grabFailed(VV) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", VV);
        !(VV instanceof DOMException && "InvalidStateError" === VV.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${VV instanceof Error?VV.message:String(VV)}`))
      }
      applyFps() {
        const VV = this.budgetedFps();
        if (VV === this.captureFps) return;
        this.captureFps = VV, this.frameLimiter.setMaxFps(VV);
        const GV = this.budgetMsPerSecond > 0 && this.budget.paused;
        GV !== this.paused && (this.paused = GV, this.events.pausedChanged(GV, this.budget.averageCostMs), GV && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var eG = FV(1695);
    class gG {
      constructor(VV) {
        this.events = VV, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var VV;
        const GV = (0, eG.jb)().gameRender();
        if (null === GV || GV.canvas === this.canvas) return GV;
        const FV = null !== this.canvas;
        return this.canvas = GV.canvas, this.observe(GV.canvas, null !== (VV = GV.contextEvents) && void 0 !== VV ? VV : GV.canvas), FV ? this.events.onCanvasSwapped(GV) : this.events.onFirstCanvas(GV), GV
      }
      stop() {
        var VV, GV;
        null === (VV = this.resizeObserver) || void 0 === VV || VV.disconnect(), null === (GV = this.listeners) || void 0 === GV || GV.abort()
      }
      observe(VV, GV) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: FV
        } = this.listeners;
        GV.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: FV
        }), GV.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: FV
        });
        const kV = VV.getBoundingClientRect();
        this.size = {
          width: Math.round(kV.width),
          height: Math.round(kV.height)
        }, this.resizeObserver = new ResizeObserver((VV => {
          const GV = VV[VV.length - 1].contentRect,
            FV = {
              width: Math.round(GV.width),
              height: Math.round(GV.height)
            };
          0 !== FV.width && 0 !== FV.height && (this.size = FV, this.events.onResized(FV))
        })), this.resizeObserver.observe(VV)
      }
    }
    const YG = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      wG = 12e4;
    class oG extends Error {
      constructor(VV, GV) {
        super(GV), this.reason = VV
      }
    }
    class OG {
      constructor(VV, GV, FV, kV, iV) {
        this.access = VV, this.uploadToken = GV, this.transport = FV, this.callbacks = kV, this.options = iV, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
          handBacks: {
            unreachable: 0,
            refused: 0,
            closed: 0,
            shortStored: 0,
            missing: 0,
            byteCap: 0
          },
          releases: 0
        }
      }
      get accepting() {
        return !this.refused && this.options.nowMs() >= this.downUntilMs && this.segments.size < 2 && this.heldBytes() < this.options.maxHeldBytes
      }
      owns(VV) {
        return this.segments.has(VV)
      }
      open(VV, GV) {
        this.segments.set(VV, {
          journalId: VV,
          sequence: GV,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(VV, GV) {
        const FV = this.segments.get(VV);
        if (void 0 !== FV) {
          FV.parts.push(GV), FV.bytes += GV.bytes.byteLength, !FV.cut && null === FV.totalParts && FV.bytes > this.options.maxHeldBytes / 2 && (FV.cut = !0, this.callbacks.cut());
          for (const VV of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(VV, "byteCap"), this.downUntilMs = this.options.nowMs() + wG
          }
          this.pump()
        }
      }
      close(VV, GV) {
        const FV = this.segments.get(VV);
        void 0 !== FV && (FV.totalParts = GV, this.pump())
      }
      forget(VV) {
        this.segments.delete(VV)
      }
      releaseAll() {
        for (const VV of this.segments.values()) VV.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: VV.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let VV = 0;
        for (const GV of this.segments.values()) VV += GV.bytes;
        return VV
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let GV = this.nextWork(); null !== GV; GV = this.nextWork()) try {
            await this.advance(GV)
          } catch (VV) {
            const FV = VV instanceof oG ? VV.reason : "unreachable",
              kV = "unreachable" === FV || "refused" === FV;
            console.warn(`Session replay part joiner failed on video segment ${GV.sequence}; uploading ${kV?"every held segment":"it"} straight to storage.`, VV), "unreachable" === FV && (this.downUntilMs = this.options.nowMs() + wG);
            for (const iV of kV ? [...this.segments.values()] : [GV]) this.handBack(iV, FV)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const VV of this.segments.values())
          if (VV.sentParts < VV.parts.length || VV.totalParts === VV.parts.length) return VV;
        return null
      }
      async advance(VV) {
        if (VV.sentParts < VV.parts.length) return this.expectHeld(await this.sendPart(VV, VV.parts[VV.sentParts])), void VV.sentParts++;
        for (let GV = 0; this.owns(VV.journalId); GV++) {
          const FV = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: VV.sequence,
            parts: VV.parts.length
          })));
          if (!this.owns(VV.journalId)) return;
          if ("stored" === FV.outcome && FV.stored.parts === VV.parts.length) return this.segments.delete(VV.journalId), void this.callbacks.stored(VV.journalId, VV.sequence, FV.stored);
          if ("missing" !== FV.outcome || GV >= 2) throw this.failure(FV);
          for (const GV of FV.parts) {
            if (!this.owns(VV.journalId)) return;
            const FV = VV.parts[GV];
            if (void 0 === FV) throw new oG("missing", `the joiner asked for part ${GV} of ${VV.parts.length}`);
            this.expectHeld(await this.sendPart(VV, FV))
          }
        }
      }
      sendPart(VV, GV) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: VV.sequence,
          index: GV.index,
          meta: {
            ...GV.meta,
            startMs: Math.round(GV.meta.startMs),
            endMs: Math.round(GV.meta.endMs)
          },
          completeUntilUs: GV.completeUntilUs
        }, GV.bytes)))
      }
      expectHeld(VV) {
        if ("buffered" !== VV.outcome) throw this.failure(VV)
      }
      failure(VV) {
        if ("refused" === VV.outcome) return this.refused = !0, new oG("refused", `refused: ${VV.reason}`);
        const GV = "stored" === VV.outcome ? "shortStored" : "missing" === VV.outcome ? "missing" : "closed";
        return new oG(GV, `answered ${VV.outcome}`)
      }
      async request(VV) {
        for (let FV = 1;; FV++) {
          try {
            return await VV()
          } catch (GV) {
            if (FV >= 3) throw GV
          }
          await this.options.wait(1e3 * 2 ** (FV - 1))
        }
      }
      handBack(VV, GV) {
        this.segments.delete(VV.journalId) && (this.stats.handBacks[GV]++, this.callbacks.handBack(VV.journalId, VV.sequence, VV.parts, VV.totalParts))
      }
    }
    const tG = DV.d;
    class qG {
      constructor(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = VV, this.uploadToken = GV, this.nextTelemetrySequence = FV, this.queuedDomAfter = kV, this.nowMs = iV, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(VV, GV, FV, kV, iV) {
        const lV = this.segment(VV, GV, FV, kV);
        if (void 0 === iV) return void this.request(lV, 0);
        const fV = iV.then((() => {
          this.stopped || this.segments.get(TG(VV, GV)) !== lV || lV.requested || this.request(lV, 0), this.videoDue === fV && (this.videoDue = null)
        }));
        this.videoDue = fV
      }
      async takeDom(VV) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, VV);
        const GV = this.dom;
        if ((null === GV || void 0 === GV ? void 0 : GV.sequence) !== VV) return;
        this.dom = null;
        const FV = await GV.upload;
        return void 0 !== FV && AG(FV, this.nowMs()) ? FV.upload : void 0
      }
      async get(VV, GV, FV, kV, iV) {
        const lV = this.segment(VV, GV, FV, iV),
          fV = lV.requests.find((VV => kV >= VV.first && kV < VV.end));
        if (void 0 === this.valid(lV, kV) && void 0 !== fV) {
          const VV = await fV.answer.catch((() => null));
          if (null !== VV && "rejected" in VV) return VV
        }
        let KV = this.valid(lV, kV);
        if (void 0 === KV) {
          const VV = await this.request(lV, kV).answer;
          if ("rejected" in VV) return VV;
          KV = VV[0]
        }
        return KV
      }
      takeTelemetry(VV) {
        const GV = this.telemetry;
        if ((null === GV || void 0 === GV ? void 0 : GV.sequence) === VV) return this.telemetry = null, AG(GV.held, this.nowMs()) ? GV.held.target : void 0
      }
      peek(VV, GV, FV) {
        const kV = this.segments.get(TG(VV, GV));
        return void 0 === kV ? void 0 : this.valid(kV, FV)
      }
      expire(VV, GV, FV) {
        const kV = this.segments.get(TG(VV, GV)),
          iV = null === kV || void 0 === kV ? void 0 : kV.held.get(FV);
        if (void 0 !== kV && void 0 !== iV)
          for (const [lV, fV] of kV.held) fV.expiresAtMs <= iV.expiresAtMs && kV.held.delete(lV)
      }
      stop() {
        this.stopped = !0
      }
      forget(VV, GV) {
        this.segments.delete(TG(VV, GV))
      }
      segment(VV, GV, FV, kV) {
        const iV = TG(VV, GV);
        let lV = this.segments.get(iV);
        return void 0 === lV && (lV = {
          kind: VV,
          sequence: GV,
          contentType: FV,
          slots: kV,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(iV, lV)), lV
      }
      valid(VV, GV) {
        const FV = VV.held.get(GV);
        return void 0 !== FV && AG(FV, this.nowMs()) ? FV.target : void 0
      }
      telemetryToAskFor() {
        const VV = this.nextTelemetrySequence(),
          GV = this.telemetry;
        return this.telemetryAsked === VV || null !== GV && GV.sequence === VV && AG(GV.held, this.nowMs()) ? null : VV
      }
      domToAskFor() {
        var VV;
        const GV = this.queuedDomAfter(this.domTaken);
        return null === GV || GV.sequence === (null === (VV = this.dom) || void 0 === VV ? void 0 : VV.sequence) ? null : GV
      }
      request(VV, GV) {
        const FV = GV < VV.slots.count ? VV.slots.count : GV + 1,
          kV = this.nowMs();
        VV.requested = !0;
        const iV = "video" === VV.kind ? this.telemetryToAskFor() : null;
        null !== iV && (this.telemetryAsked = iV);
        const lV = "video" === VV.kind ? this.domToAskFor() : null,
          fV = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: VV.kind,
            sequence: VV.sequence,
            contentType: VV.contentType,
            parts: {
              first: GV,
              count: FV - GV,
              maxBytes: VV.slots.maxBytes
            },
            ...null === iV ? {} : {
              nextTelemetry: {
                sequence: iV,
                maxBytes: tG
              }
            },
            ...null === lV ? {} : {
              dom: lV
            }
          });
        if (null !== lV) {
          const VV = fV.then((VV => {
            if ("rejected" in VV || void 0 === VV.domUpload) return;
            const {
              expiresInSecs: GV,
              ...FV
            } = VV.domUpload;
            return {
              upload: FV,
              expiresAtMs: kV + 1e3 * GV
            }
          }), (() => {
            var VV;
            (null === (VV = this.dom) || void 0 === VV ? void 0 : VV.sequence) === lV.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: lV.sequence,
            upload: VV
          }
        }
        const KV = fV.then((FV => {
            var lV, fV;
            if ("rejected" in FV) return FV;
            const KV = kV + 1e3 * FV.expiresInSecs;
            FV.targets.forEach(((FV, kV) => {
              VV.held.set(GV + kV, {
                target: FV,
                expiresAtMs: KV
              })
            }));
            return null !== iV && iV >= this.nextTelemetrySequence() && (null !== (lV = null === (fV = this.telemetry) || void 0 === fV ? void 0 : fV.sequence) && void 0 !== lV ? lV : -1) <= iV && void 0 !== FV.telemetryTarget && (this.telemetry = {
              sequence: iV,
              held: {
                target: FV.telemetryTarget,
                expiresAtMs: KV
              }
            }), FV.targets
          })),
          yV = {
            first: GV,
            end: FV,
            answer: KV
          };
        VV.requests.push(yV);
        const IV = () => {
          VV.requests.splice(VV.requests.indexOf(yV), 1), null !== iV && this.telemetryAsked === iV && (this.telemetryAsked = null)
        };
        return KV.then(IV, IV), yV
      }
    }

    function AG(VV, GV) {
      return VV.expiresAtMs - 6e4 > GV
    }

    function TG(VV, GV) {
      return `${VV}:${GV}`
    }
    const cG = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function pG(VV) {
      return new Promise((GV => {
        const FV = () => {
            clearTimeout(kV), window.removeEventListener("online", FV), GV()
          },
          kV = setTimeout(FV, VV);
        window.addEventListener("online", FV)
      }))
    }
    const aG = ["video", "dom"],
      BG = "video",
      mG = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      DG = "an earlier part of its segment was dropped",
      CG = new Set([403, 408, 409, 429]),
      UG = new Set(["RequestTimeout", "IncompleteBody"]);
    class JG {
      constructor(VV, GV, FV, kV) {
        this.transport = VV, this.uploadToken = GV, this.options = FV, this.callbacks = kV, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new qG(VV, GV, (() => {
          var VV;
          return null !== (VV = this.nextSequence.get("telemetry")) && void 0 !== VV ? VV : 0
        }), (VV => {
          const GV = this.queue.find((GV => "dom" === GV.kind && GV.sequence > VV));
          return void 0 === GV ? null : {
            sequence: GV.sequence,
            byteLength: GV.bytes.byteLength
          }
        }))
      }
      get backlogBytes() {
        return this.queuedBytes
      }
      get uploadingKind() {
        return this.uploadInFlight ? this.queue[0].kind : null
      }
      queued() {
        return this.queue.map((VV => {
          let {
            kind: GV,
            sequence: FV,
            meta: kV
          } = VV;
          return {
            kind: GV,
            sequence: FV,
            meta: kV
          }
        }))
      }
      openSegment(VV, GV, FV, kV) {
        const iV = this.takeSequence(VV);
        return this.prefetchTargets(VV, iV, GV, FV, kV), iV
      }
      prefetchTargets(VV, GV, FV, kV, iV) {
        this.stopped || this.targets.prefetch(VV, GV, FV, kV, iV)
      }
      peekTarget(VV, GV, FV) {
        return this.targets.peek(VV, GV, FV)
      }
      closeSegment(VV, GV) {
        this.targets.forget(VV, GV), VV === BG && this.brokenSegments.delete(GV)
      }
      enqueue(VV) {
        var GV, FV, kV;
        const iV = null !== (GV = null !== (FV = null === (kV = VV.part) || void 0 === kV ? void 0 : kV.sequence) && void 0 !== FV ? FV : VV.sequence) && void 0 !== GV ? GV : null;
        if (this.stopped) return this.callbacks.onDropped(VV, "uploader stopped", iV), null;
        if (null !== iV && VV.kind === BG && this.brokenSegments.has(iV)) return this.callbacks.onDropped(VV, DG, iV), null;
        "still" === VV.kind && this.removeQueued(VV.kind);
        const lV = {
            ...VV,
            sequence: null !== iV && void 0 !== iV ? iV : this.takeSequence(VV.kind)
          },
          fV = this.queue.findIndex(((GV, FV) => (FV > 0 || !this.uploadInFlight) && mG[GV.kind] > mG[VV.kind]));
        return this.queue.splice(-1 === fV ? this.queue.length : fV, 0, lV), this.queuedBytes += VV.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(lV) ? lV.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const VV of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= VV.bytes.byteLength, this.callbacks.onDropped(VV, "uploader stopped", VV.sequence)
      }
      takeSequence(VV) {
        var GV;
        const FV = null !== (GV = this.nextSequence.get(VV)) && void 0 !== GV ? GV : 0;
        return this.nextSequence.set(VV, FV + 1), FV
      }
      removeQueued(VV) {
        for (let GV = this.queue.length - 1; GV >= (this.uploadInFlight ? 1 : 0); GV--)
          if (this.queue[GV].kind === VV) {
            const [VV] = this.queue.splice(GV, 1);
            this.queuedBytes -= VV.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const VV of aG)
          for (const GV of [!1, !0])
            for (let FV = this.uploadInFlight ? 1 : 0; FV < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const kV = this.queue[FV];
              if (kV.kind !== VV || !0 === kV.dropLast && !GV) {
                FV++;
                continue
              }
              const [iV] = this.queue.splice(FV, 1);
              this.queuedBytes -= iV.bytes.byteLength, this.callbacks.onDropped(iV, "backlog over cap", iV.sequence), this.segmentBroken(iV)
            }
      }
      segmentBroken(VV) {
        if (void 0 !== VV.part && VV.kind === BG) {
          this.brokenSegments.add(VV.sequence);
          for (let GV = this.queue.length - 1; GV >= (this.uploadInFlight ? 1 : 0); GV--) {
            const FV = this.queue[GV];
            FV.kind === BG && void 0 !== FV.part && FV.sequence === VV.sequence && (this.queue.splice(GV, 1), this.queuedBytes -= FV.bytes.byteLength, this.callbacks.onDropped(FV, DG, FV.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const VV = this.queue[0];
            this.uploadInFlight = !0;
            const GV = await this.upload(VV);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= VV.bytes.byteLength, "uploaded" !== GV.type ? (this.callbacks.onDropped(VV, GV.reason, VV.sequence), this.segmentBroken(VV), "refused" !== GV.type || this.stopped || "telemetry" !== VV.kind || (console.warn(`Session replay uploads refused (${GV.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(GV.reason))) : this.callbacks.onUploaded(VV, VV.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(VV) {
        let GV = null,
          FV = 0;
        for (let iV = 1;; iV++) {
          try {
            if (null === GV) {
              const FV = await this.requestTarget(VV);
              if ("rejected" in FV) {
                if (!FV.retryable) return {
                  type: "refused",
                  reason: FV.reason
                };
                throw new Error(`rejected for now: ${FV.reason}`)
              }
              GV = FV
            }
            try {
              "put" === GV.type ? await this.transport.put(GV.url, VV.bytes, VV.contentType, GV.ifNoneMatch) : await this.transport.post(GV.target, VV.bytes, VV.contentType)
            } catch (kV) {
              if (kV instanceof QV.d && null !== kV.status && kV.status < 500 && !CG.has(kV.status) && (null === kV.storageCode || !UG.has(kV.storageCode))) return console.warn(`Session replay ${VV.kind} segment ${VV.sequence} refused by storage:`, kV), {
                type: "dropped",
                reason: kV.message
              };
              throw kV
            }
            return {
              type: "uploaded"
            }
          } catch (kV) {
            const iV = kV instanceof Error ? kV.message : String(kV),
              lV = void 0 === VV.part ? "" : ` part ${VV.part.index}`;
            if (console.warn(`Session replay ${VV.kind} segment ${VV.sequence}${lV} upload failed:`, kV), kV instanceof QV.d && (403 === kV.status && (GV = null, void 0 !== VV.part && this.targets.expire(VV.kind, VV.sequence, VV.part.index)), ++FV >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: iV
            }
          }
          const lV = Math.min(3e4, this.options.baseBackoffMs * 2 ** (iV - 1));
          if (await this.options.wait(lV * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(VV) {
        const {
          part: GV
        } = VV;
        if (void 0 !== GV) {
          const FV = await this.targets.get(VV.kind, VV.sequence, VV.contentType, GV.index, GV.slots);
          return "rejected" in FV ? FV : {
            type: "post",
            target: FV
          }
        }
        const FV = "dom" === VV.kind ? await this.targets.takeDom(VV.sequence) : void 0;
        if (void 0 !== FV) return {
          type: "put",
          url: FV.uploadUrl,
          ifNoneMatch: FV.ifNoneMatch
        };
        const kV = "telemetry" === VV.kind && VV.bytes.byteLength <= tG ? this.targets.takeTelemetry(VV.sequence) : void 0;
        if (void 0 !== kV) return {
          type: "post",
          target: kV
        };
        const iV = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: VV.kind,
          sequence: VV.sequence,
          contentType: VV.contentType,
          byteLength: VV.bytes.byteLength
        });
        return "rejected" in iV ? iV : {
          type: "put",
          url: iV.uploadUrl,
          ifNoneMatch: iV.ifNoneMatch
        }
      }
    }

    function EG(VV) {
      return 8 + VV
    }
    class uG {
      constructor(VV, GV, FV, kV, iV) {
        let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = VV, this.slots = GV, this.manifest = FV, this.journal = kV, this.cut = iV, this.joiner = lV, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(VV, GV) {
        switch (VV.type) {
          case "videoSegmentOpened": {
            var FV, kV;
            if (null !== (FV = this.joiner) && void 0 !== FV && FV.accepting) {
              var iV;
              const GV = this.uploader.takeSequence("video");
              this.joiner.open(VV.journalId, GV), this.openJournalId = VV.journalId, null === (iV = this.journal) || void 0 === iV || iV.videoQueued(VV.journalId, GV);
              break
            }
            const lV = this.uploader.openSegment("video", "video/mp4", this.slots, GV);
            this.segments.set(VV.journalId, {
              sequence: lV,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = VV.journalId, null === (kV = this.journal) || void 0 === kV || kV.videoQueued(VV.journalId, lV);
            break
          }
          case "videoPart": {
            var lV;
            if (null !== (lV = this.joiner) && void 0 !== lV && lV.owns(VV.journalId)) {
              const {
                index: GV,
                bytes: FV,
                meta: kV,
                completeUntilUs: iV,
                completeUntilIndex: lV
              } = VV;
              this.joiner.addPart(VV.journalId, {
                index: GV,
                bytes: FV,
                meta: kV,
                completeUntilUs: iV,
                completeUntilIndex: lV
              });
              break
            }
            const GV = this.segments.get(VV.journalId);
            void 0 !== GV && this.enqueuePart(VV.journalId, GV.sequence, VV);
            break
          }
          case "videoSegmentClosed": {
            var fV;
            if (null !== (fV = this.joiner) && void 0 !== fV && fV.owns(VV.journalId)) {
              var KV;
              if (this.openJournalId === VV.journalId && (this.openJournalId = null), VV.parts > 0) this.joiner.close(VV.journalId, VV.parts);
              else this.joiner.forget(VV.journalId), null === (KV = this.journal) || void 0 === KV || KV.videoSettled(VV.journalId);
              break
            }
            const GV = this.segments.get(VV.journalId);
            if (void 0 === GV) break;
            GV.totalParts = VV.parts, this.openJournalId === VV.journalId && (this.openJournalId = null), this.maybeDone(VV.journalId, GV);
            break
          }
        }
      }
      joinedStored(VV, GV, FV) {
        this.manifest.setVideoSegment(GV, FV.meta, null), this.storedWhole.set(GV, VV)
      }
      joinedHandedBack(VV, GV, FV, kV) {
        const iV = {
          sequence: GV,
          settledParts: 0,
          totalParts: kV,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(VV, iV), this.uploader.prefetchTargets("video", GV, "video/mp4", this.slots);
        for (const lV of FV) this.enqueuePart(VV, GV, lV)
      }
      enqueuePart(VV, GV, FV) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: FV.bytes,
          meta: {
            type: "video",
            meta: FV.meta,
            journalId: VV,
            index: FV.index,
            completeUntilUs: FV.completeUntilUs,
            completeUntilIndex: FV.completeUntilIndex
          },
          part: {
            sequence: GV,
            index: FV.index,
            slots: this.slots
          }
        })
      }
      landed(VV, GV) {
        if (null !== VV.completeUntilUs && VV.meta.endMs > VV.meta.startMs) {
          var FV, kV;
          const iV = this.segments.get(VV.journalId);
          void 0 !== iV && (iV.landedParts = VV.index + 1), this.manifest.setVideoSegment(GV, VV.meta, VV.index + 1), null === (FV = this.journal) || void 0 === FV || FV.videoPartLanded(VV.journalId, {
            partsLanded: VV.index + 1,
            completeUntilUs: VV.completeUntilUs,
            meta: VV.meta
          }, null !== (kV = VV.completeUntilIndex) && void 0 !== kV ? kV : 0)
        }
        this.settled(VV)
      }
      dropped(VV) {
        this.settled(VV), VV.journalId === this.openJournalId && VV.journalId !== this.cutJournalId && (this.cutJournalId = VV.journalId, this.cut())
      }
      listed(VV, GV) {
        if (null !== GV)
          for (const [kV, iV] of this.segments) iV.sequence === VV && (iV.listedParts = Math.max(iV.listedParts, GV), this.maybeDone(kV, iV));
        else {
          const GV = this.storedWhole.get(VV);
          var FV;
          void 0 !== GV && (this.storedWhole.delete(VV), null === (FV = this.journal) || void 0 === FV || FV.videoSettled(GV))
        }
      }
      settled(VV) {
        const GV = this.segments.get(VV.journalId);
        void 0 !== GV && (GV.settledParts++, this.maybeDone(VV.journalId, GV))
      }
      maybeDone(VV, GV) {
        if (null === GV.totalParts || GV.settledParts < GV.totalParts) return;
        const FV = GV.listedParts >= GV.landedParts;
        var kV, iV;
        GV.uploaded || (GV.uploaded = !0, this.uploader.closeSegment("video", GV.sequence), FV || null === (kV = this.journal) || void 0 === kV || kV.videoUploaded(VV));
        FV && (this.segments.delete(VV), null === (iV = this.journal) || void 0 === iV || iV.videoSettled(VV))
      }
    }
    var rG = FV(7327),
      ZG = FV(7318),
      WG = FV(7301);
    const vG = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (SG = 64, PG = cV.m, 9 + SG * EG(PG))
    };
    var SG, PG;
    const HG = {
        msPerSecond: lV.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: lV.desktop.captureFrameCostFloorMs
      },
      nG = {
        count: 1,
        maxBytes: vG.maxBytes
      };
    class xG {
      constructor(VV, GV) {
        this.deps = VV, this.videoStatus = GV, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new gG({
          onFirstCanvas: VV => {
            void 0 === VV.noVideo ? this.attachToCanvas(VV) : (0, ZG.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = VV.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: VV => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== VV.noVideo ? this.videoUnavailable(VV.noVideo) : null !== this.capture && (this.capture.start(VV), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: VV => {
            this.postToWorker({
              type: "resize",
              cssSize: VV
            })
          },
          onContextLost: () => {
            this.deps.telemetry.writeEvent("contextLost"), this.deps.manifest.flagCurrentGame("hadError")
          },
          onContextRestored: () => {
            this.deps.telemetry.writeEvent("contextRestored")
          }
        })
      }
      attachToCanvas(VV) {
        const GV = this.deps.videoConfig;
        let FV = null,
          kV = "video";
        if ("recorded_stills" === this.videoStatus ? (FV = () => {
            this.startStills(VV)
          }, kV = "stills") : "no_game" === this.videoStatus && null !== GV && (FV = () => {
            this.startVideo(VV, GV), this.setVideoStatus("not_filmed", null)
          }), null !== FV) try {
          FV()
        } catch (iV) {
          console.warn(`Session replay couldn't start its ${kV}; recording DOM and events without it.`, iV), this.videoUnavailable(`${kV} couldn't start: ${iV instanceof Error?iV.message:String(iV)}`)
        }
      }
      startVideo(VV, GV) {
        var FV, kV, iV;
        const lV = new IG,
          fV = (0, cV.q)(GV),
          KV = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          yV = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => IV), KV),
          IV = new uG(this.deps.uploader, fV, this.deps.manifest, this.deps.journal, KV, yV);
        this.beginCapture(lV, IV), this.joiner = yV, this.deps.debug.joiner = null !== (FV = null === yV || void 0 === yV ? void 0 : yV.stats) && void 0 !== FV ? FV : null;
        const dV = (0, vV.getOperatingSystem)(),
          XV = (0, WV.e)();
        this.postToWorker({
          type: "init",
          videoConfig: GV,
          partPlan: {
            ...fV,
            partDurationMs: GV.partDurationMs,
            keyframeIntervalMs: GV.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: GV.softwareEncoderPlatforms.includes(dV),
            preferQualityLatency: "ios" === dV
          },
          journalRecordingId: null !== (kV = null === (iV = this.deps.journal) || void 0 === iV ? void 0 : iV.recordingId) && void 0 !== kV ? kV : null
        });
        const MV = function(VV, GV, FV, kV) {
          const iV = kV && VV.streamGrabEngines.includes(FV) ? "stream" : VV.videoFrameGrabPlatforms.includes(GV) ? "videoFrame" : "bitmap";
          return {
            path: iV,
            frameCostFloorMs: Math.max(VV.captureFrameCostFloorMs, "stream" === iV ? 2.5 : 0, "ios" === GV ? 3.5 : 0)
          }
        }(GV, dV, XV, jG.isSupported() && !VV.renderer.endsWith("webgpu"));
        this.capture = new RG(lV, GV.maxFps, {
          msPerSecond: GV.captureBudgetMsPerSecond,
          frameCostFloorMs: MV.frameCostFloorMs
        }, {
          path: MV.path,
          maxMacroblocks: GV.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: VV => {
            this.endVideo(), this.videoStopped("stopped_error", VV)
          },
          pausedChanged: WG.g
        }), this.capture.start(VV)
      }
      startStills(VV) {
        const GV = new IG,
          FV = new uG(this.deps.uploader, nG, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(GV, FV), this.postToWorker({
          type: "stillsInit",
          plan: vG
        }), this.capture = new RG(GV, 2, HG, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: VV => {
            this.endVideo(), this.videoStopped("stopped_error", VV)
          },
          pausedChanged: WG.g
        }), this.capture.start(VV)
      }
      beginCapture(VV, GV) {
        VV.onmessage = VV => {
          this.onWorkerMessage(VV.data, GV)
        }, VV.onerror = GV => {
          console.error("Session replay video worker error.", GV.message), this.worker === VV && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${GV.message||"it didn't load"}`))
        }, this.worker = VV, this.uploads = GV, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(VV, GV, FV) {
        return new OG(VV, this.deps.recording.uploadToken, new GG(VV.url), {
          stored: (VV, FV, kV) => {
            GV().joinedStored(VV, FV, kV), this.deps.pageExit.segmentLanded()
          },
          handBack: (VV, FV, kV, iV) => {
            GV().joinedHandedBack(VV, FV, kV, iV)
          },
          cut: FV
        }, {
          wait: pG,
          nowMs: Date.now,
          maxHeldBytes: YG[this.deps.platformType]
        })
      }
      onWorkerMessage(VV, GV) {
        var FV, kV, iV, lV;
        switch (VV.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), GV.onWorkerMessage(VV, "videoSegmentOpened" === VV.type ? null === (FV = this.deps.dom()) || void 0 === FV ? void 0 : FV.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(VV, document.hidden);
            break;
          case "stats":
            iV = this.deps.debug, lV = VV.stats, iV.workerStats.push(lV), iV.workerStats.length > 120 && iV.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(VV.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = VV.level, null === (kV = this.capture) || void 0 === kV || kV.setMaxFps(VV.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, aV.e)(),
              level: VV.level,
              maxFps: VV.maxFps,
              reason: VV.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${VV.level} (${VV.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(VV.reason)
        }
      }
      videoUnavailable(VV) {
        var GV, FV;
        null === (GV = this.capture) || void 0 === GV || GV.stop(), this.capture = null, null === (FV = this.worker) || void 0 === FV || FV.terminate(), this.worker = null, this.videoStopped("stopped_error", VV)
      }
      videoStopped(VV, GV) {
        (0, ZG.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = GV, "stopped_error" === VV && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(VV, GV))
      }
      setVideoStatus(VV, GV) {
        this.videoStatus = VV, (0, ZG.k)(VV) || (0, rG.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, WG.i)(VV, GV)
      }
      maybeLogStats(VV) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const GV = Math.round(1e3 * VV.encodedFrames / VV.windowMs);
        console.warn(`Session replay stats: ${GV} fps encoded, ${VV.encodeWidth}x${VV.encodeHeight} ${VV.hardwareAcceleration}`)
      }
      onCellular() {
        (0, ZG.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var VV;
        null === (VV = this.capture) || void 0 === VV || VV.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const GV = this.worker;
        this.worker = null, setTimeout((() => {
          null === GV || void 0 === GV || GV.terminate()
        }), 15e3)
      }
      postToWorker(VV) {
        var GV;
        null === (GV = this.worker) || void 0 === GV || GV.postMessage(VV)
      }
    }
    const sG = 3 * DV.d / 4,
      NG = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var zG = FV(42791);
    const bG = {
        count: 1,
        maxBytes: cV.m
      },
      hG = "image/jpeg";
    class QG {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DV.f;
        this.uploader = VV, this.manifest = GV, this.relay = FV, this.keepalive = kV, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(VV, GV) {
        let {
          bytes: FV,
          small: kV,
          atMs: iV
        } = VV;
        const lV = FV.byteLength <= bG.maxBytes ? FV : kV;
        null !== lV && (this.latest = {
          bytes: lV,
          small: kV,
          atMs: iV
        }, GV && this.upload())
      }
      upload() {
        var VV, GV;
        const FV = this.latest;
        if (this.stopped || null === FV || FV.atMs <= (null !== (VV = null === (GV = this.queued) || void 0 === GV ? void 0 : GV.atMs) && void 0 !== VV ? VV : -1 / 0)) return;
        const kV = this.takeSequence();
        this.queued = {
          atMs: FV.atMs,
          sequence: kV
        }, this.uploader.enqueue({
          kind: "still",
          contentType: hG,
          bytes: FV.bytes,
          meta: {
            type: "still",
            atMs: FV.atMs,
            sequence: kV
          },
          part: {
            sequence: kV,
            index: 0,
            slots: bG
          }
        })
      }
      landed(VV) {
        this.manifest.setStill(VV.atMs, VV.sequence), this.uploader.closeSegment("still", VV.sequence)
      }
      dropped(VV) {
        this.uploader.closeSegment("still", VV.sequence)
      }
      beacon() {
        var VV, GV, FV, kV;
        const iV = this.latest;
        if (this.stopped || null === iV || iV.atMs <= (null !== (VV = null === (GV = this.manifest.contents.still) || void 0 === GV ? void 0 : GV.atMs) && void 0 !== VV ? VV : -1 / 0)) return;
        const lV = (null === (FV = this.queued) || void 0 === FV ? void 0 : FV.atMs) === iV.atMs ? this.queued : null;
        if (null !== lV && this.keepalive.isInFlight(hG)) return void this.manifest.setStill(iV.atMs, lV.sequence);
        const fV = null !== (kV = null === lV || void 0 === lV ? void 0 : lV.sequence) && void 0 !== kV ? kV : this.nextSequence,
          KV = this.uploader.peekTarget("still", fV, 0);
        if (void 0 !== KV)
          for (const yV of [iV.bytes, iV.small])
            if (null !== yV && this.sendBeacon(KV, yV)) return null === lV && this.takeSequence(), void this.manifest.setStill(iV.atMs, fV)
      }
      sendBeacon(VV, GV) {
        var FV, kV;
        const iV = null !== (FV = null === (kV = this.relay) || void 0 === kV ? void 0 : kV.beacon({
          method: "POST",
          url: VV.url,
          fields: VV.fields
        }, GV, hG, this.keepalive)) && void 0 !== FV ? FV : null;
        if (null !== iV) return iV;
        const {
          form: lV,
          byteLength: fV
        } = (0, zG.j)(VV, GV, hG);
        return this.keepalive.sendUploadBeacon(VV.url, lV, fV)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const VV = this.nextSequence++;
        return this.prefetchNext(), VV
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, hG, bG)
      }
    }
    var VF = FV(7307),
      GF = FV(42793),
      FF = FV(42802),
      kF = FV(42824),
      iF = FV(9694),
      lF = FV(9696);

    function fF(VV) {
      return 50 * Math.floor(VV / 50)
    }
    class KF {
      constructor() {
        this.writer = new iF.d((0, aV.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(VV, GV, FV) {
        null !== VV && (this.setActionBits(VV.getActionBits(), (0, aV.e)()), this.setPointerLocked(VV.isPointerLocked(), (0, aV.e)()), this.unsubscribers.push(VV.onKey(((VV, GV, kV, iV, lV, fV) => {
          const KV = (0, lF.d)(VV);
          lV || !FV ? this.writer.writeKey(fF(fV), KV, GV, kV, iV) : 0 !== KV && null === (0, lF.h)(VV) && this.writer.writeKey(fF(fV), 0, GV, kV, iV)
        })), VV.onActions(((VV, GV) => {
          this.setActionBits(VV, GV)
        })), VV.onPointerLock(((VV, GV) => {
          this.setPointerLocked(VV, GV)
        })))), this.unsubscribers.push((0, eG.db)((() => {
          const VV = (0, eG.i)();
          this.writer.writeFrame((0, aV.e)() - VV, VV), this.framesSinceFpsSample++, GV()
        })))
      }
      writeState(VV, GV) {
        this.writer.writeState((0, aV.e)(), {
          backingWidth: VV.canvas.width,
          backingHeight: VV.canvas.height,
          cssWidth: VV.cssWidth,
          cssHeight: VV.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: VV.renderer,
          pingMs: VV.pingMs,
          hidden: GV,
          qualityLevel: VV.qualityLevel
        })
      }
      writeEvent(VV) {
        this.writer.writeEvent((0, aV.e)(), VV)
      }
      sampleFps() {
        const VV = performance.now(),
          GV = VV - this.lastFpsSampleMs,
          FV = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = VV, this.framesSinceFpsSample = 0, 0 === FV || GV <= 0 ? null : 1e3 * FV / GV
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const VV = this.writer.chunkStartMs,
          GV = (0, aV.e)(),
          FV = this.writer.takeChunk(GV);
        return 0 !== this.actionBits && this.writer.writeActions(GV, this.actionBits), this.pointerLocked && this.writer.writeEvent(GV, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: FV,
          startMs: VV,
          endMs: GV
        }
      }
      stop() {
        for (const VV of this.unsubscribers) VV();
        this.unsubscribers = []
      }
      setPointerLocked(VV, GV) {
        VV !== this.pointerLocked && (this.pointerLocked = VV, this.writer.writeEvent(GV, VV ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(VV, GV) {
        VV !== this.actionBits && (this.actionBits = VV, this.writer.writeActions(fF(GV), VV))
      }
    }
    var yF = FV(42831);
    class IF {
      constructor(VV, GV) {
        var FV;
        this.recording = VV, this.telemetry = new KF, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const kV = GV.dryRun ? null : null !== (FV = VV.partJoiner) && void 0 !== FV ? FV : null,
          iV = null === kV ? null : (0, hV.h)(FG(kV)),
          fV = GV.dryRun ? new zG.e : new zG.f((0, mV.b)().segmentUploadUrl, {
            relay: iV
          }),
          KV = GV.dryRun ? function(VV) {
            var GV, FV, kV, iV;
            const fV = lV[VV],
              KV = xV("replayLowMemoryFps");
            return {
              ...fV,
              maxFps: null !== (GV = xV("replayMaxFps")) && void 0 !== GV ? GV : fV.maxFps,
              maxMacroblocks: null !== (FV = xV("replayMaxMacroblocks")) && void 0 !== FV ? FV : fV.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (kV = xV("replayCaptureBudgetMs")) && void 0 !== kV ? kV : fV.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (iV = xV("replayCaptureCostFloorMs")) && void 0 !== iV ? iV : fV.captureFrameCostFloorMs,
              softwareEncoderPlatforms: sV("replayEncoder", "software", "hardware", fV.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: sV("replayGrab", "videoFrame", "bitmap", fV.videoFrameGrabPlatforms),
              streamGrabEngines: NV(fV.streamGrabEngines),
              lowMemoryVideo: null === KV ? fV.lowMemoryVideo : {
                ...fV.lowMemoryVideo,
                maxFps: KV
              }
            }
          }(GV.platformType) : VV.videoConfig && (IV = VV.videoConfig, dV = GV.platformType, {
            ...lV[dV],
            ...IV
          });
        var IV, dV;
        const XV = (0, ZG.d)(KV);
        this.videoConfig = KV && (0, ZG.g)(KV), (0, rG.i)((0, ZG.k)(XV) ? "video" : "dom_only", VV), this.manifest = new uV(VV.recordingId, VV.uploadToken, !GV.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: VV.expiresAtMs - 6e4,
          onSend: VV => {
            var GV;
            null === (GV = this.journal) || void 0 === GV || GV.manifestSent(VV)
          },
          onListed: VV => {
            let {
              list: GV,
              value: FV
            } = VV;
            var kV, iV;
            if ("videoSegments" === GV) null === (kV = this.video.uploads) || void 0 === kV || kV.listed(FV.sequence, null !== (iV = FV.parts) && void 0 !== iV ? iV : null);
            else if ("telemetrySegments" === GV) {
              var lV;
              null === (lV = this.journal) || void 0 === lV || lV.telemetrySettled(FV.sequence)
            } else {
              var fV;
              null === (fV = this.journal) || void 0 === fV || fV.domSettled(FV.sequence)
            }
          }
        }), !GV.dryRun && kF.b.supported && (this.journal = new lG(new kF.b, VV, this.manifest.contents, (0, mV.b)())), this.debug = function() {
          const VV = {
            stoppedReason: null,
            videoUnavailableReason: null,
            uploadBacklogBytes: 0,
            uploadedBytesByKind: {},
            droppedSegments: 0,
            workerStats: [],
            qualityChanges: [],
            captureFrameCost: null,
            joiner: null
          };
          return window.sessionReplayDebug = VV, VV
        }(), this.uploader = new JG(fV, VV.uploadToken, {
          ...cG,
          maxBacklogBytes: NG[GV.platformType],
          wait: pG
        }, {
          onUploaded: (VV, GV) => {
            var FV;
            this.debug.uploadedBytesByKind[VV.kind] = (null !== (FV = this.debug.uploadedBytesByKind[VV.kind]) && void 0 !== FV ? FV : 0) + VV.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(VV.meta, GV, VV.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (VV, GV, FV) => {
            var kV;
            if (console.warn(`Session replay dropped a ${VV.kind} segment: ${GV}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === VV.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kV = this.video.uploads) || void 0 === kV || kV.dropped(VV.meta);
            else if ("still" === VV.meta.type) this.stills.dropped(VV.meta);
            else if ("telemetry" === VV.meta.type && null !== FV) {
              var iV;
              null === (iV = this.journal) || void 0 === iV || iV.telemetrySettled(FV)
            } else if ("dom" === VV.meta.type && null !== FV) {
              var lV;
              null === (lV = this.journal) || void 0 === lV || lV.domSettled(FV)
            }
          },
          onStopped: VV => {
            this.stop(`uploads refused: ${VV}`)
          }
        }), this.stills = new QG(this.uploader, this.manifest, iV), this.pageExit = new fG({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var VV, GV;
            null === (VV = this.dom) || void 0 === VV || VV.cut(), null === (GV = this.dom) || void 0 === GV || GV.cutAfterNextBatch()
          },
          postToWorker: VV => {
            this.video.postToWorker(VV)
          },
          writeEvent: VV => {
            this.telemetry.writeEvent(VV)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var VV;
            null === (VV = this.video.joiner) || void 0 === VV || VV.releaseAll()
          }
        }), this.video = new xG({
          recording: VV,
          videoConfig: this.videoConfig,
          joinerAccess: kV,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: GV.dryRun ? {
            logStats: !0 === PV.j.getItem("replayLogStats")
          } : nV,
          platformType: GV.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, XV);
        const MV = GV.dryRun ? function() {
          var VV;
          const GV = null !== (VV = (0, HV.f)() ? SV.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== VV ? VV : PV.j.getItem("replayPostHogHost");
          return "string" === typeof GV && GV.length > 0 ? {
            apiHost: GV,
            projectApiKey: "dry-run"
          } : null
        }() : VV.posthog;
        if (this.ownFpsMonitor = null === MV ? new yF.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, yV.i.subscribe("sessionReplayLowFps", (VV => {
            let {
              low: GV
            } = VV;
            this.isStopped || this.onLowFps(GV)
          })), yV.i.subscribe("sessionReplayStayProgress", (VV => {
            !this.isStopped && this.manifest.updateCurrentStay(VV) && this.manifest.sendSoon()
          })), yV.i.subscribe("sessionReplayGameQuit", (VV => {
            let {
              reasons: GV,
              gameName: FV
            } = VV;
            GV.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(FV) && this.pageExit.sendManifest()
          })), null !== GV.currentGame && (this.listStay(GV.currentGame), yV.i.wX("sessionReplayStayOpened", GV.currentGame.gameNameWithVariation)), this.start(VV.expiresAtMs), this.dom = null, null !== MV) {
          const FV = new AV(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: VV => this.isStopped || this.pageExit.isHiding || document.hidden && !VV
          }, this.journal, new TV.c, GV.dryRun ? null : new ZV(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = FV, (0, WG.b)({
            recording: VV,
            posthog: MV,
            videoStatus: this.video.videoStatus,
            dryRun: GV.dryRun,
            timelineJournal: this.journal,
            onDomBatch: VV => {
              FV.add(VV)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var VV, GV;
        return null !== (VV = null === (GV = this.videoConfig) || void 0 === GV ? void 0 : GV.manifestIntervalMs) && void 0 !== VV ? VV : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(VV) {
        const {
          lobbyName: GV,
          ...FV
        } = VV;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === GV ? FV : {
          ...FV,
          lobbyName: GV
        })
      }
      gameJoined(VV) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(VV), yV.i.wX("sessionReplayStayOpened", VV.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(VV, GV) {
        this.isStopped || (this.manifest.addCreatorGrant(VV, GV), this.manifest.send())
      }
      onLowFps(VV) {
        this.lowFpsOpen = VV, VV && this.manifest.flagCurrentGame("lowFps")
      }
      start(VV) {
        const GV = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var VV;
          this.flushTelemetry(), null === (VV = this.dom) || void 0 === VV || VV.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, VV - Date.now() - 6e4))), this.pageExit.listen(GV), this.telemetry.attach((0, FF.b)(), (() => {
          var VV;
          null === (VV = this.video.capture) || void 0 === VV || VV.onAfterRender()
        }), (0, fV.r)(this.recording));
        for (const FV of ["error", "unhandledrejection"]) window.addEventListener(FV, (VV => {
          (0, GF.d)(VV) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: GV
        });
        (0, ZG.f)((() => {
          this.video.onCellular()
        }), GV), null !== this.journal && (0, VF.d)(GV)
      }
      stop(VV) {
        var GV, FV;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${VV}`), this.debug.stoppedReason = VV, this.lifetime.abort();
          for (const VV of this.timers) clearTimeout(VV);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, WG.k)(), this.telemetry.stop(), this.flushTelemetry(), null === (GV = this.dom) || void 0 === GV || GV.cut(), null === (FV = this.dom) || void 0 === FV || FV.close(), this.video.endVideo(), this.manifest.send(), (0, rG.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var VV, GV;
        const FV = this.video.canvasWatch.check();
        if (null === FV) return;
        const {
          cssSize: kV
        } = this.video.canvasWatch, iV = (0, KV.d)();
        this.telemetry.writeState({
          canvas: null !== (VV = FV.backing) && void 0 !== VV ? VV : FV.canvas,
          cssWidth: kV.width,
          cssHeight: kV.height,
          renderer: FV.renderer,
          pingMs: iV,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= sG && this.flushTelemetry();
        const lV = this.telemetry.sampleFps(),
          fV = document.hidden ? null : lV;
        if (null === (GV = this.ownFpsMonitor) || void 0 === GV || GV.addSample(fV, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: fV,
            pingMs: iV
          }), null !== this.video.capture) {
          const {
            averageMs: VV,
            fps: GV,
            grabPath: FV
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: VV,
            budgetFps: GV,
            grabPath: FV
          }
        }
      }
      onSegmentUploaded(VV, GV, FV) {
        var kV;
        if ("video" === VV.type) null === (kV = this.video.uploads) || void 0 === kV || kV.landed(VV, GV);
        else if ("still" === VV.type) this.stills.landed(VV);
        else if ("dom" === VV.type) {
          var iV;
          null === (iV = this.journal) || void 0 === iV || iV.domLanded(GV, VV.chunk), this.manifest.addDomSegment({
            sequence: GV,
            ...VV.chunk
          })
        } else {
          var lV;
          null === (lV = this.journal) || void 0 === lV || lV.telemetryLanded(GV, FV, VV.startMs, VV.endMs), this.manifest.addTelemetrySegment(GV, VV.startMs, VV.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: VV,
          startMs: GV,
          endMs: FV
        } = this.telemetry.takeChunk(), kV = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: VV,
          meta: {
            type: "telemetry",
            startMs: GV,
            endMs: FV
          }
        });
        var iV;
        null !== kV && (null === (iV = this.journal) || void 0 === iV || iV.telemetryQueued(kV, VV, GV, FV));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39055: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => iV,
      l: () => KV,
      m: () => lV,
      n: () => fV
    });
    const kV = 4194304,
      iV = 16777216,
      lV = 25,
      fV = 4096,
      KV = 8192
  },
  39050: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => XV,
      d: () => lV,
      g: () => yV,
      k: () => iV,
      o: () => KV,
      s: () => fV,
      w: () => dV,
      y: () => IV
    });
    var kV = FV(39055);
    const iV = "/v1/part",
      lV = "/v1/finish",
      fV = "/v1/release",
      KV = "/v1/relay",
      yV = kV.e,
      IV = 6e4,
      dV = 15e3;

    function XV(VV) {
      return Math.ceil(VV / 16384 * 1e3)
    }
  },
  9694: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => cV,
      e: () => pV
    });
    var kV = FV(9696);
    const iV = 827609666,
      lV = 2,
      fV = 1,
      KV = 13,
      yV = 1,
      IV = 2,
      dV = 3,
      XV = 4,
      MV = 5,
      LV = 7,
      jV = 19,
      RV = 6,
      eV = 7,
      gV = 7,
      YV = 1,
      wV = 2,
      oV = 4,
      OV = 65535,
      tV = 10,
      qV = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      AV = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function TV(VV) {
      return Math.max(0, Math.min(OV, Math.round(VV)))
    }
    class cV {
      constructor(VV) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(VV)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - KV
      }
      writeFrame(VV, GV) {
        this.reserve(LV);
        const FV = this.view,
          kV = this.length;
        FV.setUint8(kV, yV), FV.setUint32(kV + 1, this.timeUnits(VV), !0), FV.setUint16(kV + 5, TV(100 * GV), !0), this.length += LV
      }
      writeState(VV, GV) {
        this.reserve(jV);
        const FV = this.view,
          kV = this.length;
        FV.setUint8(kV, IV), FV.setUint32(kV + 1, this.timeUnits(VV), !0), FV.setUint16(kV + 5, TV(GV.backingWidth), !0), FV.setUint16(kV + 7, TV(GV.backingHeight), !0), FV.setUint16(kV + 9, TV(GV.cssWidth), !0), FV.setUint16(kV + 11, TV(GV.cssHeight), !0), FV.setUint16(kV + 13, TV(100 * GV.devicePixelRatio), !0), FV.setUint8(kV + 15, qV.indexOf(GV.renderer)), FV.setUint16(kV + 16, null === GV.pingMs ? OV : TV(Math.min(GV.pingMs, OV - 1)), !0), FV.setUint8(kV + 18, (GV.hidden ? 1 : 0) | (7 & GV.qualityLevel) << 1), this.length += jV
      }
      writeEvent(VV, GV) {
        this.reserve(RV);
        const FV = this.length;
        this.view.setUint8(FV, dV), this.view.setUint32(FV + 1, this.timeUnits(VV), !0), this.view.setUint8(FV + 5, AV.indexOf(GV)), this.length += RV
      }
      writeActions(VV, GV) {
        this.reserve(eV);
        const FV = this.length;
        this.view.setUint8(FV, XV), this.view.setUint32(FV + 1, this.timeUnits(VV), !0), this.view.setUint16(FV + 5, GV, !0), this.length += eV
      }
      writeKey(VV, GV, FV, kV, iV) {
        this.reserve(gV);
        const lV = this.length;
        this.view.setUint8(lV, MV), this.view.setUint32(lV + 1, this.timeUnits(VV), !0), this.view.setUint8(lV + 5, GV), this.view.setUint8(lV + 6, (FV ? YV : 0) | (kV ? wV : 0) | (iV ? oV : 0)), this.length += gV
      }
      takeChunk(VV) {
        const GV = this.buffer.slice(0, this.length);
        return this.startChunk(VV), GV
      }
      startChunk(VV) {
        this.baseEpochMs = VV, this.view.setUint32(0, iV, !0), this.view.setUint8(4, lV), this.view.setFloat64(5, VV, !0), this.length = KV
      }
      timeUnits(VV) {
        return Math.max(0, Math.round((VV - this.baseEpochMs) * tV))
      }
      reserve(VV) {
        if (this.length + VV <= this.buffer.byteLength) return;
        const GV = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(GV).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = GV, this.view = new DataView(GV)
      }
    }

    function pV(VV) {
      const GV = new DataView(VV),
        FV = VV.byteLength < KV ? 0 : GV.getUint8(4);
      if (FV < fV || FV > lV || GV.getUint32(0, !0) !== iV) throw new Error(`Not a version ${fV}-${lV} replay telemetry chunk`);
      const TV = GV.getFloat64(5, !0),
        cV = {
          baseEpochMs: TV,
          inputRecorded: FV >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        pV = VV => TV + GV.getUint32(VV, !0) / tV;
      let aV = KV;
      for (; aV < VV.byteLength;) {
        const VV = GV.getUint8(aV);
        if (VV === yV) cV.frames.push({
          atMs: pV(aV + 1),
          cpuFrameMs: GV.getUint16(aV + 5, !0) / 100
        }), aV += LV;
        else if (VV === IV) {
          var BV;
          const VV = GV.getUint16(aV + 16, !0),
            FV = GV.getUint8(aV + 18);
          cV.states.push({
            atMs: pV(aV + 1),
            backingWidth: GV.getUint16(aV + 5, !0),
            backingHeight: GV.getUint16(aV + 7, !0),
            cssWidth: GV.getUint16(aV + 9, !0),
            cssHeight: GV.getUint16(aV + 11, !0),
            devicePixelRatio: GV.getUint16(aV + 13, !0) / 100,
            renderer: null !== (BV = qV[GV.getUint8(aV + 15)]) && void 0 !== BV ? BV : "unknown",
            pingMs: VV === OV ? null : VV,
            hidden: 1 === (1 & FV),
            qualityLevel: FV >> 1 & 7
          }), aV += jV
        } else if (VV === dV) {
          var mV;
          cV.events.push({
            atMs: pV(aV + 1),
            event: null !== (mV = AV[GV.getUint8(aV + 5)]) && void 0 !== mV ? mV : "none"
          }), aV += RV
        } else if (VV === XV && cV.inputRecorded) cV.actions.push({
          atMs: pV(aV + 1),
          bits: GV.getUint16(aV + 5, !0)
        }), aV += eV;
        else {
          if (VV !== MV || !cV.inputRecorded) throw new Error(`Unknown replay telemetry record type ${VV} at byte ${aV}`);
          {
            var DV;
            const VV = GV.getUint8(aV + 6);
            cV.keys.push({
              atMs: pV(aV + 1),
              code: null !== (DV = kV.b[GV.getUint8(aV + 5)]) && void 0 !== DV ? DV : kV.b[0],
              down: 0 !== (VV & YV),
              bound: 0 !== (VV & wV),
              inPlay: 0 !== (VV & oV)
            }), aV += gV
          }
        }
      }
      return cV
    }
  },
  42732: (VV, GV, FV) => {
    function kV() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function iV(VV) {
      return VV instanceof Uint8Array && (!kV() || !Buffer.isBuffer(VV))
    }

    function lV(VV) {
      return VV instanceof ArrayBuffer
    }

    function fV(VV) {
      return !!kV() && Buffer.isBuffer(VV)
    }
    var KV = FV(42735).b,
      yV = FV(42740).e,
      IV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    GV.b = function(VV) {
      if (!iV(VV) && !lV(VV) && !fV(VV)) throw new TypeError(IV);
      var GV = !1,
        FV = !1;
      iV(VV) ? GV = !0 : lV(VV) && (FV = !0, VV = new Uint8Array(VV));
      var kV, KV, dV, XV = new yV(VV),
        MV = XV.maxCompressedLength();
      if (GV ? (kV = new Uint8Array(MV), dV = XV.compressToBuffer(kV)) : FV ? (kV = new ArrayBuffer(MV), KV = new Uint8Array(kV), dV = XV.compressToBuffer(KV)) : (kV = Buffer.alloc(MV), dV = XV.compressToBuffer(kV)), !kV.slice) {
        var LV = new Uint8Array(Array.prototype.slice.call(kV, 0, dV));
        if (GV) return LV;
        if (FV) return LV.buffer;
        throw new Error("Not implemented")
      }
      return kV.slice(0, dV)
    }
  },
  42740: (VV, GV) => {
    var FV = new Array(15);

    function kV(VV, GV) {
      return 506832829 * VV >>> GV
    }

    function iV(VV, GV) {
      return VV[GV] + (VV[GV + 1] << 8) + (VV[GV + 2] << 16) + (VV[GV + 3] << 24)
    }

    function lV(VV, GV, FV) {
      return VV[GV] === VV[FV] && VV[GV + 1] === VV[FV + 1] && VV[GV + 2] === VV[FV + 2] && VV[GV + 3] === VV[FV + 3]
    }

    function fV(VV, GV, FV, kV, iV) {
      return FV <= 60 ? (kV[iV] = FV - 1 << 2, iV += 1) : FV < 256 ? (kV[iV] = 240, kV[iV + 1] = FV - 1, iV += 2) : (kV[iV] = 244, kV[iV + 1] = FV - 1 & 255, kV[iV + 2] = FV - 1 >>> 8, iV += 3),
        function(VV, GV, FV, kV, iV) {
          var lV;
          for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
        }(VV, GV, kV, iV, FV), iV + FV
    }

    function KV(VV, GV, FV, kV) {
      return kV < 12 && FV < 2048 ? (VV[GV] = 1 + (kV - 4 << 2) + (FV >>> 8 << 5), VV[GV + 1] = 255 & FV, GV + 2) : (VV[GV] = 2 + (kV - 1 << 2), VV[GV + 1] = 255 & FV, VV[GV + 2] = FV >>> 8, GV + 3)
    }

    function yV(VV, GV, FV, kV) {
      for (; kV >= 68;) GV = KV(VV, GV, FV, 64), kV -= 64;
      return kV > 64 && (GV = KV(VV, GV, FV, 60), kV -= 60), KV(VV, GV, FV, kV)
    }

    function IV(VV, GV, KV, IV, dV) {
      for (var XV = 1; 1 << XV <= KV && XV <= 14;) XV += 1;
      var MV = 32 - (XV -= 1);
      "undefined" === typeof FV[XV] && (FV[XV] = new Uint16Array(1 << XV));
      var LV, jV = FV[XV];
      for (LV = 0; LV < jV.length; LV++) jV[LV] = 0;
      var RV, eV, gV, YV, wV, oV, OV, tV, qV, AV, TV = GV + KV,
        cV = GV,
        pV = GV,
        aV = !0;
      if (KV >= 15)
        for (RV = TV - 15, gV = kV(iV(VV, GV += 1), MV); aV;) {
          oV = 32, YV = GV;
          do {
            if (eV = gV, OV = oV >>> 5, oV += 1, YV = (GV = YV) + OV, GV > RV) {
              aV = !1;
              break
            }
            gV = kV(iV(VV, YV), MV), wV = cV + jV[eV], jV[eV] = GV - cV
          } while (!lV(VV, GV, wV));
          if (!aV) break;
          dV = fV(VV, pV, GV - pV, IV, dV);
          do {
            for (tV = GV, qV = 4; GV + qV < TV && VV[GV + qV] === VV[wV + qV];) qV += 1;
            if (GV += qV, dV = yV(IV, dV, tV - wV, qV), pV = GV, GV >= RV) {
              aV = !1;
              break
            }
            jV[kV(iV(VV, GV - 1), MV)] = GV - 1 - cV, wV = cV + jV[AV = kV(iV(VV, GV), MV)], jV[AV] = GV - cV
          } while (lV(VV, GV, wV));
          if (!aV) break;
          gV = kV(iV(VV, GV += 1), MV)
        }
      return pV < TV && (dV = fV(VV, pV, TV - pV, IV, dV)), dV
    }

    function dV(VV) {
      this.array = VV
    }
    dV.prototype.maxCompressedLength = function() {
      var VV = this.array.length;
      return 32 + VV + Math.floor(VV / 6)
    }, dV.prototype.compressToBuffer = function(VV) {
      var GV, FV = this.array,
        kV = FV.length,
        iV = 0,
        lV = 0;
      for (lV = function(VV, GV, FV) {
          do {
            GV[FV] = 127 & VV, (VV >>>= 7) > 0 && (GV[FV] += 128), FV += 1
          } while (VV > 0);
          return FV
        }(kV, VV, lV); iV < kV;) lV = IV(FV, iV, GV = Math.min(kV - iV, 65536), VV, lV), iV += GV;
      return lV
    }, GV.e = dV
  },
  42735: (VV, GV) => {
    var FV = [0, 255, 65535, 16777215, 4294967295];

    function kV(VV, GV, FV, kV, iV) {
      var lV;
      for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
    }

    function iV(VV, GV, FV, kV) {
      var iV;
      for (iV = 0; iV < kV; iV++) VV[GV + iV] = VV[GV - FV + iV]
    }

    function lV(VV) {
      this.array = VV, this.pos = 0
    }
    lV.prototype.readUncompressedLength = function() {
      for (var VV, GV, FV = 0, kV = 0; kV < 32 && this.pos < this.array.length;) {
        if (VV = this.array[this.pos], this.pos += 1, (GV = 127 & VV) << kV >>> kV !== GV) return -1;
        if (FV |= GV << kV, VV < 128) return FV;
        kV += 7
      }
      return -1
    }, lV.prototype.uncompressToBuffer = function(VV) {
      for (var GV, lV, fV, KV, yV = this.array, IV = yV.length, dV = this.pos, XV = 0; dV < yV.length;)
        if (GV = yV[dV], dV += 1, 0 === (3 & GV)) {
          if ((lV = 1 + (GV >>> 2)) > 60) {
            if (dV + 3 >= IV) return !1;
            fV = lV - 60, lV = 1 + ((lV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24)) & FV[fV]), dV += fV
          }
          if (dV + lV > IV) return !1;
          kV(yV, dV, VV, XV, lV), dV += lV, XV += lV
        } else {
          switch (3 & GV) {
            case 1:
              lV = 4 + (GV >>> 2 & 7), KV = yV[dV] + (GV >>> 5 << 8), dV += 1;
              break;
            case 2:
              if (dV + 1 >= IV) return !1;
              lV = 1 + (GV >>> 2), KV = yV[dV] + (yV[dV + 1] << 8), dV += 2;
              break;
            case 3:
              if (dV + 3 >= IV) return !1;
              lV = 1 + (GV >>> 2), KV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24), dV += 4
          }
          if (0 === KV || KV > XV) return !1;
          iV(VV, XV, KV, lV), XV += lV
        } return !0
    }, GV.b = lV
  },
  41449: VV => {
    VV.exports = function(VV, GV, FV, kV) {
      var iV = self || window;
      try {
        try {
          var lV;
          try {
            lV = new iV.Blob([VV])
          } catch (IV) {
            (lV = new(iV.BlobBuilder || iV.WebKitBlobBuilder || iV.MozBlobBuilder || iV.MSBlobBuilder)).append(VV), lV = lV.getBlob()
          }
          var fV = iV.URL || iV.webkitURL,
            KV = fV.createObjectURL(lV),
            yV = new iV[GV](KV, FV);
          return fV.revokeObjectURL(KV), yV
        } catch (IV) {
          return new iV[GV]("data:application/javascript,".concat(encodeURIComponent(VV)), FV)
        }
      } catch (IV) {
        if (!kV) throw Error("Inline worker is not supported");
        return new iV[GV](kV, FV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);