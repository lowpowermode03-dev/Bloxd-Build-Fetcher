export const id = 72;
export const ids = [72];
export const modules = {
  42746: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      SessionReplayRecorder: () => Ge
    });
    const AI = {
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
      XI = {
        ...AI,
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
      aI = {
        desktop: AI,
        mobile: {
          ...XI,
          maxFps: 5
        },
        tablet: XI
      };
    var KI = eI(5584),
      SI = eI(1719),
      fI = eI(29),
      GI = eI(38986);
    const uI = [2, 4, 9, 3],
      yI = KI.f,
      TI = [yI.MouseInteraction, yI.MouseMove, yI.TouchMove],
      HI = [yI.MouseMove, yI.MouseInteraction, yI.Scroll, yI.ViewportResize, yI.Input, yI.TouchMove, yI.MediaInteraction, yI.Drag],
      vI = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function cI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return !1;
      const LI = II.timestamp;
      return "number" === typeof LI && LI > 0 && LI <= 864e13
    }

    function JI(II) {
      var LI;
      return II.type === KI.b.IncrementalSnapshot ? null === (LI = II.data) || void 0 === LI ? void 0 : LI.source : void 0
    }
    class BI {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(II) {
        this.eventCount++;
        const LI = JI(II);
        this.timestamps.push(II.timestamp), this.active.push(function(II) {
          var LI;
          return HI.includes(JI(II)) || II.type === KI.b.Custom && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.tag) === KI.s.active
        }(II));
        const eI = function(II) {
          var LI;
          const eI = II.data;
          if (II.type === KI.b.Custom && "$json_ld" === (null === eI || void 0 === eI ? void 0 : eI.tag)) return;
          const AI = "string" === typeof(null === eI || void 0 === eI ? void 0 : eI.href) ? eI.href.trim() : void 0,
            XI = "string" === typeof(null === eI || void 0 === eI || null === (LI = eI.payload) || void 0 === LI ? void 0 : LI.href) ? eI.payload.href.trim() : void 0;
          return AI || XI || void 0
        }(II);
        eI && this.addUrl(eI), LI === yI.MouseInteraction && uI.includes(II.data.type) && this.clickCount++, LI === yI.Input && this.keypressCount++, TI.includes(LI) && this.mouseActivityCount++;
        const AI = II.data;
        if (II.type === KI.b.Plugin && "rrweb/console@1" === (null === AI || void 0 === AI ? void 0 : AI.plugin)) {
          var XI;
          const II = vI.get(null === (XI = AI.payload) || void 0 === XI ? void 0 : XI.level);
          "warn" === II ? this.consoleWarnCount++ : "error" === II ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(II) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: II,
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
      addUrl(II) {
        const LI = II.slice(0, GI.l);
        this.firstUrl ??= LI, this.urls.size < GI.k && !this.urls.has(LI) && this.urlsLength + LI.length <= GI.j && (this.urls.add(LI), this.urlsLength += LI.length)
      }
      activeMs() {
        var II;
        const LI = this.timestamps.map(((II, LI) => LI)).sort(((II, LI) => this.timestamps[II] - this.timestamps[LI]));
        let eI = 0,
          AI = null,
          XI = 0;
        for (const KI of LI) {
          const II = this.timestamps[KI],
            LI = this.active[KI],
            SI = !AI || LI && !AI.isActive || AI.isActive && XI + 5e3 < II;
          var aI;
          if (XI = LI ? II : XI, SI) null !== (aI = AI) && void 0 !== aI && aI.isActive && (eI += Math.max(1, AI.end - AI.start)), AI = {
            start: II,
            end: II,
            isActive: LI
          };
          else AI.end = II
        }
        return null !== (II = AI) && void 0 !== II && II.isActive && (eI += Math.max(1, AI.end - AI.start)), Math.floor(eI)
      }
    }
    const hI = GI.g / 3;
    class pI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = II, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new BI, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(II) {
        const LI = II.events.filter(cI),
          eI = LI.map((LI => JSON.stringify([II.windowId, LI]) + "\n"));
        if (0 === eI.length) return [];
        const AI = [],
          XI = eI.reduce(((II, LI) => II + LI.length), 0);
        !this.isEmpty && this.chars + XI > this.chunkChars && AI.push(this.finish());
        let aI = !1;
        return LI.forEach(((II, LI) => {
          const XI = eI[LI];
          !this.isEmpty && this.chars + XI.length > this.chunkChars && (AI.push(this.finish()), aI = !1), aI || (this.counter.addMessage(), aI = !0), this.counter.addEvent(II), this.lines.push(XI), this.chars += XI.length, this.startMs = Math.min(this.startMs, II.timestamp), this.endMs = Math.max(this.endMs, II.timestamp), this.holdsSnapshot ||= II.type === KI.b.FullSnapshot || II.type === KI.b.Meta
        })), AI.filter((II => null !== II))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: II,
          endMs: LI,
          counter: eI,
          holdsSnapshot: AI,
          chunkIndex: XI,
          tailedChars: aI
        } = this, KI = {
          text: this.lines.join(""),
          startMs: II,
          endMs: LI,
          counter: eI,
          holdsSnapshot: AI,
          chunkIndex: XI,
          tailedChars: aI
        };
        return this.reset(), KI
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > hI) return null;
        const II = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, II
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new BI, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function zI(II) {
      let {
        text: LI
      } = II;
      return LI.length <= hI
    }

    function dI(II) {
      const {
        text: LI,
        startMs: eI,
        endMs: AI,
        counter: XI,
        chunkIndex: aI,
        tailedChars: KI
      } = II;
      return KI !== LI.length && zI(II) ? {
        chunkIndex: aI,
        fromChar: KI,
        text: LI.slice(KI),
        startMs: eI,
        endMs: AI,
        summary: XI.finish(0)
      } : null
    }

    function CI(II, LI) {
      let {
        startMs: eI,
        endMs: AI,
        counter: XI,
        holdsSnapshot: aI
      } = II, {
        bytes: KI,
        inflatedBytes: SI
      } = LI;
      return KI.byteLength > GI.d || SI > GI.g ? (console.warn(`Session replay: dropped a ${SI}-byte page recording chunk, over the size limits`), null) : {
        bytes: KI,
        startMs: eI,
        endMs: AI,
        summary: XI.finish(SI),
        holdsSnapshot: aI
      }
    }
    var wI = eI(42750);
    class mI {
      constructor(II, LI, eI, AI, XI) {
        this.uploader = II, this.timing = LI, this.journal = eI, this.packer = AI, this.exit = XI, this.writer = new pI, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(II) {
        this.pack(this.writer.add(II)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const LI = this.journal;
        null === LI || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const II = this.writer.takeTail();
          null !== II && LI.domTail(II)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const II = this.writer.finish();
        this.pack(null === II ? [] : [II])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const II = this.packing[this.packing.length - 1];
        return void 0 !== II ? new Promise((LI => {
          const eI = II.onQueued;
          II.onQueued = () => {
            null === eI || void 0 === eI || eI(), LI()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(II) {
        const LI = II.filter((II => {
            const LI = function(II) {
              let {
                text: LI
              } = II;
              return LI.length <= GI.g || (console.warn(`Session replay: dropped a page recording chunk of ${LI.length} characters, over the size limits`), !1)
            }(II);
            var eI;
            LI || (null === (eI = this.journal) || void 0 === eI || eI.domTailDropped(II.chunkIndex));
            return LI
          })),
          eI = this.journalWorks() && LI.every((II => zI(II))) && this.packing.every((II => II.journalled));
        if (this.timing.packsNow(eI)) {
          for (const II of LI) this.packing.push({
            text: II,
            packed: null,
            journalled: this.tailHolds(II)
          });
          for (const II of [...this.packing]) this.packHere(II);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const AI of LI) {
          const II = null === this.journal ? null : dI(AI);
          null !== II && this.journal.domTail(II);
          const LI = {
            text: AI,
            packed: null,
            journalled: this.tailHolds(AI)
          };
          this.packing.push(LI), this.packer.pack(AI.text).then((II => {
            LI.packed = II, this.queuePacked()
          }), (() => {
            this.packHere(LI), this.queuePacked()
          }))
        }
      }
      packHere(II) {
        const LI = this.packing.indexOf(II);
        if (!(LI < 0)) try {
          II.packed ??= (0, wI.e)(II.text.text)
        } catch (XI) {
          var eI, AI;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", XI), this.packing.splice(LI, 1), null === (eI = this.journal) || void 0 === eI || eI.domTailDropped(II.text.chunkIndex), null === (AI = II.onQueued) || void 0 === AI || AI.call(II)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(II) {
        return this.journalWorks() && zI(II)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: II,
            packed: LI,
            onQueued: eI
          } = this.packing.shift();
          this.enqueue(II.chunkIndex, CI(II, LI)), null === eI || void 0 === eI || eI()
        }
      }
      enqueue(II, LI) {
        var eI, AI;
        if (null === LI) return void(null === (AI = this.journal) || void 0 === AI || AI.domTailDropped(II));
        const {
          startMs: XI,
          endMs: aI,
          summary: KI,
          holdsSnapshot: SI
        } = LI, fI = LI.bytes.buffer, GI = {
          startMs: XI,
          endMs: aI,
          byteLength: fI.byteLength,
          summary: KI
        }, uI = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: fI,
          meta: {
            type: "dom",
            chunk: GI
          },
          dropLast: SI
        };
        if (null !== (eI = this.exit) && void 0 !== eI && eI.takes(fI.byteLength)) return void this.exit.send(uI, II);
        const yI = this.uploader.enqueue(uI);
        var TI, HI;
        null === yI ? null === (TI = this.journal) || void 0 === TI || TI.domTailDropped(II) : null === (HI = this.journal) || void 0 === HI || HI.domQueued(yI, fI, GI, II)
      }
    }
    var UI = eI(42772),
      sI = eI(42783),
      WI = eI(6043),
      FI = eI(42774),
      lI = eI(9437),
      nI = eI(42778),
      DI = eI(42796),
      OI = eI(42802),
      MI = eI(42805);

    function NI() {
      return (0, nI.c)().manifestUrl
    }
    const ZI = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class jI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = LI, this.sendEnabled = eI, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...ZI,
          ...AI
        };
        const XI = Math.round((0, FI.c)());
        this.manifest = {
          recordingId: II,
          startedAtMs: XI,
          endedAtMs: XI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(II, LI, eI) {
        const AI = {
            sequence: II,
            ...LI,
            startMs: Math.round(LI.startMs),
            endMs: Math.round(LI.endMs),
            ...null === eI ? {} : {
              parts: eI
            }
          },
          XI = this.manifest.videoSegments.findIndex((LI => LI.sequence === II)); - 1 === XI ? this.manifest.videoSegments.push(AI) : this.manifest.videoSegments[XI] = AI, this.sendSoon()
      }
      setStill(II, LI) {
        var eI, AI;
        II > (null !== (eI = null === (AI = this.manifest.still) || void 0 === AI ? void 0 : AI.atMs) && void 0 !== eI ? eI : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(II),
          sequence: LI
        }, this.sendSoon())
      }
      addTelemetrySegment(II, LI, eI) {
        this.manifest.telemetrySegments.push({
          sequence: II,
          startMs: Math.round(LI),
          endMs: Math.round(eI)
        }), this.sendSoon()
      }
      addDomSegment(II) {
        this.pendingDom.add(II), this.sendSoon(2e3)
      }
      addCreatorGrant(II, LI) {
        this.creatorGrants.set(II, LI)
      }
      gameJoined(II) {
        this.gameLeft(), this.manifest.games.push({
          ...II,
          joinedAtMs: Math.round((0, FI.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(II) {
        const LI = this.manifest.games.at(-1);
        return !(!LI || (null === II ? null !== LI.leftAtMs : LI.gameNameWithVariation !== II)) && (LI.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(II) {
        const LI = this.manifest.games.at(-1);
        LI && null === LI.leftAtMs && (LI[II] = !0)
      }
      updateCurrentStay(II) {
        var LI, eI, AI;
        const XI = this.manifest.games.at(-1);
        if (!XI || null !== XI.leftAtMs) return !1;
        const aI = (0, lI.s)(XI.furthestStep, II.furthestStep),
          KI = Math.max(null !== (LI = XI.unboundKeyPresses) && void 0 !== LI ? LI : 0, null !== (eI = II.unboundKeyPresses) && void 0 !== eI ? eI : 0);
        return (aI !== XI.furthestStep || KI !== (null !== (AI = XI.unboundKeyPresses) && void 0 !== AI ? AI : 0)) && (void 0 !== aI && (XI.furthestStep = aI), KI > 0 && (XI.unboundKeyPresses = KI), !0)
      }
      gameLeft() {
        const II = this.manifest.games.at(-1);
        II && null === II.leftAtMs && (II.leftAtMs = Math.round((0, FI.c)()))
      }
      sendSoon() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(II, (() => []))
      }
      sendShortly(II) {
        this.schedule(1e3, II)
      }
      send() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var LI;
        if (this.sending) return void(this.queuedSend = QI(null !== (LI = this.queuedSend) && void 0 !== LI ? LI : [], II));
        const eI = this.prepareSend(II);
        null !== eI && (this.sending = !0, this.postInTurn(eI).then((II => {
          this.sending = !1, this.retries = "retryLater" === II ? this.retries + 1 : 0;
          const LI = this.queuedSend;
          null !== LI ? (this.queuedSend = null, this.send(LI)) : "retryLater" === II && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: eI
          }
          of null !== (LI = this.prepareSend(II)) && void 0 !== LI ? LI : []) {
          var LI;
          DI.g.sendBeacon(NI(), JSON.stringify(eI)) || (0, OI.c)(NI(), eI)
        }
      }
      async postInTurn(II) {
        for (const {
            request: LI,
            items: eI
          }
          of II) {
          const II = await (0, OI.c)(NI(), LI);
          if ("retryLater" === II) return II;
          for (const LI of eI) LI.ack("uploaded" === II);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(II, LI) {
        const eI = Date.now() + II;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= eI) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const AI = setTimeout((() => {
          this.send(LI())
        }), II);
        this.sendTimer = {
          timer: AI,
          dueMs: eI
        }
      }
      prepareSend(II) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, FI.c)());
        const LI = this.pendingItems(II);
        return this.options.onSend({
          ...this.manifest,
          games: LI.flatMap((II => "games" === II.list ? [II.value] : []))
        }), (0, MI.b)(this.requestBase(this.manifest.endedAtMs), LI)
      }
      requestBase(II) {
        const {
          recordingId: LI,
          startedAtMs: eI,
          still: AI
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: LI,
            startedAtMs: eI,
            endedAtMs: II,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === AI ? {} : {
              still: AI
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(II) {
        const LI = [];
        for (const AI of this.creatorGrants.values()) this.ackedGrants.has(AI) || LI.push({
          list: "creatorGrants",
          value: AI,
          ack: () => {
            this.ackedGrants.add(AI)
          }
        });
        for (const AI of this.manifest.games) {
          const II = JSON.stringify(AI);
          this.ackedGames.get(AI) !== II && LI.push({
            list: "games",
            value: {
              ...AI
            },
            ack: () => {
              this.ackedGames.set(AI, II)
            }
          })
        }
        for (const AI of this.manifest.videoSegments) this.ackedVideo.get(AI.sequence) !== AI && LI.push({
          list: "videoSegments",
          value: AI,
          ack: II => {
            this.ackedVideo.set(AI.sequence, AI), II && this.options.onListed({
              list: "videoSegments",
              value: AI
            })
          }
        });
        const eI = new Set;
        for (const AI of this.manifest.telemetrySegments) eI.add(AI.sequence), this.ackedTelemetry.has(AI) || LI.push({
          list: "telemetrySegments",
          value: AI,
          ack: II => {
            this.ackedTelemetry.add(AI), II && this.options.onListed({
              list: "telemetrySegments",
              value: AI
            })
          }
        });
        for (const AI of this.pendingDom) LI.push({
          list: "domSegments",
          value: AI,
          ack: II => {
            this.pendingDom.delete(AI), II && this.options.onListed({
              list: "domSegments",
              value: AI
            })
          }
        });
        for (const AI of QI([], II)) eI.has(AI.sequence) || LI.push({
          list: "telemetrySegments",
          value: AI,
          ack: () => {}
        });
        return LI
      }
    }

    function QI(II, LI) {
      const eI = [...II];
      for (const AI of LI) eI.some((II => II.sequence === AI.sequence)) || eI.push({
        sequence: AI.sequence,
        startMs: Math.round(AI.startMs),
        endMs: Math.round(AI.endMs)
      });
      return eI
    }
    class iI {
      constructor(II, LI, eI, AI) {
        this.manifest = II, this.uploader = LI, this.journal = eI, this.leaving = AI
      }
      takes(II) {
        return this.leaving() && II <= sI.b
      }
      send(II, LI) {
        var eI;
        const AI = this.uploader.takeSequence("dom"),
          {
            chunk: XI
          } = II.meta;
        null === (eI = this.journal) || void 0 === eI || eI.domQueued(AI, II.bytes, XI, LI);
        const aI = this.manifest.requestBase(Math.max(Math.round((0, FI.c)()), XI.endMs)),
          KI = {
            ...aI,
            manifest: {
              ...aI.manifest,
              domSegments: [{
                sequence: AI,
                ...XI
              }]
            },
            domChunks: [(0, WI.h)(new Uint8Array(II.bytes))]
          };
        (0, OI.c)(NI(), KI).then((LI => {
          var eI;
          "uploaded" === LI ? null === (eI = this.journal) || void 0 === eI || eI.domSettled(AI) : this.uploader.enqueue({
            ...II,
            sequence: AI
          })
        }))
      }
    }
    var VI = eI(5726),
      EI = eI(121),
      xI = eI(131),
      YI = eI(42),
      rI = eI(7111);
    const RI = {
      logStats: !1
    };

    function qI(II) {
      const LI = YI.g.getItem(II);
      return "number" === typeof LI && Number.isFinite(LI) ? LI : null
    }

    function tI(II, LI, eI, AI) {
      const XI = YI.g.getItem(II);
      return XI === LI ? [(0, EI.getOperatingSystem)()] : XI === eI ? [] : AI
    }

    function gI(II) {
      const LI = YI.g.getItem("replayGrab");
      return "stream" === LI ? [(0, VI.d)()] : "videoFrame" === LI || "bitmap" === LI ? [] : II
    }
    var PI = eI(38984),
      bI = eI(1464),
      kI = eI(42807),
      oI = eI(42813);

    function IL(II) {
      return `replayJoiner/${II}`
    }
    class LL {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI.g;
        this.baseUrl = II, this.keepalive = LI
      }
      postPart(II, LI) {
        const eI = (0, kI.c)(II, LI),
          AI = PI.s + (0, PI.x)(eI.size);
        return this.post(PI.j, eI, eI.size, AI, II.sequence)
      }
      finish(II) {
        const LI = JSON.stringify(II);
        return this.post(PI.d, LI, (0, DI.j)(LI), 2 * PI.s, II.sequence)
      }
      release(II) {
        return !this.keepalive.isInFlight(IL(II.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${PI.o}`, JSON.stringify(II))
      }
      async post(II, LI, eI, AI, XI) {
        const aI = `${this.baseUrl}${II}`,
          KI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: LI,
            signal: (0, bI.t)(AI)
          },
          SI = eI <= DI.c ? await this.keepalive.fetch(aI, KI, eI, IL(XI)) : await fetch(aI, KI);
        if (!SI.ok) throw new oI.b(`Part joiner ${II} failed with ${SI.status}`, SI.status);
        return await SI.json()
      }
    }

    function eL(II) {
      return {
        releaseUrl: `${II.url}${PI.o}`,
        token: II.token,
        relay: {
          url: `${II.url}${PI.m}`,
          maxBytes: PI.h
        }
      }
    }
    var AL = eI(7120);

    function XL(II) {
      return {
        ...II,
        videoSegments: [],
        telemetrySegments: [],
        games: II.games.map((II => ({
          ...II
        })))
      }
    }
    class aL {
      constructor(II, LI, eI, AI) {
        var XI;
        this.journal = II, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: LI.recordingId,
          uploadToken: LI.uploadToken,
          expiresAtMs: LI.expiresAtMs,
          nextVideoSequence: 0,
          manifest: XL(eI),
          endpoints: AI,
          lateUploadUntilMs: LI.expiresAtMs + sI.f,
          ...void 0 === LI.partJoiner ? {} : {
            partJoiner: eL(LI.partJoiner)
          }
        }, null === (XI = navigator.locks) || void 0 === XI || XI.request((0, AL.u)(LI.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(II) {
        this.record.manifest = XL(II), this.putRecording()
      }
      videoQueued(II, LI) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, LI + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), II, LI)
      }
      videoPartLanded(II, LI, eI) {
        this.landedVideo.set(II, {
          segmentId: II,
          ...LI
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: II,
          ...LI
        }, eI)
      }
      telemetryQueued(II, LI, eI, AI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: eI,
          endMs: AI,
          bytes: LI
        })
      }
      videoUploaded(II) {
        this.journal.removeVideoChunks(this.record.recordingId, II)
      }
      videoSettled(II) {
        this.landedVideo.delete(II), this.journal.removeVideo(this.record.recordingId, II)
      }
      telemetryLanded(II, LI, eI, AI) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: II,
          startMs: eI,
          endMs: AI,
          bytes: LI,
          landed: !0
        })
      }
      telemetrySettled(II) {
        this.journal.removeTelemetry(this.record.recordingId, II)
      }
      domQueued(II, LI, eI, AI) {
        var XI;
        this.record.nextDomSequence = Math.max(null !== (XI = this.record.nextDomSequence) && void 0 !== XI ? XI : 0, II + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: eI,
          bytes: LI
        }, AI)
      }
      domTail(II) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...II
        })
      }
      domTailDropped(II) {
        this.journal.removeDomTail(this.record.recordingId, II)
      }
      domLanded(II, LI) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: II,
          chunk: LI,
          bytes: null
        })
      }
      domSettled(II) {
        this.journal.removeDom(this.record.recordingId, II)
      }
      timelineQueued(II) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: II.uuid,
          event: II
        })
      }
      timelineSettled(II) {
        this.journal.removeTimeline(this.record.recordingId, II)
      }
      setMarker() {
        YI.g.setItem(AL.m, !0)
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
    class KL {
      constructor(II) {
        this.deps = II, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(II) {
        document.addEventListener("visibilitychange", (() => {
          const II = document.hidden;
          this.deps.writeEvent(II ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: II
          }), II ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: II
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: II
        }), window.addEventListener("pagehide", (II => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), II.persisted || this.deps.releaseJoined()
        }), {
          signal: II
        })
      }
      flushTelemetryOnExit() {
        const II = performance.now();
        II - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = II)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((II => {
          let {
            sequence: LI,
            meta: eI
          } = II;
          return "telemetry" === eI.type ? [{
            sequence: LI,
            startMs: eI.startMs,
            endMs: eI.endMs
          }] : []
        }))
      }
    }
    var SL = eI(41428),
      fL = eI.n(SL);

    function GL() {
      return fL()('/*! For license information please see sessionReplayVideo.worker.7f868dce.worker.js.LICENSE.txt */\n(()=>{var II={17:()=>{}},LI={};function eI(AI){var XI=LI[AI];if(void 0!==XI)return XI.exports;var aI=LI[AI]={exports:{}};return II[AI](aI,aI.exports,eI),aI.exports}(()=>{var II,LI=Object.getPrototypeOf?II=>Object.getPrototypeOf(II):II=>II.__proto__;eI.t=function(AI,XI){if(1&XI&&(AI=this(AI)),8&XI)return AI;if("object"===typeof AI&&AI){if(4&XI&&AI.__esModule)return AI;if(16&XI&&"function"===typeof AI.then)return AI}var aI=Object.create(null);eI.r(aI);var KI={};II=II||[null,LI({}),LI([]),LI(LI)];for(var SI=2&XI&&AI;"object"==typeof SI&&!~II.indexOf(SI);SI=LI(SI))Object.getOwnPropertyNames(SI).forEach((II=>KI[II]=()=>AI[II]));return KI.default=()=>AI,eI.d(aI,KI),aI}})(),eI.d=(II,LI)=>{for(var AI in LI)eI.o(LI,AI)&&!eI.o(II,AI)&&Object.defineProperty(II,AI,{enumerable:!0,get:LI[AI]})},eI.o=(II,LI)=>Object.prototype.hasOwnProperty.call(II,LI),eI.r=II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(II,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(II,"__esModule",{value:!0})};let AI=Date.now()-performance.now();function XI(){const II=performance.now(),LI=Date.now();return Math.abs(LI-(II+AI))>20&&(AI=LI-II),II+AI}class aI{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(II){const LI=XI()-II;(LI<this.offsetMs||LI-this.offsetMs>1e3)&&(this.offsetMs=LI)}recordingMs(II){return II/1e3+this.offsetMs}}const KI=[66,88,70,80];function SI(II){return 8+II}function fI(II){const LI=new Uint8Array(function(II){return II.reduce(((II,LI)=>II+SI(LI.bytes.byteLength)),9)}(II)),eI=new DataView(LI.buffer);LI.set(KI,0),eI.setUint8(4,1),eI.setUint32(5,II.length,!0);let AI=9,XI=9+8*II.length;for(const aI of II)eI.setUint32(AI,Math.max(0,Math.round(aI.offsetMs)),!0),eI.setUint32(AI+4,aI.bytes.byteLength,!0),LI.set(new Uint8Array(aI.bytes),XI),AI+=8,XI+=aI.bytes.byteLength;return LI.buffer}const GI=[...[.7,.6,.5,.42,.35].map((II=>({width:640,quality:II}))),{width:480,quality:.35},{width:360,quality:.35}],uI=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function yI(){return new TI(GI,28e3)}class TI{constructor(II,LI){this.steps=II,this.targetBytes=LI,this.index=0}get step(){return this.steps[this.index]}record(II){II>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):II<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class HI{constructor(II){this.post=II,this.full=yI(),this.small=new TI(uI,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(II,LI){if(this.due(II.timestamp))try{this.start(vI(II,II.displayWidth,II.displayHeight,this.full.step.width),null,LI)}catch(eI){this.fail(eI)}}offerEncoded(II,LI,eI,AI){if(this.due(eI))try{this.start(II,LI.slice(0),AI)}catch(XI){this.fail(XI)}}due(II){return!(this.failed||this.encoding||II-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=II,!0)}start(II,LI,eI){const AI=vI(II,II.width,II.height,this.small.step.width);this.encoding=!0,this.encode(II,LI,AI,eI).finally((()=>{this.encoding=!1}))}async encode(II,LI,eI,AI){try{const[XI,aI]=await Promise.all([null!==LI&&void 0!==LI?LI:this.encodeFull(II),eI.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(aI.size);const KI=aI.size<=8192?await aI.arrayBuffer():null;this.post({type:"still",bytes:XI,small:KI,atMs:AI},null===KI?[XI]:[XI,KI])}catch(XI){this.fail(XI)}}async encodeFull(II){const LI=await II.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(LI.size),LI.arrayBuffer()}fail(II){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",II)}}function vI(II,LI,eI,AI){const XI=Math.min(AI,LI),aI=Math.max(1,Math.round(eI*XI/LI)),KI=new OffscreenCanvas(XI,aI),SI=KI.getContext("2d");if(null===SI)throw new Error("no 2D context");return SI.drawImage(II,0,0,XI,aI),KI}class cI{constructor(II,LI){this.plan=II,this.post=LI,this.ladder=yI(),this.clock=new aI,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new HI(LI)}handleFrame(II,LI,eI){if(this.clock.noteArrival(LI/1e3),this.stopped||this.encoding||this.hidden)return void II.close();const AI=this.clock.recordingMs(LI),XI=this.pack,aI=null===XI||this.endsPack(XI,AI)?this.ladder.step.width:XI.maxWidth;let KI;try{if(KI=vI(II,II.width,II.height,aI),function(II){const LI=vI(II,II.width,II.height,16),eI=LI.getContext("2d");if(null===eI)return!1;const{data:AI}=eI.getImageData(0,0,LI.width,LI.height);for(let XI=0;XI<AI.length;XI+=4)if(0!==AI[XI]||0!==AI[XI+1]||0!==AI[XI+2])return!1;return!0}(KI))return void(null!==XI&&this.endsPack(XI,AI)&&this.flush())}catch(SI){return void this.fail(SI)}finally{II.close()}this.encoding=!0,this.encode(KI,{atMs:AI,timestampUs:LI,maxWidth:aI,generation:this.generation},eI).finally((()=>{this.encoding=!1}))}setHidden(II){this.hidden=II,II&&this.flush()}flush(){this.generation++;const II=this.pack;if(this.pack=null,null===II||0===II.frames.length)return;const LI=this.nextJournalId++,eI=fI(II.frames);this.post({type:"videoSegmentOpened",journalId:LI}),this.post({type:"videoPart",journalId:LI,index:0,bytes:eI,meta:{startMs:II.startMs,endMs:II.lastMs+II.frameMs,width:II.width,height:II.height,codec:"jpeg"},completeUntilUs:II.lastUs,completeUntilIndex:null},[eI]),this.post({type:"videoSegmentClosed",journalId:LI,parts:1})}endsPack(II,LI){return LI-II.startMs>=this.plan.segmentDurationMs||II.frames.length>=this.plan.maxFrames}async encode(II,LI,eI){try{const AI=await II.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});LI.maxWidth===this.ladder.step.width&&this.ladder.record(AI.size);const XI=await AI.arrayBuffer();if(this.stopped)return;null===eI||this.hidden||LI.generation!==this.generation?null===eI&&null!==this.pack&&this.endsPack(this.pack,LI.atMs)&&this.flush():this.add(XI,LI,eI,II),this.still.offerEncoded(II,XI,LI.timestampUs,LI.atMs)}catch(AI){this.fail(AI)}}add(II,LI,eI,AI){var XI;let{atMs:aI,timestampUs:KI,maxWidth:fI}=LI;const GI=SI(II.byteLength),uI=this.pack;if(null!==uI&&(uI.width!==AI.width||uI.height!==AI.height||this.endsPack(uI,aI)||uI.bytes+GI>this.plan.maxBytes)&&this.flush(),9+GI>this.plan.maxBytes)return;const yI=null!==(XI=this.pack)&&void 0!==XI?XI:{startMs:aI,lastMs:aI,lastUs:KI,frameMs:0,maxWidth:fI,width:AI.width,height:AI.height,bytes:9,frames:[]};yI.frames.push({offsetMs:aI-yI.startMs,bytes:II}),yI.bytes+=GI,yI.lastMs=aI,yI.lastUs=KI,yI.frameMs=1e3/eI,this.pack=yI}fail(II){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${II instanceof Error?II.message:String(II)}`}))}}const JI="bloxdSessionReplayTails";const BI=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function hI(II){return new Promise(((LI,eI)=>{II.onsuccess=()=>{LI(II.result)},II.onerror=()=>{eI(II.error)}}))}function pI(II){return new Promise(((LI,eI)=>{II.oncomplete=()=>{LI()},II.onerror=()=>{eI(II.error)},II.onabort=()=>{var LI;eI(null!==(LI=II.error)&&void 0!==LI?LI:new Error("IndexedDB transaction aborted"))}}))}function zI(II){return IDBKeyRange.bound([II],[II,[]])}function dI(II,LI){return IDBKeyRange.bound([II,LI],[II,LI,[]])}class CI{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(II){this.write(["recordings"],(LI=>{LI.objectStore("recordings").put(II)}))}putVideoSequence(II,LI,eI){this.write(["recordings","videoSequences"],(AI=>{AI.objectStore("recordings").put(II),AI.objectStore("videoSequences").put({recordingId:II.recordingId,segmentId:LI,sequence:eI})}))}appendVideo(II,LI){this.write(["videoHeaders","videoChunks"],(eI=>{eI.objectStore("videoHeaders").put(II);const AI=eI.objectStore("videoChunks");for(const II of LI)AI.put(II)}))}putVideoProgress(II,LI){this.write(["videoProgress","videoChunks"],(eI=>{if(eI.objectStore("videoProgress").put(II),LI>0){const{recordingId:AI,segmentId:XI}=II;eI.objectStore("videoChunks").delete(IDBKeyRange.bound([AI,XI,0],[AI,XI,LI],!1,!0))}}))}removeVideoChunks(II,LI){this.write(["videoChunks"],(eI=>{eI.objectStore("videoChunks").delete(dI(II,LI))}))}removeVideo(II,LI){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(eI=>{eI.objectStore("videoHeaders").delete([II,LI]),eI.objectStore("videoChunks").delete(dI(II,LI)),eI.objectStore("videoSequences").delete([II,LI]),eI.objectStore("videoProgress").delete([II,LI])}))}putTelemetry(II){this.write(["telemetry"],(LI=>{LI.objectStore("telemetry").put(II)}))}removeTelemetry(II,LI){this.write(["telemetry"],(eI=>{eI.objectStore("telemetry").delete([II,LI])}))}putDom(II){this.write(["dom"],(LI=>{LI.objectStore("dom").put(II)}))}queueDom(II,LI,eI){this.write(["recordings","dom","domTail"],(AI=>{AI.objectStore("recordings").put(II),AI.objectStore("dom").put(LI),AI.objectStore("domTail").delete(dI(LI.recordingId,eI))}),(AI=>{console.warn(`Session replay couldn\'t journal page recording chunk ${LI.sequence}; a closing tab may lose it.`,AI),this.write(["recordings","domTail"],(AI=>{AI.objectStore("recordings").put(II),AI.objectStore("domTail").delete(dI(LI.recordingId,eI))}))}))}putDomTail(II){this.tailRecordings.add(II.recordingId),this.write(["domTail"],(LI=>{LI.objectStore("domTail").put(II)}))}removeDomTail(II,LI){this.write(["domTail"],(eI=>{eI.objectStore("domTail").delete(dI(II,LI))}))}removeDom(II,LI){this.write(["dom"],(eI=>{eI.objectStore("dom").delete([II,LI])}))}putTimeline(II){this.write(["timeline"],(LI=>{LI.objectStore("timeline").put(II)}))}removeTimeline(II,LI){0!==LI.length&&this.write(["timeline"],(eI=>{const AI=eI.objectStore("timeline");for(const XI of LI)AI.delete([II,XI])}))}async listRecordings(){const II=await this.open();return await hI(II.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(II){const LI=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),eI=zI(II.recordingId),AI=II=>hI(LI.objectStore(II).getAll(eI)),[XI,aI,KI,SI,fI,GI,uI,yI]=await Promise.all([AI("videoHeaders"),AI("videoChunks"),AI("videoSequences"),AI("videoProgress"),AI("telemetry"),AI("dom"),AI("domTail"),AI("timeline")]);return{recording:II,telemetry:fI,dom:GI,domTails:uI,timeline:yI,video:XI.map((II=>{var LI,eI,AI;return{header:II,sequence:null!==(LI=null===(eI=KI.find((LI=>LI.segmentId===II.segmentId)))||void 0===eI?void 0:eI.sequence)&&void 0!==LI?LI:null,progress:null!==(AI=SI.find((LI=>LI.segmentId===II.segmentId)))&&void 0!==AI?AI:null,chunks:aI.filter((LI=>LI.segmentId===II.segmentId))}}))}}async deleteRecording(II){const LI=(await this.open()).transaction([...BI],"readwrite");LI.objectStore("recordings").delete(II);for(const eI of BI.slice(1))LI.objectStore(eI).delete(zI(II));await pI(LI)}async forgetSent(II,LI){const eI=(await this.open()).transaction([...BI],"readwrite"),{recordingId:AI}=II;eI.objectStore("recordings").put(II);for(const XI of LI.videoSegmentIds)eI.objectStore("videoHeaders").delete([AI,XI]),eI.objectStore("videoChunks").delete(dI(AI,XI)),eI.objectStore("videoSequences").delete([AI,XI]),eI.objectStore("videoProgress").delete([AI,XI]);for(const XI of LI.telemetrySequences)eI.objectStore("telemetry").delete([AI,XI]);for(const XI of LI.domSequences)eI.objectStore("dom").delete([AI,XI]);for(const XI of LI.domTailChunks)eI.objectStore("domTail").delete(dI(AI,XI));for(const XI of LI.timelineUuids)eI.objectStore("timeline").delete([AI,XI]);await pI(eI)}write(II,LI){let eI=arguments.length>2&&void 0!==arguments[2]?arguments[2]:II=>{this.fail(II)};if(this.failed)return;const AI=AI=>{try{var XI;const aI=AI.transaction(II,"readwrite");LI(aI),null===(XI=aI.commit)||void 0===XI||XI.call(aI),pI(aI).catch(eI)}catch(aI){eI(aI)}};null===this.db?this.open().then(AI,(II=>{this.fail(II)})):AI(this.db)}fail(II){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",II),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const II=II=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",II)};try{const LI=this.db.transaction(["domTail"],"readwrite");for(const II of this.tailRecordings)LI.objectStore("domTail").delete(zI(II));pI(LI).catch(II)}catch(LI){II(LI)}}open(){return this.opening??=new Promise(((II,LI)=>{const eI=indexedDB.open(JI,5);eI.onupgradeneeded=II=>{const LI=eI.result;II.oldVersion<1&&(LI.createObjectStore("recordings",{keyPath:"recordingId"}),LI.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),LI.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),LI.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),LI.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),II.oldVersion<2&&LI.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),II.oldVersion<3&&LI.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),II.oldVersion<4&&LI.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),LI.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let AI=!1;eI.onblocked=()=>{AI=!0,LI(new Error("An older tab holds the upload journal at an earlier version"))},eI.onsuccess=()=>{AI?eI.result.close():(this.db=eI.result,this.db.onversionchange=()=>{var II;this.dropTails(),null===(II=this.db)||void 0===II||II.close(),this.db=null,this.opening=null},II(eI.result))},eI.onerror=()=>{LI(eI.error)}})),this.opening}}const wI=.56,mI=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:wI},{fpsScale:.5,areaScale:wI},{fpsScale:1/3,areaScale:wI},{fpsScale:1/6,areaScale:wI},{fpsScale:0,areaScale:wI}];function UI(II,LI){const{maxFps:eI,maxMacroblocks:AI}=II;return{maxFps:Math.max(Math.min(2,eI),Math.round(eI*LI.fpsScale)),maxMacroblocks:Math.max(Math.min(510,AI),Math.floor(AI*LI.areaScale))}}class sI{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:mI.length-1;this.lowestLevel=II,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return mI[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(II){this.firstSampleMs??=II.nowMs;const LI=null!==II.pingMs&&II.pingMs>300,eI=II.nowMs-this.firstSampleMs>=3e4;eI&&(null!==II.gameFps&&II.gameFps<24||LI)?this.gameStrugglingSinceMs??=II.nowMs:this.gameStrugglingSinceMs=null,eI&&II.encoderBackpressureDrops>0?this.backpressureSinceMs??=II.nowMs:this.backpressureSinceMs=null;const AI=null!==this.backpressureSinceMs&&II.nowMs-this.backpressureSinceMs>=3e3,XI=AI||null!==this.gameStrugglingSinceMs&&II.nowMs-this.gameStrugglingSinceMs>=1e4,aI=this.steppedDownForGameFps?45:24,KI=0===II.encoderBackpressureDrops&&!LI&&(null===II.gameFps||II.gameFps>=aI);return XI?(this.healthySinceMs=null,this.level<this.lowestLevel&&II.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=II.nowMs,this.lastChangeReason=AI?"encoderBackpressure":LI?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):KI&&0!==this.level?(this.healthySinceMs??=II.nowMs,II.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=II.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function WI(II,LI){return II.width===LI.width&&II.height===LI.height}function FI(II){return Math.max(2,2*Math.floor(II/2))}function lI(II){return Math.ceil(II.width/16)*Math.ceil(II.height/16)}function nI(II,LI,eI){const AI=II.bitrate*lI(LI)/II.maxMacroblocks;return eI*Math.min(II.bitrate,Math.max(II.minBitrate,AI/eI))}class DI{constructor(II){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/II}setMaxFps(II){const LI=1e3/II;this.nextDueMs+=LI-this.intervalMs,this.intervalMs=LI}shouldKeep(II){return!(II<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=II-this.nextDueMs>this.intervalMs?II+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const OI=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],MI=["variable","constant"],NI=["realtime","quality"],ZI=["quality","realtime"];class jI{constructor(){this.canvas=null,this.context=null}scale(II,LI){if(II.displayWidth===LI.width&&II.displayHeight===LI.height)return II;return this.contextFor(LI).drawImage(II,0,0,LI.width,LI.height),new VideoFrame(this.canvas,{timestamp:II.timestamp,alpha:"discard"})}contextFor(II){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(II.width,II.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===II.width&&this.canvas.height===II.height||(this.canvas.width=II.width,this.canvas.height=II.height),this.context}}function QI(II){if(!II)throw new Error("Assertion failed.")}const iI=Math.PI/180,VI=(Math.PI,[1,0,0,0,1,0,0,0,1]),EI=II=>{const LI=II*iI,eI=Math.round(Math.cos(LI)),AI=Math.round(Math.sin(LI));return[eI,AI,0,-AI,eI,0,0,0,1]},xI=(II,LI)=>[1,0,0,0,1,0,II,LI,1],YI=(II,LI)=>{const eI=new Array(9);for(let AI=0;AI<3;AI++)for(let XI=0;XI<3;XI++)eI[3*AI+XI]=II[3*AI]*LI[XI]+II[3*AI+1]*LI[3+XI]+II[3*AI+2]*LI[6+XI];return eI},rI=II=>II&&II[II.length-1],RI=II=>II>=0&&II<2**32,qI=II=>{let LI=0;for(;0===II.readBits(1)&&LI<32;)LI++;if(LI>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<LI)-1+II.readBits(LI)},tI=II=>{const LI=qI(II);return 0===(1&LI)?-(LI>>1):LI+1>>1},gI=II=>II.constructor===Uint8Array?II:ArrayBuffer.isView(II)?new Uint8Array(II.buffer,II.byteOffset,II.byteLength):new Uint8Array(II),PI=II=>II.constructor===DataView?II:ArrayBuffer.isView(II)?new DataView(II.buffer,II.byteOffset,II.byteLength):new DataView(II),bI="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const LI=new Uint8Array(3*II.length);let eI=0;for(let AI=0;AI<II.length;AI++){let XI=II.charCodeAt(AI);if(XI<128)LI[eI++]=XI;else if(XI<2048)LI[eI++]=192|XI>>6,LI[eI++]=128|63&XI;else if(XI<55296||XI>57343)LI[eI++]=224|XI>>12,LI[eI++]=128|XI>>6&63,LI[eI++]=128|63&XI;else{const aI=AI+1<II.length?II.charCodeAt(AI+1):0;XI<56320&&aI>=56320&&aI<=57343?(XI=65536+(XI-55296<<10)+(aI-56320),AI++,LI[eI++]=240|XI>>18,LI[eI++]=128|XI>>12&63,LI[eI++]=128|XI>>6&63,LI[eI++]=128|63&XI):(LI[eI++]=239,LI[eI++]=191,LI[eI++]=189)}}return LI.slice(0,eI)}},kI=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new bI),oI={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},IL={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},LL={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},eL=II=>!II||null==II.primaries&&null==II.transfer&&null==II.matrix&&null==II.fullRange,AL=II=>II instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&II instanceof SharedArrayBuffer||ArrayBuffer.isView(II);class XL{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let II;const LI=new Promise((LI=>{let eI=!1;II=()=>{eI||(LI(),this.pending--,eI=!0)}})),eI=this.currentPromise;return this.currentPromise=LI,this.pending++,await eI,II}}const aL=()=>{let II,LI;return{promise:new Promise(((eI,AI)=>{II=eI,LI=AI})),resolve:II,reject:LI}},KL=II=>{throw new Error(`Unexpected value: ${II}`)},SL=(II,LI,eI,AI)=>{eI>>>=0,eI&=16777215,AI?(II.setUint8(LI,255&eI),II.setUint8(LI+1,eI>>>8&255),II.setUint8(LI+2,eI>>>16&255)):(II.setUint8(LI,eI>>>16&255),II.setUint8(LI+1,eI>>>8&255),II.setUint8(LI+2,255&eI))},fL="und",GL=II=>{let LI=0;for(;0!==II;)II&=II-1,LI++;return LI},uL=/^[a-z]{3}$/,yL=1e6*(1+Number.EPSILON);const TL=(async()=>{})().constructor,HL=II=>II instanceof TL||II instanceof Promise||"function"===typeof II?.then,vL=function*(II){for(const LI in II){const eI=II[LI];void 0!==eI&&(yield{key:LI,value:eI})}},cL=II=>"number"===typeof II&&!Number.isNaN(II),JL=II=>{QI(Number.isInteger(II.num)),QI(Number.isInteger(II.den)),QI(0!==II.den);let LI=Math.abs(II.num),eI=Math.abs(II.den);for(;0!==eI;){const II=LI%eI;LI=eI,eI=II}const AI=LI||1;return{num:II.num/AI,den:II.den/AI}};new Map,new Map;const BL=II=>Array.isArray(II)?II:[II];class hL{constructor(){this._listeners=new Map}on(II,LI,eI){this._listeners.has(II)||this._listeners.set(II,new Set);const AI={ly:LI,once:eI?.once??!1};return this._listeners.get(II).add(AI),()=>{this._listeners.get(II)?.delete(AI)}}_emit(){for(var II=arguments.length,LI=new Array(II),eI=0;eI<II;eI++)LI[eI]=arguments[eI];const[AI,XI]=LI,aI=this._listeners.get(AI);if(aI)for(const SI of aI){try{SI.ly(XI)}catch(KI){console.error(KI)}SI.once&&aI.delete(SI)}}}const pL=II=>null!==II&&"object"===typeof II&&Object.getPrototypeOf(II)===Object.prototype&&Object.values(II).every((II=>"string"===typeof II));class zL{constructor(II,LI){if(this.data=II,this.mimeType=LI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof LI)throw new TypeError("mimeType must be a string.")}}class dL{constructor(II,LI,eI,AI){if(this.data=II,this.mimeType=LI,this.name=eI,this.description=AI,!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==LI&&"string"!==typeof LI)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==eI&&"string"!==typeof eI)throw new TypeError("name, when provided, must be a string.");if(void 0!==AI&&"string"!==typeof AI)throw new TypeError("description, when provided, must be a string.")}}class CL{constructor(II){this.bytes=II,this.pos=0}seekToByte(II){this.pos=8*II}readBit(){const II=Math.floor(this.pos/8),LI=this.bytes[II]??0,eI=7-(7&this.pos),AI=(LI&1<<eI)>>eI;return this.pos++,AI}readBits(II){if(1===II)return this.readBit();let LI=0;for(let eI=0;eI<II;eI++)LI<<=1,LI|=this.readBit();return LI}writeBits(II,LI){const eI=this.pos+II;for(let AI=this.pos;AI<eI;AI++){const II=Math.floor(AI/8);let XI=this.bytes[II];const aI=7-(7&AI);XI&=~(1<<aI),XI|=(LI&1<<eI-AI-1)>>eI-AI-1<<aI,this.bytes[II]=XI}this.pos=eI}copyBits(II,LI){let eI=0;for(;eI<II-7;eI+=8)this.writeBits(8,LI.readBits(8));const AI=II-eI;AI>0&&this.writeBits(AI,LI.readBits(AI))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const II=this.pos/8,LI=this.bytes[II]??0;return this.pos+=8,LI}skipBits(II){this.pos+=II}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const II=new CL(this.bytes);return II.pos=this.pos,II}}const wL=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],mL=[-1,1,2,3,4,5,6,8],UL=II=>{const LI=5===II.objectType||29===II.objectType,eI=29===II.objectType,AI=LI?II.outputSampleRate/2:II.outputSampleRate,XI=eI?1:II.outputNumberOfChannels,aI=mL.indexOf(XI);if(-1===aI)throw new TypeError(`Unsupported number of channels: ${II.outputNumberOfChannels}`);let KI=16;II.objectType>=32&&(KI+=6),15===FL(AI)&&(KI+=24),LI&&(KI+=9,15===FL(II.outputSampleRate)&&(KI+=24));const SI=Math.ceil(KI/8),fI=new Uint8Array(SI),GI=new CL(fI);return sL(GI,II.objectType),WL(GI,AI),GI.writeBits(4,aI),LI&&(WL(GI,II.outputSampleRate),sL(GI,2)),GI.writeBits(3,0),fI},sL=(II,LI)=>{LI<32?II.writeBits(5,LI):(II.writeBits(5,31),II.writeBits(6,LI-32))},WL=(II,LI)=>{const eI=FL(LI);II.writeBits(4,eI),15===eI&&II.writeBits(24,LI)},FL=II=>{const LI=wL.indexOf(II);return-1===LI?15:LI};var lL;!function(II){II[II.Silent=0]="Silent",II[II.Errors=1]="Errors",II[II.Warnings=2]="Warnings",II[II.Info=3]="Info"}(lL||(lL={}));class nL{constructor(){}static get level(){return nL._level}static set level(II){if(II!==lL.Silent&&II!==lL.Errors&&II!==lL.Warnings&&II!==lL.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");nL._level=II}static get _emitter(){return nL._emitterInstance??=new hL}static on(II,LI,eI){return nL._emitter.on(II,LI,eI)}static _error(){for(var II=arguments.length,LI=new Array(II),eI=0;eI<II;eI++)LI[eI]=arguments[eI];nL._emitter._emit("error",LI),nL._level>=lL.Errors&&console.error(...LI)}static _warn(){for(var II=arguments.length,LI=new Array(II),eI=0;eI<II;eI++)LI[eI]=arguments[eI];nL._emitter._emit("warn",LI),nL._level>=lL.Warnings&&console.warn(...LI)}static _info(){for(var II=arguments.length,LI=new Array(II),eI=0;eI<II;eI++)LI[eI]=arguments[eI];nL._emitter._emit("info",LI),nL._level>=lL.Info&&console.info(...LI)}}nL._level=lL.Info,nL._emitterInstance=null;const DL=[48e3,44100,32e3],OL=[24e3,22050,16e3],ML="Mediabunny v1.61.3";var NL,ZL;!function(II){II[II.NON_IDR_SLICE=1]="NON_IDR_SLICE",II[II.SLICE_DPA=2]="SLICE_DPA",II[II.SLICE_DPB=3]="SLICE_DPB",II[II.SLICE_DPC=4]="SLICE_DPC",II[II.IDR=5]="IDR",II[II.SEI=6]="SEI",II[II.SPS=7]="SPS",II[II.PPS=8]="PPS",II[II.AUD=9]="AUD",II[II.SPS_EXT=13]="SPS_EXT"}(NL||(NL={})),function(II){II[II.RASL_N=8]="RASL_N",II[II.RASL_R=9]="RASL_R",II[II.BLA_W_LP=16]="BLA_W_LP",II[II.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",II[II.VPS_NUT=32]="VPS_NUT",II[II.SPS_NUT=33]="SPS_NUT",II[II.PPS_NUT=34]="PPS_NUT",II[II.AUD_NUT=35]="AUD_NUT",II[II.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",II[II.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(ZL||(ZL={}));const jL=function*(II){let LI=0,eI=-1;for(;LI<II.length-2;){const AI=II.indexOf(0,LI);if(-1===AI||AI>=II.length-2)break;LI=AI;let XI=0;LI+3<II.length&&0===II[LI+1]&&0===II[LI+2]&&1===II[LI+3]?XI=4:0===II[LI+1]&&1===II[LI+2]&&(XI=3),0!==XI?(-1!==eI&&LI>eI&&(yield{offset:eI,length:LI-eI}),eI=LI+XI,LI=eI):LI++}-1!==eI&&eI<II.length&&(yield{offset:eI,length:II.length-eI})},QL=II=>31&II,iL=II=>{const LI=[],eI=II.length;for(let AI=0;AI<eI;AI++)AI+2<eI&&0===II[AI]&&0===II[AI+1]&&3===II[AI+2]?(LI.push(0,0),AI+=2):LI.push(II[AI]);return new Uint8Array(LI)},VL=(new Uint8Array([0,0,0,1]),(II,LI)=>{const eI=II.reduce(((II,eI)=>II+LI+eI.byteLength),0),AI=new Uint8Array(eI);let XI=0;for(const aI of II){const II=new DataView(AI.buffer,AI.byteOffset,AI.byteLength);switch(LI){case 1:II.setUint8(XI,aI.byteLength);break;case 2:II.setUint16(XI,aI.byteLength,!1);break;case 3:SL(II,XI,aI.byteLength,!1);break;case 4:II.setUint32(XI,aI.byteLength,!1)}XI+=LI,AI.set(aI,XI),XI+=aI.byteLength}return AI}),EL=II=>{try{const LI=[],eI=[],AI=[];for(const SI of jL(II)){const XI=II.subarray(SI.offset,SI.offset+SI.length),aI=QL(XI[0]);aI===NL.SPS?LI.push(XI):aI===NL.PPS?eI.push(XI):aI===NL.SPS_EXT&&AI.push(XI)}if(0===LI.length)return null;if(0===eI.length)return null;const XI=LI[0],aI=YL(XI);QI(null!==aI);const KI=100===aI.profileIdc||110===aI.profileIdc||122===aI.profileIdc||144===aI.profileIdc;return{configurationVersion:1,avcProfileIndication:aI.profileIdc,profileCompatibility:aI.constraintFlags,avcLevelIndication:aI.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:LI,pictureParameterSets:eI,chromaFormat:KI?aI.chromaFormatIdc:null,bitDepthLumaMinus8:KI?aI.bitDepthLumaMinus8:null,bitDepthChromaMinus8:KI?aI.bitDepthChromaMinus8:null,sequenceParameterSetExt:KI?AI:null}}catch(LI){return nL._error("Error building AVC Decoder Configuration Record:",LI),null}},xL={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},YL=II=>{try{const LI=iL(II),eI=new CL(LI);eI.skipBits(1),eI.skipBits(2);if(7!==eI.readBits(5))return null;const AI=eI.readAlignedByte(),XI=eI.readAlignedByte(),aI=eI.readAlignedByte();qI(eI);let KI=1,SI=0,fI=0,GI=0;if(100===AI||110===AI||122===AI||244===AI||44===AI||83===AI||86===AI||118===AI||128===AI){KI=qI(eI),3===KI&&(GI=eI.readBits(1)),SI=qI(eI),fI=qI(eI),eI.skipBits(1);if(eI.readBits(1))for(let II=0;II<(3!==KI?8:12);II++){if(eI.readBits(1)){const LI=II<6?16:64;let AI=8,XI=8;for(let II=0;II<LI;II++){if(0!==XI){XI=(AI+tI(eI)+256)%256}AI=0===XI?AI:XI}}}}qI(eI);const uI=qI(eI);if(0===uI)qI(eI);else if(1===uI){eI.skipBits(1),tI(eI),tI(eI);const II=qI(eI);for(let LI=0;LI<II;LI++)tI(eI)}qI(eI),eI.skipBits(1);const yI=qI(eI),TI=qI(eI),HI=16*(yI+1),vI=16*(TI+1);let cI=HI,JI=vI;const BI=eI.readBits(1);BI||eI.skipBits(1),eI.skipBits(1);if(eI.readBits(1)){const II=qI(eI),LI=qI(eI),AI=qI(eI),XI=qI(eI);let aI,SI;if(0===(0===GI?KI:0))aI=1,SI=2-BI;else{aI=3===KI?1:2,SI=(1===KI?2:1)*(2-BI)}cI-=aI*(II+LI),JI-=SI*(AI+XI)}let hI=2,pI=2,zI=2,dI=0,CI={num:1,den:1},wI=null,mI=null,UI=null,sI=null;const WI=eI.pos;if(eI.readBits(1)){if(eI.readBits(1)){const II=eI.readBits(8);if(255===II)CI={num:eI.readBits(16),den:eI.readBits(16)};else{const LI=xL[II];LI&&(CI=LI)}}eI.readBits(1)&&eI.skipBits(1);if(eI.readBits(1)){eI.skipBits(3),dI=eI.readBits(1);eI.readBits(1)&&(hI=eI.readBits(8),pI=eI.readBits(8),zI=eI.readBits(8))}eI.readBits(1)&&(qI(eI),qI(eI));eI.readBits(1)&&(eI.skipBits(32),eI.skipBits(32),eI.skipBits(1));const II=eI.readBits(1);II&&rL(eI);const LI=eI.readBits(1);LI&&rL(eI),(II||LI)&&eI.skipBits(1),eI.skipBits(1),UI=eI.pos,sI=eI.readBits(1),sI&&(eI.skipBits(1),qI(eI),qI(eI),qI(eI),qI(eI),wI=qI(eI),mI=qI(eI))}if(null===wI){QI(null===mI);if(44!==AI&&86!==AI&&100!==AI&&110!==AI&&122!==AI&&244!==AI||!(16&XI)){const II=yI+1,LI=(2-BI)*(TI+1),eI=Ce.find((II=>II.level>=aI))??rI(Ce),AI=Math.min(Math.floor(eI.maxDpbMbs/(II*LI)),16);wI=AI,mI=AI}else wI=0,mI=0}return QI(null!==mI),{emulationUnpreventedBytes:LI,profileIdc:AI,constraintFlags:XI,levelIdc:aI,frameMbsOnlyFlag:BI,chromaFormatIdc:KI,bitDepthLumaMinus8:SI,bitDepthChromaMinus8:fI,codedWidth:HI,codedHeight:vI,displayWidth:cI,displayHeight:JI,pixelAspectRatio:CI,colourPrimaries:hI,matrixCoefficients:zI,transferCharacteristics:pI,fullRangeFlag:dI,numReorderFrames:wI,maxDecFrameBuffering:mI,vuiParametersFlagBitOffset:WI,bitstreamRestrictionFlagBitOffset:UI,bitstreamRestrictionFlag:sI}}catch(LI){return nL._error("Error parsing AVC SPS:",LI),null}},rL=II=>{const LI=qI(II);II.skipBits(4),II.skipBits(4);for(let eI=0;eI<=LI;eI++)qI(II),qI(II),II.skipBits(1);II.skipBits(5),II.skipBits(5),II.skipBits(5),II.skipBits(5)},RL=II=>II>>1&63,qL=II=>{try{const LI=[],eI=[],AI=[],XI=[];for(const fI of jL(II)){const aI=II.subarray(fI.offset,fI.offset+fI.length),KI=RL(aI[0]);KI===ZL.VPS_NUT?LI.push(aI):KI===ZL.SPS_NUT?eI.push(aI):KI===ZL.PPS_NUT?AI.push(aI):KI!==ZL.PREFIX_SEI_NUT&&KI!==ZL.SUFFIX_SEI_NUT||XI.push(aI)}if(0===eI.length||0===AI.length)return null;const aI=(II=>{try{const LI=new CL(iL(II));LI.skipBits(16),LI.readBits(4);const eI=LI.readBits(3),AI=LI.readBits(1),{general_profile_space:XI,general_tier_flag:aI,general_profile_idc:KI,general_profile_compatibility_flags:SI,general_constraint_indicator_flags:fI,general_level_idc:GI}=tL(LI,eI);qI(LI);const uI=qI(LI);let yI=0;3===uI&&(yI=LI.readBits(1));const TI=qI(LI),HI=qI(LI);let vI=TI,cI=HI;if(LI.readBits(1)){const II=qI(LI),eI=qI(LI),AI=qI(LI),XI=qI(LI);let aI=1,KI=1;const SI=0===yI?uI:0;1===SI?(aI=2,KI=2):2===SI&&(aI=2,KI=1),vI-=(II+eI)*aI,cI-=(AI+XI)*KI}const JI=qI(LI),BI=qI(LI);qI(LI);const hI=LI.readBits(1);let pI=0;for(let II=hI?0:eI;II<=eI;II++)qI(LI),pI=qI(LI),qI(LI);qI(LI),qI(LI),qI(LI),qI(LI),qI(LI),qI(LI),LI.readBits(1)&&LI.readBits(1)&&gL(LI),LI.skipBits(1),LI.skipBits(1),LI.readBits(1)&&(LI.skipBits(4),LI.skipBits(4),qI(LI),qI(LI),LI.skipBits(1));const zI=qI(LI);if(PL(LI,zI),LI.readBits(1)){const II=qI(LI);for(let eI=0;eI<II;eI++)qI(LI),LI.skipBits(1)}LI.skipBits(1),LI.skipBits(1);let dI=2,CI=2,wI=2,mI=0,UI=0,sI={num:1,den:1};if(LI.readBits(1)){const II=kL(LI,eI);sI=II.pixelAspectRatio,dI=II.colourPrimaries,CI=II.transferCharacteristics,wI=II.matrixCoefficients,mI=II.fullRangeFlag,UI=II.minSpatialSegmentationIdc}return{displayWidth:vI,displayHeight:cI,pixelAspectRatio:sI,colourPrimaries:dI,transferCharacteristics:CI,matrixCoefficients:wI,fullRangeFlag:mI,maxDecFrameBuffering:pI+1,spsMaxSubLayersMinus1:eI,spsTemporalIdNestingFlag:AI,generalProfileSpace:XI,generalTierFlag:aI,generalProfileIdc:KI,generalProfileCompatibilityFlags:SI,generalConstraintIndicatorFlags:fI,generalLevelIdc:GI,chromaFormatIdc:uI,bitDepthLumaMinus8:JI,bitDepthChromaMinus8:BI,minSpatialSegmentationIdc:UI}}catch(LI){return nL._error("Error parsing HEVC SPS:",LI),null}})(eI[0]);if(!aI)return null;let KI=0;if(AI.length>0){const II=AI[0],LI=new CL(iL(II));LI.skipBits(16),qI(LI),qI(LI),LI.skipBits(1),LI.skipBits(1),LI.skipBits(3),LI.skipBits(1),LI.skipBits(1),qI(LI),qI(LI),tI(LI),LI.skipBits(1),LI.skipBits(1),LI.readBits(1)&&qI(LI),tI(LI),tI(LI),LI.skipBits(1),LI.skipBits(1),LI.skipBits(1),LI.skipBits(1);const eI=LI.readBits(1),XI=LI.readBits(1);KI=eI||XI?eI&&!XI?2:!eI&&XI?3:0:0}const SI=[...LI.length?[{arrayCompleteness:1,nalUnitType:ZL.VPS_NUT,nalUnits:LI}]:[],...eI.length?[{arrayCompleteness:1,nalUnitType:ZL.SPS_NUT,nalUnits:eI}]:[],...AI.length?[{arrayCompleteness:1,nalUnitType:ZL.PPS_NUT,nalUnits:AI}]:[],...XI.length?[{arrayCompleteness:1,nalUnitType:RL(XI[0][0]),nalUnits:XI}]:[]];return{configurationVersion:1,generalProfileSpace:aI.generalProfileSpace,generalTierFlag:aI.generalTierFlag,generalProfileIdc:aI.generalProfileIdc,generalProfileCompatibilityFlags:aI.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:aI.generalConstraintIndicatorFlags,generalLevelIdc:aI.generalLevelIdc,minSpatialSegmentationIdc:aI.minSpatialSegmentationIdc,parallelismType:KI,chromaFormatIdc:aI.chromaFormatIdc,bitDepthLumaMinus8:aI.bitDepthLumaMinus8,bitDepthChromaMinus8:aI.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:aI.spsMaxSubLayersMinus1+1,temporalIdNested:aI.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:SI}}catch(LI){return nL._error("Error building HEVC Decoder Configuration Record:",LI),null}},tL=(II,LI)=>{const eI=II.readBits(2),AI=II.readBits(1),XI=II.readBits(5);let aI=0;for(let uI=0;uI<32;uI++)aI=aI<<1|II.readBits(1);const KI=new Uint8Array(6);for(let uI=0;uI<6;uI++)KI[uI]=II.readBits(8);const SI=II.readBits(8),fI=[],GI=[];for(let uI=0;uI<LI;uI++)fI.push(II.readBits(1)),GI.push(II.readBits(1));if(LI>0)for(let uI=LI;uI<8;uI++)II.skipBits(2);for(let uI=0;uI<LI;uI++)fI[uI]&&II.skipBits(88),GI[uI]&&II.skipBits(8);return{general_profile_space:eI,general_tier_flag:AI,general_profile_idc:XI,general_profile_compatibility_flags:aI,general_constraint_indicator_flags:KI,general_level_idc:SI}},gL=II=>{for(let LI=0;LI<4;LI++)for(let eI=0;eI<(3===LI?2:6);eI++){if(II.readBits(1)){const eI=Math.min(64,1<<4+(LI<<1));LI>1&&tI(II);for(let LI=0;LI<eI;LI++)tI(II)}else qI(II)}},PL=(II,LI)=>{const eI=[];for(let AI=0;AI<LI;AI++)eI[AI]=bL(II,AI,LI,eI)},bL=(II,LI,eI,AI)=>{let XI=0,aI=0,KI=0;if(0!==LI&&(aI=II.readBits(1)),aI){if(LI===eI){KI=LI-(qI(II)+1)}else KI=LI-1;II.readBits(1),qI(II);const aI=AI[KI]??0;for(let LI=0;LI<=aI;LI++){II.readBits(1)||II.readBits(1)}XI=AI[KI]}else{const LI=qI(II),eI=qI(II);for(let AI=0;AI<LI;AI++)qI(II),II.readBits(1);for(let AI=0;AI<eI;AI++)qI(II),II.readBits(1);XI=LI+eI}return XI},kL=(II,LI)=>{let eI=2,AI=2,XI=2,aI=0,KI=0,SI={num:1,den:1};if(II.readBits(1)){const LI=II.readBits(8);if(255===LI)SI={num:II.readBits(16),den:II.readBits(16)};else{const II=xL[LI];II&&(SI=II)}}return II.readBits(1)&&II.readBits(1),II.readBits(1)&&(II.readBits(3),aI=II.readBits(1),II.readBits(1)&&(eI=II.readBits(8),AI=II.readBits(8),XI=II.readBits(8))),II.readBits(1)&&(qI(II),qI(II)),II.readBits(1),II.readBits(1),II.readBits(1),II.readBits(1)&&(qI(II),qI(II),qI(II),qI(II)),II.readBits(1)&&(II.readBits(32),II.readBits(32),II.readBits(1)&&qI(II),II.readBits(1)&&oL(II,!0,LI)),II.readBits(1)&&(II.readBits(1),II.readBits(1),II.readBits(1),KI=qI(II),qI(II),qI(II),qI(II),qI(II)),{pixelAspectRatio:SI,colourPrimaries:eI,transferCharacteristics:AI,matrixCoefficients:XI,fullRangeFlag:aI,minSpatialSegmentationIdc:KI}},oL=(II,LI,eI)=>{let AI=!1,XI=!1,aI=!1;LI&&(AI=1===II.readBits(1),XI=1===II.readBits(1),(AI||XI)&&(aI=1===II.readBits(1),aI&&(II.readBits(8),II.readBits(5),II.readBits(1),II.readBits(5)),II.readBits(4),II.readBits(4),aI&&II.readBits(4),II.readBits(5),II.readBits(5),II.readBits(5)));for(let KI=0;KI<=eI;KI++){let LI=!0;1===II.readBits(1)||(LI=1===II.readBits(1));let eI=!1;LI?qI(II):eI=1===II.readBits(1);let KI=1;if(!eI){KI=qI(II)+1}AI&&Ie(II,KI,aI),XI&&Ie(II,KI,aI)}},Ie=(II,LI,eI)=>{for(let AI=0;AI<LI;AI++)qI(II),qI(II),eI&&(qI(II),qI(II)),II.readBits(1)};var Le;!function(II){II[II.audAllowed=0]="audAllowed",II[II.beforeFirstVcl=1]="beforeFirstVcl",II[II.afterFirstVcl=2]="afterFirstVcl",II[II.eoBitstreamAllowed=3]="eoBitstreamAllowed",II[II.noMoreDataAllowed=4]="noMoreDataAllowed"}(Le||(Le={}));const ee=II=>{const LI=PI(II),eI=LI.getUint8(9),AI=LI.getUint16(10,!0),XI=LI.getUint32(12,!0),aI=LI.getInt16(16,!0),KI=LI.getUint8(18);let SI=null;return KI&&(SI=II.subarray(19,21+eI)),{outputChannelCount:eI,preSkip:AI,inputSampleRate:XI,outputGain:aI,channelMappingFamily:KI,channelMappingTable:SI}};var Ae;!function(II){II[II.STREAMINFO=0]="STREAMINFO",II[II.VORBIS_COMMENT=4]="VORBIS_COMMENT",II[II.PICTURE=6]="PICTURE"}(Ae||(Ae={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Xe=[1,2,3,6],ae=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Ke=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Se=[16,16,20,20,0,24,24,0],fe=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Ge=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],ue=[32e3,44100,48e3,0],ye=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Te=[512,1024,2048,4096],He=II=>{const LI=ve(II),eI=PI(II);let AI=LI?4*Math.ceil(LI.frameSize/4):0,XI=null;for(;AI+4<=II.length&&1683496997===eI.getUint32(AI);){const LI=ce(II.subarray(AI));if(!LI)break;XI??=LI,AI+=LI.frameSize}if(LI)return{frameSize:XI?AI:LI.frameSize,sampleRate:LI.sampleRate,numberOfChannels:LI.numberOfChannels,sampleCount:LI.sampleCount,channelLayout:LI.channelLayout,pcmResolution:LI.pcmResolution,bitRate:LI.bitRate,core:LI,hasExtensions:null!==XI};if(!XI?.asset)return null;const{asset:aI}=XI;return{frameSize:AI,sampleRate:aI.sampleRate,numberOfChannels:aI.numberOfChannels,sampleCount:aI.sampleCount,channelLayout:aI.channelLayout,pcmResolution:aI.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},ve=II=>{if(II.length<18)return null;if(127!==II[0]||254!==II[1]||128!==II[2]||1!==II[3])return null;const LI=new CL(II);if(LI.skipBits(32),LI.skipBits(1),31!==LI.readBits(5))return null;const eI=LI.readBits(1),AI=LI.readBits(7)+1;if(AI%8!==0)return null;const XI=LI.readBits(14)+1;if(XI<96)return null;const aI=LI.readBits(6);if(aI>=fe.length)return null;const KI=ae[LI.readBits(4)];if(0===KI)return null;const SI=Ke[LI.readBits(5)];if(0!==LI.readBits(1))return null;LI.skipBits(4),LI.skipBits(5);const fI=LI.readBits(2);if(3===fI)return null;LI.skipBits(1),eI&&LI.skipBits(16),LI.skipBits(7);const GI=Se[LI.readBits(3)];if(0===GI)return null;const uI=0!==fI;return{frameSize:XI,sampleRate:KI,numberOfChannels:fe[aI]+(uI?1:0),sampleCount:32*AI,channelLayout:Ge[aI]|(uI?8:0),amode:aI,lfePresent:uI,bitRate:SI,pcmResolution:GI}},ce=II=>{if(II.length<10)return null;if(100!==II[0]||88!==II[1]||32!==II[2]||37!==II[3])return null;const LI=new CL(II);LI.skipBits(32),LI.skipBits(8);const eI=LI.readBits(2),AI=LI.readBits(1),XI=8+4*AI,aI=16+4*AI;LI.skipBits(XI);const KI=LI.readBits(aI)+1,SI={frameSize:KI,asset:null};if(!LI.readBits(1))return SI;const fI=ue[LI.readBits(2)],GI=512*(LI.readBits(3)+1);LI.readBits(1)&&LI.skipBits(36);const uI=LI.readBits(3)+1,yI=LI.readBits(3)+1,TI=[];for(let BI=0;BI<uI;BI++)TI.push(LI.readBits(eI+1));for(const BI of TI)LI.skipBits(8*GL(BI));if(LI.readBits(1)){LI.skipBits(2);const II=LI.readBits(2)+1<<2,eI=LI.readBits(2)+1;LI.skipBits(eI*II)}for(let BI=0;BI<yI;BI++)LI.skipBits(aI);LI.skipBits(9),LI.skipBits(3),LI.readBits(1)&&LI.skipBits(4),LI.readBits(1)&&LI.skipBits(24),LI.readBits(1)&&LI.skipBits(8*(LI.readBits(10)+1));const HI=LI.readBits(5)+1,vI=ye[LI.readBits(4)],cI=LI.readBits(8)+1;let JI=0;if(LI.readBits(1)&&(cI>2&&LI.skipBits(1),cI>6&&LI.skipBits(1),LI.readBits(1))){const II=LI.readBits(2)+1<<2;JI=LI.readBits(II)}return 0===fI||LI.getBitsLeft()<0?SI:{frameSize:KI,asset:{sampleRate:vI,numberOfChannels:cI,sampleCount:Math.round(GI*vI/fI),channelLayout:JI,pcmResolution:HI}}},Je=II=>{const LI=new Uint8Array(20),eI=PI(LI);eI.setUint32(0,II.sampleRate),eI.setUint32(4,II.bitRate),eI.setUint32(8,II.bitRate),LI[12]=II.pcmResolution;const AI=II.core&&!II.hasExtensions?1:0,XI=new CL(LI);return XI.seekToByte(13),XI.writeBits(2,Math.max(Te.indexOf(II.sampleCount),0)),XI.writeBits(5,AI),XI.writeBits(1,II.core?.lfePresent?1:0),XI.writeBits(6,II.core?.amode??0),XI.writeBits(14,II.core?II.core.frameSize-1:0),XI.writeBits(1,0),XI.writeBits(3,0),XI.writeBits(16,II.channelLayout),XI.writeBits(1,0),XI.writeBits(1,0),XI.writeBits(1,0),XI.writeBits(5,0),LI},Be=["avc","hevc","vp9","av1","vp8","prores"],he=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],pe=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],ze=[...pe,...he],de=["webvtt"],Ce=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],we=["ap4x","ap4h","apch","apcn","apcs","apco"],me=["dtsc","dtsh","dtsl","dtse"],Ue=II=>{const LI=II.split("."),eI=Number(LI[1]),AI=LI[2],XI=(eI<<5)+Number(AI.slice(0,-1)),aI="H"===AI.slice(-1)?1:0,KI=Number(LI[3]);return[129,XI,(aI<<7)+((8===KI?0:1)<<6)+((12===KI?1:0)<<5)+((LI[4]?Number(LI[4]):0)<<4)+((LI[5]?Number(LI[5][0]):1)<<3)+((LI[5]?Number(LI[5][1]):1)<<2)+(LI[5]?Number(LI[5][2]):0),0]},se=/^pcm-([usf])(\\d+)(be)?$/,We=II=>{if(QI(he.includes(II)),"ulaw"===II)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===II)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const LI=se.exec(II);let eI;QI(LI),eI="u"===LI[1]?"unsigned":"s"===LI[1]?"signed":"float";return{dataType:eI,sampleSize:Number(LI[2])/8,littleEndian:"be"!==LI[3],silentValue:"pcm-u8"===II?128:0}},Fe=II=>II.startsWith("avc1")||II.startsWith("avc3")?"avc":II.startsWith("hev1")||II.startsWith("hvc1")?"hevc":"vp8"===II?"vp8":II.startsWith("vp09")?"vp9":II.startsWith("av01")?"av1":we.includes(II)?"prores":"mp3"===II||"mp4a.69"===II||"mp4a.6B"===II||"mp4a.6b"===II||"mp4a.40.34"===II?"mp3":II.startsWith("mp4a.40.")||"mp4a.67"===II?"aac":"opus"===II||"Opus"===II?"opus":"vorbis"===II?"vorbis":"flac"===II?"flac":"ac-3"===II||"ac3"===II?"ac3":"ec-3"===II||"eac3"===II?"eac3":me.includes(II)?"dts":"ulaw"===II?"ulaw":"alaw"===II?"alaw":se.test(II)?II:"webvtt"===II?"webvtt":null,le=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...we],ne=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,De=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Oe=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Me=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Ne=(II,LI)=>{if(!II)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Video chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!le.some((LI=>II.decoderConfig.codec.startsWith(LI))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.codedWidth)||II.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(II.decoderConfig.codedHeight)||II.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==II.decoderConfig.displayAspectWidth&&(!Number.isInteger(II.decoderConfig.displayAspectWidth)||II.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectHeight&&(!Number.isInteger(II.decoderConfig.displayAspectHeight)||II.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==II.decoderConfig.displayAspectWidth!==(void 0!==II.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==II.decoderConfig.description&&!AL(II.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==II.decoderConfig.colorSpace){const{colorSpace:LI}=II.decoderConfig;if("object"!==typeof LI)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const eI=Object.keys(oI);if(null!=LI.primaries&&!eI.includes(LI.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${eI.join(", ")}.`);const AI=Object.keys(IL);if(null!=LI.transfer&&!AI.includes(LI.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${AI.join(", ")}.`);const XI=Object.keys(LL);if(null!=LI.matrix&&!XI.includes(LI.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${XI.join(", ")}.`);if(null!=LI.fullRange&&"boolean"!==typeof LI.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(II.decoderConfig.codec.startsWith("avc1")||II.decoderConfig.codec.startsWith("avc3")){if(!ne.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(II.decoderConfig.codec.startsWith("hev1")||II.decoderConfig.codec.startsWith("hvc1")){if(!De.test(II.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(II.decoderConfig.codec.startsWith("vp8")){if("vp8"!==II.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(II.decoderConfig.codec.startsWith("vp09")){if(!Oe.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(II.decoderConfig.codec.startsWith("av01")){if(!Me.test(II.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(we.some((LI=>II.decoderConfig.codec.startsWith(LI)))&&!we.some((LI=>II.decoderConfig.codec===LI)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${we.join(", ")}.`);if(null!==LI&&Fe(II.decoderConfig.codec)!==LI)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${LI}\'.`)},Ze=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],je=(II,LI)=>{if(!II)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof II)throw new TypeError("Audio chunk metadata must be an object.");if(!II.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof II.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof II.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ze.some((LI=>II.decoderConfig.codec.startsWith(LI))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(II.decoderConfig.sampleRate)||II.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(II.decoderConfig.numberOfChannels)||II.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==II.decoderConfig.description&&!AL(II.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(II.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(II.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("mp3")||II.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==II.decoderConfig.codec&&"mp4a.69"!==II.decoderConfig.codec&&"mp4a.6B"!==II.decoderConfig.codec&&"mp4a.6b"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(II.decoderConfig.codec.startsWith("opus")){if("opus"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(II.decoderConfig.description&&II.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(II.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!II.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("flac")){if("flac"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const LI=42;if(!II.decoderConfig.description||II.decoderConfig.description.byteLength<LI)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(II.decoderConfig.codec.startsWith("ac-3")||II.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(II.decoderConfig.codec.startsWith("ec-3")||II.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==II.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(II.decoderConfig.codec.startsWith("dts")){if(!me.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${me.join(", ")}.`)}else if((II.decoderConfig.codec.startsWith("pcm")||II.decoderConfig.codec.startsWith("ulaw")||II.decoderConfig.codec.startsWith("alaw"))&&!he.includes(II.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${he.join(", ")}).`);if(null!==LI&&Fe(II.decoderConfig.codec)!==LI)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${II.decoderConfig.codec}\' does not fit to the track codec \'${LI}\'.`)},Qe=II=>{if(!II)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof II)throw new TypeError("Subtitle metadata must be an object.");if(!II.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof II.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof II.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var ie;!function(II){II[II.FrameCount=1]="FrameCount",II[II.FileSize=2]="FileSize",II[II.Toc=4]="Toc"}(ie||(ie={}));class Ve{constructor(II,LI,eI,AI,XI){this.bytes=II,this.view=LI,this.offset=eI,this.start=AI,this.end=XI,this.bufferPos=AI-eI}static tempFromBytes(II){return new Ve(II,PI(II),0,0,II.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(II){this.bufferPos=II-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(II){this.bufferPos+=II}slice(II){let LI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-II;if(II<this.start||II+LI>this.end)throw new RangeError("Slicing outside of original slice.");return new Ve(this.bytes,this.view,this.offset,II,II+LI)}}const Ee=(II,LI)=>{if(II.filePos<II.start||II.filePos+LI>II.end)throw new RangeError(`Tried reading [${II.filePos}, ${II.filePos+LI}), but slice is [${II.start}, ${II.end}). This is likely an internal error, please report it alongside the file that caused it.`)},xe=(II,LI)=>{Ee(II,LI);const eI=II.bytes.subarray(II.bufferPos,II.bufferPos+LI);return II.bufferPos+=LI,eI};var Ye,re;!function(II){II[II.Unsynchronisation=128]="Unsynchronisation",II[II.ExtendedHeader=64]="ExtendedHeader",II[II.ExperimentalIndicator=32]="ExperimentalIndicator",II[II.Footer=16]="Footer"}(Ye||(Ye={})),function(II){II[II.ISO_8859_1=0]="ISO_8859_1",II[II.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",II[II.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",II[II.UTF_8=3]="UTF_8"}(re||(re={}));class Re{constructor(II){this.mutex=new XL,this.trackTimestampInfo=new WeakMap,this.output=II}onTrackClose(II){}validateTimestamp(II,LI,eI){let AI=this.trackTimestampInfo.get(II);if(AI){if(eI&&(AI.maxTimestampBeforeLastKeyPacket=AI.maxTimestamp),null!==AI.maxTimestampBeforeLastKeyPacket&&LI<AI.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${LI}s, but largest timestamp is ${AI.maxTimestampBeforeLastKeyPacket}s.`);AI.maxTimestamp=Math.max(AI.maxTimestamp,LI)}else{if(!eI)throw new Error("First packet must be a key packet.");AI={maxTimestamp:LI,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(II,AI)}}}const qe=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const te=II=>{const LI=Math.floor(II/36e5),eI=Math.floor(II%36e5/6e4),AI=Math.floor(II%6e4/1e3),XI=II%1e3;return LI.toString().padStart(2,"0")+":"+eI.toString().padStart(2,"0")+":"+AI.toString().padStart(2,"0")+"."+XI.toString().padStart(3,"0")};class ge{constructor(II){this.writer=II,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(II){this.helperView.setUint32(0,II,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(II){this.helperView.setUint32(0,Math.floor(II/2**32),!1),this.helperView.setUint32(4,II,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(II){for(let LI=0;LI<II.length;LI++)this.helperView.setUint8(LI%8,II.charCodeAt(LI)),LI%8===7&&this.writer.write(this.helper);II.length%8!==0&&this.writer.write(this.helper.subarray(0,II.length%8))}writeBox(II){if(this.offsets.set(II,this.writer.getPos()),II.contents&&!II.children)this.writeBoxHeader(II,II.size??II.contents.byteLength+8),this.writer.write(II.contents);else{const LI=this.writer.getPos();if(this.writeBoxHeader(II,0),II.contents&&this.writer.write(II.contents),II.children)for(const XI of II.children)XI&&this.writeBox(XI);const eI=this.writer.getPos(),AI=II.size??eI-LI;this.writer.seek(LI),this.writeBoxHeader(II,AI),this.writer.seek(eI)}}writeBoxHeader(II,LI){this.writeU32(II.largeSize?1:LI),this.writeAscii(II.type),II.largeSize&&this.writeU64(LI)}measureBoxHeader(II){return 8+(II.largeSize?8:0)}patchBox(II){const LI=this.offsets.get(II);QI(void 0!==LI);const eI=this.writer.getPos();this.writer.seek(LI),this.writeBox(II),this.writer.seek(eI)}measureBox(II){if(II.contents&&!II.children){return this.measureBoxHeader(II)+II.contents.byteLength}{let LI=this.measureBoxHeader(II);if(II.contents&&(LI+=II.contents.byteLength),II.children)for(const eI of II.children)eI&&(LI+=this.measureBox(eI));return LI}}}const Pe=new Uint8Array(8),be=new DataView(Pe.buffer),ke=II=>[(II%256+256)%256],oe=II=>(be.setUint16(0,II,!1),[Pe[0],Pe[1]]),IA=II=>(be.setInt16(0,II,!1),[Pe[0],Pe[1]]),LA=II=>(be.setUint32(0,II,!1),[Pe[1],Pe[2],Pe[3]]),eA=II=>(be.setUint32(0,II,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),AA=II=>(be.setInt32(0,II,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),XA=II=>(be.setUint32(0,Math.floor(II/2**32),!1),be.setUint32(4,II,!1),[Pe[0],Pe[1],Pe[2],Pe[3],Pe[4],Pe[5],Pe[6],Pe[7]]),aA=II=>(be.setInt32(0,Math.floor(II/2**32),!1),be.setUint32(4,II,!1),[Pe[0],Pe[1],Pe[2],Pe[3],Pe[4],Pe[5],Pe[6],Pe[7]]),KA=II=>(be.setInt16(0,256*II,!1),[Pe[0],Pe[1]]),SA=II=>(be.setInt32(0,65536*II,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),fA=II=>(be.setInt32(0,2**30*II,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),GA=(II,LI)=>{const eI=[];let AI=II;do{let II=127&AI;AI>>=7,eI.length>0&&(II|=128),eI.push(II),void 0!==LI&&LI--}while(AI>0||LI);return eI.reverse()},uA=function(II){let LI=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const eI=Array(II.length).fill(null).map(((LI,eI)=>II.charCodeAt(eI)));return LI&&eI.push(0),eI},yA=II=>[SA(II[0]),SA(II[1]),fA(II[2]),SA(II[3]),SA(II[4]),fA(II[5]),SA(II[6]),SA(II[7]),fA(II[8])],TA=(II,LI,eI)=>({type:II,contents:LI&&new Uint8Array(LI.flat(10)),children:eI}),HA=(II,LI,eI,AI,XI)=>TA(II,[ke(LI),LA(eI),AI??[]],XI),vA=()=>TA("styp",[uA("iso5"),eA(0),uA("iso5"),uA("iso6"),uA("mp41"),uA("cmfc"),uA("dash")]),cA=(II,LI)=>{const eI=Math.max(0,II.minWrittenTimestamp);let AI=Math.max(0,II.maxWrittenEndTimestamp-eI);return Number.isFinite(AI)||(AI=0),HA("sidx",1,0,[eA(1),eA(RX),XA(tX(eI,RX)),XA(0),oe(0),oe(1),eA(2147483647&LI),eA(tX(AI,RX)),eA(0)])},JA=II=>({type:"mdat",largeSize:II}),BA=II=>TA("moov",void 0,[hA(II.creationTime,II.trackDatas),...II.trackDatas.map((LI=>pA(LI,II.creationTime))),II.isFragmented?KX(II.trackDatas):null,zX(II)]),hA=(II,LI)=>{const eI=Math.max(0,...LI.map((II=>Math.max(0,tX(gX(II),RX)+tX(II.startTimestampOffset??0,RX))))),AI=Math.max(0,...LI.map((II=>II.track.id)))+1,XI=!RI(II)||!RI(eI),aI=XI?XA:eA;return HA("mvhd",+XI,0,[aI(II),aI(II),eA(RX),aI(eI),SA(1),KA(1),Array(10).fill(0),yA(VI),Array(24).fill(0),eA(AI)])},pA=(II,LI)=>{const eI=qX(II),AI=null!==II.startTimestampOffset&&0!==II.startTimestampOffset;return TA("trak",void 0,[zA(II,LI),AI?dA(II):null,CA(II,LI),void 0!==eI.name?TA("udta",void 0,[TA("name",[...kI.encode(eI.name)])]):null])},zA=(II,LI)=>{const eI=Math.max(0,tX(gX(II),RX)+tX(II.startTimestampOffset??0,RX)),AI=!RI(LI)||!RI(eI),XI=AI?XA:eA;let aI;if("video"===II.type&&II.track.metadata.transformationMatrix)aI=II.track.metadata.transformationMatrix;else if("video"===II.type){const{rotation:LI,flip:eI}=II.track.metadata;aI=((II,LI,eI)=>{const[AI,XI,,aI,KI]=II,SI=Math.abs(AI)*LI+Math.abs(aI)*eI,fI=Math.abs(XI)*LI+Math.abs(KI)*eI;return YI(YI(xI(-LI/2,-eI/2),II),xI(SI/2,fI/2))})(YI(EI(LI??0),[eI?-1:1,0,0,0,1,0,0,0,1]),II.info.width,II.info.height)}else aI=VI;let KI=2;!1!==II.track.metadata.disposition?.default&&(KI|=1);const SI="video"===II.type?0:"audio"===II.type?1:"subtitle"===II.type?2:KL(II);return HA("tkhd",+AI,KI,[XI(LI),XI(LI),eA(II.track.id),eA(0),XI(eI),Array(8).fill(0),oe(0),oe(SI),KA("audio"===II.type?1:0),oe(0),yA(aI),SA("video"===II.type?II.info.width:0),SA("video"===II.type?II.info.height:0)])},dA=II=>{const LI=II.startTimestampOffset;if(QI(null!==LI),LI>0){const eI=tX(LI,RX),AI=tX(gX(II),RX),XI=!RI(eI)||!RI(AI),aI=XI?XA:eA,KI=XI?aA:AA;return TA("edts",void 0,[HA("elst",XI?1:0,0,[eA(2),aI(eI),KI(-1),SA(1),aI(AI),KI(0),SA(1)])])}{const AI=tX(-LI,II.timescale),XI=Math.max(0,tX(gX(II),RX)+tX(LI,RX)),aI=!((eI=AI)>=-(2**31)&&eI<2**31)||!RI(XI),KI=aI?XA:eA,SI=aI?aA:AA;return TA("edts",void 0,[HA("elst",aI?1:0,0,[eA(1),KI(XI),SI(AI),SA(1)])])}var eI},CA=(II,LI)=>TA("mdia",void 0,[wA(II,LI),sA(!0,mA[II.type],UA[II.type]),WA(II)]),wA=(II,LI)=>{const eI=tX(gX(II),II.timescale),AI=!RI(LI)||!RI(eI),XI=AI?XA:eA;return HA("mdhd",+AI,0,[XI(LI),XI(LI),eA(II.timescale),XI(eI),oe(NX(II.track.metadata.languageCode??fL)),oe(0)])},mA={video:"vide",audio:"soun",subtitle:"text"},UA={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},sA=function(II,LI,eI){let AI=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return HA("hdlr",0,0,[II?uA("mhlr"):eA(0),uA(LI),uA(AI),eA(0),eA(0),uA(eI,!0)])},WA=II=>TA("minf",void 0,[FA[II.type](),lA(),OA(II)]),FA={video:()=>HA("vmhd",0,1,[oe(0),oe(0),oe(0),oe(0)]),audio:()=>HA("smhd",0,0,[oe(0),oe(0)]),subtitle:()=>HA("nmhd",0,0)},lA=()=>TA("dinf",void 0,[nA()]),nA=()=>HA("dref",0,0,[eA(1)],[DA()]),DA=()=>HA("url ",0,1),OA=II=>{const LI=II.compositionTimeOffsetTable.length>1||II.compositionTimeOffsetTable.some((II=>0!==II.sampleCompositionTimeOffset));return TA("stbl",void 0,[MA(II),oA(II),LI?XX(II):null,LI?aX(II):null,LX(II),eX(II),AX(II),IX(II)])},MA=II=>{let LI;if("video"===II.type)LI=NA(FX(II.track.source._codec,II.info.decoderConfig.codec),II);else if("audio"===II.type){const eI=nX(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime);QI(eI),LI=VA(eI,II)}else"subtitle"===II.type&&(LI=kA(OX[II.track.source._codec],II));return QI(LI),HA("stsd",0,0,[eA(1)],[LI])},NA=(II,LI)=>TA(II,[Array(6).fill(0),oe(1),oe(0),oe(0),Array(12).fill(0),oe(LI.info.width),oe(LI.info.height),eA(4718592),eA(4718592),eA(0),oe(1),ke(18),uA(ML),Array(13).fill(0),oe(LI.info.hasAlphaChannel?32:24),IA(65535)],[lX[LI.track.source._codec]?.(LI)??null,jA(LI),eL(LI.info.decoderConfig.colorSpace)?null:QA(LI),ZA(LI)]),ZA=II=>0===II.avgBitrate&&0===II.maxBitrate?null:TA("btrt",[eA(0),eA(II.maxBitrate),eA(II.avgBitrate)]),jA=II=>II.info.pixelAspectRatio.num===II.info.pixelAspectRatio.den?null:TA("pasp",[eA(II.info.pixelAspectRatio.num),eA(II.info.pixelAspectRatio.den)]),QA=II=>{const LI=II.info.decoderConfig.colorSpace;return TA("colr",[uA(II.muxer.isQuickTime?"nclc":"nclx"),oe(null!=LI?.primaries?oI[LI.primaries]:2),oe(null!=LI?.transfer?IL[LI.transfer]:2),oe(null!=LI?.matrix?LL[LI.matrix]:2),II.muxer.isQuickTime?[]:ke((LI?.fullRange?1:0)<<7)])},iA=II=>{if(!II.info.decoderConfig)return null;const LI=II.info.decoderConfig,eI=LI.codec.split("."),AI=Number(eI[1]),XI=Number(eI[2]),aI=(Number(eI[3])<<4)+((eI[4]?Number(eI[4]):1)<<1)+(eI[8]?Number(eI[8]):Number(LI.colorSpace?.fullRange??0)),KI=eI[5]?Number(eI[5]):LI.colorSpace?.primaries?oI[LI.colorSpace.primaries]:1,SI=eI[6]?Number(eI[6]):LI.colorSpace?.transfer?IL[LI.colorSpace.transfer]:1,fI=eI[7]?Number(eI[7]):LI.colorSpace?.matrix?LL[LI.colorSpace.matrix]:1;return HA("vpcC",1,0,[ke(AI),ke(XI),ke(aI),ke(KI),ke(SI),ke(fI),oe(0)])},VA=(II,LI)=>{let eI,AI=0,XI=16;const aI=he.includes(LI.track.source._codec);if(aI){const II=LI.track.source._codec,{sampleSize:eI}=We(II);XI=8*eI,XI>16&&(AI=1)}if(LI.muxer.isQuickTime&&(AI=1),0===AI)eI=[Array(6).fill(0),oe(1),oe(AI),oe(0),eA(0),oe(LI.info.numberOfChannels),oe(XI),oe(0),oe(0),oe(LI.info.sampleRate<65536?LI.info.sampleRate:0),oe(0)];else{const II=aI?0:-2;eI=[Array(6).fill(0),oe(1),oe(AI),oe(0),eA(0),oe(LI.info.numberOfChannels),oe(Math.min(XI,16)),IA(II),oe(0),oe(LI.info.sampleRate<65536?LI.info.sampleRate:0),oe(0),aI?[eA(1),eA(XI/8),eA(LI.info.numberOfChannels*XI/8)]:[eA(0),eA(0),eA(0)],eA(2)]}return TA(II,eI,[DX(LI.track.source._codec,LI.muxer.isQuickTime)?.(LI)??null,ZA(LI)])},EA=II=>{let LI;switch(II.track.source._codec){case"aac":LI=64;break;case"mp3":LI=107;break;case"vorbis":LI=221;break;default:throw new Error(`Unhandled audio codec: ${II.track.source._codec}`)}let eI=[...ke(LI),...ke(21),...LA(0),...eA(II.maxBitrate),...eA(II.avgBitrate)];if(II.info.decoderConfig.description){const LI=gI(II.info.decoderConfig.description);eI=[...eI,...ke(5),...GA(LI.byteLength),...LI]}return eI=[...oe(1),...ke(0),...ke(4),...GA(eI.length),...eI,...ke(6),...ke(1),...ke(2)],eI=[...ke(3),...GA(eI.length),...eI],HA("esds",0,0,eI)},xA=II=>TA("wave",void 0,[YA(II),rA(II),TA("\\0\\0\\0\\0")]),YA=II=>TA("frma",[uA(nX(II.track.source._codec,II.info.decoderConfig.codec,II.muxer.isQuickTime))]),rA=II=>{const{littleEndian:LI}=We(II.track.source._codec);return TA("enda",[oe(+LI)])},RA=II=>{let LI=II.info.numberOfChannels,eI=3840,AI=II.info.sampleRate,XI=0,aI=0,KI=new Uint8Array(0);const SI=II.info.decoderConfig?.description;if(SI){QI(SI.byteLength>=18);const II=gI(SI),fI=ee(II);LI=fI.outputChannelCount,eI=fI.preSkip,AI=fI.inputSampleRate,XI=fI.outputGain,aI=fI.channelMappingFamily,fI.channelMappingTable&&(KI=fI.channelMappingTable)}return TA("dOps",[ke(0),ke(LI),oe(eI),eA(AI),IA(XI),ke(aI),...KI])},qA=II=>{const LI=II.info.decoderConfig?.description;QI(LI);const eI=gI(LI);return HA("dfLa",0,0,[...eI.subarray(4)])},tA=II=>{const{littleEndian:LI,sampleSize:eI}=We(II.track.source._codec);return HA("pcmC",0,0,[ke(+LI),ke(8*eI)])},gA=II=>{QI(II.info.primingPacket);const LI=(II=>{if(II.length<7)return null;if(11!==II[0]||119!==II[1])return null;const LI=new CL(II);LI.skipBits(16),LI.skipBits(16);const eI=LI.readBits(2);if(3===eI)return null;const AI=LI.readBits(6),XI=LI.readBits(5);if(XI>8)return null;const aI=LI.readBits(3),KI=LI.readBits(3);return 0!==(1&KI)&&1!==KI&&LI.skipBits(2),0!==(4&KI)&&LI.skipBits(2),2===KI&&LI.skipBits(2),{fscod:eI,bsid:XI,bsmod:aI,acmod:KI,lfeon:LI.readBits(1),bitRateCode:Math.floor(AI/2)}})(II.info.primingPacket.data);if(!LI)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const eI=new Uint8Array(3),AI=new CL(eI);return AI.writeBits(2,LI.fscod),AI.writeBits(5,LI.bsid),AI.writeBits(3,LI.bsmod),AI.writeBits(3,LI.acmod),AI.writeBits(1,LI.lfeon),AI.writeBits(5,LI.bitRateCode),AI.writeBits(5,0),TA("dac3",[...eI])},PA=II=>{QI(II.info.primingPacket);const LI=(II=>{if(II.length<6)return null;if(11!==II[0]||119!==II[1])return null;const LI=new CL(II);LI.skipBits(16);const eI=LI.readBits(2);if(LI.skipBits(3),0!==eI&&2!==eI)return null;const AI=LI.readBits(11),XI=LI.readBits(2);let aI,KI=0;3===XI?(KI=LI.readBits(2),aI=3):aI=LI.readBits(2);const SI=LI.readBits(3),fI=LI.readBits(1),GI=LI.readBits(5);if(GI<11||GI>16)return null;const uI=Xe[aI];let yI;return yI=XI<3?DL[XI]/1e3:OL[KI]/1e3,{dataRate:Math.round((AI+1)*yI/(16*uI)),substreams:[{fscod:XI,fscod2:KI,bsid:GI,bsmod:0,acmod:SI,lfeon:fI,numDepSub:0,chanLoc:0}]}})(II.info.primingPacket.data);if(!LI)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let eI=16;for(const KI of LI.substreams)eI+=23,KI.numDepSub>0?eI+=9:eI+=1;const AI=Math.ceil(eI/8),XI=new Uint8Array(AI),aI=new CL(XI);aI.writeBits(13,LI.dataRate),aI.writeBits(3,LI.substreams.length-1);for(const KI of LI.substreams)aI.writeBits(2,KI.fscod),aI.writeBits(5,KI.bsid),aI.writeBits(1,0),aI.writeBits(1,0),aI.writeBits(3,KI.bsmod),aI.writeBits(3,KI.acmod),aI.writeBits(1,KI.lfeon),aI.writeBits(3,0),aI.writeBits(4,KI.numDepSub),KI.numDepSub>0?aI.writeBits(9,KI.chanLoc):aI.writeBits(1,0);return TA("dec3",[...XI])},bA=II=>{QI(II.info.primingPacket);const LI=He(II.info.primingPacket.data);if(!LI)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return TA("ddts",[...Je(LI)])},kA=(II,LI)=>TA(II,[Array(6).fill(0),oe(1)],[MX[LI.track.source._codec](LI),ZA(LI)]),oA=II=>HA("stts",0,0,[eA(II.timeToSampleTable.length),II.timeToSampleTable.map((II=>[eA(II.sampleCount),eA(II.sampleDelta)]))]),IX=II=>{if(II.samples.every((II=>"key"===II.type)))return null;const LI=[...II.samples.entries()].filter((II=>{let[,LI]=II;return"key"===LI.type}));return HA("stss",0,0,[eA(LI.length),LI.map((II=>{let[LI]=II;return eA(LI+1)}))])},LX=II=>HA("stsc",0,0,[eA(II.compactlyCodedChunkTable.length),II.compactlyCodedChunkTable.map((II=>[eA(II.firstChunk),eA(II.samplesPerChunk),eA(1)]))]),eX=II=>{if("audio"===II.type&&II.info.requiresPcmTransformation){const{sampleSize:LI}=We(II.track.source._codec);return HA("stsz",0,0,[eA(LI*II.info.numberOfChannels),eA(II.samples.reduce(((LI,eI)=>LI+tX(eI.duration,II.timescale)),0))])}return HA("stsz",0,0,[eA(0),eA(II.samples.length),II.samples.map((II=>eA(II.size)))])},AX=II=>II.finalizedChunks.length>0&&rI(II.finalizedChunks).offset>=2**32?HA("co64",0,0,[eA(II.finalizedChunks.length),II.finalizedChunks.map((II=>XA(II.offset)))]):HA("stco",0,0,[eA(II.finalizedChunks.length),II.finalizedChunks.map((II=>eA(II.offset)))]),XX=II=>HA("ctts",1,0,[eA(II.compositionTimeOffsetTable.length),II.compositionTimeOffsetTable.map((II=>[eA(II.sampleCount),AA(II.sampleCompositionTimeOffset)]))]),aX=II=>{let LI=1/0,eI=-1/0,AI=1/0,XI=-1/0;QI(II.compositionTimeOffsetTable.length>0),QI(II.samples.length>0);for(let KI=0;KI<II.compositionTimeOffsetTable.length;KI++){const AI=II.compositionTimeOffsetTable[KI];LI=Math.min(LI,AI.sampleCompositionTimeOffset),eI=Math.max(eI,AI.sampleCompositionTimeOffset)}for(let KI=0;KI<II.samples.length;KI++){const LI=II.samples[KI];AI=Math.min(AI,tX(LI.timestamp,II.timescale)),XI=Math.max(XI,tX(LI.timestamp+LI.duration,II.timescale))}const aI=Math.max(-LI,0);return XI>=2**31?null:HA("cslg",0,0,[AA(aI),AA(LI),AA(eI),AA(AI),AA(XI)])},KX=II=>TA("mvex",void 0,II.map(SX)),SX=II=>HA("trex",0,0,[eA(II.track.id),eA(1),eA(0),eA(0),eA(0)]),fX=(II,LI)=>TA("moof",void 0,[GX(II),...LI.map(yX)]),GX=II=>HA("mfhd",0,0,[eA(II)]),uX=II=>{let LI=0,eI=0;const AI="delta"===II.type;return eI|=+AI,LI|=AI?1:2,LI<<24|eI<<16},yX=II=>TA("traf",void 0,[TX(II),HX(II),vX(II)]),TX=II=>{QI(II.currentChunk);let LI=0;LI|=8,LI|=16,LI|=32,LI|=131072;const eI=II.currentChunk.samples[1]??II.currentChunk.samples[0],AI={duration:eI.timescaleUnitsToNextSample,size:eI.size,flags:uX(eI)};return HA("tfhd",0,131128,[eA(II.track.id),eA(AI.duration),eA(AI.size),eA(AI.flags)])},HX=II=>(QI(II.currentChunk),HA("tfdt",1,0,[XA(tX(II.currentChunk.startTimestamp,II.timescale))])),vX=II=>{QI(II.currentChunk);const LI=II.currentChunk.samples.map((II=>II.timescaleUnitsToNextSample)),eI=II.currentChunk.samples.map((II=>II.size)),AI=II.currentChunk.samples.map(uX),XI=II.currentChunk.samples.map((LI=>tX(LI.timestamp-LI.decodeTimestamp,II.timescale))),aI=new Set(LI),KI=new Set(eI),SI=new Set(AI),fI=new Set(XI),GI=2===SI.size&&AI[0]!==AI[1],uI=aI.size>1,yI=KI.size>1,TI=!GI&&SI.size>1,HI=fI.size>1||[...fI].some((II=>0!==II));let vI=0;return vI|=1,vI|=4*+GI,vI|=256*+uI,vI|=512*+yI,vI|=1024*+TI,vI|=2048*+HI,HA("trun",1,vI,[eA(II.currentChunk.samples.length),eA(II.currentChunk.offset-II.currentChunk.moofOffset||0),GI?eA(AI[0]):[],II.currentChunk.samples.map(((II,aI)=>[uI?eA(LI[aI]):[],yI?eA(eI[aI]):[],TI?eA(AI[aI]):[],HI?AA(XI[aI]):[]]))])},cX=II=>HA("tfra",1,0,[eA(II.track.id),eA(63),eA(II.finalizedChunks.length),II.finalizedChunks.map((LI=>[XA(tX(LI.samples[0].timestamp,II.timescale)),XA(LI.moofOffset),eA(LI.trafIndex+1),eA(1),eA(1)]))]),JX=()=>HA("mfro",0,0,[eA(0)]),BX=()=>TA("vtte"),hX=(II,LI,eI,AI,XI)=>TA("vttc",void 0,[null!==XI?TA("vsid",[AA(XI)]):null,null!==eI?TA("iden",[...kI.encode(eI)]):null,null!==LI?TA("ctim",[...kI.encode(te(LI))]):null,null!==AI?TA("sttg",[...kI.encode(AI)]):null,TA("payl",[...kI.encode(II)])]),pX=II=>TA("vtta",[...kI.encode(II)]),zX=II=>{const LI=[],eI=II.format._options.metadataFormat??"auto",AI=II.output._metadataTags;if("mdir"===eI||"auto"===eI&&!II.isQuickTime){const II=UX(AI);II&&LI.push(II)}else if("mdta"===eI){const II=sX(AI);II&&LI.push(II)}else("udta"===eI||"auto"===eI&&II.isQuickTime)&&dX(LI,II.output._metadataTags);return 0===LI.length?null:TA("udta",void 0,LI)},dX=(II,LI)=>{for(const{key:eI,value:AI}of vL(LI))switch(eI){case"title":II.push(CX("\\xa9nam",AI));break;case"description":II.push(CX("\\xa9des",AI));break;case"artist":II.push(CX("\\xa9ART",AI));break;case"album":II.push(CX("\\xa9alb",AI));break;case"albumArtist":II.push(CX("albr",AI));break;case"genre":II.push(CX("\\xa9gen",AI));break;case"date":II.push(CX("\\xa9day",AI.toISOString().slice(0,10)));break;case"comment":II.push(CX("\\xa9cmt",AI));break;case"lyrics":II.push(CX("\\xa9lyr",AI));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:KL(eI)}if(LI.raw)for(const eI in LI.raw){const AI=LI.raw[eI];null==AI||4!==eI.length||II.some((II=>II.type===eI))||("string"===typeof AI?II.push(CX(eI,AI)):AI instanceof Uint8Array&&II.push(TA(eI,Array.from(AI))))}},CX=(II,LI)=>{const eI=kI.encode(LI);return TA(II,[oe(eI.length),oe(NX("und")),Array.from(eI)])},wX={"image/jpeg":13,"image/png":14,"image/bmp":27},mX=(II,LI)=>{const eI=[];for(const{key:AI,value:XI}of vL(II))switch(AI){case"title":eI.push({key:LI?"title":"\\xa9nam",value:WX(XI)});break;case"description":eI.push({key:LI?"description":"\\xa9des",value:WX(XI)});break;case"artist":eI.push({key:LI?"artist":"\\xa9ART",value:WX(XI)});break;case"album":eI.push({key:LI?"album":"\\xa9alb",value:WX(XI)});break;case"albumArtist":eI.push({key:LI?"album_artist":"aART",value:WX(XI)});break;case"comment":eI.push({key:LI?"comment":"\\xa9cmt",value:WX(XI)});break;case"genre":eI.push({key:LI?"genre":"\\xa9gen",value:WX(XI)});break;case"beatsPerMinute":LI||eI.push({key:"tmpo",value:TA("data",[eA(21),eA(0),oe(XI)])});break;case"lyrics":eI.push({key:LI?"lyrics":"\\xa9lyr",value:WX(XI)});break;case"date":eI.push({key:LI?"date":"\\xa9day",value:WX(XI.toISOString().slice(0,10))});break;case"images":for(const II of XI)"coverFront"===II.kind&&eI.push({key:"covr",value:TA("data",[eA(wX[II.mimeType]??0),eA(0),Array.from(II.data)])});break;case"trackNumber":if(LI){const LI=void 0!==II.tracksTotal?`${XI}/${II.tracksTotal}`:XI.toString();eI.push({key:"track",value:WX(LI)})}else eI.push({key:"trkn",value:TA("data",[eA(0),eA(0),oe(0),oe(XI),oe(II.tracksTotal??0),oe(0)])});break;case"discNumber":LI||eI.push({key:"disc",value:TA("data",[eA(0),eA(0),oe(0),oe(XI),oe(II.discsTotal??0),oe(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:KL(AI)}if(II.raw)for(const AI in II.raw){const XI=II.raw[AI];null==XI||!LI&&4!==AI.length||eI.some((II=>II.key===AI))||("string"===typeof XI?eI.push({key:AI,value:WX(XI)}):XI instanceof Uint8Array?eI.push({key:AI,value:TA("data",[eA(0),eA(0),Array.from(XI)])}):XI instanceof zL&&eI.push({key:AI,value:TA("data",[eA(wX[XI.mimeType]??0),eA(0),Array.from(XI.data)])}))}return eI},UX=II=>{const LI=mX(II,!1);return 0===LI.length?null:HA("meta",0,0,void 0,[sA(!1,"mdir","","appl"),TA("ilst",void 0,LI.map((II=>TA(II.key,void 0,[II.value]))))])},sX=II=>{const LI=mX(II,!0);return 0===LI.length?null:TA("meta",void 0,[sA(!1,"mdta",""),HA("keys",0,0,[eA(LI.length)],LI.map((II=>TA("mdta",[...kI.encode(II.key)])))),TA("ilst",void 0,LI.map(((II,LI)=>{const eI=String.fromCharCode(...eA(LI+1));return TA(eI,void 0,[II.value])})))])},WX=II=>TA("data",[eA(1),eA(0),...kI.encode(II)]),FX=(II,LI)=>{switch(II){case"avc":return LI.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return LI}},lX={avc:II=>II.info.decoderConfig&&TA("avcC",[...gI(II.info.decoderConfig.description)]),hevc:II=>II.info.decoderConfig&&TA("hvcC",[...gI(II.info.decoderConfig.description)]),vp8:iA,vp9:iA,av1:II=>TA("av1C",Ue(II.info.decoderConfig.codec)),prores:null},nX=(II,LI,eI)=>{switch(II){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return LI}if(eI)switch(II){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},DX=(II,LI)=>{switch(II){case"aac":case"mp3":case"vorbis":return EA;case"opus":return RA;case"flac":return qA;case"ac3":return gA;case"eac3":return PA;case"dts":return bA}if(LI)switch(II){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return xA}else switch(II){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return tA}return null},OX={webvtt:"wvtt"},MX={webvtt:II=>TA("vttC",[...kI.encode(II.info.config.description)])},NX=II=>{QI(3===II.length);let LI=0;for(let eI=0;eI<3;eI++)LI<<=5,LI+=II.charCodeAt(eI)-96;return LI};class ZX{constructor(II,LI){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,II._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=II,II._setMonotonicity(LI),II._writerAcquired=!0}start(){QI(!this.started),this.target._start(),this.started=!0}write(II){QI(this.started&&!this.finalized),this.maybeTrackWrites(II),this.target._write(II,this.pos),this.pos+=II.byteLength}seek(II){this.pos=II}getPos(){return this.pos}async flush(){return QI(this.started&&!this.finalized),this.target._flush()}async finalize(){QI(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(II){if(!this.trackedWrites)return;let LI=this.getPos();if(LI<this.trackedStart){if(LI+II.byteLength<=this.trackedStart)return;II=II.subarray(this.trackedStart-LI),LI=0}const eI=LI+II.byteLength-this.trackedStart;let AI=this.trackedWrites.byteLength;for(;AI<eI;)AI*=2;if(AI!==this.trackedWrites.byteLength){const II=new Uint8Array(AI);II.set(this.trackedWrites,0),this.trackedWrites=II}this.trackedWrites.set(II,LI-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,LI+II.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const II={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,II}}eI(17);class jX extends hL{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(II){!1!==this._monotonicity&&(this._monotonicity=II)}_dispatchWrite(II,LI){this.onwrite?.(II,LI),this._emit("write",{start:II,end:LI})}slice(II){if(!Number.isInteger(II)||II<0)throw new TypeError("offset must be a non-negative integer.");return new xX(this,II)}}const QX=65536,iX=2**32;class VX extends jX{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!II||"object"!==typeof II)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=II,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(QX,{maxByteLength:iX})}catch{this._buffer=new ArrayBuffer(QX),this._supportsResize=!1}else this._buffer=new ArrayBuffer(QX);this._bytes=new Uint8Array(this._buffer)}_ensureSize(II){let LI=this._buffer.byteLength;for(;LI<II;)LI*=2;if(LI!==this._buffer.byteLength){if(LI>iX)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(LI);else{const II=new ArrayBuffer(LI),eI=new Uint8Array(II);eI.set(this._bytes,0),this._buffer=II,this._bytes=eI}}}_start(){}_write(II,LI){this._ensureSize(LI+II.byteLength),this._bytes.set(II,LI),this._maxPos=Math.max(this._maxPos,LI+II.byteLength),this._dispatchWrite(LI,LI+II.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(II,LI){return this._bytes.slice(II,LI)}}class EX extends jX{_start(){}_write(II,LI){this._dispatchWrite(LI,LI+II.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class xX extends jX{constructor(II,LI){super(),this._baseTarget=II,this._offset=LI}_start(){}_write(II,LI){this._baseTarget._write(II,this._offset+LI),this._dispatchWrite(LI,LI+II.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(II){super._setMonotonicity(II),this._baseTarget._setMonotonicity(II)}}class YX{constructor(II,LI){if(this.rootPath=II,this.getTarget=LI,"string"!==typeof II)throw new TypeError("rootPath must be a string.");if("function"!==typeof LI)throw new TypeError("getTarget must be a function.")}}const rX=II=>{const LI=II.filePos,eI=xe(II,9),AI=new CL(eI);if(4095!==AI.readBits(12))return null;AI.skipBits(1);if(0!==AI.readBits(2))return null;const XI=AI.readBits(1),aI=AI.readBits(2)+1,KI=AI.readBits(4);if(15===KI)return null;AI.skipBits(1);const SI=AI.readBits(3);if(0===SI)throw new Error("ADTS frames with channel configuration 0 are not supported.");AI.skipBits(1),AI.skipBits(1),AI.skipBits(1),AI.skipBits(1);const fI=AI.readBits(13);AI.skipBits(11);const GI=AI.readBits(2)+1;if(1!==GI)throw new Error("ADTS frames with more than one AAC frame are not supported.");let uI=null;return 1===XI?II.filePos-=2:uI=AI.readBits(16),{objectType:aI,samplingFrequencyIndex:KI,channelConfiguration:SI,frameLength:fI,numberOfAacFrames:GI,crcCheck:uI,startPos:LI}},RX=57600,qX=II=>{const LI={},eI=II.track;return void 0!==eI.metadata.name&&(LI.name=eI.metadata.name),LI},tX=function(II,LI){const eI=II*LI;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(eI):eI},gX=II=>{if(0===II.samples.length)return 0;let LI=1/0,eI=-1/0;for(let AI=0;AI<II.samples.length;AI++){const XI=II.samples[AI];XI.timestamp<LI&&(LI=XI.timestamp),XI.timestamp+XI.duration>eI&&(eI=XI.timestamp+XI.duration)}return LI===1/0?0:eI-LI};class PX extends Re{constructor(II,LI){super(II),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new VX,this.auxWriter=new ZX(this.auxTarget,!1),this.auxBoxWriter=new ge(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=aL(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=LI,this.formatOptions={...LI._options},this.isQuickTime=LI instanceof pa,this.isCmaf=LI instanceof ha,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(LI instanceof ha?1/0:1),this.auxWriter.start()}async start(){const II=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((II=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:II instanceof VX)),this.boxWriter=new ge(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof VX&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const II=await this.output._getInitTarget(),LI=new ZX(II,!0);LI.start(),this.initWriter=LI,this.initBoxWriter=new ge(LI)}const LI=this.output.tracks.some((II=>II.isVideoTrack()&&"avc"===II.source._codec));{const II=this.initBoxWriter??this.boxWriter;if(QI(II),this.formatOptions.onFtyp&&II.writer.startTrackingWrites(),II.writeBox((II=>{const LI=512;return II.isQuickTime?TA("ftyp",[uA("qt  "),eA(LI),uA("qt  ")]):II.fragmented?II.cmaf?TA("ftyp",[uA("iso5"),eA(LI),uA("iso5"),uA("iso6"),uA("mp41"),uA("cmfc"),uA("dash")]):TA("ftyp",[uA("iso5"),eA(LI),uA("iso5"),uA("iso6"),uA("mp41")]):TA("ftyp",[uA("isom"),eA(LI),uA("isom"),II.holdsAvc?uA("avc1"):[],uA("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:LI,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:LI,start:eI}=II.writer.stopTrackingWrites();this.formatOptions.onFtyp(LI,eI)}this.ftypSize=II.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const eI of this.output.tracks)if(void 0===eI.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(QI(this.writer),QI(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=JA(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const eI of this.output.tracks)eI.isVideoTrack()&&eI.metadata.decoderConfig?this.getVideoTrackData(eI,eI.metadata.primingPacket??null,{decoderConfig:eI.metadata.decoderConfig}):eI.isAudioTrack()&&eI.metadata.decoderConfig&&this.getAudioTrackData(eI,eI.metadata.primingPacket??null,{decoderConfig:eI.metadata.decoderConfig});II()}allTracksAreKnown(){for(const II of this.output.tracks)if(!II.source._closed&&!this.trackDatas.some((LI=>LI.track===II)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const II=this.trackDatas.map((II=>{if("video"===II.type)return II.info.decoderConfig.codec;if("audio"===II.type)return II.info.decoderConfig.codec;return{webvtt:"wvtt"}[II.track.source._codec]}));return(II=>{let LI=(II.hasVideo?"video/":II.hasAudio?"audio/":"application/")+(II.isQuickTime?"quicktime":"mp4");II.codecStrings.length>0&&(LI+=`; codecs="${[...new Set(II.codecStrings)].join(", ")}"`);return LI})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((II=>"video"===II.type)),hasAudio:this.trackDatas.some((II=>"audio"===II.type)),codecStrings:II})}getVideoTrackData(II,LI,eI){const AI=this.trackDatas.find((LI=>LI.track===II));if(AI)return AI;Ne(eI,II.source._codec),QI(eI),QI(eI.decoderConfig);const XI={...eI.decoderConfig};QI(void 0!==XI.codedWidth),QI(void 0!==XI.codedHeight);let aI=!1;if("avc"!==II.source._codec||XI.description){if("hevc"===II.source._codec&&!XI.description){if(!LI)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const II=qL(LI.data);if(!II)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");XI.description=(II=>{const LI=[];LI.push(II.configurationVersion),LI.push((3&II.generalProfileSpace)<<6|(1&II.generalTierFlag)<<5|31&II.generalProfileIdc),LI.push(II.generalProfileCompatibilityFlags>>>24&255),LI.push(II.generalProfileCompatibilityFlags>>>16&255),LI.push(II.generalProfileCompatibilityFlags>>>8&255),LI.push(255&II.generalProfileCompatibilityFlags),LI.push(...II.generalConstraintIndicatorFlags),LI.push(255&II.generalLevelIdc),LI.push(240|II.minSpatialSegmentationIdc>>8&15),LI.push(255&II.minSpatialSegmentationIdc),LI.push(252|3&II.parallelismType),LI.push(252|3&II.chromaFormatIdc),LI.push(248|7&II.bitDepthLumaMinus8),LI.push(248|7&II.bitDepthChromaMinus8),LI.push(II.avgFrameRate>>8&255),LI.push(255&II.avgFrameRate),LI.push((3&II.constantFrameRate)<<6|(7&II.numTemporalLayers)<<3|(1&II.temporalIdNested)<<2|3&II.lengthSizeMinusOne),LI.push(255&II.arrays.length);for(const eI of II.arrays){LI.push((1&eI.arrayCompleteness)<<7|63&eI.nalUnitType),LI.push(eI.nalUnits.length>>8&255),LI.push(255&eI.nalUnits.length);for(const II of eI.nalUnits){LI.push(II.length>>8&255),LI.push(255&II.length);for(let eI=0;eI<II.length;eI++)LI.push(II[eI])}}return new Uint8Array(LI)})(II),aI=!0}}else{if(!LI)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const II=EL(LI.data);if(!II)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");XI.description=(II=>{const LI=[];LI.push(II.configurationVersion),LI.push(II.avcProfileIndication),LI.push(II.profileCompatibility),LI.push(II.avcLevelIndication),LI.push(252|3&II.lengthSizeMinusOne),LI.push(224|31&II.sequenceParameterSets.length);for(const eI of II.sequenceParameterSets){const II=eI.byteLength;LI.push(II>>8),LI.push(255&II);for(let AI=0;AI<II;AI++)LI.push(eI[AI])}LI.push(II.pictureParameterSets.length);for(const eI of II.pictureParameterSets){const II=eI.byteLength;LI.push(II>>8),LI.push(255&II);for(let AI=0;AI<II;AI++)LI.push(eI[AI])}if((100===II.avcProfileIndication||110===II.avcProfileIndication||122===II.avcProfileIndication||144===II.avcProfileIndication)&&null!==II.chromaFormat){QI(null!==II.bitDepthLumaMinus8),QI(null!==II.bitDepthChromaMinus8),QI(null!==II.sequenceParameterSetExt),LI.push(252|3&II.chromaFormat),LI.push(248|7&II.bitDepthLumaMinus8),LI.push(248|7&II.bitDepthChromaMinus8),LI.push(II.sequenceParameterSetExt.length);for(const eI of II.sequenceParameterSetExt){const II=eI.byteLength;LI.push(II>>8),LI.push(255&II);for(let AI=0;AI<II;AI++)LI.push(eI[AI])}}return new Uint8Array(LI)})(II),aI=!0}const KI=((II,LI)=>{const eI=II<0?-1:1;let AI=0,XI=1,aI=1,KI=0,SI=II=Math.abs(II);for(;;){const II=Math.floor(SI),fI=II*aI+AI,GI=II*KI+XI;if(GI>LI)return{num:eI*aI,den:KI};if(AI=aI,XI=KI,aI=fI,KI=GI,SI=1/(SI-II),!isFinite(SI))break}return{num:eI*aI,den:KI}})(1/(II.metadata.frameRate??RX),1e6).den,SI=XI.displayAspectWidth,fI=XI.displayAspectHeight,GI=void 0===SI||void 0===fI?{num:1,den:1}:JL({num:SI*XI.codedHeight,den:fI*XI.codedWidth}),uI="ap4h"===XI.codec||"ap4x"===XI.codec,yI={muxer:this,track:II,type:"video",info:{width:XI.codedWidth,height:XI.codedHeight,pixelAspectRatio:GI,decoderConfig:XI,requiresAnnexBTransformation:aI,hasAlphaChannel:uI},timescale:KI,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(yI),this.trackDatas.sort(((II,LI)=>II.track.id-LI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),yI}getAudioTrackData(II,LI,eI){const AI=this.trackDatas.find((LI=>LI.track===II));if(AI)return AI;je(eI,II.source._codec),QI(eI),QI(eI.decoderConfig);const XI={...eI.decoderConfig};let aI=!1;if("aac"===II.source._codec&&!XI.description){if(!LI)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const II=rX(Ve.tempFromBytes(LI.data));if(!II)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const eI=wL[II.samplingFrequencyIndex],AI=mL[II.channelConfiguration];if(void 0===eI||void 0===AI)throw new Error("Invalid ADTS frame header.");XI.description=UL({objectType:II.objectType,outputSampleRate:eI,outputNumberOfChannels:AI}),aI=!0}if(!LI){if("ac3"===II.source._codec||"eac3"===II.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===II.source._codec)throw new Error("DTS requires a priming packet.")}const KI={muxer:this,track:II,type:"audio",info:{numberOfChannels:eI.decoderConfig.numberOfChannels,sampleRate:eI.decoderConfig.sampleRate,decoderConfig:XI,requiresPcmTransformation:!this.isFragmented&&he.includes(II.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:aI,primingPacket:LI},timescale:XI.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0};return this.trackDatas.push(KI),this.trackDatas.sort(((II,LI)=>II.track.id-LI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),KI}getSubtitleTrackData(II,LI){const eI=this.trackDatas.find((LI=>LI.track===II));if(eI)return eI;Qe(LI),QI(LI),QI(LI.config);const AI={muxer:this,track:II,type:"subtitle",info:{config:LI.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:II.source._nominalBitrate??II.metadata.averageBitrate??0,maxBitrate:II.source._nominalBitrate??II.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(AI),this.trackDatas.sort(((II,LI)=>II.track.id-LI.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),AI}async addEncodedVideoPacket(II,LI,eI){const AI=await this.mutex.acquire();try{const AI=this.getVideoTrackData(II,LI,eI);let XI=LI.data;if(AI.info.requiresAnnexBTransformation){const II=[...jL(XI)].map((II=>XI.subarray(II.offset,II.offset+II.length)));if(0===II.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");XI=VL(II,4)}this.validateTimestamp(AI.track,LI.timestamp,"key"===LI.type);const aI=this.createSampleForTrack(AI,XI,LI.timestamp,LI.duration,LI.type);await this.registerSample(AI,aI)}finally{AI()}}async addEncodedAudioPacket(II,LI,eI){const AI=await this.mutex.acquire();try{const AI=this.getAudioTrackData(II,LI,eI);let XI=LI.data;if(AI.info.requiresAdtsStripping){const II=rX(Ve.tempFromBytes(XI));if(!II)throw new Error("Expected ADTS frame, didn\'t get one.");const LI=null===II.crcCheck?7:9;XI=XI.subarray(LI)}this.validateTimestamp(AI.track,LI.timestamp,"key"===LI.type);let aI=LI.timestamp,KI=LI.duration;if(AI.info.requiresPcmTransformation){const II=We(AI.info.decoderConfig.codec).sampleSize*AI.info.numberOfChannels;if(KI=XI.byteLength/II/AI.info.sampleRate,null!==AI.info.expectedNextPcmPacketTimestamp){const II=aI-AI.info.expectedNextPcmPacketTimestamp;if(II<.01)aI=AI.info.expectedNextPcmPacketTimestamp;else{const LI=await this.padWithSilence(AI,AI.info.expectedNextPcmPacketTimestamp,II);aI=AI.info.expectedNextPcmPacketTimestamp+LI}}AI.info.expectedNextPcmPacketTimestamp=aI+KI}const SI=this.createSampleForTrack(AI,XI,aI,KI,LI.type);await this.registerSample(AI,SI)}finally{AI()}}async padWithSilence(II,LI,eI){const AI=tX(eI,II.timescale);if(eI=AI/II.timescale,AI>0){const{sampleSize:XI,silentValue:aI}=We(II.info.decoderConfig.codec),KI=AI*II.info.numberOfChannels,SI=new Uint8Array(XI*KI).fill(aI),fI=this.createSampleForTrack(II,new Uint8Array(SI.buffer),LI,eI,"key");await this.registerSample(II,fI)}return eI}async addSubtitleCue(II,LI,eI){const AI=await this.mutex.acquire();try{const AI=this.getSubtitleTrackData(II,eI);this.validateTimestamp(AI.track,LI.timestamp,!0),"webvtt"===II.source._codec&&(AI.cueQueue.push(LI),await this.processWebVTTCues(AI,LI.timestamp))}finally{AI()}}async processWebVTTCues(II,LI){for(;II.cueQueue.length>0;){II.lastCueEndTimestamp??=Math.min(0,II.cueQueue[0].timestamp);const eI=new Set([]);for(const fI of II.cueQueue)QI(fI.timestamp<=LI),QI(II.lastCueEndTimestamp<=fI.timestamp+fI.duration),eI.add(Math.max(fI.timestamp,II.lastCueEndTimestamp)),eI.add(fI.timestamp+fI.duration);const AI=[...eI].sort(((II,LI)=>II-LI)),XI=AI[0],aI=AI[1]??XI;if(LI<aI)break;if(II.lastCueEndTimestamp<XI){this.auxWriter.seek(0);const LI=BX();this.auxBoxWriter.writeBox(LI);const eI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),AI=this.createSampleForTrack(II,eI,II.lastCueEndTimestamp,XI-II.lastCueEndTimestamp,"key");await this.registerSample(II,AI),II.lastCueEndTimestamp=XI}this.auxWriter.seek(0);for(let LI=0;LI<II.cueQueue.length;LI++){const eI=II.cueQueue[LI];if(eI.timestamp>=aI)break;qe.lastIndex=0;const AI=qe.test(eI.text),KI=eI.timestamp+eI.duration;let SI=II.cueToSourceId.get(eI);if(void 0===SI&&aI<KI&&(SI=II.nextSourceId++,II.cueToSourceId.set(eI,SI)),eI.notes){const II=pX(eI.notes);this.auxBoxWriter.writeBox(II)}const fI=hX(eI.text,AI?XI:null,eI.identifier??null,eI.settings??null,SI??null);this.auxBoxWriter.writeBox(fI),KI===aI&&II.cueQueue.splice(LI--,1)}const KI=this.auxTarget._getSlice(0,this.auxWriter.getPos()),SI=this.createSampleForTrack(II,KI,XI,aI-XI,"key");await this.registerSample(II,SI),II.lastCueEndTimestamp=aI}}createSampleForTrack(II,LI,eI,AI,XI){return{timestamp:eI,decodeTimestamp:eI,duration:AI,data:LI,size:LI.byteLength,type:XI,timescaleUnitsToNextSample:tX(AI,II.timescale)}}processTimestamps(II,LI){if(0===II.timestampProcessingQueue.length)return;if("audio"===II.type&&II.info.requiresPcmTransformation){QI(!this.isFragmented),II.startTimestampOffset??=II.timestampProcessingQueue[0].timestamp;let LI=0;for(let eI=0;eI<II.timestampProcessingQueue.length;eI++){const AI=II.timestampProcessingQueue[eI];LI+=tX(AI.duration,II.timescale)}if(0===II.timeToSampleTable.length)II.timeToSampleTable.push({sampleCount:LI,sampleDelta:1});else{rI(II.timeToSampleTable).sampleCount+=LI}return void(II.timestampProcessingQueue.length=0)}const eI=II.timestampProcessingQueue.map((II=>II.timestamp)).sort(((II,LI)=>II-LI));this.isFragmented?II.startTimestampOffset??=Math.min(eI[0],0):II.startTimestampOffset??=eI[0];for(let AI=0;AI<II.timestampProcessingQueue.length;AI++){const LI=II.timestampProcessingQueue[AI];LI.decodeTimestamp=eI[AI];const XI=tX(LI.timestamp-LI.decodeTimestamp,II.timescale),aI=tX(LI.duration,II.timescale);if(null!==II.lastTimescaleUnits){QI(II.lastSample);const eI=tX(LI.decodeTimestamp,II.timescale,!1),AI=Math.round(eI-II.lastTimescaleUnits);if(QI(AI>=0),II.lastTimescaleUnits+=AI,II.lastSample.timescaleUnitsToNextSample=AI,!this.isFragmented){let LI=rI(II.timeToSampleTable);if(QI(LI),1===LI.sampleCount){LI.sampleDelta=AI;const eI=II.timeToSampleTable[II.timeToSampleTable.length-2];eI&&eI.sampleDelta===AI&&(eI.sampleCount++,II.timeToSampleTable.pop(),LI=eI)}else LI.sampleDelta!==AI&&(LI.sampleCount--,II.timeToSampleTable.push(LI={sampleCount:1,sampleDelta:AI}));LI.sampleDelta===aI?LI.sampleCount++:II.timeToSampleTable.push({sampleCount:1,sampleDelta:aI});const eI=rI(II.compositionTimeOffsetTable);QI(eI),eI.sampleCompositionTimeOffset===XI?eI.sampleCount++:II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:XI})}}else II.lastTimescaleUnits=tX(LI.decodeTimestamp,II.timescale,!1),this.isFragmented||(II.timeToSampleTable.push({sampleCount:1,sampleDelta:aI}),II.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:XI}));II.lastSample=LI}if(II.timestampProcessingQueue.length=0,QI(II.lastSample),QI(null!==II.lastTimescaleUnits),void 0!==LI&&0===II.lastSample.timescaleUnitsToNextSample){QI("key"===LI.type);const eI=tX(LI.timestamp,II.timescale,!1),AI=Math.round(eI-II.lastTimescaleUnits);II.lastSample.timescaleUnitsToNextSample=AI}}async registerSample(II,LI){"key"===LI.type&&this.processTimestamps(II,LI),II.timestampProcessingQueue.push(LI),this.isFragmented?(II.sampleQueue.push(LI),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(II,LI):await this.addSampleToTrack(II,LI)}async addSampleToTrack(II,LI){if(!this.isFragmented&&(II.samples.push(LI),"reserve"===this.fastStart)){const LI=II.track.metadata.maximumPacketCount;if(QI(void 0!==LI),II.samples.length>LI)throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${LI}). Either add less packets or increase the maximum packet count.`)}let eI=!1;if(II.currentChunk){II.currentChunk.startTimestamp=Math.min(II.currentChunk.startTimestamp,LI.timestamp);const AI=LI.timestamp-II.currentChunk.startTimestamp;if(this.isFragmented){const XI=this.trackDatas.every((eI=>{if(II===eI)return"key"===LI.type;const AI=eI.sampleQueue[0];return AI?"key"===AI.type:eI.closed}));AI>=this.minimumFragmentDuration&&XI&&LI.timestamp>this.maxWrittenTimestamp&&(eI=!0,await this.finalizeFragment())}else eI=AI>=.5}else eI=!0;eI&&(II.currentChunk&&await this.finalizeCurrentChunk(II),II.currentChunk={startTimestamp:LI.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),QI(II.currentChunk),II.currentChunk.samples.push(LI),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,LI.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,LI.timestamp+LI.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,LI.timestamp))}async finalizeCurrentChunk(II){if(QI(!this.isFragmented),QI(this.writer),!II.currentChunk)return;II.finalizedChunks.push(II.currentChunk),this.finalizedChunks.push(II.currentChunk);let LI=II.currentChunk.samples.length;if("audio"===II.type&&II.info.requiresPcmTransformation&&(LI=II.currentChunk.samples.reduce(((LI,eI)=>LI+tX(eI.duration,II.timescale)),0)),0!==II.compactlyCodedChunkTable.length&&rI(II.compactlyCodedChunkTable).samplesPerChunk===LI||II.compactlyCodedChunkTable.push({firstChunk:II.finalizedChunks.length,samplesPerChunk:LI}),"in-memory"!==this.fastStart){II.currentChunk.offset=this.writer.getPos();for(const LI of II.currentChunk.samples)QI(LI.data),this.writer.write(LI.data),LI.data=null;await this.writer.flush()}else II.currentChunk.offset=0}async interleaveSamples(){let II=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(QI(this.isFragmented),II||this.allTracksAreKnown())II:for(;;){let LI=null,eI=1/0;for(const XI of this.trackDatas){if(!II&&0===XI.sampleQueue.length&&!XI.closed)break II;XI.sampleQueue.length>0&&XI.sampleQueue[0].timestamp<eI&&(LI=XI,eI=XI.sampleQueue[0].timestamp)}if(!LI)break;const AI=LI.sampleQueue.shift();await this.addSampleToTrack(LI,AI)}}async finalizeFragment(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(QI(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const II=this.initBoxWriter??this.boxWriter;QI(II),this.formatOptions.onMoov&&II.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const LI=BA(this);if(II.writeBox(LI),this.formatOptions.onMoov){const{data:LI,start:eI}=II.writer.stopTrackingWrites();this.formatOptions.onMoov(LI,eI)}if(this.isCmaf){QI(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new ge(this.writer);const II=this.boxWriter.measureBox(vA()),LI=this.boxWriter.measureBox(cA(this,0));this.segmentHeaderSize=II+LI,this.writer.seek(this.segmentHeaderSize)}}QI(this.writer),QI(this.boxWriter);const LI=this.trackDatas.filter((II=>II.currentChunk));if(0===LI.length)return void(II&&await this.writer.flush());const eI=this.nextFragmentNumber++,AI=fX(eI,LI),XI=this.writer.getPos(),aI=XI+this.boxWriter.measureBox(AI);let KI=aI+8,SI=1/0;for(let TI=0;TI<LI.length;TI++){const II=LI[TI];QI(II.currentChunk),QI(null!==II.startTimestampOffset),II.currentChunk.offset=KI,II.currentChunk.moofOffset=XI,II.currentChunk.trafIndex=TI,II.currentChunk.startTimestamp-=II.startTimestampOffset;for(const LI of II.currentChunk.samples)KI+=LI.size,LI.timestamp-=II.startTimestampOffset,LI.decodeTimestamp-=II.startTimestampOffset;SI=Math.min(SI,II.currentChunk.startTimestamp)}const fI=KI-aI,GI=fI>=2**32;if(GI)for(const TI of LI)TI.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const uI=fX(eI,LI);if(this.boxWriter.writeBox(uI),this.formatOptions.onMoof){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(II,LI,SI)}QI(this.writer.getPos()===aI),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const yI=JA(GI);yI.size=fI,this.boxWriter.writeBox(yI),this.writer.seek(aI+(GI?16:8));for(const TI of LI)for(const II of TI.currentChunk.samples)this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,LI)}for(const TI of LI)TI.finalizedChunks.push(TI.currentChunk),this.finalizedChunks.push(TI.currentChunk),TI.currentChunk=null;II&&await this.writer.flush()}async registerSampleFastStartReserve(II,LI){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(II,LI)):II.sampleQueue.push(LI)}async createFastStartReserveMdat(){QI(this.writer),QI(this.boxWriter),this.ensureOneEnabledTrack();const II=BA(this),LI=this.boxWriter.measureBox(II)+this.computeSampleTableSizeUpperBound()+4096;QI(null!==this.ftypSize),this.writer.seek(this.ftypSize+LI),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=JA(!0),this.boxWriter.writeBox(this.mdat);for(const eI of this.trackDatas){for(const II of eI.sampleQueue)await this.addSampleToTrack(eI,II);eI.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){QI("reserve"===this.fastStart);let II=0;for(const LI of this.trackDatas){const eI=LI.track.metadata.maximumPacketCount;QI(void 0!==eI),II+=8*Math.ceil(2/3*eI),II+=4*eI,II+=8*Math.ceil(2/3*eI),II+=12*Math.ceil(2/3*eI),II+=4*eI,II+=8*eI}return II}async onTrackClose(II){const LI=await this.mutex.acquire(),eI=this.trackDatas.find((LI=>LI.track===II));eI&&(eI.closed=!0,"subtitle"===eI.type&&"webvtt"===II.source._codec&&await this.processWebVTTCues(eI,1/0),this.processTimestamps(eI)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),LI()}ensureOneEnabledTrack(){for(const II of["video","audio","subtitle"]){const LI=this.trackDatas.filter((LI=>LI.type===II));if(0===LI.length)continue;if(!LI.some((II=>!1!==II.track.metadata.disposition?.default))){const II=LI[0];II.track.metadata.disposition={...II.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){QI(this.isFragmented);const II=await this.mutex.acquire();try{for(const II of this.trackDatas)"subtitle"===II.type&&"webvtt"===II.track.source._codec&&await this.processWebVTTCues(II,1/0),this.processTimestamps(II);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{II()}}async finalize(){const II=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const eI of this.trackDatas)eI.closed=!0,"subtitle"===eI.type&&"webvtt"===eI.track.source._codec&&await this.processWebVTTCues(eI,1/0),this.processTimestamps(eI);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const eI of this.trackDatas){await this.finalizeCurrentChunk(eI);const II=gX(eI);if(II>0){let LI=0;for(const II of eI.samples)LI+=II.size;eI.avgBitrate=Math.round(8*LI/II)}else eI.avgBitrate=0;let LI=0,AI=0,XI=0;for(let aI=0;aI<eI.samples.length;aI++){const II=eI.samples[aI];for(AI+=II.size;II.decodeTimestamp-eI.samples[LI].decodeTimestamp>=1;)AI-=eI.samples[LI].size,LI++;XI=Math.max(XI,AI)}if(eI.maxBitrate=8*XI,null!==eI.startTimestampOffset)for(let aI=0;aI<eI.samples.length;aI++){const II=eI.samples[aI];II.timestamp-=eI.startTimestampOffset,II.decodeTimestamp-=eI.startTimestampOffset}}if(QI(this.writer),QI(this.boxWriter),"in-memory"===this.fastStart){let II;this.mdat=JA(!1);for(let eI=0;eI<2;eI++){const LI=BA(this),eI=this.boxWriter.measureBox(LI);II=this.boxWriter.measureBox(this.mdat);let AI=this.writer.getPos()+eI+II;for(const XI of this.finalizedChunks){XI.offset=AI;for(const{data:LI}of XI.samples)QI(LI),AI+=LI.byteLength,II+=LI.byteLength}if(AI<2**32)break;II>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const LI=BA(this);if(this.boxWriter.writeBox(LI),this.formatOptions.onMoov){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,LI)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=II,this.boxWriter.writeBox(this.mdat);for(const eI of this.finalizedChunks)for(const II of eI.samples)QI(II.data),this.writer.write(II.data),II.data=null;if(this.formatOptions.onMdat){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,LI)}}else if(this.isFragmented)if(this.isCmaf){const II=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(vA()),this.boxWriter.writeBox(cA(this,II))}else{const II=this.writer.getPos(),eI=(LI=this.trackDatas,TA("mfra",void 0,[...LI.map(cX),JX()]));this.boxWriter.writeBox(eI);const AI=this.writer.getPos()-II;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(AI)}else{QI(this.mdat);const II=this.boxWriter.offsets.get(this.mdat);QI(void 0!==II);const LI=this.writer.getPos()-II;if(this.mdat.size=LI,this.mdat.largeSize=LI>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(II,LI)}const eI=BA(this);if("reserve"===this.fastStart){QI(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eI);const II=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:II})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(eI);if(this.formatOptions.onMoov){const{data:II,start:LI}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(II,LI)}}var LI;II()}}var bX;!function(II){II[II.EBML=440786851]="EBML",II[II.EBMLVersion=17030]="EBMLVersion",II[II.EBMLReadVersion=17143]="EBMLReadVersion",II[II.EBMLMaxIDLength=17138]="EBMLMaxIDLength",II[II.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",II[II.DocType=17026]="DocType",II[II.DocTypeVersion=17031]="DocTypeVersion",II[II.DocTypeReadVersion=17029]="DocTypeReadVersion",II[II.Void=236]="Void",II[II.Segment=408125543]="Segment",II[II.SeekHead=290298740]="SeekHead",II[II.Seek=19899]="Seek",II[II.SeekID=21419]="SeekID",II[II.SeekPosition=21420]="SeekPosition",II[II.Duration=17545]="Duration",II[II.Info=357149030]="Info",II[II.TimestampScale=2807729]="TimestampScale",II[II.MuxingApp=19840]="MuxingApp",II[II.WritingApp=22337]="WritingApp",II[II.Tracks=374648427]="Tracks",II[II.TrackEntry=174]="TrackEntry",II[II.TrackNumber=215]="TrackNumber",II[II.TrackUID=29637]="TrackUID",II[II.TrackType=131]="TrackType",II[II.FlagEnabled=185]="FlagEnabled",II[II.FlagDefault=136]="FlagDefault",II[II.FlagForced=21930]="FlagForced",II[II.FlagOriginal=21934]="FlagOriginal",II[II.FlagHearingImpaired=21931]="FlagHearingImpaired",II[II.FlagVisualImpaired=21932]="FlagVisualImpaired",II[II.FlagCommentary=21935]="FlagCommentary",II[II.FlagLacing=156]="FlagLacing",II[II.Name=21358]="Name",II[II.Language=2274716]="Language",II[II.LanguageBCP47=2274717]="LanguageBCP47",II[II.CodecID=134]="CodecID",II[II.CodecPrivate=25506]="CodecPrivate",II[II.CodecDelay=22186]="CodecDelay",II[II.SeekPreRoll=22203]="SeekPreRoll",II[II.DefaultDuration=2352003]="DefaultDuration",II[II.Video=224]="Video",II[II.PixelWidth=176]="PixelWidth",II[II.PixelHeight=186]="PixelHeight",II[II.DisplayWidth=21680]="DisplayWidth",II[II.DisplayHeight=21690]="DisplayHeight",II[II.DisplayUnit=21682]="DisplayUnit",II[II.AlphaMode=21440]="AlphaMode",II[II.Audio=225]="Audio",II[II.SamplingFrequency=181]="SamplingFrequency",II[II.Channels=159]="Channels",II[II.BitDepth=25188]="BitDepth",II[II.SimpleBlock=163]="SimpleBlock",II[II.BlockGroup=160]="BlockGroup",II[II.Block=161]="Block",II[II.BlockAdditions=30113]="BlockAdditions",II[II.BlockMore=166]="BlockMore",II[II.BlockAdditional=165]="BlockAdditional",II[II.BlockAddID=238]="BlockAddID",II[II.BlockDuration=155]="BlockDuration",II[II.ReferenceBlock=251]="ReferenceBlock",II[II.Cluster=524531317]="Cluster",II[II.Timestamp=231]="Timestamp",II[II.Cues=475249515]="Cues",II[II.CuePoint=187]="CuePoint",II[II.CueTime=179]="CueTime",II[II.CueTrackPositions=183]="CueTrackPositions",II[II.CueTrack=247]="CueTrack",II[II.CueClusterPosition=241]="CueClusterPosition",II[II.Colour=21936]="Colour",II[II.MatrixCoefficients=21937]="MatrixCoefficients",II[II.TransferCharacteristics=21946]="TransferCharacteristics",II[II.Primaries=21947]="Primaries",II[II.Range=21945]="Range",II[II.Projection=30320]="Projection",II[II.ProjectionType=30321]="ProjectionType",II[II.ProjectionPoseYaw=30323]="ProjectionPoseYaw",II[II.ProjectionPosePitch=30324]="ProjectionPosePitch",II[II.ProjectionPoseRoll=30325]="ProjectionPoseRoll",II[II.Attachments=423732329]="Attachments",II[II.AttachedFile=24999]="AttachedFile",II[II.FileDescription=18046]="FileDescription",II[II.FileName=18030]="FileName",II[II.FileMediaType=18016]="FileMediaType",II[II.FileData=18012]="FileData",II[II.FileUID=18094]="FileUID",II[II.Chapters=272869232]="Chapters",II[II.Tags=307544935]="Tags",II[II.Tag=29555]="Tag",II[II.Targets=25536]="Targets",II[II.TargetTypeValue=26826]="TargetTypeValue",II[II.TargetType=25546]="TargetType",II[II.TagTrackUID=25541]="TagTrackUID",II[II.TagEditionUID=25545]="TagEditionUID",II[II.TagChapterUID=25540]="TagChapterUID",II[II.TagAttachmentUID=25542]="TagAttachmentUID",II[II.SimpleTag=26568]="SimpleTag",II[II.TagName=17827]="TagName",II[II.TagLanguage=17530]="TagLanguage",II[II.TagString=17543]="TagString",II[II.TagBinary=17541]="TagBinary",II[II.ContentEncodings=28032]="ContentEncodings",II[II.ContentEncoding=25152]="ContentEncoding",II[II.ContentEncodingOrder=20529]="ContentEncodingOrder",II[II.ContentEncodingScope=20530]="ContentEncodingScope",II[II.ContentCompression=20532]="ContentCompression",II[II.ContentCompAlgo=16980]="ContentCompAlgo",II[II.ContentCompSettings=16981]="ContentCompSettings",II[II.ContentEncryption=20533]="ContentEncryption"}(bX||(bX={}));bX.EBML,bX.Segment,bX.SeekHead,bX.Info,bX.Cluster,bX.Tracks,bX.Cues,bX.Attachments,bX.Chapters,bX.Tags;const kX=new Uint32Array(256);for(let ia=0;ia<256;ia++){let II=ia<<24;for(let LI=0;LI<8;LI++)II=2147483648&II?II<<1^79764919:II<<1;kX[ia]=II>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const oX=new Uint32Array(256);for(let ia=0;ia<256;ia++){let II=ia<<24;for(let LI=0;LI<8;LI++)II=2147483648&II?II<<1^79764919:II<<1;oX[ia]=II>>>0&4294967295}const Ia=II=>{let LI=4294967295;for(let eI=0;eI<II.length;eI++){const AI=II[eI];LI=(LI<<8^oX[LI>>>24^AI])>>>0}return LI},La=new Uint8Array(16);{const II=PI(La);La[0]=0,II.setUint16(1,45069,!1),II.setUint16(3,1,!1),La[5]=193,La[6]=0,La[7]=0,II.setUint16(8,1,!1),II.setUint16(10,61440,!1),II.setUint32(12,Ia(La.subarray(0,12)),!1)}const ea=new Uint8Array(0);class Aa{constructor(II,LI,eI,AI){let XI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,aI=arguments.length>5?arguments[5]:void 0,KI=arguments.length>6?arguments[6]:void 0;if(this.data=II,this.type=LI,this.timestamp=eI,this.duration=AI,this.sequenceNumber=XI,II===ea&&void 0===aI)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===aI&&(aI=II.byteLength),!(II instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==LI&&"delta"!==LI)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(eI))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(AI)||AI<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(XI))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(aI)||aI<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==KI&&("object"!==typeof KI||!KI))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==KI?.alpha&&!(KI.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==KI?.alphaByteLength&&(!Number.isInteger(KI.alphaByteLength)||KI.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=aI,this.sideData=KI??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ea}get microsecondTimestamp(){return Math.trunc(yL*this.timestamp)}get microsecondDuration(){return Math.trunc(yL*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:II,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(II,LI){if(!(II instanceof EncodedVideoChunk||II instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const eI=new Uint8Array(II.byteLength);return II.copyTo(eI),new Aa(eI,II.type,II.timestamp/1e6,(II.duration??0)/1e6,void 0,void 0,LI)}clone(II){if(void 0!==II&&("object"!==typeof II||null===II))throw new TypeError("options, when provided, must be an object.");if(void 0!==II?.data&&!(II.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==II?.type&&"key"!==II.type&&"delta"!==II.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==II?.timestamp&&!Number.isFinite(II.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==II?.duration&&!Number.isFinite(II.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==II?.sequenceNumber&&!Number.isFinite(II.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==II?.sideData&&("object"!==typeof II.sideData||null===II.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Aa(II?.data??this.data,II?.type??this.type,II?.timestamp??this.timestamp,II?.duration??this.duration,II?.sequenceNumber??this.sequenceNumber,this.byteLength,II?.sideData??this.sideData)}}var Xa;!function(II){II[II.PCM=1]="PCM",II[II.IEEE_FLOAT=3]="IEEE_FLOAT",II[II.ALAW=6]="ALAW",II[II.MULAW=7]="MULAW",II[II.EXTENSIBLE=65534]="EXTENSIBLE"}(Xa||(Xa={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let aa=-1/0,Ka=-1/0,Sa=null;"undefined"!==typeof FinalizationRegistry&&(Sa=new FinalizationRegistry((II=>{const LI=performance.now();"video"===II.type?(LI-aa>=1e3&&(nL._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),aa=LI),"undefined"!==typeof VideoFrame&&II.data instanceof VideoFrame&&II.data.close()):(LI-Ka>=1e3&&(nL._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Ka=LI),"undefined"!==typeof AudioData&&II.data instanceof AudioData&&II.data.close())})));const fa=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(fa);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ga{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(II){}close(){if(this._closingPromise)return;const II=this._connectedTrack;if(!II)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===II.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==II.output.state&&"finalized"!==II.output.state&&II.output._muxer.onTrackClose(II)})()}async _flushOrWaitForOngoingClose(II){return this._closingPromise??=(async()=>{await this._flushAndClose(II),this._closed=!0})()}}class ua extends Ga{constructor(II){if(super(),!Be.includes(II))throw new TypeError(`Invalid video codec \'${II}\'. Must be one of: ${Be.join(", ")}.`);this._codec=II}}const ya=(II,LI)=>{if(II.metadata.hasOnlyKeyPackets&&"key"!==LI.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Ta extends ua{constructor(II){super(II)}add(II,LI){if(!(II instanceof Aa))throw new TypeError("packet must be an EncodedPacket.");if(II.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==LI&&(!LI||"object"!==typeof LI))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),ya(this._connectedTrack,II),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,II,LI)}}class Ha extends Ga{constructor(II){if(super(),!ze.includes(II))throw new TypeError(`Invalid audio codec \'${II}\'. Must be one of: ${ze.join(", ")}.`);this._codec=II}}class va extends Ga{constructor(II){if(super(),!de.includes(II))throw new TypeError(`Invalid subtitle codec \'${II}\'. Must be one of: ${de.join(", ")}.`);this._codec=II}}class ca{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((II=>Be.includes(II)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((II=>ze.includes(II)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((II=>de.includes(II)))}_codecUnsupportedHint(II){return""}_isFragmentedIsobmff(){return!1}}class Ja extends ca{constructor(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(void 0!==II.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(II.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==II.minimumFragmentDuration&&(!cL(II.minimumFragmentDuration)||II.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==II.onFtyp&&"function"!==typeof II.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==II.onMoov&&"function"!==typeof II.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==II.onMdat&&"function"!==typeof II.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==II.onMoof&&"function"!==typeof II.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==II.metadataFormat&&!["mdir","mdta","udta","auto"].includes(II.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=II}getSupportedTrackCounts(){const II=2**32-1;return{video:{min:0,max:II},audio:{min:0,max:II},subtitle:{min:0,max:II},total:{min:0,max:II}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(II){return new PX(II,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Ba extends Ja{constructor(II){super(II)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Be,...pe,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...de]}_codecUnsupportedHint(II){return(new pa).getSupportedCodecs().includes(II)?" Switching to MOV will grant support for this codec.":""}}class ha extends Ja{constructor(II){super(II)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Be,...pe,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...de]}}class pa extends Ja{constructor(II){super(II)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Be,...ze]}_codecUnsupportedHint(II){return(new Ba).getSupportedCodecs().includes(II)?" Switching to MP4 will grant support for this codec.":""}}const za=["video","audio","subtitle"];class da{constructor(II,LI,eI,AI,XI){this.id=II,this.output=LI,this.type=eI,this.source=AI,this.metadata=XI}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(II){if(!(II instanceof da))throw new TypeError("other must be an OutputTrack.");if(this===II)return!1;const LI=BL(this.metadata.group),eI=BL(II.metadata.group);for(const AI of LI){if(this.type!==II.type&&eI.some((II=>AI===II)))return!0;if(eI.some((II=>AI._pairedGroups.has(II))))return!0}return!1}}class Ca extends da{constructor(II,LI,eI,AI){super(II,LI,"video",eI,AI)}}class wa extends da{constructor(II,LI,eI,AI){super(II,LI,"audio",eI,AI)}}class ma extends da{constructor(II,LI,eI,AI){super(II,LI,"subtitle",eI,AI)}}class Ua{constructor(){this._pairedGroups=new Set}pairWith(II){if(!(II instanceof Ua))throw new TypeError("other must be an OutputTrackGroup.");if(this===II)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(II),II._pairedGroups.add(this)}}const sa=II=>{if(!II||"object"!==typeof II)throw new TypeError("metadata must be an object.");if(void 0!==II.languageCode&&(LI=II.languageCode,!uL.test(LI)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var LI;if(void 0!==II.name&&"string"!==typeof II.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==II.disposition&&(II=>{if(!II||"object"!==typeof II)throw new TypeError("disposition must be an object.");if(void 0!==II.default&&"boolean"!==typeof II.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==II.primary&&"boolean"!==typeof II.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==II.forced&&"boolean"!==typeof II.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==II.original&&"boolean"!==typeof II.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==II.commentary&&"boolean"!==typeof II.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==II.hearingImpaired&&"boolean"!==typeof II.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==II.visuallyImpaired&&"boolean"!==typeof II.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(II.disposition),void 0!==II.maximumPacketCount&&(!Number.isInteger(II.maximumPacketCount)||II.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==II.bitrate&&(!Number.isFinite(II.bitrate)||II.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==II.averageBitrate&&(!Number.isFinite(II.averageBitrate)||II.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==II.group&&!(II.group instanceof Ua)&&(!Array.isArray(II.group)||II.group.some((II=>!(II instanceof Ua)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Wa extends hL{get target(){const II="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(II);const LI=this._getRootTarget();if(HL(LI))throw new TypeError(II);return LI}constructor(II){if(super(),this.state="pending",this.defaultTrackGroup=new Ua,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new XL,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!II||"object"!==typeof II)throw new TypeError("options must be an object.");if(!(II.format instanceof ca))throw new TypeError("options.format must be an OutputFormat.");if(!(II.target instanceof jX||II.target instanceof YX))throw new TypeError("options.target must be a Target or a PathedTarget.");if(II.target instanceof jX&&this._rememberTarget(II.target),void 0!==II.initTarget&&!(II.initTarget instanceof jX)&&"function"!==typeof II.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==II.onFinalize&&"function"!==typeof II.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=II.format,this.Py=II.target,this._onFinalize=II.onFinalize??null,this._initTarget=II.initTarget??null,this._initTarget instanceof jX&&this._rememberTarget(this._initTarget),this._muxer=II.format._createMuxer(this)}_getTargetValidated(II){QI(this.Py instanceof YX);const LI=this.Py.getTarget(II),eI=II=>{if(!(II instanceof jX))throw new TypeError("getTarget must return a Target.");return II};return HL(LI)?LI.then(eI):eI(LI)}async _getTarget(II){QI(this.Py instanceof YX);const LI=await this._getTargetValidated(II);return this._emit("target",{target:LI,request:II,isRoot:II.isRoot}),"canceled"===this.state?await LI._close():this._rememberTarget(LI),LI}_rememberTarget(II){this._unfinalizedTargets.add(II),II.on("finalized",(()=>this._unfinalizedTargets.delete(II)),{once:!0})}async _getInitTarget(){if(QI(null!==this._initTarget),this._initTarget instanceof jX)return this._initTarget;const II=await this._initTarget();return"canceled"===this.state?await II._close():this._rememberTarget(II),II}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.Py instanceof jX)return this._emit("target",{target:this.Py,request:null,isRoot:!0}),this._rootTarget=this.Py,this.Py;const II={path:this.Py.rootPath,isRoot:!0,mimeType:this.format.mimeType},LI=this._getTargetValidated(II),eI=LI=>("canceled"===this.state?LI._close():this._rememberTarget(LI),this._emit("target",{target:LI,request:II,isRoot:!0}),this._rootTarget=LI,LI);return HL(LI)?this._rootTargetPromise=LI.then(eI):eI(LI)}_getRootWriter(II){return this._rootWriterPromise??=(async()=>{const LI=await this._getRootTarget(),eI=new ZX(LI,"boolean"===typeof II?II:II(LI));return eI.start(),eI})()}addVideoTrack(II){let LI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof ua))throw new TypeError("source must be a VideoSource.");if(sa(LI),void 0!==LI.rotation&&![0,90,180,270].includes(LI.rotation))throw new TypeError(`Invalid video rotation: ${LI.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==LI.flip&&"boolean"!==typeof LI.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==LI.transformationMatrix&&(!Array.isArray(LI.transformationMatrix)||9!==LI.transformationMatrix.length||!LI.transformationMatrix.every((II=>Number.isFinite(II)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==LI.frameRate&&(!Number.isFinite(LI.frameRate)||LI.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${LI.frameRate}. Must be a positive number.`);if(void 0!==LI.hasOnlyKeyPackets&&"boolean"!==typeof LI.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==LI.canBeTransparent&&"boolean"!==typeof LI.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==LI.decoderConfig&&Ne({decoderConfig:LI.decoderConfig},II._codec),void 0!==LI.primingPacket){if(!(LI.primingPacket instanceof Aa))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===LI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eI={...LI};return eI.group??=this.defaultTrackGroup,this._addTrack(new Ca(this.tracks.length+1,this,II,eI))}addAudioTrack(II){let LI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof Ha))throw new TypeError("source must be an AudioSource.");if(sa(LI),void 0!==LI.decoderConfig&&je({decoderConfig:LI.decoderConfig},II._codec),void 0!==LI.primingPacket){if(!(LI.primingPacket instanceof Aa))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===LI.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const eI={...LI};return eI.group??=this.defaultTrackGroup,this._addTrack(new wa(this.tracks.length+1,this,II,eI))}addSubtitleTrack(II){let LI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(II instanceof va))throw new TypeError("source must be a SubtitleSource.");sa(LI);const eI={...LI};return eI.group??=this.defaultTrackGroup,this._addTrack(new ma(this.tracks.length+1,this,II,eI))}setMetadataTags(II){if((II=>{if(!II||"object"!==typeof II)throw new TypeError("tags must be an object.");if(void 0!==II.title&&"string"!==typeof II.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==II.description&&"string"!==typeof II.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==II.artist&&"string"!==typeof II.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==II.album&&"string"!==typeof II.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==II.albumArtist&&"string"!==typeof II.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==II.trackNumber&&(!Number.isInteger(II.trackNumber)||II.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==II.tracksTotal&&(!Number.isInteger(II.tracksTotal)||II.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==II.discNumber&&(!Number.isInteger(II.discNumber)||II.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==II.discsTotal&&(!Number.isInteger(II.discsTotal)||II.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==II.genre&&"string"!==typeof II.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==II.date&&(!(II.date instanceof Date)||Number.isNaN(II.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==II.beatsPerMinute&&(!Number.isInteger(II.beatsPerMinute)||II.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==II.lyrics&&"string"!==typeof II.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==II.images){if(!Array.isArray(II.images))throw new TypeError("tags.images, when provided, must be an array.");for(const LI of II.images){if(!LI||"object"!==typeof LI)throw new TypeError("Each image in tags.images must be an object.");if(!(LI.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof LI.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(LI.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==II.comment&&"string"!==typeof II.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==II.raw){if(!II.raw||"object"!==typeof II.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const LI of Object.values(II.raw))if(null!==LI&&"string"!==typeof LI&&(!Array.isArray(LI)||!LI.every((II=>"string"===typeof II)))&&!(LI instanceof Uint8Array)&&!(LI instanceof zL)&&!(LI instanceof dL)&&!pL(LI))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(II),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=II}_addTrack(II){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(II.source._connectedTrack)throw new Error("Source is already used for a track.");const LI=this.format.getSupportedTrackCounts(),eI=this.tracks.reduce(((LI,eI)=>LI+(eI.type===II.type?1:0)),0),AI=LI[II.type].max;if(eI===AI)throw new Error(0===AI?`${this.format._name} does not support ${II.type} tracks.`:`${this.format._name} does not support more than ${AI} ${II.type} track`+(1===AI?"":"s")+".");const XI=LI.total.max;if(this.tracks.length===XI)throw new Error(`${this.format._name} does not support more than ${XI} tracks`+(1===XI?"":"s")+" in total.");if(II.isVideoTrack()){const LI=this.format.getSupportedVideoCodecs();if(0===LI.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!LI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${LI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isAudioTrack()){const LI=this.format.getSupportedAudioCodecs();if(0===LI.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!LI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${LI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}else if(II.isSubtitleTrack()){const LI=this.format.getSupportedSubtitleCodecs();if(0===LI.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(II.source._codec));if(!LI.includes(II.source._codec))throw new Error(`Codec \'${II.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${LI.map((II=>`\'${II}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(II.source._codec))}return this.tracks.push(II),II.source._connectedTrack=II,II}hasEnoughTracks(){const II=this.format.getSupportedTrackCounts();for(const eI of za){if(this.tracks.reduce(((II,LI)=>II+(LI.type===eI?1:0)),0)<II[eI].min)return!1}const LI=II.total.min;return!(this.tracks.length<LI)}async start(){const II=this.format.getSupportedTrackCounts();for(const eI of za){const LI=this.tracks.reduce(((II,LI)=>II+(LI.type===eI?1:0)),0),AI=II[eI].min;if(LI<AI)throw new Error(AI===II[eI].max?`${this.format._name} requires exactly ${AI} ${eI} track${1===AI?"":"s"}.`:`${this.format._name} requires at least ${AI} ${eI} track${1===AI?"":"s"}.`)}const LI=II.total.min;if(this.tracks.length<LI)throw new Error(LI===II.total.max?`${this.format._name} requires exactly ${LI} track`+(1===LI?"":"s")+".":`${this.format._name} requires at least ${LI} track`+(1===LI?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(nL._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const II=this._mutex.acquire();try{await this._muxer.start();const II=this.tracks.map((II=>II.source._start()));await Promise.all(II)}finally{(await II)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!0)));await Promise.all(II),await Promise.all([...this._unfinalizedTargets].map((II=>II._close()))),this._unfinalizedTargets.clear()}finally{II()}})():void("finalized"===this.state&&nL._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(nL._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const II=await this._mutex.acquire();try{const II=this.tracks.map((II=>II.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(II),await this._muxer.finalize(),this._rootWriterPromise){const II=await this._rootWriterPromise;II.finalized||(await II.flush(),await II.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(LI){throw this.state="canceled",LI}finally{await Promise.all([...this._unfinalizedTargets].map((II=>II._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),II()}})()}}class Fa{constructor(II,LI,eI,AI,XI){this.frameDurationS=eI,this.onFragment=XI,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=LI,this.lastTimestampUs=LI;const aI=II=>{this.boxes.push(II)};this.output=new Wa({format:new Ba({fastStart:"fragmented",minimumFragmentDuration:AI,onFtyp:aI,onMoov:aI,onMoof:aI,onMdat:II=>{aI(II),this.fragmentDone()}}),target:new EX}),this.source=new Ta(II),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(II,LI){const eI=new Uint8Array(II.byteLength);II.copyTo(eI),this.addData(eI,II.type,II.timestamp,LI)}addData(II,LI,eI,AI){const XI=new Aa(II,LI,(eI-this.firstTimestampUs)/1e6,this.frameDurationS),aI=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,eI),this.pending=this.pending.then((()=>(this.addingTimestampUs=eI,this.source.add(XI,aI?{decoderConfig:AI}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var II;const LI=la(this.boxes);this.boxes=[],this.onFragment({bytes:LI,endUs:null!==(II=this.addingTimestampUs)&&void 0!==II?II:this.lastTimestampUs+1e6*this.frameDurationS})}}function la(II){const LI=new Uint8Array(II.reduce(((II,LI)=>II+LI.byteLength),0));let eI=0;for(const AI of II)LI.set(AI,eI),eI+=AI.byteLength;return LI}class na{constructor(II,LI,eI,AI){this.plan=II,this.emit=eI,this.onSlotsLow=AI,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=LI}get partCount(){return this.nextIndex}addFragment(II){let{bytes:LI,endUs:eI}=II;this.pendingBytes>0&&this.pendingBytes+LI.byteLength>this.plan.maxBytes&&this.emitPending();let AI=0;for(;LI.byteLength-AI>this.plan.maxBytes-this.pendingBytes;){const II=this.plan.maxBytes-this.pendingBytes;this.hold(LI.subarray(AI,AI+II)),AI+=II,this.emitPending()}this.hold(LI.subarray(AI)),this.completeUntilUs=eI,eI-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(II){this.pending.push(II),this.pendingBytes+=II.byteLength}emitPending(){var II;const LI=la(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(II=this.completeUntilUs)&&void 0!==II?II:this.partStartUs,this.emit({index:this.nextIndex++,bytes:LI,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class Da{constructor(II,LI,eI,AI){let XI=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,KI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=II,this.partPlan=LI,this.post=eI,this.onSegmentEncoded=AI,this.journal=XI,this.onMuxFailed=KI,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new aI,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(II){this.clock.noteArrival(II)}recordingMs(II){return this.clock.recordingMs(II)}requestCut(){this.cutRequested=!0}needsKeyFrame(II){const LI=null===this.segment?0:(II-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||LI>=this.segmentDurationMs))&&(this.pendingCutUs=II);const eI=this.keyFrameMissed||this.pendingCutUs===II;return this.cutRequested=!1,this.keyFrameMissed=!1,eI}onChunk(II,LI,eI){if(null!==LI&&void 0!==LI&&LI.decoderConfig&&(this.decoderConfig=LI.decoderConfig),null!==this.pendingCutUs&&II.timestamp>=this.pendingCutUs){if("key"!==II.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(II.timestamp,eI),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const AI=this.segment;if(null===AI.journalHeader)return AI.mp4.add(II,this.decoderConfig),II.byteLength;const XI=new Uint8Array(II.byteLength);return II.copyTo(XI),AI.mp4.addData(XI,II.type,II.timestamp,this.decoderConfig),AI.chunkTimestampsUs.push(II.timestamp),AI.unjournaled.push({recordingId:AI.journalHeader.recordingId,segmentId:AI.journalId,index:AI.chunkCount++,timestampUs:II.timestamp,key:"key"===II.type,data:XI}),performance.now()-AI.lastJournalMs>=250&&this.journalChunks(AI),II.byteLength}openSegment(II,LI){const eI=this.nextJournalId++,AI=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:eI,containerCodec:LI.containerCodec,codec:LI.codec,width:LI.width,height:LI.height,fps:LI.fps,decoderConfig:this.decoderConfig,firstTimestampUs:II,epochOffsetMs:this.clock.epochOffsetMs}:null,XI=[],aI=new na(this.partPlan,II,(aI=>{this.postPart(eI,LI,II,aI,null===AI?null:XI)}),(()=>{var II;(null===(II=this.segment)||void 0===II?void 0:II.journalId)===eI&&this.requestCut()})),KI=this.partPlan.keyframeIntervalMs/1e3*.9,SI=new Fa(LI.containerCodec,II,1/LI.fps,KI,(II=>{aI.addFragment(II)}));return this.post({type:"videoSegmentOpened",journalId:eI}),{mp4:SI,parts:aI,format:LI,journalId:eI,journalHeader:AI,unjournaled:[],chunkTimestampsUs:XI,chunkCount:0,lastJournalMs:performance.now()}}postPart(II,LI,eI,AI,XI){const{width:aI,height:KI,codec:SI,fps:fI}=LI,{startMs:GI}=function(II,LI,eI,AI){const XI=II/1e3+eI;return{startMs:XI,endMs:XI+LI/1e3+1e3/AI}}(eI,0,this.clock.epochOffsetMs,fI),{completeUntilUs:uI}=AI,yI=null===uI?GI:this.recordingMs(uI),TI=AI.bytes.buffer,HI=null===XI||null===uI?null:function(II,LI){let eI=0,AI=II.length;for(;eI<AI;){const XI=eI+AI>>1;II[XI]<LI?eI=XI+1:AI=XI}return eI}(XI,uI);this.post({type:"videoPart",journalId:II,index:AI.index,bytes:TI,meta:{startMs:GI,endMs:yI,width:aI,height:KI,codec:SI},completeUntilUs:uI,completeUntilIndex:HI},[TI])}journalChunks(II){const LI=II.journalHeader;null!==this.journal&&null!==LI&&0!==II.unjournaled.length&&(LI.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...LI},II.unjournaled),II.unjournaled=[],II.lastJournalMs=performance.now())}closeSegment(II){const LI=this.segment;this.segment=null,this.pendingCutUs=null,null!==LI&&(II&&this.onSegmentEncoded(),this.journalChunks(LI),this.finishing=this.finishing.then((async()=>{let II=null;try{await LI.mp4.finish()}catch(eI){II=eI}LI.parts.finish(),this.post({type:"videoSegmentClosed",journalId:LI.journalId,parts:LI.parts.partCount}),null!==II&&(console.error("Failed to finish a session replay video segment.",II),this.onMuxFailed(II instanceof Error?II.message:String(II)))})).catch((II=>{console.error("Failed to close a session replay video segment.",II)})))}whenFinished(){return this.finishing}}function Oa(II,LI){return null!==II&&LI>=II}class Ma{constructor(II,LI,eI,AI,XI){let aI=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=II,this.cssSize=eI,this.post=AI,this.encoderPreference=XI,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new jI,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new sI(function(II){const LI=mI.map((LI=>UI(II,LI)));let eI=LI.length-1;for(;eI>0&&LI[eI].maxFps===LI[eI-1].maxFps&&LI[eI].maxMacroblocks===LI[eI-1].maxMacroblocks;)eI--;return eI}(II)),this.limiter=new DI(II.maxFps),this.captureFps=II.maxFps,this.segmenter=new Da(II.segmentDurationMs,LI,AI,(()=>{this.encoderFailures=0}),aI,(II=>{this.stopVideo(`Muxer failed: ${II}`)})),this.still=new HI(AI),this.stats=this.emptyStats()}handleFrame(II,LI,eI){const AI=performance.now();try{this.stats.deliveredFrames++;const XI=II.timestamp/1e3;if(this.segmenter.noteFrameArrival(XI),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(XI))return void this.stats.droppedForFpsCap++;if(this.still.offer(II,this.segmenter.recordingMs(II.timestamp)),null===eI)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(LI),this.noteCaptureFps(eI,AI),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Oa(this.rebuildDueMs,AI)||Oa(this.fpsRebuildDueMs,AI)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Oa(this.rebuildDueMs,AI)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Oa(this.fpsRebuildDueMs,AI)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,II)}finally{II.close();const LI=performance.now()-AI;this.stats.workerBusyMs+=LI,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,LI),this.maybePostStats(AI)}}resize(II){0!==II.width&&0!==II.height&&(this.cssSize=II,this.scheduleRebuildIfSizeChanged())}updateHealth(II,LI){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const eI=this.quality.getLevelIndex(),AI=this.levelLimits().maxMacroblocks,XI=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:II,pingMs:LI});if(this.backpressureDropsSinceHealth=0,XI){const{maxFps:II,maxMacroblocks:LI}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:II,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(II),this.quality.getLevelIndex()<eI?this.rebuildDueMs=performance.now()+2e3:(null===this.active||LI!==AI||II<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(II){return this.hidden=II,II?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(II){this.suspended=!0;const LI=this.operations.then(II).catch((II=>{console.error("Session replay encoder operation failed.",II)})).finally((()=>{this.operations===LI&&(this.suspended=!1)}));return this.operations=LI,LI}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var II;null===(II=this.active)||void 0===II||II.encoder.close(),this.active=null}async drainAndCloseSegment(){const II=this.active;null===II||await async function(II,LI){let eI;const AI=new Promise((II=>{eI=setTimeout((()=>{II(!1)}),LI)}));try{return await Promise.race([II.then((()=>!0)),AI])}finally{clearTimeout(eI)}}(II.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(II,"flush timed out")}encode(II,LI){const eI=this.segmenter.needsKeyFrame(LI.timestamp)||LI.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;eI&&(this.lastKeyframeUs=LI.timestamp);const AI=this.scaleToEncoder(II,LI);try{II.encoder.encode(AI,{keyFrame:eI})}catch(XI){return void(XI instanceof DOMException&&("InvalidStateError"===XI.name||"EncodingError"===XI.name)?this.failEncoder(II,XI.message):++this.refusedFrames>=30?this.failEncoder(II,`refused 30 frames in a row: ${String(XI)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",XI))}finally{AI!==LI&&AI.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(II,LI){let eI=LI;if(!this.scalerFailed)try{eI=this.scaler.scale(LI,II.size)}catch(AI){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",AI)}return eI.displayWidth===II.size.width&&eI.displayHeight===II.size.height||(II.sentMismatchedFrame=!0),eI}onEncoderOutput(II,LI,eI){const AI=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(II,LI,{containerCodec:eI.candidate.containerCodec,codec:eI.candidate.config.codec,width:eI.size.width,height:eI.size.height,fps:eI.fps}),this.stats.workerBusyMs+=performance.now()-AI}noteBackingSize(II){null!==this.backingSize&&WI(this.backingSize,II)||(this.backingSize=II,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(II,LI){this.captureFps=II,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=LI+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(II){return!WI(II.size,this.targetSize())||II.maxMacroblocks!==this.levelLimits().maxMacroblocks||II.fps!==this.encodeFps()}targetSize(){var II;return function(II,LI,eI){const AI=LI.width*LI.height<II.width*II.height?LI:II;let XI=FI(Math.max(AI.width,64)),aI=FI(Math.max(AI.height,64));if(lI({width:XI,height:aI})>eI){const II=XI,LI=aI;for(XI=FI(XI*Math.sqrt(16*eI*16/(XI*aI))),aI=FI(XI*LI/II);lI({width:XI,height:aI})>eI;)XI-=2,aI=FI(XI*LI/II)}return{width:XI,height:aI}}(this.cssSize,null!==(II=this.backingSize)&&void 0!==II?II:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||WI(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const II=performance.now(),LI=this.encodeFps(),eI=this.targetSize(),{maxMacroblocks:AI}=this.levelLimits(),XI=AI/this.config.maxMacroblocks,aI=function(II){const LI={width:II.width,height:II.height,bitrate:II.bitrate,framerate:II.maxFps},eI=[],AI=[II.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],XI=II.preferQualityLatency?ZI:NI;for(const aI of AI)for(const II of OI)for(const AI of MI)for(const KI of XI)eI.push({config:{...LI,codec:II,hardwareAcceleration:aI,bitrateMode:AI,latencyMode:KI,avc:{format:"avc"}},containerCodec:"avc"});return eI.push({config:{...LI,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),eI}({...eI,bitrate:Math.round(nI(this.config,eI,XI)*LI/this.config.maxFps),maxFps:LI,...this.encoderPreference});let KI=null,SI=0;for(let yI=this.firstViableCandidate;yI<aI.length&&null===KI;yI++){const II=await VideoEncoder.isConfigSupported(aI[yI].config).catch((II=>(console.warn("VideoEncoder.isConfigSupported threw.",aI[yI].config,II),null)));null!==II&&void 0!==II&&II.supported&&(KI=aI[yI],SI=yI,this.firstViableCandidate=yI)}if(null===KI)return void this.markUnavailable(`No supported encoder config at ${eI.width}x${eI.height}`);const fI=new VideoEncoder({output:(II,LI)=>{this.onEncoderOutput(II,LI,GI)},error:II=>{this.failEncoder(GI,II.message)}}),GI={encoder:fI,candidates:aI,candidateIndex:SI,candidate:KI,size:eI,fps:LI,maxMacroblocks:AI,sentMismatchedFrame:!1};this.active=GI,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Oa(this.rebuildDueMs,II)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{fI.configure(KI.config)}catch(uI){return void this.failEncoder(GI,uI instanceof Error?uI.message:String(uI))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return UI(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(II,LI){console.error("Session replay encoder failed.",II.candidate.config,LI),this.active===II&&(this.active=null,"closed"!==II.encoder.state&&II.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(II,LI,eI){var AI;let XI=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const aI=null===(AI=II[LI])||void 0===AI?void 0:AI.config.hardwareAcceleration;if(!("prefer-hardware"===aI&&eI||"no-preference"!==aI&&XI))return LI+1;for(let KI=LI+1;KI<II.length;KI++)if(II[KI].config.hardwareAcceleration!==aI)return KI;return II.length}(II.candidates,II.candidateIndex,II.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${LI}`))}stopVideo(II){if(this.unavailable)return;const LI=this.active;this.active=null,null!==LI&&"closed"!==LI.encoder.state&&LI.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(II)}markUnavailable(II){console.warn(`Session replay video stopped: ${II}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:II})}))}maybePostStats(II){var LI,eI,AI,XI;const aI=II-this.statsWindowStartMs;if(aI<5e3)return;const KI=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:aI,qualityLevel:this.quality.getLevelIndex(),codec:null!==(LI=null===KI||void 0===KI?void 0:KI.candidate.config.codec)&&void 0!==LI?LI:null,hardwareAcceleration:null!==(eI=null===KI||void 0===KI?void 0:KI.candidate.config.hardwareAcceleration)&&void 0!==eI?eI:null,encodeWidth:null!==(AI=null===KI||void 0===KI?void 0:KI.size.width)&&void 0!==AI?AI:0,encodeHeight:null!==(XI=null===KI||void 0===KI?void 0:KI.size.height)&&void 0!==XI?XI:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=II}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Na=null,Za=null,ja=0;function Qa(II){let LI=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(II,{transfer:LI})}self.onmessage=II=>{const LI=II.data;if("stillsInit"!==LI.type)if(null===Za)switch(LI.type){case"init":Na=new Ma(LI.videoConfig,LI.partPlan,LI.cssSize,Qa,LI.encoderPreference,LI.journalRecordingId&&CI.supported?{recordingId:LI.journalRecordingId,journal:new CI}:null);break;case"frame":if(null===Na){console.warn("Session replay video worker got a frame before its pipeline started"),LI.image.close();break}!function(II,LI,eI,AI,XI){if(LI instanceof VideoFrame)return void II.handleFrame(LI,AI,XI);let aI;try{aI=new VideoFrame(LI,{timestamp:eI})}catch(KI){return 0===ja++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",KI),void(30===ja&&II.stopVideo(`Bitmap frames keep failing: ${KI instanceof Error?KI.message:String(KI)}`))}finally{LI.close()}ja=0,II.handleFrame(aI,AI,XI)}(Na,LI.image,LI.timestampUs,LI.eT,LI.captureFps);break;case"resize":Na.resize(LI.cssSize);break;case"health":Na.updateHealth(LI.gameFps,LI.pingMs);break;case"hidden":Na.setHidden(LI.hidden);break;case"flush":Na.flushSegment();break;case"cut":Na.cutAtNextFrame();break;case"gameJoined":Na.gameJoined()}else!function(II,LI){switch(LI.type){case"frame":LI.image instanceof ImageBitmap?II.handleFrame(LI.image,LI.timestampUs,LI.captureFps):LI.image.close();break;case"hidden":II.setHidden(LI.hidden);break;case"flush":case"cut":case"gameJoined":II.flush()}}(Za,LI);else Za=new cI(LI.plan,Qa)}})();', "Worker", void 0, eI.p + "sessionReplayVideo.worker.7f868dce.worker.js")
    }

    function uL(II) {
      return Math.max(2, 2 * Math.floor(II / 2))
    }

    function yL(II) {
      return Math.ceil(II.width / 16) * Math.ceil(II.height / 16)
    }
    class TL {
      constructor(II) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / II
      }
      setMaxFps(II) {
        const LI = 1e3 / II;
        this.nextDueMs += LI - this.intervalMs, this.intervalMs = LI
      }
      shouldKeep(II) {
        return !(II < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = II - this.nextDueMs > this.intervalMs ? II + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class HL {
      constructor(II, LI, eI) {
        this.budgetMsPerSecond = II, this.minFps = LI, this.smoothedCostMs = eI
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(II) {
        const LI = this.paused ? .5 : .05;
        this.smoothedCostMs += (II - this.smoothedCostMs) * LI
      }
      maxFps(II) {
        return this.paused ? .1 : Math.min(II, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class vL {
      static isSupported() {
        const II = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== II && "requestFrame" in II.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(II, LI, eI) {
        this.onFrame = LI, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = II.captureStream(0);
        const AI = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in AI ? AI : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(eI), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const II of this.stream.getTracks()) II.stop();
        this.video.srcObject = null
      }
    }
    class cL {
      constructor(II, LI, eI, AI, XI) {
        this.worker = II, this.grab = AI, this.events = XI, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = eI.msPerSecond, this.frameCostFloorMs = eI.frameCostFloorMs, this.budget = new HL(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = LI, this.captureFps = this.budgetedFps(), this.frameLimiter = new TL(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(II) {
        if (this.stop(), this.render = II, "stream" === this.grab.path) {
          const LI = new vL(II.canvas, (II => {
            this.onStreamFrame(II)
          }), (II => {
            this.stream === LI && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${II instanceof Error?II.message:String(II)}`))
          }));
          this.stream = LI
        }
      }
      stop() {
        var II;
        this.render = null, this.pendingGrab = null, null === (II = this.stream) || void 0 === II || II.close(), this.stream = null
      }
      setMaxFps(II) {
        this.wantedFps = II, this.applyFps()
      }
      onAfterRender() {
        const II = performance.timeOrigin + performance.now(),
          LI = this.render;
        if (null === LI) return;
        const eI = performance.now();
        if (null !== this.pendingGrab) {
          if (eI - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(II)) return;
        const AI = {
          startMs: eI,
          timestampUs: Math.round(1e3 * II),
          eT: {
            width: LI.canvas.width,
            height: LI.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, AI) : "bitmap" === this.grab.path ? this.grabBitmap(LI.canvas, AI) : this.grabVideoFrame(LI.canvas, AI)
      }
      requestStreamFrame(II, LI) {
        this.pendingGrab = LI;
        try {
          II.request()
        } catch (eI) {
          return this.pendingGrab = null, void this.grabFailed(eI)
        }
        LI.syncMs = performance.now() - LI.startMs
      }
      grabVideoFrame(II, LI) {
        let eI;
        try {
          eI = new VideoFrame(II, {
            timestamp: LI.timestampUs
          })
        } catch (AI) {
          return void this.grabFailed(AI)
        }
        this.deliver(eI, LI), this.recordCost(Math.max(2 * (performance.now() - LI.startMs), this.frameCostFloorMs))
      }
      grabBitmap(II, LI) {
        const eI = this.grab.cssSize(),
          AI = function(II, LI, eI) {
            const AI = LI.width * LI.height < II.width * II.height ? LI : II;
            let XI = uL(Math.max(AI.width, 64)),
              aI = uL(Math.max(AI.height, 64));
            if (yL({
                width: XI,
                height: aI
              }) > eI) {
              const II = XI,
                LI = aI;
              for (XI = uL(XI * Math.sqrt(16 * eI * 16 / (XI * aI))), aI = uL(XI * LI / II); yL({
                  width: XI,
                  height: aI
                }) > eI;) XI -= 2, aI = uL(XI * LI / II)
            }
            return {
              width: XI,
              height: aI
            }
          }(0 === eI.width ? LI.eT : eI, LI.eT, this.grab.maxMacroblocks);
        this.pendingGrab = LI, createImageBitmap(II, {
          resizeWidth: AI.width,
          resizeHeight: AI.height,
          resizeQuality: "low"
        }).then((II => {
          this.pendingGrab === LI ? (this.pendingGrab = null, this.deliverMeasured(II, LI)) : II.close()
        }), (II => {
          this.pendingGrab === LI && (this.pendingGrab = null, this.grabFailed(II))
        })), LI.syncMs = performance.now() - LI.startMs
      }
      onStreamFrame(II) {
        const LI = this.pendingGrab;
        if (null === LI) return;
        this.pendingGrab = null;
        const eI = performance.now();
        let AI;
        try {
          AI = new VideoFrame(II, {
            timestamp: LI.timestampUs
          })
        } catch (XI) {
          return void this.grabFailed(XI)
        }
        LI.syncMs += performance.now() - eI, this.deliverMeasured(AI, LI)
      }
      deliverMeasured(II, LI) {
        const eI = performance.now();
        this.deliver(II, LI), this.recordCost(Math.max(LI.syncMs + performance.now() - eI, this.frameCostFloorMs))
      }
      deliver(II, LI) {
        const eI = {
          type: "frame",
          image: II,
          timestampUs: LI.timestampUs,
          eT: LI.eT,
          captureFps: LI.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(eI, [II])
        } catch (AI) {
          return II.close(), void this.grabFailed(AI)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(II) {
        this.budget.record(II), this.applyFps()
      }
      grabFailed(II) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", II);
        !(II instanceof DOMException && "InvalidStateError" === II.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${II instanceof Error?II.message:String(II)}`))
      }
      applyFps() {
        const II = this.budgetedFps();
        if (II === this.captureFps) return;
        this.captureFps = II, this.frameLimiter.setMaxFps(II);
        const LI = this.budgetMsPerSecond > 0 && this.budget.paused;
        LI !== this.paused && (this.paused = LI, this.events.pausedChanged(LI, this.budget.averageCostMs), LI && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var JL = eI(1576);
    class BL {
      constructor(II) {
        this.events = II, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var II;
        const LI = (0, JL.lb)().gameRender();
        if (null === LI || LI.canvas === this.canvas) return LI;
        const eI = null !== this.canvas;
        return this.canvas = LI.canvas, this.observe(LI.canvas, null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas), eI ? this.events.onCanvasSwapped(LI) : this.events.onFirstCanvas(LI), LI
      }
      stop() {
        var II, LI;
        null === (II = this.resizeObserver) || void 0 === II || II.disconnect(), null === (LI = this.listeners) || void 0 === LI || LI.abort()
      }
      observe(II, LI) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: eI
        } = this.listeners;
        LI.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: eI
        }), LI.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: eI
        });
        const AI = II.getBoundingClientRect();
        this.size = {
          width: Math.round(AI.width),
          height: Math.round(AI.height)
        }, this.resizeObserver = new ResizeObserver((II => {
          const LI = II[II.length - 1].contentRect,
            eI = {
              width: Math.round(LI.width),
              height: Math.round(LI.height)
            };
          0 !== eI.width && 0 !== eI.height && (this.size = eI, this.events.onResized(eI))
        })), this.resizeObserver.observe(II)
      }
    }
    const hL = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      pL = 12e4;
    class zL extends Error {
      constructor(II, LI) {
        super(LI), this.reason = II
      }
    }
    class dL {
      constructor(II, LI, eI, AI, XI) {
        this.access = II, this.uploadToken = LI, this.transport = eI, this.callbacks = AI, this.options = XI, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(II) {
        return this.segments.has(II)
      }
      open(II, LI) {
        this.segments.set(II, {
          journalId: II,
          sequence: LI,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(II, LI) {
        const eI = this.segments.get(II);
        if (void 0 !== eI) {
          eI.parts.push(LI), eI.bytes += LI.bytes.byteLength, !eI.cut && null === eI.totalParts && eI.bytes > this.options.maxHeldBytes / 2 && (eI.cut = !0, this.callbacks.cut());
          for (const II of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(II, "byteCap"), this.downUntilMs = this.options.nowMs() + pL
          }
          this.pump()
        }
      }
      close(II, LI) {
        const eI = this.segments.get(II);
        void 0 !== eI && (eI.totalParts = LI, this.pump())
      }
      forget(II) {
        this.segments.delete(II)
      }
      releaseAll() {
        for (const II of this.segments.values()) II.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: II.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let II = 0;
        for (const LI of this.segments.values()) II += LI.bytes;
        return II
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let LI = this.nextWork(); null !== LI; LI = this.nextWork()) try {
            await this.advance(LI)
          } catch (II) {
            const eI = II instanceof zL ? II.reason : "unreachable",
              AI = "unreachable" === eI || "refused" === eI;
            console.warn(`Session replay part joiner failed on video segment ${LI.sequence}; uploading ${AI?"every held segment":"it"} straight to storage.`, II), "unreachable" === eI && (this.downUntilMs = this.options.nowMs() + pL);
            for (const XI of AI ? [...this.segments.values()] : [LI]) this.handBack(XI, eI)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const II of this.segments.values())
          if (II.sentParts < II.parts.length || II.totalParts === II.parts.length) return II;
        return null
      }
      async advance(II) {
        if (II.sentParts < II.parts.length) return this.expectHeld(await this.sendPart(II, II.parts[II.sentParts])), void II.sentParts++;
        for (let LI = 0; this.owns(II.journalId); LI++) {
          const eI = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: II.sequence,
            parts: II.parts.length
          })));
          if (!this.owns(II.journalId)) return;
          if ("stored" === eI.outcome && eI.stored.parts === II.parts.length) return this.segments.delete(II.journalId), void this.callbacks.stored(II.journalId, II.sequence, eI.stored);
          if ("missing" !== eI.outcome || LI >= 2) throw this.failure(eI);
          for (const LI of eI.parts) {
            if (!this.owns(II.journalId)) return;
            const eI = II.parts[LI];
            if (void 0 === eI) throw new zL("missing", `the joiner asked for part ${LI} of ${II.parts.length}`);
            this.expectHeld(await this.sendPart(II, eI))
          }
        }
      }
      sendPart(II, LI) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: II.sequence,
          index: LI.index,
          meta: {
            ...LI.meta,
            startMs: Math.round(LI.meta.startMs),
            endMs: Math.round(LI.meta.endMs)
          },
          completeUntilUs: LI.completeUntilUs
        }, LI.bytes)))
      }
      expectHeld(II) {
        if ("buffered" !== II.outcome) throw this.failure(II)
      }
      failure(II) {
        if ("refused" === II.outcome) return this.refused = !0, new zL("refused", `refused: ${II.reason}`);
        const LI = "stored" === II.outcome ? "shortStored" : "missing" === II.outcome ? "missing" : "closed";
        return new zL(LI, `answered ${II.outcome}`)
      }
      async request(II) {
        for (let eI = 1;; eI++) {
          try {
            return await II()
          } catch (LI) {
            if (eI >= 3) throw LI
          }
          await this.options.wait(1e3 * 2 ** (eI - 1))
        }
      }
      handBack(II, LI) {
        this.segments.delete(II.journalId) && (this.stats.handBacks[LI]++, this.callbacks.handBack(II.journalId, II.sequence, II.parts, II.totalParts))
      }
    }
    const CL = DI.c;
    class wL {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = II, this.uploadToken = LI, this.nextTelemetrySequence = eI, this.queuedDomAfter = AI, this.nowMs = XI, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(II, LI, eI, AI, XI) {
        const aI = this.segment(II, LI, eI, AI);
        if (void 0 === XI) return void this.request(aI, 0);
        const KI = XI.then((() => {
          this.stopped || this.segments.get(UL(II, LI)) !== aI || aI.requested || this.request(aI, 0), this.videoDue === KI && (this.videoDue = null)
        }));
        this.videoDue = KI
      }
      async takeDom(II) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, II);
        const LI = this.dom;
        if ((null === LI || void 0 === LI ? void 0 : LI.sequence) !== II) return;
        this.dom = null;
        const eI = await LI.upload;
        return void 0 !== eI && mL(eI, this.nowMs()) ? eI.upload : void 0
      }
      async get(II, LI, eI, AI, XI) {
        const aI = this.segment(II, LI, eI, XI),
          KI = aI.requests.find((II => AI >= II.first && AI < II.end));
        if (void 0 === this.valid(aI, AI) && void 0 !== KI) {
          const II = await KI.answer.catch((() => null));
          if (null !== II && "rejected" in II) return II
        }
        let SI = this.valid(aI, AI);
        if (void 0 === SI) {
          const II = await this.request(aI, AI).answer;
          if ("rejected" in II) return II;
          SI = II[0]
        }
        return SI
      }
      takeTelemetry(II) {
        const LI = this.telemetry;
        if ((null === LI || void 0 === LI ? void 0 : LI.sequence) === II) return this.telemetry = null, mL(LI.held, this.nowMs()) ? LI.held.target : void 0
      }
      peek(II, LI, eI) {
        const AI = this.segments.get(UL(II, LI));
        return void 0 === AI ? void 0 : this.valid(AI, eI)
      }
      expire(II, LI, eI) {
        const AI = this.segments.get(UL(II, LI)),
          XI = null === AI || void 0 === AI ? void 0 : AI.held.get(eI);
        if (void 0 !== AI && void 0 !== XI)
          for (const [aI, KI] of AI.held) KI.expiresAtMs <= XI.expiresAtMs && AI.held.delete(aI)
      }
      stop() {
        this.stopped = !0
      }
      forget(II, LI) {
        this.segments.delete(UL(II, LI))
      }
      segment(II, LI, eI, AI) {
        const XI = UL(II, LI);
        let aI = this.segments.get(XI);
        return void 0 === aI && (aI = {
          kind: II,
          sequence: LI,
          contentType: eI,
          slots: AI,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(XI, aI)), aI
      }
      valid(II, LI) {
        const eI = II.held.get(LI);
        return void 0 !== eI && mL(eI, this.nowMs()) ? eI.target : void 0
      }
      telemetryToAskFor() {
        const II = this.nextTelemetrySequence(),
          LI = this.telemetry;
        return this.telemetryAsked === II || null !== LI && LI.sequence === II && mL(LI.held, this.nowMs()) ? null : II
      }
      domToAskFor() {
        var II;
        const LI = this.queuedDomAfter(this.domTaken);
        return null === LI || LI.sequence === (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) ? null : LI
      }
      request(II, LI) {
        const eI = LI < II.slots.count ? II.slots.count : LI + 1,
          AI = this.nowMs();
        II.requested = !0;
        const XI = "video" === II.kind ? this.telemetryToAskFor() : null;
        null !== XI && (this.telemetryAsked = XI);
        const aI = "video" === II.kind ? this.domToAskFor() : null,
          KI = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: II.kind,
            sequence: II.sequence,
            contentType: II.contentType,
            parts: {
              first: LI,
              count: eI - LI,
              maxBytes: II.slots.maxBytes
            },
            ...null === XI ? {} : {
              nextTelemetry: {
                sequence: XI,
                maxBytes: CL
              }
            },
            ...null === aI ? {} : {
              dom: aI
            }
          });
        if (null !== aI) {
          const II = KI.then((II => {
            if ("rejected" in II || void 0 === II.domUpload) return;
            const {
              expiresInSecs: LI,
              ...eI
            } = II.domUpload;
            return {
              upload: eI,
              expiresAtMs: AI + 1e3 * LI
            }
          }), (() => {
            var II;
            (null === (II = this.dom) || void 0 === II ? void 0 : II.sequence) === aI.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: aI.sequence,
            upload: II
          }
        }
        const SI = KI.then((eI => {
            var aI, KI;
            if ("rejected" in eI) return eI;
            const SI = AI + 1e3 * eI.expiresInSecs;
            eI.targets.forEach(((eI, AI) => {
              II.held.set(LI + AI, {
                target: eI,
                expiresAtMs: SI
              })
            }));
            return null !== XI && XI >= this.nextTelemetrySequence() && (null !== (aI = null === (KI = this.telemetry) || void 0 === KI ? void 0 : KI.sequence) && void 0 !== aI ? aI : -1) <= XI && void 0 !== eI.telemetryTarget && (this.telemetry = {
              sequence: XI,
              held: {
                target: eI.telemetryTarget,
                expiresAtMs: SI
              }
            }), eI.targets
          })),
          fI = {
            first: LI,
            end: eI,
            answer: SI
          };
        II.requests.push(fI);
        const GI = () => {
          II.requests.splice(II.requests.indexOf(fI), 1), null !== XI && this.telemetryAsked === XI && (this.telemetryAsked = null)
        };
        return SI.then(GI, GI), fI
      }
    }

    function mL(II, LI) {
      return II.expiresAtMs - 6e4 > LI
    }

    function UL(II, LI) {
      return `${II}:${LI}`
    }
    const sL = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function WL(II) {
      return new Promise((LI => {
        const eI = () => {
            clearTimeout(AI), window.removeEventListener("online", eI), LI()
          },
          AI = setTimeout(eI, II);
        window.addEventListener("online", eI)
      }))
    }
    const FL = ["video", "dom"],
      lL = "video",
      nL = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      DL = "an earlier part of its segment was dropped",
      OL = new Set([403, 408, 409, 429]),
      ML = new Set(["RequestTimeout", "IncompleteBody"]);
    class NL {
      constructor(II, LI, eI, AI) {
        this.transport = II, this.uploadToken = LI, this.options = eI, this.callbacks = AI, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new wL(II, LI, (() => {
          var II;
          return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
        }), (II => {
          const LI = this.queue.find((LI => "dom" === LI.kind && LI.sequence > II));
          return void 0 === LI ? null : {
            sequence: LI.sequence,
            byteLength: LI.bytes.byteLength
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
        return this.queue.map((II => {
          let {
            kind: LI,
            sequence: eI,
            meta: AI
          } = II;
          return {
            kind: LI,
            sequence: eI,
            meta: AI
          }
        }))
      }
      openSegment(II, LI, eI, AI) {
        const XI = this.takeSequence(II);
        return this.prefetchTargets(II, XI, LI, eI, AI), XI
      }
      prefetchTargets(II, LI, eI, AI, XI) {
        this.stopped || this.targets.prefetch(II, LI, eI, AI, XI)
      }
      peekTarget(II, LI, eI) {
        return this.targets.peek(II, LI, eI)
      }
      closeSegment(II, LI) {
        this.targets.forget(II, LI), II === lL && this.brokenSegments.delete(LI)
      }
      enqueue(II) {
        var LI, eI, AI;
        const XI = null !== (LI = null !== (eI = null === (AI = II.part) || void 0 === AI ? void 0 : AI.sequence) && void 0 !== eI ? eI : II.sequence) && void 0 !== LI ? LI : null;
        if (this.stopped) return this.callbacks.onDropped(II, "uploader stopped", XI), null;
        if (null !== XI && II.kind === lL && this.brokenSegments.has(XI)) return this.callbacks.onDropped(II, DL, XI), null;
        "still" === II.kind && this.removeQueued(II.kind);
        const aI = {
            ...II,
            sequence: null !== XI && void 0 !== XI ? XI : this.takeSequence(II.kind)
          },
          KI = this.queue.findIndex(((LI, eI) => (eI > 0 || !this.uploadInFlight) && nL[LI.kind] > nL[II.kind]));
        return this.queue.splice(-1 === KI ? this.queue.length : KI, 0, aI), this.queuedBytes += II.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(aI) ? aI.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const II of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= II.bytes.byteLength, this.callbacks.onDropped(II, "uploader stopped", II.sequence)
      }
      takeSequence(II) {
        var LI;
        const eI = null !== (LI = this.nextSequence.get(II)) && void 0 !== LI ? LI : 0;
        return this.nextSequence.set(II, eI + 1), eI
      }
      removeQueued(II) {
        for (let LI = this.queue.length - 1; LI >= (this.uploadInFlight ? 1 : 0); LI--)
          if (this.queue[LI].kind === II) {
            const [II] = this.queue.splice(LI, 1);
            this.queuedBytes -= II.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const II of FL)
          for (const LI of [!1, !0])
            for (let eI = this.uploadInFlight ? 1 : 0; eI < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const AI = this.queue[eI];
              if (AI.kind !== II || !0 === AI.dropLast && !LI) {
                eI++;
                continue
              }
              const [XI] = this.queue.splice(eI, 1);
              this.queuedBytes -= XI.bytes.byteLength, this.callbacks.onDropped(XI, "backlog over cap", XI.sequence), this.segmentBroken(XI)
            }
      }
      segmentBroken(II) {
        if (void 0 !== II.part && II.kind === lL) {
          this.brokenSegments.add(II.sequence);
          for (let LI = this.queue.length - 1; LI >= (this.uploadInFlight ? 1 : 0); LI--) {
            const eI = this.queue[LI];
            eI.kind === lL && void 0 !== eI.part && eI.sequence === II.sequence && (this.queue.splice(LI, 1), this.queuedBytes -= eI.bytes.byteLength, this.callbacks.onDropped(eI, DL, eI.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const II = this.queue[0];
            this.uploadInFlight = !0;
            const LI = await this.upload(II);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== LI.type ? (this.callbacks.onDropped(II, LI.reason, II.sequence), this.segmentBroken(II), "refused" !== LI.type || this.stopped || "telemetry" !== II.kind || (console.warn(`Session replay uploads refused (${LI.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(LI.reason))) : this.callbacks.onUploaded(II, II.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(II) {
        let LI = null,
          eI = 0;
        for (let XI = 1;; XI++) {
          try {
            if (null === LI) {
              const eI = await this.requestTarget(II);
              if ("rejected" in eI) {
                if (!eI.retryable) return {
                  type: "refused",
                  reason: eI.reason
                };
                throw new Error(`rejected for now: ${eI.reason}`)
              }
              LI = eI
            }
            try {
              "put" === LI.type ? await this.transport.put(LI.url, II.bytes, II.contentType, LI.ifNoneMatch) : await this.transport.post(LI.target, II.bytes, II.contentType)
            } catch (AI) {
              if (AI instanceof oI.b && null !== AI.status && AI.status < 500 && !OL.has(AI.status) && (null === AI.storageCode || !ML.has(AI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, AI), {
                type: "dropped",
                reason: AI.message
              };
              throw AI
            }
            return {
              type: "uploaded"
            }
          } catch (AI) {
            const XI = AI instanceof Error ? AI.message : String(AI),
              aI = void 0 === II.part ? "" : ` part ${II.part.index}`;
            if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${aI} upload failed:`, AI), AI instanceof oI.b && (403 === AI.status && (LI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++eI >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: XI
            }
          }
          const aI = Math.min(3e4, this.options.baseBackoffMs * 2 ** (XI - 1));
          if (await this.options.wait(aI * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(II) {
        const {
          part: LI
        } = II;
        if (void 0 !== LI) {
          const eI = await this.targets.get(II.kind, II.sequence, II.contentType, LI.index, LI.slots);
          return "rejected" in eI ? eI : {
            type: "post",
            target: eI
          }
        }
        const eI = "dom" === II.kind ? await this.targets.takeDom(II.sequence) : void 0;
        if (void 0 !== eI) return {
          type: "put",
          url: eI.uploadUrl,
          ifNoneMatch: eI.ifNoneMatch
        };
        const AI = "telemetry" === II.kind && II.bytes.byteLength <= CL ? this.targets.takeTelemetry(II.sequence) : void 0;
        if (void 0 !== AI) return {
          type: "post",
          target: AI
        };
        const XI = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: II.kind,
          sequence: II.sequence,
          contentType: II.contentType,
          byteLength: II.bytes.byteLength
        });
        return "rejected" in XI ? XI : {
          type: "put",
          url: XI.uploadUrl,
          ifNoneMatch: XI.ifNoneMatch
        }
      }
    }

    function ZL(II) {
      return 8 + II
    }
    class jL {
      constructor(II, LI, eI, AI, XI) {
        let aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = II, this.slots = LI, this.manifest = eI, this.journal = AI, this.cut = XI, this.joiner = aI, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(II, LI) {
        switch (II.type) {
          case "videoSegmentOpened": {
            var eI, AI;
            if (null !== (eI = this.joiner) && void 0 !== eI && eI.accepting) {
              var XI;
              const LI = this.uploader.takeSequence("video");
              this.joiner.open(II.journalId, LI), this.openJournalId = II.journalId, null === (XI = this.journal) || void 0 === XI || XI.videoQueued(II.journalId, LI);
              break
            }
            const aI = this.uploader.openSegment("video", "video/mp4", this.slots, LI);
            this.segments.set(II.journalId, {
              sequence: aI,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = II.journalId, null === (AI = this.journal) || void 0 === AI || AI.videoQueued(II.journalId, aI);
            break
          }
          case "videoPart": {
            var aI;
            if (null !== (aI = this.joiner) && void 0 !== aI && aI.owns(II.journalId)) {
              const {
                index: LI,
                bytes: eI,
                meta: AI,
                completeUntilUs: XI,
                completeUntilIndex: aI
              } = II;
              this.joiner.addPart(II.journalId, {
                index: LI,
                bytes: eI,
                meta: AI,
                completeUntilUs: XI,
                completeUntilIndex: aI
              });
              break
            }
            const LI = this.segments.get(II.journalId);
            void 0 !== LI && this.enqueuePart(II.journalId, LI.sequence, II);
            break
          }
          case "videoSegmentClosed": {
            var KI;
            if (null !== (KI = this.joiner) && void 0 !== KI && KI.owns(II.journalId)) {
              var SI;
              if (this.openJournalId === II.journalId && (this.openJournalId = null), II.parts > 0) this.joiner.close(II.journalId, II.parts);
              else this.joiner.forget(II.journalId), null === (SI = this.journal) || void 0 === SI || SI.videoSettled(II.journalId);
              break
            }
            const LI = this.segments.get(II.journalId);
            if (void 0 === LI) break;
            LI.totalParts = II.parts, this.openJournalId === II.journalId && (this.openJournalId = null), this.maybeDone(II.journalId, LI);
            break
          }
        }
      }
      joinedStored(II, LI, eI) {
        this.manifest.setVideoSegment(LI, eI.meta, null), this.storedWhole.set(LI, II)
      }
      joinedHandedBack(II, LI, eI, AI) {
        const XI = {
          sequence: LI,
          settledParts: 0,
          totalParts: AI,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(II, XI), this.uploader.prefetchTargets("video", LI, "video/mp4", this.slots);
        for (const aI of eI) this.enqueuePart(II, LI, aI)
      }
      enqueuePart(II, LI, eI) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: eI.bytes,
          meta: {
            type: "video",
            meta: eI.meta,
            journalId: II,
            index: eI.index,
            completeUntilUs: eI.completeUntilUs,
            completeUntilIndex: eI.completeUntilIndex
          },
          part: {
            sequence: LI,
            index: eI.index,
            slots: this.slots
          }
        })
      }
      landed(II, LI) {
        if (null !== II.completeUntilUs && II.meta.endMs > II.meta.startMs) {
          var eI, AI;
          const XI = this.segments.get(II.journalId);
          void 0 !== XI && (XI.landedParts = II.index + 1), this.manifest.setVideoSegment(LI, II.meta, II.index + 1), null === (eI = this.journal) || void 0 === eI || eI.videoPartLanded(II.journalId, {
            partsLanded: II.index + 1,
            completeUntilUs: II.completeUntilUs,
            meta: II.meta
          }, null !== (AI = II.completeUntilIndex) && void 0 !== AI ? AI : 0)
        }
        this.settled(II)
      }
      dropped(II) {
        this.settled(II), II.journalId === this.openJournalId && II.journalId !== this.cutJournalId && (this.cutJournalId = II.journalId, this.cut())
      }
      listed(II, LI) {
        if (null !== LI)
          for (const [AI, XI] of this.segments) XI.sequence === II && (XI.listedParts = Math.max(XI.listedParts, LI), this.maybeDone(AI, XI));
        else {
          const LI = this.storedWhole.get(II);
          var eI;
          void 0 !== LI && (this.storedWhole.delete(II), null === (eI = this.journal) || void 0 === eI || eI.videoSettled(LI))
        }
      }
      settled(II) {
        const LI = this.segments.get(II.journalId);
        void 0 !== LI && (LI.settledParts++, this.maybeDone(II.journalId, LI))
      }
      maybeDone(II, LI) {
        if (null === LI.totalParts || LI.settledParts < LI.totalParts) return;
        const eI = LI.listedParts >= LI.landedParts;
        var AI, XI;
        LI.uploaded || (LI.uploaded = !0, this.uploader.closeSegment("video", LI.sequence), eI || null === (AI = this.journal) || void 0 === AI || AI.videoUploaded(II));
        eI && (this.segments.delete(II), null === (XI = this.journal) || void 0 === XI || XI.videoSettled(II))
      }
    }
    var QL = eI(7138),
      iL = eI(7128),
      VL = eI(7106);
    const EL = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (xL = 64, YL = sI.j, 9 + xL * ZL(YL))
    };
    var xL, YL;
    const rL = {
        msPerSecond: aI.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: aI.desktop.captureFrameCostFloorMs
      },
      RL = {
        count: 1,
        maxBytes: EL.maxBytes
      };
    class qL {
      constructor(II, LI) {
        this.deps = II, this.videoStatus = LI, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new BL({
          onFirstCanvas: II => {
            void 0 === II.noVideo ? this.attachToCanvas(II) : (0, iL.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = II.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: II => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== II.noVideo ? this.videoUnavailable(II.noVideo) : null !== this.capture && (this.capture.start(II), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: II => {
            this.postToWorker({
              type: "resize",
              cssSize: II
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
      attachToCanvas(II) {
        const LI = this.deps.videoConfig;
        let eI = null,
          AI = "video";
        if ("recorded_stills" === this.videoStatus ? (eI = () => {
            this.startStills(II)
          }, AI = "stills") : "no_game" === this.videoStatus && null !== LI && (eI = () => {
            this.startVideo(II, LI), this.setVideoStatus("not_filmed", null)
          }), null !== eI) try {
          eI()
        } catch (XI) {
          console.warn(`Session replay couldn't start its ${AI}; recording DOM and events without it.`, XI), this.videoUnavailable(`${AI} couldn't start: ${XI instanceof Error?XI.message:String(XI)}`)
        }
      }
      startVideo(II, LI) {
        var eI, AI, XI;
        const aI = new GL,
          KI = (0, sI.n)(LI),
          SI = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          fI = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => GI), SI),
          GI = new jL(this.deps.uploader, KI, this.deps.manifest, this.deps.journal, SI, fI);
        this.beginCapture(aI, GI), this.joiner = fI, this.deps.debug.joiner = null !== (eI = null === fI || void 0 === fI ? void 0 : fI.stats) && void 0 !== eI ? eI : null;
        const uI = (0, EI.getOperatingSystem)(),
          yI = (0, VI.d)();
        this.postToWorker({
          type: "init",
          videoConfig: LI,
          partPlan: {
            ...KI,
            partDurationMs: LI.partDurationMs,
            keyframeIntervalMs: LI.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: LI.softwareEncoderPlatforms.includes(uI),
            preferQualityLatency: "ios" === uI
          },
          journalRecordingId: null !== (AI = null === (XI = this.deps.journal) || void 0 === XI ? void 0 : XI.recordingId) && void 0 !== AI ? AI : null
        });
        const TI = function(II, LI, eI, AI) {
          const XI = AI && II.streamGrabEngines.includes(eI) ? "stream" : II.videoFrameGrabPlatforms.includes(LI) ? "videoFrame" : "bitmap";
          return {
            path: XI,
            frameCostFloorMs: Math.max(II.captureFrameCostFloorMs, "stream" === XI ? 2.5 : 0, "ios" === LI ? 3.5 : 0)
          }
        }(LI, uI, yI, vL.isSupported() && !II.renderer.endsWith("webgpu"));
        this.capture = new cL(aI, LI.maxFps, {
          msPerSecond: LI.captureBudgetMsPerSecond,
          frameCostFloorMs: TI.frameCostFloorMs
        }, {
          path: TI.path,
          maxMacroblocks: LI.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: II => {
            this.endVideo(), this.videoStopped("stopped_error", II)
          },
          pausedChanged: VL.k
        }), this.capture.start(II)
      }
      startStills(II) {
        const LI = new GL,
          eI = new jL(this.deps.uploader, RL, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(LI, eI), this.postToWorker({
          type: "stillsInit",
          plan: EL
        }), this.capture = new cL(LI, 2, rL, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: II => {
            this.endVideo(), this.videoStopped("stopped_error", II)
          },
          pausedChanged: VL.k
        }), this.capture.start(II)
      }
      beginCapture(II, LI) {
        II.onmessage = II => {
          this.onWorkerMessage(II.data, LI)
        }, II.onerror = LI => {
          console.error("Session replay video worker error.", LI.message), this.worker === II && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${LI.message||"it didn't load"}`))
        }, this.worker = II, this.uploads = LI, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(II, LI, eI) {
        return new dL(II, this.deps.recording.uploadToken, new LL(II.url), {
          stored: (II, eI, AI) => {
            LI().joinedStored(II, eI, AI), this.deps.pageExit.segmentLanded()
          },
          handBack: (II, eI, AI, XI) => {
            LI().joinedHandedBack(II, eI, AI, XI)
          },
          cut: eI
        }, {
          wait: WL,
          nowMs: Date.now,
          maxHeldBytes: hL[this.deps.platformType]
        })
      }
      onWorkerMessage(II, LI) {
        var eI, AI, XI, aI;
        switch (II.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), LI.onWorkerMessage(II, "videoSegmentOpened" === II.type ? null === (eI = this.deps.dom()) || void 0 === eI ? void 0 : eI.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(II, document.hidden);
            break;
          case "stats":
            XI = this.deps.debug, aI = II.stats, XI.workerStats.push(aI), XI.workerStats.length > 120 && XI.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(II.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = II.level, null === (AI = this.capture) || void 0 === AI || AI.setMaxFps(II.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, FI.c)(),
              level: II.level,
              maxFps: II.maxFps,
              reason: II.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${II.level} (${II.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(II.reason)
        }
      }
      videoUnavailable(II) {
        var LI, eI;
        null === (LI = this.capture) || void 0 === LI || LI.stop(), this.capture = null, null === (eI = this.worker) || void 0 === eI || eI.terminate(), this.worker = null, this.videoStopped("stopped_error", II)
      }
      videoStopped(II, LI) {
        (0, iL.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = LI, "stopped_error" === II && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(II, LI))
      }
      setVideoStatus(II, LI) {
        this.videoStatus = II, (0, iL.q)(II) || (0, QL.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, VL.n)(II, LI)
      }
      maybeLogStats(II) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const LI = Math.round(1e3 * II.encodedFrames / II.windowMs);
        console.warn(`Session replay stats: ${LI} fps encoded, ${II.encodeWidth}x${II.encodeHeight} ${II.hardwareAcceleration}`)
      }
      onCellular() {
        (0, iL.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var II;
        null === (II = this.capture) || void 0 === II || II.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const LI = this.worker;
        this.worker = null, setTimeout((() => {
          null === LI || void 0 === LI || LI.terminate()
        }), 15e3)
      }
      postToWorker(II) {
        var LI;
        null === (LI = this.worker) || void 0 === LI || LI.postMessage(II)
      }
    }
    const tL = 3 * DI.c / 4,
      gL = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var PL = eI(42819);
    const bL = {
        count: 1,
        maxBytes: sI.j
      },
      kL = "image/jpeg";
    class oL {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DI.g;
        this.uploader = II, this.manifest = LI, this.relay = eI, this.keepalive = AI, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(II, LI) {
        let {
          bytes: eI,
          small: AI,
          atMs: XI
        } = II;
        const aI = eI.byteLength <= bL.maxBytes ? eI : AI;
        null !== aI && (this.latest = {
          bytes: aI,
          small: AI,
          atMs: XI
        }, LI && this.upload())
      }
      upload() {
        var II, LI;
        const eI = this.latest;
        if (this.stopped || null === eI || eI.atMs <= (null !== (II = null === (LI = this.queued) || void 0 === LI ? void 0 : LI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const AI = this.takeSequence();
        this.queued = {
          atMs: eI.atMs,
          sequence: AI
        }, this.uploader.enqueue({
          kind: "still",
          contentType: kL,
          bytes: eI.bytes,
          meta: {
            type: "still",
            atMs: eI.atMs,
            sequence: AI
          },
          part: {
            sequence: AI,
            index: 0,
            slots: bL
          }
        })
      }
      landed(II) {
        this.manifest.setStill(II.atMs, II.sequence), this.uploader.closeSegment("still", II.sequence)
      }
      dropped(II) {
        this.uploader.closeSegment("still", II.sequence)
      }
      beacon() {
        var II, LI, eI, AI;
        const XI = this.latest;
        if (this.stopped || null === XI || XI.atMs <= (null !== (II = null === (LI = this.manifest.contents.still) || void 0 === LI ? void 0 : LI.atMs) && void 0 !== II ? II : -1 / 0)) return;
        const aI = (null === (eI = this.queued) || void 0 === eI ? void 0 : eI.atMs) === XI.atMs ? this.queued : null;
        if (null !== aI && this.keepalive.isInFlight(kL)) return void this.manifest.setStill(XI.atMs, aI.sequence);
        const KI = null !== (AI = null === aI || void 0 === aI ? void 0 : aI.sequence) && void 0 !== AI ? AI : this.nextSequence,
          SI = this.uploader.peekTarget("still", KI, 0);
        if (void 0 !== SI)
          for (const fI of [XI.bytes, XI.small])
            if (null !== fI && this.sendBeacon(SI, fI)) return null === aI && this.takeSequence(), void this.manifest.setStill(XI.atMs, KI)
      }
      sendBeacon(II, LI) {
        var eI, AI;
        const XI = null !== (eI = null === (AI = this.relay) || void 0 === AI ? void 0 : AI.beacon({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, LI, kL, this.keepalive)) && void 0 !== eI ? eI : null;
        if (null !== XI) return XI;
        const {
          form: aI,
          byteLength: KI
        } = (0, PL.d)(II, LI, kL);
        return this.keepalive.sendUploadBeacon(II.url, aI, KI)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const II = this.nextSequence++;
        return this.prefetchNext(), II
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, kL, bL)
      }
    }
    var Ie = eI(7118),
      Le = eI(42825),
      ee = eI(42830),
      Ae = eI(42848),
      Xe = eI(9442),
      ae = eI(9444);

    function Ke(II) {
      return 50 * Math.floor(II / 50)
    }
    class Se {
      constructor() {
        this.writer = new Xe.d((0, FI.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(II, LI, eI) {
        null !== II && (this.setActionBits(II.getActionBits(), (0, FI.c)()), this.setPointerLocked(II.isPointerLocked(), (0, FI.c)()), this.unsubscribers.push(II.onKey(((II, LI, AI, XI, aI, KI) => {
          const SI = (0, ae.e)(II);
          aI || !eI ? this.writer.writeKey(Ke(KI), SI, LI, AI, XI) : 0 !== SI && null === (0, ae.h)(II) && this.writer.writeKey(Ke(KI), 0, LI, AI, XI)
        })), II.onActions(((II, LI) => {
          this.setActionBits(II, LI)
        })), II.onPointerLock(((II, LI) => {
          this.setPointerLocked(II, LI)
        })))), this.unsubscribers.push((0, JL.ab)((() => {
          const II = (0, JL.h)();
          this.writer.writeFrame((0, FI.c)() - II, II), this.framesSinceFpsSample++, LI()
        })))
      }
      writeState(II, LI) {
        this.writer.writeState((0, FI.c)(), {
          backingWidth: II.canvas.width,
          backingHeight: II.canvas.height,
          cssWidth: II.cssWidth,
          cssHeight: II.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: II.renderer,
          pingMs: II.pingMs,
          hidden: LI,
          qualityLevel: II.qualityLevel
        })
      }
      writeEvent(II) {
        this.writer.writeEvent((0, FI.c)(), II)
      }
      sampleFps() {
        const II = performance.now(),
          LI = II - this.lastFpsSampleMs,
          eI = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = II, this.framesSinceFpsSample = 0, 0 === eI || LI <= 0 ? null : 1e3 * eI / LI
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const II = this.writer.chunkStartMs,
          LI = (0, FI.c)(),
          eI = this.writer.takeChunk(LI);
        return 0 !== this.actionBits && this.writer.writeActions(LI, this.actionBits), this.pointerLocked && this.writer.writeEvent(LI, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: eI,
          startMs: II,
          endMs: LI
        }
      }
      stop() {
        for (const II of this.unsubscribers) II();
        this.unsubscribers = []
      }
      setPointerLocked(II, LI) {
        II !== this.pointerLocked && (this.pointerLocked = II, this.writer.writeEvent(LI, II ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(II, LI) {
        II !== this.actionBits && (this.actionBits = II, this.writer.writeActions(Ke(LI), II))
      }
    }
    var fe = eI(42853);
    class Ge {
      constructor(II, LI) {
        var eI;
        this.recording = II, this.telemetry = new Se, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const AI = LI.dryRun ? null : null !== (eI = II.partJoiner) && void 0 !== eI ? eI : null,
          XI = null === AI ? null : (0, kI.f)(eL(AI)),
          KI = LI.dryRun ? new PL.b : new PL.c((0, nI.c)().segmentUploadUrl, {
            relay: XI
          }),
          SI = LI.dryRun ? function(II) {
            var LI, eI, AI, XI;
            const KI = aI[II],
              SI = qI("replayLowMemoryFps");
            return {
              ...KI,
              maxFps: null !== (LI = qI("replayMaxFps")) && void 0 !== LI ? LI : KI.maxFps,
              maxMacroblocks: null !== (eI = qI("replayMaxMacroblocks")) && void 0 !== eI ? eI : KI.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (AI = qI("replayCaptureBudgetMs")) && void 0 !== AI ? AI : KI.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (XI = qI("replayCaptureCostFloorMs")) && void 0 !== XI ? XI : KI.captureFrameCostFloorMs,
              softwareEncoderPlatforms: tI("replayEncoder", "software", "hardware", KI.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: tI("replayGrab", "videoFrame", "bitmap", KI.videoFrameGrabPlatforms),
              streamGrabEngines: gI(KI.streamGrabEngines),
              lowMemoryVideo: null === SI ? KI.lowMemoryVideo : {
                ...KI.lowMemoryVideo,
                maxFps: SI
              }
            }
          }(LI.platformType) : II.videoConfig && (GI = II.videoConfig, uI = LI.platformType, {
            ...aI[uI],
            ...GI
          });
        var GI, uI;
        const yI = (0, iL.e)(SI);
        this.videoConfig = SI && (0, iL.l)(SI), (0, QL.m)((0, iL.q)(yI) ? "video" : "dom_only", II), this.manifest = new jI(II.recordingId, II.uploadToken, !LI.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: II.expiresAtMs - 6e4,
          onSend: II => {
            var LI;
            null === (LI = this.journal) || void 0 === LI || LI.manifestSent(II)
          },
          onListed: II => {
            let {
              list: LI,
              value: eI
            } = II;
            var AI, XI;
            if ("videoSegments" === LI) null === (AI = this.video.uploads) || void 0 === AI || AI.listed(eI.sequence, null !== (XI = eI.parts) && void 0 !== XI ? XI : null);
            else if ("telemetrySegments" === LI) {
              var aI;
              null === (aI = this.journal) || void 0 === aI || aI.telemetrySettled(eI.sequence)
            } else {
              var KI;
              null === (KI = this.journal) || void 0 === KI || KI.domSettled(eI.sequence)
            }
          }
        }), !LI.dryRun && Ae.d.supported && (this.journal = new aL(new Ae.d, II, this.manifest.contents, (0, nI.c)())), this.debug = function() {
          const II = {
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
          return window.sessionReplayDebug = II, II
        }(), this.uploader = new NL(KI, II.uploadToken, {
          ...sL,
          maxBacklogBytes: gL[LI.platformType],
          wait: WL
        }, {
          onUploaded: (II, LI) => {
            var eI;
            this.debug.uploadedBytesByKind[II.kind] = (null !== (eI = this.debug.uploadedBytesByKind[II.kind]) && void 0 !== eI ? eI : 0) + II.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(II.meta, LI, II.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (II, LI, eI) => {
            var AI;
            if (console.warn(`Session replay dropped a ${II.kind} segment: ${LI}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === II.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (AI = this.video.uploads) || void 0 === AI || AI.dropped(II.meta);
            else if ("still" === II.meta.type) this.stills.dropped(II.meta);
            else if ("telemetry" === II.meta.type && null !== eI) {
              var XI;
              null === (XI = this.journal) || void 0 === XI || XI.telemetrySettled(eI)
            } else if ("dom" === II.meta.type && null !== eI) {
              var aI;
              null === (aI = this.journal) || void 0 === aI || aI.domSettled(eI)
            }
          },
          onStopped: II => {
            this.stop(`uploads refused: ${II}`)
          }
        }), this.stills = new oL(this.uploader, this.manifest, XI), this.pageExit = new KL({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var II, LI;
            null === (II = this.dom) || void 0 === II || II.cut(), null === (LI = this.dom) || void 0 === LI || LI.cutAfterNextBatch()
          },
          postToWorker: II => {
            this.video.postToWorker(II)
          },
          writeEvent: II => {
            this.telemetry.writeEvent(II)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var II;
            null === (II = this.video.joiner) || void 0 === II || II.releaseAll()
          }
        }), this.video = new qL({
          recording: II,
          videoConfig: this.videoConfig,
          joinerAccess: AI,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: LI.dryRun ? {
            logStats: !0 === YI.g.getItem("replayLogStats")
          } : RI,
          platformType: LI.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, yI);
        const TI = LI.dryRun ? function() {
          var II;
          const LI = null !== (II = (0, rI.i)() ? xI.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== II ? II : YI.g.getItem("replayPostHogHost");
          return "string" === typeof LI && LI.length > 0 ? {
            apiHost: LI,
            projectApiKey: "dry-run"
          } : null
        }() : II.posthog;
        if (this.ownFpsMonitor = null === TI ? new fe.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, fI.i.subscribe("sessionReplayLowFps", (II => {
            let {
              low: LI
            } = II;
            this.isStopped || this.onLowFps(LI)
          })), fI.i.subscribe("sessionReplayStayProgress", (II => {
            !this.isStopped && this.manifest.updateCurrentStay(II) && this.manifest.sendSoon()
          })), fI.i.subscribe("sessionReplayGameQuit", (II => {
            let {
              reasons: LI,
              gameName: eI
            } = II;
            LI.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(eI) && this.pageExit.sendManifest()
          })), null !== LI.currentGame && (this.listStay(LI.currentGame), fI.i.zy("sessionReplayStayOpened", LI.currentGame.gameNameWithVariation)), this.start(II.expiresAtMs), this.dom = null, null !== TI) {
          const eI = new mI(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: II => this.isStopped || this.pageExit.isHiding || document.hidden && !II
          }, this.journal, new UI.e, LI.dryRun ? null : new iI(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = eI, (0, VL.c)({
            recording: II,
            posthog: TI,
            videoStatus: this.video.videoStatus,
            dryRun: LI.dryRun,
            timelineJournal: this.journal,
            onDomBatch: II => {
              eI.add(II)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var II, LI;
        return null !== (II = null === (LI = this.videoConfig) || void 0 === LI ? void 0 : LI.manifestIntervalMs) && void 0 !== II ? II : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(II) {
        const {
          lobbyName: LI,
          ...eI
        } = II;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === LI ? eI : {
          ...eI,
          lobbyName: LI
        })
      }
      gameJoined(II) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(II), fI.i.zy("sessionReplayStayOpened", II.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(II, LI) {
        this.isStopped || (this.manifest.addCreatorGrant(II, LI), this.manifest.send())
      }
      onLowFps(II) {
        this.lowFpsOpen = II, II && this.manifest.flagCurrentGame("lowFps")
      }
      start(II) {
        const LI = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var II;
          this.flushTelemetry(), null === (II = this.dom) || void 0 === II || II.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, II - Date.now() - 6e4))), this.pageExit.listen(LI), this.telemetry.attach((0, ee.c)(), (() => {
          var II;
          null === (II = this.video.capture) || void 0 === II || II.onAfterRender()
        }), (0, KI.B)(this.recording));
        for (const eI of ["error", "unhandledrejection"]) window.addEventListener(eI, (II => {
          (0, Le.b)(II) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: LI
        });
        (0, iL.h)((() => {
          this.video.onCellular()
        }), LI), null !== this.journal && (0, Ie.c)(LI)
      }
      stop(II) {
        var LI, eI;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${II}`), this.debug.stoppedReason = II, this.lifetime.abort();
          for (const II of this.timers) clearTimeout(II);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, VL.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (LI = this.dom) || void 0 === LI || LI.cut(), null === (eI = this.dom) || void 0 === eI || eI.close(), this.video.endVideo(), this.manifest.send(), (0, QL.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var II, LI;
        const eI = this.video.canvasWatch.check();
        if (null === eI) return;
        const {
          cssSize: AI
        } = this.video.canvasWatch, XI = (0, SI.e)();
        this.telemetry.writeState({
          canvas: null !== (II = eI.backing) && void 0 !== II ? II : eI.canvas,
          cssWidth: AI.width,
          cssHeight: AI.height,
          renderer: eI.renderer,
          pingMs: XI,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= tL && this.flushTelemetry();
        const aI = this.telemetry.sampleFps(),
          KI = document.hidden ? null : aI;
        if (null === (LI = this.ownFpsMonitor) || void 0 === LI || LI.addSample(KI, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: KI,
            pingMs: XI
          }), null !== this.video.capture) {
          const {
            averageMs: II,
            fps: LI,
            grabPath: eI
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: II,
            budgetFps: LI,
            grabPath: eI
          }
        }
      }
      onSegmentUploaded(II, LI, eI) {
        var AI;
        if ("video" === II.type) null === (AI = this.video.uploads) || void 0 === AI || AI.landed(II, LI);
        else if ("still" === II.type) this.stills.landed(II);
        else if ("dom" === II.type) {
          var XI;
          null === (XI = this.journal) || void 0 === XI || XI.domLanded(LI, II.chunk), this.manifest.addDomSegment({
            sequence: LI,
            ...II.chunk
          })
        } else {
          var aI;
          null === (aI = this.journal) || void 0 === aI || aI.telemetryLanded(LI, eI, II.startMs, II.endMs), this.manifest.addTelemetrySegment(LI, II.startMs, II.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: II,
          startMs: LI,
          endMs: eI
        } = this.telemetry.takeChunk(), AI = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: II,
          meta: {
            type: "telemetry",
            startMs: LI,
            endMs: eI
          }
        });
        var XI;
        null !== AI && (null === (XI = this.journal) || void 0 === XI || XI.telemetryQueued(AI, II, LI, eI));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38986: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      g: () => XI,
      j: () => SI,
      k: () => aI,
      l: () => KI
    });
    const AI = 4194304,
      XI = 16777216,
      aI = 25,
      KI = 4096,
      SI = 8192
  },
  38984: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      h: () => fI,
      j: () => XI,
      m: () => SI,
      o: () => KI,
      s: () => uI,
      w: () => GI,
      x: () => yI
    });
    var AI = eI(38986);
    const XI = "/v1/part",
      aI = "/v1/finish",
      KI = "/v1/release",
      SI = "/v1/relay",
      fI = AI.d,
      GI = 6e4,
      uI = 15e3;

    function yI(II) {
      return Math.ceil(II / 16384 * 1e3)
    }
  },
  9442: (II, LI, eI) => {
    eI.d(LI, {
      d: () => sI,
      h: () => WI
    });
    var AI = eI(9444);
    const XI = 827609666,
      aI = 2,
      KI = 1,
      SI = 13,
      fI = 1,
      GI = 2,
      uI = 3,
      yI = 4,
      TI = 5,
      HI = 7,
      vI = 19,
      cI = 6,
      JI = 7,
      BI = 7,
      hI = 1,
      pI = 2,
      zI = 4,
      dI = 65535,
      CI = 10,
      wI = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      mI = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function UI(II) {
      return Math.max(0, Math.min(dI, Math.round(II)))
    }
    class sI {
      constructor(II) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(II)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - SI
      }
      writeFrame(II, LI) {
        this.reserve(HI);
        const eI = this.view,
          AI = this.length;
        eI.setUint8(AI, fI), eI.setUint32(AI + 1, this.timeUnits(II), !0), eI.setUint16(AI + 5, UI(100 * LI), !0), this.length += HI
      }
      writeState(II, LI) {
        this.reserve(vI);
        const eI = this.view,
          AI = this.length;
        eI.setUint8(AI, GI), eI.setUint32(AI + 1, this.timeUnits(II), !0), eI.setUint16(AI + 5, UI(LI.backingWidth), !0), eI.setUint16(AI + 7, UI(LI.backingHeight), !0), eI.setUint16(AI + 9, UI(LI.cssWidth), !0), eI.setUint16(AI + 11, UI(LI.cssHeight), !0), eI.setUint16(AI + 13, UI(100 * LI.devicePixelRatio), !0), eI.setUint8(AI + 15, wI.indexOf(LI.renderer)), eI.setUint16(AI + 16, null === LI.pingMs ? dI : UI(Math.min(LI.pingMs, dI - 1)), !0), eI.setUint8(AI + 18, (LI.hidden ? 1 : 0) | (7 & LI.qualityLevel) << 1), this.length += vI
      }
      writeEvent(II, LI) {
        this.reserve(cI);
        const eI = this.length;
        this.view.setUint8(eI, uI), this.view.setUint32(eI + 1, this.timeUnits(II), !0), this.view.setUint8(eI + 5, mI.indexOf(LI)), this.length += cI
      }
      writeActions(II, LI) {
        this.reserve(JI);
        const eI = this.length;
        this.view.setUint8(eI, yI), this.view.setUint32(eI + 1, this.timeUnits(II), !0), this.view.setUint16(eI + 5, LI, !0), this.length += JI
      }
      writeKey(II, LI, eI, AI, XI) {
        this.reserve(BI);
        const aI = this.length;
        this.view.setUint8(aI, TI), this.view.setUint32(aI + 1, this.timeUnits(II), !0), this.view.setUint8(aI + 5, LI), this.view.setUint8(aI + 6, (eI ? hI : 0) | (AI ? pI : 0) | (XI ? zI : 0)), this.length += BI
      }
      takeChunk(II) {
        const LI = this.buffer.slice(0, this.length);
        return this.startChunk(II), LI
      }
      startChunk(II) {
        this.baseEpochMs = II, this.view.setUint32(0, XI, !0), this.view.setUint8(4, aI), this.view.setFloat64(5, II, !0), this.length = SI
      }
      timeUnits(II) {
        return Math.max(0, Math.round((II - this.baseEpochMs) * CI))
      }
      reserve(II) {
        if (this.length + II <= this.buffer.byteLength) return;
        const LI = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(LI).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = LI, this.view = new DataView(LI)
      }
    }

    function WI(II) {
      const LI = new DataView(II),
        eI = II.byteLength < SI ? 0 : LI.getUint8(4);
      if (eI < KI || eI > aI || LI.getUint32(0, !0) !== XI) throw new Error(`Not a version ${KI}-${aI} replay telemetry chunk`);
      const UI = LI.getFloat64(5, !0),
        sI = {
          baseEpochMs: UI,
          inputRecorded: eI >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        WI = II => UI + LI.getUint32(II, !0) / CI;
      let FI = SI;
      for (; FI < II.byteLength;) {
        const II = LI.getUint8(FI);
        if (II === fI) sI.frames.push({
          atMs: WI(FI + 1),
          cpuFrameMs: LI.getUint16(FI + 5, !0) / 100
        }), FI += HI;
        else if (II === GI) {
          var lI;
          const II = LI.getUint16(FI + 16, !0),
            eI = LI.getUint8(FI + 18);
          sI.states.push({
            atMs: WI(FI + 1),
            backingWidth: LI.getUint16(FI + 5, !0),
            backingHeight: LI.getUint16(FI + 7, !0),
            cssWidth: LI.getUint16(FI + 9, !0),
            cssHeight: LI.getUint16(FI + 11, !0),
            devicePixelRatio: LI.getUint16(FI + 13, !0) / 100,
            renderer: null !== (lI = wI[LI.getUint8(FI + 15)]) && void 0 !== lI ? lI : "unknown",
            pingMs: II === dI ? null : II,
            hidden: 1 === (1 & eI),
            qualityLevel: eI >> 1 & 7
          }), FI += vI
        } else if (II === uI) {
          var nI;
          sI.events.push({
            atMs: WI(FI + 1),
            event: null !== (nI = mI[LI.getUint8(FI + 5)]) && void 0 !== nI ? nI : "none"
          }), FI += cI
        } else if (II === yI && sI.inputRecorded) sI.actions.push({
          atMs: WI(FI + 1),
          bits: LI.getUint16(FI + 5, !0)
        }), FI += JI;
        else {
          if (II !== TI || !sI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${FI}`);
          {
            var DI;
            const II = LI.getUint8(FI + 6);
            sI.keys.push({
              atMs: WI(FI + 1),
              code: null !== (DI = AI.c[LI.getUint8(FI + 5)]) && void 0 !== DI ? DI : AI.c[0],
              down: 0 !== (II & hI),
              bound: 0 !== (II & pI),
              inPlay: 0 !== (II & zI)
            }), FI += BI
          }
        }
      }
      return sI
    }
  },
  42759: (II, LI, eI) => {
    function AI() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function XI(II) {
      return II instanceof Uint8Array && (!AI() || !Buffer.isBuffer(II))
    }

    function aI(II) {
      return II instanceof ArrayBuffer
    }

    function KI(II) {
      return !!AI() && Buffer.isBuffer(II)
    }
    var SI = eI(42766).d,
      fI = eI(42768).d,
      GI = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    LI.d = function(II) {
      if (!XI(II) && !aI(II) && !KI(II)) throw new TypeError(GI);
      var LI = !1,
        eI = !1;
      XI(II) ? LI = !0 : aI(II) && (eI = !0, II = new Uint8Array(II));
      var AI, SI, uI, yI = new fI(II),
        TI = yI.maxCompressedLength();
      if (LI ? (AI = new Uint8Array(TI), uI = yI.compressToBuffer(AI)) : eI ? (AI = new ArrayBuffer(TI), SI = new Uint8Array(AI), uI = yI.compressToBuffer(SI)) : (AI = Buffer.alloc(TI), uI = yI.compressToBuffer(AI)), !AI.slice) {
        var HI = new Uint8Array(Array.prototype.slice.call(AI, 0, uI));
        if (LI) return HI;
        if (eI) return HI.buffer;
        throw new Error("Not implemented")
      }
      return AI.slice(0, uI)
    }
  },
  42768: (II, LI) => {
    var eI = new Array(15);

    function AI(II, LI) {
      return 506832829 * II >>> LI
    }

    function XI(II, LI) {
      return II[LI] + (II[LI + 1] << 8) + (II[LI + 2] << 16) + (II[LI + 3] << 24)
    }

    function aI(II, LI, eI) {
      return II[LI] === II[eI] && II[LI + 1] === II[eI + 1] && II[LI + 2] === II[eI + 2] && II[LI + 3] === II[eI + 3]
    }

    function KI(II, LI, eI, AI, XI) {
      return eI <= 60 ? (AI[XI] = eI - 1 << 2, XI += 1) : eI < 256 ? (AI[XI] = 240, AI[XI + 1] = eI - 1, XI += 2) : (AI[XI] = 244, AI[XI + 1] = eI - 1 & 255, AI[XI + 2] = eI - 1 >>> 8, XI += 3),
        function(II, LI, eI, AI, XI) {
          var aI;
          for (aI = 0; aI < XI; aI++) eI[AI + aI] = II[LI + aI]
        }(II, LI, AI, XI, eI), XI + eI
    }

    function SI(II, LI, eI, AI) {
      return AI < 12 && eI < 2048 ? (II[LI] = 1 + (AI - 4 << 2) + (eI >>> 8 << 5), II[LI + 1] = 255 & eI, LI + 2) : (II[LI] = 2 + (AI - 1 << 2), II[LI + 1] = 255 & eI, II[LI + 2] = eI >>> 8, LI + 3)
    }

    function fI(II, LI, eI, AI) {
      for (; AI >= 68;) LI = SI(II, LI, eI, 64), AI -= 64;
      return AI > 64 && (LI = SI(II, LI, eI, 60), AI -= 60), SI(II, LI, eI, AI)
    }

    function GI(II, LI, SI, GI, uI) {
      for (var yI = 1; 1 << yI <= SI && yI <= 14;) yI += 1;
      var TI = 32 - (yI -= 1);
      "undefined" === typeof eI[yI] && (eI[yI] = new Uint16Array(1 << yI));
      var HI, vI = eI[yI];
      for (HI = 0; HI < vI.length; HI++) vI[HI] = 0;
      var cI, JI, BI, hI, pI, zI, dI, CI, wI, mI, UI = LI + SI,
        sI = LI,
        WI = LI,
        FI = !0;
      if (SI >= 15)
        for (cI = UI - 15, BI = AI(XI(II, LI += 1), TI); FI;) {
          zI = 32, hI = LI;
          do {
            if (JI = BI, dI = zI >>> 5, zI += 1, hI = (LI = hI) + dI, LI > cI) {
              FI = !1;
              break
            }
            BI = AI(XI(II, hI), TI), pI = sI + vI[JI], vI[JI] = LI - sI
          } while (!aI(II, LI, pI));
          if (!FI) break;
          uI = KI(II, WI, LI - WI, GI, uI);
          do {
            for (CI = LI, wI = 4; LI + wI < UI && II[LI + wI] === II[pI + wI];) wI += 1;
            if (LI += wI, uI = fI(GI, uI, CI - pI, wI), WI = LI, LI >= cI) {
              FI = !1;
              break
            }
            vI[AI(XI(II, LI - 1), TI)] = LI - 1 - sI, pI = sI + vI[mI = AI(XI(II, LI), TI)], vI[mI] = LI - sI
          } while (aI(II, LI, pI));
          if (!FI) break;
          BI = AI(XI(II, LI += 1), TI)
        }
      return WI < UI && (uI = KI(II, WI, UI - WI, GI, uI)), uI
    }

    function uI(II) {
      this.array = II
    }
    uI.prototype.maxCompressedLength = function() {
      var II = this.array.length;
      return 32 + II + Math.floor(II / 6)
    }, uI.prototype.compressToBuffer = function(II) {
      var LI, eI = this.array,
        AI = eI.length,
        XI = 0,
        aI = 0;
      for (aI = function(II, LI, eI) {
          do {
            LI[eI] = 127 & II, (II >>>= 7) > 0 && (LI[eI] += 128), eI += 1
          } while (II > 0);
          return eI
        }(AI, II, aI); XI < AI;) aI = GI(eI, XI, LI = Math.min(AI - XI, 65536), II, aI), XI += LI;
      return aI
    }, LI.d = uI
  },
  42766: (II, LI) => {
    var eI = [0, 255, 65535, 16777215, 4294967295];

    function AI(II, LI, eI, AI, XI) {
      var aI;
      for (aI = 0; aI < XI; aI++) eI[AI + aI] = II[LI + aI]
    }

    function XI(II, LI, eI, AI) {
      var XI;
      for (XI = 0; XI < AI; XI++) II[LI + XI] = II[LI - eI + XI]
    }

    function aI(II) {
      this.array = II, this.pos = 0
    }
    aI.prototype.readUncompressedLength = function() {
      for (var II, LI, eI = 0, AI = 0; AI < 32 && this.pos < this.array.length;) {
        if (II = this.array[this.pos], this.pos += 1, (LI = 127 & II) << AI >>> AI !== LI) return -1;
        if (eI |= LI << AI, II < 128) return eI;
        AI += 7
      }
      return -1
    }, aI.prototype.uncompressToBuffer = function(II) {
      for (var LI, aI, KI, SI, fI = this.array, GI = fI.length, uI = this.pos, yI = 0; uI < fI.length;)
        if (LI = fI[uI], uI += 1, 0 === (3 & LI)) {
          if ((aI = 1 + (LI >>> 2)) > 60) {
            if (uI + 3 >= GI) return !1;
            KI = aI - 60, aI = 1 + ((aI = fI[uI] + (fI[uI + 1] << 8) + (fI[uI + 2] << 16) + (fI[uI + 3] << 24)) & eI[KI]), uI += KI
          }
          if (uI + aI > GI) return !1;
          AI(fI, uI, II, yI, aI), uI += aI, yI += aI
        } else {
          switch (3 & LI) {
            case 1:
              aI = 4 + (LI >>> 2 & 7), SI = fI[uI] + (LI >>> 5 << 8), uI += 1;
              break;
            case 2:
              if (uI + 1 >= GI) return !1;
              aI = 1 + (LI >>> 2), SI = fI[uI] + (fI[uI + 1] << 8), uI += 2;
              break;
            case 3:
              if (uI + 3 >= GI) return !1;
              aI = 1 + (LI >>> 2), SI = fI[uI] + (fI[uI + 1] << 8) + (fI[uI + 2] << 16) + (fI[uI + 3] << 24), uI += 4
          }
          if (0 === SI || SI > yI) return !1;
          XI(II, yI, SI, aI), yI += aI
        } return !0
    }, LI.d = aI
  },
  41428: II => {
    II.exports = function(II, LI, eI, AI) {
      var XI = self || window;
      try {
        try {
          var aI;
          try {
            aI = new XI.Blob([II])
          } catch (GI) {
            (aI = new(XI.BlobBuilder || XI.WebKitBlobBuilder || XI.MozBlobBuilder || XI.MSBlobBuilder)).append(II), aI = aI.getBlob()
          }
          var KI = XI.URL || XI.webkitURL,
            SI = KI.createObjectURL(aI),
            fI = new XI[LI](SI, eI);
          return KI.revokeObjectURL(SI), fI
        } catch (GI) {
          return new XI[LI]("data:application/javascript,".concat(encodeURIComponent(II)), eI)
        }
      } catch (GI) {
        if (!AI) throw Error("Inline worker is not supported");
        return new XI[LI](AI, eI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);