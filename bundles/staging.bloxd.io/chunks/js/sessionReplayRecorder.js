export const id = 74;
export const ids = [74];
export const modules = {
  43228: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      SessionReplayRecorder: () => bx
    });
    const sw = {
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
      Kw = {
        ...sw,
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
      ow = {
        desktop: sw,
        mobile: {
          ...Kw,
          maxFps: 5
        },
        tablet: Kw
      };
    var vw = xw(6292),
      Ow = xw(1851),
      Ww = xw(17),
      Sw = xw(39856);
    const Cw = [2, 4, 9, 3],
      Hw = vw.g,
      bw = [Hw.MouseInteraction, Hw.MouseMove, Hw.TouchMove],
      mw = [Hw.MouseMove, Hw.MouseInteraction, Hw.Scroll, Hw.ViewportResize, Hw.Input, Hw.TouchMove, Hw.MediaInteraction, Hw.Drag],
      Dw = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Yw(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return !1;
      const dw = ww.timestamp;
      return "number" === typeof dw && dw > 0 && dw <= 864e13
    }

    function tw(ww) {
      var dw;
      return ww.type === vw.e.IncrementalSnapshot ? null === (dw = ww.data) || void 0 === dw ? void 0 : dw.source : void 0
    }
    class Mw {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ww) {
        this.eventCount++;
        const dw = tw(ww);
        this.timestamps.push(ww.timestamp), this.active.push(function(ww) {
          var dw;
          return mw.includes(tw(ww)) || ww.type === vw.e.Custom && (null === (dw = ww.data) || void 0 === dw ? void 0 : dw.tag) === vw.q.active
        }(ww));
        const xw = function(ww) {
          var dw;
          const xw = ww.data;
          if (ww.type === vw.e.Custom && "$json_ld" === (null === xw || void 0 === xw ? void 0 : xw.tag)) return;
          const sw = "string" === typeof(null === xw || void 0 === xw ? void 0 : xw.href) ? xw.href.trim() : void 0,
            Kw = "string" === typeof(null === xw || void 0 === xw || null === (dw = xw.payload) || void 0 === dw ? void 0 : dw.href) ? xw.payload.href.trim() : void 0;
          return sw || Kw || void 0
        }(ww);
        xw && this.addUrl(xw), dw === Hw.MouseInteraction && Cw.includes(ww.data.type) && this.clickCount++, dw === Hw.Input && this.keypressCount++, bw.includes(dw) && this.mouseActivityCount++;
        const sw = ww.data;
        if (ww.type === vw.e.Plugin && "rrweb/console@1" === (null === sw || void 0 === sw ? void 0 : sw.plugin)) {
          var Kw;
          const ww = Dw.get(null === (Kw = sw.payload) || void 0 === Kw ? void 0 : Kw.level);
          "warn" === ww ? this.consoleWarnCount++ : "error" === ww ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ww) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ww,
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
      addUrl(ww) {
        const dw = ww.slice(0, Sw.l);
        this.firstUrl ??= dw, this.urls.size < Sw.j && !this.urls.has(dw) && this.urlsLength + dw.length <= Sw.h && (this.urls.add(dw), this.urlsLength += dw.length)
      }
      activeMs() {
        var ww;
        const dw = this.timestamps.map(((ww, dw) => dw)).sort(((ww, dw) => this.timestamps[ww] - this.timestamps[dw]));
        let xw = 0,
          sw = null,
          Kw = 0;
        for (const vw of dw) {
          const ww = this.timestamps[vw],
            dw = this.active[vw],
            Ow = !sw || dw && !sw.isActive || sw.isActive && Kw + 5e3 < ww;
          var ow;
          if (Kw = dw ? ww : Kw, Ow) null !== (ow = sw) && void 0 !== ow && ow.isActive && (xw += Math.max(1, sw.end - sw.start)), sw = {
            start: ww,
            end: ww,
            isActive: dw
          };
          else sw.end = ww
        }
        return null !== (ww = sw) && void 0 !== ww && ww.isActive && (xw += Math.max(1, sw.end - sw.start)), Math.floor(xw)
      }
    }
    const nw = Sw.g / 3;
    class Vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ww, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Mw, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ww) {
        const dw = ww.events.filter(Yw),
          xw = dw.map((dw => JSON.stringify([ww.windowId, dw]) + "\n"));
        if (0 === xw.length) return [];
        const sw = [],
          Kw = xw.reduce(((ww, dw) => ww + dw.length), 0);
        !this.isEmpty && this.chars + Kw > this.chunkChars && sw.push(this.finish());
        let ow = !1;
        return dw.forEach(((ww, dw) => {
          const Kw = xw[dw];
          !this.isEmpty && this.chars + Kw.length > this.chunkChars && (sw.push(this.finish()), ow = !1), ow || (this.counter.addMessage(), ow = !0), this.counter.addEvent(ww), this.lines.push(Kw), this.chars += Kw.length, this.startMs = Math.min(this.startMs, ww.timestamp), this.endMs = Math.max(this.endMs, ww.timestamp), this.holdsSnapshot ||= ww.type === vw.e.FullSnapshot || ww.type === vw.e.Meta
        })), sw.filter((ww => null !== ww))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: ww,
          endMs: dw,
          counter: xw,
          holdsSnapshot: sw,
          chunkIndex: Kw,
          tailedChars: ow
        } = this, vw = {
          text: this.lines.join(""),
          startMs: ww,
          endMs: dw,
          counter: xw,
          holdsSnapshot: sw,
          chunkIndex: Kw,
          tailedChars: ow
        };
        return this.reset(), vw
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > nw) return null;
        const ww = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ww
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Mw, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Iw(ww) {
      let {
        text: dw
      } = ww;
      return dw.length <= nw
    }

    function Nw(ww) {
      const {
        text: dw,
        startMs: xw,
        endMs: sw,
        counter: Kw,
        chunkIndex: ow,
        tailedChars: vw
      } = ww;
      return vw !== dw.length && Iw(ww) ? {
        chunkIndex: ow,
        fromChar: vw,
        text: dw.slice(vw),
        startMs: xw,
        endMs: sw,
        summary: Kw.finish(0)
      } : null
    }

    function Pw(ww, dw) {
      let {
        startMs: xw,
        endMs: sw,
        counter: Kw,
        holdsSnapshot: ow
      } = ww, {
        bytes: vw,
        inflatedBytes: Ow
      } = dw;
      return vw.byteLength > Sw.e || Ow > Sw.g ? (console.warn(`Session replay: dropped a ${Ow}-byte page recording chunk, over the size limits`), null) : {
        bytes: vw,
        startMs: xw,
        endMs: sw,
        summary: Kw.finish(Ow),
        holdsSnapshot: ow
      }
    }
    var yw = xw(43230);
    class Ew {
      constructor(ww, dw, xw, sw, Kw) {
        this.uploader = ww, this.timing = dw, this.journal = xw, this.packer = sw, this.exit = Kw, this.writer = new Vw, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ww) {
        this.pack(this.writer.add(ww)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const dw = this.journal;
        null === dw || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ww = this.writer.takeTail();
          null !== ww && dw.domTail(ww)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ww = this.writer.finish();
        this.pack(null === ww ? [] : [ww])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ww = this.packing[this.packing.length - 1];
        return void 0 !== ww ? new Promise((dw => {
          const xw = ww.onQueued;
          ww.onQueued = () => {
            null === xw || void 0 === xw || xw(), dw()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ww) {
        const dw = ww.filter((ww => {
            const dw = function(ww) {
              let {
                text: dw
              } = ww;
              return dw.length <= Sw.g || (console.warn(`Session replay: dropped a page recording chunk of ${dw.length} characters, over the size limits`), !1)
            }(ww);
            var xw;
            dw || (null === (xw = this.journal) || void 0 === xw || xw.domTailDropped(ww.chunkIndex));
            return dw
          })),
          xw = this.journalWorks() && dw.every((ww => Iw(ww))) && this.packing.every((ww => ww.journalled));
        if (this.timing.packsNow(xw)) {
          for (const ww of dw) this.packing.push({
            text: ww,
            packed: null,
            journalled: this.tailHolds(ww)
          });
          for (const ww of [...this.packing]) this.packHere(ww);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const sw of dw) {
          const ww = null === this.journal ? null : Nw(sw);
          null !== ww && this.journal.domTail(ww);
          const dw = {
            text: sw,
            packed: null,
            journalled: this.tailHolds(sw)
          };
          this.packing.push(dw), this.packer.pack(sw.text).then((ww => {
            dw.packed = ww, this.queuePacked()
          }), (() => {
            this.packHere(dw), this.queuePacked()
          }))
        }
      }
      packHere(ww) {
        const dw = this.packing.indexOf(ww);
        if (!(dw < 0)) try {
          ww.packed ??= (0, yw.c)(ww.text.text)
        } catch (Kw) {
          var xw, sw;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Kw), this.packing.splice(dw, 1), null === (xw = this.journal) || void 0 === xw || xw.domTailDropped(ww.text.chunkIndex), null === (sw = ww.onQueued) || void 0 === sw || sw.call(ww)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ww) {
        return this.journalWorks() && Iw(ww)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ww,
            packed: dw,
            onQueued: xw
          } = this.packing.shift();
          this.enqueue(ww.chunkIndex, Pw(ww, dw)), null === xw || void 0 === xw || xw()
        }
      }
      enqueue(ww, dw) {
        var xw, sw;
        if (null === dw) return void(null === (sw = this.journal) || void 0 === sw || sw.domTailDropped(ww));
        const {
          startMs: Kw,
          endMs: ow,
          summary: vw,
          holdsSnapshot: Ow
        } = dw, Ww = dw.bytes.buffer, Sw = {
          startMs: Kw,
          endMs: ow,
          byteLength: Ww.byteLength,
          summary: vw
        }, Cw = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Ww,
          meta: {
            type: "dom",
            chunk: Sw
          },
          dropLast: Ow
        };
        if (null !== (xw = this.exit) && void 0 !== xw && xw.takes(Ww.byteLength)) return void this.exit.send(Cw, ww);
        const Hw = this.uploader.enqueue(Cw);
        var bw, mw;
        null === Hw ? null === (bw = this.journal) || void 0 === bw || bw.domTailDropped(ww) : null === (mw = this.journal) || void 0 === mw || mw.domQueued(Hw, Ww, Sw, ww)
      }
    }
    var fw = xw(43249),
      Jw = xw(43270),
      pw = xw(6768),
      Tw = xw(43257),
      Uw = xw(10262),
      iw = xw(43264),
      aw = xw(43282),
      Aw = xw(43291),
      jw = xw(43298);

    function hw() {
      return (0, iw.c)().manifestUrl
    }
    const qw = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class uw {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = dw, this.sendEnabled = xw, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...qw,
          ...sw
        };
        const Kw = Math.round((0, Tw.c)());
        this.manifest = {
          recordingId: ww,
          startedAtMs: Kw,
          endedAtMs: Kw,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ww, dw, xw) {
        const sw = {
            sequence: ww,
            ...dw,
            startMs: Math.round(dw.startMs),
            endMs: Math.round(dw.endMs),
            ...null === xw ? {} : {
              parts: xw
            }
          },
          Kw = this.manifest.videoSegments.findIndex((dw => dw.sequence === ww)); - 1 === Kw ? this.manifest.videoSegments.push(sw) : this.manifest.videoSegments[Kw] = sw, this.sendSoon()
      }
      setStill(ww, dw) {
        var xw, sw;
        ww > (null !== (xw = null === (sw = this.manifest.still) || void 0 === sw ? void 0 : sw.atMs) && void 0 !== xw ? xw : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ww),
          sequence: dw
        }, this.sendSoon())
      }
      addTelemetrySegment(ww, dw, xw) {
        this.manifest.telemetrySegments.push({
          sequence: ww,
          startMs: Math.round(dw),
          endMs: Math.round(xw)
        }), this.sendSoon()
      }
      addDomSegment(ww) {
        this.pendingDom.add(ww), this.sendSoon(2e3)
      }
      addCreatorGrant(ww, dw) {
        this.creatorGrants.set(ww, dw)
      }
      gameJoined(ww) {
        this.gameLeft(), this.manifest.games.push({
          ...ww,
          joinedAtMs: Math.round((0, Tw.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ww) {
        const dw = this.manifest.games.at(-1);
        return !(!dw || (null === ww ? null !== dw.leftAtMs : dw.gameNameWithVariation !== ww)) && (dw.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ww) {
        const dw = this.manifest.games.at(-1);
        dw && null === dw.leftAtMs && (dw[ww] = !0)
      }
      updateCurrentStay(ww) {
        var dw, xw, sw;
        const Kw = this.manifest.games.at(-1);
        if (!Kw || null !== Kw.leftAtMs) return !1;
        const ow = (0, Uw.k)(Kw.furthestStep, ww.furthestStep),
          vw = Math.max(null !== (dw = Kw.unboundKeyPresses) && void 0 !== dw ? dw : 0, null !== (xw = ww.unboundKeyPresses) && void 0 !== xw ? xw : 0);
        return (ow !== Kw.furthestStep || vw !== (null !== (sw = Kw.unboundKeyPresses) && void 0 !== sw ? sw : 0)) && (void 0 !== ow && (Kw.furthestStep = ow), vw > 0 && (Kw.unboundKeyPresses = vw), !0)
      }
      gameLeft() {
        const ww = this.manifest.games.at(-1);
        ww && null === ww.leftAtMs && (ww.leftAtMs = Math.round((0, Tw.c)()))
      }
      sendSoon() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ww, (() => []))
      }
      sendShortly(ww) {
        this.schedule(1e3, ww)
      }
      send() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var dw;
        if (this.sending) return void(this.queuedSend = rw(null !== (dw = this.queuedSend) && void 0 !== dw ? dw : [], ww));
        const xw = this.prepareSend(ww);
        null !== xw && (this.sending = !0, this.postInTurn(xw).then((ww => {
          this.sending = !1, this.retries = "retryLater" === ww ? this.retries + 1 : 0;
          const dw = this.queuedSend;
          null !== dw ? (this.queuedSend = null, this.send(dw)) : "retryLater" === ww && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: xw
          }
          of null !== (dw = this.prepareSend(ww)) && void 0 !== dw ? dw : []) {
          var dw;
          aw.e.sendBeacon(hw(), JSON.stringify(xw)) || (0, Aw.d)(hw(), xw)
        }
      }
      async postInTurn(ww) {
        for (const {
            request: dw,
            items: xw
          }
          of ww) {
          const ww = await (0, Aw.d)(hw(), dw);
          if ("retryLater" === ww) return ww;
          for (const dw of xw) dw.ack("uploaded" === ww);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ww, dw) {
        const xw = Date.now() + ww;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= xw) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const sw = setTimeout((() => {
          this.send(dw())
        }), ww);
        this.sendTimer = {
          timer: sw,
          dueMs: xw
        }
      }
      prepareSend(ww) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, Tw.c)());
        const dw = this.pendingItems(ww);
        return this.options.onSend({
          ...this.manifest,
          games: dw.flatMap((ww => "games" === ww.list ? [ww.value] : []))
        }), (0, jw.b)(this.requestBase(this.manifest.endedAtMs), dw)
      }
      requestBase(ww) {
        const {
          recordingId: dw,
          startedAtMs: xw,
          still: sw
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: dw,
            startedAtMs: xw,
            endedAtMs: ww,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === sw ? {} : {
              still: sw
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ww) {
        const dw = [];
        for (const sw of this.creatorGrants.values()) this.ackedGrants.has(sw) || dw.push({
          list: "creatorGrants",
          value: sw,
          ack: () => {
            this.ackedGrants.add(sw)
          }
        });
        for (const sw of this.manifest.games) {
          const ww = JSON.stringify(sw);
          this.ackedGames.get(sw) !== ww && dw.push({
            list: "games",
            value: {
              ...sw
            },
            ack: () => {
              this.ackedGames.set(sw, ww)
            }
          })
        }
        for (const sw of this.manifest.videoSegments) this.ackedVideo.get(sw.sequence) !== sw && dw.push({
          list: "videoSegments",
          value: sw,
          ack: ww => {
            this.ackedVideo.set(sw.sequence, sw), ww && this.options.onListed({
              list: "videoSegments",
              value: sw
            })
          }
        });
        const xw = new Set;
        for (const sw of this.manifest.telemetrySegments) xw.add(sw.sequence), this.ackedTelemetry.has(sw) || dw.push({
          list: "telemetrySegments",
          value: sw,
          ack: ww => {
            this.ackedTelemetry.add(sw), ww && this.options.onListed({
              list: "telemetrySegments",
              value: sw
            })
          }
        });
        for (const sw of this.pendingDom) dw.push({
          list: "domSegments",
          value: sw,
          ack: ww => {
            this.pendingDom.delete(sw), ww && this.options.onListed({
              list: "domSegments",
              value: sw
            })
          }
        });
        for (const sw of rw([], ww)) xw.has(sw.sequence) || dw.push({
          list: "telemetrySegments",
          value: sw,
          ack: () => {}
        });
        return dw
      }
    }

    function rw(ww, dw) {
      const xw = [...ww];
      for (const sw of dw) xw.some((ww => ww.sequence === sw.sequence)) || xw.push({
        sequence: sw.sequence,
        startMs: Math.round(sw.startMs),
        endMs: Math.round(sw.endMs)
      });
      return xw
    }
    class lw {
      constructor(ww, dw, xw, sw) {
        this.manifest = ww, this.uploader = dw, this.journal = xw, this.leaving = sw
      }
      takes(ww) {
        return this.leaving() && ww <= Jw.c
      }
      send(ww, dw) {
        var xw;
        const sw = this.uploader.takeSequence("dom"),
          {
            chunk: Kw
          } = ww.meta;
        null === (xw = this.journal) || void 0 === xw || xw.domQueued(sw, ww.bytes, Kw, dw);
        const ow = this.manifest.requestBase(Math.max(Math.round((0, Tw.c)()), Kw.endMs)),
          vw = {
            ...ow,
            manifest: {
              ...ow.manifest,
              domSegments: [{
                sequence: sw,
                ...Kw
              }]
            },
            domChunks: [(0, pw.h)(new Uint8Array(ww.bytes))]
          };
        (0, Aw.d)(hw(), vw).then((dw => {
          var xw;
          "uploaded" === dw ? null === (xw = this.journal) || void 0 === xw || xw.domSettled(sw) : this.uploader.enqueue({
            ...ww,
            sequence: sw
          })
        }))
      }
    }
    var kw = xw(6423),
      Qw = xw(106),
      Rw = xw(113),
      zw = xw(30),
      ew = xw(7896);
    const Gw = {
      logStats: !1
    };

    function Fw(ww) {
      const dw = zw.k.getItem(ww);
      return "number" === typeof dw && Number.isFinite(dw) ? dw : null
    }

    function Zw(ww, dw, xw, sw) {
      const Kw = zw.k.getItem(ww);
      return Kw === dw ? [(0, Qw.getOperatingSystem)()] : Kw === xw ? [] : sw
    }

    function Xw(ww) {
      const dw = zw.k.getItem("replayGrab");
      return "stream" === dw ? [(0, kw.c)()] : "videoFrame" === dw || "bitmap" === dw ? [] : ww
    }
    var Bw = xw(39849),
      Lw = xw(1600),
      gw = xw(43300),
      wd = xw(43306);

    function dd(ww) {
      return `replayJoiner/${ww}`
    }
    class xd {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aw.e;
        this.baseUrl = ww, this.keepalive = dw
      }
      postPart(ww, dw) {
        const xw = (0, gw.e)(ww, dw),
          sw = Bw.l + (0, Bw.r)(xw.size);
        return this.post(Bw.g, xw, xw.size, sw, ww.sequence)
      }
      finish(ww) {
        const dw = JSON.stringify(ww);
        return this.post(Bw.e, dw, (0, aw.h)(dw), 2 * Bw.l, ww.sequence)
      }
      release(ww) {
        return !this.keepalive.isInFlight(dd(ww.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Bw.i}`, JSON.stringify(ww))
      }
      async post(ww, dw, xw, sw, Kw) {
        const ow = `${this.baseUrl}${ww}`,
          vw = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: dw,
            signal: (0, Lw.q)(sw)
          },
          Ow = xw <= aw.c ? await this.keepalive.fetch(ow, vw, xw, dd(Kw)) : await fetch(ow, vw);
        if (!Ow.ok) throw new wd.d(`Part joiner ${ww} failed with ${Ow.status}`, Ow.status);
        return await Ow.json()
      }
    }

    function sd(ww) {
      return {
        releaseUrl: `${ww.url}${Bw.i}`,
        token: ww.token,
        relay: {
          url: `${ww.url}${Bw.h}`,
          maxBytes: Bw.f
        }
      }
    }
    var Kd = xw(7910);

    function od(ww) {
      return {
        ...ww,
        videoSegments: [],
        telemetrySegments: [],
        games: ww.games.map((ww => ({
          ...ww
        })))
      }
    }
    class vd {
      constructor(ww, dw, xw, sw) {
        var Kw;
        this.journal = ww, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: dw.recordingId,
          uploadToken: dw.uploadToken,
          expiresAtMs: dw.expiresAtMs,
          nextVideoSequence: 0,
          manifest: od(xw),
          endpoints: sw,
          lateUploadUntilMs: dw.expiresAtMs + Jw.g,
          ...void 0 === dw.partJoiner ? {} : {
            partJoiner: sd(dw.partJoiner)
          }
        }, null === (Kw = navigator.locks) || void 0 === Kw || Kw.request((0, Kd.u)(dw.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ww) {
        this.record.manifest = od(ww), this.putRecording()
      }
      videoQueued(ww, dw) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, dw + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ww, dw)
      }
      videoPartLanded(ww, dw, xw) {
        this.landedVideo.set(ww, {
          segmentId: ww,
          ...dw
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ww,
          ...dw
        }, xw)
      }
      telemetryQueued(ww, dw, xw, sw) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ww,
          startMs: xw,
          endMs: sw,
          bytes: dw
        })
      }
      videoUploaded(ww) {
        this.journal.removeVideoChunks(this.record.recordingId, ww)
      }
      videoSettled(ww) {
        this.landedVideo.delete(ww), this.journal.removeVideo(this.record.recordingId, ww)
      }
      telemetryLanded(ww, dw, xw, sw) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ww,
          startMs: xw,
          endMs: sw,
          bytes: dw,
          landed: !0
        })
      }
      telemetrySettled(ww) {
        this.journal.removeTelemetry(this.record.recordingId, ww)
      }
      domQueued(ww, dw, xw, sw) {
        var Kw;
        this.record.nextDomSequence = Math.max(null !== (Kw = this.record.nextDomSequence) && void 0 !== Kw ? Kw : 0, ww + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ww,
          chunk: xw,
          bytes: dw
        }, sw)
      }
      domTail(ww) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ww
        })
      }
      domTailDropped(ww) {
        this.journal.removeDomTail(this.record.recordingId, ww)
      }
      domLanded(ww, dw) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ww,
          chunk: dw,
          bytes: null
        })
      }
      domSettled(ww) {
        this.journal.removeDom(this.record.recordingId, ww)
      }
      timelineQueued(ww) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ww.uuid,
          event: ww
        })
      }
      timelineSettled(ww) {
        this.journal.removeTimeline(this.record.recordingId, ww)
      }
      setMarker() {
        zw.k.setItem(Kd.n, !0)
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
    class Od {
      constructor(ww) {
        this.deps = ww, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ww) {
        document.addEventListener("visibilitychange", (() => {
          const ww = document.hidden;
          this.deps.writeEvent(ww ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ww
          }), ww ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ww
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ww
        }), window.addEventListener("pagehide", (ww => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ww.persisted || this.deps.releaseJoined()
        }), {
          signal: ww
        })
      }
      flushTelemetryOnExit() {
        const ww = performance.now();
        ww - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ww)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ww => {
          let {
            sequence: dw,
            meta: xw
          } = ww;
          return "telemetry" === xw.type ? [{
            sequence: dw,
            startMs: xw.startMs,
            endMs: xw.endMs
          }] : []
        }))
      }
    }
    var Wd = xw(42081),
      Sd = xw.n(Wd);

    function Cd() {
      return Sd()('/*! For license information please see sessionReplayVideo.worker.49c95164.worker.js.LICENSE.txt */\n(()=>{var ww={13:()=>{}},dw={};function xw(sw){var Kw=dw[sw];if(void 0!==Kw)return Kw.exports;var ow=dw[sw]={exports:{}};return ww[sw](ow,ow.exports,xw),ow.exports}(()=>{var ww,dw=Object.getPrototypeOf?ww=>Object.getPrototypeOf(ww):ww=>ww.__proto__;xw.t=function(sw,Kw){if(1&Kw&&(sw=this(sw)),8&Kw)return sw;if("object"===typeof sw&&sw){if(4&Kw&&sw.__esModule)return sw;if(16&Kw&&"function"===typeof sw.then)return sw}var ow=Object.create(null);xw.r(ow);var vw={};ww=ww||[null,dw({}),dw([]),dw(dw)];for(var Ow=2&Kw&&sw;"object"==typeof Ow&&!~ww.indexOf(Ow);Ow=dw(Ow))Object.getOwnPropertyNames(Ow).forEach((ww=>vw[ww]=()=>sw[ww]));return vw.default=()=>sw,xw.d(ow,vw),ow}})(),xw.d=(ww,dw)=>{for(var sw in dw)xw.o(dw,sw)&&!xw.o(ww,sw)&&Object.defineProperty(ww,sw,{enumerable:!0,get:dw[sw]})},xw.o=(ww,dw)=>Object.prototype.hasOwnProperty.call(ww,dw),xw.r=ww=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ww,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ww,"__esModule",{value:!0})};let sw=Date.now()-performance.now();function Kw(){const ww=performance.now(),dw=Date.now();return Math.abs(dw-(ww+sw))>20&&(sw=dw-ww),ww+sw}class ow{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ww){const dw=Kw()-ww;(dw<this.offsetMs||dw-this.offsetMs>1e3)&&(this.offsetMs=dw)}recordingMs(ww){return ww/1e3+this.offsetMs}}const vw=[66,88,70,80];function Ow(ww){return 8+ww}function Ww(ww){const dw=new Uint8Array(function(ww){return ww.reduce(((ww,dw)=>ww+Ow(dw.bytes.byteLength)),9)}(ww)),xw=new DataView(dw.buffer);dw.set(vw,0),xw.setUint8(4,1),xw.setUint32(5,ww.length,!0);let sw=9,Kw=9+8*ww.length;for(const ow of ww)xw.setUint32(sw,Math.max(0,Math.round(ow.offsetMs)),!0),xw.setUint32(sw+4,ow.bytes.byteLength,!0),dw.set(new Uint8Array(ow.bytes),Kw),sw+=8,Kw+=ow.bytes.byteLength;return dw.buffer}const Sw=[...[.7,.6,.5,.42,.35].map((ww=>({width:640,quality:ww}))),{width:480,quality:.35},{width:360,quality:.35}],Cw=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function Hw(){return new bw(Sw,28e3)}class bw{constructor(ww,dw){this.steps=ww,this.targetBytes=dw,this.index=0}get step(){return this.steps[this.index]}record(ww){ww>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ww<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class mw{constructor(ww){this.post=ww,this.full=Hw(),this.small=new bw(Cw,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ww,dw){if(this.due(ww.timestamp))try{this.start(Dw(ww,ww.displayWidth,ww.displayHeight,this.full.step.width),null,dw)}catch(xw){this.fail(xw)}}offerEncoded(ww,dw,xw,sw){if(this.due(xw))try{this.start(ww,dw.slice(0),sw)}catch(Kw){this.fail(Kw)}}due(ww){return!(this.failed||this.encoding||ww-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ww,!0)}start(ww,dw,xw){const sw=Dw(ww,ww.width,ww.height,this.small.step.width);this.encoding=!0,this.encode(ww,dw,sw,xw).finally((()=>{this.encoding=!1}))}async encode(ww,dw,xw,sw){try{const[Kw,ow]=await Promise.all([null!==dw&&void 0!==dw?dw:this.encodeFull(ww),xw.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(ow.size);const vw=ow.size<=8192?await ow.arrayBuffer():null;this.post({type:"still",bytes:Kw,small:vw,atMs:sw},null===vw?[Kw]:[Kw,vw])}catch(Kw){this.fail(Kw)}}async encodeFull(ww){const dw=await ww.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(dw.size),dw.arrayBuffer()}fail(ww){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ww)}}function Dw(ww,dw,xw,sw){const Kw=Math.min(sw,dw),ow=Math.max(1,Math.round(xw*Kw/dw)),vw=new OffscreenCanvas(Kw,ow),Ow=vw.getContext("2d");if(null===Ow)throw new Error("no 2D context");return Ow.drawImage(ww,0,0,Kw,ow),vw}class Yw{constructor(ww,dw){this.plan=ww,this.post=dw,this.ladder=Hw(),this.clock=new ow,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new mw(dw)}handleFrame(ww,dw,xw){if(this.clock.noteArrival(dw/1e3),this.stopped||this.encoding||this.hidden)return void ww.close();const sw=this.clock.recordingMs(dw),Kw=this.pack,ow=null===Kw||this.endsPack(Kw,sw)?this.ladder.step.width:Kw.maxWidth;let vw;try{if(vw=Dw(ww,ww.width,ww.height,ow),function(ww){const dw=Dw(ww,ww.width,ww.height,16),xw=dw.getContext("2d");if(null===xw)return!1;const{data:sw}=xw.getImageData(0,0,dw.width,dw.height);for(let Kw=0;Kw<sw.length;Kw+=4)if(0!==sw[Kw]||0!==sw[Kw+1]||0!==sw[Kw+2])return!1;return!0}(vw))return void(null!==Kw&&this.endsPack(Kw,sw)&&this.flush())}catch(Ow){return void this.fail(Ow)}finally{ww.close()}this.encoding=!0,this.encode(vw,{atMs:sw,timestampUs:dw,maxWidth:ow,generation:this.generation},xw).finally((()=>{this.encoding=!1}))}setHidden(ww){this.hidden=ww,ww&&this.flush()}flush(){this.generation++;const ww=this.pack;if(this.pack=null,null===ww||0===ww.frames.length)return;const dw=this.nextJournalId++,xw=Ww(ww.frames);this.post({type:"videoSegmentOpened",journalId:dw}),this.post({type:"videoPart",journalId:dw,index:0,bytes:xw,meta:{startMs:ww.startMs,endMs:ww.lastMs+ww.frameMs,width:ww.width,height:ww.height,codec:"jpeg"},completeUntilUs:ww.lastUs,completeUntilIndex:null},[xw]),this.post({type:"videoSegmentClosed",journalId:dw,parts:1})}endsPack(ww,dw){return dw-ww.startMs>=this.plan.segmentDurationMs||ww.frames.length>=this.plan.maxFrames}async encode(ww,dw,xw){try{const sw=await ww.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});dw.maxWidth===this.ladder.step.width&&this.ladder.record(sw.size);const Kw=await sw.arrayBuffer();if(this.stopped)return;null===xw||this.hidden||dw.generation!==this.generation?null===xw&&null!==this.pack&&this.endsPack(this.pack,dw.atMs)&&this.flush():this.add(Kw,dw,xw,ww),this.still.offerEncoded(ww,Kw,dw.timestampUs,dw.atMs)}catch(sw){this.fail(sw)}}add(ww,dw,xw,sw){var Kw;let{atMs:ow,timestampUs:vw,maxWidth:Ww}=dw;const Sw=Ow(ww.byteLength),Cw=this.pack;if(null!==Cw&&(Cw.width!==sw.width||Cw.height!==sw.height||this.endsPack(Cw,ow)||Cw.bytes+Sw>this.plan.maxBytes)&&this.flush(),9+Sw>this.plan.maxBytes)return;const Hw=null!==(Kw=this.pack)&&void 0!==Kw?Kw:{startMs:ow,lastMs:ow,lastUs:vw,frameMs:0,maxWidth:Ww,width:sw.width,height:sw.height,bytes:9,frames:[]};Hw.frames.push({offsetMs:ow-Hw.startMs,bytes:ww}),Hw.bytes+=Sw,Hw.lastMs=ow,Hw.lastUs=vw,Hw.frameMs=1e3/xw,this.pack=Hw}fail(ww){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ww instanceof Error?ww.message:String(ww)}`}))}}const tw="bloxdSessionReplayTails";const Mw=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function nw(ww){return new Promise(((dw,xw)=>{ww.onsuccess=()=>{dw(ww.result)},ww.onerror=()=>{xw(ww.error)}}))}function Vw(ww){return new Promise(((dw,xw)=>{ww.oncomplete=()=>{dw()},ww.onerror=()=>{xw(ww.error)},ww.onabort=()=>{var dw;xw(null!==(dw=ww.error)&&void 0!==dw?dw:new Error("IndexedDB transaction aborted"))}}))}function Iw(ww){return IDBKeyRange.bound([ww],[ww,[]])}function Nw(ww,dw){return IDBKeyRange.bound([ww,dw],[ww,dw,[]])}class Pw{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ww){this.write(["recordings"],(dw=>{dw.objectStore("recordings").put(ww)}))}putVideoSequence(ww,dw,xw){this.write(["recordings","videoSequences"],(sw=>{sw.objectStore("recordings").put(ww),sw.objectStore("videoSequences").put({recordingId:ww.recordingId,segmentId:dw,sequence:xw})}))}appendVideo(ww,dw){this.write(["videoHeaders","videoChunks"],(xw=>{xw.objectStore("videoHeaders").put(ww);const sw=xw.objectStore("videoChunks");for(const ww of dw)sw.put(ww)}))}putVideoProgress(ww,dw){this.write(["videoProgress","videoChunks"],(xw=>{if(xw.objectStore("videoProgress").put(ww),dw>0){const{recordingId:sw,segmentId:Kw}=ww;xw.objectStore("videoChunks").delete(IDBKeyRange.bound([sw,Kw,0],[sw,Kw,dw],!1,!0))}}))}removeVideoChunks(ww,dw){this.write(["videoChunks"],(xw=>{xw.objectStore("videoChunks").delete(Nw(ww,dw))}))}removeVideo(ww,dw){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(xw=>{xw.objectStore("videoHeaders").delete([ww,dw]),xw.objectStore("videoChunks").delete(Nw(ww,dw)),xw.objectStore("videoSequences").delete([ww,dw]),xw.objectStore("videoProgress").delete([ww,dw])}))}putTelemetry(ww){this.write(["telemetry"],(dw=>{dw.objectStore("telemetry").put(ww)}))}removeTelemetry(ww,dw){this.write(["telemetry"],(xw=>{xw.objectStore("telemetry").delete([ww,dw])}))}putDom(ww){this.write(["dom"],(dw=>{dw.objectStore("dom").put(ww)}))}queueDom(ww,dw,xw){this.write(["recordings","dom","domTail"],(sw=>{sw.objectStore("recordings").put(ww),sw.objectStore("dom").put(dw),sw.objectStore("domTail").delete(Nw(dw.recordingId,xw))}),(sw=>{console.warn(`Session replay couldn\'t journal page recording chunk ${dw.sequence}; a closing tab may lose it.`,sw),this.write(["recordings","domTail"],(sw=>{sw.objectStore("recordings").put(ww),sw.objectStore("domTail").delete(Nw(dw.recordingId,xw))}))}))}putDomTail(ww){this.tailRecordings.add(ww.recordingId),this.write(["domTail"],(dw=>{dw.objectStore("domTail").put(ww)}))}removeDomTail(ww,dw){this.write(["domTail"],(xw=>{xw.objectStore("domTail").delete(Nw(ww,dw))}))}removeDom(ww,dw){this.write(["dom"],(xw=>{xw.objectStore("dom").delete([ww,dw])}))}putTimeline(ww){this.write(["timeline"],(dw=>{dw.objectStore("timeline").put(ww)}))}removeTimeline(ww,dw){0!==dw.length&&this.write(["timeline"],(xw=>{const sw=xw.objectStore("timeline");for(const Kw of dw)sw.delete([ww,Kw])}))}async listRecordings(){const ww=await this.open();return await nw(ww.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ww){const dw=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),xw=Iw(ww.recordingId),sw=ww=>nw(dw.objectStore(ww).getAll(xw)),[Kw,ow,vw,Ow,Ww,Sw,Cw,Hw]=await Promise.all([sw("videoHeaders"),sw("videoChunks"),sw("videoSequences"),sw("videoProgress"),sw("telemetry"),sw("dom"),sw("domTail"),sw("timeline")]);return{recording:ww,telemetry:Ww,dom:Sw,domTails:Cw,timeline:Hw,video:Kw.map((ww=>{var dw,xw,sw;return{header:ww,sequence:null!==(dw=null===(xw=vw.find((dw=>dw.segmentId===ww.segmentId)))||void 0===xw?void 0:xw.sequence)&&void 0!==dw?dw:null,progress:null!==(sw=Ow.find((dw=>dw.segmentId===ww.segmentId)))&&void 0!==sw?sw:null,chunks:ow.filter((dw=>dw.segmentId===ww.segmentId))}}))}}async deleteRecording(ww){const dw=(await this.open()).transaction([...Mw],"readwrite");dw.objectStore("recordings").delete(ww);for(const xw of Mw.slice(1))dw.objectStore(xw).delete(Iw(ww));await Vw(dw)}async forgetSent(ww,dw){const xw=(await this.open()).transaction([...Mw],"readwrite"),{recordingId:sw}=ww;xw.objectStore("recordings").put(ww);for(const Kw of dw.videoSegmentIds)xw.objectStore("videoHeaders").delete([sw,Kw]),xw.objectStore("videoChunks").delete(Nw(sw,Kw)),xw.objectStore("videoSequences").delete([sw,Kw]),xw.objectStore("videoProgress").delete([sw,Kw]);for(const Kw of dw.telemetrySequences)xw.objectStore("telemetry").delete([sw,Kw]);for(const Kw of dw.domSequences)xw.objectStore("dom").delete([sw,Kw]);for(const Kw of dw.domTailChunks)xw.objectStore("domTail").delete(Nw(sw,Kw));for(const Kw of dw.timelineUuids)xw.objectStore("timeline").delete([sw,Kw]);await Vw(xw)}write(ww,dw){let xw=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ww=>{this.fail(ww)};if(this.failed)return;const sw=sw=>{try{var Kw;const ow=sw.transaction(ww,"readwrite");dw(ow),null===(Kw=ow.commit)||void 0===Kw||Kw.call(ow),Vw(ow).catch(xw)}catch(ow){xw(ow)}};null===this.db?this.open().then(sw,(ww=>{this.fail(ww)})):sw(this.db)}fail(ww){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ww),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ww=ww=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ww)};try{const dw=this.db.transaction(["domTail"],"readwrite");for(const ww of this.tailRecordings)dw.objectStore("domTail").delete(Iw(ww));Vw(dw).catch(ww)}catch(dw){ww(dw)}}open(){return this.opening??=new Promise(((ww,dw)=>{const xw=indexedDB.open(tw,5);xw.onupgradeneeded=ww=>{const dw=xw.result;ww.oldVersion<1&&(dw.createObjectStore("recordings",{keyPath:"recordingId"}),dw.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),dw.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),dw.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),dw.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ww.oldVersion<2&&dw.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ww.oldVersion<3&&dw.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ww.oldVersion<4&&dw.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),dw.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let sw=!1;xw.onblocked=()=>{sw=!0,dw(new Error("An older tab holds the upload journal at an earlier version"))},xw.onsuccess=()=>{sw?xw.result.close():(this.db=xw.result,this.db.onversionchange=()=>{var ww;this.dropTails(),null===(ww=this.db)||void 0===ww||ww.close(),this.db=null,this.opening=null},ww(xw.result))},xw.onerror=()=>{dw(xw.error)}})),this.opening}}const yw=.56,Ew=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:yw},{fpsScale:.5,areaScale:yw},{fpsScale:1/3,areaScale:yw},{fpsScale:1/6,areaScale:yw},{fpsScale:0,areaScale:yw}];function fw(ww,dw){const{maxFps:xw,maxMacroblocks:sw}=ww;return{maxFps:Math.max(Math.min(2,xw),Math.round(xw*dw.fpsScale)),maxMacroblocks:Math.max(Math.min(510,sw),Math.floor(sw*dw.areaScale))}}class Jw{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ew.length-1;this.lowestLevel=ww,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ew[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ww){this.firstSampleMs??=ww.nowMs;const dw=null!==ww.pingMs&&ww.pingMs>300,xw=ww.nowMs-this.firstSampleMs>=3e4;xw&&(null!==ww.gameFps&&ww.gameFps<24||dw)?this.gameStrugglingSinceMs??=ww.nowMs:this.gameStrugglingSinceMs=null,xw&&ww.encoderBackpressureDrops>0?this.backpressureSinceMs??=ww.nowMs:this.backpressureSinceMs=null;const sw=null!==this.backpressureSinceMs&&ww.nowMs-this.backpressureSinceMs>=3e3,Kw=sw||null!==this.gameStrugglingSinceMs&&ww.nowMs-this.gameStrugglingSinceMs>=1e4,ow=this.steppedDownForGameFps?45:24,vw=0===ww.encoderBackpressureDrops&&!dw&&(null===ww.gameFps||ww.gameFps>=ow);return Kw?(this.healthySinceMs=null,this.level<this.lowestLevel&&ww.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ww.nowMs,this.lastChangeReason=sw?"encoderBackpressure":dw?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):vw&&0!==this.level?(this.healthySinceMs??=ww.nowMs,ww.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ww.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function pw(ww,dw){return ww.width===dw.width&&ww.height===dw.height}function Tw(ww){return Math.max(2,2*Math.floor(ww/2))}function Uw(ww){return Math.ceil(ww.width/16)*Math.ceil(ww.height/16)}function iw(ww,dw,xw){const sw=ww.bitrate*Uw(dw)/ww.maxMacroblocks;return xw*Math.min(ww.bitrate,Math.max(ww.minBitrate,sw/xw))}class aw{constructor(ww){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ww}setMaxFps(ww){const dw=1e3/ww;this.nextDueMs+=dw-this.intervalMs,this.intervalMs=dw}shouldKeep(ww){return!(ww<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ww-this.nextDueMs>this.intervalMs?ww+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Aw=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],jw=["variable","constant"],hw=["realtime","quality"],qw=["quality","realtime"];class uw{constructor(){this.canvas=null,this.context=null}scale(ww,dw){if(ww.displayWidth===dw.width&&ww.displayHeight===dw.height)return ww;return this.contextFor(dw).drawImage(ww,0,0,dw.width,dw.height),new VideoFrame(this.canvas,{timestamp:ww.timestamp,alpha:"discard"})}contextFor(ww){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ww.width,ww.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ww.width&&this.canvas.height===ww.height||(this.canvas.width=ww.width,this.canvas.height=ww.height),this.context}}function rw(ww){if(!ww)throw new Error("Assertion failed.")}const lw=Math.PI/180,kw=(Math.PI,[1,0,0,0,1,0,0,0,1]),Qw=ww=>{const dw=ww*lw,xw=Math.round(Math.cos(dw)),sw=Math.round(Math.sin(dw));return[xw,sw,0,-sw,xw,0,0,0,1]},Rw=(ww,dw)=>[1,0,0,0,1,0,ww,dw,1],zw=(ww,dw)=>{const xw=new Array(9);for(let sw=0;sw<3;sw++)for(let Kw=0;Kw<3;Kw++)xw[3*sw+Kw]=ww[3*sw]*dw[Kw]+ww[3*sw+1]*dw[3+Kw]+ww[3*sw+2]*dw[6+Kw];return xw},ew=ww=>ww&&ww[ww.length-1],Gw=ww=>ww>=0&&ww<2**32,Fw=ww=>{let dw=0;for(;0===ww.readBits(1)&&dw<32;)dw++;if(dw>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<dw)-1+ww.readBits(dw)},Zw=ww=>{const dw=Fw(ww);return 0===(1&dw)?-(dw>>1):dw+1>>1},Xw=ww=>ww.constructor===Uint8Array?ww:ArrayBuffer.isView(ww)?new Uint8Array(ww.buffer,ww.byteOffset,ww.byteLength):new Uint8Array(ww),Bw=ww=>ww.constructor===DataView?ww:ArrayBuffer.isView(ww)?new DataView(ww.buffer,ww.byteOffset,ww.byteLength):new DataView(ww),Lw="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const dw=new Uint8Array(3*ww.length);let xw=0;for(let sw=0;sw<ww.length;sw++){let Kw=ww.charCodeAt(sw);if(Kw<128)dw[xw++]=Kw;else if(Kw<2048)dw[xw++]=192|Kw>>6,dw[xw++]=128|63&Kw;else if(Kw<55296||Kw>57343)dw[xw++]=224|Kw>>12,dw[xw++]=128|Kw>>6&63,dw[xw++]=128|63&Kw;else{const ow=sw+1<ww.length?ww.charCodeAt(sw+1):0;Kw<56320&&ow>=56320&&ow<=57343?(Kw=65536+(Kw-55296<<10)+(ow-56320),sw++,dw[xw++]=240|Kw>>18,dw[xw++]=128|Kw>>12&63,dw[xw++]=128|Kw>>6&63,dw[xw++]=128|63&Kw):(dw[xw++]=239,dw[xw++]=191,dw[xw++]=189)}}return dw.slice(0,xw)}},gw=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Lw),wd={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},dd={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},xd={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},sd=ww=>!ww||null==ww.primaries&&null==ww.transfer&&null==ww.matrix&&null==ww.fullRange,Kd=ww=>ww instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ww instanceof SharedArrayBuffer||ArrayBuffer.isView(ww);class od{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ww;const dw=new Promise((dw=>{let xw=!1;ww=()=>{xw||(dw(),this.pending--,xw=!0)}})),xw=this.currentPromise;return this.currentPromise=dw,this.pending++,await xw,ww}}const vd=()=>{let ww,dw;return{promise:new Promise(((xw,sw)=>{ww=xw,dw=sw})),resolve:ww,reject:dw}},Od=ww=>{throw new Error(`Unexpected value: ${ww}`)},Wd=(ww,dw,xw,sw)=>{xw>>>=0,xw&=16777215,sw?(ww.setUint8(dw,255&xw),ww.setUint8(dw+1,xw>>>8&255),ww.setUint8(dw+2,xw>>>16&255)):(ww.setUint8(dw,xw>>>16&255),ww.setUint8(dw+1,xw>>>8&255),ww.setUint8(dw+2,255&xw))},Sd="und",Cd=ww=>{let dw=0;for(;0!==ww;)ww&=ww-1,dw++;return dw},Hd=/^[a-z]{3}$/,bd=1e6*(1+Number.EPSILON);const md=(async()=>{})().constructor,Dd=ww=>ww instanceof md||ww instanceof Promise||"function"===typeof ww?.then,Yd=function*(ww){for(const dw in ww){const xw=ww[dw];void 0!==xw&&(yield{key:dw,value:xw})}},td=ww=>"number"===typeof ww&&!Number.isNaN(ww),cd=ww=>{rw(Number.isInteger(ww.num)),rw(Number.isInteger(ww.den)),rw(0!==ww.den);let dw=Math.abs(ww.num),xw=Math.abs(ww.den);for(;0!==xw;){const ww=dw%xw;dw=xw,xw=ww}const sw=dw||1;return{num:ww.num/sw,den:ww.den/sw}};new Map,new Map;const Md=ww=>Array.isArray(ww)?ww:[ww];class nd{constructor(){this._listeners=new Map}on(ww,dw,xw){this._listeners.has(ww)||this._listeners.set(ww,new Set);const sw={fn:dw,once:xw?.once??!1};return this._listeners.get(ww).add(sw),()=>{this._listeners.get(ww)?.delete(sw)}}_emit(){for(var ww=arguments.length,dw=new Array(ww),xw=0;xw<ww;xw++)dw[xw]=arguments[xw];const[sw,Kw]=dw,ow=this._listeners.get(sw);if(ow)for(const Ow of ow){try{Ow.fn(Kw)}catch(vw){console.error(vw)}Ow.once&&ow.delete(Ow)}}}const Vd=ww=>null!==ww&&"object"===typeof ww&&Object.getPrototypeOf(ww)===Object.prototype&&Object.values(ww).every((ww=>"string"===typeof ww));class Id{constructor(ww,dw){if(this.data=ww,this.mimeType=dw,!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof dw)throw new TypeError("mimeType must be a string.")}}class Nd{constructor(ww,dw,xw,sw){if(this.data=ww,this.mimeType=dw,this.name=xw,this.description=sw,!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==dw&&"string"!==typeof dw)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==xw&&"string"!==typeof xw)throw new TypeError("name, when provided, must be a string.");if(void 0!==sw&&"string"!==typeof sw)throw new TypeError("description, when provided, must be a string.")}}class Pd{constructor(ww){this.bytes=ww,this.pos=0}seekToByte(ww){this.pos=8*ww}readBit(){const ww=Math.floor(this.pos/8),dw=this.bytes[ww]??0,xw=7-(7&this.pos),sw=(dw&1<<xw)>>xw;return this.pos++,sw}readBits(ww){if(1===ww)return this.readBit();let dw=0;for(let xw=0;xw<ww;xw++)dw<<=1,dw|=this.readBit();return dw}writeBits(ww,dw){const xw=this.pos+ww;for(let sw=this.pos;sw<xw;sw++){const ww=Math.floor(sw/8);let Kw=this.bytes[ww];const ow=7-(7&sw);Kw&=~(1<<ow),Kw|=(dw&1<<xw-sw-1)>>xw-sw-1<<ow,this.bytes[ww]=Kw}this.pos=xw}copyBits(ww,dw){let xw=0;for(;xw<ww-7;xw+=8)this.writeBits(8,dw.readBits(8));const sw=ww-xw;sw>0&&this.writeBits(sw,dw.readBits(sw))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ww=this.pos/8,dw=this.bytes[ww]??0;return this.pos+=8,dw}skipBits(ww){this.pos+=ww}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ww=new Pd(this.bytes);return ww.pos=this.pos,ww}}const yd=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Ed=[-1,1,2,3,4,5,6,8],fd=ww=>{const dw=5===ww.objectType||29===ww.objectType,xw=29===ww.objectType,sw=dw?ww.outputSampleRate/2:ww.outputSampleRate,Kw=xw?1:ww.outputNumberOfChannels,ow=Ed.indexOf(Kw);if(-1===ow)throw new TypeError(`Unsupported number of channels: ${ww.outputNumberOfChannels}`);let vw=16;ww.objectType>=32&&(vw+=6),15===Td(sw)&&(vw+=24),dw&&(vw+=9,15===Td(ww.outputSampleRate)&&(vw+=24));const Ow=Math.ceil(vw/8),Ww=new Uint8Array(Ow),Sw=new Pd(Ww);return Jd(Sw,ww.objectType),pd(Sw,sw),Sw.writeBits(4,ow),dw&&(pd(Sw,ww.outputSampleRate),Jd(Sw,2)),Sw.writeBits(3,0),Ww},Jd=(ww,dw)=>{dw<32?ww.writeBits(5,dw):(ww.writeBits(5,31),ww.writeBits(6,dw-32))},pd=(ww,dw)=>{const xw=Td(dw);ww.writeBits(4,xw),15===xw&&ww.writeBits(24,dw)},Td=ww=>{const dw=yd.indexOf(ww);return-1===dw?15:dw};var Ud;!function(ww){ww[ww.Silent=0]="Silent",ww[ww.Errors=1]="Errors",ww[ww.Warnings=2]="Warnings",ww[ww.Info=3]="Info"}(Ud||(Ud={}));class id{constructor(){}static get level(){return id._level}static set level(ww){if(ww!==Ud.Silent&&ww!==Ud.Errors&&ww!==Ud.Warnings&&ww!==Ud.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");id._level=ww}static get _emitter(){return id._emitterInstance??=new nd}static on(ww,dw,xw){return id._emitter.on(ww,dw,xw)}static _error(){for(var ww=arguments.length,dw=new Array(ww),xw=0;xw<ww;xw++)dw[xw]=arguments[xw];id._emitter._emit("error",dw),id._level>=Ud.Errors&&console.error(...dw)}static _warn(){for(var ww=arguments.length,dw=new Array(ww),xw=0;xw<ww;xw++)dw[xw]=arguments[xw];id._emitter._emit("warn",dw),id._level>=Ud.Warnings&&console.warn(...dw)}static _info(){for(var ww=arguments.length,dw=new Array(ww),xw=0;xw<ww;xw++)dw[xw]=arguments[xw];id._emitter._emit("info",dw),id._level>=Ud.Info&&console.info(...dw)}}id._level=Ud.Info,id._emitterInstance=null;const Ad=[48e3,44100,32e3],jd=[24e3,22050,16e3],hd="Mediabunny v1.61.3";var qd,ud;!function(ww){ww[ww.NON_IDR_SLICE=1]="NON_IDR_SLICE",ww[ww.SLICE_DPA=2]="SLICE_DPA",ww[ww.SLICE_DPB=3]="SLICE_DPB",ww[ww.SLICE_DPC=4]="SLICE_DPC",ww[ww.IDR=5]="IDR",ww[ww.SEI=6]="SEI",ww[ww.SPS=7]="SPS",ww[ww.PPS=8]="PPS",ww[ww.AUD=9]="AUD",ww[ww.SPS_EXT=13]="SPS_EXT"}(qd||(qd={})),function(ww){ww[ww.RASL_N=8]="RASL_N",ww[ww.RASL_R=9]="RASL_R",ww[ww.BLA_W_LP=16]="BLA_W_LP",ww[ww.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ww[ww.VPS_NUT=32]="VPS_NUT",ww[ww.SPS_NUT=33]="SPS_NUT",ww[ww.PPS_NUT=34]="PPS_NUT",ww[ww.AUD_NUT=35]="AUD_NUT",ww[ww.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ww[ww.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(ud||(ud={}));const rd=function*(ww){let dw=0,xw=-1;for(;dw<ww.length-2;){const sw=ww.indexOf(0,dw);if(-1===sw||sw>=ww.length-2)break;dw=sw;let Kw=0;dw+3<ww.length&&0===ww[dw+1]&&0===ww[dw+2]&&1===ww[dw+3]?Kw=4:0===ww[dw+1]&&1===ww[dw+2]&&(Kw=3),0!==Kw?(-1!==xw&&dw>xw&&(yield{offset:xw,length:dw-xw}),xw=dw+Kw,dw=xw):dw++}-1!==xw&&xw<ww.length&&(yield{offset:xw,length:ww.length-xw})},ld=ww=>31&ww,kd=ww=>{const dw=[],xw=ww.length;for(let sw=0;sw<xw;sw++)sw+2<xw&&0===ww[sw]&&0===ww[sw+1]&&3===ww[sw+2]?(dw.push(0,0),sw+=2):dw.push(ww[sw]);return new Uint8Array(dw)},Qd=(new Uint8Array([0,0,0,1]),(ww,dw)=>{const xw=ww.reduce(((ww,xw)=>ww+dw+xw.byteLength),0),sw=new Uint8Array(xw);let Kw=0;for(const ow of ww){const ww=new DataView(sw.buffer,sw.byteOffset,sw.byteLength);switch(dw){case 1:ww.setUint8(Kw,ow.byteLength);break;case 2:ww.setUint16(Kw,ow.byteLength,!1);break;case 3:Wd(ww,Kw,ow.byteLength,!1);break;case 4:ww.setUint32(Kw,ow.byteLength,!1)}Kw+=dw,sw.set(ow,Kw),Kw+=ow.byteLength}return sw}),Rd=ww=>{try{const dw=[],xw=[],sw=[];for(const Ow of rd(ww)){const Kw=ww.subarray(Ow.offset,Ow.offset+Ow.length),ow=ld(Kw[0]);ow===qd.SPS?dw.push(Kw):ow===qd.PPS?xw.push(Kw):ow===qd.SPS_EXT&&sw.push(Kw)}if(0===dw.length)return null;if(0===xw.length)return null;const Kw=dw[0],ow=ed(Kw);rw(null!==ow);const vw=100===ow.profileIdc||110===ow.profileIdc||122===ow.profileIdc||144===ow.profileIdc;return{configurationVersion:1,avcProfileIndication:ow.profileIdc,profileCompatibility:ow.constraintFlags,avcLevelIndication:ow.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:dw,pictureParameterSets:xw,chromaFormat:vw?ow.chromaFormatIdc:null,bitDepthLumaMinus8:vw?ow.bitDepthLumaMinus8:null,bitDepthChromaMinus8:vw?ow.bitDepthChromaMinus8:null,sequenceParameterSetExt:vw?sw:null}}catch(dw){return id._error("Error building AVC Decoder Configuration Record:",dw),null}},zd={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},ed=ww=>{try{const dw=kd(ww),xw=new Pd(dw);xw.skipBits(1),xw.skipBits(2);if(7!==xw.readBits(5))return null;const sw=xw.readAlignedByte(),Kw=xw.readAlignedByte(),ow=xw.readAlignedByte();Fw(xw);let vw=1,Ow=0,Ww=0,Sw=0;if(100===sw||110===sw||122===sw||244===sw||44===sw||83===sw||86===sw||118===sw||128===sw){vw=Fw(xw),3===vw&&(Sw=xw.readBits(1)),Ow=Fw(xw),Ww=Fw(xw),xw.skipBits(1);if(xw.readBits(1))for(let ww=0;ww<(3!==vw?8:12);ww++){if(xw.readBits(1)){const dw=ww<6?16:64;let sw=8,Kw=8;for(let ww=0;ww<dw;ww++){if(0!==Kw){Kw=(sw+Zw(xw)+256)%256}sw=0===Kw?sw:Kw}}}}Fw(xw);const Cw=Fw(xw);if(0===Cw)Fw(xw);else if(1===Cw){xw.skipBits(1),Zw(xw),Zw(xw);const ww=Fw(xw);for(let dw=0;dw<ww;dw++)Zw(xw)}Fw(xw),xw.skipBits(1);const Hw=Fw(xw),bw=Fw(xw),mw=16*(Hw+1),Dw=16*(bw+1);let Yw=mw,tw=Dw;const Mw=xw.readBits(1);Mw||xw.skipBits(1),xw.skipBits(1);if(xw.readBits(1)){const ww=Fw(xw),dw=Fw(xw),sw=Fw(xw),Kw=Fw(xw);let ow,Ow;if(0===(0===Sw?vw:0))ow=1,Ow=2-Mw;else{ow=3===vw?1:2,Ow=(1===vw?2:1)*(2-Mw)}Yw-=ow*(ww+dw),tw-=Ow*(sw+Kw)}let nw=2,Vw=2,Iw=2,Nw=0,Pw={num:1,den:1},yw=null,Ew=null,fw=null,Jw=null;const pw=xw.pos;if(xw.readBits(1)){if(xw.readBits(1)){const ww=xw.readBits(8);if(255===ww)Pw={num:xw.readBits(16),den:xw.readBits(16)};else{const dw=zd[ww];dw&&(Pw=dw)}}xw.readBits(1)&&xw.skipBits(1);if(xw.readBits(1)){xw.skipBits(3),Nw=xw.readBits(1);xw.readBits(1)&&(nw=xw.readBits(8),Vw=xw.readBits(8),Iw=xw.readBits(8))}xw.readBits(1)&&(Fw(xw),Fw(xw));xw.readBits(1)&&(xw.skipBits(32),xw.skipBits(32),xw.skipBits(1));const ww=xw.readBits(1);ww&&Gd(xw);const dw=xw.readBits(1);dw&&Gd(xw),(ww||dw)&&xw.skipBits(1),xw.skipBits(1),fw=xw.pos,Jw=xw.readBits(1),Jw&&(xw.skipBits(1),Fw(xw),Fw(xw),Fw(xw),Fw(xw),yw=Fw(xw),Ew=Fw(xw))}if(null===yw){rw(null===Ew);if(44!==sw&&86!==sw&&100!==sw&&110!==sw&&122!==sw&&244!==sw||!(16&Kw)){const ww=Hw+1,dw=(2-Mw)*(bw+1),xw=yx.find((ww=>ww.level>=ow))??ew(yx),sw=Math.min(Math.floor(xw.maxDpbMbs/(ww*dw)),16);yw=sw,Ew=sw}else yw=0,Ew=0}return rw(null!==Ew),{emulationUnpreventedBytes:dw,profileIdc:sw,constraintFlags:Kw,levelIdc:ow,frameMbsOnlyFlag:Mw,chromaFormatIdc:vw,bitDepthLumaMinus8:Ow,bitDepthChromaMinus8:Ww,codedWidth:mw,codedHeight:Dw,displayWidth:Yw,displayHeight:tw,pixelAspectRatio:Pw,colourPrimaries:nw,matrixCoefficients:Iw,transferCharacteristics:Vw,fullRangeFlag:Nw,numReorderFrames:yw,maxDecFrameBuffering:Ew,vuiParametersFlagBitOffset:pw,bitstreamRestrictionFlagBitOffset:fw,bitstreamRestrictionFlag:Jw}}catch(dw){return id._error("Error parsing AVC SPS:",dw),null}},Gd=ww=>{const dw=Fw(ww);ww.skipBits(4),ww.skipBits(4);for(let xw=0;xw<=dw;xw++)Fw(ww),Fw(ww),ww.skipBits(1);ww.skipBits(5),ww.skipBits(5),ww.skipBits(5),ww.skipBits(5)},Fd=ww=>ww>>1&63,Zd=ww=>{try{const dw=[],xw=[],sw=[],Kw=[];for(const Ww of rd(ww)){const ow=ww.subarray(Ww.offset,Ww.offset+Ww.length),vw=Fd(ow[0]);vw===ud.VPS_NUT?dw.push(ow):vw===ud.SPS_NUT?xw.push(ow):vw===ud.PPS_NUT?sw.push(ow):vw!==ud.PREFIX_SEI_NUT&&vw!==ud.SUFFIX_SEI_NUT||Kw.push(ow)}if(0===xw.length||0===sw.length)return null;const ow=(ww=>{try{const dw=new Pd(kd(ww));dw.skipBits(16),dw.readBits(4);const xw=dw.readBits(3),sw=dw.readBits(1),{general_profile_space:Kw,general_tier_flag:ow,general_profile_idc:vw,general_profile_compatibility_flags:Ow,general_constraint_indicator_flags:Ww,general_level_idc:Sw}=Xd(dw,xw);Fw(dw);const Cw=Fw(dw);let Hw=0;3===Cw&&(Hw=dw.readBits(1));const bw=Fw(dw),mw=Fw(dw);let Dw=bw,Yw=mw;if(dw.readBits(1)){const ww=Fw(dw),xw=Fw(dw),sw=Fw(dw),Kw=Fw(dw);let ow=1,vw=1;const Ow=0===Hw?Cw:0;1===Ow?(ow=2,vw=2):2===Ow&&(ow=2,vw=1),Dw-=(ww+xw)*ow,Yw-=(sw+Kw)*vw}const tw=Fw(dw),Mw=Fw(dw);Fw(dw);const nw=dw.readBits(1);let Vw=0;for(let ww=nw?0:xw;ww<=xw;ww++)Fw(dw),Vw=Fw(dw),Fw(dw);Fw(dw),Fw(dw),Fw(dw),Fw(dw),Fw(dw),Fw(dw),dw.readBits(1)&&dw.readBits(1)&&Bd(dw),dw.skipBits(1),dw.skipBits(1),dw.readBits(1)&&(dw.skipBits(4),dw.skipBits(4),Fw(dw),Fw(dw),dw.skipBits(1));const Iw=Fw(dw);if(Ld(dw,Iw),dw.readBits(1)){const ww=Fw(dw);for(let xw=0;xw<ww;xw++)Fw(dw),dw.skipBits(1)}dw.skipBits(1),dw.skipBits(1);let Nw=2,Pw=2,yw=2,Ew=0,fw=0,Jw={num:1,den:1};if(dw.readBits(1)){const ww=wx(dw,xw);Jw=ww.pixelAspectRatio,Nw=ww.colourPrimaries,Pw=ww.transferCharacteristics,yw=ww.matrixCoefficients,Ew=ww.fullRangeFlag,fw=ww.minSpatialSegmentationIdc}return{displayWidth:Dw,displayHeight:Yw,pixelAspectRatio:Jw,colourPrimaries:Nw,transferCharacteristics:Pw,matrixCoefficients:yw,fullRangeFlag:Ew,maxDecFrameBuffering:Vw+1,spsMaxSubLayersMinus1:xw,spsTemporalIdNestingFlag:sw,generalProfileSpace:Kw,generalTierFlag:ow,generalProfileIdc:vw,generalProfileCompatibilityFlags:Ow,generalConstraintIndicatorFlags:Ww,generalLevelIdc:Sw,chromaFormatIdc:Cw,bitDepthLumaMinus8:tw,bitDepthChromaMinus8:Mw,minSpatialSegmentationIdc:fw}}catch(dw){return id._error("Error parsing HEVC SPS:",dw),null}})(xw[0]);if(!ow)return null;let vw=0;if(sw.length>0){const ww=sw[0],dw=new Pd(kd(ww));dw.skipBits(16),Fw(dw),Fw(dw),dw.skipBits(1),dw.skipBits(1),dw.skipBits(3),dw.skipBits(1),dw.skipBits(1),Fw(dw),Fw(dw),Zw(dw),dw.skipBits(1),dw.skipBits(1),dw.readBits(1)&&Fw(dw),Zw(dw),Zw(dw),dw.skipBits(1),dw.skipBits(1),dw.skipBits(1),dw.skipBits(1);const xw=dw.readBits(1),Kw=dw.readBits(1);vw=xw||Kw?xw&&!Kw?2:!xw&&Kw?3:0:0}const Ow=[...dw.length?[{arrayCompleteness:1,nalUnitType:ud.VPS_NUT,nalUnits:dw}]:[],...xw.length?[{arrayCompleteness:1,nalUnitType:ud.SPS_NUT,nalUnits:xw}]:[],...sw.length?[{arrayCompleteness:1,nalUnitType:ud.PPS_NUT,nalUnits:sw}]:[],...Kw.length?[{arrayCompleteness:1,nalUnitType:Fd(Kw[0][0]),nalUnits:Kw}]:[]];return{configurationVersion:1,generalProfileSpace:ow.generalProfileSpace,generalTierFlag:ow.generalTierFlag,generalProfileIdc:ow.generalProfileIdc,generalProfileCompatibilityFlags:ow.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:ow.generalConstraintIndicatorFlags,generalLevelIdc:ow.generalLevelIdc,minSpatialSegmentationIdc:ow.minSpatialSegmentationIdc,parallelismType:vw,chromaFormatIdc:ow.chromaFormatIdc,bitDepthLumaMinus8:ow.bitDepthLumaMinus8,bitDepthChromaMinus8:ow.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:ow.spsMaxSubLayersMinus1+1,temporalIdNested:ow.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Ow}}catch(dw){return id._error("Error building HEVC Decoder Configuration Record:",dw),null}},Xd=(ww,dw)=>{const xw=ww.readBits(2),sw=ww.readBits(1),Kw=ww.readBits(5);let ow=0;for(let Cw=0;Cw<32;Cw++)ow=ow<<1|ww.readBits(1);const vw=new Uint8Array(6);for(let Cw=0;Cw<6;Cw++)vw[Cw]=ww.readBits(8);const Ow=ww.readBits(8),Ww=[],Sw=[];for(let Cw=0;Cw<dw;Cw++)Ww.push(ww.readBits(1)),Sw.push(ww.readBits(1));if(dw>0)for(let Cw=dw;Cw<8;Cw++)ww.skipBits(2);for(let Cw=0;Cw<dw;Cw++)Ww[Cw]&&ww.skipBits(88),Sw[Cw]&&ww.skipBits(8);return{general_profile_space:xw,general_tier_flag:sw,general_profile_idc:Kw,general_profile_compatibility_flags:ow,general_constraint_indicator_flags:vw,general_level_idc:Ow}},Bd=ww=>{for(let dw=0;dw<4;dw++)for(let xw=0;xw<(3===dw?2:6);xw++){if(ww.readBits(1)){const xw=Math.min(64,1<<4+(dw<<1));dw>1&&Zw(ww);for(let dw=0;dw<xw;dw++)Zw(ww)}else Fw(ww)}},Ld=(ww,dw)=>{const xw=[];for(let sw=0;sw<dw;sw++)xw[sw]=gd(ww,sw,dw,xw)},gd=(ww,dw,xw,sw)=>{let Kw=0,ow=0,vw=0;if(0!==dw&&(ow=ww.readBits(1)),ow){if(dw===xw){vw=dw-(Fw(ww)+1)}else vw=dw-1;ww.readBits(1),Fw(ww);const ow=sw[vw]??0;for(let dw=0;dw<=ow;dw++){ww.readBits(1)||ww.readBits(1)}Kw=sw[vw]}else{const dw=Fw(ww),xw=Fw(ww);for(let sw=0;sw<dw;sw++)Fw(ww),ww.readBits(1);for(let sw=0;sw<xw;sw++)Fw(ww),ww.readBits(1);Kw=dw+xw}return Kw},wx=(ww,dw)=>{let xw=2,sw=2,Kw=2,ow=0,vw=0,Ow={num:1,den:1};if(ww.readBits(1)){const dw=ww.readBits(8);if(255===dw)Ow={num:ww.readBits(16),den:ww.readBits(16)};else{const ww=zd[dw];ww&&(Ow=ww)}}return ww.readBits(1)&&ww.readBits(1),ww.readBits(1)&&(ww.readBits(3),ow=ww.readBits(1),ww.readBits(1)&&(xw=ww.readBits(8),sw=ww.readBits(8),Kw=ww.readBits(8))),ww.readBits(1)&&(Fw(ww),Fw(ww)),ww.readBits(1),ww.readBits(1),ww.readBits(1),ww.readBits(1)&&(Fw(ww),Fw(ww),Fw(ww),Fw(ww)),ww.readBits(1)&&(ww.readBits(32),ww.readBits(32),ww.readBits(1)&&Fw(ww),ww.readBits(1)&&dx(ww,!0,dw)),ww.readBits(1)&&(ww.readBits(1),ww.readBits(1),ww.readBits(1),vw=Fw(ww),Fw(ww),Fw(ww),Fw(ww),Fw(ww)),{pixelAspectRatio:Ow,colourPrimaries:xw,transferCharacteristics:sw,matrixCoefficients:Kw,fullRangeFlag:ow,minSpatialSegmentationIdc:vw}},dx=(ww,dw,xw)=>{let sw=!1,Kw=!1,ow=!1;dw&&(sw=1===ww.readBits(1),Kw=1===ww.readBits(1),(sw||Kw)&&(ow=1===ww.readBits(1),ow&&(ww.readBits(8),ww.readBits(5),ww.readBits(1),ww.readBits(5)),ww.readBits(4),ww.readBits(4),ow&&ww.readBits(4),ww.readBits(5),ww.readBits(5),ww.readBits(5)));for(let vw=0;vw<=xw;vw++){let dw=!0;1===ww.readBits(1)||(dw=1===ww.readBits(1));let xw=!1;dw?Fw(ww):xw=1===ww.readBits(1);let vw=1;if(!xw){vw=Fw(ww)+1}sw&&xx(ww,vw,ow),Kw&&xx(ww,vw,ow)}},xx=(ww,dw,xw)=>{for(let sw=0;sw<dw;sw++)Fw(ww),Fw(ww),xw&&(Fw(ww),Fw(ww)),ww.readBits(1)};var sx;!function(ww){ww[ww.audAllowed=0]="audAllowed",ww[ww.beforeFirstVcl=1]="beforeFirstVcl",ww[ww.afterFirstVcl=2]="afterFirstVcl",ww[ww.eoBitstreamAllowed=3]="eoBitstreamAllowed",ww[ww.noMoreDataAllowed=4]="noMoreDataAllowed"}(sx||(sx={}));const Kx=ww=>{const dw=Bw(ww),xw=dw.getUint8(9),sw=dw.getUint16(10,!0),Kw=dw.getUint32(12,!0),ow=dw.getInt16(16,!0),vw=dw.getUint8(18);let Ow=null;return vw&&(Ow=ww.subarray(19,21+xw)),{outputChannelCount:xw,preSkip:sw,inputSampleRate:Kw,outputGain:ow,channelMappingFamily:vw,channelMappingTable:Ow}};var ox;!function(ww){ww[ww.STREAMINFO=0]="STREAMINFO",ww[ww.VORBIS_COMMENT=4]="VORBIS_COMMENT",ww[ww.PICTURE=6]="PICTURE"}(ox||(ox={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const vx=[1,2,3,6],Ox=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Wx=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Sx=[16,16,20,20,0,24,24,0],Cx=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Hx=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],bx=[32e3,44100,48e3,0],mx=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Dx=[512,1024,2048,4096],Yx=ww=>{const dw=tx(ww),xw=Bw(ww);let sw=dw?4*Math.ceil(dw.frameSize/4):0,Kw=null;for(;sw+4<=ww.length&&1683496997===xw.getUint32(sw);){const dw=cx(ww.subarray(sw));if(!dw)break;Kw??=dw,sw+=dw.frameSize}if(dw)return{frameSize:Kw?sw:dw.frameSize,sampleRate:dw.sampleRate,numberOfChannels:dw.numberOfChannels,sampleCount:dw.sampleCount,channelLayout:dw.channelLayout,pcmResolution:dw.pcmResolution,bitRate:dw.bitRate,core:dw,hasExtensions:null!==Kw};if(!Kw?.asset)return null;const{asset:ow}=Kw;return{frameSize:sw,sampleRate:ow.sampleRate,numberOfChannels:ow.numberOfChannels,sampleCount:ow.sampleCount,channelLayout:ow.channelLayout,pcmResolution:ow.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},tx=ww=>{if(ww.length<18)return null;if(127!==ww[0]||254!==ww[1]||128!==ww[2]||1!==ww[3])return null;const dw=new Pd(ww);if(dw.skipBits(32),dw.skipBits(1),31!==dw.readBits(5))return null;const xw=dw.readBits(1),sw=dw.readBits(7)+1;if(sw%8!==0)return null;const Kw=dw.readBits(14)+1;if(Kw<96)return null;const ow=dw.readBits(6);if(ow>=Cx.length)return null;const vw=Ox[dw.readBits(4)];if(0===vw)return null;const Ow=Wx[dw.readBits(5)];if(0!==dw.readBits(1))return null;dw.skipBits(4),dw.skipBits(5);const Ww=dw.readBits(2);if(3===Ww)return null;dw.skipBits(1),xw&&dw.skipBits(16),dw.skipBits(7);const Sw=Sx[dw.readBits(3)];if(0===Sw)return null;const Cw=0!==Ww;return{frameSize:Kw,sampleRate:vw,numberOfChannels:Cx[ow]+(Cw?1:0),sampleCount:32*sw,channelLayout:Hx[ow]|(Cw?8:0),amode:ow,lfePresent:Cw,bitRate:Ow,pcmResolution:Sw}},cx=ww=>{if(ww.length<10)return null;if(100!==ww[0]||88!==ww[1]||32!==ww[2]||37!==ww[3])return null;const dw=new Pd(ww);dw.skipBits(32),dw.skipBits(8);const xw=dw.readBits(2),sw=dw.readBits(1),Kw=8+4*sw,ow=16+4*sw;dw.skipBits(Kw);const vw=dw.readBits(ow)+1,Ow={frameSize:vw,asset:null};if(!dw.readBits(1))return Ow;const Ww=bx[dw.readBits(2)],Sw=512*(dw.readBits(3)+1);dw.readBits(1)&&dw.skipBits(36);const Cw=dw.readBits(3)+1,Hw=dw.readBits(3)+1,bw=[];for(let Mw=0;Mw<Cw;Mw++)bw.push(dw.readBits(xw+1));for(const Mw of bw)dw.skipBits(8*Cd(Mw));if(dw.readBits(1)){dw.skipBits(2);const ww=dw.readBits(2)+1<<2,xw=dw.readBits(2)+1;dw.skipBits(xw*ww)}for(let Mw=0;Mw<Hw;Mw++)dw.skipBits(ow);dw.skipBits(9),dw.skipBits(3),dw.readBits(1)&&dw.skipBits(4),dw.readBits(1)&&dw.skipBits(24),dw.readBits(1)&&dw.skipBits(8*(dw.readBits(10)+1));const mw=dw.readBits(5)+1,Dw=mx[dw.readBits(4)],Yw=dw.readBits(8)+1;let tw=0;if(dw.readBits(1)&&(Yw>2&&dw.skipBits(1),Yw>6&&dw.skipBits(1),dw.readBits(1))){const ww=dw.readBits(2)+1<<2;tw=dw.readBits(ww)}return 0===Ww||dw.getBitsLeft()<0?Ow:{frameSize:vw,asset:{sampleRate:Dw,numberOfChannels:Yw,sampleCount:Math.round(Sw*Dw/Ww),channelLayout:tw,pcmResolution:mw}}},Mx=ww=>{const dw=new Uint8Array(20),xw=Bw(dw);xw.setUint32(0,ww.sampleRate),xw.setUint32(4,ww.bitRate),xw.setUint32(8,ww.bitRate),dw[12]=ww.pcmResolution;const sw=ww.core&&!ww.hasExtensions?1:0,Kw=new Pd(dw);return Kw.seekToByte(13),Kw.writeBits(2,Math.max(Dx.indexOf(ww.sampleCount),0)),Kw.writeBits(5,sw),Kw.writeBits(1,ww.core?.lfePresent?1:0),Kw.writeBits(6,ww.core?.amode??0),Kw.writeBits(14,ww.core?ww.core.frameSize-1:0),Kw.writeBits(1,0),Kw.writeBits(3,0),Kw.writeBits(16,ww.channelLayout),Kw.writeBits(1,0),Kw.writeBits(1,0),Kw.writeBits(1,0),Kw.writeBits(5,0),dw},nx=["avc","hevc","vp9","av1","vp8","prores"],Vx=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],Ix=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Nx=[...Ix,...Vx],Px=["webvtt"],yx=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Ex=["ap4x","ap4h","apch","apcn","apcs","apco"],fx=["dtsc","dtsh","dtsl","dtse"],Jx=ww=>{const dw=ww.split("."),xw=Number(dw[1]),sw=dw[2],Kw=(xw<<5)+Number(sw.slice(0,-1)),ow="H"===sw.slice(-1)?1:0,vw=Number(dw[3]);return[129,Kw,(ow<<7)+((8===vw?0:1)<<6)+((12===vw?1:0)<<5)+((dw[4]?Number(dw[4]):0)<<4)+((dw[5]?Number(dw[5][0]):1)<<3)+((dw[5]?Number(dw[5][1]):1)<<2)+(dw[5]?Number(dw[5][2]):0),0]},px=/^pcm-([usf])(\\d+)(be)?$/,Tx=ww=>{if(rw(Vx.includes(ww)),"ulaw"===ww)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ww)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const dw=px.exec(ww);let xw;rw(dw),xw="u"===dw[1]?"unsigned":"s"===dw[1]?"signed":"float";return{dataType:xw,sampleSize:Number(dw[2])/8,littleEndian:"be"!==dw[3],silentValue:"pcm-u8"===ww?128:0}},Ux=ww=>ww.startsWith("avc1")||ww.startsWith("avc3")?"avc":ww.startsWith("hev1")||ww.startsWith("hvc1")?"hevc":"vp8"===ww?"vp8":ww.startsWith("vp09")?"vp9":ww.startsWith("av01")?"av1":Ex.includes(ww)?"prores":"mp3"===ww||"mp4a.69"===ww||"mp4a.6B"===ww||"mp4a.6b"===ww||"mp4a.40.34"===ww?"mp3":ww.startsWith("mp4a.40.")||"mp4a.67"===ww?"aac":"opus"===ww||"Opus"===ww?"opus":"vorbis"===ww?"vorbis":"flac"===ww?"flac":"ac-3"===ww||"ac3"===ww?"ac3":"ec-3"===ww||"eac3"===ww?"eac3":fx.includes(ww)?"dts":"ulaw"===ww?"ulaw":"alaw"===ww?"alaw":px.test(ww)?ww:"webvtt"===ww?"webvtt":null,ix=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Ex],ax=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Ax=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,jx=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,hx=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,qx=(ww,dw)=>{if(!ww)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Video chunk metadata must be an object.");if(!ww.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ww.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ww.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ix.some((dw=>ww.decoderConfig.codec.startsWith(dw))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ww.decoderConfig.codedWidth)||ww.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ww.decoderConfig.codedHeight)||ww.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ww.decoderConfig.displayAspectWidth&&(!Number.isInteger(ww.decoderConfig.displayAspectWidth)||ww.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ww.decoderConfig.displayAspectHeight&&(!Number.isInteger(ww.decoderConfig.displayAspectHeight)||ww.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ww.decoderConfig.displayAspectWidth!==(void 0!==ww.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ww.decoderConfig.description&&!Kd(ww.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ww.decoderConfig.colorSpace){const{colorSpace:dw}=ww.decoderConfig;if("object"!==typeof dw)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const xw=Object.keys(wd);if(null!=dw.primaries&&!xw.includes(dw.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${xw.join(", ")}.`);const sw=Object.keys(dd);if(null!=dw.transfer&&!sw.includes(dw.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${sw.join(", ")}.`);const Kw=Object.keys(xd);if(null!=dw.matrix&&!Kw.includes(dw.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Kw.join(", ")}.`);if(null!=dw.fullRange&&"boolean"!==typeof dw.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ww.decoderConfig.codec.startsWith("avc1")||ww.decoderConfig.codec.startsWith("avc3")){if(!ax.test(ww.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ww.decoderConfig.codec.startsWith("hev1")||ww.decoderConfig.codec.startsWith("hvc1")){if(!Ax.test(ww.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ww.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ww.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ww.decoderConfig.codec.startsWith("vp09")){if(!jx.test(ww.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ww.decoderConfig.codec.startsWith("av01")){if(!hx.test(ww.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Ex.some((dw=>ww.decoderConfig.codec.startsWith(dw)))&&!Ex.some((dw=>ww.decoderConfig.codec===dw)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Ex.join(", ")}.`);if(null!==dw&&Ux(ww.decoderConfig.codec)!==dw)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ww.decoderConfig.codec}\' does not fit to the track codec \'${dw}\'.`)},ux=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],rx=(ww,dw)=>{if(!ww)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Audio chunk metadata must be an object.");if(!ww.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ww.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ww.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!ux.some((dw=>ww.decoderConfig.codec.startsWith(dw))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ww.decoderConfig.sampleRate)||ww.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ww.decoderConfig.numberOfChannels)||ww.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ww.decoderConfig.description&&!Kd(ww.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ww.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ww.decoderConfig.codec&&"mp4a.6B"!==ww.decoderConfig.codec&&"mp4a.6b"!==ww.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ww.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("mp3")||ww.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ww.decoderConfig.codec&&"mp4a.69"!==ww.decoderConfig.codec&&"mp4a.6B"!==ww.decoderConfig.codec&&"mp4a.6b"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ww.decoderConfig.codec.startsWith("opus")){if("opus"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ww.decoderConfig.description&&ww.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ww.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ww.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("flac")){if("flac"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const dw=42;if(!ww.decoderConfig.description||ww.decoderConfig.description.byteLength<dw)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ww.decoderConfig.codec.startsWith("ac-3")||ww.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ww.decoderConfig.codec.startsWith("ec-3")||ww.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ww.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ww.decoderConfig.codec.startsWith("dts")){if(!fx.includes(ww.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${fx.join(", ")}.`)}else if((ww.decoderConfig.codec.startsWith("pcm")||ww.decoderConfig.codec.startsWith("ulaw")||ww.decoderConfig.codec.startsWith("alaw"))&&!Vx.includes(ww.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Vx.join(", ")}).`);if(null!==dw&&Ux(ww.decoderConfig.codec)!==dw)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ww.decoderConfig.codec}\' does not fit to the track codec \'${dw}\'.`)},lx=ww=>{if(!ww)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ww)throw new TypeError("Subtitle metadata must be an object.");if(!ww.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ww.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ww.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var kx;!function(ww){ww[ww.FrameCount=1]="FrameCount",ww[ww.FileSize=2]="FileSize",ww[ww.Toc=4]="Toc"}(kx||(kx={}));class Qx{constructor(ww,dw,xw,sw,Kw){this.bytes=ww,this.view=dw,this.offset=xw,this.start=sw,this.end=Kw,this.bufferPos=sw-xw}static tempFromBytes(ww){return new Qx(ww,Bw(ww),0,0,ww.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ww){this.bufferPos=ww-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ww){this.bufferPos+=ww}slice(ww){let dw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ww;if(ww<this.start||ww+dw>this.end)throw new RangeError("Slicing outside of original slice.");return new Qx(this.bytes,this.view,this.offset,ww,ww+dw)}}const Rx=(ww,dw)=>{if(ww.filePos<ww.start||ww.filePos+dw>ww.end)throw new RangeError(`Tried reading [${ww.filePos}, ${ww.filePos+dw}), but slice is [${ww.start}, ${ww.end}). This is likely an internal error, please report it alongside the file that caused it.`)},zx=(ww,dw)=>{Rx(ww,dw);const xw=ww.bytes.subarray(ww.bufferPos,ww.bufferPos+dw);return ww.bufferPos+=dw,xw};var ex,Gx;!function(ww){ww[ww.Unsynchronisation=128]="Unsynchronisation",ww[ww.ExtendedHeader=64]="ExtendedHeader",ww[ww.ExperimentalIndicator=32]="ExperimentalIndicator",ww[ww.Footer=16]="Footer"}(ex||(ex={})),function(ww){ww[ww.ISO_8859_1=0]="ISO_8859_1",ww[ww.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ww[ww.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ww[ww.UTF_8=3]="UTF_8"}(Gx||(Gx={}));class Fx{constructor(ww){this.mutex=new od,this.trackTimestampInfo=new WeakMap,this.output=ww}onTrackClose(ww){}validateTimestamp(ww,dw,xw){let sw=this.trackTimestampInfo.get(ww);if(sw){if(xw&&(sw.maxTimestampBeforeLastKeyPacket=sw.maxTimestamp),null!==sw.maxTimestampBeforeLastKeyPacket&&dw<sw.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${dw}s, but largest timestamp is ${sw.maxTimestampBeforeLastKeyPacket}s.`);sw.maxTimestamp=Math.max(sw.maxTimestamp,dw)}else{if(!xw)throw new Error("First packet must be a key packet.");sw={maxTimestamp:dw,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ww,sw)}}}const Zx=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Xx=ww=>{const dw=Math.floor(ww/36e5),xw=Math.floor(ww%36e5/6e4),sw=Math.floor(ww%6e4/1e3),Kw=ww%1e3;return dw.toString().padStart(2,"0")+":"+xw.toString().padStart(2,"0")+":"+sw.toString().padStart(2,"0")+"."+Kw.toString().padStart(3,"0")};class Bx{constructor(ww){this.writer=ww,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ww){this.helperView.setUint32(0,ww,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ww){this.helperView.setUint32(0,Math.floor(ww/2**32),!1),this.helperView.setUint32(4,ww,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ww){for(let dw=0;dw<ww.length;dw++)this.helperView.setUint8(dw%8,ww.charCodeAt(dw)),dw%8===7&&this.writer.write(this.helper);ww.length%8!==0&&this.writer.write(this.helper.subarray(0,ww.length%8))}writeBox(ww){if(this.offsets.set(ww,this.writer.getPos()),ww.contents&&!ww.children)this.writeBoxHeader(ww,ww.size??ww.contents.byteLength+8),this.writer.write(ww.contents);else{const dw=this.writer.getPos();if(this.writeBoxHeader(ww,0),ww.contents&&this.writer.write(ww.contents),ww.children)for(const Kw of ww.children)Kw&&this.writeBox(Kw);const xw=this.writer.getPos(),sw=ww.size??xw-dw;this.writer.seek(dw),this.writeBoxHeader(ww,sw),this.writer.seek(xw)}}writeBoxHeader(ww,dw){this.writeU32(ww.largeSize?1:dw),this.writeAscii(ww.type),ww.largeSize&&this.writeU64(dw)}measureBoxHeader(ww){return 8+(ww.largeSize?8:0)}patchBox(ww){const dw=this.offsets.get(ww);rw(void 0!==dw);const xw=this.writer.getPos();this.writer.seek(dw),this.writeBox(ww),this.writer.seek(xw)}measureBox(ww){if(ww.contents&&!ww.children){return this.measureBoxHeader(ww)+ww.contents.byteLength}{let dw=this.measureBoxHeader(ww);if(ww.contents&&(dw+=ww.contents.byteLength),ww.children)for(const xw of ww.children)xw&&(dw+=this.measureBox(xw));return dw}}}const Lx=new Uint8Array(8),gx=new DataView(Lx.buffer),ws=ww=>[(ww%256+256)%256],ds=ww=>(gx.setUint16(0,ww,!1),[Lx[0],Lx[1]]),xs=ww=>(gx.setInt16(0,ww,!1),[Lx[0],Lx[1]]),ss=ww=>(gx.setUint32(0,ww,!1),[Lx[1],Lx[2],Lx[3]]),Ks=ww=>(gx.setUint32(0,ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3]]),os=ww=>(gx.setInt32(0,ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3]]),vs=ww=>(gx.setUint32(0,Math.floor(ww/2**32),!1),gx.setUint32(4,ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3],Lx[4],Lx[5],Lx[6],Lx[7]]),Os=ww=>(gx.setInt32(0,Math.floor(ww/2**32),!1),gx.setUint32(4,ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3],Lx[4],Lx[5],Lx[6],Lx[7]]),Ws=ww=>(gx.setInt16(0,256*ww,!1),[Lx[0],Lx[1]]),Ss=ww=>(gx.setInt32(0,65536*ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3]]),Cs=ww=>(gx.setInt32(0,2**30*ww,!1),[Lx[0],Lx[1],Lx[2],Lx[3]]),Hs=(ww,dw)=>{const xw=[];let sw=ww;do{let ww=127&sw;sw>>=7,xw.length>0&&(ww|=128),xw.push(ww),void 0!==dw&&dw--}while(sw>0||dw);return xw.reverse()},bs=function(ww){let dw=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const xw=Array(ww.length).fill(null).map(((dw,xw)=>ww.charCodeAt(xw)));return dw&&xw.push(0),xw},ms=ww=>[Ss(ww[0]),Ss(ww[1]),Cs(ww[2]),Ss(ww[3]),Ss(ww[4]),Cs(ww[5]),Ss(ww[6]),Ss(ww[7]),Cs(ww[8])],Ds=(ww,dw,xw)=>({type:ww,contents:dw&&new Uint8Array(dw.flat(10)),children:xw}),Ys=(ww,dw,xw,sw,Kw)=>Ds(ww,[ws(dw),ss(xw),sw??[]],Kw),ts=()=>Ds("styp",[bs("iso5"),Ks(0),bs("iso5"),bs("iso6"),bs("mp41"),bs("cmfc"),bs("dash")]),cs=(ww,dw)=>{const xw=Math.max(0,ww.minWrittenTimestamp);let sw=Math.max(0,ww.maxWrittenEndTimestamp-xw);return Number.isFinite(sw)||(sw=0),Ys("sidx",1,0,[Ks(1),Ks(BK),vs(gK(xw,BK)),vs(0),ds(0),ds(1),Ks(2147483647&dw),Ks(gK(sw,BK)),Ks(0)])},Ms=ww=>({type:"mdat",largeSize:ww}),ns=ww=>Ds("moov",void 0,[Vs(ww.creationTime,ww.trackDatas),...ww.trackDatas.map((dw=>Is(dw,ww.creationTime))),ww.isFragmented?HK(ww.trackDatas):null,EK(ww)]),Vs=(ww,dw)=>{const xw=Math.max(0,...dw.map((ww=>Math.max(0,gK(wo(ww),BK)+gK(ww.startTimestampOffset??0,BK))))),sw=Math.max(0,...dw.map((ww=>ww.track.id)))+1,Kw=!Gw(ww)||!Gw(xw),ow=Kw?vs:Ks;return Ys("mvhd",+Kw,0,[ow(ww),ow(ww),Ks(BK),ow(xw),Ss(1),Ws(1),Array(10).fill(0),ms(kw),Array(24).fill(0),Ks(sw)])},Is=(ww,dw)=>{const xw=LK(ww),sw=null!==ww.startTimestampOffset&&0!==ww.startTimestampOffset;return Ds("trak",void 0,[Ns(ww,dw),sw?Ps(ww):null,ys(ww,dw),void 0!==xw.name?Ds("udta",void 0,[Ds("name",[...gw.encode(xw.name)])]):null])},Ns=(ww,dw)=>{const xw=Math.max(0,gK(wo(ww),BK)+gK(ww.startTimestampOffset??0,BK)),sw=!Gw(dw)||!Gw(xw),Kw=sw?vs:Ks;let ow;if("video"===ww.type&&ww.track.metadata.transformationMatrix)ow=ww.track.metadata.transformationMatrix;else if("video"===ww.type){const{rotation:dw,flip:xw}=ww.track.metadata;ow=((ww,dw,xw)=>{const[sw,Kw,,ow,vw]=ww,Ow=Math.abs(sw)*dw+Math.abs(ow)*xw,Ww=Math.abs(Kw)*dw+Math.abs(vw)*xw;return zw(zw(Rw(-dw/2,-xw/2),ww),Rw(Ow/2,Ww/2))})(zw(Qw(dw??0),[xw?-1:1,0,0,0,1,0,0,0,1]),ww.info.width,ww.info.height)}else ow=kw;let vw=2;!1!==ww.track.metadata.disposition?.default&&(vw|=1);const Ow="video"===ww.type?0:"audio"===ww.type?1:"subtitle"===ww.type?2:Od(ww);return Ys("tkhd",+sw,vw,[Kw(dw),Kw(dw),Ks(ww.track.id),Ks(0),Kw(xw),Array(8).fill(0),ds(0),ds(Ow),Ws("audio"===ww.type?1:0),ds(0),ms(ow),Ss("video"===ww.type?ww.info.width:0),Ss("video"===ww.type?ww.info.height:0)])},Ps=ww=>{const dw=ww.startTimestampOffset;if(rw(null!==dw),dw>0){const xw=gK(dw,BK),sw=gK(wo(ww),BK),Kw=!Gw(xw)||!Gw(sw),ow=Kw?vs:Ks,vw=Kw?Os:os;return Ds("edts",void 0,[Ys("elst",Kw?1:0,0,[Ks(2),ow(xw),vw(-1),Ss(1),ow(sw),vw(0),Ss(1)])])}{const sw=gK(-dw,ww.timescale),Kw=Math.max(0,gK(wo(ww),BK)+gK(dw,BK)),ow=!((xw=sw)>=-(2**31)&&xw<2**31)||!Gw(Kw),vw=ow?vs:Ks,Ow=ow?Os:os;return Ds("edts",void 0,[Ys("elst",ow?1:0,0,[Ks(1),vw(Kw),Ow(sw),Ss(1)])])}var xw},ys=(ww,dw)=>Ds("mdia",void 0,[Es(ww,dw),Ts(!0,fs[ww.type],ps[ww.type]),Us(ww)]),Es=(ww,dw)=>{const xw=gK(wo(ww),ww.timescale),sw=!Gw(dw)||!Gw(xw),Kw=sw?vs:Ks;return Ys("mdhd",+sw,0,[Kw(dw),Kw(dw),Ks(ww.timescale),Kw(xw),ds(lK(ww.track.metadata.languageCode??Sd)),ds(0)])},fs={video:"vide",audio:"soun",subtitle:"text"},ps={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ts=function(ww,dw,xw){let sw=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Ys("hdlr",0,0,[ww?bs("mhlr"):Ks(0),bs(dw),bs(sw),Ks(0),Ks(0),bs(xw,!0)])},Us=ww=>Ds("minf",void 0,[as[ww.type](),As(),us(ww)]),as={video:()=>Ys("vmhd",0,1,[ds(0),ds(0),ds(0),ds(0)]),audio:()=>Ys("smhd",0,0,[ds(0),ds(0)]),subtitle:()=>Ys("nmhd",0,0)},As=()=>Ds("dinf",void 0,[hs()]),hs=()=>Ys("dref",0,0,[Ks(1)],[qs()]),qs=()=>Ys("url ",0,1),us=ww=>{const dw=ww.compositionTimeOffsetTable.length>1||ww.compositionTimeOffsetTable.some((ww=>0!==ww.sampleCompositionTimeOffset));return Ds("stbl",void 0,[rs(ww),KK(ww),dw?SK(ww):null,dw?CK(ww):null,vK(ww),OK(ww),WK(ww),oK(ww)])},rs=ww=>{let dw;if("video"===ww.type)dw=ls(AK(ww.track.source._codec,ww.info.decoderConfig.codec),ww);else if("audio"===ww.type){const xw=hK(ww.track.source._codec,ww.info.decoderConfig.codec,ww.muxer.isQuickTime);rw(xw),dw=es(xw,ww)}else"subtitle"===ww.type&&(dw=sK(uK[ww.track.source._codec],ww));return rw(dw),Ys("stsd",0,0,[Ks(1)],[dw])},ls=(ww,dw)=>Ds(ww,[Array(6).fill(0),ds(1),ds(0),ds(0),Array(12).fill(0),ds(dw.info.width),ds(dw.info.height),Ks(4718592),Ks(4718592),Ks(0),ds(1),ws(18),bs(hd),Array(13).fill(0),ds(dw.info.hasAlphaChannel?32:24),xs(65535)],[jK[dw.track.source._codec]?.(dw)??null,Qs(dw),sd(dw.info.decoderConfig.colorSpace)?null:Rs(dw),ks(dw)]),ks=ww=>0===ww.avgBitrate&&0===ww.maxBitrate?null:Ds("btrt",[Ks(0),Ks(ww.maxBitrate),Ks(ww.avgBitrate)]),Qs=ww=>ww.info.pixelAspectRatio.num===ww.info.pixelAspectRatio.den?null:Ds("pasp",[Ks(ww.info.pixelAspectRatio.num),Ks(ww.info.pixelAspectRatio.den)]),Rs=ww=>{const dw=ww.info.decoderConfig.colorSpace;return Ds("colr",[bs(ww.muxer.isQuickTime?"nclc":"nclx"),ds(null!=dw?.primaries?wd[dw.primaries]:2),ds(null!=dw?.transfer?dd[dw.transfer]:2),ds(null!=dw?.matrix?xd[dw.matrix]:2),ww.muxer.isQuickTime?[]:ws((dw?.fullRange?1:0)<<7)])},zs=ww=>{if(!ww.info.decoderConfig)return null;const dw=ww.info.decoderConfig,xw=dw.codec.split("."),sw=Number(xw[1]),Kw=Number(xw[2]),ow=(Number(xw[3])<<4)+((xw[4]?Number(xw[4]):1)<<1)+(xw[8]?Number(xw[8]):Number(dw.colorSpace?.fullRange??0)),vw=xw[5]?Number(xw[5]):dw.colorSpace?.primaries?wd[dw.colorSpace.primaries]:1,Ow=xw[6]?Number(xw[6]):dw.colorSpace?.transfer?dd[dw.colorSpace.transfer]:1,Ww=xw[7]?Number(xw[7]):dw.colorSpace?.matrix?xd[dw.colorSpace.matrix]:1;return Ys("vpcC",1,0,[ws(sw),ws(Kw),ws(ow),ws(vw),ws(Ow),ws(Ww),ds(0)])},es=(ww,dw)=>{let xw,sw=0,Kw=16;const ow=Vx.includes(dw.track.source._codec);if(ow){const ww=dw.track.source._codec,{sampleSize:xw}=Tx(ww);Kw=8*xw,Kw>16&&(sw=1)}if(dw.muxer.isQuickTime&&(sw=1),0===sw)xw=[Array(6).fill(0),ds(1),ds(sw),ds(0),Ks(0),ds(dw.info.numberOfChannels),ds(Kw),ds(0),ds(0),ds(dw.info.sampleRate<65536?dw.info.sampleRate:0),ds(0)];else{const ww=ow?0:-2;xw=[Array(6).fill(0),ds(1),ds(sw),ds(0),Ks(0),ds(dw.info.numberOfChannels),ds(Math.min(Kw,16)),xs(ww),ds(0),ds(dw.info.sampleRate<65536?dw.info.sampleRate:0),ds(0),ow?[Ks(1),Ks(Kw/8),Ks(dw.info.numberOfChannels*Kw/8)]:[Ks(0),Ks(0),Ks(0)],Ks(2)]}return Ds(ww,xw,[qK(dw.track.source._codec,dw.muxer.isQuickTime)?.(dw)??null,ks(dw)])},Gs=ww=>{let dw;switch(ww.track.source._codec){case"aac":dw=64;break;case"mp3":dw=107;break;case"vorbis":dw=221;break;default:throw new Error(`Unhandled audio codec: ${ww.track.source._codec}`)}let xw=[...ws(dw),...ws(21),...ss(0),...Ks(ww.maxBitrate),...Ks(ww.avgBitrate)];if(ww.info.decoderConfig.description){const dw=Xw(ww.info.decoderConfig.description);xw=[...xw,...ws(5),...Hs(dw.byteLength),...dw]}return xw=[...ds(1),...ws(0),...ws(4),...Hs(xw.length),...xw,...ws(6),...ws(1),...ws(2)],xw=[...ws(3),...Hs(xw.length),...xw],Ys("esds",0,0,xw)},Fs=ww=>Ds("wave",void 0,[Zs(ww),Xs(ww),Ds("\\0\\0\\0\\0")]),Zs=ww=>Ds("frma",[bs(hK(ww.track.source._codec,ww.info.decoderConfig.codec,ww.muxer.isQuickTime))]),Xs=ww=>{const{littleEndian:dw}=Tx(ww.track.source._codec);return Ds("enda",[ds(+dw)])},Bs=ww=>{let dw=ww.info.numberOfChannels,xw=3840,sw=ww.info.sampleRate,Kw=0,ow=0,vw=new Uint8Array(0);const Ow=ww.info.decoderConfig?.description;if(Ow){rw(Ow.byteLength>=18);const ww=Xw(Ow),Ww=Kx(ww);dw=Ww.outputChannelCount,xw=Ww.preSkip,sw=Ww.inputSampleRate,Kw=Ww.outputGain,ow=Ww.channelMappingFamily,Ww.channelMappingTable&&(vw=Ww.channelMappingTable)}return Ds("dOps",[ws(0),ws(dw),ds(xw),Ks(sw),xs(Kw),ws(ow),...vw])},Ls=ww=>{const dw=ww.info.decoderConfig?.description;rw(dw);const xw=Xw(dw);return Ys("dfLa",0,0,[...xw.subarray(4)])},gs=ww=>{const{littleEndian:dw,sampleSize:xw}=Tx(ww.track.source._codec);return Ys("pcmC",0,0,[ws(+dw),ws(8*xw)])},wK=ww=>{rw(ww.info.primingPacket);const dw=(ww=>{if(ww.length<7)return null;if(11!==ww[0]||119!==ww[1])return null;const dw=new Pd(ww);dw.skipBits(16),dw.skipBits(16);const xw=dw.readBits(2);if(3===xw)return null;const sw=dw.readBits(6),Kw=dw.readBits(5);if(Kw>8)return null;const ow=dw.readBits(3),vw=dw.readBits(3);return 0!==(1&vw)&&1!==vw&&dw.skipBits(2),0!==(4&vw)&&dw.skipBits(2),2===vw&&dw.skipBits(2),{fscod:xw,bsid:Kw,bsmod:ow,acmod:vw,lfeon:dw.readBits(1),bitRateCode:Math.floor(sw/2)}})(ww.info.primingPacket.data);if(!dw)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const xw=new Uint8Array(3),sw=new Pd(xw);return sw.writeBits(2,dw.fscod),sw.writeBits(5,dw.bsid),sw.writeBits(3,dw.bsmod),sw.writeBits(3,dw.acmod),sw.writeBits(1,dw.lfeon),sw.writeBits(5,dw.bitRateCode),sw.writeBits(5,0),Ds("dac3",[...xw])},dK=ww=>{rw(ww.info.primingPacket);const dw=(ww=>{if(ww.length<6)return null;if(11!==ww[0]||119!==ww[1])return null;const dw=new Pd(ww);dw.skipBits(16);const xw=dw.readBits(2);if(dw.skipBits(3),0!==xw&&2!==xw)return null;const sw=dw.readBits(11),Kw=dw.readBits(2);let ow,vw=0;3===Kw?(vw=dw.readBits(2),ow=3):ow=dw.readBits(2);const Ow=dw.readBits(3),Ww=dw.readBits(1),Sw=dw.readBits(5);if(Sw<11||Sw>16)return null;const Cw=vx[ow];let Hw;return Hw=Kw<3?Ad[Kw]/1e3:jd[vw]/1e3,{dataRate:Math.round((sw+1)*Hw/(16*Cw)),substreams:[{fscod:Kw,fscod2:vw,bsid:Sw,bsmod:0,acmod:Ow,lfeon:Ww,numDepSub:0,chanLoc:0}]}})(ww.info.primingPacket.data);if(!dw)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let xw=16;for(const vw of dw.substreams)xw+=23,vw.numDepSub>0?xw+=9:xw+=1;const sw=Math.ceil(xw/8),Kw=new Uint8Array(sw),ow=new Pd(Kw);ow.writeBits(13,dw.dataRate),ow.writeBits(3,dw.substreams.length-1);for(const vw of dw.substreams)ow.writeBits(2,vw.fscod),ow.writeBits(5,vw.bsid),ow.writeBits(1,0),ow.writeBits(1,0),ow.writeBits(3,vw.bsmod),ow.writeBits(3,vw.acmod),ow.writeBits(1,vw.lfeon),ow.writeBits(3,0),ow.writeBits(4,vw.numDepSub),vw.numDepSub>0?ow.writeBits(9,vw.chanLoc):ow.writeBits(1,0);return Ds("dec3",[...Kw])},xK=ww=>{rw(ww.info.primingPacket);const dw=Yx(ww.info.primingPacket.data);if(!dw)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Ds("ddts",[...Mx(dw)])},sK=(ww,dw)=>Ds(ww,[Array(6).fill(0),ds(1)],[rK[dw.track.source._codec](dw),ks(dw)]),KK=ww=>Ys("stts",0,0,[Ks(ww.timeToSampleTable.length),ww.timeToSampleTable.map((ww=>[Ks(ww.sampleCount),Ks(ww.sampleDelta)]))]),oK=ww=>{if(ww.samples.every((ww=>"key"===ww.type)))return null;const dw=[...ww.samples.entries()].filter((ww=>{let[,dw]=ww;return"key"===dw.type}));return Ys("stss",0,0,[Ks(dw.length),dw.map((ww=>{let[dw]=ww;return Ks(dw+1)}))])},vK=ww=>Ys("stsc",0,0,[Ks(ww.compactlyCodedChunkTable.length),ww.compactlyCodedChunkTable.map((ww=>[Ks(ww.firstChunk),Ks(ww.samplesPerChunk),Ks(1)]))]),OK=ww=>{if("audio"===ww.type&&ww.info.requiresPcmTransformation){const{sampleSize:dw}=Tx(ww.track.source._codec);return Ys("stsz",0,0,[Ks(dw*ww.info.numberOfChannels),Ks(ww.samples.reduce(((dw,xw)=>dw+gK(xw.duration,ww.timescale)),0))])}return Ys("stsz",0,0,[Ks(0),Ks(ww.samples.length),ww.samples.map((ww=>Ks(ww.size)))])},WK=ww=>ww.finalizedChunks.length>0&&ew(ww.finalizedChunks).offset>=2**32?Ys("co64",0,0,[Ks(ww.finalizedChunks.length),ww.finalizedChunks.map((ww=>vs(ww.offset)))]):Ys("stco",0,0,[Ks(ww.finalizedChunks.length),ww.finalizedChunks.map((ww=>Ks(ww.offset)))]),SK=ww=>Ys("ctts",1,0,[Ks(ww.compositionTimeOffsetTable.length),ww.compositionTimeOffsetTable.map((ww=>[Ks(ww.sampleCount),os(ww.sampleCompositionTimeOffset)]))]),CK=ww=>{let dw=1/0,xw=-1/0,sw=1/0,Kw=-1/0;rw(ww.compositionTimeOffsetTable.length>0),rw(ww.samples.length>0);for(let vw=0;vw<ww.compositionTimeOffsetTable.length;vw++){const sw=ww.compositionTimeOffsetTable[vw];dw=Math.min(dw,sw.sampleCompositionTimeOffset),xw=Math.max(xw,sw.sampleCompositionTimeOffset)}for(let vw=0;vw<ww.samples.length;vw++){const dw=ww.samples[vw];sw=Math.min(sw,gK(dw.timestamp,ww.timescale)),Kw=Math.max(Kw,gK(dw.timestamp+dw.duration,ww.timescale))}const ow=Math.max(-dw,0);return Kw>=2**31?null:Ys("cslg",0,0,[os(ow),os(dw),os(xw),os(sw),os(Kw)])},HK=ww=>Ds("mvex",void 0,ww.map(bK)),bK=ww=>Ys("trex",0,0,[Ks(ww.track.id),Ks(1),Ks(0),Ks(0),Ks(0)]),mK=(ww,dw)=>Ds("moof",void 0,[DK(ww),...dw.map(tK)]),DK=ww=>Ys("mfhd",0,0,[Ks(ww)]),YK=ww=>{let dw=0,xw=0;const sw="delta"===ww.type;return xw|=+sw,dw|=sw?1:2,dw<<24|xw<<16},tK=ww=>Ds("traf",void 0,[cK(ww),MK(ww),nK(ww)]),cK=ww=>{rw(ww.currentChunk);let dw=0;dw|=8,dw|=16,dw|=32,dw|=131072;const xw=ww.currentChunk.samples[1]??ww.currentChunk.samples[0],sw={duration:xw.timescaleUnitsToNextSample,size:xw.size,flags:YK(xw)};return Ys("tfhd",0,131128,[Ks(ww.track.id),Ks(sw.duration),Ks(sw.size),Ks(sw.flags)])},MK=ww=>(rw(ww.currentChunk),Ys("tfdt",1,0,[vs(gK(ww.currentChunk.startTimestamp,ww.timescale))])),nK=ww=>{rw(ww.currentChunk);const dw=ww.currentChunk.samples.map((ww=>ww.timescaleUnitsToNextSample)),xw=ww.currentChunk.samples.map((ww=>ww.size)),sw=ww.currentChunk.samples.map(YK),Kw=ww.currentChunk.samples.map((dw=>gK(dw.timestamp-dw.decodeTimestamp,ww.timescale))),ow=new Set(dw),vw=new Set(xw),Ow=new Set(sw),Ww=new Set(Kw),Sw=2===Ow.size&&sw[0]!==sw[1],Cw=ow.size>1,Hw=vw.size>1,bw=!Sw&&Ow.size>1,mw=Ww.size>1||[...Ww].some((ww=>0!==ww));let Dw=0;return Dw|=1,Dw|=4*+Sw,Dw|=256*+Cw,Dw|=512*+Hw,Dw|=1024*+bw,Dw|=2048*+mw,Ys("trun",1,Dw,[Ks(ww.currentChunk.samples.length),Ks(ww.currentChunk.offset-ww.currentChunk.moofOffset||0),Sw?Ks(sw[0]):[],ww.currentChunk.samples.map(((ww,ow)=>[Cw?Ks(dw[ow]):[],Hw?Ks(xw[ow]):[],bw?Ks(sw[ow]):[],mw?os(Kw[ow]):[]]))])},VK=ww=>Ys("tfra",1,0,[Ks(ww.track.id),Ks(63),Ks(ww.finalizedChunks.length),ww.finalizedChunks.map((dw=>[vs(gK(dw.samples[0].timestamp,ww.timescale)),vs(dw.moofOffset),Ks(dw.trafIndex+1),Ks(1),Ks(1)]))]),IK=()=>Ys("mfro",0,0,[Ks(0)]),NK=()=>Ds("vtte"),PK=(ww,dw,xw,sw,Kw)=>Ds("vttc",void 0,[null!==Kw?Ds("vsid",[os(Kw)]):null,null!==xw?Ds("iden",[...gw.encode(xw)]):null,null!==dw?Ds("ctim",[...gw.encode(Xx(dw))]):null,null!==sw?Ds("sttg",[...gw.encode(sw)]):null,Ds("payl",[...gw.encode(ww)])]),yK=ww=>Ds("vtta",[...gw.encode(ww)]),EK=ww=>{const dw=[],xw=ww.format._options.metadataFormat??"auto",sw=ww.output._metadataTags;if("mdir"===xw||"auto"===xw&&!ww.isQuickTime){const ww=UK(sw);ww&&dw.push(ww)}else if("mdta"===xw){const ww=iK(sw);ww&&dw.push(ww)}else("udta"===xw||"auto"===xw&&ww.isQuickTime)&&fK(dw,ww.output._metadataTags);return 0===dw.length?null:Ds("udta",void 0,dw)},fK=(ww,dw)=>{for(const{key:xw,value:sw}of Yd(dw))switch(xw){case"title":ww.push(JK("\\xa9nam",sw));break;case"description":ww.push(JK("\\xa9des",sw));break;case"artist":ww.push(JK("\\xa9ART",sw));break;case"album":ww.push(JK("\\xa9alb",sw));break;case"albumArtist":ww.push(JK("albr",sw));break;case"genre":ww.push(JK("\\xa9gen",sw));break;case"date":ww.push(JK("\\xa9day",sw.toISOString().slice(0,10)));break;case"comment":ww.push(JK("\\xa9cmt",sw));break;case"lyrics":ww.push(JK("\\xa9lyr",sw));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Od(xw)}if(dw.raw)for(const xw in dw.raw){const sw=dw.raw[xw];null==sw||4!==xw.length||ww.some((ww=>ww.type===xw))||("string"===typeof sw?ww.push(JK(xw,sw)):sw instanceof Uint8Array&&ww.push(Ds(xw,Array.from(sw))))}},JK=(ww,dw)=>{const xw=gw.encode(dw);return Ds(ww,[ds(xw.length),ds(lK("und")),Array.from(xw)])},pK={"image/jpeg":13,"image/png":14,"image/bmp":27},TK=(ww,dw)=>{const xw=[];for(const{key:sw,value:Kw}of Yd(ww))switch(sw){case"title":xw.push({key:dw?"title":"\\xa9nam",value:aK(Kw)});break;case"description":xw.push({key:dw?"description":"\\xa9des",value:aK(Kw)});break;case"artist":xw.push({key:dw?"artist":"\\xa9ART",value:aK(Kw)});break;case"album":xw.push({key:dw?"album":"\\xa9alb",value:aK(Kw)});break;case"albumArtist":xw.push({key:dw?"album_artist":"aART",value:aK(Kw)});break;case"comment":xw.push({key:dw?"comment":"\\xa9cmt",value:aK(Kw)});break;case"genre":xw.push({key:dw?"genre":"\\xa9gen",value:aK(Kw)});break;case"beatsPerMinute":dw||xw.push({key:"tmpo",value:Ds("data",[Ks(21),Ks(0),ds(Kw)])});break;case"lyrics":xw.push({key:dw?"lyrics":"\\xa9lyr",value:aK(Kw)});break;case"date":xw.push({key:dw?"date":"\\xa9day",value:aK(Kw.toISOString().slice(0,10))});break;case"images":for(const ww of Kw)"coverFront"===ww.kind&&xw.push({key:"covr",value:Ds("data",[Ks(pK[ww.mimeType]??0),Ks(0),Array.from(ww.data)])});break;case"trackNumber":if(dw){const dw=void 0!==ww.tracksTotal?`${Kw}/${ww.tracksTotal}`:Kw.toString();xw.push({key:"track",value:aK(dw)})}else xw.push({key:"trkn",value:Ds("data",[Ks(0),Ks(0),ds(0),ds(Kw),ds(ww.tracksTotal??0),ds(0)])});break;case"discNumber":dw||xw.push({key:"disc",value:Ds("data",[Ks(0),Ks(0),ds(0),ds(Kw),ds(ww.discsTotal??0),ds(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Od(sw)}if(ww.raw)for(const sw in ww.raw){const Kw=ww.raw[sw];null==Kw||!dw&&4!==sw.length||xw.some((ww=>ww.key===sw))||("string"===typeof Kw?xw.push({key:sw,value:aK(Kw)}):Kw instanceof Uint8Array?xw.push({key:sw,value:Ds("data",[Ks(0),Ks(0),Array.from(Kw)])}):Kw instanceof Id&&xw.push({key:sw,value:Ds("data",[Ks(pK[Kw.mimeType]??0),Ks(0),Array.from(Kw.data)])}))}return xw},UK=ww=>{const dw=TK(ww,!1);return 0===dw.length?null:Ys("meta",0,0,void 0,[Ts(!1,"mdir","","appl"),Ds("ilst",void 0,dw.map((ww=>Ds(ww.key,void 0,[ww.value]))))])},iK=ww=>{const dw=TK(ww,!0);return 0===dw.length?null:Ds("meta",void 0,[Ts(!1,"mdta",""),Ys("keys",0,0,[Ks(dw.length)],dw.map((ww=>Ds("mdta",[...gw.encode(ww.key)])))),Ds("ilst",void 0,dw.map(((ww,dw)=>{const xw=String.fromCharCode(...Ks(dw+1));return Ds(xw,void 0,[ww.value])})))])},aK=ww=>Ds("data",[Ks(1),Ks(0),...gw.encode(ww)]),AK=(ww,dw)=>{switch(ww){case"avc":return dw.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return dw}},jK={avc:ww=>ww.info.decoderConfig&&Ds("avcC",[...Xw(ww.info.decoderConfig.description)]),hevc:ww=>ww.info.decoderConfig&&Ds("hvcC",[...Xw(ww.info.decoderConfig.description)]),vp8:zs,vp9:zs,av1:ww=>Ds("av1C",Jx(ww.info.decoderConfig.codec)),prores:null},hK=(ww,dw,xw)=>{switch(ww){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return dw}if(xw)switch(ww){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ww){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},qK=(ww,dw)=>{switch(ww){case"aac":case"mp3":case"vorbis":return Gs;case"opus":return Bs;case"flac":return Ls;case"ac3":return wK;case"eac3":return dK;case"dts":return xK}if(dw)switch(ww){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Fs}else switch(ww){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return gs}return null},uK={webvtt:"wvtt"},rK={webvtt:ww=>Ds("vttC",[...gw.encode(ww.info.config.description)])},lK=ww=>{rw(3===ww.length);let dw=0;for(let xw=0;xw<3;xw++)dw<<=5,dw+=ww.charCodeAt(xw)-96;return dw};class kK{constructor(ww,dw){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ww._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ww,ww._setMonotonicity(dw),ww._writerAcquired=!0}start(){rw(!this.started),this.target._start(),this.started=!0}write(ww){rw(this.started&&!this.finalized),this.maybeTrackWrites(ww),this.target._write(ww,this.pos),this.pos+=ww.byteLength}seek(ww){this.pos=ww}getPos(){return this.pos}async flush(){return rw(this.started&&!this.finalized),this.target._flush()}async finalize(){rw(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ww){if(!this.trackedWrites)return;let dw=this.getPos();if(dw<this.trackedStart){if(dw+ww.byteLength<=this.trackedStart)return;ww=ww.subarray(this.trackedStart-dw),dw=0}const xw=dw+ww.byteLength-this.trackedStart;let sw=this.trackedWrites.byteLength;for(;sw<xw;)sw*=2;if(sw!==this.trackedWrites.byteLength){const ww=new Uint8Array(sw);ww.set(this.trackedWrites,0),this.trackedWrites=ww}this.trackedWrites.set(ww,dw-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,dw+ww.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ww={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ww}}xw(13);class QK extends nd{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ww){!1!==this._monotonicity&&(this._monotonicity=ww)}_dispatchWrite(ww,dw){this.onwrite?.(ww,dw),this._emit("write",{start:ww,end:dw})}slice(ww){if(!Number.isInteger(ww)||ww<0)throw new TypeError("offset must be a non-negative integer.");return new FK(this,ww)}}const RK=65536,zK=2**32;class eK extends QK{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ww||"object"!==typeof ww)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ww.onFinalize&&"function"!==typeof ww.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ww,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(RK,{maxByteLength:zK})}catch{this._buffer=new ArrayBuffer(RK),this._supportsResize=!1}else this._buffer=new ArrayBuffer(RK);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ww){let dw=this._buffer.byteLength;for(;dw<ww;)dw*=2;if(dw!==this._buffer.byteLength){if(dw>zK)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(dw);else{const ww=new ArrayBuffer(dw),xw=new Uint8Array(ww);xw.set(this._bytes,0),this._buffer=ww,this._bytes=xw}}}_start(){}_write(ww,dw){this._ensureSize(dw+ww.byteLength),this._bytes.set(ww,dw),this._maxPos=Math.max(this._maxPos,dw+ww.byteLength),this._dispatchWrite(dw,dw+ww.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ww,dw){return this._bytes.slice(ww,dw)}}class GK extends QK{_start(){}_write(ww,dw){this._dispatchWrite(dw,dw+ww.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class FK extends QK{constructor(ww,dw){super(),this._baseTarget=ww,this._offset=dw}_start(){}_write(ww,dw){this._baseTarget._write(ww,this._offset+dw),this._dispatchWrite(dw,dw+ww.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ww){super._setMonotonicity(ww),this._baseTarget._setMonotonicity(ww)}}class ZK{constructor(ww,dw){if(this.rootPath=ww,this.getTarget=dw,"string"!==typeof ww)throw new TypeError("rootPath must be a string.");if("function"!==typeof dw)throw new TypeError("getTarget must be a function.")}}const XK=ww=>{const dw=ww.filePos,xw=zx(ww,9),sw=new Pd(xw);if(4095!==sw.readBits(12))return null;sw.skipBits(1);if(0!==sw.readBits(2))return null;const Kw=sw.readBits(1),ow=sw.readBits(2)+1,vw=sw.readBits(4);if(15===vw)return null;sw.skipBits(1);const Ow=sw.readBits(3);if(0===Ow)throw new Error("ADTS frames with channel configuration 0 are not supported.");sw.skipBits(1),sw.skipBits(1),sw.skipBits(1),sw.skipBits(1);const Ww=sw.readBits(13);sw.skipBits(11);const Sw=sw.readBits(2)+1;if(1!==Sw)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Cw=null;return 1===Kw?ww.filePos-=2:Cw=sw.readBits(16),{objectType:ow,samplingFrequencyIndex:vw,channelConfiguration:Ow,frameLength:Ww,numberOfAacFrames:Sw,crcCheck:Cw,startPos:dw}},BK=57600,LK=ww=>{const dw={},xw=ww.track;return void 0!==xw.metadata.name&&(dw.name=xw.metadata.name),dw},gK=function(ww,dw){const xw=ww*dw;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(xw):xw},wo=ww=>{if(0===ww.samples.length)return 0;let dw=1/0,xw=-1/0;for(let sw=0;sw<ww.samples.length;sw++){const Kw=ww.samples[sw];Kw.timestamp<dw&&(dw=Kw.timestamp),Kw.timestamp+Kw.duration>xw&&(xw=Kw.timestamp+Kw.duration)}return dw===1/0?0:xw-dw};class xo extends Fx{constructor(ww,dw){super(ww),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new eK,this.auxWriter=new kK(this.auxTarget,!1),this.auxBoxWriter=new Bx(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=vd(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=dw,this.formatOptions={...dw._options},this.isQuickTime=dw instanceof Eo,this.isCmaf=dw instanceof yo,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(dw instanceof yo?1/0:1),this.auxWriter.start()}async start(){const ww=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ww=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ww instanceof eK)),this.boxWriter=new Bx(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof eK&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ww=await this.output._getInitTarget(),dw=new kK(ww,!0);dw.start(),this.initWriter=dw,this.initBoxWriter=new Bx(dw)}const dw=this.output.tracks.some((ww=>ww.isVideoTrack()&&"avc"===ww.source._codec));{const ww=this.initBoxWriter??this.boxWriter;if(rw(ww),this.formatOptions.onFtyp&&ww.writer.startTrackingWrites(),ww.writeBox((ww=>{const dw=512;return ww.isQuickTime?Ds("ftyp",[bs("qt  "),Ks(dw),bs("qt  ")]):ww.fragmented?ww.cmaf?Ds("ftyp",[bs("iso5"),Ks(dw),bs("iso5"),bs("iso6"),bs("mp41"),bs("cmfc"),bs("dash")]):Ds("ftyp",[bs("iso5"),Ks(dw),bs("iso5"),bs("iso6"),bs("mp41")]):Ds("ftyp",[bs("isom"),Ks(dw),bs("isom"),ww.holdsAvc?bs("avc1"):[],bs("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:dw,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:dw,start:xw}=ww.writer.stopTrackingWrites();this.formatOptions.onFtyp(dw,xw)}this.ftypSize=ww.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const xw of this.output.tracks)if(void 0===xw.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(rw(this.writer),rw(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ms(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const xw of this.output.tracks)xw.isVideoTrack()&&xw.metadata.decoderConfig?this.getVideoTrackData(xw,xw.metadata.primingPacket??null,{decoderConfig:xw.metadata.decoderConfig}):xw.isAudioTrack()&&xw.metadata.decoderConfig&&this.getAudioTrackData(xw,xw.metadata.primingPacket??null,{decoderConfig:xw.metadata.decoderConfig});ww()}allTracksAreKnown(){for(const ww of this.output.tracks)if(!ww.source._closed&&!this.trackDatas.some((dw=>dw.track===ww)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ww=this.trackDatas.map((ww=>{if("video"===ww.type)return ww.info.decoderConfig.codec;if("audio"===ww.type)return ww.info.decoderConfig.codec;return{webvtt:"wvtt"}[ww.track.source._codec]}));return(ww=>{let dw=(ww.hasVideo?"video/":ww.hasAudio?"audio/":"application/")+(ww.isQuickTime?"quicktime":"mp4");ww.codecStrings.length>0&&(dw+=`; codecs="${[...new Set(ww.codecStrings)].join(", ")}"`);return dw})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ww=>"video"===ww.type)),hasAudio:this.trackDatas.some((ww=>"audio"===ww.type)),codecStrings:ww})}getVideoTrackData(ww,dw,xw){const sw=this.trackDatas.find((dw=>dw.track===ww));if(sw)return sw;qx(xw,ww.source._codec),rw(xw),rw(xw.decoderConfig);const Kw={...xw.decoderConfig};rw(void 0!==Kw.codedWidth),rw(void 0!==Kw.codedHeight);let ow=!1;if("avc"!==ww.source._codec||Kw.description){if("hevc"===ww.source._codec&&!Kw.description){if(!dw)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ww=Zd(dw.data);if(!ww)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Kw.description=(ww=>{const dw=[];dw.push(ww.configurationVersion),dw.push((3&ww.generalProfileSpace)<<6|(1&ww.generalTierFlag)<<5|31&ww.generalProfileIdc),dw.push(ww.generalProfileCompatibilityFlags>>>24&255),dw.push(ww.generalProfileCompatibilityFlags>>>16&255),dw.push(ww.generalProfileCompatibilityFlags>>>8&255),dw.push(255&ww.generalProfileCompatibilityFlags),dw.push(...ww.generalConstraintIndicatorFlags),dw.push(255&ww.generalLevelIdc),dw.push(240|ww.minSpatialSegmentationIdc>>8&15),dw.push(255&ww.minSpatialSegmentationIdc),dw.push(252|3&ww.parallelismType),dw.push(252|3&ww.chromaFormatIdc),dw.push(248|7&ww.bitDepthLumaMinus8),dw.push(248|7&ww.bitDepthChromaMinus8),dw.push(ww.avgFrameRate>>8&255),dw.push(255&ww.avgFrameRate),dw.push((3&ww.constantFrameRate)<<6|(7&ww.numTemporalLayers)<<3|(1&ww.temporalIdNested)<<2|3&ww.lengthSizeMinusOne),dw.push(255&ww.arrays.length);for(const xw of ww.arrays){dw.push((1&xw.arrayCompleteness)<<7|63&xw.nalUnitType),dw.push(xw.nalUnits.length>>8&255),dw.push(255&xw.nalUnits.length);for(const ww of xw.nalUnits){dw.push(ww.length>>8&255),dw.push(255&ww.length);for(let xw=0;xw<ww.length;xw++)dw.push(ww[xw])}}return new Uint8Array(dw)})(ww),ow=!0}}else{if(!dw)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ww=Rd(dw.data);if(!ww)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Kw.description=(ww=>{const dw=[];dw.push(ww.configurationVersion),dw.push(ww.avcProfileIndication),dw.push(ww.profileCompatibility),dw.push(ww.avcLevelIndication),dw.push(252|3&ww.lengthSizeMinusOne),dw.push(224|31&ww.sequenceParameterSets.length);for(const xw of ww.sequenceParameterSets){const ww=xw.byteLength;dw.push(ww>>8),dw.push(255&ww);for(let sw=0;sw<ww;sw++)dw.push(xw[sw])}dw.push(ww.pictureParameterSets.length);for(const xw of ww.pictureParameterSets){const ww=xw.byteLength;dw.push(ww>>8),dw.push(255&ww);for(let sw=0;sw<ww;sw++)dw.push(xw[sw])}if((100===ww.avcProfileIndication||110===ww.avcProfileIndication||122===ww.avcProfileIndication||144===ww.avcProfileIndication)&&null!==ww.chromaFormat){rw(null!==ww.bitDepthLumaMinus8),rw(null!==ww.bitDepthChromaMinus8),rw(null!==ww.sequenceParameterSetExt),dw.push(252|3&ww.chromaFormat),dw.push(248|7&ww.bitDepthLumaMinus8),dw.push(248|7&ww.bitDepthChromaMinus8),dw.push(ww.sequenceParameterSetExt.length);for(const xw of ww.sequenceParameterSetExt){const ww=xw.byteLength;dw.push(ww>>8),dw.push(255&ww);for(let sw=0;sw<ww;sw++)dw.push(xw[sw])}}return new Uint8Array(dw)})(ww),ow=!0}const vw=((ww,dw)=>{const xw=ww<0?-1:1;let sw=0,Kw=1,ow=1,vw=0,Ow=ww=Math.abs(ww);for(;;){const ww=Math.floor(Ow),Ww=ww*ow+sw,Sw=ww*vw+Kw;if(Sw>dw)return{num:xw*ow,den:vw};if(sw=ow,Kw=vw,ow=Ww,vw=Sw,Ow=1/(Ow-ww),!isFinite(Ow))break}return{num:xw*ow,den:vw}})(1/(ww.metadata.frameRate??BK),1e6).den,Ow=Kw.displayAspectWidth,Ww=Kw.displayAspectHeight,Sw=void 0===Ow||void 0===Ww?{num:1,den:1}:cd({num:Ow*Kw.codedHeight,den:Ww*Kw.codedWidth}),Cw="ap4h"===Kw.codec||"ap4x"===Kw.codec,Hw={muxer:this,track:ww,type:"video",info:{width:Kw.codedWidth,height:Kw.codedHeight,pixelAspectRatio:Sw,decoderConfig:Kw,requiresAnnexBTransformation:ow,hasAlphaChannel:Cw},timescale:vw,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0};return this.trackDatas.push(Hw),this.trackDatas.sort(((ww,dw)=>ww.track.id-dw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Hw}getAudioTrackData(ww,dw,xw){const sw=this.trackDatas.find((dw=>dw.track===ww));if(sw)return sw;rx(xw,ww.source._codec),rw(xw),rw(xw.decoderConfig);const Kw={...xw.decoderConfig};let ow=!1;if("aac"===ww.source._codec&&!Kw.description){if(!dw)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ww=XK(Qx.tempFromBytes(dw.data));if(!ww)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const xw=yd[ww.samplingFrequencyIndex],sw=Ed[ww.channelConfiguration];if(void 0===xw||void 0===sw)throw new Error("Invalid ADTS frame header.");Kw.description=fd({objectType:ww.objectType,outputSampleRate:xw,outputNumberOfChannels:sw}),ow=!0}if(!dw){if("ac3"===ww.source._codec||"eac3"===ww.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ww.source._codec)throw new Error("DTS requires a priming packet.")}const vw={muxer:this,track:ww,type:"audio",info:{numberOfChannels:xw.decoderConfig.numberOfChannels,sampleRate:xw.decoderConfig.sampleRate,decoderConfig:Kw,requiresPcmTransformation:!this.isFragmented&&Vx.includes(ww.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:ow,primingPacket:dw},timescale:Kw.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0};return this.trackDatas.push(vw),this.trackDatas.sort(((ww,dw)=>ww.track.id-dw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),vw}getSubtitleTrackData(ww,dw){const xw=this.trackDatas.find((dw=>dw.track===ww));if(xw)return xw;lx(dw),rw(dw),rw(dw.config);const sw={muxer:this,track:ww,type:"subtitle",info:{config:dw.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ww.source._nominalBitrate??ww.metadata.averageBitrate??0,maxBitrate:ww.source._nominalBitrate??ww.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(sw),this.trackDatas.sort(((ww,dw)=>ww.track.id-dw.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),sw}async addEncodedVideoPacket(ww,dw,xw){const sw=await this.mutex.acquire();try{const sw=this.getVideoTrackData(ww,dw,xw);let Kw=dw.data;if(sw.info.requiresAnnexBTransformation){const ww=[...rd(Kw)].map((ww=>Kw.subarray(ww.offset,ww.offset+ww.length)));if(0===ww.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Kw=Qd(ww,4)}this.validateTimestamp(sw.track,dw.timestamp,"key"===dw.type);const ow=this.createSampleForTrack(sw,Kw,dw.timestamp,dw.duration,dw.type);await this.registerSample(sw,ow)}finally{sw()}}async addEncodedAudioPacket(ww,dw,xw){const sw=await this.mutex.acquire();try{const sw=this.getAudioTrackData(ww,dw,xw);let Kw=dw.data;if(sw.info.requiresAdtsStripping){const ww=XK(Qx.tempFromBytes(Kw));if(!ww)throw new Error("Expected ADTS frame, didn\'t get one.");const dw=null===ww.crcCheck?7:9;Kw=Kw.subarray(dw)}this.validateTimestamp(sw.track,dw.timestamp,"key"===dw.type);let ow=dw.timestamp,vw=dw.duration;if(sw.info.requiresPcmTransformation){const ww=Tx(sw.info.decoderConfig.codec).sampleSize*sw.info.numberOfChannels;if(vw=Kw.byteLength/ww/sw.info.sampleRate,null!==sw.info.expectedNextPcmPacketTimestamp){const ww=ow-sw.info.expectedNextPcmPacketTimestamp;if(ww<.01)ow=sw.info.expectedNextPcmPacketTimestamp;else{const dw=await this.padWithSilence(sw,sw.info.expectedNextPcmPacketTimestamp,ww);ow=sw.info.expectedNextPcmPacketTimestamp+dw}}sw.info.expectedNextPcmPacketTimestamp=ow+vw}const Ow=this.createSampleForTrack(sw,Kw,ow,vw,dw.type);await this.registerSample(sw,Ow)}finally{sw()}}async padWithSilence(ww,dw,xw){const sw=gK(xw,ww.timescale);if(xw=sw/ww.timescale,sw>0){const{sampleSize:Kw,silentValue:ow}=Tx(ww.info.decoderConfig.codec),vw=sw*ww.info.numberOfChannels,Ow=new Uint8Array(Kw*vw).fill(ow),Ww=this.createSampleForTrack(ww,new Uint8Array(Ow.buffer),dw,xw,"key");await this.registerSample(ww,Ww)}return xw}async addSubtitleCue(ww,dw,xw){const sw=await this.mutex.acquire();try{const sw=this.getSubtitleTrackData(ww,xw);this.validateTimestamp(sw.track,dw.timestamp,!0),"webvtt"===ww.source._codec&&(sw.cueQueue.push(dw),await this.processWebVTTCues(sw,dw.timestamp))}finally{sw()}}async processWebVTTCues(ww,dw){for(;ww.cueQueue.length>0;){ww.lastCueEndTimestamp??=Math.min(0,ww.cueQueue[0].timestamp);const xw=new Set([]);for(const Ww of ww.cueQueue)rw(Ww.timestamp<=dw),rw(ww.lastCueEndTimestamp<=Ww.timestamp+Ww.duration),xw.add(Math.max(Ww.timestamp,ww.lastCueEndTimestamp)),xw.add(Ww.timestamp+Ww.duration);const sw=[...xw].sort(((ww,dw)=>ww-dw)),Kw=sw[0],ow=sw[1]??Kw;if(dw<ow)break;if(ww.lastCueEndTimestamp<Kw){this.auxWriter.seek(0);const dw=NK();this.auxBoxWriter.writeBox(dw);const xw=this.auxTarget._getSlice(0,this.auxWriter.getPos()),sw=this.createSampleForTrack(ww,xw,ww.lastCueEndTimestamp,Kw-ww.lastCueEndTimestamp,"key");await this.registerSample(ww,sw),ww.lastCueEndTimestamp=Kw}this.auxWriter.seek(0);for(let dw=0;dw<ww.cueQueue.length;dw++){const xw=ww.cueQueue[dw];if(xw.timestamp>=ow)break;Zx.lastIndex=0;const sw=Zx.test(xw.text),vw=xw.timestamp+xw.duration;let Ow=ww.cueToSourceId.get(xw);if(void 0===Ow&&ow<vw&&(Ow=ww.nextSourceId++,ww.cueToSourceId.set(xw,Ow)),xw.notes){const ww=yK(xw.notes);this.auxBoxWriter.writeBox(ww)}const Ww=PK(xw.text,sw?Kw:null,xw.identifier??null,xw.settings??null,Ow??null);this.auxBoxWriter.writeBox(Ww),vw===ow&&ww.cueQueue.splice(dw--,1)}const vw=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Ow=this.createSampleForTrack(ww,vw,Kw,ow-Kw,"key");await this.registerSample(ww,Ow),ww.lastCueEndTimestamp=ow}}createSampleForTrack(ww,dw,xw,sw,Kw){return{timestamp:xw,decodeTimestamp:xw,duration:sw,data:dw,size:dw.byteLength,type:Kw,timescaleUnitsToNextSample:gK(sw,ww.timescale)}}processTimestamps(ww,dw){if(0===ww.timestampProcessingQueue.length)return;if("audio"===ww.type&&ww.info.requiresPcmTransformation){rw(!this.isFragmented),ww.startTimestampOffset??=ww.timestampProcessingQueue[0].timestamp;let dw=0;for(let xw=0;xw<ww.timestampProcessingQueue.length;xw++){const sw=ww.timestampProcessingQueue[xw];dw+=gK(sw.duration,ww.timescale)}if(0===ww.timeToSampleTable.length)ww.timeToSampleTable.push({sampleCount:dw,sampleDelta:1});else{ew(ww.timeToSampleTable).sampleCount+=dw}return void(ww.timestampProcessingQueue.length=0)}const xw=ww.timestampProcessingQueue.map((ww=>ww.timestamp)).sort(((ww,dw)=>ww-dw));this.isFragmented?ww.startTimestampOffset??=Math.min(xw[0],0):ww.startTimestampOffset??=xw[0];for(let sw=0;sw<ww.timestampProcessingQueue.length;sw++){const dw=ww.timestampProcessingQueue[sw];dw.decodeTimestamp=xw[sw];const Kw=gK(dw.timestamp-dw.decodeTimestamp,ww.timescale),ow=gK(dw.duration,ww.timescale);if(null!==ww.lastTimescaleUnits){rw(ww.lastSample);const xw=gK(dw.decodeTimestamp,ww.timescale,!1),sw=Math.round(xw-ww.lastTimescaleUnits);if(rw(sw>=0),ww.lastTimescaleUnits+=sw,ww.lastSample.timescaleUnitsToNextSample=sw,!this.isFragmented){let dw=ew(ww.timeToSampleTable);if(rw(dw),1===dw.sampleCount){dw.sampleDelta=sw;const xw=ww.timeToSampleTable[ww.timeToSampleTable.length-2];xw&&xw.sampleDelta===sw&&(xw.sampleCount++,ww.timeToSampleTable.pop(),dw=xw)}else dw.sampleDelta!==sw&&(dw.sampleCount--,ww.timeToSampleTable.push(dw={sampleCount:1,sampleDelta:sw}));dw.sampleDelta===ow?dw.sampleCount++:ww.timeToSampleTable.push({sampleCount:1,sampleDelta:ow});const xw=ew(ww.compositionTimeOffsetTable);rw(xw),xw.sampleCompositionTimeOffset===Kw?xw.sampleCount++:ww.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Kw})}}else ww.lastTimescaleUnits=gK(dw.decodeTimestamp,ww.timescale,!1),this.isFragmented||(ww.timeToSampleTable.push({sampleCount:1,sampleDelta:ow}),ww.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Kw}));ww.lastSample=dw}if(ww.timestampProcessingQueue.length=0,rw(ww.lastSample),rw(null!==ww.lastTimescaleUnits),void 0!==dw&&0===ww.lastSample.timescaleUnitsToNextSample){rw("key"===dw.type);const xw=gK(dw.timestamp,ww.timescale,!1),sw=Math.round(xw-ww.lastTimescaleUnits);ww.lastSample.timescaleUnitsToNextSample=sw}}async registerSample(ww,dw){"key"===dw.type&&this.processTimestamps(ww,dw),ww.timestampProcessingQueue.push(dw),this.isFragmented?(ww.sampleQueue.push(dw),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ww,dw):await this.addSampleToTrack(ww,dw)}async addSampleToTrack(ww,dw){if(!this.isFragmented&&(ww.samples.push(dw),"reserve"===this.fastStart)){const dw=ww.track.metadata.maximumPacketCount;if(rw(void 0!==dw),ww.samples.length>dw)throw new Error(`Track #${ww.track.id} has already reached the maximum packet count (${dw}). Either add less packets or increase the maximum packet count.`)}let xw=!1;if(ww.currentChunk){ww.currentChunk.startTimestamp=Math.min(ww.currentChunk.startTimestamp,dw.timestamp);const sw=dw.timestamp-ww.currentChunk.startTimestamp;if(this.isFragmented){const Kw=this.trackDatas.every((xw=>{if(ww===xw)return"key"===dw.type;const sw=xw.sampleQueue[0];return sw?"key"===sw.type:xw.closed}));sw>=this.minimumFragmentDuration&&Kw&&dw.timestamp>this.maxWrittenTimestamp&&(xw=!0,await this.finalizeFragment())}else xw=sw>=.5}else xw=!0;xw&&(ww.currentChunk&&await this.finalizeCurrentChunk(ww),ww.currentChunk={startTimestamp:dw.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),rw(ww.currentChunk),ww.currentChunk.samples.push(dw),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,dw.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,dw.timestamp+dw.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,dw.timestamp))}async finalizeCurrentChunk(ww){if(rw(!this.isFragmented),rw(this.writer),!ww.currentChunk)return;ww.finalizedChunks.push(ww.currentChunk),this.finalizedChunks.push(ww.currentChunk);let dw=ww.currentChunk.samples.length;if("audio"===ww.type&&ww.info.requiresPcmTransformation&&(dw=ww.currentChunk.samples.reduce(((dw,xw)=>dw+gK(xw.duration,ww.timescale)),0)),0!==ww.compactlyCodedChunkTable.length&&ew(ww.compactlyCodedChunkTable).samplesPerChunk===dw||ww.compactlyCodedChunkTable.push({firstChunk:ww.finalizedChunks.length,samplesPerChunk:dw}),"in-memory"!==this.fastStart){ww.currentChunk.offset=this.writer.getPos();for(const dw of ww.currentChunk.samples)rw(dw.data),this.writer.write(dw.data),dw.data=null;await this.writer.flush()}else ww.currentChunk.offset=0}async interleaveSamples(){let ww=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(rw(this.isFragmented),ww||this.allTracksAreKnown())ww:for(;;){let dw=null,xw=1/0;for(const Kw of this.trackDatas){if(!ww&&0===Kw.sampleQueue.length&&!Kw.closed)break ww;Kw.sampleQueue.length>0&&Kw.sampleQueue[0].timestamp<xw&&(dw=Kw,xw=Kw.sampleQueue[0].timestamp)}if(!dw)break;const sw=dw.sampleQueue.shift();await this.addSampleToTrack(dw,sw)}}async finalizeFragment(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(rw(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ww=this.initBoxWriter??this.boxWriter;rw(ww),this.formatOptions.onMoov&&ww.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const dw=ns(this);if(ww.writeBox(dw),this.formatOptions.onMoov){const{data:dw,start:xw}=ww.writer.stopTrackingWrites();this.formatOptions.onMoov(dw,xw)}if(this.isCmaf){rw(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new Bx(this.writer);const ww=this.boxWriter.measureBox(ts()),dw=this.boxWriter.measureBox(cs(this,0));this.segmentHeaderSize=ww+dw,this.writer.seek(this.segmentHeaderSize)}}rw(this.writer),rw(this.boxWriter);const dw=this.trackDatas.filter((ww=>ww.currentChunk));if(0===dw.length)return void(ww&&await this.writer.flush());const xw=this.nextFragmentNumber++,sw=mK(xw,dw),Kw=this.writer.getPos(),ow=Kw+this.boxWriter.measureBox(sw);let vw=ow+8,Ow=1/0;for(let bw=0;bw<dw.length;bw++){const ww=dw[bw];rw(ww.currentChunk),rw(null!==ww.startTimestampOffset),ww.currentChunk.offset=vw,ww.currentChunk.moofOffset=Kw,ww.currentChunk.trafIndex=bw,ww.currentChunk.startTimestamp-=ww.startTimestampOffset;for(const dw of ww.currentChunk.samples)vw+=dw.size,dw.timestamp-=ww.startTimestampOffset,dw.decodeTimestamp-=ww.startTimestampOffset;Ow=Math.min(Ow,ww.currentChunk.startTimestamp)}const Ww=vw-ow,Sw=Ww>=2**32;if(Sw)for(const bw of dw)bw.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Cw=mK(xw,dw);if(this.boxWriter.writeBox(Cw),this.formatOptions.onMoof){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ww,dw,Ow)}rw(this.writer.getPos()===ow),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Hw=Ms(Sw);Hw.size=Ww,this.boxWriter.writeBox(Hw),this.writer.seek(ow+(Sw?16:8));for(const bw of dw)for(const ww of bw.currentChunk.samples)this.writer.write(ww.data),ww.data=null;if(this.formatOptions.onMdat){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,dw)}for(const bw of dw)bw.finalizedChunks.push(bw.currentChunk),this.finalizedChunks.push(bw.currentChunk),bw.currentChunk=null;ww&&await this.writer.flush()}async registerSampleFastStartReserve(ww,dw){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ww,dw)):ww.sampleQueue.push(dw)}async createFastStartReserveMdat(){rw(this.writer),rw(this.boxWriter),this.ensureOneEnabledTrack();const ww=ns(this),dw=this.boxWriter.measureBox(ww)+this.computeSampleTableSizeUpperBound()+4096;rw(null!==this.ftypSize),this.writer.seek(this.ftypSize+dw),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ms(!0),this.boxWriter.writeBox(this.mdat);for(const xw of this.trackDatas){for(const ww of xw.sampleQueue)await this.addSampleToTrack(xw,ww);xw.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){rw("reserve"===this.fastStart);let ww=0;for(const dw of this.trackDatas){const xw=dw.track.metadata.maximumPacketCount;rw(void 0!==xw),ww+=8*Math.ceil(2/3*xw),ww+=4*xw,ww+=8*Math.ceil(2/3*xw),ww+=12*Math.ceil(2/3*xw),ww+=4*xw,ww+=8*xw}return ww}async onTrackClose(ww){const dw=await this.mutex.acquire(),xw=this.trackDatas.find((dw=>dw.track===ww));xw&&(xw.closed=!0,"subtitle"===xw.type&&"webvtt"===ww.source._codec&&await this.processWebVTTCues(xw,1/0),this.processTimestamps(xw)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),dw()}ensureOneEnabledTrack(){for(const ww of["video","audio","subtitle"]){const dw=this.trackDatas.filter((dw=>dw.type===ww));if(0===dw.length)continue;if(!dw.some((ww=>!1!==ww.track.metadata.disposition?.default))){const ww=dw[0];ww.track.metadata.disposition={...ww.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){rw(this.isFragmented);const ww=await this.mutex.acquire();try{for(const ww of this.trackDatas)"subtitle"===ww.type&&"webvtt"===ww.track.source._codec&&await this.processWebVTTCues(ww,1/0),this.processTimestamps(ww);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ww()}}async finalize(){const ww=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const xw of this.trackDatas)xw.closed=!0,"subtitle"===xw.type&&"webvtt"===xw.track.source._codec&&await this.processWebVTTCues(xw,1/0),this.processTimestamps(xw);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const xw of this.trackDatas){await this.finalizeCurrentChunk(xw);const ww=wo(xw);if(ww>0){let dw=0;for(const ww of xw.samples)dw+=ww.size;xw.avgBitrate=Math.round(8*dw/ww)}else xw.avgBitrate=0;let dw=0,sw=0,Kw=0;for(let ow=0;ow<xw.samples.length;ow++){const ww=xw.samples[ow];for(sw+=ww.size;ww.decodeTimestamp-xw.samples[dw].decodeTimestamp>=1;)sw-=xw.samples[dw].size,dw++;Kw=Math.max(Kw,sw)}if(xw.maxBitrate=8*Kw,null!==xw.startTimestampOffset)for(let ow=0;ow<xw.samples.length;ow++){const ww=xw.samples[ow];ww.timestamp-=xw.startTimestampOffset,ww.decodeTimestamp-=xw.startTimestampOffset}}if(rw(this.writer),rw(this.boxWriter),"in-memory"===this.fastStart){let ww;this.mdat=Ms(!1);for(let xw=0;xw<2;xw++){const dw=ns(this),xw=this.boxWriter.measureBox(dw);ww=this.boxWriter.measureBox(this.mdat);let sw=this.writer.getPos()+xw+ww;for(const Kw of this.finalizedChunks){Kw.offset=sw;for(const{data:dw}of Kw.samples)rw(dw),sw+=dw.byteLength,ww+=dw.byteLength}if(sw<2**32)break;ww>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const dw=ns(this);if(this.boxWriter.writeBox(dw),this.formatOptions.onMoov){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ww,dw)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ww,this.boxWriter.writeBox(this.mdat);for(const xw of this.finalizedChunks)for(const ww of xw.samples)rw(ww.data),this.writer.write(ww.data),ww.data=null;if(this.formatOptions.onMdat){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,dw)}}else if(this.isFragmented)if(this.isCmaf){const ww=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ts()),this.boxWriter.writeBox(cs(this,ww))}else{const ww=this.writer.getPos(),xw=(dw=this.trackDatas,Ds("mfra",void 0,[...dw.map(VK),IK()]));this.boxWriter.writeBox(xw);const sw=this.writer.getPos()-ww;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(sw)}else{rw(this.mdat);const ww=this.boxWriter.offsets.get(this.mdat);rw(void 0!==ww);const dw=this.writer.getPos()-ww;if(this.mdat.size=dw,this.mdat.largeSize=dw>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ww,dw)}const xw=ns(this);if("reserve"===this.fastStart){rw(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(xw);const ww=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ww})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(xw);if(this.formatOptions.onMoov){const{data:ww,start:dw}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ww,dw)}}var dw;ww()}}var so;!function(ww){ww[ww.EBML=440786851]="EBML",ww[ww.EBMLVersion=17030]="EBMLVersion",ww[ww.EBMLReadVersion=17143]="EBMLReadVersion",ww[ww.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ww[ww.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ww[ww.DocType=17026]="DocType",ww[ww.DocTypeVersion=17031]="DocTypeVersion",ww[ww.DocTypeReadVersion=17029]="DocTypeReadVersion",ww[ww.Void=236]="Void",ww[ww.Segment=408125543]="Segment",ww[ww.SeekHead=290298740]="SeekHead",ww[ww.Seek=19899]="Seek",ww[ww.SeekID=21419]="SeekID",ww[ww.SeekPosition=21420]="SeekPosition",ww[ww.Duration=17545]="Duration",ww[ww.Info=357149030]="Info",ww[ww.TimestampScale=2807729]="TimestampScale",ww[ww.MuxingApp=19840]="MuxingApp",ww[ww.WritingApp=22337]="WritingApp",ww[ww.Tracks=374648427]="Tracks",ww[ww.TrackEntry=174]="TrackEntry",ww[ww.TrackNumber=215]="TrackNumber",ww[ww.TrackUID=29637]="TrackUID",ww[ww.TrackType=131]="TrackType",ww[ww.FlagEnabled=185]="FlagEnabled",ww[ww.FlagDefault=136]="FlagDefault",ww[ww.FlagForced=21930]="FlagForced",ww[ww.FlagOriginal=21934]="FlagOriginal",ww[ww.FlagHearingImpaired=21931]="FlagHearingImpaired",ww[ww.FlagVisualImpaired=21932]="FlagVisualImpaired",ww[ww.FlagCommentary=21935]="FlagCommentary",ww[ww.FlagLacing=156]="FlagLacing",ww[ww.Name=21358]="Name",ww[ww.Language=2274716]="Language",ww[ww.LanguageBCP47=2274717]="LanguageBCP47",ww[ww.CodecID=134]="CodecID",ww[ww.CodecPrivate=25506]="CodecPrivate",ww[ww.CodecDelay=22186]="CodecDelay",ww[ww.SeekPreRoll=22203]="SeekPreRoll",ww[ww.DefaultDuration=2352003]="DefaultDuration",ww[ww.Video=224]="Video",ww[ww.PixelWidth=176]="PixelWidth",ww[ww.PixelHeight=186]="PixelHeight",ww[ww.DisplayWidth=21680]="DisplayWidth",ww[ww.DisplayHeight=21690]="DisplayHeight",ww[ww.DisplayUnit=21682]="DisplayUnit",ww[ww.AlphaMode=21440]="AlphaMode",ww[ww.Audio=225]="Audio",ww[ww.SamplingFrequency=181]="SamplingFrequency",ww[ww.Channels=159]="Channels",ww[ww.BitDepth=25188]="BitDepth",ww[ww.SimpleBlock=163]="SimpleBlock",ww[ww.BlockGroup=160]="BlockGroup",ww[ww.Block=161]="Block",ww[ww.BlockAdditions=30113]="BlockAdditions",ww[ww.BlockMore=166]="BlockMore",ww[ww.BlockAdditional=165]="BlockAdditional",ww[ww.BlockAddID=238]="BlockAddID",ww[ww.BlockDuration=155]="BlockDuration",ww[ww.ReferenceBlock=251]="ReferenceBlock",ww[ww.Cluster=524531317]="Cluster",ww[ww.Timestamp=231]="Timestamp",ww[ww.Cues=475249515]="Cues",ww[ww.CuePoint=187]="CuePoint",ww[ww.CueTime=179]="CueTime",ww[ww.CueTrackPositions=183]="CueTrackPositions",ww[ww.CueTrack=247]="CueTrack",ww[ww.CueClusterPosition=241]="CueClusterPosition",ww[ww.Colour=21936]="Colour",ww[ww.MatrixCoefficients=21937]="MatrixCoefficients",ww[ww.TransferCharacteristics=21946]="TransferCharacteristics",ww[ww.Primaries=21947]="Primaries",ww[ww.Range=21945]="Range",ww[ww.Projection=30320]="Projection",ww[ww.ProjectionType=30321]="ProjectionType",ww[ww.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ww[ww.ProjectionPosePitch=30324]="ProjectionPosePitch",ww[ww.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ww[ww.Attachments=423732329]="Attachments",ww[ww.AttachedFile=24999]="AttachedFile",ww[ww.FileDescription=18046]="FileDescription",ww[ww.FileName=18030]="FileName",ww[ww.FileMediaType=18016]="FileMediaType",ww[ww.FileData=18012]="FileData",ww[ww.FileUID=18094]="FileUID",ww[ww.Chapters=272869232]="Chapters",ww[ww.Tags=307544935]="Tags",ww[ww.Tag=29555]="Tag",ww[ww.Targets=25536]="Targets",ww[ww.TargetTypeValue=26826]="TargetTypeValue",ww[ww.TargetType=25546]="TargetType",ww[ww.TagTrackUID=25541]="TagTrackUID",ww[ww.TagEditionUID=25545]="TagEditionUID",ww[ww.TagChapterUID=25540]="TagChapterUID",ww[ww.TagAttachmentUID=25542]="TagAttachmentUID",ww[ww.SimpleTag=26568]="SimpleTag",ww[ww.TagName=17827]="TagName",ww[ww.TagLanguage=17530]="TagLanguage",ww[ww.TagString=17543]="TagString",ww[ww.TagBinary=17541]="TagBinary",ww[ww.ContentEncodings=28032]="ContentEncodings",ww[ww.ContentEncoding=25152]="ContentEncoding",ww[ww.ContentEncodingOrder=20529]="ContentEncodingOrder",ww[ww.ContentEncodingScope=20530]="ContentEncodingScope",ww[ww.ContentCompression=20532]="ContentCompression",ww[ww.ContentCompAlgo=16980]="ContentCompAlgo",ww[ww.ContentCompSettings=16981]="ContentCompSettings",ww[ww.ContentEncryption=20533]="ContentEncryption"}(so||(so={}));so.EBML,so.Segment,so.SeekHead,so.Info,so.Cluster,so.Tracks,so.Cues,so.Attachments,so.Chapters,so.Tags;const Ko=new Uint32Array(256);for(let Go=0;Go<256;Go++){let ww=Go<<24;for(let dw=0;dw<8;dw++)ww=2147483648&ww?ww<<1^79764919:ww<<1;Ko[Go]=ww>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const oo=new Uint32Array(256);for(let Go=0;Go<256;Go++){let ww=Go<<24;for(let dw=0;dw<8;dw++)ww=2147483648&ww?ww<<1^79764919:ww<<1;oo[Go]=ww>>>0&4294967295}const vo=ww=>{let dw=4294967295;for(let xw=0;xw<ww.length;xw++){const sw=ww[xw];dw=(dw<<8^oo[dw>>>24^sw])>>>0}return dw},Oo=new Uint8Array(16);{const ww=Bw(Oo);Oo[0]=0,ww.setUint16(1,45069,!1),ww.setUint16(3,1,!1),Oo[5]=193,Oo[6]=0,Oo[7]=0,ww.setUint16(8,1,!1),ww.setUint16(10,61440,!1),ww.setUint32(12,vo(Oo.subarray(0,12)),!1)}const Wo=new Uint8Array(0);class So{constructor(ww,dw,xw,sw){let Kw=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,ow=arguments.length>5?arguments[5]:void 0,vw=arguments.length>6?arguments[6]:void 0;if(this.data=ww,this.type=dw,this.timestamp=xw,this.duration=sw,this.sequenceNumber=Kw,ww===Wo&&void 0===ow)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===ow&&(ow=ww.byteLength),!(ww instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==dw&&"delta"!==dw)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(xw))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(sw)||sw<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Kw))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(ow)||ow<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==vw&&("object"!==typeof vw||!vw))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==vw?.alpha&&!(vw.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==vw?.alphaByteLength&&(!Number.isInteger(vw.alphaByteLength)||vw.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=ow,this.sideData=vw??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Wo}get microsecondTimestamp(){return Math.trunc(bd*this.timestamp)}get microsecondDuration(){return Math.trunc(bd*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ww,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ww,dw){if(!(ww instanceof EncodedVideoChunk||ww instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const xw=new Uint8Array(ww.byteLength);return ww.copyTo(xw),new So(xw,ww.type,ww.timestamp/1e6,(ww.duration??0)/1e6,void 0,void 0,dw)}clone(ww){if(void 0!==ww&&("object"!==typeof ww||null===ww))throw new TypeError("options, when provided, must be an object.");if(void 0!==ww?.data&&!(ww.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ww?.type&&"key"!==ww.type&&"delta"!==ww.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ww?.timestamp&&!Number.isFinite(ww.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ww?.duration&&!Number.isFinite(ww.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ww?.sequenceNumber&&!Number.isFinite(ww.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ww?.sideData&&("object"!==typeof ww.sideData||null===ww.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new So(ww?.data??this.data,ww?.type??this.type,ww?.timestamp??this.timestamp,ww?.duration??this.duration,ww?.sequenceNumber??this.sequenceNumber,this.byteLength,ww?.sideData??this.sideData)}}var Co;!function(ww){ww[ww.PCM=1]="PCM",ww[ww.IEEE_FLOAT=3]="IEEE_FLOAT",ww[ww.ALAW=6]="ALAW",ww[ww.MULAW=7]="MULAW",ww[ww.EXTENSIBLE=65534]="EXTENSIBLE"}(Co||(Co={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Ho=-1/0,bo=-1/0,mo=null;"undefined"!==typeof FinalizationRegistry&&(mo=new FinalizationRegistry((ww=>{const dw=performance.now();"video"===ww.type?(dw-Ho>=1e3&&(id._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Ho=dw),"undefined"!==typeof VideoFrame&&ww.data instanceof VideoFrame&&ww.data.close()):(dw-bo>=1e3&&(id._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),bo=dw),"undefined"!==typeof AudioData&&ww.data instanceof AudioData&&ww.data.close())})));const Do=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Do);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Yo{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ww){}close(){if(this._closingPromise)return;const ww=this._connectedTrack;if(!ww)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ww.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ww.output.state&&"finalized"!==ww.output.state&&ww.output._muxer.onTrackClose(ww)})()}async _flushOrWaitForOngoingClose(ww){return this._closingPromise??=(async()=>{await this._flushAndClose(ww),this._closed=!0})()}}class to extends Yo{constructor(ww){if(super(),!nx.includes(ww))throw new TypeError(`Invalid video codec \'${ww}\'. Must be one of: ${nx.join(", ")}.`);this._codec=ww}}const co=(ww,dw)=>{if(ww.metadata.hasOnlyKeyPackets&&"key"!==dw.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Mo extends to{constructor(ww){super(ww)}add(ww,dw){if(!(ww instanceof So))throw new TypeError("packet must be an EncodedPacket.");if(ww.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==dw&&(!dw||"object"!==typeof dw))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),co(this._connectedTrack,ww),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ww,dw)}}class no extends Yo{constructor(ww){if(super(),!Nx.includes(ww))throw new TypeError(`Invalid audio codec \'${ww}\'. Must be one of: ${Nx.join(", ")}.`);this._codec=ww}}class Vo extends Yo{constructor(ww){if(super(),!Px.includes(ww))throw new TypeError(`Invalid subtitle codec \'${ww}\'. Must be one of: ${Px.join(", ")}.`);this._codec=ww}}class Io{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ww=>nx.includes(ww)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ww=>Nx.includes(ww)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ww=>Px.includes(ww)))}_codecUnsupportedHint(ww){return""}_isFragmentedIsobmff(){return!1}}class No extends Io{constructor(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ww||"object"!==typeof ww)throw new TypeError("options must be an object.");if(void 0!==ww.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ww.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ww.minimumFragmentDuration&&(!td(ww.minimumFragmentDuration)||ww.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ww.onFtyp&&"function"!==typeof ww.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ww.onMoov&&"function"!==typeof ww.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ww.onMdat&&"function"!==typeof ww.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ww.onMoof&&"function"!==typeof ww.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ww.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ww.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ww}getSupportedTrackCounts(){const ww=2**32-1;return{video:{min:0,max:ww},audio:{min:0,max:ww},subtitle:{min:0,max:ww},total:{min:0,max:ww}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ww){return new xo(ww,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Po extends No{constructor(ww){super(ww)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...nx,...Ix,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Px]}_codecUnsupportedHint(ww){return(new Eo).getSupportedCodecs().includes(ww)?" Switching to MOV will grant support for this codec.":""}}class yo extends No{constructor(ww){super(ww)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...nx,...Ix,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Px]}}class Eo extends No{constructor(ww){super(ww)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...nx,...Nx]}_codecUnsupportedHint(ww){return(new Po).getSupportedCodecs().includes(ww)?" Switching to MP4 will grant support for this codec.":""}}const fo=["video","audio","subtitle"];class Jo{constructor(ww,dw,xw,sw,Kw){this.id=ww,this.output=dw,this.type=xw,this.source=sw,this.metadata=Kw}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ww){if(!(ww instanceof Jo))throw new TypeError("other must be an OutputTrack.");if(this===ww)return!1;const dw=Md(this.metadata.group),xw=Md(ww.metadata.group);for(const sw of dw){if(this.type!==ww.type&&xw.some((ww=>sw===ww)))return!0;if(xw.some((ww=>sw._pairedGroups.has(ww))))return!0}return!1}}class po extends Jo{constructor(ww,dw,xw,sw){super(ww,dw,"video",xw,sw)}}class To extends Jo{constructor(ww,dw,xw,sw){super(ww,dw,"audio",xw,sw)}}class Uo extends Jo{constructor(ww,dw,xw,sw){super(ww,dw,"subtitle",xw,sw)}}class io{constructor(){this._pairedGroups=new Set}pairWith(ww){if(!(ww instanceof io))throw new TypeError("other must be an OutputTrackGroup.");if(this===ww)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ww),ww._pairedGroups.add(this)}}const ao=ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("metadata must be an object.");if(void 0!==ww.languageCode&&(dw=ww.languageCode,!Hd.test(dw)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var dw;if(void 0!==ww.name&&"string"!==typeof ww.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ww.disposition&&(ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("disposition must be an object.");if(void 0!==ww.default&&"boolean"!==typeof ww.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ww.primary&&"boolean"!==typeof ww.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ww.forced&&"boolean"!==typeof ww.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ww.original&&"boolean"!==typeof ww.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ww.commentary&&"boolean"!==typeof ww.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ww.hearingImpaired&&"boolean"!==typeof ww.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ww.visuallyImpaired&&"boolean"!==typeof ww.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ww.disposition),void 0!==ww.maximumPacketCount&&(!Number.isInteger(ww.maximumPacketCount)||ww.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ww.bitrate&&(!Number.isFinite(ww.bitrate)||ww.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ww.averageBitrate&&(!Number.isFinite(ww.averageBitrate)||ww.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ww.group&&!(ww.group instanceof io)&&(!Array.isArray(ww.group)||ww.group.some((ww=>!(ww instanceof io)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Ao extends nd{get target(){const ww="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ww);const dw=this._getRootTarget();if(Dd(dw))throw new TypeError(ww);return dw}constructor(ww){if(super(),this.state="pending",this.defaultTrackGroup=new io,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new od,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ww||"object"!==typeof ww)throw new TypeError("options must be an object.");if(!(ww.format instanceof Io))throw new TypeError("options.format must be an OutputFormat.");if(!(ww.target instanceof QK||ww.target instanceof ZK))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ww.target instanceof QK&&this._rememberTarget(ww.target),void 0!==ww.initTarget&&!(ww.initTarget instanceof QK)&&"function"!==typeof ww.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ww.onFinalize&&"function"!==typeof ww.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ww.format,this._target=ww.target,this._onFinalize=ww.onFinalize??null,this._initTarget=ww.initTarget??null,this._initTarget instanceof QK&&this._rememberTarget(this._initTarget),this._muxer=ww.format._createMuxer(this)}_getTargetValidated(ww){rw(this._target instanceof ZK);const dw=this._target.getTarget(ww),xw=ww=>{if(!(ww instanceof QK))throw new TypeError("getTarget must return a Target.");return ww};return Dd(dw)?dw.then(xw):xw(dw)}async _getTarget(ww){rw(this._target instanceof ZK);const dw=await this._getTargetValidated(ww);return this._emit("target",{target:dw,request:ww,isRoot:ww.isRoot}),"canceled"===this.state?await dw._close():this._rememberTarget(dw),dw}_rememberTarget(ww){this._unfinalizedTargets.add(ww),ww.on("finalized",(()=>this._unfinalizedTargets.delete(ww)),{once:!0})}async _getInitTarget(){if(rw(null!==this._initTarget),this._initTarget instanceof QK)return this._initTarget;const ww=await this._initTarget();return"canceled"===this.state?await ww._close():this._rememberTarget(ww),ww}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof QK)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const ww={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},dw=this._getTargetValidated(ww),xw=dw=>("canceled"===this.state?dw._close():this._rememberTarget(dw),this._emit("target",{target:dw,request:ww,isRoot:!0}),this._rootTarget=dw,dw);return Dd(dw)?this._rootTargetPromise=dw.then(xw):xw(dw)}_getRootWriter(ww){return this._rootWriterPromise??=(async()=>{const dw=await this._getRootTarget(),xw=new kK(dw,"boolean"===typeof ww?ww:ww(dw));return xw.start(),xw})()}addVideoTrack(ww){let dw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof to))throw new TypeError("source must be a VideoSource.");if(ao(dw),void 0!==dw.rotation&&![0,90,180,270].includes(dw.rotation))throw new TypeError(`Invalid video rotation: ${dw.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==dw.flip&&"boolean"!==typeof dw.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==dw.transformationMatrix&&(!Array.isArray(dw.transformationMatrix)||9!==dw.transformationMatrix.length||!dw.transformationMatrix.every((ww=>Number.isFinite(ww)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==dw.frameRate&&(!Number.isFinite(dw.frameRate)||dw.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${dw.frameRate}. Must be a positive number.`);if(void 0!==dw.hasOnlyKeyPackets&&"boolean"!==typeof dw.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==dw.canBeTransparent&&"boolean"!==typeof dw.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==dw.decoderConfig&&qx({decoderConfig:dw.decoderConfig},ww._codec),void 0!==dw.primingPacket){if(!(dw.primingPacket instanceof So))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===dw.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const xw={...dw};return xw.group??=this.defaultTrackGroup,this._addTrack(new po(this.tracks.length+1,this,ww,xw))}addAudioTrack(ww){let dw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof no))throw new TypeError("source must be an AudioSource.");if(ao(dw),void 0!==dw.decoderConfig&&rx({decoderConfig:dw.decoderConfig},ww._codec),void 0!==dw.primingPacket){if(!(dw.primingPacket instanceof So))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===dw.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const xw={...dw};return xw.group??=this.defaultTrackGroup,this._addTrack(new To(this.tracks.length+1,this,ww,xw))}addSubtitleTrack(ww){let dw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ww instanceof Vo))throw new TypeError("source must be a SubtitleSource.");ao(dw);const xw={...dw};return xw.group??=this.defaultTrackGroup,this._addTrack(new Uo(this.tracks.length+1,this,ww,xw))}setMetadataTags(ww){if((ww=>{if(!ww||"object"!==typeof ww)throw new TypeError("tags must be an object.");if(void 0!==ww.title&&"string"!==typeof ww.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ww.description&&"string"!==typeof ww.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ww.artist&&"string"!==typeof ww.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ww.album&&"string"!==typeof ww.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ww.albumArtist&&"string"!==typeof ww.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ww.trackNumber&&(!Number.isInteger(ww.trackNumber)||ww.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ww.tracksTotal&&(!Number.isInteger(ww.tracksTotal)||ww.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ww.discNumber&&(!Number.isInteger(ww.discNumber)||ww.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ww.discsTotal&&(!Number.isInteger(ww.discsTotal)||ww.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ww.genre&&"string"!==typeof ww.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ww.date&&(!(ww.date instanceof Date)||Number.isNaN(ww.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ww.beatsPerMinute&&(!Number.isInteger(ww.beatsPerMinute)||ww.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ww.lyrics&&"string"!==typeof ww.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ww.images){if(!Array.isArray(ww.images))throw new TypeError("tags.images, when provided, must be an array.");for(const dw of ww.images){if(!dw||"object"!==typeof dw)throw new TypeError("Each image in tags.images must be an object.");if(!(dw.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof dw.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(dw.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ww.comment&&"string"!==typeof ww.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ww.raw){if(!ww.raw||"object"!==typeof ww.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const dw of Object.values(ww.raw))if(null!==dw&&"string"!==typeof dw&&(!Array.isArray(dw)||!dw.every((ww=>"string"===typeof ww)))&&!(dw instanceof Uint8Array)&&!(dw instanceof Id)&&!(dw instanceof Nd)&&!Vd(dw))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ww),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ww}_addTrack(ww){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ww.source._connectedTrack)throw new Error("Source is already used for a track.");const dw=this.format.getSupportedTrackCounts(),xw=this.tracks.reduce(((dw,xw)=>dw+(xw.type===ww.type?1:0)),0),sw=dw[ww.type].max;if(xw===sw)throw new Error(0===sw?`${this.format._name} does not support ${ww.type} tracks.`:`${this.format._name} does not support more than ${sw} ${ww.type} track`+(1===sw?"":"s")+".");const Kw=dw.total.max;if(this.tracks.length===Kw)throw new Error(`${this.format._name} does not support more than ${Kw} tracks`+(1===Kw?"":"s")+" in total.");if(ww.isVideoTrack()){const dw=this.format.getSupportedVideoCodecs();if(0===dw.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!dw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${dw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}else if(ww.isAudioTrack()){const dw=this.format.getSupportedAudioCodecs();if(0===dw.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!dw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${dw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}else if(ww.isSubtitleTrack()){const dw=this.format.getSupportedSubtitleCodecs();if(0===dw.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ww.source._codec));if(!dw.includes(ww.source._codec))throw new Error(`Codec \'${ww.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${dw.map((ww=>`\'${ww}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ww.source._codec))}return this.tracks.push(ww),ww.source._connectedTrack=ww,ww}hasEnoughTracks(){const ww=this.format.getSupportedTrackCounts();for(const xw of fo){if(this.tracks.reduce(((ww,dw)=>ww+(dw.type===xw?1:0)),0)<ww[xw].min)return!1}const dw=ww.total.min;return!(this.tracks.length<dw)}async start(){const ww=this.format.getSupportedTrackCounts();for(const xw of fo){const dw=this.tracks.reduce(((ww,dw)=>ww+(dw.type===xw?1:0)),0),sw=ww[xw].min;if(dw<sw)throw new Error(sw===ww[xw].max?`${this.format._name} requires exactly ${sw} ${xw} track${1===sw?"":"s"}.`:`${this.format._name} requires at least ${sw} ${xw} track${1===sw?"":"s"}.`)}const dw=ww.total.min;if(this.tracks.length<dw)throw new Error(dw===ww.total.max?`${this.format._name} requires exactly ${dw} track`+(1===dw?"":"s")+".":`${this.format._name} requires at least ${dw} track`+(1===dw?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(id._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ww=this._mutex.acquire();try{await this._muxer.start();const ww=this.tracks.map((ww=>ww.source._start()));await Promise.all(ww)}finally{(await ww)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ww=await this._mutex.acquire();try{const ww=this.tracks.map((ww=>ww.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ww),await Promise.all([...this._unfinalizedTargets].map((ww=>ww._close()))),this._unfinalizedTargets.clear()}finally{ww()}})():void("finalized"===this.state&&id._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(id._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ww=await this._mutex.acquire();try{const ww=this.tracks.map((ww=>ww.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ww),await this._muxer.finalize(),this._rootWriterPromise){const ww=await this._rootWriterPromise;ww.finalized||(await ww.flush(),await ww.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(dw){throw this.state="canceled",dw}finally{await Promise.all([...this._unfinalizedTargets].map((ww=>ww._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ww()}})()}}class jo{constructor(ww,dw,xw,sw,Kw){this.frameDurationS=xw,this.onFragment=Kw,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=dw,this.lastTimestampUs=dw;const ow=ww=>{this.boxes.push(ww)};this.output=new Ao({format:new Po({fastStart:"fragmented",minimumFragmentDuration:sw,onFtyp:ow,onMoov:ow,onMoof:ow,onMdat:ww=>{ow(ww),this.fragmentDone()}}),target:new GK}),this.source=new Mo(ww),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ww,dw){const xw=new Uint8Array(ww.byteLength);ww.copyTo(xw),this.addData(xw,ww.type,ww.timestamp,dw)}addData(ww,dw,xw,sw){const Kw=new So(ww,dw,(xw-this.firstTimestampUs)/1e6,this.frameDurationS),ow=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,xw),this.pending=this.pending.then((()=>(this.addingTimestampUs=xw,this.source.add(Kw,ow?{decoderConfig:sw}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ww;const dw=ho(this.boxes);this.boxes=[],this.onFragment({bytes:dw,endUs:null!==(ww=this.addingTimestampUs)&&void 0!==ww?ww:this.lastTimestampUs+1e6*this.frameDurationS})}}function ho(ww){const dw=new Uint8Array(ww.reduce(((ww,dw)=>ww+dw.byteLength),0));let xw=0;for(const sw of ww)dw.set(sw,xw),xw+=sw.byteLength;return dw}class qo{constructor(ww,dw,xw,sw){this.plan=ww,this.emit=xw,this.onSlotsLow=sw,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=dw}get partCount(){return this.nextIndex}addFragment(ww){let{bytes:dw,endUs:xw}=ww;this.pendingBytes>0&&this.pendingBytes+dw.byteLength>this.plan.maxBytes&&this.emitPending();let sw=0;for(;dw.byteLength-sw>this.plan.maxBytes-this.pendingBytes;){const ww=this.plan.maxBytes-this.pendingBytes;this.hold(dw.subarray(sw,sw+ww)),sw+=ww,this.emitPending()}this.hold(dw.subarray(sw)),this.completeUntilUs=xw,xw-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ww){this.pending.push(ww),this.pendingBytes+=ww.byteLength}emitPending(){var ww;const dw=ho(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ww=this.completeUntilUs)&&void 0!==ww?ww:this.partStartUs,this.emit({index:this.nextIndex++,bytes:dw,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class uo{constructor(ww,dw,xw,sw){let Kw=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,vw=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ww,this.partPlan=dw,this.post=xw,this.onSegmentEncoded=sw,this.journal=Kw,this.onMuxFailed=vw,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new ow,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ww){this.clock.noteArrival(ww)}recordingMs(ww){return this.clock.recordingMs(ww)}requestCut(){this.cutRequested=!0}needsKeyFrame(ww){const dw=null===this.segment?0:(ww-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||dw>=this.segmentDurationMs))&&(this.pendingCutUs=ww);const xw=this.keyFrameMissed||this.pendingCutUs===ww;return this.cutRequested=!1,this.keyFrameMissed=!1,xw}onChunk(ww,dw,xw){if(null!==dw&&void 0!==dw&&dw.decoderConfig&&(this.decoderConfig=dw.decoderConfig),null!==this.pendingCutUs&&ww.timestamp>=this.pendingCutUs){if("key"!==ww.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ww.timestamp,xw),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const sw=this.segment;if(null===sw.journalHeader)return sw.mp4.add(ww,this.decoderConfig),ww.byteLength;const Kw=new Uint8Array(ww.byteLength);return ww.copyTo(Kw),sw.mp4.addData(Kw,ww.type,ww.timestamp,this.decoderConfig),sw.chunkTimestampsUs.push(ww.timestamp),sw.unjournaled.push({recordingId:sw.journalHeader.recordingId,segmentId:sw.journalId,index:sw.chunkCount++,timestampUs:ww.timestamp,key:"key"===ww.type,data:Kw}),performance.now()-sw.lastJournalMs>=250&&this.journalChunks(sw),ww.byteLength}openSegment(ww,dw){const xw=this.nextJournalId++,sw=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:xw,containerCodec:dw.containerCodec,codec:dw.codec,width:dw.width,height:dw.height,fps:dw.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ww,epochOffsetMs:this.clock.epochOffsetMs}:null,Kw=[],ow=new qo(this.partPlan,ww,(ow=>{this.postPart(xw,dw,ww,ow,null===sw?null:Kw)}),(()=>{var ww;(null===(ww=this.segment)||void 0===ww?void 0:ww.journalId)===xw&&this.requestCut()})),vw=this.partPlan.keyframeIntervalMs/1e3*.9,Ow=new jo(dw.containerCodec,ww,1/dw.fps,vw,(ww=>{ow.addFragment(ww)}));return this.post({type:"videoSegmentOpened",journalId:xw}),{mp4:Ow,parts:ow,format:dw,journalId:xw,journalHeader:sw,unjournaled:[],chunkTimestampsUs:Kw,chunkCount:0,lastJournalMs:performance.now()}}postPart(ww,dw,xw,sw,Kw){const{width:ow,height:vw,codec:Ow,fps:Ww}=dw,{startMs:Sw}=function(ww,dw,xw,sw){const Kw=ww/1e3+xw;return{startMs:Kw,endMs:Kw+dw/1e3+1e3/sw}}(xw,0,this.clock.epochOffsetMs,Ww),{completeUntilUs:Cw}=sw,Hw=null===Cw?Sw:this.recordingMs(Cw),bw=sw.bytes.buffer,mw=null===Kw||null===Cw?null:function(ww,dw){let xw=0,sw=ww.length;for(;xw<sw;){const Kw=xw+sw>>1;ww[Kw]<dw?xw=Kw+1:sw=Kw}return xw}(Kw,Cw);this.post({type:"videoPart",journalId:ww,index:sw.index,bytes:bw,meta:{startMs:Sw,endMs:Hw,width:ow,height:vw,codec:Ow},completeUntilUs:Cw,completeUntilIndex:mw},[bw])}journalChunks(ww){const dw=ww.journalHeader;null!==this.journal&&null!==dw&&0!==ww.unjournaled.length&&(dw.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...dw},ww.unjournaled),ww.unjournaled=[],ww.lastJournalMs=performance.now())}closeSegment(ww){const dw=this.segment;this.segment=null,this.pendingCutUs=null,null!==dw&&(ww&&this.onSegmentEncoded(),this.journalChunks(dw),this.finishing=this.finishing.then((async()=>{let ww=null;try{await dw.mp4.finish()}catch(xw){ww=xw}dw.parts.finish(),this.post({type:"videoSegmentClosed",journalId:dw.journalId,parts:dw.parts.partCount}),null!==ww&&(console.error("Failed to finish a session replay video segment.",ww),this.onMuxFailed(ww instanceof Error?ww.message:String(ww)))})).catch((ww=>{console.error("Failed to close a session replay video segment.",ww)})))}whenFinished(){return this.finishing}}function ro(ww,dw){return null!==ww&&dw>=ww}class ko{constructor(ww,dw,xw,sw,Kw){let ow=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ww,this.cssSize=xw,this.post=sw,this.encoderPreference=Kw,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new uw,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Jw(function(ww){const dw=Ew.map((dw=>fw(ww,dw)));let xw=dw.length-1;for(;xw>0&&dw[xw].maxFps===dw[xw-1].maxFps&&dw[xw].maxMacroblocks===dw[xw-1].maxMacroblocks;)xw--;return xw}(ww)),this.limiter=new aw(ww.maxFps),this.captureFps=ww.maxFps,this.segmenter=new uo(ww.segmentDurationMs,dw,sw,(()=>{this.encoderFailures=0}),ow,(ww=>{this.stopVideo(`Muxer failed: ${ww}`)})),this.still=new mw(sw),this.stats=this.emptyStats()}handleFrame(ww,dw,xw){const sw=performance.now();try{this.stats.deliveredFrames++;const Kw=ww.timestamp/1e3;if(this.segmenter.noteFrameArrival(Kw),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Kw))return void this.stats.droppedForFpsCap++;if(this.still.offer(ww,this.segmenter.recordingMs(ww.timestamp)),null===xw)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(dw),this.noteCaptureFps(xw,sw),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(ro(this.rebuildDueMs,sw)||ro(this.fpsRebuildDueMs,sw)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=ro(this.rebuildDueMs,sw)?null:this.rebuildDueMs,this.fpsRebuildDueMs=ro(this.fpsRebuildDueMs,sw)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ww)}finally{ww.close();const dw=performance.now()-sw;this.stats.workerBusyMs+=dw,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,dw),this.maybePostStats(sw)}}resize(ww){0!==ww.width&&0!==ww.height&&(this.cssSize=ww,this.scheduleRebuildIfSizeChanged())}updateHealth(ww,dw){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const xw=this.quality.getLevelIndex(),sw=this.levelLimits().maxMacroblocks,Kw=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ww,pingMs:dw});if(this.backpressureDropsSinceHealth=0,Kw){const{maxFps:ww,maxMacroblocks:dw}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ww,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ww),this.quality.getLevelIndex()<xw?this.rebuildDueMs=performance.now()+2e3:(null===this.active||dw!==sw||ww<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ww){return this.hidden=ww,ww?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ww){this.suspended=!0;const dw=this.operations.then(ww).catch((ww=>{console.error("Session replay encoder operation failed.",ww)})).finally((()=>{this.operations===dw&&(this.suspended=!1)}));return this.operations=dw,dw}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ww;null===(ww=this.active)||void 0===ww||ww.encoder.close(),this.active=null}async drainAndCloseSegment(){const ww=this.active;null===ww||await async function(ww,dw){let xw;const sw=new Promise((ww=>{xw=setTimeout((()=>{ww(!1)}),dw)}));try{return await Promise.race([ww.then((()=>!0)),sw])}finally{clearTimeout(xw)}}(ww.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ww,"flush timed out")}encode(ww,dw){const xw=this.segmenter.needsKeyFrame(dw.timestamp)||dw.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;xw&&(this.lastKeyframeUs=dw.timestamp);const sw=this.scaleToEncoder(ww,dw);try{ww.encoder.encode(sw,{keyFrame:xw})}catch(Kw){return void(Kw instanceof DOMException&&("InvalidStateError"===Kw.name||"EncodingError"===Kw.name)?this.failEncoder(ww,Kw.message):++this.refusedFrames>=30?this.failEncoder(ww,`refused 30 frames in a row: ${String(Kw)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Kw))}finally{sw!==dw&&sw.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ww,dw){let xw=dw;if(!this.scalerFailed)try{xw=this.scaler.scale(dw,ww.size)}catch(sw){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",sw)}return xw.displayWidth===ww.size.width&&xw.displayHeight===ww.size.height||(ww.sentMismatchedFrame=!0),xw}onEncoderOutput(ww,dw,xw){const sw=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ww,dw,{containerCodec:xw.candidate.containerCodec,codec:xw.candidate.config.codec,width:xw.size.width,height:xw.size.height,fps:xw.fps}),this.stats.workerBusyMs+=performance.now()-sw}noteBackingSize(ww){null!==this.backingSize&&pw(this.backingSize,ww)||(this.backingSize=ww,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ww,dw){this.captureFps=ww,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=dw+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ww){return!pw(ww.size,this.targetSize())||ww.maxMacroblocks!==this.levelLimits().maxMacroblocks||ww.fps!==this.encodeFps()}targetSize(){var ww;return function(ww,dw,xw){const sw=dw.width*dw.height<ww.width*ww.height?dw:ww;let Kw=Tw(Math.max(sw.width,64)),ow=Tw(Math.max(sw.height,64));if(Uw({width:Kw,height:ow})>xw){const ww=Kw,dw=ow;for(Kw=Tw(Kw*Math.sqrt(16*xw*16/(Kw*ow))),ow=Tw(Kw*dw/ww);Uw({width:Kw,height:ow})>xw;)Kw-=2,ow=Tw(Kw*dw/ww)}return{width:Kw,height:ow}}(this.cssSize,null!==(ww=this.backingSize)&&void 0!==ww?ww:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||pw(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ww=performance.now(),dw=this.encodeFps(),xw=this.targetSize(),{maxMacroblocks:sw}=this.levelLimits(),Kw=sw/this.config.maxMacroblocks,ow=function(ww){const dw={width:ww.width,height:ww.height,bitrate:ww.bitrate,framerate:ww.maxFps},xw=[],sw=[ww.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Kw=ww.preferQualityLatency?qw:hw;for(const ow of sw)for(const ww of Aw)for(const sw of jw)for(const vw of Kw)xw.push({config:{...dw,codec:ww,hardwareAcceleration:ow,bitrateMode:sw,latencyMode:vw,avc:{format:"avc"}},containerCodec:"avc"});return xw.push({config:{...dw,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),xw}({...xw,bitrate:Math.round(iw(this.config,xw,Kw)*dw/this.config.maxFps),maxFps:dw,...this.encoderPreference});let vw=null,Ow=0;for(let Hw=this.firstViableCandidate;Hw<ow.length&&null===vw;Hw++){const ww=await VideoEncoder.isConfigSupported(ow[Hw].config).catch((ww=>(console.warn("VideoEncoder.isConfigSupported threw.",ow[Hw].config,ww),null)));null!==ww&&void 0!==ww&&ww.supported&&(vw=ow[Hw],Ow=Hw,this.firstViableCandidate=Hw)}if(null===vw)return void this.markUnavailable(`No supported encoder config at ${xw.width}x${xw.height}`);const Ww=new VideoEncoder({output:(ww,dw)=>{this.onEncoderOutput(ww,dw,Sw)},error:ww=>{this.failEncoder(Sw,ww.message)}}),Sw={encoder:Ww,candidates:ow,candidateIndex:Ow,candidate:vw,size:xw,fps:dw,maxMacroblocks:sw,sentMismatchedFrame:!1};this.active=Sw,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=ro(this.rebuildDueMs,ww)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Ww.configure(vw.config)}catch(Cw){return void this.failEncoder(Sw,Cw instanceof Error?Cw.message:String(Cw))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return fw(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ww,dw){console.error("Session replay encoder failed.",ww.candidate.config,dw),this.active===ww&&(this.active=null,"closed"!==ww.encoder.state&&ww.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ww,dw,xw){var sw;let Kw=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const ow=null===(sw=ww[dw])||void 0===sw?void 0:sw.config.hardwareAcceleration;if(!("prefer-hardware"===ow&&xw||"no-preference"!==ow&&Kw))return dw+1;for(let vw=dw+1;vw<ww.length;vw++)if(ww[vw].config.hardwareAcceleration!==ow)return vw;return ww.length}(ww.candidates,ww.candidateIndex,ww.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${dw}`))}stopVideo(ww){if(this.unavailable)return;const dw=this.active;this.active=null,null!==dw&&"closed"!==dw.encoder.state&&dw.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ww)}markUnavailable(ww){console.warn(`Session replay video stopped: ${ww}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ww})}))}maybePostStats(ww){var dw,xw,sw,Kw;const ow=ww-this.statsWindowStartMs;if(ow<5e3)return;const vw=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:ow,qualityLevel:this.quality.getLevelIndex(),codec:null!==(dw=null===vw||void 0===vw?void 0:vw.candidate.config.codec)&&void 0!==dw?dw:null,hardwareAcceleration:null!==(xw=null===vw||void 0===vw?void 0:vw.candidate.config.hardwareAcceleration)&&void 0!==xw?xw:null,encodeWidth:null!==(sw=null===vw||void 0===vw?void 0:vw.size.width)&&void 0!==sw?sw:0,encodeHeight:null!==(Kw=null===vw||void 0===vw?void 0:vw.size.height)&&void 0!==Kw?Kw:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ww}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Qo=null,Ro=null,zo=0;function eo(ww){let dw=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ww,{transfer:dw})}self.onmessage=ww=>{const dw=ww.data;if("stillsInit"!==dw.type)if(null===Ro)switch(dw.type){case"init":Qo=new ko(dw.videoConfig,dw.partPlan,dw.cssSize,eo,dw.encoderPreference,dw.journalRecordingId&&Pw.supported?{recordingId:dw.journalRecordingId,journal:new Pw}:null);break;case"frame":if(null===Qo){console.warn("Session replay video worker got a frame before its pipeline started"),dw.image.close();break}!function(ww,dw,xw,sw,Kw){if(dw instanceof VideoFrame)return void ww.handleFrame(dw,sw,Kw);let ow;try{ow=new VideoFrame(dw,{timestamp:xw})}catch(vw){return 0===zo++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",vw),void(30===zo&&ww.stopVideo(`Bitmap frames keep failing: ${vw instanceof Error?vw.message:String(vw)}`))}finally{dw.close()}zo=0,ww.handleFrame(ow,sw,Kw)}(Qo,dw.image,dw.timestampUs,dw.TO,dw.captureFps);break;case"resize":Qo.resize(dw.cssSize);break;case"health":Qo.updateHealth(dw.gameFps,dw.pingMs);break;case"hidden":Qo.setHidden(dw.hidden);break;case"flush":Qo.flushSegment();break;case"cut":Qo.cutAtNextFrame();break;case"gameJoined":Qo.gameJoined()}else!function(ww,dw){switch(dw.type){case"frame":dw.image instanceof ImageBitmap?ww.handleFrame(dw.image,dw.timestampUs,dw.captureFps):dw.image.close();break;case"hidden":ww.setHidden(dw.hidden);break;case"flush":case"cut":case"gameJoined":ww.flush()}}(Ro,dw);else Ro=new Yw(dw.plan,eo)}})();', "Worker", void 0, xw.p + "sessionReplayVideo.worker.49c95164.worker.js")
    }

    function Hd(ww) {
      return Math.max(2, 2 * Math.floor(ww / 2))
    }

    function bd(ww) {
      return Math.ceil(ww.width / 16) * Math.ceil(ww.height / 16)
    }
    class md {
      constructor(ww) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ww
      }
      setMaxFps(ww) {
        const dw = 1e3 / ww;
        this.nextDueMs += dw - this.intervalMs, this.intervalMs = dw
      }
      shouldKeep(ww) {
        return !(ww < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ww - this.nextDueMs > this.intervalMs ? ww + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Dd {
      constructor(ww, dw, xw) {
        this.budgetMsPerSecond = ww, this.minFps = dw, this.smoothedCostMs = xw
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ww) {
        const dw = this.paused ? .5 : .05;
        this.smoothedCostMs += (ww - this.smoothedCostMs) * dw
      }
      maxFps(ww) {
        return this.paused ? .1 : Math.min(ww, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Yd {
      static isSupported() {
        const ww = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ww && "requestFrame" in ww.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ww, dw, xw) {
        this.onFrame = dw, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ww.captureStream(0);
        const sw = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in sw ? sw : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(xw), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ww of this.stream.getTracks()) ww.stop();
        this.video.srcObject = null
      }
    }
    class td {
      constructor(ww, dw, xw, sw, Kw) {
        this.worker = ww, this.grab = sw, this.events = Kw, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = xw.msPerSecond, this.frameCostFloorMs = xw.frameCostFloorMs, this.budget = new Dd(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = dw, this.captureFps = this.budgetedFps(), this.frameLimiter = new md(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ww) {
        if (this.stop(), this.render = ww, "stream" === this.grab.path) {
          const dw = new Yd(ww.canvas, (ww => {
            this.onStreamFrame(ww)
          }), (ww => {
            this.stream === dw && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ww instanceof Error?ww.message:String(ww)}`))
          }));
          this.stream = dw
        }
      }
      stop() {
        var ww;
        this.render = null, this.pendingGrab = null, null === (ww = this.stream) || void 0 === ww || ww.close(), this.stream = null
      }
      setMaxFps(ww) {
        this.wantedFps = ww, this.applyFps()
      }
      onAfterRender() {
        const ww = performance.timeOrigin + performance.now(),
          dw = this.render;
        if (null === dw) return;
        const xw = performance.now();
        if (null !== this.pendingGrab) {
          if (xw - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ww)) return;
        const sw = {
          startMs: xw,
          timestampUs: Math.round(1e3 * ww),
          TO: {
            width: dw.canvas.width,
            height: dw.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, sw) : "bitmap" === this.grab.path ? this.grabBitmap(dw.canvas, sw) : this.grabVideoFrame(dw.canvas, sw)
      }
      requestStreamFrame(ww, dw) {
        this.pendingGrab = dw;
        try {
          ww.request()
        } catch (xw) {
          return this.pendingGrab = null, void this.grabFailed(xw)
        }
        dw.syncMs = performance.now() - dw.startMs
      }
      grabVideoFrame(ww, dw) {
        let xw;
        try {
          xw = new VideoFrame(ww, {
            timestamp: dw.timestampUs
          })
        } catch (sw) {
          return void this.grabFailed(sw)
        }
        this.deliver(xw, dw), this.recordCost(Math.max(2 * (performance.now() - dw.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ww, dw) {
        const xw = this.grab.cssSize(),
          sw = function(ww, dw, xw) {
            const sw = dw.width * dw.height < ww.width * ww.height ? dw : ww;
            let Kw = Hd(Math.max(sw.width, 64)),
              ow = Hd(Math.max(sw.height, 64));
            if (bd({
                width: Kw,
                height: ow
              }) > xw) {
              const ww = Kw,
                dw = ow;
              for (Kw = Hd(Kw * Math.sqrt(16 * xw * 16 / (Kw * ow))), ow = Hd(Kw * dw / ww); bd({
                  width: Kw,
                  height: ow
                }) > xw;) Kw -= 2, ow = Hd(Kw * dw / ww)
            }
            return {
              width: Kw,
              height: ow
            }
          }(0 === xw.width ? dw.TO : xw, dw.TO, this.grab.maxMacroblocks);
        this.pendingGrab = dw, createImageBitmap(ww, {
          resizeWidth: sw.width,
          resizeHeight: sw.height,
          resizeQuality: "low"
        }).then((ww => {
          this.pendingGrab === dw ? (this.pendingGrab = null, this.deliverMeasured(ww, dw)) : ww.close()
        }), (ww => {
          this.pendingGrab === dw && (this.pendingGrab = null, this.grabFailed(ww))
        })), dw.syncMs = performance.now() - dw.startMs
      }
      onStreamFrame(ww) {
        const dw = this.pendingGrab;
        if (null === dw) return;
        this.pendingGrab = null;
        const xw = performance.now();
        let sw;
        try {
          sw = new VideoFrame(ww, {
            timestamp: dw.timestampUs
          })
        } catch (Kw) {
          return void this.grabFailed(Kw)
        }
        dw.syncMs += performance.now() - xw, this.deliverMeasured(sw, dw)
      }
      deliverMeasured(ww, dw) {
        const xw = performance.now();
        this.deliver(ww, dw), this.recordCost(Math.max(dw.syncMs + performance.now() - xw, this.frameCostFloorMs))
      }
      deliver(ww, dw) {
        const xw = {
          type: "frame",
          image: ww,
          timestampUs: dw.timestampUs,
          TO: dw.TO,
          captureFps: dw.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(xw, [ww])
        } catch (sw) {
          return ww.close(), void this.grabFailed(sw)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ww) {
        this.budget.record(ww), this.applyFps()
      }
      grabFailed(ww) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ww);
        !(ww instanceof DOMException && "InvalidStateError" === ww.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ww instanceof Error?ww.message:String(ww)}`))
      }
      applyFps() {
        const ww = this.budgetedFps();
        if (ww === this.captureFps) return;
        this.captureFps = ww, this.frameLimiter.setMaxFps(ww);
        const dw = this.budgetMsPerSecond > 0 && this.budget.paused;
        dw !== this.paused && (this.paused = dw, this.events.pausedChanged(dw, this.budget.averageCostMs), dw && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var cd = xw(1693);
    class Md {
      constructor(ww) {
        this.events = ww, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ww;
        const dw = (0, cd.Bb)().gameRender();
        if (null === dw || dw.canvas === this.canvas) return dw;
        const xw = null !== this.canvas;
        return this.canvas = dw.canvas, this.observe(dw.canvas, null !== (ww = dw.contextEvents) && void 0 !== ww ? ww : dw.canvas), xw ? this.events.onCanvasSwapped(dw) : this.events.onFirstCanvas(dw), dw
      }
      stop() {
        var ww, dw;
        null === (ww = this.resizeObserver) || void 0 === ww || ww.disconnect(), null === (dw = this.listeners) || void 0 === dw || dw.abort()
      }
      observe(ww, dw) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: xw
        } = this.listeners;
        dw.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: xw
        }), dw.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: xw
        });
        const sw = ww.getBoundingClientRect();
        this.size = {
          width: Math.round(sw.width),
          height: Math.round(sw.height)
        }, this.resizeObserver = new ResizeObserver((ww => {
          const dw = ww[ww.length - 1].contentRect,
            xw = {
              width: Math.round(dw.width),
              height: Math.round(dw.height)
            };
          0 !== xw.width && 0 !== xw.height && (this.size = xw, this.events.onResized(xw))
        })), this.resizeObserver.observe(ww)
      }
    }
    const nd = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Vd = 12e4;
    class Id extends Error {
      constructor(ww, dw) {
        super(dw), this.reason = ww
      }
    }
    class Nd {
      constructor(ww, dw, xw, sw, Kw) {
        this.access = ww, this.uploadToken = dw, this.transport = xw, this.callbacks = sw, this.options = Kw, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ww) {
        return this.segments.has(ww)
      }
      open(ww, dw) {
        this.segments.set(ww, {
          journalId: ww,
          sequence: dw,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ww, dw) {
        const xw = this.segments.get(ww);
        if (void 0 !== xw) {
          xw.parts.push(dw), xw.bytes += dw.bytes.byteLength, !xw.cut && null === xw.totalParts && xw.bytes > this.options.maxHeldBytes / 2 && (xw.cut = !0, this.callbacks.cut());
          for (const ww of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ww, "byteCap"), this.downUntilMs = this.options.nowMs() + Vd
          }
          this.pump()
        }
      }
      close(ww, dw) {
        const xw = this.segments.get(ww);
        void 0 !== xw && (xw.totalParts = dw, this.pump())
      }
      forget(ww) {
        this.segments.delete(ww)
      }
      releaseAll() {
        for (const ww of this.segments.values()) ww.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ww.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ww = 0;
        for (const dw of this.segments.values()) ww += dw.bytes;
        return ww
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let dw = this.nextWork(); null !== dw; dw = this.nextWork()) try {
            await this.advance(dw)
          } catch (ww) {
            const xw = ww instanceof Id ? ww.reason : "unreachable",
              sw = "unreachable" === xw || "refused" === xw;
            console.warn(`Session replay part joiner failed on video segment ${dw.sequence}; uploading ${sw?"every held segment":"it"} straight to storage.`, ww), "unreachable" === xw && (this.downUntilMs = this.options.nowMs() + Vd);
            for (const Kw of sw ? [...this.segments.values()] : [dw]) this.handBack(Kw, xw)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ww of this.segments.values())
          if (ww.sentParts < ww.parts.length || ww.totalParts === ww.parts.length) return ww;
        return null
      }
      async advance(ww) {
        if (ww.sentParts < ww.parts.length) return this.expectHeld(await this.sendPart(ww, ww.parts[ww.sentParts])), void ww.sentParts++;
        for (let dw = 0; this.owns(ww.journalId); dw++) {
          const xw = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ww.sequence,
            parts: ww.parts.length
          })));
          if (!this.owns(ww.journalId)) return;
          if ("stored" === xw.outcome && xw.stored.parts === ww.parts.length) return this.segments.delete(ww.journalId), void this.callbacks.stored(ww.journalId, ww.sequence, xw.stored);
          if ("missing" !== xw.outcome || dw >= 2) throw this.failure(xw);
          for (const dw of xw.parts) {
            if (!this.owns(ww.journalId)) return;
            const xw = ww.parts[dw];
            if (void 0 === xw) throw new Id("missing", `the joiner asked for part ${dw} of ${ww.parts.length}`);
            this.expectHeld(await this.sendPart(ww, xw))
          }
        }
      }
      sendPart(ww, dw) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ww.sequence,
          index: dw.index,
          meta: {
            ...dw.meta,
            startMs: Math.round(dw.meta.startMs),
            endMs: Math.round(dw.meta.endMs)
          },
          completeUntilUs: dw.completeUntilUs
        }, dw.bytes)))
      }
      expectHeld(ww) {
        if ("buffered" !== ww.outcome) throw this.failure(ww)
      }
      failure(ww) {
        if ("refused" === ww.outcome) return this.refused = !0, new Id("refused", `refused: ${ww.reason}`);
        const dw = "stored" === ww.outcome ? "shortStored" : "missing" === ww.outcome ? "missing" : "closed";
        return new Id(dw, `answered ${ww.outcome}`)
      }
      async request(ww) {
        for (let xw = 1;; xw++) {
          try {
            return await ww()
          } catch (dw) {
            if (xw >= 3) throw dw
          }
          await this.options.wait(1e3 * 2 ** (xw - 1))
        }
      }
      handBack(ww, dw) {
        this.segments.delete(ww.journalId) && (this.stats.handBacks[dw]++, this.callbacks.handBack(ww.journalId, ww.sequence, ww.parts, ww.totalParts))
      }
    }
    const Pd = aw.c;
    class yd {
      constructor(ww, dw, xw, sw) {
        let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ww, this.uploadToken = dw, this.nextTelemetrySequence = xw, this.queuedDomAfter = sw, this.nowMs = Kw, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ww, dw, xw, sw, Kw) {
        const ow = this.segment(ww, dw, xw, sw);
        if (void 0 === Kw) return void this.request(ow, 0);
        const vw = Kw.then((() => {
          this.stopped || this.segments.get(fd(ww, dw)) !== ow || ow.requested || this.request(ow, 0), this.videoDue === vw && (this.videoDue = null)
        }));
        this.videoDue = vw
      }
      async takeDom(ww) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ww);
        const dw = this.dom;
        if ((null === dw || void 0 === dw ? void 0 : dw.sequence) !== ww) return;
        this.dom = null;
        const xw = await dw.upload;
        return void 0 !== xw && Ed(xw, this.nowMs()) ? xw.upload : void 0
      }
      async get(ww, dw, xw, sw, Kw) {
        const ow = this.segment(ww, dw, xw, Kw),
          vw = ow.requests.find((ww => sw >= ww.first && sw < ww.end));
        if (void 0 === this.valid(ow, sw) && void 0 !== vw) {
          const ww = await vw.answer.catch((() => null));
          if (null !== ww && "rejected" in ww) return ww
        }
        let Ow = this.valid(ow, sw);
        if (void 0 === Ow) {
          const ww = await this.request(ow, sw).answer;
          if ("rejected" in ww) return ww;
          Ow = ww[0]
        }
        return Ow
      }
      takeTelemetry(ww) {
        const dw = this.telemetry;
        if ((null === dw || void 0 === dw ? void 0 : dw.sequence) === ww) return this.telemetry = null, Ed(dw.held, this.nowMs()) ? dw.held.target : void 0
      }
      peek(ww, dw, xw) {
        const sw = this.segments.get(fd(ww, dw));
        return void 0 === sw ? void 0 : this.valid(sw, xw)
      }
      expire(ww, dw, xw) {
        const sw = this.segments.get(fd(ww, dw)),
          Kw = null === sw || void 0 === sw ? void 0 : sw.held.get(xw);
        if (void 0 !== sw && void 0 !== Kw)
          for (const [ow, vw] of sw.held) vw.expiresAtMs <= Kw.expiresAtMs && sw.held.delete(ow)
      }
      stop() {
        this.stopped = !0
      }
      forget(ww, dw) {
        this.segments.delete(fd(ww, dw))
      }
      segment(ww, dw, xw, sw) {
        const Kw = fd(ww, dw);
        let ow = this.segments.get(Kw);
        return void 0 === ow && (ow = {
          kind: ww,
          sequence: dw,
          contentType: xw,
          slots: sw,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Kw, ow)), ow
      }
      valid(ww, dw) {
        const xw = ww.held.get(dw);
        return void 0 !== xw && Ed(xw, this.nowMs()) ? xw.target : void 0
      }
      telemetryToAskFor() {
        const ww = this.nextTelemetrySequence(),
          dw = this.telemetry;
        return this.telemetryAsked === ww || null !== dw && dw.sequence === ww && Ed(dw.held, this.nowMs()) ? null : ww
      }
      domToAskFor() {
        var ww;
        const dw = this.queuedDomAfter(this.domTaken);
        return null === dw || dw.sequence === (null === (ww = this.dom) || void 0 === ww ? void 0 : ww.sequence) ? null : dw
      }
      request(ww, dw) {
        const xw = dw < ww.slots.count ? ww.slots.count : dw + 1,
          sw = this.nowMs();
        ww.requested = !0;
        const Kw = "video" === ww.kind ? this.telemetryToAskFor() : null;
        null !== Kw && (this.telemetryAsked = Kw);
        const ow = "video" === ww.kind ? this.domToAskFor() : null,
          vw = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ww.kind,
            sequence: ww.sequence,
            contentType: ww.contentType,
            parts: {
              first: dw,
              count: xw - dw,
              maxBytes: ww.slots.maxBytes
            },
            ...null === Kw ? {} : {
              nextTelemetry: {
                sequence: Kw,
                maxBytes: Pd
              }
            },
            ...null === ow ? {} : {
              dom: ow
            }
          });
        if (null !== ow) {
          const ww = vw.then((ww => {
            if ("rejected" in ww || void 0 === ww.domUpload) return;
            const {
              expiresInSecs: dw,
              ...xw
            } = ww.domUpload;
            return {
              upload: xw,
              expiresAtMs: sw + 1e3 * dw
            }
          }), (() => {
            var ww;
            (null === (ww = this.dom) || void 0 === ww ? void 0 : ww.sequence) === ow.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: ow.sequence,
            upload: ww
          }
        }
        const Ow = vw.then((xw => {
            var ow, vw;
            if ("rejected" in xw) return xw;
            const Ow = sw + 1e3 * xw.expiresInSecs;
            xw.targets.forEach(((xw, sw) => {
              ww.held.set(dw + sw, {
                target: xw,
                expiresAtMs: Ow
              })
            }));
            return null !== Kw && Kw >= this.nextTelemetrySequence() && (null !== (ow = null === (vw = this.telemetry) || void 0 === vw ? void 0 : vw.sequence) && void 0 !== ow ? ow : -1) <= Kw && void 0 !== xw.telemetryTarget && (this.telemetry = {
              sequence: Kw,
              held: {
                target: xw.telemetryTarget,
                expiresAtMs: Ow
              }
            }), xw.targets
          })),
          Ww = {
            first: dw,
            end: xw,
            answer: Ow
          };
        ww.requests.push(Ww);
        const Sw = () => {
          ww.requests.splice(ww.requests.indexOf(Ww), 1), null !== Kw && this.telemetryAsked === Kw && (this.telemetryAsked = null)
        };
        return Ow.then(Sw, Sw), Ww
      }
    }

    function Ed(ww, dw) {
      return ww.expiresAtMs - 6e4 > dw
    }

    function fd(ww, dw) {
      return `${ww}:${dw}`
    }
    const Jd = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function pd(ww) {
      return new Promise((dw => {
        const xw = () => {
            clearTimeout(sw), window.removeEventListener("online", xw), dw()
          },
          sw = setTimeout(xw, ww);
        window.addEventListener("online", xw)
      }))
    }
    const Td = ["video", "dom"],
      Ud = "video",
      Ad = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      jd = "an earlier part of its segment was dropped",
      hd = new Set([403, 408, 409, 429]),
      qd = new Set(["RequestTimeout", "IncompleteBody"]);
    class ud {
      constructor(ww, dw, xw, sw) {
        this.transport = ww, this.uploadToken = dw, this.options = xw, this.callbacks = sw, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new yd(ww, dw, (() => {
          var ww;
          return null !== (ww = this.nextSequence.get("telemetry")) && void 0 !== ww ? ww : 0
        }), (ww => {
          const dw = this.queue.find((dw => "dom" === dw.kind && dw.sequence > ww));
          return void 0 === dw ? null : {
            sequence: dw.sequence,
            byteLength: dw.bytes.byteLength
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
        return this.queue.map((ww => {
          let {
            kind: dw,
            sequence: xw,
            meta: sw
          } = ww;
          return {
            kind: dw,
            sequence: xw,
            meta: sw
          }
        }))
      }
      openSegment(ww, dw, xw, sw) {
        const Kw = this.takeSequence(ww);
        return this.prefetchTargets(ww, Kw, dw, xw, sw), Kw
      }
      prefetchTargets(ww, dw, xw, sw, Kw) {
        this.stopped || this.targets.prefetch(ww, dw, xw, sw, Kw)
      }
      peekTarget(ww, dw, xw) {
        return this.targets.peek(ww, dw, xw)
      }
      closeSegment(ww, dw) {
        this.targets.forget(ww, dw), ww === Ud && this.brokenSegments.delete(dw)
      }
      enqueue(ww) {
        var dw, xw, sw;
        const Kw = null !== (dw = null !== (xw = null === (sw = ww.part) || void 0 === sw ? void 0 : sw.sequence) && void 0 !== xw ? xw : ww.sequence) && void 0 !== dw ? dw : null;
        if (this.stopped) return this.callbacks.onDropped(ww, "uploader stopped", Kw), null;
        if (null !== Kw && ww.kind === Ud && this.brokenSegments.has(Kw)) return this.callbacks.onDropped(ww, jd, Kw), null;
        "still" === ww.kind && this.removeQueued(ww.kind);
        const ow = {
            ...ww,
            sequence: null !== Kw && void 0 !== Kw ? Kw : this.takeSequence(ww.kind)
          },
          vw = this.queue.findIndex(((dw, xw) => (xw > 0 || !this.uploadInFlight) && Ad[dw.kind] > Ad[ww.kind]));
        return this.queue.splice(-1 === vw ? this.queue.length : vw, 0, ow), this.queuedBytes += ww.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(ow) ? ow.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ww of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ww.bytes.byteLength, this.callbacks.onDropped(ww, "uploader stopped", ww.sequence)
      }
      takeSequence(ww) {
        var dw;
        const xw = null !== (dw = this.nextSequence.get(ww)) && void 0 !== dw ? dw : 0;
        return this.nextSequence.set(ww, xw + 1), xw
      }
      removeQueued(ww) {
        for (let dw = this.queue.length - 1; dw >= (this.uploadInFlight ? 1 : 0); dw--)
          if (this.queue[dw].kind === ww) {
            const [ww] = this.queue.splice(dw, 1);
            this.queuedBytes -= ww.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ww of Td)
          for (const dw of [!1, !0])
            for (let xw = this.uploadInFlight ? 1 : 0; xw < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const sw = this.queue[xw];
              if (sw.kind !== ww || !0 === sw.dropLast && !dw) {
                xw++;
                continue
              }
              const [Kw] = this.queue.splice(xw, 1);
              this.queuedBytes -= Kw.bytes.byteLength, this.callbacks.onDropped(Kw, "backlog over cap", Kw.sequence), this.segmentBroken(Kw)
            }
      }
      segmentBroken(ww) {
        if (void 0 !== ww.part && ww.kind === Ud) {
          this.brokenSegments.add(ww.sequence);
          for (let dw = this.queue.length - 1; dw >= (this.uploadInFlight ? 1 : 0); dw--) {
            const xw = this.queue[dw];
            xw.kind === Ud && void 0 !== xw.part && xw.sequence === ww.sequence && (this.queue.splice(dw, 1), this.queuedBytes -= xw.bytes.byteLength, this.callbacks.onDropped(xw, jd, xw.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ww = this.queue[0];
            this.uploadInFlight = !0;
            const dw = await this.upload(ww);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ww.bytes.byteLength, "uploaded" !== dw.type ? (this.callbacks.onDropped(ww, dw.reason, ww.sequence), this.segmentBroken(ww), "refused" !== dw.type || this.stopped || "telemetry" !== ww.kind || (console.warn(`Session replay uploads refused (${dw.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(dw.reason))) : this.callbacks.onUploaded(ww, ww.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ww) {
        let dw = null,
          xw = 0;
        for (let Kw = 1;; Kw++) {
          try {
            if (null === dw) {
              const xw = await this.requestTarget(ww);
              if ("rejected" in xw) {
                if (!xw.retryable) return {
                  type: "refused",
                  reason: xw.reason
                };
                throw new Error(`rejected for now: ${xw.reason}`)
              }
              dw = xw
            }
            try {
              "put" === dw.type ? await this.transport.put(dw.url, ww.bytes, ww.contentType, dw.ifNoneMatch) : await this.transport.post(dw.target, ww.bytes, ww.contentType)
            } catch (sw) {
              if (sw instanceof wd.d && null !== sw.status && sw.status < 500 && !hd.has(sw.status) && (null === sw.storageCode || !qd.has(sw.storageCode))) return console.warn(`Session replay ${ww.kind} segment ${ww.sequence} refused by storage:`, sw), {
                type: "dropped",
                reason: sw.message
              };
              throw sw
            }
            return {
              type: "uploaded"
            }
          } catch (sw) {
            const Kw = sw instanceof Error ? sw.message : String(sw),
              ow = void 0 === ww.part ? "" : ` part ${ww.part.index}`;
            if (console.warn(`Session replay ${ww.kind} segment ${ww.sequence}${ow} upload failed:`, sw), sw instanceof wd.d && (403 === sw.status && (dw = null, void 0 !== ww.part && this.targets.expire(ww.kind, ww.sequence, ww.part.index)), ++xw >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Kw
            }
          }
          const ow = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Kw - 1));
          if (await this.options.wait(ow * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ww) {
        const {
          part: dw
        } = ww;
        if (void 0 !== dw) {
          const xw = await this.targets.get(ww.kind, ww.sequence, ww.contentType, dw.index, dw.slots);
          return "rejected" in xw ? xw : {
            type: "post",
            target: xw
          }
        }
        const xw = "dom" === ww.kind ? await this.targets.takeDom(ww.sequence) : void 0;
        if (void 0 !== xw) return {
          type: "put",
          url: xw.uploadUrl,
          ifNoneMatch: xw.ifNoneMatch
        };
        const sw = "telemetry" === ww.kind && ww.bytes.byteLength <= Pd ? this.targets.takeTelemetry(ww.sequence) : void 0;
        if (void 0 !== sw) return {
          type: "post",
          target: sw
        };
        const Kw = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ww.kind,
          sequence: ww.sequence,
          contentType: ww.contentType,
          byteLength: ww.bytes.byteLength
        });
        return "rejected" in Kw ? Kw : {
          type: "put",
          url: Kw.uploadUrl,
          ifNoneMatch: Kw.ifNoneMatch
        }
      }
    }

    function rd(ww) {
      return 8 + ww
    }
    class ld {
      constructor(ww, dw, xw, sw, Kw) {
        let ow = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ww, this.slots = dw, this.manifest = xw, this.journal = sw, this.cut = Kw, this.joiner = ow, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ww, dw) {
        switch (ww.type) {
          case "videoSegmentOpened": {
            var xw, sw;
            if (null !== (xw = this.joiner) && void 0 !== xw && xw.accepting) {
              var Kw;
              const dw = this.uploader.takeSequence("video");
              this.joiner.open(ww.journalId, dw), this.openJournalId = ww.journalId, null === (Kw = this.journal) || void 0 === Kw || Kw.videoQueued(ww.journalId, dw);
              break
            }
            const ow = this.uploader.openSegment("video", "video/mp4", this.slots, dw);
            this.segments.set(ww.journalId, {
              sequence: ow,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ww.journalId, null === (sw = this.journal) || void 0 === sw || sw.videoQueued(ww.journalId, ow);
            break
          }
          case "videoPart": {
            var ow;
            if (null !== (ow = this.joiner) && void 0 !== ow && ow.owns(ww.journalId)) {
              const {
                index: dw,
                bytes: xw,
                meta: sw,
                completeUntilUs: Kw,
                completeUntilIndex: ow
              } = ww;
              this.joiner.addPart(ww.journalId, {
                index: dw,
                bytes: xw,
                meta: sw,
                completeUntilUs: Kw,
                completeUntilIndex: ow
              });
              break
            }
            const dw = this.segments.get(ww.journalId);
            void 0 !== dw && this.enqueuePart(ww.journalId, dw.sequence, ww);
            break
          }
          case "videoSegmentClosed": {
            var vw;
            if (null !== (vw = this.joiner) && void 0 !== vw && vw.owns(ww.journalId)) {
              var Ow;
              if (this.openJournalId === ww.journalId && (this.openJournalId = null), ww.parts > 0) this.joiner.close(ww.journalId, ww.parts);
              else this.joiner.forget(ww.journalId), null === (Ow = this.journal) || void 0 === Ow || Ow.videoSettled(ww.journalId);
              break
            }
            const dw = this.segments.get(ww.journalId);
            if (void 0 === dw) break;
            dw.totalParts = ww.parts, this.openJournalId === ww.journalId && (this.openJournalId = null), this.maybeDone(ww.journalId, dw);
            break
          }
        }
      }
      joinedStored(ww, dw, xw) {
        this.manifest.setVideoSegment(dw, xw.meta, null), this.storedWhole.set(dw, ww)
      }
      joinedHandedBack(ww, dw, xw, sw) {
        const Kw = {
          sequence: dw,
          settledParts: 0,
          totalParts: sw,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ww, Kw), this.uploader.prefetchTargets("video", dw, "video/mp4", this.slots);
        for (const ow of xw) this.enqueuePart(ww, dw, ow)
      }
      enqueuePart(ww, dw, xw) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: xw.bytes,
          meta: {
            type: "video",
            meta: xw.meta,
            journalId: ww,
            index: xw.index,
            completeUntilUs: xw.completeUntilUs,
            completeUntilIndex: xw.completeUntilIndex
          },
          part: {
            sequence: dw,
            index: xw.index,
            slots: this.slots
          }
        })
      }
      landed(ww, dw) {
        if (null !== ww.completeUntilUs && ww.meta.endMs > ww.meta.startMs) {
          var xw, sw;
          const Kw = this.segments.get(ww.journalId);
          void 0 !== Kw && (Kw.landedParts = ww.index + 1), this.manifest.setVideoSegment(dw, ww.meta, ww.index + 1), null === (xw = this.journal) || void 0 === xw || xw.videoPartLanded(ww.journalId, {
            partsLanded: ww.index + 1,
            completeUntilUs: ww.completeUntilUs,
            meta: ww.meta
          }, null !== (sw = ww.completeUntilIndex) && void 0 !== sw ? sw : 0)
        }
        this.settled(ww)
      }
      dropped(ww) {
        this.settled(ww), ww.journalId === this.openJournalId && ww.journalId !== this.cutJournalId && (this.cutJournalId = ww.journalId, this.cut())
      }
      listed(ww, dw) {
        if (null !== dw)
          for (const [sw, Kw] of this.segments) Kw.sequence === ww && (Kw.listedParts = Math.max(Kw.listedParts, dw), this.maybeDone(sw, Kw));
        else {
          const dw = this.storedWhole.get(ww);
          var xw;
          void 0 !== dw && (this.storedWhole.delete(ww), null === (xw = this.journal) || void 0 === xw || xw.videoSettled(dw))
        }
      }
      settled(ww) {
        const dw = this.segments.get(ww.journalId);
        void 0 !== dw && (dw.settledParts++, this.maybeDone(ww.journalId, dw))
      }
      maybeDone(ww, dw) {
        if (null === dw.totalParts || dw.settledParts < dw.totalParts) return;
        const xw = dw.listedParts >= dw.landedParts;
        var sw, Kw;
        dw.uploaded || (dw.uploaded = !0, this.uploader.closeSegment("video", dw.sequence), xw || null === (sw = this.journal) || void 0 === sw || sw.videoUploaded(ww));
        xw && (this.segments.delete(ww), null === (Kw = this.journal) || void 0 === Kw || Kw.videoSettled(ww))
      }
    }
    var kd = xw(7922),
      Qd = xw(7913),
      Rd = xw(7891);
    const zd = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (ed = 64, Gd = Jw.n, 9 + ed * rd(Gd))
    };
    var ed, Gd;
    const Fd = {
        msPerSecond: ow.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: ow.desktop.captureFrameCostFloorMs
      },
      Zd = {
        count: 1,
        maxBytes: zd.maxBytes
      };
    class Xd {
      constructor(ww, dw) {
        this.deps = ww, this.videoStatus = dw, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Md({
          onFirstCanvas: ww => {
            void 0 === ww.noVideo ? this.attachToCanvas(ww) : (0, Qd.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ww.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ww => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ww.noVideo ? this.videoUnavailable(ww.noVideo) : null !== this.capture && (this.capture.start(ww), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ww => {
            this.postToWorker({
              type: "resize",
              cssSize: ww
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
      attachToCanvas(ww) {
        const dw = this.deps.videoConfig;
        let xw = null,
          sw = "video";
        if ("recorded_stills" === this.videoStatus ? (xw = () => {
            this.startStills(ww)
          }, sw = "stills") : "no_game" === this.videoStatus && null !== dw && (xw = () => {
            this.startVideo(ww, dw), this.setVideoStatus("not_filmed", null)
          }), null !== xw) try {
          xw()
        } catch (Kw) {
          console.warn(`Session replay couldn't start its ${sw}; recording DOM and events without it.`, Kw), this.videoUnavailable(`${sw} couldn't start: ${Kw instanceof Error?Kw.message:String(Kw)}`)
        }
      }
      startVideo(ww, dw) {
        var xw, sw, Kw;
        const ow = new Cd,
          vw = (0, Jw.q)(dw),
          Ow = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Ww = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Sw), Ow),
          Sw = new ld(this.deps.uploader, vw, this.deps.manifest, this.deps.journal, Ow, Ww);
        this.beginCapture(ow, Sw), this.joiner = Ww, this.deps.debug.joiner = null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.stats) && void 0 !== xw ? xw : null;
        const Cw = (0, Qw.getOperatingSystem)(),
          Hw = (0, kw.c)();
        this.postToWorker({
          type: "init",
          videoConfig: dw,
          partPlan: {
            ...vw,
            partDurationMs: dw.partDurationMs,
            keyframeIntervalMs: dw.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: dw.softwareEncoderPlatforms.includes(Cw),
            preferQualityLatency: "ios" === Cw
          },
          journalRecordingId: null !== (sw = null === (Kw = this.deps.journal) || void 0 === Kw ? void 0 : Kw.recordingId) && void 0 !== sw ? sw : null
        });
        const bw = function(ww, dw, xw, sw) {
          const Kw = sw && ww.streamGrabEngines.includes(xw) ? "stream" : ww.videoFrameGrabPlatforms.includes(dw) ? "videoFrame" : "bitmap";
          return {
            path: Kw,
            frameCostFloorMs: Math.max(ww.captureFrameCostFloorMs, "stream" === Kw ? 2.5 : 0, "ios" === dw ? 3.5 : 0)
          }
        }(dw, Cw, Hw, Yd.isSupported() && !ww.renderer.endsWith("webgpu"));
        this.capture = new td(ow, dw.maxFps, {
          msPerSecond: dw.captureBudgetMsPerSecond,
          frameCostFloorMs: bw.frameCostFloorMs
        }, {
          path: bw.path,
          maxMacroblocks: dw.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ww => {
            this.endVideo(), this.videoStopped("stopped_error", ww)
          },
          pausedChanged: Rd.k
        }), this.capture.start(ww)
      }
      startStills(ww) {
        const dw = new Cd,
          xw = new ld(this.deps.uploader, Zd, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(dw, xw), this.postToWorker({
          type: "stillsInit",
          plan: zd
        }), this.capture = new td(dw, 2, Fd, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ww => {
            this.endVideo(), this.videoStopped("stopped_error", ww)
          },
          pausedChanged: Rd.k
        }), this.capture.start(ww)
      }
      beginCapture(ww, dw) {
        ww.onmessage = ww => {
          this.onWorkerMessage(ww.data, dw)
        }, ww.onerror = dw => {
          console.error("Session replay video worker error.", dw.message), this.worker === ww && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${dw.message||"it didn't load"}`))
        }, this.worker = ww, this.uploads = dw, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ww, dw, xw) {
        return new Nd(ww, this.deps.recording.uploadToken, new xd(ww.url), {
          stored: (ww, xw, sw) => {
            dw().joinedStored(ww, xw, sw), this.deps.pageExit.segmentLanded()
          },
          handBack: (ww, xw, sw, Kw) => {
            dw().joinedHandedBack(ww, xw, sw, Kw)
          },
          cut: xw
        }, {
          wait: pd,
          nowMs: Date.now,
          maxHeldBytes: nd[this.deps.platformType]
        })
      }
      onWorkerMessage(ww, dw) {
        var xw, sw, Kw, ow;
        switch (ww.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), dw.onWorkerMessage(ww, "videoSegmentOpened" === ww.type ? null === (xw = this.deps.dom()) || void 0 === xw ? void 0 : xw.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ww, document.hidden);
            break;
          case "stats":
            Kw = this.deps.debug, ow = ww.stats, Kw.workerStats.push(ow), Kw.workerStats.length > 120 && Kw.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ww.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ww.level, null === (sw = this.capture) || void 0 === sw || sw.setMaxFps(ww.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, Tw.c)(),
              level: ww.level,
              maxFps: ww.maxFps,
              reason: ww.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ww.level} (${ww.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ww.reason)
        }
      }
      videoUnavailable(ww) {
        var dw, xw;
        null === (dw = this.capture) || void 0 === dw || dw.stop(), this.capture = null, null === (xw = this.worker) || void 0 === xw || xw.terminate(), this.worker = null, this.videoStopped("stopped_error", ww)
      }
      videoStopped(ww, dw) {
        (0, Qd.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = dw, "stopped_error" === ww && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ww, dw))
      }
      setVideoStatus(ww, dw) {
        this.videoStatus = ww, (0, Qd.k)(ww) || (0, kd.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Rd.n)(ww, dw)
      }
      maybeLogStats(ww) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const dw = Math.round(1e3 * ww.encodedFrames / ww.windowMs);
        console.warn(`Session replay stats: ${dw} fps encoded, ${ww.encodeWidth}x${ww.encodeHeight} ${ww.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Qd.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ww;
        null === (ww = this.capture) || void 0 === ww || ww.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const dw = this.worker;
        this.worker = null, setTimeout((() => {
          null === dw || void 0 === dw || dw.terminate()
        }), 15e3)
      }
      postToWorker(ww) {
        var dw;
        null === (dw = this.worker) || void 0 === dw || dw.postMessage(ww)
      }
    }
    const Bd = 3 * aw.c / 4,
      Ld = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var gd = xw(43315);
    const wx = {
        count: 1,
        maxBytes: Jw.n
      },
      dx = "image/jpeg";
    class xx {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aw.e;
        this.uploader = ww, this.manifest = dw, this.relay = xw, this.keepalive = sw, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ww, dw) {
        let {
          bytes: xw,
          small: sw,
          atMs: Kw
        } = ww;
        const ow = xw.byteLength <= wx.maxBytes ? xw : sw;
        null !== ow && (this.latest = {
          bytes: ow,
          small: sw,
          atMs: Kw
        }, dw && this.upload())
      }
      upload() {
        var ww, dw;
        const xw = this.latest;
        if (this.stopped || null === xw || xw.atMs <= (null !== (ww = null === (dw = this.queued) || void 0 === dw ? void 0 : dw.atMs) && void 0 !== ww ? ww : -1 / 0)) return;
        const sw = this.takeSequence();
        this.queued = {
          atMs: xw.atMs,
          sequence: sw
        }, this.uploader.enqueue({
          kind: "still",
          contentType: dx,
          bytes: xw.bytes,
          meta: {
            type: "still",
            atMs: xw.atMs,
            sequence: sw
          },
          part: {
            sequence: sw,
            index: 0,
            slots: wx
          }
        })
      }
      landed(ww) {
        this.manifest.setStill(ww.atMs, ww.sequence), this.uploader.closeSegment("still", ww.sequence)
      }
      dropped(ww) {
        this.uploader.closeSegment("still", ww.sequence)
      }
      beacon() {
        var ww, dw, xw, sw;
        const Kw = this.latest;
        if (this.stopped || null === Kw || Kw.atMs <= (null !== (ww = null === (dw = this.manifest.contents.still) || void 0 === dw ? void 0 : dw.atMs) && void 0 !== ww ? ww : -1 / 0)) return;
        const ow = (null === (xw = this.queued) || void 0 === xw ? void 0 : xw.atMs) === Kw.atMs ? this.queued : null;
        if (null !== ow && this.keepalive.isInFlight(dx)) return void this.manifest.setStill(Kw.atMs, ow.sequence);
        const vw = null !== (sw = null === ow || void 0 === ow ? void 0 : ow.sequence) && void 0 !== sw ? sw : this.nextSequence,
          Ow = this.uploader.peekTarget("still", vw, 0);
        if (void 0 !== Ow)
          for (const Ww of [Kw.bytes, Kw.small])
            if (null !== Ww && this.sendBeacon(Ow, Ww)) return null === ow && this.takeSequence(), void this.manifest.setStill(Kw.atMs, vw)
      }
      sendBeacon(ww, dw) {
        var xw, sw;
        const Kw = null !== (xw = null === (sw = this.relay) || void 0 === sw ? void 0 : sw.beacon({
          method: "POST",
          url: ww.url,
          fields: ww.fields
        }, dw, dx, this.keepalive)) && void 0 !== xw ? xw : null;
        if (null !== Kw) return Kw;
        const {
          form: ow,
          byteLength: vw
        } = (0, gd.i)(ww, dw, dx);
        return this.keepalive.sendUploadBeacon(ww.url, ow, vw)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ww = this.nextSequence++;
        return this.prefetchNext(), ww
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, dx, wx)
      }
    }
    var sx = xw(7902),
      Kx = xw(43323),
      ox = xw(43332),
      vx = xw(43345),
      Ox = xw(10267),
      Wx = xw(10271);

    function Sx(ww) {
      return 50 * Math.floor(ww / 50)
    }
    class Cx {
      constructor() {
        this.writer = new Ox.c((0, Tw.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ww, dw, xw) {
        null !== ww && (this.setActionBits(ww.getActionBits(), (0, Tw.c)()), this.setPointerLocked(ww.isPointerLocked(), (0, Tw.c)()), this.unsubscribers.push(ww.onKey(((ww, dw, sw, Kw, ow, vw) => {
          const Ow = (0, Wx.f)(ww);
          ow || !xw ? this.writer.writeKey(Sx(vw), Ow, dw, sw, Kw) : 0 !== Ow && null === (0, Wx.i)(ww) && this.writer.writeKey(Sx(vw), 0, dw, sw, Kw)
        })), ww.onActions(((ww, dw) => {
          this.setActionBits(ww, dw)
        })), ww.onPointerLock(((ww, dw) => {
          this.setPointerLocked(ww, dw)
        })))), this.unsubscribers.push((0, cd.nb)((() => {
          const ww = (0, cd.h)();
          this.writer.writeFrame((0, Tw.c)() - ww, ww), this.framesSinceFpsSample++, dw()
        })))
      }
      writeState(ww, dw) {
        this.writer.writeState((0, Tw.c)(), {
          backingWidth: ww.canvas.width,
          backingHeight: ww.canvas.height,
          cssWidth: ww.cssWidth,
          cssHeight: ww.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ww.renderer,
          pingMs: ww.pingMs,
          hidden: dw,
          qualityLevel: ww.qualityLevel
        })
      }
      writeEvent(ww) {
        this.writer.writeEvent((0, Tw.c)(), ww)
      }
      sampleFps() {
        const ww = performance.now(),
          dw = ww - this.lastFpsSampleMs,
          xw = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ww, this.framesSinceFpsSample = 0, 0 === xw || dw <= 0 ? null : 1e3 * xw / dw
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ww = this.writer.chunkStartMs,
          dw = (0, Tw.c)(),
          xw = this.writer.takeChunk(dw);
        return 0 !== this.actionBits && this.writer.writeActions(dw, this.actionBits), this.pointerLocked && this.writer.writeEvent(dw, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: xw,
          startMs: ww,
          endMs: dw
        }
      }
      stop() {
        for (const ww of this.unsubscribers) ww();
        this.unsubscribers = []
      }
      setPointerLocked(ww, dw) {
        ww !== this.pointerLocked && (this.pointerLocked = ww, this.writer.writeEvent(dw, ww ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ww, dw) {
        ww !== this.actionBits && (this.actionBits = ww, this.writer.writeActions(Sx(dw), ww))
      }
    }
    var Hx = xw(43352);
    class bx {
      constructor(ww, dw) {
        var xw;
        this.recording = ww, this.telemetry = new Cx, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const sw = dw.dryRun ? null : null !== (xw = ww.partJoiner) && void 0 !== xw ? xw : null,
          Kw = null === sw ? null : (0, gw.h)(sd(sw)),
          vw = dw.dryRun ? new gd.e : new gd.h((0, iw.c)().segmentUploadUrl, {
            relay: Kw
          }),
          Ow = dw.dryRun ? function(ww) {
            var dw, xw, sw, Kw;
            const vw = ow[ww],
              Ow = Fw("replayLowMemoryFps");
            return {
              ...vw,
              maxFps: null !== (dw = Fw("replayMaxFps")) && void 0 !== dw ? dw : vw.maxFps,
              maxMacroblocks: null !== (xw = Fw("replayMaxMacroblocks")) && void 0 !== xw ? xw : vw.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (sw = Fw("replayCaptureBudgetMs")) && void 0 !== sw ? sw : vw.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Kw = Fw("replayCaptureCostFloorMs")) && void 0 !== Kw ? Kw : vw.captureFrameCostFloorMs,
              softwareEncoderPlatforms: Zw("replayEncoder", "software", "hardware", vw.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: Zw("replayGrab", "videoFrame", "bitmap", vw.videoFrameGrabPlatforms),
              streamGrabEngines: Xw(vw.streamGrabEngines),
              lowMemoryVideo: null === Ow ? vw.lowMemoryVideo : {
                ...vw.lowMemoryVideo,
                maxFps: Ow
              }
            }
          }(dw.platformType) : ww.videoConfig && (Sw = ww.videoConfig, Cw = dw.platformType, {
            ...ow[Cw],
            ...Sw
          });
        var Sw, Cw;
        const Hw = (0, Qd.b)(Ow);
        this.videoConfig = Ow && (0, Qd.f)(Ow), (0, kd.k)((0, Qd.k)(Hw) ? "video" : "dom_only", ww), this.manifest = new uw(ww.recordingId, ww.uploadToken, !dw.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ww.expiresAtMs - 6e4,
          onSend: ww => {
            var dw;
            null === (dw = this.journal) || void 0 === dw || dw.manifestSent(ww)
          },
          onListed: ww => {
            let {
              list: dw,
              value: xw
            } = ww;
            var sw, Kw;
            if ("videoSegments" === dw) null === (sw = this.video.uploads) || void 0 === sw || sw.listed(xw.sequence, null !== (Kw = xw.parts) && void 0 !== Kw ? Kw : null);
            else if ("telemetrySegments" === dw) {
              var ow;
              null === (ow = this.journal) || void 0 === ow || ow.telemetrySettled(xw.sequence)
            } else {
              var vw;
              null === (vw = this.journal) || void 0 === vw || vw.domSettled(xw.sequence)
            }
          }
        }), !dw.dryRun && vx.b.supported && (this.journal = new vd(new vx.b, ww, this.manifest.contents, (0, iw.c)())), this.debug = function() {
          const ww = {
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
          return window.sessionReplayDebug = ww, ww
        }(), this.uploader = new ud(vw, ww.uploadToken, {
          ...Jd,
          maxBacklogBytes: Ld[dw.platformType],
          wait: pd
        }, {
          onUploaded: (ww, dw) => {
            var xw;
            this.debug.uploadedBytesByKind[ww.kind] = (null !== (xw = this.debug.uploadedBytesByKind[ww.kind]) && void 0 !== xw ? xw : 0) + ww.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ww.meta, dw, ww.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ww, dw, xw) => {
            var sw;
            if (console.warn(`Session replay dropped a ${ww.kind} segment: ${dw}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ww.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (sw = this.video.uploads) || void 0 === sw || sw.dropped(ww.meta);
            else if ("still" === ww.meta.type) this.stills.dropped(ww.meta);
            else if ("telemetry" === ww.meta.type && null !== xw) {
              var Kw;
              null === (Kw = this.journal) || void 0 === Kw || Kw.telemetrySettled(xw)
            } else if ("dom" === ww.meta.type && null !== xw) {
              var ow;
              null === (ow = this.journal) || void 0 === ow || ow.domSettled(xw)
            }
          },
          onStopped: ww => {
            this.stop(`uploads refused: ${ww}`)
          }
        }), this.stills = new xx(this.uploader, this.manifest, Kw), this.pageExit = new Od({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ww, dw;
            null === (ww = this.dom) || void 0 === ww || ww.cut(), null === (dw = this.dom) || void 0 === dw || dw.cutAfterNextBatch()
          },
          postToWorker: ww => {
            this.video.postToWorker(ww)
          },
          writeEvent: ww => {
            this.telemetry.writeEvent(ww)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ww;
            null === (ww = this.video.joiner) || void 0 === ww || ww.releaseAll()
          }
        }), this.video = new Xd({
          recording: ww,
          videoConfig: this.videoConfig,
          joinerAccess: sw,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: dw.dryRun ? {
            logStats: !0 === zw.k.getItem("replayLogStats")
          } : Gw,
          platformType: dw.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Hw);
        const bw = dw.dryRun ? function() {
          var ww;
          const dw = null !== (ww = (0, ew.i)() ? Rw.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ww ? ww : zw.k.getItem("replayPostHogHost");
          return "string" === typeof dw && dw.length > 0 ? {
            apiHost: dw,
            projectApiKey: "dry-run"
          } : null
        }() : ww.posthog;
        if (this.ownFpsMonitor = null === bw ? new Hx.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Ww.m.subscribe("sessionReplayLowFps", (ww => {
            let {
              low: dw
            } = ww;
            this.isStopped || this.onLowFps(dw)
          })), Ww.m.subscribe("sessionReplayStayProgress", (ww => {
            !this.isStopped && this.manifest.updateCurrentStay(ww) && this.manifest.sendSoon()
          })), Ww.m.subscribe("sessionReplayGameQuit", (ww => {
            let {
              reasons: dw,
              gameName: xw
            } = ww;
            dw.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(xw) && this.pageExit.sendManifest()
          })), null !== dw.currentGame && (this.listStay(dw.currentGame), Ww.m.Mb("sessionReplayStayOpened", dw.currentGame.gameNameWithVariation)), this.start(ww.expiresAtMs), this.dom = null, null !== bw) {
          const xw = new Ew(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ww => this.isStopped || this.pageExit.isHiding || document.hidden && !ww
          }, this.journal, new fw.e, dw.dryRun ? null : new lw(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = xw, (0, Rd.d)({
            recording: ww,
            posthog: bw,
            videoStatus: this.video.videoStatus,
            dryRun: dw.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ww => {
              xw.add(ww)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ww, dw;
        return null !== (ww = null === (dw = this.videoConfig) || void 0 === dw ? void 0 : dw.manifestIntervalMs) && void 0 !== ww ? ww : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ww) {
        const {
          lobbyName: dw,
          ...xw
        } = ww;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === dw ? xw : {
          ...xw,
          lobbyName: dw
        })
      }
      gameJoined(ww) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ww), Ww.m.Mb("sessionReplayStayOpened", ww.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ww, dw) {
        this.isStopped || (this.manifest.addCreatorGrant(ww, dw), this.manifest.send())
      }
      onLowFps(ww) {
        this.lowFpsOpen = ww, ww && this.manifest.flagCurrentGame("lowFps")
      }
      start(ww) {
        const dw = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ww;
          this.flushTelemetry(), null === (ww = this.dom) || void 0 === ww || ww.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ww - Date.now() - 6e4))), this.pageExit.listen(dw), this.telemetry.attach((0, ox.b)(), (() => {
          var ww;
          null === (ww = this.video.capture) || void 0 === ww || ww.onAfterRender()
        }), (0, vw.v)(this.recording));
        for (const xw of ["error", "unhandledrejection"]) window.addEventListener(xw, (ww => {
          (0, Kx.d)(ww) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: dw
        });
        (0, Qd.d)((() => {
          this.video.onCellular()
        }), dw), null !== this.journal && (0, sx.e)(dw)
      }
      stop(ww) {
        var dw, xw;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ww}`), this.debug.stoppedReason = ww, this.lifetime.abort();
          for (const ww of this.timers) clearTimeout(ww);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Rd.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (dw = this.dom) || void 0 === dw || dw.cut(), null === (xw = this.dom) || void 0 === xw || xw.close(), this.video.endVideo(), this.manifest.send(), (0, kd.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ww, dw;
        const xw = this.video.canvasWatch.check();
        if (null === xw) return;
        const {
          cssSize: sw
        } = this.video.canvasWatch, Kw = (0, Ow.g)();
        this.telemetry.writeState({
          canvas: null !== (ww = xw.backing) && void 0 !== ww ? ww : xw.canvas,
          cssWidth: sw.width,
          cssHeight: sw.height,
          renderer: xw.renderer,
          pingMs: Kw,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Bd && this.flushTelemetry();
        const ow = this.telemetry.sampleFps(),
          vw = document.hidden ? null : ow;
        if (null === (dw = this.ownFpsMonitor) || void 0 === dw || dw.addSample(vw, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: vw,
            pingMs: Kw
          }), null !== this.video.capture) {
          const {
            averageMs: ww,
            fps: dw,
            grabPath: xw
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ww,
            budgetFps: dw,
            grabPath: xw
          }
        }
      }
      onSegmentUploaded(ww, dw, xw) {
        var sw;
        if ("video" === ww.type) null === (sw = this.video.uploads) || void 0 === sw || sw.landed(ww, dw);
        else if ("still" === ww.type) this.stills.landed(ww);
        else if ("dom" === ww.type) {
          var Kw;
          null === (Kw = this.journal) || void 0 === Kw || Kw.domLanded(dw, ww.chunk), this.manifest.addDomSegment({
            sequence: dw,
            ...ww.chunk
          })
        } else {
          var ow;
          null === (ow = this.journal) || void 0 === ow || ow.telemetryLanded(dw, xw, ww.startMs, ww.endMs), this.manifest.addTelemetrySegment(dw, ww.startMs, ww.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ww,
          startMs: dw,
          endMs: xw
        } = this.telemetry.takeChunk(), sw = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ww,
          meta: {
            type: "telemetry",
            startMs: dw,
            endMs: xw
          }
        });
        var Kw;
        null !== sw && (null === (Kw = this.journal) || void 0 === Kw || Kw.telemetryQueued(sw, ww, dw, xw));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39856: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      g: () => Kw,
      h: () => Ow,
      j: () => ow,
      l: () => vw
    });
    const sw = 4194304,
      Kw = 16777216,
      ow = 25,
      vw = 4096,
      Ow = 8192
  },
  39849: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      f: () => Ww,
      g: () => Kw,
      h: () => Ow,
      i: () => vw,
      l: () => Cw,
      p: () => Sw,
      r: () => Hw
    });
    var sw = xw(39856);
    const Kw = "/v1/part",
      ow = "/v1/finish",
      vw = "/v1/release",
      Ow = "/v1/relay",
      Ww = sw.e,
      Sw = 6e4,
      Cw = 15e3;

    function Hw(ww) {
      return Math.ceil(ww / 16384 * 1e3)
    }
  },
  10267: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Jw,
      d: () => pw
    });
    var sw = xw(10271);
    const Kw = 827609666,
      ow = 2,
      vw = 1,
      Ow = 13,
      Ww = 1,
      Sw = 2,
      Cw = 3,
      Hw = 4,
      bw = 5,
      mw = 7,
      Dw = 19,
      Yw = 6,
      tw = 7,
      Mw = 7,
      nw = 1,
      Vw = 2,
      Iw = 4,
      Nw = 65535,
      Pw = 10,
      yw = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Ew = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function fw(ww) {
      return Math.max(0, Math.min(Nw, Math.round(ww)))
    }
    class Jw {
      constructor(ww) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ww)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Ow
      }
      writeFrame(ww, dw) {
        this.reserve(mw);
        const xw = this.view,
          sw = this.length;
        xw.setUint8(sw, Ww), xw.setUint32(sw + 1, this.timeUnits(ww), !0), xw.setUint16(sw + 5, fw(100 * dw), !0), this.length += mw
      }
      writeState(ww, dw) {
        this.reserve(Dw);
        const xw = this.view,
          sw = this.length;
        xw.setUint8(sw, Sw), xw.setUint32(sw + 1, this.timeUnits(ww), !0), xw.setUint16(sw + 5, fw(dw.backingWidth), !0), xw.setUint16(sw + 7, fw(dw.backingHeight), !0), xw.setUint16(sw + 9, fw(dw.cssWidth), !0), xw.setUint16(sw + 11, fw(dw.cssHeight), !0), xw.setUint16(sw + 13, fw(100 * dw.devicePixelRatio), !0), xw.setUint8(sw + 15, yw.indexOf(dw.renderer)), xw.setUint16(sw + 16, null === dw.pingMs ? Nw : fw(Math.min(dw.pingMs, Nw - 1)), !0), xw.setUint8(sw + 18, (dw.hidden ? 1 : 0) | (7 & dw.qualityLevel) << 1), this.length += Dw
      }
      writeEvent(ww, dw) {
        this.reserve(Yw);
        const xw = this.length;
        this.view.setUint8(xw, Cw), this.view.setUint32(xw + 1, this.timeUnits(ww), !0), this.view.setUint8(xw + 5, Ew.indexOf(dw)), this.length += Yw
      }
      writeActions(ww, dw) {
        this.reserve(tw);
        const xw = this.length;
        this.view.setUint8(xw, Hw), this.view.setUint32(xw + 1, this.timeUnits(ww), !0), this.view.setUint16(xw + 5, dw, !0), this.length += tw
      }
      writeKey(ww, dw, xw, sw, Kw) {
        this.reserve(Mw);
        const ow = this.length;
        this.view.setUint8(ow, bw), this.view.setUint32(ow + 1, this.timeUnits(ww), !0), this.view.setUint8(ow + 5, dw), this.view.setUint8(ow + 6, (xw ? nw : 0) | (sw ? Vw : 0) | (Kw ? Iw : 0)), this.length += Mw
      }
      takeChunk(ww) {
        const dw = this.buffer.slice(0, this.length);
        return this.startChunk(ww), dw
      }
      startChunk(ww) {
        this.baseEpochMs = ww, this.view.setUint32(0, Kw, !0), this.view.setUint8(4, ow), this.view.setFloat64(5, ww, !0), this.length = Ow
      }
      timeUnits(ww) {
        return Math.max(0, Math.round((ww - this.baseEpochMs) * Pw))
      }
      reserve(ww) {
        if (this.length + ww <= this.buffer.byteLength) return;
        const dw = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(dw).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = dw, this.view = new DataView(dw)
      }
    }

    function pw(ww) {
      const dw = new DataView(ww),
        xw = ww.byteLength < Ow ? 0 : dw.getUint8(4);
      if (xw < vw || xw > ow || dw.getUint32(0, !0) !== Kw) throw new Error(`Not a version ${vw}-${ow} replay telemetry chunk`);
      const fw = dw.getFloat64(5, !0),
        Jw = {
          baseEpochMs: fw,
          inputRecorded: xw >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        pw = ww => fw + dw.getUint32(ww, !0) / Pw;
      let Tw = Ow;
      for (; Tw < ww.byteLength;) {
        const ww = dw.getUint8(Tw);
        if (ww === Ww) Jw.frames.push({
          atMs: pw(Tw + 1),
          cpuFrameMs: dw.getUint16(Tw + 5, !0) / 100
        }), Tw += mw;
        else if (ww === Sw) {
          var Uw;
          const ww = dw.getUint16(Tw + 16, !0),
            xw = dw.getUint8(Tw + 18);
          Jw.states.push({
            atMs: pw(Tw + 1),
            backingWidth: dw.getUint16(Tw + 5, !0),
            backingHeight: dw.getUint16(Tw + 7, !0),
            cssWidth: dw.getUint16(Tw + 9, !0),
            cssHeight: dw.getUint16(Tw + 11, !0),
            devicePixelRatio: dw.getUint16(Tw + 13, !0) / 100,
            renderer: null !== (Uw = yw[dw.getUint8(Tw + 15)]) && void 0 !== Uw ? Uw : "unknown",
            pingMs: ww === Nw ? null : ww,
            hidden: 1 === (1 & xw),
            qualityLevel: xw >> 1 & 7
          }), Tw += Dw
        } else if (ww === Cw) {
          var iw;
          Jw.events.push({
            atMs: pw(Tw + 1),
            event: null !== (iw = Ew[dw.getUint8(Tw + 5)]) && void 0 !== iw ? iw : "none"
          }), Tw += Yw
        } else if (ww === Hw && Jw.inputRecorded) Jw.actions.push({
          atMs: pw(Tw + 1),
          bits: dw.getUint16(Tw + 5, !0)
        }), Tw += tw;
        else {
          if (ww !== bw || !Jw.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ww} at byte ${Tw}`);
          {
            var aw;
            const ww = dw.getUint8(Tw + 6);
            Jw.keys.push({
              atMs: pw(Tw + 1),
              code: null !== (aw = sw.c[dw.getUint8(Tw + 5)]) && void 0 !== aw ? aw : sw.c[0],
              down: 0 !== (ww & nw),
              bound: 0 !== (ww & Vw),
              inPlay: 0 !== (ww & Iw)
            }), Tw += Mw
          }
        }
      }
      return Jw
    }
  },
  43239: (ww, dw, xw) => {
    function sw() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Kw(ww) {
      return ww instanceof Uint8Array && (!sw() || !Buffer.isBuffer(ww))
    }

    function ow(ww) {
      return ww instanceof ArrayBuffer
    }

    function vw(ww) {
      return !!sw() && Buffer.isBuffer(ww)
    }
    var Ow = xw(43241).c,
      Ww = xw(43246).b,
      Sw = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    dw.d = function(ww) {
      if (!Kw(ww) && !ow(ww) && !vw(ww)) throw new TypeError(Sw);
      var dw = !1,
        xw = !1;
      Kw(ww) ? dw = !0 : ow(ww) && (xw = !0, ww = new Uint8Array(ww));
      var sw, Ow, Cw, Hw = new Ww(ww),
        bw = Hw.maxCompressedLength();
      if (dw ? (sw = new Uint8Array(bw), Cw = Hw.compressToBuffer(sw)) : xw ? (sw = new ArrayBuffer(bw), Ow = new Uint8Array(sw), Cw = Hw.compressToBuffer(Ow)) : (sw = Buffer.alloc(bw), Cw = Hw.compressToBuffer(sw)), !sw.slice) {
        var mw = new Uint8Array(Array.prototype.slice.call(sw, 0, Cw));
        if (dw) return mw;
        if (xw) return mw.buffer;
        throw new Error("Not implemented")
      }
      return sw.slice(0, Cw)
    }
  },
  43246: (ww, dw) => {
    var xw = new Array(15);

    function sw(ww, dw) {
      return 506832829 * ww >>> dw
    }

    function Kw(ww, dw) {
      return ww[dw] + (ww[dw + 1] << 8) + (ww[dw + 2] << 16) + (ww[dw + 3] << 24)
    }

    function ow(ww, dw, xw) {
      return ww[dw] === ww[xw] && ww[dw + 1] === ww[xw + 1] && ww[dw + 2] === ww[xw + 2] && ww[dw + 3] === ww[xw + 3]
    }

    function vw(ww, dw, xw, sw, Kw) {
      return xw <= 60 ? (sw[Kw] = xw - 1 << 2, Kw += 1) : xw < 256 ? (sw[Kw] = 240, sw[Kw + 1] = xw - 1, Kw += 2) : (sw[Kw] = 244, sw[Kw + 1] = xw - 1 & 255, sw[Kw + 2] = xw - 1 >>> 8, Kw += 3),
        function(ww, dw, xw, sw, Kw) {
          var ow;
          for (ow = 0; ow < Kw; ow++) xw[sw + ow] = ww[dw + ow]
        }(ww, dw, sw, Kw, xw), Kw + xw
    }

    function Ow(ww, dw, xw, sw) {
      return sw < 12 && xw < 2048 ? (ww[dw] = 1 + (sw - 4 << 2) + (xw >>> 8 << 5), ww[dw + 1] = 255 & xw, dw + 2) : (ww[dw] = 2 + (sw - 1 << 2), ww[dw + 1] = 255 & xw, ww[dw + 2] = xw >>> 8, dw + 3)
    }

    function Ww(ww, dw, xw, sw) {
      for (; sw >= 68;) dw = Ow(ww, dw, xw, 64), sw -= 64;
      return sw > 64 && (dw = Ow(ww, dw, xw, 60), sw -= 60), Ow(ww, dw, xw, sw)
    }

    function Sw(ww, dw, Ow, Sw, Cw) {
      for (var Hw = 1; 1 << Hw <= Ow && Hw <= 14;) Hw += 1;
      var bw = 32 - (Hw -= 1);
      "undefined" === typeof xw[Hw] && (xw[Hw] = new Uint16Array(1 << Hw));
      var mw, Dw = xw[Hw];
      for (mw = 0; mw < Dw.length; mw++) Dw[mw] = 0;
      var Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw, Ew, fw = dw + Ow,
        Jw = dw,
        pw = dw,
        Tw = !0;
      if (Ow >= 15)
        for (Yw = fw - 15, Mw = sw(Kw(ww, dw += 1), bw); Tw;) {
          Iw = 32, nw = dw;
          do {
            if (tw = Mw, Nw = Iw >>> 5, Iw += 1, nw = (dw = nw) + Nw, dw > Yw) {
              Tw = !1;
              break
            }
            Mw = sw(Kw(ww, nw), bw), Vw = Jw + Dw[tw], Dw[tw] = dw - Jw
          } while (!ow(ww, dw, Vw));
          if (!Tw) break;
          Cw = vw(ww, pw, dw - pw, Sw, Cw);
          do {
            for (Pw = dw, yw = 4; dw + yw < fw && ww[dw + yw] === ww[Vw + yw];) yw += 1;
            if (dw += yw, Cw = Ww(Sw, Cw, Pw - Vw, yw), pw = dw, dw >= Yw) {
              Tw = !1;
              break
            }
            Dw[sw(Kw(ww, dw - 1), bw)] = dw - 1 - Jw, Vw = Jw + Dw[Ew = sw(Kw(ww, dw), bw)], Dw[Ew] = dw - Jw
          } while (ow(ww, dw, Vw));
          if (!Tw) break;
          Mw = sw(Kw(ww, dw += 1), bw)
        }
      return pw < fw && (Cw = vw(ww, pw, fw - pw, Sw, Cw)), Cw
    }

    function Cw(ww) {
      this.array = ww
    }
    Cw.prototype.maxCompressedLength = function() {
      var ww = this.array.length;
      return 32 + ww + Math.floor(ww / 6)
    }, Cw.prototype.compressToBuffer = function(ww) {
      var dw, xw = this.array,
        sw = xw.length,
        Kw = 0,
        ow = 0;
      for (ow = function(ww, dw, xw) {
          do {
            dw[xw] = 127 & ww, (ww >>>= 7) > 0 && (dw[xw] += 128), xw += 1
          } while (ww > 0);
          return xw
        }(sw, ww, ow); Kw < sw;) ow = Sw(xw, Kw, dw = Math.min(sw - Kw, 65536), ww, ow), Kw += dw;
      return ow
    }, dw.b = Cw
  },
  43241: (ww, dw) => {
    var xw = [0, 255, 65535, 16777215, 4294967295];

    function sw(ww, dw, xw, sw, Kw) {
      var ow;
      for (ow = 0; ow < Kw; ow++) xw[sw + ow] = ww[dw + ow]
    }

    function Kw(ww, dw, xw, sw) {
      var Kw;
      for (Kw = 0; Kw < sw; Kw++) ww[dw + Kw] = ww[dw - xw + Kw]
    }

    function ow(ww) {
      this.array = ww, this.pos = 0
    }
    ow.prototype.readUncompressedLength = function() {
      for (var ww, dw, xw = 0, sw = 0; sw < 32 && this.pos < this.array.length;) {
        if (ww = this.array[this.pos], this.pos += 1, (dw = 127 & ww) << sw >>> sw !== dw) return -1;
        if (xw |= dw << sw, ww < 128) return xw;
        sw += 7
      }
      return -1
    }, ow.prototype.uncompressToBuffer = function(ww) {
      for (var dw, ow, vw, Ow, Ww = this.array, Sw = Ww.length, Cw = this.pos, Hw = 0; Cw < Ww.length;)
        if (dw = Ww[Cw], Cw += 1, 0 === (3 & dw)) {
          if ((ow = 1 + (dw >>> 2)) > 60) {
            if (Cw + 3 >= Sw) return !1;
            vw = ow - 60, ow = 1 + ((ow = Ww[Cw] + (Ww[Cw + 1] << 8) + (Ww[Cw + 2] << 16) + (Ww[Cw + 3] << 24)) & xw[vw]), Cw += vw
          }
          if (Cw + ow > Sw) return !1;
          sw(Ww, Cw, ww, Hw, ow), Cw += ow, Hw += ow
        } else {
          switch (3 & dw) {
            case 1:
              ow = 4 + (dw >>> 2 & 7), Ow = Ww[Cw] + (dw >>> 5 << 8), Cw += 1;
              break;
            case 2:
              if (Cw + 1 >= Sw) return !1;
              ow = 1 + (dw >>> 2), Ow = Ww[Cw] + (Ww[Cw + 1] << 8), Cw += 2;
              break;
            case 3:
              if (Cw + 3 >= Sw) return !1;
              ow = 1 + (dw >>> 2), Ow = Ww[Cw] + (Ww[Cw + 1] << 8) + (Ww[Cw + 2] << 16) + (Ww[Cw + 3] << 24), Cw += 4
          }
          if (0 === Ow || Ow > Hw) return !1;
          Kw(ww, Hw, Ow, ow), Hw += ow
        } return !0
    }, dw.c = ow
  },
  42081: ww => {
    ww.exports = function(ww, dw, xw, sw) {
      var Kw = self || window;
      try {
        try {
          var ow;
          try {
            ow = new Kw.Blob([ww])
          } catch (Sw) {
            (ow = new(Kw.BlobBuilder || Kw.WebKitBlobBuilder || Kw.MozBlobBuilder || Kw.MSBlobBuilder)).append(ww), ow = ow.getBlob()
          }
          var vw = Kw.URL || Kw.webkitURL,
            Ow = vw.createObjectURL(ow),
            Ww = new Kw[dw](Ow, xw);
          return vw.revokeObjectURL(Ow), Ww
        } catch (Sw) {
          return new Kw[dw]("data:application/javascript,".concat(encodeURIComponent(ww)), xw)
        }
      } catch (Sw) {
        if (!sw) throw Error("Inline worker is not supported");
        return new Kw[dw](sw, xw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);