export const id = 72;
export const ids = [72];
export const modules = {
  42845: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      SessionReplayRecorder: () => Hy
    });
    const EF = {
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
      VF = {
        ...EF,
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
      UF = {
        desktop: EF,
        mobile: {
          ...VF,
          maxFps: 5
        },
        tablet: VF
      };
    var ZF = yF(5716),
      pF = yF(1768),
      uF = yF(22),
      HF = yF(39061);
    const NF = [2, 4, 9, 3],
      rF = ZF.g,
      AF = [rF.MouseInteraction, rF.MouseMove, rF.TouchMove],
      CF = [rF.MouseMove, rF.MouseInteraction, rF.Scroll, rF.ViewportResize, rF.Input, rF.TouchMove, rF.MediaInteraction, rF.Drag],
      JF = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function GF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return !1;
      const LF = FF.timestamp;
      return "number" === typeof LF && LF > 0 && LF <= 864e13
    }

    function eF(FF) {
      var LF;
      return FF.type === ZF.d.IncrementalSnapshot ? null === (LF = FF.data) || void 0 === LF ? void 0 : LF.source : void 0
    }
    class bF {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(FF) {
        this.eventCount++;
        const LF = eF(FF);
        this.timestamps.push(FF.timestamp), this.active.push(function(FF) {
          var LF;
          return CF.includes(eF(FF)) || FF.type === ZF.d.Custom && (null === (LF = FF.data) || void 0 === LF ? void 0 : LF.tag) === ZF.q.active
        }(FF));
        const yF = function(FF) {
          var LF;
          const yF = FF.data;
          if (FF.type === ZF.d.Custom && "$json_ld" === (null === yF || void 0 === yF ? void 0 : yF.tag)) return;
          const EF = "string" === typeof(null === yF || void 0 === yF ? void 0 : yF.href) ? yF.href.trim() : void 0,
            VF = "string" === typeof(null === yF || void 0 === yF || null === (LF = yF.payload) || void 0 === LF ? void 0 : LF.href) ? yF.payload.href.trim() : void 0;
          return EF || VF || void 0
        }(FF);
        yF && this.addUrl(yF), LF === rF.MouseInteraction && NF.includes(FF.data.type) && this.clickCount++, LF === rF.Input && this.keypressCount++, AF.includes(LF) && this.mouseActivityCount++;
        const EF = FF.data;
        if (FF.type === ZF.d.Plugin && "rrweb/console@1" === (null === EF || void 0 === EF ? void 0 : EF.plugin)) {
          var VF;
          const FF = JF.get(null === (VF = EF.payload) || void 0 === VF ? void 0 : VF.level);
          "warn" === FF ? this.consoleWarnCount++ : "error" === FF ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(FF) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: FF,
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
      addUrl(FF) {
        const LF = FF.slice(0, HF.l);
        this.firstUrl ??= LF, this.urls.size < HF.k && !this.urls.has(LF) && this.urlsLength + LF.length <= HF.i && (this.urls.add(LF), this.urlsLength += LF.length)
      }
      activeMs() {
        var FF;
        const LF = this.timestamps.map(((FF, LF) => LF)).sort(((FF, LF) => this.timestamps[FF] - this.timestamps[LF]));
        let yF = 0,
          EF = null,
          VF = 0;
        for (const ZF of LF) {
          const FF = this.timestamps[ZF],
            LF = this.active[ZF],
            pF = !EF || LF && !EF.isActive || EF.isActive && VF + 5e3 < FF;
          var UF;
          if (VF = LF ? FF : VF, pF) null !== (UF = EF) && void 0 !== UF && UF.isActive && (yF += Math.max(1, EF.end - EF.start)), EF = {
            start: FF,
            end: FF,
            isActive: LF
          };
          else EF.end = FF
        }
        return null !== (FF = EF) && void 0 !== FF && FF.isActive && (yF += Math.max(1, EF.end - EF.start)), Math.floor(yF)
      }
    }
    const vF = HF.h / 3;
    class QF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = FF, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bF, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(FF) {
        const LF = FF.events.filter(GF),
          yF = LF.map((LF => JSON.stringify([FF.windowId, LF]) + "\n"));
        if (0 === yF.length) return [];
        const EF = [],
          VF = yF.reduce(((FF, LF) => FF + LF.length), 0);
        !this.isEmpty && this.chars + VF > this.chunkChars && EF.push(this.finish());
        let UF = !1;
        return LF.forEach(((FF, LF) => {
          const VF = yF[LF];
          !this.isEmpty && this.chars + VF.length > this.chunkChars && (EF.push(this.finish()), UF = !1), UF || (this.counter.addMessage(), UF = !0), this.counter.addEvent(FF), this.lines.push(VF), this.chars += VF.length, this.startMs = Math.min(this.startMs, FF.timestamp), this.endMs = Math.max(this.endMs, FF.timestamp), this.holdsSnapshot ||= FF.type === ZF.d.FullSnapshot || FF.type === ZF.d.Meta
        })), EF.filter((FF => null !== FF))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: FF,
          endMs: LF,
          counter: yF,
          holdsSnapshot: EF,
          chunkIndex: VF,
          tailedChars: UF
        } = this, ZF = {
          text: this.lines.join(""),
          startMs: FF,
          endMs: LF,
          counter: yF,
          holdsSnapshot: EF,
          chunkIndex: VF,
          tailedChars: UF
        };
        return this.reset(), ZF
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > vF) return null;
        const FF = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, FF
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new bF, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function MF(FF) {
      let {
        text: LF
      } = FF;
      return LF.length <= vF
    }

    function wF(FF) {
      const {
        text: LF,
        startMs: yF,
        endMs: EF,
        counter: VF,
        chunkIndex: UF,
        tailedChars: ZF
      } = FF;
      return ZF !== LF.length && MF(FF) ? {
        chunkIndex: UF,
        fromChar: ZF,
        text: LF.slice(ZF),
        startMs: yF,
        endMs: EF,
        summary: VF.finish(0)
      } : null
    }

    function aF(FF, LF) {
      let {
        startMs: yF,
        endMs: EF,
        counter: VF,
        holdsSnapshot: UF
      } = FF, {
        bytes: ZF,
        inflatedBytes: pF
      } = LF;
      return ZF.byteLength > HF.e || pF > HF.h ? (console.warn(`Session replay: dropped a ${pF}-byte page recording chunk, over the size limits`), null) : {
        bytes: ZF,
        startMs: yF,
        endMs: EF,
        summary: VF.finish(pF),
        holdsSnapshot: UF
      }
    }
    var RF = yF(42848);
    class qF {
      constructor(FF, LF, yF, EF, VF) {
        this.uploader = FF, this.timing = LF, this.journal = yF, this.packer = EF, this.exit = VF, this.writer = new QF, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(FF) {
        this.pack(this.writer.add(FF)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const LF = this.journal;
        null === LF || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const FF = this.writer.takeTail();
          null !== FF && LF.domTail(FF)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const FF = this.writer.finish();
        this.pack(null === FF ? [] : [FF])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const FF = this.packing[this.packing.length - 1];
        return void 0 !== FF ? new Promise((LF => {
          const yF = FF.onQueued;
          FF.onQueued = () => {
            null === yF || void 0 === yF || yF(), LF()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(FF) {
        const LF = FF.filter((FF => {
            const LF = function(FF) {
              let {
                text: LF
              } = FF;
              return LF.length <= HF.h || (console.warn(`Session replay: dropped a page recording chunk of ${LF.length} characters, over the size limits`), !1)
            }(FF);
            var yF;
            LF || (null === (yF = this.journal) || void 0 === yF || yF.domTailDropped(FF.chunkIndex));
            return LF
          })),
          yF = this.journalWorks() && LF.every((FF => MF(FF))) && this.packing.every((FF => FF.journalled));
        if (this.timing.packsNow(yF)) {
          for (const FF of LF) this.packing.push({
            text: FF,
            packed: null,
            journalled: this.tailHolds(FF)
          });
          for (const FF of [...this.packing]) this.packHere(FF);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const EF of LF) {
          const FF = null === this.journal ? null : wF(EF);
          null !== FF && this.journal.domTail(FF);
          const LF = {
            text: EF,
            packed: null,
            journalled: this.tailHolds(EF)
          };
          this.packing.push(LF), this.packer.pack(EF.text).then((FF => {
            LF.packed = FF, this.queuePacked()
          }), (() => {
            this.packHere(LF), this.queuePacked()
          }))
        }
      }
      packHere(FF) {
        const LF = this.packing.indexOf(FF);
        if (!(LF < 0)) try {
          FF.packed ??= (0, RF.c)(FF.text.text)
        } catch (VF) {
          var yF, EF;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", VF), this.packing.splice(LF, 1), null === (yF = this.journal) || void 0 === yF || yF.domTailDropped(FF.text.chunkIndex), null === (EF = FF.onQueued) || void 0 === EF || EF.call(FF)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(FF) {
        return this.journalWorks() && MF(FF)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: FF,
            packed: LF,
            onQueued: yF
          } = this.packing.shift();
          this.enqueue(FF.chunkIndex, aF(FF, LF)), null === yF || void 0 === yF || yF()
        }
      }
      enqueue(FF, LF) {
        var yF, EF;
        if (null === LF) return void(null === (EF = this.journal) || void 0 === EF || EF.domTailDropped(FF));
        const {
          startMs: VF,
          endMs: UF,
          summary: ZF,
          holdsSnapshot: pF
        } = LF, uF = LF.bytes.buffer, HF = {
          startMs: VF,
          endMs: UF,
          byteLength: uF.byteLength,
          summary: ZF
        }, NF = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: uF,
          meta: {
            type: "dom",
            chunk: HF
          },
          dropLast: pF
        };
        if (null !== (yF = this.exit) && void 0 !== yF && yF.takes(uF.byteLength)) return void this.exit.send(NF, FF);
        const rF = this.uploader.enqueue(NF);
        var AF, CF;
        null === rF ? null === (AF = this.journal) || void 0 === AF || AF.domTailDropped(FF) : null === (CF = this.journal) || void 0 === CF || CF.domQueued(rF, uF, HF, FF)
      }
    }
    var gF = yF(42870),
      fF = yF(42888),
      tF = yF(6214),
      XF = yF(42873),
      kF = yF(9575),
      PF = yF(42879),
      nF = yF(42897),
      IF = yF(42906),
      DF = yF(42911);

    function WF() {
      return (0, PF.b)().manifestUrl
    }
    const KF = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class cF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = LF, this.sendEnabled = yF, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...KF,
          ...EF
        };
        const VF = Math.round((0, XF.e)());
        this.manifest = {
          recordingId: FF,
          startedAtMs: VF,
          endedAtMs: VF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(FF, LF, yF) {
        const EF = {
            sequence: FF,
            ...LF,
            startMs: Math.round(LF.startMs),
            endMs: Math.round(LF.endMs),
            ...null === yF ? {} : {
              parts: yF
            }
          },
          VF = this.manifest.videoSegments.findIndex((LF => LF.sequence === FF)); - 1 === VF ? this.manifest.videoSegments.push(EF) : this.manifest.videoSegments[VF] = EF, this.sendSoon()
      }
      setStill(FF, LF) {
        var yF, EF;
        FF > (null !== (yF = null === (EF = this.manifest.still) || void 0 === EF ? void 0 : EF.atMs) && void 0 !== yF ? yF : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(FF),
          sequence: LF
        }, this.sendSoon())
      }
      addTelemetrySegment(FF, LF, yF) {
        this.manifest.telemetrySegments.push({
          sequence: FF,
          startMs: Math.round(LF),
          endMs: Math.round(yF)
        }), this.sendSoon()
      }
      addDomSegment(FF) {
        this.pendingDom.add(FF), this.sendSoon(2e3)
      }
      addCreatorGrant(FF, LF) {
        this.creatorGrants.set(FF, LF)
      }
      gameJoined(FF) {
        this.gameLeft(), this.manifest.games.push({
          ...FF,
          joinedAtMs: Math.round((0, XF.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(FF) {
        const LF = this.manifest.games.at(-1);
        return !(!LF || (null === FF ? null !== LF.leftAtMs : LF.gameNameWithVariation !== FF)) && (LF.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(FF) {
        const LF = this.manifest.games.at(-1);
        LF && null === LF.leftAtMs && (LF[FF] = !0)
      }
      updateCurrentStay(FF) {
        var LF, yF, EF;
        const VF = this.manifest.games.at(-1);
        if (!VF || null !== VF.leftAtMs) return !1;
        const UF = (0, kF.o)(VF.furthestStep, FF.furthestStep),
          ZF = Math.max(null !== (LF = VF.unboundKeyPresses) && void 0 !== LF ? LF : 0, null !== (yF = FF.unboundKeyPresses) && void 0 !== yF ? yF : 0);
        return (UF !== VF.furthestStep || ZF !== (null !== (EF = VF.unboundKeyPresses) && void 0 !== EF ? EF : 0)) && (void 0 !== UF && (VF.furthestStep = UF), ZF > 0 && (VF.unboundKeyPresses = ZF), !0)
      }
      gameLeft() {
        const FF = this.manifest.games.at(-1);
        FF && null === FF.leftAtMs && (FF.leftAtMs = Math.round((0, XF.e)()))
      }
      sendSoon() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(FF, (() => []))
      }
      sendShortly(FF) {
        this.schedule(1e3, FF)
      }
      send() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var LF;
        if (this.sending) return void(this.queuedSend = mF(null !== (LF = this.queuedSend) && void 0 !== LF ? LF : [], FF));
        const yF = this.prepareSend(FF);
        null !== yF && (this.sending = !0, this.postInTurn(yF).then((FF => {
          this.sending = !1, this.retries = "retryLater" === FF ? this.retries + 1 : 0;
          const LF = this.queuedSend;
          null !== LF ? (this.queuedSend = null, this.send(LF)) : "retryLater" === FF && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: yF
          }
          of null !== (LF = this.prepareSend(FF)) && void 0 !== LF ? LF : []) {
          var LF;
          nF.e.sendBeacon(WF(), JSON.stringify(yF)) || (0, IF.e)(WF(), yF)
        }
      }
      async postInTurn(FF) {
        for (const {
            request: LF,
            items: yF
          }
          of FF) {
          const FF = await (0, IF.e)(WF(), LF);
          if ("retryLater" === FF) return FF;
          for (const LF of yF) LF.ack("uploaded" === FF);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(FF, LF) {
        const yF = Date.now() + FF;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= yF) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const EF = setTimeout((() => {
          this.send(LF())
        }), FF);
        this.sendTimer = {
          timer: EF,
          dueMs: yF
        }
      }
      prepareSend(FF) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, XF.e)());
        const LF = this.pendingItems(FF);
        return this.options.onSend({
          ...this.manifest,
          games: LF.flatMap((FF => "games" === FF.list ? [FF.value] : []))
        }), (0, DF.d)(this.requestBase(this.manifest.endedAtMs), LF)
      }
      requestBase(FF) {
        const {
          recordingId: LF,
          startedAtMs: yF,
          still: EF
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: LF,
            startedAtMs: yF,
            endedAtMs: FF,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === EF ? {} : {
              still: EF
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(FF) {
        const LF = [];
        for (const EF of this.creatorGrants.values()) this.ackedGrants.has(EF) || LF.push({
          list: "creatorGrants",
          value: EF,
          ack: () => {
            this.ackedGrants.add(EF)
          }
        });
        for (const EF of this.manifest.games) {
          const FF = JSON.stringify(EF);
          this.ackedGames.get(EF) !== FF && LF.push({
            list: "games",
            value: {
              ...EF
            },
            ack: () => {
              this.ackedGames.set(EF, FF)
            }
          })
        }
        for (const EF of this.manifest.videoSegments) this.ackedVideo.get(EF.sequence) !== EF && LF.push({
          list: "videoSegments",
          value: EF,
          ack: FF => {
            this.ackedVideo.set(EF.sequence, EF), FF && this.options.onListed({
              list: "videoSegments",
              value: EF
            })
          }
        });
        const yF = new Set;
        for (const EF of this.manifest.telemetrySegments) yF.add(EF.sequence), this.ackedTelemetry.has(EF) || LF.push({
          list: "telemetrySegments",
          value: EF,
          ack: FF => {
            this.ackedTelemetry.add(EF), FF && this.options.onListed({
              list: "telemetrySegments",
              value: EF
            })
          }
        });
        for (const EF of this.pendingDom) LF.push({
          list: "domSegments",
          value: EF,
          ack: FF => {
            this.pendingDom.delete(EF), FF && this.options.onListed({
              list: "domSegments",
              value: EF
            })
          }
        });
        for (const EF of mF([], FF)) yF.has(EF.sequence) || LF.push({
          list: "telemetrySegments",
          value: EF,
          ack: () => {}
        });
        return LF
      }
    }

    function mF(FF, LF) {
      const yF = [...FF];
      for (const EF of LF) yF.some((FF => FF.sequence === EF.sequence)) || yF.push({
        sequence: EF.sequence,
        startMs: Math.round(EF.startMs),
        endMs: Math.round(EF.endMs)
      });
      return yF
    }
    class hF {
      constructor(FF, LF, yF, EF) {
        this.manifest = FF, this.uploader = LF, this.journal = yF, this.leaving = EF
      }
      takes(FF) {
        return this.leaving() && FF <= fF.b
      }
      send(FF, LF) {
        var yF;
        const EF = this.uploader.takeSequence("dom"),
          {
            chunk: VF
          } = FF.meta;
        null === (yF = this.journal) || void 0 === yF || yF.domQueued(EF, FF.bytes, VF, LF);
        const UF = this.manifest.requestBase(Math.max(Math.round((0, XF.e)()), VF.endMs)),
          ZF = {
            ...UF,
            manifest: {
              ...UF.manifest,
              domSegments: [{
                sequence: EF,
                ...VF
              }]
            },
            domChunks: [(0, tF.i)(new Uint8Array(FF.bytes))]
          };
        (0, IF.e)(WF(), ZF).then((LF => {
          var yF;
          "uploaded" === LF ? null === (yF = this.journal) || void 0 === yF || yF.domSettled(EF) : this.uploader.enqueue({
            ...FF,
            sequence: EF
          })
        }))
      }
    }
    var zF = yF(5861),
      BF = yF(104),
      oF = yF(113),
      sF = yF(36),
      SF = yF(7246);
    const lF = {
      logStats: !1
    };

    function OF(FF) {
      const LF = sF.g.getItem(FF);
      return "number" === typeof LF && Number.isFinite(LF) ? LF : null
    }

    function jF(FF, LF, yF, EF) {
      const VF = sF.g.getItem(FF);
      return VF === LF ? [(0, BF.getOperatingSystem)()] : VF === yF ? [] : EF
    }

    function YF(FF) {
      const LF = sF.g.getItem("replayGrab");
      return "stream" === LF ? [(0, zF.e)()] : "videoFrame" === LF || "bitmap" === LF ? [] : FF
    }
    var xF = yF(39056),
      TF = yF(1494),
      iF = yF(42919),
      dF = yF(42927);

    function FL(FF) {
      return `replayJoiner/${FF}`
    }
    class LL {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nF.e;
        this.baseUrl = FF, this.keepalive = LF
      }
      postPart(FF, LF) {
        const yF = (0, iF.d)(FF, LF),
          EF = xF.o + (0, xF.v)(yF.size);
        return this.post(xF.g, yF, yF.size, EF, FF.sequence)
      }
      finish(FF) {
        const LF = JSON.stringify(FF);
        return this.post(xF.d, LF, (0, nF.f)(LF), 2 * xF.o, FF.sequence)
      }
      release(FF) {
        return !this.keepalive.isInFlight(FL(FF.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${xF.l}`, JSON.stringify(FF))
      }
      async post(FF, LF, yF, EF, VF) {
        const UF = `${this.baseUrl}${FF}`,
          ZF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: LF,
            signal: (0, TF.C)(EF)
          },
          pF = yF <= nF.c ? await this.keepalive.fetch(UF, ZF, yF, FL(VF)) : await fetch(UF, ZF);
        if (!pF.ok) throw new dF.b(`Part joiner ${FF} failed with ${pF.status}`, pF.status);
        return await pF.json()
      }
    }

    function yL(FF) {
      return {
        releaseUrl: `${FF.url}${xF.l}`,
        token: FF.token,
        relay: {
          url: `${FF.url}${xF.h}`,
          maxBytes: xF.f
        }
      }
    }
    var EL = yF(7256);

    function VL(FF) {
      return {
        ...FF,
        videoSegments: [],
        telemetrySegments: [],
        games: FF.games.map((FF => ({
          ...FF
        })))
      }
    }
    class UL {
      constructor(FF, LF, yF, EF) {
        var VF;
        this.journal = FF, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: LF.recordingId,
          uploadToken: LF.uploadToken,
          expiresAtMs: LF.expiresAtMs,
          nextVideoSequence: 0,
          manifest: VL(yF),
          endpoints: EF,
          lateUploadUntilMs: LF.expiresAtMs + fF.d,
          ...void 0 === LF.partJoiner ? {} : {
            partJoiner: yL(LF.partJoiner)
          }
        }, null === (VF = navigator.locks) || void 0 === VF || VF.request((0, EL.r)(LF.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(FF) {
        this.record.manifest = VL(FF), this.putRecording()
      }
      videoQueued(FF, LF) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, LF + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), FF, LF)
      }
      videoPartLanded(FF, LF, yF) {
        this.landedVideo.set(FF, {
          segmentId: FF,
          ...LF
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: FF,
          ...LF
        }, yF)
      }
      telemetryQueued(FF, LF, yF, EF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: yF,
          endMs: EF,
          bytes: LF
        })
      }
      videoUploaded(FF) {
        this.journal.removeVideoChunks(this.record.recordingId, FF)
      }
      videoSettled(FF) {
        this.landedVideo.delete(FF), this.journal.removeVideo(this.record.recordingId, FF)
      }
      telemetryLanded(FF, LF, yF, EF) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: FF,
          startMs: yF,
          endMs: EF,
          bytes: LF,
          landed: !0
        })
      }
      telemetrySettled(FF) {
        this.journal.removeTelemetry(this.record.recordingId, FF)
      }
      domQueued(FF, LF, yF, EF) {
        var VF;
        this.record.nextDomSequence = Math.max(null !== (VF = this.record.nextDomSequence) && void 0 !== VF ? VF : 0, FF + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: yF,
          bytes: LF
        }, EF)
      }
      domTail(FF) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...FF
        })
      }
      domTailDropped(FF) {
        this.journal.removeDomTail(this.record.recordingId, FF)
      }
      domLanded(FF, LF) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: FF,
          chunk: LF,
          bytes: null
        })
      }
      domSettled(FF) {
        this.journal.removeDom(this.record.recordingId, FF)
      }
      timelineQueued(FF) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: FF.uuid,
          event: FF
        })
      }
      timelineSettled(FF) {
        this.journal.removeTimeline(this.record.recordingId, FF)
      }
      setMarker() {
        sF.g.setItem(EL.j, !0)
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
    class ZL {
      constructor(FF) {
        this.deps = FF, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(FF) {
        document.addEventListener("visibilitychange", (() => {
          const FF = document.hidden;
          this.deps.writeEvent(FF ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: FF
          }), FF ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: FF
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: FF
        }), window.addEventListener("pagehide", (FF => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), FF.persisted || this.deps.releaseJoined()
        }), {
          signal: FF
        })
      }
      flushTelemetryOnExit() {
        const FF = performance.now();
        FF - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = FF)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((FF => {
          let {
            sequence: LF,
            meta: yF
          } = FF;
          return "telemetry" === yF.type ? [{
            sequence: LF,
            startMs: yF.startMs,
            endMs: yF.endMs
          }] : []
        }))
      }
    }
    var pL = yF(41546),
      uL = yF.n(pL);

    function HL() {
      return uL()('/*! For license information please see sessionReplayVideo.worker.25197818.worker.js.LICENSE.txt */\n(()=>{var FF={7:()=>{}},LF={};function yF(EF){var VF=LF[EF];if(void 0!==VF)return VF.exports;var UF=LF[EF]={exports:{}};return FF[EF](UF,UF.exports,yF),UF.exports}(()=>{var FF,LF=Object.getPrototypeOf?FF=>Object.getPrototypeOf(FF):FF=>FF.__proto__;yF.t=function(EF,VF){if(1&VF&&(EF=this(EF)),8&VF)return EF;if("object"===typeof EF&&EF){if(4&VF&&EF.__esModule)return EF;if(16&VF&&"function"===typeof EF.then)return EF}var UF=Object.create(null);yF.r(UF);var ZF={};FF=FF||[null,LF({}),LF([]),LF(LF)];for(var pF=2&VF&&EF;"object"==typeof pF&&!~FF.indexOf(pF);pF=LF(pF))Object.getOwnPropertyNames(pF).forEach((FF=>ZF[FF]=()=>EF[FF]));return ZF.default=()=>EF,yF.d(UF,ZF),UF}})(),yF.d=(FF,LF)=>{for(var EF in LF)yF.o(LF,EF)&&!yF.o(FF,EF)&&Object.defineProperty(FF,EF,{enumerable:!0,get:LF[EF]})},yF.o=(FF,LF)=>Object.prototype.hasOwnProperty.call(FF,LF),yF.r=FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(FF,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(FF,"__esModule",{value:!0})};let EF=Date.now()-performance.now();function VF(){const FF=performance.now(),LF=Date.now();return Math.abs(LF-(FF+EF))>20&&(EF=LF-FF),FF+EF}class UF{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(FF){const LF=VF()-FF;(LF<this.offsetMs||LF-this.offsetMs>1e3)&&(this.offsetMs=LF)}recordingMs(FF){return FF/1e3+this.offsetMs}}const ZF=[66,88,70,80];function pF(FF){return 8+FF}function uF(FF){const LF=new Uint8Array(function(FF){return FF.reduce(((FF,LF)=>FF+pF(LF.bytes.byteLength)),9)}(FF)),yF=new DataView(LF.buffer);LF.set(ZF,0),yF.setUint8(4,1),yF.setUint32(5,FF.length,!0);let EF=9,VF=9+8*FF.length;for(const UF of FF)yF.setUint32(EF,Math.max(0,Math.round(UF.offsetMs)),!0),yF.setUint32(EF+4,UF.bytes.byteLength,!0),LF.set(new Uint8Array(UF.bytes),VF),EF+=8,VF+=UF.bytes.byteLength;return LF.buffer}const HF=[...[.7,.6,.5,.42,.35].map((FF=>({width:640,quality:FF}))),{width:480,quality:.35},{width:360,quality:.35}],NF=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function rF(){return new AF(HF,28e3)}class AF{constructor(FF,LF){this.steps=FF,this.targetBytes=LF,this.index=0}get step(){return this.steps[this.index]}record(FF){FF>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):FF<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class CF{constructor(FF){this.post=FF,this.full=rF(),this.small=new AF(NF,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(FF,LF){if(this.due(FF.timestamp))try{this.start(JF(FF,FF.displayWidth,FF.displayHeight,this.full.step.width),null,LF)}catch(yF){this.fail(yF)}}offerEncoded(FF,LF,yF,EF){if(this.due(yF))try{this.start(FF,LF.slice(0),EF)}catch(VF){this.fail(VF)}}due(FF){return!(this.failed||this.encoding||FF-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=FF,!0)}start(FF,LF,yF){const EF=JF(FF,FF.width,FF.height,this.small.step.width);this.encoding=!0,this.encode(FF,LF,EF,yF).finally((()=>{this.encoding=!1}))}async encode(FF,LF,yF,EF){try{const[VF,UF]=await Promise.all([null!==LF&&void 0!==LF?LF:this.encodeFull(FF),yF.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(UF.size);const ZF=UF.size<=8192?await UF.arrayBuffer():null;this.post({type:"still",bytes:VF,small:ZF,atMs:EF},null===ZF?[VF]:[VF,ZF])}catch(VF){this.fail(VF)}}async encodeFull(FF){const LF=await FF.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(LF.size),LF.arrayBuffer()}fail(FF){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",FF)}}function JF(FF,LF,yF,EF){const VF=Math.min(EF,LF),UF=Math.max(1,Math.round(yF*VF/LF)),ZF=new OffscreenCanvas(VF,UF),pF=ZF.getContext("2d");if(null===pF)throw new Error("no 2D context");return pF.drawImage(FF,0,0,VF,UF),ZF}class GF{constructor(FF,LF){this.plan=FF,this.post=LF,this.ladder=rF(),this.clock=new UF,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new CF(LF)}handleFrame(FF,LF,yF){if(this.clock.noteArrival(LF/1e3),this.stopped||this.encoding||this.hidden)return void FF.close();const EF=this.clock.recordingMs(LF),VF=this.pack,UF=null===VF||this.endsPack(VF,EF)?this.ladder.step.width:VF.maxWidth;let ZF;try{if(ZF=JF(FF,FF.width,FF.height,UF),function(FF){const LF=JF(FF,FF.width,FF.height,16),yF=LF.getContext("2d");if(null===yF)return!1;const{data:EF}=yF.getImageData(0,0,LF.width,LF.height);for(let VF=0;VF<EF.length;VF+=4)if(0!==EF[VF]||0!==EF[VF+1]||0!==EF[VF+2])return!1;return!0}(ZF))return void(null!==VF&&this.endsPack(VF,EF)&&this.flush())}catch(pF){return void this.fail(pF)}finally{FF.close()}this.encoding=!0,this.encode(ZF,{atMs:EF,timestampUs:LF,maxWidth:UF,generation:this.generation},yF).finally((()=>{this.encoding=!1}))}setHidden(FF){this.hidden=FF,FF&&this.flush()}flush(){this.generation++;const FF=this.pack;if(this.pack=null,null===FF||0===FF.frames.length)return;const LF=this.nextJournalId++,yF=uF(FF.frames);this.post({type:"videoSegmentOpened",journalId:LF}),this.post({type:"videoPart",journalId:LF,index:0,bytes:yF,meta:{startMs:FF.startMs,endMs:FF.lastMs+FF.frameMs,width:FF.width,height:FF.height,codec:"jpeg"},completeUntilUs:FF.lastUs,completeUntilIndex:null},[yF]),this.post({type:"videoSegmentClosed",journalId:LF,parts:1})}endsPack(FF,LF){return LF-FF.startMs>=this.plan.segmentDurationMs||FF.frames.length>=this.plan.maxFrames}async encode(FF,LF,yF){try{const EF=await FF.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});LF.maxWidth===this.ladder.step.width&&this.ladder.record(EF.size);const VF=await EF.arrayBuffer();if(this.stopped)return;null===yF||this.hidden||LF.generation!==this.generation?null===yF&&null!==this.pack&&this.endsPack(this.pack,LF.atMs)&&this.flush():this.add(VF,LF,yF,FF),this.still.offerEncoded(FF,VF,LF.timestampUs,LF.atMs)}catch(EF){this.fail(EF)}}add(FF,LF,yF,EF){var VF;let{atMs:UF,timestampUs:ZF,maxWidth:uF}=LF;const HF=pF(FF.byteLength),NF=this.pack;if(null!==NF&&(NF.width!==EF.width||NF.height!==EF.height||this.endsPack(NF,UF)||NF.bytes+HF>this.plan.maxBytes)&&this.flush(),9+HF>this.plan.maxBytes)return;const rF=null!==(VF=this.pack)&&void 0!==VF?VF:{startMs:UF,lastMs:UF,lastUs:ZF,frameMs:0,maxWidth:uF,width:EF.width,height:EF.height,bytes:9,frames:[]};rF.frames.push({offsetMs:UF-rF.startMs,bytes:FF}),rF.bytes+=HF,rF.lastMs=UF,rF.lastUs=ZF,rF.frameMs=1e3/yF,this.pack=rF}fail(FF){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${FF instanceof Error?FF.message:String(FF)}`}))}}const eF="bloxdSessionReplayTails";const bF=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function vF(FF){return new Promise(((LF,yF)=>{FF.onsuccess=()=>{LF(FF.result)},FF.onerror=()=>{yF(FF.error)}}))}function QF(FF){return new Promise(((LF,yF)=>{FF.oncomplete=()=>{LF()},FF.onerror=()=>{yF(FF.error)},FF.onabort=()=>{var LF;yF(null!==(LF=FF.error)&&void 0!==LF?LF:new Error("IndexedDB transaction aborted"))}}))}function MF(FF){return IDBKeyRange.bound([FF],[FF,[]])}function wF(FF,LF){return IDBKeyRange.bound([FF,LF],[FF,LF,[]])}class aF{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(FF){this.write(["recordings"],(LF=>{LF.objectStore("recordings").put(FF)}))}putVideoSequence(FF,LF,yF){this.write(["recordings","videoSequences"],(EF=>{EF.objectStore("recordings").put(FF),EF.objectStore("videoSequences").put({recordingId:FF.recordingId,segmentId:LF,sequence:yF})}))}appendVideo(FF,LF){this.write(["videoHeaders","videoChunks"],(yF=>{yF.objectStore("videoHeaders").put(FF);const EF=yF.objectStore("videoChunks");for(const FF of LF)EF.put(FF)}))}putVideoProgress(FF,LF){this.write(["videoProgress","videoChunks"],(yF=>{if(yF.objectStore("videoProgress").put(FF),LF>0){const{recordingId:EF,segmentId:VF}=FF;yF.objectStore("videoChunks").delete(IDBKeyRange.bound([EF,VF,0],[EF,VF,LF],!1,!0))}}))}removeVideoChunks(FF,LF){this.write(["videoChunks"],(yF=>{yF.objectStore("videoChunks").delete(wF(FF,LF))}))}removeVideo(FF,LF){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(yF=>{yF.objectStore("videoHeaders").delete([FF,LF]),yF.objectStore("videoChunks").delete(wF(FF,LF)),yF.objectStore("videoSequences").delete([FF,LF]),yF.objectStore("videoProgress").delete([FF,LF])}))}putTelemetry(FF){this.write(["telemetry"],(LF=>{LF.objectStore("telemetry").put(FF)}))}removeTelemetry(FF,LF){this.write(["telemetry"],(yF=>{yF.objectStore("telemetry").delete([FF,LF])}))}putDom(FF){this.write(["dom"],(LF=>{LF.objectStore("dom").put(FF)}))}queueDom(FF,LF,yF){this.write(["recordings","dom","domTail"],(EF=>{EF.objectStore("recordings").put(FF),EF.objectStore("dom").put(LF),EF.objectStore("domTail").delete(wF(LF.recordingId,yF))}),(EF=>{console.warn(`Session replay couldn\'t journal page recording chunk ${LF.sequence}; a closing tab may lose it.`,EF),this.write(["recordings","domTail"],(EF=>{EF.objectStore("recordings").put(FF),EF.objectStore("domTail").delete(wF(LF.recordingId,yF))}))}))}putDomTail(FF){this.tailRecordings.add(FF.recordingId),this.write(["domTail"],(LF=>{LF.objectStore("domTail").put(FF)}))}removeDomTail(FF,LF){this.write(["domTail"],(yF=>{yF.objectStore("domTail").delete(wF(FF,LF))}))}removeDom(FF,LF){this.write(["dom"],(yF=>{yF.objectStore("dom").delete([FF,LF])}))}putTimeline(FF){this.write(["timeline"],(LF=>{LF.objectStore("timeline").put(FF)}))}removeTimeline(FF,LF){0!==LF.length&&this.write(["timeline"],(yF=>{const EF=yF.objectStore("timeline");for(const VF of LF)EF.delete([FF,VF])}))}async listRecordings(){const FF=await this.open();return await vF(FF.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(FF){const LF=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),yF=MF(FF.recordingId),EF=FF=>vF(LF.objectStore(FF).getAll(yF)),[VF,UF,ZF,pF,uF,HF,NF,rF]=await Promise.all([EF("videoHeaders"),EF("videoChunks"),EF("videoSequences"),EF("videoProgress"),EF("telemetry"),EF("dom"),EF("domTail"),EF("timeline")]);return{recording:FF,telemetry:uF,dom:HF,domTails:NF,timeline:rF,video:VF.map((FF=>{var LF,yF,EF;return{header:FF,sequence:null!==(LF=null===(yF=ZF.find((LF=>LF.segmentId===FF.segmentId)))||void 0===yF?void 0:yF.sequence)&&void 0!==LF?LF:null,progress:null!==(EF=pF.find((LF=>LF.segmentId===FF.segmentId)))&&void 0!==EF?EF:null,chunks:UF.filter((LF=>LF.segmentId===FF.segmentId))}}))}}async deleteRecording(FF){const LF=(await this.open()).transaction([...bF],"readwrite");LF.objectStore("recordings").delete(FF);for(const yF of bF.slice(1))LF.objectStore(yF).delete(MF(FF));await QF(LF)}async forgetSent(FF,LF){const yF=(await this.open()).transaction([...bF],"readwrite"),{recordingId:EF}=FF;yF.objectStore("recordings").put(FF);for(const VF of LF.videoSegmentIds)yF.objectStore("videoHeaders").delete([EF,VF]),yF.objectStore("videoChunks").delete(wF(EF,VF)),yF.objectStore("videoSequences").delete([EF,VF]),yF.objectStore("videoProgress").delete([EF,VF]);for(const VF of LF.telemetrySequences)yF.objectStore("telemetry").delete([EF,VF]);for(const VF of LF.domSequences)yF.objectStore("dom").delete([EF,VF]);for(const VF of LF.domTailChunks)yF.objectStore("domTail").delete(wF(EF,VF));for(const VF of LF.timelineUuids)yF.objectStore("timeline").delete([EF,VF]);await QF(yF)}write(FF,LF){let yF=arguments.length>2&&void 0!==arguments[2]?arguments[2]:FF=>{this.fail(FF)};if(this.failed)return;const EF=EF=>{try{var VF;const UF=EF.transaction(FF,"readwrite");LF(UF),null===(VF=UF.commit)||void 0===VF||VF.call(UF),QF(UF).catch(yF)}catch(UF){yF(UF)}};null===this.db?this.open().then(EF,(FF=>{this.fail(FF)})):EF(this.db)}fail(FF){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",FF),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const FF=FF=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",FF)};try{const LF=this.db.transaction(["domTail"],"readwrite");for(const FF of this.tailRecordings)LF.objectStore("domTail").delete(MF(FF));QF(LF).catch(FF)}catch(LF){FF(LF)}}open(){return this.opening??=new Promise(((FF,LF)=>{const yF=indexedDB.open(eF,5);yF.onupgradeneeded=FF=>{const LF=yF.result;FF.oldVersion<1&&(LF.createObjectStore("recordings",{keyPath:"recordingId"}),LF.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),LF.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),LF.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),LF.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),FF.oldVersion<2&&LF.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),FF.oldVersion<3&&LF.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),FF.oldVersion<4&&LF.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),LF.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let EF=!1;yF.onblocked=()=>{EF=!0,LF(new Error("An older tab holds the upload journal at an earlier version"))},yF.onsuccess=()=>{EF?yF.result.close():(this.db=yF.result,this.db.onversionchange=()=>{var FF;this.dropTails(),null===(FF=this.db)||void 0===FF||FF.close(),this.db=null,this.opening=null},FF(yF.result))},yF.onerror=()=>{LF(yF.error)}})),this.opening}}const RF=.56,qF=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:RF},{fpsScale:.5,areaScale:RF},{fpsScale:1/3,areaScale:RF},{fpsScale:1/6,areaScale:RF},{fpsScale:0,areaScale:RF}];function gF(FF,LF){const{maxFps:yF,maxMacroblocks:EF}=FF;return{maxFps:Math.max(Math.min(2,yF),Math.round(yF*LF.fpsScale)),maxMacroblocks:Math.max(Math.min(510,EF),Math.floor(EF*LF.areaScale))}}class fF{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:qF.length-1;this.lowestLevel=FF,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return qF[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(FF){this.firstSampleMs??=FF.nowMs;const LF=null!==FF.pingMs&&FF.pingMs>300,yF=FF.nowMs-this.firstSampleMs>=3e4;yF&&(null!==FF.gameFps&&FF.gameFps<24||LF)?this.gameStrugglingSinceMs??=FF.nowMs:this.gameStrugglingSinceMs=null,yF&&FF.encoderBackpressureDrops>0?this.backpressureSinceMs??=FF.nowMs:this.backpressureSinceMs=null;const EF=null!==this.backpressureSinceMs&&FF.nowMs-this.backpressureSinceMs>=3e3,VF=EF||null!==this.gameStrugglingSinceMs&&FF.nowMs-this.gameStrugglingSinceMs>=1e4,UF=this.steppedDownForGameFps?45:24,ZF=0===FF.encoderBackpressureDrops&&!LF&&(null===FF.gameFps||FF.gameFps>=UF);return VF?(this.healthySinceMs=null,this.level<this.lowestLevel&&FF.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=FF.nowMs,this.lastChangeReason=EF?"encoderBackpressure":LF?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):ZF&&0!==this.level?(this.healthySinceMs??=FF.nowMs,FF.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=FF.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function tF(FF,LF){return FF.width===LF.width&&FF.height===LF.height}function XF(FF){return Math.max(2,2*Math.floor(FF/2))}function kF(FF){return Math.ceil(FF.width/16)*Math.ceil(FF.height/16)}function PF(FF,LF,yF){const EF=FF.bitrate*kF(LF)/FF.maxMacroblocks;return yF*Math.min(FF.bitrate,Math.max(FF.minBitrate,EF/yF))}class nF{constructor(FF){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/FF}setMaxFps(FF){const LF=1e3/FF;this.nextDueMs+=LF-this.intervalMs,this.intervalMs=LF}shouldKeep(FF){return!(FF<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=FF-this.nextDueMs>this.intervalMs?FF+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const IF=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],DF=["variable","constant"],WF=["realtime","quality"],KF=["quality","realtime"];class cF{constructor(){this.canvas=null,this.context=null}scale(FF,LF){if(FF.displayWidth===LF.width&&FF.displayHeight===LF.height)return FF;return this.contextFor(LF).drawImage(FF,0,0,LF.width,LF.height),new VideoFrame(this.canvas,{timestamp:FF.timestamp,alpha:"discard"})}contextFor(FF){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(FF.width,FF.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===FF.width&&this.canvas.height===FF.height||(this.canvas.width=FF.width,this.canvas.height=FF.height),this.context}}function mF(FF){if(!FF)throw new Error("Assertion failed.")}const hF=Math.PI/180,zF=(Math.PI,[1,0,0,0,1,0,0,0,1]),BF=FF=>{const LF=FF*hF,yF=Math.round(Math.cos(LF)),EF=Math.round(Math.sin(LF));return[yF,EF,0,-EF,yF,0,0,0,1]},oF=(FF,LF)=>[1,0,0,0,1,0,FF,LF,1],sF=(FF,LF)=>{const yF=new Array(9);for(let EF=0;EF<3;EF++)for(let VF=0;VF<3;VF++)yF[3*EF+VF]=FF[3*EF]*LF[VF]+FF[3*EF+1]*LF[3+VF]+FF[3*EF+2]*LF[6+VF];return yF},SF=FF=>FF&&FF[FF.length-1],lF=FF=>FF>=0&&FF<2**32,OF=FF=>{let LF=0;for(;0===FF.readBits(1)&&LF<32;)LF++;if(LF>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<LF)-1+FF.readBits(LF)},jF=FF=>{const LF=OF(FF);return 0===(1&LF)?-(LF>>1):LF+1>>1},YF=FF=>FF.constructor===Uint8Array?FF:ArrayBuffer.isView(FF)?new Uint8Array(FF.buffer,FF.byteOffset,FF.byteLength):new Uint8Array(FF),xF=FF=>FF.constructor===DataView?FF:ArrayBuffer.isView(FF)?new DataView(FF.buffer,FF.byteOffset,FF.byteLength):new DataView(FF),TF="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const LF=new Uint8Array(3*FF.length);let yF=0;for(let EF=0;EF<FF.length;EF++){let VF=FF.charCodeAt(EF);if(VF<128)LF[yF++]=VF;else if(VF<2048)LF[yF++]=192|VF>>6,LF[yF++]=128|63&VF;else if(VF<55296||VF>57343)LF[yF++]=224|VF>>12,LF[yF++]=128|VF>>6&63,LF[yF++]=128|63&VF;else{const UF=EF+1<FF.length?FF.charCodeAt(EF+1):0;VF<56320&&UF>=56320&&UF<=57343?(VF=65536+(VF-55296<<10)+(UF-56320),EF++,LF[yF++]=240|VF>>18,LF[yF++]=128|VF>>12&63,LF[yF++]=128|VF>>6&63,LF[yF++]=128|63&VF):(LF[yF++]=239,LF[yF++]=191,LF[yF++]=189)}}return LF.slice(0,yF)}},iF=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new TF),dF={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},FL={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},LL={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},yL=FF=>!FF||null==FF.primaries&&null==FF.transfer&&null==FF.matrix&&null==FF.fullRange,EL=FF=>FF instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&FF instanceof SharedArrayBuffer||ArrayBuffer.isView(FF);class VL{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let FF;const LF=new Promise((LF=>{let yF=!1;FF=()=>{yF||(LF(),this.pending--,yF=!0)}})),yF=this.currentPromise;return this.currentPromise=LF,this.pending++,await yF,FF}}const UL=()=>{let FF,LF;return{promise:new Promise(((yF,EF)=>{FF=yF,LF=EF})),resolve:FF,reject:LF}},ZL=FF=>{throw new Error(`Unexpected value: ${FF}`)},pL=(FF,LF,yF,EF)=>{yF>>>=0,yF&=16777215,EF?(FF.setUint8(LF,255&yF),FF.setUint8(LF+1,yF>>>8&255),FF.setUint8(LF+2,yF>>>16&255)):(FF.setUint8(LF,yF>>>16&255),FF.setUint8(LF+1,yF>>>8&255),FF.setUint8(LF+2,255&yF))},uL="und",HL=FF=>{let LF=0;for(;0!==FF;)FF&=FF-1,LF++;return LF},NL=/^[a-z]{3}$/,rL=1e6*(1+Number.EPSILON);const AL=(async()=>{})().constructor,CL=FF=>FF instanceof AL||FF instanceof Promise||"function"===typeof FF?.then,JL=function*(FF){for(const LF in FF){const yF=FF[LF];void 0!==yF&&(yield{key:LF,value:yF})}},GL=FF=>"number"===typeof FF&&!Number.isNaN(FF),eL=FF=>{mF(Number.isInteger(FF.num)),mF(Number.isInteger(FF.den)),mF(0!==FF.den);let LF=Math.abs(FF.num),yF=Math.abs(FF.den);for(;0!==yF;){const FF=LF%yF;LF=yF,yF=FF}const EF=LF||1;return{num:FF.num/EF,den:FF.den/EF}};new Map,new Map;const bL=FF=>Array.isArray(FF)?FF:[FF];class vL{constructor(){this._listeners=new Map}on(FF,LF,yF){this._listeners.has(FF)||this._listeners.set(FF,new Set);const EF={er:LF,once:yF?.once??!1};return this._listeners.get(FF).add(EF),()=>{this._listeners.get(FF)?.delete(EF)}}_emit(){for(var FF=arguments.length,LF=new Array(FF),yF=0;yF<FF;yF++)LF[yF]=arguments[yF];const[EF,VF]=LF,UF=this._listeners.get(EF);if(UF)for(const pF of UF){try{pF.er(VF)}catch(ZF){console.error(ZF)}pF.once&&UF.delete(pF)}}}const QL=FF=>null!==FF&&"object"===typeof FF&&Object.getPrototypeOf(FF)===Object.prototype&&Object.values(FF).every((FF=>"string"===typeof FF));class ML{constructor(FF,LF){if(this.data=FF,this.mimeType=LF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof LF)throw new TypeError("mimeType must be a string.")}}class wL{constructor(FF,LF,yF,EF){if(this.data=FF,this.mimeType=LF,this.name=yF,this.description=EF,!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==LF&&"string"!==typeof LF)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==yF&&"string"!==typeof yF)throw new TypeError("name, when provided, must be a string.");if(void 0!==EF&&"string"!==typeof EF)throw new TypeError("description, when provided, must be a string.")}}class aL{constructor(FF){this.bytes=FF,this.pos=0}seekToByte(FF){this.pos=8*FF}readBit(){const FF=Math.floor(this.pos/8),LF=this.bytes[FF]??0,yF=7-(7&this.pos),EF=(LF&1<<yF)>>yF;return this.pos++,EF}readBits(FF){if(1===FF)return this.readBit();let LF=0;for(let yF=0;yF<FF;yF++)LF<<=1,LF|=this.readBit();return LF}writeBits(FF,LF){const yF=this.pos+FF;for(let EF=this.pos;EF<yF;EF++){const FF=Math.floor(EF/8);let VF=this.bytes[FF];const UF=7-(7&EF);VF&=~(1<<UF),VF|=(LF&1<<yF-EF-1)>>yF-EF-1<<UF,this.bytes[FF]=VF}this.pos=yF}copyBits(FF,LF){let yF=0;for(;yF<FF-7;yF+=8)this.writeBits(8,LF.readBits(8));const EF=FF-yF;EF>0&&this.writeBits(EF,LF.readBits(EF))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const FF=this.pos/8,LF=this.bytes[FF]??0;return this.pos+=8,LF}skipBits(FF){this.pos+=FF}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const FF=new aL(this.bytes);return FF.pos=this.pos,FF}}const RL=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],qL=[-1,1,2,3,4,5,6,8],gL=FF=>{const LF=5===FF.objectType||29===FF.objectType,yF=29===FF.objectType,EF=LF?FF.outputSampleRate/2:FF.outputSampleRate,VF=yF?1:FF.outputNumberOfChannels,UF=qL.indexOf(VF);if(-1===UF)throw new TypeError(`Unsupported number of channels: ${FF.outputNumberOfChannels}`);let ZF=16;FF.objectType>=32&&(ZF+=6),15===XL(EF)&&(ZF+=24),LF&&(ZF+=9,15===XL(FF.outputSampleRate)&&(ZF+=24));const pF=Math.ceil(ZF/8),uF=new Uint8Array(pF),HF=new aL(uF);return fL(HF,FF.objectType),tL(HF,EF),HF.writeBits(4,UF),LF&&(tL(HF,FF.outputSampleRate),fL(HF,2)),HF.writeBits(3,0),uF},fL=(FF,LF)=>{LF<32?FF.writeBits(5,LF):(FF.writeBits(5,31),FF.writeBits(6,LF-32))},tL=(FF,LF)=>{const yF=XL(LF);FF.writeBits(4,yF),15===yF&&FF.writeBits(24,LF)},XL=FF=>{const LF=RL.indexOf(FF);return-1===LF?15:LF};var kL;!function(FF){FF[FF.Silent=0]="Silent",FF[FF.Errors=1]="Errors",FF[FF.Warnings=2]="Warnings",FF[FF.Info=3]="Info"}(kL||(kL={}));class PL{constructor(){}static get level(){return PL._level}static set level(FF){if(FF!==kL.Silent&&FF!==kL.Errors&&FF!==kL.Warnings&&FF!==kL.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");PL._level=FF}static get _emitter(){return PL._emitterInstance??=new vL}static on(FF,LF,yF){return PL._emitter.on(FF,LF,yF)}static _error(){for(var FF=arguments.length,LF=new Array(FF),yF=0;yF<FF;yF++)LF[yF]=arguments[yF];PL._emitter._emit("error",LF),PL._level>=kL.Errors&&console.error(...LF)}static _warn(){for(var FF=arguments.length,LF=new Array(FF),yF=0;yF<FF;yF++)LF[yF]=arguments[yF];PL._emitter._emit("warn",LF),PL._level>=kL.Warnings&&console.warn(...LF)}static _info(){for(var FF=arguments.length,LF=new Array(FF),yF=0;yF<FF;yF++)LF[yF]=arguments[yF];PL._emitter._emit("info",LF),PL._level>=kL.Info&&console.info(...LF)}}PL._level=kL.Info,PL._emitterInstance=null;const nL=[48e3,44100,32e3],IL=[24e3,22050,16e3],DL="Mediabunny v1.61.3";var WL,KL;!function(FF){FF[FF.NON_IDR_SLICE=1]="NON_IDR_SLICE",FF[FF.SLICE_DPA=2]="SLICE_DPA",FF[FF.SLICE_DPB=3]="SLICE_DPB",FF[FF.SLICE_DPC=4]="SLICE_DPC",FF[FF.IDR=5]="IDR",FF[FF.SEI=6]="SEI",FF[FF.SPS=7]="SPS",FF[FF.PPS=8]="PPS",FF[FF.AUD=9]="AUD",FF[FF.SPS_EXT=13]="SPS_EXT"}(WL||(WL={})),function(FF){FF[FF.RASL_N=8]="RASL_N",FF[FF.RASL_R=9]="RASL_R",FF[FF.BLA_W_LP=16]="BLA_W_LP",FF[FF.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",FF[FF.VPS_NUT=32]="VPS_NUT",FF[FF.SPS_NUT=33]="SPS_NUT",FF[FF.PPS_NUT=34]="PPS_NUT",FF[FF.AUD_NUT=35]="AUD_NUT",FF[FF.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",FF[FF.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(KL||(KL={}));const cL=function*(FF){let LF=0,yF=-1;for(;LF<FF.length-2;){const EF=FF.indexOf(0,LF);if(-1===EF||EF>=FF.length-2)break;LF=EF;let VF=0;LF+3<FF.length&&0===FF[LF+1]&&0===FF[LF+2]&&1===FF[LF+3]?VF=4:0===FF[LF+1]&&1===FF[LF+2]&&(VF=3),0!==VF?(-1!==yF&&LF>yF&&(yield{offset:yF,length:LF-yF}),yF=LF+VF,LF=yF):LF++}-1!==yF&&yF<FF.length&&(yield{offset:yF,length:FF.length-yF})},mL=FF=>31&FF,hL=FF=>{const LF=[],yF=FF.length;for(let EF=0;EF<yF;EF++)EF+2<yF&&0===FF[EF]&&0===FF[EF+1]&&3===FF[EF+2]?(LF.push(0,0),EF+=2):LF.push(FF[EF]);return new Uint8Array(LF)},zL=(new Uint8Array([0,0,0,1]),(FF,LF)=>{const yF=FF.reduce(((FF,yF)=>FF+LF+yF.byteLength),0),EF=new Uint8Array(yF);let VF=0;for(const UF of FF){const FF=new DataView(EF.buffer,EF.byteOffset,EF.byteLength);switch(LF){case 1:FF.setUint8(VF,UF.byteLength);break;case 2:FF.setUint16(VF,UF.byteLength,!1);break;case 3:pL(FF,VF,UF.byteLength,!1);break;case 4:FF.setUint32(VF,UF.byteLength,!1)}VF+=LF,EF.set(UF,VF),VF+=UF.byteLength}return EF}),BL=FF=>{try{const LF=[],yF=[],EF=[];for(const pF of cL(FF)){const VF=FF.subarray(pF.offset,pF.offset+pF.length),UF=mL(VF[0]);UF===WL.SPS?LF.push(VF):UF===WL.PPS?yF.push(VF):UF===WL.SPS_EXT&&EF.push(VF)}if(0===LF.length)return null;if(0===yF.length)return null;const VF=LF[0],UF=sL(VF);mF(null!==UF);const ZF=100===UF.profileIdc||110===UF.profileIdc||122===UF.profileIdc||144===UF.profileIdc;return{configurationVersion:1,avcProfileIndication:UF.profileIdc,profileCompatibility:UF.constraintFlags,avcLevelIndication:UF.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:LF,pictureParameterSets:yF,chromaFormat:ZF?UF.chromaFormatIdc:null,bitDepthLumaMinus8:ZF?UF.bitDepthLumaMinus8:null,bitDepthChromaMinus8:ZF?UF.bitDepthChromaMinus8:null,sequenceParameterSetExt:ZF?EF:null}}catch(LF){return PL._error("Error building AVC Decoder Configuration Record:",LF),null}},oL={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},sL=FF=>{try{const LF=hL(FF),yF=new aL(LF);yF.skipBits(1),yF.skipBits(2);if(7!==yF.readBits(5))return null;const EF=yF.readAlignedByte(),VF=yF.readAlignedByte(),UF=yF.readAlignedByte();OF(yF);let ZF=1,pF=0,uF=0,HF=0;if(100===EF||110===EF||122===EF||244===EF||44===EF||83===EF||86===EF||118===EF||128===EF){ZF=OF(yF),3===ZF&&(HF=yF.readBits(1)),pF=OF(yF),uF=OF(yF),yF.skipBits(1);if(yF.readBits(1))for(let FF=0;FF<(3!==ZF?8:12);FF++){if(yF.readBits(1)){const LF=FF<6?16:64;let EF=8,VF=8;for(let FF=0;FF<LF;FF++){if(0!==VF){VF=(EF+jF(yF)+256)%256}EF=0===VF?EF:VF}}}}OF(yF);const NF=OF(yF);if(0===NF)OF(yF);else if(1===NF){yF.skipBits(1),jF(yF),jF(yF);const FF=OF(yF);for(let LF=0;LF<FF;LF++)jF(yF)}OF(yF),yF.skipBits(1);const rF=OF(yF),AF=OF(yF),CF=16*(rF+1),JF=16*(AF+1);let GF=CF,eF=JF;const bF=yF.readBits(1);bF||yF.skipBits(1),yF.skipBits(1);if(yF.readBits(1)){const FF=OF(yF),LF=OF(yF),EF=OF(yF),VF=OF(yF);let UF,pF;if(0===(0===HF?ZF:0))UF=1,pF=2-bF;else{UF=3===ZF?1:2,pF=(1===ZF?2:1)*(2-bF)}GF-=UF*(FF+LF),eF-=pF*(EF+VF)}let vF=2,QF=2,MF=2,wF=0,aF={num:1,den:1},RF=null,qF=null,gF=null,fF=null;const tF=yF.pos;if(yF.readBits(1)){if(yF.readBits(1)){const FF=yF.readBits(8);if(255===FF)aF={num:yF.readBits(16),den:yF.readBits(16)};else{const LF=oL[FF];LF&&(aF=LF)}}yF.readBits(1)&&yF.skipBits(1);if(yF.readBits(1)){yF.skipBits(3),wF=yF.readBits(1);yF.readBits(1)&&(vF=yF.readBits(8),QF=yF.readBits(8),MF=yF.readBits(8))}yF.readBits(1)&&(OF(yF),OF(yF));yF.readBits(1)&&(yF.skipBits(32),yF.skipBits(32),yF.skipBits(1));const FF=yF.readBits(1);FF&&SL(yF);const LF=yF.readBits(1);LF&&SL(yF),(FF||LF)&&yF.skipBits(1),yF.skipBits(1),gF=yF.pos,fF=yF.readBits(1),fF&&(yF.skipBits(1),OF(yF),OF(yF),OF(yF),OF(yF),RF=OF(yF),qF=OF(yF))}if(null===RF){mF(null===qF);if(44!==EF&&86!==EF&&100!==EF&&110!==EF&&122!==EF&&244!==EF||!(16&VF)){const FF=rF+1,LF=(2-bF)*(AF+1),yF=ay.find((FF=>FF.level>=UF))??SF(ay),EF=Math.min(Math.floor(yF.maxDpbMbs/(FF*LF)),16);RF=EF,qF=EF}else RF=0,qF=0}return mF(null!==qF),{emulationUnpreventedBytes:LF,profileIdc:EF,constraintFlags:VF,levelIdc:UF,frameMbsOnlyFlag:bF,chromaFormatIdc:ZF,bitDepthLumaMinus8:pF,bitDepthChromaMinus8:uF,codedWidth:CF,codedHeight:JF,displayWidth:GF,displayHeight:eF,pixelAspectRatio:aF,colourPrimaries:vF,matrixCoefficients:MF,transferCharacteristics:QF,fullRangeFlag:wF,numReorderFrames:RF,maxDecFrameBuffering:qF,vuiParametersFlagBitOffset:tF,bitstreamRestrictionFlagBitOffset:gF,bitstreamRestrictionFlag:fF}}catch(LF){return PL._error("Error parsing AVC SPS:",LF),null}},SL=FF=>{const LF=OF(FF);FF.skipBits(4),FF.skipBits(4);for(let yF=0;yF<=LF;yF++)OF(FF),OF(FF),FF.skipBits(1);FF.skipBits(5),FF.skipBits(5),FF.skipBits(5),FF.skipBits(5)},lL=FF=>FF>>1&63,OL=FF=>{try{const LF=[],yF=[],EF=[],VF=[];for(const uF of cL(FF)){const UF=FF.subarray(uF.offset,uF.offset+uF.length),ZF=lL(UF[0]);ZF===KL.VPS_NUT?LF.push(UF):ZF===KL.SPS_NUT?yF.push(UF):ZF===KL.PPS_NUT?EF.push(UF):ZF!==KL.PREFIX_SEI_NUT&&ZF!==KL.SUFFIX_SEI_NUT||VF.push(UF)}if(0===yF.length||0===EF.length)return null;const UF=(FF=>{try{const LF=new aL(hL(FF));LF.skipBits(16),LF.readBits(4);const yF=LF.readBits(3),EF=LF.readBits(1),{general_profile_space:VF,general_tier_flag:UF,general_profile_idc:ZF,general_profile_compatibility_flags:pF,general_constraint_indicator_flags:uF,general_level_idc:HF}=jL(LF,yF);OF(LF);const NF=OF(LF);let rF=0;3===NF&&(rF=LF.readBits(1));const AF=OF(LF),CF=OF(LF);let JF=AF,GF=CF;if(LF.readBits(1)){const FF=OF(LF),yF=OF(LF),EF=OF(LF),VF=OF(LF);let UF=1,ZF=1;const pF=0===rF?NF:0;1===pF?(UF=2,ZF=2):2===pF&&(UF=2,ZF=1),JF-=(FF+yF)*UF,GF-=(EF+VF)*ZF}const eF=OF(LF),bF=OF(LF);OF(LF);const vF=LF.readBits(1);let QF=0;for(let FF=vF?0:yF;FF<=yF;FF++)OF(LF),QF=OF(LF),OF(LF);OF(LF),OF(LF),OF(LF),OF(LF),OF(LF),OF(LF),LF.readBits(1)&&LF.readBits(1)&&YL(LF),LF.skipBits(1),LF.skipBits(1),LF.readBits(1)&&(LF.skipBits(4),LF.skipBits(4),OF(LF),OF(LF),LF.skipBits(1));const MF=OF(LF);if(xL(LF,MF),LF.readBits(1)){const FF=OF(LF);for(let yF=0;yF<FF;yF++)OF(LF),LF.skipBits(1)}LF.skipBits(1),LF.skipBits(1);let wF=2,aF=2,RF=2,qF=0,gF=0,fF={num:1,den:1};if(LF.readBits(1)){const FF=iL(LF,yF);fF=FF.pixelAspectRatio,wF=FF.colourPrimaries,aF=FF.transferCharacteristics,RF=FF.matrixCoefficients,qF=FF.fullRangeFlag,gF=FF.minSpatialSegmentationIdc}return{displayWidth:JF,displayHeight:GF,pixelAspectRatio:fF,colourPrimaries:wF,transferCharacteristics:aF,matrixCoefficients:RF,fullRangeFlag:qF,maxDecFrameBuffering:QF+1,spsMaxSubLayersMinus1:yF,spsTemporalIdNestingFlag:EF,generalProfileSpace:VF,generalTierFlag:UF,generalProfileIdc:ZF,generalProfileCompatibilityFlags:pF,generalConstraintIndicatorFlags:uF,generalLevelIdc:HF,chromaFormatIdc:NF,bitDepthLumaMinus8:eF,bitDepthChromaMinus8:bF,minSpatialSegmentationIdc:gF}}catch(LF){return PL._error("Error parsing HEVC SPS:",LF),null}})(yF[0]);if(!UF)return null;let ZF=0;if(EF.length>0){const FF=EF[0],LF=new aL(hL(FF));LF.skipBits(16),OF(LF),OF(LF),LF.skipBits(1),LF.skipBits(1),LF.skipBits(3),LF.skipBits(1),LF.skipBits(1),OF(LF),OF(LF),jF(LF),LF.skipBits(1),LF.skipBits(1),LF.readBits(1)&&OF(LF),jF(LF),jF(LF),LF.skipBits(1),LF.skipBits(1),LF.skipBits(1),LF.skipBits(1);const yF=LF.readBits(1),VF=LF.readBits(1);ZF=yF||VF?yF&&!VF?2:!yF&&VF?3:0:0}const pF=[...LF.length?[{arrayCompleteness:1,nalUnitType:KL.VPS_NUT,nalUnits:LF}]:[],...yF.length?[{arrayCompleteness:1,nalUnitType:KL.SPS_NUT,nalUnits:yF}]:[],...EF.length?[{arrayCompleteness:1,nalUnitType:KL.PPS_NUT,nalUnits:EF}]:[],...VF.length?[{arrayCompleteness:1,nalUnitType:lL(VF[0][0]),nalUnits:VF}]:[]];return{configurationVersion:1,generalProfileSpace:UF.generalProfileSpace,generalTierFlag:UF.generalTierFlag,generalProfileIdc:UF.generalProfileIdc,generalProfileCompatibilityFlags:UF.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:UF.generalConstraintIndicatorFlags,generalLevelIdc:UF.generalLevelIdc,minSpatialSegmentationIdc:UF.minSpatialSegmentationIdc,parallelismType:ZF,chromaFormatIdc:UF.chromaFormatIdc,bitDepthLumaMinus8:UF.bitDepthLumaMinus8,bitDepthChromaMinus8:UF.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:UF.spsMaxSubLayersMinus1+1,temporalIdNested:UF.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:pF}}catch(LF){return PL._error("Error building HEVC Decoder Configuration Record:",LF),null}},jL=(FF,LF)=>{const yF=FF.readBits(2),EF=FF.readBits(1),VF=FF.readBits(5);let UF=0;for(let NF=0;NF<32;NF++)UF=UF<<1|FF.readBits(1);const ZF=new Uint8Array(6);for(let NF=0;NF<6;NF++)ZF[NF]=FF.readBits(8);const pF=FF.readBits(8),uF=[],HF=[];for(let NF=0;NF<LF;NF++)uF.push(FF.readBits(1)),HF.push(FF.readBits(1));if(LF>0)for(let NF=LF;NF<8;NF++)FF.skipBits(2);for(let NF=0;NF<LF;NF++)uF[NF]&&FF.skipBits(88),HF[NF]&&FF.skipBits(8);return{general_profile_space:yF,general_tier_flag:EF,general_profile_idc:VF,general_profile_compatibility_flags:UF,general_constraint_indicator_flags:ZF,general_level_idc:pF}},YL=FF=>{for(let LF=0;LF<4;LF++)for(let yF=0;yF<(3===LF?2:6);yF++){if(FF.readBits(1)){const yF=Math.min(64,1<<4+(LF<<1));LF>1&&jF(FF);for(let LF=0;LF<yF;LF++)jF(FF)}else OF(FF)}},xL=(FF,LF)=>{const yF=[];for(let EF=0;EF<LF;EF++)yF[EF]=TL(FF,EF,LF,yF)},TL=(FF,LF,yF,EF)=>{let VF=0,UF=0,ZF=0;if(0!==LF&&(UF=FF.readBits(1)),UF){if(LF===yF){ZF=LF-(OF(FF)+1)}else ZF=LF-1;FF.readBits(1),OF(FF);const UF=EF[ZF]??0;for(let LF=0;LF<=UF;LF++){FF.readBits(1)||FF.readBits(1)}VF=EF[ZF]}else{const LF=OF(FF),yF=OF(FF);for(let EF=0;EF<LF;EF++)OF(FF),FF.readBits(1);for(let EF=0;EF<yF;EF++)OF(FF),FF.readBits(1);VF=LF+yF}return VF},iL=(FF,LF)=>{let yF=2,EF=2,VF=2,UF=0,ZF=0,pF={num:1,den:1};if(FF.readBits(1)){const LF=FF.readBits(8);if(255===LF)pF={num:FF.readBits(16),den:FF.readBits(16)};else{const FF=oL[LF];FF&&(pF=FF)}}return FF.readBits(1)&&FF.readBits(1),FF.readBits(1)&&(FF.readBits(3),UF=FF.readBits(1),FF.readBits(1)&&(yF=FF.readBits(8),EF=FF.readBits(8),VF=FF.readBits(8))),FF.readBits(1)&&(OF(FF),OF(FF)),FF.readBits(1),FF.readBits(1),FF.readBits(1),FF.readBits(1)&&(OF(FF),OF(FF),OF(FF),OF(FF)),FF.readBits(1)&&(FF.readBits(32),FF.readBits(32),FF.readBits(1)&&OF(FF),FF.readBits(1)&&dL(FF,!0,LF)),FF.readBits(1)&&(FF.readBits(1),FF.readBits(1),FF.readBits(1),ZF=OF(FF),OF(FF),OF(FF),OF(FF),OF(FF)),{pixelAspectRatio:pF,colourPrimaries:yF,transferCharacteristics:EF,matrixCoefficients:VF,fullRangeFlag:UF,minSpatialSegmentationIdc:ZF}},dL=(FF,LF,yF)=>{let EF=!1,VF=!1,UF=!1;LF&&(EF=1===FF.readBits(1),VF=1===FF.readBits(1),(EF||VF)&&(UF=1===FF.readBits(1),UF&&(FF.readBits(8),FF.readBits(5),FF.readBits(1),FF.readBits(5)),FF.readBits(4),FF.readBits(4),UF&&FF.readBits(4),FF.readBits(5),FF.readBits(5),FF.readBits(5)));for(let ZF=0;ZF<=yF;ZF++){let LF=!0;1===FF.readBits(1)||(LF=1===FF.readBits(1));let yF=!1;LF?OF(FF):yF=1===FF.readBits(1);let ZF=1;if(!yF){ZF=OF(FF)+1}EF&&Fy(FF,ZF,UF),VF&&Fy(FF,ZF,UF)}},Fy=(FF,LF,yF)=>{for(let EF=0;EF<LF;EF++)OF(FF),OF(FF),yF&&(OF(FF),OF(FF)),FF.readBits(1)};var Ly;!function(FF){FF[FF.audAllowed=0]="audAllowed",FF[FF.beforeFirstVcl=1]="beforeFirstVcl",FF[FF.afterFirstVcl=2]="afterFirstVcl",FF[FF.eoBitstreamAllowed=3]="eoBitstreamAllowed",FF[FF.noMoreDataAllowed=4]="noMoreDataAllowed"}(Ly||(Ly={}));const yy=FF=>{const LF=xF(FF),yF=LF.getUint8(9),EF=LF.getUint16(10,!0),VF=LF.getUint32(12,!0),UF=LF.getInt16(16,!0),ZF=LF.getUint8(18);let pF=null;return ZF&&(pF=FF.subarray(19,21+yF)),{outputChannelCount:yF,preSkip:EF,inputSampleRate:VF,outputGain:UF,channelMappingFamily:ZF,channelMappingTable:pF}};var Ey;!function(FF){FF[FF.STREAMINFO=0]="STREAMINFO",FF[FF.VORBIS_COMMENT=4]="VORBIS_COMMENT",FF[FF.PICTURE=6]="PICTURE"}(Ey||(Ey={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Vy=[1,2,3,6],Uy=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Zy=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],py=[16,16,20,20,0,24,24,0],uy=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Hy=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Ny=[32e3,44100,48e3,0],ry=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Ay=[512,1024,2048,4096],Cy=FF=>{const LF=Jy(FF),yF=xF(FF);let EF=LF?4*Math.ceil(LF.frameSize/4):0,VF=null;for(;EF+4<=FF.length&&1683496997===yF.getUint32(EF);){const LF=Gy(FF.subarray(EF));if(!LF)break;VF??=LF,EF+=LF.frameSize}if(LF)return{frameSize:VF?EF:LF.frameSize,sampleRate:LF.sampleRate,numberOfChannels:LF.numberOfChannels,sampleCount:LF.sampleCount,channelLayout:LF.channelLayout,pcmResolution:LF.pcmResolution,bitRate:LF.bitRate,core:LF,hasExtensions:null!==VF};if(!VF?.asset)return null;const{asset:UF}=VF;return{frameSize:EF,sampleRate:UF.sampleRate,numberOfChannels:UF.numberOfChannels,sampleCount:UF.sampleCount,channelLayout:UF.channelLayout,pcmResolution:UF.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Jy=FF=>{if(FF.length<18)return null;if(127!==FF[0]||254!==FF[1]||128!==FF[2]||1!==FF[3])return null;const LF=new aL(FF);if(LF.skipBits(32),LF.skipBits(1),31!==LF.readBits(5))return null;const yF=LF.readBits(1),EF=LF.readBits(7)+1;if(EF%8!==0)return null;const VF=LF.readBits(14)+1;if(VF<96)return null;const UF=LF.readBits(6);if(UF>=uy.length)return null;const ZF=Uy[LF.readBits(4)];if(0===ZF)return null;const pF=Zy[LF.readBits(5)];if(0!==LF.readBits(1))return null;LF.skipBits(4),LF.skipBits(5);const uF=LF.readBits(2);if(3===uF)return null;LF.skipBits(1),yF&&LF.skipBits(16),LF.skipBits(7);const HF=py[LF.readBits(3)];if(0===HF)return null;const NF=0!==uF;return{frameSize:VF,sampleRate:ZF,numberOfChannels:uy[UF]+(NF?1:0),sampleCount:32*EF,channelLayout:Hy[UF]|(NF?8:0),amode:UF,lfePresent:NF,bitRate:pF,pcmResolution:HF}},Gy=FF=>{if(FF.length<10)return null;if(100!==FF[0]||88!==FF[1]||32!==FF[2]||37!==FF[3])return null;const LF=new aL(FF);LF.skipBits(32),LF.skipBits(8);const yF=LF.readBits(2),EF=LF.readBits(1),VF=8+4*EF,UF=16+4*EF;LF.skipBits(VF);const ZF=LF.readBits(UF)+1,pF={frameSize:ZF,asset:null};if(!LF.readBits(1))return pF;const uF=Ny[LF.readBits(2)],HF=512*(LF.readBits(3)+1);LF.readBits(1)&&LF.skipBits(36);const NF=LF.readBits(3)+1,rF=LF.readBits(3)+1,AF=[];for(let bF=0;bF<NF;bF++)AF.push(LF.readBits(yF+1));for(const bF of AF)LF.skipBits(8*HL(bF));if(LF.readBits(1)){LF.skipBits(2);const FF=LF.readBits(2)+1<<2,yF=LF.readBits(2)+1;LF.skipBits(yF*FF)}for(let bF=0;bF<rF;bF++)LF.skipBits(UF);LF.skipBits(9),LF.skipBits(3),LF.readBits(1)&&LF.skipBits(4),LF.readBits(1)&&LF.skipBits(24),LF.readBits(1)&&LF.skipBits(8*(LF.readBits(10)+1));const CF=LF.readBits(5)+1,JF=ry[LF.readBits(4)],GF=LF.readBits(8)+1;let eF=0;if(LF.readBits(1)&&(GF>2&&LF.skipBits(1),GF>6&&LF.skipBits(1),LF.readBits(1))){const FF=LF.readBits(2)+1<<2;eF=LF.readBits(FF)}return 0===uF||LF.getBitsLeft()<0?pF:{frameSize:ZF,asset:{sampleRate:JF,numberOfChannels:GF,sampleCount:Math.round(HF*JF/uF),channelLayout:eF,pcmResolution:CF}}},ey=FF=>{const LF=new Uint8Array(20),yF=xF(LF);yF.setUint32(0,FF.sampleRate),yF.setUint32(4,FF.bitRate),yF.setUint32(8,FF.bitRate),LF[12]=FF.pcmResolution;const EF=FF.core&&!FF.hasExtensions?1:0,VF=new aL(LF);return VF.seekToByte(13),VF.writeBits(2,Math.max(Ay.indexOf(FF.sampleCount),0)),VF.writeBits(5,EF),VF.writeBits(1,FF.core?.lfePresent?1:0),VF.writeBits(6,FF.core?.amode??0),VF.writeBits(14,FF.core?FF.core.frameSize-1:0),VF.writeBits(1,0),VF.writeBits(3,0),VF.writeBits(16,FF.channelLayout),VF.writeBits(1,0),VF.writeBits(1,0),VF.writeBits(1,0),VF.writeBits(5,0),LF},by=["avc","hevc","vp9","av1","vp8","prores"],vy=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Qy=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],My=[...Qy,...vy],wy=["webvtt"],ay=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Ry=["ap4x","ap4h","apch","apcn","apcs","apco"],qy=["dtsc","dtsh","dtsl","dtse"],gy=FF=>{const LF=FF.split("."),yF=Number(LF[1]),EF=LF[2],VF=(yF<<5)+Number(EF.slice(0,-1)),UF="H"===EF.slice(-1)?1:0,ZF=Number(LF[3]);return[129,VF,(UF<<7)+((8===ZF?0:1)<<6)+((12===ZF?1:0)<<5)+((LF[4]?Number(LF[4]):0)<<4)+((LF[5]?Number(LF[5][0]):1)<<3)+((LF[5]?Number(LF[5][1]):1)<<2)+(LF[5]?Number(LF[5][2]):0),0]},fy=/^pcm-([usf])(\\d+)(be)?$/,ty=FF=>{if(mF(vy.includes(FF)),"ulaw"===FF)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===FF)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const LF=fy.exec(FF);let yF;mF(LF),yF="u"===LF[1]?"unsigned":"s"===LF[1]?"signed":"float";return{dataType:yF,sampleSize:Number(LF[2])/8,littleEndian:"be"!==LF[3],silentValue:"pcm-u8"===FF?128:0}},Xy=FF=>FF.startsWith("avc1")||FF.startsWith("avc3")?"avc":FF.startsWith("hev1")||FF.startsWith("hvc1")?"hevc":"vp8"===FF?"vp8":FF.startsWith("vp09")?"vp9":FF.startsWith("av01")?"av1":Ry.includes(FF)?"prores":"mp3"===FF||"mp4a.69"===FF||"mp4a.6B"===FF||"mp4a.6b"===FF||"mp4a.40.34"===FF?"mp3":FF.startsWith("mp4a.40.")||"mp4a.67"===FF?"aac":"opus"===FF||"Opus"===FF?"opus":"vorbis"===FF?"vorbis":"flac"===FF?"flac":"ac-3"===FF||"ac3"===FF?"ac3":"ec-3"===FF||"eac3"===FF?"eac3":qy.includes(FF)?"dts":"ulaw"===FF?"ulaw":"alaw"===FF?"alaw":fy.test(FF)?FF:"webvtt"===FF?"webvtt":null,ky=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Ry],Py=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,ny=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Iy=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Dy=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Wy=(FF,LF)=>{if(!FF)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Video chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ky.some((LF=>FF.decoderConfig.codec.startsWith(LF))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.codedWidth)||FF.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(FF.decoderConfig.codedHeight)||FF.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==FF.decoderConfig.displayAspectWidth&&(!Number.isInteger(FF.decoderConfig.displayAspectWidth)||FF.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectHeight&&(!Number.isInteger(FF.decoderConfig.displayAspectHeight)||FF.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==FF.decoderConfig.displayAspectWidth!==(void 0!==FF.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==FF.decoderConfig.description&&!EL(FF.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==FF.decoderConfig.colorSpace){const{colorSpace:LF}=FF.decoderConfig;if("object"!==typeof LF)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const yF=Object.keys(dF);if(null!=LF.primaries&&!yF.includes(LF.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${yF.join(", ")}.`);const EF=Object.keys(FL);if(null!=LF.transfer&&!EF.includes(LF.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${EF.join(", ")}.`);const VF=Object.keys(LL);if(null!=LF.matrix&&!VF.includes(LF.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${VF.join(", ")}.`);if(null!=LF.fullRange&&"boolean"!==typeof LF.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(FF.decoderConfig.codec.startsWith("avc1")||FF.decoderConfig.codec.startsWith("avc3")){if(!Py.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(FF.decoderConfig.codec.startsWith("hev1")||FF.decoderConfig.codec.startsWith("hvc1")){if(!ny.test(FF.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(FF.decoderConfig.codec.startsWith("vp8")){if("vp8"!==FF.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(FF.decoderConfig.codec.startsWith("vp09")){if(!Iy.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(FF.decoderConfig.codec.startsWith("av01")){if(!Dy.test(FF.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Ry.some((LF=>FF.decoderConfig.codec.startsWith(LF)))&&!Ry.some((LF=>FF.decoderConfig.codec===LF)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ry.join(", ")}.`);if(null!==LF&&Xy(FF.decoderConfig.codec)!==LF)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${LF}\'.`)},Ky=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],cy=(FF,LF)=>{if(!FF)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Audio chunk metadata must be an object.");if(!FF.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof FF.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof FF.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ky.some((LF=>FF.decoderConfig.codec.startsWith(LF))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(FF.decoderConfig.sampleRate)||FF.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(FF.decoderConfig.numberOfChannels)||FF.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==FF.decoderConfig.description&&!EL(FF.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(FF.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(FF.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("mp3")||FF.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==FF.decoderConfig.codec&&"mp4a.69"!==FF.decoderConfig.codec&&"mp4a.6B"!==FF.decoderConfig.codec&&"mp4a.6b"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(FF.decoderConfig.codec.startsWith("opus")){if("opus"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(FF.decoderConfig.description&&FF.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(FF.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!FF.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("flac")){if("flac"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const LF=42;if(!FF.decoderConfig.description||FF.decoderConfig.description.byteLength<LF)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(FF.decoderConfig.codec.startsWith("ac-3")||FF.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(FF.decoderConfig.codec.startsWith("ec-3")||FF.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==FF.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(FF.decoderConfig.codec.startsWith("dts")){if(!qy.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${qy.join(", ")}.`)}else if((FF.decoderConfig.codec.startsWith("pcm")||FF.decoderConfig.codec.startsWith("ulaw")||FF.decoderConfig.codec.startsWith("alaw"))&&!vy.includes(FF.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${vy.join(", ")}).`);if(null!==LF&&Xy(FF.decoderConfig.codec)!==LF)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${FF.decoderConfig.codec}\' does not fit to the track codec \'${LF}\'.`)},my=FF=>{if(!FF)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof FF)throw new TypeError("Subtitle metadata must be an object.");if(!FF.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof FF.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof FF.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var hy;!function(FF){FF[FF.FrameCount=1]="FrameCount",FF[FF.FileSize=2]="FileSize",FF[FF.Toc=4]="Toc"}(hy||(hy={}));class zy{constructor(FF,LF,yF,EF,VF){this.bytes=FF,this.view=LF,this.offset=yF,this.start=EF,this.end=VF,this.bufferPos=EF-yF}static tempFromBytes(FF){return new zy(FF,xF(FF),0,0,FF.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(FF){this.bufferPos=FF-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(FF){this.bufferPos+=FF}slice(FF){let LF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-FF;if(FF<this.start||FF+LF>this.end)throw new RangeError("Slicing outside of original slice.");return new zy(this.bytes,this.view,this.offset,FF,FF+LF)}}const By=(FF,LF)=>{if(FF.filePos<FF.start||FF.filePos+LF>FF.end)throw new RangeError(`Tried reading [${FF.filePos}, ${FF.filePos+LF}), but slice is [${FF.start}, ${FF.end}). This is likely an internal error, please report it alongside the file that caused it.`)},oy=(FF,LF)=>{By(FF,LF);const yF=FF.bytes.subarray(FF.bufferPos,FF.bufferPos+LF);return FF.bufferPos+=LF,yF};var sy,Sy;!function(FF){FF[FF.Unsynchronisation=128]="Unsynchronisation",FF[FF.ExtendedHeader=64]="ExtendedHeader",FF[FF.ExperimentalIndicator=32]="ExperimentalIndicator",FF[FF.Footer=16]="Footer"}(sy||(sy={})),function(FF){FF[FF.ISO_8859_1=0]="ISO_8859_1",FF[FF.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",FF[FF.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",FF[FF.UTF_8=3]="UTF_8"}(Sy||(Sy={}));class ly{constructor(FF){this.mutex=new VL,this.trackTimestampInfo=new WeakMap,this.output=FF}onTrackClose(FF){}validateTimestamp(FF,LF,yF){let EF=this.trackTimestampInfo.get(FF);if(EF){if(yF&&(EF.maxTimestampBeforeLastKeyPacket=EF.maxTimestamp),null!==EF.maxTimestampBeforeLastKeyPacket&&LF<EF.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${LF}s, but largest timestamp is ${EF.maxTimestampBeforeLastKeyPacket}s.`);EF.maxTimestamp=Math.max(EF.maxTimestamp,LF)}else{if(!yF)throw new Error("First packet must be a key packet.");EF={maxTimestamp:LF,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(FF,EF)}}}const Oy=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const jy=FF=>{const LF=Math.floor(FF/36e5),yF=Math.floor(FF%36e5/6e4),EF=Math.floor(FF%6e4/1e3),VF=FF%1e3;return LF.toString().padStart(2,"0")+":"+yF.toString().padStart(2,"0")+":"+EF.toString().padStart(2,"0")+"."+VF.toString().padStart(3,"0")};class Yy{constructor(FF){this.writer=FF,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(FF){this.helperView.setUint32(0,FF,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(FF){this.helperView.setUint32(0,Math.floor(FF/2**32),!1),this.helperView.setUint32(4,FF,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(FF){for(let LF=0;LF<FF.length;LF++)this.helperView.setUint8(LF%8,FF.charCodeAt(LF)),LF%8===7&&this.writer.write(this.helper);FF.length%8!==0&&this.writer.write(this.helper.subarray(0,FF.length%8))}writeBox(FF){if(this.offsets.set(FF,this.writer.getPos()),FF.contents&&!FF.children)this.writeBoxHeader(FF,FF.size??FF.contents.byteLength+8),this.writer.write(FF.contents);else{const LF=this.writer.getPos();if(this.writeBoxHeader(FF,0),FF.contents&&this.writer.write(FF.contents),FF.children)for(const VF of FF.children)VF&&this.writeBox(VF);const yF=this.writer.getPos(),EF=FF.size??yF-LF;this.writer.seek(LF),this.writeBoxHeader(FF,EF),this.writer.seek(yF)}}writeBoxHeader(FF,LF){this.writeU32(FF.largeSize?1:LF),this.writeAscii(FF.type),FF.largeSize&&this.writeU64(LF)}measureBoxHeader(FF){return 8+(FF.largeSize?8:0)}patchBox(FF){const LF=this.offsets.get(FF);mF(void 0!==LF);const yF=this.writer.getPos();this.writer.seek(LF),this.writeBox(FF),this.writer.seek(yF)}measureBox(FF){if(FF.contents&&!FF.children){return this.measureBoxHeader(FF)+FF.contents.byteLength}{let LF=this.measureBoxHeader(FF);if(FF.contents&&(LF+=FF.contents.byteLength),FF.children)for(const yF of FF.children)yF&&(LF+=this.measureBox(yF));return LF}}}const xy=new Uint8Array(8),Ty=new DataView(xy.buffer),iy=FF=>[(FF%256+256)%256],dy=FF=>(Ty.setUint16(0,FF,!1),[xy[0],xy[1]]),FE=FF=>(Ty.setInt16(0,FF,!1),[xy[0],xy[1]]),LE=FF=>(Ty.setUint32(0,FF,!1),[xy[1],xy[2],xy[3]]),yE=FF=>(Ty.setUint32(0,FF,!1),[xy[0],xy[1],xy[2],xy[3]]),EE=FF=>(Ty.setInt32(0,FF,!1),[xy[0],xy[1],xy[2],xy[3]]),VE=FF=>(Ty.setUint32(0,Math.floor(FF/2**32),!1),Ty.setUint32(4,FF,!1),[xy[0],xy[1],xy[2],xy[3],xy[4],xy[5],xy[6],xy[7]]),UE=FF=>(Ty.setInt32(0,Math.floor(FF/2**32),!1),Ty.setUint32(4,FF,!1),[xy[0],xy[1],xy[2],xy[3],xy[4],xy[5],xy[6],xy[7]]),ZE=FF=>(Ty.setInt16(0,256*FF,!1),[xy[0],xy[1]]),pE=FF=>(Ty.setInt32(0,65536*FF,!1),[xy[0],xy[1],xy[2],xy[3]]),uE=FF=>(Ty.setInt32(0,2**30*FF,!1),[xy[0],xy[1],xy[2],xy[3]]),HE=(FF,LF)=>{const yF=[];let EF=FF;do{let FF=127&EF;EF>>=7,yF.length>0&&(FF|=128),yF.push(FF),void 0!==LF&&LF--}while(EF>0||LF);return yF.reverse()},NE=function(FF){let LF=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const yF=Array(FF.length).fill(null).map(((LF,yF)=>FF.charCodeAt(yF)));return LF&&yF.push(0),yF},rE=FF=>[pE(FF[0]),pE(FF[1]),uE(FF[2]),pE(FF[3]),pE(FF[4]),uE(FF[5]),pE(FF[6]),pE(FF[7]),uE(FF[8])],AE=(FF,LF,yF)=>({type:FF,contents:LF&&new Uint8Array(LF.flat(10)),children:yF}),CE=(FF,LF,yF,EF,VF)=>AE(FF,[iy(LF),LE(yF),EF??[]],VF),JE=()=>AE("styp",[NE("iso5"),yE(0),NE("iso5"),NE("iso6"),NE("mp41"),NE("cmfc"),NE("dash")]),GE=(FF,LF)=>{const yF=Math.max(0,FF.minWrittenTimestamp);let EF=Math.max(0,FF.maxWrittenEndTimestamp-yF);return Number.isFinite(EF)||(EF=0),CE("sidx",1,0,[yE(1),yE(lV),VE(jV(yF,lV)),VE(0),dy(0),dy(1),yE(2147483647&LF),yE(jV(EF,lV)),yE(0)])},eE=FF=>({type:"mdat",largeSize:FF}),bE=FF=>AE("moov",void 0,[vE(FF.creationTime,FF.trackDatas),...FF.trackDatas.map((LF=>QE(LF,FF.creationTime))),FF.isFragmented?ZV(FF.trackDatas):null,MV(FF)]),vE=(FF,LF)=>{const yF=Math.max(0,...LF.map((FF=>Math.max(0,jV(YV(FF),lV)+jV(FF.startTimestampOffset??0,lV))))),EF=Math.max(0,...LF.map((FF=>FF.track.id)))+1,VF=!lF(FF)||!lF(yF),UF=VF?VE:yE;return CE("mvhd",+VF,0,[UF(FF),UF(FF),yE(lV),UF(yF),pE(1),ZE(1),Array(10).fill(0),rE(zF),Array(24).fill(0),yE(EF)])},QE=(FF,LF)=>{const yF=OV(FF),EF=null!==FF.startTimestampOffset&&0!==FF.startTimestampOffset;return AE("trak",void 0,[ME(FF,LF),EF?wE(FF):null,aE(FF,LF),void 0!==yF.name?AE("udta",void 0,[AE("name",[...iF.encode(yF.name)])]):null])},ME=(FF,LF)=>{const yF=Math.max(0,jV(YV(FF),lV)+jV(FF.startTimestampOffset??0,lV)),EF=!lF(LF)||!lF(yF),VF=EF?VE:yE;let UF;if("video"===FF.type&&FF.track.metadata.transformationMatrix)UF=FF.track.metadata.transformationMatrix;else if("video"===FF.type){const{rotation:LF,flip:yF}=FF.track.metadata;UF=((FF,LF,yF)=>{const[EF,VF,,UF,ZF]=FF,pF=Math.abs(EF)*LF+Math.abs(UF)*yF,uF=Math.abs(VF)*LF+Math.abs(ZF)*yF;return sF(sF(oF(-LF/2,-yF/2),FF),oF(pF/2,uF/2))})(sF(BF(LF??0),[yF?-1:1,0,0,0,1,0,0,0,1]),FF.info.width,FF.info.height)}else UF=zF;let ZF=2;!1!==FF.track.metadata.disposition?.default&&(ZF|=1);const pF="video"===FF.type?0:"audio"===FF.type?1:"subtitle"===FF.type?2:ZL(FF);return CE("tkhd",+EF,ZF,[VF(LF),VF(LF),yE(FF.track.id),yE(0),VF(yF),Array(8).fill(0),dy(0),dy(pF),ZE("audio"===FF.type?1:0),dy(0),rE(UF),pE("video"===FF.type?FF.info.width:0),pE("video"===FF.type?FF.info.height:0)])},wE=FF=>{const LF=FF.startTimestampOffset;if(mF(null!==LF),LF>0){const yF=jV(LF,lV),EF=jV(YV(FF),lV),VF=!lF(yF)||!lF(EF),UF=VF?VE:yE,ZF=VF?UE:EE;return AE("edts",void 0,[CE("elst",VF?1:0,0,[yE(2),UF(yF),ZF(-1),pE(1),UF(EF),ZF(0),pE(1)])])}{const EF=jV(-LF,FF.timescale),VF=Math.max(0,jV(YV(FF),lV)+jV(LF,lV)),UF=!((yF=EF)>=-(2**31)&&yF<2**31)||!lF(VF),ZF=UF?VE:yE,pF=UF?UE:EE;return AE("edts",void 0,[CE("elst",UF?1:0,0,[yE(1),ZF(VF),pF(EF),pE(1)])])}var yF},aE=(FF,LF)=>AE("mdia",void 0,[RE(FF,LF),fE(!0,qE[FF.type],gE[FF.type]),tE(FF)]),RE=(FF,LF)=>{const yF=jV(YV(FF),FF.timescale),EF=!lF(LF)||!lF(yF),VF=EF?VE:yE;return CE("mdhd",+EF,0,[VF(LF),VF(LF),yE(FF.timescale),VF(yF),dy(WV(FF.track.metadata.languageCode??uL)),dy(0)])},qE={video:"vide",audio:"soun",subtitle:"text"},gE={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},fE=function(FF,LF,yF){let EF=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return CE("hdlr",0,0,[FF?NE("mhlr"):yE(0),NE(LF),NE(EF),yE(0),yE(0),NE(yF,!0)])},tE=FF=>AE("minf",void 0,[XE[FF.type](),kE(),IE(FF)]),XE={video:()=>CE("vmhd",0,1,[dy(0),dy(0),dy(0),dy(0)]),audio:()=>CE("smhd",0,0,[dy(0),dy(0)]),subtitle:()=>CE("nmhd",0,0)},kE=()=>AE("dinf",void 0,[PE()]),PE=()=>CE("dref",0,0,[yE(1)],[nE()]),nE=()=>CE("url ",0,1),IE=FF=>{const LF=FF.compositionTimeOffsetTable.length>1||FF.compositionTimeOffsetTable.some((FF=>0!==FF.sampleCompositionTimeOffset));return AE("stbl",void 0,[DE(FF),dE(FF),LF?VV(FF):null,LF?UV(FF):null,LV(FF),yV(FF),EV(FF),FV(FF)])},DE=FF=>{let LF;if("video"===FF.type)LF=WE(XV(FF.track.source._codec,FF.info.decoderConfig.codec),FF);else if("audio"===FF.type){const yF=PV(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime);mF(yF),LF=zE(yF,FF)}else"subtitle"===FF.type&&(LF=iE(IV[FF.track.source._codec],FF));return mF(LF),CE("stsd",0,0,[yE(1)],[LF])},WE=(FF,LF)=>AE(FF,[Array(6).fill(0),dy(1),dy(0),dy(0),Array(12).fill(0),dy(LF.info.width),dy(LF.info.height),yE(4718592),yE(4718592),yE(0),dy(1),iy(18),NE(DL),Array(13).fill(0),dy(LF.info.hasAlphaChannel?32:24),FE(65535)],[kV[LF.track.source._codec]?.(LF)??null,cE(LF),yL(LF.info.decoderConfig.colorSpace)?null:mE(LF),KE(LF)]),KE=FF=>0===FF.avgBitrate&&0===FF.maxBitrate?null:AE("btrt",[yE(0),yE(FF.maxBitrate),yE(FF.avgBitrate)]),cE=FF=>FF.info.pixelAspectRatio.num===FF.info.pixelAspectRatio.den?null:AE("pasp",[yE(FF.info.pixelAspectRatio.num),yE(FF.info.pixelAspectRatio.den)]),mE=FF=>{const LF=FF.info.decoderConfig.colorSpace;return AE("colr",[NE(FF.muxer.isQuickTime?"nclc":"nclx"),dy(null!=LF?.primaries?dF[LF.primaries]:2),dy(null!=LF?.transfer?FL[LF.transfer]:2),dy(null!=LF?.matrix?LL[LF.matrix]:2),FF.muxer.isQuickTime?[]:iy((LF?.fullRange?1:0)<<7)])},hE=FF=>{if(!FF.info.decoderConfig)return null;const LF=FF.info.decoderConfig,yF=LF.codec.split("."),EF=Number(yF[1]),VF=Number(yF[2]),UF=(Number(yF[3])<<4)+((yF[4]?Number(yF[4]):1)<<1)+(yF[8]?Number(yF[8]):Number(LF.colorSpace?.fullRange??0)),ZF=yF[5]?Number(yF[5]):LF.colorSpace?.primaries?dF[LF.colorSpace.primaries]:1,pF=yF[6]?Number(yF[6]):LF.colorSpace?.transfer?FL[LF.colorSpace.transfer]:1,uF=yF[7]?Number(yF[7]):LF.colorSpace?.matrix?LL[LF.colorSpace.matrix]:1;return CE("vpcC",1,0,[iy(EF),iy(VF),iy(UF),iy(ZF),iy(pF),iy(uF),dy(0)])},zE=(FF,LF)=>{let yF,EF=0,VF=16;const UF=vy.includes(LF.track.source._codec);if(UF){const FF=LF.track.source._codec,{sampleSize:yF}=ty(FF);VF=8*yF,VF>16&&(EF=1)}if(LF.muxer.isQuickTime&&(EF=1),0===EF)yF=[Array(6).fill(0),dy(1),dy(EF),dy(0),yE(0),dy(LF.info.numberOfChannels),dy(VF),dy(0),dy(0),dy(LF.info.sampleRate<65536?LF.info.sampleRate:0),dy(0)];else{const FF=UF?0:-2;yF=[Array(6).fill(0),dy(1),dy(EF),dy(0),yE(0),dy(LF.info.numberOfChannels),dy(Math.min(VF,16)),FE(FF),dy(0),dy(LF.info.sampleRate<65536?LF.info.sampleRate:0),dy(0),UF?[yE(1),yE(VF/8),yE(LF.info.numberOfChannels*VF/8)]:[yE(0),yE(0),yE(0)],yE(2)]}return AE(FF,yF,[nV(LF.track.source._codec,LF.muxer.isQuickTime)?.(LF)??null,KE(LF)])},BE=FF=>{let LF;switch(FF.track.source._codec){case"aac":LF=64;break;case"mp3":LF=107;break;case"vorbis":LF=221;break;default:throw new Error(`Unhandled audio codec: ${FF.track.source._codec}`)}let yF=[...iy(LF),...iy(21),...LE(0),...yE(FF.maxBitrate),...yE(FF.avgBitrate)];if(FF.info.decoderConfig.description){const LF=YF(FF.info.decoderConfig.description);yF=[...yF,...iy(5),...HE(LF.byteLength),...LF]}return yF=[...dy(1),...iy(0),...iy(4),...HE(yF.length),...yF,...iy(6),...iy(1),...iy(2)],yF=[...iy(3),...HE(yF.length),...yF],CE("esds",0,0,yF)},oE=FF=>AE("wave",void 0,[sE(FF),SE(FF),AE("\\0\\0\\0\\0")]),sE=FF=>AE("frma",[NE(PV(FF.track.source._codec,FF.info.decoderConfig.codec,FF.muxer.isQuickTime))]),SE=FF=>{const{littleEndian:LF}=ty(FF.track.source._codec);return AE("enda",[dy(+LF)])},lE=FF=>{let LF=FF.info.numberOfChannels,yF=3840,EF=FF.info.sampleRate,VF=0,UF=0,ZF=new Uint8Array(0);const pF=FF.info.decoderConfig?.description;if(pF){mF(pF.byteLength>=18);const FF=YF(pF),uF=yy(FF);LF=uF.outputChannelCount,yF=uF.preSkip,EF=uF.inputSampleRate,VF=uF.outputGain,UF=uF.channelMappingFamily,uF.channelMappingTable&&(ZF=uF.channelMappingTable)}return AE("dOps",[iy(0),iy(LF),dy(yF),yE(EF),FE(VF),iy(UF),...ZF])},OE=FF=>{const LF=FF.info.decoderConfig?.description;mF(LF);const yF=YF(LF);return CE("dfLa",0,0,[...yF.subarray(4)])},jE=FF=>{const{littleEndian:LF,sampleSize:yF}=ty(FF.track.source._codec);return CE("pcmC",0,0,[iy(+LF),iy(8*yF)])},YE=FF=>{mF(FF.info.primingPacket);const LF=(FF=>{if(FF.length<7)return null;if(11!==FF[0]||119!==FF[1])return null;const LF=new aL(FF);LF.skipBits(16),LF.skipBits(16);const yF=LF.readBits(2);if(3===yF)return null;const EF=LF.readBits(6),VF=LF.readBits(5);if(VF>8)return null;const UF=LF.readBits(3),ZF=LF.readBits(3);return 0!==(1&ZF)&&1!==ZF&&LF.skipBits(2),0!==(4&ZF)&&LF.skipBits(2),2===ZF&&LF.skipBits(2),{fscod:yF,bsid:VF,bsmod:UF,acmod:ZF,lfeon:LF.readBits(1),bitRateCode:Math.floor(EF/2)}})(FF.info.primingPacket.data);if(!LF)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const yF=new Uint8Array(3),EF=new aL(yF);return EF.writeBits(2,LF.fscod),EF.writeBits(5,LF.bsid),EF.writeBits(3,LF.bsmod),EF.writeBits(3,LF.acmod),EF.writeBits(1,LF.lfeon),EF.writeBits(5,LF.bitRateCode),EF.writeBits(5,0),AE("dac3",[...yF])},xE=FF=>{mF(FF.info.primingPacket);const LF=(FF=>{if(FF.length<6)return null;if(11!==FF[0]||119!==FF[1])return null;const LF=new aL(FF);LF.skipBits(16);const yF=LF.readBits(2);if(LF.skipBits(3),0!==yF&&2!==yF)return null;const EF=LF.readBits(11),VF=LF.readBits(2);let UF,ZF=0;3===VF?(ZF=LF.readBits(2),UF=3):UF=LF.readBits(2);const pF=LF.readBits(3),uF=LF.readBits(1),HF=LF.readBits(5);if(HF<11||HF>16)return null;const NF=Vy[UF];let rF;return rF=VF<3?nL[VF]/1e3:IL[ZF]/1e3,{dataRate:Math.round((EF+1)*rF/(16*NF)),substreams:[{fscod:VF,fscod2:ZF,bsid:HF,bsmod:0,acmod:pF,lfeon:uF,numDepSub:0,chanLoc:0}]}})(FF.info.primingPacket.data);if(!LF)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let yF=16;for(const ZF of LF.substreams)yF+=23,ZF.numDepSub>0?yF+=9:yF+=1;const EF=Math.ceil(yF/8),VF=new Uint8Array(EF),UF=new aL(VF);UF.writeBits(13,LF.dataRate),UF.writeBits(3,LF.substreams.length-1);for(const ZF of LF.substreams)UF.writeBits(2,ZF.fscod),UF.writeBits(5,ZF.bsid),UF.writeBits(1,0),UF.writeBits(1,0),UF.writeBits(3,ZF.bsmod),UF.writeBits(3,ZF.acmod),UF.writeBits(1,ZF.lfeon),UF.writeBits(3,0),UF.writeBits(4,ZF.numDepSub),ZF.numDepSub>0?UF.writeBits(9,ZF.chanLoc):UF.writeBits(1,0);return AE("dec3",[...VF])},TE=FF=>{mF(FF.info.primingPacket);const LF=Cy(FF.info.primingPacket.data);if(!LF)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return AE("ddts",[...ey(LF)])},iE=(FF,LF)=>AE(FF,[Array(6).fill(0),dy(1)],[DV[LF.track.source._codec](LF),KE(LF)]),dE=FF=>CE("stts",0,0,[yE(FF.timeToSampleTable.length),FF.timeToSampleTable.map((FF=>[yE(FF.sampleCount),yE(FF.sampleDelta)]))]),FV=FF=>{if(FF.samples.every((FF=>"key"===FF.type)))return null;const LF=[...FF.samples.entries()].filter((FF=>{let[,LF]=FF;return"key"===LF.type}));return CE("stss",0,0,[yE(LF.length),LF.map((FF=>{let[LF]=FF;return yE(LF+1)}))])},LV=FF=>CE("stsc",0,0,[yE(FF.compactlyCodedChunkTable.length),FF.compactlyCodedChunkTable.map((FF=>[yE(FF.firstChunk),yE(FF.samplesPerChunk),yE(1)]))]),yV=FF=>{if("audio"===FF.type&&FF.info.requiresPcmTransformation){const{sampleSize:LF}=ty(FF.track.source._codec);return CE("stsz",0,0,[yE(LF*FF.info.numberOfChannels),yE(FF.samples.reduce(((LF,yF)=>LF+jV(yF.duration,FF.timescale)),0))])}return CE("stsz",0,0,[yE(0),yE(FF.samples.length),FF.samples.map((FF=>yE(FF.size)))])},EV=FF=>FF.finalizedChunks.length>0&&SF(FF.finalizedChunks).offset>=2**32?CE("co64",0,0,[yE(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>VE(FF.offset)))]):CE("stco",0,0,[yE(FF.finalizedChunks.length),FF.finalizedChunks.map((FF=>yE(FF.offset)))]),VV=FF=>CE("ctts",1,0,[yE(FF.compositionTimeOffsetTable.length),FF.compositionTimeOffsetTable.map((FF=>[yE(FF.sampleCount),EE(FF.sampleCompositionTimeOffset)]))]),UV=FF=>{let LF=1/0,yF=-1/0,EF=1/0,VF=-1/0;mF(FF.compositionTimeOffsetTable.length>0),mF(FF.samples.length>0);for(let ZF=0;ZF<FF.compositionTimeOffsetTable.length;ZF++){const EF=FF.compositionTimeOffsetTable[ZF];LF=Math.min(LF,EF.sampleCompositionTimeOffset),yF=Math.max(yF,EF.sampleCompositionTimeOffset)}for(let ZF=0;ZF<FF.samples.length;ZF++){const LF=FF.samples[ZF];EF=Math.min(EF,jV(LF.timestamp,FF.timescale)),VF=Math.max(VF,jV(LF.timestamp+LF.duration,FF.timescale))}const UF=Math.max(-LF,0);return VF>=2**31?null:CE("cslg",0,0,[EE(UF),EE(LF),EE(yF),EE(EF),EE(VF)])},ZV=FF=>AE("mvex",void 0,FF.map(pV)),pV=FF=>CE("trex",0,0,[yE(FF.track.id),yE(1),yE(0),yE(0),yE(0)]),uV=(FF,LF)=>AE("moof",void 0,[HV(FF),...LF.map(rV)]),HV=FF=>CE("mfhd",0,0,[yE(FF)]),NV=FF=>{let LF=0,yF=0;const EF="delta"===FF.type;return yF|=+EF,LF|=EF?1:2,LF<<24|yF<<16},rV=FF=>AE("traf",void 0,[AV(FF),CV(FF),JV(FF)]),AV=FF=>{mF(FF.currentChunk);let LF=0;LF|=8,LF|=16,LF|=32,LF|=131072;const yF=FF.currentChunk.samples[1]??FF.currentChunk.samples[0],EF={duration:yF.timescaleUnitsToNextSample,size:yF.size,flags:NV(yF)};return CE("tfhd",0,131128,[yE(FF.track.id),yE(EF.duration),yE(EF.size),yE(EF.flags)])},CV=FF=>(mF(FF.currentChunk),CE("tfdt",1,0,[VE(jV(FF.currentChunk.startTimestamp,FF.timescale))])),JV=FF=>{mF(FF.currentChunk);const LF=FF.currentChunk.samples.map((FF=>FF.timescaleUnitsToNextSample)),yF=FF.currentChunk.samples.map((FF=>FF.size)),EF=FF.currentChunk.samples.map(NV),VF=FF.currentChunk.samples.map((LF=>jV(LF.timestamp-LF.decodeTimestamp,FF.timescale))),UF=new Set(LF),ZF=new Set(yF),pF=new Set(EF),uF=new Set(VF),HF=2===pF.size&&EF[0]!==EF[1],NF=UF.size>1,rF=ZF.size>1,AF=!HF&&pF.size>1,CF=uF.size>1||[...uF].some((FF=>0!==FF));let JF=0;return JF|=1,JF|=4*+HF,JF|=256*+NF,JF|=512*+rF,JF|=1024*+AF,JF|=2048*+CF,CE("trun",1,JF,[yE(FF.currentChunk.samples.length),yE(FF.currentChunk.offset-FF.currentChunk.moofOffset||0),HF?yE(EF[0]):[],FF.currentChunk.samples.map(((FF,UF)=>[NF?yE(LF[UF]):[],rF?yE(yF[UF]):[],AF?yE(EF[UF]):[],CF?EE(VF[UF]):[]]))])},GV=FF=>CE("tfra",1,0,[yE(FF.track.id),yE(63),yE(FF.finalizedChunks.length),FF.finalizedChunks.map((LF=>[VE(jV(LF.samples[0].timestamp,FF.timescale)),VE(LF.moofOffset),yE(LF.trafIndex+1),yE(1),yE(1)]))]),eV=()=>CE("mfro",0,0,[yE(0)]),bV=()=>AE("vtte"),vV=(FF,LF,yF,EF,VF)=>AE("vttc",void 0,[null!==VF?AE("vsid",[EE(VF)]):null,null!==yF?AE("iden",[...iF.encode(yF)]):null,null!==LF?AE("ctim",[...iF.encode(jy(LF))]):null,null!==EF?AE("sttg",[...iF.encode(EF)]):null,AE("payl",[...iF.encode(FF)])]),QV=FF=>AE("vtta",[...iF.encode(FF)]),MV=FF=>{const LF=[],yF=FF.format._options.metadataFormat??"auto",EF=FF.output._metadataTags;if("mdir"===yF||"auto"===yF&&!FF.isQuickTime){const FF=gV(EF);FF&&LF.push(FF)}else if("mdta"===yF){const FF=fV(EF);FF&&LF.push(FF)}else("udta"===yF||"auto"===yF&&FF.isQuickTime)&&wV(LF,FF.output._metadataTags);return 0===LF.length?null:AE("udta",void 0,LF)},wV=(FF,LF)=>{for(const{key:yF,value:EF}of JL(LF))switch(yF){case"title":FF.push(aV("\\xa9nam",EF));break;case"description":FF.push(aV("\\xa9des",EF));break;case"artist":FF.push(aV("\\xa9ART",EF));break;case"album":FF.push(aV("\\xa9alb",EF));break;case"albumArtist":FF.push(aV("albr",EF));break;case"genre":FF.push(aV("\\xa9gen",EF));break;case"date":FF.push(aV("\\xa9day",EF.toISOString().slice(0,10)));break;case"comment":FF.push(aV("\\xa9cmt",EF));break;case"lyrics":FF.push(aV("\\xa9lyr",EF));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:ZL(yF)}if(LF.raw)for(const yF in LF.raw){const EF=LF.raw[yF];null==EF||4!==yF.length||FF.some((FF=>FF.type===yF))||("string"===typeof EF?FF.push(aV(yF,EF)):EF instanceof Uint8Array&&FF.push(AE(yF,Array.from(EF))))}},aV=(FF,LF)=>{const yF=iF.encode(LF);return AE(FF,[dy(yF.length),dy(WV("und")),Array.from(yF)])},RV={"image/jpeg":13,"image/png":14,"image/bmp":27},qV=(FF,LF)=>{const yF=[];for(const{key:EF,value:VF}of JL(FF))switch(EF){case"title":yF.push({key:LF?"title":"\\xa9nam",value:tV(VF)});break;case"description":yF.push({key:LF?"description":"\\xa9des",value:tV(VF)});break;case"artist":yF.push({key:LF?"artist":"\\xa9ART",value:tV(VF)});break;case"album":yF.push({key:LF?"album":"\\xa9alb",value:tV(VF)});break;case"albumArtist":yF.push({key:LF?"album_artist":"aART",value:tV(VF)});break;case"comment":yF.push({key:LF?"comment":"\\xa9cmt",value:tV(VF)});break;case"genre":yF.push({key:LF?"genre":"\\xa9gen",value:tV(VF)});break;case"beatsPerMinute":LF||yF.push({key:"tmpo",value:AE("data",[yE(21),yE(0),dy(VF)])});break;case"lyrics":yF.push({key:LF?"lyrics":"\\xa9lyr",value:tV(VF)});break;case"date":yF.push({key:LF?"date":"\\xa9day",value:tV(VF.toISOString().slice(0,10))});break;case"images":for(const FF of VF)"coverFront"===FF.kind&&yF.push({key:"covr",value:AE("data",[yE(RV[FF.mimeType]??0),yE(0),Array.from(FF.data)])});break;case"trackNumber":if(LF){const LF=void 0!==FF.tracksTotal?`${VF}/${FF.tracksTotal}`:VF.toString();yF.push({key:"track",value:tV(LF)})}else yF.push({key:"trkn",value:AE("data",[yE(0),yE(0),dy(0),dy(VF),dy(FF.tracksTotal??0),dy(0)])});break;case"discNumber":LF||yF.push({key:"disc",value:AE("data",[yE(0),yE(0),dy(0),dy(VF),dy(FF.discsTotal??0),dy(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:ZL(EF)}if(FF.raw)for(const EF in FF.raw){const VF=FF.raw[EF];null==VF||!LF&&4!==EF.length||yF.some((FF=>FF.key===EF))||("string"===typeof VF?yF.push({key:EF,value:tV(VF)}):VF instanceof Uint8Array?yF.push({key:EF,value:AE("data",[yE(0),yE(0),Array.from(VF)])}):VF instanceof ML&&yF.push({key:EF,value:AE("data",[yE(RV[VF.mimeType]??0),yE(0),Array.from(VF.data)])}))}return yF},gV=FF=>{const LF=qV(FF,!1);return 0===LF.length?null:CE("meta",0,0,void 0,[fE(!1,"mdir","","appl"),AE("ilst",void 0,LF.map((FF=>AE(FF.key,void 0,[FF.value]))))])},fV=FF=>{const LF=qV(FF,!0);return 0===LF.length?null:AE("meta",void 0,[fE(!1,"mdta",""),CE("keys",0,0,[yE(LF.length)],LF.map((FF=>AE("mdta",[...iF.encode(FF.key)])))),AE("ilst",void 0,LF.map(((FF,LF)=>{const yF=String.fromCharCode(...yE(LF+1));return AE(yF,void 0,[FF.value])})))])},tV=FF=>AE("data",[yE(1),yE(0),...iF.encode(FF)]),XV=(FF,LF)=>{switch(FF){case"avc":return LF.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return LF}},kV={avc:FF=>FF.info.decoderConfig&&AE("avcC",[...YF(FF.info.decoderConfig.description)]),hevc:FF=>FF.info.decoderConfig&&AE("hvcC",[...YF(FF.info.decoderConfig.description)]),vp8:hE,vp9:hE,av1:FF=>AE("av1C",gy(FF.info.decoderConfig.codec)),prores:null},PV=(FF,LF,yF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return LF}if(yF)switch(FF){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},nV=(FF,LF)=>{switch(FF){case"aac":case"mp3":case"vorbis":return BE;case"opus":return lE;case"flac":return OE;case"ac3":return YE;case"eac3":return xE;case"dts":return TE}if(LF)switch(FF){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return oE}else switch(FF){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return jE}return null},IV={webvtt:"wvtt"},DV={webvtt:FF=>AE("vttC",[...iF.encode(FF.info.config.description)])},WV=FF=>{mF(3===FF.length);let LF=0;for(let yF=0;yF<3;yF++)LF<<=5,LF+=FF.charCodeAt(yF)-96;return LF};class KV{constructor(FF,LF){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,FF._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=FF,FF._setMonotonicity(LF),FF._writerAcquired=!0}start(){mF(!this.started),this.target._start(),this.started=!0}write(FF){mF(this.started&&!this.finalized),this.maybeTrackWrites(FF),this.target._write(FF,this.pos),this.pos+=FF.byteLength}seek(FF){this.pos=FF}getPos(){return this.pos}async flush(){return mF(this.started&&!this.finalized),this.target._flush()}async finalize(){mF(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(FF){if(!this.trackedWrites)return;let LF=this.getPos();if(LF<this.trackedStart){if(LF+FF.byteLength<=this.trackedStart)return;FF=FF.subarray(this.trackedStart-LF),LF=0}const yF=LF+FF.byteLength-this.trackedStart;let EF=this.trackedWrites.byteLength;for(;EF<yF;)EF*=2;if(EF!==this.trackedWrites.byteLength){const FF=new Uint8Array(EF);FF.set(this.trackedWrites,0),this.trackedWrites=FF}this.trackedWrites.set(FF,LF-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,LF+FF.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const FF={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,FF}}yF(7);class cV extends vL{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(FF){!1!==this._monotonicity&&(this._monotonicity=FF)}_dispatchWrite(FF,LF){this.onwrite?.(FF,LF),this._emit("write",{start:FF,end:LF})}slice(FF){if(!Number.isInteger(FF)||FF<0)throw new TypeError("offset must be a non-negative integer.");return new oV(this,FF)}}const mV=65536,hV=2**32;class zV extends cV{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!FF||"object"!==typeof FF)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=FF,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(mV,{maxByteLength:hV})}catch{this._buffer=new ArrayBuffer(mV),this._supportsResize=!1}else this._buffer=new ArrayBuffer(mV);this._bytes=new Uint8Array(this._buffer)}_ensureSize(FF){let LF=this._buffer.byteLength;for(;LF<FF;)LF*=2;if(LF!==this._buffer.byteLength){if(LF>hV)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(LF);else{const FF=new ArrayBuffer(LF),yF=new Uint8Array(FF);yF.set(this._bytes,0),this._buffer=FF,this._bytes=yF}}}_start(){}_write(FF,LF){this._ensureSize(LF+FF.byteLength),this._bytes.set(FF,LF),this._maxPos=Math.max(this._maxPos,LF+FF.byteLength),this._dispatchWrite(LF,LF+FF.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(FF,LF){return this._bytes.slice(FF,LF)}}class BV extends cV{_start(){}_write(FF,LF){this._dispatchWrite(LF,LF+FF.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class oV extends cV{constructor(FF,LF){super(),this._baseTarget=FF,this._offset=LF}_start(){}_write(FF,LF){this._baseTarget._write(FF,this._offset+LF),this._dispatchWrite(LF,LF+FF.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(FF){super._setMonotonicity(FF),this._baseTarget._setMonotonicity(FF)}}class sV{constructor(FF,LF){if(this.rootPath=FF,this.getTarget=LF,"string"!==typeof FF)throw new TypeError("rootPath must be a string.");if("function"!==typeof LF)throw new TypeError("getTarget must be a function.")}}const SV=FF=>{const LF=FF.filePos,yF=oy(FF,9),EF=new aL(yF);if(4095!==EF.readBits(12))return null;EF.skipBits(1);if(0!==EF.readBits(2))return null;const VF=EF.readBits(1),UF=EF.readBits(2)+1,ZF=EF.readBits(4);if(15===ZF)return null;EF.skipBits(1);const pF=EF.readBits(3);if(0===pF)throw new Error("ADTS frames with channel configuration 0 are not supported.");EF.skipBits(1),EF.skipBits(1),EF.skipBits(1),EF.skipBits(1);const uF=EF.readBits(13);EF.skipBits(11);const HF=EF.readBits(2)+1;if(1!==HF)throw new Error("ADTS frames with more than one AAC frame are not supported.");let NF=null;return 1===VF?FF.filePos-=2:NF=EF.readBits(16),{objectType:UF,samplingFrequencyIndex:ZF,channelConfiguration:pF,frameLength:uF,numberOfAacFrames:HF,crcCheck:NF,startPos:LF}},lV=57600,OV=FF=>{const LF={},yF=FF.track;return void 0!==yF.metadata.name&&(LF.name=yF.metadata.name),LF},jV=function(FF,LF){const yF=FF*LF;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(yF):yF},YV=FF=>{if(0===FF.samples.length)return 0;let LF=1/0,yF=-1/0;for(let EF=0;EF<FF.samples.length;EF++){const VF=FF.samples[EF];VF.timestamp<LF&&(LF=VF.timestamp),VF.timestamp+VF.duration>yF&&(yF=VF.timestamp+VF.duration)}return LF===1/0?0:yF-LF};class xV extends ly{constructor(FF,LF){super(FF),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new zV,this.auxWriter=new KV(this.auxTarget,!1),this.auxBoxWriter=new Yy(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=UL(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=LF,this.formatOptions={...LF._options},this.isQuickTime=LF instanceof QU,this.isCmaf=LF instanceof vU,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(LF instanceof vU?1/0:1),this.auxWriter.start()}async start(){const FF=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((FF=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:FF instanceof zV)),this.boxWriter=new Yy(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof zV&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const FF=await this.output._getInitTarget(),LF=new KV(FF,!0);LF.start(),this.initWriter=LF,this.initBoxWriter=new Yy(LF)}const LF=this.output.tracks.some((FF=>FF.isVideoTrack()&&"avc"===FF.source._codec));{const FF=this.initBoxWriter??this.boxWriter;if(mF(FF),this.formatOptions.onFtyp&&FF.writer.startTrackingWrites(),FF.writeBox((FF=>{const LF=512;return FF.isQuickTime?AE("ftyp",[NE("qt  "),yE(LF),NE("qt  ")]):FF.fragmented?FF.cmaf?AE("ftyp",[NE("iso5"),yE(LF),NE("iso5"),NE("iso6"),NE("mp41"),NE("cmfc"),NE("dash")]):AE("ftyp",[NE("iso5"),yE(LF),NE("iso5"),NE("iso6"),NE("mp41")]):AE("ftyp",[NE("isom"),yE(LF),NE("isom"),FF.holdsAvc?NE("avc1"):[],NE("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:LF,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:LF,start:yF}=FF.writer.stopTrackingWrites();this.formatOptions.onFtyp(LF,yF)}this.ftypSize=FF.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const yF of this.output.tracks)if(void 0===yF.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(mF(this.writer),mF(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=eE(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const yF of this.output.tracks)yF.isVideoTrack()&&yF.metadata.decoderConfig?this.getVideoTrackData(yF,yF.metadata.primingPacket??null,{decoderConfig:yF.metadata.decoderConfig}):yF.isAudioTrack()&&yF.metadata.decoderConfig&&this.getAudioTrackData(yF,yF.metadata.primingPacket??null,{decoderConfig:yF.metadata.decoderConfig});FF()}allTracksAreKnown(){for(const FF of this.output.tracks)if(!FF.source._closed&&!this.trackDatas.some((LF=>LF.track===FF)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const FF=this.trackDatas.map((FF=>{if("video"===FF.type)return FF.info.decoderConfig.codec;if("audio"===FF.type)return FF.info.decoderConfig.codec;return{webvtt:"wvtt"}[FF.track.source._codec]}));return(FF=>{let LF=(FF.hasVideo?"video/":FF.hasAudio?"audio/":"application/")+(FF.isQuickTime?"quicktime":"mp4");FF.codecStrings.length>0&&(LF+=`; codecs="${[...new Set(FF.codecStrings)].join(", ")}"`);return LF})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((FF=>"video"===FF.type)),hasAudio:this.trackDatas.some((FF=>"audio"===FF.type)),codecStrings:FF})}getVideoTrackData(FF,LF,yF){const EF=this.trackDatas.find((LF=>LF.track===FF));if(EF)return EF;Wy(yF,FF.source._codec),mF(yF),mF(yF.decoderConfig);const VF={...yF.decoderConfig};mF(void 0!==VF.codedWidth),mF(void 0!==VF.codedHeight);let UF=!1;if("avc"!==FF.source._codec||VF.description){if("hevc"===FF.source._codec&&!VF.description){if(!LF)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const FF=OL(LF.data);if(!FF)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");VF.description=(FF=>{const LF=[];LF.push(FF.configurationVersion),LF.push((3&FF.generalProfileSpace)<<6|(1&FF.generalTierFlag)<<5|31&FF.generalProfileIdc),LF.push(FF.generalProfileCompatibilityFlags>>>24&255),LF.push(FF.generalProfileCompatibilityFlags>>>16&255),LF.push(FF.generalProfileCompatibilityFlags>>>8&255),LF.push(255&FF.generalProfileCompatibilityFlags),LF.push(...FF.generalConstraintIndicatorFlags),LF.push(255&FF.generalLevelIdc),LF.push(240|FF.minSpatialSegmentationIdc>>8&15),LF.push(255&FF.minSpatialSegmentationIdc),LF.push(252|3&FF.parallelismType),LF.push(252|3&FF.chromaFormatIdc),LF.push(248|7&FF.bitDepthLumaMinus8),LF.push(248|7&FF.bitDepthChromaMinus8),LF.push(FF.avgFrameRate>>8&255),LF.push(255&FF.avgFrameRate),LF.push((3&FF.constantFrameRate)<<6|(7&FF.numTemporalLayers)<<3|(1&FF.temporalIdNested)<<2|3&FF.lengthSizeMinusOne),LF.push(255&FF.arrays.length);for(const yF of FF.arrays){LF.push((1&yF.arrayCompleteness)<<7|63&yF.nalUnitType),LF.push(yF.nalUnits.length>>8&255),LF.push(255&yF.nalUnits.length);for(const FF of yF.nalUnits){LF.push(FF.length>>8&255),LF.push(255&FF.length);for(let yF=0;yF<FF.length;yF++)LF.push(FF[yF])}}return new Uint8Array(LF)})(FF),UF=!0}}else{if(!LF)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const FF=BL(LF.data);if(!FF)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");VF.description=(FF=>{const LF=[];LF.push(FF.configurationVersion),LF.push(FF.avcProfileIndication),LF.push(FF.profileCompatibility),LF.push(FF.avcLevelIndication),LF.push(252|3&FF.lengthSizeMinusOne),LF.push(224|31&FF.sequenceParameterSets.length);for(const yF of FF.sequenceParameterSets){const FF=yF.byteLength;LF.push(FF>>8),LF.push(255&FF);for(let EF=0;EF<FF;EF++)LF.push(yF[EF])}LF.push(FF.pictureParameterSets.length);for(const yF of FF.pictureParameterSets){const FF=yF.byteLength;LF.push(FF>>8),LF.push(255&FF);for(let EF=0;EF<FF;EF++)LF.push(yF[EF])}if((100===FF.avcProfileIndication||110===FF.avcProfileIndication||122===FF.avcProfileIndication||144===FF.avcProfileIndication)&&null!==FF.chromaFormat){mF(null!==FF.bitDepthLumaMinus8),mF(null!==FF.bitDepthChromaMinus8),mF(null!==FF.sequenceParameterSetExt),LF.push(252|3&FF.chromaFormat),LF.push(248|7&FF.bitDepthLumaMinus8),LF.push(248|7&FF.bitDepthChromaMinus8),LF.push(FF.sequenceParameterSetExt.length);for(const yF of FF.sequenceParameterSetExt){const FF=yF.byteLength;LF.push(FF>>8),LF.push(255&FF);for(let EF=0;EF<FF;EF++)LF.push(yF[EF])}}return new Uint8Array(LF)})(FF),UF=!0}const ZF=((FF,LF)=>{const yF=FF<0?-1:1;let EF=0,VF=1,UF=1,ZF=0,pF=FF=Math.abs(FF);for(;;){const FF=Math.floor(pF),uF=FF*UF+EF,HF=FF*ZF+VF;if(HF>LF)return{num:yF*UF,den:ZF};if(EF=UF,VF=ZF,UF=uF,ZF=HF,pF=1/(pF-FF),!isFinite(pF))break}return{num:yF*UF,den:ZF}})(1/(FF.metadata.frameRate??lV),1e6).den,pF=VF.displayAspectWidth,uF=VF.displayAspectHeight,HF=void 0===pF||void 0===uF?{num:1,den:1}:eL({num:pF*VF.codedHeight,den:uF*VF.codedWidth}),NF="ap4h"===VF.codec||"ap4x"===VF.codec,rF={muxer:this,track:FF,type:"video",info:{width:VF.codedWidth,height:VF.codedHeight,pixelAspectRatio:HF,decoderConfig:VF,requiresAnnexBTransformation:UF,hasAlphaChannel:NF},timescale:ZF,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(rF),this.trackDatas.sort(((FF,LF)=>FF.track.id-LF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),rF}getAudioTrackData(FF,LF,yF){const EF=this.trackDatas.find((LF=>LF.track===FF));if(EF)return EF;cy(yF,FF.source._codec),mF(yF),mF(yF.decoderConfig);const VF={...yF.decoderConfig};let UF=!1;if("aac"===FF.source._codec&&!VF.description){if(!LF)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const FF=SV(zy.tempFromBytes(LF.data));if(!FF)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const yF=RL[FF.samplingFrequencyIndex],EF=qL[FF.channelConfiguration];if(void 0===yF||void 0===EF)throw new Error("Invalid ADTS frame header.");VF.description=gL({objectType:FF.objectType,outputSampleRate:yF,outputNumberOfChannels:EF}),UF=!0}if(!LF){if("ac3"===FF.source._codec||"eac3"===FF.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===FF.source._codec)throw new Error("DTS requires a priming packet.")}const ZF={muxer:this,track:FF,type:"audio",info:{numberOfChannels:yF.decoderConfig.numberOfChannels,sampleRate:yF.decoderConfig.sampleRate,decoderConfig:VF,requiresPcmTransformation:!this.isFragmented&&vy.includes(FF.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:UF,primingPacket:LF},timescale:VF.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0};return this.trackDatas.push(ZF),this.trackDatas.sort(((FF,LF)=>FF.track.id-LF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ZF}getSubtitleTrackData(FF,LF){const yF=this.trackDatas.find((LF=>LF.track===FF));if(yF)return yF;my(LF),mF(LF),mF(LF.config);const EF={muxer:this,track:FF,type:"subtitle",info:{config:LF.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:FF.source._nominalBitrate??FF.metadata.averageBitrate??0,maxBitrate:FF.source._nominalBitrate??FF.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(EF),this.trackDatas.sort(((FF,LF)=>FF.track.id-LF.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),EF}async addEncodedVideoPacket(FF,LF,yF){const EF=await this.mutex.acquire();try{const EF=this.getVideoTrackData(FF,LF,yF);let VF=LF.data;if(EF.info.requiresAnnexBTransformation){const FF=[...cL(VF)].map((FF=>VF.subarray(FF.offset,FF.offset+FF.length)));if(0===FF.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");VF=zL(FF,4)}this.validateTimestamp(EF.track,LF.timestamp,"key"===LF.type);const UF=this.createSampleForTrack(EF,VF,LF.timestamp,LF.duration,LF.type);await this.registerSample(EF,UF)}finally{EF()}}async addEncodedAudioPacket(FF,LF,yF){const EF=await this.mutex.acquire();try{const EF=this.getAudioTrackData(FF,LF,yF);let VF=LF.data;if(EF.info.requiresAdtsStripping){const FF=SV(zy.tempFromBytes(VF));if(!FF)throw new Error("Expected ADTS frame, didn\'t get one.");const LF=null===FF.crcCheck?7:9;VF=VF.subarray(LF)}this.validateTimestamp(EF.track,LF.timestamp,"key"===LF.type);let UF=LF.timestamp,ZF=LF.duration;if(EF.info.requiresPcmTransformation){const FF=ty(EF.info.decoderConfig.codec).sampleSize*EF.info.numberOfChannels;if(ZF=VF.byteLength/FF/EF.info.sampleRate,null!==EF.info.expectedNextPcmPacketTimestamp){const FF=UF-EF.info.expectedNextPcmPacketTimestamp;if(FF<.01)UF=EF.info.expectedNextPcmPacketTimestamp;else{const LF=await this.padWithSilence(EF,EF.info.expectedNextPcmPacketTimestamp,FF);UF=EF.info.expectedNextPcmPacketTimestamp+LF}}EF.info.expectedNextPcmPacketTimestamp=UF+ZF}const pF=this.createSampleForTrack(EF,VF,UF,ZF,LF.type);await this.registerSample(EF,pF)}finally{EF()}}async padWithSilence(FF,LF,yF){const EF=jV(yF,FF.timescale);if(yF=EF/FF.timescale,EF>0){const{sampleSize:VF,silentValue:UF}=ty(FF.info.decoderConfig.codec),ZF=EF*FF.info.numberOfChannels,pF=new Uint8Array(VF*ZF).fill(UF),uF=this.createSampleForTrack(FF,new Uint8Array(pF.buffer),LF,yF,"key");await this.registerSample(FF,uF)}return yF}async addSubtitleCue(FF,LF,yF){const EF=await this.mutex.acquire();try{const EF=this.getSubtitleTrackData(FF,yF);this.validateTimestamp(EF.track,LF.timestamp,!0),"webvtt"===FF.source._codec&&(EF.cueQueue.push(LF),await this.processWebVTTCues(EF,LF.timestamp))}finally{EF()}}async processWebVTTCues(FF,LF){for(;FF.cueQueue.length>0;){FF.lastCueEndTimestamp??=Math.min(0,FF.cueQueue[0].timestamp);const yF=new Set([]);for(const uF of FF.cueQueue)mF(uF.timestamp<=LF),mF(FF.lastCueEndTimestamp<=uF.timestamp+uF.duration),yF.add(Math.max(uF.timestamp,FF.lastCueEndTimestamp)),yF.add(uF.timestamp+uF.duration);const EF=[...yF].sort(((FF,LF)=>FF-LF)),VF=EF[0],UF=EF[1]??VF;if(LF<UF)break;if(FF.lastCueEndTimestamp<VF){this.auxWriter.seek(0);const LF=bV();this.auxBoxWriter.writeBox(LF);const yF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),EF=this.createSampleForTrack(FF,yF,FF.lastCueEndTimestamp,VF-FF.lastCueEndTimestamp,"key");await this.registerSample(FF,EF),FF.lastCueEndTimestamp=VF}this.auxWriter.seek(0);for(let LF=0;LF<FF.cueQueue.length;LF++){const yF=FF.cueQueue[LF];if(yF.timestamp>=UF)break;Oy.lastIndex=0;const EF=Oy.test(yF.text),ZF=yF.timestamp+yF.duration;let pF=FF.cueToSourceId.get(yF);if(void 0===pF&&UF<ZF&&(pF=FF.nextSourceId++,FF.cueToSourceId.set(yF,pF)),yF.notes){const FF=QV(yF.notes);this.auxBoxWriter.writeBox(FF)}const uF=vV(yF.text,EF?VF:null,yF.identifier??null,yF.settings??null,pF??null);this.auxBoxWriter.writeBox(uF),ZF===UF&&FF.cueQueue.splice(LF--,1)}const ZF=this.auxTarget._getSlice(0,this.auxWriter.getPos()),pF=this.createSampleForTrack(FF,ZF,VF,UF-VF,"key");await this.registerSample(FF,pF),FF.lastCueEndTimestamp=UF}}createSampleForTrack(FF,LF,yF,EF,VF){return{timestamp:yF,decodeTimestamp:yF,duration:EF,data:LF,size:LF.byteLength,type:VF,timescaleUnitsToNextSample:jV(EF,FF.timescale)}}processTimestamps(FF,LF){if(0===FF.timestampProcessingQueue.length)return;if("audio"===FF.type&&FF.info.requiresPcmTransformation){mF(!this.isFragmented),FF.startTimestampOffset??=FF.timestampProcessingQueue[0].timestamp;let LF=0;for(let yF=0;yF<FF.timestampProcessingQueue.length;yF++){const EF=FF.timestampProcessingQueue[yF];LF+=jV(EF.duration,FF.timescale)}if(0===FF.timeToSampleTable.length)FF.timeToSampleTable.push({sampleCount:LF,sampleDelta:1});else{SF(FF.timeToSampleTable).sampleCount+=LF}return void(FF.timestampProcessingQueue.length=0)}const yF=FF.timestampProcessingQueue.map((FF=>FF.timestamp)).sort(((FF,LF)=>FF-LF));this.isFragmented?FF.startTimestampOffset??=Math.min(yF[0],0):FF.startTimestampOffset??=yF[0];for(let EF=0;EF<FF.timestampProcessingQueue.length;EF++){const LF=FF.timestampProcessingQueue[EF];LF.decodeTimestamp=yF[EF];const VF=jV(LF.timestamp-LF.decodeTimestamp,FF.timescale),UF=jV(LF.duration,FF.timescale);if(null!==FF.lastTimescaleUnits){mF(FF.lastSample);const yF=jV(LF.decodeTimestamp,FF.timescale,!1),EF=Math.round(yF-FF.lastTimescaleUnits);if(mF(EF>=0),FF.lastTimescaleUnits+=EF,FF.lastSample.timescaleUnitsToNextSample=EF,!this.isFragmented){let LF=SF(FF.timeToSampleTable);if(mF(LF),1===LF.sampleCount){LF.sampleDelta=EF;const yF=FF.timeToSampleTable[FF.timeToSampleTable.length-2];yF&&yF.sampleDelta===EF&&(yF.sampleCount++,FF.timeToSampleTable.pop(),LF=yF)}else LF.sampleDelta!==EF&&(LF.sampleCount--,FF.timeToSampleTable.push(LF={sampleCount:1,sampleDelta:EF}));LF.sampleDelta===UF?LF.sampleCount++:FF.timeToSampleTable.push({sampleCount:1,sampleDelta:UF});const yF=SF(FF.compositionTimeOffsetTable);mF(yF),yF.sampleCompositionTimeOffset===VF?yF.sampleCount++:FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:VF})}}else FF.lastTimescaleUnits=jV(LF.decodeTimestamp,FF.timescale,!1),this.isFragmented||(FF.timeToSampleTable.push({sampleCount:1,sampleDelta:UF}),FF.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:VF}));FF.lastSample=LF}if(FF.timestampProcessingQueue.length=0,mF(FF.lastSample),mF(null!==FF.lastTimescaleUnits),void 0!==LF&&0===FF.lastSample.timescaleUnitsToNextSample){mF("key"===LF.type);const yF=jV(LF.timestamp,FF.timescale,!1),EF=Math.round(yF-FF.lastTimescaleUnits);FF.lastSample.timescaleUnitsToNextSample=EF}}async registerSample(FF,LF){"key"===LF.type&&this.processTimestamps(FF,LF),FF.timestampProcessingQueue.push(LF),this.isFragmented?(FF.sampleQueue.push(LF),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(FF,LF):await this.addSampleToTrack(FF,LF)}async addSampleToTrack(FF,LF){if(!this.isFragmented&&(FF.samples.push(LF),"reserve"===this.fastStart)){const LF=FF.track.metadata.maximumPacketCount;if(mF(void 0!==LF),FF.samples.length>LF)throw new Error(`Track #${FF.track.id} has already reached the maximum packet count (${LF}). Either add less packets or increase the maximum packet count.`)}let yF=!1;if(FF.currentChunk){FF.currentChunk.startTimestamp=Math.min(FF.currentChunk.startTimestamp,LF.timestamp);const EF=LF.timestamp-FF.currentChunk.startTimestamp;if(this.isFragmented){const VF=this.trackDatas.every((yF=>{if(FF===yF)return"key"===LF.type;const EF=yF.sampleQueue[0];return EF?"key"===EF.type:yF.closed}));EF>=this.minimumFragmentDuration&&VF&&LF.timestamp>this.maxWrittenTimestamp&&(yF=!0,await this.finalizeFragment())}else yF=EF>=.5}else yF=!0;yF&&(FF.currentChunk&&await this.finalizeCurrentChunk(FF),FF.currentChunk={startTimestamp:LF.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),mF(FF.currentChunk),FF.currentChunk.samples.push(LF),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,LF.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,LF.timestamp+LF.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,LF.timestamp))}async finalizeCurrentChunk(FF){if(mF(!this.isFragmented),mF(this.writer),!FF.currentChunk)return;FF.finalizedChunks.push(FF.currentChunk),this.finalizedChunks.push(FF.currentChunk);let LF=FF.currentChunk.samples.length;if("audio"===FF.type&&FF.info.requiresPcmTransformation&&(LF=FF.currentChunk.samples.reduce(((LF,yF)=>LF+jV(yF.duration,FF.timescale)),0)),0!==FF.compactlyCodedChunkTable.length&&SF(FF.compactlyCodedChunkTable).samplesPerChunk===LF||FF.compactlyCodedChunkTable.push({firstChunk:FF.finalizedChunks.length,samplesPerChunk:LF}),"in-memory"!==this.fastStart){FF.currentChunk.offset=this.writer.getPos();for(const LF of FF.currentChunk.samples)mF(LF.data),this.writer.write(LF.data),LF.data=null;await this.writer.flush()}else FF.currentChunk.offset=0}async interleaveSamples(){let FF=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(mF(this.isFragmented),FF||this.allTracksAreKnown())FF:for(;;){let LF=null,yF=1/0;for(const VF of this.trackDatas){if(!FF&&0===VF.sampleQueue.length&&!VF.closed)break FF;VF.sampleQueue.length>0&&VF.sampleQueue[0].timestamp<yF&&(LF=VF,yF=VF.sampleQueue[0].timestamp)}if(!LF)break;const EF=LF.sampleQueue.shift();await this.addSampleToTrack(LF,EF)}}async finalizeFragment(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(mF(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const FF=this.initBoxWriter??this.boxWriter;mF(FF),this.formatOptions.onMoov&&FF.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const LF=bE(this);if(FF.writeBox(LF),this.formatOptions.onMoov){const{data:LF,start:yF}=FF.writer.stopTrackingWrites();this.formatOptions.onMoov(LF,yF)}if(this.isCmaf){mF(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Yy(this.writer);const FF=this.boxWriter.measureBox(JE()),LF=this.boxWriter.measureBox(GE(this,0));this.segmentHeaderSize=FF+LF,this.writer.seek(this.segmentHeaderSize)}}mF(this.writer),mF(this.boxWriter);const LF=this.trackDatas.filter((FF=>FF.currentChunk));if(0===LF.length)return void(FF&&await this.writer.flush());const yF=this.nextFragmentNumber++,EF=uV(yF,LF),VF=this.writer.getPos(),UF=VF+this.boxWriter.measureBox(EF);let ZF=UF+8,pF=1/0;for(let AF=0;AF<LF.length;AF++){const FF=LF[AF];mF(FF.currentChunk),mF(null!==FF.startTimestampOffset),FF.currentChunk.offset=ZF,FF.currentChunk.moofOffset=VF,FF.currentChunk.trafIndex=AF,FF.currentChunk.startTimestamp-=FF.startTimestampOffset;for(const LF of FF.currentChunk.samples)ZF+=LF.size,LF.timestamp-=FF.startTimestampOffset,LF.decodeTimestamp-=FF.startTimestampOffset;pF=Math.min(pF,FF.currentChunk.startTimestamp)}const uF=ZF-UF,HF=uF>=2**32;if(HF)for(const AF of LF)AF.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const NF=uV(yF,LF);if(this.boxWriter.writeBox(NF),this.formatOptions.onMoof){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(FF,LF,pF)}mF(this.writer.getPos()===UF),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const rF=eE(HF);rF.size=uF,this.boxWriter.writeBox(rF),this.writer.seek(UF+(HF?16:8));for(const AF of LF)for(const FF of AF.currentChunk.samples)this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,LF)}for(const AF of LF)AF.finalizedChunks.push(AF.currentChunk),this.finalizedChunks.push(AF.currentChunk),AF.currentChunk=null;FF&&await this.writer.flush()}async registerSampleFastStartReserve(FF,LF){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(FF,LF)):FF.sampleQueue.push(LF)}async createFastStartReserveMdat(){mF(this.writer),mF(this.boxWriter),this.ensureOneEnabledTrack();const FF=bE(this),LF=this.boxWriter.measureBox(FF)+this.computeSampleTableSizeUpperBound()+4096;mF(null!==this.ftypSize),this.writer.seek(this.ftypSize+LF),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=eE(!0),this.boxWriter.writeBox(this.mdat);for(const yF of this.trackDatas){for(const FF of yF.sampleQueue)await this.addSampleToTrack(yF,FF);yF.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){mF("reserve"===this.fastStart);let FF=0;for(const LF of this.trackDatas){const yF=LF.track.metadata.maximumPacketCount;mF(void 0!==yF),FF+=8*Math.ceil(2/3*yF),FF+=4*yF,FF+=8*Math.ceil(2/3*yF),FF+=12*Math.ceil(2/3*yF),FF+=4*yF,FF+=8*yF}return FF}async onTrackClose(FF){const LF=await this.mutex.acquire(),yF=this.trackDatas.find((LF=>LF.track===FF));yF&&(yF.closed=!0,"subtitle"===yF.type&&"webvtt"===FF.source._codec&&await this.processWebVTTCues(yF,1/0),this.processTimestamps(yF)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),LF()}ensureOneEnabledTrack(){for(const FF of["video","audio","subtitle"]){const LF=this.trackDatas.filter((LF=>LF.type===FF));if(0===LF.length)continue;if(!LF.some((FF=>!1!==FF.track.metadata.disposition?.default))){const FF=LF[0];FF.track.metadata.disposition={...FF.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){mF(this.isFragmented);const FF=await this.mutex.acquire();try{for(const FF of this.trackDatas)"subtitle"===FF.type&&"webvtt"===FF.track.source._codec&&await this.processWebVTTCues(FF,1/0),this.processTimestamps(FF);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{FF()}}async finalize(){const FF=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const yF of this.trackDatas)yF.closed=!0,"subtitle"===yF.type&&"webvtt"===yF.track.source._codec&&await this.processWebVTTCues(yF,1/0),this.processTimestamps(yF);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const yF of this.trackDatas){await this.finalizeCurrentChunk(yF);const FF=YV(yF);if(FF>0){let LF=0;for(const FF of yF.samples)LF+=FF.size;yF.avgBitrate=Math.round(8*LF/FF)}else yF.avgBitrate=0;let LF=0,EF=0,VF=0;for(let UF=0;UF<yF.samples.length;UF++){const FF=yF.samples[UF];for(EF+=FF.size;FF.decodeTimestamp-yF.samples[LF].decodeTimestamp>=1;)EF-=yF.samples[LF].size,LF++;VF=Math.max(VF,EF)}if(yF.maxBitrate=8*VF,null!==yF.startTimestampOffset)for(let UF=0;UF<yF.samples.length;UF++){const FF=yF.samples[UF];FF.timestamp-=yF.startTimestampOffset,FF.decodeTimestamp-=yF.startTimestampOffset}}if(mF(this.writer),mF(this.boxWriter),"in-memory"===this.fastStart){let FF;this.mdat=eE(!1);for(let yF=0;yF<2;yF++){const LF=bE(this),yF=this.boxWriter.measureBox(LF);FF=this.boxWriter.measureBox(this.mdat);let EF=this.writer.getPos()+yF+FF;for(const VF of this.finalizedChunks){VF.offset=EF;for(const{data:LF}of VF.samples)mF(LF),EF+=LF.byteLength,FF+=LF.byteLength}if(EF<2**32)break;FF>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const LF=bE(this);if(this.boxWriter.writeBox(LF),this.formatOptions.onMoov){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,LF)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=FF,this.boxWriter.writeBox(this.mdat);for(const yF of this.finalizedChunks)for(const FF of yF.samples)mF(FF.data),this.writer.write(FF.data),FF.data=null;if(this.formatOptions.onMdat){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,LF)}}else if(this.isFragmented)if(this.isCmaf){const FF=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(JE()),this.boxWriter.writeBox(GE(this,FF))}else{const FF=this.writer.getPos(),yF=(LF=this.trackDatas,AE("mfra",void 0,[...LF.map(GV),eV()]));this.boxWriter.writeBox(yF);const EF=this.writer.getPos()-FF;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(EF)}else{mF(this.mdat);const FF=this.boxWriter.offsets.get(this.mdat);mF(void 0!==FF);const LF=this.writer.getPos()-FF;if(this.mdat.size=LF,this.mdat.largeSize=LF>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(FF,LF)}const yF=bE(this);if("reserve"===this.fastStart){mF(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(yF);const FF=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:FF})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(yF);if(this.formatOptions.onMoov){const{data:FF,start:LF}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(FF,LF)}}var LF;FF()}}var TV;!function(FF){FF[FF.EBML=440786851]="EBML",FF[FF.EBMLVersion=17030]="EBMLVersion",FF[FF.EBMLReadVersion=17143]="EBMLReadVersion",FF[FF.EBMLMaxIDLength=17138]="EBMLMaxIDLength",FF[FF.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",FF[FF.DocType=17026]="DocType",FF[FF.DocTypeVersion=17031]="DocTypeVersion",FF[FF.DocTypeReadVersion=17029]="DocTypeReadVersion",FF[FF.Void=236]="Void",FF[FF.Segment=408125543]="Segment",FF[FF.SeekHead=290298740]="SeekHead",FF[FF.Seek=19899]="Seek",FF[FF.SeekID=21419]="SeekID",FF[FF.SeekPosition=21420]="SeekPosition",FF[FF.Duration=17545]="Duration",FF[FF.Info=357149030]="Info",FF[FF.TimestampScale=2807729]="TimestampScale",FF[FF.MuxingApp=19840]="MuxingApp",FF[FF.WritingApp=22337]="WritingApp",FF[FF.Tracks=374648427]="Tracks",FF[FF.TrackEntry=174]="TrackEntry",FF[FF.TrackNumber=215]="TrackNumber",FF[FF.TrackUID=29637]="TrackUID",FF[FF.TrackType=131]="TrackType",FF[FF.FlagEnabled=185]="FlagEnabled",FF[FF.FlagDefault=136]="FlagDefault",FF[FF.FlagForced=21930]="FlagForced",FF[FF.FlagOriginal=21934]="FlagOriginal",FF[FF.FlagHearingImpaired=21931]="FlagHearingImpaired",FF[FF.FlagVisualImpaired=21932]="FlagVisualImpaired",FF[FF.FlagCommentary=21935]="FlagCommentary",FF[FF.FlagLacing=156]="FlagLacing",FF[FF.Name=21358]="Name",FF[FF.Language=2274716]="Language",FF[FF.LanguageBCP47=2274717]="LanguageBCP47",FF[FF.CodecID=134]="CodecID",FF[FF.CodecPrivate=25506]="CodecPrivate",FF[FF.CodecDelay=22186]="CodecDelay",FF[FF.SeekPreRoll=22203]="SeekPreRoll",FF[FF.DefaultDuration=2352003]="DefaultDuration",FF[FF.Video=224]="Video",FF[FF.PixelWidth=176]="PixelWidth",FF[FF.PixelHeight=186]="PixelHeight",FF[FF.DisplayWidth=21680]="DisplayWidth",FF[FF.DisplayHeight=21690]="DisplayHeight",FF[FF.DisplayUnit=21682]="DisplayUnit",FF[FF.AlphaMode=21440]="AlphaMode",FF[FF.Audio=225]="Audio",FF[FF.SamplingFrequency=181]="SamplingFrequency",FF[FF.Channels=159]="Channels",FF[FF.BitDepth=25188]="BitDepth",FF[FF.SimpleBlock=163]="SimpleBlock",FF[FF.BlockGroup=160]="BlockGroup",FF[FF.Block=161]="Block",FF[FF.BlockAdditions=30113]="BlockAdditions",FF[FF.BlockMore=166]="BlockMore",FF[FF.BlockAdditional=165]="BlockAdditional",FF[FF.BlockAddID=238]="BlockAddID",FF[FF.BlockDuration=155]="BlockDuration",FF[FF.ReferenceBlock=251]="ReferenceBlock",FF[FF.Cluster=524531317]="Cluster",FF[FF.Timestamp=231]="Timestamp",FF[FF.Cues=475249515]="Cues",FF[FF.CuePoint=187]="CuePoint",FF[FF.CueTime=179]="CueTime",FF[FF.CueTrackPositions=183]="CueTrackPositions",FF[FF.CueTrack=247]="CueTrack",FF[FF.CueClusterPosition=241]="CueClusterPosition",FF[FF.Colour=21936]="Colour",FF[FF.MatrixCoefficients=21937]="MatrixCoefficients",FF[FF.TransferCharacteristics=21946]="TransferCharacteristics",FF[FF.Primaries=21947]="Primaries",FF[FF.Range=21945]="Range",FF[FF.Projection=30320]="Projection",FF[FF.ProjectionType=30321]="ProjectionType",FF[FF.ProjectionPoseYaw=30323]="ProjectionPoseYaw",FF[FF.ProjectionPosePitch=30324]="ProjectionPosePitch",FF[FF.ProjectionPoseRoll=30325]="ProjectionPoseRoll",FF[FF.Attachments=423732329]="Attachments",FF[FF.AttachedFile=24999]="AttachedFile",FF[FF.FileDescription=18046]="FileDescription",FF[FF.FileName=18030]="FileName",FF[FF.FileMediaType=18016]="FileMediaType",FF[FF.FileData=18012]="FileData",FF[FF.FileUID=18094]="FileUID",FF[FF.Chapters=272869232]="Chapters",FF[FF.Tags=307544935]="Tags",FF[FF.Tag=29555]="Tag",FF[FF.Targets=25536]="Targets",FF[FF.TargetTypeValue=26826]="TargetTypeValue",FF[FF.TargetType=25546]="TargetType",FF[FF.TagTrackUID=25541]="TagTrackUID",FF[FF.TagEditionUID=25545]="TagEditionUID",FF[FF.TagChapterUID=25540]="TagChapterUID",FF[FF.TagAttachmentUID=25542]="TagAttachmentUID",FF[FF.SimpleTag=26568]="SimpleTag",FF[FF.TagName=17827]="TagName",FF[FF.TagLanguage=17530]="TagLanguage",FF[FF.TagString=17543]="TagString",FF[FF.TagBinary=17541]="TagBinary",FF[FF.ContentEncodings=28032]="ContentEncodings",FF[FF.ContentEncoding=25152]="ContentEncoding",FF[FF.ContentEncodingOrder=20529]="ContentEncodingOrder",FF[FF.ContentEncodingScope=20530]="ContentEncodingScope",FF[FF.ContentCompression=20532]="ContentCompression",FF[FF.ContentCompAlgo=16980]="ContentCompAlgo",FF[FF.ContentCompSettings=16981]="ContentCompSettings",FF[FF.ContentEncryption=20533]="ContentEncryption"}(TV||(TV={}));TV.EBML,TV.Segment,TV.SeekHead,TV.Info,TV.Cluster,TV.Tracks,TV.Cues,TV.Attachments,TV.Chapters,TV.Tags;const iV=new Uint32Array(256);for(let hU=0;hU<256;hU++){let FF=hU<<24;for(let LF=0;LF<8;LF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;iV[hU]=FF>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const dV=new Uint32Array(256);for(let hU=0;hU<256;hU++){let FF=hU<<24;for(let LF=0;LF<8;LF++)FF=2147483648&FF?FF<<1^79764919:FF<<1;dV[hU]=FF>>>0&4294967295}const FU=FF=>{let LF=4294967295;for(let yF=0;yF<FF.length;yF++){const EF=FF[yF];LF=(LF<<8^dV[LF>>>24^EF])>>>0}return LF},LU=new Uint8Array(16);{const FF=xF(LU);LU[0]=0,FF.setUint16(1,45069,!1),FF.setUint16(3,1,!1),LU[5]=193,LU[6]=0,LU[7]=0,FF.setUint16(8,1,!1),FF.setUint16(10,61440,!1),FF.setUint32(12,FU(LU.subarray(0,12)),!1)}const yU=new Uint8Array(0);class EU{constructor(FF,LF,yF,EF){let VF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,UF=arguments.length>5?arguments[5]:void 0,ZF=arguments.length>6?arguments[6]:void 0;if(this.data=FF,this.type=LF,this.timestamp=yF,this.duration=EF,this.sequenceNumber=VF,FF===yU&&void 0===UF)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===UF&&(UF=FF.byteLength),!(FF instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==LF&&"delta"!==LF)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(yF))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(EF)||EF<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(VF))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(UF)||UF<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==ZF&&("object"!==typeof ZF||!ZF))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==ZF?.alpha&&!(ZF.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==ZF?.alphaByteLength&&(!Number.isInteger(ZF.alphaByteLength)||ZF.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=UF,this.sideData=ZF??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===yU}get microsecondTimestamp(){return Math.trunc(rL*this.timestamp)}get microsecondDuration(){return Math.trunc(rL*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:FF,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(FF,LF){if(!(FF instanceof EncodedVideoChunk||FF instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const yF=new Uint8Array(FF.byteLength);return FF.copyTo(yF),new EU(yF,FF.type,FF.timestamp/1e6,(FF.duration??0)/1e6,void 0,void 0,LF)}clone(FF){if(void 0!==FF&&("object"!==typeof FF||null===FF))throw new TypeError("options, when provided, must be an object.");if(void 0!==FF?.data&&!(FF.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==FF?.type&&"key"!==FF.type&&"delta"!==FF.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==FF?.timestamp&&!Number.isFinite(FF.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==FF?.duration&&!Number.isFinite(FF.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==FF?.sequenceNumber&&!Number.isFinite(FF.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==FF?.sideData&&("object"!==typeof FF.sideData||null===FF.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new EU(FF?.data??this.data,FF?.type??this.type,FF?.timestamp??this.timestamp,FF?.duration??this.duration,FF?.sequenceNumber??this.sequenceNumber,this.byteLength,FF?.sideData??this.sideData)}}var VU;!function(FF){FF[FF.PCM=1]="PCM",FF[FF.IEEE_FLOAT=3]="IEEE_FLOAT",FF[FF.ALAW=6]="ALAW",FF[FF.MULAW=7]="MULAW",FF[FF.EXTENSIBLE=65534]="EXTENSIBLE"}(VU||(VU={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let UU=-1/0,ZU=-1/0,pU=null;"undefined"!==typeof FinalizationRegistry&&(pU=new FinalizationRegistry((FF=>{const LF=performance.now();"video"===FF.type?(LF-UU>=1e3&&(PL._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),UU=LF),"undefined"!==typeof VideoFrame&&FF.data instanceof VideoFrame&&FF.data.close()):(LF-ZU>=1e3&&(PL._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),ZU=LF),"undefined"!==typeof AudioData&&FF.data instanceof AudioData&&FF.data.close())})));const uU=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(uU);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class HU{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(FF){}close(){if(this._closingPromise)return;const FF=this._connectedTrack;if(!FF)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===FF.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==FF.output.state&&"finalized"!==FF.output.state&&FF.output._muxer.onTrackClose(FF)})()}async _flushOrWaitForOngoingClose(FF){return this._closingPromise??=(async()=>{await this._flushAndClose(FF),this._closed=!0})()}}class NU extends HU{constructor(FF){if(super(),!by.includes(FF))throw new TypeError(`Invalid video codec \'${FF}\'. Must be one of: ${by.join(", ")}.`);this._codec=FF}}const rU=(FF,LF)=>{if(FF.metadata.hasOnlyKeyPackets&&"key"!==LF.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class AU extends NU{constructor(FF){super(FF)}add(FF,LF){if(!(FF instanceof EU))throw new TypeError("packet must be an EncodedPacket.");if(FF.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==LF&&(!LF||"object"!==typeof LF))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),rU(this._connectedTrack,FF),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,FF,LF)}}class CU extends HU{constructor(FF){if(super(),!My.includes(FF))throw new TypeError(`Invalid audio codec \'${FF}\'. Must be one of: ${My.join(", ")}.`);this._codec=FF}}class JU extends HU{constructor(FF){if(super(),!wy.includes(FF))throw new TypeError(`Invalid subtitle codec \'${FF}\'. Must be one of: ${wy.join(", ")}.`);this._codec=FF}}class GU{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((FF=>by.includes(FF)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((FF=>My.includes(FF)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((FF=>wy.includes(FF)))}_codecUnsupportedHint(FF){return""}_isFragmentedIsobmff(){return!1}}class eU extends GU{constructor(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(void 0!==FF.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(FF.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==FF.minimumFragmentDuration&&(!GL(FF.minimumFragmentDuration)||FF.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==FF.onFtyp&&"function"!==typeof FF.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==FF.onMoov&&"function"!==typeof FF.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==FF.onMdat&&"function"!==typeof FF.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==FF.onMoof&&"function"!==typeof FF.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==FF.metadataFormat&&!["mdir","mdta","udta","auto"].includes(FF.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=FF}getSupportedTrackCounts(){const FF=2**32-1;return{video:{min:0,max:FF},audio:{min:0,max:FF},subtitle:{min:0,max:FF},total:{min:0,max:FF}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(FF){return new xV(FF,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class bU extends eU{constructor(FF){super(FF)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...by,...Qy,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wy]}_codecUnsupportedHint(FF){return(new QU).getSupportedCodecs().includes(FF)?" Switching to MOV will grant support for this codec.":""}}class vU extends eU{constructor(FF){super(FF)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...by,...Qy,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wy]}}class QU extends eU{constructor(FF){super(FF)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...by,...My]}_codecUnsupportedHint(FF){return(new bU).getSupportedCodecs().includes(FF)?" Switching to MP4 will grant support for this codec.":""}}const MU=["video","audio","subtitle"];class wU{constructor(FF,LF,yF,EF,VF){this.id=FF,this.output=LF,this.type=yF,this.source=EF,this.metadata=VF}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(FF){if(!(FF instanceof wU))throw new TypeError("other must be an OutputTrack.");if(this===FF)return!1;const LF=bL(this.metadata.group),yF=bL(FF.metadata.group);for(const EF of LF){if(this.type!==FF.type&&yF.some((FF=>EF===FF)))return!0;if(yF.some((FF=>EF._pairedGroups.has(FF))))return!0}return!1}}class aU extends wU{constructor(FF,LF,yF,EF){super(FF,LF,"video",yF,EF)}}class RU extends wU{constructor(FF,LF,yF,EF){super(FF,LF,"audio",yF,EF)}}class qU extends wU{constructor(FF,LF,yF,EF){super(FF,LF,"subtitle",yF,EF)}}class gU{constructor(){this._pairedGroups=new Set}pairWith(FF){if(!(FF instanceof gU))throw new TypeError("other must be an OutputTrackGroup.");if(this===FF)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(FF),FF._pairedGroups.add(this)}}const fU=FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("metadata must be an object.");if(void 0!==FF.languageCode&&(LF=FF.languageCode,!NL.test(LF)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var LF;if(void 0!==FF.name&&"string"!==typeof FF.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==FF.disposition&&(FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("disposition must be an object.");if(void 0!==FF.default&&"boolean"!==typeof FF.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==FF.primary&&"boolean"!==typeof FF.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==FF.forced&&"boolean"!==typeof FF.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==FF.original&&"boolean"!==typeof FF.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==FF.commentary&&"boolean"!==typeof FF.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==FF.hearingImpaired&&"boolean"!==typeof FF.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==FF.visuallyImpaired&&"boolean"!==typeof FF.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(FF.disposition),void 0!==FF.maximumPacketCount&&(!Number.isInteger(FF.maximumPacketCount)||FF.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==FF.bitrate&&(!Number.isFinite(FF.bitrate)||FF.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==FF.averageBitrate&&(!Number.isFinite(FF.averageBitrate)||FF.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==FF.group&&!(FF.group instanceof gU)&&(!Array.isArray(FF.group)||FF.group.some((FF=>!(FF instanceof gU)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class tU extends vL{get target(){const FF="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(FF);const LF=this._getRootTarget();if(CL(LF))throw new TypeError(FF);return LF}constructor(FF){if(super(),this.state="pending",this.defaultTrackGroup=new gU,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new VL,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!FF||"object"!==typeof FF)throw new TypeError("options must be an object.");if(!(FF.format instanceof GU))throw new TypeError("options.format must be an OutputFormat.");if(!(FF.target instanceof cV||FF.target instanceof sV))throw new TypeError("options.target must be a Target or a PathedTarget.");if(FF.target instanceof cV&&this._rememberTarget(FF.target),void 0!==FF.initTarget&&!(FF.initTarget instanceof cV)&&"function"!==typeof FF.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==FF.onFinalize&&"function"!==typeof FF.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=FF.format,this.cr=FF.target,this._onFinalize=FF.onFinalize??null,this._initTarget=FF.initTarget??null,this._initTarget instanceof cV&&this._rememberTarget(this._initTarget),this._muxer=FF.format._createMuxer(this)}_getTargetValidated(FF){mF(this.cr instanceof sV);const LF=this.cr.getTarget(FF),yF=FF=>{if(!(FF instanceof cV))throw new TypeError("getTarget must return a Target.");return FF};return CL(LF)?LF.then(yF):yF(LF)}async _getTarget(FF){mF(this.cr instanceof sV);const LF=await this._getTargetValidated(FF);return this._emit("target",{target:LF,request:FF,isRoot:FF.isRoot}),"canceled"===this.state?await LF._close():this._rememberTarget(LF),LF}_rememberTarget(FF){this._unfinalizedTargets.add(FF),FF.on("finalized",(()=>this._unfinalizedTargets.delete(FF)),{once:!0})}async _getInitTarget(){if(mF(null!==this._initTarget),this._initTarget instanceof cV)return this._initTarget;const FF=await this._initTarget();return"canceled"===this.state?await FF._close():this._rememberTarget(FF),FF}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.cr instanceof cV)return this._emit("target",{target:this.cr,request:null,isRoot:!0}),this._rootTarget=this.cr,this.cr;const FF={path:this.cr.rootPath,isRoot:!0,mimeType:this.format.mimeType},LF=this._getTargetValidated(FF),yF=LF=>("canceled"===this.state?LF._close():this._rememberTarget(LF),this._emit("target",{target:LF,request:FF,isRoot:!0}),this._rootTarget=LF,LF);return CL(LF)?this._rootTargetPromise=LF.then(yF):yF(LF)}_getRootWriter(FF){return this._rootWriterPromise??=(async()=>{const LF=await this._getRootTarget(),yF=new KV(LF,"boolean"===typeof FF?FF:FF(LF));return yF.start(),yF})()}addVideoTrack(FF){let LF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof NU))throw new TypeError("source must be a VideoSource.");if(fU(LF),void 0!==LF.rotation&&![0,90,180,270].includes(LF.rotation))throw new TypeError(`Invalid video rotation: ${LF.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==LF.flip&&"boolean"!==typeof LF.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==LF.transformationMatrix&&(!Array.isArray(LF.transformationMatrix)||9!==LF.transformationMatrix.length||!LF.transformationMatrix.every((FF=>Number.isFinite(FF)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==LF.frameRate&&(!Number.isFinite(LF.frameRate)||LF.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${LF.frameRate}. Must be a positive number.`);if(void 0!==LF.hasOnlyKeyPackets&&"boolean"!==typeof LF.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==LF.canBeTransparent&&"boolean"!==typeof LF.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==LF.decoderConfig&&Wy({decoderConfig:LF.decoderConfig},FF._codec),void 0!==LF.primingPacket){if(!(LF.primingPacket instanceof EU))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===LF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const yF={...LF};return yF.group??=this.defaultTrackGroup,this._addTrack(new aU(this.tracks.length+1,this,FF,yF))}addAudioTrack(FF){let LF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof CU))throw new TypeError("source must be an AudioSource.");if(fU(LF),void 0!==LF.decoderConfig&&cy({decoderConfig:LF.decoderConfig},FF._codec),void 0!==LF.primingPacket){if(!(LF.primingPacket instanceof EU))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===LF.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const yF={...LF};return yF.group??=this.defaultTrackGroup,this._addTrack(new RU(this.tracks.length+1,this,FF,yF))}addSubtitleTrack(FF){let LF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(FF instanceof JU))throw new TypeError("source must be a SubtitleSource.");fU(LF);const yF={...LF};return yF.group??=this.defaultTrackGroup,this._addTrack(new qU(this.tracks.length+1,this,FF,yF))}setMetadataTags(FF){if((FF=>{if(!FF||"object"!==typeof FF)throw new TypeError("tags must be an object.");if(void 0!==FF.title&&"string"!==typeof FF.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==FF.description&&"string"!==typeof FF.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==FF.artist&&"string"!==typeof FF.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==FF.album&&"string"!==typeof FF.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==FF.albumArtist&&"string"!==typeof FF.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==FF.trackNumber&&(!Number.isInteger(FF.trackNumber)||FF.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==FF.tracksTotal&&(!Number.isInteger(FF.tracksTotal)||FF.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==FF.discNumber&&(!Number.isInteger(FF.discNumber)||FF.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==FF.discsTotal&&(!Number.isInteger(FF.discsTotal)||FF.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==FF.genre&&"string"!==typeof FF.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==FF.date&&(!(FF.date instanceof Date)||Number.isNaN(FF.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==FF.beatsPerMinute&&(!Number.isInteger(FF.beatsPerMinute)||FF.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==FF.lyrics&&"string"!==typeof FF.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==FF.images){if(!Array.isArray(FF.images))throw new TypeError("tags.images, when provided, must be an array.");for(const LF of FF.images){if(!LF||"object"!==typeof LF)throw new TypeError("Each image in tags.images must be an object.");if(!(LF.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof LF.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(LF.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==FF.comment&&"string"!==typeof FF.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==FF.raw){if(!FF.raw||"object"!==typeof FF.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const LF of Object.values(FF.raw))if(null!==LF&&"string"!==typeof LF&&(!Array.isArray(LF)||!LF.every((FF=>"string"===typeof FF)))&&!(LF instanceof Uint8Array)&&!(LF instanceof ML)&&!(LF instanceof wL)&&!QL(LF))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(FF),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=FF}_addTrack(FF){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(FF.source._connectedTrack)throw new Error("Source is already used for a track.");const LF=this.format.getSupportedTrackCounts(),yF=this.tracks.reduce(((LF,yF)=>LF+(yF.type===FF.type?1:0)),0),EF=LF[FF.type].max;if(yF===EF)throw new Error(0===EF?`${this.format._name} does not support ${FF.type} tracks.`:`${this.format._name} does not support more than ${EF} ${FF.type} track`+(1===EF?"":"s")+".");const VF=LF.total.max;if(this.tracks.length===VF)throw new Error(`${this.format._name} does not support more than ${VF} tracks`+(1===VF?"":"s")+" in total.");if(FF.isVideoTrack()){const LF=this.format.getSupportedVideoCodecs();if(0===LF.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!LF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${LF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isAudioTrack()){const LF=this.format.getSupportedAudioCodecs();if(0===LF.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!LF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${LF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}else if(FF.isSubtitleTrack()){const LF=this.format.getSupportedSubtitleCodecs();if(0===LF.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(FF.source._codec));if(!LF.includes(FF.source._codec))throw new Error(`Codec \'${FF.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${LF.map((FF=>`\'${FF}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(FF.source._codec))}return this.tracks.push(FF),FF.source._connectedTrack=FF,FF}hasEnoughTracks(){const FF=this.format.getSupportedTrackCounts();for(const yF of MU){if(this.tracks.reduce(((FF,LF)=>FF+(LF.type===yF?1:0)),0)<FF[yF].min)return!1}const LF=FF.total.min;return!(this.tracks.length<LF)}async start(){const FF=this.format.getSupportedTrackCounts();for(const yF of MU){const LF=this.tracks.reduce(((FF,LF)=>FF+(LF.type===yF?1:0)),0),EF=FF[yF].min;if(LF<EF)throw new Error(EF===FF[yF].max?`${this.format._name} requires exactly ${EF} ${yF} track${1===EF?"":"s"}.`:`${this.format._name} requires at least ${EF} ${yF} track${1===EF?"":"s"}.`)}const LF=FF.total.min;if(this.tracks.length<LF)throw new Error(LF===FF.total.max?`${this.format._name} requires exactly ${LF} track`+(1===LF?"":"s")+".":`${this.format._name} requires at least ${LF} track`+(1===LF?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(PL._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const FF=this._mutex.acquire();try{await this._muxer.start();const FF=this.tracks.map((FF=>FF.source._start()));await Promise.all(FF)}finally{(await FF)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!0)));await Promise.all(FF),await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close()))),this._unfinalizedTargets.clear()}finally{FF()}})():void("finalized"===this.state&&PL._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(PL._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const FF=await this._mutex.acquire();try{const FF=this.tracks.map((FF=>FF.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(FF),await this._muxer.finalize(),this._rootWriterPromise){const FF=await this._rootWriterPromise;FF.finalized||(await FF.flush(),await FF.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(LF){throw this.state="canceled",LF}finally{await Promise.all([...this._unfinalizedTargets].map((FF=>FF._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),FF()}})()}}class XU{constructor(FF,LF,yF,EF,VF){this.frameDurationS=yF,this.onFragment=VF,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=LF,this.lastTimestampUs=LF;const UF=FF=>{this.boxes.push(FF)};this.output=new tU({format:new bU({fastStart:"fragmented",minimumFragmentDuration:EF,onFtyp:UF,onMoov:UF,onMoof:UF,onMdat:FF=>{UF(FF),this.fragmentDone()}}),target:new BV}),this.source=new AU(FF),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(FF,LF){const yF=new Uint8Array(FF.byteLength);FF.copyTo(yF),this.addData(yF,FF.type,FF.timestamp,LF)}addData(FF,LF,yF,EF){const VF=new EU(FF,LF,(yF-this.firstTimestampUs)/1e6,this.frameDurationS),UF=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,yF),this.pending=this.pending.then((()=>(this.addingTimestampUs=yF,this.source.add(VF,UF?{decoderConfig:EF}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var FF;const LF=kU(this.boxes);this.boxes=[],this.onFragment({bytes:LF,endUs:null!==(FF=this.addingTimestampUs)&&void 0!==FF?FF:this.lastTimestampUs+1e6*this.frameDurationS})}}function kU(FF){const LF=new Uint8Array(FF.reduce(((FF,LF)=>FF+LF.byteLength),0));let yF=0;for(const EF of FF)LF.set(EF,yF),yF+=EF.byteLength;return LF}class PU{constructor(FF,LF,yF,EF){this.plan=FF,this.emit=yF,this.onSlotsLow=EF,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=LF}get partCount(){return this.nextIndex}addFragment(FF){let{bytes:LF,endUs:yF}=FF;this.pendingBytes>0&&this.pendingBytes+LF.byteLength>this.plan.maxBytes&&this.emitPending();let EF=0;for(;LF.byteLength-EF>this.plan.maxBytes-this.pendingBytes;){const FF=this.plan.maxBytes-this.pendingBytes;this.hold(LF.subarray(EF,EF+FF)),EF+=FF,this.emitPending()}this.hold(LF.subarray(EF)),this.completeUntilUs=yF,yF-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(FF){this.pending.push(FF),this.pendingBytes+=FF.byteLength}emitPending(){var FF;const LF=kU(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(FF=this.completeUntilUs)&&void 0!==FF?FF:this.partStartUs,this.emit({index:this.nextIndex++,bytes:LF,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class nU{constructor(FF,LF,yF,EF){let VF=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,ZF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=FF,this.partPlan=LF,this.post=yF,this.onSegmentEncoded=EF,this.journal=VF,this.onMuxFailed=ZF,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new UF,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(FF){this.clock.noteArrival(FF)}recordingMs(FF){return this.clock.recordingMs(FF)}requestCut(){this.cutRequested=!0}needsKeyFrame(FF){const LF=null===this.segment?0:(FF-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||LF>=this.segmentDurationMs))&&(this.pendingCutUs=FF);const yF=this.keyFrameMissed||this.pendingCutUs===FF;return this.cutRequested=!1,this.keyFrameMissed=!1,yF}onChunk(FF,LF,yF){if(null!==LF&&void 0!==LF&&LF.decoderConfig&&(this.decoderConfig=LF.decoderConfig),null!==this.pendingCutUs&&FF.timestamp>=this.pendingCutUs){if("key"!==FF.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(FF.timestamp,yF),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const EF=this.segment;if(null===EF.journalHeader)return EF.mp4.add(FF,this.decoderConfig),FF.byteLength;const VF=new Uint8Array(FF.byteLength);return FF.copyTo(VF),EF.mp4.addData(VF,FF.type,FF.timestamp,this.decoderConfig),EF.chunkTimestampsUs.push(FF.timestamp),EF.unjournaled.push({recordingId:EF.journalHeader.recordingId,segmentId:EF.journalId,index:EF.chunkCount++,timestampUs:FF.timestamp,key:"key"===FF.type,data:VF}),performance.now()-EF.lastJournalMs>=250&&this.journalChunks(EF),FF.byteLength}openSegment(FF,LF){const yF=this.nextJournalId++,EF=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:yF,containerCodec:LF.containerCodec,codec:LF.codec,width:LF.width,height:LF.height,fps:LF.fps,decoderConfig:this.decoderConfig,firstTimestampUs:FF,epochOffsetMs:this.clock.epochOffsetMs}:null,VF=[],UF=new PU(this.partPlan,FF,(UF=>{this.postPart(yF,LF,FF,UF,null===EF?null:VF)}),(()=>{var FF;(null===(FF=this.segment)||void 0===FF?void 0:FF.journalId)===yF&&this.requestCut()})),ZF=this.partPlan.keyframeIntervalMs/1e3*.9,pF=new XU(LF.containerCodec,FF,1/LF.fps,ZF,(FF=>{UF.addFragment(FF)}));return this.post({type:"videoSegmentOpened",journalId:yF}),{mp4:pF,parts:UF,format:LF,journalId:yF,journalHeader:EF,unjournaled:[],chunkTimestampsUs:VF,chunkCount:0,lastJournalMs:performance.now()}}postPart(FF,LF,yF,EF,VF){const{width:UF,height:ZF,codec:pF,fps:uF}=LF,{startMs:HF}=function(FF,LF,yF,EF){const VF=FF/1e3+yF;return{startMs:VF,endMs:VF+LF/1e3+1e3/EF}}(yF,0,this.clock.epochOffsetMs,uF),{completeUntilUs:NF}=EF,rF=null===NF?HF:this.recordingMs(NF),AF=EF.bytes.buffer,CF=null===VF||null===NF?null:function(FF,LF){let yF=0,EF=FF.length;for(;yF<EF;){const VF=yF+EF>>1;FF[VF]<LF?yF=VF+1:EF=VF}return yF}(VF,NF);this.post({type:"videoPart",journalId:FF,index:EF.index,bytes:AF,meta:{startMs:HF,endMs:rF,width:UF,height:ZF,codec:pF},completeUntilUs:NF,completeUntilIndex:CF},[AF])}journalChunks(FF){const LF=FF.journalHeader;null!==this.journal&&null!==LF&&0!==FF.unjournaled.length&&(LF.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...LF},FF.unjournaled),FF.unjournaled=[],FF.lastJournalMs=performance.now())}closeSegment(FF){const LF=this.segment;this.segment=null,this.pendingCutUs=null,null!==LF&&(FF&&this.onSegmentEncoded(),this.journalChunks(LF),this.finishing=this.finishing.then((async()=>{let FF=null;try{await LF.mp4.finish()}catch(yF){FF=yF}LF.parts.finish(),this.post({type:"videoSegmentClosed",journalId:LF.journalId,parts:LF.parts.partCount}),null!==FF&&(console.error("Failed to finish a session replay video segment.",FF),this.onMuxFailed(FF instanceof Error?FF.message:String(FF)))})).catch((FF=>{console.error("Failed to close a session replay video segment.",FF)})))}whenFinished(){return this.finishing}}function IU(FF,LF){return null!==FF&&LF>=FF}class DU{constructor(FF,LF,yF,EF,VF){let UF=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=FF,this.cssSize=yF,this.post=EF,this.encoderPreference=VF,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new cF,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new fF(function(FF){const LF=qF.map((LF=>gF(FF,LF)));let yF=LF.length-1;for(;yF>0&&LF[yF].maxFps===LF[yF-1].maxFps&&LF[yF].maxMacroblocks===LF[yF-1].maxMacroblocks;)yF--;return yF}(FF)),this.limiter=new nF(FF.maxFps),this.captureFps=FF.maxFps,this.segmenter=new nU(FF.segmentDurationMs,LF,EF,(()=>{this.encoderFailures=0}),UF,(FF=>{this.stopVideo(`Muxer failed: ${FF}`)})),this.still=new CF(EF),this.stats=this.emptyStats()}handleFrame(FF,LF,yF){const EF=performance.now();try{this.stats.deliveredFrames++;const VF=FF.timestamp/1e3;if(this.segmenter.noteFrameArrival(VF),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(VF))return void this.stats.droppedForFpsCap++;if(this.still.offer(FF,this.segmenter.recordingMs(FF.timestamp)),null===yF)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(LF),this.noteCaptureFps(yF,EF),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(IU(this.rebuildDueMs,EF)||IU(this.fpsRebuildDueMs,EF)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=IU(this.rebuildDueMs,EF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=IU(this.fpsRebuildDueMs,EF)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,FF)}finally{FF.close();const LF=performance.now()-EF;this.stats.workerBusyMs+=LF,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,LF),this.maybePostStats(EF)}}resize(FF){0!==FF.width&&0!==FF.height&&(this.cssSize=FF,this.scheduleRebuildIfSizeChanged())}updateHealth(FF,LF){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const yF=this.quality.getLevelIndex(),EF=this.levelLimits().maxMacroblocks,VF=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:FF,pingMs:LF});if(this.backpressureDropsSinceHealth=0,VF){const{maxFps:FF,maxMacroblocks:LF}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:FF,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(FF),this.quality.getLevelIndex()<yF?this.rebuildDueMs=performance.now()+2e3:(null===this.active||LF!==EF||FF<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(FF){return this.hidden=FF,FF?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(FF){this.suspended=!0;const LF=this.operations.then(FF).catch((FF=>{console.error("Session replay encoder operation failed.",FF)})).finally((()=>{this.operations===LF&&(this.suspended=!1)}));return this.operations=LF,LF}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var FF;null===(FF=this.active)||void 0===FF||FF.encoder.close(),this.active=null}async drainAndCloseSegment(){const FF=this.active;null===FF||await async function(FF,LF){let yF;const EF=new Promise((FF=>{yF=setTimeout((()=>{FF(!1)}),LF)}));try{return await Promise.race([FF.then((()=>!0)),EF])}finally{clearTimeout(yF)}}(FF.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(FF,"flush timed out")}encode(FF,LF){const yF=this.segmenter.needsKeyFrame(LF.timestamp)||LF.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;yF&&(this.lastKeyframeUs=LF.timestamp);const EF=this.scaleToEncoder(FF,LF);try{FF.encoder.encode(EF,{keyFrame:yF})}catch(VF){return void(VF instanceof DOMException&&("InvalidStateError"===VF.name||"EncodingError"===VF.name)?this.failEncoder(FF,VF.message):++this.refusedFrames>=30?this.failEncoder(FF,`refused 30 frames in a row: ${String(VF)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",VF))}finally{EF!==LF&&EF.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(FF,LF){let yF=LF;if(!this.scalerFailed)try{yF=this.scaler.scale(LF,FF.size)}catch(EF){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",EF)}return yF.displayWidth===FF.size.width&&yF.displayHeight===FF.size.height||(FF.sentMismatchedFrame=!0),yF}onEncoderOutput(FF,LF,yF){const EF=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(FF,LF,{containerCodec:yF.candidate.containerCodec,codec:yF.candidate.config.codec,width:yF.size.width,height:yF.size.height,fps:yF.fps}),this.stats.workerBusyMs+=performance.now()-EF}noteBackingSize(FF){null!==this.backingSize&&tF(this.backingSize,FF)||(this.backingSize=FF,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(FF,LF){this.captureFps=FF,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=LF+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(FF){return!tF(FF.size,this.targetSize())||FF.maxMacroblocks!==this.levelLimits().maxMacroblocks||FF.fps!==this.encodeFps()}targetSize(){var FF;return function(FF,LF,yF){const EF=LF.width*LF.height<FF.width*FF.height?LF:FF;let VF=XF(Math.max(EF.width,64)),UF=XF(Math.max(EF.height,64));if(kF({width:VF,height:UF})>yF){const FF=VF,LF=UF;for(VF=XF(VF*Math.sqrt(16*yF*16/(VF*UF))),UF=XF(VF*LF/FF);kF({width:VF,height:UF})>yF;)VF-=2,UF=XF(VF*LF/FF)}return{width:VF,height:UF}}(this.cssSize,null!==(FF=this.backingSize)&&void 0!==FF?FF:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||tF(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const FF=performance.now(),LF=this.encodeFps(),yF=this.targetSize(),{maxMacroblocks:EF}=this.levelLimits(),VF=EF/this.config.maxMacroblocks,UF=function(FF){const LF={width:FF.width,height:FF.height,bitrate:FF.bitrate,framerate:FF.maxFps},yF=[],EF=[FF.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],VF=FF.preferQualityLatency?KF:WF;for(const UF of EF)for(const FF of IF)for(const EF of DF)for(const ZF of VF)yF.push({config:{...LF,codec:FF,hardwareAcceleration:UF,bitrateMode:EF,latencyMode:ZF,avc:{format:"avc"}},containerCodec:"avc"});return yF.push({config:{...LF,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),yF}({...yF,bitrate:Math.round(PF(this.config,yF,VF)*LF/this.config.maxFps),maxFps:LF,...this.encoderPreference});let ZF=null,pF=0;for(let rF=this.firstViableCandidate;rF<UF.length&&null===ZF;rF++){const FF=await VideoEncoder.isConfigSupported(UF[rF].config).catch((FF=>(console.warn("VideoEncoder.isConfigSupported threw.",UF[rF].config,FF),null)));null!==FF&&void 0!==FF&&FF.supported&&(ZF=UF[rF],pF=rF,this.firstViableCandidate=rF)}if(null===ZF)return void this.markUnavailable(`No supported encoder config at ${yF.width}x${yF.height}`);const uF=new VideoEncoder({output:(FF,LF)=>{this.onEncoderOutput(FF,LF,HF)},error:FF=>{this.failEncoder(HF,FF.message)}}),HF={encoder:uF,candidates:UF,candidateIndex:pF,candidate:ZF,size:yF,fps:LF,maxMacroblocks:EF,sentMismatchedFrame:!1};this.active=HF,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=IU(this.rebuildDueMs,FF)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{uF.configure(ZF.config)}catch(NF){return void this.failEncoder(HF,NF instanceof Error?NF.message:String(NF))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return gF(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(FF,LF){console.error("Session replay encoder failed.",FF.candidate.config,LF),this.active===FF&&(this.active=null,"closed"!==FF.encoder.state&&FF.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(FF,LF,yF){var EF;let VF=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const UF=null===(EF=FF[LF])||void 0===EF?void 0:EF.config.hardwareAcceleration;if(!("prefer-hardware"===UF&&yF||"no-preference"!==UF&&VF))return LF+1;for(let ZF=LF+1;ZF<FF.length;ZF++)if(FF[ZF].config.hardwareAcceleration!==UF)return ZF;return FF.length}(FF.candidates,FF.candidateIndex,FF.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${LF}`))}stopVideo(FF){if(this.unavailable)return;const LF=this.active;this.active=null,null!==LF&&"closed"!==LF.encoder.state&&LF.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(FF)}markUnavailable(FF){console.warn(`Session replay video stopped: ${FF}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:FF})}))}maybePostStats(FF){var LF,yF,EF,VF;const UF=FF-this.statsWindowStartMs;if(UF<5e3)return;const ZF=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:UF,qualityLevel:this.quality.getLevelIndex(),codec:null!==(LF=null===ZF||void 0===ZF?void 0:ZF.candidate.config.codec)&&void 0!==LF?LF:null,hardwareAcceleration:null!==(yF=null===ZF||void 0===ZF?void 0:ZF.candidate.config.hardwareAcceleration)&&void 0!==yF?yF:null,encodeWidth:null!==(EF=null===ZF||void 0===ZF?void 0:ZF.size.width)&&void 0!==EF?EF:0,encodeHeight:null!==(VF=null===ZF||void 0===ZF?void 0:ZF.size.height)&&void 0!==VF?VF:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=FF}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let WU=null,KU=null,cU=0;function mU(FF){let LF=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(FF,{transfer:LF})}self.onmessage=FF=>{const LF=FF.data;if("stillsInit"!==LF.type)if(null===KU)switch(LF.type){case"init":WU=new DU(LF.videoConfig,LF.partPlan,LF.cssSize,mU,LF.encoderPreference,LF.journalRecordingId&&aF.supported?{recordingId:LF.journalRecordingId,journal:new aF}:null);break;case"frame":if(null===WU){console.warn("Session replay video worker got a frame before its pipeline started"),LF.image.close();break}!function(FF,LF,yF,EF,VF){if(LF instanceof VideoFrame)return void FF.handleFrame(LF,EF,VF);let UF;try{UF=new VideoFrame(LF,{timestamp:yF})}catch(ZF){return 0===cU++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",ZF),void(30===cU&&FF.stopVideo(`Bitmap frames keep failing: ${ZF instanceof Error?ZF.message:String(ZF)}`))}finally{LF.close()}cU=0,FF.handleFrame(UF,EF,VF)}(WU,LF.image,LF.timestampUs,LF.AN,LF.captureFps);break;case"resize":WU.resize(LF.cssSize);break;case"health":WU.updateHealth(LF.gameFps,LF.pingMs);break;case"hidden":WU.setHidden(LF.hidden);break;case"flush":WU.flushSegment();break;case"cut":WU.cutAtNextFrame();break;case"gameJoined":WU.gameJoined()}else!function(FF,LF){switch(LF.type){case"frame":LF.image instanceof ImageBitmap?FF.handleFrame(LF.image,LF.timestampUs,LF.captureFps):LF.image.close();break;case"hidden":FF.setHidden(LF.hidden);break;case"flush":case"cut":case"gameJoined":FF.flush()}}(KU,LF);else KU=new GF(LF.plan,mU)}})();', "Worker", void 0, yF.p + "sessionReplayVideo.worker.25197818.worker.js")
    }

    function NL(FF) {
      return Math.max(2, 2 * Math.floor(FF / 2))
    }

    function rL(FF) {
      return Math.ceil(FF.width / 16) * Math.ceil(FF.height / 16)
    }
    class AL {
      constructor(FF) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / FF
      }
      setMaxFps(FF) {
        const LF = 1e3 / FF;
        this.nextDueMs += LF - this.intervalMs, this.intervalMs = LF
      }
      shouldKeep(FF) {
        return !(FF < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = FF - this.nextDueMs > this.intervalMs ? FF + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class CL {
      constructor(FF, LF, yF) {
        this.budgetMsPerSecond = FF, this.minFps = LF, this.smoothedCostMs = yF
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(FF) {
        const LF = this.paused ? .5 : .05;
        this.smoothedCostMs += (FF - this.smoothedCostMs) * LF
      }
      maxFps(FF) {
        return this.paused ? .1 : Math.min(FF, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class JL {
      static isSupported() {
        const FF = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== FF && "requestFrame" in FF.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(FF, LF, yF) {
        this.onFrame = LF, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = FF.captureStream(0);
        const EF = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in EF ? EF : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(yF), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const FF of this.stream.getTracks()) FF.stop();
        this.video.srcObject = null
      }
    }
    class GL {
      constructor(FF, LF, yF, EF, VF) {
        this.worker = FF, this.grab = EF, this.events = VF, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = yF.msPerSecond, this.frameCostFloorMs = yF.frameCostFloorMs, this.budget = new CL(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = LF, this.captureFps = this.budgetedFps(), this.frameLimiter = new AL(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(FF) {
        if (this.stop(), this.render = FF, "stream" === this.grab.path) {
          const LF = new JL(FF.canvas, (FF => {
            this.onStreamFrame(FF)
          }), (FF => {
            this.stream === LF && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${FF instanceof Error?FF.message:String(FF)}`))
          }));
          this.stream = LF
        }
      }
      stop() {
        var FF;
        this.render = null, this.pendingGrab = null, null === (FF = this.stream) || void 0 === FF || FF.close(), this.stream = null
      }
      setMaxFps(FF) {
        this.wantedFps = FF, this.applyFps()
      }
      onAfterRender() {
        const FF = performance.timeOrigin + performance.now(),
          LF = this.render;
        if (null === LF) return;
        const yF = performance.now();
        if (null !== this.pendingGrab) {
          if (yF - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(FF)) return;
        const EF = {
          startMs: yF,
          timestampUs: Math.round(1e3 * FF),
          AN: {
            width: LF.canvas.width,
            height: LF.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, EF) : "bitmap" === this.grab.path ? this.grabBitmap(LF.canvas, EF) : this.grabVideoFrame(LF.canvas, EF)
      }
      requestStreamFrame(FF, LF) {
        this.pendingGrab = LF;
        try {
          FF.request()
        } catch (yF) {
          return this.pendingGrab = null, void this.grabFailed(yF)
        }
        LF.syncMs = performance.now() - LF.startMs
      }
      grabVideoFrame(FF, LF) {
        let yF;
        try {
          yF = new VideoFrame(FF, {
            timestamp: LF.timestampUs
          })
        } catch (EF) {
          return void this.grabFailed(EF)
        }
        this.deliver(yF, LF), this.recordCost(Math.max(2 * (performance.now() - LF.startMs), this.frameCostFloorMs))
      }
      grabBitmap(FF, LF) {
        const yF = this.grab.cssSize(),
          EF = function(FF, LF, yF) {
            const EF = LF.width * LF.height < FF.width * FF.height ? LF : FF;
            let VF = NL(Math.max(EF.width, 64)),
              UF = NL(Math.max(EF.height, 64));
            if (rL({
                width: VF,
                height: UF
              }) > yF) {
              const FF = VF,
                LF = UF;
              for (VF = NL(VF * Math.sqrt(16 * yF * 16 / (VF * UF))), UF = NL(VF * LF / FF); rL({
                  width: VF,
                  height: UF
                }) > yF;) VF -= 2, UF = NL(VF * LF / FF)
            }
            return {
              width: VF,
              height: UF
            }
          }(0 === yF.width ? LF.AN : yF, LF.AN, this.grab.maxMacroblocks);
        this.pendingGrab = LF, createImageBitmap(FF, {
          resizeWidth: EF.width,
          resizeHeight: EF.height,
          resizeQuality: "low"
        }).then((FF => {
          this.pendingGrab === LF ? (this.pendingGrab = null, this.deliverMeasured(FF, LF)) : FF.close()
        }), (FF => {
          this.pendingGrab === LF && (this.pendingGrab = null, this.grabFailed(FF))
        })), LF.syncMs = performance.now() - LF.startMs
      }
      onStreamFrame(FF) {
        const LF = this.pendingGrab;
        if (null === LF) return;
        this.pendingGrab = null;
        const yF = performance.now();
        let EF;
        try {
          EF = new VideoFrame(FF, {
            timestamp: LF.timestampUs
          })
        } catch (VF) {
          return void this.grabFailed(VF)
        }
        LF.syncMs += performance.now() - yF, this.deliverMeasured(EF, LF)
      }
      deliverMeasured(FF, LF) {
        const yF = performance.now();
        this.deliver(FF, LF), this.recordCost(Math.max(LF.syncMs + performance.now() - yF, this.frameCostFloorMs))
      }
      deliver(FF, LF) {
        const yF = {
          type: "frame",
          image: FF,
          timestampUs: LF.timestampUs,
          AN: LF.AN,
          captureFps: LF.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(yF, [FF])
        } catch (EF) {
          return FF.close(), void this.grabFailed(EF)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(FF) {
        this.budget.record(FF), this.applyFps()
      }
      grabFailed(FF) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", FF);
        !(FF instanceof DOMException && "InvalidStateError" === FF.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${FF instanceof Error?FF.message:String(FF)}`))
      }
      applyFps() {
        const FF = this.budgetedFps();
        if (FF === this.captureFps) return;
        this.captureFps = FF, this.frameLimiter.setMaxFps(FF);
        const LF = this.budgetMsPerSecond > 0 && this.budget.paused;
        LF !== this.paused && (this.paused = LF, this.events.pausedChanged(LF, this.budget.averageCostMs), LF && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var eL = yF(1609);
    class bL {
      constructor(FF) {
        this.events = FF, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var FF;
        const LF = (0, eL.kb)().gameRender();
        if (null === LF || LF.canvas === this.canvas) return LF;
        const yF = null !== this.canvas;
        return this.canvas = LF.canvas, this.observe(LF.canvas, null !== (FF = LF.contextEvents) && void 0 !== FF ? FF : LF.canvas), yF ? this.events.onCanvasSwapped(LF) : this.events.onFirstCanvas(LF), LF
      }
      stop() {
        var FF, LF;
        null === (FF = this.resizeObserver) || void 0 === FF || FF.disconnect(), null === (LF = this.listeners) || void 0 === LF || LF.abort()
      }
      observe(FF, LF) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: yF
        } = this.listeners;
        LF.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: yF
        }), LF.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: yF
        });
        const EF = FF.getBoundingClientRect();
        this.size = {
          width: Math.round(EF.width),
          height: Math.round(EF.height)
        }, this.resizeObserver = new ResizeObserver((FF => {
          const LF = FF[FF.length - 1].contentRect,
            yF = {
              width: Math.round(LF.width),
              height: Math.round(LF.height)
            };
          0 !== yF.width && 0 !== yF.height && (this.size = yF, this.events.onResized(yF))
        })), this.resizeObserver.observe(FF)
      }
    }
    const vL = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      QL = 12e4;
    class ML extends Error {
      constructor(FF, LF) {
        super(LF), this.reason = FF
      }
    }
    class wL {
      constructor(FF, LF, yF, EF, VF) {
        this.access = FF, this.uploadToken = LF, this.transport = yF, this.callbacks = EF, this.options = VF, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(FF) {
        return this.segments.has(FF)
      }
      open(FF, LF) {
        this.segments.set(FF, {
          journalId: FF,
          sequence: LF,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(FF, LF) {
        const yF = this.segments.get(FF);
        if (void 0 !== yF) {
          yF.parts.push(LF), yF.bytes += LF.bytes.byteLength, !yF.cut && null === yF.totalParts && yF.bytes > this.options.maxHeldBytes / 2 && (yF.cut = !0, this.callbacks.cut());
          for (const FF of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(FF, "byteCap"), this.downUntilMs = this.options.nowMs() + QL
          }
          this.pump()
        }
      }
      close(FF, LF) {
        const yF = this.segments.get(FF);
        void 0 !== yF && (yF.totalParts = LF, this.pump())
      }
      forget(FF) {
        this.segments.delete(FF)
      }
      releaseAll() {
        for (const FF of this.segments.values()) FF.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: FF.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let FF = 0;
        for (const LF of this.segments.values()) FF += LF.bytes;
        return FF
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let LF = this.nextWork(); null !== LF; LF = this.nextWork()) try {
            await this.advance(LF)
          } catch (FF) {
            const yF = FF instanceof ML ? FF.reason : "unreachable",
              EF = "unreachable" === yF || "refused" === yF;
            console.warn(`Session replay part joiner failed on video segment ${LF.sequence}; uploading ${EF?"every held segment":"it"} straight to storage.`, FF), "unreachable" === yF && (this.downUntilMs = this.options.nowMs() + QL);
            for (const VF of EF ? [...this.segments.values()] : [LF]) this.handBack(VF, yF)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const FF of this.segments.values())
          if (FF.sentParts < FF.parts.length || FF.totalParts === FF.parts.length) return FF;
        return null
      }
      async advance(FF) {
        if (FF.sentParts < FF.parts.length) return this.expectHeld(await this.sendPart(FF, FF.parts[FF.sentParts])), void FF.sentParts++;
        for (let LF = 0; this.owns(FF.journalId); LF++) {
          const yF = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: FF.sequence,
            parts: FF.parts.length
          })));
          if (!this.owns(FF.journalId)) return;
          if ("stored" === yF.outcome && yF.stored.parts === FF.parts.length) return this.segments.delete(FF.journalId), void this.callbacks.stored(FF.journalId, FF.sequence, yF.stored);
          if ("missing" !== yF.outcome || LF >= 2) throw this.failure(yF);
          for (const LF of yF.parts) {
            if (!this.owns(FF.journalId)) return;
            const yF = FF.parts[LF];
            if (void 0 === yF) throw new ML("missing", `the joiner asked for part ${LF} of ${FF.parts.length}`);
            this.expectHeld(await this.sendPart(FF, yF))
          }
        }
      }
      sendPart(FF, LF) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: FF.sequence,
          index: LF.index,
          meta: {
            ...LF.meta,
            startMs: Math.round(LF.meta.startMs),
            endMs: Math.round(LF.meta.endMs)
          },
          completeUntilUs: LF.completeUntilUs
        }, LF.bytes)))
      }
      expectHeld(FF) {
        if ("buffered" !== FF.outcome) throw this.failure(FF)
      }
      failure(FF) {
        if ("refused" === FF.outcome) return this.refused = !0, new ML("refused", `refused: ${FF.reason}`);
        const LF = "stored" === FF.outcome ? "shortStored" : "missing" === FF.outcome ? "missing" : "closed";
        return new ML(LF, `answered ${FF.outcome}`)
      }
      async request(FF) {
        for (let yF = 1;; yF++) {
          try {
            return await FF()
          } catch (LF) {
            if (yF >= 3) throw LF
          }
          await this.options.wait(1e3 * 2 ** (yF - 1))
        }
      }
      handBack(FF, LF) {
        this.segments.delete(FF.journalId) && (this.stats.handBacks[LF]++, this.callbacks.handBack(FF.journalId, FF.sequence, FF.parts, FF.totalParts))
      }
    }
    const aL = nF.c;
    class RL {
      constructor(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = FF, this.uploadToken = LF, this.nextTelemetrySequence = yF, this.queuedDomAfter = EF, this.nowMs = VF, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(FF, LF, yF, EF, VF) {
        const UF = this.segment(FF, LF, yF, EF);
        if (void 0 === VF) return void this.request(UF, 0);
        const ZF = VF.then((() => {
          this.stopped || this.segments.get(gL(FF, LF)) !== UF || UF.requested || this.request(UF, 0), this.videoDue === ZF && (this.videoDue = null)
        }));
        this.videoDue = ZF
      }
      async takeDom(FF) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, FF);
        const LF = this.dom;
        if ((null === LF || void 0 === LF ? void 0 : LF.sequence) !== FF) return;
        this.dom = null;
        const yF = await LF.upload;
        return void 0 !== yF && qL(yF, this.nowMs()) ? yF.upload : void 0
      }
      async get(FF, LF, yF, EF, VF) {
        const UF = this.segment(FF, LF, yF, VF),
          ZF = UF.requests.find((FF => EF >= FF.first && EF < FF.end));
        if (void 0 === this.valid(UF, EF) && void 0 !== ZF) {
          const FF = await ZF.answer.catch((() => null));
          if (null !== FF && "rejected" in FF) return FF
        }
        let pF = this.valid(UF, EF);
        if (void 0 === pF) {
          const FF = await this.request(UF, EF).answer;
          if ("rejected" in FF) return FF;
          pF = FF[0]
        }
        return pF
      }
      takeTelemetry(FF) {
        const LF = this.telemetry;
        if ((null === LF || void 0 === LF ? void 0 : LF.sequence) === FF) return this.telemetry = null, qL(LF.held, this.nowMs()) ? LF.held.target : void 0
      }
      peek(FF, LF, yF) {
        const EF = this.segments.get(gL(FF, LF));
        return void 0 === EF ? void 0 : this.valid(EF, yF)
      }
      expire(FF, LF, yF) {
        const EF = this.segments.get(gL(FF, LF)),
          VF = null === EF || void 0 === EF ? void 0 : EF.held.get(yF);
        if (void 0 !== EF && void 0 !== VF)
          for (const [UF, ZF] of EF.held) ZF.expiresAtMs <= VF.expiresAtMs && EF.held.delete(UF)
      }
      stop() {
        this.stopped = !0
      }
      forget(FF, LF) {
        this.segments.delete(gL(FF, LF))
      }
      segment(FF, LF, yF, EF) {
        const VF = gL(FF, LF);
        let UF = this.segments.get(VF);
        return void 0 === UF && (UF = {
          kind: FF,
          sequence: LF,
          contentType: yF,
          slots: EF,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(VF, UF)), UF
      }
      valid(FF, LF) {
        const yF = FF.held.get(LF);
        return void 0 !== yF && qL(yF, this.nowMs()) ? yF.target : void 0
      }
      telemetryToAskFor() {
        const FF = this.nextTelemetrySequence(),
          LF = this.telemetry;
        return this.telemetryAsked === FF || null !== LF && LF.sequence === FF && qL(LF.held, this.nowMs()) ? null : FF
      }
      domToAskFor() {
        var FF;
        const LF = this.queuedDomAfter(this.domTaken);
        return null === LF || LF.sequence === (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) ? null : LF
      }
      request(FF, LF) {
        const yF = LF < FF.slots.count ? FF.slots.count : LF + 1,
          EF = this.nowMs();
        FF.requested = !0;
        const VF = "video" === FF.kind ? this.telemetryToAskFor() : null;
        null !== VF && (this.telemetryAsked = VF);
        const UF = "video" === FF.kind ? this.domToAskFor() : null,
          ZF = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: FF.kind,
            sequence: FF.sequence,
            contentType: FF.contentType,
            parts: {
              first: LF,
              count: yF - LF,
              maxBytes: FF.slots.maxBytes
            },
            ...null === VF ? {} : {
              nextTelemetry: {
                sequence: VF,
                maxBytes: aL
              }
            },
            ...null === UF ? {} : {
              dom: UF
            }
          });
        if (null !== UF) {
          const FF = ZF.then((FF => {
            if ("rejected" in FF || void 0 === FF.domUpload) return;
            const {
              expiresInSecs: LF,
              ...yF
            } = FF.domUpload;
            return {
              upload: yF,
              expiresAtMs: EF + 1e3 * LF
            }
          }), (() => {
            var FF;
            (null === (FF = this.dom) || void 0 === FF ? void 0 : FF.sequence) === UF.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: UF.sequence,
            upload: FF
          }
        }
        const pF = ZF.then((yF => {
            var UF, ZF;
            if ("rejected" in yF) return yF;
            const pF = EF + 1e3 * yF.expiresInSecs;
            yF.targets.forEach(((yF, EF) => {
              FF.held.set(LF + EF, {
                target: yF,
                expiresAtMs: pF
              })
            }));
            return null !== VF && VF >= this.nextTelemetrySequence() && (null !== (UF = null === (ZF = this.telemetry) || void 0 === ZF ? void 0 : ZF.sequence) && void 0 !== UF ? UF : -1) <= VF && void 0 !== yF.telemetryTarget && (this.telemetry = {
              sequence: VF,
              held: {
                target: yF.telemetryTarget,
                expiresAtMs: pF
              }
            }), yF.targets
          })),
          uF = {
            first: LF,
            end: yF,
            answer: pF
          };
        FF.requests.push(uF);
        const HF = () => {
          FF.requests.splice(FF.requests.indexOf(uF), 1), null !== VF && this.telemetryAsked === VF && (this.telemetryAsked = null)
        };
        return pF.then(HF, HF), uF
      }
    }

    function qL(FF, LF) {
      return FF.expiresAtMs - 6e4 > LF
    }

    function gL(FF, LF) {
      return `${FF}:${LF}`
    }
    const fL = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function tL(FF) {
      return new Promise((LF => {
        const yF = () => {
            clearTimeout(EF), window.removeEventListener("online", yF), LF()
          },
          EF = setTimeout(yF, FF);
        window.addEventListener("online", yF)
      }))
    }
    const XL = ["video", "dom"],
      kL = "video",
      PL = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      nL = "an earlier part of its segment was dropped",
      IL = new Set([403, 408, 409, 429]),
      DL = new Set(["RequestTimeout", "IncompleteBody"]);
    class WL {
      constructor(FF, LF, yF, EF) {
        this.transport = FF, this.uploadToken = LF, this.options = yF, this.callbacks = EF, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new RL(FF, LF, (() => {
          var FF;
          return null !== (FF = this.nextSequence.get("telemetry")) && void 0 !== FF ? FF : 0
        }), (FF => {
          const LF = this.queue.find((LF => "dom" === LF.kind && LF.sequence > FF));
          return void 0 === LF ? null : {
            sequence: LF.sequence,
            byteLength: LF.bytes.byteLength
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
        return this.queue.map((FF => {
          let {
            kind: LF,
            sequence: yF,
            meta: EF
          } = FF;
          return {
            kind: LF,
            sequence: yF,
            meta: EF
          }
        }))
      }
      openSegment(FF, LF, yF, EF) {
        const VF = this.takeSequence(FF);
        return this.prefetchTargets(FF, VF, LF, yF, EF), VF
      }
      prefetchTargets(FF, LF, yF, EF, VF) {
        this.stopped || this.targets.prefetch(FF, LF, yF, EF, VF)
      }
      peekTarget(FF, LF, yF) {
        return this.targets.peek(FF, LF, yF)
      }
      closeSegment(FF, LF) {
        this.targets.forget(FF, LF), FF === kL && this.brokenSegments.delete(LF)
      }
      enqueue(FF) {
        var LF, yF, EF;
        const VF = null !== (LF = null !== (yF = null === (EF = FF.part) || void 0 === EF ? void 0 : EF.sequence) && void 0 !== yF ? yF : FF.sequence) && void 0 !== LF ? LF : null;
        if (this.stopped) return this.callbacks.onDropped(FF, "uploader stopped", VF), null;
        if (null !== VF && FF.kind === kL && this.brokenSegments.has(VF)) return this.callbacks.onDropped(FF, nL, VF), null;
        "still" === FF.kind && this.removeQueued(FF.kind);
        const UF = {
            ...FF,
            sequence: null !== VF && void 0 !== VF ? VF : this.takeSequence(FF.kind)
          },
          ZF = this.queue.findIndex(((LF, yF) => (yF > 0 || !this.uploadInFlight) && PL[LF.kind] > PL[FF.kind]));
        return this.queue.splice(-1 === ZF ? this.queue.length : ZF, 0, UF), this.queuedBytes += FF.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(UF) ? UF.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const FF of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= FF.bytes.byteLength, this.callbacks.onDropped(FF, "uploader stopped", FF.sequence)
      }
      takeSequence(FF) {
        var LF;
        const yF = null !== (LF = this.nextSequence.get(FF)) && void 0 !== LF ? LF : 0;
        return this.nextSequence.set(FF, yF + 1), yF
      }
      removeQueued(FF) {
        for (let LF = this.queue.length - 1; LF >= (this.uploadInFlight ? 1 : 0); LF--)
          if (this.queue[LF].kind === FF) {
            const [FF] = this.queue.splice(LF, 1);
            this.queuedBytes -= FF.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const FF of XL)
          for (const LF of [!1, !0])
            for (let yF = this.uploadInFlight ? 1 : 0; yF < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const EF = this.queue[yF];
              if (EF.kind !== FF || !0 === EF.dropLast && !LF) {
                yF++;
                continue
              }
              const [VF] = this.queue.splice(yF, 1);
              this.queuedBytes -= VF.bytes.byteLength, this.callbacks.onDropped(VF, "backlog over cap", VF.sequence), this.segmentBroken(VF)
            }
      }
      segmentBroken(FF) {
        if (void 0 !== FF.part && FF.kind === kL) {
          this.brokenSegments.add(FF.sequence);
          for (let LF = this.queue.length - 1; LF >= (this.uploadInFlight ? 1 : 0); LF--) {
            const yF = this.queue[LF];
            yF.kind === kL && void 0 !== yF.part && yF.sequence === FF.sequence && (this.queue.splice(LF, 1), this.queuedBytes -= yF.bytes.byteLength, this.callbacks.onDropped(yF, nL, yF.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const FF = this.queue[0];
            this.uploadInFlight = !0;
            const LF = await this.upload(FF);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= FF.bytes.byteLength, "uploaded" !== LF.type ? (this.callbacks.onDropped(FF, LF.reason, FF.sequence), this.segmentBroken(FF), "refused" !== LF.type || this.stopped || "telemetry" !== FF.kind || (console.warn(`Session replay uploads refused (${LF.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(LF.reason))) : this.callbacks.onUploaded(FF, FF.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(FF) {
        let LF = null,
          yF = 0;
        for (let VF = 1;; VF++) {
          try {
            if (null === LF) {
              const yF = await this.requestTarget(FF);
              if ("rejected" in yF) {
                if (!yF.retryable) return {
                  type: "refused",
                  reason: yF.reason
                };
                throw new Error(`rejected for now: ${yF.reason}`)
              }
              LF = yF
            }
            try {
              "put" === LF.type ? await this.transport.put(LF.url, FF.bytes, FF.contentType, LF.ifNoneMatch) : await this.transport.post(LF.target, FF.bytes, FF.contentType)
            } catch (EF) {
              if (EF instanceof dF.b && null !== EF.status && EF.status < 500 && !IL.has(EF.status) && (null === EF.storageCode || !DL.has(EF.storageCode))) return console.warn(`Session replay ${FF.kind} segment ${FF.sequence} refused by storage:`, EF), {
                type: "dropped",
                reason: EF.message
              };
              throw EF
            }
            return {
              type: "uploaded"
            }
          } catch (EF) {
            const VF = EF instanceof Error ? EF.message : String(EF),
              UF = void 0 === FF.part ? "" : ` part ${FF.part.index}`;
            if (console.warn(`Session replay ${FF.kind} segment ${FF.sequence}${UF} upload failed:`, EF), EF instanceof dF.b && (403 === EF.status && (LF = null, void 0 !== FF.part && this.targets.expire(FF.kind, FF.sequence, FF.part.index)), ++yF >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: VF
            }
          }
          const UF = Math.min(3e4, this.options.baseBackoffMs * 2 ** (VF - 1));
          if (await this.options.wait(UF * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(FF) {
        const {
          part: LF
        } = FF;
        if (void 0 !== LF) {
          const yF = await this.targets.get(FF.kind, FF.sequence, FF.contentType, LF.index, LF.slots);
          return "rejected" in yF ? yF : {
            type: "post",
            target: yF
          }
        }
        const yF = "dom" === FF.kind ? await this.targets.takeDom(FF.sequence) : void 0;
        if (void 0 !== yF) return {
          type: "put",
          url: yF.uploadUrl,
          ifNoneMatch: yF.ifNoneMatch
        };
        const EF = "telemetry" === FF.kind && FF.bytes.byteLength <= aL ? this.targets.takeTelemetry(FF.sequence) : void 0;
        if (void 0 !== EF) return {
          type: "post",
          target: EF
        };
        const VF = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: FF.kind,
          sequence: FF.sequence,
          contentType: FF.contentType,
          byteLength: FF.bytes.byteLength
        });
        return "rejected" in VF ? VF : {
          type: "put",
          url: VF.uploadUrl,
          ifNoneMatch: VF.ifNoneMatch
        }
      }
    }

    function KL(FF) {
      return 8 + FF
    }
    class cL {
      constructor(FF, LF, yF, EF, VF) {
        let UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = FF, this.slots = LF, this.manifest = yF, this.journal = EF, this.cut = VF, this.joiner = UF, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(FF, LF) {
        switch (FF.type) {
          case "videoSegmentOpened": {
            var yF, EF;
            if (null !== (yF = this.joiner) && void 0 !== yF && yF.accepting) {
              var VF;
              const LF = this.uploader.takeSequence("video");
              this.joiner.open(FF.journalId, LF), this.openJournalId = FF.journalId, null === (VF = this.journal) || void 0 === VF || VF.videoQueued(FF.journalId, LF);
              break
            }
            const UF = this.uploader.openSegment("video", "video/mp4", this.slots, LF);
            this.segments.set(FF.journalId, {
              sequence: UF,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = FF.journalId, null === (EF = this.journal) || void 0 === EF || EF.videoQueued(FF.journalId, UF);
            break
          }
          case "videoPart": {
            var UF;
            if (null !== (UF = this.joiner) && void 0 !== UF && UF.owns(FF.journalId)) {
              const {
                index: LF,
                bytes: yF,
                meta: EF,
                completeUntilUs: VF,
                completeUntilIndex: UF
              } = FF;
              this.joiner.addPart(FF.journalId, {
                index: LF,
                bytes: yF,
                meta: EF,
                completeUntilUs: VF,
                completeUntilIndex: UF
              });
              break
            }
            const LF = this.segments.get(FF.journalId);
            void 0 !== LF && this.enqueuePart(FF.journalId, LF.sequence, FF);
            break
          }
          case "videoSegmentClosed": {
            var ZF;
            if (null !== (ZF = this.joiner) && void 0 !== ZF && ZF.owns(FF.journalId)) {
              var pF;
              if (this.openJournalId === FF.journalId && (this.openJournalId = null), FF.parts > 0) this.joiner.close(FF.journalId, FF.parts);
              else this.joiner.forget(FF.journalId), null === (pF = this.journal) || void 0 === pF || pF.videoSettled(FF.journalId);
              break
            }
            const LF = this.segments.get(FF.journalId);
            if (void 0 === LF) break;
            LF.totalParts = FF.parts, this.openJournalId === FF.journalId && (this.openJournalId = null), this.maybeDone(FF.journalId, LF);
            break
          }
        }
      }
      joinedStored(FF, LF, yF) {
        this.manifest.setVideoSegment(LF, yF.meta, null), this.storedWhole.set(LF, FF)
      }
      joinedHandedBack(FF, LF, yF, EF) {
        const VF = {
          sequence: LF,
          settledParts: 0,
          totalParts: EF,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(FF, VF), this.uploader.prefetchTargets("video", LF, "video/mp4", this.slots);
        for (const UF of yF) this.enqueuePart(FF, LF, UF)
      }
      enqueuePart(FF, LF, yF) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: yF.bytes,
          meta: {
            type: "video",
            meta: yF.meta,
            journalId: FF,
            index: yF.index,
            completeUntilUs: yF.completeUntilUs,
            completeUntilIndex: yF.completeUntilIndex
          },
          part: {
            sequence: LF,
            index: yF.index,
            slots: this.slots
          }
        })
      }
      landed(FF, LF) {
        if (null !== FF.completeUntilUs && FF.meta.endMs > FF.meta.startMs) {
          var yF, EF;
          const VF = this.segments.get(FF.journalId);
          void 0 !== VF && (VF.landedParts = FF.index + 1), this.manifest.setVideoSegment(LF, FF.meta, FF.index + 1), null === (yF = this.journal) || void 0 === yF || yF.videoPartLanded(FF.journalId, {
            partsLanded: FF.index + 1,
            completeUntilUs: FF.completeUntilUs,
            meta: FF.meta
          }, null !== (EF = FF.completeUntilIndex) && void 0 !== EF ? EF : 0)
        }
        this.settled(FF)
      }
      dropped(FF) {
        this.settled(FF), FF.journalId === this.openJournalId && FF.journalId !== this.cutJournalId && (this.cutJournalId = FF.journalId, this.cut())
      }
      listed(FF, LF) {
        if (null !== LF)
          for (const [EF, VF] of this.segments) VF.sequence === FF && (VF.listedParts = Math.max(VF.listedParts, LF), this.maybeDone(EF, VF));
        else {
          const LF = this.storedWhole.get(FF);
          var yF;
          void 0 !== LF && (this.storedWhole.delete(FF), null === (yF = this.journal) || void 0 === yF || yF.videoSettled(LF))
        }
      }
      settled(FF) {
        const LF = this.segments.get(FF.journalId);
        void 0 !== LF && (LF.settledParts++, this.maybeDone(FF.journalId, LF))
      }
      maybeDone(FF, LF) {
        if (null === LF.totalParts || LF.settledParts < LF.totalParts) return;
        const yF = LF.listedParts >= LF.landedParts;
        var EF, VF;
        LF.uploaded || (LF.uploaded = !0, this.uploader.closeSegment("video", LF.sequence), yF || null === (EF = this.journal) || void 0 === EF || EF.videoUploaded(FF));
        yF && (this.segments.delete(FF), null === (VF = this.journal) || void 0 === VF || VF.videoSettled(FF))
      }
    }
    var mL = yF(7270),
      hL = yF(7262),
      zL = yF(7237);
    const BL = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (oL = 64, sL = fF.i, 9 + oL * KL(sL))
    };
    var oL, sL;
    const SL = {
        msPerSecond: UF.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: UF.desktop.captureFrameCostFloorMs
      },
      lL = {
        count: 1,
        maxBytes: BL.maxBytes
      };
    class OL {
      constructor(FF, LF) {
        this.deps = FF, this.videoStatus = LF, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new bL({
          onFirstCanvas: FF => {
            void 0 === FF.noVideo ? this.attachToCanvas(FF) : (0, hL.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = FF.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: FF => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== FF.noVideo ? this.videoUnavailable(FF.noVideo) : null !== this.capture && (this.capture.start(FF), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: FF => {
            this.postToWorker({
              type: "resize",
              cssSize: FF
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
      attachToCanvas(FF) {
        const LF = this.deps.videoConfig;
        let yF = null,
          EF = "video";
        if ("recorded_stills" === this.videoStatus ? (yF = () => {
            this.startStills(FF)
          }, EF = "stills") : "no_game" === this.videoStatus && null !== LF && (yF = () => {
            this.startVideo(FF, LF), this.setVideoStatus("not_filmed", null)
          }), null !== yF) try {
          yF()
        } catch (VF) {
          console.warn(`Session replay couldn't start its ${EF}; recording DOM and events without it.`, VF), this.videoUnavailable(`${EF} couldn't start: ${VF instanceof Error?VF.message:String(VF)}`)
        }
      }
      startVideo(FF, LF) {
        var yF, EF, VF;
        const UF = new HL,
          ZF = (0, fF.l)(LF),
          pF = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          uF = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => HF), pF),
          HF = new cL(this.deps.uploader, ZF, this.deps.manifest, this.deps.journal, pF, uF);
        this.beginCapture(UF, HF), this.joiner = uF, this.deps.debug.joiner = null !== (yF = null === uF || void 0 === uF ? void 0 : uF.stats) && void 0 !== yF ? yF : null;
        const NF = (0, BF.getOperatingSystem)(),
          rF = (0, zF.e)();
        this.postToWorker({
          type: "init",
          videoConfig: LF,
          partPlan: {
            ...ZF,
            partDurationMs: LF.partDurationMs,
            keyframeIntervalMs: LF.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: LF.softwareEncoderPlatforms.includes(NF),
            preferQualityLatency: "ios" === NF
          },
          journalRecordingId: null !== (EF = null === (VF = this.deps.journal) || void 0 === VF ? void 0 : VF.recordingId) && void 0 !== EF ? EF : null
        });
        const AF = function(FF, LF, yF, EF) {
          const VF = EF && FF.streamGrabEngines.includes(yF) ? "stream" : FF.videoFrameGrabPlatforms.includes(LF) ? "videoFrame" : "bitmap";
          return {
            path: VF,
            frameCostFloorMs: Math.max(FF.captureFrameCostFloorMs, "stream" === VF ? 2.5 : 0, "ios" === LF ? 3.5 : 0)
          }
        }(LF, NF, rF, JL.isSupported() && !FF.renderer.endsWith("webgpu"));
        this.capture = new GL(UF, LF.maxFps, {
          msPerSecond: LF.captureBudgetMsPerSecond,
          frameCostFloorMs: AF.frameCostFloorMs
        }, {
          path: AF.path,
          maxMacroblocks: LF.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: FF => {
            this.endVideo(), this.videoStopped("stopped_error", FF)
          },
          pausedChanged: zL.k
        }), this.capture.start(FF)
      }
      startStills(FF) {
        const LF = new HL,
          yF = new cL(this.deps.uploader, lL, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(LF, yF), this.postToWorker({
          type: "stillsInit",
          plan: BL
        }), this.capture = new GL(LF, 2, SL, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: FF => {
            this.endVideo(), this.videoStopped("stopped_error", FF)
          },
          pausedChanged: zL.k
        }), this.capture.start(FF)
      }
      beginCapture(FF, LF) {
        FF.onmessage = FF => {
          this.onWorkerMessage(FF.data, LF)
        }, FF.onerror = LF => {
          console.error("Session replay video worker error.", LF.message), this.worker === FF && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${LF.message||"it didn't load"}`))
        }, this.worker = FF, this.uploads = LF, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(FF, LF, yF) {
        return new wL(FF, this.deps.recording.uploadToken, new LL(FF.url), {
          stored: (FF, yF, EF) => {
            LF().joinedStored(FF, yF, EF), this.deps.pageExit.segmentLanded()
          },
          handBack: (FF, yF, EF, VF) => {
            LF().joinedHandedBack(FF, yF, EF, VF)
          },
          cut: yF
        }, {
          wait: tL,
          nowMs: Date.now,
          maxHeldBytes: vL[this.deps.platformType]
        })
      }
      onWorkerMessage(FF, LF) {
        var yF, EF, VF, UF;
        switch (FF.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), LF.onWorkerMessage(FF, "videoSegmentOpened" === FF.type ? null === (yF = this.deps.dom()) || void 0 === yF ? void 0 : yF.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(FF, document.hidden);
            break;
          case "stats":
            VF = this.deps.debug, UF = FF.stats, VF.workerStats.push(UF), VF.workerStats.length > 120 && VF.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(FF.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = FF.level, null === (EF = this.capture) || void 0 === EF || EF.setMaxFps(FF.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, XF.e)(),
              level: FF.level,
              maxFps: FF.maxFps,
              reason: FF.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${FF.level} (${FF.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(FF.reason)
        }
      }
      videoUnavailable(FF) {
        var LF, yF;
        null === (LF = this.capture) || void 0 === LF || LF.stop(), this.capture = null, null === (yF = this.worker) || void 0 === yF || yF.terminate(), this.worker = null, this.videoStopped("stopped_error", FF)
      }
      videoStopped(FF, LF) {
        (0, hL.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = LF, "stopped_error" === FF && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(FF, LF))
      }
      setVideoStatus(FF, LF) {
        this.videoStatus = FF, (0, hL.p)(FF) || (0, mL.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, zL.m)(FF, LF)
      }
      maybeLogStats(FF) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const LF = Math.round(1e3 * FF.encodedFrames / FF.windowMs);
        console.warn(`Session replay stats: ${LF} fps encoded, ${FF.encodeWidth}x${FF.encodeHeight} ${FF.hardwareAcceleration}`)
      }
      onCellular() {
        (0, hL.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var FF;
        null === (FF = this.capture) || void 0 === FF || FF.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const LF = this.worker;
        this.worker = null, setTimeout((() => {
          null === LF || void 0 === LF || LF.terminate()
        }), 15e3)
      }
      postToWorker(FF) {
        var LF;
        null === (LF = this.worker) || void 0 === LF || LF.postMessage(FF)
      }
    }
    const jL = 3 * nF.c / 4,
      YL = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var xL = yF(42930);
    const TL = {
        count: 1,
        maxBytes: fF.i
      },
      iL = "image/jpeg";
    class dL {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nF.e;
        this.uploader = FF, this.manifest = LF, this.relay = yF, this.keepalive = EF, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(FF, LF) {
        let {
          bytes: yF,
          small: EF,
          atMs: VF
        } = FF;
        const UF = yF.byteLength <= TL.maxBytes ? yF : EF;
        null !== UF && (this.latest = {
          bytes: UF,
          small: EF,
          atMs: VF
        }, LF && this.upload())
      }
      upload() {
        var FF, LF;
        const yF = this.latest;
        if (this.stopped || null === yF || yF.atMs <= (null !== (FF = null === (LF = this.queued) || void 0 === LF ? void 0 : LF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const EF = this.takeSequence();
        this.queued = {
          atMs: yF.atMs,
          sequence: EF
        }, this.uploader.enqueue({
          kind: "still",
          contentType: iL,
          bytes: yF.bytes,
          meta: {
            type: "still",
            atMs: yF.atMs,
            sequence: EF
          },
          part: {
            sequence: EF,
            index: 0,
            slots: TL
          }
        })
      }
      landed(FF) {
        this.manifest.setStill(FF.atMs, FF.sequence), this.uploader.closeSegment("still", FF.sequence)
      }
      dropped(FF) {
        this.uploader.closeSegment("still", FF.sequence)
      }
      beacon() {
        var FF, LF, yF, EF;
        const VF = this.latest;
        if (this.stopped || null === VF || VF.atMs <= (null !== (FF = null === (LF = this.manifest.contents.still) || void 0 === LF ? void 0 : LF.atMs) && void 0 !== FF ? FF : -1 / 0)) return;
        const UF = (null === (yF = this.queued) || void 0 === yF ? void 0 : yF.atMs) === VF.atMs ? this.queued : null;
        if (null !== UF && this.keepalive.isInFlight(iL)) return void this.manifest.setStill(VF.atMs, UF.sequence);
        const ZF = null !== (EF = null === UF || void 0 === UF ? void 0 : UF.sequence) && void 0 !== EF ? EF : this.nextSequence,
          pF = this.uploader.peekTarget("still", ZF, 0);
        if (void 0 !== pF)
          for (const uF of [VF.bytes, VF.small])
            if (null !== uF && this.sendBeacon(pF, uF)) return null === UF && this.takeSequence(), void this.manifest.setStill(VF.atMs, ZF)
      }
      sendBeacon(FF, LF) {
        var yF, EF;
        const VF = null !== (yF = null === (EF = this.relay) || void 0 === EF ? void 0 : EF.beacon({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, LF, iL, this.keepalive)) && void 0 !== yF ? yF : null;
        if (null !== VF) return VF;
        const {
          form: UF,
          byteLength: ZF
        } = (0, xL.h)(FF, LF, iL);
        return this.keepalive.sendUploadBeacon(FF.url, UF, ZF)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const FF = this.nextSequence++;
        return this.prefetchNext(), FF
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, iL, TL)
      }
    }
    var Fy = yF(7251),
      Ly = yF(42939),
      yy = yF(42947),
      Ey = yF(42967),
      Vy = yF(9582),
      Uy = yF(9586);

    function Zy(FF) {
      return 50 * Math.floor(FF / 50)
    }
    class py {
      constructor() {
        this.writer = new Vy.b((0, XF.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(FF, LF, yF) {
        null !== FF && (this.setActionBits(FF.getActionBits(), (0, XF.e)()), this.setPointerLocked(FF.isPointerLocked(), (0, XF.e)()), this.unsubscribers.push(FF.onKey(((FF, LF, EF, VF, UF, ZF) => {
          const pF = (0, Uy.e)(FF);
          UF || !yF ? this.writer.writeKey(Zy(ZF), pF, LF, EF, VF) : 0 !== pF && null === (0, Uy.i)(FF) && this.writer.writeKey(Zy(ZF), 0, LF, EF, VF)
        })), FF.onActions(((FF, LF) => {
          this.setActionBits(FF, LF)
        })), FF.onPointerLock(((FF, LF) => {
          this.setPointerLocked(FF, LF)
        })))), this.unsubscribers.push((0, eL.Y)((() => {
          const FF = (0, eL.g)();
          this.writer.writeFrame((0, XF.e)() - FF, FF), this.framesSinceFpsSample++, LF()
        })))
      }
      writeState(FF, LF) {
        this.writer.writeState((0, XF.e)(), {
          backingWidth: FF.canvas.width,
          backingHeight: FF.canvas.height,
          cssWidth: FF.cssWidth,
          cssHeight: FF.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: FF.renderer,
          pingMs: FF.pingMs,
          hidden: LF,
          qualityLevel: FF.qualityLevel
        })
      }
      writeEvent(FF) {
        this.writer.writeEvent((0, XF.e)(), FF)
      }
      sampleFps() {
        const FF = performance.now(),
          LF = FF - this.lastFpsSampleMs,
          yF = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = FF, this.framesSinceFpsSample = 0, 0 === yF || LF <= 0 ? null : 1e3 * yF / LF
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const FF = this.writer.chunkStartMs,
          LF = (0, XF.e)(),
          yF = this.writer.takeChunk(LF);
        return 0 !== this.actionBits && this.writer.writeActions(LF, this.actionBits), this.pointerLocked && this.writer.writeEvent(LF, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: yF,
          startMs: FF,
          endMs: LF
        }
      }
      stop() {
        for (const FF of this.unsubscribers) FF();
        this.unsubscribers = []
      }
      setPointerLocked(FF, LF) {
        FF !== this.pointerLocked && (this.pointerLocked = FF, this.writer.writeEvent(LF, FF ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(FF, LF) {
        FF !== this.actionBits && (this.actionBits = FF, this.writer.writeActions(Zy(LF), FF))
      }
    }
    var uy = yF(42973);
    class Hy {
      constructor(FF, LF) {
        var yF;
        this.recording = FF, this.telemetry = new py, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const EF = LF.dryRun ? null : null !== (yF = FF.partJoiner) && void 0 !== yF ? yF : null,
          VF = null === EF ? null : (0, iF.e)(yL(EF)),
          ZF = LF.dryRun ? new xL.d : new xL.g((0, PF.b)().segmentUploadUrl, {
            relay: VF
          }),
          pF = LF.dryRun ? function(FF) {
            var LF, yF, EF, VF;
            const ZF = UF[FF],
              pF = OF("replayLowMemoryFps");
            return {
              ...ZF,
              maxFps: null !== (LF = OF("replayMaxFps")) && void 0 !== LF ? LF : ZF.maxFps,
              maxMacroblocks: null !== (yF = OF("replayMaxMacroblocks")) && void 0 !== yF ? yF : ZF.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (EF = OF("replayCaptureBudgetMs")) && void 0 !== EF ? EF : ZF.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (VF = OF("replayCaptureCostFloorMs")) && void 0 !== VF ? VF : ZF.captureFrameCostFloorMs,
              softwareEncoderPlatforms: jF("replayEncoder", "software", "hardware", ZF.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: jF("replayGrab", "videoFrame", "bitmap", ZF.videoFrameGrabPlatforms),
              streamGrabEngines: YF(ZF.streamGrabEngines),
              lowMemoryVideo: null === pF ? ZF.lowMemoryVideo : {
                ...ZF.lowMemoryVideo,
                maxFps: pF
              }
            }
          }(LF.platformType) : FF.videoConfig && (HF = FF.videoConfig, NF = LF.platformType, {
            ...UF[NF],
            ...HF
          });
        var HF, NF;
        const rF = (0, hL.b)(pF);
        this.videoConfig = pF && (0, hL.j)(pF), (0, mL.i)((0, hL.p)(rF) ? "video" : "dom_only", FF), this.manifest = new cF(FF.recordingId, FF.uploadToken, !LF.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: FF.expiresAtMs - 6e4,
          onSend: FF => {
            var LF;
            null === (LF = this.journal) || void 0 === LF || LF.manifestSent(FF)
          },
          onListed: FF => {
            let {
              list: LF,
              value: yF
            } = FF;
            var EF, VF;
            if ("videoSegments" === LF) null === (EF = this.video.uploads) || void 0 === EF || EF.listed(yF.sequence, null !== (VF = yF.parts) && void 0 !== VF ? VF : null);
            else if ("telemetrySegments" === LF) {
              var UF;
              null === (UF = this.journal) || void 0 === UF || UF.telemetrySettled(yF.sequence)
            } else {
              var ZF;
              null === (ZF = this.journal) || void 0 === ZF || ZF.domSettled(yF.sequence)
            }
          }
        }), !LF.dryRun && Ey.b.supported && (this.journal = new UL(new Ey.b, FF, this.manifest.contents, (0, PF.b)())), this.debug = function() {
          const FF = {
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
          return window.sessionReplayDebug = FF, FF
        }(), this.uploader = new WL(ZF, FF.uploadToken, {
          ...fL,
          maxBacklogBytes: YL[LF.platformType],
          wait: tL
        }, {
          onUploaded: (FF, LF) => {
            var yF;
            this.debug.uploadedBytesByKind[FF.kind] = (null !== (yF = this.debug.uploadedBytesByKind[FF.kind]) && void 0 !== yF ? yF : 0) + FF.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(FF.meta, LF, FF.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (FF, LF, yF) => {
            var EF;
            if (console.warn(`Session replay dropped a ${FF.kind} segment: ${LF}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === FF.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (EF = this.video.uploads) || void 0 === EF || EF.dropped(FF.meta);
            else if ("still" === FF.meta.type) this.stills.dropped(FF.meta);
            else if ("telemetry" === FF.meta.type && null !== yF) {
              var VF;
              null === (VF = this.journal) || void 0 === VF || VF.telemetrySettled(yF)
            } else if ("dom" === FF.meta.type && null !== yF) {
              var UF;
              null === (UF = this.journal) || void 0 === UF || UF.domSettled(yF)
            }
          },
          onStopped: FF => {
            this.stop(`uploads refused: ${FF}`)
          }
        }), this.stills = new dL(this.uploader, this.manifest, VF), this.pageExit = new ZL({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var FF, LF;
            null === (FF = this.dom) || void 0 === FF || FF.cut(), null === (LF = this.dom) || void 0 === LF || LF.cutAfterNextBatch()
          },
          postToWorker: FF => {
            this.video.postToWorker(FF)
          },
          writeEvent: FF => {
            this.telemetry.writeEvent(FF)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var FF;
            null === (FF = this.video.joiner) || void 0 === FF || FF.releaseAll()
          }
        }), this.video = new OL({
          recording: FF,
          videoConfig: this.videoConfig,
          joinerAccess: EF,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: LF.dryRun ? {
            logStats: !0 === sF.g.getItem("replayLogStats")
          } : lF,
          platformType: LF.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, rF);
        const AF = LF.dryRun ? function() {
          var FF;
          const LF = null !== (FF = (0, SF.d)() ? oF.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== FF ? FF : sF.g.getItem("replayPostHogHost");
          return "string" === typeof LF && LF.length > 0 ? {
            apiHost: LF,
            projectApiKey: "dry-run"
          } : null
        }() : FF.posthog;
        if (this.ownFpsMonitor = null === AF ? new uy.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, uF.j.subscribe("sessionReplayLowFps", (FF => {
            let {
              low: LF
            } = FF;
            this.isStopped || this.onLowFps(LF)
          })), uF.j.subscribe("sessionReplayStayProgress", (FF => {
            !this.isStopped && this.manifest.updateCurrentStay(FF) && this.manifest.sendSoon()
          })), uF.j.subscribe("sessionReplayGameQuit", (FF => {
            let {
              reasons: LF,
              gameName: yF
            } = FF;
            LF.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(yF) && this.pageExit.sendManifest()
          })), null !== LF.currentGame && (this.listStay(LF.currentGame), uF.j.Hr("sessionReplayStayOpened", LF.currentGame.gameNameWithVariation)), this.start(FF.expiresAtMs), this.dom = null, null !== AF) {
          const yF = new qF(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: FF => this.isStopped || this.pageExit.isHiding || document.hidden && !FF
          }, this.journal, new gF.e, LF.dryRun ? null : new hF(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = yF, (0, zL.d)({
            recording: FF,
            posthog: AF,
            videoStatus: this.video.videoStatus,
            dryRun: LF.dryRun,
            timelineJournal: this.journal,
            onDomBatch: FF => {
              yF.add(FF)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var FF, LF;
        return null !== (FF = null === (LF = this.videoConfig) || void 0 === LF ? void 0 : LF.manifestIntervalMs) && void 0 !== FF ? FF : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(FF) {
        const {
          lobbyName: LF,
          ...yF
        } = FF;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === LF ? yF : {
          ...yF,
          lobbyName: LF
        })
      }
      gameJoined(FF) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(FF), uF.j.Hr("sessionReplayStayOpened", FF.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(FF, LF) {
        this.isStopped || (this.manifest.addCreatorGrant(FF, LF), this.manifest.send())
      }
      onLowFps(FF) {
        this.lowFpsOpen = FF, FF && this.manifest.flagCurrentGame("lowFps")
      }
      start(FF) {
        const LF = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var FF;
          this.flushTelemetry(), null === (FF = this.dom) || void 0 === FF || FF.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, FF - Date.now() - 6e4))), this.pageExit.listen(LF), this.telemetry.attach((0, yy.e)(), (() => {
          var FF;
          null === (FF = this.video.capture) || void 0 === FF || FF.onAfterRender()
        }), (0, ZF.A)(this.recording));
        for (const yF of ["error", "unhandledrejection"]) window.addEventListener(yF, (FF => {
          (0, Ly.e)(FF) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: LF
        });
        (0, hL.f)((() => {
          this.video.onCellular()
        }), LF), null !== this.journal && (0, Fy.b)(LF)
      }
      stop(FF) {
        var LF, yF;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${FF}`), this.debug.stoppedReason = FF, this.lifetime.abort();
          for (const FF of this.timers) clearTimeout(FF);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, zL.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (LF = this.dom) || void 0 === LF || LF.cut(), null === (yF = this.dom) || void 0 === yF || yF.close(), this.video.endVideo(), this.manifest.send(), (0, mL.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var FF, LF;
        const yF = this.video.canvasWatch.check();
        if (null === yF) return;
        const {
          cssSize: EF
        } = this.video.canvasWatch, VF = (0, pF.f)();
        this.telemetry.writeState({
          canvas: null !== (FF = yF.backing) && void 0 !== FF ? FF : yF.canvas,
          cssWidth: EF.width,
          cssHeight: EF.height,
          renderer: yF.renderer,
          pingMs: VF,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= jL && this.flushTelemetry();
        const UF = this.telemetry.sampleFps(),
          ZF = document.hidden ? null : UF;
        if (null === (LF = this.ownFpsMonitor) || void 0 === LF || LF.addSample(ZF, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: ZF,
            pingMs: VF
          }), null !== this.video.capture) {
          const {
            averageMs: FF,
            fps: LF,
            grabPath: yF
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: FF,
            budgetFps: LF,
            grabPath: yF
          }
        }
      }
      onSegmentUploaded(FF, LF, yF) {
        var EF;
        if ("video" === FF.type) null === (EF = this.video.uploads) || void 0 === EF || EF.landed(FF, LF);
        else if ("still" === FF.type) this.stills.landed(FF);
        else if ("dom" === FF.type) {
          var VF;
          null === (VF = this.journal) || void 0 === VF || VF.domLanded(LF, FF.chunk), this.manifest.addDomSegment({
            sequence: LF,
            ...FF.chunk
          })
        } else {
          var UF;
          null === (UF = this.journal) || void 0 === UF || UF.telemetryLanded(LF, yF, FF.startMs, FF.endMs), this.manifest.addTelemetrySegment(LF, FF.startMs, FF.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: FF,
          startMs: LF,
          endMs: yF
        } = this.telemetry.takeChunk(), EF = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: FF,
          meta: {
            type: "telemetry",
            startMs: LF,
            endMs: yF
          }
        });
        var VF;
        null !== EF && (null === (VF = this.journal) || void 0 === VF || VF.telemetryQueued(EF, FF, LF, yF));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39061: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF,
      h: () => VF,
      i: () => pF,
      k: () => UF,
      l: () => ZF
    });
    const EF = 4194304,
      VF = 16777216,
      UF = 25,
      ZF = 4096,
      pF = 8192
  },
  39056: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      f: () => uF,
      g: () => VF,
      h: () => pF,
      l: () => ZF,
      o: () => NF,
      s: () => HF,
      v: () => rF
    });
    var EF = yF(39061);
    const VF = "/v1/part",
      UF = "/v1/finish",
      ZF = "/v1/release",
      pF = "/v1/relay",
      uF = EF.e,
      HF = 6e4,
      NF = 15e3;

    function rF(FF) {
      return Math.ceil(FF / 16384 * 1e3)
    }
  },
  9582: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => fF,
      f: () => tF
    });
    var EF = yF(9586);
    const VF = 827609666,
      UF = 2,
      ZF = 1,
      pF = 13,
      uF = 1,
      HF = 2,
      NF = 3,
      rF = 4,
      AF = 5,
      CF = 7,
      JF = 19,
      GF = 6,
      eF = 7,
      bF = 7,
      vF = 1,
      QF = 2,
      MF = 4,
      wF = 65535,
      aF = 10,
      RF = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      qF = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function gF(FF) {
      return Math.max(0, Math.min(wF, Math.round(FF)))
    }
    class fF {
      constructor(FF) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(FF)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - pF
      }
      writeFrame(FF, LF) {
        this.reserve(CF);
        const yF = this.view,
          EF = this.length;
        yF.setUint8(EF, uF), yF.setUint32(EF + 1, this.timeUnits(FF), !0), yF.setUint16(EF + 5, gF(100 * LF), !0), this.length += CF
      }
      writeState(FF, LF) {
        this.reserve(JF);
        const yF = this.view,
          EF = this.length;
        yF.setUint8(EF, HF), yF.setUint32(EF + 1, this.timeUnits(FF), !0), yF.setUint16(EF + 5, gF(LF.backingWidth), !0), yF.setUint16(EF + 7, gF(LF.backingHeight), !0), yF.setUint16(EF + 9, gF(LF.cssWidth), !0), yF.setUint16(EF + 11, gF(LF.cssHeight), !0), yF.setUint16(EF + 13, gF(100 * LF.devicePixelRatio), !0), yF.setUint8(EF + 15, RF.indexOf(LF.renderer)), yF.setUint16(EF + 16, null === LF.pingMs ? wF : gF(Math.min(LF.pingMs, wF - 1)), !0), yF.setUint8(EF + 18, (LF.hidden ? 1 : 0) | (7 & LF.qualityLevel) << 1), this.length += JF
      }
      writeEvent(FF, LF) {
        this.reserve(GF);
        const yF = this.length;
        this.view.setUint8(yF, NF), this.view.setUint32(yF + 1, this.timeUnits(FF), !0), this.view.setUint8(yF + 5, qF.indexOf(LF)), this.length += GF
      }
      writeActions(FF, LF) {
        this.reserve(eF);
        const yF = this.length;
        this.view.setUint8(yF, rF), this.view.setUint32(yF + 1, this.timeUnits(FF), !0), this.view.setUint16(yF + 5, LF, !0), this.length += eF
      }
      writeKey(FF, LF, yF, EF, VF) {
        this.reserve(bF);
        const UF = this.length;
        this.view.setUint8(UF, AF), this.view.setUint32(UF + 1, this.timeUnits(FF), !0), this.view.setUint8(UF + 5, LF), this.view.setUint8(UF + 6, (yF ? vF : 0) | (EF ? QF : 0) | (VF ? MF : 0)), this.length += bF
      }
      takeChunk(FF) {
        const LF = this.buffer.slice(0, this.length);
        return this.startChunk(FF), LF
      }
      startChunk(FF) {
        this.baseEpochMs = FF, this.view.setUint32(0, VF, !0), this.view.setUint8(4, UF), this.view.setFloat64(5, FF, !0), this.length = pF
      }
      timeUnits(FF) {
        return Math.max(0, Math.round((FF - this.baseEpochMs) * aF))
      }
      reserve(FF) {
        if (this.length + FF <= this.buffer.byteLength) return;
        const LF = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(LF).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = LF, this.view = new DataView(LF)
      }
    }

    function tF(FF) {
      const LF = new DataView(FF),
        yF = FF.byteLength < pF ? 0 : LF.getUint8(4);
      if (yF < ZF || yF > UF || LF.getUint32(0, !0) !== VF) throw new Error(`Not a version ${ZF}-${UF} replay telemetry chunk`);
      const gF = LF.getFloat64(5, !0),
        fF = {
          baseEpochMs: gF,
          inputRecorded: yF >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        tF = FF => gF + LF.getUint32(FF, !0) / aF;
      let XF = pF;
      for (; XF < FF.byteLength;) {
        const FF = LF.getUint8(XF);
        if (FF === uF) fF.frames.push({
          atMs: tF(XF + 1),
          cpuFrameMs: LF.getUint16(XF + 5, !0) / 100
        }), XF += CF;
        else if (FF === HF) {
          var kF;
          const FF = LF.getUint16(XF + 16, !0),
            yF = LF.getUint8(XF + 18);
          fF.states.push({
            atMs: tF(XF + 1),
            backingWidth: LF.getUint16(XF + 5, !0),
            backingHeight: LF.getUint16(XF + 7, !0),
            cssWidth: LF.getUint16(XF + 9, !0),
            cssHeight: LF.getUint16(XF + 11, !0),
            devicePixelRatio: LF.getUint16(XF + 13, !0) / 100,
            renderer: null !== (kF = RF[LF.getUint8(XF + 15)]) && void 0 !== kF ? kF : "unknown",
            pingMs: FF === wF ? null : FF,
            hidden: 1 === (1 & yF),
            qualityLevel: yF >> 1 & 7
          }), XF += JF
        } else if (FF === NF) {
          var PF;
          fF.events.push({
            atMs: tF(XF + 1),
            event: null !== (PF = qF[LF.getUint8(XF + 5)]) && void 0 !== PF ? PF : "none"
          }), XF += GF
        } else if (FF === rF && fF.inputRecorded) fF.actions.push({
          atMs: tF(XF + 1),
          bits: LF.getUint16(XF + 5, !0)
        }), XF += eF;
        else {
          if (FF !== AF || !fF.inputRecorded) throw new Error(`Unknown replay telemetry record type ${FF} at byte ${XF}`);
          {
            var nF;
            const FF = LF.getUint8(XF + 6);
            fF.keys.push({
              atMs: tF(XF + 1),
              code: null !== (nF = EF.d[LF.getUint8(XF + 5)]) && void 0 !== nF ? nF : EF.d[0],
              down: 0 !== (FF & vF),
              bound: 0 !== (FF & QF),
              inPlay: 0 !== (FF & MF)
            }), XF += bF
          }
        }
      }
      return fF
    }
  },
  42851: (FF, LF, yF) => {
    function EF() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function VF(FF) {
      return FF instanceof Uint8Array && (!EF() || !Buffer.isBuffer(FF))
    }

    function UF(FF) {
      return FF instanceof ArrayBuffer
    }

    function ZF(FF) {
      return !!EF() && Buffer.isBuffer(FF)
    }
    var pF = yF(42859).b,
      uF = yF(42867).c,
      HF = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    LF.e = function(FF) {
      if (!VF(FF) && !UF(FF) && !ZF(FF)) throw new TypeError(HF);
      var LF = !1,
        yF = !1;
      VF(FF) ? LF = !0 : UF(FF) && (yF = !0, FF = new Uint8Array(FF));
      var EF, pF, NF, rF = new uF(FF),
        AF = rF.maxCompressedLength();
      if (LF ? (EF = new Uint8Array(AF), NF = rF.compressToBuffer(EF)) : yF ? (EF = new ArrayBuffer(AF), pF = new Uint8Array(EF), NF = rF.compressToBuffer(pF)) : (EF = Buffer.alloc(AF), NF = rF.compressToBuffer(EF)), !EF.slice) {
        var CF = new Uint8Array(Array.prototype.slice.call(EF, 0, NF));
        if (LF) return CF;
        if (yF) return CF.buffer;
        throw new Error("Not implemented")
      }
      return EF.slice(0, NF)
    }
  },
  42867: (FF, LF) => {
    var yF = new Array(15);

    function EF(FF, LF) {
      return 506832829 * FF >>> LF
    }

    function VF(FF, LF) {
      return FF[LF] + (FF[LF + 1] << 8) + (FF[LF + 2] << 16) + (FF[LF + 3] << 24)
    }

    function UF(FF, LF, yF) {
      return FF[LF] === FF[yF] && FF[LF + 1] === FF[yF + 1] && FF[LF + 2] === FF[yF + 2] && FF[LF + 3] === FF[yF + 3]
    }

    function ZF(FF, LF, yF, EF, VF) {
      return yF <= 60 ? (EF[VF] = yF - 1 << 2, VF += 1) : yF < 256 ? (EF[VF] = 240, EF[VF + 1] = yF - 1, VF += 2) : (EF[VF] = 244, EF[VF + 1] = yF - 1 & 255, EF[VF + 2] = yF - 1 >>> 8, VF += 3),
        function(FF, LF, yF, EF, VF) {
          var UF;
          for (UF = 0; UF < VF; UF++) yF[EF + UF] = FF[LF + UF]
        }(FF, LF, EF, VF, yF), VF + yF
    }

    function pF(FF, LF, yF, EF) {
      return EF < 12 && yF < 2048 ? (FF[LF] = 1 + (EF - 4 << 2) + (yF >>> 8 << 5), FF[LF + 1] = 255 & yF, LF + 2) : (FF[LF] = 2 + (EF - 1 << 2), FF[LF + 1] = 255 & yF, FF[LF + 2] = yF >>> 8, LF + 3)
    }

    function uF(FF, LF, yF, EF) {
      for (; EF >= 68;) LF = pF(FF, LF, yF, 64), EF -= 64;
      return EF > 64 && (LF = pF(FF, LF, yF, 60), EF -= 60), pF(FF, LF, yF, EF)
    }

    function HF(FF, LF, pF, HF, NF) {
      for (var rF = 1; 1 << rF <= pF && rF <= 14;) rF += 1;
      var AF = 32 - (rF -= 1);
      "undefined" === typeof yF[rF] && (yF[rF] = new Uint16Array(1 << rF));
      var CF, JF = yF[rF];
      for (CF = 0; CF < JF.length; CF++) JF[CF] = 0;
      var GF, eF, bF, vF, QF, MF, wF, aF, RF, qF, gF = LF + pF,
        fF = LF,
        tF = LF,
        XF = !0;
      if (pF >= 15)
        for (GF = gF - 15, bF = EF(VF(FF, LF += 1), AF); XF;) {
          MF = 32, vF = LF;
          do {
            if (eF = bF, wF = MF >>> 5, MF += 1, vF = (LF = vF) + wF, LF > GF) {
              XF = !1;
              break
            }
            bF = EF(VF(FF, vF), AF), QF = fF + JF[eF], JF[eF] = LF - fF
          } while (!UF(FF, LF, QF));
          if (!XF) break;
          NF = ZF(FF, tF, LF - tF, HF, NF);
          do {
            for (aF = LF, RF = 4; LF + RF < gF && FF[LF + RF] === FF[QF + RF];) RF += 1;
            if (LF += RF, NF = uF(HF, NF, aF - QF, RF), tF = LF, LF >= GF) {
              XF = !1;
              break
            }
            JF[EF(VF(FF, LF - 1), AF)] = LF - 1 - fF, QF = fF + JF[qF = EF(VF(FF, LF), AF)], JF[qF] = LF - fF
          } while (UF(FF, LF, QF));
          if (!XF) break;
          bF = EF(VF(FF, LF += 1), AF)
        }
      return tF < gF && (NF = ZF(FF, tF, gF - tF, HF, NF)), NF
    }

    function NF(FF) {
      this.array = FF
    }
    NF.prototype.maxCompressedLength = function() {
      var FF = this.array.length;
      return 32 + FF + Math.floor(FF / 6)
    }, NF.prototype.compressToBuffer = function(FF) {
      var LF, yF = this.array,
        EF = yF.length,
        VF = 0,
        UF = 0;
      for (UF = function(FF, LF, yF) {
          do {
            LF[yF] = 127 & FF, (FF >>>= 7) > 0 && (LF[yF] += 128), yF += 1
          } while (FF > 0);
          return yF
        }(EF, FF, UF); VF < EF;) UF = HF(yF, VF, LF = Math.min(EF - VF, 65536), FF, UF), VF += LF;
      return UF
    }, LF.c = NF
  },
  42859: (FF, LF) => {
    var yF = [0, 255, 65535, 16777215, 4294967295];

    function EF(FF, LF, yF, EF, VF) {
      var UF;
      for (UF = 0; UF < VF; UF++) yF[EF + UF] = FF[LF + UF]
    }

    function VF(FF, LF, yF, EF) {
      var VF;
      for (VF = 0; VF < EF; VF++) FF[LF + VF] = FF[LF - yF + VF]
    }

    function UF(FF) {
      this.array = FF, this.pos = 0
    }
    UF.prototype.readUncompressedLength = function() {
      for (var FF, LF, yF = 0, EF = 0; EF < 32 && this.pos < this.array.length;) {
        if (FF = this.array[this.pos], this.pos += 1, (LF = 127 & FF) << EF >>> EF !== LF) return -1;
        if (yF |= LF << EF, FF < 128) return yF;
        EF += 7
      }
      return -1
    }, UF.prototype.uncompressToBuffer = function(FF) {
      for (var LF, UF, ZF, pF, uF = this.array, HF = uF.length, NF = this.pos, rF = 0; NF < uF.length;)
        if (LF = uF[NF], NF += 1, 0 === (3 & LF)) {
          if ((UF = 1 + (LF >>> 2)) > 60) {
            if (NF + 3 >= HF) return !1;
            ZF = UF - 60, UF = 1 + ((UF = uF[NF] + (uF[NF + 1] << 8) + (uF[NF + 2] << 16) + (uF[NF + 3] << 24)) & yF[ZF]), NF += ZF
          }
          if (NF + UF > HF) return !1;
          EF(uF, NF, FF, rF, UF), NF += UF, rF += UF
        } else {
          switch (3 & LF) {
            case 1:
              UF = 4 + (LF >>> 2 & 7), pF = uF[NF] + (LF >>> 5 << 8), NF += 1;
              break;
            case 2:
              if (NF + 1 >= HF) return !1;
              UF = 1 + (LF >>> 2), pF = uF[NF] + (uF[NF + 1] << 8), NF += 2;
              break;
            case 3:
              if (NF + 3 >= HF) return !1;
              UF = 1 + (LF >>> 2), pF = uF[NF] + (uF[NF + 1] << 8) + (uF[NF + 2] << 16) + (uF[NF + 3] << 24), NF += 4
          }
          if (0 === pF || pF > rF) return !1;
          VF(FF, rF, pF, UF), rF += UF
        } return !0
    }, LF.b = UF
  },
  41546: FF => {
    FF.exports = function(FF, LF, yF, EF) {
      var VF = self || window;
      try {
        try {
          var UF;
          try {
            UF = new VF.Blob([FF])
          } catch (HF) {
            (UF = new(VF.BlobBuilder || VF.WebKitBlobBuilder || VF.MozBlobBuilder || VF.MSBlobBuilder)).append(FF), UF = UF.getBlob()
          }
          var ZF = VF.URL || VF.webkitURL,
            pF = ZF.createObjectURL(UF),
            uF = new VF[LF](pF, yF);
          return ZF.revokeObjectURL(pF), uF
        } catch (HF) {
          return new VF[LF]("data:application/javascript,".concat(encodeURIComponent(FF)), yF)
        }
      } catch (HF) {
        if (!EF) throw Error("Inline worker is not supported");
        return new VF[LF](EF, yF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);