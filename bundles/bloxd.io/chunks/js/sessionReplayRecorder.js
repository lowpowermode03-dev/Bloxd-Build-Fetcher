export const id = 74;
export const ids = [74];
export const modules = {
  43181: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      SessionReplayRecorder: () => RB
    });
    const xh = {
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
      Vh = {
        ...xh,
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
      kh = {
        desktop: xh,
        mobile: {
          ...Vh,
          maxFps: 5
        },
        tablet: Vh
      };
    var Oh = Bh(6183),
      vh = Bh(1757),
      Zh = Bh(23),
      Rh = Bh(39741);
    const nh = [2, 4, 9, 3],
      oh = Oh.d,
      Wh = [oh.MouseInteraction, oh.MouseMove, oh.TouchMove],
      Th = [oh.MouseMove, oh.MouseInteraction, oh.Scroll, oh.ViewportResize, oh.Input, oh.TouchMove, oh.MediaInteraction, oh.Drag],
      Hh = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function th(hh) {
      if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return !1;
      const bh = hh.timestamp;
      return "number" === typeof bh && bh > 0 && bh <= 864e13
    }

    function fh(hh) {
      var bh;
      return hh.type === Oh.c.IncrementalSnapshot ? null === (bh = hh.data) || void 0 === bh ? void 0 : bh.source : void 0
    }
    class Xh {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(hh) {
        this.eventCount++;
        const bh = fh(hh);
        this.timestamps.push(hh.timestamp), this.active.push(function(hh) {
          var bh;
          return Th.includes(fh(hh)) || hh.type === Oh.c.Custom && (null === (bh = hh.data) || void 0 === bh ? void 0 : bh.tag) === Oh.l.active
        }(hh));
        const Bh = function(hh) {
          var bh;
          const Bh = hh.data;
          if (hh.type === Oh.c.Custom && "$json_ld" === (null === Bh || void 0 === Bh ? void 0 : Bh.tag)) return;
          const xh = "string" === typeof(null === Bh || void 0 === Bh ? void 0 : Bh.href) ? Bh.href.trim() : void 0,
            Vh = "string" === typeof(null === Bh || void 0 === Bh || null === (bh = Bh.payload) || void 0 === bh ? void 0 : bh.href) ? Bh.payload.href.trim() : void 0;
          return xh || Vh || void 0
        }(hh);
        Bh && this.addUrl(Bh), bh === oh.MouseInteraction && nh.includes(hh.data.type) && this.clickCount++, bh === oh.Input && this.keypressCount++, Wh.includes(bh) && this.mouseActivityCount++;
        const xh = hh.data;
        if (hh.type === Oh.c.Plugin && "rrweb/console@1" === (null === xh || void 0 === xh ? void 0 : xh.plugin)) {
          var Vh;
          const hh = Hh.get(null === (Vh = xh.payload) || void 0 === Vh ? void 0 : Vh.level);
          "warn" === hh ? this.consoleWarnCount++ : "error" === hh ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(hh) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: hh,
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
      addUrl(hh) {
        const bh = hh.slice(0, Rh.l);
        this.firstUrl ??= bh, this.urls.size < Rh.k && !this.urls.has(bh) && this.urlsLength + bh.length <= Rh.h && (this.urls.add(bh), this.urlsLength += bh.length)
      }
      activeMs() {
        var hh;
        const bh = this.timestamps.map(((hh, bh) => bh)).sort(((hh, bh) => this.timestamps[hh] - this.timestamps[bh]));
        let Bh = 0,
          xh = null,
          Vh = 0;
        for (const Oh of bh) {
          const hh = this.timestamps[Oh],
            bh = this.active[Oh],
            vh = !xh || bh && !xh.isActive || xh.isActive && Vh + 5e3 < hh;
          var kh;
          if (Vh = bh ? hh : Vh, vh) null !== (kh = xh) && void 0 !== kh && kh.isActive && (Bh += Math.max(1, xh.end - xh.start)), xh = {
            start: hh,
            end: hh,
            isActive: bh
          };
          else xh.end = hh
        }
        return null !== (hh = xh) && void 0 !== hh && hh.isActive && (Bh += Math.max(1, xh.end - xh.start)), Math.floor(Bh)
      }
    }
    const Kh = Rh.f / 3;
    class mh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = hh, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Xh, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(hh) {
        const bh = hh.events.filter(th),
          Bh = bh.map((bh => JSON.stringify([hh.windowId, bh]) + "\n"));
        if (0 === Bh.length) return [];
        const xh = [],
          Vh = Bh.reduce(((hh, bh) => hh + bh.length), 0);
        !this.isEmpty && this.chars + Vh > this.chunkChars && xh.push(this.finish());
        let kh = !1;
        return bh.forEach(((hh, bh) => {
          const Vh = Bh[bh];
          !this.isEmpty && this.chars + Vh.length > this.chunkChars && (xh.push(this.finish()), kh = !1), kh || (this.counter.addMessage(), kh = !0), this.counter.addEvent(hh), this.lines.push(Vh), this.chars += Vh.length, this.startMs = Math.min(this.startMs, hh.timestamp), this.endMs = Math.max(this.endMs, hh.timestamp), this.holdsSnapshot ||= hh.type === Oh.c.FullSnapshot || hh.type === Oh.c.Meta
        })), xh.filter((hh => null !== hh))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: hh,
          endMs: bh,
          counter: Bh,
          holdsSnapshot: xh,
          chunkIndex: Vh,
          tailedChars: kh
        } = this, Oh = {
          text: this.lines.join(""),
          startMs: hh,
          endMs: bh,
          counter: Bh,
          holdsSnapshot: xh,
          chunkIndex: Vh,
          tailedChars: kh
        };
        return this.reset(), Oh
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Kh) return null;
        const hh = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, hh
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Xh, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function wh(hh) {
      let {
        text: bh
      } = hh;
      return bh.length <= Kh
    }

    function lh(hh) {
      const {
        text: bh,
        startMs: Bh,
        endMs: xh,
        counter: Vh,
        chunkIndex: kh,
        tailedChars: Oh
      } = hh;
      return Oh !== bh.length && wh(hh) ? {
        chunkIndex: kh,
        fromChar: Oh,
        text: bh.slice(Oh),
        startMs: Bh,
        endMs: xh,
        summary: Vh.finish(0)
      } : null
    }

    function Ch(hh, bh) {
      let {
        startMs: Bh,
        endMs: xh,
        counter: Vh,
        holdsSnapshot: kh
      } = hh, {
        bytes: Oh,
        inflatedBytes: vh
      } = bh;
      return Oh.byteLength > Rh.c || vh > Rh.f ? (console.warn(`Session replay: dropped a ${vh}-byte page recording chunk, over the size limits`), null) : {
        bytes: Oh,
        startMs: Bh,
        endMs: xh,
        summary: Vh.finish(vh),
        holdsSnapshot: kh
      }
    }
    var ih = Bh(43186);
    class Yh {
      constructor(hh, bh, Bh, xh, Vh) {
        this.uploader = hh, this.timing = bh, this.journal = Bh, this.packer = xh, this.exit = Vh, this.writer = new mh, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(hh) {
        this.pack(this.writer.add(hh)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const bh = this.journal;
        null === bh || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const hh = this.writer.takeTail();
          null !== hh && bh.domTail(hh)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const hh = this.writer.finish();
        this.pack(null === hh ? [] : [hh])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const hh = this.packing[this.packing.length - 1];
        return void 0 !== hh ? new Promise((bh => {
          const Bh = hh.onQueued;
          hh.onQueued = () => {
            null === Bh || void 0 === Bh || Bh(), bh()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(hh) {
        const bh = hh.filter((hh => {
            const bh = function(hh) {
              let {
                text: bh
              } = hh;
              return bh.length <= Rh.f || (console.warn(`Session replay: dropped a page recording chunk of ${bh.length} characters, over the size limits`), !1)
            }(hh);
            var Bh;
            bh || (null === (Bh = this.journal) || void 0 === Bh || Bh.domTailDropped(hh.chunkIndex));
            return bh
          })),
          Bh = this.journalWorks() && bh.every((hh => wh(hh))) && this.packing.every((hh => hh.journalled));
        if (this.timing.packsNow(Bh)) {
          for (const hh of bh) this.packing.push({
            text: hh,
            packed: null,
            journalled: this.tailHolds(hh)
          });
          for (const hh of [...this.packing]) this.packHere(hh);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const xh of bh) {
          const hh = null === this.journal ? null : lh(xh);
          null !== hh && this.journal.domTail(hh);
          const bh = {
            text: xh,
            packed: null,
            journalled: this.tailHolds(xh)
          };
          this.packing.push(bh), this.packer.pack(xh.text).then((hh => {
            bh.packed = hh, this.queuePacked()
          }), (() => {
            this.packHere(bh), this.queuePacked()
          }))
        }
      }
      packHere(hh) {
        const bh = this.packing.indexOf(hh);
        if (!(bh < 0)) try {
          hh.packed ??= (0, ih.b)(hh.text.text)
        } catch (Vh) {
          var Bh, xh;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Vh), this.packing.splice(bh, 1), null === (Bh = this.journal) || void 0 === Bh || Bh.domTailDropped(hh.text.chunkIndex), null === (xh = hh.onQueued) || void 0 === xh || xh.call(hh)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(hh) {
        return this.journalWorks() && wh(hh)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: hh,
            packed: bh,
            onQueued: Bh
          } = this.packing.shift();
          this.enqueue(hh.chunkIndex, Ch(hh, bh)), null === Bh || void 0 === Bh || Bh()
        }
      }
      enqueue(hh, bh) {
        var Bh, xh;
        if (null === bh) return void(null === (xh = this.journal) || void 0 === xh || xh.domTailDropped(hh));
        const {
          startMs: Vh,
          endMs: kh,
          summary: Oh,
          holdsSnapshot: vh
        } = bh, Zh = bh.bytes.buffer, Rh = {
          startMs: Vh,
          endMs: kh,
          byteLength: Zh.byteLength,
          summary: Oh
        }, nh = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Zh,
          meta: {
            type: "dom",
            chunk: Rh
          },
          dropLast: vh
        };
        if (null !== (Bh = this.exit) && void 0 !== Bh && Bh.takes(Zh.byteLength)) return void this.exit.send(nh, hh);
        const oh = this.uploader.enqueue(nh);
        var Wh, Th;
        null === oh ? null === (Wh = this.journal) || void 0 === Wh || Wh.domTailDropped(hh) : null === (Th = this.journal) || void 0 === Th || Th.domQueued(oh, Zh, Rh, hh)
      }
    }
    var Qh = Bh(43209),
      Lh = Bh(43225),
      ph = Bh(6715),
      dh = Bh(43212),
      Ih = Bh(10172),
      Jh = Bh(43219),
      Sh = Bh(43237),
      ah = Bh(43242),
      Nh = Bh(43248);

    function gh() {
      return (0, Jh.b)().manifestUrl
    }
    const Fh = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class sh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = bh, this.sendEnabled = Bh, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Fh,
          ...xh
        };
        const Vh = Math.round((0, dh.b)());
        this.manifest = {
          recordingId: hh,
          startedAtMs: Vh,
          endedAtMs: Vh,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(hh, bh, Bh) {
        const xh = {
            sequence: hh,
            ...bh,
            startMs: Math.round(bh.startMs),
            endMs: Math.round(bh.endMs),
            ...null === Bh ? {} : {
              parts: Bh
            }
          },
          Vh = this.manifest.videoSegments.findIndex((bh => bh.sequence === hh)); - 1 === Vh ? this.manifest.videoSegments.push(xh) : this.manifest.videoSegments[Vh] = xh, this.sendSoon()
      }
      setStill(hh, bh) {
        var Bh, xh;
        hh > (null !== (Bh = null === (xh = this.manifest.still) || void 0 === xh ? void 0 : xh.atMs) && void 0 !== Bh ? Bh : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(hh),
          sequence: bh
        }, this.sendSoon())
      }
      addTelemetrySegment(hh, bh, Bh) {
        this.manifest.telemetrySegments.push({
          sequence: hh,
          startMs: Math.round(bh),
          endMs: Math.round(Bh)
        }), this.sendSoon()
      }
      addDomSegment(hh) {
        this.pendingDom.add(hh), this.sendSoon(2e3)
      }
      addCreatorGrant(hh, bh) {
        this.creatorGrants.set(hh, bh)
      }
      gameJoined(hh) {
        this.gameLeft(), this.manifest.games.push({
          ...hh,
          joinedAtMs: Math.round((0, dh.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(hh) {
        const bh = this.manifest.games.at(-1);
        return !(!bh || (null === hh ? null !== bh.leftAtMs : bh.gameNameWithVariation !== hh)) && (bh.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(hh) {
        const bh = this.manifest.games.at(-1);
        bh && null === bh.leftAtMs && (bh[hh] = !0)
      }
      updateCurrentStay(hh) {
        var bh, Bh, xh;
        const Vh = this.manifest.games.at(-1);
        if (!Vh || null !== Vh.leftAtMs) return !1;
        const kh = (0, Ih.n)(Vh.furthestStep, hh.furthestStep),
          Oh = Math.max(null !== (bh = Vh.unboundKeyPresses) && void 0 !== bh ? bh : 0, null !== (Bh = hh.unboundKeyPresses) && void 0 !== Bh ? Bh : 0);
        return (kh !== Vh.furthestStep || Oh !== (null !== (xh = Vh.unboundKeyPresses) && void 0 !== xh ? xh : 0)) && (void 0 !== kh && (Vh.furthestStep = kh), Oh > 0 && (Vh.unboundKeyPresses = Oh), !0)
      }
      gameLeft() {
        const hh = this.manifest.games.at(-1);
        hh && null === hh.leftAtMs && (hh.leftAtMs = Math.round((0, dh.b)()))
      }
      sendSoon() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(hh, (() => []))
      }
      sendShortly(hh) {
        this.schedule(1e3, hh)
      }
      send() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var bh;
        if (this.sending) return void(this.queuedSend = qh(null !== (bh = this.queuedSend) && void 0 !== bh ? bh : [], hh));
        const Bh = this.prepareSend(hh);
        null !== Bh && (this.sending = !0, this.postInTurn(Bh).then((hh => {
          this.sending = !1, this.retries = "retryLater" === hh ? this.retries + 1 : 0;
          const bh = this.queuedSend;
          null !== bh ? (this.queuedSend = null, this.send(bh)) : "retryLater" === hh && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Bh
          }
          of null !== (bh = this.prepareSend(hh)) && void 0 !== bh ? bh : []) {
          var bh;
          Sh.e.sendBeacon(gh(), JSON.stringify(Bh)) || (0, ah.d)(gh(), Bh)
        }
      }
      async postInTurn(hh) {
        for (const {
            request: bh,
            items: Bh
          }
          of hh) {
          const hh = await (0, ah.d)(gh(), bh);
          if ("retryLater" === hh) return hh;
          for (const bh of Bh) bh.ack("uploaded" === hh);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(hh, bh) {
        const Bh = Date.now() + hh;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Bh) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const xh = setTimeout((() => {
          this.send(bh())
        }), hh);
        this.sendTimer = {
          timer: xh,
          dueMs: Bh
        }
      }
      prepareSend(hh) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, dh.b)());
        const bh = this.pendingItems(hh);
        return this.options.onSend({
          ...this.manifest,
          games: bh.flatMap((hh => "games" === hh.list ? [hh.value] : []))
        }), (0, Nh.b)(this.requestBase(this.manifest.endedAtMs), bh)
      }
      requestBase(hh) {
        const {
          recordingId: bh,
          startedAtMs: Bh,
          still: xh
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: bh,
            startedAtMs: Bh,
            endedAtMs: hh,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === xh ? {} : {
              still: xh
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(hh) {
        const bh = [];
        for (const xh of this.creatorGrants.values()) this.ackedGrants.has(xh) || bh.push({
          list: "creatorGrants",
          value: xh,
          ack: () => {
            this.ackedGrants.add(xh)
          }
        });
        for (const xh of this.manifest.games) {
          const hh = JSON.stringify(xh);
          this.ackedGames.get(xh) !== hh && bh.push({
            list: "games",
            value: {
              ...xh
            },
            ack: () => {
              this.ackedGames.set(xh, hh)
            }
          })
        }
        for (const xh of this.manifest.videoSegments) this.ackedVideo.get(xh.sequence) !== xh && bh.push({
          list: "videoSegments",
          value: xh,
          ack: hh => {
            this.ackedVideo.set(xh.sequence, xh), hh && this.options.onListed({
              list: "videoSegments",
              value: xh
            })
          }
        });
        const Bh = new Set;
        for (const xh of this.manifest.telemetrySegments) Bh.add(xh.sequence), this.ackedTelemetry.has(xh) || bh.push({
          list: "telemetrySegments",
          value: xh,
          ack: hh => {
            this.ackedTelemetry.add(xh), hh && this.options.onListed({
              list: "telemetrySegments",
              value: xh
            })
          }
        });
        for (const xh of this.pendingDom) bh.push({
          list: "domSegments",
          value: xh,
          ack: hh => {
            this.pendingDom.delete(xh), hh && this.options.onListed({
              list: "domSegments",
              value: xh
            })
          }
        });
        for (const xh of qh([], hh)) Bh.has(xh.sequence) || bh.push({
          list: "telemetrySegments",
          value: xh,
          ack: () => {}
        });
        return bh
      }
    }

    function qh(hh, bh) {
      const Bh = [...hh];
      for (const xh of bh) Bh.some((hh => hh.sequence === xh.sequence)) || Bh.push({
        sequence: xh.sequence,
        startMs: Math.round(xh.startMs),
        endMs: Math.round(xh.endMs)
      });
      return Bh
    }
    class zh {
      constructor(hh, bh, Bh, xh) {
        this.manifest = hh, this.uploader = bh, this.journal = Bh, this.leaving = xh
      }
      takes(hh) {
        return this.leaving() && hh <= Lh.c
      }
      send(hh, bh) {
        var Bh;
        const xh = this.uploader.takeSequence("dom"),
          {
            chunk: Vh
          } = hh.meta;
        null === (Bh = this.journal) || void 0 === Bh || Bh.domQueued(xh, hh.bytes, Vh, bh);
        const kh = this.manifest.requestBase(Math.max(Math.round((0, dh.b)()), Vh.endMs)),
          Oh = {
            ...kh,
            manifest: {
              ...kh.manifest,
              domSegments: [{
                sequence: xh,
                ...Vh
              }]
            },
            domChunks: [(0, ph.e)(new Uint8Array(hh.bytes))]
          };
        (0, ah.d)(gh(), Oh).then((bh => {
          var Bh;
          "uploaded" === bh ? null === (Bh = this.journal) || void 0 === Bh || Bh.domSettled(xh) : this.uploader.enqueue({
            ...hh,
            sequence: xh
          })
        }))
      }
    }
    var ch = Bh(6311),
      Dh = Bh(87),
      jh = Bh(93),
      eh = Bh(34),
      Gh = Bh(7740);
    const yh = {
      logStats: !1
    };

    function Ph(hh) {
      const bh = eh.e.getItem(hh);
      return "number" === typeof bh && Number.isFinite(bh) ? bh : null
    }

    function rh(hh, bh, Bh, xh) {
      const Vh = eh.e.getItem(hh);
      return Vh === bh ? [(0, Dh.getOperatingSystem)()] : Vh === Bh ? [] : xh
    }

    function Uh(hh) {
      const bh = eh.e.getItem("replayGrab");
      return "stream" === bh ? [(0, ch.d)()] : "videoFrame" === bh || "bitmap" === bh ? [] : hh
    }
    var Ah = Bh(39739),
      Mh = Bh(1493),
      Eh = Bh(43253),
      uh = Bh(43255);

    function hb(hh) {
      return `replayJoiner/${hh}`
    }
    class bb {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sh.e;
        this.baseUrl = hh, this.keepalive = bh
      }
      postPart(hh, bh) {
        const Bh = (0, Eh.i)(hh, bh),
          xh = Ah.p + (0, Ah.s)(Bh.size);
        return this.post(Ah.i, Bh, Bh.size, xh, hh.sequence)
      }
      finish(hh) {
        const bh = JSON.stringify(hh);
        return this.post(Ah.b, bh, (0, Sh.g)(bh), 2 * Ah.p, hh.sequence)
      }
      release(hh) {
        return !this.keepalive.isInFlight(hb(hh.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ah.o}`, JSON.stringify(hh))
      }
      async post(hh, bh, Bh, xh, Vh) {
        const kh = `${this.baseUrl}${hh}`,
          Oh = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: bh,
            signal: (0, Mh.z)(xh)
          },
          vh = Bh <= Sh.c ? await this.keepalive.fetch(kh, Oh, Bh, hb(Vh)) : await fetch(kh, Oh);
        if (!vh.ok) throw new uh.b(`Part joiner ${hh} failed with ${vh.status}`, vh.status);
        return await vh.json()
      }
    }

    function Bb(hh) {
      return {
        releaseUrl: `${hh.url}${Ah.o}`,
        token: hh.token,
        relay: {
          url: `${hh.url}${Ah.m}`,
          maxBytes: Ah.f
        }
      }
    }
    var xb = Bh(7757);

    function Vb(hh) {
      return {
        ...hh,
        videoSegments: [],
        telemetrySegments: [],
        games: hh.games.map((hh => ({
          ...hh
        })))
      }
    }
    class kb {
      constructor(hh, bh, Bh, xh) {
        var Vh;
        this.journal = hh, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: bh.recordingId,
          uploadToken: bh.uploadToken,
          expiresAtMs: bh.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Vb(Bh),
          endpoints: xh,
          lateUploadUntilMs: bh.expiresAtMs + Lh.e,
          ...void 0 === bh.partJoiner ? {} : {
            partJoiner: Bb(bh.partJoiner)
          }
        }, null === (Vh = navigator.locks) || void 0 === Vh || Vh.request((0, xb.u)(bh.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(hh) {
        this.record.manifest = Vb(hh), this.putRecording()
      }
      videoQueued(hh, bh) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, bh + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), hh, bh)
      }
      videoPartLanded(hh, bh, Bh) {
        this.landedVideo.set(hh, {
          segmentId: hh,
          ...bh
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: hh,
          ...bh
        }, Bh)
      }
      telemetryQueued(hh, bh, Bh, xh) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: hh,
          startMs: Bh,
          endMs: xh,
          bytes: bh
        })
      }
      videoUploaded(hh) {
        this.journal.removeVideoChunks(this.record.recordingId, hh)
      }
      videoSettled(hh) {
        this.landedVideo.delete(hh), this.journal.removeVideo(this.record.recordingId, hh)
      }
      telemetryLanded(hh, bh, Bh, xh) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: hh,
          startMs: Bh,
          endMs: xh,
          bytes: bh,
          landed: !0
        })
      }
      telemetrySettled(hh) {
        this.journal.removeTelemetry(this.record.recordingId, hh)
      }
      domQueued(hh, bh, Bh, xh) {
        var Vh;
        this.record.nextDomSequence = Math.max(null !== (Vh = this.record.nextDomSequence) && void 0 !== Vh ? Vh : 0, hh + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: hh,
          chunk: Bh,
          bytes: bh
        }, xh)
      }
      domTail(hh) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...hh
        })
      }
      domTailDropped(hh) {
        this.journal.removeDomTail(this.record.recordingId, hh)
      }
      domLanded(hh, bh) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: hh,
          chunk: bh,
          bytes: null
        })
      }
      domSettled(hh) {
        this.journal.removeDom(this.record.recordingId, hh)
      }
      timelineQueued(hh) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: hh.uuid,
          event: hh
        })
      }
      timelineSettled(hh) {
        this.journal.removeTimeline(this.record.recordingId, hh)
      }
      setMarker() {
        eh.e.setItem(xb.l, !0)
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
    class Ob {
      constructor(hh) {
        this.deps = hh, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(hh) {
        document.addEventListener("visibilitychange", (() => {
          const hh = document.hidden;
          this.deps.writeEvent(hh ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: hh
          }), hh ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: hh
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: hh
        }), window.addEventListener("pagehide", (hh => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), hh.persisted || this.deps.releaseJoined()
        }), {
          signal: hh
        })
      }
      flushTelemetryOnExit() {
        const hh = performance.now();
        hh - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = hh)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((hh => {
          let {
            sequence: bh,
            meta: Bh
          } = hh;
          return "telemetry" === Bh.type ? [{
            sequence: bh,
            startMs: Bh.startMs,
            endMs: Bh.endMs
          }] : []
        }))
      }
    }
    var vb = Bh(41990),
      Zb = Bh.n(vb);

    function Rb() {
      return Zb()('/*! For license information please see sessionReplayVideo.worker.4315f252.worker.js.LICENSE.txt */\n(()=>{var hh={15:()=>{}},bh={};function Bh(xh){var Vh=bh[xh];if(void 0!==Vh)return Vh.exports;var kh=bh[xh]={exports:{}};return hh[xh](kh,kh.exports,Bh),kh.exports}(()=>{var hh,bh=Object.getPrototypeOf?hh=>Object.getPrototypeOf(hh):hh=>hh.__proto__;Bh.t=function(xh,Vh){if(1&Vh&&(xh=this(xh)),8&Vh)return xh;if("object"===typeof xh&&xh){if(4&Vh&&xh.__esModule)return xh;if(16&Vh&&"function"===typeof xh.then)return xh}var kh=Object.create(null);Bh.r(kh);var Oh={};hh=hh||[null,bh({}),bh([]),bh(bh)];for(var vh=2&Vh&&xh;"object"==typeof vh&&!~hh.indexOf(vh);vh=bh(vh))Object.getOwnPropertyNames(vh).forEach((hh=>Oh[hh]=()=>xh[hh]));return Oh.default=()=>xh,Bh.d(kh,Oh),kh}})(),Bh.d=(hh,bh)=>{for(var xh in bh)Bh.o(bh,xh)&&!Bh.o(hh,xh)&&Object.defineProperty(hh,xh,{enumerable:!0,get:bh[xh]})},Bh.o=(hh,bh)=>Object.prototype.hasOwnProperty.call(hh,bh),Bh.r=hh=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(hh,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(hh,"__esModule",{value:!0})};let xh=Date.now()-performance.now();function Vh(){const hh=performance.now(),bh=Date.now();return Math.abs(bh-(hh+xh))>20&&(xh=bh-hh),hh+xh}class kh{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(hh){const bh=Vh()-hh;(bh<this.offsetMs||bh-this.offsetMs>1e3)&&(this.offsetMs=bh)}recordingMs(hh){return hh/1e3+this.offsetMs}}const Oh=[66,88,70,80];function vh(hh){return 8+hh}function Zh(hh){const bh=new Uint8Array(function(hh){return hh.reduce(((hh,bh)=>hh+vh(bh.bytes.byteLength)),9)}(hh)),Bh=new DataView(bh.buffer);bh.set(Oh,0),Bh.setUint8(4,1),Bh.setUint32(5,hh.length,!0);let xh=9,Vh=9+8*hh.length;for(const kh of hh)Bh.setUint32(xh,Math.max(0,Math.round(kh.offsetMs)),!0),Bh.setUint32(xh+4,kh.bytes.byteLength,!0),bh.set(new Uint8Array(kh.bytes),Vh),xh+=8,Vh+=kh.bytes.byteLength;return bh.buffer}const Rh=[...[.7,.6,.5,.42,.35].map((hh=>({width:640,quality:hh}))),{width:480,quality:.35},{width:360,quality:.35}],nh=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function oh(){return new Wh(Rh,28e3)}class Wh{constructor(hh,bh){this.steps=hh,this.targetBytes=bh,this.index=0}get step(){return this.steps[this.index]}record(hh){hh>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):hh<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Th{constructor(hh){this.post=hh,this.full=oh(),this.small=new Wh(nh,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(hh,bh){if(this.due(hh.timestamp))try{this.start(Hh(hh,hh.displayWidth,hh.displayHeight,this.full.step.width),null,bh)}catch(Bh){this.fail(Bh)}}offerEncoded(hh,bh,Bh,xh){if(this.due(Bh))try{this.start(hh,bh.slice(0),xh)}catch(Vh){this.fail(Vh)}}due(hh){return!(this.failed||this.encoding||hh-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=hh,!0)}start(hh,bh,Bh){const xh=Hh(hh,hh.width,hh.height,this.small.step.width);this.encoding=!0,this.encode(hh,bh,xh,Bh).finally((()=>{this.encoding=!1}))}async encode(hh,bh,Bh,xh){try{const[Vh,kh]=await Promise.all([null!==bh&&void 0!==bh?bh:this.encodeFull(hh),Bh.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(kh.size);const Oh=kh.size<=8192?await kh.arrayBuffer():null;this.post({type:"still",bytes:Vh,small:Oh,atMs:xh},null===Oh?[Vh]:[Vh,Oh])}catch(Vh){this.fail(Vh)}}async encodeFull(hh){const bh=await hh.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(bh.size),bh.arrayBuffer()}fail(hh){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",hh)}}function Hh(hh,bh,Bh,xh){const Vh=Math.min(xh,bh),kh=Math.max(1,Math.round(Bh*Vh/bh)),Oh=new OffscreenCanvas(Vh,kh),vh=Oh.getContext("2d");if(null===vh)throw new Error("no 2D context");return vh.drawImage(hh,0,0,Vh,kh),Oh}class th{constructor(hh,bh){this.plan=hh,this.post=bh,this.ladder=oh(),this.clock=new kh,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Th(bh)}handleFrame(hh,bh,Bh){if(this.clock.noteArrival(bh/1e3),this.stopped||this.encoding||this.hidden)return void hh.close();const xh=this.clock.recordingMs(bh),Vh=this.pack,kh=null===Vh||this.endsPack(Vh,xh)?this.ladder.step.width:Vh.maxWidth;let Oh;try{if(Oh=Hh(hh,hh.width,hh.height,kh),function(hh){const bh=Hh(hh,hh.width,hh.height,16),Bh=bh.getContext("2d");if(null===Bh)return!1;const{data:xh}=Bh.getImageData(0,0,bh.width,bh.height);for(let Vh=0;Vh<xh.length;Vh+=4)if(0!==xh[Vh]||0!==xh[Vh+1]||0!==xh[Vh+2])return!1;return!0}(Oh))return void(null!==Vh&&this.endsPack(Vh,xh)&&this.flush())}catch(vh){return void this.fail(vh)}finally{hh.close()}this.encoding=!0,this.encode(Oh,{atMs:xh,timestampUs:bh,maxWidth:kh,generation:this.generation},Bh).finally((()=>{this.encoding=!1}))}setHidden(hh){this.hidden=hh,hh&&this.flush()}flush(){this.generation++;const hh=this.pack;if(this.pack=null,null===hh||0===hh.frames.length)return;const bh=this.nextJournalId++,Bh=Zh(hh.frames);this.post({type:"videoSegmentOpened",journalId:bh}),this.post({type:"videoPart",journalId:bh,index:0,bytes:Bh,meta:{startMs:hh.startMs,endMs:hh.lastMs+hh.frameMs,width:hh.width,height:hh.height,codec:"jpeg"},completeUntilUs:hh.lastUs,completeUntilIndex:null},[Bh]),this.post({type:"videoSegmentClosed",journalId:bh,parts:1})}endsPack(hh,bh){return bh-hh.startMs>=this.plan.segmentDurationMs||hh.frames.length>=this.plan.maxFrames}async encode(hh,bh,Bh){try{const xh=await hh.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});bh.maxWidth===this.ladder.step.width&&this.ladder.record(xh.size);const Vh=await xh.arrayBuffer();if(this.stopped)return;null===Bh||this.hidden||bh.generation!==this.generation?null===Bh&&null!==this.pack&&this.endsPack(this.pack,bh.atMs)&&this.flush():this.add(Vh,bh,Bh,hh),this.still.offerEncoded(hh,Vh,bh.timestampUs,bh.atMs)}catch(xh){this.fail(xh)}}add(hh,bh,Bh,xh){var Vh;let{atMs:kh,timestampUs:Oh,maxWidth:Zh}=bh;const Rh=vh(hh.byteLength),nh=this.pack;if(null!==nh&&(nh.width!==xh.width||nh.height!==xh.height||this.endsPack(nh,kh)||nh.bytes+Rh>this.plan.maxBytes)&&this.flush(),9+Rh>this.plan.maxBytes)return;const oh=null!==(Vh=this.pack)&&void 0!==Vh?Vh:{startMs:kh,lastMs:kh,lastUs:Oh,frameMs:0,maxWidth:Zh,width:xh.width,height:xh.height,bytes:9,frames:[]};oh.frames.push({offsetMs:kh-oh.startMs,bytes:hh}),oh.bytes+=Rh,oh.lastMs=kh,oh.lastUs=Oh,oh.frameMs=1e3/Bh,this.pack=oh}fail(hh){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${hh instanceof Error?hh.message:String(hh)}`}))}}const fh="bloxdSessionReplayTails";const Xh=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Kh(hh){return new Promise(((bh,Bh)=>{hh.onsuccess=()=>{bh(hh.result)},hh.onerror=()=>{Bh(hh.error)}}))}function mh(hh){return new Promise(((bh,Bh)=>{hh.oncomplete=()=>{bh()},hh.onerror=()=>{Bh(hh.error)},hh.onabort=()=>{var bh;Bh(null!==(bh=hh.error)&&void 0!==bh?bh:new Error("IndexedDB transaction aborted"))}}))}function wh(hh){return IDBKeyRange.bound([hh],[hh,[]])}function lh(hh,bh){return IDBKeyRange.bound([hh,bh],[hh,bh,[]])}class Ch{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(hh){this.write(["recordings"],(bh=>{bh.objectStore("recordings").put(hh)}))}putVideoSequence(hh,bh,Bh){this.write(["recordings","videoSequences"],(xh=>{xh.objectStore("recordings").put(hh),xh.objectStore("videoSequences").put({recordingId:hh.recordingId,segmentId:bh,sequence:Bh})}))}appendVideo(hh,bh){this.write(["videoHeaders","videoChunks"],(Bh=>{Bh.objectStore("videoHeaders").put(hh);const xh=Bh.objectStore("videoChunks");for(const hh of bh)xh.put(hh)}))}putVideoProgress(hh,bh){this.write(["videoProgress","videoChunks"],(Bh=>{if(Bh.objectStore("videoProgress").put(hh),bh>0){const{recordingId:xh,segmentId:Vh}=hh;Bh.objectStore("videoChunks").delete(IDBKeyRange.bound([xh,Vh,0],[xh,Vh,bh],!1,!0))}}))}removeVideoChunks(hh,bh){this.write(["videoChunks"],(Bh=>{Bh.objectStore("videoChunks").delete(lh(hh,bh))}))}removeVideo(hh,bh){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Bh=>{Bh.objectStore("videoHeaders").delete([hh,bh]),Bh.objectStore("videoChunks").delete(lh(hh,bh)),Bh.objectStore("videoSequences").delete([hh,bh]),Bh.objectStore("videoProgress").delete([hh,bh])}))}putTelemetry(hh){this.write(["telemetry"],(bh=>{bh.objectStore("telemetry").put(hh)}))}removeTelemetry(hh,bh){this.write(["telemetry"],(Bh=>{Bh.objectStore("telemetry").delete([hh,bh])}))}putDom(hh){this.write(["dom"],(bh=>{bh.objectStore("dom").put(hh)}))}queueDom(hh,bh,Bh){this.write(["recordings","dom","domTail"],(xh=>{xh.objectStore("recordings").put(hh),xh.objectStore("dom").put(bh),xh.objectStore("domTail").delete(lh(bh.recordingId,Bh))}),(xh=>{console.warn(`Session replay couldn\'t journal page recording chunk ${bh.sequence}; a closing tab may lose it.`,xh),this.write(["recordings","domTail"],(xh=>{xh.objectStore("recordings").put(hh),xh.objectStore("domTail").delete(lh(bh.recordingId,Bh))}))}))}putDomTail(hh){this.tailRecordings.add(hh.recordingId),this.write(["domTail"],(bh=>{bh.objectStore("domTail").put(hh)}))}removeDomTail(hh,bh){this.write(["domTail"],(Bh=>{Bh.objectStore("domTail").delete(lh(hh,bh))}))}removeDom(hh,bh){this.write(["dom"],(Bh=>{Bh.objectStore("dom").delete([hh,bh])}))}putTimeline(hh){this.write(["timeline"],(bh=>{bh.objectStore("timeline").put(hh)}))}removeTimeline(hh,bh){0!==bh.length&&this.write(["timeline"],(Bh=>{const xh=Bh.objectStore("timeline");for(const Vh of bh)xh.delete([hh,Vh])}))}async listRecordings(){const hh=await this.open();return await Kh(hh.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(hh){const bh=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Bh=wh(hh.recordingId),xh=hh=>Kh(bh.objectStore(hh).getAll(Bh)),[Vh,kh,Oh,vh,Zh,Rh,nh,oh]=await Promise.all([xh("videoHeaders"),xh("videoChunks"),xh("videoSequences"),xh("videoProgress"),xh("telemetry"),xh("dom"),xh("domTail"),xh("timeline")]);return{recording:hh,telemetry:Zh,dom:Rh,domTails:nh,timeline:oh,video:Vh.map((hh=>{var bh,Bh,xh;return{header:hh,sequence:null!==(bh=null===(Bh=Oh.find((bh=>bh.segmentId===hh.segmentId)))||void 0===Bh?void 0:Bh.sequence)&&void 0!==bh?bh:null,progress:null!==(xh=vh.find((bh=>bh.segmentId===hh.segmentId)))&&void 0!==xh?xh:null,chunks:kh.filter((bh=>bh.segmentId===hh.segmentId))}}))}}async deleteRecording(hh){const bh=(await this.open()).transaction([...Xh],"readwrite");bh.objectStore("recordings").delete(hh);for(const Bh of Xh.slice(1))bh.objectStore(Bh).delete(wh(hh));await mh(bh)}async forgetSent(hh,bh){const Bh=(await this.open()).transaction([...Xh],"readwrite"),{recordingId:xh}=hh;Bh.objectStore("recordings").put(hh);for(const Vh of bh.videoSegmentIds)Bh.objectStore("videoHeaders").delete([xh,Vh]),Bh.objectStore("videoChunks").delete(lh(xh,Vh)),Bh.objectStore("videoSequences").delete([xh,Vh]),Bh.objectStore("videoProgress").delete([xh,Vh]);for(const Vh of bh.telemetrySequences)Bh.objectStore("telemetry").delete([xh,Vh]);for(const Vh of bh.domSequences)Bh.objectStore("dom").delete([xh,Vh]);for(const Vh of bh.domTailChunks)Bh.objectStore("domTail").delete(lh(xh,Vh));for(const Vh of bh.timelineUuids)Bh.objectStore("timeline").delete([xh,Vh]);await mh(Bh)}write(hh,bh){let Bh=arguments.length>2&&void 0!==arguments[2]?arguments[2]:hh=>{this.fail(hh)};if(this.failed)return;const xh=xh=>{try{var Vh;const kh=xh.transaction(hh,"readwrite");bh(kh),null===(Vh=kh.commit)||void 0===Vh||Vh.call(kh),mh(kh).catch(Bh)}catch(kh){Bh(kh)}};null===this.db?this.open().then(xh,(hh=>{this.fail(hh)})):xh(this.db)}fail(hh){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",hh),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const hh=hh=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",hh)};try{const bh=this.db.transaction(["domTail"],"readwrite");for(const hh of this.tailRecordings)bh.objectStore("domTail").delete(wh(hh));mh(bh).catch(hh)}catch(bh){hh(bh)}}open(){return this.opening??=new Promise(((hh,bh)=>{const Bh=indexedDB.open(fh,5);Bh.onupgradeneeded=hh=>{const bh=Bh.result;hh.oldVersion<1&&(bh.createObjectStore("recordings",{keyPath:"recordingId"}),bh.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),bh.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),bh.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),bh.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),hh.oldVersion<2&&bh.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),hh.oldVersion<3&&bh.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),hh.oldVersion<4&&bh.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),bh.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let xh=!1;Bh.onblocked=()=>{xh=!0,bh(new Error("An older tab holds the upload journal at an earlier version"))},Bh.onsuccess=()=>{xh?Bh.result.close():(this.db=Bh.result,this.db.onversionchange=()=>{var hh;this.dropTails(),null===(hh=this.db)||void 0===hh||hh.close(),this.db=null,this.opening=null},hh(Bh.result))},Bh.onerror=()=>{bh(Bh.error)}})),this.opening}}const ih=.56,Yh=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:ih},{fpsScale:.5,areaScale:ih},{fpsScale:1/3,areaScale:ih},{fpsScale:1/6,areaScale:ih},{fpsScale:0,areaScale:ih}];function Qh(hh,bh){const{maxFps:Bh,maxMacroblocks:xh}=hh;return{maxFps:Math.max(Math.min(2,Bh),Math.round(Bh*bh.fpsScale)),maxMacroblocks:Math.max(Math.min(510,xh),Math.floor(xh*bh.areaScale))}}class Lh{constructor(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Yh.length-1;this.lowestLevel=hh,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Yh[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(hh){this.firstSampleMs??=hh.nowMs;const bh=null!==hh.pingMs&&hh.pingMs>300,Bh=hh.nowMs-this.firstSampleMs>=3e4;Bh&&(null!==hh.gameFps&&hh.gameFps<24||bh)?this.gameStrugglingSinceMs??=hh.nowMs:this.gameStrugglingSinceMs=null,Bh&&hh.encoderBackpressureDrops>0?this.backpressureSinceMs??=hh.nowMs:this.backpressureSinceMs=null;const xh=null!==this.backpressureSinceMs&&hh.nowMs-this.backpressureSinceMs>=3e3,Vh=xh||null!==this.gameStrugglingSinceMs&&hh.nowMs-this.gameStrugglingSinceMs>=1e4,kh=this.steppedDownForGameFps?45:24,Oh=0===hh.encoderBackpressureDrops&&!bh&&(null===hh.gameFps||hh.gameFps>=kh);return Vh?(this.healthySinceMs=null,this.level<this.lowestLevel&&hh.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=hh.nowMs,this.lastChangeReason=xh?"encoderBackpressure":bh?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Oh&&0!==this.level?(this.healthySinceMs??=hh.nowMs,hh.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=hh.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ph(hh,bh){return hh.width===bh.width&&hh.height===bh.height}function dh(hh){return Math.max(2,2*Math.floor(hh/2))}function Ih(hh){return Math.ceil(hh.width/16)*Math.ceil(hh.height/16)}function Jh(hh,bh,Bh){const xh=hh.bitrate*Ih(bh)/hh.maxMacroblocks;return Bh*Math.min(hh.bitrate,Math.max(hh.minBitrate,xh/Bh))}class Sh{constructor(hh){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/hh}setMaxFps(hh){const bh=1e3/hh;this.nextDueMs+=bh-this.intervalMs,this.intervalMs=bh}shouldKeep(hh){return!(hh<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=hh-this.nextDueMs>this.intervalMs?hh+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const ah=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Nh=["variable","constant"],gh=["realtime","quality"],Fh=["quality","realtime"];class sh{constructor(){this.canvas=null,this.context=null}scale(hh,bh){if(hh.displayWidth===bh.width&&hh.displayHeight===bh.height)return hh;return this.contextFor(bh).drawImage(hh,0,0,bh.width,bh.height),new VideoFrame(this.canvas,{timestamp:hh.timestamp,alpha:"discard"})}contextFor(hh){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(hh.width,hh.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===hh.width&&this.canvas.height===hh.height||(this.canvas.width=hh.width,this.canvas.height=hh.height),this.context}}function qh(hh){if(!hh)throw new Error("Assertion failed.")}const zh=Math.PI/180,ch=(Math.PI,[1,0,0,0,1,0,0,0,1]),Dh=hh=>{const bh=hh*zh,Bh=Math.round(Math.cos(bh)),xh=Math.round(Math.sin(bh));return[Bh,xh,0,-xh,Bh,0,0,0,1]},jh=(hh,bh)=>[1,0,0,0,1,0,hh,bh,1],eh=(hh,bh)=>{const Bh=new Array(9);for(let xh=0;xh<3;xh++)for(let Vh=0;Vh<3;Vh++)Bh[3*xh+Vh]=hh[3*xh]*bh[Vh]+hh[3*xh+1]*bh[3+Vh]+hh[3*xh+2]*bh[6+Vh];return Bh},Gh=hh=>hh&&hh[hh.length-1],yh=hh=>hh>=0&&hh<2**32,Ph=hh=>{let bh=0;for(;0===hh.readBits(1)&&bh<32;)bh++;if(bh>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<bh)-1+hh.readBits(bh)},rh=hh=>{const bh=Ph(hh);return 0===(1&bh)?-(bh>>1):bh+1>>1},Uh=hh=>hh.constructor===Uint8Array?hh:ArrayBuffer.isView(hh)?new Uint8Array(hh.buffer,hh.byteOffset,hh.byteLength):new Uint8Array(hh),Ah=hh=>hh.constructor===DataView?hh:ArrayBuffer.isView(hh)?new DataView(hh.buffer,hh.byteOffset,hh.byteLength):new DataView(hh),Mh="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const bh=new Uint8Array(3*hh.length);let Bh=0;for(let xh=0;xh<hh.length;xh++){let Vh=hh.charCodeAt(xh);if(Vh<128)bh[Bh++]=Vh;else if(Vh<2048)bh[Bh++]=192|Vh>>6,bh[Bh++]=128|63&Vh;else if(Vh<55296||Vh>57343)bh[Bh++]=224|Vh>>12,bh[Bh++]=128|Vh>>6&63,bh[Bh++]=128|63&Vh;else{const kh=xh+1<hh.length?hh.charCodeAt(xh+1):0;Vh<56320&&kh>=56320&&kh<=57343?(Vh=65536+(Vh-55296<<10)+(kh-56320),xh++,bh[Bh++]=240|Vh>>18,bh[Bh++]=128|Vh>>12&63,bh[Bh++]=128|Vh>>6&63,bh[Bh++]=128|63&Vh):(bh[Bh++]=239,bh[Bh++]=191,bh[Bh++]=189)}}return bh.slice(0,Bh)}},Eh=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Mh),uh={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},hb={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},bb={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Bb=hh=>!hh||null==hh.primaries&&null==hh.transfer&&null==hh.matrix&&null==hh.fullRange,xb=hh=>hh instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&hh instanceof SharedArrayBuffer||ArrayBuffer.isView(hh);class Vb{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let hh;const bh=new Promise((bh=>{let Bh=!1;hh=()=>{Bh||(bh(),this.pending--,Bh=!0)}})),Bh=this.currentPromise;return this.currentPromise=bh,this.pending++,await Bh,hh}}const kb=()=>{let hh,bh;return{promise:new Promise(((Bh,xh)=>{hh=Bh,bh=xh})),resolve:hh,reject:bh}},Ob=hh=>{throw new Error(`Unexpected value: ${hh}`)},vb=(hh,bh,Bh,xh)=>{Bh>>>=0,Bh&=16777215,xh?(hh.setUint8(bh,255&Bh),hh.setUint8(bh+1,Bh>>>8&255),hh.setUint8(bh+2,Bh>>>16&255)):(hh.setUint8(bh,Bh>>>16&255),hh.setUint8(bh+1,Bh>>>8&255),hh.setUint8(bh+2,255&Bh))},Zb="und",Rb=hh=>{let bh=0;for(;0!==hh;)hh&=hh-1,bh++;return bh},nb=/^[a-z]{3}$/,ob=1e6*(1+Number.EPSILON);const Wb=(async()=>{})().constructor,Tb=hh=>hh instanceof Wb||hh instanceof Promise||"function"===typeof hh?.then,Hb=function*(hh){for(const bh in hh){const Bh=hh[bh];void 0!==Bh&&(yield{key:bh,value:Bh})}},tb=hh=>"number"===typeof hh&&!Number.isNaN(hh),fb=hh=>{qh(Number.isInteger(hh.num)),qh(Number.isInteger(hh.den)),qh(0!==hh.den);let bh=Math.abs(hh.num),Bh=Math.abs(hh.den);for(;0!==Bh;){const hh=bh%Bh;bh=Bh,Bh=hh}const xh=bh||1;return{num:hh.num/xh,den:hh.den/xh}};new Map,new Map;const Xb=hh=>Array.isArray(hh)?hh:[hh];class Kb{constructor(){this._listeners=new Map}on(hh,bh,Bh){this._listeners.has(hh)||this._listeners.set(hh,new Set);const xh={fn:bh,once:Bh?.once??!1};return this._listeners.get(hh).add(xh),()=>{this._listeners.get(hh)?.delete(xh)}}_emit(){for(var hh=arguments.length,bh=new Array(hh),Bh=0;Bh<hh;Bh++)bh[Bh]=arguments[Bh];const[xh,Vh]=bh,kh=this._listeners.get(xh);if(kh)for(const vh of kh){try{vh.fn(Vh)}catch(Oh){console.error(Oh)}vh.once&&kh.delete(vh)}}}const mb=hh=>null!==hh&&"object"===typeof hh&&Object.getPrototypeOf(hh)===Object.prototype&&Object.values(hh).every((hh=>"string"===typeof hh));class wb{constructor(hh,bh){if(this.data=hh,this.mimeType=bh,!(hh instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof bh)throw new TypeError("mimeType must be a string.")}}class lb{constructor(hh,bh,Bh,xh){if(this.data=hh,this.mimeType=bh,this.name=Bh,this.description=xh,!(hh instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==bh&&"string"!==typeof bh)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Bh&&"string"!==typeof Bh)throw new TypeError("name, when provided, must be a string.");if(void 0!==xh&&"string"!==typeof xh)throw new TypeError("description, when provided, must be a string.")}}class Cb{constructor(hh){this.bytes=hh,this.pos=0}seekToByte(hh){this.pos=8*hh}readBit(){const hh=Math.floor(this.pos/8),bh=this.bytes[hh]??0,Bh=7-(7&this.pos),xh=(bh&1<<Bh)>>Bh;return this.pos++,xh}readBits(hh){if(1===hh)return this.readBit();let bh=0;for(let Bh=0;Bh<hh;Bh++)bh<<=1,bh|=this.readBit();return bh}writeBits(hh,bh){const Bh=this.pos+hh;for(let xh=this.pos;xh<Bh;xh++){const hh=Math.floor(xh/8);let Vh=this.bytes[hh];const kh=7-(7&xh);Vh&=~(1<<kh),Vh|=(bh&1<<Bh-xh-1)>>Bh-xh-1<<kh,this.bytes[hh]=Vh}this.pos=Bh}copyBits(hh,bh){let Bh=0;for(;Bh<hh-7;Bh+=8)this.writeBits(8,bh.readBits(8));const xh=hh-Bh;xh>0&&this.writeBits(xh,bh.readBits(xh))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const hh=this.pos/8,bh=this.bytes[hh]??0;return this.pos+=8,bh}skipBits(hh){this.pos+=hh}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const hh=new Cb(this.bytes);return hh.pos=this.pos,hh}}const ib=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Yb=[-1,1,2,3,4,5,6,8],Qb=hh=>{const bh=5===hh.objectType||29===hh.objectType,Bh=29===hh.objectType,xh=bh?hh.outputSampleRate/2:hh.outputSampleRate,Vh=Bh?1:hh.outputNumberOfChannels,kh=Yb.indexOf(Vh);if(-1===kh)throw new TypeError(`Unsupported number of channels: ${hh.outputNumberOfChannels}`);let Oh=16;hh.objectType>=32&&(Oh+=6),15===db(xh)&&(Oh+=24),bh&&(Oh+=9,15===db(hh.outputSampleRate)&&(Oh+=24));const vh=Math.ceil(Oh/8),Zh=new Uint8Array(vh),Rh=new Cb(Zh);return Lb(Rh,hh.objectType),pb(Rh,xh),Rh.writeBits(4,kh),bh&&(pb(Rh,hh.outputSampleRate),Lb(Rh,2)),Rh.writeBits(3,0),Zh},Lb=(hh,bh)=>{bh<32?hh.writeBits(5,bh):(hh.writeBits(5,31),hh.writeBits(6,bh-32))},pb=(hh,bh)=>{const Bh=db(bh);hh.writeBits(4,Bh),15===Bh&&hh.writeBits(24,bh)},db=hh=>{const bh=ib.indexOf(hh);return-1===bh?15:bh};var Ib;!function(hh){hh[hh.Silent=0]="Silent",hh[hh.Errors=1]="Errors",hh[hh.Warnings=2]="Warnings",hh[hh.Info=3]="Info"}(Ib||(Ib={}));class Jb{constructor(){}static get level(){return Jb._level}static set level(hh){if(hh!==Ib.Silent&&hh!==Ib.Errors&&hh!==Ib.Warnings&&hh!==Ib.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Jb._level=hh}static get _emitter(){return Jb._emitterInstance??=new Kb}static on(hh,bh,Bh){return Jb._emitter.on(hh,bh,Bh)}static _error(){for(var hh=arguments.length,bh=new Array(hh),Bh=0;Bh<hh;Bh++)bh[Bh]=arguments[Bh];Jb._emitter._emit("error",bh),Jb._level>=Ib.Errors&&console.error(...bh)}static _warn(){for(var hh=arguments.length,bh=new Array(hh),Bh=0;Bh<hh;Bh++)bh[Bh]=arguments[Bh];Jb._emitter._emit("warn",bh),Jb._level>=Ib.Warnings&&console.warn(...bh)}static _info(){for(var hh=arguments.length,bh=new Array(hh),Bh=0;Bh<hh;Bh++)bh[Bh]=arguments[Bh];Jb._emitter._emit("info",bh),Jb._level>=Ib.Info&&console.info(...bh)}}Jb._level=Ib.Info,Jb._emitterInstance=null;const Sb=[48e3,44100,32e3],ab=[24e3,22050,16e3],Nb="Mediabunny v1.61.3";var gb,Fb;!function(hh){hh[hh.NON_IDR_SLICE=1]="NON_IDR_SLICE",hh[hh.SLICE_DPA=2]="SLICE_DPA",hh[hh.SLICE_DPB=3]="SLICE_DPB",hh[hh.SLICE_DPC=4]="SLICE_DPC",hh[hh.IDR=5]="IDR",hh[hh.SEI=6]="SEI",hh[hh.SPS=7]="SPS",hh[hh.PPS=8]="PPS",hh[hh.AUD=9]="AUD",hh[hh.SPS_EXT=13]="SPS_EXT"}(gb||(gb={})),function(hh){hh[hh.RASL_N=8]="RASL_N",hh[hh.RASL_R=9]="RASL_R",hh[hh.BLA_W_LP=16]="BLA_W_LP",hh[hh.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",hh[hh.VPS_NUT=32]="VPS_NUT",hh[hh.SPS_NUT=33]="SPS_NUT",hh[hh.PPS_NUT=34]="PPS_NUT",hh[hh.AUD_NUT=35]="AUD_NUT",hh[hh.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",hh[hh.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Fb||(Fb={}));const sb=function*(hh){let bh=0,Bh=-1;for(;bh<hh.length-2;){const xh=hh.indexOf(0,bh);if(-1===xh||xh>=hh.length-2)break;bh=xh;let Vh=0;bh+3<hh.length&&0===hh[bh+1]&&0===hh[bh+2]&&1===hh[bh+3]?Vh=4:0===hh[bh+1]&&1===hh[bh+2]&&(Vh=3),0!==Vh?(-1!==Bh&&bh>Bh&&(yield{offset:Bh,length:bh-Bh}),Bh=bh+Vh,bh=Bh):bh++}-1!==Bh&&Bh<hh.length&&(yield{offset:Bh,length:hh.length-Bh})},qb=hh=>31&hh,zb=hh=>{const bh=[],Bh=hh.length;for(let xh=0;xh<Bh;xh++)xh+2<Bh&&0===hh[xh]&&0===hh[xh+1]&&3===hh[xh+2]?(bh.push(0,0),xh+=2):bh.push(hh[xh]);return new Uint8Array(bh)},cb=(new Uint8Array([0,0,0,1]),(hh,bh)=>{const Bh=hh.reduce(((hh,Bh)=>hh+bh+Bh.byteLength),0),xh=new Uint8Array(Bh);let Vh=0;for(const kh of hh){const hh=new DataView(xh.buffer,xh.byteOffset,xh.byteLength);switch(bh){case 1:hh.setUint8(Vh,kh.byteLength);break;case 2:hh.setUint16(Vh,kh.byteLength,!1);break;case 3:vb(hh,Vh,kh.byteLength,!1);break;case 4:hh.setUint32(Vh,kh.byteLength,!1)}Vh+=bh,xh.set(kh,Vh),Vh+=kh.byteLength}return xh}),Db=hh=>{try{const bh=[],Bh=[],xh=[];for(const vh of sb(hh)){const Vh=hh.subarray(vh.offset,vh.offset+vh.length),kh=qb(Vh[0]);kh===gb.SPS?bh.push(Vh):kh===gb.PPS?Bh.push(Vh):kh===gb.SPS_EXT&&xh.push(Vh)}if(0===bh.length)return null;if(0===Bh.length)return null;const Vh=bh[0],kh=eb(Vh);qh(null!==kh);const Oh=100===kh.profileIdc||110===kh.profileIdc||122===kh.profileIdc||144===kh.profileIdc;return{configurationVersion:1,avcProfileIndication:kh.profileIdc,profileCompatibility:kh.constraintFlags,avcLevelIndication:kh.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:bh,pictureParameterSets:Bh,chromaFormat:Oh?kh.chromaFormatIdc:null,bitDepthLumaMinus8:Oh?kh.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Oh?kh.bitDepthChromaMinus8:null,sequenceParameterSetExt:Oh?xh:null}}catch(bh){return Jb._error("Error building AVC Decoder Configuration Record:",bh),null}},jb={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},eb=hh=>{try{const bh=zb(hh),Bh=new Cb(bh);Bh.skipBits(1),Bh.skipBits(2);if(7!==Bh.readBits(5))return null;const xh=Bh.readAlignedByte(),Vh=Bh.readAlignedByte(),kh=Bh.readAlignedByte();Ph(Bh);let Oh=1,vh=0,Zh=0,Rh=0;if(100===xh||110===xh||122===xh||244===xh||44===xh||83===xh||86===xh||118===xh||128===xh){Oh=Ph(Bh),3===Oh&&(Rh=Bh.readBits(1)),vh=Ph(Bh),Zh=Ph(Bh),Bh.skipBits(1);if(Bh.readBits(1))for(let hh=0;hh<(3!==Oh?8:12);hh++){if(Bh.readBits(1)){const bh=hh<6?16:64;let xh=8,Vh=8;for(let hh=0;hh<bh;hh++){if(0!==Vh){Vh=(xh+rh(Bh)+256)%256}xh=0===Vh?xh:Vh}}}}Ph(Bh);const nh=Ph(Bh);if(0===nh)Ph(Bh);else if(1===nh){Bh.skipBits(1),rh(Bh),rh(Bh);const hh=Ph(Bh);for(let bh=0;bh<hh;bh++)rh(Bh)}Ph(Bh),Bh.skipBits(1);const oh=Ph(Bh),Wh=Ph(Bh),Th=16*(oh+1),Hh=16*(Wh+1);let th=Th,fh=Hh;const Xh=Bh.readBits(1);Xh||Bh.skipBits(1),Bh.skipBits(1);if(Bh.readBits(1)){const hh=Ph(Bh),bh=Ph(Bh),xh=Ph(Bh),Vh=Ph(Bh);let kh,vh;if(0===(0===Rh?Oh:0))kh=1,vh=2-Xh;else{kh=3===Oh?1:2,vh=(1===Oh?2:1)*(2-Xh)}th-=kh*(hh+bh),fh-=vh*(xh+Vh)}let Kh=2,mh=2,wh=2,lh=0,Ch={num:1,den:1},ih=null,Yh=null,Qh=null,Lh=null;const ph=Bh.pos;if(Bh.readBits(1)){if(Bh.readBits(1)){const hh=Bh.readBits(8);if(255===hh)Ch={num:Bh.readBits(16),den:Bh.readBits(16)};else{const bh=jb[hh];bh&&(Ch=bh)}}Bh.readBits(1)&&Bh.skipBits(1);if(Bh.readBits(1)){Bh.skipBits(3),lh=Bh.readBits(1);Bh.readBits(1)&&(Kh=Bh.readBits(8),mh=Bh.readBits(8),wh=Bh.readBits(8))}Bh.readBits(1)&&(Ph(Bh),Ph(Bh));Bh.readBits(1)&&(Bh.skipBits(32),Bh.skipBits(32),Bh.skipBits(1));const hh=Bh.readBits(1);hh&&Gb(Bh);const bh=Bh.readBits(1);bh&&Gb(Bh),(hh||bh)&&Bh.skipBits(1),Bh.skipBits(1),Qh=Bh.pos,Lh=Bh.readBits(1),Lh&&(Bh.skipBits(1),Ph(Bh),Ph(Bh),Ph(Bh),Ph(Bh),ih=Ph(Bh),Yh=Ph(Bh))}if(null===ih){qh(null===Yh);if(44!==xh&&86!==xh&&100!==xh&&110!==xh&&122!==xh&&244!==xh||!(16&Vh)){const hh=oh+1,bh=(2-Xh)*(Wh+1),Bh=CB.find((hh=>hh.level>=kh))??Gh(CB),xh=Math.min(Math.floor(Bh.maxDpbMbs/(hh*bh)),16);ih=xh,Yh=xh}else ih=0,Yh=0}return qh(null!==Yh),{emulationUnpreventedBytes:bh,profileIdc:xh,constraintFlags:Vh,levelIdc:kh,frameMbsOnlyFlag:Xh,chromaFormatIdc:Oh,bitDepthLumaMinus8:vh,bitDepthChromaMinus8:Zh,codedWidth:Th,codedHeight:Hh,displayWidth:th,displayHeight:fh,pixelAspectRatio:Ch,colourPrimaries:Kh,matrixCoefficients:wh,transferCharacteristics:mh,fullRangeFlag:lh,numReorderFrames:ih,maxDecFrameBuffering:Yh,vuiParametersFlagBitOffset:ph,bitstreamRestrictionFlagBitOffset:Qh,bitstreamRestrictionFlag:Lh}}catch(bh){return Jb._error("Error parsing AVC SPS:",bh),null}},Gb=hh=>{const bh=Ph(hh);hh.skipBits(4),hh.skipBits(4);for(let Bh=0;Bh<=bh;Bh++)Ph(hh),Ph(hh),hh.skipBits(1);hh.skipBits(5),hh.skipBits(5),hh.skipBits(5),hh.skipBits(5)},yb=hh=>hh>>1&63,Pb=hh=>{try{const bh=[],Bh=[],xh=[],Vh=[];for(const Zh of sb(hh)){const kh=hh.subarray(Zh.offset,Zh.offset+Zh.length),Oh=yb(kh[0]);Oh===Fb.VPS_NUT?bh.push(kh):Oh===Fb.SPS_NUT?Bh.push(kh):Oh===Fb.PPS_NUT?xh.push(kh):Oh!==Fb.PREFIX_SEI_NUT&&Oh!==Fb.SUFFIX_SEI_NUT||Vh.push(kh)}if(0===Bh.length||0===xh.length)return null;const kh=(hh=>{try{const bh=new Cb(zb(hh));bh.skipBits(16),bh.readBits(4);const Bh=bh.readBits(3),xh=bh.readBits(1),{general_profile_space:Vh,general_tier_flag:kh,general_profile_idc:Oh,general_profile_compatibility_flags:vh,general_constraint_indicator_flags:Zh,general_level_idc:Rh}=rb(bh,Bh);Ph(bh);const nh=Ph(bh);let oh=0;3===nh&&(oh=bh.readBits(1));const Wh=Ph(bh),Th=Ph(bh);let Hh=Wh,th=Th;if(bh.readBits(1)){const hh=Ph(bh),Bh=Ph(bh),xh=Ph(bh),Vh=Ph(bh);let kh=1,Oh=1;const vh=0===oh?nh:0;1===vh?(kh=2,Oh=2):2===vh&&(kh=2,Oh=1),Hh-=(hh+Bh)*kh,th-=(xh+Vh)*Oh}const fh=Ph(bh),Xh=Ph(bh);Ph(bh);const Kh=bh.readBits(1);let mh=0;for(let hh=Kh?0:Bh;hh<=Bh;hh++)Ph(bh),mh=Ph(bh),Ph(bh);Ph(bh),Ph(bh),Ph(bh),Ph(bh),Ph(bh),Ph(bh),bh.readBits(1)&&bh.readBits(1)&&Ub(bh),bh.skipBits(1),bh.skipBits(1),bh.readBits(1)&&(bh.skipBits(4),bh.skipBits(4),Ph(bh),Ph(bh),bh.skipBits(1));const wh=Ph(bh);if(Ab(bh,wh),bh.readBits(1)){const hh=Ph(bh);for(let Bh=0;Bh<hh;Bh++)Ph(bh),bh.skipBits(1)}bh.skipBits(1),bh.skipBits(1);let lh=2,Ch=2,ih=2,Yh=0,Qh=0,Lh={num:1,den:1};if(bh.readBits(1)){const hh=Eb(bh,Bh);Lh=hh.pixelAspectRatio,lh=hh.colourPrimaries,Ch=hh.transferCharacteristics,ih=hh.matrixCoefficients,Yh=hh.fullRangeFlag,Qh=hh.minSpatialSegmentationIdc}return{displayWidth:Hh,displayHeight:th,pixelAspectRatio:Lh,colourPrimaries:lh,transferCharacteristics:Ch,matrixCoefficients:ih,fullRangeFlag:Yh,maxDecFrameBuffering:mh+1,spsMaxSubLayersMinus1:Bh,spsTemporalIdNestingFlag:xh,generalProfileSpace:Vh,generalTierFlag:kh,generalProfileIdc:Oh,generalProfileCompatibilityFlags:vh,generalConstraintIndicatorFlags:Zh,generalLevelIdc:Rh,chromaFormatIdc:nh,bitDepthLumaMinus8:fh,bitDepthChromaMinus8:Xh,minSpatialSegmentationIdc:Qh}}catch(bh){return Jb._error("Error parsing HEVC SPS:",bh),null}})(Bh[0]);if(!kh)return null;let Oh=0;if(xh.length>0){const hh=xh[0],bh=new Cb(zb(hh));bh.skipBits(16),Ph(bh),Ph(bh),bh.skipBits(1),bh.skipBits(1),bh.skipBits(3),bh.skipBits(1),bh.skipBits(1),Ph(bh),Ph(bh),rh(bh),bh.skipBits(1),bh.skipBits(1),bh.readBits(1)&&Ph(bh),rh(bh),rh(bh),bh.skipBits(1),bh.skipBits(1),bh.skipBits(1),bh.skipBits(1);const Bh=bh.readBits(1),Vh=bh.readBits(1);Oh=Bh||Vh?Bh&&!Vh?2:!Bh&&Vh?3:0:0}const vh=[...bh.length?[{arrayCompleteness:1,nalUnitType:Fb.VPS_NUT,nalUnits:bh}]:[],...Bh.length?[{arrayCompleteness:1,nalUnitType:Fb.SPS_NUT,nalUnits:Bh}]:[],...xh.length?[{arrayCompleteness:1,nalUnitType:Fb.PPS_NUT,nalUnits:xh}]:[],...Vh.length?[{arrayCompleteness:1,nalUnitType:yb(Vh[0][0]),nalUnits:Vh}]:[]];return{configurationVersion:1,generalProfileSpace:kh.generalProfileSpace,generalTierFlag:kh.generalTierFlag,generalProfileIdc:kh.generalProfileIdc,generalProfileCompatibilityFlags:kh.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:kh.generalConstraintIndicatorFlags,generalLevelIdc:kh.generalLevelIdc,minSpatialSegmentationIdc:kh.minSpatialSegmentationIdc,parallelismType:Oh,chromaFormatIdc:kh.chromaFormatIdc,bitDepthLumaMinus8:kh.bitDepthLumaMinus8,bitDepthChromaMinus8:kh.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:kh.spsMaxSubLayersMinus1+1,temporalIdNested:kh.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:vh}}catch(bh){return Jb._error("Error building HEVC Decoder Configuration Record:",bh),null}},rb=(hh,bh)=>{const Bh=hh.readBits(2),xh=hh.readBits(1),Vh=hh.readBits(5);let kh=0;for(let nh=0;nh<32;nh++)kh=kh<<1|hh.readBits(1);const Oh=new Uint8Array(6);for(let nh=0;nh<6;nh++)Oh[nh]=hh.readBits(8);const vh=hh.readBits(8),Zh=[],Rh=[];for(let nh=0;nh<bh;nh++)Zh.push(hh.readBits(1)),Rh.push(hh.readBits(1));if(bh>0)for(let nh=bh;nh<8;nh++)hh.skipBits(2);for(let nh=0;nh<bh;nh++)Zh[nh]&&hh.skipBits(88),Rh[nh]&&hh.skipBits(8);return{general_profile_space:Bh,general_tier_flag:xh,general_profile_idc:Vh,general_profile_compatibility_flags:kh,general_constraint_indicator_flags:Oh,general_level_idc:vh}},Ub=hh=>{for(let bh=0;bh<4;bh++)for(let Bh=0;Bh<(3===bh?2:6);Bh++){if(hh.readBits(1)){const Bh=Math.min(64,1<<4+(bh<<1));bh>1&&rh(hh);for(let bh=0;bh<Bh;bh++)rh(hh)}else Ph(hh)}},Ab=(hh,bh)=>{const Bh=[];for(let xh=0;xh<bh;xh++)Bh[xh]=Mb(hh,xh,bh,Bh)},Mb=(hh,bh,Bh,xh)=>{let Vh=0,kh=0,Oh=0;if(0!==bh&&(kh=hh.readBits(1)),kh){if(bh===Bh){Oh=bh-(Ph(hh)+1)}else Oh=bh-1;hh.readBits(1),Ph(hh);const kh=xh[Oh]??0;for(let bh=0;bh<=kh;bh++){hh.readBits(1)||hh.readBits(1)}Vh=xh[Oh]}else{const bh=Ph(hh),Bh=Ph(hh);for(let xh=0;xh<bh;xh++)Ph(hh),hh.readBits(1);for(let xh=0;xh<Bh;xh++)Ph(hh),hh.readBits(1);Vh=bh+Bh}return Vh},Eb=(hh,bh)=>{let Bh=2,xh=2,Vh=2,kh=0,Oh=0,vh={num:1,den:1};if(hh.readBits(1)){const bh=hh.readBits(8);if(255===bh)vh={num:hh.readBits(16),den:hh.readBits(16)};else{const hh=jb[bh];hh&&(vh=hh)}}return hh.readBits(1)&&hh.readBits(1),hh.readBits(1)&&(hh.readBits(3),kh=hh.readBits(1),hh.readBits(1)&&(Bh=hh.readBits(8),xh=hh.readBits(8),Vh=hh.readBits(8))),hh.readBits(1)&&(Ph(hh),Ph(hh)),hh.readBits(1),hh.readBits(1),hh.readBits(1),hh.readBits(1)&&(Ph(hh),Ph(hh),Ph(hh),Ph(hh)),hh.readBits(1)&&(hh.readBits(32),hh.readBits(32),hh.readBits(1)&&Ph(hh),hh.readBits(1)&&ub(hh,!0,bh)),hh.readBits(1)&&(hh.readBits(1),hh.readBits(1),hh.readBits(1),Oh=Ph(hh),Ph(hh),Ph(hh),Ph(hh),Ph(hh)),{pixelAspectRatio:vh,colourPrimaries:Bh,transferCharacteristics:xh,matrixCoefficients:Vh,fullRangeFlag:kh,minSpatialSegmentationIdc:Oh}},ub=(hh,bh,Bh)=>{let xh=!1,Vh=!1,kh=!1;bh&&(xh=1===hh.readBits(1),Vh=1===hh.readBits(1),(xh||Vh)&&(kh=1===hh.readBits(1),kh&&(hh.readBits(8),hh.readBits(5),hh.readBits(1),hh.readBits(5)),hh.readBits(4),hh.readBits(4),kh&&hh.readBits(4),hh.readBits(5),hh.readBits(5),hh.readBits(5)));for(let Oh=0;Oh<=Bh;Oh++){let bh=!0;1===hh.readBits(1)||(bh=1===hh.readBits(1));let Bh=!1;bh?Ph(hh):Bh=1===hh.readBits(1);let Oh=1;if(!Bh){Oh=Ph(hh)+1}xh&&hB(hh,Oh,kh),Vh&&hB(hh,Oh,kh)}},hB=(hh,bh,Bh)=>{for(let xh=0;xh<bh;xh++)Ph(hh),Ph(hh),Bh&&(Ph(hh),Ph(hh)),hh.readBits(1)};var bB;!function(hh){hh[hh.audAllowed=0]="audAllowed",hh[hh.beforeFirstVcl=1]="beforeFirstVcl",hh[hh.afterFirstVcl=2]="afterFirstVcl",hh[hh.eoBitstreamAllowed=3]="eoBitstreamAllowed",hh[hh.noMoreDataAllowed=4]="noMoreDataAllowed"}(bB||(bB={}));const BB=hh=>{const bh=Ah(hh),Bh=bh.getUint8(9),xh=bh.getUint16(10,!0),Vh=bh.getUint32(12,!0),kh=bh.getInt16(16,!0),Oh=bh.getUint8(18);let vh=null;return Oh&&(vh=hh.subarray(19,21+Bh)),{outputChannelCount:Bh,preSkip:xh,inputSampleRate:Vh,outputGain:kh,channelMappingFamily:Oh,channelMappingTable:vh}};var xB;!function(hh){hh[hh.STREAMINFO=0]="STREAMINFO",hh[hh.VORBIS_COMMENT=4]="VORBIS_COMMENT",hh[hh.PICTURE=6]="PICTURE"}(xB||(xB={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const VB=[1,2,3,6],kB=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],OB=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],vB=[16,16,20,20,0,24,24,0],ZB=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],RB=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],nB=[32e3,44100,48e3,0],oB=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],WB=[512,1024,2048,4096],TB=hh=>{const bh=HB(hh),Bh=Ah(hh);let xh=bh?4*Math.ceil(bh.frameSize/4):0,Vh=null;for(;xh+4<=hh.length&&1683496997===Bh.getUint32(xh);){const bh=tB(hh.subarray(xh));if(!bh)break;Vh??=bh,xh+=bh.frameSize}if(bh)return{frameSize:Vh?xh:bh.frameSize,sampleRate:bh.sampleRate,numberOfChannels:bh.numberOfChannels,sampleCount:bh.sampleCount,channelLayout:bh.channelLayout,pcmResolution:bh.pcmResolution,bitRate:bh.bitRate,core:bh,hasExtensions:null!==Vh};if(!Vh?.asset)return null;const{asset:kh}=Vh;return{frameSize:xh,sampleRate:kh.sampleRate,numberOfChannels:kh.numberOfChannels,sampleCount:kh.sampleCount,channelLayout:kh.channelLayout,pcmResolution:kh.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},HB=hh=>{if(hh.length<18)return null;if(127!==hh[0]||254!==hh[1]||128!==hh[2]||1!==hh[3])return null;const bh=new Cb(hh);if(bh.skipBits(32),bh.skipBits(1),31!==bh.readBits(5))return null;const Bh=bh.readBits(1),xh=bh.readBits(7)+1;if(xh%8!==0)return null;const Vh=bh.readBits(14)+1;if(Vh<96)return null;const kh=bh.readBits(6);if(kh>=ZB.length)return null;const Oh=kB[bh.readBits(4)];if(0===Oh)return null;const vh=OB[bh.readBits(5)];if(0!==bh.readBits(1))return null;bh.skipBits(4),bh.skipBits(5);const Zh=bh.readBits(2);if(3===Zh)return null;bh.skipBits(1),Bh&&bh.skipBits(16),bh.skipBits(7);const Rh=vB[bh.readBits(3)];if(0===Rh)return null;const nh=0!==Zh;return{frameSize:Vh,sampleRate:Oh,numberOfChannels:ZB[kh]+(nh?1:0),sampleCount:32*xh,channelLayout:RB[kh]|(nh?8:0),amode:kh,lfePresent:nh,bitRate:vh,pcmResolution:Rh}},tB=hh=>{if(hh.length<10)return null;if(100!==hh[0]||88!==hh[1]||32!==hh[2]||37!==hh[3])return null;const bh=new Cb(hh);bh.skipBits(32),bh.skipBits(8);const Bh=bh.readBits(2),xh=bh.readBits(1),Vh=8+4*xh,kh=16+4*xh;bh.skipBits(Vh);const Oh=bh.readBits(kh)+1,vh={frameSize:Oh,asset:null};if(!bh.readBits(1))return vh;const Zh=nB[bh.readBits(2)],Rh=512*(bh.readBits(3)+1);bh.readBits(1)&&bh.skipBits(36);const nh=bh.readBits(3)+1,oh=bh.readBits(3)+1,Wh=[];for(let Xh=0;Xh<nh;Xh++)Wh.push(bh.readBits(Bh+1));for(const Xh of Wh)bh.skipBits(8*Rb(Xh));if(bh.readBits(1)){bh.skipBits(2);const hh=bh.readBits(2)+1<<2,Bh=bh.readBits(2)+1;bh.skipBits(Bh*hh)}for(let Xh=0;Xh<oh;Xh++)bh.skipBits(kh);bh.skipBits(9),bh.skipBits(3),bh.readBits(1)&&bh.skipBits(4),bh.readBits(1)&&bh.skipBits(24),bh.readBits(1)&&bh.skipBits(8*(bh.readBits(10)+1));const Th=bh.readBits(5)+1,Hh=oB[bh.readBits(4)],th=bh.readBits(8)+1;let fh=0;if(bh.readBits(1)&&(th>2&&bh.skipBits(1),th>6&&bh.skipBits(1),bh.readBits(1))){const hh=bh.readBits(2)+1<<2;fh=bh.readBits(hh)}return 0===Zh||bh.getBitsLeft()<0?vh:{frameSize:Oh,asset:{sampleRate:Hh,numberOfChannels:th,sampleCount:Math.round(Rh*Hh/Zh),channelLayout:fh,pcmResolution:Th}}},fB=hh=>{const bh=new Uint8Array(20),Bh=Ah(bh);Bh.setUint32(0,hh.sampleRate),Bh.setUint32(4,hh.bitRate),Bh.setUint32(8,hh.bitRate),bh[12]=hh.pcmResolution;const xh=hh.core&&!hh.hasExtensions?1:0,Vh=new Cb(bh);return Vh.seekToByte(13),Vh.writeBits(2,Math.max(WB.indexOf(hh.sampleCount),0)),Vh.writeBits(5,xh),Vh.writeBits(1,hh.core?.lfePresent?1:0),Vh.writeBits(6,hh.core?.amode??0),Vh.writeBits(14,hh.core?hh.core.frameSize-1:0),Vh.writeBits(1,0),Vh.writeBits(3,0),Vh.writeBits(16,hh.channelLayout),Vh.writeBits(1,0),Vh.writeBits(1,0),Vh.writeBits(1,0),Vh.writeBits(5,0),bh},XB=["avc","hevc","vp9","av1","vp8","prores"],KB=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],mB=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],wB=[...mB,...KB],lB=["webvtt"],CB=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],iB=["ap4x","ap4h","apch","apcn","apcs","apco"],YB=["dtsc","dtsh","dtsl","dtse"],QB=hh=>{const bh=hh.split("."),Bh=Number(bh[1]),xh=bh[2],Vh=(Bh<<5)+Number(xh.slice(0,-1)),kh="H"===xh.slice(-1)?1:0,Oh=Number(bh[3]);return[129,Vh,(kh<<7)+((8===Oh?0:1)<<6)+((12===Oh?1:0)<<5)+((bh[4]?Number(bh[4]):0)<<4)+((bh[5]?Number(bh[5][0]):1)<<3)+((bh[5]?Number(bh[5][1]):1)<<2)+(bh[5]?Number(bh[5][2]):0),0]},LB=/^pcm-([usf])(\\d+)(be)?$/,pB=hh=>{if(qh(KB.includes(hh)),"ulaw"===hh)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===hh)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const bh=LB.exec(hh);let Bh;qh(bh),Bh="u"===bh[1]?"unsigned":"s"===bh[1]?"signed":"float";return{dataType:Bh,sampleSize:Number(bh[2])/8,littleEndian:"be"!==bh[3],silentValue:"pcm-u8"===hh?128:0}},dB=hh=>hh.startsWith("avc1")||hh.startsWith("avc3")?"avc":hh.startsWith("hev1")||hh.startsWith("hvc1")?"hevc":"vp8"===hh?"vp8":hh.startsWith("vp09")?"vp9":hh.startsWith("av01")?"av1":iB.includes(hh)?"prores":"mp3"===hh||"mp4a.69"===hh||"mp4a.6B"===hh||"mp4a.6b"===hh||"mp4a.40.34"===hh?"mp3":hh.startsWith("mp4a.40.")||"mp4a.67"===hh?"aac":"opus"===hh||"Opus"===hh?"opus":"vorbis"===hh?"vorbis":"flac"===hh?"flac":"ac-3"===hh||"ac3"===hh?"ac3":"ec-3"===hh||"eac3"===hh?"eac3":YB.includes(hh)?"dts":"ulaw"===hh?"ulaw":"alaw"===hh?"alaw":LB.test(hh)?hh:"webvtt"===hh?"webvtt":null,IB=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...iB],JB=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,SB=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,aB=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,NB=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,gB=(hh,bh)=>{if(!hh)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof hh)throw new TypeError("Video chunk metadata must be an object.");if(!hh.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof hh.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof hh.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!IB.some((bh=>hh.decoderConfig.codec.startsWith(bh))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(hh.decoderConfig.codedWidth)||hh.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(hh.decoderConfig.codedHeight)||hh.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==hh.decoderConfig.displayAspectWidth&&(!Number.isInteger(hh.decoderConfig.displayAspectWidth)||hh.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==hh.decoderConfig.displayAspectHeight&&(!Number.isInteger(hh.decoderConfig.displayAspectHeight)||hh.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==hh.decoderConfig.displayAspectWidth!==(void 0!==hh.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==hh.decoderConfig.description&&!xb(hh.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==hh.decoderConfig.colorSpace){const{colorSpace:bh}=hh.decoderConfig;if("object"!==typeof bh)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Bh=Object.keys(uh);if(null!=bh.primaries&&!Bh.includes(bh.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Bh.join(", ")}.`);const xh=Object.keys(hb);if(null!=bh.transfer&&!xh.includes(bh.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${xh.join(", ")}.`);const Vh=Object.keys(bb);if(null!=bh.matrix&&!Vh.includes(bh.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Vh.join(", ")}.`);if(null!=bh.fullRange&&"boolean"!==typeof bh.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(hh.decoderConfig.codec.startsWith("avc1")||hh.decoderConfig.codec.startsWith("avc3")){if(!JB.test(hh.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(hh.decoderConfig.codec.startsWith("hev1")||hh.decoderConfig.codec.startsWith("hvc1")){if(!SB.test(hh.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(hh.decoderConfig.codec.startsWith("vp8")){if("vp8"!==hh.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(hh.decoderConfig.codec.startsWith("vp09")){if(!aB.test(hh.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(hh.decoderConfig.codec.startsWith("av01")){if(!NB.test(hh.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(iB.some((bh=>hh.decoderConfig.codec.startsWith(bh)))&&!iB.some((bh=>hh.decoderConfig.codec===bh)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${iB.join(", ")}.`);if(null!==bh&&dB(hh.decoderConfig.codec)!==bh)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${hh.decoderConfig.codec}\' does not fit to the track codec \'${bh}\'.`)},FB=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],sB=(hh,bh)=>{if(!hh)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof hh)throw new TypeError("Audio chunk metadata must be an object.");if(!hh.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof hh.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof hh.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!FB.some((bh=>hh.decoderConfig.codec.startsWith(bh))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(hh.decoderConfig.sampleRate)||hh.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(hh.decoderConfig.numberOfChannels)||hh.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==hh.decoderConfig.description&&!xb(hh.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(hh.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==hh.decoderConfig.codec&&"mp4a.6B"!==hh.decoderConfig.codec&&"mp4a.6b"!==hh.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(hh.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(hh.decoderConfig.codec.startsWith("mp3")||hh.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==hh.decoderConfig.codec&&"mp4a.69"!==hh.decoderConfig.codec&&"mp4a.6B"!==hh.decoderConfig.codec&&"mp4a.6b"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(hh.decoderConfig.codec.startsWith("opus")){if("opus"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(hh.decoderConfig.description&&hh.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(hh.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!hh.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(hh.decoderConfig.codec.startsWith("flac")){if("flac"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const bh=42;if(!hh.decoderConfig.description||hh.decoderConfig.description.byteLength<bh)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(hh.decoderConfig.codec.startsWith("ac-3")||hh.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(hh.decoderConfig.codec.startsWith("ec-3")||hh.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==hh.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(hh.decoderConfig.codec.startsWith("dts")){if(!YB.includes(hh.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${YB.join(", ")}.`)}else if((hh.decoderConfig.codec.startsWith("pcm")||hh.decoderConfig.codec.startsWith("ulaw")||hh.decoderConfig.codec.startsWith("alaw"))&&!KB.includes(hh.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${KB.join(", ")}).`);if(null!==bh&&dB(hh.decoderConfig.codec)!==bh)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${hh.decoderConfig.codec}\' does not fit to the track codec \'${bh}\'.`)},qB=hh=>{if(!hh)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof hh)throw new TypeError("Subtitle metadata must be an object.");if(!hh.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof hh.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof hh.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var zB;!function(hh){hh[hh.FrameCount=1]="FrameCount",hh[hh.FileSize=2]="FileSize",hh[hh.Toc=4]="Toc"}(zB||(zB={}));class cB{constructor(hh,bh,Bh,xh,Vh){this.bytes=hh,this.view=bh,this.offset=Bh,this.start=xh,this.end=Vh,this.bufferPos=xh-Bh}static tempFromBytes(hh){return new cB(hh,Ah(hh),0,0,hh.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(hh){this.bufferPos=hh-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(hh){this.bufferPos+=hh}slice(hh){let bh=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-hh;if(hh<this.start||hh+bh>this.end)throw new RangeError("Slicing outside of original slice.");return new cB(this.bytes,this.view,this.offset,hh,hh+bh)}}const DB=(hh,bh)=>{if(hh.filePos<hh.start||hh.filePos+bh>hh.end)throw new RangeError(`Tried reading [${hh.filePos}, ${hh.filePos+bh}), but slice is [${hh.start}, ${hh.end}). This is likely an internal error, please report it alongside the file that caused it.`)},jB=(hh,bh)=>{DB(hh,bh);const Bh=hh.bytes.subarray(hh.bufferPos,hh.bufferPos+bh);return hh.bufferPos+=bh,Bh};var eB,GB;!function(hh){hh[hh.Unsynchronisation=128]="Unsynchronisation",hh[hh.ExtendedHeader=64]="ExtendedHeader",hh[hh.ExperimentalIndicator=32]="ExperimentalIndicator",hh[hh.Footer=16]="Footer"}(eB||(eB={})),function(hh){hh[hh.ISO_8859_1=0]="ISO_8859_1",hh[hh.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",hh[hh.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",hh[hh.UTF_8=3]="UTF_8"}(GB||(GB={}));class yB{constructor(hh){this.mutex=new Vb,this.trackTimestampInfo=new WeakMap,this.output=hh}onTrackClose(hh){}validateTimestamp(hh,bh,Bh){let xh=this.trackTimestampInfo.get(hh);if(xh){if(Bh&&(xh.maxTimestampBeforeLastKeyPacket=xh.maxTimestamp),null!==xh.maxTimestampBeforeLastKeyPacket&&bh<xh.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${bh}s, but largest timestamp is ${xh.maxTimestampBeforeLastKeyPacket}s.`);xh.maxTimestamp=Math.max(xh.maxTimestamp,bh)}else{if(!Bh)throw new Error("First packet must be a key packet.");xh={maxTimestamp:bh,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(hh,xh)}}}const PB=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const rB=hh=>{const bh=Math.floor(hh/36e5),Bh=Math.floor(hh%36e5/6e4),xh=Math.floor(hh%6e4/1e3),Vh=hh%1e3;return bh.toString().padStart(2,"0")+":"+Bh.toString().padStart(2,"0")+":"+xh.toString().padStart(2,"0")+"."+Vh.toString().padStart(3,"0")};class UB{constructor(hh){this.writer=hh,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(hh){this.helperView.setUint32(0,hh,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(hh){this.helperView.setUint32(0,Math.floor(hh/2**32),!1),this.helperView.setUint32(4,hh,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(hh){for(let bh=0;bh<hh.length;bh++)this.helperView.setUint8(bh%8,hh.charCodeAt(bh)),bh%8===7&&this.writer.write(this.helper);hh.length%8!==0&&this.writer.write(this.helper.subarray(0,hh.length%8))}writeBox(hh){if(this.offsets.set(hh,this.writer.getPos()),hh.contents&&!hh.children)this.writeBoxHeader(hh,hh.size??hh.contents.byteLength+8),this.writer.write(hh.contents);else{const bh=this.writer.getPos();if(this.writeBoxHeader(hh,0),hh.contents&&this.writer.write(hh.contents),hh.children)for(const Vh of hh.children)Vh&&this.writeBox(Vh);const Bh=this.writer.getPos(),xh=hh.size??Bh-bh;this.writer.seek(bh),this.writeBoxHeader(hh,xh),this.writer.seek(Bh)}}writeBoxHeader(hh,bh){this.writeU32(hh.largeSize?1:bh),this.writeAscii(hh.type),hh.largeSize&&this.writeU64(bh)}measureBoxHeader(hh){return 8+(hh.largeSize?8:0)}patchBox(hh){const bh=this.offsets.get(hh);qh(void 0!==bh);const Bh=this.writer.getPos();this.writer.seek(bh),this.writeBox(hh),this.writer.seek(Bh)}measureBox(hh){if(hh.contents&&!hh.children){return this.measureBoxHeader(hh)+hh.contents.byteLength}{let bh=this.measureBoxHeader(hh);if(hh.contents&&(bh+=hh.contents.byteLength),hh.children)for(const Bh of hh.children)Bh&&(bh+=this.measureBox(Bh));return bh}}}const AB=new Uint8Array(8),MB=new DataView(AB.buffer),EB=hh=>[(hh%256+256)%256],uB=hh=>(MB.setUint16(0,hh,!1),[AB[0],AB[1]]),hx=hh=>(MB.setInt16(0,hh,!1),[AB[0],AB[1]]),bx=hh=>(MB.setUint32(0,hh,!1),[AB[1],AB[2],AB[3]]),Bx=hh=>(MB.setUint32(0,hh,!1),[AB[0],AB[1],AB[2],AB[3]]),xx=hh=>(MB.setInt32(0,hh,!1),[AB[0],AB[1],AB[2],AB[3]]),Vx=hh=>(MB.setUint32(0,Math.floor(hh/2**32),!1),MB.setUint32(4,hh,!1),[AB[0],AB[1],AB[2],AB[3],AB[4],AB[5],AB[6],AB[7]]),kx=hh=>(MB.setInt32(0,Math.floor(hh/2**32),!1),MB.setUint32(4,hh,!1),[AB[0],AB[1],AB[2],AB[3],AB[4],AB[5],AB[6],AB[7]]),Ox=hh=>(MB.setInt16(0,256*hh,!1),[AB[0],AB[1]]),vx=hh=>(MB.setInt32(0,65536*hh,!1),[AB[0],AB[1],AB[2],AB[3]]),Zx=hh=>(MB.setInt32(0,2**30*hh,!1),[AB[0],AB[1],AB[2],AB[3]]),Rx=(hh,bh)=>{const Bh=[];let xh=hh;do{let hh=127&xh;xh>>=7,Bh.length>0&&(hh|=128),Bh.push(hh),void 0!==bh&&bh--}while(xh>0||bh);return Bh.reverse()},nx=function(hh){let bh=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Bh=Array(hh.length).fill(null).map(((bh,Bh)=>hh.charCodeAt(Bh)));return bh&&Bh.push(0),Bh},ox=hh=>[vx(hh[0]),vx(hh[1]),Zx(hh[2]),vx(hh[3]),vx(hh[4]),Zx(hh[5]),vx(hh[6]),vx(hh[7]),Zx(hh[8])],Wx=(hh,bh,Bh)=>({type:hh,contents:bh&&new Uint8Array(bh.flat(10)),children:Bh}),Tx=(hh,bh,Bh,xh,Vh)=>Wx(hh,[EB(bh),bx(Bh),xh??[]],Vh),Hx=()=>Wx("styp",[nx("iso5"),Bx(0),nx("iso5"),nx("iso6"),nx("mp41"),nx("cmfc"),nx("dash")]),tx=(hh,bh)=>{const Bh=Math.max(0,hh.minWrittenTimestamp);let xh=Math.max(0,hh.maxWrittenEndTimestamp-Bh);return Number.isFinite(xh)||(xh=0),Tx("sidx",1,0,[Bx(1),Bx(yV),Vx(rV(Bh,yV)),Vx(0),uB(0),uB(1),Bx(2147483647&bh),Bx(rV(xh,yV)),Bx(0)])},fx=hh=>({type:"mdat",largeSize:hh}),Xx=hh=>Wx("moov",void 0,[Kx(hh.creationTime,hh.trackDatas),...hh.trackDatas.map((bh=>mx(bh,hh.creationTime))),hh.isFragmented?OV(hh.trackDatas):null,wV(hh)]),Kx=(hh,bh)=>{const Bh=Math.max(0,...bh.map((hh=>Math.max(0,rV(UV(hh),yV)+rV(hh.startTimestampOffset??0,yV))))),xh=Math.max(0,...bh.map((hh=>hh.track.id)))+1,Vh=!yh(hh)||!yh(Bh),kh=Vh?Vx:Bx;return Tx("mvhd",+Vh,0,[kh(hh),kh(hh),Bx(yV),kh(Bh),vx(1),Ox(1),Array(10).fill(0),ox(ch),Array(24).fill(0),Bx(xh)])},mx=(hh,bh)=>{const Bh=PV(hh),xh=null!==hh.startTimestampOffset&&0!==hh.startTimestampOffset;return Wx("trak",void 0,[wx(hh,bh),xh?lx(hh):null,Cx(hh,bh),void 0!==Bh.name?Wx("udta",void 0,[Wx("name",[...Eh.encode(Bh.name)])]):null])},wx=(hh,bh)=>{const Bh=Math.max(0,rV(UV(hh),yV)+rV(hh.startTimestampOffset??0,yV)),xh=!yh(bh)||!yh(Bh),Vh=xh?Vx:Bx;let kh;if("video"===hh.type&&hh.track.metadata.transformationMatrix)kh=hh.track.metadata.transformationMatrix;else if("video"===hh.type){const{rotation:bh,flip:Bh}=hh.track.metadata;kh=((hh,bh,Bh)=>{const[xh,Vh,,kh,Oh]=hh,vh=Math.abs(xh)*bh+Math.abs(kh)*Bh,Zh=Math.abs(Vh)*bh+Math.abs(Oh)*Bh;return eh(eh(jh(-bh/2,-Bh/2),hh),jh(vh/2,Zh/2))})(eh(Dh(bh??0),[Bh?-1:1,0,0,0,1,0,0,0,1]),hh.info.width,hh.info.height)}else kh=ch;let Oh=2;!1!==hh.track.metadata.disposition?.default&&(Oh|=1);const vh="video"===hh.type?0:"audio"===hh.type?1:"subtitle"===hh.type?2:Ob(hh);return Tx("tkhd",+xh,Oh,[Vh(bh),Vh(bh),Bx(hh.track.id),Bx(0),Vh(Bh),Array(8).fill(0),uB(0),uB(vh),Ox("audio"===hh.type?1:0),uB(0),ox(kh),vx("video"===hh.type?hh.info.width:0),vx("video"===hh.type?hh.info.height:0)])},lx=hh=>{const bh=hh.startTimestampOffset;if(qh(null!==bh),bh>0){const Bh=rV(bh,yV),xh=rV(UV(hh),yV),Vh=!yh(Bh)||!yh(xh),kh=Vh?Vx:Bx,Oh=Vh?kx:xx;return Wx("edts",void 0,[Tx("elst",Vh?1:0,0,[Bx(2),kh(Bh),Oh(-1),vx(1),kh(xh),Oh(0),vx(1)])])}{const xh=rV(-bh,hh.timescale),Vh=Math.max(0,rV(UV(hh),yV)+rV(bh,yV)),kh=!((Bh=xh)>=-(2**31)&&Bh<2**31)||!yh(Vh),Oh=kh?Vx:Bx,vh=kh?kx:xx;return Wx("edts",void 0,[Tx("elst",kh?1:0,0,[Bx(1),Oh(Vh),vh(xh),vx(1)])])}var Bh},Cx=(hh,bh)=>Wx("mdia",void 0,[ix(hh,bh),Lx(!0,Yx[hh.type],Qx[hh.type]),px(hh)]),ix=(hh,bh)=>{const Bh=rV(UV(hh),hh.timescale),xh=!yh(bh)||!yh(Bh),Vh=xh?Vx:Bx;return Tx("mdhd",+xh,0,[Vh(bh),Vh(bh),Bx(hh.timescale),Vh(Bh),uB(gV(hh.track.metadata.languageCode??Zb)),uB(0)])},Yx={video:"vide",audio:"soun",subtitle:"text"},Qx={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Lx=function(hh,bh,Bh){let xh=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Tx("hdlr",0,0,[hh?nx("mhlr"):Bx(0),nx(bh),nx(xh),Bx(0),Bx(0),nx(Bh,!0)])},px=hh=>Wx("minf",void 0,[dx[hh.type](),Ix(),ax(hh)]),dx={video:()=>Tx("vmhd",0,1,[uB(0),uB(0),uB(0),uB(0)]),audio:()=>Tx("smhd",0,0,[uB(0),uB(0)]),subtitle:()=>Tx("nmhd",0,0)},Ix=()=>Wx("dinf",void 0,[Jx()]),Jx=()=>Tx("dref",0,0,[Bx(1)],[Sx()]),Sx=()=>Tx("url ",0,1),ax=hh=>{const bh=hh.compositionTimeOffsetTable.length>1||hh.compositionTimeOffsetTable.some((hh=>0!==hh.sampleCompositionTimeOffset));return Wx("stbl",void 0,[Nx(hh),ux(hh),bh?VV(hh):null,bh?kV(hh):null,bV(hh),BV(hh),xV(hh),hV(hh)])},Nx=hh=>{let bh;if("video"===hh.type)bh=gx(dV(hh.track.source._codec,hh.info.decoderConfig.codec),hh);else if("audio"===hh.type){const Bh=JV(hh.track.source._codec,hh.info.decoderConfig.codec,hh.muxer.isQuickTime);qh(Bh),bh=cx(Bh,hh)}else"subtitle"===hh.type&&(bh=Ex(aV[hh.track.source._codec],hh));return qh(bh),Tx("stsd",0,0,[Bx(1)],[bh])},gx=(hh,bh)=>Wx(hh,[Array(6).fill(0),uB(1),uB(0),uB(0),Array(12).fill(0),uB(bh.info.width),uB(bh.info.height),Bx(4718592),Bx(4718592),Bx(0),uB(1),EB(18),nx(Nb),Array(13).fill(0),uB(bh.info.hasAlphaChannel?32:24),hx(65535)],[IV[bh.track.source._codec]?.(bh)??null,sx(bh),Bb(bh.info.decoderConfig.colorSpace)?null:qx(bh),Fx(bh)]),Fx=hh=>0===hh.avgBitrate&&0===hh.maxBitrate?null:Wx("btrt",[Bx(0),Bx(hh.maxBitrate),Bx(hh.avgBitrate)]),sx=hh=>hh.info.pixelAspectRatio.num===hh.info.pixelAspectRatio.den?null:Wx("pasp",[Bx(hh.info.pixelAspectRatio.num),Bx(hh.info.pixelAspectRatio.den)]),qx=hh=>{const bh=hh.info.decoderConfig.colorSpace;return Wx("colr",[nx(hh.muxer.isQuickTime?"nclc":"nclx"),uB(null!=bh?.primaries?uh[bh.primaries]:2),uB(null!=bh?.transfer?hb[bh.transfer]:2),uB(null!=bh?.matrix?bb[bh.matrix]:2),hh.muxer.isQuickTime?[]:EB((bh?.fullRange?1:0)<<7)])},zx=hh=>{if(!hh.info.decoderConfig)return null;const bh=hh.info.decoderConfig,Bh=bh.codec.split("."),xh=Number(Bh[1]),Vh=Number(Bh[2]),kh=(Number(Bh[3])<<4)+((Bh[4]?Number(Bh[4]):1)<<1)+(Bh[8]?Number(Bh[8]):Number(bh.colorSpace?.fullRange??0)),Oh=Bh[5]?Number(Bh[5]):bh.colorSpace?.primaries?uh[bh.colorSpace.primaries]:1,vh=Bh[6]?Number(Bh[6]):bh.colorSpace?.transfer?hb[bh.colorSpace.transfer]:1,Zh=Bh[7]?Number(Bh[7]):bh.colorSpace?.matrix?bb[bh.colorSpace.matrix]:1;return Tx("vpcC",1,0,[EB(xh),EB(Vh),EB(kh),EB(Oh),EB(vh),EB(Zh),uB(0)])},cx=(hh,bh)=>{let Bh,xh=0,Vh=16;const kh=KB.includes(bh.track.source._codec);if(kh){const hh=bh.track.source._codec,{sampleSize:Bh}=pB(hh);Vh=8*Bh,Vh>16&&(xh=1)}if(bh.muxer.isQuickTime&&(xh=1),0===xh)Bh=[Array(6).fill(0),uB(1),uB(xh),uB(0),Bx(0),uB(bh.info.numberOfChannels),uB(Vh),uB(0),uB(0),uB(bh.info.sampleRate<65536?bh.info.sampleRate:0),uB(0)];else{const hh=kh?0:-2;Bh=[Array(6).fill(0),uB(1),uB(xh),uB(0),Bx(0),uB(bh.info.numberOfChannels),uB(Math.min(Vh,16)),hx(hh),uB(0),uB(bh.info.sampleRate<65536?bh.info.sampleRate:0),uB(0),kh?[Bx(1),Bx(Vh/8),Bx(bh.info.numberOfChannels*Vh/8)]:[Bx(0),Bx(0),Bx(0)],Bx(2)]}return Wx(hh,Bh,[SV(bh.track.source._codec,bh.muxer.isQuickTime)?.(bh)??null,Fx(bh)])},Dx=hh=>{let bh;switch(hh.track.source._codec){case"aac":bh=64;break;case"mp3":bh=107;break;case"vorbis":bh=221;break;default:throw new Error(`Unhandled audio codec: ${hh.track.source._codec}`)}let Bh=[...EB(bh),...EB(21),...bx(0),...Bx(hh.maxBitrate),...Bx(hh.avgBitrate)];if(hh.info.decoderConfig.description){const bh=Uh(hh.info.decoderConfig.description);Bh=[...Bh,...EB(5),...Rx(bh.byteLength),...bh]}return Bh=[...uB(1),...EB(0),...EB(4),...Rx(Bh.length),...Bh,...EB(6),...EB(1),...EB(2)],Bh=[...EB(3),...Rx(Bh.length),...Bh],Tx("esds",0,0,Bh)},jx=hh=>Wx("wave",void 0,[ex(hh),Gx(hh),Wx("\\0\\0\\0\\0")]),ex=hh=>Wx("frma",[nx(JV(hh.track.source._codec,hh.info.decoderConfig.codec,hh.muxer.isQuickTime))]),Gx=hh=>{const{littleEndian:bh}=pB(hh.track.source._codec);return Wx("enda",[uB(+bh)])},yx=hh=>{let bh=hh.info.numberOfChannels,Bh=3840,xh=hh.info.sampleRate,Vh=0,kh=0,Oh=new Uint8Array(0);const vh=hh.info.decoderConfig?.description;if(vh){qh(vh.byteLength>=18);const hh=Uh(vh),Zh=BB(hh);bh=Zh.outputChannelCount,Bh=Zh.preSkip,xh=Zh.inputSampleRate,Vh=Zh.outputGain,kh=Zh.channelMappingFamily,Zh.channelMappingTable&&(Oh=Zh.channelMappingTable)}return Wx("dOps",[EB(0),EB(bh),uB(Bh),Bx(xh),hx(Vh),EB(kh),...Oh])},Px=hh=>{const bh=hh.info.decoderConfig?.description;qh(bh);const Bh=Uh(bh);return Tx("dfLa",0,0,[...Bh.subarray(4)])},rx=hh=>{const{littleEndian:bh,sampleSize:Bh}=pB(hh.track.source._codec);return Tx("pcmC",0,0,[EB(+bh),EB(8*Bh)])},Ux=hh=>{qh(hh.info.primingPacket);const bh=(hh=>{if(hh.length<7)return null;if(11!==hh[0]||119!==hh[1])return null;const bh=new Cb(hh);bh.skipBits(16),bh.skipBits(16);const Bh=bh.readBits(2);if(3===Bh)return null;const xh=bh.readBits(6),Vh=bh.readBits(5);if(Vh>8)return null;const kh=bh.readBits(3),Oh=bh.readBits(3);return 0!==(1&Oh)&&1!==Oh&&bh.skipBits(2),0!==(4&Oh)&&bh.skipBits(2),2===Oh&&bh.skipBits(2),{fscod:Bh,bsid:Vh,bsmod:kh,acmod:Oh,lfeon:bh.readBits(1),bitRateCode:Math.floor(xh/2)}})(hh.info.primingPacket.data);if(!bh)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Bh=new Uint8Array(3),xh=new Cb(Bh);return xh.writeBits(2,bh.fscod),xh.writeBits(5,bh.bsid),xh.writeBits(3,bh.bsmod),xh.writeBits(3,bh.acmod),xh.writeBits(1,bh.lfeon),xh.writeBits(5,bh.bitRateCode),xh.writeBits(5,0),Wx("dac3",[...Bh])},Ax=hh=>{qh(hh.info.primingPacket);const bh=(hh=>{if(hh.length<6)return null;if(11!==hh[0]||119!==hh[1])return null;const bh=new Cb(hh);bh.skipBits(16);const Bh=bh.readBits(2);if(bh.skipBits(3),0!==Bh&&2!==Bh)return null;const xh=bh.readBits(11),Vh=bh.readBits(2);let kh,Oh=0;3===Vh?(Oh=bh.readBits(2),kh=3):kh=bh.readBits(2);const vh=bh.readBits(3),Zh=bh.readBits(1),Rh=bh.readBits(5);if(Rh<11||Rh>16)return null;const nh=VB[kh];let oh;return oh=Vh<3?Sb[Vh]/1e3:ab[Oh]/1e3,{dataRate:Math.round((xh+1)*oh/(16*nh)),substreams:[{fscod:Vh,fscod2:Oh,bsid:Rh,bsmod:0,acmod:vh,lfeon:Zh,numDepSub:0,chanLoc:0}]}})(hh.info.primingPacket.data);if(!bh)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Bh=16;for(const Oh of bh.substreams)Bh+=23,Oh.numDepSub>0?Bh+=9:Bh+=1;const xh=Math.ceil(Bh/8),Vh=new Uint8Array(xh),kh=new Cb(Vh);kh.writeBits(13,bh.dataRate),kh.writeBits(3,bh.substreams.length-1);for(const Oh of bh.substreams)kh.writeBits(2,Oh.fscod),kh.writeBits(5,Oh.bsid),kh.writeBits(1,0),kh.writeBits(1,0),kh.writeBits(3,Oh.bsmod),kh.writeBits(3,Oh.acmod),kh.writeBits(1,Oh.lfeon),kh.writeBits(3,0),kh.writeBits(4,Oh.numDepSub),Oh.numDepSub>0?kh.writeBits(9,Oh.chanLoc):kh.writeBits(1,0);return Wx("dec3",[...Vh])},Mx=hh=>{qh(hh.info.primingPacket);const bh=TB(hh.info.primingPacket.data);if(!bh)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Wx("ddts",[...fB(bh)])},Ex=(hh,bh)=>Wx(hh,[Array(6).fill(0),uB(1)],[NV[bh.track.source._codec](bh),Fx(bh)]),ux=hh=>Tx("stts",0,0,[Bx(hh.timeToSampleTable.length),hh.timeToSampleTable.map((hh=>[Bx(hh.sampleCount),Bx(hh.sampleDelta)]))]),hV=hh=>{if(hh.samples.every((hh=>"key"===hh.type)))return null;const bh=[...hh.samples.entries()].filter((hh=>{let[,bh]=hh;return"key"===bh.type}));return Tx("stss",0,0,[Bx(bh.length),bh.map((hh=>{let[bh]=hh;return Bx(bh+1)}))])},bV=hh=>Tx("stsc",0,0,[Bx(hh.compactlyCodedChunkTable.length),hh.compactlyCodedChunkTable.map((hh=>[Bx(hh.firstChunk),Bx(hh.samplesPerChunk),Bx(1)]))]),BV=hh=>{if("audio"===hh.type&&hh.info.requiresPcmTransformation){const{sampleSize:bh}=pB(hh.track.source._codec);return Tx("stsz",0,0,[Bx(bh*hh.info.numberOfChannels),Bx(hh.samples.reduce(((bh,Bh)=>bh+rV(Bh.duration,hh.timescale)),0))])}return Tx("stsz",0,0,[Bx(0),Bx(hh.samples.length),hh.samples.map((hh=>Bx(hh.size)))])},xV=hh=>hh.finalizedChunks.length>0&&Gh(hh.finalizedChunks).offset>=2**32?Tx("co64",0,0,[Bx(hh.finalizedChunks.length),hh.finalizedChunks.map((hh=>Vx(hh.offset)))]):Tx("stco",0,0,[Bx(hh.finalizedChunks.length),hh.finalizedChunks.map((hh=>Bx(hh.offset)))]),VV=hh=>Tx("ctts",1,0,[Bx(hh.compositionTimeOffsetTable.length),hh.compositionTimeOffsetTable.map((hh=>[Bx(hh.sampleCount),xx(hh.sampleCompositionTimeOffset)]))]),kV=hh=>{let bh=1/0,Bh=-1/0,xh=1/0,Vh=-1/0;qh(hh.compositionTimeOffsetTable.length>0),qh(hh.samples.length>0);for(let Oh=0;Oh<hh.compositionTimeOffsetTable.length;Oh++){const xh=hh.compositionTimeOffsetTable[Oh];bh=Math.min(bh,xh.sampleCompositionTimeOffset),Bh=Math.max(Bh,xh.sampleCompositionTimeOffset)}for(let Oh=0;Oh<hh.samples.length;Oh++){const bh=hh.samples[Oh];xh=Math.min(xh,rV(bh.timestamp,hh.timescale)),Vh=Math.max(Vh,rV(bh.timestamp+bh.duration,hh.timescale))}const kh=Math.max(-bh,0);return Vh>=2**31?null:Tx("cslg",0,0,[xx(kh),xx(bh),xx(Bh),xx(xh),xx(Vh)])},OV=hh=>Wx("mvex",void 0,hh.map(vV)),vV=hh=>Tx("trex",0,0,[Bx(hh.track.id),Bx(1),Bx(0),Bx(0),Bx(0)]),ZV=(hh,bh)=>Wx("moof",void 0,[RV(hh),...bh.map(oV)]),RV=hh=>Tx("mfhd",0,0,[Bx(hh)]),nV=hh=>{let bh=0,Bh=0;const xh="delta"===hh.type;return Bh|=+xh,bh|=xh?1:2,bh<<24|Bh<<16},oV=hh=>Wx("traf",void 0,[WV(hh),TV(hh),HV(hh)]),WV=hh=>{qh(hh.currentChunk);let bh=0;bh|=8,bh|=16,bh|=32,bh|=131072;const Bh=hh.currentChunk.samples[1]??hh.currentChunk.samples[0],xh={duration:Bh.timescaleUnitsToNextSample,size:Bh.size,flags:nV(Bh)};return Tx("tfhd",0,131128,[Bx(hh.track.id),Bx(xh.duration),Bx(xh.size),Bx(xh.flags)])},TV=hh=>(qh(hh.currentChunk),Tx("tfdt",1,0,[Vx(rV(hh.currentChunk.startTimestamp,hh.timescale))])),HV=hh=>{qh(hh.currentChunk);const bh=hh.currentChunk.samples.map((hh=>hh.timescaleUnitsToNextSample)),Bh=hh.currentChunk.samples.map((hh=>hh.size)),xh=hh.currentChunk.samples.map(nV),Vh=hh.currentChunk.samples.map((bh=>rV(bh.timestamp-bh.decodeTimestamp,hh.timescale))),kh=new Set(bh),Oh=new Set(Bh),vh=new Set(xh),Zh=new Set(Vh),Rh=2===vh.size&&xh[0]!==xh[1],nh=kh.size>1,oh=Oh.size>1,Wh=!Rh&&vh.size>1,Th=Zh.size>1||[...Zh].some((hh=>0!==hh));let Hh=0;return Hh|=1,Hh|=4*+Rh,Hh|=256*+nh,Hh|=512*+oh,Hh|=1024*+Wh,Hh|=2048*+Th,Tx("trun",1,Hh,[Bx(hh.currentChunk.samples.length),Bx(hh.currentChunk.offset-hh.currentChunk.moofOffset||0),Rh?Bx(xh[0]):[],hh.currentChunk.samples.map(((hh,kh)=>[nh?Bx(bh[kh]):[],oh?Bx(Bh[kh]):[],Wh?Bx(xh[kh]):[],Th?xx(Vh[kh]):[]]))])},tV=hh=>Tx("tfra",1,0,[Bx(hh.track.id),Bx(63),Bx(hh.finalizedChunks.length),hh.finalizedChunks.map((bh=>[Vx(rV(bh.samples[0].timestamp,hh.timescale)),Vx(bh.moofOffset),Bx(bh.trafIndex+1),Bx(1),Bx(1)]))]),fV=()=>Tx("mfro",0,0,[Bx(0)]),XV=()=>Wx("vtte"),KV=(hh,bh,Bh,xh,Vh)=>Wx("vttc",void 0,[null!==Vh?Wx("vsid",[xx(Vh)]):null,null!==Bh?Wx("iden",[...Eh.encode(Bh)]):null,null!==bh?Wx("ctim",[...Eh.encode(rB(bh))]):null,null!==xh?Wx("sttg",[...Eh.encode(xh)]):null,Wx("payl",[...Eh.encode(hh)])]),mV=hh=>Wx("vtta",[...Eh.encode(hh)]),wV=hh=>{const bh=[],Bh=hh.format._options.metadataFormat??"auto",xh=hh.output._metadataTags;if("mdir"===Bh||"auto"===Bh&&!hh.isQuickTime){const hh=QV(xh);hh&&bh.push(hh)}else if("mdta"===Bh){const hh=LV(xh);hh&&bh.push(hh)}else("udta"===Bh||"auto"===Bh&&hh.isQuickTime)&&lV(bh,hh.output._metadataTags);return 0===bh.length?null:Wx("udta",void 0,bh)},lV=(hh,bh)=>{for(const{key:Bh,value:xh}of Hb(bh))switch(Bh){case"title":hh.push(CV("\\xa9nam",xh));break;case"description":hh.push(CV("\\xa9des",xh));break;case"artist":hh.push(CV("\\xa9ART",xh));break;case"album":hh.push(CV("\\xa9alb",xh));break;case"albumArtist":hh.push(CV("albr",xh));break;case"genre":hh.push(CV("\\xa9gen",xh));break;case"date":hh.push(CV("\\xa9day",xh.toISOString().slice(0,10)));break;case"comment":hh.push(CV("\\xa9cmt",xh));break;case"lyrics":hh.push(CV("\\xa9lyr",xh));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Ob(Bh)}if(bh.raw)for(const Bh in bh.raw){const xh=bh.raw[Bh];null==xh||4!==Bh.length||hh.some((hh=>hh.type===Bh))||("string"===typeof xh?hh.push(CV(Bh,xh)):xh instanceof Uint8Array&&hh.push(Wx(Bh,Array.from(xh))))}},CV=(hh,bh)=>{const Bh=Eh.encode(bh);return Wx(hh,[uB(Bh.length),uB(gV("und")),Array.from(Bh)])},iV={"image/jpeg":13,"image/png":14,"image/bmp":27},YV=(hh,bh)=>{const Bh=[];for(const{key:xh,value:Vh}of Hb(hh))switch(xh){case"title":Bh.push({key:bh?"title":"\\xa9nam",value:pV(Vh)});break;case"description":Bh.push({key:bh?"description":"\\xa9des",value:pV(Vh)});break;case"artist":Bh.push({key:bh?"artist":"\\xa9ART",value:pV(Vh)});break;case"album":Bh.push({key:bh?"album":"\\xa9alb",value:pV(Vh)});break;case"albumArtist":Bh.push({key:bh?"album_artist":"aART",value:pV(Vh)});break;case"comment":Bh.push({key:bh?"comment":"\\xa9cmt",value:pV(Vh)});break;case"genre":Bh.push({key:bh?"genre":"\\xa9gen",value:pV(Vh)});break;case"beatsPerMinute":bh||Bh.push({key:"tmpo",value:Wx("data",[Bx(21),Bx(0),uB(Vh)])});break;case"lyrics":Bh.push({key:bh?"lyrics":"\\xa9lyr",value:pV(Vh)});break;case"date":Bh.push({key:bh?"date":"\\xa9day",value:pV(Vh.toISOString().slice(0,10))});break;case"images":for(const hh of Vh)"coverFront"===hh.kind&&Bh.push({key:"covr",value:Wx("data",[Bx(iV[hh.mimeType]??0),Bx(0),Array.from(hh.data)])});break;case"trackNumber":if(bh){const bh=void 0!==hh.tracksTotal?`${Vh}/${hh.tracksTotal}`:Vh.toString();Bh.push({key:"track",value:pV(bh)})}else Bh.push({key:"trkn",value:Wx("data",[Bx(0),Bx(0),uB(0),uB(Vh),uB(hh.tracksTotal??0),uB(0)])});break;case"discNumber":bh||Bh.push({key:"disc",value:Wx("data",[Bx(0),Bx(0),uB(0),uB(Vh),uB(hh.discsTotal??0),uB(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Ob(xh)}if(hh.raw)for(const xh in hh.raw){const Vh=hh.raw[xh];null==Vh||!bh&&4!==xh.length||Bh.some((hh=>hh.key===xh))||("string"===typeof Vh?Bh.push({key:xh,value:pV(Vh)}):Vh instanceof Uint8Array?Bh.push({key:xh,value:Wx("data",[Bx(0),Bx(0),Array.from(Vh)])}):Vh instanceof wb&&Bh.push({key:xh,value:Wx("data",[Bx(iV[Vh.mimeType]??0),Bx(0),Array.from(Vh.data)])}))}return Bh},QV=hh=>{const bh=YV(hh,!1);return 0===bh.length?null:Tx("meta",0,0,void 0,[Lx(!1,"mdir","","appl"),Wx("ilst",void 0,bh.map((hh=>Wx(hh.key,void 0,[hh.value]))))])},LV=hh=>{const bh=YV(hh,!0);return 0===bh.length?null:Wx("meta",void 0,[Lx(!1,"mdta",""),Tx("keys",0,0,[Bx(bh.length)],bh.map((hh=>Wx("mdta",[...Eh.encode(hh.key)])))),Wx("ilst",void 0,bh.map(((hh,bh)=>{const Bh=String.fromCharCode(...Bx(bh+1));return Wx(Bh,void 0,[hh.value])})))])},pV=hh=>Wx("data",[Bx(1),Bx(0),...Eh.encode(hh)]),dV=(hh,bh)=>{switch(hh){case"avc":return bh.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return bh}},IV={avc:hh=>hh.info.decoderConfig&&Wx("avcC",[...Uh(hh.info.decoderConfig.description)]),hevc:hh=>hh.info.decoderConfig&&Wx("hvcC",[...Uh(hh.info.decoderConfig.description)]),vp8:zx,vp9:zx,av1:hh=>Wx("av1C",QB(hh.info.decoderConfig.codec)),prores:null},JV=(hh,bh,Bh)=>{switch(hh){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return bh}if(Bh)switch(hh){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(hh){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},SV=(hh,bh)=>{switch(hh){case"aac":case"mp3":case"vorbis":return Dx;case"opus":return yx;case"flac":return Px;case"ac3":return Ux;case"eac3":return Ax;case"dts":return Mx}if(bh)switch(hh){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return jx}else switch(hh){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return rx}return null},aV={webvtt:"wvtt"},NV={webvtt:hh=>Wx("vttC",[...Eh.encode(hh.info.config.description)])},gV=hh=>{qh(3===hh.length);let bh=0;for(let Bh=0;Bh<3;Bh++)bh<<=5,bh+=hh.charCodeAt(Bh)-96;return bh};class FV{constructor(hh,bh){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,hh._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=hh,hh._setMonotonicity(bh),hh._writerAcquired=!0}start(){qh(!this.started),this.target._start(),this.started=!0}write(hh){qh(this.started&&!this.finalized),this.maybeTrackWrites(hh),this.target._write(hh,this.pos),this.pos+=hh.byteLength}seek(hh){this.pos=hh}getPos(){return this.pos}async flush(){return qh(this.started&&!this.finalized),this.target._flush()}async finalize(){qh(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(hh){if(!this.trackedWrites)return;let bh=this.getPos();if(bh<this.trackedStart){if(bh+hh.byteLength<=this.trackedStart)return;hh=hh.subarray(this.trackedStart-bh),bh=0}const Bh=bh+hh.byteLength-this.trackedStart;let xh=this.trackedWrites.byteLength;for(;xh<Bh;)xh*=2;if(xh!==this.trackedWrites.byteLength){const hh=new Uint8Array(xh);hh.set(this.trackedWrites,0),this.trackedWrites=hh}this.trackedWrites.set(hh,bh-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,bh+hh.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const hh={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,hh}}Bh(15);class sV extends Kb{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(hh){!1!==this._monotonicity&&(this._monotonicity=hh)}_dispatchWrite(hh,bh){this.onwrite?.(hh,bh),this._emit("write",{start:hh,end:bh})}slice(hh){if(!Number.isInteger(hh)||hh<0)throw new TypeError("offset must be a non-negative integer.");return new jV(this,hh)}}const qV=65536,zV=2**32;class cV extends sV{constructor(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!hh||"object"!==typeof hh)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==hh.onFinalize&&"function"!==typeof hh.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=hh,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(qV,{maxByteLength:zV})}catch{this._buffer=new ArrayBuffer(qV),this._supportsResize=!1}else this._buffer=new ArrayBuffer(qV);this._bytes=new Uint8Array(this._buffer)}_ensureSize(hh){let bh=this._buffer.byteLength;for(;bh<hh;)bh*=2;if(bh!==this._buffer.byteLength){if(bh>zV)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(bh);else{const hh=new ArrayBuffer(bh),Bh=new Uint8Array(hh);Bh.set(this._bytes,0),this._buffer=hh,this._bytes=Bh}}}_start(){}_write(hh,bh){this._ensureSize(bh+hh.byteLength),this._bytes.set(hh,bh),this._maxPos=Math.max(this._maxPos,bh+hh.byteLength),this._dispatchWrite(bh,bh+hh.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(hh,bh){return this._bytes.slice(hh,bh)}}class DV extends sV{_start(){}_write(hh,bh){this._dispatchWrite(bh,bh+hh.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class jV extends sV{constructor(hh,bh){super(),this._baseTarget=hh,this._offset=bh}_start(){}_write(hh,bh){this._baseTarget._write(hh,this._offset+bh),this._dispatchWrite(bh,bh+hh.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(hh){super._setMonotonicity(hh),this._baseTarget._setMonotonicity(hh)}}class eV{constructor(hh,bh){if(this.rootPath=hh,this.getTarget=bh,"string"!==typeof hh)throw new TypeError("rootPath must be a string.");if("function"!==typeof bh)throw new TypeError("getTarget must be a function.")}}const GV=hh=>{const bh=hh.filePos,Bh=jB(hh,9),xh=new Cb(Bh);if(4095!==xh.readBits(12))return null;xh.skipBits(1);if(0!==xh.readBits(2))return null;const Vh=xh.readBits(1),kh=xh.readBits(2)+1,Oh=xh.readBits(4);if(15===Oh)return null;xh.skipBits(1);const vh=xh.readBits(3);if(0===vh)throw new Error("ADTS frames with channel configuration 0 are not supported.");xh.skipBits(1),xh.skipBits(1),xh.skipBits(1),xh.skipBits(1);const Zh=xh.readBits(13);xh.skipBits(11);const Rh=xh.readBits(2)+1;if(1!==Rh)throw new Error("ADTS frames with more than one AAC frame are not supported.");let nh=null;return 1===Vh?hh.filePos-=2:nh=xh.readBits(16),{objectType:kh,samplingFrequencyIndex:Oh,channelConfiguration:vh,frameLength:Zh,numberOfAacFrames:Rh,crcCheck:nh,startPos:bh}},yV=57600,PV=hh=>{const bh={},Bh=hh.track;return void 0!==Bh.metadata.name&&(bh.name=Bh.metadata.name),bh},rV=function(hh,bh){const Bh=hh*bh;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Bh):Bh},UV=hh=>{if(0===hh.samples.length)return 0;let bh=1/0,Bh=-1/0;for(let xh=0;xh<hh.samples.length;xh++){const Vh=hh.samples[xh];Vh.timestamp<bh&&(bh=Vh.timestamp),Vh.timestamp+Vh.duration>Bh&&(Bh=Vh.timestamp+Vh.duration)}return bh===1/0?0:Bh-bh};class AV extends yB{constructor(hh,bh){super(hh),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new cV,this.auxWriter=new FV(this.auxTarget,!1),this.auxBoxWriter=new UB(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=kb(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=bh,this.formatOptions={...bh._options},this.isQuickTime=bh instanceof wk,this.isCmaf=bh instanceof mk,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(bh instanceof mk?1/0:1),this.auxWriter.start()}async start(){const hh=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((hh=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:hh instanceof cV)),this.boxWriter=new UB(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof cV&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const hh=await this.output._getInitTarget(),bh=new FV(hh,!0);bh.start(),this.initWriter=bh,this.initBoxWriter=new UB(bh)}const bh=this.output.tracks.some((hh=>hh.isVideoTrack()&&"avc"===hh.source._codec));{const hh=this.initBoxWriter??this.boxWriter;if(qh(hh),this.formatOptions.onFtyp&&hh.writer.startTrackingWrites(),hh.writeBox((hh=>{const bh=512;return hh.isQuickTime?Wx("ftyp",[nx("qt  "),Bx(bh),nx("qt  ")]):hh.fragmented?hh.cmaf?Wx("ftyp",[nx("iso5"),Bx(bh),nx("iso5"),nx("iso6"),nx("mp41"),nx("cmfc"),nx("dash")]):Wx("ftyp",[nx("iso5"),Bx(bh),nx("iso5"),nx("iso6"),nx("mp41")]):Wx("ftyp",[nx("isom"),Bx(bh),nx("isom"),hh.holdsAvc?nx("avc1"):[],nx("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:bh,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:bh,start:Bh}=hh.writer.stopTrackingWrites();this.formatOptions.onFtyp(bh,Bh)}this.ftypSize=hh.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Bh of this.output.tracks)if(void 0===Bh.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(qh(this.writer),qh(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fx(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Bh of this.output.tracks)Bh.isVideoTrack()&&Bh.metadata.decoderConfig?this.getVideoTrackData(Bh,Bh.metadata.primingPacket??null,{decoderConfig:Bh.metadata.decoderConfig}):Bh.isAudioTrack()&&Bh.metadata.decoderConfig&&this.getAudioTrackData(Bh,Bh.metadata.primingPacket??null,{decoderConfig:Bh.metadata.decoderConfig});hh()}allTracksAreKnown(){for(const hh of this.output.tracks)if(!hh.source._closed&&!this.trackDatas.some((bh=>bh.track===hh)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const hh=this.trackDatas.map((hh=>{if("video"===hh.type)return hh.info.decoderConfig.codec;if("audio"===hh.type)return hh.info.decoderConfig.codec;return{webvtt:"wvtt"}[hh.track.source._codec]}));return(hh=>{let bh=(hh.hasVideo?"video/":hh.hasAudio?"audio/":"application/")+(hh.isQuickTime?"quicktime":"mp4");hh.codecStrings.length>0&&(bh+=`; codecs="${[...new Set(hh.codecStrings)].join(", ")}"`);return bh})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((hh=>"video"===hh.type)),hasAudio:this.trackDatas.some((hh=>"audio"===hh.type)),codecStrings:hh})}getVideoTrackData(hh,bh,Bh){const xh=this.trackDatas.find((bh=>bh.track===hh));if(xh)return xh;gB(Bh,hh.source._codec),qh(Bh),qh(Bh.decoderConfig);const Vh={...Bh.decoderConfig};qh(void 0!==Vh.codedWidth),qh(void 0!==Vh.codedHeight);let kh=!1;if("avc"!==hh.source._codec||Vh.description){if("hevc"===hh.source._codec&&!Vh.description){if(!bh)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const hh=Pb(bh.data);if(!hh)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Vh.description=(hh=>{const bh=[];bh.push(hh.configurationVersion),bh.push((3&hh.generalProfileSpace)<<6|(1&hh.generalTierFlag)<<5|31&hh.generalProfileIdc),bh.push(hh.generalProfileCompatibilityFlags>>>24&255),bh.push(hh.generalProfileCompatibilityFlags>>>16&255),bh.push(hh.generalProfileCompatibilityFlags>>>8&255),bh.push(255&hh.generalProfileCompatibilityFlags),bh.push(...hh.generalConstraintIndicatorFlags),bh.push(255&hh.generalLevelIdc),bh.push(240|hh.minSpatialSegmentationIdc>>8&15),bh.push(255&hh.minSpatialSegmentationIdc),bh.push(252|3&hh.parallelismType),bh.push(252|3&hh.chromaFormatIdc),bh.push(248|7&hh.bitDepthLumaMinus8),bh.push(248|7&hh.bitDepthChromaMinus8),bh.push(hh.avgFrameRate>>8&255),bh.push(255&hh.avgFrameRate),bh.push((3&hh.constantFrameRate)<<6|(7&hh.numTemporalLayers)<<3|(1&hh.temporalIdNested)<<2|3&hh.lengthSizeMinusOne),bh.push(255&hh.arrays.length);for(const Bh of hh.arrays){bh.push((1&Bh.arrayCompleteness)<<7|63&Bh.nalUnitType),bh.push(Bh.nalUnits.length>>8&255),bh.push(255&Bh.nalUnits.length);for(const hh of Bh.nalUnits){bh.push(hh.length>>8&255),bh.push(255&hh.length);for(let Bh=0;Bh<hh.length;Bh++)bh.push(hh[Bh])}}return new Uint8Array(bh)})(hh),kh=!0}}else{if(!bh)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const hh=Db(bh.data);if(!hh)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Vh.description=(hh=>{const bh=[];bh.push(hh.configurationVersion),bh.push(hh.avcProfileIndication),bh.push(hh.profileCompatibility),bh.push(hh.avcLevelIndication),bh.push(252|3&hh.lengthSizeMinusOne),bh.push(224|31&hh.sequenceParameterSets.length);for(const Bh of hh.sequenceParameterSets){const hh=Bh.byteLength;bh.push(hh>>8),bh.push(255&hh);for(let xh=0;xh<hh;xh++)bh.push(Bh[xh])}bh.push(hh.pictureParameterSets.length);for(const Bh of hh.pictureParameterSets){const hh=Bh.byteLength;bh.push(hh>>8),bh.push(255&hh);for(let xh=0;xh<hh;xh++)bh.push(Bh[xh])}if((100===hh.avcProfileIndication||110===hh.avcProfileIndication||122===hh.avcProfileIndication||144===hh.avcProfileIndication)&&null!==hh.chromaFormat){qh(null!==hh.bitDepthLumaMinus8),qh(null!==hh.bitDepthChromaMinus8),qh(null!==hh.sequenceParameterSetExt),bh.push(252|3&hh.chromaFormat),bh.push(248|7&hh.bitDepthLumaMinus8),bh.push(248|7&hh.bitDepthChromaMinus8),bh.push(hh.sequenceParameterSetExt.length);for(const Bh of hh.sequenceParameterSetExt){const hh=Bh.byteLength;bh.push(hh>>8),bh.push(255&hh);for(let xh=0;xh<hh;xh++)bh.push(Bh[xh])}}return new Uint8Array(bh)})(hh),kh=!0}const Oh=((hh,bh)=>{const Bh=hh<0?-1:1;let xh=0,Vh=1,kh=1,Oh=0,vh=hh=Math.abs(hh);for(;;){const hh=Math.floor(vh),Zh=hh*kh+xh,Rh=hh*Oh+Vh;if(Rh>bh)return{num:Bh*kh,den:Oh};if(xh=kh,Vh=Oh,kh=Zh,Oh=Rh,vh=1/(vh-hh),!isFinite(vh))break}return{num:Bh*kh,den:Oh}})(1/(hh.metadata.frameRate??yV),1e6).den,vh=Vh.displayAspectWidth,Zh=Vh.displayAspectHeight,Rh=void 0===vh||void 0===Zh?{num:1,den:1}:fb({num:vh*Vh.codedHeight,den:Zh*Vh.codedWidth}),nh="ap4h"===Vh.codec||"ap4x"===Vh.codec,oh={muxer:this,track:hh,type:"video",info:{width:Vh.codedWidth,height:Vh.codedHeight,pixelAspectRatio:Rh,decoderConfig:Vh,requiresAnnexBTransformation:kh,hasAlphaChannel:nh},timescale:Oh,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:hh.source._nominalBitrate??hh.metadata.averageBitrate??0,maxBitrate:hh.source._nominalBitrate??hh.metadata.bitrate??0};return this.trackDatas.push(oh),this.trackDatas.sort(((hh,bh)=>hh.track.id-bh.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),oh}getAudioTrackData(hh,bh,Bh){const xh=this.trackDatas.find((bh=>bh.track===hh));if(xh)return xh;sB(Bh,hh.source._codec),qh(Bh),qh(Bh.decoderConfig);const Vh={...Bh.decoderConfig};let kh=!1;if("aac"===hh.source._codec&&!Vh.description){if(!bh)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const hh=GV(cB.tempFromBytes(bh.data));if(!hh)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Bh=ib[hh.samplingFrequencyIndex],xh=Yb[hh.channelConfiguration];if(void 0===Bh||void 0===xh)throw new Error("Invalid ADTS frame header.");Vh.description=Qb({objectType:hh.objectType,outputSampleRate:Bh,outputNumberOfChannels:xh}),kh=!0}if(!bh){if("ac3"===hh.source._codec||"eac3"===hh.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===hh.source._codec)throw new Error("DTS requires a priming packet.")}const Oh={muxer:this,track:hh,type:"audio",info:{numberOfChannels:Bh.decoderConfig.numberOfChannels,sampleRate:Bh.decoderConfig.sampleRate,decoderConfig:Vh,requiresPcmTransformation:!this.isFragmented&&KB.includes(hh.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:kh,primingPacket:bh},timescale:Vh.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:hh.source._nominalBitrate??hh.metadata.averageBitrate??0,maxBitrate:hh.source._nominalBitrate??hh.metadata.bitrate??0};return this.trackDatas.push(Oh),this.trackDatas.sort(((hh,bh)=>hh.track.id-bh.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Oh}getSubtitleTrackData(hh,bh){const Bh=this.trackDatas.find((bh=>bh.track===hh));if(Bh)return Bh;qB(bh),qh(bh),qh(bh.config);const xh={muxer:this,track:hh,type:"subtitle",info:{config:bh.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:hh.source._nominalBitrate??hh.metadata.averageBitrate??0,maxBitrate:hh.source._nominalBitrate??hh.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(xh),this.trackDatas.sort(((hh,bh)=>hh.track.id-bh.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xh}async addEncodedVideoPacket(hh,bh,Bh){const xh=await this.mutex.acquire();try{const xh=this.getVideoTrackData(hh,bh,Bh);let Vh=bh.data;if(xh.info.requiresAnnexBTransformation){const hh=[...sb(Vh)].map((hh=>Vh.subarray(hh.offset,hh.offset+hh.length)));if(0===hh.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Vh=cb(hh,4)}this.validateTimestamp(xh.track,bh.timestamp,"key"===bh.type);const kh=this.createSampleForTrack(xh,Vh,bh.timestamp,bh.duration,bh.type);await this.registerSample(xh,kh)}finally{xh()}}async addEncodedAudioPacket(hh,bh,Bh){const xh=await this.mutex.acquire();try{const xh=this.getAudioTrackData(hh,bh,Bh);let Vh=bh.data;if(xh.info.requiresAdtsStripping){const hh=GV(cB.tempFromBytes(Vh));if(!hh)throw new Error("Expected ADTS frame, didn\'t get one.");const bh=null===hh.crcCheck?7:9;Vh=Vh.subarray(bh)}this.validateTimestamp(xh.track,bh.timestamp,"key"===bh.type);let kh=bh.timestamp,Oh=bh.duration;if(xh.info.requiresPcmTransformation){const hh=pB(xh.info.decoderConfig.codec).sampleSize*xh.info.numberOfChannels;if(Oh=Vh.byteLength/hh/xh.info.sampleRate,null!==xh.info.expectedNextPcmPacketTimestamp){const hh=kh-xh.info.expectedNextPcmPacketTimestamp;if(hh<.01)kh=xh.info.expectedNextPcmPacketTimestamp;else{const bh=await this.padWithSilence(xh,xh.info.expectedNextPcmPacketTimestamp,hh);kh=xh.info.expectedNextPcmPacketTimestamp+bh}}xh.info.expectedNextPcmPacketTimestamp=kh+Oh}const vh=this.createSampleForTrack(xh,Vh,kh,Oh,bh.type);await this.registerSample(xh,vh)}finally{xh()}}async padWithSilence(hh,bh,Bh){const xh=rV(Bh,hh.timescale);if(Bh=xh/hh.timescale,xh>0){const{sampleSize:Vh,silentValue:kh}=pB(hh.info.decoderConfig.codec),Oh=xh*hh.info.numberOfChannels,vh=new Uint8Array(Vh*Oh).fill(kh),Zh=this.createSampleForTrack(hh,new Uint8Array(vh.buffer),bh,Bh,"key");await this.registerSample(hh,Zh)}return Bh}async addSubtitleCue(hh,bh,Bh){const xh=await this.mutex.acquire();try{const xh=this.getSubtitleTrackData(hh,Bh);this.validateTimestamp(xh.track,bh.timestamp,!0),"webvtt"===hh.source._codec&&(xh.cueQueue.push(bh),await this.processWebVTTCues(xh,bh.timestamp))}finally{xh()}}async processWebVTTCues(hh,bh){for(;hh.cueQueue.length>0;){hh.lastCueEndTimestamp??=Math.min(0,hh.cueQueue[0].timestamp);const Bh=new Set([]);for(const Zh of hh.cueQueue)qh(Zh.timestamp<=bh),qh(hh.lastCueEndTimestamp<=Zh.timestamp+Zh.duration),Bh.add(Math.max(Zh.timestamp,hh.lastCueEndTimestamp)),Bh.add(Zh.timestamp+Zh.duration);const xh=[...Bh].sort(((hh,bh)=>hh-bh)),Vh=xh[0],kh=xh[1]??Vh;if(bh<kh)break;if(hh.lastCueEndTimestamp<Vh){this.auxWriter.seek(0);const bh=XV();this.auxBoxWriter.writeBox(bh);const Bh=this.auxTarget._getSlice(0,this.auxWriter.getPos()),xh=this.createSampleForTrack(hh,Bh,hh.lastCueEndTimestamp,Vh-hh.lastCueEndTimestamp,"key");await this.registerSample(hh,xh),hh.lastCueEndTimestamp=Vh}this.auxWriter.seek(0);for(let bh=0;bh<hh.cueQueue.length;bh++){const Bh=hh.cueQueue[bh];if(Bh.timestamp>=kh)break;PB.lastIndex=0;const xh=PB.test(Bh.text),Oh=Bh.timestamp+Bh.duration;let vh=hh.cueToSourceId.get(Bh);if(void 0===vh&&kh<Oh&&(vh=hh.nextSourceId++,hh.cueToSourceId.set(Bh,vh)),Bh.notes){const hh=mV(Bh.notes);this.auxBoxWriter.writeBox(hh)}const Zh=KV(Bh.text,xh?Vh:null,Bh.identifier??null,Bh.settings??null,vh??null);this.auxBoxWriter.writeBox(Zh),Oh===kh&&hh.cueQueue.splice(bh--,1)}const Oh=this.auxTarget._getSlice(0,this.auxWriter.getPos()),vh=this.createSampleForTrack(hh,Oh,Vh,kh-Vh,"key");await this.registerSample(hh,vh),hh.lastCueEndTimestamp=kh}}createSampleForTrack(hh,bh,Bh,xh,Vh){return{timestamp:Bh,decodeTimestamp:Bh,duration:xh,data:bh,size:bh.byteLength,type:Vh,timescaleUnitsToNextSample:rV(xh,hh.timescale)}}processTimestamps(hh,bh){if(0===hh.timestampProcessingQueue.length)return;if("audio"===hh.type&&hh.info.requiresPcmTransformation){qh(!this.isFragmented),hh.startTimestampOffset??=hh.timestampProcessingQueue[0].timestamp;let bh=0;for(let Bh=0;Bh<hh.timestampProcessingQueue.length;Bh++){const xh=hh.timestampProcessingQueue[Bh];bh+=rV(xh.duration,hh.timescale)}if(0===hh.timeToSampleTable.length)hh.timeToSampleTable.push({sampleCount:bh,sampleDelta:1});else{Gh(hh.timeToSampleTable).sampleCount+=bh}return void(hh.timestampProcessingQueue.length=0)}const Bh=hh.timestampProcessingQueue.map((hh=>hh.timestamp)).sort(((hh,bh)=>hh-bh));this.isFragmented?hh.startTimestampOffset??=Math.min(Bh[0],0):hh.startTimestampOffset??=Bh[0];for(let xh=0;xh<hh.timestampProcessingQueue.length;xh++){const bh=hh.timestampProcessingQueue[xh];bh.decodeTimestamp=Bh[xh];const Vh=rV(bh.timestamp-bh.decodeTimestamp,hh.timescale),kh=rV(bh.duration,hh.timescale);if(null!==hh.lastTimescaleUnits){qh(hh.lastSample);const Bh=rV(bh.decodeTimestamp,hh.timescale,!1),xh=Math.round(Bh-hh.lastTimescaleUnits);if(qh(xh>=0),hh.lastTimescaleUnits+=xh,hh.lastSample.timescaleUnitsToNextSample=xh,!this.isFragmented){let bh=Gh(hh.timeToSampleTable);if(qh(bh),1===bh.sampleCount){bh.sampleDelta=xh;const Bh=hh.timeToSampleTable[hh.timeToSampleTable.length-2];Bh&&Bh.sampleDelta===xh&&(Bh.sampleCount++,hh.timeToSampleTable.pop(),bh=Bh)}else bh.sampleDelta!==xh&&(bh.sampleCount--,hh.timeToSampleTable.push(bh={sampleCount:1,sampleDelta:xh}));bh.sampleDelta===kh?bh.sampleCount++:hh.timeToSampleTable.push({sampleCount:1,sampleDelta:kh});const Bh=Gh(hh.compositionTimeOffsetTable);qh(Bh),Bh.sampleCompositionTimeOffset===Vh?Bh.sampleCount++:hh.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Vh})}}else hh.lastTimescaleUnits=rV(bh.decodeTimestamp,hh.timescale,!1),this.isFragmented||(hh.timeToSampleTable.push({sampleCount:1,sampleDelta:kh}),hh.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Vh}));hh.lastSample=bh}if(hh.timestampProcessingQueue.length=0,qh(hh.lastSample),qh(null!==hh.lastTimescaleUnits),void 0!==bh&&0===hh.lastSample.timescaleUnitsToNextSample){qh("key"===bh.type);const Bh=rV(bh.timestamp,hh.timescale,!1),xh=Math.round(Bh-hh.lastTimescaleUnits);hh.lastSample.timescaleUnitsToNextSample=xh}}async registerSample(hh,bh){"key"===bh.type&&this.processTimestamps(hh,bh),hh.timestampProcessingQueue.push(bh),this.isFragmented?(hh.sampleQueue.push(bh),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(hh,bh):await this.addSampleToTrack(hh,bh)}async addSampleToTrack(hh,bh){if(!this.isFragmented&&(hh.samples.push(bh),"reserve"===this.fastStart)){const bh=hh.track.metadata.maximumPacketCount;if(qh(void 0!==bh),hh.samples.length>bh)throw new Error(`Track #${hh.track.id} has already reached the maximum packet count (${bh}). Either add less packets or increase the maximum packet count.`)}let Bh=!1;if(hh.currentChunk){hh.currentChunk.startTimestamp=Math.min(hh.currentChunk.startTimestamp,bh.timestamp);const xh=bh.timestamp-hh.currentChunk.startTimestamp;if(this.isFragmented){const Vh=this.trackDatas.every((Bh=>{if(hh===Bh)return"key"===bh.type;const xh=Bh.sampleQueue[0];return xh?"key"===xh.type:Bh.closed}));xh>=this.minimumFragmentDuration&&Vh&&bh.timestamp>this.maxWrittenTimestamp&&(Bh=!0,await this.finalizeFragment())}else Bh=xh>=.5}else Bh=!0;Bh&&(hh.currentChunk&&await this.finalizeCurrentChunk(hh),hh.currentChunk={startTimestamp:bh.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),qh(hh.currentChunk),hh.currentChunk.samples.push(bh),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,bh.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,bh.timestamp+bh.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,bh.timestamp))}async finalizeCurrentChunk(hh){if(qh(!this.isFragmented),qh(this.writer),!hh.currentChunk)return;hh.finalizedChunks.push(hh.currentChunk),this.finalizedChunks.push(hh.currentChunk);let bh=hh.currentChunk.samples.length;if("audio"===hh.type&&hh.info.requiresPcmTransformation&&(bh=hh.currentChunk.samples.reduce(((bh,Bh)=>bh+rV(Bh.duration,hh.timescale)),0)),0!==hh.compactlyCodedChunkTable.length&&Gh(hh.compactlyCodedChunkTable).samplesPerChunk===bh||hh.compactlyCodedChunkTable.push({firstChunk:hh.finalizedChunks.length,samplesPerChunk:bh}),"in-memory"!==this.fastStart){hh.currentChunk.offset=this.writer.getPos();for(const bh of hh.currentChunk.samples)qh(bh.data),this.writer.write(bh.data),bh.data=null;await this.writer.flush()}else hh.currentChunk.offset=0}async interleaveSamples(){let hh=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(qh(this.isFragmented),hh||this.allTracksAreKnown())hh:for(;;){let bh=null,Bh=1/0;for(const Vh of this.trackDatas){if(!hh&&0===Vh.sampleQueue.length&&!Vh.closed)break hh;Vh.sampleQueue.length>0&&Vh.sampleQueue[0].timestamp<Bh&&(bh=Vh,Bh=Vh.sampleQueue[0].timestamp)}if(!bh)break;const xh=bh.sampleQueue.shift();await this.addSampleToTrack(bh,xh)}}async finalizeFragment(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(qh(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const hh=this.initBoxWriter??this.boxWriter;qh(hh),this.formatOptions.onMoov&&hh.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const bh=Xx(this);if(hh.writeBox(bh),this.formatOptions.onMoov){const{data:bh,start:Bh}=hh.writer.stopTrackingWrites();this.formatOptions.onMoov(bh,Bh)}if(this.isCmaf){qh(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new UB(this.writer);const hh=this.boxWriter.measureBox(Hx()),bh=this.boxWriter.measureBox(tx(this,0));this.segmentHeaderSize=hh+bh,this.writer.seek(this.segmentHeaderSize)}}qh(this.writer),qh(this.boxWriter);const bh=this.trackDatas.filter((hh=>hh.currentChunk));if(0===bh.length)return void(hh&&await this.writer.flush());const Bh=this.nextFragmentNumber++,xh=ZV(Bh,bh),Vh=this.writer.getPos(),kh=Vh+this.boxWriter.measureBox(xh);let Oh=kh+8,vh=1/0;for(let Wh=0;Wh<bh.length;Wh++){const hh=bh[Wh];qh(hh.currentChunk),qh(null!==hh.startTimestampOffset),hh.currentChunk.offset=Oh,hh.currentChunk.moofOffset=Vh,hh.currentChunk.trafIndex=Wh,hh.currentChunk.startTimestamp-=hh.startTimestampOffset;for(const bh of hh.currentChunk.samples)Oh+=bh.size,bh.timestamp-=hh.startTimestampOffset,bh.decodeTimestamp-=hh.startTimestampOffset;vh=Math.min(vh,hh.currentChunk.startTimestamp)}const Zh=Oh-kh,Rh=Zh>=2**32;if(Rh)for(const Wh of bh)Wh.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const nh=ZV(Bh,bh);if(this.boxWriter.writeBox(nh),this.formatOptions.onMoof){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(hh,bh,vh)}qh(this.writer.getPos()===kh),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const oh=fx(Rh);oh.size=Zh,this.boxWriter.writeBox(oh),this.writer.seek(kh+(Rh?16:8));for(const Wh of bh)for(const hh of Wh.currentChunk.samples)this.writer.write(hh.data),hh.data=null;if(this.formatOptions.onMdat){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(hh,bh)}for(const Wh of bh)Wh.finalizedChunks.push(Wh.currentChunk),this.finalizedChunks.push(Wh.currentChunk),Wh.currentChunk=null;hh&&await this.writer.flush()}async registerSampleFastStartReserve(hh,bh){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(hh,bh)):hh.sampleQueue.push(bh)}async createFastStartReserveMdat(){qh(this.writer),qh(this.boxWriter),this.ensureOneEnabledTrack();const hh=Xx(this),bh=this.boxWriter.measureBox(hh)+this.computeSampleTableSizeUpperBound()+4096;qh(null!==this.ftypSize),this.writer.seek(this.ftypSize+bh),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fx(!0),this.boxWriter.writeBox(this.mdat);for(const Bh of this.trackDatas){for(const hh of Bh.sampleQueue)await this.addSampleToTrack(Bh,hh);Bh.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){qh("reserve"===this.fastStart);let hh=0;for(const bh of this.trackDatas){const Bh=bh.track.metadata.maximumPacketCount;qh(void 0!==Bh),hh+=8*Math.ceil(2/3*Bh),hh+=4*Bh,hh+=8*Math.ceil(2/3*Bh),hh+=12*Math.ceil(2/3*Bh),hh+=4*Bh,hh+=8*Bh}return hh}async onTrackClose(hh){const bh=await this.mutex.acquire(),Bh=this.trackDatas.find((bh=>bh.track===hh));Bh&&(Bh.closed=!0,"subtitle"===Bh.type&&"webvtt"===hh.source._codec&&await this.processWebVTTCues(Bh,1/0),this.processTimestamps(Bh)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),bh()}ensureOneEnabledTrack(){for(const hh of["video","audio","subtitle"]){const bh=this.trackDatas.filter((bh=>bh.type===hh));if(0===bh.length)continue;if(!bh.some((hh=>!1!==hh.track.metadata.disposition?.default))){const hh=bh[0];hh.track.metadata.disposition={...hh.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){qh(this.isFragmented);const hh=await this.mutex.acquire();try{for(const hh of this.trackDatas)"subtitle"===hh.type&&"webvtt"===hh.track.source._codec&&await this.processWebVTTCues(hh,1/0),this.processTimestamps(hh);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{hh()}}async finalize(){const hh=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Bh of this.trackDatas)Bh.closed=!0,"subtitle"===Bh.type&&"webvtt"===Bh.track.source._codec&&await this.processWebVTTCues(Bh,1/0),this.processTimestamps(Bh);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Bh of this.trackDatas){await this.finalizeCurrentChunk(Bh);const hh=UV(Bh);if(hh>0){let bh=0;for(const hh of Bh.samples)bh+=hh.size;Bh.avgBitrate=Math.round(8*bh/hh)}else Bh.avgBitrate=0;let bh=0,xh=0,Vh=0;for(let kh=0;kh<Bh.samples.length;kh++){const hh=Bh.samples[kh];for(xh+=hh.size;hh.decodeTimestamp-Bh.samples[bh].decodeTimestamp>=1;)xh-=Bh.samples[bh].size,bh++;Vh=Math.max(Vh,xh)}if(Bh.maxBitrate=8*Vh,null!==Bh.startTimestampOffset)for(let kh=0;kh<Bh.samples.length;kh++){const hh=Bh.samples[kh];hh.timestamp-=Bh.startTimestampOffset,hh.decodeTimestamp-=Bh.startTimestampOffset}}if(qh(this.writer),qh(this.boxWriter),"in-memory"===this.fastStart){let hh;this.mdat=fx(!1);for(let Bh=0;Bh<2;Bh++){const bh=Xx(this),Bh=this.boxWriter.measureBox(bh);hh=this.boxWriter.measureBox(this.mdat);let xh=this.writer.getPos()+Bh+hh;for(const Vh of this.finalizedChunks){Vh.offset=xh;for(const{data:bh}of Vh.samples)qh(bh),xh+=bh.byteLength,hh+=bh.byteLength}if(xh<2**32)break;hh>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const bh=Xx(this);if(this.boxWriter.writeBox(bh),this.formatOptions.onMoov){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(hh,bh)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=hh,this.boxWriter.writeBox(this.mdat);for(const Bh of this.finalizedChunks)for(const hh of Bh.samples)qh(hh.data),this.writer.write(hh.data),hh.data=null;if(this.formatOptions.onMdat){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(hh,bh)}}else if(this.isFragmented)if(this.isCmaf){const hh=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Hx()),this.boxWriter.writeBox(tx(this,hh))}else{const hh=this.writer.getPos(),Bh=(bh=this.trackDatas,Wx("mfra",void 0,[...bh.map(tV),fV()]));this.boxWriter.writeBox(Bh);const xh=this.writer.getPos()-hh;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(xh)}else{qh(this.mdat);const hh=this.boxWriter.offsets.get(this.mdat);qh(void 0!==hh);const bh=this.writer.getPos()-hh;if(this.mdat.size=bh,this.mdat.largeSize=bh>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(hh,bh)}const Bh=Xx(this);if("reserve"===this.fastStart){qh(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Bh);const hh=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:hh})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Bh);if(this.formatOptions.onMoov){const{data:hh,start:bh}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(hh,bh)}}var bh;hh()}}var MV;!function(hh){hh[hh.EBML=440786851]="EBML",hh[hh.EBMLVersion=17030]="EBMLVersion",hh[hh.EBMLReadVersion=17143]="EBMLReadVersion",hh[hh.EBMLMaxIDLength=17138]="EBMLMaxIDLength",hh[hh.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",hh[hh.DocType=17026]="DocType",hh[hh.DocTypeVersion=17031]="DocTypeVersion",hh[hh.DocTypeReadVersion=17029]="DocTypeReadVersion",hh[hh.Void=236]="Void",hh[hh.Segment=408125543]="Segment",hh[hh.SeekHead=290298740]="SeekHead",hh[hh.Seek=19899]="Seek",hh[hh.SeekID=21419]="SeekID",hh[hh.SeekPosition=21420]="SeekPosition",hh[hh.Duration=17545]="Duration",hh[hh.Info=357149030]="Info",hh[hh.TimestampScale=2807729]="TimestampScale",hh[hh.MuxingApp=19840]="MuxingApp",hh[hh.WritingApp=22337]="WritingApp",hh[hh.Tracks=374648427]="Tracks",hh[hh.TrackEntry=174]="TrackEntry",hh[hh.TrackNumber=215]="TrackNumber",hh[hh.TrackUID=29637]="TrackUID",hh[hh.TrackType=131]="TrackType",hh[hh.FlagEnabled=185]="FlagEnabled",hh[hh.FlagDefault=136]="FlagDefault",hh[hh.FlagForced=21930]="FlagForced",hh[hh.FlagOriginal=21934]="FlagOriginal",hh[hh.FlagHearingImpaired=21931]="FlagHearingImpaired",hh[hh.FlagVisualImpaired=21932]="FlagVisualImpaired",hh[hh.FlagCommentary=21935]="FlagCommentary",hh[hh.FlagLacing=156]="FlagLacing",hh[hh.Name=21358]="Name",hh[hh.Language=2274716]="Language",hh[hh.LanguageBCP47=2274717]="LanguageBCP47",hh[hh.CodecID=134]="CodecID",hh[hh.CodecPrivate=25506]="CodecPrivate",hh[hh.CodecDelay=22186]="CodecDelay",hh[hh.SeekPreRoll=22203]="SeekPreRoll",hh[hh.DefaultDuration=2352003]="DefaultDuration",hh[hh.Video=224]="Video",hh[hh.PixelWidth=176]="PixelWidth",hh[hh.PixelHeight=186]="PixelHeight",hh[hh.DisplayWidth=21680]="DisplayWidth",hh[hh.DisplayHeight=21690]="DisplayHeight",hh[hh.DisplayUnit=21682]="DisplayUnit",hh[hh.AlphaMode=21440]="AlphaMode",hh[hh.Audio=225]="Audio",hh[hh.SamplingFrequency=181]="SamplingFrequency",hh[hh.Channels=159]="Channels",hh[hh.BitDepth=25188]="BitDepth",hh[hh.SimpleBlock=163]="SimpleBlock",hh[hh.BlockGroup=160]="BlockGroup",hh[hh.Block=161]="Block",hh[hh.BlockAdditions=30113]="BlockAdditions",hh[hh.BlockMore=166]="BlockMore",hh[hh.BlockAdditional=165]="BlockAdditional",hh[hh.BlockAddID=238]="BlockAddID",hh[hh.BlockDuration=155]="BlockDuration",hh[hh.ReferenceBlock=251]="ReferenceBlock",hh[hh.Cluster=524531317]="Cluster",hh[hh.Timestamp=231]="Timestamp",hh[hh.Cues=475249515]="Cues",hh[hh.CuePoint=187]="CuePoint",hh[hh.CueTime=179]="CueTime",hh[hh.CueTrackPositions=183]="CueTrackPositions",hh[hh.CueTrack=247]="CueTrack",hh[hh.CueClusterPosition=241]="CueClusterPosition",hh[hh.Colour=21936]="Colour",hh[hh.MatrixCoefficients=21937]="MatrixCoefficients",hh[hh.TransferCharacteristics=21946]="TransferCharacteristics",hh[hh.Primaries=21947]="Primaries",hh[hh.Range=21945]="Range",hh[hh.Projection=30320]="Projection",hh[hh.ProjectionType=30321]="ProjectionType",hh[hh.ProjectionPoseYaw=30323]="ProjectionPoseYaw",hh[hh.ProjectionPosePitch=30324]="ProjectionPosePitch",hh[hh.ProjectionPoseRoll=30325]="ProjectionPoseRoll",hh[hh.Attachments=423732329]="Attachments",hh[hh.AttachedFile=24999]="AttachedFile",hh[hh.FileDescription=18046]="FileDescription",hh[hh.FileName=18030]="FileName",hh[hh.FileMediaType=18016]="FileMediaType",hh[hh.FileData=18012]="FileData",hh[hh.FileUID=18094]="FileUID",hh[hh.Chapters=272869232]="Chapters",hh[hh.Tags=307544935]="Tags",hh[hh.Tag=29555]="Tag",hh[hh.Targets=25536]="Targets",hh[hh.TargetTypeValue=26826]="TargetTypeValue",hh[hh.TargetType=25546]="TargetType",hh[hh.TagTrackUID=25541]="TagTrackUID",hh[hh.TagEditionUID=25545]="TagEditionUID",hh[hh.TagChapterUID=25540]="TagChapterUID",hh[hh.TagAttachmentUID=25542]="TagAttachmentUID",hh[hh.SimpleTag=26568]="SimpleTag",hh[hh.TagName=17827]="TagName",hh[hh.TagLanguage=17530]="TagLanguage",hh[hh.TagString=17543]="TagString",hh[hh.TagBinary=17541]="TagBinary",hh[hh.ContentEncodings=28032]="ContentEncodings",hh[hh.ContentEncoding=25152]="ContentEncoding",hh[hh.ContentEncodingOrder=20529]="ContentEncodingOrder",hh[hh.ContentEncodingScope=20530]="ContentEncodingScope",hh[hh.ContentCompression=20532]="ContentCompression",hh[hh.ContentCompAlgo=16980]="ContentCompAlgo",hh[hh.ContentCompSettings=16981]="ContentCompSettings",hh[hh.ContentEncryption=20533]="ContentEncryption"}(MV||(MV={}));MV.EBML,MV.Segment,MV.SeekHead,MV.Info,MV.Cluster,MV.Tracks,MV.Cues,MV.Attachments,MV.Chapters,MV.Tags;const EV=new Uint32Array(256);for(let ck=0;ck<256;ck++){let hh=ck<<24;for(let bh=0;bh<8;bh++)hh=2147483648&hh?hh<<1^79764919:hh<<1;EV[ck]=hh>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const uV=new Uint32Array(256);for(let ck=0;ck<256;ck++){let hh=ck<<24;for(let bh=0;bh<8;bh++)hh=2147483648&hh?hh<<1^79764919:hh<<1;uV[ck]=hh>>>0&4294967295}const hk=hh=>{let bh=4294967295;for(let Bh=0;Bh<hh.length;Bh++){const xh=hh[Bh];bh=(bh<<8^uV[bh>>>24^xh])>>>0}return bh},bk=new Uint8Array(16);{const hh=Ah(bk);bk[0]=0,hh.setUint16(1,45069,!1),hh.setUint16(3,1,!1),bk[5]=193,bk[6]=0,bk[7]=0,hh.setUint16(8,1,!1),hh.setUint16(10,61440,!1),hh.setUint32(12,hk(bk.subarray(0,12)),!1)}const Bk=new Uint8Array(0);class xk{constructor(hh,bh,Bh,xh){let Vh=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,kh=arguments.length>5?arguments[5]:void 0,Oh=arguments.length>6?arguments[6]:void 0;if(this.data=hh,this.type=bh,this.timestamp=Bh,this.duration=xh,this.sequenceNumber=Vh,hh===Bk&&void 0===kh)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===kh&&(kh=hh.byteLength),!(hh instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==bh&&"delta"!==bh)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Bh))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(xh)||xh<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Vh))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(kh)||kh<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Oh&&("object"!==typeof Oh||!Oh))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Oh?.alpha&&!(Oh.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Oh?.alphaByteLength&&(!Number.isInteger(Oh.alphaByteLength)||Oh.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=kh,this.sideData=Oh??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Bk}get microsecondTimestamp(){return Math.trunc(ob*this.timestamp)}get microsecondDuration(){return Math.trunc(ob*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:hh,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(hh,bh){if(!(hh instanceof EncodedVideoChunk||hh instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Bh=new Uint8Array(hh.byteLength);return hh.copyTo(Bh),new xk(Bh,hh.type,hh.timestamp/1e6,(hh.duration??0)/1e6,void 0,void 0,bh)}clone(hh){if(void 0!==hh&&("object"!==typeof hh||null===hh))throw new TypeError("options, when provided, must be an object.");if(void 0!==hh?.data&&!(hh.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==hh?.type&&"key"!==hh.type&&"delta"!==hh.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==hh?.timestamp&&!Number.isFinite(hh.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==hh?.duration&&!Number.isFinite(hh.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==hh?.sequenceNumber&&!Number.isFinite(hh.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==hh?.sideData&&("object"!==typeof hh.sideData||null===hh.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new xk(hh?.data??this.data,hh?.type??this.type,hh?.timestamp??this.timestamp,hh?.duration??this.duration,hh?.sequenceNumber??this.sequenceNumber,this.byteLength,hh?.sideData??this.sideData)}}var Vk;!function(hh){hh[hh.PCM=1]="PCM",hh[hh.IEEE_FLOAT=3]="IEEE_FLOAT",hh[hh.ALAW=6]="ALAW",hh[hh.MULAW=7]="MULAW",hh[hh.EXTENSIBLE=65534]="EXTENSIBLE"}(Vk||(Vk={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let kk=-1/0,Ok=-1/0,vk=null;"undefined"!==typeof FinalizationRegistry&&(vk=new FinalizationRegistry((hh=>{const bh=performance.now();"video"===hh.type?(bh-kk>=1e3&&(Jb._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),kk=bh),"undefined"!==typeof VideoFrame&&hh.data instanceof VideoFrame&&hh.data.close()):(bh-Ok>=1e3&&(Jb._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Ok=bh),"undefined"!==typeof AudioData&&hh.data instanceof AudioData&&hh.data.close())})));const Zk=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Zk);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Rk{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(hh){}close(){if(this._closingPromise)return;const hh=this._connectedTrack;if(!hh)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===hh.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==hh.output.state&&"finalized"!==hh.output.state&&hh.output._muxer.onTrackClose(hh)})()}async _flushOrWaitForOngoingClose(hh){return this._closingPromise??=(async()=>{await this._flushAndClose(hh),this._closed=!0})()}}class nk extends Rk{constructor(hh){if(super(),!XB.includes(hh))throw new TypeError(`Invalid video codec \'${hh}\'. Must be one of: ${XB.join(", ")}.`);this._codec=hh}}const Wk=(hh,bh)=>{if(hh.metadata.hasOnlyKeyPackets&&"key"!==bh.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Tk extends nk{constructor(hh){super(hh)}add(hh,bh){if(!(hh instanceof xk))throw new TypeError("packet must be an EncodedPacket.");if(hh.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==bh&&(!bh||"object"!==typeof bh))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Wk(this._connectedTrack,hh),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,hh,bh)}}class Hk extends Rk{constructor(hh){if(super(),!wB.includes(hh))throw new TypeError(`Invalid audio codec \'${hh}\'. Must be one of: ${wB.join(", ")}.`);this._codec=hh}}class tk extends Rk{constructor(hh){if(super(),!lB.includes(hh))throw new TypeError(`Invalid subtitle codec \'${hh}\'. Must be one of: ${lB.join(", ")}.`);this._codec=hh}}class fk{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((hh=>XB.includes(hh)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((hh=>wB.includes(hh)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((hh=>lB.includes(hh)))}_codecUnsupportedHint(hh){return""}_isFragmentedIsobmff(){return!1}}class Xk extends fk{constructor(){let hh=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!hh||"object"!==typeof hh)throw new TypeError("options must be an object.");if(void 0!==hh.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(hh.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==hh.minimumFragmentDuration&&(!tb(hh.minimumFragmentDuration)||hh.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==hh.onFtyp&&"function"!==typeof hh.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==hh.onMoov&&"function"!==typeof hh.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==hh.onMdat&&"function"!==typeof hh.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==hh.onMoof&&"function"!==typeof hh.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==hh.metadataFormat&&!["mdir","mdta","udta","auto"].includes(hh.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=hh}getSupportedTrackCounts(){const hh=2**32-1;return{video:{min:0,max:hh},audio:{min:0,max:hh},subtitle:{min:0,max:hh},total:{min:0,max:hh}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(hh){return new AV(hh,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Kk extends Xk{constructor(hh){super(hh)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...XB,...mB,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...lB]}_codecUnsupportedHint(hh){return(new wk).getSupportedCodecs().includes(hh)?" Switching to MOV will grant support for this codec.":""}}class mk extends Xk{constructor(hh){super(hh)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...XB,...mB,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...lB]}}class wk extends Xk{constructor(hh){super(hh)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...XB,...wB]}_codecUnsupportedHint(hh){return(new Kk).getSupportedCodecs().includes(hh)?" Switching to MP4 will grant support for this codec.":""}}const lk=["video","audio","subtitle"];class Ck{constructor(hh,bh,Bh,xh,Vh){this.id=hh,this.output=bh,this.type=Bh,this.source=xh,this.metadata=Vh}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(hh){if(!(hh instanceof Ck))throw new TypeError("other must be an OutputTrack.");if(this===hh)return!1;const bh=Xb(this.metadata.group),Bh=Xb(hh.metadata.group);for(const xh of bh){if(this.type!==hh.type&&Bh.some((hh=>xh===hh)))return!0;if(Bh.some((hh=>xh._pairedGroups.has(hh))))return!0}return!1}}class ik extends Ck{constructor(hh,bh,Bh,xh){super(hh,bh,"video",Bh,xh)}}class Yk extends Ck{constructor(hh,bh,Bh,xh){super(hh,bh,"audio",Bh,xh)}}class Qk extends Ck{constructor(hh,bh,Bh,xh){super(hh,bh,"subtitle",Bh,xh)}}class Lk{constructor(){this._pairedGroups=new Set}pairWith(hh){if(!(hh instanceof Lk))throw new TypeError("other must be an OutputTrackGroup.");if(this===hh)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(hh),hh._pairedGroups.add(this)}}const pk=hh=>{if(!hh||"object"!==typeof hh)throw new TypeError("metadata must be an object.");if(void 0!==hh.languageCode&&(bh=hh.languageCode,!nb.test(bh)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var bh;if(void 0!==hh.name&&"string"!==typeof hh.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==hh.disposition&&(hh=>{if(!hh||"object"!==typeof hh)throw new TypeError("disposition must be an object.");if(void 0!==hh.default&&"boolean"!==typeof hh.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==hh.primary&&"boolean"!==typeof hh.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==hh.forced&&"boolean"!==typeof hh.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==hh.original&&"boolean"!==typeof hh.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==hh.commentary&&"boolean"!==typeof hh.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==hh.hearingImpaired&&"boolean"!==typeof hh.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==hh.visuallyImpaired&&"boolean"!==typeof hh.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(hh.disposition),void 0!==hh.maximumPacketCount&&(!Number.isInteger(hh.maximumPacketCount)||hh.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==hh.bitrate&&(!Number.isFinite(hh.bitrate)||hh.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==hh.averageBitrate&&(!Number.isFinite(hh.averageBitrate)||hh.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==hh.group&&!(hh.group instanceof Lk)&&(!Array.isArray(hh.group)||hh.group.some((hh=>!(hh instanceof Lk)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class dk extends Kb{get target(){const hh="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(hh);const bh=this._getRootTarget();if(Tb(bh))throw new TypeError(hh);return bh}constructor(hh){if(super(),this.state="pending",this.defaultTrackGroup=new Lk,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Vb,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!hh||"object"!==typeof hh)throw new TypeError("options must be an object.");if(!(hh.format instanceof fk))throw new TypeError("options.format must be an OutputFormat.");if(!(hh.target instanceof sV||hh.target instanceof eV))throw new TypeError("options.target must be a Target or a PathedTarget.");if(hh.target instanceof sV&&this._rememberTarget(hh.target),void 0!==hh.initTarget&&!(hh.initTarget instanceof sV)&&"function"!==typeof hh.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==hh.onFinalize&&"function"!==typeof hh.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=hh.format,this._target=hh.target,this._onFinalize=hh.onFinalize??null,this._initTarget=hh.initTarget??null,this._initTarget instanceof sV&&this._rememberTarget(this._initTarget),this._muxer=hh.format._createMuxer(this)}_getTargetValidated(hh){qh(this._target instanceof eV);const bh=this._target.getTarget(hh),Bh=hh=>{if(!(hh instanceof sV))throw new TypeError("getTarget must return a Target.");return hh};return Tb(bh)?bh.then(Bh):Bh(bh)}async _getTarget(hh){qh(this._target instanceof eV);const bh=await this._getTargetValidated(hh);return this._emit("target",{target:bh,request:hh,isRoot:hh.isRoot}),"canceled"===this.state?await bh._close():this._rememberTarget(bh),bh}_rememberTarget(hh){this._unfinalizedTargets.add(hh),hh.on("finalized",(()=>this._unfinalizedTargets.delete(hh)),{once:!0})}async _getInitTarget(){if(qh(null!==this._initTarget),this._initTarget instanceof sV)return this._initTarget;const hh=await this._initTarget();return"canceled"===this.state?await hh._close():this._rememberTarget(hh),hh}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof sV)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const hh={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},bh=this._getTargetValidated(hh),Bh=bh=>("canceled"===this.state?bh._close():this._rememberTarget(bh),this._emit("target",{target:bh,request:hh,isRoot:!0}),this._rootTarget=bh,bh);return Tb(bh)?this._rootTargetPromise=bh.then(Bh):Bh(bh)}_getRootWriter(hh){return this._rootWriterPromise??=(async()=>{const bh=await this._getRootTarget(),Bh=new FV(bh,"boolean"===typeof hh?hh:hh(bh));return Bh.start(),Bh})()}addVideoTrack(hh){let bh=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(hh instanceof nk))throw new TypeError("source must be a VideoSource.");if(pk(bh),void 0!==bh.rotation&&![0,90,180,270].includes(bh.rotation))throw new TypeError(`Invalid video rotation: ${bh.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==bh.flip&&"boolean"!==typeof bh.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==bh.transformationMatrix&&(!Array.isArray(bh.transformationMatrix)||9!==bh.transformationMatrix.length||!bh.transformationMatrix.every((hh=>Number.isFinite(hh)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==bh.frameRate&&(!Number.isFinite(bh.frameRate)||bh.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${bh.frameRate}. Must be a positive number.`);if(void 0!==bh.hasOnlyKeyPackets&&"boolean"!==typeof bh.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==bh.canBeTransparent&&"boolean"!==typeof bh.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==bh.decoderConfig&&gB({decoderConfig:bh.decoderConfig},hh._codec),void 0!==bh.primingPacket){if(!(bh.primingPacket instanceof xk))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===bh.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Bh={...bh};return Bh.group??=this.defaultTrackGroup,this._addTrack(new ik(this.tracks.length+1,this,hh,Bh))}addAudioTrack(hh){let bh=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(hh instanceof Hk))throw new TypeError("source must be an AudioSource.");if(pk(bh),void 0!==bh.decoderConfig&&sB({decoderConfig:bh.decoderConfig},hh._codec),void 0!==bh.primingPacket){if(!(bh.primingPacket instanceof xk))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===bh.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Bh={...bh};return Bh.group??=this.defaultTrackGroup,this._addTrack(new Yk(this.tracks.length+1,this,hh,Bh))}addSubtitleTrack(hh){let bh=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(hh instanceof tk))throw new TypeError("source must be a SubtitleSource.");pk(bh);const Bh={...bh};return Bh.group??=this.defaultTrackGroup,this._addTrack(new Qk(this.tracks.length+1,this,hh,Bh))}setMetadataTags(hh){if((hh=>{if(!hh||"object"!==typeof hh)throw new TypeError("tags must be an object.");if(void 0!==hh.title&&"string"!==typeof hh.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==hh.description&&"string"!==typeof hh.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==hh.artist&&"string"!==typeof hh.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==hh.album&&"string"!==typeof hh.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==hh.albumArtist&&"string"!==typeof hh.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==hh.trackNumber&&(!Number.isInteger(hh.trackNumber)||hh.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==hh.tracksTotal&&(!Number.isInteger(hh.tracksTotal)||hh.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==hh.discNumber&&(!Number.isInteger(hh.discNumber)||hh.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==hh.discsTotal&&(!Number.isInteger(hh.discsTotal)||hh.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==hh.genre&&"string"!==typeof hh.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==hh.date&&(!(hh.date instanceof Date)||Number.isNaN(hh.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==hh.beatsPerMinute&&(!Number.isInteger(hh.beatsPerMinute)||hh.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==hh.lyrics&&"string"!==typeof hh.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==hh.images){if(!Array.isArray(hh.images))throw new TypeError("tags.images, when provided, must be an array.");for(const bh of hh.images){if(!bh||"object"!==typeof bh)throw new TypeError("Each image in tags.images must be an object.");if(!(bh.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof bh.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(bh.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==hh.comment&&"string"!==typeof hh.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==hh.raw){if(!hh.raw||"object"!==typeof hh.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const bh of Object.values(hh.raw))if(null!==bh&&"string"!==typeof bh&&(!Array.isArray(bh)||!bh.every((hh=>"string"===typeof hh)))&&!(bh instanceof Uint8Array)&&!(bh instanceof wb)&&!(bh instanceof lb)&&!mb(bh))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(hh),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=hh}_addTrack(hh){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(hh.source._connectedTrack)throw new Error("Source is already used for a track.");const bh=this.format.getSupportedTrackCounts(),Bh=this.tracks.reduce(((bh,Bh)=>bh+(Bh.type===hh.type?1:0)),0),xh=bh[hh.type].max;if(Bh===xh)throw new Error(0===xh?`${this.format._name} does not support ${hh.type} tracks.`:`${this.format._name} does not support more than ${xh} ${hh.type} track`+(1===xh?"":"s")+".");const Vh=bh.total.max;if(this.tracks.length===Vh)throw new Error(`${this.format._name} does not support more than ${Vh} tracks`+(1===Vh?"":"s")+" in total.");if(hh.isVideoTrack()){const bh=this.format.getSupportedVideoCodecs();if(0===bh.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(hh.source._codec));if(!bh.includes(hh.source._codec))throw new Error(`Codec \'${hh.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${bh.map((hh=>`\'${hh}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(hh.source._codec))}else if(hh.isAudioTrack()){const bh=this.format.getSupportedAudioCodecs();if(0===bh.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(hh.source._codec));if(!bh.includes(hh.source._codec))throw new Error(`Codec \'${hh.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${bh.map((hh=>`\'${hh}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(hh.source._codec))}else if(hh.isSubtitleTrack()){const bh=this.format.getSupportedSubtitleCodecs();if(0===bh.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(hh.source._codec));if(!bh.includes(hh.source._codec))throw new Error(`Codec \'${hh.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${bh.map((hh=>`\'${hh}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(hh.source._codec))}return this.tracks.push(hh),hh.source._connectedTrack=hh,hh}hasEnoughTracks(){const hh=this.format.getSupportedTrackCounts();for(const Bh of lk){if(this.tracks.reduce(((hh,bh)=>hh+(bh.type===Bh?1:0)),0)<hh[Bh].min)return!1}const bh=hh.total.min;return!(this.tracks.length<bh)}async start(){const hh=this.format.getSupportedTrackCounts();for(const Bh of lk){const bh=this.tracks.reduce(((hh,bh)=>hh+(bh.type===Bh?1:0)),0),xh=hh[Bh].min;if(bh<xh)throw new Error(xh===hh[Bh].max?`${this.format._name} requires exactly ${xh} ${Bh} track${1===xh?"":"s"}.`:`${this.format._name} requires at least ${xh} ${Bh} track${1===xh?"":"s"}.`)}const bh=hh.total.min;if(this.tracks.length<bh)throw new Error(bh===hh.total.max?`${this.format._name} requires exactly ${bh} track`+(1===bh?"":"s")+".":`${this.format._name} requires at least ${bh} track`+(1===bh?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Jb._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const hh=this._mutex.acquire();try{await this._muxer.start();const hh=this.tracks.map((hh=>hh.source._start()));await Promise.all(hh)}finally{(await hh)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const hh=await this._mutex.acquire();try{const hh=this.tracks.map((hh=>hh.source._flushOrWaitForOngoingClose(!0)));await Promise.all(hh),await Promise.all([...this._unfinalizedTargets].map((hh=>hh._close()))),this._unfinalizedTargets.clear()}finally{hh()}})():void("finalized"===this.state&&Jb._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Jb._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const hh=await this._mutex.acquire();try{const hh=this.tracks.map((hh=>hh.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(hh),await this._muxer.finalize(),this._rootWriterPromise){const hh=await this._rootWriterPromise;hh.finalized||(await hh.flush(),await hh.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(bh){throw this.state="canceled",bh}finally{await Promise.all([...this._unfinalizedTargets].map((hh=>hh._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),hh()}})()}}class Ik{constructor(hh,bh,Bh,xh,Vh){this.frameDurationS=Bh,this.onFragment=Vh,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=bh,this.lastTimestampUs=bh;const kh=hh=>{this.boxes.push(hh)};this.output=new dk({format:new Kk({fastStart:"fragmented",minimumFragmentDuration:xh,onFtyp:kh,onMoov:kh,onMoof:kh,onMdat:hh=>{kh(hh),this.fragmentDone()}}),target:new DV}),this.source=new Tk(hh),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(hh,bh){const Bh=new Uint8Array(hh.byteLength);hh.copyTo(Bh),this.addData(Bh,hh.type,hh.timestamp,bh)}addData(hh,bh,Bh,xh){const Vh=new xk(hh,bh,(Bh-this.firstTimestampUs)/1e6,this.frameDurationS),kh=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Bh),this.pending=this.pending.then((()=>(this.addingTimestampUs=Bh,this.source.add(Vh,kh?{decoderConfig:xh}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var hh;const bh=Jk(this.boxes);this.boxes=[],this.onFragment({bytes:bh,endUs:null!==(hh=this.addingTimestampUs)&&void 0!==hh?hh:this.lastTimestampUs+1e6*this.frameDurationS})}}function Jk(hh){const bh=new Uint8Array(hh.reduce(((hh,bh)=>hh+bh.byteLength),0));let Bh=0;for(const xh of hh)bh.set(xh,Bh),Bh+=xh.byteLength;return bh}class Sk{constructor(hh,bh,Bh,xh){this.plan=hh,this.emit=Bh,this.onSlotsLow=xh,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=bh}get partCount(){return this.nextIndex}addFragment(hh){let{bytes:bh,endUs:Bh}=hh;this.pendingBytes>0&&this.pendingBytes+bh.byteLength>this.plan.maxBytes&&this.emitPending();let xh=0;for(;bh.byteLength-xh>this.plan.maxBytes-this.pendingBytes;){const hh=this.plan.maxBytes-this.pendingBytes;this.hold(bh.subarray(xh,xh+hh)),xh+=hh,this.emitPending()}this.hold(bh.subarray(xh)),this.completeUntilUs=Bh,Bh-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(hh){this.pending.push(hh),this.pendingBytes+=hh.byteLength}emitPending(){var hh;const bh=Jk(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(hh=this.completeUntilUs)&&void 0!==hh?hh:this.partStartUs,this.emit({index:this.nextIndex++,bytes:bh,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class ak{constructor(hh,bh,Bh,xh){let Vh=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Oh=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=hh,this.partPlan=bh,this.post=Bh,this.onSegmentEncoded=xh,this.journal=Vh,this.onMuxFailed=Oh,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new kh,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(hh){this.clock.noteArrival(hh)}recordingMs(hh){return this.clock.recordingMs(hh)}requestCut(){this.cutRequested=!0}needsKeyFrame(hh){const bh=null===this.segment?0:(hh-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||bh>=this.segmentDurationMs))&&(this.pendingCutUs=hh);const Bh=this.keyFrameMissed||this.pendingCutUs===hh;return this.cutRequested=!1,this.keyFrameMissed=!1,Bh}onChunk(hh,bh,Bh){if(null!==bh&&void 0!==bh&&bh.decoderConfig&&(this.decoderConfig=bh.decoderConfig),null!==this.pendingCutUs&&hh.timestamp>=this.pendingCutUs){if("key"!==hh.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(hh.timestamp,Bh),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const xh=this.segment;if(null===xh.journalHeader)return xh.mp4.add(hh,this.decoderConfig),hh.byteLength;const Vh=new Uint8Array(hh.byteLength);return hh.copyTo(Vh),xh.mp4.addData(Vh,hh.type,hh.timestamp,this.decoderConfig),xh.chunkTimestampsUs.push(hh.timestamp),xh.unjournaled.push({recordingId:xh.journalHeader.recordingId,segmentId:xh.journalId,index:xh.chunkCount++,timestampUs:hh.timestamp,key:"key"===hh.type,data:Vh}),performance.now()-xh.lastJournalMs>=250&&this.journalChunks(xh),hh.byteLength}openSegment(hh,bh){const Bh=this.nextJournalId++,xh=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Bh,containerCodec:bh.containerCodec,codec:bh.codec,width:bh.width,height:bh.height,fps:bh.fps,decoderConfig:this.decoderConfig,firstTimestampUs:hh,epochOffsetMs:this.clock.epochOffsetMs}:null,Vh=[],kh=new Sk(this.partPlan,hh,(kh=>{this.postPart(Bh,bh,hh,kh,null===xh?null:Vh)}),(()=>{var hh;(null===(hh=this.segment)||void 0===hh?void 0:hh.journalId)===Bh&&this.requestCut()})),Oh=this.partPlan.keyframeIntervalMs/1e3*.9,vh=new Ik(bh.containerCodec,hh,1/bh.fps,Oh,(hh=>{kh.addFragment(hh)}));return this.post({type:"videoSegmentOpened",journalId:Bh}),{mp4:vh,parts:kh,format:bh,journalId:Bh,journalHeader:xh,unjournaled:[],chunkTimestampsUs:Vh,chunkCount:0,lastJournalMs:performance.now()}}postPart(hh,bh,Bh,xh,Vh){const{width:kh,height:Oh,codec:vh,fps:Zh}=bh,{startMs:Rh}=function(hh,bh,Bh,xh){const Vh=hh/1e3+Bh;return{startMs:Vh,endMs:Vh+bh/1e3+1e3/xh}}(Bh,0,this.clock.epochOffsetMs,Zh),{completeUntilUs:nh}=xh,oh=null===nh?Rh:this.recordingMs(nh),Wh=xh.bytes.buffer,Th=null===Vh||null===nh?null:function(hh,bh){let Bh=0,xh=hh.length;for(;Bh<xh;){const Vh=Bh+xh>>1;hh[Vh]<bh?Bh=Vh+1:xh=Vh}return Bh}(Vh,nh);this.post({type:"videoPart",journalId:hh,index:xh.index,bytes:Wh,meta:{startMs:Rh,endMs:oh,width:kh,height:Oh,codec:vh},completeUntilUs:nh,completeUntilIndex:Th},[Wh])}journalChunks(hh){const bh=hh.journalHeader;null!==this.journal&&null!==bh&&0!==hh.unjournaled.length&&(bh.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...bh},hh.unjournaled),hh.unjournaled=[],hh.lastJournalMs=performance.now())}closeSegment(hh){const bh=this.segment;this.segment=null,this.pendingCutUs=null,null!==bh&&(hh&&this.onSegmentEncoded(),this.journalChunks(bh),this.finishing=this.finishing.then((async()=>{let hh=null;try{await bh.mp4.finish()}catch(Bh){hh=Bh}bh.parts.finish(),this.post({type:"videoSegmentClosed",journalId:bh.journalId,parts:bh.parts.partCount}),null!==hh&&(console.error("Failed to finish a session replay video segment.",hh),this.onMuxFailed(hh instanceof Error?hh.message:String(hh)))})).catch((hh=>{console.error("Failed to close a session replay video segment.",hh)})))}whenFinished(){return this.finishing}}function Nk(hh,bh){return null!==hh&&bh>=hh}class gk{constructor(hh,bh,Bh,xh,Vh){let kh=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=hh,this.cssSize=Bh,this.post=xh,this.encoderPreference=Vh,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new sh,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Lh(function(hh){const bh=Yh.map((bh=>Qh(hh,bh)));let Bh=bh.length-1;for(;Bh>0&&bh[Bh].maxFps===bh[Bh-1].maxFps&&bh[Bh].maxMacroblocks===bh[Bh-1].maxMacroblocks;)Bh--;return Bh}(hh)),this.limiter=new Sh(hh.maxFps),this.captureFps=hh.maxFps,this.segmenter=new ak(hh.segmentDurationMs,bh,xh,(()=>{this.encoderFailures=0}),kh,(hh=>{this.stopVideo(`Muxer failed: ${hh}`)})),this.still=new Th(xh),this.stats=this.emptyStats()}handleFrame(hh,bh,Bh){const xh=performance.now();try{this.stats.deliveredFrames++;const Vh=hh.timestamp/1e3;if(this.segmenter.noteFrameArrival(Vh),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Vh))return void this.stats.droppedForFpsCap++;if(this.still.offer(hh,this.segmenter.recordingMs(hh.timestamp)),null===Bh)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(bh),this.noteCaptureFps(Bh,xh),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Nk(this.rebuildDueMs,xh)||Nk(this.fpsRebuildDueMs,xh)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Nk(this.rebuildDueMs,xh)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Nk(this.fpsRebuildDueMs,xh)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,hh)}finally{hh.close();const bh=performance.now()-xh;this.stats.workerBusyMs+=bh,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,bh),this.maybePostStats(xh)}}resize(hh){0!==hh.width&&0!==hh.height&&(this.cssSize=hh,this.scheduleRebuildIfSizeChanged())}updateHealth(hh,bh){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Bh=this.quality.getLevelIndex(),xh=this.levelLimits().maxMacroblocks,Vh=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:hh,pingMs:bh});if(this.backpressureDropsSinceHealth=0,Vh){const{maxFps:hh,maxMacroblocks:bh}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:hh,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(hh),this.quality.getLevelIndex()<Bh?this.rebuildDueMs=performance.now()+2e3:(null===this.active||bh!==xh||hh<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(hh){return this.hidden=hh,hh?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(hh){this.suspended=!0;const bh=this.operations.then(hh).catch((hh=>{console.error("Session replay encoder operation failed.",hh)})).finally((()=>{this.operations===bh&&(this.suspended=!1)}));return this.operations=bh,bh}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var hh;null===(hh=this.active)||void 0===hh||hh.encoder.close(),this.active=null}async drainAndCloseSegment(){const hh=this.active;null===hh||await async function(hh,bh){let Bh;const xh=new Promise((hh=>{Bh=setTimeout((()=>{hh(!1)}),bh)}));try{return await Promise.race([hh.then((()=>!0)),xh])}finally{clearTimeout(Bh)}}(hh.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(hh,"flush timed out")}encode(hh,bh){const Bh=this.segmenter.needsKeyFrame(bh.timestamp)||bh.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Bh&&(this.lastKeyframeUs=bh.timestamp);const xh=this.scaleToEncoder(hh,bh);try{hh.encoder.encode(xh,{keyFrame:Bh})}catch(Vh){return void(Vh instanceof DOMException&&("InvalidStateError"===Vh.name||"EncodingError"===Vh.name)?this.failEncoder(hh,Vh.message):++this.refusedFrames>=30?this.failEncoder(hh,`refused 30 frames in a row: ${String(Vh)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Vh))}finally{xh!==bh&&xh.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(hh,bh){let Bh=bh;if(!this.scalerFailed)try{Bh=this.scaler.scale(bh,hh.size)}catch(xh){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",xh)}return Bh.displayWidth===hh.size.width&&Bh.displayHeight===hh.size.height||(hh.sentMismatchedFrame=!0),Bh}onEncoderOutput(hh,bh,Bh){const xh=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(hh,bh,{containerCodec:Bh.candidate.containerCodec,codec:Bh.candidate.config.codec,width:Bh.size.width,height:Bh.size.height,fps:Bh.fps}),this.stats.workerBusyMs+=performance.now()-xh}noteBackingSize(hh){null!==this.backingSize&&ph(this.backingSize,hh)||(this.backingSize=hh,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(hh,bh){this.captureFps=hh,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=bh+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(hh){return!ph(hh.size,this.targetSize())||hh.maxMacroblocks!==this.levelLimits().maxMacroblocks||hh.fps!==this.encodeFps()}targetSize(){var hh;return function(hh,bh,Bh){const xh=bh.width*bh.height<hh.width*hh.height?bh:hh;let Vh=dh(Math.max(xh.width,64)),kh=dh(Math.max(xh.height,64));if(Ih({width:Vh,height:kh})>Bh){const hh=Vh,bh=kh;for(Vh=dh(Vh*Math.sqrt(16*Bh*16/(Vh*kh))),kh=dh(Vh*bh/hh);Ih({width:Vh,height:kh})>Bh;)Vh-=2,kh=dh(Vh*bh/hh)}return{width:Vh,height:kh}}(this.cssSize,null!==(hh=this.backingSize)&&void 0!==hh?hh:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||ph(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const hh=performance.now(),bh=this.encodeFps(),Bh=this.targetSize(),{maxMacroblocks:xh}=this.levelLimits(),Vh=xh/this.config.maxMacroblocks,kh=function(hh){const bh={width:hh.width,height:hh.height,bitrate:hh.bitrate,framerate:hh.maxFps},Bh=[],xh=[hh.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Vh=hh.preferQualityLatency?Fh:gh;for(const kh of xh)for(const hh of ah)for(const xh of Nh)for(const Oh of Vh)Bh.push({config:{...bh,codec:hh,hardwareAcceleration:kh,bitrateMode:xh,latencyMode:Oh,avc:{format:"avc"}},containerCodec:"avc"});return Bh.push({config:{...bh,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Bh}({...Bh,bitrate:Math.round(Jh(this.config,Bh,Vh)*bh/this.config.maxFps),maxFps:bh,...this.encoderPreference});let Oh=null,vh=0;for(let oh=this.firstViableCandidate;oh<kh.length&&null===Oh;oh++){const hh=await VideoEncoder.isConfigSupported(kh[oh].config).catch((hh=>(console.warn("VideoEncoder.isConfigSupported threw.",kh[oh].config,hh),null)));null!==hh&&void 0!==hh&&hh.supported&&(Oh=kh[oh],vh=oh,this.firstViableCandidate=oh)}if(null===Oh)return void this.markUnavailable(`No supported encoder config at ${Bh.width}x${Bh.height}`);const Zh=new VideoEncoder({output:(hh,bh)=>{this.onEncoderOutput(hh,bh,Rh)},error:hh=>{this.failEncoder(Rh,hh.message)}}),Rh={encoder:Zh,candidates:kh,candidateIndex:vh,candidate:Oh,size:Bh,fps:bh,maxMacroblocks:xh,sentMismatchedFrame:!1};this.active=Rh,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Nk(this.rebuildDueMs,hh)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Zh.configure(Oh.config)}catch(nh){return void this.failEncoder(Rh,nh instanceof Error?nh.message:String(nh))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Qh(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(hh,bh){console.error("Session replay encoder failed.",hh.candidate.config,bh),this.active===hh&&(this.active=null,"closed"!==hh.encoder.state&&hh.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(hh,bh,Bh){var xh;let Vh=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const kh=null===(xh=hh[bh])||void 0===xh?void 0:xh.config.hardwareAcceleration;if(!("prefer-hardware"===kh&&Bh||"no-preference"!==kh&&Vh))return bh+1;for(let Oh=bh+1;Oh<hh.length;Oh++)if(hh[Oh].config.hardwareAcceleration!==kh)return Oh;return hh.length}(hh.candidates,hh.candidateIndex,hh.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${bh}`))}stopVideo(hh){if(this.unavailable)return;const bh=this.active;this.active=null,null!==bh&&"closed"!==bh.encoder.state&&bh.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(hh)}markUnavailable(hh){console.warn(`Session replay video stopped: ${hh}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:hh})}))}maybePostStats(hh){var bh,Bh,xh,Vh;const kh=hh-this.statsWindowStartMs;if(kh<5e3)return;const Oh=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:kh,qualityLevel:this.quality.getLevelIndex(),codec:null!==(bh=null===Oh||void 0===Oh?void 0:Oh.candidate.config.codec)&&void 0!==bh?bh:null,hardwareAcceleration:null!==(Bh=null===Oh||void 0===Oh?void 0:Oh.candidate.config.hardwareAcceleration)&&void 0!==Bh?Bh:null,encodeWidth:null!==(xh=null===Oh||void 0===Oh?void 0:Oh.size.width)&&void 0!==xh?xh:0,encodeHeight:null!==(Vh=null===Oh||void 0===Oh?void 0:Oh.size.height)&&void 0!==Vh?Vh:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=hh}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Fk=null,sk=null,qk=0;function zk(hh){let bh=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(hh,{transfer:bh})}self.onmessage=hh=>{const bh=hh.data;if("stillsInit"!==bh.type)if(null===sk)switch(bh.type){case"init":Fk=new gk(bh.videoConfig,bh.partPlan,bh.cssSize,zk,bh.encoderPreference,bh.journalRecordingId&&Ch.supported?{recordingId:bh.journalRecordingId,journal:new Ch}:null);break;case"frame":if(null===Fk){console.warn("Session replay video worker got a frame before its pipeline started"),bh.image.close();break}!function(hh,bh,Bh,xh,Vh){if(bh instanceof VideoFrame)return void hh.handleFrame(bh,xh,Vh);let kh;try{kh=new VideoFrame(bh,{timestamp:Bh})}catch(Oh){return 0===qk++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Oh),void(30===qk&&hh.stopVideo(`Bitmap frames keep failing: ${Oh instanceof Error?Oh.message:String(Oh)}`))}finally{bh.close()}qk=0,hh.handleFrame(kh,xh,Vh)}(Fk,bh.image,bh.timestampUs,bh.TO,bh.captureFps);break;case"resize":Fk.resize(bh.cssSize);break;case"health":Fk.updateHealth(bh.gameFps,bh.pingMs);break;case"hidden":Fk.setHidden(bh.hidden);break;case"flush":Fk.flushSegment();break;case"cut":Fk.cutAtNextFrame();break;case"gameJoined":Fk.gameJoined()}else!function(hh,bh){switch(bh.type){case"frame":bh.image instanceof ImageBitmap?hh.handleFrame(bh.image,bh.timestampUs,bh.captureFps):bh.image.close();break;case"hidden":hh.setHidden(bh.hidden);break;case"flush":case"cut":case"gameJoined":hh.flush()}}(sk,bh);else sk=new th(bh.plan,zk)}})();', "Worker", void 0, Bh.p + "sessionReplayVideo.worker.4315f252.worker.js")
    }

    function nb(hh) {
      return Math.max(2, 2 * Math.floor(hh / 2))
    }

    function ob(hh) {
      return Math.ceil(hh.width / 16) * Math.ceil(hh.height / 16)
    }
    class Wb {
      constructor(hh) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / hh
      }
      setMaxFps(hh) {
        const bh = 1e3 / hh;
        this.nextDueMs += bh - this.intervalMs, this.intervalMs = bh
      }
      shouldKeep(hh) {
        return !(hh < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = hh - this.nextDueMs > this.intervalMs ? hh + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Tb {
      constructor(hh, bh, Bh) {
        this.budgetMsPerSecond = hh, this.minFps = bh, this.smoothedCostMs = Bh
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(hh) {
        const bh = this.paused ? .5 : .05;
        this.smoothedCostMs += (hh - this.smoothedCostMs) * bh
      }
      maxFps(hh) {
        return this.paused ? .1 : Math.min(hh, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Hb {
      static isSupported() {
        const hh = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== hh && "requestFrame" in hh.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(hh, bh, Bh) {
        this.onFrame = bh, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = hh.captureStream(0);
        const xh = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in xh ? xh : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Bh), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const hh of this.stream.getTracks()) hh.stop();
        this.video.srcObject = null
      }
    }
    class tb {
      constructor(hh, bh, Bh, xh, Vh) {
        this.worker = hh, this.grab = xh, this.events = Vh, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Bh.msPerSecond, this.frameCostFloorMs = Bh.frameCostFloorMs, this.budget = new Tb(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = bh, this.captureFps = this.budgetedFps(), this.frameLimiter = new Wb(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(hh) {
        if (this.stop(), this.render = hh, "stream" === this.grab.path) {
          const bh = new Hb(hh.canvas, (hh => {
            this.onStreamFrame(hh)
          }), (hh => {
            this.stream === bh && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${hh instanceof Error?hh.message:String(hh)}`))
          }));
          this.stream = bh
        }
      }
      stop() {
        var hh;
        this.render = null, this.pendingGrab = null, null === (hh = this.stream) || void 0 === hh || hh.close(), this.stream = null
      }
      setMaxFps(hh) {
        this.wantedFps = hh, this.applyFps()
      }
      onAfterRender() {
        const hh = performance.timeOrigin + performance.now(),
          bh = this.render;
        if (null === bh) return;
        const Bh = performance.now();
        if (null !== this.pendingGrab) {
          if (Bh - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(hh)) return;
        const xh = {
          startMs: Bh,
          timestampUs: Math.round(1e3 * hh),
          TO: {
            width: bh.canvas.width,
            height: bh.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, xh) : "bitmap" === this.grab.path ? this.grabBitmap(bh.canvas, xh) : this.grabVideoFrame(bh.canvas, xh)
      }
      requestStreamFrame(hh, bh) {
        this.pendingGrab = bh;
        try {
          hh.request()
        } catch (Bh) {
          return this.pendingGrab = null, void this.grabFailed(Bh)
        }
        bh.syncMs = performance.now() - bh.startMs
      }
      grabVideoFrame(hh, bh) {
        let Bh;
        try {
          Bh = new VideoFrame(hh, {
            timestamp: bh.timestampUs
          })
        } catch (xh) {
          return void this.grabFailed(xh)
        }
        this.deliver(Bh, bh), this.recordCost(Math.max(2 * (performance.now() - bh.startMs), this.frameCostFloorMs))
      }
      grabBitmap(hh, bh) {
        const Bh = this.grab.cssSize(),
          xh = function(hh, bh, Bh) {
            const xh = bh.width * bh.height < hh.width * hh.height ? bh : hh;
            let Vh = nb(Math.max(xh.width, 64)),
              kh = nb(Math.max(xh.height, 64));
            if (ob({
                width: Vh,
                height: kh
              }) > Bh) {
              const hh = Vh,
                bh = kh;
              for (Vh = nb(Vh * Math.sqrt(16 * Bh * 16 / (Vh * kh))), kh = nb(Vh * bh / hh); ob({
                  width: Vh,
                  height: kh
                }) > Bh;) Vh -= 2, kh = nb(Vh * bh / hh)
            }
            return {
              width: Vh,
              height: kh
            }
          }(0 === Bh.width ? bh.TO : Bh, bh.TO, this.grab.maxMacroblocks);
        this.pendingGrab = bh, createImageBitmap(hh, {
          resizeWidth: xh.width,
          resizeHeight: xh.height,
          resizeQuality: "low"
        }).then((hh => {
          this.pendingGrab === bh ? (this.pendingGrab = null, this.deliverMeasured(hh, bh)) : hh.close()
        }), (hh => {
          this.pendingGrab === bh && (this.pendingGrab = null, this.grabFailed(hh))
        })), bh.syncMs = performance.now() - bh.startMs
      }
      onStreamFrame(hh) {
        const bh = this.pendingGrab;
        if (null === bh) return;
        this.pendingGrab = null;
        const Bh = performance.now();
        let xh;
        try {
          xh = new VideoFrame(hh, {
            timestamp: bh.timestampUs
          })
        } catch (Vh) {
          return void this.grabFailed(Vh)
        }
        bh.syncMs += performance.now() - Bh, this.deliverMeasured(xh, bh)
      }
      deliverMeasured(hh, bh) {
        const Bh = performance.now();
        this.deliver(hh, bh), this.recordCost(Math.max(bh.syncMs + performance.now() - Bh, this.frameCostFloorMs))
      }
      deliver(hh, bh) {
        const Bh = {
          type: "frame",
          image: hh,
          timestampUs: bh.timestampUs,
          TO: bh.TO,
          captureFps: bh.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Bh, [hh])
        } catch (xh) {
          return hh.close(), void this.grabFailed(xh)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(hh) {
        this.budget.record(hh), this.applyFps()
      }
      grabFailed(hh) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", hh);
        !(hh instanceof DOMException && "InvalidStateError" === hh.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${hh instanceof Error?hh.message:String(hh)}`))
      }
      applyFps() {
        const hh = this.budgetedFps();
        if (hh === this.captureFps) return;
        this.captureFps = hh, this.frameLimiter.setMaxFps(hh);
        const bh = this.budgetMsPerSecond > 0 && this.budget.paused;
        bh !== this.paused && (this.paused = bh, this.events.pausedChanged(bh, this.budget.averageCostMs), bh && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var fb = Bh(1594);
    class Xb {
      constructor(hh) {
        this.events = hh, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var hh;
        const bh = (0, fb.Jb)().gameRender();
        if (null === bh || bh.canvas === this.canvas) return bh;
        const Bh = null !== this.canvas;
        return this.canvas = bh.canvas, this.observe(bh.canvas, null !== (hh = bh.contextEvents) && void 0 !== hh ? hh : bh.canvas), Bh ? this.events.onCanvasSwapped(bh) : this.events.onFirstCanvas(bh), bh
      }
      stop() {
        var hh, bh;
        null === (hh = this.resizeObserver) || void 0 === hh || hh.disconnect(), null === (bh = this.listeners) || void 0 === bh || bh.abort()
      }
      observe(hh, bh) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Bh
        } = this.listeners;
        bh.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Bh
        }), bh.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Bh
        });
        const xh = hh.getBoundingClientRect();
        this.size = {
          width: Math.round(xh.width),
          height: Math.round(xh.height)
        }, this.resizeObserver = new ResizeObserver((hh => {
          const bh = hh[hh.length - 1].contentRect,
            Bh = {
              width: Math.round(bh.width),
              height: Math.round(bh.height)
            };
          0 !== Bh.width && 0 !== Bh.height && (this.size = Bh, this.events.onResized(Bh))
        })), this.resizeObserver.observe(hh)
      }
    }
    const Kb = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      mb = 12e4;
    class wb extends Error {
      constructor(hh, bh) {
        super(bh), this.reason = hh
      }
    }
    class lb {
      constructor(hh, bh, Bh, xh, Vh) {
        this.access = hh, this.uploadToken = bh, this.transport = Bh, this.callbacks = xh, this.options = Vh, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(hh) {
        return this.segments.has(hh)
      }
      open(hh, bh) {
        this.segments.set(hh, {
          journalId: hh,
          sequence: bh,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(hh, bh) {
        const Bh = this.segments.get(hh);
        if (void 0 !== Bh) {
          Bh.parts.push(bh), Bh.bytes += bh.bytes.byteLength, !Bh.cut && null === Bh.totalParts && Bh.bytes > this.options.maxHeldBytes / 2 && (Bh.cut = !0, this.callbacks.cut());
          for (const hh of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(hh, "byteCap"), this.downUntilMs = this.options.nowMs() + mb
          }
          this.pump()
        }
      }
      close(hh, bh) {
        const Bh = this.segments.get(hh);
        void 0 !== Bh && (Bh.totalParts = bh, this.pump())
      }
      forget(hh) {
        this.segments.delete(hh)
      }
      releaseAll() {
        for (const hh of this.segments.values()) hh.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: hh.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let hh = 0;
        for (const bh of this.segments.values()) hh += bh.bytes;
        return hh
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let bh = this.nextWork(); null !== bh; bh = this.nextWork()) try {
            await this.advance(bh)
          } catch (hh) {
            const Bh = hh instanceof wb ? hh.reason : "unreachable",
              xh = "unreachable" === Bh || "refused" === Bh;
            console.warn(`Session replay part joiner failed on video segment ${bh.sequence}; uploading ${xh?"every held segment":"it"} straight to storage.`, hh), "unreachable" === Bh && (this.downUntilMs = this.options.nowMs() + mb);
            for (const Vh of xh ? [...this.segments.values()] : [bh]) this.handBack(Vh, Bh)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const hh of this.segments.values())
          if (hh.sentParts < hh.parts.length || hh.totalParts === hh.parts.length) return hh;
        return null
      }
      async advance(hh) {
        if (hh.sentParts < hh.parts.length) return this.expectHeld(await this.sendPart(hh, hh.parts[hh.sentParts])), void hh.sentParts++;
        for (let bh = 0; this.owns(hh.journalId); bh++) {
          const Bh = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: hh.sequence,
            parts: hh.parts.length
          })));
          if (!this.owns(hh.journalId)) return;
          if ("stored" === Bh.outcome && Bh.stored.parts === hh.parts.length) return this.segments.delete(hh.journalId), void this.callbacks.stored(hh.journalId, hh.sequence, Bh.stored);
          if ("missing" !== Bh.outcome || bh >= 2) throw this.failure(Bh);
          for (const bh of Bh.parts) {
            if (!this.owns(hh.journalId)) return;
            const Bh = hh.parts[bh];
            if (void 0 === Bh) throw new wb("missing", `the joiner asked for part ${bh} of ${hh.parts.length}`);
            this.expectHeld(await this.sendPart(hh, Bh))
          }
        }
      }
      sendPart(hh, bh) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: hh.sequence,
          index: bh.index,
          meta: {
            ...bh.meta,
            startMs: Math.round(bh.meta.startMs),
            endMs: Math.round(bh.meta.endMs)
          },
          completeUntilUs: bh.completeUntilUs
        }, bh.bytes)))
      }
      expectHeld(hh) {
        if ("buffered" !== hh.outcome) throw this.failure(hh)
      }
      failure(hh) {
        if ("refused" === hh.outcome) return this.refused = !0, new wb("refused", `refused: ${hh.reason}`);
        const bh = "stored" === hh.outcome ? "shortStored" : "missing" === hh.outcome ? "missing" : "closed";
        return new wb(bh, `answered ${hh.outcome}`)
      }
      async request(hh) {
        for (let Bh = 1;; Bh++) {
          try {
            return await hh()
          } catch (bh) {
            if (Bh >= 3) throw bh
          }
          await this.options.wait(1e3 * 2 ** (Bh - 1))
        }
      }
      handBack(hh, bh) {
        this.segments.delete(hh.journalId) && (this.stats.handBacks[bh]++, this.callbacks.handBack(hh.journalId, hh.sequence, hh.parts, hh.totalParts))
      }
    }
    const Cb = Sh.c;
    class ib {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = hh, this.uploadToken = bh, this.nextTelemetrySequence = Bh, this.queuedDomAfter = xh, this.nowMs = Vh, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(hh, bh, Bh, xh, Vh) {
        const kh = this.segment(hh, bh, Bh, xh);
        if (void 0 === Vh) return void this.request(kh, 0);
        const Oh = Vh.then((() => {
          this.stopped || this.segments.get(Qb(hh, bh)) !== kh || kh.requested || this.request(kh, 0), this.videoDue === Oh && (this.videoDue = null)
        }));
        this.videoDue = Oh
      }
      async takeDom(hh) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, hh);
        const bh = this.dom;
        if ((null === bh || void 0 === bh ? void 0 : bh.sequence) !== hh) return;
        this.dom = null;
        const Bh = await bh.upload;
        return void 0 !== Bh && Yb(Bh, this.nowMs()) ? Bh.upload : void 0
      }
      async get(hh, bh, Bh, xh, Vh) {
        const kh = this.segment(hh, bh, Bh, Vh),
          Oh = kh.requests.find((hh => xh >= hh.first && xh < hh.end));
        if (void 0 === this.valid(kh, xh) && void 0 !== Oh) {
          const hh = await Oh.answer.catch((() => null));
          if (null !== hh && "rejected" in hh) return hh
        }
        let vh = this.valid(kh, xh);
        if (void 0 === vh) {
          const hh = await this.request(kh, xh).answer;
          if ("rejected" in hh) return hh;
          vh = hh[0]
        }
        return vh
      }
      takeTelemetry(hh) {
        const bh = this.telemetry;
        if ((null === bh || void 0 === bh ? void 0 : bh.sequence) === hh) return this.telemetry = null, Yb(bh.held, this.nowMs()) ? bh.held.target : void 0
      }
      peek(hh, bh, Bh) {
        const xh = this.segments.get(Qb(hh, bh));
        return void 0 === xh ? void 0 : this.valid(xh, Bh)
      }
      expire(hh, bh, Bh) {
        const xh = this.segments.get(Qb(hh, bh)),
          Vh = null === xh || void 0 === xh ? void 0 : xh.held.get(Bh);
        if (void 0 !== xh && void 0 !== Vh)
          for (const [kh, Oh] of xh.held) Oh.expiresAtMs <= Vh.expiresAtMs && xh.held.delete(kh)
      }
      stop() {
        this.stopped = !0
      }
      forget(hh, bh) {
        this.segments.delete(Qb(hh, bh))
      }
      segment(hh, bh, Bh, xh) {
        const Vh = Qb(hh, bh);
        let kh = this.segments.get(Vh);
        return void 0 === kh && (kh = {
          kind: hh,
          sequence: bh,
          contentType: Bh,
          slots: xh,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Vh, kh)), kh
      }
      valid(hh, bh) {
        const Bh = hh.held.get(bh);
        return void 0 !== Bh && Yb(Bh, this.nowMs()) ? Bh.target : void 0
      }
      telemetryToAskFor() {
        const hh = this.nextTelemetrySequence(),
          bh = this.telemetry;
        return this.telemetryAsked === hh || null !== bh && bh.sequence === hh && Yb(bh.held, this.nowMs()) ? null : hh
      }
      domToAskFor() {
        var hh;
        const bh = this.queuedDomAfter(this.domTaken);
        return null === bh || bh.sequence === (null === (hh = this.dom) || void 0 === hh ? void 0 : hh.sequence) ? null : bh
      }
      request(hh, bh) {
        const Bh = bh < hh.slots.count ? hh.slots.count : bh + 1,
          xh = this.nowMs();
        hh.requested = !0;
        const Vh = "video" === hh.kind ? this.telemetryToAskFor() : null;
        null !== Vh && (this.telemetryAsked = Vh);
        const kh = "video" === hh.kind ? this.domToAskFor() : null,
          Oh = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: hh.kind,
            sequence: hh.sequence,
            contentType: hh.contentType,
            parts: {
              first: bh,
              count: Bh - bh,
              maxBytes: hh.slots.maxBytes
            },
            ...null === Vh ? {} : {
              nextTelemetry: {
                sequence: Vh,
                maxBytes: Cb
              }
            },
            ...null === kh ? {} : {
              dom: kh
            }
          });
        if (null !== kh) {
          const hh = Oh.then((hh => {
            if ("rejected" in hh || void 0 === hh.domUpload) return;
            const {
              expiresInSecs: bh,
              ...Bh
            } = hh.domUpload;
            return {
              upload: Bh,
              expiresAtMs: xh + 1e3 * bh
            }
          }), (() => {
            var hh;
            (null === (hh = this.dom) || void 0 === hh ? void 0 : hh.sequence) === kh.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: kh.sequence,
            upload: hh
          }
        }
        const vh = Oh.then((Bh => {
            var kh, Oh;
            if ("rejected" in Bh) return Bh;
            const vh = xh + 1e3 * Bh.expiresInSecs;
            Bh.targets.forEach(((Bh, xh) => {
              hh.held.set(bh + xh, {
                target: Bh,
                expiresAtMs: vh
              })
            }));
            return null !== Vh && Vh >= this.nextTelemetrySequence() && (null !== (kh = null === (Oh = this.telemetry) || void 0 === Oh ? void 0 : Oh.sequence) && void 0 !== kh ? kh : -1) <= Vh && void 0 !== Bh.telemetryTarget && (this.telemetry = {
              sequence: Vh,
              held: {
                target: Bh.telemetryTarget,
                expiresAtMs: vh
              }
            }), Bh.targets
          })),
          Zh = {
            first: bh,
            end: Bh,
            answer: vh
          };
        hh.requests.push(Zh);
        const Rh = () => {
          hh.requests.splice(hh.requests.indexOf(Zh), 1), null !== Vh && this.telemetryAsked === Vh && (this.telemetryAsked = null)
        };
        return vh.then(Rh, Rh), Zh
      }
    }

    function Yb(hh, bh) {
      return hh.expiresAtMs - 6e4 > bh
    }

    function Qb(hh, bh) {
      return `${hh}:${bh}`
    }
    const Lb = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function pb(hh) {
      return new Promise((bh => {
        const Bh = () => {
            clearTimeout(xh), window.removeEventListener("online", Bh), bh()
          },
          xh = setTimeout(Bh, hh);
        window.addEventListener("online", Bh)
      }))
    }
    const db = ["video", "dom"],
      Ib = "video",
      Jb = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Sb = "an earlier part of its segment was dropped",
      ab = new Set([403, 408, 409, 429]),
      Nb = new Set(["RequestTimeout", "IncompleteBody"]);
    class gb {
      constructor(hh, bh, Bh, xh) {
        this.transport = hh, this.uploadToken = bh, this.options = Bh, this.callbacks = xh, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new ib(hh, bh, (() => {
          var hh;
          return null !== (hh = this.nextSequence.get("telemetry")) && void 0 !== hh ? hh : 0
        }), (hh => {
          const bh = this.queue.find((bh => "dom" === bh.kind && bh.sequence > hh));
          return void 0 === bh ? null : {
            sequence: bh.sequence,
            byteLength: bh.bytes.byteLength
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
        return this.queue.map((hh => {
          let {
            kind: bh,
            sequence: Bh,
            meta: xh
          } = hh;
          return {
            kind: bh,
            sequence: Bh,
            meta: xh
          }
        }))
      }
      openSegment(hh, bh, Bh, xh) {
        const Vh = this.takeSequence(hh);
        return this.prefetchTargets(hh, Vh, bh, Bh, xh), Vh
      }
      prefetchTargets(hh, bh, Bh, xh, Vh) {
        this.stopped || this.targets.prefetch(hh, bh, Bh, xh, Vh)
      }
      peekTarget(hh, bh, Bh) {
        return this.targets.peek(hh, bh, Bh)
      }
      closeSegment(hh, bh) {
        this.targets.forget(hh, bh), hh === Ib && this.brokenSegments.delete(bh)
      }
      enqueue(hh) {
        var bh, Bh, xh;
        const Vh = null !== (bh = null !== (Bh = null === (xh = hh.part) || void 0 === xh ? void 0 : xh.sequence) && void 0 !== Bh ? Bh : hh.sequence) && void 0 !== bh ? bh : null;
        if (this.stopped) return this.callbacks.onDropped(hh, "uploader stopped", Vh), null;
        if (null !== Vh && hh.kind === Ib && this.brokenSegments.has(Vh)) return this.callbacks.onDropped(hh, Sb, Vh), null;
        "still" === hh.kind && this.removeQueued(hh.kind);
        const kh = {
            ...hh,
            sequence: null !== Vh && void 0 !== Vh ? Vh : this.takeSequence(hh.kind)
          },
          Oh = this.queue.findIndex(((bh, Bh) => (Bh > 0 || !this.uploadInFlight) && Jb[bh.kind] > Jb[hh.kind]));
        return this.queue.splice(-1 === Oh ? this.queue.length : Oh, 0, kh), this.queuedBytes += hh.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(kh) ? kh.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const hh of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= hh.bytes.byteLength, this.callbacks.onDropped(hh, "uploader stopped", hh.sequence)
      }
      takeSequence(hh) {
        var bh;
        const Bh = null !== (bh = this.nextSequence.get(hh)) && void 0 !== bh ? bh : 0;
        return this.nextSequence.set(hh, Bh + 1), Bh
      }
      removeQueued(hh) {
        for (let bh = this.queue.length - 1; bh >= (this.uploadInFlight ? 1 : 0); bh--)
          if (this.queue[bh].kind === hh) {
            const [hh] = this.queue.splice(bh, 1);
            this.queuedBytes -= hh.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const hh of db)
          for (const bh of [!1, !0])
            for (let Bh = this.uploadInFlight ? 1 : 0; Bh < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const xh = this.queue[Bh];
              if (xh.kind !== hh || !0 === xh.dropLast && !bh) {
                Bh++;
                continue
              }
              const [Vh] = this.queue.splice(Bh, 1);
              this.queuedBytes -= Vh.bytes.byteLength, this.callbacks.onDropped(Vh, "backlog over cap", Vh.sequence), this.segmentBroken(Vh)
            }
      }
      segmentBroken(hh) {
        if (void 0 !== hh.part && hh.kind === Ib) {
          this.brokenSegments.add(hh.sequence);
          for (let bh = this.queue.length - 1; bh >= (this.uploadInFlight ? 1 : 0); bh--) {
            const Bh = this.queue[bh];
            Bh.kind === Ib && void 0 !== Bh.part && Bh.sequence === hh.sequence && (this.queue.splice(bh, 1), this.queuedBytes -= Bh.bytes.byteLength, this.callbacks.onDropped(Bh, Sb, Bh.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const hh = this.queue[0];
            this.uploadInFlight = !0;
            const bh = await this.upload(hh);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= hh.bytes.byteLength, "uploaded" !== bh.type ? (this.callbacks.onDropped(hh, bh.reason, hh.sequence), this.segmentBroken(hh), "refused" !== bh.type || this.stopped || "telemetry" !== hh.kind || (console.warn(`Session replay uploads refused (${bh.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(bh.reason))) : this.callbacks.onUploaded(hh, hh.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(hh) {
        let bh = null,
          Bh = 0;
        for (let Vh = 1;; Vh++) {
          try {
            if (null === bh) {
              const Bh = await this.requestTarget(hh);
              if ("rejected" in Bh) {
                if (!Bh.retryable) return {
                  type: "refused",
                  reason: Bh.reason
                };
                throw new Error(`rejected for now: ${Bh.reason}`)
              }
              bh = Bh
            }
            try {
              "put" === bh.type ? await this.transport.put(bh.url, hh.bytes, hh.contentType, bh.ifNoneMatch) : await this.transport.post(bh.target, hh.bytes, hh.contentType)
            } catch (xh) {
              if (xh instanceof uh.b && null !== xh.status && xh.status < 500 && !ab.has(xh.status) && (null === xh.storageCode || !Nb.has(xh.storageCode))) return console.warn(`Session replay ${hh.kind} segment ${hh.sequence} refused by storage:`, xh), {
                type: "dropped",
                reason: xh.message
              };
              throw xh
            }
            return {
              type: "uploaded"
            }
          } catch (xh) {
            const Vh = xh instanceof Error ? xh.message : String(xh),
              kh = void 0 === hh.part ? "" : ` part ${hh.part.index}`;
            if (console.warn(`Session replay ${hh.kind} segment ${hh.sequence}${kh} upload failed:`, xh), xh instanceof uh.b && (403 === xh.status && (bh = null, void 0 !== hh.part && this.targets.expire(hh.kind, hh.sequence, hh.part.index)), ++Bh >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Vh
            }
          }
          const kh = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Vh - 1));
          if (await this.options.wait(kh * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(hh) {
        const {
          part: bh
        } = hh;
        if (void 0 !== bh) {
          const Bh = await this.targets.get(hh.kind, hh.sequence, hh.contentType, bh.index, bh.slots);
          return "rejected" in Bh ? Bh : {
            type: "post",
            target: Bh
          }
        }
        const Bh = "dom" === hh.kind ? await this.targets.takeDom(hh.sequence) : void 0;
        if (void 0 !== Bh) return {
          type: "put",
          url: Bh.uploadUrl,
          ifNoneMatch: Bh.ifNoneMatch
        };
        const xh = "telemetry" === hh.kind && hh.bytes.byteLength <= Cb ? this.targets.takeTelemetry(hh.sequence) : void 0;
        if (void 0 !== xh) return {
          type: "post",
          target: xh
        };
        const Vh = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: hh.kind,
          sequence: hh.sequence,
          contentType: hh.contentType,
          byteLength: hh.bytes.byteLength
        });
        return "rejected" in Vh ? Vh : {
          type: "put",
          url: Vh.uploadUrl,
          ifNoneMatch: Vh.ifNoneMatch
        }
      }
    }

    function Fb(hh) {
      return 8 + hh
    }
    class sb {
      constructor(hh, bh, Bh, xh, Vh) {
        let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = hh, this.slots = bh, this.manifest = Bh, this.journal = xh, this.cut = Vh, this.joiner = kh, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(hh, bh) {
        switch (hh.type) {
          case "videoSegmentOpened": {
            var Bh, xh;
            if (null !== (Bh = this.joiner) && void 0 !== Bh && Bh.accepting) {
              var Vh;
              const bh = this.uploader.takeSequence("video");
              this.joiner.open(hh.journalId, bh), this.openJournalId = hh.journalId, null === (Vh = this.journal) || void 0 === Vh || Vh.videoQueued(hh.journalId, bh);
              break
            }
            const kh = this.uploader.openSegment("video", "video/mp4", this.slots, bh);
            this.segments.set(hh.journalId, {
              sequence: kh,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = hh.journalId, null === (xh = this.journal) || void 0 === xh || xh.videoQueued(hh.journalId, kh);
            break
          }
          case "videoPart": {
            var kh;
            if (null !== (kh = this.joiner) && void 0 !== kh && kh.owns(hh.journalId)) {
              const {
                index: bh,
                bytes: Bh,
                meta: xh,
                completeUntilUs: Vh,
                completeUntilIndex: kh
              } = hh;
              this.joiner.addPart(hh.journalId, {
                index: bh,
                bytes: Bh,
                meta: xh,
                completeUntilUs: Vh,
                completeUntilIndex: kh
              });
              break
            }
            const bh = this.segments.get(hh.journalId);
            void 0 !== bh && this.enqueuePart(hh.journalId, bh.sequence, hh);
            break
          }
          case "videoSegmentClosed": {
            var Oh;
            if (null !== (Oh = this.joiner) && void 0 !== Oh && Oh.owns(hh.journalId)) {
              var vh;
              if (this.openJournalId === hh.journalId && (this.openJournalId = null), hh.parts > 0) this.joiner.close(hh.journalId, hh.parts);
              else this.joiner.forget(hh.journalId), null === (vh = this.journal) || void 0 === vh || vh.videoSettled(hh.journalId);
              break
            }
            const bh = this.segments.get(hh.journalId);
            if (void 0 === bh) break;
            bh.totalParts = hh.parts, this.openJournalId === hh.journalId && (this.openJournalId = null), this.maybeDone(hh.journalId, bh);
            break
          }
        }
      }
      joinedStored(hh, bh, Bh) {
        this.manifest.setVideoSegment(bh, Bh.meta, null), this.storedWhole.set(bh, hh)
      }
      joinedHandedBack(hh, bh, Bh, xh) {
        const Vh = {
          sequence: bh,
          settledParts: 0,
          totalParts: xh,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(hh, Vh), this.uploader.prefetchTargets("video", bh, "video/mp4", this.slots);
        for (const kh of Bh) this.enqueuePart(hh, bh, kh)
      }
      enqueuePart(hh, bh, Bh) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Bh.bytes,
          meta: {
            type: "video",
            meta: Bh.meta,
            journalId: hh,
            index: Bh.index,
            completeUntilUs: Bh.completeUntilUs,
            completeUntilIndex: Bh.completeUntilIndex
          },
          part: {
            sequence: bh,
            index: Bh.index,
            slots: this.slots
          }
        })
      }
      landed(hh, bh) {
        if (null !== hh.completeUntilUs && hh.meta.endMs > hh.meta.startMs) {
          var Bh, xh;
          const Vh = this.segments.get(hh.journalId);
          void 0 !== Vh && (Vh.landedParts = hh.index + 1), this.manifest.setVideoSegment(bh, hh.meta, hh.index + 1), null === (Bh = this.journal) || void 0 === Bh || Bh.videoPartLanded(hh.journalId, {
            partsLanded: hh.index + 1,
            completeUntilUs: hh.completeUntilUs,
            meta: hh.meta
          }, null !== (xh = hh.completeUntilIndex) && void 0 !== xh ? xh : 0)
        }
        this.settled(hh)
      }
      dropped(hh) {
        this.settled(hh), hh.journalId === this.openJournalId && hh.journalId !== this.cutJournalId && (this.cutJournalId = hh.journalId, this.cut())
      }
      listed(hh, bh) {
        if (null !== bh)
          for (const [xh, Vh] of this.segments) Vh.sequence === hh && (Vh.listedParts = Math.max(Vh.listedParts, bh), this.maybeDone(xh, Vh));
        else {
          const bh = this.storedWhole.get(hh);
          var Bh;
          void 0 !== bh && (this.storedWhole.delete(hh), null === (Bh = this.journal) || void 0 === Bh || Bh.videoSettled(bh))
        }
      }
      settled(hh) {
        const bh = this.segments.get(hh.journalId);
        void 0 !== bh && (bh.settledParts++, this.maybeDone(hh.journalId, bh))
      }
      maybeDone(hh, bh) {
        if (null === bh.totalParts || bh.settledParts < bh.totalParts) return;
        const Bh = bh.listedParts >= bh.landedParts;
        var xh, Vh;
        bh.uploaded || (bh.uploaded = !0, this.uploader.closeSegment("video", bh.sequence), Bh || null === (xh = this.journal) || void 0 === xh || xh.videoUploaded(hh));
        Bh && (this.segments.delete(hh), null === (Vh = this.journal) || void 0 === Vh || Vh.videoSettled(hh))
      }
    }
    var qb = Bh(7773),
      zb = Bh(7760),
      cb = Bh(7736);
    const Db = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (jb = 64, eb = Lh.j, 9 + jb * Fb(eb))
    };
    var jb, eb;
    const Gb = {
        msPerSecond: kh.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: kh.desktop.captureFrameCostFloorMs
      },
      yb = {
        count: 1,
        maxBytes: Db.maxBytes
      };
    class Pb {
      constructor(hh, bh) {
        this.deps = hh, this.videoStatus = bh, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Xb({
          onFirstCanvas: hh => {
            void 0 === hh.noVideo ? this.attachToCanvas(hh) : (0, zb.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = hh.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: hh => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== hh.noVideo ? this.videoUnavailable(hh.noVideo) : null !== this.capture && (this.capture.start(hh), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: hh => {
            this.postToWorker({
              type: "resize",
              cssSize: hh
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
      attachToCanvas(hh) {
        const bh = this.deps.videoConfig;
        let Bh = null,
          xh = "video";
        if ("recorded_stills" === this.videoStatus ? (Bh = () => {
            this.startStills(hh)
          }, xh = "stills") : "no_game" === this.videoStatus && null !== bh && (Bh = () => {
            this.startVideo(hh, bh), this.setVideoStatus("not_filmed", null)
          }), null !== Bh) try {
          Bh()
        } catch (Vh) {
          console.warn(`Session replay couldn't start its ${xh}; recording DOM and events without it.`, Vh), this.videoUnavailable(`${xh} couldn't start: ${Vh instanceof Error?Vh.message:String(Vh)}`)
        }
      }
      startVideo(hh, bh) {
        var Bh, xh, Vh;
        const kh = new Rb,
          Oh = (0, Lh.p)(bh),
          vh = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Zh = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Rh), vh),
          Rh = new sb(this.deps.uploader, Oh, this.deps.manifest, this.deps.journal, vh, Zh);
        this.beginCapture(kh, Rh), this.joiner = Zh, this.deps.debug.joiner = null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.stats) && void 0 !== Bh ? Bh : null;
        const nh = (0, Dh.getOperatingSystem)(),
          oh = (0, ch.d)();
        this.postToWorker({
          type: "init",
          videoConfig: bh,
          partPlan: {
            ...Oh,
            partDurationMs: bh.partDurationMs,
            keyframeIntervalMs: bh.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: bh.softwareEncoderPlatforms.includes(nh),
            preferQualityLatency: "ios" === nh
          },
          journalRecordingId: null !== (xh = null === (Vh = this.deps.journal) || void 0 === Vh ? void 0 : Vh.recordingId) && void 0 !== xh ? xh : null
        });
        const Wh = function(hh, bh, Bh, xh) {
          const Vh = xh && hh.streamGrabEngines.includes(Bh) ? "stream" : hh.videoFrameGrabPlatforms.includes(bh) ? "videoFrame" : "bitmap";
          return {
            path: Vh,
            frameCostFloorMs: Math.max(hh.captureFrameCostFloorMs, "stream" === Vh ? 2.5 : 0, "ios" === bh ? 3.5 : 0)
          }
        }(bh, nh, oh, Hb.isSupported() && !hh.renderer.endsWith("webgpu"));
        this.capture = new tb(kh, bh.maxFps, {
          msPerSecond: bh.captureBudgetMsPerSecond,
          frameCostFloorMs: Wh.frameCostFloorMs
        }, {
          path: Wh.path,
          maxMacroblocks: bh.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: hh => {
            this.endVideo(), this.videoStopped("stopped_error", hh)
          },
          pausedChanged: cb.k
        }), this.capture.start(hh)
      }
      startStills(hh) {
        const bh = new Rb,
          Bh = new sb(this.deps.uploader, yb, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(bh, Bh), this.postToWorker({
          type: "stillsInit",
          plan: Db
        }), this.capture = new tb(bh, 2, Gb, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: hh => {
            this.endVideo(), this.videoStopped("stopped_error", hh)
          },
          pausedChanged: cb.k
        }), this.capture.start(hh)
      }
      beginCapture(hh, bh) {
        hh.onmessage = hh => {
          this.onWorkerMessage(hh.data, bh)
        }, hh.onerror = bh => {
          console.error("Session replay video worker error.", bh.message), this.worker === hh && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${bh.message||"it didn't load"}`))
        }, this.worker = hh, this.uploads = bh, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(hh, bh, Bh) {
        return new lb(hh, this.deps.recording.uploadToken, new bb(hh.url), {
          stored: (hh, Bh, xh) => {
            bh().joinedStored(hh, Bh, xh), this.deps.pageExit.segmentLanded()
          },
          handBack: (hh, Bh, xh, Vh) => {
            bh().joinedHandedBack(hh, Bh, xh, Vh)
          },
          cut: Bh
        }, {
          wait: pb,
          nowMs: Date.now,
          maxHeldBytes: Kb[this.deps.platformType]
        })
      }
      onWorkerMessage(hh, bh) {
        var Bh, xh, Vh, kh;
        switch (hh.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), bh.onWorkerMessage(hh, "videoSegmentOpened" === hh.type ? null === (Bh = this.deps.dom()) || void 0 === Bh ? void 0 : Bh.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(hh, document.hidden);
            break;
          case "stats":
            Vh = this.deps.debug, kh = hh.stats, Vh.workerStats.push(kh), Vh.workerStats.length > 120 && Vh.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(hh.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = hh.level, null === (xh = this.capture) || void 0 === xh || xh.setMaxFps(hh.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, dh.b)(),
              level: hh.level,
              maxFps: hh.maxFps,
              reason: hh.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${hh.level} (${hh.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(hh.reason)
        }
      }
      videoUnavailable(hh) {
        var bh, Bh;
        null === (bh = this.capture) || void 0 === bh || bh.stop(), this.capture = null, null === (Bh = this.worker) || void 0 === Bh || Bh.terminate(), this.worker = null, this.videoStopped("stopped_error", hh)
      }
      videoStopped(hh, bh) {
        (0, zb.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = bh, "stopped_error" === hh && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(hh, bh))
      }
      setVideoStatus(hh, bh) {
        this.videoStatus = hh, (0, zb.k)(hh) || (0, qb.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, cb.n)(hh, bh)
      }
      maybeLogStats(hh) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const bh = Math.round(1e3 * hh.encodedFrames / hh.windowMs);
        console.warn(`Session replay stats: ${bh} fps encoded, ${hh.encodeWidth}x${hh.encodeHeight} ${hh.hardwareAcceleration}`)
      }
      onCellular() {
        (0, zb.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var hh;
        null === (hh = this.capture) || void 0 === hh || hh.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const bh = this.worker;
        this.worker = null, setTimeout((() => {
          null === bh || void 0 === bh || bh.terminate()
        }), 15e3)
      }
      postToWorker(hh) {
        var bh;
        null === (bh = this.worker) || void 0 === bh || bh.postMessage(hh)
      }
    }
    const rb = 3 * Sh.c / 4,
      Ub = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Ab = Bh(43258);
    const Mb = {
        count: 1,
        maxBytes: Lh.j
      },
      Eb = "image/jpeg";
    class ub {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sh.e;
        this.uploader = hh, this.manifest = bh, this.relay = Bh, this.keepalive = xh, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(hh, bh) {
        let {
          bytes: Bh,
          small: xh,
          atMs: Vh
        } = hh;
        const kh = Bh.byteLength <= Mb.maxBytes ? Bh : xh;
        null !== kh && (this.latest = {
          bytes: kh,
          small: xh,
          atMs: Vh
        }, bh && this.upload())
      }
      upload() {
        var hh, bh;
        const Bh = this.latest;
        if (this.stopped || null === Bh || Bh.atMs <= (null !== (hh = null === (bh = this.queued) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
        const xh = this.takeSequence();
        this.queued = {
          atMs: Bh.atMs,
          sequence: xh
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Eb,
          bytes: Bh.bytes,
          meta: {
            type: "still",
            atMs: Bh.atMs,
            sequence: xh
          },
          part: {
            sequence: xh,
            index: 0,
            slots: Mb
          }
        })
      }
      landed(hh) {
        this.manifest.setStill(hh.atMs, hh.sequence), this.uploader.closeSegment("still", hh.sequence)
      }
      dropped(hh) {
        this.uploader.closeSegment("still", hh.sequence)
      }
      beacon() {
        var hh, bh, Bh, xh;
        const Vh = this.latest;
        if (this.stopped || null === Vh || Vh.atMs <= (null !== (hh = null === (bh = this.manifest.contents.still) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
        const kh = (null === (Bh = this.queued) || void 0 === Bh ? void 0 : Bh.atMs) === Vh.atMs ? this.queued : null;
        if (null !== kh && this.keepalive.isInFlight(Eb)) return void this.manifest.setStill(Vh.atMs, kh.sequence);
        const Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.sequence) && void 0 !== xh ? xh : this.nextSequence,
          vh = this.uploader.peekTarget("still", Oh, 0);
        if (void 0 !== vh)
          for (const Zh of [Vh.bytes, Vh.small])
            if (null !== Zh && this.sendBeacon(vh, Zh)) return null === kh && this.takeSequence(), void this.manifest.setStill(Vh.atMs, Oh)
      }
      sendBeacon(hh, bh) {
        var Bh, xh;
        const Vh = null !== (Bh = null === (xh = this.relay) || void 0 === xh ? void 0 : xh.beacon({
          method: "POST",
          url: hh.url,
          fields: hh.fields
        }, bh, Eb, this.keepalive)) && void 0 !== Bh ? Bh : null;
        if (null !== Vh) return Vh;
        const {
          form: kh,
          byteLength: Oh
        } = (0, Ab.j)(hh, bh, Eb);
        return this.keepalive.sendUploadBeacon(hh.url, kh, Oh)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const hh = this.nextSequence++;
        return this.prefetchNext(), hh
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Eb, Mb)
      }
    }
    var hB = Bh(7748),
      bB = Bh(43261),
      BB = Bh(43263),
      xB = Bh(43282),
      VB = Bh(10174),
      kB = Bh(10179);

    function OB(hh) {
      return 50 * Math.floor(hh / 50)
    }
    class vB {
      constructor() {
        this.writer = new VB.d((0, dh.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(hh, bh, Bh) {
        null !== hh && (this.setActionBits(hh.getActionBits(), (0, dh.b)()), this.setPointerLocked(hh.isPointerLocked(), (0, dh.b)()), this.unsubscribers.push(hh.onKey(((hh, bh, xh, Vh, kh, Oh) => {
          const vh = (0, kB.f)(hh);
          kh || !Bh ? this.writer.writeKey(OB(Oh), vh, bh, xh, Vh) : 0 !== vh && null === (0, kB.j)(hh) && this.writer.writeKey(OB(Oh), 0, bh, xh, Vh)
        })), hh.onActions(((hh, bh) => {
          this.setActionBits(hh, bh)
        })), hh.onPointerLock(((hh, bh) => {
          this.setPointerLocked(hh, bh)
        })))), this.unsubscribers.push((0, fb.Cb)((() => {
          const hh = (0, fb.j)();
          this.writer.writeFrame((0, dh.b)() - hh, hh), this.framesSinceFpsSample++, bh()
        })))
      }
      writeState(hh, bh) {
        this.writer.writeState((0, dh.b)(), {
          backingWidth: hh.canvas.width,
          backingHeight: hh.canvas.height,
          cssWidth: hh.cssWidth,
          cssHeight: hh.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: hh.renderer,
          pingMs: hh.pingMs,
          hidden: bh,
          qualityLevel: hh.qualityLevel
        })
      }
      writeEvent(hh) {
        this.writer.writeEvent((0, dh.b)(), hh)
      }
      sampleFps() {
        const hh = performance.now(),
          bh = hh - this.lastFpsSampleMs,
          Bh = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = hh, this.framesSinceFpsSample = 0, 0 === Bh || bh <= 0 ? null : 1e3 * Bh / bh
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const hh = this.writer.chunkStartMs,
          bh = (0, dh.b)(),
          Bh = this.writer.takeChunk(bh);
        return 0 !== this.actionBits && this.writer.writeActions(bh, this.actionBits), this.pointerLocked && this.writer.writeEvent(bh, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Bh,
          startMs: hh,
          endMs: bh
        }
      }
      stop() {
        for (const hh of this.unsubscribers) hh();
        this.unsubscribers = []
      }
      setPointerLocked(hh, bh) {
        hh !== this.pointerLocked && (this.pointerLocked = hh, this.writer.writeEvent(bh, hh ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(hh, bh) {
        hh !== this.actionBits && (this.actionBits = hh, this.writer.writeActions(OB(bh), hh))
      }
    }
    var ZB = Bh(43286);
    class RB {
      constructor(hh, bh) {
        var Bh;
        this.recording = hh, this.telemetry = new vB, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const xh = bh.dryRun ? null : null !== (Bh = hh.partJoiner) && void 0 !== Bh ? Bh : null,
          Vh = null === xh ? null : (0, Eh.j)(Bb(xh)),
          Oh = bh.dryRun ? new Ab.e : new Ab.f((0, Jh.b)().segmentUploadUrl, {
            relay: Vh
          }),
          vh = bh.dryRun ? function(hh) {
            var bh, Bh, xh, Vh;
            const Oh = kh[hh],
              vh = Ph("replayLowMemoryFps");
            return {
              ...Oh,
              maxFps: null !== (bh = Ph("replayMaxFps")) && void 0 !== bh ? bh : Oh.maxFps,
              maxMacroblocks: null !== (Bh = Ph("replayMaxMacroblocks")) && void 0 !== Bh ? Bh : Oh.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (xh = Ph("replayCaptureBudgetMs")) && void 0 !== xh ? xh : Oh.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Vh = Ph("replayCaptureCostFloorMs")) && void 0 !== Vh ? Vh : Oh.captureFrameCostFloorMs,
              softwareEncoderPlatforms: rh("replayEncoder", "software", "hardware", Oh.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: rh("replayGrab", "videoFrame", "bitmap", Oh.videoFrameGrabPlatforms),
              streamGrabEngines: Uh(Oh.streamGrabEngines),
              lowMemoryVideo: null === vh ? Oh.lowMemoryVideo : {
                ...Oh.lowMemoryVideo,
                maxFps: vh
              }
            }
          }(bh.platformType) : hh.videoConfig && (Rh = hh.videoConfig, nh = bh.platformType, {
            ...kh[nh],
            ...Rh
          });
        var Rh, nh;
        const oh = (0, zb.d)(vh);
        this.videoConfig = vh && (0, zb.i)(vh), (0, qb.k)((0, zb.k)(oh) ? "video" : "dom_only", hh), this.manifest = new sh(hh.recordingId, hh.uploadToken, !bh.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: hh.expiresAtMs - 6e4,
          onSend: hh => {
            var bh;
            null === (bh = this.journal) || void 0 === bh || bh.manifestSent(hh)
          },
          onListed: hh => {
            let {
              list: bh,
              value: Bh
            } = hh;
            var xh, Vh;
            if ("videoSegments" === bh) null === (xh = this.video.uploads) || void 0 === xh || xh.listed(Bh.sequence, null !== (Vh = Bh.parts) && void 0 !== Vh ? Vh : null);
            else if ("telemetrySegments" === bh) {
              var kh;
              null === (kh = this.journal) || void 0 === kh || kh.telemetrySettled(Bh.sequence)
            } else {
              var Oh;
              null === (Oh = this.journal) || void 0 === Oh || Oh.domSettled(Bh.sequence)
            }
          }
        }), !bh.dryRun && xB.c.supported && (this.journal = new kb(new xB.c, hh, this.manifest.contents, (0, Jh.b)())), this.debug = function() {
          const hh = {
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
          return window.sessionReplayDebug = hh, hh
        }(), this.uploader = new gb(Oh, hh.uploadToken, {
          ...Lb,
          maxBacklogBytes: Ub[bh.platformType],
          wait: pb
        }, {
          onUploaded: (hh, bh) => {
            var Bh;
            this.debug.uploadedBytesByKind[hh.kind] = (null !== (Bh = this.debug.uploadedBytesByKind[hh.kind]) && void 0 !== Bh ? Bh : 0) + hh.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(hh.meta, bh, hh.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (hh, bh, Bh) => {
            var xh;
            if (console.warn(`Session replay dropped a ${hh.kind} segment: ${bh}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === hh.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (xh = this.video.uploads) || void 0 === xh || xh.dropped(hh.meta);
            else if ("still" === hh.meta.type) this.stills.dropped(hh.meta);
            else if ("telemetry" === hh.meta.type && null !== Bh) {
              var Vh;
              null === (Vh = this.journal) || void 0 === Vh || Vh.telemetrySettled(Bh)
            } else if ("dom" === hh.meta.type && null !== Bh) {
              var kh;
              null === (kh = this.journal) || void 0 === kh || kh.domSettled(Bh)
            }
          },
          onStopped: hh => {
            this.stop(`uploads refused: ${hh}`)
          }
        }), this.stills = new ub(this.uploader, this.manifest, Vh), this.pageExit = new Ob({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var hh, bh;
            null === (hh = this.dom) || void 0 === hh || hh.cut(), null === (bh = this.dom) || void 0 === bh || bh.cutAfterNextBatch()
          },
          postToWorker: hh => {
            this.video.postToWorker(hh)
          },
          writeEvent: hh => {
            this.telemetry.writeEvent(hh)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var hh;
            null === (hh = this.video.joiner) || void 0 === hh || hh.releaseAll()
          }
        }), this.video = new Pb({
          recording: hh,
          videoConfig: this.videoConfig,
          joinerAccess: xh,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: bh.dryRun ? {
            logStats: !0 === eh.e.getItem("replayLogStats")
          } : yh,
          platformType: bh.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, oh);
        const Wh = bh.dryRun ? function() {
          var hh;
          const bh = null !== (hh = (0, Gh.e)() ? jh.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== hh ? hh : eh.e.getItem("replayPostHogHost");
          return "string" === typeof bh && bh.length > 0 ? {
            apiHost: bh,
            projectApiKey: "dry-run"
          } : null
        }() : hh.posthog;
        if (this.ownFpsMonitor = null === Wh ? new ZB.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Zh.i.subscribe("sessionReplayLowFps", (hh => {
            let {
              low: bh
            } = hh;
            this.isStopped || this.onLowFps(bh)
          })), Zh.i.subscribe("sessionReplayStayProgress", (hh => {
            !this.isStopped && this.manifest.updateCurrentStay(hh) && this.manifest.sendSoon()
          })), Zh.i.subscribe("sessionReplayGameQuit", (hh => {
            let {
              reasons: bh,
              gameName: Bh
            } = hh;
            bh.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Bh) && this.pageExit.sendManifest()
          })), null !== bh.currentGame && (this.listStay(bh.currentGame), Zh.i.OW("sessionReplayStayOpened", bh.currentGame.gameNameWithVariation)), this.start(hh.expiresAtMs), this.dom = null, null !== Wh) {
          const Bh = new Yh(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: hh => this.isStopped || this.pageExit.isHiding || document.hidden && !hh
          }, this.journal, new Qh.d, bh.dryRun ? null : new zh(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Bh, (0, cb.b)({
            recording: hh,
            posthog: Wh,
            videoStatus: this.video.videoStatus,
            dryRun: bh.dryRun,
            timelineJournal: this.journal,
            onDomBatch: hh => {
              Bh.add(hh)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var hh, bh;
        return null !== (hh = null === (bh = this.videoConfig) || void 0 === bh ? void 0 : bh.manifestIntervalMs) && void 0 !== hh ? hh : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(hh) {
        const {
          lobbyName: bh,
          ...Bh
        } = hh;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === bh ? Bh : {
          ...Bh,
          lobbyName: bh
        })
      }
      gameJoined(hh) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(hh), Zh.i.OW("sessionReplayStayOpened", hh.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(hh, bh) {
        this.isStopped || (this.manifest.addCreatorGrant(hh, bh), this.manifest.send())
      }
      onLowFps(hh) {
        this.lowFpsOpen = hh, hh && this.manifest.flagCurrentGame("lowFps")
      }
      start(hh) {
        const bh = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var hh;
          this.flushTelemetry(), null === (hh = this.dom) || void 0 === hh || hh.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, hh - Date.now() - 6e4))), this.pageExit.listen(bh), this.telemetry.attach((0, BB.c)(), (() => {
          var hh;
          null === (hh = this.video.capture) || void 0 === hh || hh.onAfterRender()
        }), (0, Oh.r)(this.recording));
        for (const Bh of ["error", "unhandledrejection"]) window.addEventListener(Bh, (hh => {
          (0, bB.c)(hh) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: bh
        });
        (0, zb.h)((() => {
          this.video.onCellular()
        }), bh), null !== this.journal && (0, hB.d)(bh)
      }
      stop(hh) {
        var bh, Bh;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${hh}`), this.debug.stoppedReason = hh, this.lifetime.abort();
          for (const hh of this.timers) clearTimeout(hh);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, cb.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (bh = this.dom) || void 0 === bh || bh.cut(), null === (Bh = this.dom) || void 0 === Bh || Bh.close(), this.video.endVideo(), this.manifest.send(), (0, qb.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var hh, bh;
        const Bh = this.video.canvasWatch.check();
        if (null === Bh) return;
        const {
          cssSize: xh
        } = this.video.canvasWatch, Vh = (0, vh.f)();
        this.telemetry.writeState({
          canvas: null !== (hh = Bh.backing) && void 0 !== hh ? hh : Bh.canvas,
          cssWidth: xh.width,
          cssHeight: xh.height,
          renderer: Bh.renderer,
          pingMs: Vh,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= rb && this.flushTelemetry();
        const kh = this.telemetry.sampleFps(),
          Oh = document.hidden ? null : kh;
        if (null === (bh = this.ownFpsMonitor) || void 0 === bh || bh.addSample(Oh, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Oh,
            pingMs: Vh
          }), null !== this.video.capture) {
          const {
            averageMs: hh,
            fps: bh,
            grabPath: Bh
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: hh,
            budgetFps: bh,
            grabPath: Bh
          }
        }
      }
      onSegmentUploaded(hh, bh, Bh) {
        var xh;
        if ("video" === hh.type) null === (xh = this.video.uploads) || void 0 === xh || xh.landed(hh, bh);
        else if ("still" === hh.type) this.stills.landed(hh);
        else if ("dom" === hh.type) {
          var Vh;
          null === (Vh = this.journal) || void 0 === Vh || Vh.domLanded(bh, hh.chunk), this.manifest.addDomSegment({
            sequence: bh,
            ...hh.chunk
          })
        } else {
          var kh;
          null === (kh = this.journal) || void 0 === kh || kh.telemetryLanded(bh, Bh, hh.startMs, hh.endMs), this.manifest.addTelemetrySegment(bh, hh.startMs, hh.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: hh,
          startMs: bh,
          endMs: Bh
        } = this.telemetry.takeChunk(), xh = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: hh,
          meta: {
            type: "telemetry",
            startMs: bh,
            endMs: Bh
          }
        });
        var Vh;
        null !== xh && (null === (Vh = this.journal) || void 0 === Vh || Vh.telemetryQueued(xh, hh, bh, Bh));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39741: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh,
      h: () => vh,
      k: () => kh,
      l: () => Oh
    });
    const xh = 4194304,
      Vh = 16777216,
      kh = 25,
      Oh = 4096,
      vh = 8192
  },
  39739: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      f: () => Zh,
      i: () => Vh,
      m: () => vh,
      o: () => Oh,
      p: () => nh,
      r: () => Rh,
      s: () => oh
    });
    var xh = Bh(39741);
    const Vh = "/v1/part",
      kh = "/v1/finish",
      Oh = "/v1/release",
      vh = "/v1/relay",
      Zh = xh.c,
      Rh = 6e4,
      nh = 15e3;

    function oh(hh) {
      return Math.ceil(hh / 16384 * 1e3)
    }
  },
  10174: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Lh,
      h: () => ph
    });
    var xh = Bh(10179);
    const Vh = 827609666,
      kh = 2,
      Oh = 1,
      vh = 13,
      Zh = 1,
      Rh = 2,
      nh = 3,
      oh = 4,
      Wh = 5,
      Th = 7,
      Hh = 19,
      th = 6,
      fh = 7,
      Xh = 7,
      Kh = 1,
      mh = 2,
      wh = 4,
      lh = 65535,
      Ch = 10,
      ih = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Yh = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Qh(hh) {
      return Math.max(0, Math.min(lh, Math.round(hh)))
    }
    class Lh {
      constructor(hh) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(hh)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - vh
      }
      writeFrame(hh, bh) {
        this.reserve(Th);
        const Bh = this.view,
          xh = this.length;
        Bh.setUint8(xh, Zh), Bh.setUint32(xh + 1, this.timeUnits(hh), !0), Bh.setUint16(xh + 5, Qh(100 * bh), !0), this.length += Th
      }
      writeState(hh, bh) {
        this.reserve(Hh);
        const Bh = this.view,
          xh = this.length;
        Bh.setUint8(xh, Rh), Bh.setUint32(xh + 1, this.timeUnits(hh), !0), Bh.setUint16(xh + 5, Qh(bh.backingWidth), !0), Bh.setUint16(xh + 7, Qh(bh.backingHeight), !0), Bh.setUint16(xh + 9, Qh(bh.cssWidth), !0), Bh.setUint16(xh + 11, Qh(bh.cssHeight), !0), Bh.setUint16(xh + 13, Qh(100 * bh.devicePixelRatio), !0), Bh.setUint8(xh + 15, ih.indexOf(bh.renderer)), Bh.setUint16(xh + 16, null === bh.pingMs ? lh : Qh(Math.min(bh.pingMs, lh - 1)), !0), Bh.setUint8(xh + 18, (bh.hidden ? 1 : 0) | (7 & bh.qualityLevel) << 1), this.length += Hh
      }
      writeEvent(hh, bh) {
        this.reserve(th);
        const Bh = this.length;
        this.view.setUint8(Bh, nh), this.view.setUint32(Bh + 1, this.timeUnits(hh), !0), this.view.setUint8(Bh + 5, Yh.indexOf(bh)), this.length += th
      }
      writeActions(hh, bh) {
        this.reserve(fh);
        const Bh = this.length;
        this.view.setUint8(Bh, oh), this.view.setUint32(Bh + 1, this.timeUnits(hh), !0), this.view.setUint16(Bh + 5, bh, !0), this.length += fh
      }
      writeKey(hh, bh, Bh, xh, Vh) {
        this.reserve(Xh);
        const kh = this.length;
        this.view.setUint8(kh, Wh), this.view.setUint32(kh + 1, this.timeUnits(hh), !0), this.view.setUint8(kh + 5, bh), this.view.setUint8(kh + 6, (Bh ? Kh : 0) | (xh ? mh : 0) | (Vh ? wh : 0)), this.length += Xh
      }
      takeChunk(hh) {
        const bh = this.buffer.slice(0, this.length);
        return this.startChunk(hh), bh
      }
      startChunk(hh) {
        this.baseEpochMs = hh, this.view.setUint32(0, Vh, !0), this.view.setUint8(4, kh), this.view.setFloat64(5, hh, !0), this.length = vh
      }
      timeUnits(hh) {
        return Math.max(0, Math.round((hh - this.baseEpochMs) * Ch))
      }
      reserve(hh) {
        if (this.length + hh <= this.buffer.byteLength) return;
        const bh = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(bh).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = bh, this.view = new DataView(bh)
      }
    }

    function ph(hh) {
      const bh = new DataView(hh),
        Bh = hh.byteLength < vh ? 0 : bh.getUint8(4);
      if (Bh < Oh || Bh > kh || bh.getUint32(0, !0) !== Vh) throw new Error(`Not a version ${Oh}-${kh} replay telemetry chunk`);
      const Qh = bh.getFloat64(5, !0),
        Lh = {
          baseEpochMs: Qh,
          inputRecorded: Bh >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        ph = hh => Qh + bh.getUint32(hh, !0) / Ch;
      let dh = vh;
      for (; dh < hh.byteLength;) {
        const hh = bh.getUint8(dh);
        if (hh === Zh) Lh.frames.push({
          atMs: ph(dh + 1),
          cpuFrameMs: bh.getUint16(dh + 5, !0) / 100
        }), dh += Th;
        else if (hh === Rh) {
          var Ih;
          const hh = bh.getUint16(dh + 16, !0),
            Bh = bh.getUint8(dh + 18);
          Lh.states.push({
            atMs: ph(dh + 1),
            backingWidth: bh.getUint16(dh + 5, !0),
            backingHeight: bh.getUint16(dh + 7, !0),
            cssWidth: bh.getUint16(dh + 9, !0),
            cssHeight: bh.getUint16(dh + 11, !0),
            devicePixelRatio: bh.getUint16(dh + 13, !0) / 100,
            renderer: null !== (Ih = ih[bh.getUint8(dh + 15)]) && void 0 !== Ih ? Ih : "unknown",
            pingMs: hh === lh ? null : hh,
            hidden: 1 === (1 & Bh),
            qualityLevel: Bh >> 1 & 7
          }), dh += Hh
        } else if (hh === nh) {
          var Jh;
          Lh.events.push({
            atMs: ph(dh + 1),
            event: null !== (Jh = Yh[bh.getUint8(dh + 5)]) && void 0 !== Jh ? Jh : "none"
          }), dh += th
        } else if (hh === oh && Lh.inputRecorded) Lh.actions.push({
          atMs: ph(dh + 1),
          bits: bh.getUint16(dh + 5, !0)
        }), dh += fh;
        else {
          if (hh !== Wh || !Lh.inputRecorded) throw new Error(`Unknown replay telemetry record type ${hh} at byte ${dh}`);
          {
            var Sh;
            const hh = bh.getUint8(dh + 6);
            Lh.keys.push({
              atMs: ph(dh + 1),
              code: null !== (Sh = xh.b[bh.getUint8(dh + 5)]) && void 0 !== Sh ? Sh : xh.b[0],
              down: 0 !== (hh & Kh),
              bound: 0 !== (hh & mh),
              inPlay: 0 !== (hh & wh)
            }), dh += Xh
          }
        }
      }
      return Lh
    }
  },
  43189: (hh, bh, Bh) => {
    function xh() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Vh(hh) {
      return hh instanceof Uint8Array && (!xh() || !Buffer.isBuffer(hh))
    }

    function kh(hh) {
      return hh instanceof ArrayBuffer
    }

    function Oh(hh) {
      return !!xh() && Buffer.isBuffer(hh)
    }
    var vh = Bh(43197).c,
      Zh = Bh(43201).e,
      Rh = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    bh.e = function(hh) {
      if (!Vh(hh) && !kh(hh) && !Oh(hh)) throw new TypeError(Rh);
      var bh = !1,
        Bh = !1;
      Vh(hh) ? bh = !0 : kh(hh) && (Bh = !0, hh = new Uint8Array(hh));
      var xh, vh, nh, oh = new Zh(hh),
        Wh = oh.maxCompressedLength();
      if (bh ? (xh = new Uint8Array(Wh), nh = oh.compressToBuffer(xh)) : Bh ? (xh = new ArrayBuffer(Wh), vh = new Uint8Array(xh), nh = oh.compressToBuffer(vh)) : (xh = Buffer.alloc(Wh), nh = oh.compressToBuffer(xh)), !xh.slice) {
        var Th = new Uint8Array(Array.prototype.slice.call(xh, 0, nh));
        if (bh) return Th;
        if (Bh) return Th.buffer;
        throw new Error("Not implemented")
      }
      return xh.slice(0, nh)
    }
  },
  43201: (hh, bh) => {
    var Bh = new Array(15);

    function xh(hh, bh) {
      return 506832829 * hh >>> bh
    }

    function Vh(hh, bh) {
      return hh[bh] + (hh[bh + 1] << 8) + (hh[bh + 2] << 16) + (hh[bh + 3] << 24)
    }

    function kh(hh, bh, Bh) {
      return hh[bh] === hh[Bh] && hh[bh + 1] === hh[Bh + 1] && hh[bh + 2] === hh[Bh + 2] && hh[bh + 3] === hh[Bh + 3]
    }

    function Oh(hh, bh, Bh, xh, Vh) {
      return Bh <= 60 ? (xh[Vh] = Bh - 1 << 2, Vh += 1) : Bh < 256 ? (xh[Vh] = 240, xh[Vh + 1] = Bh - 1, Vh += 2) : (xh[Vh] = 244, xh[Vh + 1] = Bh - 1 & 255, xh[Vh + 2] = Bh - 1 >>> 8, Vh += 3),
        function(hh, bh, Bh, xh, Vh) {
          var kh;
          for (kh = 0; kh < Vh; kh++) Bh[xh + kh] = hh[bh + kh]
        }(hh, bh, xh, Vh, Bh), Vh + Bh
    }

    function vh(hh, bh, Bh, xh) {
      return xh < 12 && Bh < 2048 ? (hh[bh] = 1 + (xh - 4 << 2) + (Bh >>> 8 << 5), hh[bh + 1] = 255 & Bh, bh + 2) : (hh[bh] = 2 + (xh - 1 << 2), hh[bh + 1] = 255 & Bh, hh[bh + 2] = Bh >>> 8, bh + 3)
    }

    function Zh(hh, bh, Bh, xh) {
      for (; xh >= 68;) bh = vh(hh, bh, Bh, 64), xh -= 64;
      return xh > 64 && (bh = vh(hh, bh, Bh, 60), xh -= 60), vh(hh, bh, Bh, xh)
    }

    function Rh(hh, bh, vh, Rh, nh) {
      for (var oh = 1; 1 << oh <= vh && oh <= 14;) oh += 1;
      var Wh = 32 - (oh -= 1);
      "undefined" === typeof Bh[oh] && (Bh[oh] = new Uint16Array(1 << oh));
      var Th, Hh = Bh[oh];
      for (Th = 0; Th < Hh.length; Th++) Hh[Th] = 0;
      var th, fh, Xh, Kh, mh, wh, lh, Ch, ih, Yh, Qh = bh + vh,
        Lh = bh,
        ph = bh,
        dh = !0;
      if (vh >= 15)
        for (th = Qh - 15, Xh = xh(Vh(hh, bh += 1), Wh); dh;) {
          wh = 32, Kh = bh;
          do {
            if (fh = Xh, lh = wh >>> 5, wh += 1, Kh = (bh = Kh) + lh, bh > th) {
              dh = !1;
              break
            }
            Xh = xh(Vh(hh, Kh), Wh), mh = Lh + Hh[fh], Hh[fh] = bh - Lh
          } while (!kh(hh, bh, mh));
          if (!dh) break;
          nh = Oh(hh, ph, bh - ph, Rh, nh);
          do {
            for (Ch = bh, ih = 4; bh + ih < Qh && hh[bh + ih] === hh[mh + ih];) ih += 1;
            if (bh += ih, nh = Zh(Rh, nh, Ch - mh, ih), ph = bh, bh >= th) {
              dh = !1;
              break
            }
            Hh[xh(Vh(hh, bh - 1), Wh)] = bh - 1 - Lh, mh = Lh + Hh[Yh = xh(Vh(hh, bh), Wh)], Hh[Yh] = bh - Lh
          } while (kh(hh, bh, mh));
          if (!dh) break;
          Xh = xh(Vh(hh, bh += 1), Wh)
        }
      return ph < Qh && (nh = Oh(hh, ph, Qh - ph, Rh, nh)), nh
    }

    function nh(hh) {
      this.array = hh
    }
    nh.prototype.maxCompressedLength = function() {
      var hh = this.array.length;
      return 32 + hh + Math.floor(hh / 6)
    }, nh.prototype.compressToBuffer = function(hh) {
      var bh, Bh = this.array,
        xh = Bh.length,
        Vh = 0,
        kh = 0;
      for (kh = function(hh, bh, Bh) {
          do {
            bh[Bh] = 127 & hh, (hh >>>= 7) > 0 && (bh[Bh] += 128), Bh += 1
          } while (hh > 0);
          return Bh
        }(xh, hh, kh); Vh < xh;) kh = Rh(Bh, Vh, bh = Math.min(xh - Vh, 65536), hh, kh), Vh += bh;
      return kh
    }, bh.e = nh
  },
  43197: (hh, bh) => {
    var Bh = [0, 255, 65535, 16777215, 4294967295];

    function xh(hh, bh, Bh, xh, Vh) {
      var kh;
      for (kh = 0; kh < Vh; kh++) Bh[xh + kh] = hh[bh + kh]
    }

    function Vh(hh, bh, Bh, xh) {
      var Vh;
      for (Vh = 0; Vh < xh; Vh++) hh[bh + Vh] = hh[bh - Bh + Vh]
    }

    function kh(hh) {
      this.array = hh, this.pos = 0
    }
    kh.prototype.readUncompressedLength = function() {
      for (var hh, bh, Bh = 0, xh = 0; xh < 32 && this.pos < this.array.length;) {
        if (hh = this.array[this.pos], this.pos += 1, (bh = 127 & hh) << xh >>> xh !== bh) return -1;
        if (Bh |= bh << xh, hh < 128) return Bh;
        xh += 7
      }
      return -1
    }, kh.prototype.uncompressToBuffer = function(hh) {
      for (var bh, kh, Oh, vh, Zh = this.array, Rh = Zh.length, nh = this.pos, oh = 0; nh < Zh.length;)
        if (bh = Zh[nh], nh += 1, 0 === (3 & bh)) {
          if ((kh = 1 + (bh >>> 2)) > 60) {
            if (nh + 3 >= Rh) return !1;
            Oh = kh - 60, kh = 1 + ((kh = Zh[nh] + (Zh[nh + 1] << 8) + (Zh[nh + 2] << 16) + (Zh[nh + 3] << 24)) & Bh[Oh]), nh += Oh
          }
          if (nh + kh > Rh) return !1;
          xh(Zh, nh, hh, oh, kh), nh += kh, oh += kh
        } else {
          switch (3 & bh) {
            case 1:
              kh = 4 + (bh >>> 2 & 7), vh = Zh[nh] + (bh >>> 5 << 8), nh += 1;
              break;
            case 2:
              if (nh + 1 >= Rh) return !1;
              kh = 1 + (bh >>> 2), vh = Zh[nh] + (Zh[nh + 1] << 8), nh += 2;
              break;
            case 3:
              if (nh + 3 >= Rh) return !1;
              kh = 1 + (bh >>> 2), vh = Zh[nh] + (Zh[nh + 1] << 8) + (Zh[nh + 2] << 16) + (Zh[nh + 3] << 24), nh += 4
          }
          if (0 === vh || vh > oh) return !1;
          Vh(hh, oh, vh, kh), oh += kh
        } return !0
    }, bh.c = kh
  },
  41990: hh => {
    hh.exports = function(hh, bh, Bh, xh) {
      var Vh = self || window;
      try {
        try {
          var kh;
          try {
            kh = new Vh.Blob([hh])
          } catch (Rh) {
            (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
          }
          var Oh = Vh.URL || Vh.webkitURL,
            vh = Oh.createObjectURL(kh),
            Zh = new Vh[bh](vh, Bh);
          return Oh.revokeObjectURL(vh), Zh
        } catch (Rh) {
          return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
        }
      } catch (Rh) {
        if (!xh) throw Error("Inline worker is not supported");
        return new Vh[bh](xh, Bh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);