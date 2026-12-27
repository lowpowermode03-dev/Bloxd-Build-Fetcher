export const id = 73;
export const ids = [73];
export const modules = {
  43285: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      SessionReplayRecorder: () => IQ
    });
    const aZ = {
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
      sZ = {
        ...aZ,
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
      GZ = {
        desktop: aZ,
        mobile: {
          ...sZ,
          maxFps: 5
        },
        tablet: sZ
      };
    var pZ = QZ(6124),
      yZ = QZ(1762),
      rZ = QZ(23),
      NZ = QZ(39613);
    const gZ = [2, 4, 9, 3],
      IZ = pZ.i,
      CZ = [IZ.MouseInteraction, IZ.MouseMove, IZ.TouchMove],
      KZ = [IZ.MouseMove, IZ.MouseInteraction, IZ.Scroll, IZ.ViewportResize, IZ.Input, IZ.TouchMove, IZ.MediaInteraction, IZ.Drag],
      vZ = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function uZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return !1;
      const fZ = ZZ.timestamp;
      return "number" === typeof fZ && fZ > 0 && fZ <= 864e13
    }

    function qZ(ZZ) {
      var fZ;
      return ZZ.type === pZ.e.IncrementalSnapshot ? null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source : void 0
    }
    class zZ {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ZZ) {
        this.eventCount++;
        const fZ = qZ(ZZ);
        this.timestamps.push(ZZ.timestamp), this.active.push(function(ZZ) {
          var fZ;
          return KZ.includes(qZ(ZZ)) || ZZ.type === pZ.e.Custom && (null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.tag) === pZ.p.active
        }(ZZ));
        const QZ = function(ZZ) {
          var fZ;
          const QZ = ZZ.data;
          if (ZZ.type === pZ.e.Custom && "$json_ld" === (null === QZ || void 0 === QZ ? void 0 : QZ.tag)) return;
          const aZ = "string" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.href) ? QZ.href.trim() : void 0,
            sZ = "string" === typeof(null === QZ || void 0 === QZ || null === (fZ = QZ.payload) || void 0 === fZ ? void 0 : fZ.href) ? QZ.payload.href.trim() : void 0;
          return aZ || sZ || void 0
        }(ZZ);
        QZ && this.addUrl(QZ), fZ === IZ.MouseInteraction && gZ.includes(ZZ.data.type) && this.clickCount++, fZ === IZ.Input && this.keypressCount++, CZ.includes(fZ) && this.mouseActivityCount++;
        const aZ = ZZ.data;
        if (ZZ.type === pZ.e.Plugin && "rrweb/console@1" === (null === aZ || void 0 === aZ ? void 0 : aZ.plugin)) {
          var sZ;
          const ZZ = vZ.get(null === (sZ = aZ.payload) || void 0 === sZ ? void 0 : sZ.level);
          "warn" === ZZ ? this.consoleWarnCount++ : "error" === ZZ ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ZZ) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ZZ,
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
      addUrl(ZZ) {
        const fZ = ZZ.slice(0, NZ.j);
        this.firstUrl ??= fZ, this.urls.size < NZ.i && !this.urls.has(fZ) && this.urlsLength + fZ.length <= NZ.h && (this.urls.add(fZ), this.urlsLength += fZ.length)
      }
      activeMs() {
        var ZZ;
        const fZ = this.timestamps.map(((ZZ, fZ) => fZ)).sort(((ZZ, fZ) => this.timestamps[ZZ] - this.timestamps[fZ]));
        let QZ = 0,
          aZ = null,
          sZ = 0;
        for (const pZ of fZ) {
          const ZZ = this.timestamps[pZ],
            fZ = this.active[pZ],
            yZ = !aZ || fZ && !aZ.isActive || aZ.isActive && sZ + 5e3 < ZZ;
          var GZ;
          if (sZ = fZ ? ZZ : sZ, yZ) null !== (GZ = aZ) && void 0 !== GZ && GZ.isActive && (QZ += Math.max(1, aZ.end - aZ.start)), aZ = {
            start: ZZ,
            end: ZZ,
            isActive: fZ
          };
          else aZ.end = ZZ
        }
        return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.isActive && (QZ += Math.max(1, aZ.end - aZ.start)), Math.floor(QZ)
      }
    }
    const hZ = NZ.g / 3;
    class oZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ZZ, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zZ, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ZZ) {
        const fZ = ZZ.events.filter(uZ),
          QZ = fZ.map((fZ => JSON.stringify([ZZ.windowId, fZ]) + "\n"));
        if (0 === QZ.length) return [];
        const aZ = [],
          sZ = QZ.reduce(((ZZ, fZ) => ZZ + fZ.length), 0);
        !this.isEmpty && this.chars + sZ > this.chunkChars && aZ.push(this.finish());
        let GZ = !1;
        return fZ.forEach(((ZZ, fZ) => {
          const sZ = QZ[fZ];
          !this.isEmpty && this.chars + sZ.length > this.chunkChars && (aZ.push(this.finish()), GZ = !1), GZ || (this.counter.addMessage(), GZ = !0), this.counter.addEvent(ZZ), this.lines.push(sZ), this.chars += sZ.length, this.startMs = Math.min(this.startMs, ZZ.timestamp), this.endMs = Math.max(this.endMs, ZZ.timestamp), this.holdsSnapshot ||= ZZ.type === pZ.e.FullSnapshot || ZZ.type === pZ.e.Meta
        })), aZ.filter((ZZ => null !== ZZ))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: ZZ,
          endMs: fZ,
          counter: QZ,
          holdsSnapshot: aZ,
          chunkIndex: sZ,
          tailedChars: GZ
        } = this, pZ = {
          text: this.lines.join(""),
          startMs: ZZ,
          endMs: fZ,
          counter: QZ,
          holdsSnapshot: aZ,
          chunkIndex: sZ,
          tailedChars: GZ
        };
        return this.reset(), pZ
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > hZ) return null;
        const ZZ = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ZZ
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zZ, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function nZ(ZZ) {
      let {
        text: fZ
      } = ZZ;
      return fZ.length <= hZ
    }

    function JZ(ZZ) {
      const {
        text: fZ,
        startMs: QZ,
        endMs: aZ,
        counter: sZ,
        chunkIndex: GZ,
        tailedChars: pZ
      } = ZZ;
      return pZ !== fZ.length && nZ(ZZ) ? {
        chunkIndex: GZ,
        fromChar: pZ,
        text: fZ.slice(pZ),
        startMs: QZ,
        endMs: aZ,
        summary: sZ.finish(0)
      } : null
    }

    function cZ(ZZ, fZ) {
      let {
        startMs: QZ,
        endMs: aZ,
        counter: sZ,
        holdsSnapshot: GZ
      } = ZZ, {
        bytes: pZ,
        inflatedBytes: yZ
      } = fZ;
      return pZ.byteLength > NZ.d || yZ > NZ.g ? (console.warn(`Session replay: dropped a ${yZ}-byte page recording chunk, over the size limits`), null) : {
        bytes: pZ,
        startMs: QZ,
        endMs: aZ,
        summary: sZ.finish(yZ),
        holdsSnapshot: GZ
      }
    }
    var bZ = QZ(43288);
    class AZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.uploader = ZZ, this.timing = fZ, this.journal = QZ, this.packer = aZ, this.exit = sZ, this.writer = new oZ, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ZZ) {
        this.pack(this.writer.add(ZZ)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const fZ = this.journal;
        null === fZ || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ZZ = this.writer.takeTail();
          null !== ZZ && fZ.domTail(ZZ)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ZZ = this.writer.finish();
        this.pack(null === ZZ ? [] : [ZZ])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ZZ = this.packing[this.packing.length - 1];
        return void 0 !== ZZ ? new Promise((fZ => {
          const QZ = ZZ.onQueued;
          ZZ.onQueued = () => {
            null === QZ || void 0 === QZ || QZ(), fZ()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ZZ) {
        const fZ = ZZ.filter((ZZ => {
            const fZ = function(ZZ) {
              let {
                text: fZ
              } = ZZ;
              return fZ.length <= NZ.g || (console.warn(`Session replay: dropped a page recording chunk of ${fZ.length} characters, over the size limits`), !1)
            }(ZZ);
            var QZ;
            fZ || (null === (QZ = this.journal) || void 0 === QZ || QZ.domTailDropped(ZZ.chunkIndex));
            return fZ
          })),
          QZ = this.journalWorks() && fZ.every((ZZ => nZ(ZZ))) && this.packing.every((ZZ => ZZ.journalled));
        if (this.timing.packsNow(QZ)) {
          for (const ZZ of fZ) this.packing.push({
            text: ZZ,
            packed: null,
            journalled: this.tailHolds(ZZ)
          });
          for (const ZZ of [...this.packing]) this.packHere(ZZ);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const aZ of fZ) {
          const ZZ = null === this.journal ? null : JZ(aZ);
          null !== ZZ && this.journal.domTail(ZZ);
          const fZ = {
            text: aZ,
            packed: null,
            journalled: this.tailHolds(aZ)
          };
          this.packing.push(fZ), this.packer.pack(aZ.text).then((ZZ => {
            fZ.packed = ZZ, this.queuePacked()
          }), (() => {
            this.packHere(fZ), this.queuePacked()
          }))
        }
      }
      packHere(ZZ) {
        const fZ = this.packing.indexOf(ZZ);
        if (!(fZ < 0)) try {
          ZZ.packed ??= (0, bZ.d)(ZZ.text.text)
        } catch (sZ) {
          var QZ, aZ;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", sZ), this.packing.splice(fZ, 1), null === (QZ = this.journal) || void 0 === QZ || QZ.domTailDropped(ZZ.text.chunkIndex), null === (aZ = ZZ.onQueued) || void 0 === aZ || aZ.call(ZZ)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ZZ) {
        return this.journalWorks() && nZ(ZZ)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ZZ,
            packed: fZ,
            onQueued: QZ
          } = this.packing.shift();
          this.enqueue(ZZ.chunkIndex, cZ(ZZ, fZ)), null === QZ || void 0 === QZ || QZ()
        }
      }
      enqueue(ZZ, fZ) {
        var QZ, aZ;
        if (null === fZ) return void(null === (aZ = this.journal) || void 0 === aZ || aZ.domTailDropped(ZZ));
        const {
          startMs: sZ,
          endMs: GZ,
          summary: pZ,
          holdsSnapshot: yZ
        } = fZ, rZ = fZ.bytes.buffer, NZ = {
          startMs: sZ,
          endMs: GZ,
          byteLength: rZ.byteLength,
          summary: pZ
        }, gZ = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: rZ,
          meta: {
            type: "dom",
            chunk: NZ
          },
          dropLast: yZ
        };
        if (null !== (QZ = this.exit) && void 0 !== QZ && QZ.takes(rZ.byteLength)) return void this.exit.send(gZ, ZZ);
        const IZ = this.uploader.enqueue(gZ);
        var CZ, KZ;
        null === IZ ? null === (CZ = this.journal) || void 0 === CZ || CZ.domTailDropped(ZZ) : null === (KZ = this.journal) || void 0 === KZ || KZ.domQueued(IZ, rZ, NZ, ZZ)
      }
    }
    var WZ = QZ(43308),
      SZ = QZ(43323),
      LZ = QZ(6634),
      eZ = QZ(43311),
      MZ = QZ(10155),
      XZ = QZ(43316),
      dZ = QZ(43336),
      EZ = QZ(43338),
      tZ = QZ(43344);

    function iZ() {
      return (0, XZ.e)().manifestUrl
    }
    const HZ = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class PZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = fZ, this.sendEnabled = QZ, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...HZ,
          ...aZ
        };
        const sZ = Math.round((0, eZ.e)());
        this.manifest = {
          recordingId: ZZ,
          startedAtMs: sZ,
          endedAtMs: sZ,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ZZ, fZ, QZ) {
        const aZ = {
            sequence: ZZ,
            ...fZ,
            startMs: Math.round(fZ.startMs),
            endMs: Math.round(fZ.endMs),
            ...null === QZ ? {} : {
              parts: QZ
            }
          },
          sZ = this.manifest.videoSegments.findIndex((fZ => fZ.sequence === ZZ)); - 1 === sZ ? this.manifest.videoSegments.push(aZ) : this.manifest.videoSegments[sZ] = aZ, this.sendSoon()
      }
      setStill(ZZ, fZ) {
        var QZ, aZ;
        ZZ > (null !== (QZ = null === (aZ = this.manifest.still) || void 0 === aZ ? void 0 : aZ.atMs) && void 0 !== QZ ? QZ : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ZZ),
          sequence: fZ
        }, this.sendSoon())
      }
      addTelemetrySegment(ZZ, fZ, QZ) {
        this.manifest.telemetrySegments.push({
          sequence: ZZ,
          startMs: Math.round(fZ),
          endMs: Math.round(QZ)
        }), this.sendSoon()
      }
      addDomSegment(ZZ) {
        this.pendingDom.add(ZZ), this.sendSoon(2e3)
      }
      addCreatorGrant(ZZ, fZ) {
        this.creatorGrants.set(ZZ, fZ)
      }
      gameJoined(ZZ) {
        this.gameLeft(), this.manifest.games.push({
          ...ZZ,
          joinedAtMs: Math.round((0, eZ.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ZZ) {
        const fZ = this.manifest.games.at(-1);
        return !(!fZ || (null === ZZ ? null !== fZ.leftAtMs : fZ.gameNameWithVariation !== ZZ)) && (fZ.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ZZ) {
        const fZ = this.manifest.games.at(-1);
        fZ && null === fZ.leftAtMs && (fZ[ZZ] = !0)
      }
      updateCurrentStay(ZZ) {
        var fZ, QZ, aZ;
        const sZ = this.manifest.games.at(-1);
        if (!sZ || null !== sZ.leftAtMs) return !1;
        const GZ = (0, MZ.t)(sZ.furthestStep, ZZ.furthestStep),
          pZ = Math.max(null !== (fZ = sZ.unboundKeyPresses) && void 0 !== fZ ? fZ : 0, null !== (QZ = ZZ.unboundKeyPresses) && void 0 !== QZ ? QZ : 0);
        return (GZ !== sZ.furthestStep || pZ !== (null !== (aZ = sZ.unboundKeyPresses) && void 0 !== aZ ? aZ : 0)) && (void 0 !== GZ && (sZ.furthestStep = GZ), pZ > 0 && (sZ.unboundKeyPresses = pZ), !0)
      }
      gameLeft() {
        const ZZ = this.manifest.games.at(-1);
        ZZ && null === ZZ.leftAtMs && (ZZ.leftAtMs = Math.round((0, eZ.e)()))
      }
      sendSoon() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ZZ, (() => []))
      }
      sendShortly(ZZ) {
        this.schedule(1e3, ZZ)
      }
      send() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var fZ;
        if (this.sending) return void(this.queuedSend = UZ(null !== (fZ = this.queuedSend) && void 0 !== fZ ? fZ : [], ZZ));
        const QZ = this.prepareSend(ZZ);
        null !== QZ && (this.sending = !0, this.postInTurn(QZ).then((ZZ => {
          this.sending = !1, this.retries = "retryLater" === ZZ ? this.retries + 1 : 0;
          const fZ = this.queuedSend;
          null !== fZ ? (this.queuedSend = null, this.send(fZ)) : "retryLater" === ZZ && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: QZ
          }
          of null !== (fZ = this.prepareSend(ZZ)) && void 0 !== fZ ? fZ : []) {
          var fZ;
          dZ.e.sendBeacon(iZ(), JSON.stringify(QZ)) || (0, EZ.b)(iZ(), QZ)
        }
      }
      async postInTurn(ZZ) {
        for (const {
            request: fZ,
            items: QZ
          }
          of ZZ) {
          const ZZ = await (0, EZ.b)(iZ(), fZ);
          if ("retryLater" === ZZ) return ZZ;
          for (const fZ of QZ) fZ.ack("uploaded" === ZZ);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ZZ, fZ) {
        const QZ = Date.now() + ZZ;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= QZ) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const aZ = setTimeout((() => {
          this.send(fZ())
        }), ZZ);
        this.sendTimer = {
          timer: aZ,
          dueMs: QZ
        }
      }
      prepareSend(ZZ) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, eZ.e)());
        const fZ = this.pendingItems(ZZ);
        return this.options.onSend({
          ...this.manifest,
          games: fZ.flatMap((ZZ => "games" === ZZ.list ? [ZZ.value] : []))
        }), (0, tZ.d)(this.requestBase(this.manifest.endedAtMs), fZ)
      }
      requestBase(ZZ) {
        const {
          recordingId: fZ,
          startedAtMs: QZ,
          still: aZ
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: fZ,
            startedAtMs: QZ,
            endedAtMs: ZZ,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === aZ ? {} : {
              still: aZ
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ZZ) {
        const fZ = [];
        for (const aZ of this.creatorGrants.values()) this.ackedGrants.has(aZ) || fZ.push({
          list: "creatorGrants",
          value: aZ,
          ack: () => {
            this.ackedGrants.add(aZ)
          }
        });
        for (const aZ of this.manifest.games) {
          const ZZ = JSON.stringify(aZ);
          this.ackedGames.get(aZ) !== ZZ && fZ.push({
            list: "games",
            value: {
              ...aZ
            },
            ack: () => {
              this.ackedGames.set(aZ, ZZ)
            }
          })
        }
        for (const aZ of this.manifest.videoSegments) this.ackedVideo.get(aZ.sequence) !== aZ && fZ.push({
          list: "videoSegments",
          value: aZ,
          ack: ZZ => {
            this.ackedVideo.set(aZ.sequence, aZ), ZZ && this.options.onListed({
              list: "videoSegments",
              value: aZ
            })
          }
        });
        const QZ = new Set;
        for (const aZ of this.manifest.telemetrySegments) QZ.add(aZ.sequence), this.ackedTelemetry.has(aZ) || fZ.push({
          list: "telemetrySegments",
          value: aZ,
          ack: ZZ => {
            this.ackedTelemetry.add(aZ), ZZ && this.options.onListed({
              list: "telemetrySegments",
              value: aZ
            })
          }
        });
        for (const aZ of this.pendingDom) fZ.push({
          list: "domSegments",
          value: aZ,
          ack: ZZ => {
            this.pendingDom.delete(aZ), ZZ && this.options.onListed({
              list: "domSegments",
              value: aZ
            })
          }
        });
        for (const aZ of UZ([], ZZ)) QZ.has(aZ.sequence) || fZ.push({
          list: "telemetrySegments",
          value: aZ,
          ack: () => {}
        });
        return fZ
      }
    }

    function UZ(ZZ, fZ) {
      const QZ = [...ZZ];
      for (const aZ of fZ) QZ.some((ZZ => ZZ.sequence === aZ.sequence)) || QZ.push({
        sequence: aZ.sequence,
        startMs: Math.round(aZ.startMs),
        endMs: Math.round(aZ.endMs)
      });
      return QZ
    }
    class kZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.manifest = ZZ, this.uploader = fZ, this.journal = QZ, this.leaving = aZ
      }
      takes(ZZ) {
        return this.leaving() && ZZ <= SZ.e
      }
      send(ZZ, fZ) {
        var QZ;
        const aZ = this.uploader.takeSequence("dom"),
          {
            chunk: sZ
          } = ZZ.meta;
        null === (QZ = this.journal) || void 0 === QZ || QZ.domQueued(aZ, ZZ.bytes, sZ, fZ);
        const GZ = this.manifest.requestBase(Math.max(Math.round((0, eZ.e)()), sZ.endMs)),
          pZ = {
            ...GZ,
            manifest: {
              ...GZ.manifest,
              domSegments: [{
                sequence: aZ,
                ...sZ
              }]
            },
            domChunks: [(0, LZ.f)(new Uint8Array(ZZ.bytes))]
          };
        (0, EZ.b)(iZ(), pZ).then((fZ => {
          var QZ;
          "uploaded" === fZ ? null === (QZ = this.journal) || void 0 === QZ || QZ.domSettled(aZ) : this.uploader.enqueue({
            ...ZZ,
            sequence: aZ
          })
        }))
      }
    }
    var VZ = QZ(6276),
      DZ = QZ(116),
      YZ = QZ(128),
      OZ = QZ(34),
      FZ = QZ(7721);
    const TZ = {
      logStats: !1
    };

    function RZ(ZZ) {
      const fZ = OZ.j.getItem(ZZ);
      return "number" === typeof fZ && Number.isFinite(fZ) ? fZ : null
    }

    function mZ(ZZ, fZ, QZ, aZ) {
      const sZ = OZ.j.getItem(ZZ);
      return sZ === fZ ? [(0, DZ.getOperatingSystem)()] : sZ === QZ ? [] : aZ
    }

    function lZ(ZZ) {
      const fZ = OZ.j.getItem("replayGrab");
      return "stream" === fZ ? [(0, VZ.d)()] : "videoFrame" === fZ || "bitmap" === fZ ? [] : ZZ
    }
    var xZ = QZ(39610),
      wZ = QZ(1532),
      jZ = QZ(43347),
      BZ = QZ(43354);

    function Zf(ZZ) {
      return `replayJoiner/${ZZ}`
    }
    class ff {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dZ.e;
        this.baseUrl = ZZ, this.keepalive = fZ
      }
      postPart(ZZ, fZ) {
        const QZ = (0, jZ.d)(ZZ, fZ),
          aZ = xZ.m + (0, xZ.r)(QZ.size);
        return this.post(xZ.h, QZ, QZ.size, aZ, ZZ.sequence)
      }
      finish(ZZ) {
        const fZ = JSON.stringify(ZZ);
        return this.post(xZ.e, fZ, (0, dZ.f)(fZ), 2 * xZ.m, ZZ.sequence)
      }
      release(ZZ) {
        return !this.keepalive.isInFlight(Zf(ZZ.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${xZ.k}`, JSON.stringify(ZZ))
      }
      async post(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = `${this.baseUrl}${ZZ}`,
          pZ = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: fZ,
            signal: (0, wZ.v)(aZ)
          },
          yZ = QZ <= dZ.b ? await this.keepalive.fetch(GZ, pZ, QZ, Zf(sZ)) : await fetch(GZ, pZ);
        if (!yZ.ok) throw new BZ.c(`Part joiner ${ZZ} failed with ${yZ.status}`, yZ.status);
        return await yZ.json()
      }
    }

    function Qf(ZZ) {
      return {
        releaseUrl: `${ZZ.url}${xZ.k}`,
        token: ZZ.token,
        relay: {
          url: `${ZZ.url}${xZ.i}`,
          maxBytes: xZ.g
        }
      }
    }
    var af = QZ(7736);

    function sf(ZZ) {
      return {
        ...ZZ,
        videoSegments: [],
        telemetrySegments: [],
        games: ZZ.games.map((ZZ => ({
          ...ZZ
        })))
      }
    }
    class Gf {
      constructor(ZZ, fZ, QZ, aZ) {
        var sZ;
        this.journal = ZZ, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: fZ.recordingId,
          uploadToken: fZ.uploadToken,
          expiresAtMs: fZ.expiresAtMs,
          nextVideoSequence: 0,
          manifest: sf(QZ),
          endpoints: aZ,
          lateUploadUntilMs: fZ.expiresAtMs + SZ.g,
          ...void 0 === fZ.partJoiner ? {} : {
            partJoiner: Qf(fZ.partJoiner)
          }
        }, null === (sZ = navigator.locks) || void 0 === sZ || sZ.request((0, af.r)(fZ.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ZZ) {
        this.record.manifest = sf(ZZ), this.putRecording()
      }
      videoQueued(ZZ, fZ) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, fZ + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ZZ, fZ)
      }
      videoPartLanded(ZZ, fZ, QZ) {
        this.landedVideo.set(ZZ, {
          segmentId: ZZ,
          ...fZ
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ZZ,
          ...fZ
        }, QZ)
      }
      telemetryQueued(ZZ, fZ, QZ, aZ) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ZZ,
          startMs: QZ,
          endMs: aZ,
          bytes: fZ
        })
      }
      videoUploaded(ZZ) {
        this.journal.removeVideoChunks(this.record.recordingId, ZZ)
      }
      videoSettled(ZZ) {
        this.landedVideo.delete(ZZ), this.journal.removeVideo(this.record.recordingId, ZZ)
      }
      telemetryLanded(ZZ, fZ, QZ, aZ) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ZZ,
          startMs: QZ,
          endMs: aZ,
          bytes: fZ,
          landed: !0
        })
      }
      telemetrySettled(ZZ) {
        this.journal.removeTelemetry(this.record.recordingId, ZZ)
      }
      domQueued(ZZ, fZ, QZ, aZ) {
        var sZ;
        this.record.nextDomSequence = Math.max(null !== (sZ = this.record.nextDomSequence) && void 0 !== sZ ? sZ : 0, ZZ + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ZZ,
          chunk: QZ,
          bytes: fZ
        }, aZ)
      }
      domTail(ZZ) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ZZ
        })
      }
      domTailDropped(ZZ) {
        this.journal.removeDomTail(this.record.recordingId, ZZ)
      }
      domLanded(ZZ, fZ) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ZZ,
          chunk: fZ,
          bytes: null
        })
      }
      domSettled(ZZ) {
        this.journal.removeDom(this.record.recordingId, ZZ)
      }
      timelineQueued(ZZ) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ZZ.uuid,
          event: ZZ
        })
      }
      timelineSettled(ZZ) {
        this.journal.removeTimeline(this.record.recordingId, ZZ)
      }
      setMarker() {
        OZ.j.setItem(af.l, !0)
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
    class pf {
      constructor(ZZ) {
        this.deps = ZZ, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ZZ) {
        document.addEventListener("visibilitychange", (() => {
          const ZZ = document.hidden;
          this.deps.writeEvent(ZZ ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ZZ
          }), ZZ ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ZZ
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ZZ
        }), window.addEventListener("pagehide", (ZZ => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ZZ.persisted || this.deps.releaseJoined()
        }), {
          signal: ZZ
        })
      }
      flushTelemetryOnExit() {
        const ZZ = performance.now();
        ZZ - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ZZ)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ZZ => {
          let {
            sequence: fZ,
            meta: QZ
          } = ZZ;
          return "telemetry" === QZ.type ? [{
            sequence: fZ,
            startMs: QZ.startMs,
            endMs: QZ.endMs
          }] : []
        }))
      }
    }
    var yf = QZ(42033),
      rf = QZ.n(yf);

    function Nf() {
      return rf()('/*! For license information please see sessionReplayVideo.worker.151cd158.worker.js.LICENSE.txt */\n(()=>{var ZZ={10:()=>{}},fZ={};function QZ(aZ){var sZ=fZ[aZ];if(void 0!==sZ)return sZ.exports;var GZ=fZ[aZ]={exports:{}};return ZZ[aZ](GZ,GZ.exports,QZ),GZ.exports}(()=>{var ZZ,fZ=Object.getPrototypeOf?ZZ=>Object.getPrototypeOf(ZZ):ZZ=>ZZ.__proto__;QZ.t=function(aZ,sZ){if(1&sZ&&(aZ=this(aZ)),8&sZ)return aZ;if("object"===typeof aZ&&aZ){if(4&sZ&&aZ.__esModule)return aZ;if(16&sZ&&"function"===typeof aZ.then)return aZ}var GZ=Object.create(null);QZ.r(GZ);var pZ={};ZZ=ZZ||[null,fZ({}),fZ([]),fZ(fZ)];for(var yZ=2&sZ&&aZ;"object"==typeof yZ&&!~ZZ.indexOf(yZ);yZ=fZ(yZ))Object.getOwnPropertyNames(yZ).forEach((ZZ=>pZ[ZZ]=()=>aZ[ZZ]));return pZ.default=()=>aZ,QZ.d(GZ,pZ),GZ}})(),QZ.d=(ZZ,fZ)=>{for(var aZ in fZ)QZ.o(fZ,aZ)&&!QZ.o(ZZ,aZ)&&Object.defineProperty(ZZ,aZ,{enumerable:!0,get:fZ[aZ]})},QZ.o=(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),QZ.r=ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ZZ,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ZZ,"__esModule",{value:!0})};let aZ=Date.now()-performance.now();function sZ(){const ZZ=performance.now(),fZ=Date.now();return Math.abs(fZ-(ZZ+aZ))>20&&(aZ=fZ-ZZ),ZZ+aZ}class GZ{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ZZ){const fZ=sZ()-ZZ;(fZ<this.offsetMs||fZ-this.offsetMs>1e3)&&(this.offsetMs=fZ)}recordingMs(ZZ){return ZZ/1e3+this.offsetMs}}const pZ=[66,88,70,80];function yZ(ZZ){return 8+ZZ}function rZ(ZZ){const fZ=new Uint8Array(function(ZZ){return ZZ.reduce(((ZZ,fZ)=>ZZ+yZ(fZ.bytes.byteLength)),9)}(ZZ)),QZ=new DataView(fZ.buffer);fZ.set(pZ,0),QZ.setUint8(4,1),QZ.setUint32(5,ZZ.length,!0);let aZ=9,sZ=9+8*ZZ.length;for(const GZ of ZZ)QZ.setUint32(aZ,Math.max(0,Math.round(GZ.offsetMs)),!0),QZ.setUint32(aZ+4,GZ.bytes.byteLength,!0),fZ.set(new Uint8Array(GZ.bytes),sZ),aZ+=8,sZ+=GZ.bytes.byteLength;return fZ.buffer}const NZ=[...[.7,.6,.5,.42,.35].map((ZZ=>({width:640,quality:ZZ}))),{width:480,quality:.35},{width:360,quality:.35}],gZ=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function IZ(){return new CZ(NZ,28e3)}class CZ{constructor(ZZ,fZ){this.steps=ZZ,this.targetBytes=fZ,this.index=0}get step(){return this.steps[this.index]}record(ZZ){ZZ>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ZZ<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class KZ{constructor(ZZ){this.post=ZZ,this.full=IZ(),this.small=new CZ(gZ,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ZZ,fZ){if(this.due(ZZ.timestamp))try{this.start(vZ(ZZ,ZZ.displayWidth,ZZ.displayHeight,this.full.step.width),null,fZ)}catch(QZ){this.fail(QZ)}}offerEncoded(ZZ,fZ,QZ,aZ){if(this.due(QZ))try{this.start(ZZ,fZ.slice(0),aZ)}catch(sZ){this.fail(sZ)}}due(ZZ){return!(this.failed||this.encoding||ZZ-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ZZ,!0)}start(ZZ,fZ,QZ){const aZ=vZ(ZZ,ZZ.width,ZZ.height,this.small.step.width);this.encoding=!0,this.encode(ZZ,fZ,aZ,QZ).finally((()=>{this.encoding=!1}))}async encode(ZZ,fZ,QZ,aZ){try{const[sZ,GZ]=await Promise.all([null!==fZ&&void 0!==fZ?fZ:this.encodeFull(ZZ),QZ.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(GZ.size);const pZ=GZ.size<=8192?await GZ.arrayBuffer():null;this.post({type:"still",bytes:sZ,small:pZ,atMs:aZ},null===pZ?[sZ]:[sZ,pZ])}catch(sZ){this.fail(sZ)}}async encodeFull(ZZ){const fZ=await ZZ.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(fZ.size),fZ.arrayBuffer()}fail(ZZ){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ZZ)}}function vZ(ZZ,fZ,QZ,aZ){const sZ=Math.min(aZ,fZ),GZ=Math.max(1,Math.round(QZ*sZ/fZ)),pZ=new OffscreenCanvas(sZ,GZ),yZ=pZ.getContext("2d");if(null===yZ)throw new Error("no 2D context");return yZ.drawImage(ZZ,0,0,sZ,GZ),pZ}class uZ{constructor(ZZ,fZ){this.plan=ZZ,this.post=fZ,this.ladder=IZ(),this.clock=new GZ,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new KZ(fZ)}handleFrame(ZZ,fZ,QZ){if(this.clock.noteArrival(fZ/1e3),this.stopped||this.encoding||this.hidden)return void ZZ.close();const aZ=this.clock.recordingMs(fZ),sZ=this.pack,GZ=null===sZ||this.endsPack(sZ,aZ)?this.ladder.step.width:sZ.maxWidth;let pZ;try{if(pZ=vZ(ZZ,ZZ.width,ZZ.height,GZ),function(ZZ){const fZ=vZ(ZZ,ZZ.width,ZZ.height,16),QZ=fZ.getContext("2d");if(null===QZ)return!1;const{data:aZ}=QZ.getImageData(0,0,fZ.width,fZ.height);for(let sZ=0;sZ<aZ.length;sZ+=4)if(0!==aZ[sZ]||0!==aZ[sZ+1]||0!==aZ[sZ+2])return!1;return!0}(pZ))return void(null!==sZ&&this.endsPack(sZ,aZ)&&this.flush())}catch(yZ){return void this.fail(yZ)}finally{ZZ.close()}this.encoding=!0,this.encode(pZ,{atMs:aZ,timestampUs:fZ,maxWidth:GZ,generation:this.generation},QZ).finally((()=>{this.encoding=!1}))}setHidden(ZZ){this.hidden=ZZ,ZZ&&this.flush()}flush(){this.generation++;const ZZ=this.pack;if(this.pack=null,null===ZZ||0===ZZ.frames.length)return;const fZ=this.nextJournalId++,QZ=rZ(ZZ.frames);this.post({type:"videoSegmentOpened",journalId:fZ}),this.post({type:"videoPart",journalId:fZ,index:0,bytes:QZ,meta:{startMs:ZZ.startMs,endMs:ZZ.lastMs+ZZ.frameMs,width:ZZ.width,height:ZZ.height,codec:"jpeg"},completeUntilUs:ZZ.lastUs,completeUntilIndex:null},[QZ]),this.post({type:"videoSegmentClosed",journalId:fZ,parts:1})}endsPack(ZZ,fZ){return fZ-ZZ.startMs>=this.plan.segmentDurationMs||ZZ.frames.length>=this.plan.maxFrames}async encode(ZZ,fZ,QZ){try{const aZ=await ZZ.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});fZ.maxWidth===this.ladder.step.width&&this.ladder.record(aZ.size);const sZ=await aZ.arrayBuffer();if(this.stopped)return;null===QZ||this.hidden||fZ.generation!==this.generation?null===QZ&&null!==this.pack&&this.endsPack(this.pack,fZ.atMs)&&this.flush():this.add(sZ,fZ,QZ,ZZ),this.still.offerEncoded(ZZ,sZ,fZ.timestampUs,fZ.atMs)}catch(aZ){this.fail(aZ)}}add(ZZ,fZ,QZ,aZ){var sZ;let{atMs:GZ,timestampUs:pZ,maxWidth:rZ}=fZ;const NZ=yZ(ZZ.byteLength),gZ=this.pack;if(null!==gZ&&(gZ.width!==aZ.width||gZ.height!==aZ.height||this.endsPack(gZ,GZ)||gZ.bytes+NZ>this.plan.maxBytes)&&this.flush(),9+NZ>this.plan.maxBytes)return;const IZ=null!==(sZ=this.pack)&&void 0!==sZ?sZ:{startMs:GZ,lastMs:GZ,lastUs:pZ,frameMs:0,maxWidth:rZ,width:aZ.width,height:aZ.height,bytes:9,frames:[]};IZ.frames.push({offsetMs:GZ-IZ.startMs,bytes:ZZ}),IZ.bytes+=NZ,IZ.lastMs=GZ,IZ.lastUs=pZ,IZ.frameMs=1e3/QZ,this.pack=IZ}fail(ZZ){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ZZ instanceof Error?ZZ.message:String(ZZ)}`}))}}const qZ="bloxdSessionReplayTails";const zZ=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function hZ(ZZ){return new Promise(((fZ,QZ)=>{ZZ.onsuccess=()=>{fZ(ZZ.result)},ZZ.onerror=()=>{QZ(ZZ.error)}}))}function oZ(ZZ){return new Promise(((fZ,QZ)=>{ZZ.oncomplete=()=>{fZ()},ZZ.onerror=()=>{QZ(ZZ.error)},ZZ.onabort=()=>{var fZ;QZ(null!==(fZ=ZZ.error)&&void 0!==fZ?fZ:new Error("IndexedDB transaction aborted"))}}))}function nZ(ZZ){return IDBKeyRange.bound([ZZ],[ZZ,[]])}function JZ(ZZ,fZ){return IDBKeyRange.bound([ZZ,fZ],[ZZ,fZ,[]])}class cZ{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ZZ){this.write(["recordings"],(fZ=>{fZ.objectStore("recordings").put(ZZ)}))}putVideoSequence(ZZ,fZ,QZ){this.write(["recordings","videoSequences"],(aZ=>{aZ.objectStore("recordings").put(ZZ),aZ.objectStore("videoSequences").put({recordingId:ZZ.recordingId,segmentId:fZ,sequence:QZ})}))}appendVideo(ZZ,fZ){this.write(["videoHeaders","videoChunks"],(QZ=>{QZ.objectStore("videoHeaders").put(ZZ);const aZ=QZ.objectStore("videoChunks");for(const ZZ of fZ)aZ.put(ZZ)}))}putVideoProgress(ZZ,fZ){this.write(["videoProgress","videoChunks"],(QZ=>{if(QZ.objectStore("videoProgress").put(ZZ),fZ>0){const{recordingId:aZ,segmentId:sZ}=ZZ;QZ.objectStore("videoChunks").delete(IDBKeyRange.bound([aZ,sZ,0],[aZ,sZ,fZ],!1,!0))}}))}removeVideoChunks(ZZ,fZ){this.write(["videoChunks"],(QZ=>{QZ.objectStore("videoChunks").delete(JZ(ZZ,fZ))}))}removeVideo(ZZ,fZ){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(QZ=>{QZ.objectStore("videoHeaders").delete([ZZ,fZ]),QZ.objectStore("videoChunks").delete(JZ(ZZ,fZ)),QZ.objectStore("videoSequences").delete([ZZ,fZ]),QZ.objectStore("videoProgress").delete([ZZ,fZ])}))}putTelemetry(ZZ){this.write(["telemetry"],(fZ=>{fZ.objectStore("telemetry").put(ZZ)}))}removeTelemetry(ZZ,fZ){this.write(["telemetry"],(QZ=>{QZ.objectStore("telemetry").delete([ZZ,fZ])}))}putDom(ZZ){this.write(["dom"],(fZ=>{fZ.objectStore("dom").put(ZZ)}))}queueDom(ZZ,fZ,QZ){this.write(["recordings","dom","domTail"],(aZ=>{aZ.objectStore("recordings").put(ZZ),aZ.objectStore("dom").put(fZ),aZ.objectStore("domTail").delete(JZ(fZ.recordingId,QZ))}),(aZ=>{console.warn(`Session replay couldn\'t journal page recording chunk ${fZ.sequence}; a closing tab may lose it.`,aZ),this.write(["recordings","domTail"],(aZ=>{aZ.objectStore("recordings").put(ZZ),aZ.objectStore("domTail").delete(JZ(fZ.recordingId,QZ))}))}))}putDomTail(ZZ){this.tailRecordings.add(ZZ.recordingId),this.write(["domTail"],(fZ=>{fZ.objectStore("domTail").put(ZZ)}))}removeDomTail(ZZ,fZ){this.write(["domTail"],(QZ=>{QZ.objectStore("domTail").delete(JZ(ZZ,fZ))}))}removeDom(ZZ,fZ){this.write(["dom"],(QZ=>{QZ.objectStore("dom").delete([ZZ,fZ])}))}putTimeline(ZZ){this.write(["timeline"],(fZ=>{fZ.objectStore("timeline").put(ZZ)}))}removeTimeline(ZZ,fZ){0!==fZ.length&&this.write(["timeline"],(QZ=>{const aZ=QZ.objectStore("timeline");for(const sZ of fZ)aZ.delete([ZZ,sZ])}))}async listRecordings(){const ZZ=await this.open();return await hZ(ZZ.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ZZ){const fZ=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),QZ=nZ(ZZ.recordingId),aZ=ZZ=>hZ(fZ.objectStore(ZZ).getAll(QZ)),[sZ,GZ,pZ,yZ,rZ,NZ,gZ,IZ]=await Promise.all([aZ("videoHeaders"),aZ("videoChunks"),aZ("videoSequences"),aZ("videoProgress"),aZ("telemetry"),aZ("dom"),aZ("domTail"),aZ("timeline")]);return{recording:ZZ,telemetry:rZ,dom:NZ,domTails:gZ,timeline:IZ,video:sZ.map((ZZ=>{var fZ,QZ,aZ;return{header:ZZ,sequence:null!==(fZ=null===(QZ=pZ.find((fZ=>fZ.segmentId===ZZ.segmentId)))||void 0===QZ?void 0:QZ.sequence)&&void 0!==fZ?fZ:null,progress:null!==(aZ=yZ.find((fZ=>fZ.segmentId===ZZ.segmentId)))&&void 0!==aZ?aZ:null,chunks:GZ.filter((fZ=>fZ.segmentId===ZZ.segmentId))}}))}}async deleteRecording(ZZ){const fZ=(await this.open()).transaction([...zZ],"readwrite");fZ.objectStore("recordings").delete(ZZ);for(const QZ of zZ.slice(1))fZ.objectStore(QZ).delete(nZ(ZZ));await oZ(fZ)}async forgetSent(ZZ,fZ){const QZ=(await this.open()).transaction([...zZ],"readwrite"),{recordingId:aZ}=ZZ;QZ.objectStore("recordings").put(ZZ);for(const sZ of fZ.videoSegmentIds)QZ.objectStore("videoHeaders").delete([aZ,sZ]),QZ.objectStore("videoChunks").delete(JZ(aZ,sZ)),QZ.objectStore("videoSequences").delete([aZ,sZ]),QZ.objectStore("videoProgress").delete([aZ,sZ]);for(const sZ of fZ.telemetrySequences)QZ.objectStore("telemetry").delete([aZ,sZ]);for(const sZ of fZ.domSequences)QZ.objectStore("dom").delete([aZ,sZ]);for(const sZ of fZ.domTailChunks)QZ.objectStore("domTail").delete(JZ(aZ,sZ));for(const sZ of fZ.timelineUuids)QZ.objectStore("timeline").delete([aZ,sZ]);await oZ(QZ)}write(ZZ,fZ){let QZ=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ZZ=>{this.fail(ZZ)};if(this.failed)return;const aZ=aZ=>{try{var sZ;const GZ=aZ.transaction(ZZ,"readwrite");fZ(GZ),null===(sZ=GZ.commit)||void 0===sZ||sZ.call(GZ),oZ(GZ).catch(QZ)}catch(GZ){QZ(GZ)}};null===this.db?this.open().then(aZ,(ZZ=>{this.fail(ZZ)})):aZ(this.db)}fail(ZZ){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ZZ),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ZZ=ZZ=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ZZ)};try{const fZ=this.db.transaction(["domTail"],"readwrite");for(const ZZ of this.tailRecordings)fZ.objectStore("domTail").delete(nZ(ZZ));oZ(fZ).catch(ZZ)}catch(fZ){ZZ(fZ)}}open(){return this.opening??=new Promise(((ZZ,fZ)=>{const QZ=indexedDB.open(qZ,5);QZ.onupgradeneeded=ZZ=>{const fZ=QZ.result;ZZ.oldVersion<1&&(fZ.createObjectStore("recordings",{keyPath:"recordingId"}),fZ.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),fZ.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),fZ.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),fZ.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ZZ.oldVersion<2&&fZ.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ZZ.oldVersion<3&&fZ.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ZZ.oldVersion<4&&fZ.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),fZ.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let aZ=!1;QZ.onblocked=()=>{aZ=!0,fZ(new Error("An older tab holds the upload journal at an earlier version"))},QZ.onsuccess=()=>{aZ?QZ.result.close():(this.db=QZ.result,this.db.onversionchange=()=>{var ZZ;this.dropTails(),null===(ZZ=this.db)||void 0===ZZ||ZZ.close(),this.db=null,this.opening=null},ZZ(QZ.result))},QZ.onerror=()=>{fZ(QZ.error)}})),this.opening}}const bZ=.56,AZ=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:bZ},{fpsScale:.5,areaScale:bZ},{fpsScale:1/3,areaScale:bZ},{fpsScale:1/6,areaScale:bZ},{fpsScale:0,areaScale:bZ}];function WZ(ZZ,fZ){const{maxFps:QZ,maxMacroblocks:aZ}=ZZ;return{maxFps:Math.max(Math.min(2,QZ),Math.round(QZ*fZ.fpsScale)),maxMacroblocks:Math.max(Math.min(510,aZ),Math.floor(aZ*fZ.areaScale))}}class SZ{constructor(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:AZ.length-1;this.lowestLevel=ZZ,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return AZ[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ZZ){this.firstSampleMs??=ZZ.nowMs;const fZ=null!==ZZ.pingMs&&ZZ.pingMs>300,QZ=ZZ.nowMs-this.firstSampleMs>=3e4;QZ&&(null!==ZZ.gameFps&&ZZ.gameFps<24||fZ)?this.gameStrugglingSinceMs??=ZZ.nowMs:this.gameStrugglingSinceMs=null,QZ&&ZZ.encoderBackpressureDrops>0?this.backpressureSinceMs??=ZZ.nowMs:this.backpressureSinceMs=null;const aZ=null!==this.backpressureSinceMs&&ZZ.nowMs-this.backpressureSinceMs>=3e3,sZ=aZ||null!==this.gameStrugglingSinceMs&&ZZ.nowMs-this.gameStrugglingSinceMs>=1e4,GZ=this.steppedDownForGameFps?45:24,pZ=0===ZZ.encoderBackpressureDrops&&!fZ&&(null===ZZ.gameFps||ZZ.gameFps>=GZ);return sZ?(this.healthySinceMs=null,this.level<this.lowestLevel&&ZZ.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ZZ.nowMs,this.lastChangeReason=aZ?"encoderBackpressure":fZ?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):pZ&&0!==this.level?(this.healthySinceMs??=ZZ.nowMs,ZZ.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ZZ.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function LZ(ZZ,fZ){return ZZ.width===fZ.width&&ZZ.height===fZ.height}function eZ(ZZ){return Math.max(2,2*Math.floor(ZZ/2))}function MZ(ZZ){return Math.ceil(ZZ.width/16)*Math.ceil(ZZ.height/16)}function XZ(ZZ,fZ,QZ){const aZ=ZZ.bitrate*MZ(fZ)/ZZ.maxMacroblocks;return QZ*Math.min(ZZ.bitrate,Math.max(ZZ.minBitrate,aZ/QZ))}class dZ{constructor(ZZ){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ZZ}setMaxFps(ZZ){const fZ=1e3/ZZ;this.nextDueMs+=fZ-this.intervalMs,this.intervalMs=fZ}shouldKeep(ZZ){return!(ZZ<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ZZ-this.nextDueMs>this.intervalMs?ZZ+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const EZ=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],tZ=["variable","constant"],iZ=["realtime","quality"],HZ=["quality","realtime"];class PZ{constructor(){this.canvas=null,this.context=null}scale(ZZ,fZ){if(ZZ.displayWidth===fZ.width&&ZZ.displayHeight===fZ.height)return ZZ;return this.contextFor(fZ).drawImage(ZZ,0,0,fZ.width,fZ.height),new VideoFrame(this.canvas,{timestamp:ZZ.timestamp,alpha:"discard"})}contextFor(ZZ){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ZZ.width,ZZ.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ZZ.width&&this.canvas.height===ZZ.height||(this.canvas.width=ZZ.width,this.canvas.height=ZZ.height),this.context}}function UZ(ZZ){if(!ZZ)throw new Error("Assertion failed.")}const kZ=Math.PI/180,VZ=(Math.PI,[1,0,0,0,1,0,0,0,1]),DZ=ZZ=>{const fZ=ZZ*kZ,QZ=Math.round(Math.cos(fZ)),aZ=Math.round(Math.sin(fZ));return[QZ,aZ,0,-aZ,QZ,0,0,0,1]},YZ=(ZZ,fZ)=>[1,0,0,0,1,0,ZZ,fZ,1],OZ=(ZZ,fZ)=>{const QZ=new Array(9);for(let aZ=0;aZ<3;aZ++)for(let sZ=0;sZ<3;sZ++)QZ[3*aZ+sZ]=ZZ[3*aZ]*fZ[sZ]+ZZ[3*aZ+1]*fZ[3+sZ]+ZZ[3*aZ+2]*fZ[6+sZ];return QZ},FZ=ZZ=>ZZ&&ZZ[ZZ.length-1],TZ=ZZ=>ZZ>=0&&ZZ<2**32,RZ=ZZ=>{let fZ=0;for(;0===ZZ.readBits(1)&&fZ<32;)fZ++;if(fZ>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<fZ)-1+ZZ.readBits(fZ)},mZ=ZZ=>{const fZ=RZ(ZZ);return 0===(1&fZ)?-(fZ>>1):fZ+1>>1},lZ=ZZ=>ZZ.constructor===Uint8Array?ZZ:ArrayBuffer.isView(ZZ)?new Uint8Array(ZZ.buffer,ZZ.byteOffset,ZZ.byteLength):new Uint8Array(ZZ),xZ=ZZ=>ZZ.constructor===DataView?ZZ:ArrayBuffer.isView(ZZ)?new DataView(ZZ.buffer,ZZ.byteOffset,ZZ.byteLength):new DataView(ZZ),wZ="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const fZ=new Uint8Array(3*ZZ.length);let QZ=0;for(let aZ=0;aZ<ZZ.length;aZ++){let sZ=ZZ.charCodeAt(aZ);if(sZ<128)fZ[QZ++]=sZ;else if(sZ<2048)fZ[QZ++]=192|sZ>>6,fZ[QZ++]=128|63&sZ;else if(sZ<55296||sZ>57343)fZ[QZ++]=224|sZ>>12,fZ[QZ++]=128|sZ>>6&63,fZ[QZ++]=128|63&sZ;else{const GZ=aZ+1<ZZ.length?ZZ.charCodeAt(aZ+1):0;sZ<56320&&GZ>=56320&&GZ<=57343?(sZ=65536+(sZ-55296<<10)+(GZ-56320),aZ++,fZ[QZ++]=240|sZ>>18,fZ[QZ++]=128|sZ>>12&63,fZ[QZ++]=128|sZ>>6&63,fZ[QZ++]=128|63&sZ):(fZ[QZ++]=239,fZ[QZ++]=191,fZ[QZ++]=189)}}return fZ.slice(0,QZ)}},jZ=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new wZ),BZ={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Zf={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},ff={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Qf=ZZ=>!ZZ||null==ZZ.primaries&&null==ZZ.transfer&&null==ZZ.matrix&&null==ZZ.fullRange,af=ZZ=>ZZ instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ZZ instanceof SharedArrayBuffer||ArrayBuffer.isView(ZZ);class sf{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ZZ;const fZ=new Promise((fZ=>{let QZ=!1;ZZ=()=>{QZ||(fZ(),this.pending--,QZ=!0)}})),QZ=this.currentPromise;return this.currentPromise=fZ,this.pending++,await QZ,ZZ}}const Gf=()=>{let ZZ,fZ;return{promise:new Promise(((QZ,aZ)=>{ZZ=QZ,fZ=aZ})),resolve:ZZ,reject:fZ}},pf=ZZ=>{throw new Error(`Unexpected value: ${ZZ}`)},yf=(ZZ,fZ,QZ,aZ)=>{QZ>>>=0,QZ&=16777215,aZ?(ZZ.setUint8(fZ,255&QZ),ZZ.setUint8(fZ+1,QZ>>>8&255),ZZ.setUint8(fZ+2,QZ>>>16&255)):(ZZ.setUint8(fZ,QZ>>>16&255),ZZ.setUint8(fZ+1,QZ>>>8&255),ZZ.setUint8(fZ+2,255&QZ))},rf="und",Nf=ZZ=>{let fZ=0;for(;0!==ZZ;)ZZ&=ZZ-1,fZ++;return fZ},gf=/^[a-z]{3}$/,If=1e6*(1+Number.EPSILON);const Cf=(async()=>{})().constructor,Kf=ZZ=>ZZ instanceof Cf||ZZ instanceof Promise||"function"===typeof ZZ?.then,vf=function*(ZZ){for(const fZ in ZZ){const QZ=ZZ[fZ];void 0!==QZ&&(yield{key:fZ,value:QZ})}},uf=ZZ=>"number"===typeof ZZ&&!Number.isNaN(ZZ),qf=ZZ=>{UZ(Number.isInteger(ZZ.num)),UZ(Number.isInteger(ZZ.den)),UZ(0!==ZZ.den);let fZ=Math.abs(ZZ.num),QZ=Math.abs(ZZ.den);for(;0!==QZ;){const ZZ=fZ%QZ;fZ=QZ,QZ=ZZ}const aZ=fZ||1;return{num:ZZ.num/aZ,den:ZZ.den/aZ}};new Map,new Map;const zf=ZZ=>Array.isArray(ZZ)?ZZ:[ZZ];class hf{constructor(){this._listeners=new Map}on(ZZ,fZ,QZ){this._listeners.has(ZZ)||this._listeners.set(ZZ,new Set);const aZ={fn:fZ,once:QZ?.once??!1};return this._listeners.get(ZZ).add(aZ),()=>{this._listeners.get(ZZ)?.delete(aZ)}}_emit(){for(var ZZ=arguments.length,fZ=new Array(ZZ),QZ=0;QZ<ZZ;QZ++)fZ[QZ]=arguments[QZ];const[aZ,sZ]=fZ,GZ=this._listeners.get(aZ);if(GZ)for(const yZ of GZ){try{yZ.fn(sZ)}catch(pZ){console.error(pZ)}yZ.once&&GZ.delete(yZ)}}}const of=ZZ=>null!==ZZ&&"object"===typeof ZZ&&Object.getPrototypeOf(ZZ)===Object.prototype&&Object.values(ZZ).every((ZZ=>"string"===typeof ZZ));class nf{constructor(ZZ,fZ){if(this.data=ZZ,this.mimeType=fZ,!(ZZ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof fZ)throw new TypeError("mimeType must be a string.")}}class Jf{constructor(ZZ,fZ,QZ,aZ){if(this.data=ZZ,this.mimeType=fZ,this.name=QZ,this.description=aZ,!(ZZ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==fZ&&"string"!==typeof fZ)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==QZ&&"string"!==typeof QZ)throw new TypeError("name, when provided, must be a string.");if(void 0!==aZ&&"string"!==typeof aZ)throw new TypeError("description, when provided, must be a string.")}}class bf{constructor(ZZ){this.bytes=ZZ,this.pos=0}seekToByte(ZZ){this.pos=8*ZZ}readBit(){const ZZ=Math.floor(this.pos/8),fZ=this.bytes[ZZ]??0,QZ=7-(7&this.pos),aZ=(fZ&1<<QZ)>>QZ;return this.pos++,aZ}readBits(ZZ){if(1===ZZ)return this.readBit();let fZ=0;for(let QZ=0;QZ<ZZ;QZ++)fZ<<=1,fZ|=this.readBit();return fZ}writeBits(ZZ,fZ){const QZ=this.pos+ZZ;for(let aZ=this.pos;aZ<QZ;aZ++){const ZZ=Math.floor(aZ/8);let sZ=this.bytes[ZZ];const GZ=7-(7&aZ);sZ&=~(1<<GZ),sZ|=(fZ&1<<QZ-aZ-1)>>QZ-aZ-1<<GZ,this.bytes[ZZ]=sZ}this.pos=QZ}copyBits(ZZ,fZ){let QZ=0;for(;QZ<ZZ-7;QZ+=8)this.writeBits(8,fZ.readBits(8));const aZ=ZZ-QZ;aZ>0&&this.writeBits(aZ,fZ.readBits(aZ))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ZZ=this.pos/8,fZ=this.bytes[ZZ]??0;return this.pos+=8,fZ}skipBits(ZZ){this.pos+=ZZ}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ZZ=new bf(this.bytes);return ZZ.pos=this.pos,ZZ}}const Af=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Wf=[-1,1,2,3,4,5,6,8],Sf=ZZ=>{const fZ=5===ZZ.objectType||29===ZZ.objectType,QZ=29===ZZ.objectType,aZ=fZ?ZZ.outputSampleRate/2:ZZ.outputSampleRate,sZ=QZ?1:ZZ.outputNumberOfChannels,GZ=Wf.indexOf(sZ);if(-1===GZ)throw new TypeError(`Unsupported number of channels: ${ZZ.outputNumberOfChannels}`);let pZ=16;ZZ.objectType>=32&&(pZ+=6),15===Mf(aZ)&&(pZ+=24),fZ&&(pZ+=9,15===Mf(ZZ.outputSampleRate)&&(pZ+=24));const yZ=Math.ceil(pZ/8),rZ=new Uint8Array(yZ),NZ=new bf(rZ);return Lf(NZ,ZZ.objectType),ef(NZ,aZ),NZ.writeBits(4,GZ),fZ&&(ef(NZ,ZZ.outputSampleRate),Lf(NZ,2)),NZ.writeBits(3,0),rZ},Lf=(ZZ,fZ)=>{fZ<32?ZZ.writeBits(5,fZ):(ZZ.writeBits(5,31),ZZ.writeBits(6,fZ-32))},ef=(ZZ,fZ)=>{const QZ=Mf(fZ);ZZ.writeBits(4,QZ),15===QZ&&ZZ.writeBits(24,fZ)},Mf=ZZ=>{const fZ=Af.indexOf(ZZ);return-1===fZ?15:fZ};var Xf;!function(ZZ){ZZ[ZZ.Silent=0]="Silent",ZZ[ZZ.Errors=1]="Errors",ZZ[ZZ.Warnings=2]="Warnings",ZZ[ZZ.Info=3]="Info"}(Xf||(Xf={}));class df{constructor(){}static get level(){return df._level}static set level(ZZ){if(ZZ!==Xf.Silent&&ZZ!==Xf.Errors&&ZZ!==Xf.Warnings&&ZZ!==Xf.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");df._level=ZZ}static get _emitter(){return df._emitterInstance??=new hf}static on(ZZ,fZ,QZ){return df._emitter.on(ZZ,fZ,QZ)}static _error(){for(var ZZ=arguments.length,fZ=new Array(ZZ),QZ=0;QZ<ZZ;QZ++)fZ[QZ]=arguments[QZ];df._emitter._emit("error",fZ),df._level>=Xf.Errors&&console.error(...fZ)}static _warn(){for(var ZZ=arguments.length,fZ=new Array(ZZ),QZ=0;QZ<ZZ;QZ++)fZ[QZ]=arguments[QZ];df._emitter._emit("warn",fZ),df._level>=Xf.Warnings&&console.warn(...fZ)}static _info(){for(var ZZ=arguments.length,fZ=new Array(ZZ),QZ=0;QZ<ZZ;QZ++)fZ[QZ]=arguments[QZ];df._emitter._emit("info",fZ),df._level>=Xf.Info&&console.info(...fZ)}}df._level=Xf.Info,df._emitterInstance=null;const Ef=[48e3,44100,32e3],tf=[24e3,22050,16e3],Hf="Mediabunny v1.61.3";var Pf,Uf;!function(ZZ){ZZ[ZZ.NON_IDR_SLICE=1]="NON_IDR_SLICE",ZZ[ZZ.SLICE_DPA=2]="SLICE_DPA",ZZ[ZZ.SLICE_DPB=3]="SLICE_DPB",ZZ[ZZ.SLICE_DPC=4]="SLICE_DPC",ZZ[ZZ.IDR=5]="IDR",ZZ[ZZ.SEI=6]="SEI",ZZ[ZZ.SPS=7]="SPS",ZZ[ZZ.PPS=8]="PPS",ZZ[ZZ.AUD=9]="AUD",ZZ[ZZ.SPS_EXT=13]="SPS_EXT"}(Pf||(Pf={})),function(ZZ){ZZ[ZZ.RASL_N=8]="RASL_N",ZZ[ZZ.RASL_R=9]="RASL_R",ZZ[ZZ.BLA_W_LP=16]="BLA_W_LP",ZZ[ZZ.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ZZ[ZZ.VPS_NUT=32]="VPS_NUT",ZZ[ZZ.SPS_NUT=33]="SPS_NUT",ZZ[ZZ.PPS_NUT=34]="PPS_NUT",ZZ[ZZ.AUD_NUT=35]="AUD_NUT",ZZ[ZZ.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ZZ[ZZ.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Uf||(Uf={}));const kf=function*(ZZ){let fZ=0,QZ=-1;for(;fZ<ZZ.length-2;){const aZ=ZZ.indexOf(0,fZ);if(-1===aZ||aZ>=ZZ.length-2)break;fZ=aZ;let sZ=0;fZ+3<ZZ.length&&0===ZZ[fZ+1]&&0===ZZ[fZ+2]&&1===ZZ[fZ+3]?sZ=4:0===ZZ[fZ+1]&&1===ZZ[fZ+2]&&(sZ=3),0!==sZ?(-1!==QZ&&fZ>QZ&&(yield{offset:QZ,length:fZ-QZ}),QZ=fZ+sZ,fZ=QZ):fZ++}-1!==QZ&&QZ<ZZ.length&&(yield{offset:QZ,length:ZZ.length-QZ})},Vf=ZZ=>31&ZZ,Df=ZZ=>{const fZ=[],QZ=ZZ.length;for(let aZ=0;aZ<QZ;aZ++)aZ+2<QZ&&0===ZZ[aZ]&&0===ZZ[aZ+1]&&3===ZZ[aZ+2]?(fZ.push(0,0),aZ+=2):fZ.push(ZZ[aZ]);return new Uint8Array(fZ)},Yf=(new Uint8Array([0,0,0,1]),(ZZ,fZ)=>{const QZ=ZZ.reduce(((ZZ,QZ)=>ZZ+fZ+QZ.byteLength),0),aZ=new Uint8Array(QZ);let sZ=0;for(const GZ of ZZ){const ZZ=new DataView(aZ.buffer,aZ.byteOffset,aZ.byteLength);switch(fZ){case 1:ZZ.setUint8(sZ,GZ.byteLength);break;case 2:ZZ.setUint16(sZ,GZ.byteLength,!1);break;case 3:yf(ZZ,sZ,GZ.byteLength,!1);break;case 4:ZZ.setUint32(sZ,GZ.byteLength,!1)}sZ+=fZ,aZ.set(GZ,sZ),sZ+=GZ.byteLength}return aZ}),Of=ZZ=>{try{const fZ=[],QZ=[],aZ=[];for(const yZ of kf(ZZ)){const sZ=ZZ.subarray(yZ.offset,yZ.offset+yZ.length),GZ=Vf(sZ[0]);GZ===Pf.SPS?fZ.push(sZ):GZ===Pf.PPS?QZ.push(sZ):GZ===Pf.SPS_EXT&&aZ.push(sZ)}if(0===fZ.length)return null;if(0===QZ.length)return null;const sZ=fZ[0],GZ=Tf(sZ);UZ(null!==GZ);const pZ=100===GZ.profileIdc||110===GZ.profileIdc||122===GZ.profileIdc||144===GZ.profileIdc;return{configurationVersion:1,avcProfileIndication:GZ.profileIdc,profileCompatibility:GZ.constraintFlags,avcLevelIndication:GZ.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:fZ,pictureParameterSets:QZ,chromaFormat:pZ?GZ.chromaFormatIdc:null,bitDepthLumaMinus8:pZ?GZ.bitDepthLumaMinus8:null,bitDepthChromaMinus8:pZ?GZ.bitDepthChromaMinus8:null,sequenceParameterSetExt:pZ?aZ:null}}catch(fZ){return df._error("Error building AVC Decoder Configuration Record:",fZ),null}},Ff={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Tf=ZZ=>{try{const fZ=Df(ZZ),QZ=new bf(fZ);QZ.skipBits(1),QZ.skipBits(2);if(7!==QZ.readBits(5))return null;const aZ=QZ.readAlignedByte(),sZ=QZ.readAlignedByte(),GZ=QZ.readAlignedByte();RZ(QZ);let pZ=1,yZ=0,rZ=0,NZ=0;if(100===aZ||110===aZ||122===aZ||244===aZ||44===aZ||83===aZ||86===aZ||118===aZ||128===aZ){pZ=RZ(QZ),3===pZ&&(NZ=QZ.readBits(1)),yZ=RZ(QZ),rZ=RZ(QZ),QZ.skipBits(1);if(QZ.readBits(1))for(let ZZ=0;ZZ<(3!==pZ?8:12);ZZ++){if(QZ.readBits(1)){const fZ=ZZ<6?16:64;let aZ=8,sZ=8;for(let ZZ=0;ZZ<fZ;ZZ++){if(0!==sZ){sZ=(aZ+mZ(QZ)+256)%256}aZ=0===sZ?aZ:sZ}}}}RZ(QZ);const gZ=RZ(QZ);if(0===gZ)RZ(QZ);else if(1===gZ){QZ.skipBits(1),mZ(QZ),mZ(QZ);const ZZ=RZ(QZ);for(let fZ=0;fZ<ZZ;fZ++)mZ(QZ)}RZ(QZ),QZ.skipBits(1);const IZ=RZ(QZ),CZ=RZ(QZ),KZ=16*(IZ+1),vZ=16*(CZ+1);let uZ=KZ,qZ=vZ;const zZ=QZ.readBits(1);zZ||QZ.skipBits(1),QZ.skipBits(1);if(QZ.readBits(1)){const ZZ=RZ(QZ),fZ=RZ(QZ),aZ=RZ(QZ),sZ=RZ(QZ);let GZ,yZ;if(0===(0===NZ?pZ:0))GZ=1,yZ=2-zZ;else{GZ=3===pZ?1:2,yZ=(1===pZ?2:1)*(2-zZ)}uZ-=GZ*(ZZ+fZ),qZ-=yZ*(aZ+sZ)}let hZ=2,oZ=2,nZ=2,JZ=0,cZ={num:1,den:1},bZ=null,AZ=null,WZ=null,SZ=null;const LZ=QZ.pos;if(QZ.readBits(1)){if(QZ.readBits(1)){const ZZ=QZ.readBits(8);if(255===ZZ)cZ={num:QZ.readBits(16),den:QZ.readBits(16)};else{const fZ=Ff[ZZ];fZ&&(cZ=fZ)}}QZ.readBits(1)&&QZ.skipBits(1);if(QZ.readBits(1)){QZ.skipBits(3),JZ=QZ.readBits(1);QZ.readBits(1)&&(hZ=QZ.readBits(8),oZ=QZ.readBits(8),nZ=QZ.readBits(8))}QZ.readBits(1)&&(RZ(QZ),RZ(QZ));QZ.readBits(1)&&(QZ.skipBits(32),QZ.skipBits(32),QZ.skipBits(1));const ZZ=QZ.readBits(1);ZZ&&Rf(QZ);const fZ=QZ.readBits(1);fZ&&Rf(QZ),(ZZ||fZ)&&QZ.skipBits(1),QZ.skipBits(1),WZ=QZ.pos,SZ=QZ.readBits(1),SZ&&(QZ.skipBits(1),RZ(QZ),RZ(QZ),RZ(QZ),RZ(QZ),bZ=RZ(QZ),AZ=RZ(QZ))}if(null===bZ){UZ(null===AZ);if(44!==aZ&&86!==aZ&&100!==aZ&&110!==aZ&&122!==aZ&&244!==aZ||!(16&sZ)){const ZZ=IZ+1,fZ=(2-zZ)*(CZ+1),QZ=AQ.find((ZZ=>ZZ.level>=GZ))??FZ(AQ),aZ=Math.min(Math.floor(QZ.maxDpbMbs/(ZZ*fZ)),16);bZ=aZ,AZ=aZ}else bZ=0,AZ=0}return UZ(null!==AZ),{emulationUnpreventedBytes:fZ,profileIdc:aZ,constraintFlags:sZ,levelIdc:GZ,frameMbsOnlyFlag:zZ,chromaFormatIdc:pZ,bitDepthLumaMinus8:yZ,bitDepthChromaMinus8:rZ,codedWidth:KZ,codedHeight:vZ,displayWidth:uZ,displayHeight:qZ,pixelAspectRatio:cZ,colourPrimaries:hZ,matrixCoefficients:nZ,transferCharacteristics:oZ,fullRangeFlag:JZ,numReorderFrames:bZ,maxDecFrameBuffering:AZ,vuiParametersFlagBitOffset:LZ,bitstreamRestrictionFlagBitOffset:WZ,bitstreamRestrictionFlag:SZ}}catch(fZ){return df._error("Error parsing AVC SPS:",fZ),null}},Rf=ZZ=>{const fZ=RZ(ZZ);ZZ.skipBits(4),ZZ.skipBits(4);for(let QZ=0;QZ<=fZ;QZ++)RZ(ZZ),RZ(ZZ),ZZ.skipBits(1);ZZ.skipBits(5),ZZ.skipBits(5),ZZ.skipBits(5),ZZ.skipBits(5)},mf=ZZ=>ZZ>>1&63,lf=ZZ=>{try{const fZ=[],QZ=[],aZ=[],sZ=[];for(const rZ of kf(ZZ)){const GZ=ZZ.subarray(rZ.offset,rZ.offset+rZ.length),pZ=mf(GZ[0]);pZ===Uf.VPS_NUT?fZ.push(GZ):pZ===Uf.SPS_NUT?QZ.push(GZ):pZ===Uf.PPS_NUT?aZ.push(GZ):pZ!==Uf.PREFIX_SEI_NUT&&pZ!==Uf.SUFFIX_SEI_NUT||sZ.push(GZ)}if(0===QZ.length||0===aZ.length)return null;const GZ=(ZZ=>{try{const fZ=new bf(Df(ZZ));fZ.skipBits(16),fZ.readBits(4);const QZ=fZ.readBits(3),aZ=fZ.readBits(1),{general_profile_space:sZ,general_tier_flag:GZ,general_profile_idc:pZ,general_profile_compatibility_flags:yZ,general_constraint_indicator_flags:rZ,general_level_idc:NZ}=xf(fZ,QZ);RZ(fZ);const gZ=RZ(fZ);let IZ=0;3===gZ&&(IZ=fZ.readBits(1));const CZ=RZ(fZ),KZ=RZ(fZ);let vZ=CZ,uZ=KZ;if(fZ.readBits(1)){const ZZ=RZ(fZ),QZ=RZ(fZ),aZ=RZ(fZ),sZ=RZ(fZ);let GZ=1,pZ=1;const yZ=0===IZ?gZ:0;1===yZ?(GZ=2,pZ=2):2===yZ&&(GZ=2,pZ=1),vZ-=(ZZ+QZ)*GZ,uZ-=(aZ+sZ)*pZ}const qZ=RZ(fZ),zZ=RZ(fZ);RZ(fZ);const hZ=fZ.readBits(1);let oZ=0;for(let ZZ=hZ?0:QZ;ZZ<=QZ;ZZ++)RZ(fZ),oZ=RZ(fZ),RZ(fZ);RZ(fZ),RZ(fZ),RZ(fZ),RZ(fZ),RZ(fZ),RZ(fZ),fZ.readBits(1)&&fZ.readBits(1)&&wf(fZ),fZ.skipBits(1),fZ.skipBits(1),fZ.readBits(1)&&(fZ.skipBits(4),fZ.skipBits(4),RZ(fZ),RZ(fZ),fZ.skipBits(1));const nZ=RZ(fZ);if(jf(fZ,nZ),fZ.readBits(1)){const ZZ=RZ(fZ);for(let QZ=0;QZ<ZZ;QZ++)RZ(fZ),fZ.skipBits(1)}fZ.skipBits(1),fZ.skipBits(1);let JZ=2,cZ=2,bZ=2,AZ=0,WZ=0,SZ={num:1,den:1};if(fZ.readBits(1)){const ZZ=ZQ(fZ,QZ);SZ=ZZ.pixelAspectRatio,JZ=ZZ.colourPrimaries,cZ=ZZ.transferCharacteristics,bZ=ZZ.matrixCoefficients,AZ=ZZ.fullRangeFlag,WZ=ZZ.minSpatialSegmentationIdc}return{displayWidth:vZ,displayHeight:uZ,pixelAspectRatio:SZ,colourPrimaries:JZ,transferCharacteristics:cZ,matrixCoefficients:bZ,fullRangeFlag:AZ,maxDecFrameBuffering:oZ+1,spsMaxSubLayersMinus1:QZ,spsTemporalIdNestingFlag:aZ,generalProfileSpace:sZ,generalTierFlag:GZ,generalProfileIdc:pZ,generalProfileCompatibilityFlags:yZ,generalConstraintIndicatorFlags:rZ,generalLevelIdc:NZ,chromaFormatIdc:gZ,bitDepthLumaMinus8:qZ,bitDepthChromaMinus8:zZ,minSpatialSegmentationIdc:WZ}}catch(fZ){return df._error("Error parsing HEVC SPS:",fZ),null}})(QZ[0]);if(!GZ)return null;let pZ=0;if(aZ.length>0){const ZZ=aZ[0],fZ=new bf(Df(ZZ));fZ.skipBits(16),RZ(fZ),RZ(fZ),fZ.skipBits(1),fZ.skipBits(1),fZ.skipBits(3),fZ.skipBits(1),fZ.skipBits(1),RZ(fZ),RZ(fZ),mZ(fZ),fZ.skipBits(1),fZ.skipBits(1),fZ.readBits(1)&&RZ(fZ),mZ(fZ),mZ(fZ),fZ.skipBits(1),fZ.skipBits(1),fZ.skipBits(1),fZ.skipBits(1);const QZ=fZ.readBits(1),sZ=fZ.readBits(1);pZ=QZ||sZ?QZ&&!sZ?2:!QZ&&sZ?3:0:0}const yZ=[...fZ.length?[{arrayCompleteness:1,nalUnitType:Uf.VPS_NUT,nalUnits:fZ}]:[],...QZ.length?[{arrayCompleteness:1,nalUnitType:Uf.SPS_NUT,nalUnits:QZ}]:[],...aZ.length?[{arrayCompleteness:1,nalUnitType:Uf.PPS_NUT,nalUnits:aZ}]:[],...sZ.length?[{arrayCompleteness:1,nalUnitType:mf(sZ[0][0]),nalUnits:sZ}]:[]];return{configurationVersion:1,generalProfileSpace:GZ.generalProfileSpace,generalTierFlag:GZ.generalTierFlag,generalProfileIdc:GZ.generalProfileIdc,generalProfileCompatibilityFlags:GZ.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:GZ.generalConstraintIndicatorFlags,generalLevelIdc:GZ.generalLevelIdc,minSpatialSegmentationIdc:GZ.minSpatialSegmentationIdc,parallelismType:pZ,chromaFormatIdc:GZ.chromaFormatIdc,bitDepthLumaMinus8:GZ.bitDepthLumaMinus8,bitDepthChromaMinus8:GZ.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:GZ.spsMaxSubLayersMinus1+1,temporalIdNested:GZ.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:yZ}}catch(fZ){return df._error("Error building HEVC Decoder Configuration Record:",fZ),null}},xf=(ZZ,fZ)=>{const QZ=ZZ.readBits(2),aZ=ZZ.readBits(1),sZ=ZZ.readBits(5);let GZ=0;for(let gZ=0;gZ<32;gZ++)GZ=GZ<<1|ZZ.readBits(1);const pZ=new Uint8Array(6);for(let gZ=0;gZ<6;gZ++)pZ[gZ]=ZZ.readBits(8);const yZ=ZZ.readBits(8),rZ=[],NZ=[];for(let gZ=0;gZ<fZ;gZ++)rZ.push(ZZ.readBits(1)),NZ.push(ZZ.readBits(1));if(fZ>0)for(let gZ=fZ;gZ<8;gZ++)ZZ.skipBits(2);for(let gZ=0;gZ<fZ;gZ++)rZ[gZ]&&ZZ.skipBits(88),NZ[gZ]&&ZZ.skipBits(8);return{general_profile_space:QZ,general_tier_flag:aZ,general_profile_idc:sZ,general_profile_compatibility_flags:GZ,general_constraint_indicator_flags:pZ,general_level_idc:yZ}},wf=ZZ=>{for(let fZ=0;fZ<4;fZ++)for(let QZ=0;QZ<(3===fZ?2:6);QZ++){if(ZZ.readBits(1)){const QZ=Math.min(64,1<<4+(fZ<<1));fZ>1&&mZ(ZZ);for(let fZ=0;fZ<QZ;fZ++)mZ(ZZ)}else RZ(ZZ)}},jf=(ZZ,fZ)=>{const QZ=[];for(let aZ=0;aZ<fZ;aZ++)QZ[aZ]=Bf(ZZ,aZ,fZ,QZ)},Bf=(ZZ,fZ,QZ,aZ)=>{let sZ=0,GZ=0,pZ=0;if(0!==fZ&&(GZ=ZZ.readBits(1)),GZ){if(fZ===QZ){pZ=fZ-(RZ(ZZ)+1)}else pZ=fZ-1;ZZ.readBits(1),RZ(ZZ);const GZ=aZ[pZ]??0;for(let fZ=0;fZ<=GZ;fZ++){ZZ.readBits(1)||ZZ.readBits(1)}sZ=aZ[pZ]}else{const fZ=RZ(ZZ),QZ=RZ(ZZ);for(let aZ=0;aZ<fZ;aZ++)RZ(ZZ),ZZ.readBits(1);for(let aZ=0;aZ<QZ;aZ++)RZ(ZZ),ZZ.readBits(1);sZ=fZ+QZ}return sZ},ZQ=(ZZ,fZ)=>{let QZ=2,aZ=2,sZ=2,GZ=0,pZ=0,yZ={num:1,den:1};if(ZZ.readBits(1)){const fZ=ZZ.readBits(8);if(255===fZ)yZ={num:ZZ.readBits(16),den:ZZ.readBits(16)};else{const ZZ=Ff[fZ];ZZ&&(yZ=ZZ)}}return ZZ.readBits(1)&&ZZ.readBits(1),ZZ.readBits(1)&&(ZZ.readBits(3),GZ=ZZ.readBits(1),ZZ.readBits(1)&&(QZ=ZZ.readBits(8),aZ=ZZ.readBits(8),sZ=ZZ.readBits(8))),ZZ.readBits(1)&&(RZ(ZZ),RZ(ZZ)),ZZ.readBits(1),ZZ.readBits(1),ZZ.readBits(1),ZZ.readBits(1)&&(RZ(ZZ),RZ(ZZ),RZ(ZZ),RZ(ZZ)),ZZ.readBits(1)&&(ZZ.readBits(32),ZZ.readBits(32),ZZ.readBits(1)&&RZ(ZZ),ZZ.readBits(1)&&fQ(ZZ,!0,fZ)),ZZ.readBits(1)&&(ZZ.readBits(1),ZZ.readBits(1),ZZ.readBits(1),pZ=RZ(ZZ),RZ(ZZ),RZ(ZZ),RZ(ZZ),RZ(ZZ)),{pixelAspectRatio:yZ,colourPrimaries:QZ,transferCharacteristics:aZ,matrixCoefficients:sZ,fullRangeFlag:GZ,minSpatialSegmentationIdc:pZ}},fQ=(ZZ,fZ,QZ)=>{let aZ=!1,sZ=!1,GZ=!1;fZ&&(aZ=1===ZZ.readBits(1),sZ=1===ZZ.readBits(1),(aZ||sZ)&&(GZ=1===ZZ.readBits(1),GZ&&(ZZ.readBits(8),ZZ.readBits(5),ZZ.readBits(1),ZZ.readBits(5)),ZZ.readBits(4),ZZ.readBits(4),GZ&&ZZ.readBits(4),ZZ.readBits(5),ZZ.readBits(5),ZZ.readBits(5)));for(let pZ=0;pZ<=QZ;pZ++){let fZ=!0;1===ZZ.readBits(1)||(fZ=1===ZZ.readBits(1));let QZ=!1;fZ?RZ(ZZ):QZ=1===ZZ.readBits(1);let pZ=1;if(!QZ){pZ=RZ(ZZ)+1}aZ&&QQ(ZZ,pZ,GZ),sZ&&QQ(ZZ,pZ,GZ)}},QQ=(ZZ,fZ,QZ)=>{for(let aZ=0;aZ<fZ;aZ++)RZ(ZZ),RZ(ZZ),QZ&&(RZ(ZZ),RZ(ZZ)),ZZ.readBits(1)};var aQ;!function(ZZ){ZZ[ZZ.audAllowed=0]="audAllowed",ZZ[ZZ.beforeFirstVcl=1]="beforeFirstVcl",ZZ[ZZ.afterFirstVcl=2]="afterFirstVcl",ZZ[ZZ.eoBitstreamAllowed=3]="eoBitstreamAllowed",ZZ[ZZ.noMoreDataAllowed=4]="noMoreDataAllowed"}(aQ||(aQ={}));const sQ=ZZ=>{const fZ=xZ(ZZ),QZ=fZ.getUint8(9),aZ=fZ.getUint16(10,!0),sZ=fZ.getUint32(12,!0),GZ=fZ.getInt16(16,!0),pZ=fZ.getUint8(18);let yZ=null;return pZ&&(yZ=ZZ.subarray(19,21+QZ)),{outputChannelCount:QZ,preSkip:aZ,inputSampleRate:sZ,outputGain:GZ,channelMappingFamily:pZ,channelMappingTable:yZ}};var GQ;!function(ZZ){ZZ[ZZ.STREAMINFO=0]="STREAMINFO",ZZ[ZZ.VORBIS_COMMENT=4]="VORBIS_COMMENT",ZZ[ZZ.PICTURE=6]="PICTURE"}(GQ||(GQ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const pQ=[1,2,3,6],yQ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],rQ=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],NQ=[16,16,20,20,0,24,24,0],gQ=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],IQ=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],CQ=[32e3,44100,48e3,0],KQ=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],vQ=[512,1024,2048,4096],uQ=ZZ=>{const fZ=qQ(ZZ),QZ=xZ(ZZ);let aZ=fZ?4*Math.ceil(fZ.frameSize/4):0,sZ=null;for(;aZ+4<=ZZ.length&&1683496997===QZ.getUint32(aZ);){const fZ=zQ(ZZ.subarray(aZ));if(!fZ)break;sZ??=fZ,aZ+=fZ.frameSize}if(fZ)return{frameSize:sZ?aZ:fZ.frameSize,sampleRate:fZ.sampleRate,numberOfChannels:fZ.numberOfChannels,sampleCount:fZ.sampleCount,channelLayout:fZ.channelLayout,pcmResolution:fZ.pcmResolution,bitRate:fZ.bitRate,core:fZ,hasExtensions:null!==sZ};if(!sZ?.asset)return null;const{asset:GZ}=sZ;return{frameSize:aZ,sampleRate:GZ.sampleRate,numberOfChannels:GZ.numberOfChannels,sampleCount:GZ.sampleCount,channelLayout:GZ.channelLayout,pcmResolution:GZ.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},qQ=ZZ=>{if(ZZ.length<18)return null;if(127!==ZZ[0]||254!==ZZ[1]||128!==ZZ[2]||1!==ZZ[3])return null;const fZ=new bf(ZZ);if(fZ.skipBits(32),fZ.skipBits(1),31!==fZ.readBits(5))return null;const QZ=fZ.readBits(1),aZ=fZ.readBits(7)+1;if(aZ%8!==0)return null;const sZ=fZ.readBits(14)+1;if(sZ<96)return null;const GZ=fZ.readBits(6);if(GZ>=gQ.length)return null;const pZ=yQ[fZ.readBits(4)];if(0===pZ)return null;const yZ=rQ[fZ.readBits(5)];if(0!==fZ.readBits(1))return null;fZ.skipBits(4),fZ.skipBits(5);const rZ=fZ.readBits(2);if(3===rZ)return null;fZ.skipBits(1),QZ&&fZ.skipBits(16),fZ.skipBits(7);const NZ=NQ[fZ.readBits(3)];if(0===NZ)return null;const gZ=0!==rZ;return{frameSize:sZ,sampleRate:pZ,numberOfChannels:gQ[GZ]+(gZ?1:0),sampleCount:32*aZ,channelLayout:IQ[GZ]|(gZ?8:0),amode:GZ,lfePresent:gZ,bitRate:yZ,pcmResolution:NZ}},zQ=ZZ=>{if(ZZ.length<10)return null;if(100!==ZZ[0]||88!==ZZ[1]||32!==ZZ[2]||37!==ZZ[3])return null;const fZ=new bf(ZZ);fZ.skipBits(32),fZ.skipBits(8);const QZ=fZ.readBits(2),aZ=fZ.readBits(1),sZ=8+4*aZ,GZ=16+4*aZ;fZ.skipBits(sZ);const pZ=fZ.readBits(GZ)+1,yZ={frameSize:pZ,asset:null};if(!fZ.readBits(1))return yZ;const rZ=CQ[fZ.readBits(2)],NZ=512*(fZ.readBits(3)+1);fZ.readBits(1)&&fZ.skipBits(36);const gZ=fZ.readBits(3)+1,IZ=fZ.readBits(3)+1,CZ=[];for(let zZ=0;zZ<gZ;zZ++)CZ.push(fZ.readBits(QZ+1));for(const zZ of CZ)fZ.skipBits(8*Nf(zZ));if(fZ.readBits(1)){fZ.skipBits(2);const ZZ=fZ.readBits(2)+1<<2,QZ=fZ.readBits(2)+1;fZ.skipBits(QZ*ZZ)}for(let zZ=0;zZ<IZ;zZ++)fZ.skipBits(GZ);fZ.skipBits(9),fZ.skipBits(3),fZ.readBits(1)&&fZ.skipBits(4),fZ.readBits(1)&&fZ.skipBits(24),fZ.readBits(1)&&fZ.skipBits(8*(fZ.readBits(10)+1));const KZ=fZ.readBits(5)+1,vZ=KQ[fZ.readBits(4)],uZ=fZ.readBits(8)+1;let qZ=0;if(fZ.readBits(1)&&(uZ>2&&fZ.skipBits(1),uZ>6&&fZ.skipBits(1),fZ.readBits(1))){const ZZ=fZ.readBits(2)+1<<2;qZ=fZ.readBits(ZZ)}return 0===rZ||fZ.getBitsLeft()<0?yZ:{frameSize:pZ,asset:{sampleRate:vZ,numberOfChannels:uZ,sampleCount:Math.round(NZ*vZ/rZ),channelLayout:qZ,pcmResolution:KZ}}},hQ=ZZ=>{const fZ=new Uint8Array(20),QZ=xZ(fZ);QZ.setUint32(0,ZZ.sampleRate),QZ.setUint32(4,ZZ.bitRate),QZ.setUint32(8,ZZ.bitRate),fZ[12]=ZZ.pcmResolution;const aZ=ZZ.core&&!ZZ.hasExtensions?1:0,sZ=new bf(fZ);return sZ.seekToByte(13),sZ.writeBits(2,Math.max(vQ.indexOf(ZZ.sampleCount),0)),sZ.writeBits(5,aZ),sZ.writeBits(1,ZZ.core?.lfePresent?1:0),sZ.writeBits(6,ZZ.core?.amode??0),sZ.writeBits(14,ZZ.core?ZZ.core.frameSize-1:0),sZ.writeBits(1,0),sZ.writeBits(3,0),sZ.writeBits(16,ZZ.channelLayout),sZ.writeBits(1,0),sZ.writeBits(1,0),sZ.writeBits(1,0),sZ.writeBits(5,0),fZ},oQ=["avc","hevc","vp9","av1","vp8","prores"],nQ=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],JQ=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],cQ=[...JQ,...nQ],bQ=["webvtt"],AQ=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],WQ=["ap4x","ap4h","apch","apcn","apcs","apco"],SQ=["dtsc","dtsh","dtsl","dtse"],LQ=ZZ=>{const fZ=ZZ.split("."),QZ=Number(fZ[1]),aZ=fZ[2],sZ=(QZ<<5)+Number(aZ.slice(0,-1)),GZ="H"===aZ.slice(-1)?1:0,pZ=Number(fZ[3]);return[129,sZ,(GZ<<7)+((8===pZ?0:1)<<6)+((12===pZ?1:0)<<5)+((fZ[4]?Number(fZ[4]):0)<<4)+((fZ[5]?Number(fZ[5][0]):1)<<3)+((fZ[5]?Number(fZ[5][1]):1)<<2)+(fZ[5]?Number(fZ[5][2]):0),0]},eQ=/^pcm-([usf])(\\d+)(be)?$/,MQ=ZZ=>{if(UZ(nQ.includes(ZZ)),"ulaw"===ZZ)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ZZ)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const fZ=eQ.exec(ZZ);let QZ;UZ(fZ),QZ="u"===fZ[1]?"unsigned":"s"===fZ[1]?"signed":"float";return{dataType:QZ,sampleSize:Number(fZ[2])/8,littleEndian:"be"!==fZ[3],silentValue:"pcm-u8"===ZZ?128:0}},XQ=ZZ=>ZZ.startsWith("avc1")||ZZ.startsWith("avc3")?"avc":ZZ.startsWith("hev1")||ZZ.startsWith("hvc1")?"hevc":"vp8"===ZZ?"vp8":ZZ.startsWith("vp09")?"vp9":ZZ.startsWith("av01")?"av1":WQ.includes(ZZ)?"prores":"mp3"===ZZ||"mp4a.69"===ZZ||"mp4a.6B"===ZZ||"mp4a.6b"===ZZ||"mp4a.40.34"===ZZ?"mp3":ZZ.startsWith("mp4a.40.")||"mp4a.67"===ZZ?"aac":"opus"===ZZ||"Opus"===ZZ?"opus":"vorbis"===ZZ?"vorbis":"flac"===ZZ?"flac":"ac-3"===ZZ||"ac3"===ZZ?"ac3":"ec-3"===ZZ||"eac3"===ZZ?"eac3":SQ.includes(ZZ)?"dts":"ulaw"===ZZ?"ulaw":"alaw"===ZZ?"alaw":eQ.test(ZZ)?ZZ:"webvtt"===ZZ?"webvtt":null,dQ=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...WQ],EQ=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,tQ=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,iQ=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,HQ=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,PQ=(ZZ,fZ)=>{if(!ZZ)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ZZ)throw new TypeError("Video chunk metadata must be an object.");if(!ZZ.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ZZ.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ZZ.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!dQ.some((fZ=>ZZ.decoderConfig.codec.startsWith(fZ))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ZZ.decoderConfig.codedWidth)||ZZ.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ZZ.decoderConfig.codedHeight)||ZZ.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ZZ.decoderConfig.displayAspectWidth&&(!Number.isInteger(ZZ.decoderConfig.displayAspectWidth)||ZZ.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ZZ.decoderConfig.displayAspectHeight&&(!Number.isInteger(ZZ.decoderConfig.displayAspectHeight)||ZZ.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ZZ.decoderConfig.displayAspectWidth!==(void 0!==ZZ.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ZZ.decoderConfig.description&&!af(ZZ.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ZZ.decoderConfig.colorSpace){const{colorSpace:fZ}=ZZ.decoderConfig;if("object"!==typeof fZ)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const QZ=Object.keys(BZ);if(null!=fZ.primaries&&!QZ.includes(fZ.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${QZ.join(", ")}.`);const aZ=Object.keys(Zf);if(null!=fZ.transfer&&!aZ.includes(fZ.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${aZ.join(", ")}.`);const sZ=Object.keys(ff);if(null!=fZ.matrix&&!sZ.includes(fZ.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${sZ.join(", ")}.`);if(null!=fZ.fullRange&&"boolean"!==typeof fZ.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ZZ.decoderConfig.codec.startsWith("avc1")||ZZ.decoderConfig.codec.startsWith("avc3")){if(!EQ.test(ZZ.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ZZ.decoderConfig.codec.startsWith("hev1")||ZZ.decoderConfig.codec.startsWith("hvc1")){if(!tQ.test(ZZ.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ZZ.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ZZ.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ZZ.decoderConfig.codec.startsWith("vp09")){if(!iQ.test(ZZ.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ZZ.decoderConfig.codec.startsWith("av01")){if(!HQ.test(ZZ.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(WQ.some((fZ=>ZZ.decoderConfig.codec.startsWith(fZ)))&&!WQ.some((fZ=>ZZ.decoderConfig.codec===fZ)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${WQ.join(", ")}.`);if(null!==fZ&&XQ(ZZ.decoderConfig.codec)!==fZ)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ZZ.decoderConfig.codec}\' does not fit to the track codec \'${fZ}\'.`)},UQ=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],kQ=(ZZ,fZ)=>{if(!ZZ)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ZZ)throw new TypeError("Audio chunk metadata must be an object.");if(!ZZ.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ZZ.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ZZ.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!UQ.some((fZ=>ZZ.decoderConfig.codec.startsWith(fZ))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ZZ.decoderConfig.sampleRate)||ZZ.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ZZ.decoderConfig.numberOfChannels)||ZZ.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ZZ.decoderConfig.description&&!af(ZZ.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ZZ.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ZZ.decoderConfig.codec&&"mp4a.6B"!==ZZ.decoderConfig.codec&&"mp4a.6b"!==ZZ.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ZZ.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ZZ.decoderConfig.codec.startsWith("mp3")||ZZ.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ZZ.decoderConfig.codec&&"mp4a.69"!==ZZ.decoderConfig.codec&&"mp4a.6B"!==ZZ.decoderConfig.codec&&"mp4a.6b"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ZZ.decoderConfig.codec.startsWith("opus")){if("opus"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ZZ.decoderConfig.description&&ZZ.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ZZ.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ZZ.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ZZ.decoderConfig.codec.startsWith("flac")){if("flac"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const fZ=42;if(!ZZ.decoderConfig.description||ZZ.decoderConfig.description.byteLength<fZ)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ZZ.decoderConfig.codec.startsWith("ac-3")||ZZ.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ZZ.decoderConfig.codec.startsWith("ec-3")||ZZ.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ZZ.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ZZ.decoderConfig.codec.startsWith("dts")){if(!SQ.includes(ZZ.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${SQ.join(", ")}.`)}else if((ZZ.decoderConfig.codec.startsWith("pcm")||ZZ.decoderConfig.codec.startsWith("ulaw")||ZZ.decoderConfig.codec.startsWith("alaw"))&&!nQ.includes(ZZ.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${nQ.join(", ")}).`);if(null!==fZ&&XQ(ZZ.decoderConfig.codec)!==fZ)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ZZ.decoderConfig.codec}\' does not fit to the track codec \'${fZ}\'.`)},VQ=ZZ=>{if(!ZZ)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ZZ)throw new TypeError("Subtitle metadata must be an object.");if(!ZZ.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ZZ.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ZZ.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var DQ;!function(ZZ){ZZ[ZZ.FrameCount=1]="FrameCount",ZZ[ZZ.FileSize=2]="FileSize",ZZ[ZZ.Toc=4]="Toc"}(DQ||(DQ={}));class YQ{constructor(ZZ,fZ,QZ,aZ,sZ){this.bytes=ZZ,this.view=fZ,this.offset=QZ,this.start=aZ,this.end=sZ,this.bufferPos=aZ-QZ}static tempFromBytes(ZZ){return new YQ(ZZ,xZ(ZZ),0,0,ZZ.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ZZ){this.bufferPos=ZZ-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ZZ){this.bufferPos+=ZZ}slice(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ZZ;if(ZZ<this.start||ZZ+fZ>this.end)throw new RangeError("Slicing outside of original slice.");return new YQ(this.bytes,this.view,this.offset,ZZ,ZZ+fZ)}}const OQ=(ZZ,fZ)=>{if(ZZ.filePos<ZZ.start||ZZ.filePos+fZ>ZZ.end)throw new RangeError(`Tried reading [${ZZ.filePos}, ${ZZ.filePos+fZ}), but slice is [${ZZ.start}, ${ZZ.end}). This is likely an internal error, please report it alongside the file that caused it.`)},FQ=(ZZ,fZ)=>{OQ(ZZ,fZ);const QZ=ZZ.bytes.subarray(ZZ.bufferPos,ZZ.bufferPos+fZ);return ZZ.bufferPos+=fZ,QZ};var TQ,RQ;!function(ZZ){ZZ[ZZ.Unsynchronisation=128]="Unsynchronisation",ZZ[ZZ.ExtendedHeader=64]="ExtendedHeader",ZZ[ZZ.ExperimentalIndicator=32]="ExperimentalIndicator",ZZ[ZZ.Footer=16]="Footer"}(TQ||(TQ={})),function(ZZ){ZZ[ZZ.ISO_8859_1=0]="ISO_8859_1",ZZ[ZZ.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ZZ[ZZ.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ZZ[ZZ.UTF_8=3]="UTF_8"}(RQ||(RQ={}));class mQ{constructor(ZZ){this.mutex=new sf,this.trackTimestampInfo=new WeakMap,this.output=ZZ}onTrackClose(ZZ){}validateTimestamp(ZZ,fZ,QZ){let aZ=this.trackTimestampInfo.get(ZZ);if(aZ){if(QZ&&(aZ.maxTimestampBeforeLastKeyPacket=aZ.maxTimestamp),null!==aZ.maxTimestampBeforeLastKeyPacket&&fZ<aZ.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${fZ}s, but largest timestamp is ${aZ.maxTimestampBeforeLastKeyPacket}s.`);aZ.maxTimestamp=Math.max(aZ.maxTimestamp,fZ)}else{if(!QZ)throw new Error("First packet must be a key packet.");aZ={maxTimestamp:fZ,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ZZ,aZ)}}}const lQ=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const xQ=ZZ=>{const fZ=Math.floor(ZZ/36e5),QZ=Math.floor(ZZ%36e5/6e4),aZ=Math.floor(ZZ%6e4/1e3),sZ=ZZ%1e3;return fZ.toString().padStart(2,"0")+":"+QZ.toString().padStart(2,"0")+":"+aZ.toString().padStart(2,"0")+"."+sZ.toString().padStart(3,"0")};class wQ{constructor(ZZ){this.writer=ZZ,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ZZ){this.helperView.setUint32(0,ZZ,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ZZ){this.helperView.setUint32(0,Math.floor(ZZ/2**32),!1),this.helperView.setUint32(4,ZZ,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ZZ){for(let fZ=0;fZ<ZZ.length;fZ++)this.helperView.setUint8(fZ%8,ZZ.charCodeAt(fZ)),fZ%8===7&&this.writer.write(this.helper);ZZ.length%8!==0&&this.writer.write(this.helper.subarray(0,ZZ.length%8))}writeBox(ZZ){if(this.offsets.set(ZZ,this.writer.getPos()),ZZ.contents&&!ZZ.children)this.writeBoxHeader(ZZ,ZZ.size??ZZ.contents.byteLength+8),this.writer.write(ZZ.contents);else{const fZ=this.writer.getPos();if(this.writeBoxHeader(ZZ,0),ZZ.contents&&this.writer.write(ZZ.contents),ZZ.children)for(const sZ of ZZ.children)sZ&&this.writeBox(sZ);const QZ=this.writer.getPos(),aZ=ZZ.size??QZ-fZ;this.writer.seek(fZ),this.writeBoxHeader(ZZ,aZ),this.writer.seek(QZ)}}writeBoxHeader(ZZ,fZ){this.writeU32(ZZ.largeSize?1:fZ),this.writeAscii(ZZ.type),ZZ.largeSize&&this.writeU64(fZ)}measureBoxHeader(ZZ){return 8+(ZZ.largeSize?8:0)}patchBox(ZZ){const fZ=this.offsets.get(ZZ);UZ(void 0!==fZ);const QZ=this.writer.getPos();this.writer.seek(fZ),this.writeBox(ZZ),this.writer.seek(QZ)}measureBox(ZZ){if(ZZ.contents&&!ZZ.children){return this.measureBoxHeader(ZZ)+ZZ.contents.byteLength}{let fZ=this.measureBoxHeader(ZZ);if(ZZ.contents&&(fZ+=ZZ.contents.byteLength),ZZ.children)for(const QZ of ZZ.children)QZ&&(fZ+=this.measureBox(QZ));return fZ}}}const jQ=new Uint8Array(8),BQ=new DataView(jQ.buffer),Za=ZZ=>[(ZZ%256+256)%256],fa=ZZ=>(BQ.setUint16(0,ZZ,!1),[jQ[0],jQ[1]]),Qa=ZZ=>(BQ.setInt16(0,ZZ,!1),[jQ[0],jQ[1]]),aa=ZZ=>(BQ.setUint32(0,ZZ,!1),[jQ[1],jQ[2],jQ[3]]),sa=ZZ=>(BQ.setUint32(0,ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3]]),Ga=ZZ=>(BQ.setInt32(0,ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3]]),pa=ZZ=>(BQ.setUint32(0,Math.floor(ZZ/2**32),!1),BQ.setUint32(4,ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3],jQ[4],jQ[5],jQ[6],jQ[7]]),ya=ZZ=>(BQ.setInt32(0,Math.floor(ZZ/2**32),!1),BQ.setUint32(4,ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3],jQ[4],jQ[5],jQ[6],jQ[7]]),ra=ZZ=>(BQ.setInt16(0,256*ZZ,!1),[jQ[0],jQ[1]]),Na=ZZ=>(BQ.setInt32(0,65536*ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3]]),ga=ZZ=>(BQ.setInt32(0,2**30*ZZ,!1),[jQ[0],jQ[1],jQ[2],jQ[3]]),Ia=(ZZ,fZ)=>{const QZ=[];let aZ=ZZ;do{let ZZ=127&aZ;aZ>>=7,QZ.length>0&&(ZZ|=128),QZ.push(ZZ),void 0!==fZ&&fZ--}while(aZ>0||fZ);return QZ.reverse()},Ca=function(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const QZ=Array(ZZ.length).fill(null).map(((fZ,QZ)=>ZZ.charCodeAt(QZ)));return fZ&&QZ.push(0),QZ},Ka=ZZ=>[Na(ZZ[0]),Na(ZZ[1]),ga(ZZ[2]),Na(ZZ[3]),Na(ZZ[4]),ga(ZZ[5]),Na(ZZ[6]),Na(ZZ[7]),ga(ZZ[8])],va=(ZZ,fZ,QZ)=>({type:ZZ,contents:fZ&&new Uint8Array(fZ.flat(10)),children:QZ}),ua=(ZZ,fZ,QZ,aZ,sZ)=>va(ZZ,[Za(fZ),aa(QZ),aZ??[]],sZ),qa=()=>va("styp",[Ca("iso5"),sa(0),Ca("iso5"),Ca("iso6"),Ca("mp41"),Ca("cmfc"),Ca("dash")]),za=(ZZ,fZ)=>{const QZ=Math.max(0,ZZ.minWrittenTimestamp);let aZ=Math.max(0,ZZ.maxWrittenEndTimestamp-QZ);return Number.isFinite(aZ)||(aZ=0),ua("sidx",1,0,[sa(1),sa(xs),pa(Bs(QZ,xs)),pa(0),fa(0),fa(1),sa(2147483647&fZ),sa(Bs(aZ,xs)),sa(0)])},ha=ZZ=>({type:"mdat",largeSize:ZZ}),oa=ZZ=>va("moov",void 0,[na(ZZ.creationTime,ZZ.trackDatas),...ZZ.trackDatas.map((fZ=>Ja(fZ,ZZ.creationTime))),ZZ.isFragmented?rs(ZZ.trackDatas):null,bs(ZZ)]),na=(ZZ,fZ)=>{const QZ=Math.max(0,...fZ.map((ZZ=>Math.max(0,Bs(ZG(ZZ),xs)+Bs(ZZ.startTimestampOffset??0,xs))))),aZ=Math.max(0,...fZ.map((ZZ=>ZZ.track.id)))+1,sZ=!TZ(ZZ)||!TZ(QZ),GZ=sZ?pa:sa;return ua("mvhd",+sZ,0,[GZ(ZZ),GZ(ZZ),sa(xs),GZ(QZ),Na(1),ra(1),Array(10).fill(0),Ka(VZ),Array(24).fill(0),sa(aZ)])},Ja=(ZZ,fZ)=>{const QZ=ws(ZZ),aZ=null!==ZZ.startTimestampOffset&&0!==ZZ.startTimestampOffset;return va("trak",void 0,[ca(ZZ,fZ),aZ?ba(ZZ):null,Aa(ZZ,fZ),void 0!==QZ.name?va("udta",void 0,[va("name",[...jZ.encode(QZ.name)])]):null])},ca=(ZZ,fZ)=>{const QZ=Math.max(0,Bs(ZG(ZZ),xs)+Bs(ZZ.startTimestampOffset??0,xs)),aZ=!TZ(fZ)||!TZ(QZ),sZ=aZ?pa:sa;let GZ;if("video"===ZZ.type&&ZZ.track.metadata.transformationMatrix)GZ=ZZ.track.metadata.transformationMatrix;else if("video"===ZZ.type){const{rotation:fZ,flip:QZ}=ZZ.track.metadata;GZ=((ZZ,fZ,QZ)=>{const[aZ,sZ,,GZ,pZ]=ZZ,yZ=Math.abs(aZ)*fZ+Math.abs(GZ)*QZ,rZ=Math.abs(sZ)*fZ+Math.abs(pZ)*QZ;return OZ(OZ(YZ(-fZ/2,-QZ/2),ZZ),YZ(yZ/2,rZ/2))})(OZ(DZ(fZ??0),[QZ?-1:1,0,0,0,1,0,0,0,1]),ZZ.info.width,ZZ.info.height)}else GZ=VZ;let pZ=2;!1!==ZZ.track.metadata.disposition?.default&&(pZ|=1);const yZ="video"===ZZ.type?0:"audio"===ZZ.type?1:"subtitle"===ZZ.type?2:pf(ZZ);return ua("tkhd",+aZ,pZ,[sZ(fZ),sZ(fZ),sa(ZZ.track.id),sa(0),sZ(QZ),Array(8).fill(0),fa(0),fa(yZ),ra("audio"===ZZ.type?1:0),fa(0),Ka(GZ),Na("video"===ZZ.type?ZZ.info.width:0),Na("video"===ZZ.type?ZZ.info.height:0)])},ba=ZZ=>{const fZ=ZZ.startTimestampOffset;if(UZ(null!==fZ),fZ>0){const QZ=Bs(fZ,xs),aZ=Bs(ZG(ZZ),xs),sZ=!TZ(QZ)||!TZ(aZ),GZ=sZ?pa:sa,pZ=sZ?ya:Ga;return va("edts",void 0,[ua("elst",sZ?1:0,0,[sa(2),GZ(QZ),pZ(-1),Na(1),GZ(aZ),pZ(0),Na(1)])])}{const aZ=Bs(-fZ,ZZ.timescale),sZ=Math.max(0,Bs(ZG(ZZ),xs)+Bs(fZ,xs)),GZ=!((QZ=aZ)>=-(2**31)&&QZ<2**31)||!TZ(sZ),pZ=GZ?pa:sa,yZ=GZ?ya:Ga;return va("edts",void 0,[ua("elst",GZ?1:0,0,[sa(1),pZ(sZ),yZ(aZ),Na(1)])])}var QZ},Aa=(ZZ,fZ)=>va("mdia",void 0,[Wa(ZZ,fZ),ea(!0,Sa[ZZ.type],La[ZZ.type]),Ma(ZZ)]),Wa=(ZZ,fZ)=>{const QZ=Bs(ZG(ZZ),ZZ.timescale),aZ=!TZ(fZ)||!TZ(QZ),sZ=aZ?pa:sa;return ua("mdhd",+aZ,0,[sZ(fZ),sZ(fZ),sa(ZZ.timescale),sZ(QZ),fa(ks(ZZ.track.metadata.languageCode??rf)),fa(0)])},Sa={video:"vide",audio:"soun",subtitle:"text"},La={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},ea=function(ZZ,fZ,QZ){let aZ=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return ua("hdlr",0,0,[ZZ?Ca("mhlr"):sa(0),Ca(fZ),Ca(aZ),sa(0),sa(0),Ca(QZ,!0)])},Ma=ZZ=>va("minf",void 0,[Xa[ZZ.type](),da(),ia(ZZ)]),Xa={video:()=>ua("vmhd",0,1,[fa(0),fa(0),fa(0),fa(0)]),audio:()=>ua("smhd",0,0,[fa(0),fa(0)]),subtitle:()=>ua("nmhd",0,0)},da=()=>va("dinf",void 0,[Ea()]),Ea=()=>ua("dref",0,0,[sa(1)],[ta()]),ta=()=>ua("url ",0,1),ia=ZZ=>{const fZ=ZZ.compositionTimeOffsetTable.length>1||ZZ.compositionTimeOffsetTable.some((ZZ=>0!==ZZ.sampleCompositionTimeOffset));return va("stbl",void 0,[Ha(ZZ),fs(ZZ),fZ?ps(ZZ):null,fZ?ys(ZZ):null,as(ZZ),ss(ZZ),Gs(ZZ),Qs(ZZ)])},Ha=ZZ=>{let fZ;if("video"===ZZ.type)fZ=Pa(ds(ZZ.track.source._codec,ZZ.info.decoderConfig.codec),ZZ);else if("audio"===ZZ.type){const QZ=ts(ZZ.track.source._codec,ZZ.info.decoderConfig.codec,ZZ.muxer.isQuickTime);UZ(QZ),fZ=Ya(QZ,ZZ)}else"subtitle"===ZZ.type&&(fZ=Zs(Ps[ZZ.track.source._codec],ZZ));return UZ(fZ),ua("stsd",0,0,[sa(1)],[fZ])},Pa=(ZZ,fZ)=>va(ZZ,[Array(6).fill(0),fa(1),fa(0),fa(0),Array(12).fill(0),fa(fZ.info.width),fa(fZ.info.height),sa(4718592),sa(4718592),sa(0),fa(1),Za(18),Ca(Hf),Array(13).fill(0),fa(fZ.info.hasAlphaChannel?32:24),Qa(65535)],[Es[fZ.track.source._codec]?.(fZ)??null,ka(fZ),Qf(fZ.info.decoderConfig.colorSpace)?null:Va(fZ),Ua(fZ)]),Ua=ZZ=>0===ZZ.avgBitrate&&0===ZZ.maxBitrate?null:va("btrt",[sa(0),sa(ZZ.maxBitrate),sa(ZZ.avgBitrate)]),ka=ZZ=>ZZ.info.pixelAspectRatio.num===ZZ.info.pixelAspectRatio.den?null:va("pasp",[sa(ZZ.info.pixelAspectRatio.num),sa(ZZ.info.pixelAspectRatio.den)]),Va=ZZ=>{const fZ=ZZ.info.decoderConfig.colorSpace;return va("colr",[Ca(ZZ.muxer.isQuickTime?"nclc":"nclx"),fa(null!=fZ?.primaries?BZ[fZ.primaries]:2),fa(null!=fZ?.transfer?Zf[fZ.transfer]:2),fa(null!=fZ?.matrix?ff[fZ.matrix]:2),ZZ.muxer.isQuickTime?[]:Za((fZ?.fullRange?1:0)<<7)])},Da=ZZ=>{if(!ZZ.info.decoderConfig)return null;const fZ=ZZ.info.decoderConfig,QZ=fZ.codec.split("."),aZ=Number(QZ[1]),sZ=Number(QZ[2]),GZ=(Number(QZ[3])<<4)+((QZ[4]?Number(QZ[4]):1)<<1)+(QZ[8]?Number(QZ[8]):Number(fZ.colorSpace?.fullRange??0)),pZ=QZ[5]?Number(QZ[5]):fZ.colorSpace?.primaries?BZ[fZ.colorSpace.primaries]:1,yZ=QZ[6]?Number(QZ[6]):fZ.colorSpace?.transfer?Zf[fZ.colorSpace.transfer]:1,rZ=QZ[7]?Number(QZ[7]):fZ.colorSpace?.matrix?ff[fZ.colorSpace.matrix]:1;return ua("vpcC",1,0,[Za(aZ),Za(sZ),Za(GZ),Za(pZ),Za(yZ),Za(rZ),fa(0)])},Ya=(ZZ,fZ)=>{let QZ,aZ=0,sZ=16;const GZ=nQ.includes(fZ.track.source._codec);if(GZ){const ZZ=fZ.track.source._codec,{sampleSize:QZ}=MQ(ZZ);sZ=8*QZ,sZ>16&&(aZ=1)}if(fZ.muxer.isQuickTime&&(aZ=1),0===aZ)QZ=[Array(6).fill(0),fa(1),fa(aZ),fa(0),sa(0),fa(fZ.info.numberOfChannels),fa(sZ),fa(0),fa(0),fa(fZ.info.sampleRate<65536?fZ.info.sampleRate:0),fa(0)];else{const ZZ=GZ?0:-2;QZ=[Array(6).fill(0),fa(1),fa(aZ),fa(0),sa(0),fa(fZ.info.numberOfChannels),fa(Math.min(sZ,16)),Qa(ZZ),fa(0),fa(fZ.info.sampleRate<65536?fZ.info.sampleRate:0),fa(0),GZ?[sa(1),sa(sZ/8),sa(fZ.info.numberOfChannels*sZ/8)]:[sa(0),sa(0),sa(0)],sa(2)]}return va(ZZ,QZ,[Hs(fZ.track.source._codec,fZ.muxer.isQuickTime)?.(fZ)??null,Ua(fZ)])},Oa=ZZ=>{let fZ;switch(ZZ.track.source._codec){case"aac":fZ=64;break;case"mp3":fZ=107;break;case"vorbis":fZ=221;break;default:throw new Error(`Unhandled audio codec: ${ZZ.track.source._codec}`)}let QZ=[...Za(fZ),...Za(21),...aa(0),...sa(ZZ.maxBitrate),...sa(ZZ.avgBitrate)];if(ZZ.info.decoderConfig.description){const fZ=lZ(ZZ.info.decoderConfig.description);QZ=[...QZ,...Za(5),...Ia(fZ.byteLength),...fZ]}return QZ=[...fa(1),...Za(0),...Za(4),...Ia(QZ.length),...QZ,...Za(6),...Za(1),...Za(2)],QZ=[...Za(3),...Ia(QZ.length),...QZ],ua("esds",0,0,QZ)},Fa=ZZ=>va("wave",void 0,[Ta(ZZ),Ra(ZZ),va("\\0\\0\\0\\0")]),Ta=ZZ=>va("frma",[Ca(ts(ZZ.track.source._codec,ZZ.info.decoderConfig.codec,ZZ.muxer.isQuickTime))]),Ra=ZZ=>{const{littleEndian:fZ}=MQ(ZZ.track.source._codec);return va("enda",[fa(+fZ)])},ma=ZZ=>{let fZ=ZZ.info.numberOfChannels,QZ=3840,aZ=ZZ.info.sampleRate,sZ=0,GZ=0,pZ=new Uint8Array(0);const yZ=ZZ.info.decoderConfig?.description;if(yZ){UZ(yZ.byteLength>=18);const ZZ=lZ(yZ),rZ=sQ(ZZ);fZ=rZ.outputChannelCount,QZ=rZ.preSkip,aZ=rZ.inputSampleRate,sZ=rZ.outputGain,GZ=rZ.channelMappingFamily,rZ.channelMappingTable&&(pZ=rZ.channelMappingTable)}return va("dOps",[Za(0),Za(fZ),fa(QZ),sa(aZ),Qa(sZ),Za(GZ),...pZ])},la=ZZ=>{const fZ=ZZ.info.decoderConfig?.description;UZ(fZ);const QZ=lZ(fZ);return ua("dfLa",0,0,[...QZ.subarray(4)])},xa=ZZ=>{const{littleEndian:fZ,sampleSize:QZ}=MQ(ZZ.track.source._codec);return ua("pcmC",0,0,[Za(+fZ),Za(8*QZ)])},wa=ZZ=>{UZ(ZZ.info.primingPacket);const fZ=(ZZ=>{if(ZZ.length<7)return null;if(11!==ZZ[0]||119!==ZZ[1])return null;const fZ=new bf(ZZ);fZ.skipBits(16),fZ.skipBits(16);const QZ=fZ.readBits(2);if(3===QZ)return null;const aZ=fZ.readBits(6),sZ=fZ.readBits(5);if(sZ>8)return null;const GZ=fZ.readBits(3),pZ=fZ.readBits(3);return 0!==(1&pZ)&&1!==pZ&&fZ.skipBits(2),0!==(4&pZ)&&fZ.skipBits(2),2===pZ&&fZ.skipBits(2),{fscod:QZ,bsid:sZ,bsmod:GZ,acmod:pZ,lfeon:fZ.readBits(1),bitRateCode:Math.floor(aZ/2)}})(ZZ.info.primingPacket.data);if(!fZ)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const QZ=new Uint8Array(3),aZ=new bf(QZ);return aZ.writeBits(2,fZ.fscod),aZ.writeBits(5,fZ.bsid),aZ.writeBits(3,fZ.bsmod),aZ.writeBits(3,fZ.acmod),aZ.writeBits(1,fZ.lfeon),aZ.writeBits(5,fZ.bitRateCode),aZ.writeBits(5,0),va("dac3",[...QZ])},ja=ZZ=>{UZ(ZZ.info.primingPacket);const fZ=(ZZ=>{if(ZZ.length<6)return null;if(11!==ZZ[0]||119!==ZZ[1])return null;const fZ=new bf(ZZ);fZ.skipBits(16);const QZ=fZ.readBits(2);if(fZ.skipBits(3),0!==QZ&&2!==QZ)return null;const aZ=fZ.readBits(11),sZ=fZ.readBits(2);let GZ,pZ=0;3===sZ?(pZ=fZ.readBits(2),GZ=3):GZ=fZ.readBits(2);const yZ=fZ.readBits(3),rZ=fZ.readBits(1),NZ=fZ.readBits(5);if(NZ<11||NZ>16)return null;const gZ=pQ[GZ];let IZ;return IZ=sZ<3?Ef[sZ]/1e3:tf[pZ]/1e3,{dataRate:Math.round((aZ+1)*IZ/(16*gZ)),substreams:[{fscod:sZ,fscod2:pZ,bsid:NZ,bsmod:0,acmod:yZ,lfeon:rZ,numDepSub:0,chanLoc:0}]}})(ZZ.info.primingPacket.data);if(!fZ)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let QZ=16;for(const pZ of fZ.substreams)QZ+=23,pZ.numDepSub>0?QZ+=9:QZ+=1;const aZ=Math.ceil(QZ/8),sZ=new Uint8Array(aZ),GZ=new bf(sZ);GZ.writeBits(13,fZ.dataRate),GZ.writeBits(3,fZ.substreams.length-1);for(const pZ of fZ.substreams)GZ.writeBits(2,pZ.fscod),GZ.writeBits(5,pZ.bsid),GZ.writeBits(1,0),GZ.writeBits(1,0),GZ.writeBits(3,pZ.bsmod),GZ.writeBits(3,pZ.acmod),GZ.writeBits(1,pZ.lfeon),GZ.writeBits(3,0),GZ.writeBits(4,pZ.numDepSub),pZ.numDepSub>0?GZ.writeBits(9,pZ.chanLoc):GZ.writeBits(1,0);return va("dec3",[...sZ])},Ba=ZZ=>{UZ(ZZ.info.primingPacket);const fZ=uQ(ZZ.info.primingPacket.data);if(!fZ)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return va("ddts",[...hQ(fZ)])},Zs=(ZZ,fZ)=>va(ZZ,[Array(6).fill(0),fa(1)],[Us[fZ.track.source._codec](fZ),Ua(fZ)]),fs=ZZ=>ua("stts",0,0,[sa(ZZ.timeToSampleTable.length),ZZ.timeToSampleTable.map((ZZ=>[sa(ZZ.sampleCount),sa(ZZ.sampleDelta)]))]),Qs=ZZ=>{if(ZZ.samples.every((ZZ=>"key"===ZZ.type)))return null;const fZ=[...ZZ.samples.entries()].filter((ZZ=>{let[,fZ]=ZZ;return"key"===fZ.type}));return ua("stss",0,0,[sa(fZ.length),fZ.map((ZZ=>{let[fZ]=ZZ;return sa(fZ+1)}))])},as=ZZ=>ua("stsc",0,0,[sa(ZZ.compactlyCodedChunkTable.length),ZZ.compactlyCodedChunkTable.map((ZZ=>[sa(ZZ.firstChunk),sa(ZZ.samplesPerChunk),sa(1)]))]),ss=ZZ=>{if("audio"===ZZ.type&&ZZ.info.requiresPcmTransformation){const{sampleSize:fZ}=MQ(ZZ.track.source._codec);return ua("stsz",0,0,[sa(fZ*ZZ.info.numberOfChannels),sa(ZZ.samples.reduce(((fZ,QZ)=>fZ+Bs(QZ.duration,ZZ.timescale)),0))])}return ua("stsz",0,0,[sa(0),sa(ZZ.samples.length),ZZ.samples.map((ZZ=>sa(ZZ.size)))])},Gs=ZZ=>ZZ.finalizedChunks.length>0&&FZ(ZZ.finalizedChunks).offset>=2**32?ua("co64",0,0,[sa(ZZ.finalizedChunks.length),ZZ.finalizedChunks.map((ZZ=>pa(ZZ.offset)))]):ua("stco",0,0,[sa(ZZ.finalizedChunks.length),ZZ.finalizedChunks.map((ZZ=>sa(ZZ.offset)))]),ps=ZZ=>ua("ctts",1,0,[sa(ZZ.compositionTimeOffsetTable.length),ZZ.compositionTimeOffsetTable.map((ZZ=>[sa(ZZ.sampleCount),Ga(ZZ.sampleCompositionTimeOffset)]))]),ys=ZZ=>{let fZ=1/0,QZ=-1/0,aZ=1/0,sZ=-1/0;UZ(ZZ.compositionTimeOffsetTable.length>0),UZ(ZZ.samples.length>0);for(let pZ=0;pZ<ZZ.compositionTimeOffsetTable.length;pZ++){const aZ=ZZ.compositionTimeOffsetTable[pZ];fZ=Math.min(fZ,aZ.sampleCompositionTimeOffset),QZ=Math.max(QZ,aZ.sampleCompositionTimeOffset)}for(let pZ=0;pZ<ZZ.samples.length;pZ++){const fZ=ZZ.samples[pZ];aZ=Math.min(aZ,Bs(fZ.timestamp,ZZ.timescale)),sZ=Math.max(sZ,Bs(fZ.timestamp+fZ.duration,ZZ.timescale))}const GZ=Math.max(-fZ,0);return sZ>=2**31?null:ua("cslg",0,0,[Ga(GZ),Ga(fZ),Ga(QZ),Ga(aZ),Ga(sZ)])},rs=ZZ=>va("mvex",void 0,ZZ.map(Ns)),Ns=ZZ=>ua("trex",0,0,[sa(ZZ.track.id),sa(1),sa(0),sa(0),sa(0)]),gs=(ZZ,fZ)=>va("moof",void 0,[Is(ZZ),...fZ.map(Ks)]),Is=ZZ=>ua("mfhd",0,0,[sa(ZZ)]),Cs=ZZ=>{let fZ=0,QZ=0;const aZ="delta"===ZZ.type;return QZ|=+aZ,fZ|=aZ?1:2,fZ<<24|QZ<<16},Ks=ZZ=>va("traf",void 0,[vs(ZZ),us(ZZ),qs(ZZ)]),vs=ZZ=>{UZ(ZZ.currentChunk);let fZ=0;fZ|=8,fZ|=16,fZ|=32,fZ|=131072;const QZ=ZZ.currentChunk.samples[1]??ZZ.currentChunk.samples[0],aZ={duration:QZ.timescaleUnitsToNextSample,size:QZ.size,flags:Cs(QZ)};return ua("tfhd",0,131128,[sa(ZZ.track.id),sa(aZ.duration),sa(aZ.size),sa(aZ.flags)])},us=ZZ=>(UZ(ZZ.currentChunk),ua("tfdt",1,0,[pa(Bs(ZZ.currentChunk.startTimestamp,ZZ.timescale))])),qs=ZZ=>{UZ(ZZ.currentChunk);const fZ=ZZ.currentChunk.samples.map((ZZ=>ZZ.timescaleUnitsToNextSample)),QZ=ZZ.currentChunk.samples.map((ZZ=>ZZ.size)),aZ=ZZ.currentChunk.samples.map(Cs),sZ=ZZ.currentChunk.samples.map((fZ=>Bs(fZ.timestamp-fZ.decodeTimestamp,ZZ.timescale))),GZ=new Set(fZ),pZ=new Set(QZ),yZ=new Set(aZ),rZ=new Set(sZ),NZ=2===yZ.size&&aZ[0]!==aZ[1],gZ=GZ.size>1,IZ=pZ.size>1,CZ=!NZ&&yZ.size>1,KZ=rZ.size>1||[...rZ].some((ZZ=>0!==ZZ));let vZ=0;return vZ|=1,vZ|=4*+NZ,vZ|=256*+gZ,vZ|=512*+IZ,vZ|=1024*+CZ,vZ|=2048*+KZ,ua("trun",1,vZ,[sa(ZZ.currentChunk.samples.length),sa(ZZ.currentChunk.offset-ZZ.currentChunk.moofOffset||0),NZ?sa(aZ[0]):[],ZZ.currentChunk.samples.map(((ZZ,GZ)=>[gZ?sa(fZ[GZ]):[],IZ?sa(QZ[GZ]):[],CZ?sa(aZ[GZ]):[],KZ?Ga(sZ[GZ]):[]]))])},zs=ZZ=>ua("tfra",1,0,[sa(ZZ.track.id),sa(63),sa(ZZ.finalizedChunks.length),ZZ.finalizedChunks.map((fZ=>[pa(Bs(fZ.samples[0].timestamp,ZZ.timescale)),pa(fZ.moofOffset),sa(fZ.trafIndex+1),sa(1),sa(1)]))]),hs=()=>ua("mfro",0,0,[sa(0)]),os=()=>va("vtte"),ns=(ZZ,fZ,QZ,aZ,sZ)=>va("vttc",void 0,[null!==sZ?va("vsid",[Ga(sZ)]):null,null!==QZ?va("iden",[...jZ.encode(QZ)]):null,null!==fZ?va("ctim",[...jZ.encode(xQ(fZ))]):null,null!==aZ?va("sttg",[...jZ.encode(aZ)]):null,va("payl",[...jZ.encode(ZZ)])]),cs=ZZ=>va("vtta",[...jZ.encode(ZZ)]),bs=ZZ=>{const fZ=[],QZ=ZZ.format._options.metadataFormat??"auto",aZ=ZZ.output._metadataTags;if("mdir"===QZ||"auto"===QZ&&!ZZ.isQuickTime){const ZZ=es(aZ);ZZ&&fZ.push(ZZ)}else if("mdta"===QZ){const ZZ=Ms(aZ);ZZ&&fZ.push(ZZ)}else("udta"===QZ||"auto"===QZ&&ZZ.isQuickTime)&&As(fZ,ZZ.output._metadataTags);return 0===fZ.length?null:va("udta",void 0,fZ)},As=(ZZ,fZ)=>{for(const{key:QZ,value:aZ}of vf(fZ))switch(QZ){case"title":ZZ.push(Ws("\\xa9nam",aZ));break;case"description":ZZ.push(Ws("\\xa9des",aZ));break;case"artist":ZZ.push(Ws("\\xa9ART",aZ));break;case"album":ZZ.push(Ws("\\xa9alb",aZ));break;case"albumArtist":ZZ.push(Ws("albr",aZ));break;case"genre":ZZ.push(Ws("\\xa9gen",aZ));break;case"date":ZZ.push(Ws("\\xa9day",aZ.toISOString().slice(0,10)));break;case"comment":ZZ.push(Ws("\\xa9cmt",aZ));break;case"lyrics":ZZ.push(Ws("\\xa9lyr",aZ));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:pf(QZ)}if(fZ.raw)for(const QZ in fZ.raw){const aZ=fZ.raw[QZ];null==aZ||4!==QZ.length||ZZ.some((ZZ=>ZZ.type===QZ))||("string"===typeof aZ?ZZ.push(Ws(QZ,aZ)):aZ instanceof Uint8Array&&ZZ.push(va(QZ,Array.from(aZ))))}},Ws=(ZZ,fZ)=>{const QZ=jZ.encode(fZ);return va(ZZ,[fa(QZ.length),fa(ks("und")),Array.from(QZ)])},Ss={"image/jpeg":13,"image/png":14,"image/bmp":27},Ls=(ZZ,fZ)=>{const QZ=[];for(const{key:aZ,value:sZ}of vf(ZZ))switch(aZ){case"title":QZ.push({key:fZ?"title":"\\xa9nam",value:Xs(sZ)});break;case"description":QZ.push({key:fZ?"description":"\\xa9des",value:Xs(sZ)});break;case"artist":QZ.push({key:fZ?"artist":"\\xa9ART",value:Xs(sZ)});break;case"album":QZ.push({key:fZ?"album":"\\xa9alb",value:Xs(sZ)});break;case"albumArtist":QZ.push({key:fZ?"album_artist":"aART",value:Xs(sZ)});break;case"comment":QZ.push({key:fZ?"comment":"\\xa9cmt",value:Xs(sZ)});break;case"genre":QZ.push({key:fZ?"genre":"\\xa9gen",value:Xs(sZ)});break;case"beatsPerMinute":fZ||QZ.push({key:"tmpo",value:va("data",[sa(21),sa(0),fa(sZ)])});break;case"lyrics":QZ.push({key:fZ?"lyrics":"\\xa9lyr",value:Xs(sZ)});break;case"date":QZ.push({key:fZ?"date":"\\xa9day",value:Xs(sZ.toISOString().slice(0,10))});break;case"images":for(const ZZ of sZ)"coverFront"===ZZ.kind&&QZ.push({key:"covr",value:va("data",[sa(Ss[ZZ.mimeType]??0),sa(0),Array.from(ZZ.data)])});break;case"trackNumber":if(fZ){const fZ=void 0!==ZZ.tracksTotal?`${sZ}/${ZZ.tracksTotal}`:sZ.toString();QZ.push({key:"track",value:Xs(fZ)})}else QZ.push({key:"trkn",value:va("data",[sa(0),sa(0),fa(0),fa(sZ),fa(ZZ.tracksTotal??0),fa(0)])});break;case"discNumber":fZ||QZ.push({key:"disc",value:va("data",[sa(0),sa(0),fa(0),fa(sZ),fa(ZZ.discsTotal??0),fa(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:pf(aZ)}if(ZZ.raw)for(const aZ in ZZ.raw){const sZ=ZZ.raw[aZ];null==sZ||!fZ&&4!==aZ.length||QZ.some((ZZ=>ZZ.key===aZ))||("string"===typeof sZ?QZ.push({key:aZ,value:Xs(sZ)}):sZ instanceof Uint8Array?QZ.push({key:aZ,value:va("data",[sa(0),sa(0),Array.from(sZ)])}):sZ instanceof nf&&QZ.push({key:aZ,value:va("data",[sa(Ss[sZ.mimeType]??0),sa(0),Array.from(sZ.data)])}))}return QZ},es=ZZ=>{const fZ=Ls(ZZ,!1);return 0===fZ.length?null:ua("meta",0,0,void 0,[ea(!1,"mdir","","appl"),va("ilst",void 0,fZ.map((ZZ=>va(ZZ.key,void 0,[ZZ.value]))))])},Ms=ZZ=>{const fZ=Ls(ZZ,!0);return 0===fZ.length?null:va("meta",void 0,[ea(!1,"mdta",""),ua("keys",0,0,[sa(fZ.length)],fZ.map((ZZ=>va("mdta",[...jZ.encode(ZZ.key)])))),va("ilst",void 0,fZ.map(((ZZ,fZ)=>{const QZ=String.fromCharCode(...sa(fZ+1));return va(QZ,void 0,[ZZ.value])})))])},Xs=ZZ=>va("data",[sa(1),sa(0),...jZ.encode(ZZ)]),ds=(ZZ,fZ)=>{switch(ZZ){case"avc":return fZ.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return fZ}},Es={avc:ZZ=>ZZ.info.decoderConfig&&va("avcC",[...lZ(ZZ.info.decoderConfig.description)]),hevc:ZZ=>ZZ.info.decoderConfig&&va("hvcC",[...lZ(ZZ.info.decoderConfig.description)]),vp8:Da,vp9:Da,av1:ZZ=>va("av1C",LQ(ZZ.info.decoderConfig.codec)),prores:null},ts=(ZZ,fZ,QZ)=>{switch(ZZ){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return fZ}if(QZ)switch(ZZ){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ZZ){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},Hs=(ZZ,fZ)=>{switch(ZZ){case"aac":case"mp3":case"vorbis":return Oa;case"opus":return ma;case"flac":return la;case"ac3":return wa;case"eac3":return ja;case"dts":return Ba}if(fZ)switch(ZZ){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Fa}else switch(ZZ){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return xa}return null},Ps={webvtt:"wvtt"},Us={webvtt:ZZ=>va("vttC",[...jZ.encode(ZZ.info.config.description)])},ks=ZZ=>{UZ(3===ZZ.length);let fZ=0;for(let QZ=0;QZ<3;QZ++)fZ<<=5,fZ+=ZZ.charCodeAt(QZ)-96;return fZ};class Vs{constructor(ZZ,fZ){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ZZ._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ZZ,ZZ._setMonotonicity(fZ),ZZ._writerAcquired=!0}start(){UZ(!this.started),this.target._start(),this.started=!0}write(ZZ){UZ(this.started&&!this.finalized),this.maybeTrackWrites(ZZ),this.target._write(ZZ,this.pos),this.pos+=ZZ.byteLength}seek(ZZ){this.pos=ZZ}getPos(){return this.pos}async flush(){return UZ(this.started&&!this.finalized),this.target._flush()}async finalize(){UZ(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ZZ){if(!this.trackedWrites)return;let fZ=this.getPos();if(fZ<this.trackedStart){if(fZ+ZZ.byteLength<=this.trackedStart)return;ZZ=ZZ.subarray(this.trackedStart-fZ),fZ=0}const QZ=fZ+ZZ.byteLength-this.trackedStart;let aZ=this.trackedWrites.byteLength;for(;aZ<QZ;)aZ*=2;if(aZ!==this.trackedWrites.byteLength){const ZZ=new Uint8Array(aZ);ZZ.set(this.trackedWrites,0),this.trackedWrites=ZZ}this.trackedWrites.set(ZZ,fZ-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,fZ+ZZ.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ZZ={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ZZ}}QZ(10);class Ds extends hf{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ZZ){!1!==this._monotonicity&&(this._monotonicity=ZZ)}_dispatchWrite(ZZ,fZ){this.onwrite?.(ZZ,fZ),this._emit("write",{start:ZZ,end:fZ})}slice(ZZ){if(!Number.isInteger(ZZ)||ZZ<0)throw new TypeError("offset must be a non-negative integer.");return new Rs(this,ZZ)}}const Ys=65536,Os=2**32;class Fs extends Ds{constructor(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ZZ||"object"!==typeof ZZ)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ZZ.onFinalize&&"function"!==typeof ZZ.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ZZ,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ys,{maxByteLength:Os})}catch{this._buffer=new ArrayBuffer(Ys),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ys);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ZZ){let fZ=this._buffer.byteLength;for(;fZ<ZZ;)fZ*=2;if(fZ!==this._buffer.byteLength){if(fZ>Os)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(fZ);else{const ZZ=new ArrayBuffer(fZ),QZ=new Uint8Array(ZZ);QZ.set(this._bytes,0),this._buffer=ZZ,this._bytes=QZ}}}_start(){}_write(ZZ,fZ){this._ensureSize(fZ+ZZ.byteLength),this._bytes.set(ZZ,fZ),this._maxPos=Math.max(this._maxPos,fZ+ZZ.byteLength),this._dispatchWrite(fZ,fZ+ZZ.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ZZ,fZ){return this._bytes.slice(ZZ,fZ)}}class Ts extends Ds{_start(){}_write(ZZ,fZ){this._dispatchWrite(fZ,fZ+ZZ.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Rs extends Ds{constructor(ZZ,fZ){super(),this._baseTarget=ZZ,this._offset=fZ}_start(){}_write(ZZ,fZ){this._baseTarget._write(ZZ,this._offset+fZ),this._dispatchWrite(fZ,fZ+ZZ.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ZZ){super._setMonotonicity(ZZ),this._baseTarget._setMonotonicity(ZZ)}}class ms{constructor(ZZ,fZ){if(this.rootPath=ZZ,this.getTarget=fZ,"string"!==typeof ZZ)throw new TypeError("rootPath must be a string.");if("function"!==typeof fZ)throw new TypeError("getTarget must be a function.")}}const ls=ZZ=>{const fZ=ZZ.filePos,QZ=FQ(ZZ,9),aZ=new bf(QZ);if(4095!==aZ.readBits(12))return null;aZ.skipBits(1);if(0!==aZ.readBits(2))return null;const sZ=aZ.readBits(1),GZ=aZ.readBits(2)+1,pZ=aZ.readBits(4);if(15===pZ)return null;aZ.skipBits(1);const yZ=aZ.readBits(3);if(0===yZ)throw new Error("ADTS frames with channel configuration 0 are not supported.");aZ.skipBits(1),aZ.skipBits(1),aZ.skipBits(1),aZ.skipBits(1);const rZ=aZ.readBits(13);aZ.skipBits(11);const NZ=aZ.readBits(2)+1;if(1!==NZ)throw new Error("ADTS frames with more than one AAC frame are not supported.");let gZ=null;return 1===sZ?ZZ.filePos-=2:gZ=aZ.readBits(16),{objectType:GZ,samplingFrequencyIndex:pZ,channelConfiguration:yZ,frameLength:rZ,numberOfAacFrames:NZ,crcCheck:gZ,startPos:fZ}},xs=57600,ws=ZZ=>{const fZ={},QZ=ZZ.track;return void 0!==QZ.metadata.name&&(fZ.name=QZ.metadata.name),fZ},Bs=function(ZZ,fZ){const QZ=ZZ*fZ;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(QZ):QZ},ZG=ZZ=>{if(0===ZZ.samples.length)return 0;let fZ=1/0,QZ=-1/0;for(let aZ=0;aZ<ZZ.samples.length;aZ++){const sZ=ZZ.samples[aZ];sZ.timestamp<fZ&&(fZ=sZ.timestamp),sZ.timestamp+sZ.duration>QZ&&(QZ=sZ.timestamp+sZ.duration)}return fZ===1/0?0:QZ-fZ};class fG extends mQ{constructor(ZZ,fZ){super(ZZ),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Fs,this.auxWriter=new Vs(this.auxTarget,!1),this.auxBoxWriter=new wQ(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=Gf(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=fZ,this.formatOptions={...fZ._options},this.isQuickTime=fZ instanceof AG,this.isCmaf=fZ instanceof bG,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(fZ instanceof bG?1/0:1),this.auxWriter.start()}async start(){const ZZ=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ZZ=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ZZ instanceof Fs)),this.boxWriter=new wQ(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Fs&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ZZ=await this.output._getInitTarget(),fZ=new Vs(ZZ,!0);fZ.start(),this.initWriter=fZ,this.initBoxWriter=new wQ(fZ)}const fZ=this.output.tracks.some((ZZ=>ZZ.isVideoTrack()&&"avc"===ZZ.source._codec));{const ZZ=this.initBoxWriter??this.boxWriter;if(UZ(ZZ),this.formatOptions.onFtyp&&ZZ.writer.startTrackingWrites(),ZZ.writeBox((ZZ=>{const fZ=512;return ZZ.isQuickTime?va("ftyp",[Ca("qt  "),sa(fZ),Ca("qt  ")]):ZZ.fragmented?ZZ.cmaf?va("ftyp",[Ca("iso5"),sa(fZ),Ca("iso5"),Ca("iso6"),Ca("mp41"),Ca("cmfc"),Ca("dash")]):va("ftyp",[Ca("iso5"),sa(fZ),Ca("iso5"),Ca("iso6"),Ca("mp41")]):va("ftyp",[Ca("isom"),sa(fZ),Ca("isom"),ZZ.holdsAvc?Ca("avc1"):[],Ca("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:fZ,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:fZ,start:QZ}=ZZ.writer.stopTrackingWrites();this.formatOptions.onFtyp(fZ,QZ)}this.ftypSize=ZZ.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const QZ of this.output.tracks)if(void 0===QZ.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(UZ(this.writer),UZ(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ha(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const QZ of this.output.tracks)QZ.isVideoTrack()&&QZ.metadata.decoderConfig?this.getVideoTrackData(QZ,QZ.metadata.primingPacket??null,{decoderConfig:QZ.metadata.decoderConfig}):QZ.isAudioTrack()&&QZ.metadata.decoderConfig&&this.getAudioTrackData(QZ,QZ.metadata.primingPacket??null,{decoderConfig:QZ.metadata.decoderConfig});ZZ()}allTracksAreKnown(){for(const ZZ of this.output.tracks)if(!ZZ.source._closed&&!this.trackDatas.some((fZ=>fZ.track===ZZ)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ZZ=this.trackDatas.map((ZZ=>{if("video"===ZZ.type)return ZZ.info.decoderConfig.codec;if("audio"===ZZ.type)return ZZ.info.decoderConfig.codec;return{webvtt:"wvtt"}[ZZ.track.source._codec]}));return(ZZ=>{let fZ=(ZZ.hasVideo?"video/":ZZ.hasAudio?"audio/":"application/")+(ZZ.isQuickTime?"quicktime":"mp4");ZZ.codecStrings.length>0&&(fZ+=`; codecs="${[...new Set(ZZ.codecStrings)].join(", ")}"`);return fZ})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ZZ=>"video"===ZZ.type)),hasAudio:this.trackDatas.some((ZZ=>"audio"===ZZ.type)),codecStrings:ZZ})}getVideoTrackData(ZZ,fZ,QZ){const aZ=this.trackDatas.find((fZ=>fZ.track===ZZ));if(aZ)return aZ;PQ(QZ,ZZ.source._codec),UZ(QZ),UZ(QZ.decoderConfig);const sZ={...QZ.decoderConfig};UZ(void 0!==sZ.codedWidth),UZ(void 0!==sZ.codedHeight);let GZ=!1;if("avc"!==ZZ.source._codec||sZ.description){if("hevc"===ZZ.source._codec&&!sZ.description){if(!fZ)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ZZ=lf(fZ.data);if(!ZZ)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");sZ.description=(ZZ=>{const fZ=[];fZ.push(ZZ.configurationVersion),fZ.push((3&ZZ.generalProfileSpace)<<6|(1&ZZ.generalTierFlag)<<5|31&ZZ.generalProfileIdc),fZ.push(ZZ.generalProfileCompatibilityFlags>>>24&255),fZ.push(ZZ.generalProfileCompatibilityFlags>>>16&255),fZ.push(ZZ.generalProfileCompatibilityFlags>>>8&255),fZ.push(255&ZZ.generalProfileCompatibilityFlags),fZ.push(...ZZ.generalConstraintIndicatorFlags),fZ.push(255&ZZ.generalLevelIdc),fZ.push(240|ZZ.minSpatialSegmentationIdc>>8&15),fZ.push(255&ZZ.minSpatialSegmentationIdc),fZ.push(252|3&ZZ.parallelismType),fZ.push(252|3&ZZ.chromaFormatIdc),fZ.push(248|7&ZZ.bitDepthLumaMinus8),fZ.push(248|7&ZZ.bitDepthChromaMinus8),fZ.push(ZZ.avgFrameRate>>8&255),fZ.push(255&ZZ.avgFrameRate),fZ.push((3&ZZ.constantFrameRate)<<6|(7&ZZ.numTemporalLayers)<<3|(1&ZZ.temporalIdNested)<<2|3&ZZ.lengthSizeMinusOne),fZ.push(255&ZZ.arrays.length);for(const QZ of ZZ.arrays){fZ.push((1&QZ.arrayCompleteness)<<7|63&QZ.nalUnitType),fZ.push(QZ.nalUnits.length>>8&255),fZ.push(255&QZ.nalUnits.length);for(const ZZ of QZ.nalUnits){fZ.push(ZZ.length>>8&255),fZ.push(255&ZZ.length);for(let QZ=0;QZ<ZZ.length;QZ++)fZ.push(ZZ[QZ])}}return new Uint8Array(fZ)})(ZZ),GZ=!0}}else{if(!fZ)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ZZ=Of(fZ.data);if(!ZZ)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");sZ.description=(ZZ=>{const fZ=[];fZ.push(ZZ.configurationVersion),fZ.push(ZZ.avcProfileIndication),fZ.push(ZZ.profileCompatibility),fZ.push(ZZ.avcLevelIndication),fZ.push(252|3&ZZ.lengthSizeMinusOne),fZ.push(224|31&ZZ.sequenceParameterSets.length);for(const QZ of ZZ.sequenceParameterSets){const ZZ=QZ.byteLength;fZ.push(ZZ>>8),fZ.push(255&ZZ);for(let aZ=0;aZ<ZZ;aZ++)fZ.push(QZ[aZ])}fZ.push(ZZ.pictureParameterSets.length);for(const QZ of ZZ.pictureParameterSets){const ZZ=QZ.byteLength;fZ.push(ZZ>>8),fZ.push(255&ZZ);for(let aZ=0;aZ<ZZ;aZ++)fZ.push(QZ[aZ])}if((100===ZZ.avcProfileIndication||110===ZZ.avcProfileIndication||122===ZZ.avcProfileIndication||144===ZZ.avcProfileIndication)&&null!==ZZ.chromaFormat){UZ(null!==ZZ.bitDepthLumaMinus8),UZ(null!==ZZ.bitDepthChromaMinus8),UZ(null!==ZZ.sequenceParameterSetExt),fZ.push(252|3&ZZ.chromaFormat),fZ.push(248|7&ZZ.bitDepthLumaMinus8),fZ.push(248|7&ZZ.bitDepthChromaMinus8),fZ.push(ZZ.sequenceParameterSetExt.length);for(const QZ of ZZ.sequenceParameterSetExt){const ZZ=QZ.byteLength;fZ.push(ZZ>>8),fZ.push(255&ZZ);for(let aZ=0;aZ<ZZ;aZ++)fZ.push(QZ[aZ])}}return new Uint8Array(fZ)})(ZZ),GZ=!0}const pZ=((ZZ,fZ)=>{const QZ=ZZ<0?-1:1;let aZ=0,sZ=1,GZ=1,pZ=0,yZ=ZZ=Math.abs(ZZ);for(;;){const ZZ=Math.floor(yZ),rZ=ZZ*GZ+aZ,NZ=ZZ*pZ+sZ;if(NZ>fZ)return{num:QZ*GZ,den:pZ};if(aZ=GZ,sZ=pZ,GZ=rZ,pZ=NZ,yZ=1/(yZ-ZZ),!isFinite(yZ))break}return{num:QZ*GZ,den:pZ}})(1/(ZZ.metadata.frameRate??xs),1e6).den,yZ=sZ.displayAspectWidth,rZ=sZ.displayAspectHeight,NZ=void 0===yZ||void 0===rZ?{num:1,den:1}:qf({num:yZ*sZ.codedHeight,den:rZ*sZ.codedWidth}),gZ="ap4h"===sZ.codec||"ap4x"===sZ.codec,IZ={muxer:this,track:ZZ,type:"video",info:{width:sZ.codedWidth,height:sZ.codedHeight,pixelAspectRatio:NZ,decoderConfig:sZ,requiresAnnexBTransformation:GZ,hasAlphaChannel:gZ},timescale:pZ,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ZZ.source._nominalBitrate??ZZ.metadata.averageBitrate??0,maxBitrate:ZZ.source._nominalBitrate??ZZ.metadata.bitrate??0};return this.trackDatas.push(IZ),this.trackDatas.sort(((ZZ,fZ)=>ZZ.track.id-fZ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),IZ}getAudioTrackData(ZZ,fZ,QZ){const aZ=this.trackDatas.find((fZ=>fZ.track===ZZ));if(aZ)return aZ;kQ(QZ,ZZ.source._codec),UZ(QZ),UZ(QZ.decoderConfig);const sZ={...QZ.decoderConfig};let GZ=!1;if("aac"===ZZ.source._codec&&!sZ.description){if(!fZ)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ZZ=ls(YQ.tempFromBytes(fZ.data));if(!ZZ)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const QZ=Af[ZZ.samplingFrequencyIndex],aZ=Wf[ZZ.channelConfiguration];if(void 0===QZ||void 0===aZ)throw new Error("Invalid ADTS frame header.");sZ.description=Sf({objectType:ZZ.objectType,outputSampleRate:QZ,outputNumberOfChannels:aZ}),GZ=!0}if(!fZ){if("ac3"===ZZ.source._codec||"eac3"===ZZ.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ZZ.source._codec)throw new Error("DTS requires a priming packet.")}const pZ={muxer:this,track:ZZ,type:"audio",info:{numberOfChannels:QZ.decoderConfig.numberOfChannels,sampleRate:QZ.decoderConfig.sampleRate,decoderConfig:sZ,requiresPcmTransformation:!this.isFragmented&&nQ.includes(ZZ.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:GZ,primingPacket:fZ},timescale:sZ.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ZZ.source._nominalBitrate??ZZ.metadata.averageBitrate??0,maxBitrate:ZZ.source._nominalBitrate??ZZ.metadata.bitrate??0};return this.trackDatas.push(pZ),this.trackDatas.sort(((ZZ,fZ)=>ZZ.track.id-fZ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pZ}getSubtitleTrackData(ZZ,fZ){const QZ=this.trackDatas.find((fZ=>fZ.track===ZZ));if(QZ)return QZ;VQ(fZ),UZ(fZ),UZ(fZ.config);const aZ={muxer:this,track:ZZ,type:"subtitle",info:{config:fZ.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ZZ.source._nominalBitrate??ZZ.metadata.averageBitrate??0,maxBitrate:ZZ.source._nominalBitrate??ZZ.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(aZ),this.trackDatas.sort(((ZZ,fZ)=>ZZ.track.id-fZ.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),aZ}async addEncodedVideoPacket(ZZ,fZ,QZ){const aZ=await this.mutex.acquire();try{const aZ=this.getVideoTrackData(ZZ,fZ,QZ);let sZ=fZ.data;if(aZ.info.requiresAnnexBTransformation){const ZZ=[...kf(sZ)].map((ZZ=>sZ.subarray(ZZ.offset,ZZ.offset+ZZ.length)));if(0===ZZ.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");sZ=Yf(ZZ,4)}this.validateTimestamp(aZ.track,fZ.timestamp,"key"===fZ.type);const GZ=this.createSampleForTrack(aZ,sZ,fZ.timestamp,fZ.duration,fZ.type);await this.registerSample(aZ,GZ)}finally{aZ()}}async addEncodedAudioPacket(ZZ,fZ,QZ){const aZ=await this.mutex.acquire();try{const aZ=this.getAudioTrackData(ZZ,fZ,QZ);let sZ=fZ.data;if(aZ.info.requiresAdtsStripping){const ZZ=ls(YQ.tempFromBytes(sZ));if(!ZZ)throw new Error("Expected ADTS frame, didn\'t get one.");const fZ=null===ZZ.crcCheck?7:9;sZ=sZ.subarray(fZ)}this.validateTimestamp(aZ.track,fZ.timestamp,"key"===fZ.type);let GZ=fZ.timestamp,pZ=fZ.duration;if(aZ.info.requiresPcmTransformation){const ZZ=MQ(aZ.info.decoderConfig.codec).sampleSize*aZ.info.numberOfChannels;if(pZ=sZ.byteLength/ZZ/aZ.info.sampleRate,null!==aZ.info.expectedNextPcmPacketTimestamp){const ZZ=GZ-aZ.info.expectedNextPcmPacketTimestamp;if(ZZ<.01)GZ=aZ.info.expectedNextPcmPacketTimestamp;else{const fZ=await this.padWithSilence(aZ,aZ.info.expectedNextPcmPacketTimestamp,ZZ);GZ=aZ.info.expectedNextPcmPacketTimestamp+fZ}}aZ.info.expectedNextPcmPacketTimestamp=GZ+pZ}const yZ=this.createSampleForTrack(aZ,sZ,GZ,pZ,fZ.type);await this.registerSample(aZ,yZ)}finally{aZ()}}async padWithSilence(ZZ,fZ,QZ){const aZ=Bs(QZ,ZZ.timescale);if(QZ=aZ/ZZ.timescale,aZ>0){const{sampleSize:sZ,silentValue:GZ}=MQ(ZZ.info.decoderConfig.codec),pZ=aZ*ZZ.info.numberOfChannels,yZ=new Uint8Array(sZ*pZ).fill(GZ),rZ=this.createSampleForTrack(ZZ,new Uint8Array(yZ.buffer),fZ,QZ,"key");await this.registerSample(ZZ,rZ)}return QZ}async addSubtitleCue(ZZ,fZ,QZ){const aZ=await this.mutex.acquire();try{const aZ=this.getSubtitleTrackData(ZZ,QZ);this.validateTimestamp(aZ.track,fZ.timestamp,!0),"webvtt"===ZZ.source._codec&&(aZ.cueQueue.push(fZ),await this.processWebVTTCues(aZ,fZ.timestamp))}finally{aZ()}}async processWebVTTCues(ZZ,fZ){for(;ZZ.cueQueue.length>0;){ZZ.lastCueEndTimestamp??=Math.min(0,ZZ.cueQueue[0].timestamp);const QZ=new Set([]);for(const rZ of ZZ.cueQueue)UZ(rZ.timestamp<=fZ),UZ(ZZ.lastCueEndTimestamp<=rZ.timestamp+rZ.duration),QZ.add(Math.max(rZ.timestamp,ZZ.lastCueEndTimestamp)),QZ.add(rZ.timestamp+rZ.duration);const aZ=[...QZ].sort(((ZZ,fZ)=>ZZ-fZ)),sZ=aZ[0],GZ=aZ[1]??sZ;if(fZ<GZ)break;if(ZZ.lastCueEndTimestamp<sZ){this.auxWriter.seek(0);const fZ=os();this.auxBoxWriter.writeBox(fZ);const QZ=this.auxTarget._getSlice(0,this.auxWriter.getPos()),aZ=this.createSampleForTrack(ZZ,QZ,ZZ.lastCueEndTimestamp,sZ-ZZ.lastCueEndTimestamp,"key");await this.registerSample(ZZ,aZ),ZZ.lastCueEndTimestamp=sZ}this.auxWriter.seek(0);for(let fZ=0;fZ<ZZ.cueQueue.length;fZ++){const QZ=ZZ.cueQueue[fZ];if(QZ.timestamp>=GZ)break;lQ.lastIndex=0;const aZ=lQ.test(QZ.text),pZ=QZ.timestamp+QZ.duration;let yZ=ZZ.cueToSourceId.get(QZ);if(void 0===yZ&&GZ<pZ&&(yZ=ZZ.nextSourceId++,ZZ.cueToSourceId.set(QZ,yZ)),QZ.notes){const ZZ=cs(QZ.notes);this.auxBoxWriter.writeBox(ZZ)}const rZ=ns(QZ.text,aZ?sZ:null,QZ.identifier??null,QZ.settings??null,yZ??null);this.auxBoxWriter.writeBox(rZ),pZ===GZ&&ZZ.cueQueue.splice(fZ--,1)}const pZ=this.auxTarget._getSlice(0,this.auxWriter.getPos()),yZ=this.createSampleForTrack(ZZ,pZ,sZ,GZ-sZ,"key");await this.registerSample(ZZ,yZ),ZZ.lastCueEndTimestamp=GZ}}createSampleForTrack(ZZ,fZ,QZ,aZ,sZ){return{timestamp:QZ,decodeTimestamp:QZ,duration:aZ,data:fZ,size:fZ.byteLength,type:sZ,timescaleUnitsToNextSample:Bs(aZ,ZZ.timescale)}}processTimestamps(ZZ,fZ){if(0===ZZ.timestampProcessingQueue.length)return;if("audio"===ZZ.type&&ZZ.info.requiresPcmTransformation){UZ(!this.isFragmented),ZZ.startTimestampOffset??=ZZ.timestampProcessingQueue[0].timestamp;let fZ=0;for(let QZ=0;QZ<ZZ.timestampProcessingQueue.length;QZ++){const aZ=ZZ.timestampProcessingQueue[QZ];fZ+=Bs(aZ.duration,ZZ.timescale)}if(0===ZZ.timeToSampleTable.length)ZZ.timeToSampleTable.push({sampleCount:fZ,sampleDelta:1});else{FZ(ZZ.timeToSampleTable).sampleCount+=fZ}return void(ZZ.timestampProcessingQueue.length=0)}const QZ=ZZ.timestampProcessingQueue.map((ZZ=>ZZ.timestamp)).sort(((ZZ,fZ)=>ZZ-fZ));this.isFragmented?ZZ.startTimestampOffset??=Math.min(QZ[0],0):ZZ.startTimestampOffset??=QZ[0];for(let aZ=0;aZ<ZZ.timestampProcessingQueue.length;aZ++){const fZ=ZZ.timestampProcessingQueue[aZ];fZ.decodeTimestamp=QZ[aZ];const sZ=Bs(fZ.timestamp-fZ.decodeTimestamp,ZZ.timescale),GZ=Bs(fZ.duration,ZZ.timescale);if(null!==ZZ.lastTimescaleUnits){UZ(ZZ.lastSample);const QZ=Bs(fZ.decodeTimestamp,ZZ.timescale,!1),aZ=Math.round(QZ-ZZ.lastTimescaleUnits);if(UZ(aZ>=0),ZZ.lastTimescaleUnits+=aZ,ZZ.lastSample.timescaleUnitsToNextSample=aZ,!this.isFragmented){let fZ=FZ(ZZ.timeToSampleTable);if(UZ(fZ),1===fZ.sampleCount){fZ.sampleDelta=aZ;const QZ=ZZ.timeToSampleTable[ZZ.timeToSampleTable.length-2];QZ&&QZ.sampleDelta===aZ&&(QZ.sampleCount++,ZZ.timeToSampleTable.pop(),fZ=QZ)}else fZ.sampleDelta!==aZ&&(fZ.sampleCount--,ZZ.timeToSampleTable.push(fZ={sampleCount:1,sampleDelta:aZ}));fZ.sampleDelta===GZ?fZ.sampleCount++:ZZ.timeToSampleTable.push({sampleCount:1,sampleDelta:GZ});const QZ=FZ(ZZ.compositionTimeOffsetTable);UZ(QZ),QZ.sampleCompositionTimeOffset===sZ?QZ.sampleCount++:ZZ.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sZ})}}else ZZ.lastTimescaleUnits=Bs(fZ.decodeTimestamp,ZZ.timescale,!1),this.isFragmented||(ZZ.timeToSampleTable.push({sampleCount:1,sampleDelta:GZ}),ZZ.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:sZ}));ZZ.lastSample=fZ}if(ZZ.timestampProcessingQueue.length=0,UZ(ZZ.lastSample),UZ(null!==ZZ.lastTimescaleUnits),void 0!==fZ&&0===ZZ.lastSample.timescaleUnitsToNextSample){UZ("key"===fZ.type);const QZ=Bs(fZ.timestamp,ZZ.timescale,!1),aZ=Math.round(QZ-ZZ.lastTimescaleUnits);ZZ.lastSample.timescaleUnitsToNextSample=aZ}}async registerSample(ZZ,fZ){"key"===fZ.type&&this.processTimestamps(ZZ,fZ),ZZ.timestampProcessingQueue.push(fZ),this.isFragmented?(ZZ.sampleQueue.push(fZ),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ZZ,fZ):await this.addSampleToTrack(ZZ,fZ)}async addSampleToTrack(ZZ,fZ){if(!this.isFragmented&&(ZZ.samples.push(fZ),"reserve"===this.fastStart)){const fZ=ZZ.track.metadata.maximumPacketCount;if(UZ(void 0!==fZ),ZZ.samples.length>fZ)throw new Error(`Track #${ZZ.track.id} has already reached the maximum packet count (${fZ}). Either add less packets or increase the maximum packet count.`)}let QZ=!1;if(ZZ.currentChunk){ZZ.currentChunk.startTimestamp=Math.min(ZZ.currentChunk.startTimestamp,fZ.timestamp);const aZ=fZ.timestamp-ZZ.currentChunk.startTimestamp;if(this.isFragmented){const sZ=this.trackDatas.every((QZ=>{if(ZZ===QZ)return"key"===fZ.type;const aZ=QZ.sampleQueue[0];return aZ?"key"===aZ.type:QZ.closed}));aZ>=this.minimumFragmentDuration&&sZ&&fZ.timestamp>this.maxWrittenTimestamp&&(QZ=!0,await this.finalizeFragment())}else QZ=aZ>=.5}else QZ=!0;QZ&&(ZZ.currentChunk&&await this.finalizeCurrentChunk(ZZ),ZZ.currentChunk={startTimestamp:fZ.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),UZ(ZZ.currentChunk),ZZ.currentChunk.samples.push(fZ),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,fZ.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,fZ.timestamp+fZ.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,fZ.timestamp))}async finalizeCurrentChunk(ZZ){if(UZ(!this.isFragmented),UZ(this.writer),!ZZ.currentChunk)return;ZZ.finalizedChunks.push(ZZ.currentChunk),this.finalizedChunks.push(ZZ.currentChunk);let fZ=ZZ.currentChunk.samples.length;if("audio"===ZZ.type&&ZZ.info.requiresPcmTransformation&&(fZ=ZZ.currentChunk.samples.reduce(((fZ,QZ)=>fZ+Bs(QZ.duration,ZZ.timescale)),0)),0!==ZZ.compactlyCodedChunkTable.length&&FZ(ZZ.compactlyCodedChunkTable).samplesPerChunk===fZ||ZZ.compactlyCodedChunkTable.push({firstChunk:ZZ.finalizedChunks.length,samplesPerChunk:fZ}),"in-memory"!==this.fastStart){ZZ.currentChunk.offset=this.writer.getPos();for(const fZ of ZZ.currentChunk.samples)UZ(fZ.data),this.writer.write(fZ.data),fZ.data=null;await this.writer.flush()}else ZZ.currentChunk.offset=0}async interleaveSamples(){let ZZ=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(UZ(this.isFragmented),ZZ||this.allTracksAreKnown())ZZ:for(;;){let fZ=null,QZ=1/0;for(const sZ of this.trackDatas){if(!ZZ&&0===sZ.sampleQueue.length&&!sZ.closed)break ZZ;sZ.sampleQueue.length>0&&sZ.sampleQueue[0].timestamp<QZ&&(fZ=sZ,QZ=sZ.sampleQueue[0].timestamp)}if(!fZ)break;const aZ=fZ.sampleQueue.shift();await this.addSampleToTrack(fZ,aZ)}}async finalizeFragment(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(UZ(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ZZ=this.initBoxWriter??this.boxWriter;UZ(ZZ),this.formatOptions.onMoov&&ZZ.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const fZ=oa(this);if(ZZ.writeBox(fZ),this.formatOptions.onMoov){const{data:fZ,start:QZ}=ZZ.writer.stopTrackingWrites();this.formatOptions.onMoov(fZ,QZ)}if(this.isCmaf){UZ(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new wQ(this.writer);const ZZ=this.boxWriter.measureBox(qa()),fZ=this.boxWriter.measureBox(za(this,0));this.segmentHeaderSize=ZZ+fZ,this.writer.seek(this.segmentHeaderSize)}}UZ(this.writer),UZ(this.boxWriter);const fZ=this.trackDatas.filter((ZZ=>ZZ.currentChunk));if(0===fZ.length)return void(ZZ&&await this.writer.flush());const QZ=this.nextFragmentNumber++,aZ=gs(QZ,fZ),sZ=this.writer.getPos(),GZ=sZ+this.boxWriter.measureBox(aZ);let pZ=GZ+8,yZ=1/0;for(let CZ=0;CZ<fZ.length;CZ++){const ZZ=fZ[CZ];UZ(ZZ.currentChunk),UZ(null!==ZZ.startTimestampOffset),ZZ.currentChunk.offset=pZ,ZZ.currentChunk.moofOffset=sZ,ZZ.currentChunk.trafIndex=CZ,ZZ.currentChunk.startTimestamp-=ZZ.startTimestampOffset;for(const fZ of ZZ.currentChunk.samples)pZ+=fZ.size,fZ.timestamp-=ZZ.startTimestampOffset,fZ.decodeTimestamp-=ZZ.startTimestampOffset;yZ=Math.min(yZ,ZZ.currentChunk.startTimestamp)}const rZ=pZ-GZ,NZ=rZ>=2**32;if(NZ)for(const CZ of fZ)CZ.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const gZ=gs(QZ,fZ);if(this.boxWriter.writeBox(gZ),this.formatOptions.onMoof){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ZZ,fZ,yZ)}UZ(this.writer.getPos()===GZ),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const IZ=ha(NZ);IZ.size=rZ,this.boxWriter.writeBox(IZ),this.writer.seek(GZ+(NZ?16:8));for(const CZ of fZ)for(const ZZ of CZ.currentChunk.samples)this.writer.write(ZZ.data),ZZ.data=null;if(this.formatOptions.onMdat){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ZZ,fZ)}for(const CZ of fZ)CZ.finalizedChunks.push(CZ.currentChunk),this.finalizedChunks.push(CZ.currentChunk),CZ.currentChunk=null;ZZ&&await this.writer.flush()}async registerSampleFastStartReserve(ZZ,fZ){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ZZ,fZ)):ZZ.sampleQueue.push(fZ)}async createFastStartReserveMdat(){UZ(this.writer),UZ(this.boxWriter),this.ensureOneEnabledTrack();const ZZ=oa(this),fZ=this.boxWriter.measureBox(ZZ)+this.computeSampleTableSizeUpperBound()+4096;UZ(null!==this.ftypSize),this.writer.seek(this.ftypSize+fZ),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=ha(!0),this.boxWriter.writeBox(this.mdat);for(const QZ of this.trackDatas){for(const ZZ of QZ.sampleQueue)await this.addSampleToTrack(QZ,ZZ);QZ.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){UZ("reserve"===this.fastStart);let ZZ=0;for(const fZ of this.trackDatas){const QZ=fZ.track.metadata.maximumPacketCount;UZ(void 0!==QZ),ZZ+=8*Math.ceil(2/3*QZ),ZZ+=4*QZ,ZZ+=8*Math.ceil(2/3*QZ),ZZ+=12*Math.ceil(2/3*QZ),ZZ+=4*QZ,ZZ+=8*QZ}return ZZ}async onTrackClose(ZZ){const fZ=await this.mutex.acquire(),QZ=this.trackDatas.find((fZ=>fZ.track===ZZ));QZ&&(QZ.closed=!0,"subtitle"===QZ.type&&"webvtt"===ZZ.source._codec&&await this.processWebVTTCues(QZ,1/0),this.processTimestamps(QZ)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),fZ()}ensureOneEnabledTrack(){for(const ZZ of["video","audio","subtitle"]){const fZ=this.trackDatas.filter((fZ=>fZ.type===ZZ));if(0===fZ.length)continue;if(!fZ.some((ZZ=>!1!==ZZ.track.metadata.disposition?.default))){const ZZ=fZ[0];ZZ.track.metadata.disposition={...ZZ.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){UZ(this.isFragmented);const ZZ=await this.mutex.acquire();try{for(const ZZ of this.trackDatas)"subtitle"===ZZ.type&&"webvtt"===ZZ.track.source._codec&&await this.processWebVTTCues(ZZ,1/0),this.processTimestamps(ZZ);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ZZ()}}async finalize(){const ZZ=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const QZ of this.trackDatas)QZ.closed=!0,"subtitle"===QZ.type&&"webvtt"===QZ.track.source._codec&&await this.processWebVTTCues(QZ,1/0),this.processTimestamps(QZ);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const QZ of this.trackDatas){await this.finalizeCurrentChunk(QZ);const ZZ=ZG(QZ);if(ZZ>0){let fZ=0;for(const ZZ of QZ.samples)fZ+=ZZ.size;QZ.avgBitrate=Math.round(8*fZ/ZZ)}else QZ.avgBitrate=0;let fZ=0,aZ=0,sZ=0;for(let GZ=0;GZ<QZ.samples.length;GZ++){const ZZ=QZ.samples[GZ];for(aZ+=ZZ.size;ZZ.decodeTimestamp-QZ.samples[fZ].decodeTimestamp>=1;)aZ-=QZ.samples[fZ].size,fZ++;sZ=Math.max(sZ,aZ)}if(QZ.maxBitrate=8*sZ,null!==QZ.startTimestampOffset)for(let GZ=0;GZ<QZ.samples.length;GZ++){const ZZ=QZ.samples[GZ];ZZ.timestamp-=QZ.startTimestampOffset,ZZ.decodeTimestamp-=QZ.startTimestampOffset}}if(UZ(this.writer),UZ(this.boxWriter),"in-memory"===this.fastStart){let ZZ;this.mdat=ha(!1);for(let QZ=0;QZ<2;QZ++){const fZ=oa(this),QZ=this.boxWriter.measureBox(fZ);ZZ=this.boxWriter.measureBox(this.mdat);let aZ=this.writer.getPos()+QZ+ZZ;for(const sZ of this.finalizedChunks){sZ.offset=aZ;for(const{data:fZ}of sZ.samples)UZ(fZ),aZ+=fZ.byteLength,ZZ+=fZ.byteLength}if(aZ<2**32)break;ZZ>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const fZ=oa(this);if(this.boxWriter.writeBox(fZ),this.formatOptions.onMoov){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ZZ,fZ)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ZZ,this.boxWriter.writeBox(this.mdat);for(const QZ of this.finalizedChunks)for(const ZZ of QZ.samples)UZ(ZZ.data),this.writer.write(ZZ.data),ZZ.data=null;if(this.formatOptions.onMdat){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ZZ,fZ)}}else if(this.isFragmented)if(this.isCmaf){const ZZ=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(qa()),this.boxWriter.writeBox(za(this,ZZ))}else{const ZZ=this.writer.getPos(),QZ=(fZ=this.trackDatas,va("mfra",void 0,[...fZ.map(zs),hs()]));this.boxWriter.writeBox(QZ);const aZ=this.writer.getPos()-ZZ;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(aZ)}else{UZ(this.mdat);const ZZ=this.boxWriter.offsets.get(this.mdat);UZ(void 0!==ZZ);const fZ=this.writer.getPos()-ZZ;if(this.mdat.size=fZ,this.mdat.largeSize=fZ>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ZZ,fZ)}const QZ=oa(this);if("reserve"===this.fastStart){UZ(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(QZ);const ZZ=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ZZ})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(QZ);if(this.formatOptions.onMoov){const{data:ZZ,start:fZ}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ZZ,fZ)}}var fZ;ZZ()}}var QG;!function(ZZ){ZZ[ZZ.EBML=440786851]="EBML",ZZ[ZZ.EBMLVersion=17030]="EBMLVersion",ZZ[ZZ.EBMLReadVersion=17143]="EBMLReadVersion",ZZ[ZZ.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ZZ[ZZ.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ZZ[ZZ.DocType=17026]="DocType",ZZ[ZZ.DocTypeVersion=17031]="DocTypeVersion",ZZ[ZZ.DocTypeReadVersion=17029]="DocTypeReadVersion",ZZ[ZZ.Void=236]="Void",ZZ[ZZ.Segment=408125543]="Segment",ZZ[ZZ.SeekHead=290298740]="SeekHead",ZZ[ZZ.Seek=19899]="Seek",ZZ[ZZ.SeekID=21419]="SeekID",ZZ[ZZ.SeekPosition=21420]="SeekPosition",ZZ[ZZ.Duration=17545]="Duration",ZZ[ZZ.Info=357149030]="Info",ZZ[ZZ.TimestampScale=2807729]="TimestampScale",ZZ[ZZ.MuxingApp=19840]="MuxingApp",ZZ[ZZ.WritingApp=22337]="WritingApp",ZZ[ZZ.Tracks=374648427]="Tracks",ZZ[ZZ.TrackEntry=174]="TrackEntry",ZZ[ZZ.TrackNumber=215]="TrackNumber",ZZ[ZZ.TrackUID=29637]="TrackUID",ZZ[ZZ.TrackType=131]="TrackType",ZZ[ZZ.FlagEnabled=185]="FlagEnabled",ZZ[ZZ.FlagDefault=136]="FlagDefault",ZZ[ZZ.FlagForced=21930]="FlagForced",ZZ[ZZ.FlagOriginal=21934]="FlagOriginal",ZZ[ZZ.FlagHearingImpaired=21931]="FlagHearingImpaired",ZZ[ZZ.FlagVisualImpaired=21932]="FlagVisualImpaired",ZZ[ZZ.FlagCommentary=21935]="FlagCommentary",ZZ[ZZ.FlagLacing=156]="FlagLacing",ZZ[ZZ.Name=21358]="Name",ZZ[ZZ.Language=2274716]="Language",ZZ[ZZ.LanguageBCP47=2274717]="LanguageBCP47",ZZ[ZZ.CodecID=134]="CodecID",ZZ[ZZ.CodecPrivate=25506]="CodecPrivate",ZZ[ZZ.CodecDelay=22186]="CodecDelay",ZZ[ZZ.SeekPreRoll=22203]="SeekPreRoll",ZZ[ZZ.DefaultDuration=2352003]="DefaultDuration",ZZ[ZZ.Video=224]="Video",ZZ[ZZ.PixelWidth=176]="PixelWidth",ZZ[ZZ.PixelHeight=186]="PixelHeight",ZZ[ZZ.DisplayWidth=21680]="DisplayWidth",ZZ[ZZ.DisplayHeight=21690]="DisplayHeight",ZZ[ZZ.DisplayUnit=21682]="DisplayUnit",ZZ[ZZ.AlphaMode=21440]="AlphaMode",ZZ[ZZ.Audio=225]="Audio",ZZ[ZZ.SamplingFrequency=181]="SamplingFrequency",ZZ[ZZ.Channels=159]="Channels",ZZ[ZZ.BitDepth=25188]="BitDepth",ZZ[ZZ.SimpleBlock=163]="SimpleBlock",ZZ[ZZ.BlockGroup=160]="BlockGroup",ZZ[ZZ.Block=161]="Block",ZZ[ZZ.BlockAdditions=30113]="BlockAdditions",ZZ[ZZ.BlockMore=166]="BlockMore",ZZ[ZZ.BlockAdditional=165]="BlockAdditional",ZZ[ZZ.BlockAddID=238]="BlockAddID",ZZ[ZZ.BlockDuration=155]="BlockDuration",ZZ[ZZ.ReferenceBlock=251]="ReferenceBlock",ZZ[ZZ.Cluster=524531317]="Cluster",ZZ[ZZ.Timestamp=231]="Timestamp",ZZ[ZZ.Cues=475249515]="Cues",ZZ[ZZ.CuePoint=187]="CuePoint",ZZ[ZZ.CueTime=179]="CueTime",ZZ[ZZ.CueTrackPositions=183]="CueTrackPositions",ZZ[ZZ.CueTrack=247]="CueTrack",ZZ[ZZ.CueClusterPosition=241]="CueClusterPosition",ZZ[ZZ.Colour=21936]="Colour",ZZ[ZZ.MatrixCoefficients=21937]="MatrixCoefficients",ZZ[ZZ.TransferCharacteristics=21946]="TransferCharacteristics",ZZ[ZZ.Primaries=21947]="Primaries",ZZ[ZZ.Range=21945]="Range",ZZ[ZZ.Projection=30320]="Projection",ZZ[ZZ.ProjectionType=30321]="ProjectionType",ZZ[ZZ.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ZZ[ZZ.ProjectionPosePitch=30324]="ProjectionPosePitch",ZZ[ZZ.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ZZ[ZZ.Attachments=423732329]="Attachments",ZZ[ZZ.AttachedFile=24999]="AttachedFile",ZZ[ZZ.FileDescription=18046]="FileDescription",ZZ[ZZ.FileName=18030]="FileName",ZZ[ZZ.FileMediaType=18016]="FileMediaType",ZZ[ZZ.FileData=18012]="FileData",ZZ[ZZ.FileUID=18094]="FileUID",ZZ[ZZ.Chapters=272869232]="Chapters",ZZ[ZZ.Tags=307544935]="Tags",ZZ[ZZ.Tag=29555]="Tag",ZZ[ZZ.Targets=25536]="Targets",ZZ[ZZ.TargetTypeValue=26826]="TargetTypeValue",ZZ[ZZ.TargetType=25546]="TargetType",ZZ[ZZ.TagTrackUID=25541]="TagTrackUID",ZZ[ZZ.TagEditionUID=25545]="TagEditionUID",ZZ[ZZ.TagChapterUID=25540]="TagChapterUID",ZZ[ZZ.TagAttachmentUID=25542]="TagAttachmentUID",ZZ[ZZ.SimpleTag=26568]="SimpleTag",ZZ[ZZ.TagName=17827]="TagName",ZZ[ZZ.TagLanguage=17530]="TagLanguage",ZZ[ZZ.TagString=17543]="TagString",ZZ[ZZ.TagBinary=17541]="TagBinary",ZZ[ZZ.ContentEncodings=28032]="ContentEncodings",ZZ[ZZ.ContentEncoding=25152]="ContentEncoding",ZZ[ZZ.ContentEncodingOrder=20529]="ContentEncodingOrder",ZZ[ZZ.ContentEncodingScope=20530]="ContentEncodingScope",ZZ[ZZ.ContentCompression=20532]="ContentCompression",ZZ[ZZ.ContentCompAlgo=16980]="ContentCompAlgo",ZZ[ZZ.ContentCompSettings=16981]="ContentCompSettings",ZZ[ZZ.ContentEncryption=20533]="ContentEncryption"}(QG||(QG={}));QG.EBML,QG.Segment,QG.SeekHead,QG.Info,QG.Cluster,QG.Tracks,QG.Cues,QG.Attachments,QG.Chapters,QG.Tags;const aG=new Uint32Array(256);for(let FG=0;FG<256;FG++){let ZZ=FG<<24;for(let fZ=0;fZ<8;fZ++)ZZ=2147483648&ZZ?ZZ<<1^79764919:ZZ<<1;aG[FG]=ZZ>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const sG=new Uint32Array(256);for(let FG=0;FG<256;FG++){let ZZ=FG<<24;for(let fZ=0;fZ<8;fZ++)ZZ=2147483648&ZZ?ZZ<<1^79764919:ZZ<<1;sG[FG]=ZZ>>>0&4294967295}const GG=ZZ=>{let fZ=4294967295;for(let QZ=0;QZ<ZZ.length;QZ++){const aZ=ZZ[QZ];fZ=(fZ<<8^sG[fZ>>>24^aZ])>>>0}return fZ},pG=new Uint8Array(16);{const ZZ=xZ(pG);pG[0]=0,ZZ.setUint16(1,45069,!1),ZZ.setUint16(3,1,!1),pG[5]=193,pG[6]=0,pG[7]=0,ZZ.setUint16(8,1,!1),ZZ.setUint16(10,61440,!1),ZZ.setUint32(12,GG(pG.subarray(0,12)),!1)}const yG=new Uint8Array(0);class rG{constructor(ZZ,fZ,QZ,aZ){let sZ=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,GZ=arguments.length>5?arguments[5]:void 0,pZ=arguments.length>6?arguments[6]:void 0;if(this.data=ZZ,this.type=fZ,this.timestamp=QZ,this.duration=aZ,this.sequenceNumber=sZ,ZZ===yG&&void 0===GZ)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===GZ&&(GZ=ZZ.byteLength),!(ZZ instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==fZ&&"delta"!==fZ)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(QZ))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(aZ)||aZ<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(sZ))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(GZ)||GZ<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==pZ&&("object"!==typeof pZ||!pZ))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==pZ?.alpha&&!(pZ.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==pZ?.alphaByteLength&&(!Number.isInteger(pZ.alphaByteLength)||pZ.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=GZ,this.sideData=pZ??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===yG}get microsecondTimestamp(){return Math.trunc(If*this.timestamp)}get microsecondDuration(){return Math.trunc(If*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ZZ,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ZZ,fZ){if(!(ZZ instanceof EncodedVideoChunk||ZZ instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const QZ=new Uint8Array(ZZ.byteLength);return ZZ.copyTo(QZ),new rG(QZ,ZZ.type,ZZ.timestamp/1e6,(ZZ.duration??0)/1e6,void 0,void 0,fZ)}clone(ZZ){if(void 0!==ZZ&&("object"!==typeof ZZ||null===ZZ))throw new TypeError("options, when provided, must be an object.");if(void 0!==ZZ?.data&&!(ZZ.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ZZ?.type&&"key"!==ZZ.type&&"delta"!==ZZ.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ZZ?.timestamp&&!Number.isFinite(ZZ.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ZZ?.duration&&!Number.isFinite(ZZ.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ZZ?.sequenceNumber&&!Number.isFinite(ZZ.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ZZ?.sideData&&("object"!==typeof ZZ.sideData||null===ZZ.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new rG(ZZ?.data??this.data,ZZ?.type??this.type,ZZ?.timestamp??this.timestamp,ZZ?.duration??this.duration,ZZ?.sequenceNumber??this.sequenceNumber,this.byteLength,ZZ?.sideData??this.sideData)}}var NG;!function(ZZ){ZZ[ZZ.PCM=1]="PCM",ZZ[ZZ.IEEE_FLOAT=3]="IEEE_FLOAT",ZZ[ZZ.ALAW=6]="ALAW",ZZ[ZZ.MULAW=7]="MULAW",ZZ[ZZ.EXTENSIBLE=65534]="EXTENSIBLE"}(NG||(NG={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let gG=-1/0,IG=-1/0,CG=null;"undefined"!==typeof FinalizationRegistry&&(CG=new FinalizationRegistry((ZZ=>{const fZ=performance.now();"video"===ZZ.type?(fZ-gG>=1e3&&(df._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),gG=fZ),"undefined"!==typeof VideoFrame&&ZZ.data instanceof VideoFrame&&ZZ.data.close()):(fZ-IG>=1e3&&(df._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),IG=fZ),"undefined"!==typeof AudioData&&ZZ.data instanceof AudioData&&ZZ.data.close())})));const KG=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(KG);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class vG{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ZZ){}close(){if(this._closingPromise)return;const ZZ=this._connectedTrack;if(!ZZ)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ZZ.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ZZ.output.state&&"finalized"!==ZZ.output.state&&ZZ.output._muxer.onTrackClose(ZZ)})()}async _flushOrWaitForOngoingClose(ZZ){return this._closingPromise??=(async()=>{await this._flushAndClose(ZZ),this._closed=!0})()}}class uG extends vG{constructor(ZZ){if(super(),!oQ.includes(ZZ))throw new TypeError(`Invalid video codec \'${ZZ}\'. Must be one of: ${oQ.join(", ")}.`);this._codec=ZZ}}const qG=(ZZ,fZ)=>{if(ZZ.metadata.hasOnlyKeyPackets&&"key"!==fZ.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class zG extends uG{constructor(ZZ){super(ZZ)}add(ZZ,fZ){if(!(ZZ instanceof rG))throw new TypeError("packet must be an EncodedPacket.");if(ZZ.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==fZ&&(!fZ||"object"!==typeof fZ))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),qG(this._connectedTrack,ZZ),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ZZ,fZ)}}class hG extends vG{constructor(ZZ){if(super(),!cQ.includes(ZZ))throw new TypeError(`Invalid audio codec \'${ZZ}\'. Must be one of: ${cQ.join(", ")}.`);this._codec=ZZ}}class oG extends vG{constructor(ZZ){if(super(),!bQ.includes(ZZ))throw new TypeError(`Invalid subtitle codec \'${ZZ}\'. Must be one of: ${bQ.join(", ")}.`);this._codec=ZZ}}class nG{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ZZ=>oQ.includes(ZZ)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ZZ=>cQ.includes(ZZ)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ZZ=>bQ.includes(ZZ)))}_codecUnsupportedHint(ZZ){return""}_isFragmentedIsobmff(){return!1}}class JG extends nG{constructor(){let ZZ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ZZ||"object"!==typeof ZZ)throw new TypeError("options must be an object.");if(void 0!==ZZ.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ZZ.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ZZ.minimumFragmentDuration&&(!uf(ZZ.minimumFragmentDuration)||ZZ.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ZZ.onFtyp&&"function"!==typeof ZZ.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ZZ.onMoov&&"function"!==typeof ZZ.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ZZ.onMdat&&"function"!==typeof ZZ.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ZZ.onMoof&&"function"!==typeof ZZ.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ZZ.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ZZ.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ZZ}getSupportedTrackCounts(){const ZZ=2**32-1;return{video:{min:0,max:ZZ},audio:{min:0,max:ZZ},subtitle:{min:0,max:ZZ},total:{min:0,max:ZZ}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ZZ){return new fG(ZZ,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class cG extends JG{constructor(ZZ){super(ZZ)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oQ,...JQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...bQ]}_codecUnsupportedHint(ZZ){return(new AG).getSupportedCodecs().includes(ZZ)?" Switching to MOV will grant support for this codec.":""}}class bG extends JG{constructor(ZZ){super(ZZ)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oQ,...JQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...bQ]}}class AG extends JG{constructor(ZZ){super(ZZ)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...oQ,...cQ]}_codecUnsupportedHint(ZZ){return(new cG).getSupportedCodecs().includes(ZZ)?" Switching to MP4 will grant support for this codec.":""}}const WG=["video","audio","subtitle"];class SG{constructor(ZZ,fZ,QZ,aZ,sZ){this.id=ZZ,this.output=fZ,this.type=QZ,this.source=aZ,this.metadata=sZ}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ZZ){if(!(ZZ instanceof SG))throw new TypeError("other must be an OutputTrack.");if(this===ZZ)return!1;const fZ=zf(this.metadata.group),QZ=zf(ZZ.metadata.group);for(const aZ of fZ){if(this.type!==ZZ.type&&QZ.some((ZZ=>aZ===ZZ)))return!0;if(QZ.some((ZZ=>aZ._pairedGroups.has(ZZ))))return!0}return!1}}class LG extends SG{constructor(ZZ,fZ,QZ,aZ){super(ZZ,fZ,"video",QZ,aZ)}}class eG extends SG{constructor(ZZ,fZ,QZ,aZ){super(ZZ,fZ,"audio",QZ,aZ)}}class MG extends SG{constructor(ZZ,fZ,QZ,aZ){super(ZZ,fZ,"subtitle",QZ,aZ)}}class XG{constructor(){this._pairedGroups=new Set}pairWith(ZZ){if(!(ZZ instanceof XG))throw new TypeError("other must be an OutputTrackGroup.");if(this===ZZ)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ZZ),ZZ._pairedGroups.add(this)}}const dG=ZZ=>{if(!ZZ||"object"!==typeof ZZ)throw new TypeError("metadata must be an object.");if(void 0!==ZZ.languageCode&&(fZ=ZZ.languageCode,!gf.test(fZ)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var fZ;if(void 0!==ZZ.name&&"string"!==typeof ZZ.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ZZ.disposition&&(ZZ=>{if(!ZZ||"object"!==typeof ZZ)throw new TypeError("disposition must be an object.");if(void 0!==ZZ.default&&"boolean"!==typeof ZZ.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ZZ.primary&&"boolean"!==typeof ZZ.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ZZ.forced&&"boolean"!==typeof ZZ.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ZZ.original&&"boolean"!==typeof ZZ.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ZZ.commentary&&"boolean"!==typeof ZZ.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ZZ.hearingImpaired&&"boolean"!==typeof ZZ.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ZZ.visuallyImpaired&&"boolean"!==typeof ZZ.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ZZ.disposition),void 0!==ZZ.maximumPacketCount&&(!Number.isInteger(ZZ.maximumPacketCount)||ZZ.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ZZ.bitrate&&(!Number.isFinite(ZZ.bitrate)||ZZ.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ZZ.averageBitrate&&(!Number.isFinite(ZZ.averageBitrate)||ZZ.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ZZ.group&&!(ZZ.group instanceof XG)&&(!Array.isArray(ZZ.group)||ZZ.group.some((ZZ=>!(ZZ instanceof XG)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class EG extends hf{get target(){const ZZ="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ZZ);const fZ=this._getRootTarget();if(Kf(fZ))throw new TypeError(ZZ);return fZ}constructor(ZZ){if(super(),this.state="pending",this.defaultTrackGroup=new XG,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new sf,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ZZ||"object"!==typeof ZZ)throw new TypeError("options must be an object.");if(!(ZZ.format instanceof nG))throw new TypeError("options.format must be an OutputFormat.");if(!(ZZ.target instanceof Ds||ZZ.target instanceof ms))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ZZ.target instanceof Ds&&this._rememberTarget(ZZ.target),void 0!==ZZ.initTarget&&!(ZZ.initTarget instanceof Ds)&&"function"!==typeof ZZ.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ZZ.onFinalize&&"function"!==typeof ZZ.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ZZ.format,this._target=ZZ.target,this._onFinalize=ZZ.onFinalize??null,this._initTarget=ZZ.initTarget??null,this._initTarget instanceof Ds&&this._rememberTarget(this._initTarget),this._muxer=ZZ.format._createMuxer(this)}_getTargetValidated(ZZ){UZ(this._target instanceof ms);const fZ=this._target.getTarget(ZZ),QZ=ZZ=>{if(!(ZZ instanceof Ds))throw new TypeError("getTarget must return a Target.");return ZZ};return Kf(fZ)?fZ.then(QZ):QZ(fZ)}async _getTarget(ZZ){UZ(this._target instanceof ms);const fZ=await this._getTargetValidated(ZZ);return this._emit("target",{target:fZ,request:ZZ,isRoot:ZZ.isRoot}),"canceled"===this.state?await fZ._close():this._rememberTarget(fZ),fZ}_rememberTarget(ZZ){this._unfinalizedTargets.add(ZZ),ZZ.on("finalized",(()=>this._unfinalizedTargets.delete(ZZ)),{once:!0})}async _getInitTarget(){if(UZ(null!==this._initTarget),this._initTarget instanceof Ds)return this._initTarget;const ZZ=await this._initTarget();return"canceled"===this.state?await ZZ._close():this._rememberTarget(ZZ),ZZ}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof Ds)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const ZZ={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},fZ=this._getTargetValidated(ZZ),QZ=fZ=>("canceled"===this.state?fZ._close():this._rememberTarget(fZ),this._emit("target",{target:fZ,request:ZZ,isRoot:!0}),this._rootTarget=fZ,fZ);return Kf(fZ)?this._rootTargetPromise=fZ.then(QZ):QZ(fZ)}_getRootWriter(ZZ){return this._rootWriterPromise??=(async()=>{const fZ=await this._getRootTarget(),QZ=new Vs(fZ,"boolean"===typeof ZZ?ZZ:ZZ(fZ));return QZ.start(),QZ})()}addVideoTrack(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ZZ instanceof uG))throw new TypeError("source must be a VideoSource.");if(dG(fZ),void 0!==fZ.rotation&&![0,90,180,270].includes(fZ.rotation))throw new TypeError(`Invalid video rotation: ${fZ.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==fZ.flip&&"boolean"!==typeof fZ.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==fZ.transformationMatrix&&(!Array.isArray(fZ.transformationMatrix)||9!==fZ.transformationMatrix.length||!fZ.transformationMatrix.every((ZZ=>Number.isFinite(ZZ)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==fZ.frameRate&&(!Number.isFinite(fZ.frameRate)||fZ.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${fZ.frameRate}. Must be a positive number.`);if(void 0!==fZ.hasOnlyKeyPackets&&"boolean"!==typeof fZ.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==fZ.canBeTransparent&&"boolean"!==typeof fZ.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==fZ.decoderConfig&&PQ({decoderConfig:fZ.decoderConfig},ZZ._codec),void 0!==fZ.primingPacket){if(!(fZ.primingPacket instanceof rG))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===fZ.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const QZ={...fZ};return QZ.group??=this.defaultTrackGroup,this._addTrack(new LG(this.tracks.length+1,this,ZZ,QZ))}addAudioTrack(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ZZ instanceof hG))throw new TypeError("source must be an AudioSource.");if(dG(fZ),void 0!==fZ.decoderConfig&&kQ({decoderConfig:fZ.decoderConfig},ZZ._codec),void 0!==fZ.primingPacket){if(!(fZ.primingPacket instanceof rG))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===fZ.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const QZ={...fZ};return QZ.group??=this.defaultTrackGroup,this._addTrack(new eG(this.tracks.length+1,this,ZZ,QZ))}addSubtitleTrack(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ZZ instanceof oG))throw new TypeError("source must be a SubtitleSource.");dG(fZ);const QZ={...fZ};return QZ.group??=this.defaultTrackGroup,this._addTrack(new MG(this.tracks.length+1,this,ZZ,QZ))}setMetadataTags(ZZ){if((ZZ=>{if(!ZZ||"object"!==typeof ZZ)throw new TypeError("tags must be an object.");if(void 0!==ZZ.title&&"string"!==typeof ZZ.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ZZ.description&&"string"!==typeof ZZ.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ZZ.artist&&"string"!==typeof ZZ.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ZZ.album&&"string"!==typeof ZZ.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ZZ.albumArtist&&"string"!==typeof ZZ.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ZZ.trackNumber&&(!Number.isInteger(ZZ.trackNumber)||ZZ.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ZZ.tracksTotal&&(!Number.isInteger(ZZ.tracksTotal)||ZZ.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ZZ.discNumber&&(!Number.isInteger(ZZ.discNumber)||ZZ.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ZZ.discsTotal&&(!Number.isInteger(ZZ.discsTotal)||ZZ.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ZZ.genre&&"string"!==typeof ZZ.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ZZ.date&&(!(ZZ.date instanceof Date)||Number.isNaN(ZZ.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ZZ.beatsPerMinute&&(!Number.isInteger(ZZ.beatsPerMinute)||ZZ.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ZZ.lyrics&&"string"!==typeof ZZ.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ZZ.images){if(!Array.isArray(ZZ.images))throw new TypeError("tags.images, when provided, must be an array.");for(const fZ of ZZ.images){if(!fZ||"object"!==typeof fZ)throw new TypeError("Each image in tags.images must be an object.");if(!(fZ.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof fZ.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(fZ.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ZZ.comment&&"string"!==typeof ZZ.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ZZ.raw){if(!ZZ.raw||"object"!==typeof ZZ.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const fZ of Object.values(ZZ.raw))if(null!==fZ&&"string"!==typeof fZ&&(!Array.isArray(fZ)||!fZ.every((ZZ=>"string"===typeof ZZ)))&&!(fZ instanceof Uint8Array)&&!(fZ instanceof nf)&&!(fZ instanceof Jf)&&!of(fZ))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ZZ),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ZZ}_addTrack(ZZ){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ZZ.source._connectedTrack)throw new Error("Source is already used for a track.");const fZ=this.format.getSupportedTrackCounts(),QZ=this.tracks.reduce(((fZ,QZ)=>fZ+(QZ.type===ZZ.type?1:0)),0),aZ=fZ[ZZ.type].max;if(QZ===aZ)throw new Error(0===aZ?`${this.format._name} does not support ${ZZ.type} tracks.`:`${this.format._name} does not support more than ${aZ} ${ZZ.type} track`+(1===aZ?"":"s")+".");const sZ=fZ.total.max;if(this.tracks.length===sZ)throw new Error(`${this.format._name} does not support more than ${sZ} tracks`+(1===sZ?"":"s")+" in total.");if(ZZ.isVideoTrack()){const fZ=this.format.getSupportedVideoCodecs();if(0===fZ.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ZZ.source._codec));if(!fZ.includes(ZZ.source._codec))throw new Error(`Codec \'${ZZ.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${fZ.map((ZZ=>`\'${ZZ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ZZ.source._codec))}else if(ZZ.isAudioTrack()){const fZ=this.format.getSupportedAudioCodecs();if(0===fZ.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ZZ.source._codec));if(!fZ.includes(ZZ.source._codec))throw new Error(`Codec \'${ZZ.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${fZ.map((ZZ=>`\'${ZZ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ZZ.source._codec))}else if(ZZ.isSubtitleTrack()){const fZ=this.format.getSupportedSubtitleCodecs();if(0===fZ.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ZZ.source._codec));if(!fZ.includes(ZZ.source._codec))throw new Error(`Codec \'${ZZ.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${fZ.map((ZZ=>`\'${ZZ}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ZZ.source._codec))}return this.tracks.push(ZZ),ZZ.source._connectedTrack=ZZ,ZZ}hasEnoughTracks(){const ZZ=this.format.getSupportedTrackCounts();for(const QZ of WG){if(this.tracks.reduce(((ZZ,fZ)=>ZZ+(fZ.type===QZ?1:0)),0)<ZZ[QZ].min)return!1}const fZ=ZZ.total.min;return!(this.tracks.length<fZ)}async start(){const ZZ=this.format.getSupportedTrackCounts();for(const QZ of WG){const fZ=this.tracks.reduce(((ZZ,fZ)=>ZZ+(fZ.type===QZ?1:0)),0),aZ=ZZ[QZ].min;if(fZ<aZ)throw new Error(aZ===ZZ[QZ].max?`${this.format._name} requires exactly ${aZ} ${QZ} track${1===aZ?"":"s"}.`:`${this.format._name} requires at least ${aZ} ${QZ} track${1===aZ?"":"s"}.`)}const fZ=ZZ.total.min;if(this.tracks.length<fZ)throw new Error(fZ===ZZ.total.max?`${this.format._name} requires exactly ${fZ} track`+(1===fZ?"":"s")+".":`${this.format._name} requires at least ${fZ} track`+(1===fZ?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(df._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ZZ=this._mutex.acquire();try{await this._muxer.start();const ZZ=this.tracks.map((ZZ=>ZZ.source._start()));await Promise.all(ZZ)}finally{(await ZZ)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ZZ=await this._mutex.acquire();try{const ZZ=this.tracks.map((ZZ=>ZZ.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ZZ),await Promise.all([...this._unfinalizedTargets].map((ZZ=>ZZ._close()))),this._unfinalizedTargets.clear()}finally{ZZ()}})():void("finalized"===this.state&&df._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(df._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ZZ=await this._mutex.acquire();try{const ZZ=this.tracks.map((ZZ=>ZZ.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ZZ),await this._muxer.finalize(),this._rootWriterPromise){const ZZ=await this._rootWriterPromise;ZZ.finalized||(await ZZ.flush(),await ZZ.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(fZ){throw this.state="canceled",fZ}finally{await Promise.all([...this._unfinalizedTargets].map((ZZ=>ZZ._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ZZ()}})()}}class tG{constructor(ZZ,fZ,QZ,aZ,sZ){this.frameDurationS=QZ,this.onFragment=sZ,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=fZ,this.lastTimestampUs=fZ;const GZ=ZZ=>{this.boxes.push(ZZ)};this.output=new EG({format:new cG({fastStart:"fragmented",minimumFragmentDuration:aZ,onFtyp:GZ,onMoov:GZ,onMoof:GZ,onMdat:ZZ=>{GZ(ZZ),this.fragmentDone()}}),target:new Ts}),this.source=new zG(ZZ),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ZZ,fZ){const QZ=new Uint8Array(ZZ.byteLength);ZZ.copyTo(QZ),this.addData(QZ,ZZ.type,ZZ.timestamp,fZ)}addData(ZZ,fZ,QZ,aZ){const sZ=new rG(ZZ,fZ,(QZ-this.firstTimestampUs)/1e6,this.frameDurationS),GZ=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,QZ),this.pending=this.pending.then((()=>(this.addingTimestampUs=QZ,this.source.add(sZ,GZ?{decoderConfig:aZ}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ZZ;const fZ=iG(this.boxes);this.boxes=[],this.onFragment({bytes:fZ,endUs:null!==(ZZ=this.addingTimestampUs)&&void 0!==ZZ?ZZ:this.lastTimestampUs+1e6*this.frameDurationS})}}function iG(ZZ){const fZ=new Uint8Array(ZZ.reduce(((ZZ,fZ)=>ZZ+fZ.byteLength),0));let QZ=0;for(const aZ of ZZ)fZ.set(aZ,QZ),QZ+=aZ.byteLength;return fZ}class HG{constructor(ZZ,fZ,QZ,aZ){this.plan=ZZ,this.emit=QZ,this.onSlotsLow=aZ,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=fZ}get partCount(){return this.nextIndex}addFragment(ZZ){let{bytes:fZ,endUs:QZ}=ZZ;this.pendingBytes>0&&this.pendingBytes+fZ.byteLength>this.plan.maxBytes&&this.emitPending();let aZ=0;for(;fZ.byteLength-aZ>this.plan.maxBytes-this.pendingBytes;){const ZZ=this.plan.maxBytes-this.pendingBytes;this.hold(fZ.subarray(aZ,aZ+ZZ)),aZ+=ZZ,this.emitPending()}this.hold(fZ.subarray(aZ)),this.completeUntilUs=QZ,QZ-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ZZ){this.pending.push(ZZ),this.pendingBytes+=ZZ.byteLength}emitPending(){var ZZ;const fZ=iG(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ZZ=this.completeUntilUs)&&void 0!==ZZ?ZZ:this.partStartUs,this.emit({index:this.nextIndex++,bytes:fZ,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class PG{constructor(ZZ,fZ,QZ,aZ){let sZ=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,pZ=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ZZ,this.partPlan=fZ,this.post=QZ,this.onSegmentEncoded=aZ,this.journal=sZ,this.onMuxFailed=pZ,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new GZ,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ZZ){this.clock.noteArrival(ZZ)}recordingMs(ZZ){return this.clock.recordingMs(ZZ)}requestCut(){this.cutRequested=!0}needsKeyFrame(ZZ){const fZ=null===this.segment?0:(ZZ-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||fZ>=this.segmentDurationMs))&&(this.pendingCutUs=ZZ);const QZ=this.keyFrameMissed||this.pendingCutUs===ZZ;return this.cutRequested=!1,this.keyFrameMissed=!1,QZ}onChunk(ZZ,fZ,QZ){if(null!==fZ&&void 0!==fZ&&fZ.decoderConfig&&(this.decoderConfig=fZ.decoderConfig),null!==this.pendingCutUs&&ZZ.timestamp>=this.pendingCutUs){if("key"!==ZZ.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ZZ.timestamp,QZ),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const aZ=this.segment;if(null===aZ.journalHeader)return aZ.mp4.add(ZZ,this.decoderConfig),ZZ.byteLength;const sZ=new Uint8Array(ZZ.byteLength);return ZZ.copyTo(sZ),aZ.mp4.addData(sZ,ZZ.type,ZZ.timestamp,this.decoderConfig),aZ.chunkTimestampsUs.push(ZZ.timestamp),aZ.unjournaled.push({recordingId:aZ.journalHeader.recordingId,segmentId:aZ.journalId,index:aZ.chunkCount++,timestampUs:ZZ.timestamp,key:"key"===ZZ.type,data:sZ}),performance.now()-aZ.lastJournalMs>=250&&this.journalChunks(aZ),ZZ.byteLength}openSegment(ZZ,fZ){const QZ=this.nextJournalId++,aZ=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:QZ,containerCodec:fZ.containerCodec,codec:fZ.codec,width:fZ.width,height:fZ.height,fps:fZ.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ZZ,epochOffsetMs:this.clock.epochOffsetMs}:null,sZ=[],GZ=new HG(this.partPlan,ZZ,(GZ=>{this.postPart(QZ,fZ,ZZ,GZ,null===aZ?null:sZ)}),(()=>{var ZZ;(null===(ZZ=this.segment)||void 0===ZZ?void 0:ZZ.journalId)===QZ&&this.requestCut()})),pZ=this.partPlan.keyframeIntervalMs/1e3*.9,yZ=new tG(fZ.containerCodec,ZZ,1/fZ.fps,pZ,(ZZ=>{GZ.addFragment(ZZ)}));return this.post({type:"videoSegmentOpened",journalId:QZ}),{mp4:yZ,parts:GZ,format:fZ,journalId:QZ,journalHeader:aZ,unjournaled:[],chunkTimestampsUs:sZ,chunkCount:0,lastJournalMs:performance.now()}}postPart(ZZ,fZ,QZ,aZ,sZ){const{width:GZ,height:pZ,codec:yZ,fps:rZ}=fZ,{startMs:NZ}=function(ZZ,fZ,QZ,aZ){const sZ=ZZ/1e3+QZ;return{startMs:sZ,endMs:sZ+fZ/1e3+1e3/aZ}}(QZ,0,this.clock.epochOffsetMs,rZ),{completeUntilUs:gZ}=aZ,IZ=null===gZ?NZ:this.recordingMs(gZ),CZ=aZ.bytes.buffer,KZ=null===sZ||null===gZ?null:function(ZZ,fZ){let QZ=0,aZ=ZZ.length;for(;QZ<aZ;){const sZ=QZ+aZ>>1;ZZ[sZ]<fZ?QZ=sZ+1:aZ=sZ}return QZ}(sZ,gZ);this.post({type:"videoPart",journalId:ZZ,index:aZ.index,bytes:CZ,meta:{startMs:NZ,endMs:IZ,width:GZ,height:pZ,codec:yZ},completeUntilUs:gZ,completeUntilIndex:KZ},[CZ])}journalChunks(ZZ){const fZ=ZZ.journalHeader;null!==this.journal&&null!==fZ&&0!==ZZ.unjournaled.length&&(fZ.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...fZ},ZZ.unjournaled),ZZ.unjournaled=[],ZZ.lastJournalMs=performance.now())}closeSegment(ZZ){const fZ=this.segment;this.segment=null,this.pendingCutUs=null,null!==fZ&&(ZZ&&this.onSegmentEncoded(),this.journalChunks(fZ),this.finishing=this.finishing.then((async()=>{let ZZ=null;try{await fZ.mp4.finish()}catch(QZ){ZZ=QZ}fZ.parts.finish(),this.post({type:"videoSegmentClosed",journalId:fZ.journalId,parts:fZ.parts.partCount}),null!==ZZ&&(console.error("Failed to finish a session replay video segment.",ZZ),this.onMuxFailed(ZZ instanceof Error?ZZ.message:String(ZZ)))})).catch((ZZ=>{console.error("Failed to close a session replay video segment.",ZZ)})))}whenFinished(){return this.finishing}}function UG(ZZ,fZ){return null!==ZZ&&fZ>=ZZ}class kG{constructor(ZZ,fZ,QZ,aZ,sZ){let GZ=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ZZ,this.cssSize=QZ,this.post=aZ,this.encoderPreference=sZ,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new PZ,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new SZ(function(ZZ){const fZ=AZ.map((fZ=>WZ(ZZ,fZ)));let QZ=fZ.length-1;for(;QZ>0&&fZ[QZ].maxFps===fZ[QZ-1].maxFps&&fZ[QZ].maxMacroblocks===fZ[QZ-1].maxMacroblocks;)QZ--;return QZ}(ZZ)),this.limiter=new dZ(ZZ.maxFps),this.captureFps=ZZ.maxFps,this.segmenter=new PG(ZZ.segmentDurationMs,fZ,aZ,(()=>{this.encoderFailures=0}),GZ,(ZZ=>{this.stopVideo(`Muxer failed: ${ZZ}`)})),this.still=new KZ(aZ),this.stats=this.emptyStats()}handleFrame(ZZ,fZ,QZ){const aZ=performance.now();try{this.stats.deliveredFrames++;const sZ=ZZ.timestamp/1e3;if(this.segmenter.noteFrameArrival(sZ),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(sZ))return void this.stats.droppedForFpsCap++;if(this.still.offer(ZZ,this.segmenter.recordingMs(ZZ.timestamp)),null===QZ)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(fZ),this.noteCaptureFps(QZ,aZ),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(UG(this.rebuildDueMs,aZ)||UG(this.fpsRebuildDueMs,aZ)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=UG(this.rebuildDueMs,aZ)?null:this.rebuildDueMs,this.fpsRebuildDueMs=UG(this.fpsRebuildDueMs,aZ)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ZZ)}finally{ZZ.close();const fZ=performance.now()-aZ;this.stats.workerBusyMs+=fZ,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,fZ),this.maybePostStats(aZ)}}resize(ZZ){0!==ZZ.width&&0!==ZZ.height&&(this.cssSize=ZZ,this.scheduleRebuildIfSizeChanged())}updateHealth(ZZ,fZ){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const QZ=this.quality.getLevelIndex(),aZ=this.levelLimits().maxMacroblocks,sZ=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ZZ,pingMs:fZ});if(this.backpressureDropsSinceHealth=0,sZ){const{maxFps:ZZ,maxMacroblocks:fZ}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ZZ,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ZZ),this.quality.getLevelIndex()<QZ?this.rebuildDueMs=performance.now()+2e3:(null===this.active||fZ!==aZ||ZZ<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ZZ){return this.hidden=ZZ,ZZ?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ZZ){this.suspended=!0;const fZ=this.operations.then(ZZ).catch((ZZ=>{console.error("Session replay encoder operation failed.",ZZ)})).finally((()=>{this.operations===fZ&&(this.suspended=!1)}));return this.operations=fZ,fZ}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ZZ;null===(ZZ=this.active)||void 0===ZZ||ZZ.encoder.close(),this.active=null}async drainAndCloseSegment(){const ZZ=this.active;null===ZZ||await async function(ZZ,fZ){let QZ;const aZ=new Promise((ZZ=>{QZ=setTimeout((()=>{ZZ(!1)}),fZ)}));try{return await Promise.race([ZZ.then((()=>!0)),aZ])}finally{clearTimeout(QZ)}}(ZZ.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ZZ,"flush timed out")}encode(ZZ,fZ){const QZ=this.segmenter.needsKeyFrame(fZ.timestamp)||fZ.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;QZ&&(this.lastKeyframeUs=fZ.timestamp);const aZ=this.scaleToEncoder(ZZ,fZ);try{ZZ.encoder.encode(aZ,{keyFrame:QZ})}catch(sZ){return void(sZ instanceof DOMException&&("InvalidStateError"===sZ.name||"EncodingError"===sZ.name)?this.failEncoder(ZZ,sZ.message):++this.refusedFrames>=30?this.failEncoder(ZZ,`refused 30 frames in a row: ${String(sZ)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",sZ))}finally{aZ!==fZ&&aZ.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ZZ,fZ){let QZ=fZ;if(!this.scalerFailed)try{QZ=this.scaler.scale(fZ,ZZ.size)}catch(aZ){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",aZ)}return QZ.displayWidth===ZZ.size.width&&QZ.displayHeight===ZZ.size.height||(ZZ.sentMismatchedFrame=!0),QZ}onEncoderOutput(ZZ,fZ,QZ){const aZ=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ZZ,fZ,{containerCodec:QZ.candidate.containerCodec,codec:QZ.candidate.config.codec,width:QZ.size.width,height:QZ.size.height,fps:QZ.fps}),this.stats.workerBusyMs+=performance.now()-aZ}noteBackingSize(ZZ){null!==this.backingSize&&LZ(this.backingSize,ZZ)||(this.backingSize=ZZ,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ZZ,fZ){this.captureFps=ZZ,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=fZ+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ZZ){return!LZ(ZZ.size,this.targetSize())||ZZ.maxMacroblocks!==this.levelLimits().maxMacroblocks||ZZ.fps!==this.encodeFps()}targetSize(){var ZZ;return function(ZZ,fZ,QZ){const aZ=fZ.width*fZ.height<ZZ.width*ZZ.height?fZ:ZZ;let sZ=eZ(Math.max(aZ.width,64)),GZ=eZ(Math.max(aZ.height,64));if(MZ({width:sZ,height:GZ})>QZ){const ZZ=sZ,fZ=GZ;for(sZ=eZ(sZ*Math.sqrt(16*QZ*16/(sZ*GZ))),GZ=eZ(sZ*fZ/ZZ);MZ({width:sZ,height:GZ})>QZ;)sZ-=2,GZ=eZ(sZ*fZ/ZZ)}return{width:sZ,height:GZ}}(this.cssSize,null!==(ZZ=this.backingSize)&&void 0!==ZZ?ZZ:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||LZ(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ZZ=performance.now(),fZ=this.encodeFps(),QZ=this.targetSize(),{maxMacroblocks:aZ}=this.levelLimits(),sZ=aZ/this.config.maxMacroblocks,GZ=function(ZZ){const fZ={width:ZZ.width,height:ZZ.height,bitrate:ZZ.bitrate,framerate:ZZ.maxFps},QZ=[],aZ=[ZZ.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],sZ=ZZ.preferQualityLatency?HZ:iZ;for(const GZ of aZ)for(const ZZ of EZ)for(const aZ of tZ)for(const pZ of sZ)QZ.push({config:{...fZ,codec:ZZ,hardwareAcceleration:GZ,bitrateMode:aZ,latencyMode:pZ,avc:{format:"avc"}},containerCodec:"avc"});return QZ.push({config:{...fZ,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),QZ}({...QZ,bitrate:Math.round(XZ(this.config,QZ,sZ)*fZ/this.config.maxFps),maxFps:fZ,...this.encoderPreference});let pZ=null,yZ=0;for(let IZ=this.firstViableCandidate;IZ<GZ.length&&null===pZ;IZ++){const ZZ=await VideoEncoder.isConfigSupported(GZ[IZ].config).catch((ZZ=>(console.warn("VideoEncoder.isConfigSupported threw.",GZ[IZ].config,ZZ),null)));null!==ZZ&&void 0!==ZZ&&ZZ.supported&&(pZ=GZ[IZ],yZ=IZ,this.firstViableCandidate=IZ)}if(null===pZ)return void this.markUnavailable(`No supported encoder config at ${QZ.width}x${QZ.height}`);const rZ=new VideoEncoder({output:(ZZ,fZ)=>{this.onEncoderOutput(ZZ,fZ,NZ)},error:ZZ=>{this.failEncoder(NZ,ZZ.message)}}),NZ={encoder:rZ,candidates:GZ,candidateIndex:yZ,candidate:pZ,size:QZ,fps:fZ,maxMacroblocks:aZ,sentMismatchedFrame:!1};this.active=NZ,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=UG(this.rebuildDueMs,ZZ)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{rZ.configure(pZ.config)}catch(gZ){return void this.failEncoder(NZ,gZ instanceof Error?gZ.message:String(gZ))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return WZ(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ZZ,fZ){console.error("Session replay encoder failed.",ZZ.candidate.config,fZ),this.active===ZZ&&(this.active=null,"closed"!==ZZ.encoder.state&&ZZ.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ZZ,fZ,QZ){var aZ;let sZ=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const GZ=null===(aZ=ZZ[fZ])||void 0===aZ?void 0:aZ.config.hardwareAcceleration;if(!("prefer-hardware"===GZ&&QZ||"no-preference"!==GZ&&sZ))return fZ+1;for(let pZ=fZ+1;pZ<ZZ.length;pZ++)if(ZZ[pZ].config.hardwareAcceleration!==GZ)return pZ;return ZZ.length}(ZZ.candidates,ZZ.candidateIndex,ZZ.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${fZ}`))}stopVideo(ZZ){if(this.unavailable)return;const fZ=this.active;this.active=null,null!==fZ&&"closed"!==fZ.encoder.state&&fZ.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ZZ)}markUnavailable(ZZ){console.warn(`Session replay video stopped: ${ZZ}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ZZ})}))}maybePostStats(ZZ){var fZ,QZ,aZ,sZ;const GZ=ZZ-this.statsWindowStartMs;if(GZ<5e3)return;const pZ=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:GZ,qualityLevel:this.quality.getLevelIndex(),codec:null!==(fZ=null===pZ||void 0===pZ?void 0:pZ.candidate.config.codec)&&void 0!==fZ?fZ:null,hardwareAcceleration:null!==(QZ=null===pZ||void 0===pZ?void 0:pZ.candidate.config.hardwareAcceleration)&&void 0!==QZ?QZ:null,encodeWidth:null!==(aZ=null===pZ||void 0===pZ?void 0:pZ.size.width)&&void 0!==aZ?aZ:0,encodeHeight:null!==(sZ=null===pZ||void 0===pZ?void 0:pZ.size.height)&&void 0!==sZ?sZ:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ZZ}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let VG=null,DG=null,YG=0;function OG(ZZ){let fZ=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ZZ,{transfer:fZ})}self.onmessage=ZZ=>{const fZ=ZZ.data;if("stillsInit"!==fZ.type)if(null===DG)switch(fZ.type){case"init":VG=new kG(fZ.videoConfig,fZ.partPlan,fZ.cssSize,OG,fZ.encoderPreference,fZ.journalRecordingId&&cZ.supported?{recordingId:fZ.journalRecordingId,journal:new cZ}:null);break;case"frame":if(null===VG){console.warn("Session replay video worker got a frame before its pipeline started"),fZ.image.close();break}!function(ZZ,fZ,QZ,aZ,sZ){if(fZ instanceof VideoFrame)return void ZZ.handleFrame(fZ,aZ,sZ);let GZ;try{GZ=new VideoFrame(fZ,{timestamp:QZ})}catch(pZ){return 0===YG++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",pZ),void(30===YG&&ZZ.stopVideo(`Bitmap frames keep failing: ${pZ instanceof Error?pZ.message:String(pZ)}`))}finally{fZ.close()}YG=0,ZZ.handleFrame(GZ,aZ,sZ)}(VG,fZ.image,fZ.timestampUs,fZ.AN,fZ.captureFps);break;case"resize":VG.resize(fZ.cssSize);break;case"health":VG.updateHealth(fZ.gameFps,fZ.pingMs);break;case"hidden":VG.setHidden(fZ.hidden);break;case"flush":VG.flushSegment();break;case"cut":VG.cutAtNextFrame();break;case"gameJoined":VG.gameJoined()}else!function(ZZ,fZ){switch(fZ.type){case"frame":fZ.image instanceof ImageBitmap?ZZ.handleFrame(fZ.image,fZ.timestampUs,fZ.captureFps):fZ.image.close();break;case"hidden":ZZ.setHidden(fZ.hidden);break;case"flush":case"cut":case"gameJoined":ZZ.flush()}}(DG,fZ);else DG=new uZ(fZ.plan,OG)}})();', "Worker", void 0, QZ.p + "sessionReplayVideo.worker.151cd158.worker.js")
    }

    function gf(ZZ) {
      return Math.max(2, 2 * Math.floor(ZZ / 2))
    }

    function If(ZZ) {
      return Math.ceil(ZZ.width / 16) * Math.ceil(ZZ.height / 16)
    }
    class Cf {
      constructor(ZZ) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ZZ
      }
      setMaxFps(ZZ) {
        const fZ = 1e3 / ZZ;
        this.nextDueMs += fZ - this.intervalMs, this.intervalMs = fZ
      }
      shouldKeep(ZZ) {
        return !(ZZ < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ZZ - this.nextDueMs > this.intervalMs ? ZZ + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Kf {
      constructor(ZZ, fZ, QZ) {
        this.budgetMsPerSecond = ZZ, this.minFps = fZ, this.smoothedCostMs = QZ
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ZZ) {
        const fZ = this.paused ? .5 : .05;
        this.smoothedCostMs += (ZZ - this.smoothedCostMs) * fZ
      }
      maxFps(ZZ) {
        return this.paused ? .1 : Math.min(ZZ, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class vf {
      static isSupported() {
        const ZZ = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ZZ && "requestFrame" in ZZ.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ZZ, fZ, QZ) {
        this.onFrame = fZ, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ZZ.captureStream(0);
        const aZ = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in aZ ? aZ : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(QZ), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ZZ of this.stream.getTracks()) ZZ.stop();
        this.video.srcObject = null
      }
    }
    class uf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.worker = ZZ, this.grab = aZ, this.events = sZ, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = QZ.msPerSecond, this.frameCostFloorMs = QZ.frameCostFloorMs, this.budget = new Kf(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = fZ, this.captureFps = this.budgetedFps(), this.frameLimiter = new Cf(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ZZ) {
        if (this.stop(), this.render = ZZ, "stream" === this.grab.path) {
          const fZ = new vf(ZZ.canvas, (ZZ => {
            this.onStreamFrame(ZZ)
          }), (ZZ => {
            this.stream === fZ && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ZZ instanceof Error?ZZ.message:String(ZZ)}`))
          }));
          this.stream = fZ
        }
      }
      stop() {
        var ZZ;
        this.render = null, this.pendingGrab = null, null === (ZZ = this.stream) || void 0 === ZZ || ZZ.close(), this.stream = null
      }
      setMaxFps(ZZ) {
        this.wantedFps = ZZ, this.applyFps()
      }
      onAfterRender() {
        const ZZ = performance.timeOrigin + performance.now(),
          fZ = this.render;
        if (null === fZ) return;
        const QZ = performance.now();
        if (null !== this.pendingGrab) {
          if (QZ - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ZZ)) return;
        const aZ = {
          startMs: QZ,
          timestampUs: Math.round(1e3 * ZZ),
          AN: {
            width: fZ.canvas.width,
            height: fZ.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, aZ) : "bitmap" === this.grab.path ? this.grabBitmap(fZ.canvas, aZ) : this.grabVideoFrame(fZ.canvas, aZ)
      }
      requestStreamFrame(ZZ, fZ) {
        this.pendingGrab = fZ;
        try {
          ZZ.request()
        } catch (QZ) {
          return this.pendingGrab = null, void this.grabFailed(QZ)
        }
        fZ.syncMs = performance.now() - fZ.startMs
      }
      grabVideoFrame(ZZ, fZ) {
        let QZ;
        try {
          QZ = new VideoFrame(ZZ, {
            timestamp: fZ.timestampUs
          })
        } catch (aZ) {
          return void this.grabFailed(aZ)
        }
        this.deliver(QZ, fZ), this.recordCost(Math.max(2 * (performance.now() - fZ.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ZZ, fZ) {
        const QZ = this.grab.cssSize(),
          aZ = function(ZZ, fZ, QZ) {
            const aZ = fZ.width * fZ.height < ZZ.width * ZZ.height ? fZ : ZZ;
            let sZ = gf(Math.max(aZ.width, 64)),
              GZ = gf(Math.max(aZ.height, 64));
            if (If({
                width: sZ,
                height: GZ
              }) > QZ) {
              const ZZ = sZ,
                fZ = GZ;
              for (sZ = gf(sZ * Math.sqrt(16 * QZ * 16 / (sZ * GZ))), GZ = gf(sZ * fZ / ZZ); If({
                  width: sZ,
                  height: GZ
                }) > QZ;) sZ -= 2, GZ = gf(sZ * fZ / ZZ)
            }
            return {
              width: sZ,
              height: GZ
            }
          }(0 === QZ.width ? fZ.AN : QZ, fZ.AN, this.grab.maxMacroblocks);
        this.pendingGrab = fZ, createImageBitmap(ZZ, {
          resizeWidth: aZ.width,
          resizeHeight: aZ.height,
          resizeQuality: "low"
        }).then((ZZ => {
          this.pendingGrab === fZ ? (this.pendingGrab = null, this.deliverMeasured(ZZ, fZ)) : ZZ.close()
        }), (ZZ => {
          this.pendingGrab === fZ && (this.pendingGrab = null, this.grabFailed(ZZ))
        })), fZ.syncMs = performance.now() - fZ.startMs
      }
      onStreamFrame(ZZ) {
        const fZ = this.pendingGrab;
        if (null === fZ) return;
        this.pendingGrab = null;
        const QZ = performance.now();
        let aZ;
        try {
          aZ = new VideoFrame(ZZ, {
            timestamp: fZ.timestampUs
          })
        } catch (sZ) {
          return void this.grabFailed(sZ)
        }
        fZ.syncMs += performance.now() - QZ, this.deliverMeasured(aZ, fZ)
      }
      deliverMeasured(ZZ, fZ) {
        const QZ = performance.now();
        this.deliver(ZZ, fZ), this.recordCost(Math.max(fZ.syncMs + performance.now() - QZ, this.frameCostFloorMs))
      }
      deliver(ZZ, fZ) {
        const QZ = {
          type: "frame",
          image: ZZ,
          timestampUs: fZ.timestampUs,
          AN: fZ.AN,
          captureFps: fZ.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(QZ, [ZZ])
        } catch (aZ) {
          return ZZ.close(), void this.grabFailed(aZ)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ZZ) {
        this.budget.record(ZZ), this.applyFps()
      }
      grabFailed(ZZ) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ZZ);
        !(ZZ instanceof DOMException && "InvalidStateError" === ZZ.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ZZ instanceof Error?ZZ.message:String(ZZ)}`))
      }
      applyFps() {
        const ZZ = this.budgetedFps();
        if (ZZ === this.captureFps) return;
        this.captureFps = ZZ, this.frameLimiter.setMaxFps(ZZ);
        const fZ = this.budgetMsPerSecond > 0 && this.budget.paused;
        fZ !== this.paused && (this.paused = fZ, this.events.pausedChanged(fZ, this.budget.averageCostMs), fZ && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var qf = QZ(1614);
    class zf {
      constructor(ZZ) {
        this.events = ZZ, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ZZ;
        const fZ = (0, qf.ub)().gameRender();
        if (null === fZ || fZ.canvas === this.canvas) return fZ;
        const QZ = null !== this.canvas;
        return this.canvas = fZ.canvas, this.observe(fZ.canvas, null !== (ZZ = fZ.contextEvents) && void 0 !== ZZ ? ZZ : fZ.canvas), QZ ? this.events.onCanvasSwapped(fZ) : this.events.onFirstCanvas(fZ), fZ
      }
      stop() {
        var ZZ, fZ;
        null === (ZZ = this.resizeObserver) || void 0 === ZZ || ZZ.disconnect(), null === (fZ = this.listeners) || void 0 === fZ || fZ.abort()
      }
      observe(ZZ, fZ) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: QZ
        } = this.listeners;
        fZ.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: QZ
        }), fZ.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: QZ
        });
        const aZ = ZZ.getBoundingClientRect();
        this.size = {
          width: Math.round(aZ.width),
          height: Math.round(aZ.height)
        }, this.resizeObserver = new ResizeObserver((ZZ => {
          const fZ = ZZ[ZZ.length - 1].contentRect,
            QZ = {
              width: Math.round(fZ.width),
              height: Math.round(fZ.height)
            };
          0 !== QZ.width && 0 !== QZ.height && (this.size = QZ, this.events.onResized(QZ))
        })), this.resizeObserver.observe(ZZ)
      }
    }
    const hf = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      of = 12e4;
    class nf extends Error {
      constructor(ZZ, fZ) {
        super(fZ), this.reason = ZZ
      }
    }
    class Jf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.access = ZZ, this.uploadToken = fZ, this.transport = QZ, this.callbacks = aZ, this.options = sZ, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ZZ) {
        return this.segments.has(ZZ)
      }
      open(ZZ, fZ) {
        this.segments.set(ZZ, {
          journalId: ZZ,
          sequence: fZ,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ZZ, fZ) {
        const QZ = this.segments.get(ZZ);
        if (void 0 !== QZ) {
          QZ.parts.push(fZ), QZ.bytes += fZ.bytes.byteLength, !QZ.cut && null === QZ.totalParts && QZ.bytes > this.options.maxHeldBytes / 2 && (QZ.cut = !0, this.callbacks.cut());
          for (const ZZ of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ZZ, "byteCap"), this.downUntilMs = this.options.nowMs() + of
          }
          this.pump()
        }
      }
      close(ZZ, fZ) {
        const QZ = this.segments.get(ZZ);
        void 0 !== QZ && (QZ.totalParts = fZ, this.pump())
      }
      forget(ZZ) {
        this.segments.delete(ZZ)
      }
      releaseAll() {
        for (const ZZ of this.segments.values()) ZZ.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ZZ.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ZZ = 0;
        for (const fZ of this.segments.values()) ZZ += fZ.bytes;
        return ZZ
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let fZ = this.nextWork(); null !== fZ; fZ = this.nextWork()) try {
            await this.advance(fZ)
          } catch (ZZ) {
            const QZ = ZZ instanceof nf ? ZZ.reason : "unreachable",
              aZ = "unreachable" === QZ || "refused" === QZ;
            console.warn(`Session replay part joiner failed on video segment ${fZ.sequence}; uploading ${aZ?"every held segment":"it"} straight to storage.`, ZZ), "unreachable" === QZ && (this.downUntilMs = this.options.nowMs() + of);
            for (const sZ of aZ ? [...this.segments.values()] : [fZ]) this.handBack(sZ, QZ)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ZZ of this.segments.values())
          if (ZZ.sentParts < ZZ.parts.length || ZZ.totalParts === ZZ.parts.length) return ZZ;
        return null
      }
      async advance(ZZ) {
        if (ZZ.sentParts < ZZ.parts.length) return this.expectHeld(await this.sendPart(ZZ, ZZ.parts[ZZ.sentParts])), void ZZ.sentParts++;
        for (let fZ = 0; this.owns(ZZ.journalId); fZ++) {
          const QZ = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ZZ.sequence,
            parts: ZZ.parts.length
          })));
          if (!this.owns(ZZ.journalId)) return;
          if ("stored" === QZ.outcome && QZ.stored.parts === ZZ.parts.length) return this.segments.delete(ZZ.journalId), void this.callbacks.stored(ZZ.journalId, ZZ.sequence, QZ.stored);
          if ("missing" !== QZ.outcome || fZ >= 2) throw this.failure(QZ);
          for (const fZ of QZ.parts) {
            if (!this.owns(ZZ.journalId)) return;
            const QZ = ZZ.parts[fZ];
            if (void 0 === QZ) throw new nf("missing", `the joiner asked for part ${fZ} of ${ZZ.parts.length}`);
            this.expectHeld(await this.sendPart(ZZ, QZ))
          }
        }
      }
      sendPart(ZZ, fZ) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ZZ.sequence,
          index: fZ.index,
          meta: {
            ...fZ.meta,
            startMs: Math.round(fZ.meta.startMs),
            endMs: Math.round(fZ.meta.endMs)
          },
          completeUntilUs: fZ.completeUntilUs
        }, fZ.bytes)))
      }
      expectHeld(ZZ) {
        if ("buffered" !== ZZ.outcome) throw this.failure(ZZ)
      }
      failure(ZZ) {
        if ("refused" === ZZ.outcome) return this.refused = !0, new nf("refused", `refused: ${ZZ.reason}`);
        const fZ = "stored" === ZZ.outcome ? "shortStored" : "missing" === ZZ.outcome ? "missing" : "closed";
        return new nf(fZ, `answered ${ZZ.outcome}`)
      }
      async request(ZZ) {
        for (let QZ = 1;; QZ++) {
          try {
            return await ZZ()
          } catch (fZ) {
            if (QZ >= 3) throw fZ
          }
          await this.options.wait(1e3 * 2 ** (QZ - 1))
        }
      }
      handBack(ZZ, fZ) {
        this.segments.delete(ZZ.journalId) && (this.stats.handBacks[fZ]++, this.callbacks.handBack(ZZ.journalId, ZZ.sequence, ZZ.parts, ZZ.totalParts))
      }
    }
    const bf = dZ.b;
    class Af {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ZZ, this.uploadToken = fZ, this.nextTelemetrySequence = QZ, this.queuedDomAfter = aZ, this.nowMs = sZ, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.segment(ZZ, fZ, QZ, aZ);
        if (void 0 === sZ) return void this.request(GZ, 0);
        const pZ = sZ.then((() => {
          this.stopped || this.segments.get(Sf(ZZ, fZ)) !== GZ || GZ.requested || this.request(GZ, 0), this.videoDue === pZ && (this.videoDue = null)
        }));
        this.videoDue = pZ
      }
      async takeDom(ZZ) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ZZ);
        const fZ = this.dom;
        if ((null === fZ || void 0 === fZ ? void 0 : fZ.sequence) !== ZZ) return;
        this.dom = null;
        const QZ = await fZ.upload;
        return void 0 !== QZ && Wf(QZ, this.nowMs()) ? QZ.upload : void 0
      }
      async get(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = this.segment(ZZ, fZ, QZ, sZ),
          pZ = GZ.requests.find((ZZ => aZ >= ZZ.first && aZ < ZZ.end));
        if (void 0 === this.valid(GZ, aZ) && void 0 !== pZ) {
          const ZZ = await pZ.answer.catch((() => null));
          if (null !== ZZ && "rejected" in ZZ) return ZZ
        }
        let yZ = this.valid(GZ, aZ);
        if (void 0 === yZ) {
          const ZZ = await this.request(GZ, aZ).answer;
          if ("rejected" in ZZ) return ZZ;
          yZ = ZZ[0]
        }
        return yZ
      }
      takeTelemetry(ZZ) {
        const fZ = this.telemetry;
        if ((null === fZ || void 0 === fZ ? void 0 : fZ.sequence) === ZZ) return this.telemetry = null, Wf(fZ.held, this.nowMs()) ? fZ.held.target : void 0
      }
      peek(ZZ, fZ, QZ) {
        const aZ = this.segments.get(Sf(ZZ, fZ));
        return void 0 === aZ ? void 0 : this.valid(aZ, QZ)
      }
      expire(ZZ, fZ, QZ) {
        const aZ = this.segments.get(Sf(ZZ, fZ)),
          sZ = null === aZ || void 0 === aZ ? void 0 : aZ.held.get(QZ);
        if (void 0 !== aZ && void 0 !== sZ)
          for (const [GZ, pZ] of aZ.held) pZ.expiresAtMs <= sZ.expiresAtMs && aZ.held.delete(GZ)
      }
      stop() {
        this.stopped = !0
      }
      forget(ZZ, fZ) {
        this.segments.delete(Sf(ZZ, fZ))
      }
      segment(ZZ, fZ, QZ, aZ) {
        const sZ = Sf(ZZ, fZ);
        let GZ = this.segments.get(sZ);
        return void 0 === GZ && (GZ = {
          kind: ZZ,
          sequence: fZ,
          contentType: QZ,
          slots: aZ,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(sZ, GZ)), GZ
      }
      valid(ZZ, fZ) {
        const QZ = ZZ.held.get(fZ);
        return void 0 !== QZ && Wf(QZ, this.nowMs()) ? QZ.target : void 0
      }
      telemetryToAskFor() {
        const ZZ = this.nextTelemetrySequence(),
          fZ = this.telemetry;
        return this.telemetryAsked === ZZ || null !== fZ && fZ.sequence === ZZ && Wf(fZ.held, this.nowMs()) ? null : ZZ
      }
      domToAskFor() {
        var ZZ;
        const fZ = this.queuedDomAfter(this.domTaken);
        return null === fZ || fZ.sequence === (null === (ZZ = this.dom) || void 0 === ZZ ? void 0 : ZZ.sequence) ? null : fZ
      }
      request(ZZ, fZ) {
        const QZ = fZ < ZZ.slots.count ? ZZ.slots.count : fZ + 1,
          aZ = this.nowMs();
        ZZ.requested = !0;
        const sZ = "video" === ZZ.kind ? this.telemetryToAskFor() : null;
        null !== sZ && (this.telemetryAsked = sZ);
        const GZ = "video" === ZZ.kind ? this.domToAskFor() : null,
          pZ = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ZZ.kind,
            sequence: ZZ.sequence,
            contentType: ZZ.contentType,
            parts: {
              first: fZ,
              count: QZ - fZ,
              maxBytes: ZZ.slots.maxBytes
            },
            ...null === sZ ? {} : {
              nextTelemetry: {
                sequence: sZ,
                maxBytes: bf
              }
            },
            ...null === GZ ? {} : {
              dom: GZ
            }
          });
        if (null !== GZ) {
          const ZZ = pZ.then((ZZ => {
            if ("rejected" in ZZ || void 0 === ZZ.domUpload) return;
            const {
              expiresInSecs: fZ,
              ...QZ
            } = ZZ.domUpload;
            return {
              upload: QZ,
              expiresAtMs: aZ + 1e3 * fZ
            }
          }), (() => {
            var ZZ;
            (null === (ZZ = this.dom) || void 0 === ZZ ? void 0 : ZZ.sequence) === GZ.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: GZ.sequence,
            upload: ZZ
          }
        }
        const yZ = pZ.then((QZ => {
            var GZ, pZ;
            if ("rejected" in QZ) return QZ;
            const yZ = aZ + 1e3 * QZ.expiresInSecs;
            QZ.targets.forEach(((QZ, aZ) => {
              ZZ.held.set(fZ + aZ, {
                target: QZ,
                expiresAtMs: yZ
              })
            }));
            return null !== sZ && sZ >= this.nextTelemetrySequence() && (null !== (GZ = null === (pZ = this.telemetry) || void 0 === pZ ? void 0 : pZ.sequence) && void 0 !== GZ ? GZ : -1) <= sZ && void 0 !== QZ.telemetryTarget && (this.telemetry = {
              sequence: sZ,
              held: {
                target: QZ.telemetryTarget,
                expiresAtMs: yZ
              }
            }), QZ.targets
          })),
          rZ = {
            first: fZ,
            end: QZ,
            answer: yZ
          };
        ZZ.requests.push(rZ);
        const NZ = () => {
          ZZ.requests.splice(ZZ.requests.indexOf(rZ), 1), null !== sZ && this.telemetryAsked === sZ && (this.telemetryAsked = null)
        };
        return yZ.then(NZ, NZ), rZ
      }
    }

    function Wf(ZZ, fZ) {
      return ZZ.expiresAtMs - 6e4 > fZ
    }

    function Sf(ZZ, fZ) {
      return `${ZZ}:${fZ}`
    }
    const Lf = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function ef(ZZ) {
      return new Promise((fZ => {
        const QZ = () => {
            clearTimeout(aZ), window.removeEventListener("online", QZ), fZ()
          },
          aZ = setTimeout(QZ, ZZ);
        window.addEventListener("online", QZ)
      }))
    }
    const Mf = ["video", "dom"],
      Xf = "video",
      df = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Ef = "an earlier part of its segment was dropped",
      tf = new Set([403, 408, 409, 429]),
      Hf = new Set(["RequestTimeout", "IncompleteBody"]);
    class Pf {
      constructor(ZZ, fZ, QZ, aZ) {
        this.transport = ZZ, this.uploadToken = fZ, this.options = QZ, this.callbacks = aZ, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Af(ZZ, fZ, (() => {
          var ZZ;
          return null !== (ZZ = this.nextSequence.get("telemetry")) && void 0 !== ZZ ? ZZ : 0
        }), (ZZ => {
          const fZ = this.queue.find((fZ => "dom" === fZ.kind && fZ.sequence > ZZ));
          return void 0 === fZ ? null : {
            sequence: fZ.sequence,
            byteLength: fZ.bytes.byteLength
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
        return this.queue.map((ZZ => {
          let {
            kind: fZ,
            sequence: QZ,
            meta: aZ
          } = ZZ;
          return {
            kind: fZ,
            sequence: QZ,
            meta: aZ
          }
        }))
      }
      openSegment(ZZ, fZ, QZ, aZ) {
        const sZ = this.takeSequence(ZZ);
        return this.prefetchTargets(ZZ, sZ, fZ, QZ, aZ), sZ
      }
      prefetchTargets(ZZ, fZ, QZ, aZ, sZ) {
        this.stopped || this.targets.prefetch(ZZ, fZ, QZ, aZ, sZ)
      }
      peekTarget(ZZ, fZ, QZ) {
        return this.targets.peek(ZZ, fZ, QZ)
      }
      closeSegment(ZZ, fZ) {
        this.targets.forget(ZZ, fZ), ZZ === Xf && this.brokenSegments.delete(fZ)
      }
      enqueue(ZZ) {
        var fZ, QZ, aZ;
        const sZ = null !== (fZ = null !== (QZ = null === (aZ = ZZ.part) || void 0 === aZ ? void 0 : aZ.sequence) && void 0 !== QZ ? QZ : ZZ.sequence) && void 0 !== fZ ? fZ : null;
        if (this.stopped) return this.callbacks.onDropped(ZZ, "uploader stopped", sZ), null;
        if (null !== sZ && ZZ.kind === Xf && this.brokenSegments.has(sZ)) return this.callbacks.onDropped(ZZ, Ef, sZ), null;
        "still" === ZZ.kind && this.removeQueued(ZZ.kind);
        const GZ = {
            ...ZZ,
            sequence: null !== sZ && void 0 !== sZ ? sZ : this.takeSequence(ZZ.kind)
          },
          pZ = this.queue.findIndex(((fZ, QZ) => (QZ > 0 || !this.uploadInFlight) && df[fZ.kind] > df[ZZ.kind]));
        return this.queue.splice(-1 === pZ ? this.queue.length : pZ, 0, GZ), this.queuedBytes += ZZ.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(GZ) ? GZ.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ZZ of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ZZ.bytes.byteLength, this.callbacks.onDropped(ZZ, "uploader stopped", ZZ.sequence)
      }
      takeSequence(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.nextSequence.get(ZZ)) && void 0 !== fZ ? fZ : 0;
        return this.nextSequence.set(ZZ, QZ + 1), QZ
      }
      removeQueued(ZZ) {
        for (let fZ = this.queue.length - 1; fZ >= (this.uploadInFlight ? 1 : 0); fZ--)
          if (this.queue[fZ].kind === ZZ) {
            const [ZZ] = this.queue.splice(fZ, 1);
            this.queuedBytes -= ZZ.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ZZ of Mf)
          for (const fZ of [!1, !0])
            for (let QZ = this.uploadInFlight ? 1 : 0; QZ < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const aZ = this.queue[QZ];
              if (aZ.kind !== ZZ || !0 === aZ.dropLast && !fZ) {
                QZ++;
                continue
              }
              const [sZ] = this.queue.splice(QZ, 1);
              this.queuedBytes -= sZ.bytes.byteLength, this.callbacks.onDropped(sZ, "backlog over cap", sZ.sequence), this.segmentBroken(sZ)
            }
      }
      segmentBroken(ZZ) {
        if (void 0 !== ZZ.part && ZZ.kind === Xf) {
          this.brokenSegments.add(ZZ.sequence);
          for (let fZ = this.queue.length - 1; fZ >= (this.uploadInFlight ? 1 : 0); fZ--) {
            const QZ = this.queue[fZ];
            QZ.kind === Xf && void 0 !== QZ.part && QZ.sequence === ZZ.sequence && (this.queue.splice(fZ, 1), this.queuedBytes -= QZ.bytes.byteLength, this.callbacks.onDropped(QZ, Ef, QZ.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ZZ = this.queue[0];
            this.uploadInFlight = !0;
            const fZ = await this.upload(ZZ);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ZZ.bytes.byteLength, "uploaded" !== fZ.type ? (this.callbacks.onDropped(ZZ, fZ.reason, ZZ.sequence), this.segmentBroken(ZZ), "refused" !== fZ.type || this.stopped || "telemetry" !== ZZ.kind || (console.warn(`Session replay uploads refused (${fZ.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(fZ.reason))) : this.callbacks.onUploaded(ZZ, ZZ.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ZZ) {
        let fZ = null,
          QZ = 0;
        for (let sZ = 1;; sZ++) {
          try {
            if (null === fZ) {
              const QZ = await this.requestTarget(ZZ);
              if ("rejected" in QZ) {
                if (!QZ.retryable) return {
                  type: "refused",
                  reason: QZ.reason
                };
                throw new Error(`rejected for now: ${QZ.reason}`)
              }
              fZ = QZ
            }
            try {
              "put" === fZ.type ? await this.transport.put(fZ.url, ZZ.bytes, ZZ.contentType, fZ.ifNoneMatch) : await this.transport.post(fZ.target, ZZ.bytes, ZZ.contentType)
            } catch (aZ) {
              if (aZ instanceof BZ.c && null !== aZ.status && aZ.status < 500 && !tf.has(aZ.status) && (null === aZ.storageCode || !Hf.has(aZ.storageCode))) return console.warn(`Session replay ${ZZ.kind} segment ${ZZ.sequence} refused by storage:`, aZ), {
                type: "dropped",
                reason: aZ.message
              };
              throw aZ
            }
            return {
              type: "uploaded"
            }
          } catch (aZ) {
            const sZ = aZ instanceof Error ? aZ.message : String(aZ),
              GZ = void 0 === ZZ.part ? "" : ` part ${ZZ.part.index}`;
            if (console.warn(`Session replay ${ZZ.kind} segment ${ZZ.sequence}${GZ} upload failed:`, aZ), aZ instanceof BZ.c && (403 === aZ.status && (fZ = null, void 0 !== ZZ.part && this.targets.expire(ZZ.kind, ZZ.sequence, ZZ.part.index)), ++QZ >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: sZ
            }
          }
          const GZ = Math.min(3e4, this.options.baseBackoffMs * 2 ** (sZ - 1));
          if (await this.options.wait(GZ * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ZZ) {
        const {
          part: fZ
        } = ZZ;
        if (void 0 !== fZ) {
          const QZ = await this.targets.get(ZZ.kind, ZZ.sequence, ZZ.contentType, fZ.index, fZ.slots);
          return "rejected" in QZ ? QZ : {
            type: "post",
            target: QZ
          }
        }
        const QZ = "dom" === ZZ.kind ? await this.targets.takeDom(ZZ.sequence) : void 0;
        if (void 0 !== QZ) return {
          type: "put",
          url: QZ.uploadUrl,
          ifNoneMatch: QZ.ifNoneMatch
        };
        const aZ = "telemetry" === ZZ.kind && ZZ.bytes.byteLength <= bf ? this.targets.takeTelemetry(ZZ.sequence) : void 0;
        if (void 0 !== aZ) return {
          type: "post",
          target: aZ
        };
        const sZ = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ZZ.kind,
          sequence: ZZ.sequence,
          contentType: ZZ.contentType,
          byteLength: ZZ.bytes.byteLength
        });
        return "rejected" in sZ ? sZ : {
          type: "put",
          url: sZ.uploadUrl,
          ifNoneMatch: sZ.ifNoneMatch
        }
      }
    }

    function Uf(ZZ) {
      return 8 + ZZ
    }
    class kf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ZZ, this.slots = fZ, this.manifest = QZ, this.journal = aZ, this.cut = sZ, this.joiner = GZ, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ZZ, fZ) {
        switch (ZZ.type) {
          case "videoSegmentOpened": {
            var QZ, aZ;
            if (null !== (QZ = this.joiner) && void 0 !== QZ && QZ.accepting) {
              var sZ;
              const fZ = this.uploader.takeSequence("video");
              this.joiner.open(ZZ.journalId, fZ), this.openJournalId = ZZ.journalId, null === (sZ = this.journal) || void 0 === sZ || sZ.videoQueued(ZZ.journalId, fZ);
              break
            }
            const GZ = this.uploader.openSegment("video", "video/mp4", this.slots, fZ);
            this.segments.set(ZZ.journalId, {
              sequence: GZ,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ZZ.journalId, null === (aZ = this.journal) || void 0 === aZ || aZ.videoQueued(ZZ.journalId, GZ);
            break
          }
          case "videoPart": {
            var GZ;
            if (null !== (GZ = this.joiner) && void 0 !== GZ && GZ.owns(ZZ.journalId)) {
              const {
                index: fZ,
                bytes: QZ,
                meta: aZ,
                completeUntilUs: sZ,
                completeUntilIndex: GZ
              } = ZZ;
              this.joiner.addPart(ZZ.journalId, {
                index: fZ,
                bytes: QZ,
                meta: aZ,
                completeUntilUs: sZ,
                completeUntilIndex: GZ
              });
              break
            }
            const fZ = this.segments.get(ZZ.journalId);
            void 0 !== fZ && this.enqueuePart(ZZ.journalId, fZ.sequence, ZZ);
            break
          }
          case "videoSegmentClosed": {
            var pZ;
            if (null !== (pZ = this.joiner) && void 0 !== pZ && pZ.owns(ZZ.journalId)) {
              var yZ;
              if (this.openJournalId === ZZ.journalId && (this.openJournalId = null), ZZ.parts > 0) this.joiner.close(ZZ.journalId, ZZ.parts);
              else this.joiner.forget(ZZ.journalId), null === (yZ = this.journal) || void 0 === yZ || yZ.videoSettled(ZZ.journalId);
              break
            }
            const fZ = this.segments.get(ZZ.journalId);
            if (void 0 === fZ) break;
            fZ.totalParts = ZZ.parts, this.openJournalId === ZZ.journalId && (this.openJournalId = null), this.maybeDone(ZZ.journalId, fZ);
            break
          }
        }
      }
      joinedStored(ZZ, fZ, QZ) {
        this.manifest.setVideoSegment(fZ, QZ.meta, null), this.storedWhole.set(fZ, ZZ)
      }
      joinedHandedBack(ZZ, fZ, QZ, aZ) {
        const sZ = {
          sequence: fZ,
          settledParts: 0,
          totalParts: aZ,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ZZ, sZ), this.uploader.prefetchTargets("video", fZ, "video/mp4", this.slots);
        for (const GZ of QZ) this.enqueuePart(ZZ, fZ, GZ)
      }
      enqueuePart(ZZ, fZ, QZ) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: QZ.bytes,
          meta: {
            type: "video",
            meta: QZ.meta,
            journalId: ZZ,
            index: QZ.index,
            completeUntilUs: QZ.completeUntilUs,
            completeUntilIndex: QZ.completeUntilIndex
          },
          part: {
            sequence: fZ,
            index: QZ.index,
            slots: this.slots
          }
        })
      }
      landed(ZZ, fZ) {
        if (null !== ZZ.completeUntilUs && ZZ.meta.endMs > ZZ.meta.startMs) {
          var QZ, aZ;
          const sZ = this.segments.get(ZZ.journalId);
          void 0 !== sZ && (sZ.landedParts = ZZ.index + 1), this.manifest.setVideoSegment(fZ, ZZ.meta, ZZ.index + 1), null === (QZ = this.journal) || void 0 === QZ || QZ.videoPartLanded(ZZ.journalId, {
            partsLanded: ZZ.index + 1,
            completeUntilUs: ZZ.completeUntilUs,
            meta: ZZ.meta
          }, null !== (aZ = ZZ.completeUntilIndex) && void 0 !== aZ ? aZ : 0)
        }
        this.settled(ZZ)
      }
      dropped(ZZ) {
        this.settled(ZZ), ZZ.journalId === this.openJournalId && ZZ.journalId !== this.cutJournalId && (this.cutJournalId = ZZ.journalId, this.cut())
      }
      listed(ZZ, fZ) {
        if (null !== fZ)
          for (const [aZ, sZ] of this.segments) sZ.sequence === ZZ && (sZ.listedParts = Math.max(sZ.listedParts, fZ), this.maybeDone(aZ, sZ));
        else {
          const fZ = this.storedWhole.get(ZZ);
          var QZ;
          void 0 !== fZ && (this.storedWhole.delete(ZZ), null === (QZ = this.journal) || void 0 === QZ || QZ.videoSettled(fZ))
        }
      }
      settled(ZZ) {
        const fZ = this.segments.get(ZZ.journalId);
        void 0 !== fZ && (fZ.settledParts++, this.maybeDone(ZZ.journalId, fZ))
      }
      maybeDone(ZZ, fZ) {
        if (null === fZ.totalParts || fZ.settledParts < fZ.totalParts) return;
        const QZ = fZ.listedParts >= fZ.landedParts;
        var aZ, sZ;
        fZ.uploaded || (fZ.uploaded = !0, this.uploader.closeSegment("video", fZ.sequence), QZ || null === (aZ = this.journal) || void 0 === aZ || aZ.videoUploaded(ZZ));
        QZ && (this.segments.delete(ZZ), null === (sZ = this.journal) || void 0 === sZ || sZ.videoSettled(ZZ))
      }
    }
    var Vf = QZ(7751),
      Df = QZ(7741),
      Yf = QZ(7716);
    const Of = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Ff = 64, Tf = SZ.j, 9 + Ff * Uf(Tf))
    };
    var Ff, Tf;
    const Rf = {
        msPerSecond: GZ.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: GZ.desktop.captureFrameCostFloorMs
      },
      mf = {
        count: 1,
        maxBytes: Of.maxBytes
      };
    class lf {
      constructor(ZZ, fZ) {
        this.deps = ZZ, this.videoStatus = fZ, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new zf({
          onFirstCanvas: ZZ => {
            void 0 === ZZ.noVideo ? this.attachToCanvas(ZZ) : (0, Df.h)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ZZ.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ZZ => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ZZ.noVideo ? this.videoUnavailable(ZZ.noVideo) : null !== this.capture && (this.capture.start(ZZ), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ZZ => {
            this.postToWorker({
              type: "resize",
              cssSize: ZZ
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
      attachToCanvas(ZZ) {
        const fZ = this.deps.videoConfig;
        let QZ = null,
          aZ = "video";
        if ("recorded_stills" === this.videoStatus ? (QZ = () => {
            this.startStills(ZZ)
          }, aZ = "stills") : "no_game" === this.videoStatus && null !== fZ && (QZ = () => {
            this.startVideo(ZZ, fZ), this.setVideoStatus("not_filmed", null)
          }), null !== QZ) try {
          QZ()
        } catch (sZ) {
          console.warn(`Session replay couldn't start its ${aZ}; recording DOM and events without it.`, sZ), this.videoUnavailable(`${aZ} couldn't start: ${sZ instanceof Error?sZ.message:String(sZ)}`)
        }
      }
      startVideo(ZZ, fZ) {
        var QZ, aZ, sZ;
        const GZ = new Nf,
          pZ = (0, SZ.l)(fZ),
          yZ = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          rZ = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => NZ), yZ),
          NZ = new kf(this.deps.uploader, pZ, this.deps.manifest, this.deps.journal, yZ, rZ);
        this.beginCapture(GZ, NZ), this.joiner = rZ, this.deps.debug.joiner = null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.stats) && void 0 !== QZ ? QZ : null;
        const gZ = (0, DZ.getOperatingSystem)(),
          IZ = (0, VZ.d)();
        this.postToWorker({
          type: "init",
          videoConfig: fZ,
          partPlan: {
            ...pZ,
            partDurationMs: fZ.partDurationMs,
            keyframeIntervalMs: fZ.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: fZ.softwareEncoderPlatforms.includes(gZ),
            preferQualityLatency: "ios" === gZ
          },
          journalRecordingId: null !== (aZ = null === (sZ = this.deps.journal) || void 0 === sZ ? void 0 : sZ.recordingId) && void 0 !== aZ ? aZ : null
        });
        const CZ = function(ZZ, fZ, QZ, aZ) {
          const sZ = aZ && ZZ.streamGrabEngines.includes(QZ) ? "stream" : ZZ.videoFrameGrabPlatforms.includes(fZ) ? "videoFrame" : "bitmap";
          return {
            path: sZ,
            frameCostFloorMs: Math.max(ZZ.captureFrameCostFloorMs, "stream" === sZ ? 2.5 : 0, "ios" === fZ ? 3.5 : 0)
          }
        }(fZ, gZ, IZ, vf.isSupported() && !ZZ.renderer.endsWith("webgpu"));
        this.capture = new uf(GZ, fZ.maxFps, {
          msPerSecond: fZ.captureBudgetMsPerSecond,
          frameCostFloorMs: CZ.frameCostFloorMs
        }, {
          path: CZ.path,
          maxMacroblocks: fZ.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ZZ => {
            this.endVideo(), this.videoStopped("stopped_error", ZZ)
          },
          pausedChanged: Yf.n
        }), this.capture.start(ZZ)
      }
      startStills(ZZ) {
        const fZ = new Nf,
          QZ = new kf(this.deps.uploader, mf, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(fZ, QZ), this.postToWorker({
          type: "stillsInit",
          plan: Of
        }), this.capture = new uf(fZ, 2, Rf, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ZZ => {
            this.endVideo(), this.videoStopped("stopped_error", ZZ)
          },
          pausedChanged: Yf.n
        }), this.capture.start(ZZ)
      }
      beginCapture(ZZ, fZ) {
        ZZ.onmessage = ZZ => {
          this.onWorkerMessage(ZZ.data, fZ)
        }, ZZ.onerror = fZ => {
          console.error("Session replay video worker error.", fZ.message), this.worker === ZZ && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${fZ.message||"it didn't load"}`))
        }, this.worker = ZZ, this.uploads = fZ, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ZZ, fZ, QZ) {
        return new Jf(ZZ, this.deps.recording.uploadToken, new ff(ZZ.url), {
          stored: (ZZ, QZ, aZ) => {
            fZ().joinedStored(ZZ, QZ, aZ), this.deps.pageExit.segmentLanded()
          },
          handBack: (ZZ, QZ, aZ, sZ) => {
            fZ().joinedHandedBack(ZZ, QZ, aZ, sZ)
          },
          cut: QZ
        }, {
          wait: ef,
          nowMs: Date.now,
          maxHeldBytes: hf[this.deps.platformType]
        })
      }
      onWorkerMessage(ZZ, fZ) {
        var QZ, aZ, sZ, GZ;
        switch (ZZ.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), fZ.onWorkerMessage(ZZ, "videoSegmentOpened" === ZZ.type ? null === (QZ = this.deps.dom()) || void 0 === QZ ? void 0 : QZ.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ZZ, document.hidden);
            break;
          case "stats":
            sZ = this.deps.debug, GZ = ZZ.stats, sZ.workerStats.push(GZ), sZ.workerStats.length > 120 && sZ.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ZZ.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ZZ.level, null === (aZ = this.capture) || void 0 === aZ || aZ.setMaxFps(ZZ.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, eZ.e)(),
              level: ZZ.level,
              maxFps: ZZ.maxFps,
              reason: ZZ.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ZZ.level} (${ZZ.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ZZ.reason)
        }
      }
      videoUnavailable(ZZ) {
        var fZ, QZ;
        null === (fZ = this.capture) || void 0 === fZ || fZ.stop(), this.capture = null, null === (QZ = this.worker) || void 0 === QZ || QZ.terminate(), this.worker = null, this.videoStopped("stopped_error", ZZ)
      }
      videoStopped(ZZ, fZ) {
        (0, Df.h)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = fZ, "stopped_error" === ZZ && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ZZ, fZ))
      }
      setVideoStatus(ZZ, fZ) {
        this.videoStatus = ZZ, (0, Df.h)(ZZ) || (0, Vf.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Yf.r)(ZZ, fZ)
      }
      maybeLogStats(ZZ) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const fZ = Math.round(1e3 * ZZ.encodedFrames / ZZ.windowMs);
        console.warn(`Session replay stats: ${fZ} fps encoded, ${ZZ.encodeWidth}x${ZZ.encodeHeight} ${ZZ.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Df.h)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ZZ;
        null === (ZZ = this.capture) || void 0 === ZZ || ZZ.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const fZ = this.worker;
        this.worker = null, setTimeout((() => {
          null === fZ || void 0 === fZ || fZ.terminate()
        }), 15e3)
      }
      postToWorker(ZZ) {
        var fZ;
        null === (fZ = this.worker) || void 0 === fZ || fZ.postMessage(ZZ)
      }
    }
    const xf = 3 * dZ.b / 4,
      wf = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var jf = QZ(43360);
    const Bf = {
        count: 1,
        maxBytes: SZ.j
      },
      ZQ = "image/jpeg";
    class fQ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dZ.e;
        this.uploader = ZZ, this.manifest = fZ, this.relay = QZ, this.keepalive = aZ, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ZZ, fZ) {
        let {
          bytes: QZ,
          small: aZ,
          atMs: sZ
        } = ZZ;
        const GZ = QZ.byteLength <= Bf.maxBytes ? QZ : aZ;
        null !== GZ && (this.latest = {
          bytes: GZ,
          small: aZ,
          atMs: sZ
        }, fZ && this.upload())
      }
      upload() {
        var ZZ, fZ;
        const QZ = this.latest;
        if (this.stopped || null === QZ || QZ.atMs <= (null !== (ZZ = null === (fZ = this.queued) || void 0 === fZ ? void 0 : fZ.atMs) && void 0 !== ZZ ? ZZ : -1 / 0)) return;
        const aZ = this.takeSequence();
        this.queued = {
          atMs: QZ.atMs,
          sequence: aZ
        }, this.uploader.enqueue({
          kind: "still",
          contentType: ZQ,
          bytes: QZ.bytes,
          meta: {
            type: "still",
            atMs: QZ.atMs,
            sequence: aZ
          },
          part: {
            sequence: aZ,
            index: 0,
            slots: Bf
          }
        })
      }
      landed(ZZ) {
        this.manifest.setStill(ZZ.atMs, ZZ.sequence), this.uploader.closeSegment("still", ZZ.sequence)
      }
      dropped(ZZ) {
        this.uploader.closeSegment("still", ZZ.sequence)
      }
      beacon() {
        var ZZ, fZ, QZ, aZ;
        const sZ = this.latest;
        if (this.stopped || null === sZ || sZ.atMs <= (null !== (ZZ = null === (fZ = this.manifest.contents.still) || void 0 === fZ ? void 0 : fZ.atMs) && void 0 !== ZZ ? ZZ : -1 / 0)) return;
        const GZ = (null === (QZ = this.queued) || void 0 === QZ ? void 0 : QZ.atMs) === sZ.atMs ? this.queued : null;
        if (null !== GZ && this.keepalive.isInFlight(ZQ)) return void this.manifest.setStill(sZ.atMs, GZ.sequence);
        const pZ = null !== (aZ = null === GZ || void 0 === GZ ? void 0 : GZ.sequence) && void 0 !== aZ ? aZ : this.nextSequence,
          yZ = this.uploader.peekTarget("still", pZ, 0);
        if (void 0 !== yZ)
          for (const rZ of [sZ.bytes, sZ.small])
            if (null !== rZ && this.sendBeacon(yZ, rZ)) return null === GZ && this.takeSequence(), void this.manifest.setStill(sZ.atMs, pZ)
      }
      sendBeacon(ZZ, fZ) {
        var QZ, aZ;
        const sZ = null !== (QZ = null === (aZ = this.relay) || void 0 === aZ ? void 0 : aZ.beacon({
          method: "POST",
          url: ZZ.url,
          fields: ZZ.fields
        }, fZ, ZQ, this.keepalive)) && void 0 !== QZ ? QZ : null;
        if (null !== sZ) return sZ;
        const {
          form: GZ,
          byteLength: pZ
        } = (0, jf.i)(ZZ, fZ, ZQ);
        return this.keepalive.sendUploadBeacon(ZZ.url, GZ, pZ)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ZZ = this.nextSequence++;
        return this.prefetchNext(), ZZ
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, ZQ, Bf)
      }
    }
    var QQ = QZ(7727),
      aQ = QZ(43368),
      sQ = QZ(43375),
      GQ = QZ(43387),
      pQ = QZ(10161),
      yQ = QZ(10163);

    function rQ(ZZ) {
      return 50 * Math.floor(ZZ / 50)
    }
    class NQ {
      constructor() {
        this.writer = new pQ.c((0, eZ.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ZZ, fZ, QZ) {
        null !== ZZ && (this.setActionBits(ZZ.getActionBits(), (0, eZ.e)()), this.setPointerLocked(ZZ.isPointerLocked(), (0, eZ.e)()), this.unsubscribers.push(ZZ.onKey(((ZZ, fZ, aZ, sZ, GZ, pZ) => {
          const yZ = (0, yQ.d)(ZZ);
          GZ || !QZ ? this.writer.writeKey(rQ(pZ), yZ, fZ, aZ, sZ) : 0 !== yZ && null === (0, yQ.h)(ZZ) && this.writer.writeKey(rQ(pZ), 0, fZ, aZ, sZ)
        })), ZZ.onActions(((ZZ, fZ) => {
          this.setActionBits(ZZ, fZ)
        })), ZZ.onPointerLock(((ZZ, fZ) => {
          this.setPointerLocked(ZZ, fZ)
        })))), this.unsubscribers.push((0, qf.fb)((() => {
          const ZZ = (0, qf.e)();
          this.writer.writeFrame((0, eZ.e)() - ZZ, ZZ), this.framesSinceFpsSample++, fZ()
        })))
      }
      writeState(ZZ, fZ) {
        this.writer.writeState((0, eZ.e)(), {
          backingWidth: ZZ.canvas.width,
          backingHeight: ZZ.canvas.height,
          cssWidth: ZZ.cssWidth,
          cssHeight: ZZ.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ZZ.renderer,
          pingMs: ZZ.pingMs,
          hidden: fZ,
          qualityLevel: ZZ.qualityLevel
        })
      }
      writeEvent(ZZ) {
        this.writer.writeEvent((0, eZ.e)(), ZZ)
      }
      sampleFps() {
        const ZZ = performance.now(),
          fZ = ZZ - this.lastFpsSampleMs,
          QZ = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ZZ, this.framesSinceFpsSample = 0, 0 === QZ || fZ <= 0 ? null : 1e3 * QZ / fZ
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ZZ = this.writer.chunkStartMs,
          fZ = (0, eZ.e)(),
          QZ = this.writer.takeChunk(fZ);
        return 0 !== this.actionBits && this.writer.writeActions(fZ, this.actionBits), this.pointerLocked && this.writer.writeEvent(fZ, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: QZ,
          startMs: ZZ,
          endMs: fZ
        }
      }
      stop() {
        for (const ZZ of this.unsubscribers) ZZ();
        this.unsubscribers = []
      }
      setPointerLocked(ZZ, fZ) {
        ZZ !== this.pointerLocked && (this.pointerLocked = ZZ, this.writer.writeEvent(fZ, ZZ ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ZZ, fZ) {
        ZZ !== this.actionBits && (this.actionBits = ZZ, this.writer.writeActions(rQ(fZ), ZZ))
      }
    }
    var gQ = QZ(43390);
    class IQ {
      constructor(ZZ, fZ) {
        var QZ;
        this.recording = ZZ, this.telemetry = new NQ, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const aZ = fZ.dryRun ? null : null !== (QZ = ZZ.partJoiner) && void 0 !== QZ ? QZ : null,
          sZ = null === aZ ? null : (0, jZ.f)(Qf(aZ)),
          pZ = fZ.dryRun ? new jf.d : new jf.h((0, XZ.e)().segmentUploadUrl, {
            relay: sZ
          }),
          yZ = fZ.dryRun ? function(ZZ) {
            var fZ, QZ, aZ, sZ;
            const pZ = GZ[ZZ],
              yZ = RZ("replayLowMemoryFps");
            return {
              ...pZ,
              maxFps: null !== (fZ = RZ("replayMaxFps")) && void 0 !== fZ ? fZ : pZ.maxFps,
              maxMacroblocks: null !== (QZ = RZ("replayMaxMacroblocks")) && void 0 !== QZ ? QZ : pZ.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (aZ = RZ("replayCaptureBudgetMs")) && void 0 !== aZ ? aZ : pZ.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (sZ = RZ("replayCaptureCostFloorMs")) && void 0 !== sZ ? sZ : pZ.captureFrameCostFloorMs,
              softwareEncoderPlatforms: mZ("replayEncoder", "software", "hardware", pZ.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: mZ("replayGrab", "videoFrame", "bitmap", pZ.videoFrameGrabPlatforms),
              streamGrabEngines: lZ(pZ.streamGrabEngines),
              lowMemoryVideo: null === yZ ? pZ.lowMemoryVideo : {
                ...pZ.lowMemoryVideo,
                maxFps: yZ
              }
            }
          }(fZ.platformType) : ZZ.videoConfig && (NZ = ZZ.videoConfig, gZ = fZ.platformType, {
            ...GZ[gZ],
            ...NZ
          });
        var NZ, gZ;
        const IZ = (0, Df.b)(yZ);
        this.videoConfig = yZ && (0, Df.d)(yZ), (0, Vf.i)((0, Df.h)(IZ) ? "video" : "dom_only", ZZ), this.manifest = new PZ(ZZ.recordingId, ZZ.uploadToken, !fZ.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ZZ.expiresAtMs - 6e4,
          onSend: ZZ => {
            var fZ;
            null === (fZ = this.journal) || void 0 === fZ || fZ.manifestSent(ZZ)
          },
          onListed: ZZ => {
            let {
              list: fZ,
              value: QZ
            } = ZZ;
            var aZ, sZ;
            if ("videoSegments" === fZ) null === (aZ = this.video.uploads) || void 0 === aZ || aZ.listed(QZ.sequence, null !== (sZ = QZ.parts) && void 0 !== sZ ? sZ : null);
            else if ("telemetrySegments" === fZ) {
              var GZ;
              null === (GZ = this.journal) || void 0 === GZ || GZ.telemetrySettled(QZ.sequence)
            } else {
              var pZ;
              null === (pZ = this.journal) || void 0 === pZ || pZ.domSettled(QZ.sequence)
            }
          }
        }), !fZ.dryRun && GQ.d.supported && (this.journal = new Gf(new GQ.d, ZZ, this.manifest.contents, (0, XZ.e)())), this.debug = function() {
          const ZZ = {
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
          return window.sessionReplayDebug = ZZ, ZZ
        }(), this.uploader = new Pf(pZ, ZZ.uploadToken, {
          ...Lf,
          maxBacklogBytes: wf[fZ.platformType],
          wait: ef
        }, {
          onUploaded: (ZZ, fZ) => {
            var QZ;
            this.debug.uploadedBytesByKind[ZZ.kind] = (null !== (QZ = this.debug.uploadedBytesByKind[ZZ.kind]) && void 0 !== QZ ? QZ : 0) + ZZ.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ZZ.meta, fZ, ZZ.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ZZ, fZ, QZ) => {
            var aZ;
            if (console.warn(`Session replay dropped a ${ZZ.kind} segment: ${fZ}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ZZ.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (aZ = this.video.uploads) || void 0 === aZ || aZ.dropped(ZZ.meta);
            else if ("still" === ZZ.meta.type) this.stills.dropped(ZZ.meta);
            else if ("telemetry" === ZZ.meta.type && null !== QZ) {
              var sZ;
              null === (sZ = this.journal) || void 0 === sZ || sZ.telemetrySettled(QZ)
            } else if ("dom" === ZZ.meta.type && null !== QZ) {
              var GZ;
              null === (GZ = this.journal) || void 0 === GZ || GZ.domSettled(QZ)
            }
          },
          onStopped: ZZ => {
            this.stop(`uploads refused: ${ZZ}`)
          }
        }), this.stills = new fQ(this.uploader, this.manifest, sZ), this.pageExit = new pf({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ZZ, fZ;
            null === (ZZ = this.dom) || void 0 === ZZ || ZZ.cut(), null === (fZ = this.dom) || void 0 === fZ || fZ.cutAfterNextBatch()
          },
          postToWorker: ZZ => {
            this.video.postToWorker(ZZ)
          },
          writeEvent: ZZ => {
            this.telemetry.writeEvent(ZZ)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ZZ;
            null === (ZZ = this.video.joiner) || void 0 === ZZ || ZZ.releaseAll()
          }
        }), this.video = new lf({
          recording: ZZ,
          videoConfig: this.videoConfig,
          joinerAccess: aZ,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: fZ.dryRun ? {
            logStats: !0 === OZ.j.getItem("replayLogStats")
          } : TZ,
          platformType: fZ.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, IZ);
        const CZ = fZ.dryRun ? function() {
          var ZZ;
          const fZ = null !== (ZZ = (0, FZ.f)() ? YZ.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ZZ ? ZZ : OZ.j.getItem("replayPostHogHost");
          return "string" === typeof fZ && fZ.length > 0 ? {
            apiHost: fZ,
            projectApiKey: "dry-run"
          } : null
        }() : ZZ.posthog;
        if (this.ownFpsMonitor = null === CZ ? new gQ.d({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, rZ.l.subscribe("sessionReplayLowFps", (ZZ => {
            let {
              low: fZ
            } = ZZ;
            this.isStopped || this.onLowFps(fZ)
          })), rZ.l.subscribe("sessionReplayStayProgress", (ZZ => {
            !this.isStopped && this.manifest.updateCurrentStay(ZZ) && this.manifest.sendSoon()
          })), rZ.l.subscribe("sessionReplayGameQuit", (ZZ => {
            let {
              reasons: fZ,
              gameName: QZ
            } = ZZ;
            fZ.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(QZ) && this.pageExit.sendManifest()
          })), null !== fZ.currentGame && (this.listStay(fZ.currentGame), rZ.l.jI("sessionReplayStayOpened", fZ.currentGame.gameNameWithVariation)), this.start(ZZ.expiresAtMs), this.dom = null, null !== CZ) {
          const QZ = new AZ(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ZZ => this.isStopped || this.pageExit.isHiding || document.hidden && !ZZ
          }, this.journal, new WZ.d, fZ.dryRun ? null : new kZ(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = QZ, (0, Yf.e)({
            recording: ZZ,
            posthog: CZ,
            videoStatus: this.video.videoStatus,
            dryRun: fZ.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ZZ => {
              QZ.add(ZZ)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.videoConfig) || void 0 === fZ ? void 0 : fZ.manifestIntervalMs) && void 0 !== ZZ ? ZZ : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ZZ) {
        const {
          lobbyName: fZ,
          ...QZ
        } = ZZ;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === fZ ? QZ : {
          ...QZ,
          lobbyName: fZ
        })
      }
      gameJoined(ZZ) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ZZ), rZ.l.jI("sessionReplayStayOpened", ZZ.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ZZ, fZ) {
        this.isStopped || (this.manifest.addCreatorGrant(ZZ, fZ), this.manifest.send())
      }
      onLowFps(ZZ) {
        this.lowFpsOpen = ZZ, ZZ && this.manifest.flagCurrentGame("lowFps")
      }
      start(ZZ) {
        const fZ = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ZZ;
          this.flushTelemetry(), null === (ZZ = this.dom) || void 0 === ZZ || ZZ.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ZZ - Date.now() - 6e4))), this.pageExit.listen(fZ), this.telemetry.attach((0, sQ.e)(), (() => {
          var ZZ;
          null === (ZZ = this.video.capture) || void 0 === ZZ || ZZ.onAfterRender()
        }), (0, pZ.z)(this.recording));
        for (const QZ of ["error", "unhandledrejection"]) window.addEventListener(QZ, (ZZ => {
          (0, aQ.c)(ZZ) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: fZ
        });
        (0, Df.c)((() => {
          this.video.onCellular()
        }), fZ), null !== this.journal && (0, QQ.e)(fZ)
      }
      stop(ZZ) {
        var fZ, QZ;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ZZ}`), this.debug.stoppedReason = ZZ, this.lifetime.abort();
          for (const ZZ of this.timers) clearTimeout(ZZ);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Yf.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (fZ = this.dom) || void 0 === fZ || fZ.cut(), null === (QZ = this.dom) || void 0 === QZ || QZ.close(), this.video.endVideo(), this.manifest.send(), (0, Vf.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ZZ, fZ;
        const QZ = this.video.canvasWatch.check();
        if (null === QZ) return;
        const {
          cssSize: aZ
        } = this.video.canvasWatch, sZ = (0, yZ.e)();
        this.telemetry.writeState({
          canvas: null !== (ZZ = QZ.backing) && void 0 !== ZZ ? ZZ : QZ.canvas,
          cssWidth: aZ.width,
          cssHeight: aZ.height,
          renderer: QZ.renderer,
          pingMs: sZ,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= xf && this.flushTelemetry();
        const GZ = this.telemetry.sampleFps(),
          pZ = document.hidden ? null : GZ;
        if (null === (fZ = this.ownFpsMonitor) || void 0 === fZ || fZ.addSample(pZ, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: pZ,
            pingMs: sZ
          }), null !== this.video.capture) {
          const {
            averageMs: ZZ,
            fps: fZ,
            grabPath: QZ
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ZZ,
            budgetFps: fZ,
            grabPath: QZ
          }
        }
      }
      onSegmentUploaded(ZZ, fZ, QZ) {
        var aZ;
        if ("video" === ZZ.type) null === (aZ = this.video.uploads) || void 0 === aZ || aZ.landed(ZZ, fZ);
        else if ("still" === ZZ.type) this.stills.landed(ZZ);
        else if ("dom" === ZZ.type) {
          var sZ;
          null === (sZ = this.journal) || void 0 === sZ || sZ.domLanded(fZ, ZZ.chunk), this.manifest.addDomSegment({
            sequence: fZ,
            ...ZZ.chunk
          })
        } else {
          var GZ;
          null === (GZ = this.journal) || void 0 === GZ || GZ.telemetryLanded(fZ, QZ, ZZ.startMs, ZZ.endMs), this.manifest.addTelemetrySegment(fZ, ZZ.startMs, ZZ.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ZZ,
          startMs: fZ,
          endMs: QZ
        } = this.telemetry.takeChunk(), aZ = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ZZ,
          meta: {
            type: "telemetry",
            startMs: fZ,
            endMs: QZ
          }
        });
        var sZ;
        null !== aZ && (null === (sZ = this.journal) || void 0 === sZ || sZ.telemetryQueued(aZ, ZZ, fZ, QZ));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39613: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      g: () => sZ,
      h: () => yZ,
      i: () => GZ,
      j: () => pZ
    });
    const aZ = 4194304,
      sZ = 16777216,
      GZ = 25,
      pZ = 4096,
      yZ = 8192
  },
  39610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      g: () => rZ,
      h: () => sZ,
      i: () => yZ,
      k: () => pZ,
      m: () => gZ,
      n: () => NZ,
      r: () => IZ
    });
    var aZ = QZ(39613);
    const sZ = "/v1/part",
      GZ = "/v1/finish",
      pZ = "/v1/release",
      yZ = "/v1/relay",
      rZ = aZ.d,
      NZ = 6e4,
      gZ = 15e3;

    function IZ(ZZ) {
      return Math.ceil(ZZ / 16384 * 1e3)
    }
  },
  10161: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => SZ,
      g: () => LZ
    });
    var aZ = QZ(10163);
    const sZ = 827609666,
      GZ = 2,
      pZ = 1,
      yZ = 13,
      rZ = 1,
      NZ = 2,
      gZ = 3,
      IZ = 4,
      CZ = 5,
      KZ = 7,
      vZ = 19,
      uZ = 6,
      qZ = 7,
      zZ = 7,
      hZ = 1,
      oZ = 2,
      nZ = 4,
      JZ = 65535,
      cZ = 10,
      bZ = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      AZ = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function WZ(ZZ) {
      return Math.max(0, Math.min(JZ, Math.round(ZZ)))
    }
    class SZ {
      constructor(ZZ) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ZZ)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - yZ
      }
      writeFrame(ZZ, fZ) {
        this.reserve(KZ);
        const QZ = this.view,
          aZ = this.length;
        QZ.setUint8(aZ, rZ), QZ.setUint32(aZ + 1, this.timeUnits(ZZ), !0), QZ.setUint16(aZ + 5, WZ(100 * fZ), !0), this.length += KZ
      }
      writeState(ZZ, fZ) {
        this.reserve(vZ);
        const QZ = this.view,
          aZ = this.length;
        QZ.setUint8(aZ, NZ), QZ.setUint32(aZ + 1, this.timeUnits(ZZ), !0), QZ.setUint16(aZ + 5, WZ(fZ.backingWidth), !0), QZ.setUint16(aZ + 7, WZ(fZ.backingHeight), !0), QZ.setUint16(aZ + 9, WZ(fZ.cssWidth), !0), QZ.setUint16(aZ + 11, WZ(fZ.cssHeight), !0), QZ.setUint16(aZ + 13, WZ(100 * fZ.devicePixelRatio), !0), QZ.setUint8(aZ + 15, bZ.indexOf(fZ.renderer)), QZ.setUint16(aZ + 16, null === fZ.pingMs ? JZ : WZ(Math.min(fZ.pingMs, JZ - 1)), !0), QZ.setUint8(aZ + 18, (fZ.hidden ? 1 : 0) | (7 & fZ.qualityLevel) << 1), this.length += vZ
      }
      writeEvent(ZZ, fZ) {
        this.reserve(uZ);
        const QZ = this.length;
        this.view.setUint8(QZ, gZ), this.view.setUint32(QZ + 1, this.timeUnits(ZZ), !0), this.view.setUint8(QZ + 5, AZ.indexOf(fZ)), this.length += uZ
      }
      writeActions(ZZ, fZ) {
        this.reserve(qZ);
        const QZ = this.length;
        this.view.setUint8(QZ, IZ), this.view.setUint32(QZ + 1, this.timeUnits(ZZ), !0), this.view.setUint16(QZ + 5, fZ, !0), this.length += qZ
      }
      writeKey(ZZ, fZ, QZ, aZ, sZ) {
        this.reserve(zZ);
        const GZ = this.length;
        this.view.setUint8(GZ, CZ), this.view.setUint32(GZ + 1, this.timeUnits(ZZ), !0), this.view.setUint8(GZ + 5, fZ), this.view.setUint8(GZ + 6, (QZ ? hZ : 0) | (aZ ? oZ : 0) | (sZ ? nZ : 0)), this.length += zZ
      }
      takeChunk(ZZ) {
        const fZ = this.buffer.slice(0, this.length);
        return this.startChunk(ZZ), fZ
      }
      startChunk(ZZ) {
        this.baseEpochMs = ZZ, this.view.setUint32(0, sZ, !0), this.view.setUint8(4, GZ), this.view.setFloat64(5, ZZ, !0), this.length = yZ
      }
      timeUnits(ZZ) {
        return Math.max(0, Math.round((ZZ - this.baseEpochMs) * cZ))
      }
      reserve(ZZ) {
        if (this.length + ZZ <= this.buffer.byteLength) return;
        const fZ = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(fZ).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = fZ, this.view = new DataView(fZ)
      }
    }

    function LZ(ZZ) {
      const fZ = new DataView(ZZ),
        QZ = ZZ.byteLength < yZ ? 0 : fZ.getUint8(4);
      if (QZ < pZ || QZ > GZ || fZ.getUint32(0, !0) !== sZ) throw new Error(`Not a version ${pZ}-${GZ} replay telemetry chunk`);
      const WZ = fZ.getFloat64(5, !0),
        SZ = {
          baseEpochMs: WZ,
          inputRecorded: QZ >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        LZ = ZZ => WZ + fZ.getUint32(ZZ, !0) / cZ;
      let eZ = yZ;
      for (; eZ < ZZ.byteLength;) {
        const ZZ = fZ.getUint8(eZ);
        if (ZZ === rZ) SZ.frames.push({
          atMs: LZ(eZ + 1),
          cpuFrameMs: fZ.getUint16(eZ + 5, !0) / 100
        }), eZ += KZ;
        else if (ZZ === NZ) {
          var MZ;
          const ZZ = fZ.getUint16(eZ + 16, !0),
            QZ = fZ.getUint8(eZ + 18);
          SZ.states.push({
            atMs: LZ(eZ + 1),
            backingWidth: fZ.getUint16(eZ + 5, !0),
            backingHeight: fZ.getUint16(eZ + 7, !0),
            cssWidth: fZ.getUint16(eZ + 9, !0),
            cssHeight: fZ.getUint16(eZ + 11, !0),
            devicePixelRatio: fZ.getUint16(eZ + 13, !0) / 100,
            renderer: null !== (MZ = bZ[fZ.getUint8(eZ + 15)]) && void 0 !== MZ ? MZ : "unknown",
            pingMs: ZZ === JZ ? null : ZZ,
            hidden: 1 === (1 & QZ),
            qualityLevel: QZ >> 1 & 7
          }), eZ += vZ
        } else if (ZZ === gZ) {
          var XZ;
          SZ.events.push({
            atMs: LZ(eZ + 1),
            event: null !== (XZ = AZ[fZ.getUint8(eZ + 5)]) && void 0 !== XZ ? XZ : "none"
          }), eZ += uZ
        } else if (ZZ === IZ && SZ.inputRecorded) SZ.actions.push({
          atMs: LZ(eZ + 1),
          bits: fZ.getUint16(eZ + 5, !0)
        }), eZ += qZ;
        else {
          if (ZZ !== CZ || !SZ.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ZZ} at byte ${eZ}`);
          {
            var dZ;
            const ZZ = fZ.getUint8(eZ + 6);
            SZ.keys.push({
              atMs: LZ(eZ + 1),
              code: null !== (dZ = aZ.c[fZ.getUint8(eZ + 5)]) && void 0 !== dZ ? dZ : aZ.c[0],
              down: 0 !== (ZZ & hZ),
              bound: 0 !== (ZZ & oZ),
              inPlay: 0 !== (ZZ & nZ)
            }), eZ += zZ
          }
        }
      }
      return SZ
    }
  },
  43296: (ZZ, fZ, QZ) => {
    function aZ() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function sZ(ZZ) {
      return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
    }

    function GZ(ZZ) {
      return ZZ instanceof ArrayBuffer
    }

    function pZ(ZZ) {
      return !!aZ() && Buffer.isBuffer(ZZ)
    }
    var yZ = QZ(43301).d,
      rZ = QZ(43303).c,
      NZ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    fZ.c = function(ZZ) {
      if (!sZ(ZZ) && !GZ(ZZ) && !pZ(ZZ)) throw new TypeError(NZ);
      var fZ = !1,
        QZ = !1;
      sZ(ZZ) ? fZ = !0 : GZ(ZZ) && (QZ = !0, ZZ = new Uint8Array(ZZ));
      var aZ, yZ, gZ, IZ = new rZ(ZZ),
        CZ = IZ.maxCompressedLength();
      if (fZ ? (aZ = new Uint8Array(CZ), gZ = IZ.compressToBuffer(aZ)) : QZ ? (aZ = new ArrayBuffer(CZ), yZ = new Uint8Array(aZ), gZ = IZ.compressToBuffer(yZ)) : (aZ = Buffer.alloc(CZ), gZ = IZ.compressToBuffer(aZ)), !aZ.slice) {
        var KZ = new Uint8Array(Array.prototype.slice.call(aZ, 0, gZ));
        if (fZ) return KZ;
        if (QZ) return KZ.buffer;
        throw new Error("Not implemented")
      }
      return aZ.slice(0, gZ)
    }
  },
  43303: (ZZ, fZ) => {
    var QZ = new Array(15);

    function aZ(ZZ, fZ) {
      return 506832829 * ZZ >>> fZ
    }

    function sZ(ZZ, fZ) {
      return ZZ[fZ] + (ZZ[fZ + 1] << 8) + (ZZ[fZ + 2] << 16) + (ZZ[fZ + 3] << 24)
    }

    function GZ(ZZ, fZ, QZ) {
      return ZZ[fZ] === ZZ[QZ] && ZZ[fZ + 1] === ZZ[QZ + 1] && ZZ[fZ + 2] === ZZ[QZ + 2] && ZZ[fZ + 3] === ZZ[QZ + 3]
    }

    function pZ(ZZ, fZ, QZ, aZ, sZ) {
      return QZ <= 60 ? (aZ[sZ] = QZ - 1 << 2, sZ += 1) : QZ < 256 ? (aZ[sZ] = 240, aZ[sZ + 1] = QZ - 1, sZ += 2) : (aZ[sZ] = 244, aZ[sZ + 1] = QZ - 1 & 255, aZ[sZ + 2] = QZ - 1 >>> 8, sZ += 3),
        function(ZZ, fZ, QZ, aZ, sZ) {
          var GZ;
          for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
        }(ZZ, fZ, aZ, sZ, QZ), sZ + QZ
    }

    function yZ(ZZ, fZ, QZ, aZ) {
      return aZ < 12 && QZ < 2048 ? (ZZ[fZ] = 1 + (aZ - 4 << 2) + (QZ >>> 8 << 5), ZZ[fZ + 1] = 255 & QZ, fZ + 2) : (ZZ[fZ] = 2 + (aZ - 1 << 2), ZZ[fZ + 1] = 255 & QZ, ZZ[fZ + 2] = QZ >>> 8, fZ + 3)
    }

    function rZ(ZZ, fZ, QZ, aZ) {
      for (; aZ >= 68;) fZ = yZ(ZZ, fZ, QZ, 64), aZ -= 64;
      return aZ > 64 && (fZ = yZ(ZZ, fZ, QZ, 60), aZ -= 60), yZ(ZZ, fZ, QZ, aZ)
    }

    function NZ(ZZ, fZ, yZ, NZ, gZ) {
      for (var IZ = 1; 1 << IZ <= yZ && IZ <= 14;) IZ += 1;
      var CZ = 32 - (IZ -= 1);
      "undefined" === typeof QZ[IZ] && (QZ[IZ] = new Uint16Array(1 << IZ));
      var KZ, vZ = QZ[IZ];
      for (KZ = 0; KZ < vZ.length; KZ++) vZ[KZ] = 0;
      var uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = fZ + yZ,
        SZ = fZ,
        LZ = fZ,
        eZ = !0;
      if (yZ >= 15)
        for (uZ = WZ - 15, zZ = aZ(sZ(ZZ, fZ += 1), CZ); eZ;) {
          nZ = 32, hZ = fZ;
          do {
            if (qZ = zZ, JZ = nZ >>> 5, nZ += 1, hZ = (fZ = hZ) + JZ, fZ > uZ) {
              eZ = !1;
              break
            }
            zZ = aZ(sZ(ZZ, hZ), CZ), oZ = SZ + vZ[qZ], vZ[qZ] = fZ - SZ
          } while (!GZ(ZZ, fZ, oZ));
          if (!eZ) break;
          gZ = pZ(ZZ, LZ, fZ - LZ, NZ, gZ);
          do {
            for (cZ = fZ, bZ = 4; fZ + bZ < WZ && ZZ[fZ + bZ] === ZZ[oZ + bZ];) bZ += 1;
            if (fZ += bZ, gZ = rZ(NZ, gZ, cZ - oZ, bZ), LZ = fZ, fZ >= uZ) {
              eZ = !1;
              break
            }
            vZ[aZ(sZ(ZZ, fZ - 1), CZ)] = fZ - 1 - SZ, oZ = SZ + vZ[AZ = aZ(sZ(ZZ, fZ), CZ)], vZ[AZ] = fZ - SZ
          } while (GZ(ZZ, fZ, oZ));
          if (!eZ) break;
          zZ = aZ(sZ(ZZ, fZ += 1), CZ)
        }
      return LZ < WZ && (gZ = pZ(ZZ, LZ, WZ - LZ, NZ, gZ)), gZ
    }

    function gZ(ZZ) {
      this.array = ZZ
    }
    gZ.prototype.maxCompressedLength = function() {
      var ZZ = this.array.length;
      return 32 + ZZ + Math.floor(ZZ / 6)
    }, gZ.prototype.compressToBuffer = function(ZZ) {
      var fZ, QZ = this.array,
        aZ = QZ.length,
        sZ = 0,
        GZ = 0;
      for (GZ = function(ZZ, fZ, QZ) {
          do {
            fZ[QZ] = 127 & ZZ, (ZZ >>>= 7) > 0 && (fZ[QZ] += 128), QZ += 1
          } while (ZZ > 0);
          return QZ
        }(aZ, ZZ, GZ); sZ < aZ;) GZ = NZ(QZ, sZ, fZ = Math.min(aZ - sZ, 65536), ZZ, GZ), sZ += fZ;
      return GZ
    }, fZ.c = gZ
  },
  43301: (ZZ, fZ) => {
    var QZ = [0, 255, 65535, 16777215, 4294967295];

    function aZ(ZZ, fZ, QZ, aZ, sZ) {
      var GZ;
      for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
    }

    function sZ(ZZ, fZ, QZ, aZ) {
      var sZ;
      for (sZ = 0; sZ < aZ; sZ++) ZZ[fZ + sZ] = ZZ[fZ - QZ + sZ]
    }

    function GZ(ZZ) {
      this.array = ZZ, this.pos = 0
    }
    GZ.prototype.readUncompressedLength = function() {
      for (var ZZ, fZ, QZ = 0, aZ = 0; aZ < 32 && this.pos < this.array.length;) {
        if (ZZ = this.array[this.pos], this.pos += 1, (fZ = 127 & ZZ) << aZ >>> aZ !== fZ) return -1;
        if (QZ |= fZ << aZ, ZZ < 128) return QZ;
        aZ += 7
      }
      return -1
    }, GZ.prototype.uncompressToBuffer = function(ZZ) {
      for (var fZ, GZ, pZ, yZ, rZ = this.array, NZ = rZ.length, gZ = this.pos, IZ = 0; gZ < rZ.length;)
        if (fZ = rZ[gZ], gZ += 1, 0 === (3 & fZ)) {
          if ((GZ = 1 + (fZ >>> 2)) > 60) {
            if (gZ + 3 >= NZ) return !1;
            pZ = GZ - 60, GZ = 1 + ((GZ = rZ[gZ] + (rZ[gZ + 1] << 8) + (rZ[gZ + 2] << 16) + (rZ[gZ + 3] << 24)) & QZ[pZ]), gZ += pZ
          }
          if (gZ + GZ > NZ) return !1;
          aZ(rZ, gZ, ZZ, IZ, GZ), gZ += GZ, IZ += GZ
        } else {
          switch (3 & fZ) {
            case 1:
              GZ = 4 + (fZ >>> 2 & 7), yZ = rZ[gZ] + (fZ >>> 5 << 8), gZ += 1;
              break;
            case 2:
              if (gZ + 1 >= NZ) return !1;
              GZ = 1 + (fZ >>> 2), yZ = rZ[gZ] + (rZ[gZ + 1] << 8), gZ += 2;
              break;
            case 3:
              if (gZ + 3 >= NZ) return !1;
              GZ = 1 + (fZ >>> 2), yZ = rZ[gZ] + (rZ[gZ + 1] << 8) + (rZ[gZ + 2] << 16) + (rZ[gZ + 3] << 24), gZ += 4
          }
          if (0 === yZ || yZ > IZ) return !1;
          sZ(ZZ, IZ, yZ, GZ), IZ += GZ
        } return !0
    }, fZ.d = GZ
  },
  42033: ZZ => {
    ZZ.exports = function(ZZ, fZ, QZ, aZ) {
      var sZ = self || window;
      try {
        try {
          var GZ;
          try {
            GZ = new sZ.Blob([ZZ])
          } catch (NZ) {
            (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
          }
          var pZ = sZ.URL || sZ.webkitURL,
            yZ = pZ.createObjectURL(GZ),
            rZ = new sZ[fZ](yZ, QZ);
          return pZ.revokeObjectURL(yZ), rZ
        } catch (NZ) {
          return new sZ[fZ]("data:application/javascript,".concat(encodeURIComponent(ZZ)), QZ)
        }
      } catch (NZ) {
        if (!aZ) throw Error("Inline worker is not supported");
        return new sZ[fZ](aZ, QZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);