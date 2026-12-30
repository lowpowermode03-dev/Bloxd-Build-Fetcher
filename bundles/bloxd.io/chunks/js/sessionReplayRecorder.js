export const id = 74;
export const ids = [74];
export const modules = {
  43181: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      SessionReplayRecorder: () => Ui
    });
    const pK = {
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
      aK = {
        ...pK,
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
      AK = {
        desktop: pK,
        mobile: {
          ...aK,
          maxFps: 5
        },
        tablet: aK
      };
    var XK = iK(6341),
      VK = iK(1794),
      rK = iK(29),
      QK = iK(39774);
    const WK = [2, 4, 9, 3],
      UK = XK.g,
      vK = [UK.MouseInteraction, UK.MouseMove, UK.TouchMove],
      sK = [UK.MouseMove, UK.MouseInteraction, UK.Scroll, UK.ViewportResize, UK.Input, UK.TouchMove, UK.MediaInteraction, UK.Drag],
      jK = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function tK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return !1;
      const wK = KK.timestamp;
      return "number" === typeof wK && wK > 0 && wK <= 864e13
    }

    function RK(KK) {
      var wK;
      return KK.type === XK.d.IncrementalSnapshot ? null === (wK = KK.data) || void 0 === wK ? void 0 : wK.source : void 0
    }
    class cK {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(KK) {
        this.eventCount++;
        const wK = RK(KK);
        this.timestamps.push(KK.timestamp), this.active.push(function(KK) {
          var wK;
          return sK.includes(RK(KK)) || KK.type === XK.d.Custom && (null === (wK = KK.data) || void 0 === wK ? void 0 : wK.tag) === XK.n.active
        }(KK));
        const iK = function(KK) {
          var wK;
          const iK = KK.data;
          if (KK.type === XK.d.Custom && "$json_ld" === (null === iK || void 0 === iK ? void 0 : iK.tag)) return;
          const pK = "string" === typeof(null === iK || void 0 === iK ? void 0 : iK.href) ? iK.href.trim() : void 0,
            aK = "string" === typeof(null === iK || void 0 === iK || null === (wK = iK.payload) || void 0 === wK ? void 0 : wK.href) ? iK.payload.href.trim() : void 0;
          return pK || aK || void 0
        }(KK);
        iK && this.addUrl(iK), wK === UK.MouseInteraction && WK.includes(KK.data.type) && this.clickCount++, wK === UK.Input && this.keypressCount++, vK.includes(wK) && this.mouseActivityCount++;
        const pK = KK.data;
        if (KK.type === XK.d.Plugin && "rrweb/console@1" === (null === pK || void 0 === pK ? void 0 : pK.plugin)) {
          var aK;
          const KK = jK.get(null === (aK = pK.payload) || void 0 === aK ? void 0 : aK.level);
          "warn" === KK ? this.consoleWarnCount++ : "error" === KK ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(KK) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: KK,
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
      addUrl(KK) {
        const wK = KK.slice(0, QK.m);
        this.firstUrl ??= wK, this.urls.size < QK.l && !this.urls.has(wK) && this.urlsLength + wK.length <= QK.h && (this.urls.add(wK), this.urlsLength += wK.length)
      }
      activeMs() {
        var KK;
        const wK = this.timestamps.map(((KK, wK) => wK)).sort(((KK, wK) => this.timestamps[KK] - this.timestamps[wK]));
        let iK = 0,
          pK = null,
          aK = 0;
        for (const XK of wK) {
          const KK = this.timestamps[XK],
            wK = this.active[XK],
            VK = !pK || wK && !pK.isActive || pK.isActive && aK + 5e3 < KK;
          var AK;
          if (aK = wK ? KK : aK, VK) null !== (AK = pK) && void 0 !== AK && AK.isActive && (iK += Math.max(1, pK.end - pK.start)), pK = {
            start: KK,
            end: KK,
            isActive: wK
          };
          else pK.end = KK
        }
        return null !== (KK = pK) && void 0 !== KK && KK.isActive && (iK += Math.max(1, pK.end - pK.start)), Math.floor(iK)
      }
    }
    const PK = QK.f / 3;
    class uK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = KK, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new cK, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(KK) {
        const wK = KK.events.filter(tK),
          iK = wK.map((wK => JSON.stringify([KK.windowId, wK]) + "\n"));
        if (0 === iK.length) return [];
        const pK = [],
          aK = iK.reduce(((KK, wK) => KK + wK.length), 0);
        !this.isEmpty && this.chars + aK > this.chunkChars && pK.push(this.finish());
        let AK = !1;
        return wK.forEach(((KK, wK) => {
          const aK = iK[wK];
          !this.isEmpty && this.chars + aK.length > this.chunkChars && (pK.push(this.finish()), AK = !1), AK || (this.counter.addMessage(), AK = !0), this.counter.addEvent(KK), this.lines.push(aK), this.chars += aK.length, this.startMs = Math.min(this.startMs, KK.timestamp), this.endMs = Math.max(this.endMs, KK.timestamp), this.holdsSnapshot ||= KK.type === XK.d.FullSnapshot || KK.type === XK.d.Meta
        })), pK.filter((KK => null !== KK))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: KK,
          endMs: wK,
          counter: iK,
          holdsSnapshot: pK,
          chunkIndex: aK,
          tailedChars: AK
        } = this, XK = {
          text: this.lines.join(""),
          startMs: KK,
          endMs: wK,
          counter: iK,
          holdsSnapshot: pK,
          chunkIndex: aK,
          tailedChars: AK
        };
        return this.reset(), XK
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > PK) return null;
        const KK = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, KK
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new cK, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function YK(KK) {
      let {
        text: wK
      } = KK;
      return wK.length <= PK
    }

    function qK(KK) {
      const {
        text: wK,
        startMs: iK,
        endMs: pK,
        counter: aK,
        chunkIndex: AK,
        tailedChars: XK
      } = KK;
      return XK !== wK.length && YK(KK) ? {
        chunkIndex: AK,
        fromChar: XK,
        text: wK.slice(XK),
        startMs: iK,
        endMs: pK,
        summary: aK.finish(0)
      } : null
    }

    function gK(KK, wK) {
      let {
        startMs: iK,
        endMs: pK,
        counter: aK,
        holdsSnapshot: AK
      } = KK, {
        bytes: XK,
        inflatedBytes: VK
      } = wK;
      return XK.byteLength > QK.b || VK > QK.f ? (console.warn(`Session replay: dropped a ${VK}-byte page recording chunk, over the size limits`), null) : {
        bytes: XK,
        startMs: iK,
        endMs: pK,
        summary: aK.finish(VK),
        holdsSnapshot: AK
      }
    }
    var IK = iK(43183);
    class LK {
      constructor(KK, wK, iK, pK, aK) {
        this.uploader = KK, this.timing = wK, this.journal = iK, this.packer = pK, this.exit = aK, this.writer = new uK, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(KK) {
        this.pack(this.writer.add(KK)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const wK = this.journal;
        null === wK || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const KK = this.writer.takeTail();
          null !== KK && wK.domTail(KK)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const KK = this.writer.finish();
        this.pack(null === KK ? [] : [KK])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const KK = this.packing[this.packing.length - 1];
        return void 0 !== KK ? new Promise((wK => {
          const iK = KK.onQueued;
          KK.onQueued = () => {
            null === iK || void 0 === iK || iK(), wK()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(KK) {
        const wK = KK.filter((KK => {
            const wK = function(KK) {
              let {
                text: wK
              } = KK;
              return wK.length <= QK.f || (console.warn(`Session replay: dropped a page recording chunk of ${wK.length} characters, over the size limits`), !1)
            }(KK);
            var iK;
            wK || (null === (iK = this.journal) || void 0 === iK || iK.domTailDropped(KK.chunkIndex));
            return wK
          })),
          iK = this.journalWorks() && wK.every((KK => YK(KK))) && this.packing.every((KK => KK.journalled));
        if (this.timing.packsNow(iK)) {
          for (const KK of wK) this.packing.push({
            text: KK,
            packed: null,
            journalled: this.tailHolds(KK)
          });
          for (const KK of [...this.packing]) this.packHere(KK);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const pK of wK) {
          const KK = null === this.journal ? null : qK(pK);
          null !== KK && this.journal.domTail(KK);
          const wK = {
            text: pK,
            packed: null,
            journalled: this.tailHolds(pK)
          };
          this.packing.push(wK), this.packer.pack(pK.text).then((KK => {
            wK.packed = KK, this.queuePacked()
          }), (() => {
            this.packHere(wK), this.queuePacked()
          }))
        }
      }
      packHere(KK) {
        const wK = this.packing.indexOf(KK);
        if (!(wK < 0)) try {
          KK.packed ??= (0, IK.b)(KK.text.text)
        } catch (aK) {
          var iK, pK;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", aK), this.packing.splice(wK, 1), null === (iK = this.journal) || void 0 === iK || iK.domTailDropped(KK.text.chunkIndex), null === (pK = KK.onQueued) || void 0 === pK || pK.call(KK)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(KK) {
        return this.journalWorks() && YK(KK)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: KK,
            packed: wK,
            onQueued: iK
          } = this.packing.shift();
          this.enqueue(KK.chunkIndex, gK(KK, wK)), null === iK || void 0 === iK || iK()
        }
      }
      enqueue(KK, wK) {
        var iK, pK;
        if (null === wK) return void(null === (pK = this.journal) || void 0 === pK || pK.domTailDropped(KK));
        const {
          startMs: aK,
          endMs: AK,
          summary: XK,
          holdsSnapshot: VK
        } = wK, rK = wK.bytes.buffer, QK = {
          startMs: aK,
          endMs: AK,
          byteLength: rK.byteLength,
          summary: XK
        }, WK = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: rK,
          meta: {
            type: "dom",
            chunk: QK
          },
          dropLast: VK
        };
        if (null !== (iK = this.exit) && void 0 !== iK && iK.takes(rK.byteLength)) return void this.exit.send(WK, KK);
        const UK = this.uploader.enqueue(WK);
        var vK, sK;
        null === UK ? null === (vK = this.journal) || void 0 === vK || vK.domTailDropped(KK) : null === (sK = this.journal) || void 0 === sK || sK.domQueued(UK, rK, QK, KK)
      }
    }
    var HK = iK(43201),
      hK = iK(43219),
      NK = iK(6843),
      bK = iK(43205),
      CK = iK(10454),
      DK = iK(43212),
      JK = iK(43229),
      MK = iK(43234),
      OK = iK(43242);

    function dK() {
      return (0, DK.c)().manifestUrl
    }
    const fK = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class eK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = wK, this.sendEnabled = iK, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...fK,
          ...pK
        };
        const aK = Math.round((0, bK.e)());
        this.manifest = {
          recordingId: KK,
          startedAtMs: aK,
          endedAtMs: aK,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(KK, wK, iK) {
        const pK = {
            sequence: KK,
            ...wK,
            startMs: Math.round(wK.startMs),
            endMs: Math.round(wK.endMs),
            ...null === iK ? {} : {
              parts: iK
            }
          },
          aK = this.manifest.videoSegments.findIndex((wK => wK.sequence === KK)); - 1 === aK ? this.manifest.videoSegments.push(pK) : this.manifest.videoSegments[aK] = pK, this.sendSoon()
      }
      setStill(KK, wK) {
        var iK, pK;
        KK > (null !== (iK = null === (pK = this.manifest.still) || void 0 === pK ? void 0 : pK.atMs) && void 0 !== iK ? iK : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(KK),
          sequence: wK
        }, this.sendSoon())
      }
      addTelemetrySegment(KK, wK, iK) {
        this.manifest.telemetrySegments.push({
          sequence: KK,
          startMs: Math.round(wK),
          endMs: Math.round(iK)
        }), this.sendSoon()
      }
      addDomSegment(KK) {
        this.pendingDom.add(KK), this.sendSoon(2e3)
      }
      addCreatorGrant(KK, wK) {
        this.creatorGrants.set(KK, wK)
      }
      gameJoined(KK) {
        this.gameLeft(), this.manifest.games.push({
          ...KK,
          joinedAtMs: Math.round((0, bK.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(KK) {
        const wK = this.manifest.games.at(-1);
        return !(!wK || (null === KK ? null !== wK.leftAtMs : wK.gameNameWithVariation !== KK)) && (wK.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(KK) {
        const wK = this.manifest.games.at(-1);
        wK && null === wK.leftAtMs && (wK[KK] = !0)
      }
      updateCurrentStay(KK) {
        var wK, iK, pK;
        const aK = this.manifest.games.at(-1);
        if (!aK || null !== aK.leftAtMs) return !1;
        const AK = (0, CK.n)(aK.furthestStep, KK.furthestStep),
          XK = Math.max(null !== (wK = aK.unboundKeyPresses) && void 0 !== wK ? wK : 0, null !== (iK = KK.unboundKeyPresses) && void 0 !== iK ? iK : 0);
        return (AK !== aK.furthestStep || XK !== (null !== (pK = aK.unboundKeyPresses) && void 0 !== pK ? pK : 0)) && (void 0 !== AK && (aK.furthestStep = AK), XK > 0 && (aK.unboundKeyPresses = XK), !0)
      }
      gameLeft() {
        const KK = this.manifest.games.at(-1);
        KK && null === KK.leftAtMs && (KK.leftAtMs = Math.round((0, bK.e)()))
      }
      sendSoon() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(KK, (() => []))
      }
      sendShortly(KK) {
        this.schedule(1e3, KK)
      }
      send() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var wK;
        if (this.sending) return void(this.queuedSend = oK(null !== (wK = this.queuedSend) && void 0 !== wK ? wK : [], KK));
        const iK = this.prepareSend(KK);
        null !== iK && (this.sending = !0, this.postInTurn(iK).then((KK => {
          this.sending = !1, this.retries = "retryLater" === KK ? this.retries + 1 : 0;
          const wK = this.queuedSend;
          null !== wK ? (this.queuedSend = null, this.send(wK)) : "retryLater" === KK && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: iK
          }
          of null !== (wK = this.prepareSend(KK)) && void 0 !== wK ? wK : []) {
          var wK;
          JK.e.sendBeacon(dK(), JSON.stringify(iK)) || (0, MK.b)(dK(), iK)
        }
      }
      async postInTurn(KK) {
        for (const {
            request: wK,
            items: iK
          }
          of KK) {
          const KK = await (0, MK.b)(dK(), wK);
          if ("retryLater" === KK) return KK;
          for (const wK of iK) wK.ack("uploaded" === KK);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(KK, wK) {
        const iK = Date.now() + KK;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= iK) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const pK = setTimeout((() => {
          this.send(wK())
        }), KK);
        this.sendTimer = {
          timer: pK,
          dueMs: iK
        }
      }
      prepareSend(KK) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, bK.e)());
        const wK = this.pendingItems(KK);
        return this.options.onSend({
          ...this.manifest,
          games: wK.flatMap((KK => "games" === KK.list ? [KK.value] : []))
        }), (0, OK.c)(this.requestBase(this.manifest.endedAtMs), wK)
      }
      requestBase(KK) {
        const {
          recordingId: wK,
          startedAtMs: iK,
          still: pK
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: wK,
            startedAtMs: iK,
            endedAtMs: KK,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === pK ? {} : {
              still: pK
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(KK) {
        const wK = [];
        for (const pK of this.creatorGrants.values()) this.ackedGrants.has(pK) || wK.push({
          list: "creatorGrants",
          value: pK,
          ack: () => {
            this.ackedGrants.add(pK)
          }
        });
        for (const pK of this.manifest.games) {
          const KK = JSON.stringify(pK);
          this.ackedGames.get(pK) !== KK && wK.push({
            list: "games",
            value: {
              ...pK
            },
            ack: () => {
              this.ackedGames.set(pK, KK)
            }
          })
        }
        for (const pK of this.manifest.videoSegments) this.ackedVideo.get(pK.sequence) !== pK && wK.push({
          list: "videoSegments",
          value: pK,
          ack: KK => {
            this.ackedVideo.set(pK.sequence, pK), KK && this.options.onListed({
              list: "videoSegments",
              value: pK
            })
          }
        });
        const iK = new Set;
        for (const pK of this.manifest.telemetrySegments) iK.add(pK.sequence), this.ackedTelemetry.has(pK) || wK.push({
          list: "telemetrySegments",
          value: pK,
          ack: KK => {
            this.ackedTelemetry.add(pK), KK && this.options.onListed({
              list: "telemetrySegments",
              value: pK
            })
          }
        });
        for (const pK of this.pendingDom) wK.push({
          list: "domSegments",
          value: pK,
          ack: KK => {
            this.pendingDom.delete(pK), KK && this.options.onListed({
              list: "domSegments",
              value: pK
            })
          }
        });
        for (const pK of oK([], KK)) iK.has(pK.sequence) || wK.push({
          list: "telemetrySegments",
          value: pK,
          ack: () => {}
        });
        return wK
      }
    }

    function oK(KK, wK) {
      const iK = [...KK];
      for (const pK of wK) iK.some((KK => KK.sequence === pK.sequence)) || iK.push({
        sequence: pK.sequence,
        startMs: Math.round(pK.startMs),
        endMs: Math.round(pK.endMs)
      });
      return iK
    }
    class FK {
      constructor(KK, wK, iK, pK) {
        this.manifest = KK, this.uploader = wK, this.journal = iK, this.leaving = pK
      }
      takes(KK) {
        return this.leaving() && KK <= hK.d
      }
      send(KK, wK) {
        var iK;
        const pK = this.uploader.takeSequence("dom"),
          {
            chunk: aK
          } = KK.meta;
        null === (iK = this.journal) || void 0 === iK || iK.domQueued(pK, KK.bytes, aK, wK);
        const AK = this.manifest.requestBase(Math.max(Math.round((0, bK.e)()), aK.endMs)),
          XK = {
            ...AK,
            manifest: {
              ...AK.manifest,
              domSegments: [{
                sequence: pK,
                ...aK
              }]
            },
            domChunks: [(0, NK.j)(new Uint8Array(KK.bytes))]
          };
        (0, MK.b)(dK(), XK).then((wK => {
          var iK;
          "uploaded" === wK ? null === (iK = this.journal) || void 0 === iK || iK.domSettled(pK) : this.uploader.enqueue({
            ...KK,
            sequence: pK
          })
        }))
      }
    }
    var ZK = iK(6481),
      xK = iK(96),
      yK = iK(102),
      zK = iK(36),
      SK = iK(7973);
    const mK = {
      logStats: !1
    };

    function TK(KK) {
      const wK = zK.f.getItem(KK);
      return "number" === typeof wK && Number.isFinite(wK) ? wK : null
    }

    function GK(KK, wK, iK, pK) {
      const aK = zK.f.getItem(KK);
      return aK === wK ? [(0, xK.getOperatingSystem)()] : aK === iK ? [] : pK
    }

    function EK(KK) {
      const wK = zK.f.getItem("replayGrab");
      return "stream" === wK ? [(0, ZK.e)()] : "videoFrame" === wK || "bitmap" === wK ? [] : KK
    }
    var kK = iK(39769),
      lK = iK(1517),
      nK = iK(43251),
      BK = iK(43253);

    function Kw(KK) {
      return `replayJoiner/${KK}`
    }
    class ww {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JK.e;
        this.baseUrl = KK, this.keepalive = wK
      }
      postPart(KK, wK) {
        const iK = (0, nK.e)(KK, wK),
          pK = kK.p + (0, kK.t)(iK.size);
        return this.post(kK.h, iK, iK.size, pK, KK.sequence)
      }
      finish(KK) {
        const wK = JSON.stringify(KK);
        return this.post(kK.d, wK, (0, JK.h)(wK), 2 * kK.p, KK.sequence)
      }
      release(KK) {
        return !this.keepalive.isInFlight(Kw(KK.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${kK.m}`, JSON.stringify(KK))
      }
      async post(KK, wK, iK, pK, aK) {
        const AK = `${this.baseUrl}${KK}`,
          XK = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: wK,
            signal: (0, lK.v)(pK)
          },
          VK = iK <= JK.c ? await this.keepalive.fetch(AK, XK, iK, Kw(aK)) : await fetch(AK, XK);
        if (!VK.ok) throw new BK.c(`Part joiner ${KK} failed with ${VK.status}`, VK.status);
        return await VK.json()
      }
    }

    function iw(KK) {
      return {
        releaseUrl: `${KK.url}${kK.m}`,
        token: KK.token,
        relay: {
          url: `${KK.url}${kK.i}`,
          maxBytes: kK.f
        }
      }
    }
    var pw = iK(7981);

    function aw(KK) {
      return {
        ...KK,
        videoSegments: [],
        telemetrySegments: [],
        games: KK.games.map((KK => ({
          ...KK
        })))
      }
    }
    class Aw {
      constructor(KK, wK, iK, pK) {
        var aK;
        this.journal = KK, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: wK.recordingId,
          uploadToken: wK.uploadToken,
          expiresAtMs: wK.expiresAtMs,
          nextVideoSequence: 0,
          manifest: aw(iK),
          endpoints: pK,
          lateUploadUntilMs: wK.expiresAtMs + hK.h,
          ...void 0 === wK.partJoiner ? {} : {
            partJoiner: iw(wK.partJoiner)
          }
        }, null === (aK = navigator.locks) || void 0 === aK || aK.request((0, pw.p)(wK.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(KK) {
        this.record.manifest = aw(KK), this.putRecording()
      }
      videoQueued(KK, wK) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, wK + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), KK, wK)
      }
      videoPartLanded(KK, wK, iK) {
        this.landedVideo.set(KK, {
          segmentId: KK,
          ...wK
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: KK,
          ...wK
        }, iK)
      }
      telemetryQueued(KK, wK, iK, pK) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: KK,
          startMs: iK,
          endMs: pK,
          bytes: wK
        })
      }
      videoUploaded(KK) {
        this.journal.removeVideoChunks(this.record.recordingId, KK)
      }
      videoSettled(KK) {
        this.landedVideo.delete(KK), this.journal.removeVideo(this.record.recordingId, KK)
      }
      telemetryLanded(KK, wK, iK, pK) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: KK,
          startMs: iK,
          endMs: pK,
          bytes: wK,
          landed: !0
        })
      }
      telemetrySettled(KK) {
        this.journal.removeTelemetry(this.record.recordingId, KK)
      }
      domQueued(KK, wK, iK, pK) {
        var aK;
        this.record.nextDomSequence = Math.max(null !== (aK = this.record.nextDomSequence) && void 0 !== aK ? aK : 0, KK + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: KK,
          chunk: iK,
          bytes: wK
        }, pK)
      }
      domTail(KK) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...KK
        })
      }
      domTailDropped(KK) {
        this.journal.removeDomTail(this.record.recordingId, KK)
      }
      domLanded(KK, wK) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: KK,
          chunk: wK,
          bytes: null
        })
      }
      domSettled(KK) {
        this.journal.removeDom(this.record.recordingId, KK)
      }
      timelineQueued(KK) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: KK.uuid,
          event: KK
        })
      }
      timelineSettled(KK) {
        this.journal.removeTimeline(this.record.recordingId, KK)
      }
      setMarker() {
        zK.f.setItem(pw.j, !0)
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
    class Xw {
      constructor(KK) {
        this.deps = KK, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(KK) {
        document.addEventListener("visibilitychange", (() => {
          const KK = document.hidden;
          this.deps.writeEvent(KK ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: KK
          }), KK ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: KK
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: KK
        }), window.addEventListener("pagehide", (KK => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), KK.persisted || this.deps.releaseJoined()
        }), {
          signal: KK
        })
      }
      flushTelemetryOnExit() {
        const KK = performance.now();
        KK - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = KK)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((KK => {
          let {
            sequence: wK,
            meta: iK
          } = KK;
          return "telemetry" === iK.type ? [{
            sequence: wK,
            startMs: iK.startMs,
            endMs: iK.endMs
          }] : []
        }))
      }
    }
    var Vw = iK(42011),
      rw = iK.n(Vw);

    function Qw() {
      return rw()('/*! For license information please see sessionReplayVideo.worker.0699f3aa.worker.js.LICENSE.txt */\n(()=>{var KK={7:()=>{}},wK={};function iK(pK){var aK=wK[pK];if(void 0!==aK)return aK.exports;var AK=wK[pK]={exports:{}};return KK[pK](AK,AK.exports,iK),AK.exports}(()=>{var KK,wK=Object.getPrototypeOf?KK=>Object.getPrototypeOf(KK):KK=>KK.__proto__;iK.t=function(pK,aK){if(1&aK&&(pK=this(pK)),8&aK)return pK;if("object"===typeof pK&&pK){if(4&aK&&pK.__esModule)return pK;if(16&aK&&"function"===typeof pK.then)return pK}var AK=Object.create(null);iK.r(AK);var XK={};KK=KK||[null,wK({}),wK([]),wK(wK)];for(var VK=2&aK&&pK;"object"==typeof VK&&!~KK.indexOf(VK);VK=wK(VK))Object.getOwnPropertyNames(VK).forEach((KK=>XK[KK]=()=>pK[KK]));return XK.default=()=>pK,iK.d(AK,XK),AK}})(),iK.d=(KK,wK)=>{for(var pK in wK)iK.o(wK,pK)&&!iK.o(KK,pK)&&Object.defineProperty(KK,pK,{enumerable:!0,get:wK[pK]})},iK.o=(KK,wK)=>Object.prototype.hasOwnProperty.call(KK,wK),iK.r=KK=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(KK,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(KK,"__esModule",{value:!0})};let pK=Date.now()-performance.now();function aK(){const KK=performance.now(),wK=Date.now();return Math.abs(wK-(KK+pK))>20&&(pK=wK-KK),KK+pK}class AK{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(KK){const wK=aK()-KK;(wK<this.offsetMs||wK-this.offsetMs>1e3)&&(this.offsetMs=wK)}recordingMs(KK){return KK/1e3+this.offsetMs}}const XK=[66,88,70,80];function VK(KK){return 8+KK}function rK(KK){const wK=new Uint8Array(function(KK){return KK.reduce(((KK,wK)=>KK+VK(wK.bytes.byteLength)),9)}(KK)),iK=new DataView(wK.buffer);wK.set(XK,0),iK.setUint8(4,1),iK.setUint32(5,KK.length,!0);let pK=9,aK=9+8*KK.length;for(const AK of KK)iK.setUint32(pK,Math.max(0,Math.round(AK.offsetMs)),!0),iK.setUint32(pK+4,AK.bytes.byteLength,!0),wK.set(new Uint8Array(AK.bytes),aK),pK+=8,aK+=AK.bytes.byteLength;return wK.buffer}const QK=[...[.7,.6,.5,.42,.35].map((KK=>({width:640,quality:KK}))),{width:480,quality:.35},{width:360,quality:.35}],WK=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function UK(){return new vK(QK,28e3)}class vK{constructor(KK,wK){this.steps=KK,this.targetBytes=wK,this.index=0}get step(){return this.steps[this.index]}record(KK){KK>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):KK<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class sK{constructor(KK){this.post=KK,this.full=UK(),this.small=new vK(WK,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(KK,wK){if(this.due(KK.timestamp))try{this.start(jK(KK,KK.displayWidth,KK.displayHeight,this.full.step.width),null,wK)}catch(iK){this.fail(iK)}}offerEncoded(KK,wK,iK,pK){if(this.due(iK))try{this.start(KK,wK.slice(0),pK)}catch(aK){this.fail(aK)}}due(KK){return!(this.failed||this.encoding||KK-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=KK,!0)}start(KK,wK,iK){const pK=jK(KK,KK.width,KK.height,this.small.step.width);this.encoding=!0,this.encode(KK,wK,pK,iK).finally((()=>{this.encoding=!1}))}async encode(KK,wK,iK,pK){try{const[aK,AK]=await Promise.all([null!==wK&&void 0!==wK?wK:this.encodeFull(KK),iK.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(AK.size);const XK=AK.size<=8192?await AK.arrayBuffer():null;this.post({type:"still",bytes:aK,small:XK,atMs:pK},null===XK?[aK]:[aK,XK])}catch(aK){this.fail(aK)}}async encodeFull(KK){const wK=await KK.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(wK.size),wK.arrayBuffer()}fail(KK){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",KK)}}function jK(KK,wK,iK,pK){const aK=Math.min(pK,wK),AK=Math.max(1,Math.round(iK*aK/wK)),XK=new OffscreenCanvas(aK,AK),VK=XK.getContext("2d");if(null===VK)throw new Error("no 2D context");return VK.drawImage(KK,0,0,aK,AK),XK}class tK{constructor(KK,wK){this.plan=KK,this.post=wK,this.ladder=UK(),this.clock=new AK,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new sK(wK)}handleFrame(KK,wK,iK){if(this.clock.noteArrival(wK/1e3),this.stopped||this.encoding||this.hidden)return void KK.close();const pK=this.clock.recordingMs(wK),aK=this.pack,AK=null===aK||this.endsPack(aK,pK)?this.ladder.step.width:aK.maxWidth;let XK;try{if(XK=jK(KK,KK.width,KK.height,AK),function(KK){const wK=jK(KK,KK.width,KK.height,16),iK=wK.getContext("2d");if(null===iK)return!1;const{data:pK}=iK.getImageData(0,0,wK.width,wK.height);for(let aK=0;aK<pK.length;aK+=4)if(0!==pK[aK]||0!==pK[aK+1]||0!==pK[aK+2])return!1;return!0}(XK))return void(null!==aK&&this.endsPack(aK,pK)&&this.flush())}catch(VK){return void this.fail(VK)}finally{KK.close()}this.encoding=!0,this.encode(XK,{atMs:pK,timestampUs:wK,maxWidth:AK,generation:this.generation},iK).finally((()=>{this.encoding=!1}))}setHidden(KK){this.hidden=KK,KK&&this.flush()}flush(){this.generation++;const KK=this.pack;if(this.pack=null,null===KK||0===KK.frames.length)return;const wK=this.nextJournalId++,iK=rK(KK.frames);this.post({type:"videoSegmentOpened",journalId:wK}),this.post({type:"videoPart",journalId:wK,index:0,bytes:iK,meta:{startMs:KK.startMs,endMs:KK.lastMs+KK.frameMs,width:KK.width,height:KK.height,codec:"jpeg"},completeUntilUs:KK.lastUs,completeUntilIndex:null},[iK]),this.post({type:"videoSegmentClosed",journalId:wK,parts:1})}endsPack(KK,wK){return wK-KK.startMs>=this.plan.segmentDurationMs||KK.frames.length>=this.plan.maxFrames}async encode(KK,wK,iK){try{const pK=await KK.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});wK.maxWidth===this.ladder.step.width&&this.ladder.record(pK.size);const aK=await pK.arrayBuffer();if(this.stopped)return;null===iK||this.hidden||wK.generation!==this.generation?null===iK&&null!==this.pack&&this.endsPack(this.pack,wK.atMs)&&this.flush():this.add(aK,wK,iK,KK),this.still.offerEncoded(KK,aK,wK.timestampUs,wK.atMs)}catch(pK){this.fail(pK)}}add(KK,wK,iK,pK){var aK;let{atMs:AK,timestampUs:XK,maxWidth:rK}=wK;const QK=VK(KK.byteLength),WK=this.pack;if(null!==WK&&(WK.width!==pK.width||WK.height!==pK.height||this.endsPack(WK,AK)||WK.bytes+QK>this.plan.maxBytes)&&this.flush(),9+QK>this.plan.maxBytes)return;const UK=null!==(aK=this.pack)&&void 0!==aK?aK:{startMs:AK,lastMs:AK,lastUs:XK,frameMs:0,maxWidth:rK,width:pK.width,height:pK.height,bytes:9,frames:[]};UK.frames.push({offsetMs:AK-UK.startMs,bytes:KK}),UK.bytes+=QK,UK.lastMs=AK,UK.lastUs=XK,UK.frameMs=1e3/iK,this.pack=UK}fail(KK){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${KK instanceof Error?KK.message:String(KK)}`}))}}const RK="bloxdSessionReplayTails";const cK=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function PK(KK){return new Promise(((wK,iK)=>{KK.onsuccess=()=>{wK(KK.result)},KK.onerror=()=>{iK(KK.error)}}))}function uK(KK){return new Promise(((wK,iK)=>{KK.oncomplete=()=>{wK()},KK.onerror=()=>{iK(KK.error)},KK.onabort=()=>{var wK;iK(null!==(wK=KK.error)&&void 0!==wK?wK:new Error("IndexedDB transaction aborted"))}}))}function YK(KK){return IDBKeyRange.bound([KK],[KK,[]])}function qK(KK,wK){return IDBKeyRange.bound([KK,wK],[KK,wK,[]])}class gK{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(KK){this.write(["recordings"],(wK=>{wK.objectStore("recordings").put(KK)}))}putVideoSequence(KK,wK,iK){this.write(["recordings","videoSequences"],(pK=>{pK.objectStore("recordings").put(KK),pK.objectStore("videoSequences").put({recordingId:KK.recordingId,segmentId:wK,sequence:iK})}))}appendVideo(KK,wK){this.write(["videoHeaders","videoChunks"],(iK=>{iK.objectStore("videoHeaders").put(KK);const pK=iK.objectStore("videoChunks");for(const KK of wK)pK.put(KK)}))}putVideoProgress(KK,wK){this.write(["videoProgress","videoChunks"],(iK=>{if(iK.objectStore("videoProgress").put(KK),wK>0){const{recordingId:pK,segmentId:aK}=KK;iK.objectStore("videoChunks").delete(IDBKeyRange.bound([pK,aK,0],[pK,aK,wK],!1,!0))}}))}removeVideoChunks(KK,wK){this.write(["videoChunks"],(iK=>{iK.objectStore("videoChunks").delete(qK(KK,wK))}))}removeVideo(KK,wK){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(iK=>{iK.objectStore("videoHeaders").delete([KK,wK]),iK.objectStore("videoChunks").delete(qK(KK,wK)),iK.objectStore("videoSequences").delete([KK,wK]),iK.objectStore("videoProgress").delete([KK,wK])}))}putTelemetry(KK){this.write(["telemetry"],(wK=>{wK.objectStore("telemetry").put(KK)}))}removeTelemetry(KK,wK){this.write(["telemetry"],(iK=>{iK.objectStore("telemetry").delete([KK,wK])}))}putDom(KK){this.write(["dom"],(wK=>{wK.objectStore("dom").put(KK)}))}queueDom(KK,wK,iK){this.write(["recordings","dom","domTail"],(pK=>{pK.objectStore("recordings").put(KK),pK.objectStore("dom").put(wK),pK.objectStore("domTail").delete(qK(wK.recordingId,iK))}),(pK=>{console.warn(`Session replay couldn\'t journal page recording chunk ${wK.sequence}; a closing tab may lose it.`,pK),this.write(["recordings","domTail"],(pK=>{pK.objectStore("recordings").put(KK),pK.objectStore("domTail").delete(qK(wK.recordingId,iK))}))}))}putDomTail(KK){this.tailRecordings.add(KK.recordingId),this.write(["domTail"],(wK=>{wK.objectStore("domTail").put(KK)}))}removeDomTail(KK,wK){this.write(["domTail"],(iK=>{iK.objectStore("domTail").delete(qK(KK,wK))}))}removeDom(KK,wK){this.write(["dom"],(iK=>{iK.objectStore("dom").delete([KK,wK])}))}putTimeline(KK){this.write(["timeline"],(wK=>{wK.objectStore("timeline").put(KK)}))}removeTimeline(KK,wK){0!==wK.length&&this.write(["timeline"],(iK=>{const pK=iK.objectStore("timeline");for(const aK of wK)pK.delete([KK,aK])}))}async listRecordings(){const KK=await this.open();return await PK(KK.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(KK){const wK=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),iK=YK(KK.recordingId),pK=KK=>PK(wK.objectStore(KK).getAll(iK)),[aK,AK,XK,VK,rK,QK,WK,UK]=await Promise.all([pK("videoHeaders"),pK("videoChunks"),pK("videoSequences"),pK("videoProgress"),pK("telemetry"),pK("dom"),pK("domTail"),pK("timeline")]);return{recording:KK,telemetry:rK,dom:QK,domTails:WK,timeline:UK,video:aK.map((KK=>{var wK,iK,pK;return{header:KK,sequence:null!==(wK=null===(iK=XK.find((wK=>wK.segmentId===KK.segmentId)))||void 0===iK?void 0:iK.sequence)&&void 0!==wK?wK:null,progress:null!==(pK=VK.find((wK=>wK.segmentId===KK.segmentId)))&&void 0!==pK?pK:null,chunks:AK.filter((wK=>wK.segmentId===KK.segmentId))}}))}}async deleteRecording(KK){const wK=(await this.open()).transaction([...cK],"readwrite");wK.objectStore("recordings").delete(KK);for(const iK of cK.slice(1))wK.objectStore(iK).delete(YK(KK));await uK(wK)}async forgetSent(KK,wK){const iK=(await this.open()).transaction([...cK],"readwrite"),{recordingId:pK}=KK;iK.objectStore("recordings").put(KK);for(const aK of wK.videoSegmentIds)iK.objectStore("videoHeaders").delete([pK,aK]),iK.objectStore("videoChunks").delete(qK(pK,aK)),iK.objectStore("videoSequences").delete([pK,aK]),iK.objectStore("videoProgress").delete([pK,aK]);for(const aK of wK.telemetrySequences)iK.objectStore("telemetry").delete([pK,aK]);for(const aK of wK.domSequences)iK.objectStore("dom").delete([pK,aK]);for(const aK of wK.domTailChunks)iK.objectStore("domTail").delete(qK(pK,aK));for(const aK of wK.timelineUuids)iK.objectStore("timeline").delete([pK,aK]);await uK(iK)}write(KK,wK){let iK=arguments.length>2&&void 0!==arguments[2]?arguments[2]:KK=>{this.fail(KK)};if(this.failed)return;const pK=pK=>{try{var aK;const AK=pK.transaction(KK,"readwrite");wK(AK),null===(aK=AK.commit)||void 0===aK||aK.call(AK),uK(AK).catch(iK)}catch(AK){iK(AK)}};null===this.db?this.open().then(pK,(KK=>{this.fail(KK)})):pK(this.db)}fail(KK){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",KK),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const KK=KK=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",KK)};try{const wK=this.db.transaction(["domTail"],"readwrite");for(const KK of this.tailRecordings)wK.objectStore("domTail").delete(YK(KK));uK(wK).catch(KK)}catch(wK){KK(wK)}}open(){return this.opening??=new Promise(((KK,wK)=>{const iK=indexedDB.open(RK,5);iK.onupgradeneeded=KK=>{const wK=iK.result;KK.oldVersion<1&&(wK.createObjectStore("recordings",{keyPath:"recordingId"}),wK.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),wK.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),wK.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),wK.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),KK.oldVersion<2&&wK.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),KK.oldVersion<3&&wK.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),KK.oldVersion<4&&wK.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),wK.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let pK=!1;iK.onblocked=()=>{pK=!0,wK(new Error("An older tab holds the upload journal at an earlier version"))},iK.onsuccess=()=>{pK?iK.result.close():(this.db=iK.result,this.db.onversionchange=()=>{var KK;this.dropTails(),null===(KK=this.db)||void 0===KK||KK.close(),this.db=null,this.opening=null},KK(iK.result))},iK.onerror=()=>{wK(iK.error)}})),this.opening}}const IK=.56,LK=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:IK},{fpsScale:.5,areaScale:IK},{fpsScale:1/3,areaScale:IK},{fpsScale:1/6,areaScale:IK},{fpsScale:0,areaScale:IK}];function HK(KK,wK){const{maxFps:iK,maxMacroblocks:pK}=KK;return{maxFps:Math.max(Math.min(2,iK),Math.round(iK*wK.fpsScale)),maxMacroblocks:Math.max(Math.min(510,pK),Math.floor(pK*wK.areaScale))}}class hK{constructor(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:LK.length-1;this.lowestLevel=KK,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return LK[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(KK){this.firstSampleMs??=KK.nowMs;const wK=null!==KK.pingMs&&KK.pingMs>300,iK=KK.nowMs-this.firstSampleMs>=3e4;iK&&(null!==KK.gameFps&&KK.gameFps<24||wK)?this.gameStrugglingSinceMs??=KK.nowMs:this.gameStrugglingSinceMs=null,iK&&KK.encoderBackpressureDrops>0?this.backpressureSinceMs??=KK.nowMs:this.backpressureSinceMs=null;const pK=null!==this.backpressureSinceMs&&KK.nowMs-this.backpressureSinceMs>=3e3,aK=pK||null!==this.gameStrugglingSinceMs&&KK.nowMs-this.gameStrugglingSinceMs>=1e4,AK=this.steppedDownForGameFps?45:24,XK=0===KK.encoderBackpressureDrops&&!wK&&(null===KK.gameFps||KK.gameFps>=AK);return aK?(this.healthySinceMs=null,this.level<this.lowestLevel&&KK.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=KK.nowMs,this.lastChangeReason=pK?"encoderBackpressure":wK?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):XK&&0!==this.level?(this.healthySinceMs??=KK.nowMs,KK.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=KK.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function NK(KK,wK){return KK.width===wK.width&&KK.height===wK.height}function bK(KK){return Math.max(2,2*Math.floor(KK/2))}function CK(KK){return Math.ceil(KK.width/16)*Math.ceil(KK.height/16)}function DK(KK,wK,iK){const pK=KK.bitrate*CK(wK)/KK.maxMacroblocks;return iK*Math.min(KK.bitrate,Math.max(KK.minBitrate,pK/iK))}class JK{constructor(KK){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/KK}setMaxFps(KK){const wK=1e3/KK;this.nextDueMs+=wK-this.intervalMs,this.intervalMs=wK}shouldKeep(KK){return!(KK<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=KK-this.nextDueMs>this.intervalMs?KK+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const MK=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],OK=["variable","constant"],dK=["realtime","quality"],fK=["quality","realtime"];class eK{constructor(){this.canvas=null,this.context=null}scale(KK,wK){if(KK.displayWidth===wK.width&&KK.displayHeight===wK.height)return KK;return this.contextFor(wK).drawImage(KK,0,0,wK.width,wK.height),new VideoFrame(this.canvas,{timestamp:KK.timestamp,alpha:"discard"})}contextFor(KK){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(KK.width,KK.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===KK.width&&this.canvas.height===KK.height||(this.canvas.width=KK.width,this.canvas.height=KK.height),this.context}}function oK(KK){if(!KK)throw new Error("Assertion failed.")}const FK=Math.PI/180,ZK=(Math.PI,[1,0,0,0,1,0,0,0,1]),xK=KK=>{const wK=KK*FK,iK=Math.round(Math.cos(wK)),pK=Math.round(Math.sin(wK));return[iK,pK,0,-pK,iK,0,0,0,1]},yK=(KK,wK)=>[1,0,0,0,1,0,KK,wK,1],zK=(KK,wK)=>{const iK=new Array(9);for(let pK=0;pK<3;pK++)for(let aK=0;aK<3;aK++)iK[3*pK+aK]=KK[3*pK]*wK[aK]+KK[3*pK+1]*wK[3+aK]+KK[3*pK+2]*wK[6+aK];return iK},SK=KK=>KK&&KK[KK.length-1],mK=KK=>KK>=0&&KK<2**32,TK=KK=>{let wK=0;for(;0===KK.readBits(1)&&wK<32;)wK++;if(wK>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<wK)-1+KK.readBits(wK)},GK=KK=>{const wK=TK(KK);return 0===(1&wK)?-(wK>>1):wK+1>>1},EK=KK=>KK.constructor===Uint8Array?KK:ArrayBuffer.isView(KK)?new Uint8Array(KK.buffer,KK.byteOffset,KK.byteLength):new Uint8Array(KK),kK=KK=>KK.constructor===DataView?KK:ArrayBuffer.isView(KK)?new DataView(KK.buffer,KK.byteOffset,KK.byteLength):new DataView(KK),lK="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const wK=new Uint8Array(3*KK.length);let iK=0;for(let pK=0;pK<KK.length;pK++){let aK=KK.charCodeAt(pK);if(aK<128)wK[iK++]=aK;else if(aK<2048)wK[iK++]=192|aK>>6,wK[iK++]=128|63&aK;else if(aK<55296||aK>57343)wK[iK++]=224|aK>>12,wK[iK++]=128|aK>>6&63,wK[iK++]=128|63&aK;else{const AK=pK+1<KK.length?KK.charCodeAt(pK+1):0;aK<56320&&AK>=56320&&AK<=57343?(aK=65536+(aK-55296<<10)+(AK-56320),pK++,wK[iK++]=240|aK>>18,wK[iK++]=128|aK>>12&63,wK[iK++]=128|aK>>6&63,wK[iK++]=128|63&aK):(wK[iK++]=239,wK[iK++]=191,wK[iK++]=189)}}return wK.slice(0,iK)}},nK=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new lK),BK={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Kw={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ww={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},iw=KK=>!KK||null==KK.primaries&&null==KK.transfer&&null==KK.matrix&&null==KK.fullRange,pw=KK=>KK instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&KK instanceof SharedArrayBuffer||ArrayBuffer.isView(KK);class aw{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let KK;const wK=new Promise((wK=>{let iK=!1;KK=()=>{iK||(wK(),this.pending--,iK=!0)}})),iK=this.currentPromise;return this.currentPromise=wK,this.pending++,await iK,KK}}const Aw=()=>{let KK,wK;return{promise:new Promise(((iK,pK)=>{KK=iK,wK=pK})),resolve:KK,reject:wK}},Xw=KK=>{throw new Error(`Unexpected value: ${KK}`)},Vw=(KK,wK,iK,pK)=>{iK>>>=0,iK&=16777215,pK?(KK.setUint8(wK,255&iK),KK.setUint8(wK+1,iK>>>8&255),KK.setUint8(wK+2,iK>>>16&255)):(KK.setUint8(wK,iK>>>16&255),KK.setUint8(wK+1,iK>>>8&255),KK.setUint8(wK+2,255&iK))},rw="und",Qw=KK=>{let wK=0;for(;0!==KK;)KK&=KK-1,wK++;return wK},Ww=/^[a-z]{3}$/,Uw=1e6*(1+Number.EPSILON);const vw=(async()=>{})().constructor,sw=KK=>KK instanceof vw||KK instanceof Promise||"function"===typeof KK?.then,jw=function*(KK){for(const wK in KK){const iK=KK[wK];void 0!==iK&&(yield{key:wK,value:iK})}},tw=KK=>"number"===typeof KK&&!Number.isNaN(KK),Rw=KK=>{oK(Number.isInteger(KK.num)),oK(Number.isInteger(KK.den)),oK(0!==KK.den);let wK=Math.abs(KK.num),iK=Math.abs(KK.den);for(;0!==iK;){const KK=wK%iK;wK=iK,iK=KK}const pK=wK||1;return{num:KK.num/pK,den:KK.den/pK}};new Map,new Map;const Pw=KK=>Array.isArray(KK)?KK:[KK];class uw{constructor(){this._listeners=new Map}on(KK,wK,iK){this._listeners.has(KK)||this._listeners.set(KK,new Set);const pK={fn:wK,once:iK?.once??!1};return this._listeners.get(KK).add(pK),()=>{this._listeners.get(KK)?.delete(pK)}}_emit(){for(var KK=arguments.length,wK=new Array(KK),iK=0;iK<KK;iK++)wK[iK]=arguments[iK];const[pK,aK]=wK,AK=this._listeners.get(pK);if(AK)for(const VK of AK){try{VK.fn(aK)}catch(XK){console.error(XK)}VK.once&&AK.delete(VK)}}}const Yw=KK=>null!==KK&&"object"===typeof KK&&Object.getPrototypeOf(KK)===Object.prototype&&Object.values(KK).every((KK=>"string"===typeof KK));class qw{constructor(KK,wK){if(this.data=KK,this.mimeType=wK,!(KK instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof wK)throw new TypeError("mimeType must be a string.")}}class gw{constructor(KK,wK,iK,pK){if(this.data=KK,this.mimeType=wK,this.name=iK,this.description=pK,!(KK instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==wK&&"string"!==typeof wK)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==iK&&"string"!==typeof iK)throw new TypeError("name, when provided, must be a string.");if(void 0!==pK&&"string"!==typeof pK)throw new TypeError("description, when provided, must be a string.")}}class Iw{constructor(KK){this.bytes=KK,this.pos=0}seekToByte(KK){this.pos=8*KK}readBit(){const KK=Math.floor(this.pos/8),wK=this.bytes[KK]??0,iK=7-(7&this.pos),pK=(wK&1<<iK)>>iK;return this.pos++,pK}readBits(KK){if(1===KK)return this.readBit();let wK=0;for(let iK=0;iK<KK;iK++)wK<<=1,wK|=this.readBit();return wK}writeBits(KK,wK){const iK=this.pos+KK;for(let pK=this.pos;pK<iK;pK++){const KK=Math.floor(pK/8);let aK=this.bytes[KK];const AK=7-(7&pK);aK&=~(1<<AK),aK|=(wK&1<<iK-pK-1)>>iK-pK-1<<AK,this.bytes[KK]=aK}this.pos=iK}copyBits(KK,wK){let iK=0;for(;iK<KK-7;iK+=8)this.writeBits(8,wK.readBits(8));const pK=KK-iK;pK>0&&this.writeBits(pK,wK.readBits(pK))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const KK=this.pos/8,wK=this.bytes[KK]??0;return this.pos+=8,wK}skipBits(KK){this.pos+=KK}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const KK=new Iw(this.bytes);return KK.pos=this.pos,KK}}const Lw=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Hw=[-1,1,2,3,4,5,6,8],hw=KK=>{const wK=5===KK.objectType||29===KK.objectType,iK=29===KK.objectType,pK=wK?KK.outputSampleRate/2:KK.outputSampleRate,aK=iK?1:KK.outputNumberOfChannels,AK=Hw.indexOf(aK);if(-1===AK)throw new TypeError(`Unsupported number of channels: ${KK.outputNumberOfChannels}`);let XK=16;KK.objectType>=32&&(XK+=6),15===Cw(pK)&&(XK+=24),wK&&(XK+=9,15===Cw(KK.outputSampleRate)&&(XK+=24));const VK=Math.ceil(XK/8),rK=new Uint8Array(VK),QK=new Iw(rK);return Nw(QK,KK.objectType),bw(QK,pK),QK.writeBits(4,AK),wK&&(bw(QK,KK.outputSampleRate),Nw(QK,2)),QK.writeBits(3,0),rK},Nw=(KK,wK)=>{wK<32?KK.writeBits(5,wK):(KK.writeBits(5,31),KK.writeBits(6,wK-32))},bw=(KK,wK)=>{const iK=Cw(wK);KK.writeBits(4,iK),15===iK&&KK.writeBits(24,wK)},Cw=KK=>{const wK=Lw.indexOf(KK);return-1===wK?15:wK};var Dw;!function(KK){KK[KK.Silent=0]="Silent",KK[KK.Errors=1]="Errors",KK[KK.Warnings=2]="Warnings",KK[KK.Info=3]="Info"}(Dw||(Dw={}));class Jw{constructor(){}static get level(){return Jw._level}static set level(KK){if(KK!==Dw.Silent&&KK!==Dw.Errors&&KK!==Dw.Warnings&&KK!==Dw.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Jw._level=KK}static get _emitter(){return Jw._emitterInstance??=new uw}static on(KK,wK,iK){return Jw._emitter.on(KK,wK,iK)}static _error(){for(var KK=arguments.length,wK=new Array(KK),iK=0;iK<KK;iK++)wK[iK]=arguments[iK];Jw._emitter._emit("error",wK),Jw._level>=Dw.Errors&&console.error(...wK)}static _warn(){for(var KK=arguments.length,wK=new Array(KK),iK=0;iK<KK;iK++)wK[iK]=arguments[iK];Jw._emitter._emit("warn",wK),Jw._level>=Dw.Warnings&&console.warn(...wK)}static _info(){for(var KK=arguments.length,wK=new Array(KK),iK=0;iK<KK;iK++)wK[iK]=arguments[iK];Jw._emitter._emit("info",wK),Jw._level>=Dw.Info&&console.info(...wK)}}Jw._level=Dw.Info,Jw._emitterInstance=null;const Mw=[48e3,44100,32e3],Ow=[24e3,22050,16e3],dw="Mediabunny v1.61.3";var fw,ew;!function(KK){KK[KK.NON_IDR_SLICE=1]="NON_IDR_SLICE",KK[KK.SLICE_DPA=2]="SLICE_DPA",KK[KK.SLICE_DPB=3]="SLICE_DPB",KK[KK.SLICE_DPC=4]="SLICE_DPC",KK[KK.IDR=5]="IDR",KK[KK.SEI=6]="SEI",KK[KK.SPS=7]="SPS",KK[KK.PPS=8]="PPS",KK[KK.AUD=9]="AUD",KK[KK.SPS_EXT=13]="SPS_EXT"}(fw||(fw={})),function(KK){KK[KK.RASL_N=8]="RASL_N",KK[KK.RASL_R=9]="RASL_R",KK[KK.BLA_W_LP=16]="BLA_W_LP",KK[KK.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",KK[KK.VPS_NUT=32]="VPS_NUT",KK[KK.SPS_NUT=33]="SPS_NUT",KK[KK.PPS_NUT=34]="PPS_NUT",KK[KK.AUD_NUT=35]="AUD_NUT",KK[KK.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",KK[KK.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(ew||(ew={}));const ow=function*(KK){let wK=0,iK=-1;for(;wK<KK.length-2;){const pK=KK.indexOf(0,wK);if(-1===pK||pK>=KK.length-2)break;wK=pK;let aK=0;wK+3<KK.length&&0===KK[wK+1]&&0===KK[wK+2]&&1===KK[wK+3]?aK=4:0===KK[wK+1]&&1===KK[wK+2]&&(aK=3),0!==aK?(-1!==iK&&wK>iK&&(yield{offset:iK,length:wK-iK}),iK=wK+aK,wK=iK):wK++}-1!==iK&&iK<KK.length&&(yield{offset:iK,length:KK.length-iK})},Fw=KK=>31&KK,Zw=KK=>{const wK=[],iK=KK.length;for(let pK=0;pK<iK;pK++)pK+2<iK&&0===KK[pK]&&0===KK[pK+1]&&3===KK[pK+2]?(wK.push(0,0),pK+=2):wK.push(KK[pK]);return new Uint8Array(wK)},xw=(new Uint8Array([0,0,0,1]),(KK,wK)=>{const iK=KK.reduce(((KK,iK)=>KK+wK+iK.byteLength),0),pK=new Uint8Array(iK);let aK=0;for(const AK of KK){const KK=new DataView(pK.buffer,pK.byteOffset,pK.byteLength);switch(wK){case 1:KK.setUint8(aK,AK.byteLength);break;case 2:KK.setUint16(aK,AK.byteLength,!1);break;case 3:Vw(KK,aK,AK.byteLength,!1);break;case 4:KK.setUint32(aK,AK.byteLength,!1)}aK+=wK,pK.set(AK,aK),aK+=AK.byteLength}return pK}),yw=KK=>{try{const wK=[],iK=[],pK=[];for(const VK of ow(KK)){const aK=KK.subarray(VK.offset,VK.offset+VK.length),AK=Fw(aK[0]);AK===fw.SPS?wK.push(aK):AK===fw.PPS?iK.push(aK):AK===fw.SPS_EXT&&pK.push(aK)}if(0===wK.length)return null;if(0===iK.length)return null;const aK=wK[0],AK=Sw(aK);oK(null!==AK);const XK=100===AK.profileIdc||110===AK.profileIdc||122===AK.profileIdc||144===AK.profileIdc;return{configurationVersion:1,avcProfileIndication:AK.profileIdc,profileCompatibility:AK.constraintFlags,avcLevelIndication:AK.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:wK,pictureParameterSets:iK,chromaFormat:XK?AK.chromaFormatIdc:null,bitDepthLumaMinus8:XK?AK.bitDepthLumaMinus8:null,bitDepthChromaMinus8:XK?AK.bitDepthChromaMinus8:null,sequenceParameterSetExt:XK?pK:null}}catch(wK){return Jw._error("Error building AVC Decoder Configuration Record:",wK),null}},zw={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Sw=KK=>{try{const wK=Zw(KK),iK=new Iw(wK);iK.skipBits(1),iK.skipBits(2);if(7!==iK.readBits(5))return null;const pK=iK.readAlignedByte(),aK=iK.readAlignedByte(),AK=iK.readAlignedByte();TK(iK);let XK=1,VK=0,rK=0,QK=0;if(100===pK||110===pK||122===pK||244===pK||44===pK||83===pK||86===pK||118===pK||128===pK){XK=TK(iK),3===XK&&(QK=iK.readBits(1)),VK=TK(iK),rK=TK(iK),iK.skipBits(1);if(iK.readBits(1))for(let KK=0;KK<(3!==XK?8:12);KK++){if(iK.readBits(1)){const wK=KK<6?16:64;let pK=8,aK=8;for(let KK=0;KK<wK;KK++){if(0!==aK){aK=(pK+GK(iK)+256)%256}pK=0===aK?pK:aK}}}}TK(iK);const WK=TK(iK);if(0===WK)TK(iK);else if(1===WK){iK.skipBits(1),GK(iK),GK(iK);const KK=TK(iK);for(let wK=0;wK<KK;wK++)GK(iK)}TK(iK),iK.skipBits(1);const UK=TK(iK),vK=TK(iK),sK=16*(UK+1),jK=16*(vK+1);let tK=sK,RK=jK;const cK=iK.readBits(1);cK||iK.skipBits(1),iK.skipBits(1);if(iK.readBits(1)){const KK=TK(iK),wK=TK(iK),pK=TK(iK),aK=TK(iK);let AK,VK;if(0===(0===QK?XK:0))AK=1,VK=2-cK;else{AK=3===XK?1:2,VK=(1===XK?2:1)*(2-cK)}tK-=AK*(KK+wK),RK-=VK*(pK+aK)}let PK=2,uK=2,YK=2,qK=0,gK={num:1,den:1},IK=null,LK=null,HK=null,hK=null;const NK=iK.pos;if(iK.readBits(1)){if(iK.readBits(1)){const KK=iK.readBits(8);if(255===KK)gK={num:iK.readBits(16),den:iK.readBits(16)};else{const wK=zw[KK];wK&&(gK=wK)}}iK.readBits(1)&&iK.skipBits(1);if(iK.readBits(1)){iK.skipBits(3),qK=iK.readBits(1);iK.readBits(1)&&(PK=iK.readBits(8),uK=iK.readBits(8),YK=iK.readBits(8))}iK.readBits(1)&&(TK(iK),TK(iK));iK.readBits(1)&&(iK.skipBits(32),iK.skipBits(32),iK.skipBits(1));const KK=iK.readBits(1);KK&&mw(iK);const wK=iK.readBits(1);wK&&mw(iK),(KK||wK)&&iK.skipBits(1),iK.skipBits(1),HK=iK.pos,hK=iK.readBits(1),hK&&(iK.skipBits(1),TK(iK),TK(iK),TK(iK),TK(iK),IK=TK(iK),LK=TK(iK))}if(null===IK){oK(null===LK);if(44!==pK&&86!==pK&&100!==pK&&110!==pK&&122!==pK&&244!==pK||!(16&aK)){const KK=UK+1,wK=(2-cK)*(vK+1),iK=Li.find((KK=>KK.level>=AK))??SK(Li),pK=Math.min(Math.floor(iK.maxDpbMbs/(KK*wK)),16);IK=pK,LK=pK}else IK=0,LK=0}return oK(null!==LK),{emulationUnpreventedBytes:wK,profileIdc:pK,constraintFlags:aK,levelIdc:AK,frameMbsOnlyFlag:cK,chromaFormatIdc:XK,bitDepthLumaMinus8:VK,bitDepthChromaMinus8:rK,codedWidth:sK,codedHeight:jK,displayWidth:tK,displayHeight:RK,pixelAspectRatio:gK,colourPrimaries:PK,matrixCoefficients:YK,transferCharacteristics:uK,fullRangeFlag:qK,numReorderFrames:IK,maxDecFrameBuffering:LK,vuiParametersFlagBitOffset:NK,bitstreamRestrictionFlagBitOffset:HK,bitstreamRestrictionFlag:hK}}catch(wK){return Jw._error("Error parsing AVC SPS:",wK),null}},mw=KK=>{const wK=TK(KK);KK.skipBits(4),KK.skipBits(4);for(let iK=0;iK<=wK;iK++)TK(KK),TK(KK),KK.skipBits(1);KK.skipBits(5),KK.skipBits(5),KK.skipBits(5),KK.skipBits(5)},Tw=KK=>KK>>1&63,Gw=KK=>{try{const wK=[],iK=[],pK=[],aK=[];for(const rK of ow(KK)){const AK=KK.subarray(rK.offset,rK.offset+rK.length),XK=Tw(AK[0]);XK===ew.VPS_NUT?wK.push(AK):XK===ew.SPS_NUT?iK.push(AK):XK===ew.PPS_NUT?pK.push(AK):XK!==ew.PREFIX_SEI_NUT&&XK!==ew.SUFFIX_SEI_NUT||aK.push(AK)}if(0===iK.length||0===pK.length)return null;const AK=(KK=>{try{const wK=new Iw(Zw(KK));wK.skipBits(16),wK.readBits(4);const iK=wK.readBits(3),pK=wK.readBits(1),{general_profile_space:aK,general_tier_flag:AK,general_profile_idc:XK,general_profile_compatibility_flags:VK,general_constraint_indicator_flags:rK,general_level_idc:QK}=Ew(wK,iK);TK(wK);const WK=TK(wK);let UK=0;3===WK&&(UK=wK.readBits(1));const vK=TK(wK),sK=TK(wK);let jK=vK,tK=sK;if(wK.readBits(1)){const KK=TK(wK),iK=TK(wK),pK=TK(wK),aK=TK(wK);let AK=1,XK=1;const VK=0===UK?WK:0;1===VK?(AK=2,XK=2):2===VK&&(AK=2,XK=1),jK-=(KK+iK)*AK,tK-=(pK+aK)*XK}const RK=TK(wK),cK=TK(wK);TK(wK);const PK=wK.readBits(1);let uK=0;for(let KK=PK?0:iK;KK<=iK;KK++)TK(wK),uK=TK(wK),TK(wK);TK(wK),TK(wK),TK(wK),TK(wK),TK(wK),TK(wK),wK.readBits(1)&&wK.readBits(1)&&kw(wK),wK.skipBits(1),wK.skipBits(1),wK.readBits(1)&&(wK.skipBits(4),wK.skipBits(4),TK(wK),TK(wK),wK.skipBits(1));const YK=TK(wK);if(lw(wK,YK),wK.readBits(1)){const KK=TK(wK);for(let iK=0;iK<KK;iK++)TK(wK),wK.skipBits(1)}wK.skipBits(1),wK.skipBits(1);let qK=2,gK=2,IK=2,LK=0,HK=0,hK={num:1,den:1};if(wK.readBits(1)){const KK=Bw(wK,iK);hK=KK.pixelAspectRatio,qK=KK.colourPrimaries,gK=KK.transferCharacteristics,IK=KK.matrixCoefficients,LK=KK.fullRangeFlag,HK=KK.minSpatialSegmentationIdc}return{displayWidth:jK,displayHeight:tK,pixelAspectRatio:hK,colourPrimaries:qK,transferCharacteristics:gK,matrixCoefficients:IK,fullRangeFlag:LK,maxDecFrameBuffering:uK+1,spsMaxSubLayersMinus1:iK,spsTemporalIdNestingFlag:pK,generalProfileSpace:aK,generalTierFlag:AK,generalProfileIdc:XK,generalProfileCompatibilityFlags:VK,generalConstraintIndicatorFlags:rK,generalLevelIdc:QK,chromaFormatIdc:WK,bitDepthLumaMinus8:RK,bitDepthChromaMinus8:cK,minSpatialSegmentationIdc:HK}}catch(wK){return Jw._error("Error parsing HEVC SPS:",wK),null}})(iK[0]);if(!AK)return null;let XK=0;if(pK.length>0){const KK=pK[0],wK=new Iw(Zw(KK));wK.skipBits(16),TK(wK),TK(wK),wK.skipBits(1),wK.skipBits(1),wK.skipBits(3),wK.skipBits(1),wK.skipBits(1),TK(wK),TK(wK),GK(wK),wK.skipBits(1),wK.skipBits(1),wK.readBits(1)&&TK(wK),GK(wK),GK(wK),wK.skipBits(1),wK.skipBits(1),wK.skipBits(1),wK.skipBits(1);const iK=wK.readBits(1),aK=wK.readBits(1);XK=iK||aK?iK&&!aK?2:!iK&&aK?3:0:0}const VK=[...wK.length?[{arrayCompleteness:1,nalUnitType:ew.VPS_NUT,nalUnits:wK}]:[],...iK.length?[{arrayCompleteness:1,nalUnitType:ew.SPS_NUT,nalUnits:iK}]:[],...pK.length?[{arrayCompleteness:1,nalUnitType:ew.PPS_NUT,nalUnits:pK}]:[],...aK.length?[{arrayCompleteness:1,nalUnitType:Tw(aK[0][0]),nalUnits:aK}]:[]];return{configurationVersion:1,generalProfileSpace:AK.generalProfileSpace,generalTierFlag:AK.generalTierFlag,generalProfileIdc:AK.generalProfileIdc,generalProfileCompatibilityFlags:AK.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:AK.generalConstraintIndicatorFlags,generalLevelIdc:AK.generalLevelIdc,minSpatialSegmentationIdc:AK.minSpatialSegmentationIdc,parallelismType:XK,chromaFormatIdc:AK.chromaFormatIdc,bitDepthLumaMinus8:AK.bitDepthLumaMinus8,bitDepthChromaMinus8:AK.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:AK.spsMaxSubLayersMinus1+1,temporalIdNested:AK.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:VK}}catch(wK){return Jw._error("Error building HEVC Decoder Configuration Record:",wK),null}},Ew=(KK,wK)=>{const iK=KK.readBits(2),pK=KK.readBits(1),aK=KK.readBits(5);let AK=0;for(let WK=0;WK<32;WK++)AK=AK<<1|KK.readBits(1);const XK=new Uint8Array(6);for(let WK=0;WK<6;WK++)XK[WK]=KK.readBits(8);const VK=KK.readBits(8),rK=[],QK=[];for(let WK=0;WK<wK;WK++)rK.push(KK.readBits(1)),QK.push(KK.readBits(1));if(wK>0)for(let WK=wK;WK<8;WK++)KK.skipBits(2);for(let WK=0;WK<wK;WK++)rK[WK]&&KK.skipBits(88),QK[WK]&&KK.skipBits(8);return{general_profile_space:iK,general_tier_flag:pK,general_profile_idc:aK,general_profile_compatibility_flags:AK,general_constraint_indicator_flags:XK,general_level_idc:VK}},kw=KK=>{for(let wK=0;wK<4;wK++)for(let iK=0;iK<(3===wK?2:6);iK++){if(KK.readBits(1)){const iK=Math.min(64,1<<4+(wK<<1));wK>1&&GK(KK);for(let wK=0;wK<iK;wK++)GK(KK)}else TK(KK)}},lw=(KK,wK)=>{const iK=[];for(let pK=0;pK<wK;pK++)iK[pK]=nw(KK,pK,wK,iK)},nw=(KK,wK,iK,pK)=>{let aK=0,AK=0,XK=0;if(0!==wK&&(AK=KK.readBits(1)),AK){if(wK===iK){XK=wK-(TK(KK)+1)}else XK=wK-1;KK.readBits(1),TK(KK);const AK=pK[XK]??0;for(let wK=0;wK<=AK;wK++){KK.readBits(1)||KK.readBits(1)}aK=pK[XK]}else{const wK=TK(KK),iK=TK(KK);for(let pK=0;pK<wK;pK++)TK(KK),KK.readBits(1);for(let pK=0;pK<iK;pK++)TK(KK),KK.readBits(1);aK=wK+iK}return aK},Bw=(KK,wK)=>{let iK=2,pK=2,aK=2,AK=0,XK=0,VK={num:1,den:1};if(KK.readBits(1)){const wK=KK.readBits(8);if(255===wK)VK={num:KK.readBits(16),den:KK.readBits(16)};else{const KK=zw[wK];KK&&(VK=KK)}}return KK.readBits(1)&&KK.readBits(1),KK.readBits(1)&&(KK.readBits(3),AK=KK.readBits(1),KK.readBits(1)&&(iK=KK.readBits(8),pK=KK.readBits(8),aK=KK.readBits(8))),KK.readBits(1)&&(TK(KK),TK(KK)),KK.readBits(1),KK.readBits(1),KK.readBits(1),KK.readBits(1)&&(TK(KK),TK(KK),TK(KK),TK(KK)),KK.readBits(1)&&(KK.readBits(32),KK.readBits(32),KK.readBits(1)&&TK(KK),KK.readBits(1)&&Ki(KK,!0,wK)),KK.readBits(1)&&(KK.readBits(1),KK.readBits(1),KK.readBits(1),XK=TK(KK),TK(KK),TK(KK),TK(KK),TK(KK)),{pixelAspectRatio:VK,colourPrimaries:iK,transferCharacteristics:pK,matrixCoefficients:aK,fullRangeFlag:AK,minSpatialSegmentationIdc:XK}},Ki=(KK,wK,iK)=>{let pK=!1,aK=!1,AK=!1;wK&&(pK=1===KK.readBits(1),aK=1===KK.readBits(1),(pK||aK)&&(AK=1===KK.readBits(1),AK&&(KK.readBits(8),KK.readBits(5),KK.readBits(1),KK.readBits(5)),KK.readBits(4),KK.readBits(4),AK&&KK.readBits(4),KK.readBits(5),KK.readBits(5),KK.readBits(5)));for(let XK=0;XK<=iK;XK++){let wK=!0;1===KK.readBits(1)||(wK=1===KK.readBits(1));let iK=!1;wK?TK(KK):iK=1===KK.readBits(1);let XK=1;if(!iK){XK=TK(KK)+1}pK&&wi(KK,XK,AK),aK&&wi(KK,XK,AK)}},wi=(KK,wK,iK)=>{for(let pK=0;pK<wK;pK++)TK(KK),TK(KK),iK&&(TK(KK),TK(KK)),KK.readBits(1)};var ii;!function(KK){KK[KK.audAllowed=0]="audAllowed",KK[KK.beforeFirstVcl=1]="beforeFirstVcl",KK[KK.afterFirstVcl=2]="afterFirstVcl",KK[KK.eoBitstreamAllowed=3]="eoBitstreamAllowed",KK[KK.noMoreDataAllowed=4]="noMoreDataAllowed"}(ii||(ii={}));const ai=KK=>{const wK=kK(KK),iK=wK.getUint8(9),pK=wK.getUint16(10,!0),aK=wK.getUint32(12,!0),AK=wK.getInt16(16,!0),XK=wK.getUint8(18);let VK=null;return XK&&(VK=KK.subarray(19,21+iK)),{outputChannelCount:iK,preSkip:pK,inputSampleRate:aK,outputGain:AK,channelMappingFamily:XK,channelMappingTable:VK}};var Ai;!function(KK){KK[KK.STREAMINFO=0]="STREAMINFO",KK[KK.VORBIS_COMMENT=4]="VORBIS_COMMENT",KK[KK.PICTURE=6]="PICTURE"}(Ai||(Ai={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Xi=[1,2,3,6],Vi=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],ri=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Qi=[16,16,20,20,0,24,24,0],Wi=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Ui=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],vi=[32e3,44100,48e3,0],si=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],ji=[512,1024,2048,4096],ti=KK=>{const wK=Ri(KK),iK=kK(KK);let pK=wK?4*Math.ceil(wK.frameSize/4):0,aK=null;for(;pK+4<=KK.length&&1683496997===iK.getUint32(pK);){const wK=ci(KK.subarray(pK));if(!wK)break;aK??=wK,pK+=wK.frameSize}if(wK)return{frameSize:aK?pK:wK.frameSize,sampleRate:wK.sampleRate,numberOfChannels:wK.numberOfChannels,sampleCount:wK.sampleCount,channelLayout:wK.channelLayout,pcmResolution:wK.pcmResolution,bitRate:wK.bitRate,core:wK,hasExtensions:null!==aK};if(!aK?.asset)return null;const{asset:AK}=aK;return{frameSize:pK,sampleRate:AK.sampleRate,numberOfChannels:AK.numberOfChannels,sampleCount:AK.sampleCount,channelLayout:AK.channelLayout,pcmResolution:AK.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Ri=KK=>{if(KK.length<18)return null;if(127!==KK[0]||254!==KK[1]||128!==KK[2]||1!==KK[3])return null;const wK=new Iw(KK);if(wK.skipBits(32),wK.skipBits(1),31!==wK.readBits(5))return null;const iK=wK.readBits(1),pK=wK.readBits(7)+1;if(pK%8!==0)return null;const aK=wK.readBits(14)+1;if(aK<96)return null;const AK=wK.readBits(6);if(AK>=Wi.length)return null;const XK=Vi[wK.readBits(4)];if(0===XK)return null;const VK=ri[wK.readBits(5)];if(0!==wK.readBits(1))return null;wK.skipBits(4),wK.skipBits(5);const rK=wK.readBits(2);if(3===rK)return null;wK.skipBits(1),iK&&wK.skipBits(16),wK.skipBits(7);const QK=Qi[wK.readBits(3)];if(0===QK)return null;const WK=0!==rK;return{frameSize:aK,sampleRate:XK,numberOfChannels:Wi[AK]+(WK?1:0),sampleCount:32*pK,channelLayout:Ui[AK]|(WK?8:0),amode:AK,lfePresent:WK,bitRate:VK,pcmResolution:QK}},ci=KK=>{if(KK.length<10)return null;if(100!==KK[0]||88!==KK[1]||32!==KK[2]||37!==KK[3])return null;const wK=new Iw(KK);wK.skipBits(32),wK.skipBits(8);const iK=wK.readBits(2),pK=wK.readBits(1),aK=8+4*pK,AK=16+4*pK;wK.skipBits(aK);const XK=wK.readBits(AK)+1,VK={frameSize:XK,asset:null};if(!wK.readBits(1))return VK;const rK=vi[wK.readBits(2)],QK=512*(wK.readBits(3)+1);wK.readBits(1)&&wK.skipBits(36);const WK=wK.readBits(3)+1,UK=wK.readBits(3)+1,vK=[];for(let cK=0;cK<WK;cK++)vK.push(wK.readBits(iK+1));for(const cK of vK)wK.skipBits(8*Qw(cK));if(wK.readBits(1)){wK.skipBits(2);const KK=wK.readBits(2)+1<<2,iK=wK.readBits(2)+1;wK.skipBits(iK*KK)}for(let cK=0;cK<UK;cK++)wK.skipBits(AK);wK.skipBits(9),wK.skipBits(3),wK.readBits(1)&&wK.skipBits(4),wK.readBits(1)&&wK.skipBits(24),wK.readBits(1)&&wK.skipBits(8*(wK.readBits(10)+1));const sK=wK.readBits(5)+1,jK=si[wK.readBits(4)],tK=wK.readBits(8)+1;let RK=0;if(wK.readBits(1)&&(tK>2&&wK.skipBits(1),tK>6&&wK.skipBits(1),wK.readBits(1))){const KK=wK.readBits(2)+1<<2;RK=wK.readBits(KK)}return 0===rK||wK.getBitsLeft()<0?VK:{frameSize:XK,asset:{sampleRate:jK,numberOfChannels:tK,sampleCount:Math.round(QK*jK/rK),channelLayout:RK,pcmResolution:sK}}},Pi=KK=>{const wK=new Uint8Array(20),iK=kK(wK);iK.setUint32(0,KK.sampleRate),iK.setUint32(4,KK.bitRate),iK.setUint32(8,KK.bitRate),wK[12]=KK.pcmResolution;const pK=KK.core&&!KK.hasExtensions?1:0,aK=new Iw(wK);return aK.seekToByte(13),aK.writeBits(2,Math.max(ji.indexOf(KK.sampleCount),0)),aK.writeBits(5,pK),aK.writeBits(1,KK.core?.lfePresent?1:0),aK.writeBits(6,KK.core?.amode??0),aK.writeBits(14,KK.core?KK.core.frameSize-1:0),aK.writeBits(1,0),aK.writeBits(3,0),aK.writeBits(16,KK.channelLayout),aK.writeBits(1,0),aK.writeBits(1,0),aK.writeBits(1,0),aK.writeBits(5,0),wK},ui=["avc","hevc","vp9","av1","vp8","prores"],Yi=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],qi=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],gi=[...qi,...Yi],Ii=["webvtt"],Li=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Hi=["ap4x","ap4h","apch","apcn","apcs","apco"],Ni=["dtsc","dtsh","dtsl","dtse"],bi=KK=>{const wK=KK.split("."),iK=Number(wK[1]),pK=wK[2],aK=(iK<<5)+Number(pK.slice(0,-1)),AK="H"===pK.slice(-1)?1:0,XK=Number(wK[3]);return[129,aK,(AK<<7)+((8===XK?0:1)<<6)+((12===XK?1:0)<<5)+((wK[4]?Number(wK[4]):0)<<4)+((wK[5]?Number(wK[5][0]):1)<<3)+((wK[5]?Number(wK[5][1]):1)<<2)+(wK[5]?Number(wK[5][2]):0),0]},Ci=/^pcm-([usf])(\\d+)(be)?$/,Di=KK=>{if(oK(Yi.includes(KK)),"ulaw"===KK)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===KK)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const wK=Ci.exec(KK);let iK;oK(wK),iK="u"===wK[1]?"unsigned":"s"===wK[1]?"signed":"float";return{dataType:iK,sampleSize:Number(wK[2])/8,littleEndian:"be"!==wK[3],silentValue:"pcm-u8"===KK?128:0}},Ji=KK=>KK.startsWith("avc1")||KK.startsWith("avc3")?"avc":KK.startsWith("hev1")||KK.startsWith("hvc1")?"hevc":"vp8"===KK?"vp8":KK.startsWith("vp09")?"vp9":KK.startsWith("av01")?"av1":Hi.includes(KK)?"prores":"mp3"===KK||"mp4a.69"===KK||"mp4a.6B"===KK||"mp4a.6b"===KK||"mp4a.40.34"===KK?"mp3":KK.startsWith("mp4a.40.")||"mp4a.67"===KK?"aac":"opus"===KK||"Opus"===KK?"opus":"vorbis"===KK?"vorbis":"flac"===KK?"flac":"ac-3"===KK||"ac3"===KK?"ac3":"ec-3"===KK||"eac3"===KK?"eac3":Ni.includes(KK)?"dts":"ulaw"===KK?"ulaw":"alaw"===KK?"alaw":Ci.test(KK)?KK:"webvtt"===KK?"webvtt":null,Mi=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Hi],Oi=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,di=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,fi=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,ei=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,oi=(KK,wK)=>{if(!KK)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof KK)throw new TypeError("Video chunk metadata must be an object.");if(!KK.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof KK.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof KK.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Mi.some((wK=>KK.decoderConfig.codec.startsWith(wK))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(KK.decoderConfig.codedWidth)||KK.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(KK.decoderConfig.codedHeight)||KK.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==KK.decoderConfig.displayAspectWidth&&(!Number.isInteger(KK.decoderConfig.displayAspectWidth)||KK.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==KK.decoderConfig.displayAspectHeight&&(!Number.isInteger(KK.decoderConfig.displayAspectHeight)||KK.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==KK.decoderConfig.displayAspectWidth!==(void 0!==KK.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==KK.decoderConfig.description&&!pw(KK.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==KK.decoderConfig.colorSpace){const{colorSpace:wK}=KK.decoderConfig;if("object"!==typeof wK)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const iK=Object.keys(BK);if(null!=wK.primaries&&!iK.includes(wK.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${iK.join(", ")}.`);const pK=Object.keys(Kw);if(null!=wK.transfer&&!pK.includes(wK.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${pK.join(", ")}.`);const aK=Object.keys(ww);if(null!=wK.matrix&&!aK.includes(wK.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${aK.join(", ")}.`);if(null!=wK.fullRange&&"boolean"!==typeof wK.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(KK.decoderConfig.codec.startsWith("avc1")||KK.decoderConfig.codec.startsWith("avc3")){if(!Oi.test(KK.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(KK.decoderConfig.codec.startsWith("hev1")||KK.decoderConfig.codec.startsWith("hvc1")){if(!di.test(KK.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(KK.decoderConfig.codec.startsWith("vp8")){if("vp8"!==KK.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(KK.decoderConfig.codec.startsWith("vp09")){if(!fi.test(KK.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(KK.decoderConfig.codec.startsWith("av01")){if(!ei.test(KK.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Hi.some((wK=>KK.decoderConfig.codec.startsWith(wK)))&&!Hi.some((wK=>KK.decoderConfig.codec===wK)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Hi.join(", ")}.`);if(null!==wK&&Ji(KK.decoderConfig.codec)!==wK)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${KK.decoderConfig.codec}\' does not fit to the track codec \'${wK}\'.`)},Fi=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Zi=(KK,wK)=>{if(!KK)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof KK)throw new TypeError("Audio chunk metadata must be an object.");if(!KK.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof KK.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof KK.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Fi.some((wK=>KK.decoderConfig.codec.startsWith(wK))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(KK.decoderConfig.sampleRate)||KK.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(KK.decoderConfig.numberOfChannels)||KK.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==KK.decoderConfig.description&&!pw(KK.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(KK.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==KK.decoderConfig.codec&&"mp4a.6B"!==KK.decoderConfig.codec&&"mp4a.6b"!==KK.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(KK.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(KK.decoderConfig.codec.startsWith("mp3")||KK.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==KK.decoderConfig.codec&&"mp4a.69"!==KK.decoderConfig.codec&&"mp4a.6B"!==KK.decoderConfig.codec&&"mp4a.6b"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(KK.decoderConfig.codec.startsWith("opus")){if("opus"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(KK.decoderConfig.description&&KK.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(KK.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!KK.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(KK.decoderConfig.codec.startsWith("flac")){if("flac"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const wK=42;if(!KK.decoderConfig.description||KK.decoderConfig.description.byteLength<wK)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(KK.decoderConfig.codec.startsWith("ac-3")||KK.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(KK.decoderConfig.codec.startsWith("ec-3")||KK.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==KK.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(KK.decoderConfig.codec.startsWith("dts")){if(!Ni.includes(KK.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ni.join(", ")}.`)}else if((KK.decoderConfig.codec.startsWith("pcm")||KK.decoderConfig.codec.startsWith("ulaw")||KK.decoderConfig.codec.startsWith("alaw"))&&!Yi.includes(KK.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Yi.join(", ")}).`);if(null!==wK&&Ji(KK.decoderConfig.codec)!==wK)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${KK.decoderConfig.codec}\' does not fit to the track codec \'${wK}\'.`)},xi=KK=>{if(!KK)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof KK)throw new TypeError("Subtitle metadata must be an object.");if(!KK.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof KK.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof KK.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var yi;!function(KK){KK[KK.FrameCount=1]="FrameCount",KK[KK.FileSize=2]="FileSize",KK[KK.Toc=4]="Toc"}(yi||(yi={}));class zi{constructor(KK,wK,iK,pK,aK){this.bytes=KK,this.view=wK,this.offset=iK,this.start=pK,this.end=aK,this.bufferPos=pK-iK}static tempFromBytes(KK){return new zi(KK,kK(KK),0,0,KK.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(KK){this.bufferPos=KK-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(KK){this.bufferPos+=KK}slice(KK){let wK=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-KK;if(KK<this.start||KK+wK>this.end)throw new RangeError("Slicing outside of original slice.");return new zi(this.bytes,this.view,this.offset,KK,KK+wK)}}const Si=(KK,wK)=>{if(KK.filePos<KK.start||KK.filePos+wK>KK.end)throw new RangeError(`Tried reading [${KK.filePos}, ${KK.filePos+wK}), but slice is [${KK.start}, ${KK.end}). This is likely an internal error, please report it alongside the file that caused it.`)},mi=(KK,wK)=>{Si(KK,wK);const iK=KK.bytes.subarray(KK.bufferPos,KK.bufferPos+wK);return KK.bufferPos+=wK,iK};var Ti,Gi;!function(KK){KK[KK.Unsynchronisation=128]="Unsynchronisation",KK[KK.ExtendedHeader=64]="ExtendedHeader",KK[KK.ExperimentalIndicator=32]="ExperimentalIndicator",KK[KK.Footer=16]="Footer"}(Ti||(Ti={})),function(KK){KK[KK.ISO_8859_1=0]="ISO_8859_1",KK[KK.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",KK[KK.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",KK[KK.UTF_8=3]="UTF_8"}(Gi||(Gi={}));class Ei{constructor(KK){this.mutex=new aw,this.trackTimestampInfo=new WeakMap,this.output=KK}onTrackClose(KK){}validateTimestamp(KK,wK,iK){let pK=this.trackTimestampInfo.get(KK);if(pK){if(iK&&(pK.maxTimestampBeforeLastKeyPacket=pK.maxTimestamp),null!==pK.maxTimestampBeforeLastKeyPacket&&wK<pK.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${wK}s, but largest timestamp is ${pK.maxTimestampBeforeLastKeyPacket}s.`);pK.maxTimestamp=Math.max(pK.maxTimestamp,wK)}else{if(!iK)throw new Error("First packet must be a key packet.");pK={maxTimestamp:wK,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(KK,pK)}}}const ki=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const li=KK=>{const wK=Math.floor(KK/36e5),iK=Math.floor(KK%36e5/6e4),pK=Math.floor(KK%6e4/1e3),aK=KK%1e3;return wK.toString().padStart(2,"0")+":"+iK.toString().padStart(2,"0")+":"+pK.toString().padStart(2,"0")+"."+aK.toString().padStart(3,"0")};class ni{constructor(KK){this.writer=KK,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(KK){this.helperView.setUint32(0,KK,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(KK){this.helperView.setUint32(0,Math.floor(KK/2**32),!1),this.helperView.setUint32(4,KK,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(KK){for(let wK=0;wK<KK.length;wK++)this.helperView.setUint8(wK%8,KK.charCodeAt(wK)),wK%8===7&&this.writer.write(this.helper);KK.length%8!==0&&this.writer.write(this.helper.subarray(0,KK.length%8))}writeBox(KK){if(this.offsets.set(KK,this.writer.getPos()),KK.contents&&!KK.children)this.writeBoxHeader(KK,KK.size??KK.contents.byteLength+8),this.writer.write(KK.contents);else{const wK=this.writer.getPos();if(this.writeBoxHeader(KK,0),KK.contents&&this.writer.write(KK.contents),KK.children)for(const aK of KK.children)aK&&this.writeBox(aK);const iK=this.writer.getPos(),pK=KK.size??iK-wK;this.writer.seek(wK),this.writeBoxHeader(KK,pK),this.writer.seek(iK)}}writeBoxHeader(KK,wK){this.writeU32(KK.largeSize?1:wK),this.writeAscii(KK.type),KK.largeSize&&this.writeU64(wK)}measureBoxHeader(KK){return 8+(KK.largeSize?8:0)}patchBox(KK){const wK=this.offsets.get(KK);oK(void 0!==wK);const iK=this.writer.getPos();this.writer.seek(wK),this.writeBox(KK),this.writer.seek(iK)}measureBox(KK){if(KK.contents&&!KK.children){return this.measureBoxHeader(KK)+KK.contents.byteLength}{let wK=this.measureBoxHeader(KK);if(KK.contents&&(wK+=KK.contents.byteLength),KK.children)for(const iK of KK.children)iK&&(wK+=this.measureBox(iK));return wK}}}const Bi=new Uint8Array(8),Kp=new DataView(Bi.buffer),wp=KK=>[(KK%256+256)%256],ip=KK=>(Kp.setUint16(0,KK,!1),[Bi[0],Bi[1]]),pp=KK=>(Kp.setInt16(0,KK,!1),[Bi[0],Bi[1]]),ap=KK=>(Kp.setUint32(0,KK,!1),[Bi[1],Bi[2],Bi[3]]),Ap=KK=>(Kp.setUint32(0,KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3]]),Xp=KK=>(Kp.setInt32(0,KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3]]),Vp=KK=>(Kp.setUint32(0,Math.floor(KK/2**32),!1),Kp.setUint32(4,KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3],Bi[4],Bi[5],Bi[6],Bi[7]]),rp=KK=>(Kp.setInt32(0,Math.floor(KK/2**32),!1),Kp.setUint32(4,KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3],Bi[4],Bi[5],Bi[6],Bi[7]]),Qp=KK=>(Kp.setInt16(0,256*KK,!1),[Bi[0],Bi[1]]),Wp=KK=>(Kp.setInt32(0,65536*KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3]]),Up=KK=>(Kp.setInt32(0,2**30*KK,!1),[Bi[0],Bi[1],Bi[2],Bi[3]]),vp=(KK,wK)=>{const iK=[];let pK=KK;do{let KK=127&pK;pK>>=7,iK.length>0&&(KK|=128),iK.push(KK),void 0!==wK&&wK--}while(pK>0||wK);return iK.reverse()},sp=function(KK){let wK=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const iK=Array(KK.length).fill(null).map(((wK,iK)=>KK.charCodeAt(iK)));return wK&&iK.push(0),iK},jp=KK=>[Wp(KK[0]),Wp(KK[1]),Up(KK[2]),Wp(KK[3]),Wp(KK[4]),Up(KK[5]),Wp(KK[6]),Wp(KK[7]),Up(KK[8])],tp=(KK,wK,iK)=>({type:KK,contents:wK&&new Uint8Array(wK.flat(10)),children:iK}),Rp=(KK,wK,iK,pK,aK)=>tp(KK,[wp(wK),ap(iK),pK??[]],aK),cp=()=>tp("styp",[sp("iso5"),Ap(0),sp("iso5"),sp("iso6"),sp("mp41"),sp("cmfc"),sp("dash")]),Pp=(KK,wK)=>{const iK=Math.max(0,KK.minWrittenTimestamp);let pK=Math.max(0,KK.maxWrittenEndTimestamp-iK);return Number.isFinite(pK)||(pK=0),Rp("sidx",1,0,[Ap(1),Ap(ka),Vp(na(iK,ka)),Vp(0),ip(0),ip(1),Ap(2147483647&wK),Ap(na(pK,ka)),Ap(0)])},Yp=KK=>({type:"mdat",largeSize:KK}),qp=KK=>tp("moov",void 0,[gp(KK.creationTime,KK.trackDatas),...KK.trackDatas.map((wK=>Ip(wK,KK.creationTime))),KK.isFragmented?Wa(KK.trackDatas):null,La(KK)]),gp=(KK,wK)=>{const iK=Math.max(0,...wK.map((KK=>Math.max(0,na(Ba(KK),ka)+na(KK.startTimestampOffset??0,ka))))),pK=Math.max(0,...wK.map((KK=>KK.track.id)))+1,aK=!mK(KK)||!mK(iK),AK=aK?Vp:Ap;return Rp("mvhd",+aK,0,[AK(KK),AK(KK),Ap(ka),AK(iK),Wp(1),Qp(1),Array(10).fill(0),jp(ZK),Array(24).fill(0),Ap(pK)])},Ip=(KK,wK)=>{const iK=la(KK),pK=null!==KK.startTimestampOffset&&0!==KK.startTimestampOffset;return tp("trak",void 0,[Lp(KK,wK),pK?Hp(KK):null,hp(KK,wK),void 0!==iK.name?tp("udta",void 0,[tp("name",[...nK.encode(iK.name)])]):null])},Lp=(KK,wK)=>{const iK=Math.max(0,na(Ba(KK),ka)+na(KK.startTimestampOffset??0,ka)),pK=!mK(wK)||!mK(iK),aK=pK?Vp:Ap;let AK;if("video"===KK.type&&KK.track.metadata.transformationMatrix)AK=KK.track.metadata.transformationMatrix;else if("video"===KK.type){const{rotation:wK,flip:iK}=KK.track.metadata;AK=((KK,wK,iK)=>{const[pK,aK,,AK,XK]=KK,VK=Math.abs(pK)*wK+Math.abs(AK)*iK,rK=Math.abs(aK)*wK+Math.abs(XK)*iK;return zK(zK(yK(-wK/2,-iK/2),KK),yK(VK/2,rK/2))})(zK(xK(wK??0),[iK?-1:1,0,0,0,1,0,0,0,1]),KK.info.width,KK.info.height)}else AK=ZK;let XK=2;!1!==KK.track.metadata.disposition?.default&&(XK|=1);const VK="video"===KK.type?0:"audio"===KK.type?1:"subtitle"===KK.type?2:Xw(KK);return Rp("tkhd",+pK,XK,[aK(wK),aK(wK),Ap(KK.track.id),Ap(0),aK(iK),Array(8).fill(0),ip(0),ip(VK),Qp("audio"===KK.type?1:0),ip(0),jp(AK),Wp("video"===KK.type?KK.info.width:0),Wp("video"===KK.type?KK.info.height:0)])},Hp=KK=>{const wK=KK.startTimestampOffset;if(oK(null!==wK),wK>0){const iK=na(wK,ka),pK=na(Ba(KK),ka),aK=!mK(iK)||!mK(pK),AK=aK?Vp:Ap,XK=aK?rp:Xp;return tp("edts",void 0,[Rp("elst",aK?1:0,0,[Ap(2),AK(iK),XK(-1),Wp(1),AK(pK),XK(0),Wp(1)])])}{const pK=na(-wK,KK.timescale),aK=Math.max(0,na(Ba(KK),ka)+na(wK,ka)),AK=!((iK=pK)>=-(2**31)&&iK<2**31)||!mK(aK),XK=AK?Vp:Ap,VK=AK?rp:Xp;return tp("edts",void 0,[Rp("elst",AK?1:0,0,[Ap(1),XK(aK),VK(pK),Wp(1)])])}var iK},hp=(KK,wK)=>tp("mdia",void 0,[Np(KK,wK),Dp(!0,bp[KK.type],Cp[KK.type]),Jp(KK)]),Np=(KK,wK)=>{const iK=na(Ba(KK),KK.timescale),pK=!mK(wK)||!mK(iK),aK=pK?Vp:Ap;return Rp("mdhd",+pK,0,[aK(wK),aK(wK),Ap(KK.timescale),aK(iK),ip(Fa(KK.track.metadata.languageCode??rw)),ip(0)])},bp={video:"vide",audio:"soun",subtitle:"text"},Cp={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Dp=function(KK,wK,iK){let pK=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Rp("hdlr",0,0,[KK?sp("mhlr"):Ap(0),sp(wK),sp(pK),Ap(0),Ap(0),sp(iK,!0)])},Jp=KK=>tp("minf",void 0,[Mp[KK.type](),Op(),ep(KK)]),Mp={video:()=>Rp("vmhd",0,1,[ip(0),ip(0),ip(0),ip(0)]),audio:()=>Rp("smhd",0,0,[ip(0),ip(0)]),subtitle:()=>Rp("nmhd",0,0)},Op=()=>tp("dinf",void 0,[dp()]),dp=()=>Rp("dref",0,0,[Ap(1)],[fp()]),fp=()=>Rp("url ",0,1),ep=KK=>{const wK=KK.compositionTimeOffsetTable.length>1||KK.compositionTimeOffsetTable.some((KK=>0!==KK.sampleCompositionTimeOffset));return tp("stbl",void 0,[op(KK),pa(KK),wK?ra(KK):null,wK?Qa(KK):null,Aa(KK),Xa(KK),Va(KK),aa(KK)])},op=KK=>{let wK;if("video"===KK.type)wK=Fp(Ma(KK.track.source._codec,KK.info.decoderConfig.codec),KK);else if("audio"===KK.type){const iK=da(KK.track.source._codec,KK.info.decoderConfig.codec,KK.muxer.isQuickTime);oK(iK),wK=Sp(iK,KK)}else"subtitle"===KK.type&&(wK=ia(ea[KK.track.source._codec],KK));return oK(wK),Rp("stsd",0,0,[Ap(1)],[wK])},Fp=(KK,wK)=>tp(KK,[Array(6).fill(0),ip(1),ip(0),ip(0),Array(12).fill(0),ip(wK.info.width),ip(wK.info.height),Ap(4718592),Ap(4718592),Ap(0),ip(1),wp(18),sp(dw),Array(13).fill(0),ip(wK.info.hasAlphaChannel?32:24),pp(65535)],[Oa[wK.track.source._codec]?.(wK)??null,xp(wK),iw(wK.info.decoderConfig.colorSpace)?null:yp(wK),Zp(wK)]),Zp=KK=>0===KK.avgBitrate&&0===KK.maxBitrate?null:tp("btrt",[Ap(0),Ap(KK.maxBitrate),Ap(KK.avgBitrate)]),xp=KK=>KK.info.pixelAspectRatio.num===KK.info.pixelAspectRatio.den?null:tp("pasp",[Ap(KK.info.pixelAspectRatio.num),Ap(KK.info.pixelAspectRatio.den)]),yp=KK=>{const wK=KK.info.decoderConfig.colorSpace;return tp("colr",[sp(KK.muxer.isQuickTime?"nclc":"nclx"),ip(null!=wK?.primaries?BK[wK.primaries]:2),ip(null!=wK?.transfer?Kw[wK.transfer]:2),ip(null!=wK?.matrix?ww[wK.matrix]:2),KK.muxer.isQuickTime?[]:wp((wK?.fullRange?1:0)<<7)])},zp=KK=>{if(!KK.info.decoderConfig)return null;const wK=KK.info.decoderConfig,iK=wK.codec.split("."),pK=Number(iK[1]),aK=Number(iK[2]),AK=(Number(iK[3])<<4)+((iK[4]?Number(iK[4]):1)<<1)+(iK[8]?Number(iK[8]):Number(wK.colorSpace?.fullRange??0)),XK=iK[5]?Number(iK[5]):wK.colorSpace?.primaries?BK[wK.colorSpace.primaries]:1,VK=iK[6]?Number(iK[6]):wK.colorSpace?.transfer?Kw[wK.colorSpace.transfer]:1,rK=iK[7]?Number(iK[7]):wK.colorSpace?.matrix?ww[wK.colorSpace.matrix]:1;return Rp("vpcC",1,0,[wp(pK),wp(aK),wp(AK),wp(XK),wp(VK),wp(rK),ip(0)])},Sp=(KK,wK)=>{let iK,pK=0,aK=16;const AK=Yi.includes(wK.track.source._codec);if(AK){const KK=wK.track.source._codec,{sampleSize:iK}=Di(KK);aK=8*iK,aK>16&&(pK=1)}if(wK.muxer.isQuickTime&&(pK=1),0===pK)iK=[Array(6).fill(0),ip(1),ip(pK),ip(0),Ap(0),ip(wK.info.numberOfChannels),ip(aK),ip(0),ip(0),ip(wK.info.sampleRate<65536?wK.info.sampleRate:0),ip(0)];else{const KK=AK?0:-2;iK=[Array(6).fill(0),ip(1),ip(pK),ip(0),Ap(0),ip(wK.info.numberOfChannels),ip(Math.min(aK,16)),pp(KK),ip(0),ip(wK.info.sampleRate<65536?wK.info.sampleRate:0),ip(0),AK?[Ap(1),Ap(aK/8),Ap(wK.info.numberOfChannels*aK/8)]:[Ap(0),Ap(0),Ap(0)],Ap(2)]}return tp(KK,iK,[fa(wK.track.source._codec,wK.muxer.isQuickTime)?.(wK)??null,Zp(wK)])},mp=KK=>{let wK;switch(KK.track.source._codec){case"aac":wK=64;break;case"mp3":wK=107;break;case"vorbis":wK=221;break;default:throw new Error(`Unhandled audio codec: ${KK.track.source._codec}`)}let iK=[...wp(wK),...wp(21),...ap(0),...Ap(KK.maxBitrate),...Ap(KK.avgBitrate)];if(KK.info.decoderConfig.description){const wK=EK(KK.info.decoderConfig.description);iK=[...iK,...wp(5),...vp(wK.byteLength),...wK]}return iK=[...ip(1),...wp(0),...wp(4),...vp(iK.length),...iK,...wp(6),...wp(1),...wp(2)],iK=[...wp(3),...vp(iK.length),...iK],Rp("esds",0,0,iK)},Tp=KK=>tp("wave",void 0,[Gp(KK),Ep(KK),tp("\\0\\0\\0\\0")]),Gp=KK=>tp("frma",[sp(da(KK.track.source._codec,KK.info.decoderConfig.codec,KK.muxer.isQuickTime))]),Ep=KK=>{const{littleEndian:wK}=Di(KK.track.source._codec);return tp("enda",[ip(+wK)])},kp=KK=>{let wK=KK.info.numberOfChannels,iK=3840,pK=KK.info.sampleRate,aK=0,AK=0,XK=new Uint8Array(0);const VK=KK.info.decoderConfig?.description;if(VK){oK(VK.byteLength>=18);const KK=EK(VK),rK=ai(KK);wK=rK.outputChannelCount,iK=rK.preSkip,pK=rK.inputSampleRate,aK=rK.outputGain,AK=rK.channelMappingFamily,rK.channelMappingTable&&(XK=rK.channelMappingTable)}return tp("dOps",[wp(0),wp(wK),ip(iK),Ap(pK),pp(aK),wp(AK),...XK])},lp=KK=>{const wK=KK.info.decoderConfig?.description;oK(wK);const iK=EK(wK);return Rp("dfLa",0,0,[...iK.subarray(4)])},np=KK=>{const{littleEndian:wK,sampleSize:iK}=Di(KK.track.source._codec);return Rp("pcmC",0,0,[wp(+wK),wp(8*iK)])},Bp=KK=>{oK(KK.info.primingPacket);const wK=(KK=>{if(KK.length<7)return null;if(11!==KK[0]||119!==KK[1])return null;const wK=new Iw(KK);wK.skipBits(16),wK.skipBits(16);const iK=wK.readBits(2);if(3===iK)return null;const pK=wK.readBits(6),aK=wK.readBits(5);if(aK>8)return null;const AK=wK.readBits(3),XK=wK.readBits(3);return 0!==(1&XK)&&1!==XK&&wK.skipBits(2),0!==(4&XK)&&wK.skipBits(2),2===XK&&wK.skipBits(2),{fscod:iK,bsid:aK,bsmod:AK,acmod:XK,lfeon:wK.readBits(1),bitRateCode:Math.floor(pK/2)}})(KK.info.primingPacket.data);if(!wK)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const iK=new Uint8Array(3),pK=new Iw(iK);return pK.writeBits(2,wK.fscod),pK.writeBits(5,wK.bsid),pK.writeBits(3,wK.bsmod),pK.writeBits(3,wK.acmod),pK.writeBits(1,wK.lfeon),pK.writeBits(5,wK.bitRateCode),pK.writeBits(5,0),tp("dac3",[...iK])},Ka=KK=>{oK(KK.info.primingPacket);const wK=(KK=>{if(KK.length<6)return null;if(11!==KK[0]||119!==KK[1])return null;const wK=new Iw(KK);wK.skipBits(16);const iK=wK.readBits(2);if(wK.skipBits(3),0!==iK&&2!==iK)return null;const pK=wK.readBits(11),aK=wK.readBits(2);let AK,XK=0;3===aK?(XK=wK.readBits(2),AK=3):AK=wK.readBits(2);const VK=wK.readBits(3),rK=wK.readBits(1),QK=wK.readBits(5);if(QK<11||QK>16)return null;const WK=Xi[AK];let UK;return UK=aK<3?Mw[aK]/1e3:Ow[XK]/1e3,{dataRate:Math.round((pK+1)*UK/(16*WK)),substreams:[{fscod:aK,fscod2:XK,bsid:QK,bsmod:0,acmod:VK,lfeon:rK,numDepSub:0,chanLoc:0}]}})(KK.info.primingPacket.data);if(!wK)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let iK=16;for(const XK of wK.substreams)iK+=23,XK.numDepSub>0?iK+=9:iK+=1;const pK=Math.ceil(iK/8),aK=new Uint8Array(pK),AK=new Iw(aK);AK.writeBits(13,wK.dataRate),AK.writeBits(3,wK.substreams.length-1);for(const XK of wK.substreams)AK.writeBits(2,XK.fscod),AK.writeBits(5,XK.bsid),AK.writeBits(1,0),AK.writeBits(1,0),AK.writeBits(3,XK.bsmod),AK.writeBits(3,XK.acmod),AK.writeBits(1,XK.lfeon),AK.writeBits(3,0),AK.writeBits(4,XK.numDepSub),XK.numDepSub>0?AK.writeBits(9,XK.chanLoc):AK.writeBits(1,0);return tp("dec3",[...aK])},wa=KK=>{oK(KK.info.primingPacket);const wK=ti(KK.info.primingPacket.data);if(!wK)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return tp("ddts",[...Pi(wK)])},ia=(KK,wK)=>tp(KK,[Array(6).fill(0),ip(1)],[oa[wK.track.source._codec](wK),Zp(wK)]),pa=KK=>Rp("stts",0,0,[Ap(KK.timeToSampleTable.length),KK.timeToSampleTable.map((KK=>[Ap(KK.sampleCount),Ap(KK.sampleDelta)]))]),aa=KK=>{if(KK.samples.every((KK=>"key"===KK.type)))return null;const wK=[...KK.samples.entries()].filter((KK=>{let[,wK]=KK;return"key"===wK.type}));return Rp("stss",0,0,[Ap(wK.length),wK.map((KK=>{let[wK]=KK;return Ap(wK+1)}))])},Aa=KK=>Rp("stsc",0,0,[Ap(KK.compactlyCodedChunkTable.length),KK.compactlyCodedChunkTable.map((KK=>[Ap(KK.firstChunk),Ap(KK.samplesPerChunk),Ap(1)]))]),Xa=KK=>{if("audio"===KK.type&&KK.info.requiresPcmTransformation){const{sampleSize:wK}=Di(KK.track.source._codec);return Rp("stsz",0,0,[Ap(wK*KK.info.numberOfChannels),Ap(KK.samples.reduce(((wK,iK)=>wK+na(iK.duration,KK.timescale)),0))])}return Rp("stsz",0,0,[Ap(0),Ap(KK.samples.length),KK.samples.map((KK=>Ap(KK.size)))])},Va=KK=>KK.finalizedChunks.length>0&&SK(KK.finalizedChunks).offset>=2**32?Rp("co64",0,0,[Ap(KK.finalizedChunks.length),KK.finalizedChunks.map((KK=>Vp(KK.offset)))]):Rp("stco",0,0,[Ap(KK.finalizedChunks.length),KK.finalizedChunks.map((KK=>Ap(KK.offset)))]),ra=KK=>Rp("ctts",1,0,[Ap(KK.compositionTimeOffsetTable.length),KK.compositionTimeOffsetTable.map((KK=>[Ap(KK.sampleCount),Xp(KK.sampleCompositionTimeOffset)]))]),Qa=KK=>{let wK=1/0,iK=-1/0,pK=1/0,aK=-1/0;oK(KK.compositionTimeOffsetTable.length>0),oK(KK.samples.length>0);for(let XK=0;XK<KK.compositionTimeOffsetTable.length;XK++){const pK=KK.compositionTimeOffsetTable[XK];wK=Math.min(wK,pK.sampleCompositionTimeOffset),iK=Math.max(iK,pK.sampleCompositionTimeOffset)}for(let XK=0;XK<KK.samples.length;XK++){const wK=KK.samples[XK];pK=Math.min(pK,na(wK.timestamp,KK.timescale)),aK=Math.max(aK,na(wK.timestamp+wK.duration,KK.timescale))}const AK=Math.max(-wK,0);return aK>=2**31?null:Rp("cslg",0,0,[Xp(AK),Xp(wK),Xp(iK),Xp(pK),Xp(aK)])},Wa=KK=>tp("mvex",void 0,KK.map(Ua)),Ua=KK=>Rp("trex",0,0,[Ap(KK.track.id),Ap(1),Ap(0),Ap(0),Ap(0)]),va=(KK,wK)=>tp("moof",void 0,[sa(KK),...wK.map(ta)]),sa=KK=>Rp("mfhd",0,0,[Ap(KK)]),ja=KK=>{let wK=0,iK=0;const pK="delta"===KK.type;return iK|=+pK,wK|=pK?1:2,wK<<24|iK<<16},ta=KK=>tp("traf",void 0,[Ra(KK),ca(KK),Pa(KK)]),Ra=KK=>{oK(KK.currentChunk);let wK=0;wK|=8,wK|=16,wK|=32,wK|=131072;const iK=KK.currentChunk.samples[1]??KK.currentChunk.samples[0],pK={duration:iK.timescaleUnitsToNextSample,size:iK.size,flags:ja(iK)};return Rp("tfhd",0,131128,[Ap(KK.track.id),Ap(pK.duration),Ap(pK.size),Ap(pK.flags)])},ca=KK=>(oK(KK.currentChunk),Rp("tfdt",1,0,[Vp(na(KK.currentChunk.startTimestamp,KK.timescale))])),Pa=KK=>{oK(KK.currentChunk);const wK=KK.currentChunk.samples.map((KK=>KK.timescaleUnitsToNextSample)),iK=KK.currentChunk.samples.map((KK=>KK.size)),pK=KK.currentChunk.samples.map(ja),aK=KK.currentChunk.samples.map((wK=>na(wK.timestamp-wK.decodeTimestamp,KK.timescale))),AK=new Set(wK),XK=new Set(iK),VK=new Set(pK),rK=new Set(aK),QK=2===VK.size&&pK[0]!==pK[1],WK=AK.size>1,UK=XK.size>1,vK=!QK&&VK.size>1,sK=rK.size>1||[...rK].some((KK=>0!==KK));let jK=0;return jK|=1,jK|=4*+QK,jK|=256*+WK,jK|=512*+UK,jK|=1024*+vK,jK|=2048*+sK,Rp("trun",1,jK,[Ap(KK.currentChunk.samples.length),Ap(KK.currentChunk.offset-KK.currentChunk.moofOffset||0),QK?Ap(pK[0]):[],KK.currentChunk.samples.map(((KK,AK)=>[WK?Ap(wK[AK]):[],UK?Ap(iK[AK]):[],vK?Ap(pK[AK]):[],sK?Xp(aK[AK]):[]]))])},ua=KK=>Rp("tfra",1,0,[Ap(KK.track.id),Ap(63),Ap(KK.finalizedChunks.length),KK.finalizedChunks.map((wK=>[Vp(na(wK.samples[0].timestamp,KK.timescale)),Vp(wK.moofOffset),Ap(wK.trafIndex+1),Ap(1),Ap(1)]))]),Ya=()=>Rp("mfro",0,0,[Ap(0)]),qa=()=>tp("vtte"),ga=(KK,wK,iK,pK,aK)=>tp("vttc",void 0,[null!==aK?tp("vsid",[Xp(aK)]):null,null!==iK?tp("iden",[...nK.encode(iK)]):null,null!==wK?tp("ctim",[...nK.encode(li(wK))]):null,null!==pK?tp("sttg",[...nK.encode(pK)]):null,tp("payl",[...nK.encode(KK)])]),Ia=KK=>tp("vtta",[...nK.encode(KK)]),La=KK=>{const wK=[],iK=KK.format._options.metadataFormat??"auto",pK=KK.output._metadataTags;if("mdir"===iK||"auto"===iK&&!KK.isQuickTime){const KK=Ca(pK);KK&&wK.push(KK)}else if("mdta"===iK){const KK=Da(pK);KK&&wK.push(KK)}else("udta"===iK||"auto"===iK&&KK.isQuickTime)&&Ha(wK,KK.output._metadataTags);return 0===wK.length?null:tp("udta",void 0,wK)},Ha=(KK,wK)=>{for(const{key:iK,value:pK}of jw(wK))switch(iK){case"title":KK.push(ha("\\xa9nam",pK));break;case"description":KK.push(ha("\\xa9des",pK));break;case"artist":KK.push(ha("\\xa9ART",pK));break;case"album":KK.push(ha("\\xa9alb",pK));break;case"albumArtist":KK.push(ha("albr",pK));break;case"genre":KK.push(ha("\\xa9gen",pK));break;case"date":KK.push(ha("\\xa9day",pK.toISOString().slice(0,10)));break;case"comment":KK.push(ha("\\xa9cmt",pK));break;case"lyrics":KK.push(ha("\\xa9lyr",pK));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Xw(iK)}if(wK.raw)for(const iK in wK.raw){const pK=wK.raw[iK];null==pK||4!==iK.length||KK.some((KK=>KK.type===iK))||("string"===typeof pK?KK.push(ha(iK,pK)):pK instanceof Uint8Array&&KK.push(tp(iK,Array.from(pK))))}},ha=(KK,wK)=>{const iK=nK.encode(wK);return tp(KK,[ip(iK.length),ip(Fa("und")),Array.from(iK)])},Na={"image/jpeg":13,"image/png":14,"image/bmp":27},ba=(KK,wK)=>{const iK=[];for(const{key:pK,value:aK}of jw(KK))switch(pK){case"title":iK.push({key:wK?"title":"\\xa9nam",value:Ja(aK)});break;case"description":iK.push({key:wK?"description":"\\xa9des",value:Ja(aK)});break;case"artist":iK.push({key:wK?"artist":"\\xa9ART",value:Ja(aK)});break;case"album":iK.push({key:wK?"album":"\\xa9alb",value:Ja(aK)});break;case"albumArtist":iK.push({key:wK?"album_artist":"aART",value:Ja(aK)});break;case"comment":iK.push({key:wK?"comment":"\\xa9cmt",value:Ja(aK)});break;case"genre":iK.push({key:wK?"genre":"\\xa9gen",value:Ja(aK)});break;case"beatsPerMinute":wK||iK.push({key:"tmpo",value:tp("data",[Ap(21),Ap(0),ip(aK)])});break;case"lyrics":iK.push({key:wK?"lyrics":"\\xa9lyr",value:Ja(aK)});break;case"date":iK.push({key:wK?"date":"\\xa9day",value:Ja(aK.toISOString().slice(0,10))});break;case"images":for(const KK of aK)"coverFront"===KK.kind&&iK.push({key:"covr",value:tp("data",[Ap(Na[KK.mimeType]??0),Ap(0),Array.from(KK.data)])});break;case"trackNumber":if(wK){const wK=void 0!==KK.tracksTotal?`${aK}/${KK.tracksTotal}`:aK.toString();iK.push({key:"track",value:Ja(wK)})}else iK.push({key:"trkn",value:tp("data",[Ap(0),Ap(0),ip(0),ip(aK),ip(KK.tracksTotal??0),ip(0)])});break;case"discNumber":wK||iK.push({key:"disc",value:tp("data",[Ap(0),Ap(0),ip(0),ip(aK),ip(KK.discsTotal??0),ip(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Xw(pK)}if(KK.raw)for(const pK in KK.raw){const aK=KK.raw[pK];null==aK||!wK&&4!==pK.length||iK.some((KK=>KK.key===pK))||("string"===typeof aK?iK.push({key:pK,value:Ja(aK)}):aK instanceof Uint8Array?iK.push({key:pK,value:tp("data",[Ap(0),Ap(0),Array.from(aK)])}):aK instanceof qw&&iK.push({key:pK,value:tp("data",[Ap(Na[aK.mimeType]??0),Ap(0),Array.from(aK.data)])}))}return iK},Ca=KK=>{const wK=ba(KK,!1);return 0===wK.length?null:Rp("meta",0,0,void 0,[Dp(!1,"mdir","","appl"),tp("ilst",void 0,wK.map((KK=>tp(KK.key,void 0,[KK.value]))))])},Da=KK=>{const wK=ba(KK,!0);return 0===wK.length?null:tp("meta",void 0,[Dp(!1,"mdta",""),Rp("keys",0,0,[Ap(wK.length)],wK.map((KK=>tp("mdta",[...nK.encode(KK.key)])))),tp("ilst",void 0,wK.map(((KK,wK)=>{const iK=String.fromCharCode(...Ap(wK+1));return tp(iK,void 0,[KK.value])})))])},Ja=KK=>tp("data",[Ap(1),Ap(0),...nK.encode(KK)]),Ma=(KK,wK)=>{switch(KK){case"avc":return wK.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return wK}},Oa={avc:KK=>KK.info.decoderConfig&&tp("avcC",[...EK(KK.info.decoderConfig.description)]),hevc:KK=>KK.info.decoderConfig&&tp("hvcC",[...EK(KK.info.decoderConfig.description)]),vp8:zp,vp9:zp,av1:KK=>tp("av1C",bi(KK.info.decoderConfig.codec)),prores:null},da=(KK,wK,iK)=>{switch(KK){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return wK}if(iK)switch(KK){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(KK){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},fa=(KK,wK)=>{switch(KK){case"aac":case"mp3":case"vorbis":return mp;case"opus":return kp;case"flac":return lp;case"ac3":return Bp;case"eac3":return Ka;case"dts":return wa}if(wK)switch(KK){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Tp}else switch(KK){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return np}return null},ea={webvtt:"wvtt"},oa={webvtt:KK=>tp("vttC",[...nK.encode(KK.info.config.description)])},Fa=KK=>{oK(3===KK.length);let wK=0;for(let iK=0;iK<3;iK++)wK<<=5,wK+=KK.charCodeAt(iK)-96;return wK};class Za{constructor(KK,wK){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,KK._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=KK,KK._setMonotonicity(wK),KK._writerAcquired=!0}start(){oK(!this.started),this.target._start(),this.started=!0}write(KK){oK(this.started&&!this.finalized),this.maybeTrackWrites(KK),this.target._write(KK,this.pos),this.pos+=KK.byteLength}seek(KK){this.pos=KK}getPos(){return this.pos}async flush(){return oK(this.started&&!this.finalized),this.target._flush()}async finalize(){oK(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(KK){if(!this.trackedWrites)return;let wK=this.getPos();if(wK<this.trackedStart){if(wK+KK.byteLength<=this.trackedStart)return;KK=KK.subarray(this.trackedStart-wK),wK=0}const iK=wK+KK.byteLength-this.trackedStart;let pK=this.trackedWrites.byteLength;for(;pK<iK;)pK*=2;if(pK!==this.trackedWrites.byteLength){const KK=new Uint8Array(pK);KK.set(this.trackedWrites,0),this.trackedWrites=KK}this.trackedWrites.set(KK,wK-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,wK+KK.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const KK={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,KK}}iK(7);class xa extends uw{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(KK){!1!==this._monotonicity&&(this._monotonicity=KK)}_dispatchWrite(KK,wK){this.onwrite?.(KK,wK),this._emit("write",{start:KK,end:wK})}slice(KK){if(!Number.isInteger(KK)||KK<0)throw new TypeError("offset must be a non-negative integer.");return new Ta(this,KK)}}const ya=65536,za=2**32;class Sa extends xa{constructor(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!KK||"object"!==typeof KK)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==KK.onFinalize&&"function"!==typeof KK.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=KK,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(ya,{maxByteLength:za})}catch{this._buffer=new ArrayBuffer(ya),this._supportsResize=!1}else this._buffer=new ArrayBuffer(ya);this._bytes=new Uint8Array(this._buffer)}_ensureSize(KK){let wK=this._buffer.byteLength;for(;wK<KK;)wK*=2;if(wK!==this._buffer.byteLength){if(wK>za)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(wK);else{const KK=new ArrayBuffer(wK),iK=new Uint8Array(KK);iK.set(this._bytes,0),this._buffer=KK,this._bytes=iK}}}_start(){}_write(KK,wK){this._ensureSize(wK+KK.byteLength),this._bytes.set(KK,wK),this._maxPos=Math.max(this._maxPos,wK+KK.byteLength),this._dispatchWrite(wK,wK+KK.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(KK,wK){return this._bytes.slice(KK,wK)}}class ma extends xa{_start(){}_write(KK,wK){this._dispatchWrite(wK,wK+KK.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Ta extends xa{constructor(KK,wK){super(),this._baseTarget=KK,this._offset=wK}_start(){}_write(KK,wK){this._baseTarget._write(KK,this._offset+wK),this._dispatchWrite(wK,wK+KK.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(KK){super._setMonotonicity(KK),this._baseTarget._setMonotonicity(KK)}}class Ga{constructor(KK,wK){if(this.rootPath=KK,this.getTarget=wK,"string"!==typeof KK)throw new TypeError("rootPath must be a string.");if("function"!==typeof wK)throw new TypeError("getTarget must be a function.")}}const Ea=KK=>{const wK=KK.filePos,iK=mi(KK,9),pK=new Iw(iK);if(4095!==pK.readBits(12))return null;pK.skipBits(1);if(0!==pK.readBits(2))return null;const aK=pK.readBits(1),AK=pK.readBits(2)+1,XK=pK.readBits(4);if(15===XK)return null;pK.skipBits(1);const VK=pK.readBits(3);if(0===VK)throw new Error("ADTS frames with channel configuration 0 are not supported.");pK.skipBits(1),pK.skipBits(1),pK.skipBits(1),pK.skipBits(1);const rK=pK.readBits(13);pK.skipBits(11);const QK=pK.readBits(2)+1;if(1!==QK)throw new Error("ADTS frames with more than one AAC frame are not supported.");let WK=null;return 1===aK?KK.filePos-=2:WK=pK.readBits(16),{objectType:AK,samplingFrequencyIndex:XK,channelConfiguration:VK,frameLength:rK,numberOfAacFrames:QK,crcCheck:WK,startPos:wK}},ka=57600,la=KK=>{const wK={},iK=KK.track;return void 0!==iK.metadata.name&&(wK.name=iK.metadata.name),wK},na=function(KK,wK){const iK=KK*wK;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(iK):iK},Ba=KK=>{if(0===KK.samples.length)return 0;let wK=1/0,iK=-1/0;for(let pK=0;pK<KK.samples.length;pK++){const aK=KK.samples[pK];aK.timestamp<wK&&(wK=aK.timestamp),aK.timestamp+aK.duration>iK&&(iK=aK.timestamp+aK.duration)}return wK===1/0?0:iK-wK};class KA extends Ei{constructor(KK,wK){super(KK),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Sa,this.auxWriter=new Za(this.auxTarget,!1),this.auxBoxWriter=new ni(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Aw(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=wK,this.formatOptions={...wK._options},this.isQuickTime=wK instanceof IA,this.isCmaf=wK instanceof gA,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(wK instanceof gA?1/0:1),this.auxWriter.start()}async start(){const KK=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((KK=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:KK instanceof Sa)),this.boxWriter=new ni(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Sa&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const KK=await this.output._getInitTarget(),wK=new Za(KK,!0);wK.start(),this.initWriter=wK,this.initBoxWriter=new ni(wK)}const wK=this.output.tracks.some((KK=>KK.isVideoTrack()&&"avc"===KK.source._codec));{const KK=this.initBoxWriter??this.boxWriter;if(oK(KK),this.formatOptions.onFtyp&&KK.writer.startTrackingWrites(),KK.writeBox((KK=>{const wK=512;return KK.isQuickTime?tp("ftyp",[sp("qt  "),Ap(wK),sp("qt  ")]):KK.fragmented?KK.cmaf?tp("ftyp",[sp("iso5"),Ap(wK),sp("iso5"),sp("iso6"),sp("mp41"),sp("cmfc"),sp("dash")]):tp("ftyp",[sp("iso5"),Ap(wK),sp("iso5"),sp("iso6"),sp("mp41")]):tp("ftyp",[sp("isom"),Ap(wK),sp("isom"),KK.holdsAvc?sp("avc1"):[],sp("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:wK,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:wK,start:iK}=KK.writer.stopTrackingWrites();this.formatOptions.onFtyp(wK,iK)}this.ftypSize=KK.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const iK of this.output.tracks)if(void 0===iK.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(oK(this.writer),oK(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Yp(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const iK of this.output.tracks)iK.isVideoTrack()&&iK.metadata.decoderConfig?this.getVideoTrackData(iK,iK.metadata.primingPacket??null,{decoderConfig:iK.metadata.decoderConfig}):iK.isAudioTrack()&&iK.metadata.decoderConfig&&this.getAudioTrackData(iK,iK.metadata.primingPacket??null,{decoderConfig:iK.metadata.decoderConfig});KK()}allTracksAreKnown(){for(const KK of this.output.tracks)if(!KK.source._closed&&!this.trackDatas.some((wK=>wK.track===KK)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const KK=this.trackDatas.map((KK=>{if("video"===KK.type)return KK.info.decoderConfig.codec;if("audio"===KK.type)return KK.info.decoderConfig.codec;return{webvtt:"wvtt"}[KK.track.source._codec]}));return(KK=>{let wK=(KK.hasVideo?"video/":KK.hasAudio?"audio/":"application/")+(KK.isQuickTime?"quicktime":"mp4");KK.codecStrings.length>0&&(wK+=`; codecs="${[...new Set(KK.codecStrings)].join(", ")}"`);return wK})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((KK=>"video"===KK.type)),hasAudio:this.trackDatas.some((KK=>"audio"===KK.type)),codecStrings:KK})}getVideoTrackData(KK,wK,iK){const pK=this.trackDatas.find((wK=>wK.track===KK));if(pK)return pK;oi(iK,KK.source._codec),oK(iK),oK(iK.decoderConfig);const aK={...iK.decoderConfig};oK(void 0!==aK.codedWidth),oK(void 0!==aK.codedHeight);let AK=!1;if("avc"!==KK.source._codec||aK.description){if("hevc"===KK.source._codec&&!aK.description){if(!wK)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const KK=Gw(wK.data);if(!KK)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");aK.description=(KK=>{const wK=[];wK.push(KK.configurationVersion),wK.push((3&KK.generalProfileSpace)<<6|(1&KK.generalTierFlag)<<5|31&KK.generalProfileIdc),wK.push(KK.generalProfileCompatibilityFlags>>>24&255),wK.push(KK.generalProfileCompatibilityFlags>>>16&255),wK.push(KK.generalProfileCompatibilityFlags>>>8&255),wK.push(255&KK.generalProfileCompatibilityFlags),wK.push(...KK.generalConstraintIndicatorFlags),wK.push(255&KK.generalLevelIdc),wK.push(240|KK.minSpatialSegmentationIdc>>8&15),wK.push(255&KK.minSpatialSegmentationIdc),wK.push(252|3&KK.parallelismType),wK.push(252|3&KK.chromaFormatIdc),wK.push(248|7&KK.bitDepthLumaMinus8),wK.push(248|7&KK.bitDepthChromaMinus8),wK.push(KK.avgFrameRate>>8&255),wK.push(255&KK.avgFrameRate),wK.push((3&KK.constantFrameRate)<<6|(7&KK.numTemporalLayers)<<3|(1&KK.temporalIdNested)<<2|3&KK.lengthSizeMinusOne),wK.push(255&KK.arrays.length);for(const iK of KK.arrays){wK.push((1&iK.arrayCompleteness)<<7|63&iK.nalUnitType),wK.push(iK.nalUnits.length>>8&255),wK.push(255&iK.nalUnits.length);for(const KK of iK.nalUnits){wK.push(KK.length>>8&255),wK.push(255&KK.length);for(let iK=0;iK<KK.length;iK++)wK.push(KK[iK])}}return new Uint8Array(wK)})(KK),AK=!0}}else{if(!wK)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const KK=yw(wK.data);if(!KK)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");aK.description=(KK=>{const wK=[];wK.push(KK.configurationVersion),wK.push(KK.avcProfileIndication),wK.push(KK.profileCompatibility),wK.push(KK.avcLevelIndication),wK.push(252|3&KK.lengthSizeMinusOne),wK.push(224|31&KK.sequenceParameterSets.length);for(const iK of KK.sequenceParameterSets){const KK=iK.byteLength;wK.push(KK>>8),wK.push(255&KK);for(let pK=0;pK<KK;pK++)wK.push(iK[pK])}wK.push(KK.pictureParameterSets.length);for(const iK of KK.pictureParameterSets){const KK=iK.byteLength;wK.push(KK>>8),wK.push(255&KK);for(let pK=0;pK<KK;pK++)wK.push(iK[pK])}if((100===KK.avcProfileIndication||110===KK.avcProfileIndication||122===KK.avcProfileIndication||144===KK.avcProfileIndication)&&null!==KK.chromaFormat){oK(null!==KK.bitDepthLumaMinus8),oK(null!==KK.bitDepthChromaMinus8),oK(null!==KK.sequenceParameterSetExt),wK.push(252|3&KK.chromaFormat),wK.push(248|7&KK.bitDepthLumaMinus8),wK.push(248|7&KK.bitDepthChromaMinus8),wK.push(KK.sequenceParameterSetExt.length);for(const iK of KK.sequenceParameterSetExt){const KK=iK.byteLength;wK.push(KK>>8),wK.push(255&KK);for(let pK=0;pK<KK;pK++)wK.push(iK[pK])}}return new Uint8Array(wK)})(KK),AK=!0}const XK=((KK,wK)=>{const iK=KK<0?-1:1;let pK=0,aK=1,AK=1,XK=0,VK=KK=Math.abs(KK);for(;;){const KK=Math.floor(VK),rK=KK*AK+pK,QK=KK*XK+aK;if(QK>wK)return{num:iK*AK,den:XK};if(pK=AK,aK=XK,AK=rK,XK=QK,VK=1/(VK-KK),!isFinite(VK))break}return{num:iK*AK,den:XK}})(1/(KK.metadata.frameRate??ka),1e6).den,VK=aK.displayAspectWidth,rK=aK.displayAspectHeight,QK=void 0===VK||void 0===rK?{num:1,den:1}:Rw({num:VK*aK.codedHeight,den:rK*aK.codedWidth}),WK="ap4h"===aK.codec||"ap4x"===aK.codec,UK={muxer:this,track:KK,type:"video",info:{width:aK.codedWidth,height:aK.codedHeight,pixelAspectRatio:QK,decoderConfig:aK,requiresAnnexBTransformation:AK,hasAlphaChannel:WK},timescale:XK,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:KK.source._nominalBitrate??KK.metadata.averageBitrate??0,maxBitrate:KK.source._nominalBitrate??KK.metadata.bitrate??0};return this.trackDatas.push(UK),this.trackDatas.sort(((KK,wK)=>KK.track.id-wK.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),UK}getAudioTrackData(KK,wK,iK){const pK=this.trackDatas.find((wK=>wK.track===KK));if(pK)return pK;Zi(iK,KK.source._codec),oK(iK),oK(iK.decoderConfig);const aK={...iK.decoderConfig};let AK=!1;if("aac"===KK.source._codec&&!aK.description){if(!wK)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const KK=Ea(zi.tempFromBytes(wK.data));if(!KK)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const iK=Lw[KK.samplingFrequencyIndex],pK=Hw[KK.channelConfiguration];if(void 0===iK||void 0===pK)throw new Error("Invalid ADTS frame header.");aK.description=hw({objectType:KK.objectType,outputSampleRate:iK,outputNumberOfChannels:pK}),AK=!0}if(!wK){if("ac3"===KK.source._codec||"eac3"===KK.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===KK.source._codec)throw new Error("DTS requires a priming packet.")}const XK={muxer:this,track:KK,type:"audio",info:{numberOfChannels:iK.decoderConfig.numberOfChannels,sampleRate:iK.decoderConfig.sampleRate,decoderConfig:aK,requiresPcmTransformation:!this.isFragmented&&Yi.includes(KK.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:AK,primingPacket:wK},timescale:aK.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:KK.source._nominalBitrate??KK.metadata.averageBitrate??0,maxBitrate:KK.source._nominalBitrate??KK.metadata.bitrate??0};return this.trackDatas.push(XK),this.trackDatas.sort(((KK,wK)=>KK.track.id-wK.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),XK}getSubtitleTrackData(KK,wK){const iK=this.trackDatas.find((wK=>wK.track===KK));if(iK)return iK;xi(wK),oK(wK),oK(wK.config);const pK={muxer:this,track:KK,type:"subtitle",info:{config:wK.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:KK.source._nominalBitrate??KK.metadata.averageBitrate??0,maxBitrate:KK.source._nominalBitrate??KK.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(pK),this.trackDatas.sort(((KK,wK)=>KK.track.id-wK.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pK}async addEncodedVideoPacket(KK,wK,iK){const pK=await this.mutex.acquire();try{const pK=this.getVideoTrackData(KK,wK,iK);let aK=wK.data;if(pK.info.requiresAnnexBTransformation){const KK=[...ow(aK)].map((KK=>aK.subarray(KK.offset,KK.offset+KK.length)));if(0===KK.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");aK=xw(KK,4)}this.validateTimestamp(pK.track,wK.timestamp,"key"===wK.type);const AK=this.createSampleForTrack(pK,aK,wK.timestamp,wK.duration,wK.type);await this.registerSample(pK,AK)}finally{pK()}}async addEncodedAudioPacket(KK,wK,iK){const pK=await this.mutex.acquire();try{const pK=this.getAudioTrackData(KK,wK,iK);let aK=wK.data;if(pK.info.requiresAdtsStripping){const KK=Ea(zi.tempFromBytes(aK));if(!KK)throw new Error("Expected ADTS frame, didn\'t get one.");const wK=null===KK.crcCheck?7:9;aK=aK.subarray(wK)}this.validateTimestamp(pK.track,wK.timestamp,"key"===wK.type);let AK=wK.timestamp,XK=wK.duration;if(pK.info.requiresPcmTransformation){const KK=Di(pK.info.decoderConfig.codec).sampleSize*pK.info.numberOfChannels;if(XK=aK.byteLength/KK/pK.info.sampleRate,null!==pK.info.expectedNextPcmPacketTimestamp){const KK=AK-pK.info.expectedNextPcmPacketTimestamp;if(KK<.01)AK=pK.info.expectedNextPcmPacketTimestamp;else{const wK=await this.padWithSilence(pK,pK.info.expectedNextPcmPacketTimestamp,KK);AK=pK.info.expectedNextPcmPacketTimestamp+wK}}pK.info.expectedNextPcmPacketTimestamp=AK+XK}const VK=this.createSampleForTrack(pK,aK,AK,XK,wK.type);await this.registerSample(pK,VK)}finally{pK()}}async padWithSilence(KK,wK,iK){const pK=na(iK,KK.timescale);if(iK=pK/KK.timescale,pK>0){const{sampleSize:aK,silentValue:AK}=Di(KK.info.decoderConfig.codec),XK=pK*KK.info.numberOfChannels,VK=new Uint8Array(aK*XK).fill(AK),rK=this.createSampleForTrack(KK,new Uint8Array(VK.buffer),wK,iK,"key");await this.registerSample(KK,rK)}return iK}async addSubtitleCue(KK,wK,iK){const pK=await this.mutex.acquire();try{const pK=this.getSubtitleTrackData(KK,iK);this.validateTimestamp(pK.track,wK.timestamp,!0),"webvtt"===KK.source._codec&&(pK.cueQueue.push(wK),await this.processWebVTTCues(pK,wK.timestamp))}finally{pK()}}async processWebVTTCues(KK,wK){for(;KK.cueQueue.length>0;){KK.lastCueEndTimestamp??=Math.min(0,KK.cueQueue[0].timestamp);const iK=new Set([]);for(const rK of KK.cueQueue)oK(rK.timestamp<=wK),oK(KK.lastCueEndTimestamp<=rK.timestamp+rK.duration),iK.add(Math.max(rK.timestamp,KK.lastCueEndTimestamp)),iK.add(rK.timestamp+rK.duration);const pK=[...iK].sort(((KK,wK)=>KK-wK)),aK=pK[0],AK=pK[1]??aK;if(wK<AK)break;if(KK.lastCueEndTimestamp<aK){this.auxWriter.seek(0);const wK=qa();this.auxBoxWriter.writeBox(wK);const iK=this.auxTarget._getSlice(0,this.auxWriter.getPos()),pK=this.createSampleForTrack(KK,iK,KK.lastCueEndTimestamp,aK-KK.lastCueEndTimestamp,"key");await this.registerSample(KK,pK),KK.lastCueEndTimestamp=aK}this.auxWriter.seek(0);for(let wK=0;wK<KK.cueQueue.length;wK++){const iK=KK.cueQueue[wK];if(iK.timestamp>=AK)break;ki.lastIndex=0;const pK=ki.test(iK.text),XK=iK.timestamp+iK.duration;let VK=KK.cueToSourceId.get(iK);if(void 0===VK&&AK<XK&&(VK=KK.nextSourceId++,KK.cueToSourceId.set(iK,VK)),iK.notes){const KK=Ia(iK.notes);this.auxBoxWriter.writeBox(KK)}const rK=ga(iK.text,pK?aK:null,iK.identifier??null,iK.settings??null,VK??null);this.auxBoxWriter.writeBox(rK),XK===AK&&KK.cueQueue.splice(wK--,1)}const XK=this.auxTarget._getSlice(0,this.auxWriter.getPos()),VK=this.createSampleForTrack(KK,XK,aK,AK-aK,"key");await this.registerSample(KK,VK),KK.lastCueEndTimestamp=AK}}createSampleForTrack(KK,wK,iK,pK,aK){return{timestamp:iK,decodeTimestamp:iK,duration:pK,data:wK,size:wK.byteLength,type:aK,timescaleUnitsToNextSample:na(pK,KK.timescale)}}processTimestamps(KK,wK){if(0===KK.timestampProcessingQueue.length)return;if("audio"===KK.type&&KK.info.requiresPcmTransformation){oK(!this.isFragmented),KK.startTimestampOffset??=KK.timestampProcessingQueue[0].timestamp;let wK=0;for(let iK=0;iK<KK.timestampProcessingQueue.length;iK++){const pK=KK.timestampProcessingQueue[iK];wK+=na(pK.duration,KK.timescale)}if(0===KK.timeToSampleTable.length)KK.timeToSampleTable.push({sampleCount:wK,sampleDelta:1});else{SK(KK.timeToSampleTable).sampleCount+=wK}return void(KK.timestampProcessingQueue.length=0)}const iK=KK.timestampProcessingQueue.map((KK=>KK.timestamp)).sort(((KK,wK)=>KK-wK));this.isFragmented?KK.startTimestampOffset??=Math.min(iK[0],0):KK.startTimestampOffset??=iK[0];for(let pK=0;pK<KK.timestampProcessingQueue.length;pK++){const wK=KK.timestampProcessingQueue[pK];wK.decodeTimestamp=iK[pK];const aK=na(wK.timestamp-wK.decodeTimestamp,KK.timescale),AK=na(wK.duration,KK.timescale);if(null!==KK.lastTimescaleUnits){oK(KK.lastSample);const iK=na(wK.decodeTimestamp,KK.timescale,!1),pK=Math.round(iK-KK.lastTimescaleUnits);if(oK(pK>=0),KK.lastTimescaleUnits+=pK,KK.lastSample.timescaleUnitsToNextSample=pK,!this.isFragmented){let wK=SK(KK.timeToSampleTable);if(oK(wK),1===wK.sampleCount){wK.sampleDelta=pK;const iK=KK.timeToSampleTable[KK.timeToSampleTable.length-2];iK&&iK.sampleDelta===pK&&(iK.sampleCount++,KK.timeToSampleTable.pop(),wK=iK)}else wK.sampleDelta!==pK&&(wK.sampleCount--,KK.timeToSampleTable.push(wK={sampleCount:1,sampleDelta:pK}));wK.sampleDelta===AK?wK.sampleCount++:KK.timeToSampleTable.push({sampleCount:1,sampleDelta:AK});const iK=SK(KK.compositionTimeOffsetTable);oK(iK),iK.sampleCompositionTimeOffset===aK?iK.sampleCount++:KK.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aK})}}else KK.lastTimescaleUnits=na(wK.decodeTimestamp,KK.timescale,!1),this.isFragmented||(KK.timeToSampleTable.push({sampleCount:1,sampleDelta:AK}),KK.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:aK}));KK.lastSample=wK}if(KK.timestampProcessingQueue.length=0,oK(KK.lastSample),oK(null!==KK.lastTimescaleUnits),void 0!==wK&&0===KK.lastSample.timescaleUnitsToNextSample){oK("key"===wK.type);const iK=na(wK.timestamp,KK.timescale,!1),pK=Math.round(iK-KK.lastTimescaleUnits);KK.lastSample.timescaleUnitsToNextSample=pK}}async registerSample(KK,wK){"key"===wK.type&&this.processTimestamps(KK,wK),KK.timestampProcessingQueue.push(wK),this.isFragmented?(KK.sampleQueue.push(wK),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(KK,wK):await this.addSampleToTrack(KK,wK)}async addSampleToTrack(KK,wK){if(!this.isFragmented&&(KK.samples.push(wK),"reserve"===this.fastStart)){const wK=KK.track.metadata.maximumPacketCount;if(oK(void 0!==wK),KK.samples.length>wK)throw new Error(`Track #${KK.track.id} has already reached the maximum packet count (${wK}). Either add less packets or increase the maximum packet count.`)}let iK=!1;if(KK.currentChunk){KK.currentChunk.startTimestamp=Math.min(KK.currentChunk.startTimestamp,wK.timestamp);const pK=wK.timestamp-KK.currentChunk.startTimestamp;if(this.isFragmented){const aK=this.trackDatas.every((iK=>{if(KK===iK)return"key"===wK.type;const pK=iK.sampleQueue[0];return pK?"key"===pK.type:iK.closed}));pK>=this.minimumFragmentDuration&&aK&&wK.timestamp>this.maxWrittenTimestamp&&(iK=!0,await this.finalizeFragment())}else iK=pK>=.5}else iK=!0;iK&&(KK.currentChunk&&await this.finalizeCurrentChunk(KK),KK.currentChunk={startTimestamp:wK.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),oK(KK.currentChunk),KK.currentChunk.samples.push(wK),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,wK.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,wK.timestamp+wK.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,wK.timestamp))}async finalizeCurrentChunk(KK){if(oK(!this.isFragmented),oK(this.writer),!KK.currentChunk)return;KK.finalizedChunks.push(KK.currentChunk),this.finalizedChunks.push(KK.currentChunk);let wK=KK.currentChunk.samples.length;if("audio"===KK.type&&KK.info.requiresPcmTransformation&&(wK=KK.currentChunk.samples.reduce(((wK,iK)=>wK+na(iK.duration,KK.timescale)),0)),0!==KK.compactlyCodedChunkTable.length&&SK(KK.compactlyCodedChunkTable).samplesPerChunk===wK||KK.compactlyCodedChunkTable.push({firstChunk:KK.finalizedChunks.length,samplesPerChunk:wK}),"in-memory"!==this.fastStart){KK.currentChunk.offset=this.writer.getPos();for(const wK of KK.currentChunk.samples)oK(wK.data),this.writer.write(wK.data),wK.data=null;await this.writer.flush()}else KK.currentChunk.offset=0}async interleaveSamples(){let KK=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(oK(this.isFragmented),KK||this.allTracksAreKnown())KK:for(;;){let wK=null,iK=1/0;for(const aK of this.trackDatas){if(!KK&&0===aK.sampleQueue.length&&!aK.closed)break KK;aK.sampleQueue.length>0&&aK.sampleQueue[0].timestamp<iK&&(wK=aK,iK=aK.sampleQueue[0].timestamp)}if(!wK)break;const pK=wK.sampleQueue.shift();await this.addSampleToTrack(wK,pK)}}async finalizeFragment(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(oK(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const KK=this.initBoxWriter??this.boxWriter;oK(KK),this.formatOptions.onMoov&&KK.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const wK=qp(this);if(KK.writeBox(wK),this.formatOptions.onMoov){const{data:wK,start:iK}=KK.writer.stopTrackingWrites();this.formatOptions.onMoov(wK,iK)}if(this.isCmaf){oK(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new ni(this.writer);const KK=this.boxWriter.measureBox(cp()),wK=this.boxWriter.measureBox(Pp(this,0));this.segmentHeaderSize=KK+wK,this.writer.seek(this.segmentHeaderSize)}}oK(this.writer),oK(this.boxWriter);const wK=this.trackDatas.filter((KK=>KK.currentChunk));if(0===wK.length)return void(KK&&await this.writer.flush());const iK=this.nextFragmentNumber++,pK=va(iK,wK),aK=this.writer.getPos(),AK=aK+this.boxWriter.measureBox(pK);let XK=AK+8,VK=1/0;for(let vK=0;vK<wK.length;vK++){const KK=wK[vK];oK(KK.currentChunk),oK(null!==KK.startTimestampOffset),KK.currentChunk.offset=XK,KK.currentChunk.moofOffset=aK,KK.currentChunk.trafIndex=vK,KK.currentChunk.startTimestamp-=KK.startTimestampOffset;for(const wK of KK.currentChunk.samples)XK+=wK.size,wK.timestamp-=KK.startTimestampOffset,wK.decodeTimestamp-=KK.startTimestampOffset;VK=Math.min(VK,KK.currentChunk.startTimestamp)}const rK=XK-AK,QK=rK>=2**32;if(QK)for(const vK of wK)vK.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const WK=va(iK,wK);if(this.boxWriter.writeBox(WK),this.formatOptions.onMoof){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(KK,wK,VK)}oK(this.writer.getPos()===AK),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const UK=Yp(QK);UK.size=rK,this.boxWriter.writeBox(UK),this.writer.seek(AK+(QK?16:8));for(const vK of wK)for(const KK of vK.currentChunk.samples)this.writer.write(KK.data),KK.data=null;if(this.formatOptions.onMdat){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(KK,wK)}for(const vK of wK)vK.finalizedChunks.push(vK.currentChunk),this.finalizedChunks.push(vK.currentChunk),vK.currentChunk=null;KK&&await this.writer.flush()}async registerSampleFastStartReserve(KK,wK){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(KK,wK)):KK.sampleQueue.push(wK)}async createFastStartReserveMdat(){oK(this.writer),oK(this.boxWriter),this.ensureOneEnabledTrack();const KK=qp(this),wK=this.boxWriter.measureBox(KK)+this.computeSampleTableSizeUpperBound()+4096;oK(null!==this.ftypSize),this.writer.seek(this.ftypSize+wK),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Yp(!0),this.boxWriter.writeBox(this.mdat);for(const iK of this.trackDatas){for(const KK of iK.sampleQueue)await this.addSampleToTrack(iK,KK);iK.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){oK("reserve"===this.fastStart);let KK=0;for(const wK of this.trackDatas){const iK=wK.track.metadata.maximumPacketCount;oK(void 0!==iK),KK+=8*Math.ceil(2/3*iK),KK+=4*iK,KK+=8*Math.ceil(2/3*iK),KK+=12*Math.ceil(2/3*iK),KK+=4*iK,KK+=8*iK}return KK}async onTrackClose(KK){const wK=await this.mutex.acquire(),iK=this.trackDatas.find((wK=>wK.track===KK));iK&&(iK.closed=!0,"subtitle"===iK.type&&"webvtt"===KK.source._codec&&await this.processWebVTTCues(iK,1/0),this.processTimestamps(iK)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),wK()}ensureOneEnabledTrack(){for(const KK of["video","audio","subtitle"]){const wK=this.trackDatas.filter((wK=>wK.type===KK));if(0===wK.length)continue;if(!wK.some((KK=>!1!==KK.track.metadata.disposition?.default))){const KK=wK[0];KK.track.metadata.disposition={...KK.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){oK(this.isFragmented);const KK=await this.mutex.acquire();try{for(const KK of this.trackDatas)"subtitle"===KK.type&&"webvtt"===KK.track.source._codec&&await this.processWebVTTCues(KK,1/0),this.processTimestamps(KK);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{KK()}}async finalize(){const KK=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const iK of this.trackDatas)iK.closed=!0,"subtitle"===iK.type&&"webvtt"===iK.track.source._codec&&await this.processWebVTTCues(iK,1/0),this.processTimestamps(iK);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const iK of this.trackDatas){await this.finalizeCurrentChunk(iK);const KK=Ba(iK);if(KK>0){let wK=0;for(const KK of iK.samples)wK+=KK.size;iK.avgBitrate=Math.round(8*wK/KK)}else iK.avgBitrate=0;let wK=0,pK=0,aK=0;for(let AK=0;AK<iK.samples.length;AK++){const KK=iK.samples[AK];for(pK+=KK.size;KK.decodeTimestamp-iK.samples[wK].decodeTimestamp>=1;)pK-=iK.samples[wK].size,wK++;aK=Math.max(aK,pK)}if(iK.maxBitrate=8*aK,null!==iK.startTimestampOffset)for(let AK=0;AK<iK.samples.length;AK++){const KK=iK.samples[AK];KK.timestamp-=iK.startTimestampOffset,KK.decodeTimestamp-=iK.startTimestampOffset}}if(oK(this.writer),oK(this.boxWriter),"in-memory"===this.fastStart){let KK;this.mdat=Yp(!1);for(let iK=0;iK<2;iK++){const wK=qp(this),iK=this.boxWriter.measureBox(wK);KK=this.boxWriter.measureBox(this.mdat);let pK=this.writer.getPos()+iK+KK;for(const aK of this.finalizedChunks){aK.offset=pK;for(const{data:wK}of aK.samples)oK(wK),pK+=wK.byteLength,KK+=wK.byteLength}if(pK<2**32)break;KK>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const wK=qp(this);if(this.boxWriter.writeBox(wK),this.formatOptions.onMoov){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(KK,wK)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=KK,this.boxWriter.writeBox(this.mdat);for(const iK of this.finalizedChunks)for(const KK of iK.samples)oK(KK.data),this.writer.write(KK.data),KK.data=null;if(this.formatOptions.onMdat){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(KK,wK)}}else if(this.isFragmented)if(this.isCmaf){const KK=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(cp()),this.boxWriter.writeBox(Pp(this,KK))}else{const KK=this.writer.getPos(),iK=(wK=this.trackDatas,tp("mfra",void 0,[...wK.map(ua),Ya()]));this.boxWriter.writeBox(iK);const pK=this.writer.getPos()-KK;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(pK)}else{oK(this.mdat);const KK=this.boxWriter.offsets.get(this.mdat);oK(void 0!==KK);const wK=this.writer.getPos()-KK;if(this.mdat.size=wK,this.mdat.largeSize=wK>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(KK,wK)}const iK=qp(this);if("reserve"===this.fastStart){oK(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(iK);const KK=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:KK})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(iK);if(this.formatOptions.onMoov){const{data:KK,start:wK}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(KK,wK)}}var wK;KK()}}var wA;!function(KK){KK[KK.EBML=440786851]="EBML",KK[KK.EBMLVersion=17030]="EBMLVersion",KK[KK.EBMLReadVersion=17143]="EBMLReadVersion",KK[KK.EBMLMaxIDLength=17138]="EBMLMaxIDLength",KK[KK.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",KK[KK.DocType=17026]="DocType",KK[KK.DocTypeVersion=17031]="DocTypeVersion",KK[KK.DocTypeReadVersion=17029]="DocTypeReadVersion",KK[KK.Void=236]="Void",KK[KK.Segment=408125543]="Segment",KK[KK.SeekHead=290298740]="SeekHead",KK[KK.Seek=19899]="Seek",KK[KK.SeekID=21419]="SeekID",KK[KK.SeekPosition=21420]="SeekPosition",KK[KK.Duration=17545]="Duration",KK[KK.Info=357149030]="Info",KK[KK.TimestampScale=2807729]="TimestampScale",KK[KK.MuxingApp=19840]="MuxingApp",KK[KK.WritingApp=22337]="WritingApp",KK[KK.Tracks=374648427]="Tracks",KK[KK.TrackEntry=174]="TrackEntry",KK[KK.TrackNumber=215]="TrackNumber",KK[KK.TrackUID=29637]="TrackUID",KK[KK.TrackType=131]="TrackType",KK[KK.FlagEnabled=185]="FlagEnabled",KK[KK.FlagDefault=136]="FlagDefault",KK[KK.FlagForced=21930]="FlagForced",KK[KK.FlagOriginal=21934]="FlagOriginal",KK[KK.FlagHearingImpaired=21931]="FlagHearingImpaired",KK[KK.FlagVisualImpaired=21932]="FlagVisualImpaired",KK[KK.FlagCommentary=21935]="FlagCommentary",KK[KK.FlagLacing=156]="FlagLacing",KK[KK.Name=21358]="Name",KK[KK.Language=2274716]="Language",KK[KK.LanguageBCP47=2274717]="LanguageBCP47",KK[KK.CodecID=134]="CodecID",KK[KK.CodecPrivate=25506]="CodecPrivate",KK[KK.CodecDelay=22186]="CodecDelay",KK[KK.SeekPreRoll=22203]="SeekPreRoll",KK[KK.DefaultDuration=2352003]="DefaultDuration",KK[KK.Video=224]="Video",KK[KK.PixelWidth=176]="PixelWidth",KK[KK.PixelHeight=186]="PixelHeight",KK[KK.DisplayWidth=21680]="DisplayWidth",KK[KK.DisplayHeight=21690]="DisplayHeight",KK[KK.DisplayUnit=21682]="DisplayUnit",KK[KK.AlphaMode=21440]="AlphaMode",KK[KK.Audio=225]="Audio",KK[KK.SamplingFrequency=181]="SamplingFrequency",KK[KK.Channels=159]="Channels",KK[KK.BitDepth=25188]="BitDepth",KK[KK.SimpleBlock=163]="SimpleBlock",KK[KK.BlockGroup=160]="BlockGroup",KK[KK.Block=161]="Block",KK[KK.BlockAdditions=30113]="BlockAdditions",KK[KK.BlockMore=166]="BlockMore",KK[KK.BlockAdditional=165]="BlockAdditional",KK[KK.BlockAddID=238]="BlockAddID",KK[KK.BlockDuration=155]="BlockDuration",KK[KK.ReferenceBlock=251]="ReferenceBlock",KK[KK.Cluster=524531317]="Cluster",KK[KK.Timestamp=231]="Timestamp",KK[KK.Cues=475249515]="Cues",KK[KK.CuePoint=187]="CuePoint",KK[KK.CueTime=179]="CueTime",KK[KK.CueTrackPositions=183]="CueTrackPositions",KK[KK.CueTrack=247]="CueTrack",KK[KK.CueClusterPosition=241]="CueClusterPosition",KK[KK.Colour=21936]="Colour",KK[KK.MatrixCoefficients=21937]="MatrixCoefficients",KK[KK.TransferCharacteristics=21946]="TransferCharacteristics",KK[KK.Primaries=21947]="Primaries",KK[KK.Range=21945]="Range",KK[KK.Projection=30320]="Projection",KK[KK.ProjectionType=30321]="ProjectionType",KK[KK.ProjectionPoseYaw=30323]="ProjectionPoseYaw",KK[KK.ProjectionPosePitch=30324]="ProjectionPosePitch",KK[KK.ProjectionPoseRoll=30325]="ProjectionPoseRoll",KK[KK.Attachments=423732329]="Attachments",KK[KK.AttachedFile=24999]="AttachedFile",KK[KK.FileDescription=18046]="FileDescription",KK[KK.FileName=18030]="FileName",KK[KK.FileMediaType=18016]="FileMediaType",KK[KK.FileData=18012]="FileData",KK[KK.FileUID=18094]="FileUID",KK[KK.Chapters=272869232]="Chapters",KK[KK.Tags=307544935]="Tags",KK[KK.Tag=29555]="Tag",KK[KK.Targets=25536]="Targets",KK[KK.TargetTypeValue=26826]="TargetTypeValue",KK[KK.TargetType=25546]="TargetType",KK[KK.TagTrackUID=25541]="TagTrackUID",KK[KK.TagEditionUID=25545]="TagEditionUID",KK[KK.TagChapterUID=25540]="TagChapterUID",KK[KK.TagAttachmentUID=25542]="TagAttachmentUID",KK[KK.SimpleTag=26568]="SimpleTag",KK[KK.TagName=17827]="TagName",KK[KK.TagLanguage=17530]="TagLanguage",KK[KK.TagString=17543]="TagString",KK[KK.TagBinary=17541]="TagBinary",KK[KK.ContentEncodings=28032]="ContentEncodings",KK[KK.ContentEncoding=25152]="ContentEncoding",KK[KK.ContentEncodingOrder=20529]="ContentEncodingOrder",KK[KK.ContentEncodingScope=20530]="ContentEncodingScope",KK[KK.ContentCompression=20532]="ContentCompression",KK[KK.ContentCompAlgo=16980]="ContentCompAlgo",KK[KK.ContentCompSettings=16981]="ContentCompSettings",KK[KK.ContentEncryption=20533]="ContentEncryption"}(wA||(wA={}));wA.EBML,wA.Segment,wA.SeekHead,wA.Info,wA.Cluster,wA.Tracks,wA.Cues,wA.Attachments,wA.Chapters,wA.Tags;const iA=new Uint32Array(256);for(let zA=0;zA<256;zA++){let KK=zA<<24;for(let wK=0;wK<8;wK++)KK=2147483648&KK?KK<<1^79764919:KK<<1;iA[zA]=KK>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const pA=new Uint32Array(256);for(let zA=0;zA<256;zA++){let KK=zA<<24;for(let wK=0;wK<8;wK++)KK=2147483648&KK?KK<<1^79764919:KK<<1;pA[zA]=KK>>>0&4294967295}const aA=KK=>{let wK=4294967295;for(let iK=0;iK<KK.length;iK++){const pK=KK[iK];wK=(wK<<8^pA[wK>>>24^pK])>>>0}return wK},AA=new Uint8Array(16);{const KK=kK(AA);AA[0]=0,KK.setUint16(1,45069,!1),KK.setUint16(3,1,!1),AA[5]=193,AA[6]=0,AA[7]=0,KK.setUint16(8,1,!1),KK.setUint16(10,61440,!1),KK.setUint32(12,aA(AA.subarray(0,12)),!1)}const XA=new Uint8Array(0);class VA{constructor(KK,wK,iK,pK){let aK=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,AK=arguments.length>5?arguments[5]:void 0,XK=arguments.length>6?arguments[6]:void 0;if(this.data=KK,this.type=wK,this.timestamp=iK,this.duration=pK,this.sequenceNumber=aK,KK===XA&&void 0===AK)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===AK&&(AK=KK.byteLength),!(KK instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==wK&&"delta"!==wK)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(iK))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(pK)||pK<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(aK))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(AK)||AK<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==XK&&("object"!==typeof XK||!XK))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==XK?.alpha&&!(XK.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==XK?.alphaByteLength&&(!Number.isInteger(XK.alphaByteLength)||XK.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=AK,this.sideData=XK??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===XA}get microsecondTimestamp(){return Math.trunc(Uw*this.timestamp)}get microsecondDuration(){return Math.trunc(Uw*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:KK,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(KK,wK){if(!(KK instanceof EncodedVideoChunk||KK instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const iK=new Uint8Array(KK.byteLength);return KK.copyTo(iK),new VA(iK,KK.type,KK.timestamp/1e6,(KK.duration??0)/1e6,void 0,void 0,wK)}clone(KK){if(void 0!==KK&&("object"!==typeof KK||null===KK))throw new TypeError("options, when provided, must be an object.");if(void 0!==KK?.data&&!(KK.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==KK?.type&&"key"!==KK.type&&"delta"!==KK.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==KK?.timestamp&&!Number.isFinite(KK.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==KK?.duration&&!Number.isFinite(KK.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==KK?.sequenceNumber&&!Number.isFinite(KK.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==KK?.sideData&&("object"!==typeof KK.sideData||null===KK.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new VA(KK?.data??this.data,KK?.type??this.type,KK?.timestamp??this.timestamp,KK?.duration??this.duration,KK?.sequenceNumber??this.sequenceNumber,this.byteLength,KK?.sideData??this.sideData)}}var rA;!function(KK){KK[KK.PCM=1]="PCM",KK[KK.IEEE_FLOAT=3]="IEEE_FLOAT",KK[KK.ALAW=6]="ALAW",KK[KK.MULAW=7]="MULAW",KK[KK.EXTENSIBLE=65534]="EXTENSIBLE"}(rA||(rA={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let QA=-1/0,WA=-1/0,UA=null;"undefined"!==typeof FinalizationRegistry&&(UA=new FinalizationRegistry((KK=>{const wK=performance.now();"video"===KK.type?(wK-QA>=1e3&&(Jw._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),QA=wK),"undefined"!==typeof VideoFrame&&KK.data instanceof VideoFrame&&KK.data.close()):(wK-WA>=1e3&&(Jw._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),WA=wK),"undefined"!==typeof AudioData&&KK.data instanceof AudioData&&KK.data.close())})));const vA=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(vA);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class sA{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(KK){}close(){if(this._closingPromise)return;const KK=this._connectedTrack;if(!KK)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===KK.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==KK.output.state&&"finalized"!==KK.output.state&&KK.output._muxer.onTrackClose(KK)})()}async _flushOrWaitForOngoingClose(KK){return this._closingPromise??=(async()=>{await this._flushAndClose(KK),this._closed=!0})()}}class jA extends sA{constructor(KK){if(super(),!ui.includes(KK))throw new TypeError(`Invalid video codec \'${KK}\'. Must be one of: ${ui.join(", ")}.`);this._codec=KK}}const tA=(KK,wK)=>{if(KK.metadata.hasOnlyKeyPackets&&"key"!==wK.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class RA extends jA{constructor(KK){super(KK)}add(KK,wK){if(!(KK instanceof VA))throw new TypeError("packet must be an EncodedPacket.");if(KK.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==wK&&(!wK||"object"!==typeof wK))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),tA(this._connectedTrack,KK),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,KK,wK)}}class cA extends sA{constructor(KK){if(super(),!gi.includes(KK))throw new TypeError(`Invalid audio codec \'${KK}\'. Must be one of: ${gi.join(", ")}.`);this._codec=KK}}class PA extends sA{constructor(KK){if(super(),!Ii.includes(KK))throw new TypeError(`Invalid subtitle codec \'${KK}\'. Must be one of: ${Ii.join(", ")}.`);this._codec=KK}}class uA{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((KK=>ui.includes(KK)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((KK=>gi.includes(KK)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((KK=>Ii.includes(KK)))}_codecUnsupportedHint(KK){return""}_isFragmentedIsobmff(){return!1}}class YA extends uA{constructor(){let KK=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!KK||"object"!==typeof KK)throw new TypeError("options must be an object.");if(void 0!==KK.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(KK.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==KK.minimumFragmentDuration&&(!tw(KK.minimumFragmentDuration)||KK.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==KK.onFtyp&&"function"!==typeof KK.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==KK.onMoov&&"function"!==typeof KK.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==KK.onMdat&&"function"!==typeof KK.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==KK.onMoof&&"function"!==typeof KK.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==KK.metadataFormat&&!["mdir","mdta","udta","auto"].includes(KK.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=KK}getSupportedTrackCounts(){const KK=2**32-1;return{video:{min:0,max:KK},audio:{min:0,max:KK},subtitle:{min:0,max:KK},total:{min:0,max:KK}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(KK){return new KA(KK,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class qA extends YA{constructor(KK){super(KK)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ui,...qi,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ii]}_codecUnsupportedHint(KK){return(new IA).getSupportedCodecs().includes(KK)?" Switching to MOV will grant support for this codec.":""}}class gA extends YA{constructor(KK){super(KK)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...ui,...qi,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Ii]}}class IA extends YA{constructor(KK){super(KK)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...ui,...gi]}_codecUnsupportedHint(KK){return(new qA).getSupportedCodecs().includes(KK)?" Switching to MP4 will grant support for this codec.":""}}const LA=["video","audio","subtitle"];class HA{constructor(KK,wK,iK,pK,aK){this.id=KK,this.output=wK,this.type=iK,this.source=pK,this.metadata=aK}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(KK){if(!(KK instanceof HA))throw new TypeError("other must be an OutputTrack.");if(this===KK)return!1;const wK=Pw(this.metadata.group),iK=Pw(KK.metadata.group);for(const pK of wK){if(this.type!==KK.type&&iK.some((KK=>pK===KK)))return!0;if(iK.some((KK=>pK._pairedGroups.has(KK))))return!0}return!1}}class hA extends HA{constructor(KK,wK,iK,pK){super(KK,wK,"video",iK,pK)}}class NA extends HA{constructor(KK,wK,iK,pK){super(KK,wK,"audio",iK,pK)}}class bA extends HA{constructor(KK,wK,iK,pK){super(KK,wK,"subtitle",iK,pK)}}class CA{constructor(){this._pairedGroups=new Set}pairWith(KK){if(!(KK instanceof CA))throw new TypeError("other must be an OutputTrackGroup.");if(this===KK)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(KK),KK._pairedGroups.add(this)}}const DA=KK=>{if(!KK||"object"!==typeof KK)throw new TypeError("metadata must be an object.");if(void 0!==KK.languageCode&&(wK=KK.languageCode,!Ww.test(wK)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var wK;if(void 0!==KK.name&&"string"!==typeof KK.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==KK.disposition&&(KK=>{if(!KK||"object"!==typeof KK)throw new TypeError("disposition must be an object.");if(void 0!==KK.default&&"boolean"!==typeof KK.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==KK.primary&&"boolean"!==typeof KK.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==KK.forced&&"boolean"!==typeof KK.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==KK.original&&"boolean"!==typeof KK.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==KK.commentary&&"boolean"!==typeof KK.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==KK.hearingImpaired&&"boolean"!==typeof KK.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==KK.visuallyImpaired&&"boolean"!==typeof KK.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(KK.disposition),void 0!==KK.maximumPacketCount&&(!Number.isInteger(KK.maximumPacketCount)||KK.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==KK.bitrate&&(!Number.isFinite(KK.bitrate)||KK.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==KK.averageBitrate&&(!Number.isFinite(KK.averageBitrate)||KK.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==KK.group&&!(KK.group instanceof CA)&&(!Array.isArray(KK.group)||KK.group.some((KK=>!(KK instanceof CA)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class JA extends uw{get target(){const KK="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(KK);const wK=this._getRootTarget();if(sw(wK))throw new TypeError(KK);return wK}constructor(KK){if(super(),this.state="pending",this.defaultTrackGroup=new CA,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new aw,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!KK||"object"!==typeof KK)throw new TypeError("options must be an object.");if(!(KK.format instanceof uA))throw new TypeError("options.format must be an OutputFormat.");if(!(KK.target instanceof xa||KK.target instanceof Ga))throw new TypeError("options.target must be a Target or a PathedTarget.");if(KK.target instanceof xa&&this._rememberTarget(KK.target),void 0!==KK.initTarget&&!(KK.initTarget instanceof xa)&&"function"!==typeof KK.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==KK.onFinalize&&"function"!==typeof KK.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=KK.format,this._target=KK.target,this._onFinalize=KK.onFinalize??null,this._initTarget=KK.initTarget??null,this._initTarget instanceof xa&&this._rememberTarget(this._initTarget),this._muxer=KK.format._createMuxer(this)}_getTargetValidated(KK){oK(this._target instanceof Ga);const wK=this._target.getTarget(KK),iK=KK=>{if(!(KK instanceof xa))throw new TypeError("getTarget must return a Target.");return KK};return sw(wK)?wK.then(iK):iK(wK)}async _getTarget(KK){oK(this._target instanceof Ga);const wK=await this._getTargetValidated(KK);return this._emit("target",{target:wK,request:KK,isRoot:KK.isRoot}),"canceled"===this.state?await wK._close():this._rememberTarget(wK),wK}_rememberTarget(KK){this._unfinalizedTargets.add(KK),KK.on("finalized",(()=>this._unfinalizedTargets.delete(KK)),{once:!0})}async _getInitTarget(){if(oK(null!==this._initTarget),this._initTarget instanceof xa)return this._initTarget;const KK=await this._initTarget();return"canceled"===this.state?await KK._close():this._rememberTarget(KK),KK}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof xa)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const KK={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},wK=this._getTargetValidated(KK),iK=wK=>("canceled"===this.state?wK._close():this._rememberTarget(wK),this._emit("target",{target:wK,request:KK,isRoot:!0}),this._rootTarget=wK,wK);return sw(wK)?this._rootTargetPromise=wK.then(iK):iK(wK)}_getRootWriter(KK){return this._rootWriterPromise??=(async()=>{const wK=await this._getRootTarget(),iK=new Za(wK,"boolean"===typeof KK?KK:KK(wK));return iK.start(),iK})()}addVideoTrack(KK){let wK=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(KK instanceof jA))throw new TypeError("source must be a VideoSource.");if(DA(wK),void 0!==wK.rotation&&![0,90,180,270].includes(wK.rotation))throw new TypeError(`Invalid video rotation: ${wK.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==wK.flip&&"boolean"!==typeof wK.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==wK.transformationMatrix&&(!Array.isArray(wK.transformationMatrix)||9!==wK.transformationMatrix.length||!wK.transformationMatrix.every((KK=>Number.isFinite(KK)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==wK.frameRate&&(!Number.isFinite(wK.frameRate)||wK.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${wK.frameRate}. Must be a positive number.`);if(void 0!==wK.hasOnlyKeyPackets&&"boolean"!==typeof wK.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==wK.canBeTransparent&&"boolean"!==typeof wK.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==wK.decoderConfig&&oi({decoderConfig:wK.decoderConfig},KK._codec),void 0!==wK.primingPacket){if(!(wK.primingPacket instanceof VA))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===wK.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const iK={...wK};return iK.group??=this.defaultTrackGroup,this._addTrack(new hA(this.tracks.length+1,this,KK,iK))}addAudioTrack(KK){let wK=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(KK instanceof cA))throw new TypeError("source must be an AudioSource.");if(DA(wK),void 0!==wK.decoderConfig&&Zi({decoderConfig:wK.decoderConfig},KK._codec),void 0!==wK.primingPacket){if(!(wK.primingPacket instanceof VA))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===wK.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const iK={...wK};return iK.group??=this.defaultTrackGroup,this._addTrack(new NA(this.tracks.length+1,this,KK,iK))}addSubtitleTrack(KK){let wK=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(KK instanceof PA))throw new TypeError("source must be a SubtitleSource.");DA(wK);const iK={...wK};return iK.group??=this.defaultTrackGroup,this._addTrack(new bA(this.tracks.length+1,this,KK,iK))}setMetadataTags(KK){if((KK=>{if(!KK||"object"!==typeof KK)throw new TypeError("tags must be an object.");if(void 0!==KK.title&&"string"!==typeof KK.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==KK.description&&"string"!==typeof KK.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==KK.artist&&"string"!==typeof KK.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==KK.album&&"string"!==typeof KK.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==KK.albumArtist&&"string"!==typeof KK.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==KK.trackNumber&&(!Number.isInteger(KK.trackNumber)||KK.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==KK.tracksTotal&&(!Number.isInteger(KK.tracksTotal)||KK.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==KK.discNumber&&(!Number.isInteger(KK.discNumber)||KK.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==KK.discsTotal&&(!Number.isInteger(KK.discsTotal)||KK.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==KK.genre&&"string"!==typeof KK.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==KK.date&&(!(KK.date instanceof Date)||Number.isNaN(KK.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==KK.beatsPerMinute&&(!Number.isInteger(KK.beatsPerMinute)||KK.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==KK.lyrics&&"string"!==typeof KK.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==KK.images){if(!Array.isArray(KK.images))throw new TypeError("tags.images, when provided, must be an array.");for(const wK of KK.images){if(!wK||"object"!==typeof wK)throw new TypeError("Each image in tags.images must be an object.");if(!(wK.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof wK.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(wK.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==KK.comment&&"string"!==typeof KK.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==KK.raw){if(!KK.raw||"object"!==typeof KK.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const wK of Object.values(KK.raw))if(null!==wK&&"string"!==typeof wK&&(!Array.isArray(wK)||!wK.every((KK=>"string"===typeof KK)))&&!(wK instanceof Uint8Array)&&!(wK instanceof qw)&&!(wK instanceof gw)&&!Yw(wK))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(KK),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=KK}_addTrack(KK){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(KK.source._connectedTrack)throw new Error("Source is already used for a track.");const wK=this.format.getSupportedTrackCounts(),iK=this.tracks.reduce(((wK,iK)=>wK+(iK.type===KK.type?1:0)),0),pK=wK[KK.type].max;if(iK===pK)throw new Error(0===pK?`${this.format._name} does not support ${KK.type} tracks.`:`${this.format._name} does not support more than ${pK} ${KK.type} track`+(1===pK?"":"s")+".");const aK=wK.total.max;if(this.tracks.length===aK)throw new Error(`${this.format._name} does not support more than ${aK} tracks`+(1===aK?"":"s")+" in total.");if(KK.isVideoTrack()){const wK=this.format.getSupportedVideoCodecs();if(0===wK.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(KK.source._codec));if(!wK.includes(KK.source._codec))throw new Error(`Codec \'${KK.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${wK.map((KK=>`\'${KK}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(KK.source._codec))}else if(KK.isAudioTrack()){const wK=this.format.getSupportedAudioCodecs();if(0===wK.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(KK.source._codec));if(!wK.includes(KK.source._codec))throw new Error(`Codec \'${KK.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${wK.map((KK=>`\'${KK}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(KK.source._codec))}else if(KK.isSubtitleTrack()){const wK=this.format.getSupportedSubtitleCodecs();if(0===wK.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(KK.source._codec));if(!wK.includes(KK.source._codec))throw new Error(`Codec \'${KK.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${wK.map((KK=>`\'${KK}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(KK.source._codec))}return this.tracks.push(KK),KK.source._connectedTrack=KK,KK}hasEnoughTracks(){const KK=this.format.getSupportedTrackCounts();for(const iK of LA){if(this.tracks.reduce(((KK,wK)=>KK+(wK.type===iK?1:0)),0)<KK[iK].min)return!1}const wK=KK.total.min;return!(this.tracks.length<wK)}async start(){const KK=this.format.getSupportedTrackCounts();for(const iK of LA){const wK=this.tracks.reduce(((KK,wK)=>KK+(wK.type===iK?1:0)),0),pK=KK[iK].min;if(wK<pK)throw new Error(pK===KK[iK].max?`${this.format._name} requires exactly ${pK} ${iK} track${1===pK?"":"s"}.`:`${this.format._name} requires at least ${pK} ${iK} track${1===pK?"":"s"}.`)}const wK=KK.total.min;if(this.tracks.length<wK)throw new Error(wK===KK.total.max?`${this.format._name} requires exactly ${wK} track`+(1===wK?"":"s")+".":`${this.format._name} requires at least ${wK} track`+(1===wK?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Jw._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const KK=this._mutex.acquire();try{await this._muxer.start();const KK=this.tracks.map((KK=>KK.source._start()));await Promise.all(KK)}finally{(await KK)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const KK=await this._mutex.acquire();try{const KK=this.tracks.map((KK=>KK.source._flushOrWaitForOngoingClose(!0)));await Promise.all(KK),await Promise.all([...this._unfinalizedTargets].map((KK=>KK._close()))),this._unfinalizedTargets.clear()}finally{KK()}})():void("finalized"===this.state&&Jw._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Jw._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const KK=await this._mutex.acquire();try{const KK=this.tracks.map((KK=>KK.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(KK),await this._muxer.finalize(),this._rootWriterPromise){const KK=await this._rootWriterPromise;KK.finalized||(await KK.flush(),await KK.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(wK){throw this.state="canceled",wK}finally{await Promise.all([...this._unfinalizedTargets].map((KK=>KK._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),KK()}})()}}class MA{constructor(KK,wK,iK,pK,aK){this.frameDurationS=iK,this.onFragment=aK,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=wK,this.lastTimestampUs=wK;const AK=KK=>{this.boxes.push(KK)};this.output=new JA({format:new qA({fastStart:"fragmented",minimumFragmentDuration:pK,onFtyp:AK,onMoov:AK,onMoof:AK,onMdat:KK=>{AK(KK),this.fragmentDone()}}),target:new ma}),this.source=new RA(KK),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(KK,wK){const iK=new Uint8Array(KK.byteLength);KK.copyTo(iK),this.addData(iK,KK.type,KK.timestamp,wK)}addData(KK,wK,iK,pK){const aK=new VA(KK,wK,(iK-this.firstTimestampUs)/1e6,this.frameDurationS),AK=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,iK),this.pending=this.pending.then((()=>(this.addingTimestampUs=iK,this.source.add(aK,AK?{decoderConfig:pK}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var KK;const wK=OA(this.boxes);this.boxes=[],this.onFragment({bytes:wK,endUs:null!==(KK=this.addingTimestampUs)&&void 0!==KK?KK:this.lastTimestampUs+1e6*this.frameDurationS})}}function OA(KK){const wK=new Uint8Array(KK.reduce(((KK,wK)=>KK+wK.byteLength),0));let iK=0;for(const pK of KK)wK.set(pK,iK),iK+=pK.byteLength;return wK}class dA{constructor(KK,wK,iK,pK){this.plan=KK,this.emit=iK,this.onSlotsLow=pK,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=wK}get partCount(){return this.nextIndex}addFragment(KK){let{bytes:wK,endUs:iK}=KK;this.pendingBytes>0&&this.pendingBytes+wK.byteLength>this.plan.maxBytes&&this.emitPending();let pK=0;for(;wK.byteLength-pK>this.plan.maxBytes-this.pendingBytes;){const KK=this.plan.maxBytes-this.pendingBytes;this.hold(wK.subarray(pK,pK+KK)),pK+=KK,this.emitPending()}this.hold(wK.subarray(pK)),this.completeUntilUs=iK,iK-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(KK){this.pending.push(KK),this.pendingBytes+=KK.byteLength}emitPending(){var KK;const wK=OA(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(KK=this.completeUntilUs)&&void 0!==KK?KK:this.partStartUs,this.emit({index:this.nextIndex++,bytes:wK,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class fA{constructor(KK,wK,iK,pK){let aK=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,XK=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=KK,this.partPlan=wK,this.post=iK,this.onSegmentEncoded=pK,this.journal=aK,this.onMuxFailed=XK,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new AK,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(KK){this.clock.noteArrival(KK)}recordingMs(KK){return this.clock.recordingMs(KK)}requestCut(){this.cutRequested=!0}needsKeyFrame(KK){const wK=null===this.segment?0:(KK-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||wK>=this.segmentDurationMs))&&(this.pendingCutUs=KK);const iK=this.keyFrameMissed||this.pendingCutUs===KK;return this.cutRequested=!1,this.keyFrameMissed=!1,iK}onChunk(KK,wK,iK){if(null!==wK&&void 0!==wK&&wK.decoderConfig&&(this.decoderConfig=wK.decoderConfig),null!==this.pendingCutUs&&KK.timestamp>=this.pendingCutUs){if("key"!==KK.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(KK.timestamp,iK),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const pK=this.segment;if(null===pK.journalHeader)return pK.mp4.add(KK,this.decoderConfig),KK.byteLength;const aK=new Uint8Array(KK.byteLength);return KK.copyTo(aK),pK.mp4.addData(aK,KK.type,KK.timestamp,this.decoderConfig),pK.chunkTimestampsUs.push(KK.timestamp),pK.unjournaled.push({recordingId:pK.journalHeader.recordingId,segmentId:pK.journalId,index:pK.chunkCount++,timestampUs:KK.timestamp,key:"key"===KK.type,data:aK}),performance.now()-pK.lastJournalMs>=250&&this.journalChunks(pK),KK.byteLength}openSegment(KK,wK){const iK=this.nextJournalId++,pK=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:iK,containerCodec:wK.containerCodec,codec:wK.codec,width:wK.width,height:wK.height,fps:wK.fps,decoderConfig:this.decoderConfig,firstTimestampUs:KK,epochOffsetMs:this.clock.epochOffsetMs}:null,aK=[],AK=new dA(this.partPlan,KK,(AK=>{this.postPart(iK,wK,KK,AK,null===pK?null:aK)}),(()=>{var KK;(null===(KK=this.segment)||void 0===KK?void 0:KK.journalId)===iK&&this.requestCut()})),XK=this.partPlan.keyframeIntervalMs/1e3*.9,VK=new MA(wK.containerCodec,KK,1/wK.fps,XK,(KK=>{AK.addFragment(KK)}));return this.post({type:"videoSegmentOpened",journalId:iK}),{mp4:VK,parts:AK,format:wK,journalId:iK,journalHeader:pK,unjournaled:[],chunkTimestampsUs:aK,chunkCount:0,lastJournalMs:performance.now()}}postPart(KK,wK,iK,pK,aK){const{width:AK,height:XK,codec:VK,fps:rK}=wK,{startMs:QK}=function(KK,wK,iK,pK){const aK=KK/1e3+iK;return{startMs:aK,endMs:aK+wK/1e3+1e3/pK}}(iK,0,this.clock.epochOffsetMs,rK),{completeUntilUs:WK}=pK,UK=null===WK?QK:this.recordingMs(WK),vK=pK.bytes.buffer,sK=null===aK||null===WK?null:function(KK,wK){let iK=0,pK=KK.length;for(;iK<pK;){const aK=iK+pK>>1;KK[aK]<wK?iK=aK+1:pK=aK}return iK}(aK,WK);this.post({type:"videoPart",journalId:KK,index:pK.index,bytes:vK,meta:{startMs:QK,endMs:UK,width:AK,height:XK,codec:VK},completeUntilUs:WK,completeUntilIndex:sK},[vK])}journalChunks(KK){const wK=KK.journalHeader;null!==this.journal&&null!==wK&&0!==KK.unjournaled.length&&(wK.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...wK},KK.unjournaled),KK.unjournaled=[],KK.lastJournalMs=performance.now())}closeSegment(KK){const wK=this.segment;this.segment=null,this.pendingCutUs=null,null!==wK&&(KK&&this.onSegmentEncoded(),this.journalChunks(wK),this.finishing=this.finishing.then((async()=>{let KK=null;try{await wK.mp4.finish()}catch(iK){KK=iK}wK.parts.finish(),this.post({type:"videoSegmentClosed",journalId:wK.journalId,parts:wK.parts.partCount}),null!==KK&&(console.error("Failed to finish a session replay video segment.",KK),this.onMuxFailed(KK instanceof Error?KK.message:String(KK)))})).catch((KK=>{console.error("Failed to close a session replay video segment.",KK)})))}whenFinished(){return this.finishing}}function eA(KK,wK){return null!==KK&&wK>=KK}class oA{constructor(KK,wK,iK,pK,aK){let AK=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=KK,this.cssSize=iK,this.post=pK,this.encoderPreference=aK,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new eK,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new hK(function(KK){const wK=LK.map((wK=>HK(KK,wK)));let iK=wK.length-1;for(;iK>0&&wK[iK].maxFps===wK[iK-1].maxFps&&wK[iK].maxMacroblocks===wK[iK-1].maxMacroblocks;)iK--;return iK}(KK)),this.limiter=new JK(KK.maxFps),this.captureFps=KK.maxFps,this.segmenter=new fA(KK.segmentDurationMs,wK,pK,(()=>{this.encoderFailures=0}),AK,(KK=>{this.stopVideo(`Muxer failed: ${KK}`)})),this.still=new sK(pK),this.stats=this.emptyStats()}handleFrame(KK,wK,iK){const pK=performance.now();try{this.stats.deliveredFrames++;const aK=KK.timestamp/1e3;if(this.segmenter.noteFrameArrival(aK),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(aK))return void this.stats.droppedForFpsCap++;if(this.still.offer(KK,this.segmenter.recordingMs(KK.timestamp)),null===iK)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(wK),this.noteCaptureFps(iK,pK),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(eA(this.rebuildDueMs,pK)||eA(this.fpsRebuildDueMs,pK)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=eA(this.rebuildDueMs,pK)?null:this.rebuildDueMs,this.fpsRebuildDueMs=eA(this.fpsRebuildDueMs,pK)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,KK)}finally{KK.close();const wK=performance.now()-pK;this.stats.workerBusyMs+=wK,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,wK),this.maybePostStats(pK)}}resize(KK){0!==KK.width&&0!==KK.height&&(this.cssSize=KK,this.scheduleRebuildIfSizeChanged())}updateHealth(KK,wK){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const iK=this.quality.getLevelIndex(),pK=this.levelLimits().maxMacroblocks,aK=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:KK,pingMs:wK});if(this.backpressureDropsSinceHealth=0,aK){const{maxFps:KK,maxMacroblocks:wK}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:KK,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(KK),this.quality.getLevelIndex()<iK?this.rebuildDueMs=performance.now()+2e3:(null===this.active||wK!==pK||KK<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(KK){return this.hidden=KK,KK?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(KK){this.suspended=!0;const wK=this.operations.then(KK).catch((KK=>{console.error("Session replay encoder operation failed.",KK)})).finally((()=>{this.operations===wK&&(this.suspended=!1)}));return this.operations=wK,wK}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var KK;null===(KK=this.active)||void 0===KK||KK.encoder.close(),this.active=null}async drainAndCloseSegment(){const KK=this.active;null===KK||await async function(KK,wK){let iK;const pK=new Promise((KK=>{iK=setTimeout((()=>{KK(!1)}),wK)}));try{return await Promise.race([KK.then((()=>!0)),pK])}finally{clearTimeout(iK)}}(KK.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(KK,"flush timed out")}encode(KK,wK){const iK=this.segmenter.needsKeyFrame(wK.timestamp)||wK.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;iK&&(this.lastKeyframeUs=wK.timestamp);const pK=this.scaleToEncoder(KK,wK);try{KK.encoder.encode(pK,{keyFrame:iK})}catch(aK){return void(aK instanceof DOMException&&("InvalidStateError"===aK.name||"EncodingError"===aK.name)?this.failEncoder(KK,aK.message):++this.refusedFrames>=30?this.failEncoder(KK,`refused 30 frames in a row: ${String(aK)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",aK))}finally{pK!==wK&&pK.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(KK,wK){let iK=wK;if(!this.scalerFailed)try{iK=this.scaler.scale(wK,KK.size)}catch(pK){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",pK)}return iK.displayWidth===KK.size.width&&iK.displayHeight===KK.size.height||(KK.sentMismatchedFrame=!0),iK}onEncoderOutput(KK,wK,iK){const pK=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(KK,wK,{containerCodec:iK.candidate.containerCodec,codec:iK.candidate.config.codec,width:iK.size.width,height:iK.size.height,fps:iK.fps}),this.stats.workerBusyMs+=performance.now()-pK}noteBackingSize(KK){null!==this.backingSize&&NK(this.backingSize,KK)||(this.backingSize=KK,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(KK,wK){this.captureFps=KK,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=wK+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(KK){return!NK(KK.size,this.targetSize())||KK.maxMacroblocks!==this.levelLimits().maxMacroblocks||KK.fps!==this.encodeFps()}targetSize(){var KK;return function(KK,wK,iK){const pK=wK.width*wK.height<KK.width*KK.height?wK:KK;let aK=bK(Math.max(pK.width,64)),AK=bK(Math.max(pK.height,64));if(CK({width:aK,height:AK})>iK){const KK=aK,wK=AK;for(aK=bK(aK*Math.sqrt(16*iK*16/(aK*AK))),AK=bK(aK*wK/KK);CK({width:aK,height:AK})>iK;)aK-=2,AK=bK(aK*wK/KK)}return{width:aK,height:AK}}(this.cssSize,null!==(KK=this.backingSize)&&void 0!==KK?KK:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||NK(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const KK=performance.now(),wK=this.encodeFps(),iK=this.targetSize(),{maxMacroblocks:pK}=this.levelLimits(),aK=pK/this.config.maxMacroblocks,AK=function(KK){const wK={width:KK.width,height:KK.height,bitrate:KK.bitrate,framerate:KK.maxFps},iK=[],pK=[KK.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],aK=KK.preferQualityLatency?fK:dK;for(const AK of pK)for(const KK of MK)for(const pK of OK)for(const XK of aK)iK.push({config:{...wK,codec:KK,hardwareAcceleration:AK,bitrateMode:pK,latencyMode:XK,avc:{format:"avc"}},containerCodec:"avc"});return iK.push({config:{...wK,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),iK}({...iK,bitrate:Math.round(DK(this.config,iK,aK)*wK/this.config.maxFps),maxFps:wK,...this.encoderPreference});let XK=null,VK=0;for(let UK=this.firstViableCandidate;UK<AK.length&&null===XK;UK++){const KK=await VideoEncoder.isConfigSupported(AK[UK].config).catch((KK=>(console.warn("VideoEncoder.isConfigSupported threw.",AK[UK].config,KK),null)));null!==KK&&void 0!==KK&&KK.supported&&(XK=AK[UK],VK=UK,this.firstViableCandidate=UK)}if(null===XK)return void this.markUnavailable(`No supported encoder config at ${iK.width}x${iK.height}`);const rK=new VideoEncoder({output:(KK,wK)=>{this.onEncoderOutput(KK,wK,QK)},error:KK=>{this.failEncoder(QK,KK.message)}}),QK={encoder:rK,candidates:AK,candidateIndex:VK,candidate:XK,size:iK,fps:wK,maxMacroblocks:pK,sentMismatchedFrame:!1};this.active=QK,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=eA(this.rebuildDueMs,KK)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{rK.configure(XK.config)}catch(WK){return void this.failEncoder(QK,WK instanceof Error?WK.message:String(WK))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return HK(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(KK,wK){console.error("Session replay encoder failed.",KK.candidate.config,wK),this.active===KK&&(this.active=null,"closed"!==KK.encoder.state&&KK.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(KK,wK,iK){var pK;let aK=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const AK=null===(pK=KK[wK])||void 0===pK?void 0:pK.config.hardwareAcceleration;if(!("prefer-hardware"===AK&&iK||"no-preference"!==AK&&aK))return wK+1;for(let XK=wK+1;XK<KK.length;XK++)if(KK[XK].config.hardwareAcceleration!==AK)return XK;return KK.length}(KK.candidates,KK.candidateIndex,KK.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${wK}`))}stopVideo(KK){if(this.unavailable)return;const wK=this.active;this.active=null,null!==wK&&"closed"!==wK.encoder.state&&wK.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(KK)}markUnavailable(KK){console.warn(`Session replay video stopped: ${KK}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:KK})}))}maybePostStats(KK){var wK,iK,pK,aK;const AK=KK-this.statsWindowStartMs;if(AK<5e3)return;const XK=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:AK,qualityLevel:this.quality.getLevelIndex(),codec:null!==(wK=null===XK||void 0===XK?void 0:XK.candidate.config.codec)&&void 0!==wK?wK:null,hardwareAcceleration:null!==(iK=null===XK||void 0===XK?void 0:XK.candidate.config.hardwareAcceleration)&&void 0!==iK?iK:null,encodeWidth:null!==(pK=null===XK||void 0===XK?void 0:XK.size.width)&&void 0!==pK?pK:0,encodeHeight:null!==(aK=null===XK||void 0===XK?void 0:XK.size.height)&&void 0!==aK?aK:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=KK}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let FA=null,ZA=null,xA=0;function yA(KK){let wK=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(KK,{transfer:wK})}self.onmessage=KK=>{const wK=KK.data;if("stillsInit"!==wK.type)if(null===ZA)switch(wK.type){case"init":FA=new oA(wK.videoConfig,wK.partPlan,wK.cssSize,yA,wK.encoderPreference,wK.journalRecordingId&&gK.supported?{recordingId:wK.journalRecordingId,journal:new gK}:null);break;case"frame":if(null===FA){console.warn("Session replay video worker got a frame before its pipeline started"),wK.image.close();break}!function(KK,wK,iK,pK,aK){if(wK instanceof VideoFrame)return void KK.handleFrame(wK,pK,aK);let AK;try{AK=new VideoFrame(wK,{timestamp:iK})}catch(XK){return 0===xA++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",XK),void(30===xA&&KK.stopVideo(`Bitmap frames keep failing: ${XK instanceof Error?XK.message:String(XK)}`))}finally{wK.close()}xA=0,KK.handleFrame(AK,pK,aK)}(FA,wK.image,wK.timestampUs,wK.Av,wK.captureFps);break;case"resize":FA.resize(wK.cssSize);break;case"health":FA.updateHealth(wK.gameFps,wK.pingMs);break;case"hidden":FA.setHidden(wK.hidden);break;case"flush":FA.flushSegment();break;case"cut":FA.cutAtNextFrame();break;case"gameJoined":FA.gameJoined()}else!function(KK,wK){switch(wK.type){case"frame":wK.image instanceof ImageBitmap?KK.handleFrame(wK.image,wK.timestampUs,wK.captureFps):wK.image.close();break;case"hidden":KK.setHidden(wK.hidden);break;case"flush":case"cut":case"gameJoined":KK.flush()}}(ZA,wK);else ZA=new tK(wK.plan,yA)}})();', "Worker", void 0, iK.p + "sessionReplayVideo.worker.0699f3aa.worker.js")
    }

    function Ww(KK) {
      return Math.max(2, 2 * Math.floor(KK / 2))
    }

    function Uw(KK) {
      return Math.ceil(KK.width / 16) * Math.ceil(KK.height / 16)
    }
    class vw {
      constructor(KK) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / KK
      }
      setMaxFps(KK) {
        const wK = 1e3 / KK;
        this.nextDueMs += wK - this.intervalMs, this.intervalMs = wK
      }
      shouldKeep(KK) {
        return !(KK < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = KK - this.nextDueMs > this.intervalMs ? KK + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class sw {
      constructor(KK, wK, iK) {
        this.budgetMsPerSecond = KK, this.minFps = wK, this.smoothedCostMs = iK
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(KK) {
        const wK = this.paused ? .5 : .05;
        this.smoothedCostMs += (KK - this.smoothedCostMs) * wK
      }
      maxFps(KK) {
        return this.paused ? .1 : Math.min(KK, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class jw {
      static isSupported() {
        const KK = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== KK && "requestFrame" in KK.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(KK, wK, iK) {
        this.onFrame = wK, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = KK.captureStream(0);
        const pK = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in pK ? pK : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(iK), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const KK of this.stream.getTracks()) KK.stop();
        this.video.srcObject = null
      }
    }
    class tw {
      constructor(KK, wK, iK, pK, aK) {
        this.worker = KK, this.grab = pK, this.events = aK, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = iK.msPerSecond, this.frameCostFloorMs = iK.frameCostFloorMs, this.budget = new sw(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = wK, this.captureFps = this.budgetedFps(), this.frameLimiter = new vw(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(KK) {
        if (this.stop(), this.render = KK, "stream" === this.grab.path) {
          const wK = new jw(KK.canvas, (KK => {
            this.onStreamFrame(KK)
          }), (KK => {
            this.stream === wK && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${KK instanceof Error?KK.message:String(KK)}`))
          }));
          this.stream = wK
        }
      }
      stop() {
        var KK;
        this.render = null, this.pendingGrab = null, null === (KK = this.stream) || void 0 === KK || KK.close(), this.stream = null
      }
      setMaxFps(KK) {
        this.wantedFps = KK, this.applyFps()
      }
      onAfterRender() {
        const KK = performance.timeOrigin + performance.now(),
          wK = this.render;
        if (null === wK) return;
        const iK = performance.now();
        if (null !== this.pendingGrab) {
          if (iK - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(KK)) return;
        const pK = {
          startMs: iK,
          timestampUs: Math.round(1e3 * KK),
          Av: {
            width: wK.canvas.width,
            height: wK.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, pK) : "bitmap" === this.grab.path ? this.grabBitmap(wK.canvas, pK) : this.grabVideoFrame(wK.canvas, pK)
      }
      requestStreamFrame(KK, wK) {
        this.pendingGrab = wK;
        try {
          KK.request()
        } catch (iK) {
          return this.pendingGrab = null, void this.grabFailed(iK)
        }
        wK.syncMs = performance.now() - wK.startMs
      }
      grabVideoFrame(KK, wK) {
        let iK;
        try {
          iK = new VideoFrame(KK, {
            timestamp: wK.timestampUs
          })
        } catch (pK) {
          return void this.grabFailed(pK)
        }
        this.deliver(iK, wK), this.recordCost(Math.max(2 * (performance.now() - wK.startMs), this.frameCostFloorMs))
      }
      grabBitmap(KK, wK) {
        const iK = this.grab.cssSize(),
          pK = function(KK, wK, iK) {
            const pK = wK.width * wK.height < KK.width * KK.height ? wK : KK;
            let aK = Ww(Math.max(pK.width, 64)),
              AK = Ww(Math.max(pK.height, 64));
            if (Uw({
                width: aK,
                height: AK
              }) > iK) {
              const KK = aK,
                wK = AK;
              for (aK = Ww(aK * Math.sqrt(16 * iK * 16 / (aK * AK))), AK = Ww(aK * wK / KK); Uw({
                  width: aK,
                  height: AK
                }) > iK;) aK -= 2, AK = Ww(aK * wK / KK)
            }
            return {
              width: aK,
              height: AK
            }
          }(0 === iK.width ? wK.Av : iK, wK.Av, this.grab.maxMacroblocks);
        this.pendingGrab = wK, createImageBitmap(KK, {
          resizeWidth: pK.width,
          resizeHeight: pK.height,
          resizeQuality: "low"
        }).then((KK => {
          this.pendingGrab === wK ? (this.pendingGrab = null, this.deliverMeasured(KK, wK)) : KK.close()
        }), (KK => {
          this.pendingGrab === wK && (this.pendingGrab = null, this.grabFailed(KK))
        })), wK.syncMs = performance.now() - wK.startMs
      }
      onStreamFrame(KK) {
        const wK = this.pendingGrab;
        if (null === wK) return;
        this.pendingGrab = null;
        const iK = performance.now();
        let pK;
        try {
          pK = new VideoFrame(KK, {
            timestamp: wK.timestampUs
          })
        } catch (aK) {
          return void this.grabFailed(aK)
        }
        wK.syncMs += performance.now() - iK, this.deliverMeasured(pK, wK)
      }
      deliverMeasured(KK, wK) {
        const iK = performance.now();
        this.deliver(KK, wK), this.recordCost(Math.max(wK.syncMs + performance.now() - iK, this.frameCostFloorMs))
      }
      deliver(KK, wK) {
        const iK = {
          type: "frame",
          image: KK,
          timestampUs: wK.timestampUs,
          Av: wK.Av,
          captureFps: wK.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(iK, [KK])
        } catch (pK) {
          return KK.close(), void this.grabFailed(pK)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(KK) {
        this.budget.record(KK), this.applyFps()
      }
      grabFailed(KK) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", KK);
        !(KK instanceof DOMException && "InvalidStateError" === KK.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${KK instanceof Error?KK.message:String(KK)}`))
      }
      applyFps() {
        const KK = this.budgetedFps();
        if (KK === this.captureFps) return;
        this.captureFps = KK, this.frameLimiter.setMaxFps(KK);
        const wK = this.budgetMsPerSecond > 0 && this.budget.paused;
        wK !== this.paused && (this.paused = wK, this.events.pausedChanged(wK, this.budget.averageCostMs), wK && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Rw = iK(1616);
    class Pw {
      constructor(KK) {
        this.events = KK, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var KK;
        const wK = (0, Rw.sb)().gameRender();
        if (null === wK || wK.canvas === this.canvas) return wK;
        const iK = null !== this.canvas;
        return this.canvas = wK.canvas, this.observe(wK.canvas, null !== (KK = wK.contextEvents) && void 0 !== KK ? KK : wK.canvas), iK ? this.events.onCanvasSwapped(wK) : this.events.onFirstCanvas(wK), wK
      }
      stop() {
        var KK, wK;
        null === (KK = this.resizeObserver) || void 0 === KK || KK.disconnect(), null === (wK = this.listeners) || void 0 === wK || wK.abort()
      }
      observe(KK, wK) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: iK
        } = this.listeners;
        wK.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: iK
        }), wK.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: iK
        });
        const pK = KK.getBoundingClientRect();
        this.size = {
          width: Math.round(pK.width),
          height: Math.round(pK.height)
        }, this.resizeObserver = new ResizeObserver((KK => {
          const wK = KK[KK.length - 1].contentRect,
            iK = {
              width: Math.round(wK.width),
              height: Math.round(wK.height)
            };
          0 !== iK.width && 0 !== iK.height && (this.size = iK, this.events.onResized(iK))
        })), this.resizeObserver.observe(KK)
      }
    }
    const uw = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Yw = 12e4;
    class qw extends Error {
      constructor(KK, wK) {
        super(wK), this.reason = KK
      }
    }
    class gw {
      constructor(KK, wK, iK, pK, aK) {
        this.access = KK, this.uploadToken = wK, this.transport = iK, this.callbacks = pK, this.options = aK, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(KK) {
        return this.segments.has(KK)
      }
      open(KK, wK) {
        this.segments.set(KK, {
          journalId: KK,
          sequence: wK,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(KK, wK) {
        const iK = this.segments.get(KK);
        if (void 0 !== iK) {
          iK.parts.push(wK), iK.bytes += wK.bytes.byteLength, !iK.cut && null === iK.totalParts && iK.bytes > this.options.maxHeldBytes / 2 && (iK.cut = !0, this.callbacks.cut());
          for (const KK of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(KK, "byteCap"), this.downUntilMs = this.options.nowMs() + Yw
          }
          this.pump()
        }
      }
      close(KK, wK) {
        const iK = this.segments.get(KK);
        void 0 !== iK && (iK.totalParts = wK, this.pump())
      }
      forget(KK) {
        this.segments.delete(KK)
      }
      releaseAll() {
        for (const KK of this.segments.values()) KK.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: KK.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let KK = 0;
        for (const wK of this.segments.values()) KK += wK.bytes;
        return KK
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let wK = this.nextWork(); null !== wK; wK = this.nextWork()) try {
            await this.advance(wK)
          } catch (KK) {
            const iK = KK instanceof qw ? KK.reason : "unreachable",
              pK = "unreachable" === iK || "refused" === iK;
            console.warn(`Session replay part joiner failed on video segment ${wK.sequence}; uploading ${pK?"every held segment":"it"} straight to storage.`, KK), "unreachable" === iK && (this.downUntilMs = this.options.nowMs() + Yw);
            for (const aK of pK ? [...this.segments.values()] : [wK]) this.handBack(aK, iK)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const KK of this.segments.values())
          if (KK.sentParts < KK.parts.length || KK.totalParts === KK.parts.length) return KK;
        return null
      }
      async advance(KK) {
        if (KK.sentParts < KK.parts.length) return this.expectHeld(await this.sendPart(KK, KK.parts[KK.sentParts])), void KK.sentParts++;
        for (let wK = 0; this.owns(KK.journalId); wK++) {
          const iK = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: KK.sequence,
            parts: KK.parts.length
          })));
          if (!this.owns(KK.journalId)) return;
          if ("stored" === iK.outcome && iK.stored.parts === KK.parts.length) return this.segments.delete(KK.journalId), void this.callbacks.stored(KK.journalId, KK.sequence, iK.stored);
          if ("missing" !== iK.outcome || wK >= 2) throw this.failure(iK);
          for (const wK of iK.parts) {
            if (!this.owns(KK.journalId)) return;
            const iK = KK.parts[wK];
            if (void 0 === iK) throw new qw("missing", `the joiner asked for part ${wK} of ${KK.parts.length}`);
            this.expectHeld(await this.sendPart(KK, iK))
          }
        }
      }
      sendPart(KK, wK) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: KK.sequence,
          index: wK.index,
          meta: {
            ...wK.meta,
            startMs: Math.round(wK.meta.startMs),
            endMs: Math.round(wK.meta.endMs)
          },
          completeUntilUs: wK.completeUntilUs
        }, wK.bytes)))
      }
      expectHeld(KK) {
        if ("buffered" !== KK.outcome) throw this.failure(KK)
      }
      failure(KK) {
        if ("refused" === KK.outcome) return this.refused = !0, new qw("refused", `refused: ${KK.reason}`);
        const wK = "stored" === KK.outcome ? "shortStored" : "missing" === KK.outcome ? "missing" : "closed";
        return new qw(wK, `answered ${KK.outcome}`)
      }
      async request(KK) {
        for (let iK = 1;; iK++) {
          try {
            return await KK()
          } catch (wK) {
            if (iK >= 3) throw wK
          }
          await this.options.wait(1e3 * 2 ** (iK - 1))
        }
      }
      handBack(KK, wK) {
        this.segments.delete(KK.journalId) && (this.stats.handBacks[wK]++, this.callbacks.handBack(KK.journalId, KK.sequence, KK.parts, KK.totalParts))
      }
    }
    const Iw = JK.c;
    class Lw {
      constructor(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = KK, this.uploadToken = wK, this.nextTelemetrySequence = iK, this.queuedDomAfter = pK, this.nowMs = aK, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(KK, wK, iK, pK, aK) {
        const AK = this.segment(KK, wK, iK, pK);
        if (void 0 === aK) return void this.request(AK, 0);
        const XK = aK.then((() => {
          this.stopped || this.segments.get(hw(KK, wK)) !== AK || AK.requested || this.request(AK, 0), this.videoDue === XK && (this.videoDue = null)
        }));
        this.videoDue = XK
      }
      async takeDom(KK) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, KK);
        const wK = this.dom;
        if ((null === wK || void 0 === wK ? void 0 : wK.sequence) !== KK) return;
        this.dom = null;
        const iK = await wK.upload;
        return void 0 !== iK && Hw(iK, this.nowMs()) ? iK.upload : void 0
      }
      async get(KK, wK, iK, pK, aK) {
        const AK = this.segment(KK, wK, iK, aK),
          XK = AK.requests.find((KK => pK >= KK.first && pK < KK.end));
        if (void 0 === this.valid(AK, pK) && void 0 !== XK) {
          const KK = await XK.answer.catch((() => null));
          if (null !== KK && "rejected" in KK) return KK
        }
        let VK = this.valid(AK, pK);
        if (void 0 === VK) {
          const KK = await this.request(AK, pK).answer;
          if ("rejected" in KK) return KK;
          VK = KK[0]
        }
        return VK
      }
      takeTelemetry(KK) {
        const wK = this.telemetry;
        if ((null === wK || void 0 === wK ? void 0 : wK.sequence) === KK) return this.telemetry = null, Hw(wK.held, this.nowMs()) ? wK.held.target : void 0
      }
      peek(KK, wK, iK) {
        const pK = this.segments.get(hw(KK, wK));
        return void 0 === pK ? void 0 : this.valid(pK, iK)
      }
      expire(KK, wK, iK) {
        const pK = this.segments.get(hw(KK, wK)),
          aK = null === pK || void 0 === pK ? void 0 : pK.held.get(iK);
        if (void 0 !== pK && void 0 !== aK)
          for (const [AK, XK] of pK.held) XK.expiresAtMs <= aK.expiresAtMs && pK.held.delete(AK)
      }
      stop() {
        this.stopped = !0
      }
      forget(KK, wK) {
        this.segments.delete(hw(KK, wK))
      }
      segment(KK, wK, iK, pK) {
        const aK = hw(KK, wK);
        let AK = this.segments.get(aK);
        return void 0 === AK && (AK = {
          kind: KK,
          sequence: wK,
          contentType: iK,
          slots: pK,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(aK, AK)), AK
      }
      valid(KK, wK) {
        const iK = KK.held.get(wK);
        return void 0 !== iK && Hw(iK, this.nowMs()) ? iK.target : void 0
      }
      telemetryToAskFor() {
        const KK = this.nextTelemetrySequence(),
          wK = this.telemetry;
        return this.telemetryAsked === KK || null !== wK && wK.sequence === KK && Hw(wK.held, this.nowMs()) ? null : KK
      }
      domToAskFor() {
        var KK;
        const wK = this.queuedDomAfter(this.domTaken);
        return null === wK || wK.sequence === (null === (KK = this.dom) || void 0 === KK ? void 0 : KK.sequence) ? null : wK
      }
      request(KK, wK) {
        const iK = wK < KK.slots.count ? KK.slots.count : wK + 1,
          pK = this.nowMs();
        KK.requested = !0;
        const aK = "video" === KK.kind ? this.telemetryToAskFor() : null;
        null !== aK && (this.telemetryAsked = aK);
        const AK = "video" === KK.kind ? this.domToAskFor() : null,
          XK = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: KK.kind,
            sequence: KK.sequence,
            contentType: KK.contentType,
            parts: {
              first: wK,
              count: iK - wK,
              maxBytes: KK.slots.maxBytes
            },
            ...null === aK ? {} : {
              nextTelemetry: {
                sequence: aK,
                maxBytes: Iw
              }
            },
            ...null === AK ? {} : {
              dom: AK
            }
          });
        if (null !== AK) {
          const KK = XK.then((KK => {
            if ("rejected" in KK || void 0 === KK.domUpload) return;
            const {
              expiresInSecs: wK,
              ...iK
            } = KK.domUpload;
            return {
              upload: iK,
              expiresAtMs: pK + 1e3 * wK
            }
          }), (() => {
            var KK;
            (null === (KK = this.dom) || void 0 === KK ? void 0 : KK.sequence) === AK.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: AK.sequence,
            upload: KK
          }
        }
        const VK = XK.then((iK => {
            var AK, XK;
            if ("rejected" in iK) return iK;
            const VK = pK + 1e3 * iK.expiresInSecs;
            iK.targets.forEach(((iK, pK) => {
              KK.held.set(wK + pK, {
                target: iK,
                expiresAtMs: VK
              })
            }));
            return null !== aK && aK >= this.nextTelemetrySequence() && (null !== (AK = null === (XK = this.telemetry) || void 0 === XK ? void 0 : XK.sequence) && void 0 !== AK ? AK : -1) <= aK && void 0 !== iK.telemetryTarget && (this.telemetry = {
              sequence: aK,
              held: {
                target: iK.telemetryTarget,
                expiresAtMs: VK
              }
            }), iK.targets
          })),
          rK = {
            first: wK,
            end: iK,
            answer: VK
          };
        KK.requests.push(rK);
        const QK = () => {
          KK.requests.splice(KK.requests.indexOf(rK), 1), null !== aK && this.telemetryAsked === aK && (this.telemetryAsked = null)
        };
        return VK.then(QK, QK), rK
      }
    }

    function Hw(KK, wK) {
      return KK.expiresAtMs - 6e4 > wK
    }

    function hw(KK, wK) {
      return `${KK}:${wK}`
    }
    const Nw = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function bw(KK) {
      return new Promise((wK => {
        const iK = () => {
            clearTimeout(pK), window.removeEventListener("online", iK), wK()
          },
          pK = setTimeout(iK, KK);
        window.addEventListener("online", iK)
      }))
    }
    const Cw = ["video", "dom"],
      Dw = "video",
      Jw = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Mw = "an earlier part of its segment was dropped",
      Ow = new Set([403, 408, 409, 429]),
      dw = new Set(["RequestTimeout", "IncompleteBody"]);
    class fw {
      constructor(KK, wK, iK, pK) {
        this.transport = KK, this.uploadToken = wK, this.options = iK, this.callbacks = pK, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Lw(KK, wK, (() => {
          var KK;
          return null !== (KK = this.nextSequence.get("telemetry")) && void 0 !== KK ? KK : 0
        }), (KK => {
          const wK = this.queue.find((wK => "dom" === wK.kind && wK.sequence > KK));
          return void 0 === wK ? null : {
            sequence: wK.sequence,
            byteLength: wK.bytes.byteLength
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
        return this.queue.map((KK => {
          let {
            kind: wK,
            sequence: iK,
            meta: pK
          } = KK;
          return {
            kind: wK,
            sequence: iK,
            meta: pK
          }
        }))
      }
      openSegment(KK, wK, iK, pK) {
        const aK = this.takeSequence(KK);
        return this.prefetchTargets(KK, aK, wK, iK, pK), aK
      }
      prefetchTargets(KK, wK, iK, pK, aK) {
        this.stopped || this.targets.prefetch(KK, wK, iK, pK, aK)
      }
      peekTarget(KK, wK, iK) {
        return this.targets.peek(KK, wK, iK)
      }
      closeSegment(KK, wK) {
        this.targets.forget(KK, wK), KK === Dw && this.brokenSegments.delete(wK)
      }
      enqueue(KK) {
        var wK, iK, pK;
        const aK = null !== (wK = null !== (iK = null === (pK = KK.part) || void 0 === pK ? void 0 : pK.sequence) && void 0 !== iK ? iK : KK.sequence) && void 0 !== wK ? wK : null;
        if (this.stopped) return this.callbacks.onDropped(KK, "uploader stopped", aK), null;
        if (null !== aK && KK.kind === Dw && this.brokenSegments.has(aK)) return this.callbacks.onDropped(KK, Mw, aK), null;
        "still" === KK.kind && this.removeQueued(KK.kind);
        const AK = {
            ...KK,
            sequence: null !== aK && void 0 !== aK ? aK : this.takeSequence(KK.kind)
          },
          XK = this.queue.findIndex(((wK, iK) => (iK > 0 || !this.uploadInFlight) && Jw[wK.kind] > Jw[KK.kind]));
        return this.queue.splice(-1 === XK ? this.queue.length : XK, 0, AK), this.queuedBytes += KK.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(AK) ? AK.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const KK of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= KK.bytes.byteLength, this.callbacks.onDropped(KK, "uploader stopped", KK.sequence)
      }
      takeSequence(KK) {
        var wK;
        const iK = null !== (wK = this.nextSequence.get(KK)) && void 0 !== wK ? wK : 0;
        return this.nextSequence.set(KK, iK + 1), iK
      }
      removeQueued(KK) {
        for (let wK = this.queue.length - 1; wK >= (this.uploadInFlight ? 1 : 0); wK--)
          if (this.queue[wK].kind === KK) {
            const [KK] = this.queue.splice(wK, 1);
            this.queuedBytes -= KK.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const KK of Cw)
          for (const wK of [!1, !0])
            for (let iK = this.uploadInFlight ? 1 : 0; iK < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const pK = this.queue[iK];
              if (pK.kind !== KK || !0 === pK.dropLast && !wK) {
                iK++;
                continue
              }
              const [aK] = this.queue.splice(iK, 1);
              this.queuedBytes -= aK.bytes.byteLength, this.callbacks.onDropped(aK, "backlog over cap", aK.sequence), this.segmentBroken(aK)
            }
      }
      segmentBroken(KK) {
        if (void 0 !== KK.part && KK.kind === Dw) {
          this.brokenSegments.add(KK.sequence);
          for (let wK = this.queue.length - 1; wK >= (this.uploadInFlight ? 1 : 0); wK--) {
            const iK = this.queue[wK];
            iK.kind === Dw && void 0 !== iK.part && iK.sequence === KK.sequence && (this.queue.splice(wK, 1), this.queuedBytes -= iK.bytes.byteLength, this.callbacks.onDropped(iK, Mw, iK.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const KK = this.queue[0];
            this.uploadInFlight = !0;
            const wK = await this.upload(KK);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= KK.bytes.byteLength, "uploaded" !== wK.type ? (this.callbacks.onDropped(KK, wK.reason, KK.sequence), this.segmentBroken(KK), "refused" !== wK.type || this.stopped || "telemetry" !== KK.kind || (console.warn(`Session replay uploads refused (${wK.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(wK.reason))) : this.callbacks.onUploaded(KK, KK.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(KK) {
        let wK = null,
          iK = 0;
        for (let aK = 1;; aK++) {
          try {
            if (null === wK) {
              const iK = await this.requestTarget(KK);
              if ("rejected" in iK) {
                if (!iK.retryable) return {
                  type: "refused",
                  reason: iK.reason
                };
                throw new Error(`rejected for now: ${iK.reason}`)
              }
              wK = iK
            }
            try {
              "put" === wK.type ? await this.transport.put(wK.url, KK.bytes, KK.contentType, wK.ifNoneMatch) : await this.transport.post(wK.target, KK.bytes, KK.contentType)
            } catch (pK) {
              if (pK instanceof BK.c && null !== pK.status && pK.status < 500 && !Ow.has(pK.status) && (null === pK.storageCode || !dw.has(pK.storageCode))) return console.warn(`Session replay ${KK.kind} segment ${KK.sequence} refused by storage:`, pK), {
                type: "dropped",
                reason: pK.message
              };
              throw pK
            }
            return {
              type: "uploaded"
            }
          } catch (pK) {
            const aK = pK instanceof Error ? pK.message : String(pK),
              AK = void 0 === KK.part ? "" : ` part ${KK.part.index}`;
            if (console.warn(`Session replay ${KK.kind} segment ${KK.sequence}${AK} upload failed:`, pK), pK instanceof BK.c && (403 === pK.status && (wK = null, void 0 !== KK.part && this.targets.expire(KK.kind, KK.sequence, KK.part.index)), ++iK >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: aK
            }
          }
          const AK = Math.min(3e4, this.options.baseBackoffMs * 2 ** (aK - 1));
          if (await this.options.wait(AK * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(KK) {
        const {
          part: wK
        } = KK;
        if (void 0 !== wK) {
          const iK = await this.targets.get(KK.kind, KK.sequence, KK.contentType, wK.index, wK.slots);
          return "rejected" in iK ? iK : {
            type: "post",
            target: iK
          }
        }
        const iK = "dom" === KK.kind ? await this.targets.takeDom(KK.sequence) : void 0;
        if (void 0 !== iK) return {
          type: "put",
          url: iK.uploadUrl,
          ifNoneMatch: iK.ifNoneMatch
        };
        const pK = "telemetry" === KK.kind && KK.bytes.byteLength <= Iw ? this.targets.takeTelemetry(KK.sequence) : void 0;
        if (void 0 !== pK) return {
          type: "post",
          target: pK
        };
        const aK = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: KK.kind,
          sequence: KK.sequence,
          contentType: KK.contentType,
          byteLength: KK.bytes.byteLength
        });
        return "rejected" in aK ? aK : {
          type: "put",
          url: aK.uploadUrl,
          ifNoneMatch: aK.ifNoneMatch
        }
      }
    }

    function ew(KK) {
      return 8 + KK
    }
    class ow {
      constructor(KK, wK, iK, pK, aK) {
        let AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = KK, this.slots = wK, this.manifest = iK, this.journal = pK, this.cut = aK, this.joiner = AK, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(KK, wK) {
        switch (KK.type) {
          case "videoSegmentOpened": {
            var iK, pK;
            if (null !== (iK = this.joiner) && void 0 !== iK && iK.accepting) {
              var aK;
              const wK = this.uploader.takeSequence("video");
              this.joiner.open(KK.journalId, wK), this.openJournalId = KK.journalId, null === (aK = this.journal) || void 0 === aK || aK.videoQueued(KK.journalId, wK);
              break
            }
            const AK = this.uploader.openSegment("video", "video/mp4", this.slots, wK);
            this.segments.set(KK.journalId, {
              sequence: AK,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = KK.journalId, null === (pK = this.journal) || void 0 === pK || pK.videoQueued(KK.journalId, AK);
            break
          }
          case "videoPart": {
            var AK;
            if (null !== (AK = this.joiner) && void 0 !== AK && AK.owns(KK.journalId)) {
              const {
                index: wK,
                bytes: iK,
                meta: pK,
                completeUntilUs: aK,
                completeUntilIndex: AK
              } = KK;
              this.joiner.addPart(KK.journalId, {
                index: wK,
                bytes: iK,
                meta: pK,
                completeUntilUs: aK,
                completeUntilIndex: AK
              });
              break
            }
            const wK = this.segments.get(KK.journalId);
            void 0 !== wK && this.enqueuePart(KK.journalId, wK.sequence, KK);
            break
          }
          case "videoSegmentClosed": {
            var XK;
            if (null !== (XK = this.joiner) && void 0 !== XK && XK.owns(KK.journalId)) {
              var VK;
              if (this.openJournalId === KK.journalId && (this.openJournalId = null), KK.parts > 0) this.joiner.close(KK.journalId, KK.parts);
              else this.joiner.forget(KK.journalId), null === (VK = this.journal) || void 0 === VK || VK.videoSettled(KK.journalId);
              break
            }
            const wK = this.segments.get(KK.journalId);
            if (void 0 === wK) break;
            wK.totalParts = KK.parts, this.openJournalId === KK.journalId && (this.openJournalId = null), this.maybeDone(KK.journalId, wK);
            break
          }
        }
      }
      joinedStored(KK, wK, iK) {
        this.manifest.setVideoSegment(wK, iK.meta, null), this.storedWhole.set(wK, KK)
      }
      joinedHandedBack(KK, wK, iK, pK) {
        const aK = {
          sequence: wK,
          settledParts: 0,
          totalParts: pK,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(KK, aK), this.uploader.prefetchTargets("video", wK, "video/mp4", this.slots);
        for (const AK of iK) this.enqueuePart(KK, wK, AK)
      }
      enqueuePart(KK, wK, iK) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: iK.bytes,
          meta: {
            type: "video",
            meta: iK.meta,
            journalId: KK,
            index: iK.index,
            completeUntilUs: iK.completeUntilUs,
            completeUntilIndex: iK.completeUntilIndex
          },
          part: {
            sequence: wK,
            index: iK.index,
            slots: this.slots
          }
        })
      }
      landed(KK, wK) {
        if (null !== KK.completeUntilUs && KK.meta.endMs > KK.meta.startMs) {
          var iK, pK;
          const aK = this.segments.get(KK.journalId);
          void 0 !== aK && (aK.landedParts = KK.index + 1), this.manifest.setVideoSegment(wK, KK.meta, KK.index + 1), null === (iK = this.journal) || void 0 === iK || iK.videoPartLanded(KK.journalId, {
            partsLanded: KK.index + 1,
            completeUntilUs: KK.completeUntilUs,
            meta: KK.meta
          }, null !== (pK = KK.completeUntilIndex) && void 0 !== pK ? pK : 0)
        }
        this.settled(KK)
      }
      dropped(KK) {
        this.settled(KK), KK.journalId === this.openJournalId && KK.journalId !== this.cutJournalId && (this.cutJournalId = KK.journalId, this.cut())
      }
      listed(KK, wK) {
        if (null !== wK)
          for (const [pK, aK] of this.segments) aK.sequence === KK && (aK.listedParts = Math.max(aK.listedParts, wK), this.maybeDone(pK, aK));
        else {
          const wK = this.storedWhole.get(KK);
          var iK;
          void 0 !== wK && (this.storedWhole.delete(KK), null === (iK = this.journal) || void 0 === iK || iK.videoSettled(wK))
        }
      }
      settled(KK) {
        const wK = this.segments.get(KK.journalId);
        void 0 !== wK && (wK.settledParts++, this.maybeDone(KK.journalId, wK))
      }
      maybeDone(KK, wK) {
        if (null === wK.totalParts || wK.settledParts < wK.totalParts) return;
        const iK = wK.listedParts >= wK.landedParts;
        var pK, aK;
        wK.uploaded || (wK.uploaded = !0, this.uploader.closeSegment("video", wK.sequence), iK || null === (pK = this.journal) || void 0 === pK || pK.videoUploaded(KK));
        iK && (this.segments.delete(KK), null === (aK = this.journal) || void 0 === aK || aK.videoSettled(KK))
      }
    }
    var Fw = iK(7998),
      Zw = iK(7990),
      xw = iK(7970);
    const yw = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (zw = 64, Sw = hK.m, 9 + zw * ew(Sw))
    };
    var zw, Sw;
    const mw = {
        msPerSecond: AK.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: AK.desktop.captureFrameCostFloorMs
      },
      Tw = {
        count: 1,
        maxBytes: yw.maxBytes
      };
    class Gw {
      constructor(KK, wK) {
        this.deps = KK, this.videoStatus = wK, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Pw({
          onFirstCanvas: KK => {
            void 0 === KK.noVideo ? this.attachToCanvas(KK) : (0, Zw.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = KK.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: KK => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== KK.noVideo ? this.videoUnavailable(KK.noVideo) : null !== this.capture && (this.capture.start(KK), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: KK => {
            this.postToWorker({
              type: "resize",
              cssSize: KK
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
      attachToCanvas(KK) {
        const wK = this.deps.videoConfig;
        let iK = null,
          pK = "video";
        if ("recorded_stills" === this.videoStatus ? (iK = () => {
            this.startStills(KK)
          }, pK = "stills") : "no_game" === this.videoStatus && null !== wK && (iK = () => {
            this.startVideo(KK, wK), this.setVideoStatus("not_filmed", null)
          }), null !== iK) try {
          iK()
        } catch (aK) {
          console.warn(`Session replay couldn't start its ${pK}; recording DOM and events without it.`, aK), this.videoUnavailable(`${pK} couldn't start: ${aK instanceof Error?aK.message:String(aK)}`)
        }
      }
      startVideo(KK, wK) {
        var iK, pK, aK;
        const AK = new Qw,
          XK = (0, hK.r)(wK),
          VK = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          rK = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => QK), VK),
          QK = new ow(this.deps.uploader, XK, this.deps.manifest, this.deps.journal, VK, rK);
        this.beginCapture(AK, QK), this.joiner = rK, this.deps.debug.joiner = null !== (iK = null === rK || void 0 === rK ? void 0 : rK.stats) && void 0 !== iK ? iK : null;
        const WK = (0, xK.getOperatingSystem)(),
          UK = (0, ZK.e)();
        this.postToWorker({
          type: "init",
          videoConfig: wK,
          partPlan: {
            ...XK,
            partDurationMs: wK.partDurationMs,
            keyframeIntervalMs: wK.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: wK.softwareEncoderPlatforms.includes(WK),
            preferQualityLatency: "ios" === WK
          },
          journalRecordingId: null !== (pK = null === (aK = this.deps.journal) || void 0 === aK ? void 0 : aK.recordingId) && void 0 !== pK ? pK : null
        });
        const vK = function(KK, wK, iK, pK) {
          const aK = pK && KK.streamGrabEngines.includes(iK) ? "stream" : KK.videoFrameGrabPlatforms.includes(wK) ? "videoFrame" : "bitmap";
          return {
            path: aK,
            frameCostFloorMs: Math.max(KK.captureFrameCostFloorMs, "stream" === aK ? 2.5 : 0, "ios" === wK ? 3.5 : 0)
          }
        }(wK, WK, UK, jw.isSupported() && !KK.renderer.endsWith("webgpu"));
        this.capture = new tw(AK, wK.maxFps, {
          msPerSecond: wK.captureBudgetMsPerSecond,
          frameCostFloorMs: vK.frameCostFloorMs
        }, {
          path: vK.path,
          maxMacroblocks: wK.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: KK => {
            this.endVideo(), this.videoStopped("stopped_error", KK)
          },
          pausedChanged: xw.m
        }), this.capture.start(KK)
      }
      startStills(KK) {
        const wK = new Qw,
          iK = new ow(this.deps.uploader, Tw, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(wK, iK), this.postToWorker({
          type: "stillsInit",
          plan: yw
        }), this.capture = new tw(wK, 2, mw, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: KK => {
            this.endVideo(), this.videoStopped("stopped_error", KK)
          },
          pausedChanged: xw.m
        }), this.capture.start(KK)
      }
      beginCapture(KK, wK) {
        KK.onmessage = KK => {
          this.onWorkerMessage(KK.data, wK)
        }, KK.onerror = wK => {
          console.error("Session replay video worker error.", wK.message), this.worker === KK && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${wK.message||"it didn't load"}`))
        }, this.worker = KK, this.uploads = wK, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(KK, wK, iK) {
        return new gw(KK, this.deps.recording.uploadToken, new ww(KK.url), {
          stored: (KK, iK, pK) => {
            wK().joinedStored(KK, iK, pK), this.deps.pageExit.segmentLanded()
          },
          handBack: (KK, iK, pK, aK) => {
            wK().joinedHandedBack(KK, iK, pK, aK)
          },
          cut: iK
        }, {
          wait: bw,
          nowMs: Date.now,
          maxHeldBytes: uw[this.deps.platformType]
        })
      }
      onWorkerMessage(KK, wK) {
        var iK, pK, aK, AK;
        switch (KK.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), wK.onWorkerMessage(KK, "videoSegmentOpened" === KK.type ? null === (iK = this.deps.dom()) || void 0 === iK ? void 0 : iK.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(KK, document.hidden);
            break;
          case "stats":
            aK = this.deps.debug, AK = KK.stats, aK.workerStats.push(AK), aK.workerStats.length > 120 && aK.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(KK.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = KK.level, null === (pK = this.capture) || void 0 === pK || pK.setMaxFps(KK.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, bK.e)(),
              level: KK.level,
              maxFps: KK.maxFps,
              reason: KK.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${KK.level} (${KK.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(KK.reason)
        }
      }
      videoUnavailable(KK) {
        var wK, iK;
        null === (wK = this.capture) || void 0 === wK || wK.stop(), this.capture = null, null === (iK = this.worker) || void 0 === iK || iK.terminate(), this.worker = null, this.videoStopped("stopped_error", KK)
      }
      videoStopped(KK, wK) {
        (0, Zw.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = wK, "stopped_error" === KK && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(KK, wK))
      }
      setVideoStatus(KK, wK) {
        this.videoStatus = KK, (0, Zw.p)(KK) || (0, Fw.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, xw.o)(KK, wK)
      }
      maybeLogStats(KK) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const wK = Math.round(1e3 * KK.encodedFrames / KK.windowMs);
        console.warn(`Session replay stats: ${wK} fps encoded, ${KK.encodeWidth}x${KK.encodeHeight} ${KK.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Zw.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var KK;
        null === (KK = this.capture) || void 0 === KK || KK.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const wK = this.worker;
        this.worker = null, setTimeout((() => {
          null === wK || void 0 === wK || wK.terminate()
        }), 15e3)
      }
      postToWorker(KK) {
        var wK;
        null === (wK = this.worker) || void 0 === wK || wK.postMessage(KK)
      }
    }
    const Ew = 3 * JK.c / 4,
      kw = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var lw = iK(43259);
    const nw = {
        count: 1,
        maxBytes: hK.m
      },
      Bw = "image/jpeg";
    class Ki {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JK.e;
        this.uploader = KK, this.manifest = wK, this.relay = iK, this.keepalive = pK, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(KK, wK) {
        let {
          bytes: iK,
          small: pK,
          atMs: aK
        } = KK;
        const AK = iK.byteLength <= nw.maxBytes ? iK : pK;
        null !== AK && (this.latest = {
          bytes: AK,
          small: pK,
          atMs: aK
        }, wK && this.upload())
      }
      upload() {
        var KK, wK;
        const iK = this.latest;
        if (this.stopped || null === iK || iK.atMs <= (null !== (KK = null === (wK = this.queued) || void 0 === wK ? void 0 : wK.atMs) && void 0 !== KK ? KK : -1 / 0)) return;
        const pK = this.takeSequence();
        this.queued = {
          atMs: iK.atMs,
          sequence: pK
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Bw,
          bytes: iK.bytes,
          meta: {
            type: "still",
            atMs: iK.atMs,
            sequence: pK
          },
          part: {
            sequence: pK,
            index: 0,
            slots: nw
          }
        })
      }
      landed(KK) {
        this.manifest.setStill(KK.atMs, KK.sequence), this.uploader.closeSegment("still", KK.sequence)
      }
      dropped(KK) {
        this.uploader.closeSegment("still", KK.sequence)
      }
      beacon() {
        var KK, wK, iK, pK;
        const aK = this.latest;
        if (this.stopped || null === aK || aK.atMs <= (null !== (KK = null === (wK = this.manifest.contents.still) || void 0 === wK ? void 0 : wK.atMs) && void 0 !== KK ? KK : -1 / 0)) return;
        const AK = (null === (iK = this.queued) || void 0 === iK ? void 0 : iK.atMs) === aK.atMs ? this.queued : null;
        if (null !== AK && this.keepalive.isInFlight(Bw)) return void this.manifest.setStill(aK.atMs, AK.sequence);
        const XK = null !== (pK = null === AK || void 0 === AK ? void 0 : AK.sequence) && void 0 !== pK ? pK : this.nextSequence,
          VK = this.uploader.peekTarget("still", XK, 0);
        if (void 0 !== VK)
          for (const rK of [aK.bytes, aK.small])
            if (null !== rK && this.sendBeacon(VK, rK)) return null === AK && this.takeSequence(), void this.manifest.setStill(aK.atMs, XK)
      }
      sendBeacon(KK, wK) {
        var iK, pK;
        const aK = null !== (iK = null === (pK = this.relay) || void 0 === pK ? void 0 : pK.beacon({
          method: "POST",
          url: KK.url,
          fields: KK.fields
        }, wK, Bw, this.keepalive)) && void 0 !== iK ? iK : null;
        if (null !== aK) return aK;
        const {
          form: AK,
          byteLength: XK
        } = (0, lw.g)(KK, wK, Bw);
        return this.keepalive.sendUploadBeacon(KK.url, AK, XK)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const KK = this.nextSequence++;
        return this.prefetchNext(), KK
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Bw, nw)
      }
    }
    var wi = iK(7979),
      ii = iK(43263),
      ai = iK(43270),
      Ai = iK(43287),
      Xi = iK(10457),
      Vi = iK(10465);

    function ri(KK) {
      return 50 * Math.floor(KK / 50)
    }
    class Qi {
      constructor() {
        this.writer = new Xi.c((0, bK.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(KK, wK, iK) {
        null !== KK && (this.setActionBits(KK.getActionBits(), (0, bK.e)()), this.setPointerLocked(KK.isPointerLocked(), (0, bK.e)()), this.unsubscribers.push(KK.onKey(((KK, wK, pK, aK, AK, XK) => {
          const VK = (0, Vi.g)(KK);
          AK || !iK ? this.writer.writeKey(ri(XK), VK, wK, pK, aK) : 0 !== VK && null === (0, Vi.h)(KK) && this.writer.writeKey(ri(XK), 0, wK, pK, aK)
        })), KK.onActions(((KK, wK) => {
          this.setActionBits(KK, wK)
        })), KK.onPointerLock(((KK, wK) => {
          this.setPointerLocked(KK, wK)
        })))), this.unsubscribers.push((0, Rw.fb)((() => {
          const KK = (0, Rw.h)();
          this.writer.writeFrame((0, bK.e)() - KK, KK), this.framesSinceFpsSample++, wK()
        })))
      }
      writeState(KK, wK) {
        this.writer.writeState((0, bK.e)(), {
          backingWidth: KK.canvas.width,
          backingHeight: KK.canvas.height,
          cssWidth: KK.cssWidth,
          cssHeight: KK.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: KK.renderer,
          pingMs: KK.pingMs,
          hidden: wK,
          qualityLevel: KK.qualityLevel
        })
      }
      writeEvent(KK) {
        this.writer.writeEvent((0, bK.e)(), KK)
      }
      sampleFps() {
        const KK = performance.now(),
          wK = KK - this.lastFpsSampleMs,
          iK = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = KK, this.framesSinceFpsSample = 0, 0 === iK || wK <= 0 ? null : 1e3 * iK / wK
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const KK = this.writer.chunkStartMs,
          wK = (0, bK.e)(),
          iK = this.writer.takeChunk(wK);
        return 0 !== this.actionBits && this.writer.writeActions(wK, this.actionBits), this.pointerLocked && this.writer.writeEvent(wK, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: iK,
          startMs: KK,
          endMs: wK
        }
      }
      stop() {
        for (const KK of this.unsubscribers) KK();
        this.unsubscribers = []
      }
      setPointerLocked(KK, wK) {
        KK !== this.pointerLocked && (this.pointerLocked = KK, this.writer.writeEvent(wK, KK ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(KK, wK) {
        KK !== this.actionBits && (this.actionBits = KK, this.writer.writeActions(ri(wK), KK))
      }
    }
    var Wi = iK(43294);
    class Ui {
      constructor(KK, wK) {
        var iK;
        this.recording = KK, this.telemetry = new Qi, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const pK = wK.dryRun ? null : null !== (iK = KK.partJoiner) && void 0 !== iK ? iK : null,
          aK = null === pK ? null : (0, nK.g)(iw(pK)),
          XK = wK.dryRun ? new lw.c : new lw.e((0, DK.c)().segmentUploadUrl, {
            relay: aK
          }),
          VK = wK.dryRun ? function(KK) {
            var wK, iK, pK, aK;
            const XK = AK[KK],
              VK = TK("replayLowMemoryFps");
            return {
              ...XK,
              maxFps: null !== (wK = TK("replayMaxFps")) && void 0 !== wK ? wK : XK.maxFps,
              maxMacroblocks: null !== (iK = TK("replayMaxMacroblocks")) && void 0 !== iK ? iK : XK.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (pK = TK("replayCaptureBudgetMs")) && void 0 !== pK ? pK : XK.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (aK = TK("replayCaptureCostFloorMs")) && void 0 !== aK ? aK : XK.captureFrameCostFloorMs,
              softwareEncoderPlatforms: GK("replayEncoder", "software", "hardware", XK.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: GK("replayGrab", "videoFrame", "bitmap", XK.videoFrameGrabPlatforms),
              streamGrabEngines: EK(XK.streamGrabEngines),
              lowMemoryVideo: null === VK ? XK.lowMemoryVideo : {
                ...XK.lowMemoryVideo,
                maxFps: VK
              }
            }
          }(wK.platformType) : KK.videoConfig && (QK = KK.videoConfig, WK = wK.platformType, {
            ...AK[WK],
            ...QK
          });
        var QK, WK;
        const UK = (0, Zw.e)(VK);
        this.videoConfig = VK && (0, Zw.k)(VK), (0, Fw.j)((0, Zw.p)(UK) ? "video" : "dom_only", KK), this.manifest = new eK(KK.recordingId, KK.uploadToken, !wK.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: KK.expiresAtMs - 6e4,
          onSend: KK => {
            var wK;
            null === (wK = this.journal) || void 0 === wK || wK.manifestSent(KK)
          },
          onListed: KK => {
            let {
              list: wK,
              value: iK
            } = KK;
            var pK, aK;
            if ("videoSegments" === wK) null === (pK = this.video.uploads) || void 0 === pK || pK.listed(iK.sequence, null !== (aK = iK.parts) && void 0 !== aK ? aK : null);
            else if ("telemetrySegments" === wK) {
              var AK;
              null === (AK = this.journal) || void 0 === AK || AK.telemetrySettled(iK.sequence)
            } else {
              var XK;
              null === (XK = this.journal) || void 0 === XK || XK.domSettled(iK.sequence)
            }
          }
        }), !wK.dryRun && Ai.d.supported && (this.journal = new Aw(new Ai.d, KK, this.manifest.contents, (0, DK.c)())), this.debug = function() {
          const KK = {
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
          return window.sessionReplayDebug = KK, KK
        }(), this.uploader = new fw(XK, KK.uploadToken, {
          ...Nw,
          maxBacklogBytes: kw[wK.platformType],
          wait: bw
        }, {
          onUploaded: (KK, wK) => {
            var iK;
            this.debug.uploadedBytesByKind[KK.kind] = (null !== (iK = this.debug.uploadedBytesByKind[KK.kind]) && void 0 !== iK ? iK : 0) + KK.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(KK.meta, wK, KK.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (KK, wK, iK) => {
            var pK;
            if (console.warn(`Session replay dropped a ${KK.kind} segment: ${wK}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === KK.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (pK = this.video.uploads) || void 0 === pK || pK.dropped(KK.meta);
            else if ("still" === KK.meta.type) this.stills.dropped(KK.meta);
            else if ("telemetry" === KK.meta.type && null !== iK) {
              var aK;
              null === (aK = this.journal) || void 0 === aK || aK.telemetrySettled(iK)
            } else if ("dom" === KK.meta.type && null !== iK) {
              var AK;
              null === (AK = this.journal) || void 0 === AK || AK.domSettled(iK)
            }
          },
          onStopped: KK => {
            this.stop(`uploads refused: ${KK}`)
          }
        }), this.stills = new Ki(this.uploader, this.manifest, aK), this.pageExit = new Xw({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var KK, wK;
            null === (KK = this.dom) || void 0 === KK || KK.cut(), null === (wK = this.dom) || void 0 === wK || wK.cutAfterNextBatch()
          },
          postToWorker: KK => {
            this.video.postToWorker(KK)
          },
          writeEvent: KK => {
            this.telemetry.writeEvent(KK)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var KK;
            null === (KK = this.video.joiner) || void 0 === KK || KK.releaseAll()
          }
        }), this.video = new Gw({
          recording: KK,
          videoConfig: this.videoConfig,
          joinerAccess: pK,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: wK.dryRun ? {
            logStats: !0 === zK.f.getItem("replayLogStats")
          } : mK,
          platformType: wK.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, UK);
        const vK = wK.dryRun ? function() {
          var KK;
          const wK = null !== (KK = (0, SK.e)() ? yK.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== KK ? KK : zK.f.getItem("replayPostHogHost");
          return "string" === typeof wK && wK.length > 0 ? {
            apiHost: wK,
            projectApiKey: "dry-run"
          } : null
        }() : KK.posthog;
        if (this.ownFpsMonitor = null === vK ? new Wi.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, rK.m.subscribe("sessionReplayLowFps", (KK => {
            let {
              low: wK
            } = KK;
            this.isStopped || this.onLowFps(wK)
          })), rK.m.subscribe("sessionReplayStayProgress", (KK => {
            !this.isStopped && this.manifest.updateCurrentStay(KK) && this.manifest.sendSoon()
          })), rK.m.subscribe("sessionReplayGameQuit", (KK => {
            let {
              reasons: wK,
              gameName: iK
            } = KK;
            wK.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(iK) && this.pageExit.sendManifest()
          })), null !== wK.currentGame && (this.listStay(wK.currentGame), rK.m.OU("sessionReplayStayOpened", wK.currentGame.gameNameWithVariation)), this.start(KK.expiresAtMs), this.dom = null, null !== vK) {
          const iK = new LK(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: KK => this.isStopped || this.pageExit.isHiding || document.hidden && !KK
          }, this.journal, new HK.b, wK.dryRun ? null : new FK(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = iK, (0, xw.e)({
            recording: KK,
            posthog: vK,
            videoStatus: this.video.videoStatus,
            dryRun: wK.dryRun,
            timelineJournal: this.journal,
            onDomBatch: KK => {
              iK.add(KK)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var KK, wK;
        return null !== (KK = null === (wK = this.videoConfig) || void 0 === wK ? void 0 : wK.manifestIntervalMs) && void 0 !== KK ? KK : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(KK) {
        const {
          lobbyName: wK,
          ...iK
        } = KK;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === wK ? iK : {
          ...iK,
          lobbyName: wK
        })
      }
      gameJoined(KK) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(KK), rK.m.OU("sessionReplayStayOpened", KK.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(KK, wK) {
        this.isStopped || (this.manifest.addCreatorGrant(KK, wK), this.manifest.send())
      }
      onLowFps(KK) {
        this.lowFpsOpen = KK, KK && this.manifest.flagCurrentGame("lowFps")
      }
      start(KK) {
        const wK = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var KK;
          this.flushTelemetry(), null === (KK = this.dom) || void 0 === KK || KK.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, KK - Date.now() - 6e4))), this.pageExit.listen(wK), this.telemetry.attach((0, ai.c)(), (() => {
          var KK;
          null === (KK = this.video.capture) || void 0 === KK || KK.onAfterRender()
        }), (0, XK.s)(this.recording));
        for (const iK of ["error", "unhandledrejection"]) window.addEventListener(iK, (KK => {
          (0, ii.e)(KK) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: wK
        });
        (0, Zw.i)((() => {
          this.video.onCellular()
        }), wK), null !== this.journal && (0, wi.d)(wK)
      }
      stop(KK) {
        var wK, iK;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${KK}`), this.debug.stoppedReason = KK, this.lifetime.abort();
          for (const KK of this.timers) clearTimeout(KK);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, xw.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (wK = this.dom) || void 0 === wK || wK.cut(), null === (iK = this.dom) || void 0 === iK || iK.close(), this.video.endVideo(), this.manifest.send(), (0, Fw.j)("events_only", this.recording)
        }
      }
      onStateTick() {
        var KK, wK;
        const iK = this.video.canvasWatch.check();
        if (null === iK) return;
        const {
          cssSize: pK
        } = this.video.canvasWatch, aK = (0, VK.i)();
        this.telemetry.writeState({
          canvas: null !== (KK = iK.backing) && void 0 !== KK ? KK : iK.canvas,
          cssWidth: pK.width,
          cssHeight: pK.height,
          renderer: iK.renderer,
          pingMs: aK,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Ew && this.flushTelemetry();
        const AK = this.telemetry.sampleFps(),
          XK = document.hidden ? null : AK;
        if (null === (wK = this.ownFpsMonitor) || void 0 === wK || wK.addSample(XK, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: XK,
            pingMs: aK
          }), null !== this.video.capture) {
          const {
            averageMs: KK,
            fps: wK,
            grabPath: iK
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: KK,
            budgetFps: wK,
            grabPath: iK
          }
        }
      }
      onSegmentUploaded(KK, wK, iK) {
        var pK;
        if ("video" === KK.type) null === (pK = this.video.uploads) || void 0 === pK || pK.landed(KK, wK);
        else if ("still" === KK.type) this.stills.landed(KK);
        else if ("dom" === KK.type) {
          var aK;
          null === (aK = this.journal) || void 0 === aK || aK.domLanded(wK, KK.chunk), this.manifest.addDomSegment({
            sequence: wK,
            ...KK.chunk
          })
        } else {
          var AK;
          null === (AK = this.journal) || void 0 === AK || AK.telemetryLanded(wK, iK, KK.startMs, KK.endMs), this.manifest.addTelemetrySegment(wK, KK.startMs, KK.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: KK,
          startMs: wK,
          endMs: iK
        } = this.telemetry.takeChunk(), pK = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: KK,
          meta: {
            type: "telemetry",
            startMs: wK,
            endMs: iK
          }
        });
        var aK;
        null !== pK && (null === (aK = this.journal) || void 0 === aK || aK.telemetryQueued(pK, KK, wK, iK));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39774: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      f: () => aK,
      h: () => VK,
      l: () => AK,
      m: () => XK
    });
    const pK = 4194304,
      aK = 16777216,
      AK = 25,
      XK = 4096,
      VK = 8192
  },
  39769: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => rK,
      h: () => aK,
      i: () => VK,
      m: () => XK,
      p: () => WK,
      q: () => QK,
      t: () => UK
    });
    var pK = iK(39774);
    const aK = "/v1/part",
      AK = "/v1/finish",
      XK = "/v1/release",
      VK = "/v1/relay",
      rK = pK.b,
      QK = 6e4,
      WK = 15e3;

    function UK(KK) {
      return Math.ceil(KK / 16384 * 1e3)
    }
  },
  10457: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => hK,
      g: () => NK
    });
    var pK = iK(10465);
    const aK = 827609666,
      AK = 2,
      XK = 1,
      VK = 13,
      rK = 1,
      QK = 2,
      WK = 3,
      UK = 4,
      vK = 5,
      sK = 7,
      jK = 19,
      tK = 6,
      RK = 7,
      cK = 7,
      PK = 1,
      uK = 2,
      YK = 4,
      qK = 65535,
      gK = 10,
      IK = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      LK = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function HK(KK) {
      return Math.max(0, Math.min(qK, Math.round(KK)))
    }
    class hK {
      constructor(KK) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(KK)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - VK
      }
      writeFrame(KK, wK) {
        this.reserve(sK);
        const iK = this.view,
          pK = this.length;
        iK.setUint8(pK, rK), iK.setUint32(pK + 1, this.timeUnits(KK), !0), iK.setUint16(pK + 5, HK(100 * wK), !0), this.length += sK
      }
      writeState(KK, wK) {
        this.reserve(jK);
        const iK = this.view,
          pK = this.length;
        iK.setUint8(pK, QK), iK.setUint32(pK + 1, this.timeUnits(KK), !0), iK.setUint16(pK + 5, HK(wK.backingWidth), !0), iK.setUint16(pK + 7, HK(wK.backingHeight), !0), iK.setUint16(pK + 9, HK(wK.cssWidth), !0), iK.setUint16(pK + 11, HK(wK.cssHeight), !0), iK.setUint16(pK + 13, HK(100 * wK.devicePixelRatio), !0), iK.setUint8(pK + 15, IK.indexOf(wK.renderer)), iK.setUint16(pK + 16, null === wK.pingMs ? qK : HK(Math.min(wK.pingMs, qK - 1)), !0), iK.setUint8(pK + 18, (wK.hidden ? 1 : 0) | (7 & wK.qualityLevel) << 1), this.length += jK
      }
      writeEvent(KK, wK) {
        this.reserve(tK);
        const iK = this.length;
        this.view.setUint8(iK, WK), this.view.setUint32(iK + 1, this.timeUnits(KK), !0), this.view.setUint8(iK + 5, LK.indexOf(wK)), this.length += tK
      }
      writeActions(KK, wK) {
        this.reserve(RK);
        const iK = this.length;
        this.view.setUint8(iK, UK), this.view.setUint32(iK + 1, this.timeUnits(KK), !0), this.view.setUint16(iK + 5, wK, !0), this.length += RK
      }
      writeKey(KK, wK, iK, pK, aK) {
        this.reserve(cK);
        const AK = this.length;
        this.view.setUint8(AK, vK), this.view.setUint32(AK + 1, this.timeUnits(KK), !0), this.view.setUint8(AK + 5, wK), this.view.setUint8(AK + 6, (iK ? PK : 0) | (pK ? uK : 0) | (aK ? YK : 0)), this.length += cK
      }
      takeChunk(KK) {
        const wK = this.buffer.slice(0, this.length);
        return this.startChunk(KK), wK
      }
      startChunk(KK) {
        this.baseEpochMs = KK, this.view.setUint32(0, aK, !0), this.view.setUint8(4, AK), this.view.setFloat64(5, KK, !0), this.length = VK
      }
      timeUnits(KK) {
        return Math.max(0, Math.round((KK - this.baseEpochMs) * gK))
      }
      reserve(KK) {
        if (this.length + KK <= this.buffer.byteLength) return;
        const wK = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(wK).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = wK, this.view = new DataView(wK)
      }
    }

    function NK(KK) {
      const wK = new DataView(KK),
        iK = KK.byteLength < VK ? 0 : wK.getUint8(4);
      if (iK < XK || iK > AK || wK.getUint32(0, !0) !== aK) throw new Error(`Not a version ${XK}-${AK} replay telemetry chunk`);
      const HK = wK.getFloat64(5, !0),
        hK = {
          baseEpochMs: HK,
          inputRecorded: iK >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        NK = KK => HK + wK.getUint32(KK, !0) / gK;
      let bK = VK;
      for (; bK < KK.byteLength;) {
        const KK = wK.getUint8(bK);
        if (KK === rK) hK.frames.push({
          atMs: NK(bK + 1),
          cpuFrameMs: wK.getUint16(bK + 5, !0) / 100
        }), bK += sK;
        else if (KK === QK) {
          var CK;
          const KK = wK.getUint16(bK + 16, !0),
            iK = wK.getUint8(bK + 18);
          hK.states.push({
            atMs: NK(bK + 1),
            backingWidth: wK.getUint16(bK + 5, !0),
            backingHeight: wK.getUint16(bK + 7, !0),
            cssWidth: wK.getUint16(bK + 9, !0),
            cssHeight: wK.getUint16(bK + 11, !0),
            devicePixelRatio: wK.getUint16(bK + 13, !0) / 100,
            renderer: null !== (CK = IK[wK.getUint8(bK + 15)]) && void 0 !== CK ? CK : "unknown",
            pingMs: KK === qK ? null : KK,
            hidden: 1 === (1 & iK),
            qualityLevel: iK >> 1 & 7
          }), bK += jK
        } else if (KK === WK) {
          var DK;
          hK.events.push({
            atMs: NK(bK + 1),
            event: null !== (DK = LK[wK.getUint8(bK + 5)]) && void 0 !== DK ? DK : "none"
          }), bK += tK
        } else if (KK === UK && hK.inputRecorded) hK.actions.push({
          atMs: NK(bK + 1),
          bits: wK.getUint16(bK + 5, !0)
        }), bK += RK;
        else {
          if (KK !== vK || !hK.inputRecorded) throw new Error(`Unknown replay telemetry record type ${KK} at byte ${bK}`);
          {
            var JK;
            const KK = wK.getUint8(bK + 6);
            hK.keys.push({
              atMs: NK(bK + 1),
              code: null !== (JK = pK.e[wK.getUint8(bK + 5)]) && void 0 !== JK ? JK : pK.e[0],
              down: 0 !== (KK & PK),
              bound: 0 !== (KK & uK),
              inPlay: 0 !== (KK & YK)
            }), bK += cK
          }
        }
      }
      return hK
    }
  },
  43191: (KK, wK, iK) => {
    function pK() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aK(KK) {
      return KK instanceof Uint8Array && (!pK() || !Buffer.isBuffer(KK))
    }

    function AK(KK) {
      return KK instanceof ArrayBuffer
    }

    function XK(KK) {
      return !!pK() && Buffer.isBuffer(KK)
    }
    var VK = iK(43195).d,
      rK = iK(43199).b,
      QK = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    wK.e = function(KK) {
      if (!aK(KK) && !AK(KK) && !XK(KK)) throw new TypeError(QK);
      var wK = !1,
        iK = !1;
      aK(KK) ? wK = !0 : AK(KK) && (iK = !0, KK = new Uint8Array(KK));
      var pK, VK, WK, UK = new rK(KK),
        vK = UK.maxCompressedLength();
      if (wK ? (pK = new Uint8Array(vK), WK = UK.compressToBuffer(pK)) : iK ? (pK = new ArrayBuffer(vK), VK = new Uint8Array(pK), WK = UK.compressToBuffer(VK)) : (pK = Buffer.alloc(vK), WK = UK.compressToBuffer(pK)), !pK.slice) {
        var sK = new Uint8Array(Array.prototype.slice.call(pK, 0, WK));
        if (wK) return sK;
        if (iK) return sK.buffer;
        throw new Error("Not implemented")
      }
      return pK.slice(0, WK)
    }
  },
  43199: (KK, wK) => {
    var iK = new Array(15);

    function pK(KK, wK) {
      return 506832829 * KK >>> wK
    }

    function aK(KK, wK) {
      return KK[wK] + (KK[wK + 1] << 8) + (KK[wK + 2] << 16) + (KK[wK + 3] << 24)
    }

    function AK(KK, wK, iK) {
      return KK[wK] === KK[iK] && KK[wK + 1] === KK[iK + 1] && KK[wK + 2] === KK[iK + 2] && KK[wK + 3] === KK[iK + 3]
    }

    function XK(KK, wK, iK, pK, aK) {
      return iK <= 60 ? (pK[aK] = iK - 1 << 2, aK += 1) : iK < 256 ? (pK[aK] = 240, pK[aK + 1] = iK - 1, aK += 2) : (pK[aK] = 244, pK[aK + 1] = iK - 1 & 255, pK[aK + 2] = iK - 1 >>> 8, aK += 3),
        function(KK, wK, iK, pK, aK) {
          var AK;
          for (AK = 0; AK < aK; AK++) iK[pK + AK] = KK[wK + AK]
        }(KK, wK, pK, aK, iK), aK + iK
    }

    function VK(KK, wK, iK, pK) {
      return pK < 12 && iK < 2048 ? (KK[wK] = 1 + (pK - 4 << 2) + (iK >>> 8 << 5), KK[wK + 1] = 255 & iK, wK + 2) : (KK[wK] = 2 + (pK - 1 << 2), KK[wK + 1] = 255 & iK, KK[wK + 2] = iK >>> 8, wK + 3)
    }

    function rK(KK, wK, iK, pK) {
      for (; pK >= 68;) wK = VK(KK, wK, iK, 64), pK -= 64;
      return pK > 64 && (wK = VK(KK, wK, iK, 60), pK -= 60), VK(KK, wK, iK, pK)
    }

    function QK(KK, wK, VK, QK, WK) {
      for (var UK = 1; 1 << UK <= VK && UK <= 14;) UK += 1;
      var vK = 32 - (UK -= 1);
      "undefined" === typeof iK[UK] && (iK[UK] = new Uint16Array(1 << UK));
      var sK, jK = iK[UK];
      for (sK = 0; sK < jK.length; sK++) jK[sK] = 0;
      var tK, RK, cK, PK, uK, YK, qK, gK, IK, LK, HK = wK + VK,
        hK = wK,
        NK = wK,
        bK = !0;
      if (VK >= 15)
        for (tK = HK - 15, cK = pK(aK(KK, wK += 1), vK); bK;) {
          YK = 32, PK = wK;
          do {
            if (RK = cK, qK = YK >>> 5, YK += 1, PK = (wK = PK) + qK, wK > tK) {
              bK = !1;
              break
            }
            cK = pK(aK(KK, PK), vK), uK = hK + jK[RK], jK[RK] = wK - hK
          } while (!AK(KK, wK, uK));
          if (!bK) break;
          WK = XK(KK, NK, wK - NK, QK, WK);
          do {
            for (gK = wK, IK = 4; wK + IK < HK && KK[wK + IK] === KK[uK + IK];) IK += 1;
            if (wK += IK, WK = rK(QK, WK, gK - uK, IK), NK = wK, wK >= tK) {
              bK = !1;
              break
            }
            jK[pK(aK(KK, wK - 1), vK)] = wK - 1 - hK, uK = hK + jK[LK = pK(aK(KK, wK), vK)], jK[LK] = wK - hK
          } while (AK(KK, wK, uK));
          if (!bK) break;
          cK = pK(aK(KK, wK += 1), vK)
        }
      return NK < HK && (WK = XK(KK, NK, HK - NK, QK, WK)), WK
    }

    function WK(KK) {
      this.array = KK
    }
    WK.prototype.maxCompressedLength = function() {
      var KK = this.array.length;
      return 32 + KK + Math.floor(KK / 6)
    }, WK.prototype.compressToBuffer = function(KK) {
      var wK, iK = this.array,
        pK = iK.length,
        aK = 0,
        AK = 0;
      for (AK = function(KK, wK, iK) {
          do {
            wK[iK] = 127 & KK, (KK >>>= 7) > 0 && (wK[iK] += 128), iK += 1
          } while (KK > 0);
          return iK
        }(pK, KK, AK); aK < pK;) AK = QK(iK, aK, wK = Math.min(pK - aK, 65536), KK, AK), aK += wK;
      return AK
    }, wK.b = WK
  },
  43195: (KK, wK) => {
    var iK = [0, 255, 65535, 16777215, 4294967295];

    function pK(KK, wK, iK, pK, aK) {
      var AK;
      for (AK = 0; AK < aK; AK++) iK[pK + AK] = KK[wK + AK]
    }

    function aK(KK, wK, iK, pK) {
      var aK;
      for (aK = 0; aK < pK; aK++) KK[wK + aK] = KK[wK - iK + aK]
    }

    function AK(KK) {
      this.array = KK, this.pos = 0
    }
    AK.prototype.readUncompressedLength = function() {
      for (var KK, wK, iK = 0, pK = 0; pK < 32 && this.pos < this.array.length;) {
        if (KK = this.array[this.pos], this.pos += 1, (wK = 127 & KK) << pK >>> pK !== wK) return -1;
        if (iK |= wK << pK, KK < 128) return iK;
        pK += 7
      }
      return -1
    }, AK.prototype.uncompressToBuffer = function(KK) {
      for (var wK, AK, XK, VK, rK = this.array, QK = rK.length, WK = this.pos, UK = 0; WK < rK.length;)
        if (wK = rK[WK], WK += 1, 0 === (3 & wK)) {
          if ((AK = 1 + (wK >>> 2)) > 60) {
            if (WK + 3 >= QK) return !1;
            XK = AK - 60, AK = 1 + ((AK = rK[WK] + (rK[WK + 1] << 8) + (rK[WK + 2] << 16) + (rK[WK + 3] << 24)) & iK[XK]), WK += XK
          }
          if (WK + AK > QK) return !1;
          pK(rK, WK, KK, UK, AK), WK += AK, UK += AK
        } else {
          switch (3 & wK) {
            case 1:
              AK = 4 + (wK >>> 2 & 7), VK = rK[WK] + (wK >>> 5 << 8), WK += 1;
              break;
            case 2:
              if (WK + 1 >= QK) return !1;
              AK = 1 + (wK >>> 2), VK = rK[WK] + (rK[WK + 1] << 8), WK += 2;
              break;
            case 3:
              if (WK + 3 >= QK) return !1;
              AK = 1 + (wK >>> 2), VK = rK[WK] + (rK[WK + 1] << 8) + (rK[WK + 2] << 16) + (rK[WK + 3] << 24), WK += 4
          }
          if (0 === VK || VK > UK) return !1;
          aK(KK, UK, VK, AK), UK += AK
        } return !0
    }, wK.d = AK
  },
  42011: KK => {
    KK.exports = function(KK, wK, iK, pK) {
      var aK = self || window;
      try {
        try {
          var AK;
          try {
            AK = new aK.Blob([KK])
          } catch (QK) {
            (AK = new(aK.BlobBuilder || aK.WebKitBlobBuilder || aK.MozBlobBuilder || aK.MSBlobBuilder)).append(KK), AK = AK.getBlob()
          }
          var XK = aK.URL || aK.webkitURL,
            VK = XK.createObjectURL(AK),
            rK = new aK[wK](VK, iK);
          return XK.revokeObjectURL(VK), rK
        } catch (QK) {
          return new aK[wK]("data:application/javascript,".concat(encodeURIComponent(KK)), iK)
        }
      } catch (QK) {
        if (!pK) throw Error("Inline worker is not supported");
        return new aK[wK](pK, iK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);