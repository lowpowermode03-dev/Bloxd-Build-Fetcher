export const id = 72;
export const ids = [72];
export const modules = {
  42770: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      SessionReplayRecorder: () => jG
    });
    const Qk = {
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
      hk = {
        ...Qk,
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
      ck = {
        desktop: Qk,
        mobile: {
          ...hk,
          maxFps: 5
        },
        tablet: hk
      };
    var xk = Gk(5744),
      Hk = Gk(1731),
      Jk = Gk(27),
      dk = Gk(38928);
    const Zk = [2, 4, 9, 3],
      jk = xk.f,
      Mk = [jk.MouseInteraction, jk.MouseMove, jk.TouchMove],
      nk = [jk.MouseMove, jk.MouseInteraction, jk.Scroll, jk.ViewportResize, jk.Input, jk.TouchMove, jk.MediaInteraction, jk.Drag],
      ek = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Xk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return !1;
      const mk = kk.timestamp;
      return "number" === typeof mk && mk > 0 && mk <= 864e13
    }

    function Uk(kk) {
      var mk;
      return kk.type === xk.b.IncrementalSnapshot ? null === (mk = kk.data) || void 0 === mk ? void 0 : mk.source : void 0
    }
    class gk {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(kk) {
        this.eventCount++;
        const mk = Uk(kk);
        this.timestamps.push(kk.timestamp), this.active.push(function(kk) {
          var mk;
          return nk.includes(Uk(kk)) || kk.type === xk.b.Custom && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.tag) === xk.n.active
        }(kk));
        const Gk = function(kk) {
          var mk;
          const Gk = kk.data;
          if (kk.type === xk.b.Custom && "$json_ld" === (null === Gk || void 0 === Gk ? void 0 : Gk.tag)) return;
          const Qk = "string" === typeof(null === Gk || void 0 === Gk ? void 0 : Gk.href) ? Gk.href.trim() : void 0,
            hk = "string" === typeof(null === Gk || void 0 === Gk || null === (mk = Gk.payload) || void 0 === mk ? void 0 : mk.href) ? Gk.payload.href.trim() : void 0;
          return Qk || hk || void 0
        }(kk);
        Gk && this.addUrl(Gk), mk === jk.MouseInteraction && Zk.includes(kk.data.type) && this.clickCount++, mk === jk.Input && this.keypressCount++, Mk.includes(mk) && this.mouseActivityCount++;
        const Qk = kk.data;
        if (kk.type === xk.b.Plugin && "rrweb/console@1" === (null === Qk || void 0 === Qk ? void 0 : Qk.plugin)) {
          var hk;
          const kk = ek.get(null === (hk = Qk.payload) || void 0 === hk ? void 0 : hk.level);
          "warn" === kk ? this.consoleWarnCount++ : "error" === kk ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(kk) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: kk,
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
      addUrl(kk) {
        const mk = kk.slice(0, dk.l);
        this.firstUrl ??= mk, this.urls.size < dk.i && !this.urls.has(mk) && this.urlsLength + mk.length <= dk.h && (this.urls.add(mk), this.urlsLength += mk.length)
      }
      activeMs() {
        var kk;
        const mk = this.timestamps.map(((kk, mk) => mk)).sort(((kk, mk) => this.timestamps[kk] - this.timestamps[mk]));
        let Gk = 0,
          Qk = null,
          hk = 0;
        for (const xk of mk) {
          const kk = this.timestamps[xk],
            mk = this.active[xk],
            Hk = !Qk || mk && !Qk.isActive || Qk.isActive && hk + 5e3 < kk;
          var ck;
          if (hk = mk ? kk : hk, Hk) null !== (ck = Qk) && void 0 !== ck && ck.isActive && (Gk += Math.max(1, Qk.end - Qk.start)), Qk = {
            start: kk,
            end: kk,
            isActive: mk
          };
          else Qk.end = kk
        }
        return null !== (kk = Qk) && void 0 !== kk && kk.isActive && (Gk += Math.max(1, Qk.end - Qk.start)), Math.floor(Gk)
      }
    }
    const lk = dk.g / 3;
    class pk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = kk, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gk, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(kk) {
        const mk = kk.events.filter(Xk),
          Gk = mk.map((mk => JSON.stringify([kk.windowId, mk]) + "\n"));
        if (0 === Gk.length) return [];
        const Qk = [],
          hk = Gk.reduce(((kk, mk) => kk + mk.length), 0);
        !this.isEmpty && this.chars + hk > this.chunkChars && Qk.push(this.finish());
        let ck = !1;
        return mk.forEach(((kk, mk) => {
          const hk = Gk[mk];
          !this.isEmpty && this.chars + hk.length > this.chunkChars && (Qk.push(this.finish()), ck = !1), ck || (this.counter.addMessage(), ck = !0), this.counter.addEvent(kk), this.lines.push(hk), this.chars += hk.length, this.startMs = Math.min(this.startMs, kk.timestamp), this.endMs = Math.max(this.endMs, kk.timestamp), this.holdsSnapshot ||= kk.type === xk.b.FullSnapshot || kk.type === xk.b.Meta
        })), Qk.filter((kk => null !== kk))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: kk,
          endMs: mk,
          counter: Gk,
          holdsSnapshot: Qk,
          chunkIndex: hk,
          tailedChars: ck
        } = this, xk = {
          text: this.lines.join(""),
          startMs: kk,
          endMs: mk,
          counter: Gk,
          holdsSnapshot: Qk,
          chunkIndex: hk,
          tailedChars: ck
        };
        return this.reset(), xk
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > lk) return null;
        const kk = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, kk
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new gk, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function qk(kk) {
      let {
        text: mk
      } = kk;
      return mk.length <= lk
    }

    function Ck(kk) {
      const {
        text: mk,
        startMs: Gk,
        endMs: Qk,
        counter: hk,
        chunkIndex: ck,
        tailedChars: xk
      } = kk;
      return xk !== mk.length && qk(kk) ? {
        chunkIndex: ck,
        fromChar: xk,
        text: mk.slice(xk),
        startMs: Gk,
        endMs: Qk,
        summary: hk.finish(0)
      } : null
    }

    function Rk(kk, mk) {
      let {
        startMs: Gk,
        endMs: Qk,
        counter: hk,
        holdsSnapshot: ck
      } = kk, {
        bytes: xk,
        inflatedBytes: Hk
      } = mk;
      return xk.byteLength > dk.e || Hk > dk.g ? (console.warn(`Session replay: dropped a ${Hk}-byte page recording chunk, over the size limits`), null) : {
        bytes: xk,
        startMs: Gk,
        endMs: Qk,
        summary: hk.finish(Hk),
        holdsSnapshot: ck
      }
    }
    var Pk = Gk(42774);
    class Lk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.uploader = kk, this.timing = mk, this.journal = Gk, this.packer = Qk, this.exit = hk, this.writer = new pk, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(kk) {
        this.pack(this.writer.add(kk)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const mk = this.journal;
        null === mk || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const kk = this.writer.takeTail();
          null !== kk && mk.domTail(kk)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const kk = this.writer.finish();
        this.pack(null === kk ? [] : [kk])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const kk = this.packing[this.packing.length - 1];
        return void 0 !== kk ? new Promise((mk => {
          const Gk = kk.onQueued;
          kk.onQueued = () => {
            null === Gk || void 0 === Gk || Gk(), mk()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(kk) {
        const mk = kk.filter((kk => {
            const mk = function(kk) {
              let {
                text: mk
              } = kk;
              return mk.length <= dk.g || (console.warn(`Session replay: dropped a page recording chunk of ${mk.length} characters, over the size limits`), !1)
            }(kk);
            var Gk;
            mk || (null === (Gk = this.journal) || void 0 === Gk || Gk.domTailDropped(kk.chunkIndex));
            return mk
          })),
          Gk = this.journalWorks() && mk.every((kk => qk(kk))) && this.packing.every((kk => kk.journalled));
        if (this.timing.packsNow(Gk)) {
          for (const kk of mk) this.packing.push({
            text: kk,
            packed: null,
            journalled: this.tailHolds(kk)
          });
          for (const kk of [...this.packing]) this.packHere(kk);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const Qk of mk) {
          const kk = null === this.journal ? null : Ck(Qk);
          null !== kk && this.journal.domTail(kk);
          const mk = {
            text: Qk,
            packed: null,
            journalled: this.tailHolds(Qk)
          };
          this.packing.push(mk), this.packer.pack(Qk.text).then((kk => {
            mk.packed = kk, this.queuePacked()
          }), (() => {
            this.packHere(mk), this.queuePacked()
          }))
        }
      }
      packHere(kk) {
        const mk = this.packing.indexOf(kk);
        if (!(mk < 0)) try {
          kk.packed ??= (0, Pk.c)(kk.text.text)
        } catch (hk) {
          var Gk, Qk;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", hk), this.packing.splice(mk, 1), null === (Gk = this.journal) || void 0 === Gk || Gk.domTailDropped(kk.text.chunkIndex), null === (Qk = kk.onQueued) || void 0 === Qk || Qk.call(kk)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(kk) {
        return this.journalWorks() && qk(kk)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: kk,
            packed: mk,
            onQueued: Gk
          } = this.packing.shift();
          this.enqueue(kk.chunkIndex, Rk(kk, mk)), null === Gk || void 0 === Gk || Gk()
        }
      }
      enqueue(kk, mk) {
        var Gk, Qk;
        if (null === mk) return void(null === (Qk = this.journal) || void 0 === Qk || Qk.domTailDropped(kk));
        const {
          startMs: hk,
          endMs: ck,
          summary: xk,
          holdsSnapshot: Hk
        } = mk, Jk = mk.bytes.buffer, dk = {
          startMs: hk,
          endMs: ck,
          byteLength: Jk.byteLength,
          summary: xk
        }, Zk = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Jk,
          meta: {
            type: "dom",
            chunk: dk
          },
          dropLast: Hk
        };
        if (null !== (Gk = this.exit) && void 0 !== Gk && Gk.takes(Jk.byteLength)) return void this.exit.send(Zk, kk);
        const jk = this.uploader.enqueue(Zk);
        var Mk, nk;
        null === jk ? null === (Mk = this.journal) || void 0 === Mk || Mk.domTailDropped(kk) : null === (nk = this.journal) || void 0 === nk || nk.domQueued(jk, Jk, dk, kk)
      }
    }
    var ik = Gk(42794),
      Ik = Gk(42811),
      Tk = Gk(6213),
      vk = Gk(42802),
      Sk = Gk(9648),
      uk = Gk(42804),
      Dk = Gk(42820),
      ak = Gk(42825),
      wk = Gk(42827);

    function Ek() {
      return (0, uk.c)().manifestUrl
    }
    const Yk = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Ok {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = mk, this.sendEnabled = Gk, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Yk,
          ...Qk
        };
        const hk = Math.round((0, vk.e)());
        this.manifest = {
          recordingId: kk,
          startedAtMs: hk,
          endedAtMs: hk,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(kk, mk, Gk) {
        const Qk = {
            sequence: kk,
            ...mk,
            startMs: Math.round(mk.startMs),
            endMs: Math.round(mk.endMs),
            ...null === Gk ? {} : {
              parts: Gk
            }
          },
          hk = this.manifest.videoSegments.findIndex((mk => mk.sequence === kk)); - 1 === hk ? this.manifest.videoSegments.push(Qk) : this.manifest.videoSegments[hk] = Qk, this.sendSoon()
      }
      setStill(kk, mk) {
        var Gk, Qk;
        kk > (null !== (Gk = null === (Qk = this.manifest.still) || void 0 === Qk ? void 0 : Qk.atMs) && void 0 !== Gk ? Gk : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(kk),
          sequence: mk
        }, this.sendSoon())
      }
      addTelemetrySegment(kk, mk, Gk) {
        this.manifest.telemetrySegments.push({
          sequence: kk,
          startMs: Math.round(mk),
          endMs: Math.round(Gk)
        }), this.sendSoon()
      }
      addDomSegment(kk) {
        this.pendingDom.add(kk), this.sendSoon(2e3)
      }
      addCreatorGrant(kk, mk) {
        this.creatorGrants.set(kk, mk)
      }
      gameJoined(kk) {
        this.gameLeft(), this.manifest.games.push({
          ...kk,
          joinedAtMs: Math.round((0, vk.e)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(kk) {
        const mk = this.manifest.games.at(-1);
        return !(!mk || (null === kk ? null !== mk.leftAtMs : mk.gameNameWithVariation !== kk)) && (mk.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(kk) {
        const mk = this.manifest.games.at(-1);
        mk && null === mk.leftAtMs && (mk[kk] = !0)
      }
      updateCurrentStay(kk) {
        var mk, Gk, Qk;
        const hk = this.manifest.games.at(-1);
        if (!hk || null !== hk.leftAtMs) return !1;
        const ck = (0, Sk.j)(hk.furthestStep, kk.furthestStep),
          xk = Math.max(null !== (mk = hk.unboundKeyPresses) && void 0 !== mk ? mk : 0, null !== (Gk = kk.unboundKeyPresses) && void 0 !== Gk ? Gk : 0);
        return (ck !== hk.furthestStep || xk !== (null !== (Qk = hk.unboundKeyPresses) && void 0 !== Qk ? Qk : 0)) && (void 0 !== ck && (hk.furthestStep = ck), xk > 0 && (hk.unboundKeyPresses = xk), !0)
      }
      gameLeft() {
        const kk = this.manifest.games.at(-1);
        kk && null === kk.leftAtMs && (kk.leftAtMs = Math.round((0, vk.e)()))
      }
      sendSoon() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(kk, (() => []))
      }
      sendShortly(kk) {
        this.schedule(1e3, kk)
      }
      send() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var mk;
        if (this.sending) return void(this.queuedSend = Kk(null !== (mk = this.queuedSend) && void 0 !== mk ? mk : [], kk));
        const Gk = this.prepareSend(kk);
        null !== Gk && (this.sending = !0, this.postInTurn(Gk).then((kk => {
          this.sending = !1, this.retries = "retryLater" === kk ? this.retries + 1 : 0;
          const mk = this.queuedSend;
          null !== mk ? (this.queuedSend = null, this.send(mk)) : "retryLater" === kk && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Gk
          }
          of null !== (mk = this.prepareSend(kk)) && void 0 !== mk ? mk : []) {
          var mk;
          Dk.e.sendBeacon(Ek(), JSON.stringify(Gk)) || (0, ak.d)(Ek(), Gk)
        }
      }
      async postInTurn(kk) {
        for (const {
            request: mk,
            items: Gk
          }
          of kk) {
          const kk = await (0, ak.d)(Ek(), mk);
          if ("retryLater" === kk) return kk;
          for (const mk of Gk) mk.ack("uploaded" === kk);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(kk, mk) {
        const Gk = Date.now() + kk;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Gk) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const Qk = setTimeout((() => {
          this.send(mk())
        }), kk);
        this.sendTimer = {
          timer: Qk,
          dueMs: Gk
        }
      }
      prepareSend(kk) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, vk.e)());
        const mk = this.pendingItems(kk);
        return this.options.onSend({
          ...this.manifest,
          games: mk.flatMap((kk => "games" === kk.list ? [kk.value] : []))
        }), (0, wk.c)(this.requestBase(this.manifest.endedAtMs), mk)
      }
      requestBase(kk) {
        const {
          recordingId: mk,
          startedAtMs: Gk,
          still: Qk
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: mk,
            startedAtMs: Gk,
            endedAtMs: kk,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === Qk ? {} : {
              still: Qk
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(kk) {
        const mk = [];
        for (const Qk of this.creatorGrants.values()) this.ackedGrants.has(Qk) || mk.push({
          list: "creatorGrants",
          value: Qk,
          ack: () => {
            this.ackedGrants.add(Qk)
          }
        });
        for (const Qk of this.manifest.games) {
          const kk = JSON.stringify(Qk);
          this.ackedGames.get(Qk) !== kk && mk.push({
            list: "games",
            value: {
              ...Qk
            },
            ack: () => {
              this.ackedGames.set(Qk, kk)
            }
          })
        }
        for (const Qk of this.manifest.videoSegments) this.ackedVideo.get(Qk.sequence) !== Qk && mk.push({
          list: "videoSegments",
          value: Qk,
          ack: kk => {
            this.ackedVideo.set(Qk.sequence, Qk), kk && this.options.onListed({
              list: "videoSegments",
              value: Qk
            })
          }
        });
        const Gk = new Set;
        for (const Qk of this.manifest.telemetrySegments) Gk.add(Qk.sequence), this.ackedTelemetry.has(Qk) || mk.push({
          list: "telemetrySegments",
          value: Qk,
          ack: kk => {
            this.ackedTelemetry.add(Qk), kk && this.options.onListed({
              list: "telemetrySegments",
              value: Qk
            })
          }
        });
        for (const Qk of this.pendingDom) mk.push({
          list: "domSegments",
          value: Qk,
          ack: kk => {
            this.pendingDom.delete(Qk), kk && this.options.onListed({
              list: "domSegments",
              value: Qk
            })
          }
        });
        for (const Qk of Kk([], kk)) Gk.has(Qk.sequence) || mk.push({
          list: "telemetrySegments",
          value: Qk,
          ack: () => {}
        });
        return mk
      }
    }

    function Kk(kk, mk) {
      const Gk = [...kk];
      for (const Qk of mk) Gk.some((kk => kk.sequence === Qk.sequence)) || Gk.push({
        sequence: Qk.sequence,
        startMs: Math.round(Qk.startMs),
        endMs: Math.round(Qk.endMs)
      });
      return Gk
    }
    class bk {
      constructor(kk, mk, Gk, Qk) {
        this.manifest = kk, this.uploader = mk, this.journal = Gk, this.leaving = Qk
      }
      takes(kk) {
        return this.leaving() && kk <= Ik.c
      }
      send(kk, mk) {
        var Gk;
        const Qk = this.uploader.takeSequence("dom"),
          {
            chunk: hk
          } = kk.meta;
        null === (Gk = this.journal) || void 0 === Gk || Gk.domQueued(Qk, kk.bytes, hk, mk);
        const ck = this.manifest.requestBase(Math.max(Math.round((0, vk.e)()), hk.endMs)),
          xk = {
            ...ck,
            manifest: {
              ...ck.manifest,
              domSegments: [{
                sequence: Qk,
                ...hk
              }]
            },
            domChunks: [(0, Tk.j)(new Uint8Array(kk.bytes))]
          };
        (0, ak.d)(Ek(), xk).then((mk => {
          var Gk;
          "uploaded" === mk ? null === (Gk = this.journal) || void 0 === Gk || Gk.domSettled(Qk) : this.uploader.enqueue({
            ...kk,
            sequence: Qk
          })
        }))
      }
    }
    var tk = Gk(5885),
      Bk = Gk(110),
      Nk = Gk(119),
      Wk = Gk(39),
      Vk = Gk(7252);
    const zk = {
      logStats: !1
    };

    function Ak(kk) {
      const mk = Wk.j.getItem(kk);
      return "number" === typeof mk && Number.isFinite(mk) ? mk : null
    }

    function yk(kk, mk, Gk, Qk) {
      const hk = Wk.j.getItem(kk);
      return hk === mk ? [(0, Bk.getOperatingSystem)()] : hk === Gk ? [] : Qk
    }

    function Fk(kk) {
      const mk = Wk.j.getItem("replayGrab");
      return "stream" === mk ? [(0, tk.c)()] : "videoFrame" === mk || "bitmap" === mk ? [] : kk
    }
    var fk = Gk(38919),
      rk = Gk(1450),
      sk = Gk(42829),
      km = Gk(42837);

    function mm(kk) {
      return `replayJoiner/${kk}`
    }
    class Gm {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dk.e;
        this.baseUrl = kk, this.keepalive = mk
      }
      postPart(kk, mk) {
        const Gk = (0, sk.g)(kk, mk),
          Qk = fk.j + (0, fk.m)(Gk.size);
        return this.post(fk.g, Gk, Gk.size, Qk, kk.sequence)
      }
      finish(kk) {
        const mk = JSON.stringify(kk);
        return this.post(fk.d, mk, (0, Dk.f)(mk), 2 * fk.j, kk.sequence)
      }
      release(kk) {
        return !this.keepalive.isInFlight(mm(kk.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${fk.i}`, JSON.stringify(kk))
      }
      async post(kk, mk, Gk, Qk, hk) {
        const ck = `${this.baseUrl}${kk}`,
          xk = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: mk,
            signal: (0, rk.A)(Qk)
          },
          Hk = Gk <= Dk.b ? await this.keepalive.fetch(ck, xk, Gk, mm(hk)) : await fetch(ck, xk);
        if (!Hk.ok) throw new km.d(`Part joiner ${kk} failed with ${Hk.status}`, Hk.status);
        return await Hk.json()
      }
    }

    function Qm(kk) {
      return {
        releaseUrl: `${kk.url}${fk.i}`,
        token: kk.token,
        relay: {
          url: `${kk.url}${fk.h}`,
          maxBytes: fk.f
        }
      }
    }
    var hm = Gk(7258);

    function cm(kk) {
      return {
        ...kk,
        videoSegments: [],
        telemetrySegments: [],
        games: kk.games.map((kk => ({
          ...kk
        })))
      }
    }
    class xm {
      constructor(kk, mk, Gk, Qk) {
        var hk;
        this.journal = kk, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: mk.recordingId,
          uploadToken: mk.uploadToken,
          expiresAtMs: mk.expiresAtMs,
          nextVideoSequence: 0,
          manifest: cm(Gk),
          endpoints: Qk,
          lateUploadUntilMs: mk.expiresAtMs + Ik.g,
          ...void 0 === mk.partJoiner ? {} : {
            partJoiner: Qm(mk.partJoiner)
          }
        }, null === (hk = navigator.locks) || void 0 === hk || hk.request((0, hm.r)(mk.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(kk) {
        this.record.manifest = cm(kk), this.putRecording()
      }
      videoQueued(kk, mk) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, mk + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), kk, mk)
      }
      videoPartLanded(kk, mk, Gk) {
        this.landedVideo.set(kk, {
          segmentId: kk,
          ...mk
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: kk,
          ...mk
        }, Gk)
      }
      telemetryQueued(kk, mk, Gk, Qk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: Gk,
          endMs: Qk,
          bytes: mk
        })
      }
      videoUploaded(kk) {
        this.journal.removeVideoChunks(this.record.recordingId, kk)
      }
      videoSettled(kk) {
        this.landedVideo.delete(kk), this.journal.removeVideo(this.record.recordingId, kk)
      }
      telemetryLanded(kk, mk, Gk, Qk) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: kk,
          startMs: Gk,
          endMs: Qk,
          bytes: mk,
          landed: !0
        })
      }
      telemetrySettled(kk) {
        this.journal.removeTelemetry(this.record.recordingId, kk)
      }
      domQueued(kk, mk, Gk, Qk) {
        var hk;
        this.record.nextDomSequence = Math.max(null !== (hk = this.record.nextDomSequence) && void 0 !== hk ? hk : 0, kk + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: Gk,
          bytes: mk
        }, Qk)
      }
      domTail(kk) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...kk
        })
      }
      domTailDropped(kk) {
        this.journal.removeDomTail(this.record.recordingId, kk)
      }
      domLanded(kk, mk) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: kk,
          chunk: mk,
          bytes: null
        })
      }
      domSettled(kk) {
        this.journal.removeDom(this.record.recordingId, kk)
      }
      timelineQueued(kk) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: kk.uuid,
          event: kk
        })
      }
      timelineSettled(kk) {
        this.journal.removeTimeline(this.record.recordingId, kk)
      }
      setMarker() {
        Wk.j.setItem(hm.k, !0)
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
    class Hm {
      constructor(kk) {
        this.deps = kk, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(kk) {
        document.addEventListener("visibilitychange", (() => {
          const kk = document.hidden;
          this.deps.writeEvent(kk ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: kk
          }), kk ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: kk
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: kk
        }), window.addEventListener("pagehide", (kk => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), kk.persisted || this.deps.releaseJoined()
        }), {
          signal: kk
        })
      }
      flushTelemetryOnExit() {
        const kk = performance.now();
        kk - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = kk)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((kk => {
          let {
            sequence: mk,
            meta: Gk
          } = kk;
          return "telemetry" === Gk.type ? [{
            sequence: mk,
            startMs: Gk.startMs,
            endMs: Gk.endMs
          }] : []
        }))
      }
    }
    var Jm = Gk(41397),
      dm = Gk.n(Jm);

    function Zm() {
      return dm()('/*! For license information please see sessionReplayVideo.worker.cd1274f0.worker.js.LICENSE.txt */\n(()=>{var kk={8:()=>{}},mk={};function Gk(Qk){var hk=mk[Qk];if(void 0!==hk)return hk.exports;var ck=mk[Qk]={exports:{}};return kk[Qk](ck,ck.exports,Gk),ck.exports}(()=>{var kk,mk=Object.getPrototypeOf?kk=>Object.getPrototypeOf(kk):kk=>kk.__proto__;Gk.t=function(Qk,hk){if(1&hk&&(Qk=this(Qk)),8&hk)return Qk;if("object"===typeof Qk&&Qk){if(4&hk&&Qk.__esModule)return Qk;if(16&hk&&"function"===typeof Qk.then)return Qk}var ck=Object.create(null);Gk.r(ck);var xk={};kk=kk||[null,mk({}),mk([]),mk(mk)];for(var Hk=2&hk&&Qk;"object"==typeof Hk&&!~kk.indexOf(Hk);Hk=mk(Hk))Object.getOwnPropertyNames(Hk).forEach((kk=>xk[kk]=()=>Qk[kk]));return xk.default=()=>Qk,Gk.d(ck,xk),ck}})(),Gk.d=(kk,mk)=>{for(var Qk in mk)Gk.o(mk,Qk)&&!Gk.o(kk,Qk)&&Object.defineProperty(kk,Qk,{enumerable:!0,get:mk[Qk]})},Gk.o=(kk,mk)=>Object.prototype.hasOwnProperty.call(kk,mk),Gk.r=kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})};let Qk=Date.now()-performance.now();function hk(){const kk=performance.now(),mk=Date.now();return Math.abs(mk-(kk+Qk))>20&&(Qk=mk-kk),kk+Qk}class ck{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(kk){const mk=hk()-kk;(mk<this.offsetMs||mk-this.offsetMs>1e3)&&(this.offsetMs=mk)}recordingMs(kk){return kk/1e3+this.offsetMs}}const xk=[66,88,70,80];function Hk(kk){return 8+kk}function Jk(kk){const mk=new Uint8Array(function(kk){return kk.reduce(((kk,mk)=>kk+Hk(mk.bytes.byteLength)),9)}(kk)),Gk=new DataView(mk.buffer);mk.set(xk,0),Gk.setUint8(4,1),Gk.setUint32(5,kk.length,!0);let Qk=9,hk=9+8*kk.length;for(const ck of kk)Gk.setUint32(Qk,Math.max(0,Math.round(ck.offsetMs)),!0),Gk.setUint32(Qk+4,ck.bytes.byteLength,!0),mk.set(new Uint8Array(ck.bytes),hk),Qk+=8,hk+=ck.bytes.byteLength;return mk.buffer}const dk=[...[.7,.6,.5,.42,.35].map((kk=>({width:640,quality:kk}))),{width:480,quality:.35},{width:360,quality:.35}],Zk=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function jk(){return new Mk(dk,28e3)}class Mk{constructor(kk,mk){this.steps=kk,this.targetBytes=mk,this.index=0}get step(){return this.steps[this.index]}record(kk){kk>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):kk<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class nk{constructor(kk){this.post=kk,this.full=jk(),this.small=new Mk(Zk,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(kk,mk){if(this.due(kk.timestamp))try{this.start(ek(kk,kk.displayWidth,kk.displayHeight,this.full.step.width),null,mk)}catch(Gk){this.fail(Gk)}}offerEncoded(kk,mk,Gk,Qk){if(this.due(Gk))try{this.start(kk,mk.slice(0),Qk)}catch(hk){this.fail(hk)}}due(kk){return!(this.failed||this.encoding||kk-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=kk,!0)}start(kk,mk,Gk){const Qk=ek(kk,kk.width,kk.height,this.small.step.width);this.encoding=!0,this.encode(kk,mk,Qk,Gk).finally((()=>{this.encoding=!1}))}async encode(kk,mk,Gk,Qk){try{const[hk,ck]=await Promise.all([null!==mk&&void 0!==mk?mk:this.encodeFull(kk),Gk.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(ck.size);const xk=ck.size<=8192?await ck.arrayBuffer():null;this.post({type:"still",bytes:hk,small:xk,atMs:Qk},null===xk?[hk]:[hk,xk])}catch(hk){this.fail(hk)}}async encodeFull(kk){const mk=await kk.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(mk.size),mk.arrayBuffer()}fail(kk){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",kk)}}function ek(kk,mk,Gk,Qk){const hk=Math.min(Qk,mk),ck=Math.max(1,Math.round(Gk*hk/mk)),xk=new OffscreenCanvas(hk,ck),Hk=xk.getContext("2d");if(null===Hk)throw new Error("no 2D context");return Hk.drawImage(kk,0,0,hk,ck),xk}class Xk{constructor(kk,mk){this.plan=kk,this.post=mk,this.ladder=jk(),this.clock=new ck,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new nk(mk)}handleFrame(kk,mk,Gk){if(this.clock.noteArrival(mk/1e3),this.stopped||this.encoding||this.hidden)return void kk.close();const Qk=this.clock.recordingMs(mk),hk=this.pack,ck=null===hk||this.endsPack(hk,Qk)?this.ladder.step.width:hk.maxWidth;let xk;try{if(xk=ek(kk,kk.width,kk.height,ck),function(kk){const mk=ek(kk,kk.width,kk.height,16),Gk=mk.getContext("2d");if(null===Gk)return!1;const{data:Qk}=Gk.getImageData(0,0,mk.width,mk.height);for(let hk=0;hk<Qk.length;hk+=4)if(0!==Qk[hk]||0!==Qk[hk+1]||0!==Qk[hk+2])return!1;return!0}(xk))return void(null!==hk&&this.endsPack(hk,Qk)&&this.flush())}catch(Hk){return void this.fail(Hk)}finally{kk.close()}this.encoding=!0,this.encode(xk,{atMs:Qk,timestampUs:mk,maxWidth:ck,generation:this.generation},Gk).finally((()=>{this.encoding=!1}))}setHidden(kk){this.hidden=kk,kk&&this.flush()}flush(){this.generation++;const kk=this.pack;if(this.pack=null,null===kk||0===kk.frames.length)return;const mk=this.nextJournalId++,Gk=Jk(kk.frames);this.post({type:"videoSegmentOpened",journalId:mk}),this.post({type:"videoPart",journalId:mk,index:0,bytes:Gk,meta:{startMs:kk.startMs,endMs:kk.lastMs+kk.frameMs,width:kk.width,height:kk.height,codec:"jpeg"},completeUntilUs:kk.lastUs,completeUntilIndex:null},[Gk]),this.post({type:"videoSegmentClosed",journalId:mk,parts:1})}endsPack(kk,mk){return mk-kk.startMs>=this.plan.segmentDurationMs||kk.frames.length>=this.plan.maxFrames}async encode(kk,mk,Gk){try{const Qk=await kk.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});mk.maxWidth===this.ladder.step.width&&this.ladder.record(Qk.size);const hk=await Qk.arrayBuffer();if(this.stopped)return;null===Gk||this.hidden||mk.generation!==this.generation?null===Gk&&null!==this.pack&&this.endsPack(this.pack,mk.atMs)&&this.flush():this.add(hk,mk,Gk,kk),this.still.offerEncoded(kk,hk,mk.timestampUs,mk.atMs)}catch(Qk){this.fail(Qk)}}add(kk,mk,Gk,Qk){var hk;let{atMs:ck,timestampUs:xk,maxWidth:Jk}=mk;const dk=Hk(kk.byteLength),Zk=this.pack;if(null!==Zk&&(Zk.width!==Qk.width||Zk.height!==Qk.height||this.endsPack(Zk,ck)||Zk.bytes+dk>this.plan.maxBytes)&&this.flush(),9+dk>this.plan.maxBytes)return;const jk=null!==(hk=this.pack)&&void 0!==hk?hk:{startMs:ck,lastMs:ck,lastUs:xk,frameMs:0,maxWidth:Jk,width:Qk.width,height:Qk.height,bytes:9,frames:[]};jk.frames.push({offsetMs:ck-jk.startMs,bytes:kk}),jk.bytes+=dk,jk.lastMs=ck,jk.lastUs=xk,jk.frameMs=1e3/Gk,this.pack=jk}fail(kk){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${kk instanceof Error?kk.message:String(kk)}`}))}}const Uk="bloxdSessionReplayTails";const gk=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function lk(kk){return new Promise(((mk,Gk)=>{kk.onsuccess=()=>{mk(kk.result)},kk.onerror=()=>{Gk(kk.error)}}))}function pk(kk){return new Promise(((mk,Gk)=>{kk.oncomplete=()=>{mk()},kk.onerror=()=>{Gk(kk.error)},kk.onabort=()=>{var mk;Gk(null!==(mk=kk.error)&&void 0!==mk?mk:new Error("IndexedDB transaction aborted"))}}))}function qk(kk){return IDBKeyRange.bound([kk],[kk,[]])}function Ck(kk,mk){return IDBKeyRange.bound([kk,mk],[kk,mk,[]])}class Rk{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(kk){this.write(["recordings"],(mk=>{mk.objectStore("recordings").put(kk)}))}putVideoSequence(kk,mk,Gk){this.write(["recordings","videoSequences"],(Qk=>{Qk.objectStore("recordings").put(kk),Qk.objectStore("videoSequences").put({recordingId:kk.recordingId,segmentId:mk,sequence:Gk})}))}appendVideo(kk,mk){this.write(["videoHeaders","videoChunks"],(Gk=>{Gk.objectStore("videoHeaders").put(kk);const Qk=Gk.objectStore("videoChunks");for(const kk of mk)Qk.put(kk)}))}putVideoProgress(kk,mk){this.write(["videoProgress","videoChunks"],(Gk=>{if(Gk.objectStore("videoProgress").put(kk),mk>0){const{recordingId:Qk,segmentId:hk}=kk;Gk.objectStore("videoChunks").delete(IDBKeyRange.bound([Qk,hk,0],[Qk,hk,mk],!1,!0))}}))}removeVideoChunks(kk,mk){this.write(["videoChunks"],(Gk=>{Gk.objectStore("videoChunks").delete(Ck(kk,mk))}))}removeVideo(kk,mk){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Gk=>{Gk.objectStore("videoHeaders").delete([kk,mk]),Gk.objectStore("videoChunks").delete(Ck(kk,mk)),Gk.objectStore("videoSequences").delete([kk,mk]),Gk.objectStore("videoProgress").delete([kk,mk])}))}putTelemetry(kk){this.write(["telemetry"],(mk=>{mk.objectStore("telemetry").put(kk)}))}removeTelemetry(kk,mk){this.write(["telemetry"],(Gk=>{Gk.objectStore("telemetry").delete([kk,mk])}))}putDom(kk){this.write(["dom"],(mk=>{mk.objectStore("dom").put(kk)}))}queueDom(kk,mk,Gk){this.write(["recordings","dom","domTail"],(Qk=>{Qk.objectStore("recordings").put(kk),Qk.objectStore("dom").put(mk),Qk.objectStore("domTail").delete(Ck(mk.recordingId,Gk))}),(Qk=>{console.warn(`Session replay couldn\'t journal page recording chunk ${mk.sequence}; a closing tab may lose it.`,Qk),this.write(["recordings","domTail"],(Qk=>{Qk.objectStore("recordings").put(kk),Qk.objectStore("domTail").delete(Ck(mk.recordingId,Gk))}))}))}putDomTail(kk){this.tailRecordings.add(kk.recordingId),this.write(["domTail"],(mk=>{mk.objectStore("domTail").put(kk)}))}removeDomTail(kk,mk){this.write(["domTail"],(Gk=>{Gk.objectStore("domTail").delete(Ck(kk,mk))}))}removeDom(kk,mk){this.write(["dom"],(Gk=>{Gk.objectStore("dom").delete([kk,mk])}))}putTimeline(kk){this.write(["timeline"],(mk=>{mk.objectStore("timeline").put(kk)}))}removeTimeline(kk,mk){0!==mk.length&&this.write(["timeline"],(Gk=>{const Qk=Gk.objectStore("timeline");for(const hk of mk)Qk.delete([kk,hk])}))}async listRecordings(){const kk=await this.open();return await lk(kk.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(kk){const mk=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Gk=qk(kk.recordingId),Qk=kk=>lk(mk.objectStore(kk).getAll(Gk)),[hk,ck,xk,Hk,Jk,dk,Zk,jk]=await Promise.all([Qk("videoHeaders"),Qk("videoChunks"),Qk("videoSequences"),Qk("videoProgress"),Qk("telemetry"),Qk("dom"),Qk("domTail"),Qk("timeline")]);return{recording:kk,telemetry:Jk,dom:dk,domTails:Zk,timeline:jk,video:hk.map((kk=>{var mk,Gk,Qk;return{header:kk,sequence:null!==(mk=null===(Gk=xk.find((mk=>mk.segmentId===kk.segmentId)))||void 0===Gk?void 0:Gk.sequence)&&void 0!==mk?mk:null,progress:null!==(Qk=Hk.find((mk=>mk.segmentId===kk.segmentId)))&&void 0!==Qk?Qk:null,chunks:ck.filter((mk=>mk.segmentId===kk.segmentId))}}))}}async deleteRecording(kk){const mk=(await this.open()).transaction([...gk],"readwrite");mk.objectStore("recordings").delete(kk);for(const Gk of gk.slice(1))mk.objectStore(Gk).delete(qk(kk));await pk(mk)}async forgetSent(kk,mk){const Gk=(await this.open()).transaction([...gk],"readwrite"),{recordingId:Qk}=kk;Gk.objectStore("recordings").put(kk);for(const hk of mk.videoSegmentIds)Gk.objectStore("videoHeaders").delete([Qk,hk]),Gk.objectStore("videoChunks").delete(Ck(Qk,hk)),Gk.objectStore("videoSequences").delete([Qk,hk]),Gk.objectStore("videoProgress").delete([Qk,hk]);for(const hk of mk.telemetrySequences)Gk.objectStore("telemetry").delete([Qk,hk]);for(const hk of mk.domSequences)Gk.objectStore("dom").delete([Qk,hk]);for(const hk of mk.domTailChunks)Gk.objectStore("domTail").delete(Ck(Qk,hk));for(const hk of mk.timelineUuids)Gk.objectStore("timeline").delete([Qk,hk]);await pk(Gk)}write(kk,mk){let Gk=arguments.length>2&&void 0!==arguments[2]?arguments[2]:kk=>{this.fail(kk)};if(this.failed)return;const Qk=Qk=>{try{var hk;const ck=Qk.transaction(kk,"readwrite");mk(ck),null===(hk=ck.commit)||void 0===hk||hk.call(ck),pk(ck).catch(Gk)}catch(ck){Gk(ck)}};null===this.db?this.open().then(Qk,(kk=>{this.fail(kk)})):Qk(this.db)}fail(kk){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",kk),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const kk=kk=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",kk)};try{const mk=this.db.transaction(["domTail"],"readwrite");for(const kk of this.tailRecordings)mk.objectStore("domTail").delete(qk(kk));pk(mk).catch(kk)}catch(mk){kk(mk)}}open(){return this.opening??=new Promise(((kk,mk)=>{const Gk=indexedDB.open(Uk,5);Gk.onupgradeneeded=kk=>{const mk=Gk.result;kk.oldVersion<1&&(mk.createObjectStore("recordings",{keyPath:"recordingId"}),mk.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),mk.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),mk.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),mk.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),kk.oldVersion<2&&mk.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),kk.oldVersion<3&&mk.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),kk.oldVersion<4&&mk.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),mk.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let Qk=!1;Gk.onblocked=()=>{Qk=!0,mk(new Error("An older tab holds the upload journal at an earlier version"))},Gk.onsuccess=()=>{Qk?Gk.result.close():(this.db=Gk.result,this.db.onversionchange=()=>{var kk;this.dropTails(),null===(kk=this.db)||void 0===kk||kk.close(),this.db=null,this.opening=null},kk(Gk.result))},Gk.onerror=()=>{mk(Gk.error)}})),this.opening}}const Pk=.56,Lk=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Pk},{fpsScale:.5,areaScale:Pk},{fpsScale:1/3,areaScale:Pk},{fpsScale:1/6,areaScale:Pk},{fpsScale:0,areaScale:Pk}];function ik(kk,mk){const{maxFps:Gk,maxMacroblocks:Qk}=kk;return{maxFps:Math.max(Math.min(2,Gk),Math.round(Gk*mk.fpsScale)),maxMacroblocks:Math.max(Math.min(510,Qk),Math.floor(Qk*mk.areaScale))}}class Ik{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Lk.length-1;this.lowestLevel=kk,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Lk[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(kk){this.firstSampleMs??=kk.nowMs;const mk=null!==kk.pingMs&&kk.pingMs>300,Gk=kk.nowMs-this.firstSampleMs>=3e4;Gk&&(null!==kk.gameFps&&kk.gameFps<24||mk)?this.gameStrugglingSinceMs??=kk.nowMs:this.gameStrugglingSinceMs=null,Gk&&kk.encoderBackpressureDrops>0?this.backpressureSinceMs??=kk.nowMs:this.backpressureSinceMs=null;const Qk=null!==this.backpressureSinceMs&&kk.nowMs-this.backpressureSinceMs>=3e3,hk=Qk||null!==this.gameStrugglingSinceMs&&kk.nowMs-this.gameStrugglingSinceMs>=1e4,ck=this.steppedDownForGameFps?45:24,xk=0===kk.encoderBackpressureDrops&&!mk&&(null===kk.gameFps||kk.gameFps>=ck);return hk?(this.healthySinceMs=null,this.level<this.lowestLevel&&kk.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=kk.nowMs,this.lastChangeReason=Qk?"encoderBackpressure":mk?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):xk&&0!==this.level?(this.healthySinceMs??=kk.nowMs,kk.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=kk.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function Tk(kk,mk){return kk.width===mk.width&&kk.height===mk.height}function vk(kk){return Math.max(2,2*Math.floor(kk/2))}function Sk(kk){return Math.ceil(kk.width/16)*Math.ceil(kk.height/16)}function uk(kk,mk,Gk){const Qk=kk.bitrate*Sk(mk)/kk.maxMacroblocks;return Gk*Math.min(kk.bitrate,Math.max(kk.minBitrate,Qk/Gk))}class Dk{constructor(kk){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/kk}setMaxFps(kk){const mk=1e3/kk;this.nextDueMs+=mk-this.intervalMs,this.intervalMs=mk}shouldKeep(kk){return!(kk<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=kk-this.nextDueMs>this.intervalMs?kk+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const ak=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],wk=["variable","constant"],Ek=["realtime","quality"],Yk=["quality","realtime"];class Ok{constructor(){this.canvas=null,this.context=null}scale(kk,mk){if(kk.displayWidth===mk.width&&kk.displayHeight===mk.height)return kk;return this.contextFor(mk).drawImage(kk,0,0,mk.width,mk.height),new VideoFrame(this.canvas,{timestamp:kk.timestamp,alpha:"discard"})}contextFor(kk){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(kk.width,kk.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===kk.width&&this.canvas.height===kk.height||(this.canvas.width=kk.width,this.canvas.height=kk.height),this.context}}function Kk(kk){if(!kk)throw new Error("Assertion failed.")}const bk=Math.PI/180,tk=(Math.PI,[1,0,0,0,1,0,0,0,1]),Bk=kk=>{const mk=kk*bk,Gk=Math.round(Math.cos(mk)),Qk=Math.round(Math.sin(mk));return[Gk,Qk,0,-Qk,Gk,0,0,0,1]},Nk=(kk,mk)=>[1,0,0,0,1,0,kk,mk,1],Wk=(kk,mk)=>{const Gk=new Array(9);for(let Qk=0;Qk<3;Qk++)for(let hk=0;hk<3;hk++)Gk[3*Qk+hk]=kk[3*Qk]*mk[hk]+kk[3*Qk+1]*mk[3+hk]+kk[3*Qk+2]*mk[6+hk];return Gk},Vk=kk=>kk&&kk[kk.length-1],zk=kk=>kk>=0&&kk<2**32,Ak=kk=>{let mk=0;for(;0===kk.readBits(1)&&mk<32;)mk++;if(mk>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<mk)-1+kk.readBits(mk)},yk=kk=>{const mk=Ak(kk);return 0===(1&mk)?-(mk>>1):mk+1>>1},Fk=kk=>kk.constructor===Uint8Array?kk:ArrayBuffer.isView(kk)?new Uint8Array(kk.buffer,kk.byteOffset,kk.byteLength):new Uint8Array(kk),fk=kk=>kk.constructor===DataView?kk:ArrayBuffer.isView(kk)?new DataView(kk.buffer,kk.byteOffset,kk.byteLength):new DataView(kk),rk="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const mk=new Uint8Array(3*kk.length);let Gk=0;for(let Qk=0;Qk<kk.length;Qk++){let hk=kk.charCodeAt(Qk);if(hk<128)mk[Gk++]=hk;else if(hk<2048)mk[Gk++]=192|hk>>6,mk[Gk++]=128|63&hk;else if(hk<55296||hk>57343)mk[Gk++]=224|hk>>12,mk[Gk++]=128|hk>>6&63,mk[Gk++]=128|63&hk;else{const ck=Qk+1<kk.length?kk.charCodeAt(Qk+1):0;hk<56320&&ck>=56320&&ck<=57343?(hk=65536+(hk-55296<<10)+(ck-56320),Qk++,mk[Gk++]=240|hk>>18,mk[Gk++]=128|hk>>12&63,mk[Gk++]=128|hk>>6&63,mk[Gk++]=128|63&hk):(mk[Gk++]=239,mk[Gk++]=191,mk[Gk++]=189)}}return mk.slice(0,Gk)}},sk=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new rk),km={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},mm={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Gm={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Qm=kk=>!kk||null==kk.primaries&&null==kk.transfer&&null==kk.matrix&&null==kk.fullRange,hm=kk=>kk instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&kk instanceof SharedArrayBuffer||ArrayBuffer.isView(kk);class cm{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let kk;const mk=new Promise((mk=>{let Gk=!1;kk=()=>{Gk||(mk(),this.pending--,Gk=!0)}})),Gk=this.currentPromise;return this.currentPromise=mk,this.pending++,await Gk,kk}}const xm=()=>{let kk,mk;return{promise:new Promise(((Gk,Qk)=>{kk=Gk,mk=Qk})),resolve:kk,reject:mk}},Hm=kk=>{throw new Error(`Unexpected value: ${kk}`)},Jm=(kk,mk,Gk,Qk)=>{Gk>>>=0,Gk&=16777215,Qk?(kk.setUint8(mk,255&Gk),kk.setUint8(mk+1,Gk>>>8&255),kk.setUint8(mk+2,Gk>>>16&255)):(kk.setUint8(mk,Gk>>>16&255),kk.setUint8(mk+1,Gk>>>8&255),kk.setUint8(mk+2,255&Gk))},dm="und",Zm=kk=>{let mk=0;for(;0!==kk;)kk&=kk-1,mk++;return mk},jm=/^[a-z]{3}$/,Mm=1e6*(1+Number.EPSILON);const nm=(async()=>{})().constructor,em=kk=>kk instanceof nm||kk instanceof Promise||"function"===typeof kk?.then,Xm=function*(kk){for(const mk in kk){const Gk=kk[mk];void 0!==Gk&&(yield{key:mk,value:Gk})}},Um=kk=>"number"===typeof kk&&!Number.isNaN(kk),gm=kk=>{Kk(Number.isInteger(kk.num)),Kk(Number.isInteger(kk.den)),Kk(0!==kk.den);let mk=Math.abs(kk.num),Gk=Math.abs(kk.den);for(;0!==Gk;){const kk=mk%Gk;mk=Gk,Gk=kk}const Qk=mk||1;return{num:kk.num/Qk,den:kk.den/Qk}};new Map,new Map;const lm=kk=>Array.isArray(kk)?kk:[kk];class pm{constructor(){this._listeners=new Map}on(kk,mk,Gk){this._listeners.has(kk)||this._listeners.set(kk,new Set);const Qk={wj:mk,once:Gk?.once??!1};return this._listeners.get(kk).add(Qk),()=>{this._listeners.get(kk)?.delete(Qk)}}_emit(){for(var kk=arguments.length,mk=new Array(kk),Gk=0;Gk<kk;Gk++)mk[Gk]=arguments[Gk];const[Qk,hk]=mk,ck=this._listeners.get(Qk);if(ck)for(const Hk of ck){try{Hk.wj(hk)}catch(xk){console.error(xk)}Hk.once&&ck.delete(Hk)}}}const qm=kk=>null!==kk&&"object"===typeof kk&&Object.getPrototypeOf(kk)===Object.prototype&&Object.values(kk).every((kk=>"string"===typeof kk));class Cm{constructor(kk,mk){if(this.data=kk,this.mimeType=mk,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof mk)throw new TypeError("mimeType must be a string.")}}class om{constructor(kk,mk,Gk,Qk){if(this.data=kk,this.mimeType=mk,this.name=Gk,this.description=Qk,!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==mk&&"string"!==typeof mk)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Gk&&"string"!==typeof Gk)throw new TypeError("name, when provided, must be a string.");if(void 0!==Qk&&"string"!==typeof Qk)throw new TypeError("description, when provided, must be a string.")}}class Rm{constructor(kk){this.bytes=kk,this.pos=0}seekToByte(kk){this.pos=8*kk}readBit(){const kk=Math.floor(this.pos/8),mk=this.bytes[kk]??0,Gk=7-(7&this.pos),Qk=(mk&1<<Gk)>>Gk;return this.pos++,Qk}readBits(kk){if(1===kk)return this.readBit();let mk=0;for(let Gk=0;Gk<kk;Gk++)mk<<=1,mk|=this.readBit();return mk}writeBits(kk,mk){const Gk=this.pos+kk;for(let Qk=this.pos;Qk<Gk;Qk++){const kk=Math.floor(Qk/8);let hk=this.bytes[kk];const ck=7-(7&Qk);hk&=~(1<<ck),hk|=(mk&1<<Gk-Qk-1)>>Gk-Qk-1<<ck,this.bytes[kk]=hk}this.pos=Gk}copyBits(kk,mk){let Gk=0;for(;Gk<kk-7;Gk+=8)this.writeBits(8,mk.readBits(8));const Qk=kk-Gk;Qk>0&&this.writeBits(Qk,mk.readBits(Qk))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const kk=this.pos/8,mk=this.bytes[kk]??0;return this.pos+=8,mk}skipBits(kk){this.pos+=kk}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const kk=new Rm(this.bytes);return kk.pos=this.pos,kk}}const Pm=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Lm=[-1,1,2,3,4,5,6,8],im=kk=>{const mk=5===kk.objectType||29===kk.objectType,Gk=29===kk.objectType,Qk=mk?kk.outputSampleRate/2:kk.outputSampleRate,hk=Gk?1:kk.outputNumberOfChannels,ck=Lm.indexOf(hk);if(-1===ck)throw new TypeError(`Unsupported number of channels: ${kk.outputNumberOfChannels}`);let xk=16;kk.objectType>=32&&(xk+=6),15===Sm(Qk)&&(xk+=24),mk&&(xk+=9,15===Sm(kk.outputSampleRate)&&(xk+=24));const Hk=Math.ceil(xk/8),Jk=new Uint8Array(Hk),dk=new Rm(Jk);return Im(dk,kk.objectType),Tm(dk,Qk),dk.writeBits(4,ck),mk&&(Tm(dk,kk.outputSampleRate),Im(dk,2)),dk.writeBits(3,0),Jk},Im=(kk,mk)=>{mk<32?kk.writeBits(5,mk):(kk.writeBits(5,31),kk.writeBits(6,mk-32))},Tm=(kk,mk)=>{const Gk=Sm(mk);kk.writeBits(4,Gk),15===Gk&&kk.writeBits(24,mk)},Sm=kk=>{const mk=Pm.indexOf(kk);return-1===mk?15:mk};var um;!function(kk){kk[kk.Silent=0]="Silent",kk[kk.Errors=1]="Errors",kk[kk.Warnings=2]="Warnings",kk[kk.Info=3]="Info"}(um||(um={}));class Dm{constructor(){}static get level(){return Dm._level}static set level(kk){if(kk!==um.Silent&&kk!==um.Errors&&kk!==um.Warnings&&kk!==um.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Dm._level=kk}static get _emitter(){return Dm._emitterInstance??=new pm}static on(kk,mk,Gk){return Dm._emitter.on(kk,mk,Gk)}static _error(){for(var kk=arguments.length,mk=new Array(kk),Gk=0;Gk<kk;Gk++)mk[Gk]=arguments[Gk];Dm._emitter._emit("error",mk),Dm._level>=um.Errors&&console.error(...mk)}static _warn(){for(var kk=arguments.length,mk=new Array(kk),Gk=0;Gk<kk;Gk++)mk[Gk]=arguments[Gk];Dm._emitter._emit("warn",mk),Dm._level>=um.Warnings&&console.warn(...mk)}static _info(){for(var kk=arguments.length,mk=new Array(kk),Gk=0;Gk<kk;Gk++)mk[Gk]=arguments[Gk];Dm._emitter._emit("info",mk),Dm._level>=um.Info&&console.info(...mk)}}Dm._level=um.Info,Dm._emitterInstance=null;const am=[48e3,44100,32e3],wm=[24e3,22050,16e3],Em="Mediabunny v1.61.3";var Ym,Om;!function(kk){kk[kk.NON_IDR_SLICE=1]="NON_IDR_SLICE",kk[kk.SLICE_DPA=2]="SLICE_DPA",kk[kk.SLICE_DPB=3]="SLICE_DPB",kk[kk.SLICE_DPC=4]="SLICE_DPC",kk[kk.IDR=5]="IDR",kk[kk.SEI=6]="SEI",kk[kk.SPS=7]="SPS",kk[kk.PPS=8]="PPS",kk[kk.AUD=9]="AUD",kk[kk.SPS_EXT=13]="SPS_EXT"}(Ym||(Ym={})),function(kk){kk[kk.RASL_N=8]="RASL_N",kk[kk.RASL_R=9]="RASL_R",kk[kk.BLA_W_LP=16]="BLA_W_LP",kk[kk.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",kk[kk.VPS_NUT=32]="VPS_NUT",kk[kk.SPS_NUT=33]="SPS_NUT",kk[kk.PPS_NUT=34]="PPS_NUT",kk[kk.AUD_NUT=35]="AUD_NUT",kk[kk.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",kk[kk.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Om||(Om={}));const Km=function*(kk){let mk=0,Gk=-1;for(;mk<kk.length-2;){const Qk=kk.indexOf(0,mk);if(-1===Qk||Qk>=kk.length-2)break;mk=Qk;let hk=0;mk+3<kk.length&&0===kk[mk+1]&&0===kk[mk+2]&&1===kk[mk+3]?hk=4:0===kk[mk+1]&&1===kk[mk+2]&&(hk=3),0!==hk?(-1!==Gk&&mk>Gk&&(yield{offset:Gk,length:mk-Gk}),Gk=mk+hk,mk=Gk):mk++}-1!==Gk&&Gk<kk.length&&(yield{offset:Gk,length:kk.length-Gk})},bm=kk=>31&kk,tm=kk=>{const mk=[],Gk=kk.length;for(let Qk=0;Qk<Gk;Qk++)Qk+2<Gk&&0===kk[Qk]&&0===kk[Qk+1]&&3===kk[Qk+2]?(mk.push(0,0),Qk+=2):mk.push(kk[Qk]);return new Uint8Array(mk)},Bm=(new Uint8Array([0,0,0,1]),(kk,mk)=>{const Gk=kk.reduce(((kk,Gk)=>kk+mk+Gk.byteLength),0),Qk=new Uint8Array(Gk);let hk=0;for(const ck of kk){const kk=new DataView(Qk.buffer,Qk.byteOffset,Qk.byteLength);switch(mk){case 1:kk.setUint8(hk,ck.byteLength);break;case 2:kk.setUint16(hk,ck.byteLength,!1);break;case 3:Jm(kk,hk,ck.byteLength,!1);break;case 4:kk.setUint32(hk,ck.byteLength,!1)}hk+=mk,Qk.set(ck,hk),hk+=ck.byteLength}return Qk}),Nm=kk=>{try{const mk=[],Gk=[],Qk=[];for(const Hk of Km(kk)){const hk=kk.subarray(Hk.offset,Hk.offset+Hk.length),ck=bm(hk[0]);ck===Ym.SPS?mk.push(hk):ck===Ym.PPS?Gk.push(hk):ck===Ym.SPS_EXT&&Qk.push(hk)}if(0===mk.length)return null;if(0===Gk.length)return null;const hk=mk[0],ck=Vm(hk);Kk(null!==ck);const xk=100===ck.profileIdc||110===ck.profileIdc||122===ck.profileIdc||144===ck.profileIdc;return{configurationVersion:1,avcProfileIndication:ck.profileIdc,profileCompatibility:ck.constraintFlags,avcLevelIndication:ck.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:mk,pictureParameterSets:Gk,chromaFormat:xk?ck.chromaFormatIdc:null,bitDepthLumaMinus8:xk?ck.bitDepthLumaMinus8:null,bitDepthChromaMinus8:xk?ck.bitDepthChromaMinus8:null,sequenceParameterSetExt:xk?Qk:null}}catch(mk){return Dm._error("Error building AVC Decoder Configuration Record:",mk),null}},Wm={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Vm=kk=>{try{const mk=tm(kk),Gk=new Rm(mk);Gk.skipBits(1),Gk.skipBits(2);if(7!==Gk.readBits(5))return null;const Qk=Gk.readAlignedByte(),hk=Gk.readAlignedByte(),ck=Gk.readAlignedByte();Ak(Gk);let xk=1,Hk=0,Jk=0,dk=0;if(100===Qk||110===Qk||122===Qk||244===Qk||44===Qk||83===Qk||86===Qk||118===Qk||128===Qk){xk=Ak(Gk),3===xk&&(dk=Gk.readBits(1)),Hk=Ak(Gk),Jk=Ak(Gk),Gk.skipBits(1);if(Gk.readBits(1))for(let kk=0;kk<(3!==xk?8:12);kk++){if(Gk.readBits(1)){const mk=kk<6?16:64;let Qk=8,hk=8;for(let kk=0;kk<mk;kk++){if(0!==hk){hk=(Qk+yk(Gk)+256)%256}Qk=0===hk?Qk:hk}}}}Ak(Gk);const Zk=Ak(Gk);if(0===Zk)Ak(Gk);else if(1===Zk){Gk.skipBits(1),yk(Gk),yk(Gk);const kk=Ak(Gk);for(let mk=0;mk<kk;mk++)yk(Gk)}Ak(Gk),Gk.skipBits(1);const jk=Ak(Gk),Mk=Ak(Gk),nk=16*(jk+1),ek=16*(Mk+1);let Xk=nk,Uk=ek;const gk=Gk.readBits(1);gk||Gk.skipBits(1),Gk.skipBits(1);if(Gk.readBits(1)){const kk=Ak(Gk),mk=Ak(Gk),Qk=Ak(Gk),hk=Ak(Gk);let ck,Hk;if(0===(0===dk?xk:0))ck=1,Hk=2-gk;else{ck=3===xk?1:2,Hk=(1===xk?2:1)*(2-gk)}Xk-=ck*(kk+mk),Uk-=Hk*(Qk+hk)}let lk=2,pk=2,qk=2,Ck=0,Rk={num:1,den:1},Pk=null,Lk=null,ik=null,Ik=null;const Tk=Gk.pos;if(Gk.readBits(1)){if(Gk.readBits(1)){const kk=Gk.readBits(8);if(255===kk)Rk={num:Gk.readBits(16),den:Gk.readBits(16)};else{const mk=Wm[kk];mk&&(Rk=mk)}}Gk.readBits(1)&&Gk.skipBits(1);if(Gk.readBits(1)){Gk.skipBits(3),Ck=Gk.readBits(1);Gk.readBits(1)&&(lk=Gk.readBits(8),pk=Gk.readBits(8),qk=Gk.readBits(8))}Gk.readBits(1)&&(Ak(Gk),Ak(Gk));Gk.readBits(1)&&(Gk.skipBits(32),Gk.skipBits(32),Gk.skipBits(1));const kk=Gk.readBits(1);kk&&zm(Gk);const mk=Gk.readBits(1);mk&&zm(Gk),(kk||mk)&&Gk.skipBits(1),Gk.skipBits(1),ik=Gk.pos,Ik=Gk.readBits(1),Ik&&(Gk.skipBits(1),Ak(Gk),Ak(Gk),Ak(Gk),Ak(Gk),Pk=Ak(Gk),Lk=Ak(Gk))}if(null===Pk){Kk(null===Lk);if(44!==Qk&&86!==Qk&&100!==Qk&&110!==Qk&&122!==Qk&&244!==Qk||!(16&hk)){const kk=jk+1,mk=(2-gk)*(Mk+1),Gk=PG.find((kk=>kk.level>=ck))??Vk(PG),Qk=Math.min(Math.floor(Gk.maxDpbMbs/(kk*mk)),16);Pk=Qk,Lk=Qk}else Pk=0,Lk=0}return Kk(null!==Lk),{emulationUnpreventedBytes:mk,profileIdc:Qk,constraintFlags:hk,levelIdc:ck,frameMbsOnlyFlag:gk,chromaFormatIdc:xk,bitDepthLumaMinus8:Hk,bitDepthChromaMinus8:Jk,codedWidth:nk,codedHeight:ek,displayWidth:Xk,displayHeight:Uk,pixelAspectRatio:Rk,colourPrimaries:lk,matrixCoefficients:qk,transferCharacteristics:pk,fullRangeFlag:Ck,numReorderFrames:Pk,maxDecFrameBuffering:Lk,vuiParametersFlagBitOffset:Tk,bitstreamRestrictionFlagBitOffset:ik,bitstreamRestrictionFlag:Ik}}catch(mk){return Dm._error("Error parsing AVC SPS:",mk),null}},zm=kk=>{const mk=Ak(kk);kk.skipBits(4),kk.skipBits(4);for(let Gk=0;Gk<=mk;Gk++)Ak(kk),Ak(kk),kk.skipBits(1);kk.skipBits(5),kk.skipBits(5),kk.skipBits(5),kk.skipBits(5)},Am=kk=>kk>>1&63,ym=kk=>{try{const mk=[],Gk=[],Qk=[],hk=[];for(const Jk of Km(kk)){const ck=kk.subarray(Jk.offset,Jk.offset+Jk.length),xk=Am(ck[0]);xk===Om.VPS_NUT?mk.push(ck):xk===Om.SPS_NUT?Gk.push(ck):xk===Om.PPS_NUT?Qk.push(ck):xk!==Om.PREFIX_SEI_NUT&&xk!==Om.SUFFIX_SEI_NUT||hk.push(ck)}if(0===Gk.length||0===Qk.length)return null;const ck=(kk=>{try{const mk=new Rm(tm(kk));mk.skipBits(16),mk.readBits(4);const Gk=mk.readBits(3),Qk=mk.readBits(1),{general_profile_space:hk,general_tier_flag:ck,general_profile_idc:xk,general_profile_compatibility_flags:Hk,general_constraint_indicator_flags:Jk,general_level_idc:dk}=Fm(mk,Gk);Ak(mk);const Zk=Ak(mk);let jk=0;3===Zk&&(jk=mk.readBits(1));const Mk=Ak(mk),nk=Ak(mk);let ek=Mk,Xk=nk;if(mk.readBits(1)){const kk=Ak(mk),Gk=Ak(mk),Qk=Ak(mk),hk=Ak(mk);let ck=1,xk=1;const Hk=0===jk?Zk:0;1===Hk?(ck=2,xk=2):2===Hk&&(ck=2,xk=1),ek-=(kk+Gk)*ck,Xk-=(Qk+hk)*xk}const Uk=Ak(mk),gk=Ak(mk);Ak(mk);const lk=mk.readBits(1);let pk=0;for(let kk=lk?0:Gk;kk<=Gk;kk++)Ak(mk),pk=Ak(mk),Ak(mk);Ak(mk),Ak(mk),Ak(mk),Ak(mk),Ak(mk),Ak(mk),mk.readBits(1)&&mk.readBits(1)&&fm(mk),mk.skipBits(1),mk.skipBits(1),mk.readBits(1)&&(mk.skipBits(4),mk.skipBits(4),Ak(mk),Ak(mk),mk.skipBits(1));const qk=Ak(mk);if(rm(mk,qk),mk.readBits(1)){const kk=Ak(mk);for(let Gk=0;Gk<kk;Gk++)Ak(mk),mk.skipBits(1)}mk.skipBits(1),mk.skipBits(1);let Ck=2,Rk=2,Pk=2,Lk=0,ik=0,Ik={num:1,den:1};if(mk.readBits(1)){const kk=kG(mk,Gk);Ik=kk.pixelAspectRatio,Ck=kk.colourPrimaries,Rk=kk.transferCharacteristics,Pk=kk.matrixCoefficients,Lk=kk.fullRangeFlag,ik=kk.minSpatialSegmentationIdc}return{displayWidth:ek,displayHeight:Xk,pixelAspectRatio:Ik,colourPrimaries:Ck,transferCharacteristics:Rk,matrixCoefficients:Pk,fullRangeFlag:Lk,maxDecFrameBuffering:pk+1,spsMaxSubLayersMinus1:Gk,spsTemporalIdNestingFlag:Qk,generalProfileSpace:hk,generalTierFlag:ck,generalProfileIdc:xk,generalProfileCompatibilityFlags:Hk,generalConstraintIndicatorFlags:Jk,generalLevelIdc:dk,chromaFormatIdc:Zk,bitDepthLumaMinus8:Uk,bitDepthChromaMinus8:gk,minSpatialSegmentationIdc:ik}}catch(mk){return Dm._error("Error parsing HEVC SPS:",mk),null}})(Gk[0]);if(!ck)return null;let xk=0;if(Qk.length>0){const kk=Qk[0],mk=new Rm(tm(kk));mk.skipBits(16),Ak(mk),Ak(mk),mk.skipBits(1),mk.skipBits(1),mk.skipBits(3),mk.skipBits(1),mk.skipBits(1),Ak(mk),Ak(mk),yk(mk),mk.skipBits(1),mk.skipBits(1),mk.readBits(1)&&Ak(mk),yk(mk),yk(mk),mk.skipBits(1),mk.skipBits(1),mk.skipBits(1),mk.skipBits(1);const Gk=mk.readBits(1),hk=mk.readBits(1);xk=Gk||hk?Gk&&!hk?2:!Gk&&hk?3:0:0}const Hk=[...mk.length?[{arrayCompleteness:1,nalUnitType:Om.VPS_NUT,nalUnits:mk}]:[],...Gk.length?[{arrayCompleteness:1,nalUnitType:Om.SPS_NUT,nalUnits:Gk}]:[],...Qk.length?[{arrayCompleteness:1,nalUnitType:Om.PPS_NUT,nalUnits:Qk}]:[],...hk.length?[{arrayCompleteness:1,nalUnitType:Am(hk[0][0]),nalUnits:hk}]:[]];return{configurationVersion:1,generalProfileSpace:ck.generalProfileSpace,generalTierFlag:ck.generalTierFlag,generalProfileIdc:ck.generalProfileIdc,generalProfileCompatibilityFlags:ck.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:ck.generalConstraintIndicatorFlags,generalLevelIdc:ck.generalLevelIdc,minSpatialSegmentationIdc:ck.minSpatialSegmentationIdc,parallelismType:xk,chromaFormatIdc:ck.chromaFormatIdc,bitDepthLumaMinus8:ck.bitDepthLumaMinus8,bitDepthChromaMinus8:ck.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:ck.spsMaxSubLayersMinus1+1,temporalIdNested:ck.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Hk}}catch(mk){return Dm._error("Error building HEVC Decoder Configuration Record:",mk),null}},Fm=(kk,mk)=>{const Gk=kk.readBits(2),Qk=kk.readBits(1),hk=kk.readBits(5);let ck=0;for(let Zk=0;Zk<32;Zk++)ck=ck<<1|kk.readBits(1);const xk=new Uint8Array(6);for(let Zk=0;Zk<6;Zk++)xk[Zk]=kk.readBits(8);const Hk=kk.readBits(8),Jk=[],dk=[];for(let Zk=0;Zk<mk;Zk++)Jk.push(kk.readBits(1)),dk.push(kk.readBits(1));if(mk>0)for(let Zk=mk;Zk<8;Zk++)kk.skipBits(2);for(let Zk=0;Zk<mk;Zk++)Jk[Zk]&&kk.skipBits(88),dk[Zk]&&kk.skipBits(8);return{general_profile_space:Gk,general_tier_flag:Qk,general_profile_idc:hk,general_profile_compatibility_flags:ck,general_constraint_indicator_flags:xk,general_level_idc:Hk}},fm=kk=>{for(let mk=0;mk<4;mk++)for(let Gk=0;Gk<(3===mk?2:6);Gk++){if(kk.readBits(1)){const Gk=Math.min(64,1<<4+(mk<<1));mk>1&&yk(kk);for(let mk=0;mk<Gk;mk++)yk(kk)}else Ak(kk)}},rm=(kk,mk)=>{const Gk=[];for(let Qk=0;Qk<mk;Qk++)Gk[Qk]=sm(kk,Qk,mk,Gk)},sm=(kk,mk,Gk,Qk)=>{let hk=0,ck=0,xk=0;if(0!==mk&&(ck=kk.readBits(1)),ck){if(mk===Gk){xk=mk-(Ak(kk)+1)}else xk=mk-1;kk.readBits(1),Ak(kk);const ck=Qk[xk]??0;for(let mk=0;mk<=ck;mk++){kk.readBits(1)||kk.readBits(1)}hk=Qk[xk]}else{const mk=Ak(kk),Gk=Ak(kk);for(let Qk=0;Qk<mk;Qk++)Ak(kk),kk.readBits(1);for(let Qk=0;Qk<Gk;Qk++)Ak(kk),kk.readBits(1);hk=mk+Gk}return hk},kG=(kk,mk)=>{let Gk=2,Qk=2,hk=2,ck=0,xk=0,Hk={num:1,den:1};if(kk.readBits(1)){const mk=kk.readBits(8);if(255===mk)Hk={num:kk.readBits(16),den:kk.readBits(16)};else{const kk=Wm[mk];kk&&(Hk=kk)}}return kk.readBits(1)&&kk.readBits(1),kk.readBits(1)&&(kk.readBits(3),ck=kk.readBits(1),kk.readBits(1)&&(Gk=kk.readBits(8),Qk=kk.readBits(8),hk=kk.readBits(8))),kk.readBits(1)&&(Ak(kk),Ak(kk)),kk.readBits(1),kk.readBits(1),kk.readBits(1),kk.readBits(1)&&(Ak(kk),Ak(kk),Ak(kk),Ak(kk)),kk.readBits(1)&&(kk.readBits(32),kk.readBits(32),kk.readBits(1)&&Ak(kk),kk.readBits(1)&&mG(kk,!0,mk)),kk.readBits(1)&&(kk.readBits(1),kk.readBits(1),kk.readBits(1),xk=Ak(kk),Ak(kk),Ak(kk),Ak(kk),Ak(kk)),{pixelAspectRatio:Hk,colourPrimaries:Gk,transferCharacteristics:Qk,matrixCoefficients:hk,fullRangeFlag:ck,minSpatialSegmentationIdc:xk}},mG=(kk,mk,Gk)=>{let Qk=!1,hk=!1,ck=!1;mk&&(Qk=1===kk.readBits(1),hk=1===kk.readBits(1),(Qk||hk)&&(ck=1===kk.readBits(1),ck&&(kk.readBits(8),kk.readBits(5),kk.readBits(1),kk.readBits(5)),kk.readBits(4),kk.readBits(4),ck&&kk.readBits(4),kk.readBits(5),kk.readBits(5),kk.readBits(5)));for(let xk=0;xk<=Gk;xk++){let mk=!0;1===kk.readBits(1)||(mk=1===kk.readBits(1));let Gk=!1;mk?Ak(kk):Gk=1===kk.readBits(1);let xk=1;if(!Gk){xk=Ak(kk)+1}Qk&&GG(kk,xk,ck),hk&&GG(kk,xk,ck)}},GG=(kk,mk,Gk)=>{for(let Qk=0;Qk<mk;Qk++)Ak(kk),Ak(kk),Gk&&(Ak(kk),Ak(kk)),kk.readBits(1)};var QG;!function(kk){kk[kk.audAllowed=0]="audAllowed",kk[kk.beforeFirstVcl=1]="beforeFirstVcl",kk[kk.afterFirstVcl=2]="afterFirstVcl",kk[kk.eoBitstreamAllowed=3]="eoBitstreamAllowed",kk[kk.noMoreDataAllowed=4]="noMoreDataAllowed"}(QG||(QG={}));const hG=kk=>{const mk=fk(kk),Gk=mk.getUint8(9),Qk=mk.getUint16(10,!0),hk=mk.getUint32(12,!0),ck=mk.getInt16(16,!0),xk=mk.getUint8(18);let Hk=null;return xk&&(Hk=kk.subarray(19,21+Gk)),{outputChannelCount:Gk,preSkip:Qk,inputSampleRate:hk,outputGain:ck,channelMappingFamily:xk,channelMappingTable:Hk}};var cG;!function(kk){kk[kk.STREAMINFO=0]="STREAMINFO",kk[kk.VORBIS_COMMENT=4]="VORBIS_COMMENT",kk[kk.PICTURE=6]="PICTURE"}(cG||(cG={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const xG=[1,2,3,6],HG=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],JG=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],dG=[16,16,20,20,0,24,24,0],ZG=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],jG=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],MG=[32e3,44100,48e3,0],nG=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],eG=[512,1024,2048,4096],XG=kk=>{const mk=UG(kk),Gk=fk(kk);let Qk=mk?4*Math.ceil(mk.frameSize/4):0,hk=null;for(;Qk+4<=kk.length&&1683496997===Gk.getUint32(Qk);){const mk=gG(kk.subarray(Qk));if(!mk)break;hk??=mk,Qk+=mk.frameSize}if(mk)return{frameSize:hk?Qk:mk.frameSize,sampleRate:mk.sampleRate,numberOfChannels:mk.numberOfChannels,sampleCount:mk.sampleCount,channelLayout:mk.channelLayout,pcmResolution:mk.pcmResolution,bitRate:mk.bitRate,core:mk,hasExtensions:null!==hk};if(!hk?.asset)return null;const{asset:ck}=hk;return{frameSize:Qk,sampleRate:ck.sampleRate,numberOfChannels:ck.numberOfChannels,sampleCount:ck.sampleCount,channelLayout:ck.channelLayout,pcmResolution:ck.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},UG=kk=>{if(kk.length<18)return null;if(127!==kk[0]||254!==kk[1]||128!==kk[2]||1!==kk[3])return null;const mk=new Rm(kk);if(mk.skipBits(32),mk.skipBits(1),31!==mk.readBits(5))return null;const Gk=mk.readBits(1),Qk=mk.readBits(7)+1;if(Qk%8!==0)return null;const hk=mk.readBits(14)+1;if(hk<96)return null;const ck=mk.readBits(6);if(ck>=ZG.length)return null;const xk=HG[mk.readBits(4)];if(0===xk)return null;const Hk=JG[mk.readBits(5)];if(0!==mk.readBits(1))return null;mk.skipBits(4),mk.skipBits(5);const Jk=mk.readBits(2);if(3===Jk)return null;mk.skipBits(1),Gk&&mk.skipBits(16),mk.skipBits(7);const dk=dG[mk.readBits(3)];if(0===dk)return null;const Zk=0!==Jk;return{frameSize:hk,sampleRate:xk,numberOfChannels:ZG[ck]+(Zk?1:0),sampleCount:32*Qk,channelLayout:jG[ck]|(Zk?8:0),amode:ck,lfePresent:Zk,bitRate:Hk,pcmResolution:dk}},gG=kk=>{if(kk.length<10)return null;if(100!==kk[0]||88!==kk[1]||32!==kk[2]||37!==kk[3])return null;const mk=new Rm(kk);mk.skipBits(32),mk.skipBits(8);const Gk=mk.readBits(2),Qk=mk.readBits(1),hk=8+4*Qk,ck=16+4*Qk;mk.skipBits(hk);const xk=mk.readBits(ck)+1,Hk={frameSize:xk,asset:null};if(!mk.readBits(1))return Hk;const Jk=MG[mk.readBits(2)],dk=512*(mk.readBits(3)+1);mk.readBits(1)&&mk.skipBits(36);const Zk=mk.readBits(3)+1,jk=mk.readBits(3)+1,Mk=[];for(let gk=0;gk<Zk;gk++)Mk.push(mk.readBits(Gk+1));for(const gk of Mk)mk.skipBits(8*Zm(gk));if(mk.readBits(1)){mk.skipBits(2);const kk=mk.readBits(2)+1<<2,Gk=mk.readBits(2)+1;mk.skipBits(Gk*kk)}for(let gk=0;gk<jk;gk++)mk.skipBits(ck);mk.skipBits(9),mk.skipBits(3),mk.readBits(1)&&mk.skipBits(4),mk.readBits(1)&&mk.skipBits(24),mk.readBits(1)&&mk.skipBits(8*(mk.readBits(10)+1));const nk=mk.readBits(5)+1,ek=nG[mk.readBits(4)],Xk=mk.readBits(8)+1;let Uk=0;if(mk.readBits(1)&&(Xk>2&&mk.skipBits(1),Xk>6&&mk.skipBits(1),mk.readBits(1))){const kk=mk.readBits(2)+1<<2;Uk=mk.readBits(kk)}return 0===Jk||mk.getBitsLeft()<0?Hk:{frameSize:xk,asset:{sampleRate:ek,numberOfChannels:Xk,sampleCount:Math.round(dk*ek/Jk),channelLayout:Uk,pcmResolution:nk}}},lG=kk=>{const mk=new Uint8Array(20),Gk=fk(mk);Gk.setUint32(0,kk.sampleRate),Gk.setUint32(4,kk.bitRate),Gk.setUint32(8,kk.bitRate),mk[12]=kk.pcmResolution;const Qk=kk.core&&!kk.hasExtensions?1:0,hk=new Rm(mk);return hk.seekToByte(13),hk.writeBits(2,Math.max(eG.indexOf(kk.sampleCount),0)),hk.writeBits(5,Qk),hk.writeBits(1,kk.core?.lfePresent?1:0),hk.writeBits(6,kk.core?.amode??0),hk.writeBits(14,kk.core?kk.core.frameSize-1:0),hk.writeBits(1,0),hk.writeBits(3,0),hk.writeBits(16,kk.channelLayout),hk.writeBits(1,0),hk.writeBits(1,0),hk.writeBits(1,0),hk.writeBits(5,0),mk},pG=["avc","hevc","vp9","av1","vp8","prores"],qG=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],CG=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],oG=[...CG,...qG],RG=["webvtt"],PG=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],LG=["ap4x","ap4h","apch","apcn","apcs","apco"],iG=["dtsc","dtsh","dtsl","dtse"],IG=kk=>{const mk=kk.split("."),Gk=Number(mk[1]),Qk=mk[2],hk=(Gk<<5)+Number(Qk.slice(0,-1)),ck="H"===Qk.slice(-1)?1:0,xk=Number(mk[3]);return[129,hk,(ck<<7)+((8===xk?0:1)<<6)+((12===xk?1:0)<<5)+((mk[4]?Number(mk[4]):0)<<4)+((mk[5]?Number(mk[5][0]):1)<<3)+((mk[5]?Number(mk[5][1]):1)<<2)+(mk[5]?Number(mk[5][2]):0),0]},TG=/^pcm-([usf])(\\d+)(be)?$/,vG=kk=>{if(Kk(qG.includes(kk)),"ulaw"===kk)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===kk)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const mk=TG.exec(kk);let Gk;Kk(mk),Gk="u"===mk[1]?"unsigned":"s"===mk[1]?"signed":"float";return{dataType:Gk,sampleSize:Number(mk[2])/8,littleEndian:"be"!==mk[3],silentValue:"pcm-u8"===kk?128:0}},SG=kk=>kk.startsWith("avc1")||kk.startsWith("avc3")?"avc":kk.startsWith("hev1")||kk.startsWith("hvc1")?"hevc":"vp8"===kk?"vp8":kk.startsWith("vp09")?"vp9":kk.startsWith("av01")?"av1":LG.includes(kk)?"prores":"mp3"===kk||"mp4a.69"===kk||"mp4a.6B"===kk||"mp4a.6b"===kk||"mp4a.40.34"===kk?"mp3":kk.startsWith("mp4a.40.")||"mp4a.67"===kk?"aac":"opus"===kk||"Opus"===kk?"opus":"vorbis"===kk?"vorbis":"flac"===kk?"flac":"ac-3"===kk||"ac3"===kk?"ac3":"ec-3"===kk||"eac3"===kk?"eac3":iG.includes(kk)?"dts":"ulaw"===kk?"ulaw":"alaw"===kk?"alaw":TG.test(kk)?kk:"webvtt"===kk?"webvtt":null,uG=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...LG],DG=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,aG=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,wG=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,EG=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,YG=(kk,mk)=>{if(!kk)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Video chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!uG.some((mk=>kk.decoderConfig.codec.startsWith(mk))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.codedWidth)||kk.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(kk.decoderConfig.codedHeight)||kk.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==kk.decoderConfig.displayAspectWidth&&(!Number.isInteger(kk.decoderConfig.displayAspectWidth)||kk.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectHeight&&(!Number.isInteger(kk.decoderConfig.displayAspectHeight)||kk.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==kk.decoderConfig.displayAspectWidth!==(void 0!==kk.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==kk.decoderConfig.description&&!hm(kk.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==kk.decoderConfig.colorSpace){const{colorSpace:mk}=kk.decoderConfig;if("object"!==typeof mk)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Gk=Object.keys(km);if(null!=mk.primaries&&!Gk.includes(mk.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Gk.join(", ")}.`);const Qk=Object.keys(mm);if(null!=mk.transfer&&!Qk.includes(mk.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Qk.join(", ")}.`);const hk=Object.keys(Gm);if(null!=mk.matrix&&!hk.includes(mk.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${hk.join(", ")}.`);if(null!=mk.fullRange&&"boolean"!==typeof mk.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(kk.decoderConfig.codec.startsWith("avc1")||kk.decoderConfig.codec.startsWith("avc3")){if(!DG.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(kk.decoderConfig.codec.startsWith("hev1")||kk.decoderConfig.codec.startsWith("hvc1")){if(!aG.test(kk.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(kk.decoderConfig.codec.startsWith("vp8")){if("vp8"!==kk.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(kk.decoderConfig.codec.startsWith("vp09")){if(!wG.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(kk.decoderConfig.codec.startsWith("av01")){if(!EG.test(kk.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(LG.some((mk=>kk.decoderConfig.codec.startsWith(mk)))&&!LG.some((mk=>kk.decoderConfig.codec===mk)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${LG.join(", ")}.`);if(null!==mk&&SG(kk.decoderConfig.codec)!==mk)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${mk}\'.`)},OG=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],KG=(kk,mk)=>{if(!kk)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Audio chunk metadata must be an object.");if(!kk.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof kk.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof kk.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!OG.some((mk=>kk.decoderConfig.codec.startsWith(mk))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(kk.decoderConfig.sampleRate)||kk.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(kk.decoderConfig.numberOfChannels)||kk.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==kk.decoderConfig.description&&!hm(kk.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(kk.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(kk.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("mp3")||kk.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==kk.decoderConfig.codec&&"mp4a.69"!==kk.decoderConfig.codec&&"mp4a.6B"!==kk.decoderConfig.codec&&"mp4a.6b"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(kk.decoderConfig.codec.startsWith("opus")){if("opus"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(kk.decoderConfig.description&&kk.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(kk.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!kk.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("flac")){if("flac"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const mk=42;if(!kk.decoderConfig.description||kk.decoderConfig.description.byteLength<mk)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(kk.decoderConfig.codec.startsWith("ac-3")||kk.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(kk.decoderConfig.codec.startsWith("ec-3")||kk.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==kk.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(kk.decoderConfig.codec.startsWith("dts")){if(!iG.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${iG.join(", ")}.`)}else if((kk.decoderConfig.codec.startsWith("pcm")||kk.decoderConfig.codec.startsWith("ulaw")||kk.decoderConfig.codec.startsWith("alaw"))&&!qG.includes(kk.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${qG.join(", ")}).`);if(null!==mk&&SG(kk.decoderConfig.codec)!==mk)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${kk.decoderConfig.codec}\' does not fit to the track codec \'${mk}\'.`)},bG=kk=>{if(!kk)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof kk)throw new TypeError("Subtitle metadata must be an object.");if(!kk.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof kk.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof kk.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var tG;!function(kk){kk[kk.FrameCount=1]="FrameCount",kk[kk.FileSize=2]="FileSize",kk[kk.Toc=4]="Toc"}(tG||(tG={}));class BG{constructor(kk,mk,Gk,Qk,hk){this.bytes=kk,this.view=mk,this.offset=Gk,this.start=Qk,this.end=hk,this.bufferPos=Qk-Gk}static tempFromBytes(kk){return new BG(kk,fk(kk),0,0,kk.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(kk){this.bufferPos=kk-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(kk){this.bufferPos+=kk}slice(kk){let mk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-kk;if(kk<this.start||kk+mk>this.end)throw new RangeError("Slicing outside of original slice.");return new BG(this.bytes,this.view,this.offset,kk,kk+mk)}}const NG=(kk,mk)=>{if(kk.filePos<kk.start||kk.filePos+mk>kk.end)throw new RangeError(`Tried reading [${kk.filePos}, ${kk.filePos+mk}), but slice is [${kk.start}, ${kk.end}). This is likely an internal error, please report it alongside the file that caused it.`)},WG=(kk,mk)=>{NG(kk,mk);const Gk=kk.bytes.subarray(kk.bufferPos,kk.bufferPos+mk);return kk.bufferPos+=mk,Gk};var VG,zG;!function(kk){kk[kk.Unsynchronisation=128]="Unsynchronisation",kk[kk.ExtendedHeader=64]="ExtendedHeader",kk[kk.ExperimentalIndicator=32]="ExperimentalIndicator",kk[kk.Footer=16]="Footer"}(VG||(VG={})),function(kk){kk[kk.ISO_8859_1=0]="ISO_8859_1",kk[kk.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",kk[kk.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",kk[kk.UTF_8=3]="UTF_8"}(zG||(zG={}));class AG{constructor(kk){this.mutex=new cm,this.trackTimestampInfo=new WeakMap,this.output=kk}onTrackClose(kk){}validateTimestamp(kk,mk,Gk){let Qk=this.trackTimestampInfo.get(kk);if(Qk){if(Gk&&(Qk.maxTimestampBeforeLastKeyPacket=Qk.maxTimestamp),null!==Qk.maxTimestampBeforeLastKeyPacket&&mk<Qk.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${mk}s, but largest timestamp is ${Qk.maxTimestampBeforeLastKeyPacket}s.`);Qk.maxTimestamp=Math.max(Qk.maxTimestamp,mk)}else{if(!Gk)throw new Error("First packet must be a key packet.");Qk={maxTimestamp:mk,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(kk,Qk)}}}const yG=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const FG=kk=>{const mk=Math.floor(kk/36e5),Gk=Math.floor(kk%36e5/6e4),Qk=Math.floor(kk%6e4/1e3),hk=kk%1e3;return mk.toString().padStart(2,"0")+":"+Gk.toString().padStart(2,"0")+":"+Qk.toString().padStart(2,"0")+"."+hk.toString().padStart(3,"0")};class fG{constructor(kk){this.writer=kk,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(kk){this.helperView.setUint32(0,kk,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(kk){this.helperView.setUint32(0,Math.floor(kk/2**32),!1),this.helperView.setUint32(4,kk,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(kk){for(let mk=0;mk<kk.length;mk++)this.helperView.setUint8(mk%8,kk.charCodeAt(mk)),mk%8===7&&this.writer.write(this.helper);kk.length%8!==0&&this.writer.write(this.helper.subarray(0,kk.length%8))}writeBox(kk){if(this.offsets.set(kk,this.writer.getPos()),kk.contents&&!kk.children)this.writeBoxHeader(kk,kk.size??kk.contents.byteLength+8),this.writer.write(kk.contents);else{const mk=this.writer.getPos();if(this.writeBoxHeader(kk,0),kk.contents&&this.writer.write(kk.contents),kk.children)for(const hk of kk.children)hk&&this.writeBox(hk);const Gk=this.writer.getPos(),Qk=kk.size??Gk-mk;this.writer.seek(mk),this.writeBoxHeader(kk,Qk),this.writer.seek(Gk)}}writeBoxHeader(kk,mk){this.writeU32(kk.largeSize?1:mk),this.writeAscii(kk.type),kk.largeSize&&this.writeU64(mk)}measureBoxHeader(kk){return 8+(kk.largeSize?8:0)}patchBox(kk){const mk=this.offsets.get(kk);Kk(void 0!==mk);const Gk=this.writer.getPos();this.writer.seek(mk),this.writeBox(kk),this.writer.seek(Gk)}measureBox(kk){if(kk.contents&&!kk.children){return this.measureBoxHeader(kk)+kk.contents.byteLength}{let mk=this.measureBoxHeader(kk);if(kk.contents&&(mk+=kk.contents.byteLength),kk.children)for(const Gk of kk.children)Gk&&(mk+=this.measureBox(Gk));return mk}}}const rG=new Uint8Array(8),sG=new DataView(rG.buffer),kQ=kk=>[(kk%256+256)%256],mQ=kk=>(sG.setUint16(0,kk,!1),[rG[0],rG[1]]),GQ=kk=>(sG.setInt16(0,kk,!1),[rG[0],rG[1]]),QQ=kk=>(sG.setUint32(0,kk,!1),[rG[1],rG[2],rG[3]]),hQ=kk=>(sG.setUint32(0,kk,!1),[rG[0],rG[1],rG[2],rG[3]]),cQ=kk=>(sG.setInt32(0,kk,!1),[rG[0],rG[1],rG[2],rG[3]]),xQ=kk=>(sG.setUint32(0,Math.floor(kk/2**32),!1),sG.setUint32(4,kk,!1),[rG[0],rG[1],rG[2],rG[3],rG[4],rG[5],rG[6],rG[7]]),HQ=kk=>(sG.setInt32(0,Math.floor(kk/2**32),!1),sG.setUint32(4,kk,!1),[rG[0],rG[1],rG[2],rG[3],rG[4],rG[5],rG[6],rG[7]]),JQ=kk=>(sG.setInt16(0,256*kk,!1),[rG[0],rG[1]]),dQ=kk=>(sG.setInt32(0,65536*kk,!1),[rG[0],rG[1],rG[2],rG[3]]),ZQ=kk=>(sG.setInt32(0,2**30*kk,!1),[rG[0],rG[1],rG[2],rG[3]]),jQ=(kk,mk)=>{const Gk=[];let Qk=kk;do{let kk=127&Qk;Qk>>=7,Gk.length>0&&(kk|=128),Gk.push(kk),void 0!==mk&&mk--}while(Qk>0||mk);return Gk.reverse()},MQ=function(kk){let mk=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Gk=Array(kk.length).fill(null).map(((mk,Gk)=>kk.charCodeAt(Gk)));return mk&&Gk.push(0),Gk},nQ=kk=>[dQ(kk[0]),dQ(kk[1]),ZQ(kk[2]),dQ(kk[3]),dQ(kk[4]),ZQ(kk[5]),dQ(kk[6]),dQ(kk[7]),ZQ(kk[8])],eQ=(kk,mk,Gk)=>({type:kk,contents:mk&&new Uint8Array(mk.flat(10)),children:Gk}),XQ=(kk,mk,Gk,Qk,hk)=>eQ(kk,[kQ(mk),QQ(Gk),Qk??[]],hk),UQ=()=>eQ("styp",[MQ("iso5"),hQ(0),MQ("iso5"),MQ("iso6"),MQ("mp41"),MQ("cmfc"),MQ("dash")]),gQ=(kk,mk)=>{const Gk=Math.max(0,kk.minWrittenTimestamp);let Qk=Math.max(0,kk.maxWrittenEndTimestamp-Gk);return Number.isFinite(Qk)||(Qk=0),XQ("sidx",1,0,[hQ(1),hQ(Ah),xQ(Fh(Gk,Ah)),xQ(0),mQ(0),mQ(1),hQ(2147483647&mk),hQ(Fh(Qk,Ah)),hQ(0)])},lQ=kk=>({type:"mdat",largeSize:kk}),pQ=kk=>eQ("moov",void 0,[qQ(kk.creationTime,kk.trackDatas),...kk.trackDatas.map((mk=>CQ(mk,kk.creationTime))),kk.isFragmented?Jh(kk.trackDatas):null,oh(kk)]),qQ=(kk,mk)=>{const Gk=Math.max(0,...mk.map((kk=>Math.max(0,Fh(fh(kk),Ah)+Fh(kk.startTimestampOffset??0,Ah))))),Qk=Math.max(0,...mk.map((kk=>kk.track.id)))+1,hk=!zk(kk)||!zk(Gk),ck=hk?xQ:hQ;return XQ("mvhd",+hk,0,[ck(kk),ck(kk),hQ(Ah),ck(Gk),dQ(1),JQ(1),Array(10).fill(0),nQ(tk),Array(24).fill(0),hQ(Qk)])},CQ=(kk,mk)=>{const Gk=yh(kk),Qk=null!==kk.startTimestampOffset&&0!==kk.startTimestampOffset;return eQ("trak",void 0,[oQ(kk,mk),Qk?RQ(kk):null,PQ(kk,mk),void 0!==Gk.name?eQ("udta",void 0,[eQ("name",[...sk.encode(Gk.name)])]):null])},oQ=(kk,mk)=>{const Gk=Math.max(0,Fh(fh(kk),Ah)+Fh(kk.startTimestampOffset??0,Ah)),Qk=!zk(mk)||!zk(Gk),hk=Qk?xQ:hQ;let ck;if("video"===kk.type&&kk.track.metadata.transformationMatrix)ck=kk.track.metadata.transformationMatrix;else if("video"===kk.type){const{rotation:mk,flip:Gk}=kk.track.metadata;ck=((kk,mk,Gk)=>{const[Qk,hk,,ck,xk]=kk,Hk=Math.abs(Qk)*mk+Math.abs(ck)*Gk,Jk=Math.abs(hk)*mk+Math.abs(xk)*Gk;return Wk(Wk(Nk(-mk/2,-Gk/2),kk),Nk(Hk/2,Jk/2))})(Wk(Bk(mk??0),[Gk?-1:1,0,0,0,1,0,0,0,1]),kk.info.width,kk.info.height)}else ck=tk;let xk=2;!1!==kk.track.metadata.disposition?.default&&(xk|=1);const Hk="video"===kk.type?0:"audio"===kk.type?1:"subtitle"===kk.type?2:Hm(kk);return XQ("tkhd",+Qk,xk,[hk(mk),hk(mk),hQ(kk.track.id),hQ(0),hk(Gk),Array(8).fill(0),mQ(0),mQ(Hk),JQ("audio"===kk.type?1:0),mQ(0),nQ(ck),dQ("video"===kk.type?kk.info.width:0),dQ("video"===kk.type?kk.info.height:0)])},RQ=kk=>{const mk=kk.startTimestampOffset;if(Kk(null!==mk),mk>0){const Gk=Fh(mk,Ah),Qk=Fh(fh(kk),Ah),hk=!zk(Gk)||!zk(Qk),ck=hk?xQ:hQ,xk=hk?HQ:cQ;return eQ("edts",void 0,[XQ("elst",hk?1:0,0,[hQ(2),ck(Gk),xk(-1),dQ(1),ck(Qk),xk(0),dQ(1)])])}{const Qk=Fh(-mk,kk.timescale),hk=Math.max(0,Fh(fh(kk),Ah)+Fh(mk,Ah)),ck=!((Gk=Qk)>=-(2**31)&&Gk<2**31)||!zk(hk),xk=ck?xQ:hQ,Hk=ck?HQ:cQ;return eQ("edts",void 0,[XQ("elst",ck?1:0,0,[hQ(1),xk(hk),Hk(Qk),dQ(1)])])}var Gk},PQ=(kk,mk)=>eQ("mdia",void 0,[LQ(kk,mk),TQ(!0,iQ[kk.type],IQ[kk.type]),vQ(kk)]),LQ=(kk,mk)=>{const Gk=Fh(fh(kk),kk.timescale),Qk=!zk(mk)||!zk(Gk),hk=Qk?xQ:hQ;return XQ("mdhd",+Qk,0,[hk(mk),hk(mk),hQ(kk.timescale),hk(Gk),mQ(Yh(kk.track.metadata.languageCode??dm)),mQ(0)])},iQ={video:"vide",audio:"soun",subtitle:"text"},IQ={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},TQ=function(kk,mk,Gk){let Qk=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return XQ("hdlr",0,0,[kk?MQ("mhlr"):hQ(0),MQ(mk),MQ(Qk),hQ(0),hQ(0),MQ(Gk,!0)])},vQ=kk=>eQ("minf",void 0,[SQ[kk.type](),uQ(),wQ(kk)]),SQ={video:()=>XQ("vmhd",0,1,[mQ(0),mQ(0),mQ(0),mQ(0)]),audio:()=>XQ("smhd",0,0,[mQ(0),mQ(0)]),subtitle:()=>XQ("nmhd",0,0)},uQ=()=>eQ("dinf",void 0,[DQ()]),DQ=()=>XQ("dref",0,0,[hQ(1)],[aQ()]),aQ=()=>XQ("url ",0,1),wQ=kk=>{const mk=kk.compositionTimeOffsetTable.length>1||kk.compositionTimeOffsetTable.some((kk=>0!==kk.sampleCompositionTimeOffset));return eQ("stbl",void 0,[EQ(kk),mh(kk),mk?xh(kk):null,mk?Hh(kk):null,Qh(kk),hh(kk),ch(kk),Gh(kk)])},EQ=kk=>{let mk;if("video"===kk.type)mk=YQ(Sh(kk.track.source._codec,kk.info.decoderConfig.codec),kk);else if("audio"===kk.type){const Gk=Dh(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime);Kk(Gk),mk=BQ(Gk,kk)}else"subtitle"===kk.type&&(mk=kh(wh[kk.track.source._codec],kk));return Kk(mk),XQ("stsd",0,0,[hQ(1)],[mk])},YQ=(kk,mk)=>eQ(kk,[Array(6).fill(0),mQ(1),mQ(0),mQ(0),Array(12).fill(0),mQ(mk.info.width),mQ(mk.info.height),hQ(4718592),hQ(4718592),hQ(0),mQ(1),kQ(18),MQ(Em),Array(13).fill(0),mQ(mk.info.hasAlphaChannel?32:24),GQ(65535)],[uh[mk.track.source._codec]?.(mk)??null,KQ(mk),Qm(mk.info.decoderConfig.colorSpace)?null:bQ(mk),OQ(mk)]),OQ=kk=>0===kk.avgBitrate&&0===kk.maxBitrate?null:eQ("btrt",[hQ(0),hQ(kk.maxBitrate),hQ(kk.avgBitrate)]),KQ=kk=>kk.info.pixelAspectRatio.num===kk.info.pixelAspectRatio.den?null:eQ("pasp",[hQ(kk.info.pixelAspectRatio.num),hQ(kk.info.pixelAspectRatio.den)]),bQ=kk=>{const mk=kk.info.decoderConfig.colorSpace;return eQ("colr",[MQ(kk.muxer.isQuickTime?"nclc":"nclx"),mQ(null!=mk?.primaries?km[mk.primaries]:2),mQ(null!=mk?.transfer?mm[mk.transfer]:2),mQ(null!=mk?.matrix?Gm[mk.matrix]:2),kk.muxer.isQuickTime?[]:kQ((mk?.fullRange?1:0)<<7)])},tQ=kk=>{if(!kk.info.decoderConfig)return null;const mk=kk.info.decoderConfig,Gk=mk.codec.split("."),Qk=Number(Gk[1]),hk=Number(Gk[2]),ck=(Number(Gk[3])<<4)+((Gk[4]?Number(Gk[4]):1)<<1)+(Gk[8]?Number(Gk[8]):Number(mk.colorSpace?.fullRange??0)),xk=Gk[5]?Number(Gk[5]):mk.colorSpace?.primaries?km[mk.colorSpace.primaries]:1,Hk=Gk[6]?Number(Gk[6]):mk.colorSpace?.transfer?mm[mk.colorSpace.transfer]:1,Jk=Gk[7]?Number(Gk[7]):mk.colorSpace?.matrix?Gm[mk.colorSpace.matrix]:1;return XQ("vpcC",1,0,[kQ(Qk),kQ(hk),kQ(ck),kQ(xk),kQ(Hk),kQ(Jk),mQ(0)])},BQ=(kk,mk)=>{let Gk,Qk=0,hk=16;const ck=qG.includes(mk.track.source._codec);if(ck){const kk=mk.track.source._codec,{sampleSize:Gk}=vG(kk);hk=8*Gk,hk>16&&(Qk=1)}if(mk.muxer.isQuickTime&&(Qk=1),0===Qk)Gk=[Array(6).fill(0),mQ(1),mQ(Qk),mQ(0),hQ(0),mQ(mk.info.numberOfChannels),mQ(hk),mQ(0),mQ(0),mQ(mk.info.sampleRate<65536?mk.info.sampleRate:0),mQ(0)];else{const kk=ck?0:-2;Gk=[Array(6).fill(0),mQ(1),mQ(Qk),mQ(0),hQ(0),mQ(mk.info.numberOfChannels),mQ(Math.min(hk,16)),GQ(kk),mQ(0),mQ(mk.info.sampleRate<65536?mk.info.sampleRate:0),mQ(0),ck?[hQ(1),hQ(hk/8),hQ(mk.info.numberOfChannels*hk/8)]:[hQ(0),hQ(0),hQ(0)],hQ(2)]}return eQ(kk,Gk,[ah(mk.track.source._codec,mk.muxer.isQuickTime)?.(mk)??null,OQ(mk)])},NQ=kk=>{let mk;switch(kk.track.source._codec){case"aac":mk=64;break;case"mp3":mk=107;break;case"vorbis":mk=221;break;default:throw new Error(`Unhandled audio codec: ${kk.track.source._codec}`)}let Gk=[...kQ(mk),...kQ(21),...QQ(0),...hQ(kk.maxBitrate),...hQ(kk.avgBitrate)];if(kk.info.decoderConfig.description){const mk=Fk(kk.info.decoderConfig.description);Gk=[...Gk,...kQ(5),...jQ(mk.byteLength),...mk]}return Gk=[...mQ(1),...kQ(0),...kQ(4),...jQ(Gk.length),...Gk,...kQ(6),...kQ(1),...kQ(2)],Gk=[...kQ(3),...jQ(Gk.length),...Gk],XQ("esds",0,0,Gk)},WQ=kk=>eQ("wave",void 0,[VQ(kk),zQ(kk),eQ("\\0\\0\\0\\0")]),VQ=kk=>eQ("frma",[MQ(Dh(kk.track.source._codec,kk.info.decoderConfig.codec,kk.muxer.isQuickTime))]),zQ=kk=>{const{littleEndian:mk}=vG(kk.track.source._codec);return eQ("enda",[mQ(+mk)])},AQ=kk=>{let mk=kk.info.numberOfChannels,Gk=3840,Qk=kk.info.sampleRate,hk=0,ck=0,xk=new Uint8Array(0);const Hk=kk.info.decoderConfig?.description;if(Hk){Kk(Hk.byteLength>=18);const kk=Fk(Hk),Jk=hG(kk);mk=Jk.outputChannelCount,Gk=Jk.preSkip,Qk=Jk.inputSampleRate,hk=Jk.outputGain,ck=Jk.channelMappingFamily,Jk.channelMappingTable&&(xk=Jk.channelMappingTable)}return eQ("dOps",[kQ(0),kQ(mk),mQ(Gk),hQ(Qk),GQ(hk),kQ(ck),...xk])},yQ=kk=>{const mk=kk.info.decoderConfig?.description;Kk(mk);const Gk=Fk(mk);return XQ("dfLa",0,0,[...Gk.subarray(4)])},FQ=kk=>{const{littleEndian:mk,sampleSize:Gk}=vG(kk.track.source._codec);return XQ("pcmC",0,0,[kQ(+mk),kQ(8*Gk)])},fQ=kk=>{Kk(kk.info.primingPacket);const mk=(kk=>{if(kk.length<7)return null;if(11!==kk[0]||119!==kk[1])return null;const mk=new Rm(kk);mk.skipBits(16),mk.skipBits(16);const Gk=mk.readBits(2);if(3===Gk)return null;const Qk=mk.readBits(6),hk=mk.readBits(5);if(hk>8)return null;const ck=mk.readBits(3),xk=mk.readBits(3);return 0!==(1&xk)&&1!==xk&&mk.skipBits(2),0!==(4&xk)&&mk.skipBits(2),2===xk&&mk.skipBits(2),{fscod:Gk,bsid:hk,bsmod:ck,acmod:xk,lfeon:mk.readBits(1),bitRateCode:Math.floor(Qk/2)}})(kk.info.primingPacket.data);if(!mk)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Gk=new Uint8Array(3),Qk=new Rm(Gk);return Qk.writeBits(2,mk.fscod),Qk.writeBits(5,mk.bsid),Qk.writeBits(3,mk.bsmod),Qk.writeBits(3,mk.acmod),Qk.writeBits(1,mk.lfeon),Qk.writeBits(5,mk.bitRateCode),Qk.writeBits(5,0),eQ("dac3",[...Gk])},rQ=kk=>{Kk(kk.info.primingPacket);const mk=(kk=>{if(kk.length<6)return null;if(11!==kk[0]||119!==kk[1])return null;const mk=new Rm(kk);mk.skipBits(16);const Gk=mk.readBits(2);if(mk.skipBits(3),0!==Gk&&2!==Gk)return null;const Qk=mk.readBits(11),hk=mk.readBits(2);let ck,xk=0;3===hk?(xk=mk.readBits(2),ck=3):ck=mk.readBits(2);const Hk=mk.readBits(3),Jk=mk.readBits(1),dk=mk.readBits(5);if(dk<11||dk>16)return null;const Zk=xG[ck];let jk;return jk=hk<3?am[hk]/1e3:wm[xk]/1e3,{dataRate:Math.round((Qk+1)*jk/(16*Zk)),substreams:[{fscod:hk,fscod2:xk,bsid:dk,bsmod:0,acmod:Hk,lfeon:Jk,numDepSub:0,chanLoc:0}]}})(kk.info.primingPacket.data);if(!mk)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Gk=16;for(const xk of mk.substreams)Gk+=23,xk.numDepSub>0?Gk+=9:Gk+=1;const Qk=Math.ceil(Gk/8),hk=new Uint8Array(Qk),ck=new Rm(hk);ck.writeBits(13,mk.dataRate),ck.writeBits(3,mk.substreams.length-1);for(const xk of mk.substreams)ck.writeBits(2,xk.fscod),ck.writeBits(5,xk.bsid),ck.writeBits(1,0),ck.writeBits(1,0),ck.writeBits(3,xk.bsmod),ck.writeBits(3,xk.acmod),ck.writeBits(1,xk.lfeon),ck.writeBits(3,0),ck.writeBits(4,xk.numDepSub),xk.numDepSub>0?ck.writeBits(9,xk.chanLoc):ck.writeBits(1,0);return eQ("dec3",[...hk])},sQ=kk=>{Kk(kk.info.primingPacket);const mk=XG(kk.info.primingPacket.data);if(!mk)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return eQ("ddts",[...lG(mk)])},kh=(kk,mk)=>eQ(kk,[Array(6).fill(0),mQ(1)],[Eh[mk.track.source._codec](mk),OQ(mk)]),mh=kk=>XQ("stts",0,0,[hQ(kk.timeToSampleTable.length),kk.timeToSampleTable.map((kk=>[hQ(kk.sampleCount),hQ(kk.sampleDelta)]))]),Gh=kk=>{if(kk.samples.every((kk=>"key"===kk.type)))return null;const mk=[...kk.samples.entries()].filter((kk=>{let[,mk]=kk;return"key"===mk.type}));return XQ("stss",0,0,[hQ(mk.length),mk.map((kk=>{let[mk]=kk;return hQ(mk+1)}))])},Qh=kk=>XQ("stsc",0,0,[hQ(kk.compactlyCodedChunkTable.length),kk.compactlyCodedChunkTable.map((kk=>[hQ(kk.firstChunk),hQ(kk.samplesPerChunk),hQ(1)]))]),hh=kk=>{if("audio"===kk.type&&kk.info.requiresPcmTransformation){const{sampleSize:mk}=vG(kk.track.source._codec);return XQ("stsz",0,0,[hQ(mk*kk.info.numberOfChannels),hQ(kk.samples.reduce(((mk,Gk)=>mk+Fh(Gk.duration,kk.timescale)),0))])}return XQ("stsz",0,0,[hQ(0),hQ(kk.samples.length),kk.samples.map((kk=>hQ(kk.size)))])},ch=kk=>kk.finalizedChunks.length>0&&Vk(kk.finalizedChunks).offset>=2**32?XQ("co64",0,0,[hQ(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>xQ(kk.offset)))]):XQ("stco",0,0,[hQ(kk.finalizedChunks.length),kk.finalizedChunks.map((kk=>hQ(kk.offset)))]),xh=kk=>XQ("ctts",1,0,[hQ(kk.compositionTimeOffsetTable.length),kk.compositionTimeOffsetTable.map((kk=>[hQ(kk.sampleCount),cQ(kk.sampleCompositionTimeOffset)]))]),Hh=kk=>{let mk=1/0,Gk=-1/0,Qk=1/0,hk=-1/0;Kk(kk.compositionTimeOffsetTable.length>0),Kk(kk.samples.length>0);for(let xk=0;xk<kk.compositionTimeOffsetTable.length;xk++){const Qk=kk.compositionTimeOffsetTable[xk];mk=Math.min(mk,Qk.sampleCompositionTimeOffset),Gk=Math.max(Gk,Qk.sampleCompositionTimeOffset)}for(let xk=0;xk<kk.samples.length;xk++){const mk=kk.samples[xk];Qk=Math.min(Qk,Fh(mk.timestamp,kk.timescale)),hk=Math.max(hk,Fh(mk.timestamp+mk.duration,kk.timescale))}const ck=Math.max(-mk,0);return hk>=2**31?null:XQ("cslg",0,0,[cQ(ck),cQ(mk),cQ(Gk),cQ(Qk),cQ(hk)])},Jh=kk=>eQ("mvex",void 0,kk.map(dh)),dh=kk=>XQ("trex",0,0,[hQ(kk.track.id),hQ(1),hQ(0),hQ(0),hQ(0)]),Zh=(kk,mk)=>eQ("moof",void 0,[jh(kk),...mk.map(nh)]),jh=kk=>XQ("mfhd",0,0,[hQ(kk)]),Mh=kk=>{let mk=0,Gk=0;const Qk="delta"===kk.type;return Gk|=+Qk,mk|=Qk?1:2,mk<<24|Gk<<16},nh=kk=>eQ("traf",void 0,[eh(kk),Xh(kk),Uh(kk)]),eh=kk=>{Kk(kk.currentChunk);let mk=0;mk|=8,mk|=16,mk|=32,mk|=131072;const Gk=kk.currentChunk.samples[1]??kk.currentChunk.samples[0],Qk={duration:Gk.timescaleUnitsToNextSample,size:Gk.size,flags:Mh(Gk)};return XQ("tfhd",0,131128,[hQ(kk.track.id),hQ(Qk.duration),hQ(Qk.size),hQ(Qk.flags)])},Xh=kk=>(Kk(kk.currentChunk),XQ("tfdt",1,0,[xQ(Fh(kk.currentChunk.startTimestamp,kk.timescale))])),Uh=kk=>{Kk(kk.currentChunk);const mk=kk.currentChunk.samples.map((kk=>kk.timescaleUnitsToNextSample)),Gk=kk.currentChunk.samples.map((kk=>kk.size)),Qk=kk.currentChunk.samples.map(Mh),hk=kk.currentChunk.samples.map((mk=>Fh(mk.timestamp-mk.decodeTimestamp,kk.timescale))),ck=new Set(mk),xk=new Set(Gk),Hk=new Set(Qk),Jk=new Set(hk),dk=2===Hk.size&&Qk[0]!==Qk[1],Zk=ck.size>1,jk=xk.size>1,Mk=!dk&&Hk.size>1,nk=Jk.size>1||[...Jk].some((kk=>0!==kk));let ek=0;return ek|=1,ek|=4*+dk,ek|=256*+Zk,ek|=512*+jk,ek|=1024*+Mk,ek|=2048*+nk,XQ("trun",1,ek,[hQ(kk.currentChunk.samples.length),hQ(kk.currentChunk.offset-kk.currentChunk.moofOffset||0),dk?hQ(Qk[0]):[],kk.currentChunk.samples.map(((kk,ck)=>[Zk?hQ(mk[ck]):[],jk?hQ(Gk[ck]):[],Mk?hQ(Qk[ck]):[],nk?cQ(hk[ck]):[]]))])},gh=kk=>XQ("tfra",1,0,[hQ(kk.track.id),hQ(63),hQ(kk.finalizedChunks.length),kk.finalizedChunks.map((mk=>[xQ(Fh(mk.samples[0].timestamp,kk.timescale)),xQ(mk.moofOffset),hQ(mk.trafIndex+1),hQ(1),hQ(1)]))]),lh=()=>XQ("mfro",0,0,[hQ(0)]),ph=()=>eQ("vtte"),qh=(kk,mk,Gk,Qk,hk)=>eQ("vttc",void 0,[null!==hk?eQ("vsid",[cQ(hk)]):null,null!==Gk?eQ("iden",[...sk.encode(Gk)]):null,null!==mk?eQ("ctim",[...sk.encode(FG(mk))]):null,null!==Qk?eQ("sttg",[...sk.encode(Qk)]):null,eQ("payl",[...sk.encode(kk)])]),Ch=kk=>eQ("vtta",[...sk.encode(kk)]),oh=kk=>{const mk=[],Gk=kk.format._options.metadataFormat??"auto",Qk=kk.output._metadataTags;if("mdir"===Gk||"auto"===Gk&&!kk.isQuickTime){const kk=Ih(Qk);kk&&mk.push(kk)}else if("mdta"===Gk){const kk=Th(Qk);kk&&mk.push(kk)}else("udta"===Gk||"auto"===Gk&&kk.isQuickTime)&&Rh(mk,kk.output._metadataTags);return 0===mk.length?null:eQ("udta",void 0,mk)},Rh=(kk,mk)=>{for(const{key:Gk,value:Qk}of Xm(mk))switch(Gk){case"title":kk.push(Ph("\\xa9nam",Qk));break;case"description":kk.push(Ph("\\xa9des",Qk));break;case"artist":kk.push(Ph("\\xa9ART",Qk));break;case"album":kk.push(Ph("\\xa9alb",Qk));break;case"albumArtist":kk.push(Ph("albr",Qk));break;case"genre":kk.push(Ph("\\xa9gen",Qk));break;case"date":kk.push(Ph("\\xa9day",Qk.toISOString().slice(0,10)));break;case"comment":kk.push(Ph("\\xa9cmt",Qk));break;case"lyrics":kk.push(Ph("\\xa9lyr",Qk));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Hm(Gk)}if(mk.raw)for(const Gk in mk.raw){const Qk=mk.raw[Gk];null==Qk||4!==Gk.length||kk.some((kk=>kk.type===Gk))||("string"===typeof Qk?kk.push(Ph(Gk,Qk)):Qk instanceof Uint8Array&&kk.push(eQ(Gk,Array.from(Qk))))}},Ph=(kk,mk)=>{const Gk=sk.encode(mk);return eQ(kk,[mQ(Gk.length),mQ(Yh("und")),Array.from(Gk)])},Lh={"image/jpeg":13,"image/png":14,"image/bmp":27},ih=(kk,mk)=>{const Gk=[];for(const{key:Qk,value:hk}of Xm(kk))switch(Qk){case"title":Gk.push({key:mk?"title":"\\xa9nam",value:vh(hk)});break;case"description":Gk.push({key:mk?"description":"\\xa9des",value:vh(hk)});break;case"artist":Gk.push({key:mk?"artist":"\\xa9ART",value:vh(hk)});break;case"album":Gk.push({key:mk?"album":"\\xa9alb",value:vh(hk)});break;case"albumArtist":Gk.push({key:mk?"album_artist":"aART",value:vh(hk)});break;case"comment":Gk.push({key:mk?"comment":"\\xa9cmt",value:vh(hk)});break;case"genre":Gk.push({key:mk?"genre":"\\xa9gen",value:vh(hk)});break;case"beatsPerMinute":mk||Gk.push({key:"tmpo",value:eQ("data",[hQ(21),hQ(0),mQ(hk)])});break;case"lyrics":Gk.push({key:mk?"lyrics":"\\xa9lyr",value:vh(hk)});break;case"date":Gk.push({key:mk?"date":"\\xa9day",value:vh(hk.toISOString().slice(0,10))});break;case"images":for(const kk of hk)"coverFront"===kk.kind&&Gk.push({key:"covr",value:eQ("data",[hQ(Lh[kk.mimeType]??0),hQ(0),Array.from(kk.data)])});break;case"trackNumber":if(mk){const mk=void 0!==kk.tracksTotal?`${hk}/${kk.tracksTotal}`:hk.toString();Gk.push({key:"track",value:vh(mk)})}else Gk.push({key:"trkn",value:eQ("data",[hQ(0),hQ(0),mQ(0),mQ(hk),mQ(kk.tracksTotal??0),mQ(0)])});break;case"discNumber":mk||Gk.push({key:"disc",value:eQ("data",[hQ(0),hQ(0),mQ(0),mQ(hk),mQ(kk.discsTotal??0),mQ(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Hm(Qk)}if(kk.raw)for(const Qk in kk.raw){const hk=kk.raw[Qk];null==hk||!mk&&4!==Qk.length||Gk.some((kk=>kk.key===Qk))||("string"===typeof hk?Gk.push({key:Qk,value:vh(hk)}):hk instanceof Uint8Array?Gk.push({key:Qk,value:eQ("data",[hQ(0),hQ(0),Array.from(hk)])}):hk instanceof Cm&&Gk.push({key:Qk,value:eQ("data",[hQ(Lh[hk.mimeType]??0),hQ(0),Array.from(hk.data)])}))}return Gk},Ih=kk=>{const mk=ih(kk,!1);return 0===mk.length?null:XQ("meta",0,0,void 0,[TQ(!1,"mdir","","appl"),eQ("ilst",void 0,mk.map((kk=>eQ(kk.key,void 0,[kk.value]))))])},Th=kk=>{const mk=ih(kk,!0);return 0===mk.length?null:eQ("meta",void 0,[TQ(!1,"mdta",""),XQ("keys",0,0,[hQ(mk.length)],mk.map((kk=>eQ("mdta",[...sk.encode(kk.key)])))),eQ("ilst",void 0,mk.map(((kk,mk)=>{const Gk=String.fromCharCode(...hQ(mk+1));return eQ(Gk,void 0,[kk.value])})))])},vh=kk=>eQ("data",[hQ(1),hQ(0),...sk.encode(kk)]),Sh=(kk,mk)=>{switch(kk){case"avc":return mk.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return mk}},uh={avc:kk=>kk.info.decoderConfig&&eQ("avcC",[...Fk(kk.info.decoderConfig.description)]),hevc:kk=>kk.info.decoderConfig&&eQ("hvcC",[...Fk(kk.info.decoderConfig.description)]),vp8:tQ,vp9:tQ,av1:kk=>eQ("av1C",IG(kk.info.decoderConfig.codec)),prores:null},Dh=(kk,mk,Gk)=>{switch(kk){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return mk}if(Gk)switch(kk){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},ah=(kk,mk)=>{switch(kk){case"aac":case"mp3":case"vorbis":return NQ;case"opus":return AQ;case"flac":return yQ;case"ac3":return fQ;case"eac3":return rQ;case"dts":return sQ}if(mk)switch(kk){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return WQ}else switch(kk){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return FQ}return null},wh={webvtt:"wvtt"},Eh={webvtt:kk=>eQ("vttC",[...sk.encode(kk.info.config.description)])},Yh=kk=>{Kk(3===kk.length);let mk=0;for(let Gk=0;Gk<3;Gk++)mk<<=5,mk+=kk.charCodeAt(Gk)-96;return mk};class Oh{constructor(kk,mk){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,kk._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=kk,kk._setMonotonicity(mk),kk._writerAcquired=!0}start(){Kk(!this.started),this.target._start(),this.started=!0}write(kk){Kk(this.started&&!this.finalized),this.maybeTrackWrites(kk),this.target._write(kk,this.pos),this.pos+=kk.byteLength}seek(kk){this.pos=kk}getPos(){return this.pos}async flush(){return Kk(this.started&&!this.finalized),this.target._flush()}async finalize(){Kk(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(kk){if(!this.trackedWrites)return;let mk=this.getPos();if(mk<this.trackedStart){if(mk+kk.byteLength<=this.trackedStart)return;kk=kk.subarray(this.trackedStart-mk),mk=0}const Gk=mk+kk.byteLength-this.trackedStart;let Qk=this.trackedWrites.byteLength;for(;Qk<Gk;)Qk*=2;if(Qk!==this.trackedWrites.byteLength){const kk=new Uint8Array(Qk);kk.set(this.trackedWrites,0),this.trackedWrites=kk}this.trackedWrites.set(kk,mk-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,mk+kk.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const kk={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,kk}}Gk(8);class Kh extends pm{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(kk){!1!==this._monotonicity&&(this._monotonicity=kk)}_dispatchWrite(kk,mk){this.onwrite?.(kk,mk),this._emit("write",{start:kk,end:mk})}slice(kk){if(!Number.isInteger(kk)||kk<0)throw new TypeError("offset must be a non-negative integer.");return new Wh(this,kk)}}const bh=65536,th=2**32;class Bh extends Kh{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!kk||"object"!==typeof kk)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=kk,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(bh,{maxByteLength:th})}catch{this._buffer=new ArrayBuffer(bh),this._supportsResize=!1}else this._buffer=new ArrayBuffer(bh);this._bytes=new Uint8Array(this._buffer)}_ensureSize(kk){let mk=this._buffer.byteLength;for(;mk<kk;)mk*=2;if(mk!==this._buffer.byteLength){if(mk>th)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(mk);else{const kk=new ArrayBuffer(mk),Gk=new Uint8Array(kk);Gk.set(this._bytes,0),this._buffer=kk,this._bytes=Gk}}}_start(){}_write(kk,mk){this._ensureSize(mk+kk.byteLength),this._bytes.set(kk,mk),this._maxPos=Math.max(this._maxPos,mk+kk.byteLength),this._dispatchWrite(mk,mk+kk.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(kk,mk){return this._bytes.slice(kk,mk)}}class Nh extends Kh{_start(){}_write(kk,mk){this._dispatchWrite(mk,mk+kk.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Wh extends Kh{constructor(kk,mk){super(),this._baseTarget=kk,this._offset=mk}_start(){}_write(kk,mk){this._baseTarget._write(kk,this._offset+mk),this._dispatchWrite(mk,mk+kk.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(kk){super._setMonotonicity(kk),this._baseTarget._setMonotonicity(kk)}}class Vh{constructor(kk,mk){if(this.rootPath=kk,this.getTarget=mk,"string"!==typeof kk)throw new TypeError("rootPath must be a string.");if("function"!==typeof mk)throw new TypeError("getTarget must be a function.")}}const zh=kk=>{const mk=kk.filePos,Gk=WG(kk,9),Qk=new Rm(Gk);if(4095!==Qk.readBits(12))return null;Qk.skipBits(1);if(0!==Qk.readBits(2))return null;const hk=Qk.readBits(1),ck=Qk.readBits(2)+1,xk=Qk.readBits(4);if(15===xk)return null;Qk.skipBits(1);const Hk=Qk.readBits(3);if(0===Hk)throw new Error("ADTS frames with channel configuration 0 are not supported.");Qk.skipBits(1),Qk.skipBits(1),Qk.skipBits(1),Qk.skipBits(1);const Jk=Qk.readBits(13);Qk.skipBits(11);const dk=Qk.readBits(2)+1;if(1!==dk)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Zk=null;return 1===hk?kk.filePos-=2:Zk=Qk.readBits(16),{objectType:ck,samplingFrequencyIndex:xk,channelConfiguration:Hk,frameLength:Jk,numberOfAacFrames:dk,crcCheck:Zk,startPos:mk}},Ah=57600,yh=kk=>{const mk={},Gk=kk.track;return void 0!==Gk.metadata.name&&(mk.name=Gk.metadata.name),mk},Fh=function(kk,mk){const Gk=kk*mk;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Gk):Gk},fh=kk=>{if(0===kk.samples.length)return 0;let mk=1/0,Gk=-1/0;for(let Qk=0;Qk<kk.samples.length;Qk++){const hk=kk.samples[Qk];hk.timestamp<mk&&(mk=hk.timestamp),hk.timestamp+hk.duration>Gk&&(Gk=hk.timestamp+hk.duration)}return mk===1/0?0:Gk-mk};class rh extends AG{constructor(kk,mk){super(kk),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new Bh,this.auxWriter=new Oh(this.auxTarget,!1),this.auxBoxWriter=new fG(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=xm(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=mk,this.formatOptions={...mk._options},this.isQuickTime=mk instanceof Cc,this.isCmaf=mk instanceof qc,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(mk instanceof qc?1/0:1),this.auxWriter.start()}async start(){const kk=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((kk=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:kk instanceof Bh)),this.boxWriter=new fG(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof Bh&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const kk=await this.output._getInitTarget(),mk=new Oh(kk,!0);mk.start(),this.initWriter=mk,this.initBoxWriter=new fG(mk)}const mk=this.output.tracks.some((kk=>kk.isVideoTrack()&&"avc"===kk.source._codec));{const kk=this.initBoxWriter??this.boxWriter;if(Kk(kk),this.formatOptions.onFtyp&&kk.writer.startTrackingWrites(),kk.writeBox((kk=>{const mk=512;return kk.isQuickTime?eQ("ftyp",[MQ("qt  "),hQ(mk),MQ("qt  ")]):kk.fragmented?kk.cmaf?eQ("ftyp",[MQ("iso5"),hQ(mk),MQ("iso5"),MQ("iso6"),MQ("mp41"),MQ("cmfc"),MQ("dash")]):eQ("ftyp",[MQ("iso5"),hQ(mk),MQ("iso5"),MQ("iso6"),MQ("mp41")]):eQ("ftyp",[MQ("isom"),hQ(mk),MQ("isom"),kk.holdsAvc?MQ("avc1"):[],MQ("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:mk,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:mk,start:Gk}=kk.writer.stopTrackingWrites();this.formatOptions.onFtyp(mk,Gk)}this.ftypSize=kk.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Gk of this.output.tracks)if(void 0===Gk.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Kk(this.writer),Kk(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=lQ(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Gk of this.output.tracks)Gk.isVideoTrack()&&Gk.metadata.decoderConfig?this.getVideoTrackData(Gk,Gk.metadata.primingPacket??null,{decoderConfig:Gk.metadata.decoderConfig}):Gk.isAudioTrack()&&Gk.metadata.decoderConfig&&this.getAudioTrackData(Gk,Gk.metadata.primingPacket??null,{decoderConfig:Gk.metadata.decoderConfig});kk()}allTracksAreKnown(){for(const kk of this.output.tracks)if(!kk.source._closed&&!this.trackDatas.some((mk=>mk.track===kk)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const kk=this.trackDatas.map((kk=>{if("video"===kk.type)return kk.info.decoderConfig.codec;if("audio"===kk.type)return kk.info.decoderConfig.codec;return{webvtt:"wvtt"}[kk.track.source._codec]}));return(kk=>{let mk=(kk.hasVideo?"video/":kk.hasAudio?"audio/":"application/")+(kk.isQuickTime?"quicktime":"mp4");kk.codecStrings.length>0&&(mk+=`; codecs="${[...new Set(kk.codecStrings)].join(", ")}"`);return mk})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((kk=>"video"===kk.type)),hasAudio:this.trackDatas.some((kk=>"audio"===kk.type)),codecStrings:kk})}getVideoTrackData(kk,mk,Gk){const Qk=this.trackDatas.find((mk=>mk.track===kk));if(Qk)return Qk;YG(Gk,kk.source._codec),Kk(Gk),Kk(Gk.decoderConfig);const hk={...Gk.decoderConfig};Kk(void 0!==hk.codedWidth),Kk(void 0!==hk.codedHeight);let ck=!1;if("avc"!==kk.source._codec||hk.description){if("hevc"===kk.source._codec&&!hk.description){if(!mk)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const kk=ym(mk.data);if(!kk)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");hk.description=(kk=>{const mk=[];mk.push(kk.configurationVersion),mk.push((3&kk.generalProfileSpace)<<6|(1&kk.generalTierFlag)<<5|31&kk.generalProfileIdc),mk.push(kk.generalProfileCompatibilityFlags>>>24&255),mk.push(kk.generalProfileCompatibilityFlags>>>16&255),mk.push(kk.generalProfileCompatibilityFlags>>>8&255),mk.push(255&kk.generalProfileCompatibilityFlags),mk.push(...kk.generalConstraintIndicatorFlags),mk.push(255&kk.generalLevelIdc),mk.push(240|kk.minSpatialSegmentationIdc>>8&15),mk.push(255&kk.minSpatialSegmentationIdc),mk.push(252|3&kk.parallelismType),mk.push(252|3&kk.chromaFormatIdc),mk.push(248|7&kk.bitDepthLumaMinus8),mk.push(248|7&kk.bitDepthChromaMinus8),mk.push(kk.avgFrameRate>>8&255),mk.push(255&kk.avgFrameRate),mk.push((3&kk.constantFrameRate)<<6|(7&kk.numTemporalLayers)<<3|(1&kk.temporalIdNested)<<2|3&kk.lengthSizeMinusOne),mk.push(255&kk.arrays.length);for(const Gk of kk.arrays){mk.push((1&Gk.arrayCompleteness)<<7|63&Gk.nalUnitType),mk.push(Gk.nalUnits.length>>8&255),mk.push(255&Gk.nalUnits.length);for(const kk of Gk.nalUnits){mk.push(kk.length>>8&255),mk.push(255&kk.length);for(let Gk=0;Gk<kk.length;Gk++)mk.push(kk[Gk])}}return new Uint8Array(mk)})(kk),ck=!0}}else{if(!mk)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const kk=Nm(mk.data);if(!kk)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");hk.description=(kk=>{const mk=[];mk.push(kk.configurationVersion),mk.push(kk.avcProfileIndication),mk.push(kk.profileCompatibility),mk.push(kk.avcLevelIndication),mk.push(252|3&kk.lengthSizeMinusOne),mk.push(224|31&kk.sequenceParameterSets.length);for(const Gk of kk.sequenceParameterSets){const kk=Gk.byteLength;mk.push(kk>>8),mk.push(255&kk);for(let Qk=0;Qk<kk;Qk++)mk.push(Gk[Qk])}mk.push(kk.pictureParameterSets.length);for(const Gk of kk.pictureParameterSets){const kk=Gk.byteLength;mk.push(kk>>8),mk.push(255&kk);for(let Qk=0;Qk<kk;Qk++)mk.push(Gk[Qk])}if((100===kk.avcProfileIndication||110===kk.avcProfileIndication||122===kk.avcProfileIndication||144===kk.avcProfileIndication)&&null!==kk.chromaFormat){Kk(null!==kk.bitDepthLumaMinus8),Kk(null!==kk.bitDepthChromaMinus8),Kk(null!==kk.sequenceParameterSetExt),mk.push(252|3&kk.chromaFormat),mk.push(248|7&kk.bitDepthLumaMinus8),mk.push(248|7&kk.bitDepthChromaMinus8),mk.push(kk.sequenceParameterSetExt.length);for(const Gk of kk.sequenceParameterSetExt){const kk=Gk.byteLength;mk.push(kk>>8),mk.push(255&kk);for(let Qk=0;Qk<kk;Qk++)mk.push(Gk[Qk])}}return new Uint8Array(mk)})(kk),ck=!0}const xk=((kk,mk)=>{const Gk=kk<0?-1:1;let Qk=0,hk=1,ck=1,xk=0,Hk=kk=Math.abs(kk);for(;;){const kk=Math.floor(Hk),Jk=kk*ck+Qk,dk=kk*xk+hk;if(dk>mk)return{num:Gk*ck,den:xk};if(Qk=ck,hk=xk,ck=Jk,xk=dk,Hk=1/(Hk-kk),!isFinite(Hk))break}return{num:Gk*ck,den:xk}})(1/(kk.metadata.frameRate??Ah),1e6).den,Hk=hk.displayAspectWidth,Jk=hk.displayAspectHeight,dk=void 0===Hk||void 0===Jk?{num:1,den:1}:gm({num:Hk*hk.codedHeight,den:Jk*hk.codedWidth}),Zk="ap4h"===hk.codec||"ap4x"===hk.codec,jk={muxer:this,track:kk,type:"video",info:{width:hk.codedWidth,height:hk.codedHeight,pixelAspectRatio:dk,decoderConfig:hk,requiresAnnexBTransformation:ck,hasAlphaChannel:Zk},timescale:xk,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(jk),this.trackDatas.sort(((kk,mk)=>kk.track.id-mk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),jk}getAudioTrackData(kk,mk,Gk){const Qk=this.trackDatas.find((mk=>mk.track===kk));if(Qk)return Qk;KG(Gk,kk.source._codec),Kk(Gk),Kk(Gk.decoderConfig);const hk={...Gk.decoderConfig};let ck=!1;if("aac"===kk.source._codec&&!hk.description){if(!mk)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const kk=zh(BG.tempFromBytes(mk.data));if(!kk)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Gk=Pm[kk.samplingFrequencyIndex],Qk=Lm[kk.channelConfiguration];if(void 0===Gk||void 0===Qk)throw new Error("Invalid ADTS frame header.");hk.description=im({objectType:kk.objectType,outputSampleRate:Gk,outputNumberOfChannels:Qk}),ck=!0}if(!mk){if("ac3"===kk.source._codec||"eac3"===kk.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===kk.source._codec)throw new Error("DTS requires a priming packet.")}const xk={muxer:this,track:kk,type:"audio",info:{numberOfChannels:Gk.decoderConfig.numberOfChannels,sampleRate:Gk.decoderConfig.sampleRate,decoderConfig:hk,requiresPcmTransformation:!this.isFragmented&&qG.includes(kk.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:ck,primingPacket:mk},timescale:hk.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0};return this.trackDatas.push(xk),this.trackDatas.sort(((kk,mk)=>kk.track.id-mk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xk}getSubtitleTrackData(kk,mk){const Gk=this.trackDatas.find((mk=>mk.track===kk));if(Gk)return Gk;bG(mk),Kk(mk),Kk(mk.config);const Qk={muxer:this,track:kk,type:"subtitle",info:{config:mk.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:kk.source._nominalBitrate??kk.metadata.averageBitrate??0,maxBitrate:kk.source._nominalBitrate??kk.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(Qk),this.trackDatas.sort(((kk,mk)=>kk.track.id-mk.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Qk}async addEncodedVideoPacket(kk,mk,Gk){const Qk=await this.mutex.acquire();try{const Qk=this.getVideoTrackData(kk,mk,Gk);let hk=mk.data;if(Qk.info.requiresAnnexBTransformation){const kk=[...Km(hk)].map((kk=>hk.subarray(kk.offset,kk.offset+kk.length)));if(0===kk.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");hk=Bm(kk,4)}this.validateTimestamp(Qk.track,mk.timestamp,"key"===mk.type);const ck=this.createSampleForTrack(Qk,hk,mk.timestamp,mk.duration,mk.type);await this.registerSample(Qk,ck)}finally{Qk()}}async addEncodedAudioPacket(kk,mk,Gk){const Qk=await this.mutex.acquire();try{const Qk=this.getAudioTrackData(kk,mk,Gk);let hk=mk.data;if(Qk.info.requiresAdtsStripping){const kk=zh(BG.tempFromBytes(hk));if(!kk)throw new Error("Expected ADTS frame, didn\'t get one.");const mk=null===kk.crcCheck?7:9;hk=hk.subarray(mk)}this.validateTimestamp(Qk.track,mk.timestamp,"key"===mk.type);let ck=mk.timestamp,xk=mk.duration;if(Qk.info.requiresPcmTransformation){const kk=vG(Qk.info.decoderConfig.codec).sampleSize*Qk.info.numberOfChannels;if(xk=hk.byteLength/kk/Qk.info.sampleRate,null!==Qk.info.expectedNextPcmPacketTimestamp){const kk=ck-Qk.info.expectedNextPcmPacketTimestamp;if(kk<.01)ck=Qk.info.expectedNextPcmPacketTimestamp;else{const mk=await this.padWithSilence(Qk,Qk.info.expectedNextPcmPacketTimestamp,kk);ck=Qk.info.expectedNextPcmPacketTimestamp+mk}}Qk.info.expectedNextPcmPacketTimestamp=ck+xk}const Hk=this.createSampleForTrack(Qk,hk,ck,xk,mk.type);await this.registerSample(Qk,Hk)}finally{Qk()}}async padWithSilence(kk,mk,Gk){const Qk=Fh(Gk,kk.timescale);if(Gk=Qk/kk.timescale,Qk>0){const{sampleSize:hk,silentValue:ck}=vG(kk.info.decoderConfig.codec),xk=Qk*kk.info.numberOfChannels,Hk=new Uint8Array(hk*xk).fill(ck),Jk=this.createSampleForTrack(kk,new Uint8Array(Hk.buffer),mk,Gk,"key");await this.registerSample(kk,Jk)}return Gk}async addSubtitleCue(kk,mk,Gk){const Qk=await this.mutex.acquire();try{const Qk=this.getSubtitleTrackData(kk,Gk);this.validateTimestamp(Qk.track,mk.timestamp,!0),"webvtt"===kk.source._codec&&(Qk.cueQueue.push(mk),await this.processWebVTTCues(Qk,mk.timestamp))}finally{Qk()}}async processWebVTTCues(kk,mk){for(;kk.cueQueue.length>0;){kk.lastCueEndTimestamp??=Math.min(0,kk.cueQueue[0].timestamp);const Gk=new Set([]);for(const Jk of kk.cueQueue)Kk(Jk.timestamp<=mk),Kk(kk.lastCueEndTimestamp<=Jk.timestamp+Jk.duration),Gk.add(Math.max(Jk.timestamp,kk.lastCueEndTimestamp)),Gk.add(Jk.timestamp+Jk.duration);const Qk=[...Gk].sort(((kk,mk)=>kk-mk)),hk=Qk[0],ck=Qk[1]??hk;if(mk<ck)break;if(kk.lastCueEndTimestamp<hk){this.auxWriter.seek(0);const mk=ph();this.auxBoxWriter.writeBox(mk);const Gk=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Qk=this.createSampleForTrack(kk,Gk,kk.lastCueEndTimestamp,hk-kk.lastCueEndTimestamp,"key");await this.registerSample(kk,Qk),kk.lastCueEndTimestamp=hk}this.auxWriter.seek(0);for(let mk=0;mk<kk.cueQueue.length;mk++){const Gk=kk.cueQueue[mk];if(Gk.timestamp>=ck)break;yG.lastIndex=0;const Qk=yG.test(Gk.text),xk=Gk.timestamp+Gk.duration;let Hk=kk.cueToSourceId.get(Gk);if(void 0===Hk&&ck<xk&&(Hk=kk.nextSourceId++,kk.cueToSourceId.set(Gk,Hk)),Gk.notes){const kk=Ch(Gk.notes);this.auxBoxWriter.writeBox(kk)}const Jk=qh(Gk.text,Qk?hk:null,Gk.identifier??null,Gk.settings??null,Hk??null);this.auxBoxWriter.writeBox(Jk),xk===ck&&kk.cueQueue.splice(mk--,1)}const xk=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Hk=this.createSampleForTrack(kk,xk,hk,ck-hk,"key");await this.registerSample(kk,Hk),kk.lastCueEndTimestamp=ck}}createSampleForTrack(kk,mk,Gk,Qk,hk){return{timestamp:Gk,decodeTimestamp:Gk,duration:Qk,data:mk,size:mk.byteLength,type:hk,timescaleUnitsToNextSample:Fh(Qk,kk.timescale)}}processTimestamps(kk,mk){if(0===kk.timestampProcessingQueue.length)return;if("audio"===kk.type&&kk.info.requiresPcmTransformation){Kk(!this.isFragmented),kk.startTimestampOffset??=kk.timestampProcessingQueue[0].timestamp;let mk=0;for(let Gk=0;Gk<kk.timestampProcessingQueue.length;Gk++){const Qk=kk.timestampProcessingQueue[Gk];mk+=Fh(Qk.duration,kk.timescale)}if(0===kk.timeToSampleTable.length)kk.timeToSampleTable.push({sampleCount:mk,sampleDelta:1});else{Vk(kk.timeToSampleTable).sampleCount+=mk}return void(kk.timestampProcessingQueue.length=0)}const Gk=kk.timestampProcessingQueue.map((kk=>kk.timestamp)).sort(((kk,mk)=>kk-mk));this.isFragmented?kk.startTimestampOffset??=Math.min(Gk[0],0):kk.startTimestampOffset??=Gk[0];for(let Qk=0;Qk<kk.timestampProcessingQueue.length;Qk++){const mk=kk.timestampProcessingQueue[Qk];mk.decodeTimestamp=Gk[Qk];const hk=Fh(mk.timestamp-mk.decodeTimestamp,kk.timescale),ck=Fh(mk.duration,kk.timescale);if(null!==kk.lastTimescaleUnits){Kk(kk.lastSample);const Gk=Fh(mk.decodeTimestamp,kk.timescale,!1),Qk=Math.round(Gk-kk.lastTimescaleUnits);if(Kk(Qk>=0),kk.lastTimescaleUnits+=Qk,kk.lastSample.timescaleUnitsToNextSample=Qk,!this.isFragmented){let mk=Vk(kk.timeToSampleTable);if(Kk(mk),1===mk.sampleCount){mk.sampleDelta=Qk;const Gk=kk.timeToSampleTable[kk.timeToSampleTable.length-2];Gk&&Gk.sampleDelta===Qk&&(Gk.sampleCount++,kk.timeToSampleTable.pop(),mk=Gk)}else mk.sampleDelta!==Qk&&(mk.sampleCount--,kk.timeToSampleTable.push(mk={sampleCount:1,sampleDelta:Qk}));mk.sampleDelta===ck?mk.sampleCount++:kk.timeToSampleTable.push({sampleCount:1,sampleDelta:ck});const Gk=Vk(kk.compositionTimeOffsetTable);Kk(Gk),Gk.sampleCompositionTimeOffset===hk?Gk.sampleCount++:kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:hk})}}else kk.lastTimescaleUnits=Fh(mk.decodeTimestamp,kk.timescale,!1),this.isFragmented||(kk.timeToSampleTable.push({sampleCount:1,sampleDelta:ck}),kk.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:hk}));kk.lastSample=mk}if(kk.timestampProcessingQueue.length=0,Kk(kk.lastSample),Kk(null!==kk.lastTimescaleUnits),void 0!==mk&&0===kk.lastSample.timescaleUnitsToNextSample){Kk("key"===mk.type);const Gk=Fh(mk.timestamp,kk.timescale,!1),Qk=Math.round(Gk-kk.lastTimescaleUnits);kk.lastSample.timescaleUnitsToNextSample=Qk}}async registerSample(kk,mk){"key"===mk.type&&this.processTimestamps(kk,mk),kk.timestampProcessingQueue.push(mk),this.isFragmented?(kk.sampleQueue.push(mk),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(kk,mk):await this.addSampleToTrack(kk,mk)}async addSampleToTrack(kk,mk){if(!this.isFragmented&&(kk.samples.push(mk),"reserve"===this.fastStart)){const mk=kk.track.metadata.maximumPacketCount;if(Kk(void 0!==mk),kk.samples.length>mk)throw new Error(`Track #${kk.track.id} has already reached the maximum packet count (${mk}). Either add less packets or increase the maximum packet count.`)}let Gk=!1;if(kk.currentChunk){kk.currentChunk.startTimestamp=Math.min(kk.currentChunk.startTimestamp,mk.timestamp);const Qk=mk.timestamp-kk.currentChunk.startTimestamp;if(this.isFragmented){const hk=this.trackDatas.every((Gk=>{if(kk===Gk)return"key"===mk.type;const Qk=Gk.sampleQueue[0];return Qk?"key"===Qk.type:Gk.closed}));Qk>=this.minimumFragmentDuration&&hk&&mk.timestamp>this.maxWrittenTimestamp&&(Gk=!0,await this.finalizeFragment())}else Gk=Qk>=.5}else Gk=!0;Gk&&(kk.currentChunk&&await this.finalizeCurrentChunk(kk),kk.currentChunk={startTimestamp:mk.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Kk(kk.currentChunk),kk.currentChunk.samples.push(mk),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,mk.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,mk.timestamp+mk.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,mk.timestamp))}async finalizeCurrentChunk(kk){if(Kk(!this.isFragmented),Kk(this.writer),!kk.currentChunk)return;kk.finalizedChunks.push(kk.currentChunk),this.finalizedChunks.push(kk.currentChunk);let mk=kk.currentChunk.samples.length;if("audio"===kk.type&&kk.info.requiresPcmTransformation&&(mk=kk.currentChunk.samples.reduce(((mk,Gk)=>mk+Fh(Gk.duration,kk.timescale)),0)),0!==kk.compactlyCodedChunkTable.length&&Vk(kk.compactlyCodedChunkTable).samplesPerChunk===mk||kk.compactlyCodedChunkTable.push({firstChunk:kk.finalizedChunks.length,samplesPerChunk:mk}),"in-memory"!==this.fastStart){kk.currentChunk.offset=this.writer.getPos();for(const mk of kk.currentChunk.samples)Kk(mk.data),this.writer.write(mk.data),mk.data=null;await this.writer.flush()}else kk.currentChunk.offset=0}async interleaveSamples(){let kk=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Kk(this.isFragmented),kk||this.allTracksAreKnown())kk:for(;;){let mk=null,Gk=1/0;for(const hk of this.trackDatas){if(!kk&&0===hk.sampleQueue.length&&!hk.closed)break kk;hk.sampleQueue.length>0&&hk.sampleQueue[0].timestamp<Gk&&(mk=hk,Gk=hk.sampleQueue[0].timestamp)}if(!mk)break;const Qk=mk.sampleQueue.shift();await this.addSampleToTrack(mk,Qk)}}async finalizeFragment(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Kk(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const kk=this.initBoxWriter??this.boxWriter;Kk(kk),this.formatOptions.onMoov&&kk.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const mk=pQ(this);if(kk.writeBox(mk),this.formatOptions.onMoov){const{data:mk,start:Gk}=kk.writer.stopTrackingWrites();this.formatOptions.onMoov(mk,Gk)}if(this.isCmaf){Kk(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new fG(this.writer);const kk=this.boxWriter.measureBox(UQ()),mk=this.boxWriter.measureBox(gQ(this,0));this.segmentHeaderSize=kk+mk,this.writer.seek(this.segmentHeaderSize)}}Kk(this.writer),Kk(this.boxWriter);const mk=this.trackDatas.filter((kk=>kk.currentChunk));if(0===mk.length)return void(kk&&await this.writer.flush());const Gk=this.nextFragmentNumber++,Qk=Zh(Gk,mk),hk=this.writer.getPos(),ck=hk+this.boxWriter.measureBox(Qk);let xk=ck+8,Hk=1/0;for(let Mk=0;Mk<mk.length;Mk++){const kk=mk[Mk];Kk(kk.currentChunk),Kk(null!==kk.startTimestampOffset),kk.currentChunk.offset=xk,kk.currentChunk.moofOffset=hk,kk.currentChunk.trafIndex=Mk,kk.currentChunk.startTimestamp-=kk.startTimestampOffset;for(const mk of kk.currentChunk.samples)xk+=mk.size,mk.timestamp-=kk.startTimestampOffset,mk.decodeTimestamp-=kk.startTimestampOffset;Hk=Math.min(Hk,kk.currentChunk.startTimestamp)}const Jk=xk-ck,dk=Jk>=2**32;if(dk)for(const Mk of mk)Mk.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Zk=Zh(Gk,mk);if(this.boxWriter.writeBox(Zk),this.formatOptions.onMoof){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(kk,mk,Hk)}Kk(this.writer.getPos()===ck),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const jk=lQ(dk);jk.size=Jk,this.boxWriter.writeBox(jk),this.writer.seek(ck+(dk?16:8));for(const Mk of mk)for(const kk of Mk.currentChunk.samples)this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,mk)}for(const Mk of mk)Mk.finalizedChunks.push(Mk.currentChunk),this.finalizedChunks.push(Mk.currentChunk),Mk.currentChunk=null;kk&&await this.writer.flush()}async registerSampleFastStartReserve(kk,mk){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(kk,mk)):kk.sampleQueue.push(mk)}async createFastStartReserveMdat(){Kk(this.writer),Kk(this.boxWriter),this.ensureOneEnabledTrack();const kk=pQ(this),mk=this.boxWriter.measureBox(kk)+this.computeSampleTableSizeUpperBound()+4096;Kk(null!==this.ftypSize),this.writer.seek(this.ftypSize+mk),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=lQ(!0),this.boxWriter.writeBox(this.mdat);for(const Gk of this.trackDatas){for(const kk of Gk.sampleQueue)await this.addSampleToTrack(Gk,kk);Gk.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Kk("reserve"===this.fastStart);let kk=0;for(const mk of this.trackDatas){const Gk=mk.track.metadata.maximumPacketCount;Kk(void 0!==Gk),kk+=8*Math.ceil(2/3*Gk),kk+=4*Gk,kk+=8*Math.ceil(2/3*Gk),kk+=12*Math.ceil(2/3*Gk),kk+=4*Gk,kk+=8*Gk}return kk}async onTrackClose(kk){const mk=await this.mutex.acquire(),Gk=this.trackDatas.find((mk=>mk.track===kk));Gk&&(Gk.closed=!0,"subtitle"===Gk.type&&"webvtt"===kk.source._codec&&await this.processWebVTTCues(Gk,1/0),this.processTimestamps(Gk)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),mk()}ensureOneEnabledTrack(){for(const kk of["video","audio","subtitle"]){const mk=this.trackDatas.filter((mk=>mk.type===kk));if(0===mk.length)continue;if(!mk.some((kk=>!1!==kk.track.metadata.disposition?.default))){const kk=mk[0];kk.track.metadata.disposition={...kk.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Kk(this.isFragmented);const kk=await this.mutex.acquire();try{for(const kk of this.trackDatas)"subtitle"===kk.type&&"webvtt"===kk.track.source._codec&&await this.processWebVTTCues(kk,1/0),this.processTimestamps(kk);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{kk()}}async finalize(){const kk=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Gk of this.trackDatas)Gk.closed=!0,"subtitle"===Gk.type&&"webvtt"===Gk.track.source._codec&&await this.processWebVTTCues(Gk,1/0),this.processTimestamps(Gk);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Gk of this.trackDatas){await this.finalizeCurrentChunk(Gk);const kk=fh(Gk);if(kk>0){let mk=0;for(const kk of Gk.samples)mk+=kk.size;Gk.avgBitrate=Math.round(8*mk/kk)}else Gk.avgBitrate=0;let mk=0,Qk=0,hk=0;for(let ck=0;ck<Gk.samples.length;ck++){const kk=Gk.samples[ck];for(Qk+=kk.size;kk.decodeTimestamp-Gk.samples[mk].decodeTimestamp>=1;)Qk-=Gk.samples[mk].size,mk++;hk=Math.max(hk,Qk)}if(Gk.maxBitrate=8*hk,null!==Gk.startTimestampOffset)for(let ck=0;ck<Gk.samples.length;ck++){const kk=Gk.samples[ck];kk.timestamp-=Gk.startTimestampOffset,kk.decodeTimestamp-=Gk.startTimestampOffset}}if(Kk(this.writer),Kk(this.boxWriter),"in-memory"===this.fastStart){let kk;this.mdat=lQ(!1);for(let Gk=0;Gk<2;Gk++){const mk=pQ(this),Gk=this.boxWriter.measureBox(mk);kk=this.boxWriter.measureBox(this.mdat);let Qk=this.writer.getPos()+Gk+kk;for(const hk of this.finalizedChunks){hk.offset=Qk;for(const{data:mk}of hk.samples)Kk(mk),Qk+=mk.byteLength,kk+=mk.byteLength}if(Qk<2**32)break;kk>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const mk=pQ(this);if(this.boxWriter.writeBox(mk),this.formatOptions.onMoov){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,mk)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=kk,this.boxWriter.writeBox(this.mdat);for(const Gk of this.finalizedChunks)for(const kk of Gk.samples)Kk(kk.data),this.writer.write(kk.data),kk.data=null;if(this.formatOptions.onMdat){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,mk)}}else if(this.isFragmented)if(this.isCmaf){const kk=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(UQ()),this.boxWriter.writeBox(gQ(this,kk))}else{const kk=this.writer.getPos(),Gk=(mk=this.trackDatas,eQ("mfra",void 0,[...mk.map(gh),lh()]));this.boxWriter.writeBox(Gk);const Qk=this.writer.getPos()-kk;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(Qk)}else{Kk(this.mdat);const kk=this.boxWriter.offsets.get(this.mdat);Kk(void 0!==kk);const mk=this.writer.getPos()-kk;if(this.mdat.size=mk,this.mdat.largeSize=mk>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(kk,mk)}const Gk=pQ(this);if("reserve"===this.fastStart){Kk(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Gk);const kk=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:kk})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Gk);if(this.formatOptions.onMoov){const{data:kk,start:mk}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(kk,mk)}}var mk;kk()}}var sh;!function(kk){kk[kk.EBML=440786851]="EBML",kk[kk.EBMLVersion=17030]="EBMLVersion",kk[kk.EBMLReadVersion=17143]="EBMLReadVersion",kk[kk.EBMLMaxIDLength=17138]="EBMLMaxIDLength",kk[kk.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",kk[kk.DocType=17026]="DocType",kk[kk.DocTypeVersion=17031]="DocTypeVersion",kk[kk.DocTypeReadVersion=17029]="DocTypeReadVersion",kk[kk.Void=236]="Void",kk[kk.Segment=408125543]="Segment",kk[kk.SeekHead=290298740]="SeekHead",kk[kk.Seek=19899]="Seek",kk[kk.SeekID=21419]="SeekID",kk[kk.SeekPosition=21420]="SeekPosition",kk[kk.Duration=17545]="Duration",kk[kk.Info=357149030]="Info",kk[kk.TimestampScale=2807729]="TimestampScale",kk[kk.MuxingApp=19840]="MuxingApp",kk[kk.WritingApp=22337]="WritingApp",kk[kk.Tracks=374648427]="Tracks",kk[kk.TrackEntry=174]="TrackEntry",kk[kk.TrackNumber=215]="TrackNumber",kk[kk.TrackUID=29637]="TrackUID",kk[kk.TrackType=131]="TrackType",kk[kk.FlagEnabled=185]="FlagEnabled",kk[kk.FlagDefault=136]="FlagDefault",kk[kk.FlagForced=21930]="FlagForced",kk[kk.FlagOriginal=21934]="FlagOriginal",kk[kk.FlagHearingImpaired=21931]="FlagHearingImpaired",kk[kk.FlagVisualImpaired=21932]="FlagVisualImpaired",kk[kk.FlagCommentary=21935]="FlagCommentary",kk[kk.FlagLacing=156]="FlagLacing",kk[kk.Name=21358]="Name",kk[kk.Language=2274716]="Language",kk[kk.LanguageBCP47=2274717]="LanguageBCP47",kk[kk.CodecID=134]="CodecID",kk[kk.CodecPrivate=25506]="CodecPrivate",kk[kk.CodecDelay=22186]="CodecDelay",kk[kk.SeekPreRoll=22203]="SeekPreRoll",kk[kk.DefaultDuration=2352003]="DefaultDuration",kk[kk.Video=224]="Video",kk[kk.PixelWidth=176]="PixelWidth",kk[kk.PixelHeight=186]="PixelHeight",kk[kk.DisplayWidth=21680]="DisplayWidth",kk[kk.DisplayHeight=21690]="DisplayHeight",kk[kk.DisplayUnit=21682]="DisplayUnit",kk[kk.AlphaMode=21440]="AlphaMode",kk[kk.Audio=225]="Audio",kk[kk.SamplingFrequency=181]="SamplingFrequency",kk[kk.Channels=159]="Channels",kk[kk.BitDepth=25188]="BitDepth",kk[kk.SimpleBlock=163]="SimpleBlock",kk[kk.BlockGroup=160]="BlockGroup",kk[kk.Block=161]="Block",kk[kk.BlockAdditions=30113]="BlockAdditions",kk[kk.BlockMore=166]="BlockMore",kk[kk.BlockAdditional=165]="BlockAdditional",kk[kk.BlockAddID=238]="BlockAddID",kk[kk.BlockDuration=155]="BlockDuration",kk[kk.ReferenceBlock=251]="ReferenceBlock",kk[kk.Cluster=524531317]="Cluster",kk[kk.Timestamp=231]="Timestamp",kk[kk.Cues=475249515]="Cues",kk[kk.CuePoint=187]="CuePoint",kk[kk.CueTime=179]="CueTime",kk[kk.CueTrackPositions=183]="CueTrackPositions",kk[kk.CueTrack=247]="CueTrack",kk[kk.CueClusterPosition=241]="CueClusterPosition",kk[kk.Colour=21936]="Colour",kk[kk.MatrixCoefficients=21937]="MatrixCoefficients",kk[kk.TransferCharacteristics=21946]="TransferCharacteristics",kk[kk.Primaries=21947]="Primaries",kk[kk.Range=21945]="Range",kk[kk.Projection=30320]="Projection",kk[kk.ProjectionType=30321]="ProjectionType",kk[kk.ProjectionPoseYaw=30323]="ProjectionPoseYaw",kk[kk.ProjectionPosePitch=30324]="ProjectionPosePitch",kk[kk.ProjectionPoseRoll=30325]="ProjectionPoseRoll",kk[kk.Attachments=423732329]="Attachments",kk[kk.AttachedFile=24999]="AttachedFile",kk[kk.FileDescription=18046]="FileDescription",kk[kk.FileName=18030]="FileName",kk[kk.FileMediaType=18016]="FileMediaType",kk[kk.FileData=18012]="FileData",kk[kk.FileUID=18094]="FileUID",kk[kk.Chapters=272869232]="Chapters",kk[kk.Tags=307544935]="Tags",kk[kk.Tag=29555]="Tag",kk[kk.Targets=25536]="Targets",kk[kk.TargetTypeValue=26826]="TargetTypeValue",kk[kk.TargetType=25546]="TargetType",kk[kk.TagTrackUID=25541]="TagTrackUID",kk[kk.TagEditionUID=25545]="TagEditionUID",kk[kk.TagChapterUID=25540]="TagChapterUID",kk[kk.TagAttachmentUID=25542]="TagAttachmentUID",kk[kk.SimpleTag=26568]="SimpleTag",kk[kk.TagName=17827]="TagName",kk[kk.TagLanguage=17530]="TagLanguage",kk[kk.TagString=17543]="TagString",kk[kk.TagBinary=17541]="TagBinary",kk[kk.ContentEncodings=28032]="ContentEncodings",kk[kk.ContentEncoding=25152]="ContentEncoding",kk[kk.ContentEncodingOrder=20529]="ContentEncodingOrder",kk[kk.ContentEncodingScope=20530]="ContentEncodingScope",kk[kk.ContentCompression=20532]="ContentCompression",kk[kk.ContentCompAlgo=16980]="ContentCompAlgo",kk[kk.ContentCompSettings=16981]="ContentCompSettings",kk[kk.ContentEncryption=20533]="ContentEncryption"}(sh||(sh={}));sh.EBML,sh.Segment,sh.SeekHead,sh.Info,sh.Cluster,sh.Tracks,sh.Cues,sh.Attachments,sh.Chapters,sh.Tags;const kc=new Uint32Array(256);for(let tc=0;tc<256;tc++){let kk=tc<<24;for(let mk=0;mk<8;mk++)kk=2147483648&kk?kk<<1^79764919:kk<<1;kc[tc]=kk>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const mc=new Uint32Array(256);for(let tc=0;tc<256;tc++){let kk=tc<<24;for(let mk=0;mk<8;mk++)kk=2147483648&kk?kk<<1^79764919:kk<<1;mc[tc]=kk>>>0&4294967295}const Gc=kk=>{let mk=4294967295;for(let Gk=0;Gk<kk.length;Gk++){const Qk=kk[Gk];mk=(mk<<8^mc[mk>>>24^Qk])>>>0}return mk},Qc=new Uint8Array(16);{const kk=fk(Qc);Qc[0]=0,kk.setUint16(1,45069,!1),kk.setUint16(3,1,!1),Qc[5]=193,Qc[6]=0,Qc[7]=0,kk.setUint16(8,1,!1),kk.setUint16(10,61440,!1),kk.setUint32(12,Gc(Qc.subarray(0,12)),!1)}const hc=new Uint8Array(0);class cc{constructor(kk,mk,Gk,Qk){let hk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,ck=arguments.length>5?arguments[5]:void 0,xk=arguments.length>6?arguments[6]:void 0;if(this.data=kk,this.type=mk,this.timestamp=Gk,this.duration=Qk,this.sequenceNumber=hk,kk===hc&&void 0===ck)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===ck&&(ck=kk.byteLength),!(kk instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==mk&&"delta"!==mk)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Gk))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(Qk)||Qk<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(hk))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(ck)||ck<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==xk&&("object"!==typeof xk||!xk))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==xk?.alpha&&!(xk.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==xk?.alphaByteLength&&(!Number.isInteger(xk.alphaByteLength)||xk.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=ck,this.sideData=xk??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===hc}get microsecondTimestamp(){return Math.trunc(Mm*this.timestamp)}get microsecondDuration(){return Math.trunc(Mm*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:kk,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(kk,mk){if(!(kk instanceof EncodedVideoChunk||kk instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Gk=new Uint8Array(kk.byteLength);return kk.copyTo(Gk),new cc(Gk,kk.type,kk.timestamp/1e6,(kk.duration??0)/1e6,void 0,void 0,mk)}clone(kk){if(void 0!==kk&&("object"!==typeof kk||null===kk))throw new TypeError("options, when provided, must be an object.");if(void 0!==kk?.data&&!(kk.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==kk?.type&&"key"!==kk.type&&"delta"!==kk.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==kk?.timestamp&&!Number.isFinite(kk.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==kk?.duration&&!Number.isFinite(kk.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==kk?.sequenceNumber&&!Number.isFinite(kk.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==kk?.sideData&&("object"!==typeof kk.sideData||null===kk.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new cc(kk?.data??this.data,kk?.type??this.type,kk?.timestamp??this.timestamp,kk?.duration??this.duration,kk?.sequenceNumber??this.sequenceNumber,this.byteLength,kk?.sideData??this.sideData)}}var xc;!function(kk){kk[kk.PCM=1]="PCM",kk[kk.IEEE_FLOAT=3]="IEEE_FLOAT",kk[kk.ALAW=6]="ALAW",kk[kk.MULAW=7]="MULAW",kk[kk.EXTENSIBLE=65534]="EXTENSIBLE"}(xc||(xc={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Hc=-1/0,Jc=-1/0,dc=null;"undefined"!==typeof FinalizationRegistry&&(dc=new FinalizationRegistry((kk=>{const mk=performance.now();"video"===kk.type?(mk-Hc>=1e3&&(Dm._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Hc=mk),"undefined"!==typeof VideoFrame&&kk.data instanceof VideoFrame&&kk.data.close()):(mk-Jc>=1e3&&(Dm._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Jc=mk),"undefined"!==typeof AudioData&&kk.data instanceof AudioData&&kk.data.close())})));const Zc=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Zc);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class jc{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(kk){}close(){if(this._closingPromise)return;const kk=this._connectedTrack;if(!kk)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===kk.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==kk.output.state&&"finalized"!==kk.output.state&&kk.output._muxer.onTrackClose(kk)})()}async _flushOrWaitForOngoingClose(kk){return this._closingPromise??=(async()=>{await this._flushAndClose(kk),this._closed=!0})()}}class Mc extends jc{constructor(kk){if(super(),!pG.includes(kk))throw new TypeError(`Invalid video codec \'${kk}\'. Must be one of: ${pG.join(", ")}.`);this._codec=kk}}const nc=(kk,mk)=>{if(kk.metadata.hasOnlyKeyPackets&&"key"!==mk.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class ec extends Mc{constructor(kk){super(kk)}add(kk,mk){if(!(kk instanceof cc))throw new TypeError("packet must be an EncodedPacket.");if(kk.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==mk&&(!mk||"object"!==typeof mk))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),nc(this._connectedTrack,kk),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,kk,mk)}}class Xc extends jc{constructor(kk){if(super(),!oG.includes(kk))throw new TypeError(`Invalid audio codec \'${kk}\'. Must be one of: ${oG.join(", ")}.`);this._codec=kk}}class Uc extends jc{constructor(kk){if(super(),!RG.includes(kk))throw new TypeError(`Invalid subtitle codec \'${kk}\'. Must be one of: ${RG.join(", ")}.`);this._codec=kk}}class gc{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((kk=>pG.includes(kk)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((kk=>oG.includes(kk)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((kk=>RG.includes(kk)))}_codecUnsupportedHint(kk){return""}_isFragmentedIsobmff(){return!1}}class lc extends gc{constructor(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(void 0!==kk.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(kk.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==kk.minimumFragmentDuration&&(!Um(kk.minimumFragmentDuration)||kk.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==kk.onFtyp&&"function"!==typeof kk.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==kk.onMoov&&"function"!==typeof kk.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==kk.onMdat&&"function"!==typeof kk.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==kk.onMoof&&"function"!==typeof kk.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==kk.metadataFormat&&!["mdir","mdta","udta","auto"].includes(kk.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=kk}getSupportedTrackCounts(){const kk=2**32-1;return{video:{min:0,max:kk},audio:{min:0,max:kk},subtitle:{min:0,max:kk},total:{min:0,max:kk}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(kk){return new rh(kk,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class pc extends lc{constructor(kk){super(kk)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...pG,...CG,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...RG]}_codecUnsupportedHint(kk){return(new Cc).getSupportedCodecs().includes(kk)?" Switching to MOV will grant support for this codec.":""}}class qc extends lc{constructor(kk){super(kk)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...pG,...CG,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...RG]}}class Cc extends lc{constructor(kk){super(kk)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...pG,...oG]}_codecUnsupportedHint(kk){return(new pc).getSupportedCodecs().includes(kk)?" Switching to MP4 will grant support for this codec.":""}}const oc=["video","audio","subtitle"];class Rc{constructor(kk,mk,Gk,Qk,hk){this.id=kk,this.output=mk,this.type=Gk,this.source=Qk,this.metadata=hk}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(kk){if(!(kk instanceof Rc))throw new TypeError("other must be an OutputTrack.");if(this===kk)return!1;const mk=lm(this.metadata.group),Gk=lm(kk.metadata.group);for(const Qk of mk){if(this.type!==kk.type&&Gk.some((kk=>Qk===kk)))return!0;if(Gk.some((kk=>Qk._pairedGroups.has(kk))))return!0}return!1}}class Pc extends Rc{constructor(kk,mk,Gk,Qk){super(kk,mk,"video",Gk,Qk)}}class Lc extends Rc{constructor(kk,mk,Gk,Qk){super(kk,mk,"audio",Gk,Qk)}}class ic extends Rc{constructor(kk,mk,Gk,Qk){super(kk,mk,"subtitle",Gk,Qk)}}class Ic{constructor(){this._pairedGroups=new Set}pairWith(kk){if(!(kk instanceof Ic))throw new TypeError("other must be an OutputTrackGroup.");if(this===kk)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(kk),kk._pairedGroups.add(this)}}const Tc=kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("metadata must be an object.");if(void 0!==kk.languageCode&&(mk=kk.languageCode,!jm.test(mk)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var mk;if(void 0!==kk.name&&"string"!==typeof kk.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==kk.disposition&&(kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("disposition must be an object.");if(void 0!==kk.default&&"boolean"!==typeof kk.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==kk.primary&&"boolean"!==typeof kk.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==kk.forced&&"boolean"!==typeof kk.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==kk.original&&"boolean"!==typeof kk.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==kk.commentary&&"boolean"!==typeof kk.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==kk.hearingImpaired&&"boolean"!==typeof kk.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==kk.visuallyImpaired&&"boolean"!==typeof kk.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(kk.disposition),void 0!==kk.maximumPacketCount&&(!Number.isInteger(kk.maximumPacketCount)||kk.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==kk.bitrate&&(!Number.isFinite(kk.bitrate)||kk.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==kk.averageBitrate&&(!Number.isFinite(kk.averageBitrate)||kk.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==kk.group&&!(kk.group instanceof Ic)&&(!Array.isArray(kk.group)||kk.group.some((kk=>!(kk instanceof Ic)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class vc extends pm{get target(){const kk="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(kk);const mk=this._getRootTarget();if(em(mk))throw new TypeError(kk);return mk}constructor(kk){if(super(),this.state="pending",this.defaultTrackGroup=new Ic,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new cm,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!kk||"object"!==typeof kk)throw new TypeError("options must be an object.");if(!(kk.format instanceof gc))throw new TypeError("options.format must be an OutputFormat.");if(!(kk.target instanceof Kh||kk.target instanceof Vh))throw new TypeError("options.target must be a Target or a PathedTarget.");if(kk.target instanceof Kh&&this._rememberTarget(kk.target),void 0!==kk.initTarget&&!(kk.initTarget instanceof Kh)&&"function"!==typeof kk.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==kk.onFinalize&&"function"!==typeof kk.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=kk.format,this.mM=kk.target,this._onFinalize=kk.onFinalize??null,this._initTarget=kk.initTarget??null,this._initTarget instanceof Kh&&this._rememberTarget(this._initTarget),this._muxer=kk.format._createMuxer(this)}_getTargetValidated(kk){Kk(this.mM instanceof Vh);const mk=this.mM.getTarget(kk),Gk=kk=>{if(!(kk instanceof Kh))throw new TypeError("getTarget must return a Target.");return kk};return em(mk)?mk.then(Gk):Gk(mk)}async _getTarget(kk){Kk(this.mM instanceof Vh);const mk=await this._getTargetValidated(kk);return this._emit("target",{target:mk,request:kk,isRoot:kk.isRoot}),"canceled"===this.state?await mk._close():this._rememberTarget(mk),mk}_rememberTarget(kk){this._unfinalizedTargets.add(kk),kk.on("finalized",(()=>this._unfinalizedTargets.delete(kk)),{once:!0})}async _getInitTarget(){if(Kk(null!==this._initTarget),this._initTarget instanceof Kh)return this._initTarget;const kk=await this._initTarget();return"canceled"===this.state?await kk._close():this._rememberTarget(kk),kk}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.mM instanceof Kh)return this._emit("target",{target:this.mM,request:null,isRoot:!0}),this._rootTarget=this.mM,this.mM;const kk={path:this.mM.rootPath,isRoot:!0,mimeType:this.format.mimeType},mk=this._getTargetValidated(kk),Gk=mk=>("canceled"===this.state?mk._close():this._rememberTarget(mk),this._emit("target",{target:mk,request:kk,isRoot:!0}),this._rootTarget=mk,mk);return em(mk)?this._rootTargetPromise=mk.then(Gk):Gk(mk)}_getRootWriter(kk){return this._rootWriterPromise??=(async()=>{const mk=await this._getRootTarget(),Gk=new Oh(mk,"boolean"===typeof kk?kk:kk(mk));return Gk.start(),Gk})()}addVideoTrack(kk){let mk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Mc))throw new TypeError("source must be a VideoSource.");if(Tc(mk),void 0!==mk.rotation&&![0,90,180,270].includes(mk.rotation))throw new TypeError(`Invalid video rotation: ${mk.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==mk.flip&&"boolean"!==typeof mk.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==mk.transformationMatrix&&(!Array.isArray(mk.transformationMatrix)||9!==mk.transformationMatrix.length||!mk.transformationMatrix.every((kk=>Number.isFinite(kk)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==mk.frameRate&&(!Number.isFinite(mk.frameRate)||mk.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${mk.frameRate}. Must be a positive number.`);if(void 0!==mk.hasOnlyKeyPackets&&"boolean"!==typeof mk.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==mk.canBeTransparent&&"boolean"!==typeof mk.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==mk.decoderConfig&&YG({decoderConfig:mk.decoderConfig},kk._codec),void 0!==mk.primingPacket){if(!(mk.primingPacket instanceof cc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===mk.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Gk={...mk};return Gk.group??=this.defaultTrackGroup,this._addTrack(new Pc(this.tracks.length+1,this,kk,Gk))}addAudioTrack(kk){let mk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Xc))throw new TypeError("source must be an AudioSource.");if(Tc(mk),void 0!==mk.decoderConfig&&KG({decoderConfig:mk.decoderConfig},kk._codec),void 0!==mk.primingPacket){if(!(mk.primingPacket instanceof cc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===mk.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Gk={...mk};return Gk.group??=this.defaultTrackGroup,this._addTrack(new Lc(this.tracks.length+1,this,kk,Gk))}addSubtitleTrack(kk){let mk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(kk instanceof Uc))throw new TypeError("source must be a SubtitleSource.");Tc(mk);const Gk={...mk};return Gk.group??=this.defaultTrackGroup,this._addTrack(new ic(this.tracks.length+1,this,kk,Gk))}setMetadataTags(kk){if((kk=>{if(!kk||"object"!==typeof kk)throw new TypeError("tags must be an object.");if(void 0!==kk.title&&"string"!==typeof kk.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==kk.description&&"string"!==typeof kk.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==kk.artist&&"string"!==typeof kk.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==kk.album&&"string"!==typeof kk.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==kk.albumArtist&&"string"!==typeof kk.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==kk.trackNumber&&(!Number.isInteger(kk.trackNumber)||kk.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==kk.tracksTotal&&(!Number.isInteger(kk.tracksTotal)||kk.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==kk.discNumber&&(!Number.isInteger(kk.discNumber)||kk.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==kk.discsTotal&&(!Number.isInteger(kk.discsTotal)||kk.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==kk.genre&&"string"!==typeof kk.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==kk.date&&(!(kk.date instanceof Date)||Number.isNaN(kk.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==kk.beatsPerMinute&&(!Number.isInteger(kk.beatsPerMinute)||kk.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==kk.lyrics&&"string"!==typeof kk.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==kk.images){if(!Array.isArray(kk.images))throw new TypeError("tags.images, when provided, must be an array.");for(const mk of kk.images){if(!mk||"object"!==typeof mk)throw new TypeError("Each image in tags.images must be an object.");if(!(mk.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof mk.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(mk.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==kk.comment&&"string"!==typeof kk.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==kk.raw){if(!kk.raw||"object"!==typeof kk.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const mk of Object.values(kk.raw))if(null!==mk&&"string"!==typeof mk&&(!Array.isArray(mk)||!mk.every((kk=>"string"===typeof kk)))&&!(mk instanceof Uint8Array)&&!(mk instanceof Cm)&&!(mk instanceof om)&&!qm(mk))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(kk),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=kk}_addTrack(kk){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(kk.source._connectedTrack)throw new Error("Source is already used for a track.");const mk=this.format.getSupportedTrackCounts(),Gk=this.tracks.reduce(((mk,Gk)=>mk+(Gk.type===kk.type?1:0)),0),Qk=mk[kk.type].max;if(Gk===Qk)throw new Error(0===Qk?`${this.format._name} does not support ${kk.type} tracks.`:`${this.format._name} does not support more than ${Qk} ${kk.type} track`+(1===Qk?"":"s")+".");const hk=mk.total.max;if(this.tracks.length===hk)throw new Error(`${this.format._name} does not support more than ${hk} tracks`+(1===hk?"":"s")+" in total.");if(kk.isVideoTrack()){const mk=this.format.getSupportedVideoCodecs();if(0===mk.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!mk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${mk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isAudioTrack()){const mk=this.format.getSupportedAudioCodecs();if(0===mk.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!mk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${mk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}else if(kk.isSubtitleTrack()){const mk=this.format.getSupportedSubtitleCodecs();if(0===mk.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(kk.source._codec));if(!mk.includes(kk.source._codec))throw new Error(`Codec \'${kk.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${mk.map((kk=>`\'${kk}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(kk.source._codec))}return this.tracks.push(kk),kk.source._connectedTrack=kk,kk}hasEnoughTracks(){const kk=this.format.getSupportedTrackCounts();for(const Gk of oc){if(this.tracks.reduce(((kk,mk)=>kk+(mk.type===Gk?1:0)),0)<kk[Gk].min)return!1}const mk=kk.total.min;return!(this.tracks.length<mk)}async start(){const kk=this.format.getSupportedTrackCounts();for(const Gk of oc){const mk=this.tracks.reduce(((kk,mk)=>kk+(mk.type===Gk?1:0)),0),Qk=kk[Gk].min;if(mk<Qk)throw new Error(Qk===kk[Gk].max?`${this.format._name} requires exactly ${Qk} ${Gk} track${1===Qk?"":"s"}.`:`${this.format._name} requires at least ${Qk} ${Gk} track${1===Qk?"":"s"}.`)}const mk=kk.total.min;if(this.tracks.length<mk)throw new Error(mk===kk.total.max?`${this.format._name} requires exactly ${mk} track`+(1===mk?"":"s")+".":`${this.format._name} requires at least ${mk} track`+(1===mk?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Dm._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const kk=this._mutex.acquire();try{await this._muxer.start();const kk=this.tracks.map((kk=>kk.source._start()));await Promise.all(kk)}finally{(await kk)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!0)));await Promise.all(kk),await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close()))),this._unfinalizedTargets.clear()}finally{kk()}})():void("finalized"===this.state&&Dm._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Dm._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const kk=await this._mutex.acquire();try{const kk=this.tracks.map((kk=>kk.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(kk),await this._muxer.finalize(),this._rootWriterPromise){const kk=await this._rootWriterPromise;kk.finalized||(await kk.flush(),await kk.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(mk){throw this.state="canceled",mk}finally{await Promise.all([...this._unfinalizedTargets].map((kk=>kk._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),kk()}})()}}class Sc{constructor(kk,mk,Gk,Qk,hk){this.frameDurationS=Gk,this.onFragment=hk,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=mk,this.lastTimestampUs=mk;const ck=kk=>{this.boxes.push(kk)};this.output=new vc({format:new pc({fastStart:"fragmented",minimumFragmentDuration:Qk,onFtyp:ck,onMoov:ck,onMoof:ck,onMdat:kk=>{ck(kk),this.fragmentDone()}}),target:new Nh}),this.source=new ec(kk),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(kk,mk){const Gk=new Uint8Array(kk.byteLength);kk.copyTo(Gk),this.addData(Gk,kk.type,kk.timestamp,mk)}addData(kk,mk,Gk,Qk){const hk=new cc(kk,mk,(Gk-this.firstTimestampUs)/1e6,this.frameDurationS),ck=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Gk),this.pending=this.pending.then((()=>(this.addingTimestampUs=Gk,this.source.add(hk,ck?{decoderConfig:Qk}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var kk;const mk=uc(this.boxes);this.boxes=[],this.onFragment({bytes:mk,endUs:null!==(kk=this.addingTimestampUs)&&void 0!==kk?kk:this.lastTimestampUs+1e6*this.frameDurationS})}}function uc(kk){const mk=new Uint8Array(kk.reduce(((kk,mk)=>kk+mk.byteLength),0));let Gk=0;for(const Qk of kk)mk.set(Qk,Gk),Gk+=Qk.byteLength;return mk}class Dc{constructor(kk,mk,Gk,Qk){this.plan=kk,this.emit=Gk,this.onSlotsLow=Qk,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=mk}get partCount(){return this.nextIndex}addFragment(kk){let{bytes:mk,endUs:Gk}=kk;this.pendingBytes>0&&this.pendingBytes+mk.byteLength>this.plan.maxBytes&&this.emitPending();let Qk=0;for(;mk.byteLength-Qk>this.plan.maxBytes-this.pendingBytes;){const kk=this.plan.maxBytes-this.pendingBytes;this.hold(mk.subarray(Qk,Qk+kk)),Qk+=kk,this.emitPending()}this.hold(mk.subarray(Qk)),this.completeUntilUs=Gk,Gk-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(kk){this.pending.push(kk),this.pendingBytes+=kk.byteLength}emitPending(){var kk;const mk=uc(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(kk=this.completeUntilUs)&&void 0!==kk?kk:this.partStartUs,this.emit({index:this.nextIndex++,bytes:mk,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class ac{constructor(kk,mk,Gk,Qk){let hk=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,xk=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=kk,this.partPlan=mk,this.post=Gk,this.onSegmentEncoded=Qk,this.journal=hk,this.onMuxFailed=xk,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new ck,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(kk){this.clock.noteArrival(kk)}recordingMs(kk){return this.clock.recordingMs(kk)}requestCut(){this.cutRequested=!0}needsKeyFrame(kk){const mk=null===this.segment?0:(kk-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||mk>=this.segmentDurationMs))&&(this.pendingCutUs=kk);const Gk=this.keyFrameMissed||this.pendingCutUs===kk;return this.cutRequested=!1,this.keyFrameMissed=!1,Gk}onChunk(kk,mk,Gk){if(null!==mk&&void 0!==mk&&mk.decoderConfig&&(this.decoderConfig=mk.decoderConfig),null!==this.pendingCutUs&&kk.timestamp>=this.pendingCutUs){if("key"!==kk.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(kk.timestamp,Gk),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const Qk=this.segment;if(null===Qk.journalHeader)return Qk.mp4.add(kk,this.decoderConfig),kk.byteLength;const hk=new Uint8Array(kk.byteLength);return kk.copyTo(hk),Qk.mp4.addData(hk,kk.type,kk.timestamp,this.decoderConfig),Qk.chunkTimestampsUs.push(kk.timestamp),Qk.unjournaled.push({recordingId:Qk.journalHeader.recordingId,segmentId:Qk.journalId,index:Qk.chunkCount++,timestampUs:kk.timestamp,key:"key"===kk.type,data:hk}),performance.now()-Qk.lastJournalMs>=250&&this.journalChunks(Qk),kk.byteLength}openSegment(kk,mk){const Gk=this.nextJournalId++,Qk=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Gk,containerCodec:mk.containerCodec,codec:mk.codec,width:mk.width,height:mk.height,fps:mk.fps,decoderConfig:this.decoderConfig,firstTimestampUs:kk,epochOffsetMs:this.clock.epochOffsetMs}:null,hk=[],ck=new Dc(this.partPlan,kk,(ck=>{this.postPart(Gk,mk,kk,ck,null===Qk?null:hk)}),(()=>{var kk;(null===(kk=this.segment)||void 0===kk?void 0:kk.journalId)===Gk&&this.requestCut()})),xk=this.partPlan.keyframeIntervalMs/1e3*.9,Hk=new Sc(mk.containerCodec,kk,1/mk.fps,xk,(kk=>{ck.addFragment(kk)}));return this.post({type:"videoSegmentOpened",journalId:Gk}),{mp4:Hk,parts:ck,format:mk,journalId:Gk,journalHeader:Qk,unjournaled:[],chunkTimestampsUs:hk,chunkCount:0,lastJournalMs:performance.now()}}postPart(kk,mk,Gk,Qk,hk){const{width:ck,height:xk,codec:Hk,fps:Jk}=mk,{startMs:dk}=function(kk,mk,Gk,Qk){const hk=kk/1e3+Gk;return{startMs:hk,endMs:hk+mk/1e3+1e3/Qk}}(Gk,0,this.clock.epochOffsetMs,Jk),{completeUntilUs:Zk}=Qk,jk=null===Zk?dk:this.recordingMs(Zk),Mk=Qk.bytes.buffer,nk=null===hk||null===Zk?null:function(kk,mk){let Gk=0,Qk=kk.length;for(;Gk<Qk;){const hk=Gk+Qk>>1;kk[hk]<mk?Gk=hk+1:Qk=hk}return Gk}(hk,Zk);this.post({type:"videoPart",journalId:kk,index:Qk.index,bytes:Mk,meta:{startMs:dk,endMs:jk,width:ck,height:xk,codec:Hk},completeUntilUs:Zk,completeUntilIndex:nk},[Mk])}journalChunks(kk){const mk=kk.journalHeader;null!==this.journal&&null!==mk&&0!==kk.unjournaled.length&&(mk.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...mk},kk.unjournaled),kk.unjournaled=[],kk.lastJournalMs=performance.now())}closeSegment(kk){const mk=this.segment;this.segment=null,this.pendingCutUs=null,null!==mk&&(kk&&this.onSegmentEncoded(),this.journalChunks(mk),this.finishing=this.finishing.then((async()=>{let kk=null;try{await mk.mp4.finish()}catch(Gk){kk=Gk}mk.parts.finish(),this.post({type:"videoSegmentClosed",journalId:mk.journalId,parts:mk.parts.partCount}),null!==kk&&(console.error("Failed to finish a session replay video segment.",kk),this.onMuxFailed(kk instanceof Error?kk.message:String(kk)))})).catch((kk=>{console.error("Failed to close a session replay video segment.",kk)})))}whenFinished(){return this.finishing}}function wc(kk,mk){return null!==kk&&mk>=kk}class Ec{constructor(kk,mk,Gk,Qk,hk){let ck=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=kk,this.cssSize=Gk,this.post=Qk,this.encoderPreference=hk,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Ok,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Ik(function(kk){const mk=Lk.map((mk=>ik(kk,mk)));let Gk=mk.length-1;for(;Gk>0&&mk[Gk].maxFps===mk[Gk-1].maxFps&&mk[Gk].maxMacroblocks===mk[Gk-1].maxMacroblocks;)Gk--;return Gk}(kk)),this.limiter=new Dk(kk.maxFps),this.captureFps=kk.maxFps,this.segmenter=new ac(kk.segmentDurationMs,mk,Qk,(()=>{this.encoderFailures=0}),ck,(kk=>{this.stopVideo(`Muxer failed: ${kk}`)})),this.still=new nk(Qk),this.stats=this.emptyStats()}handleFrame(kk,mk,Gk){const Qk=performance.now();try{this.stats.deliveredFrames++;const hk=kk.timestamp/1e3;if(this.segmenter.noteFrameArrival(hk),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(hk))return void this.stats.droppedForFpsCap++;if(this.still.offer(kk,this.segmenter.recordingMs(kk.timestamp)),null===Gk)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(mk),this.noteCaptureFps(Gk,Qk),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(wc(this.rebuildDueMs,Qk)||wc(this.fpsRebuildDueMs,Qk)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=wc(this.rebuildDueMs,Qk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=wc(this.fpsRebuildDueMs,Qk)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,kk)}finally{kk.close();const mk=performance.now()-Qk;this.stats.workerBusyMs+=mk,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,mk),this.maybePostStats(Qk)}}resize(kk){0!==kk.width&&0!==kk.height&&(this.cssSize=kk,this.scheduleRebuildIfSizeChanged())}updateHealth(kk,mk){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Gk=this.quality.getLevelIndex(),Qk=this.levelLimits().maxMacroblocks,hk=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:kk,pingMs:mk});if(this.backpressureDropsSinceHealth=0,hk){const{maxFps:kk,maxMacroblocks:mk}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:kk,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(kk),this.quality.getLevelIndex()<Gk?this.rebuildDueMs=performance.now()+2e3:(null===this.active||mk!==Qk||kk<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(kk){return this.hidden=kk,kk?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(kk){this.suspended=!0;const mk=this.operations.then(kk).catch((kk=>{console.error("Session replay encoder operation failed.",kk)})).finally((()=>{this.operations===mk&&(this.suspended=!1)}));return this.operations=mk,mk}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var kk;null===(kk=this.active)||void 0===kk||kk.encoder.close(),this.active=null}async drainAndCloseSegment(){const kk=this.active;null===kk||await async function(kk,mk){let Gk;const Qk=new Promise((kk=>{Gk=setTimeout((()=>{kk(!1)}),mk)}));try{return await Promise.race([kk.then((()=>!0)),Qk])}finally{clearTimeout(Gk)}}(kk.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(kk,"flush timed out")}encode(kk,mk){const Gk=this.segmenter.needsKeyFrame(mk.timestamp)||mk.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Gk&&(this.lastKeyframeUs=mk.timestamp);const Qk=this.scaleToEncoder(kk,mk);try{kk.encoder.encode(Qk,{keyFrame:Gk})}catch(hk){return void(hk instanceof DOMException&&("InvalidStateError"===hk.name||"EncodingError"===hk.name)?this.failEncoder(kk,hk.message):++this.refusedFrames>=30?this.failEncoder(kk,`refused 30 frames in a row: ${String(hk)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",hk))}finally{Qk!==mk&&Qk.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(kk,mk){let Gk=mk;if(!this.scalerFailed)try{Gk=this.scaler.scale(mk,kk.size)}catch(Qk){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",Qk)}return Gk.displayWidth===kk.size.width&&Gk.displayHeight===kk.size.height||(kk.sentMismatchedFrame=!0),Gk}onEncoderOutput(kk,mk,Gk){const Qk=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(kk,mk,{containerCodec:Gk.candidate.containerCodec,codec:Gk.candidate.config.codec,width:Gk.size.width,height:Gk.size.height,fps:Gk.fps}),this.stats.workerBusyMs+=performance.now()-Qk}noteBackingSize(kk){null!==this.backingSize&&Tk(this.backingSize,kk)||(this.backingSize=kk,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(kk,mk){this.captureFps=kk,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=mk+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(kk){return!Tk(kk.size,this.targetSize())||kk.maxMacroblocks!==this.levelLimits().maxMacroblocks||kk.fps!==this.encodeFps()}targetSize(){var kk;return function(kk,mk,Gk){const Qk=mk.width*mk.height<kk.width*kk.height?mk:kk;let hk=vk(Math.max(Qk.width,64)),ck=vk(Math.max(Qk.height,64));if(Sk({width:hk,height:ck})>Gk){const kk=hk,mk=ck;for(hk=vk(hk*Math.sqrt(16*Gk*16/(hk*ck))),ck=vk(hk*mk/kk);Sk({width:hk,height:ck})>Gk;)hk-=2,ck=vk(hk*mk/kk)}return{width:hk,height:ck}}(this.cssSize,null!==(kk=this.backingSize)&&void 0!==kk?kk:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||Tk(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const kk=performance.now(),mk=this.encodeFps(),Gk=this.targetSize(),{maxMacroblocks:Qk}=this.levelLimits(),hk=Qk/this.config.maxMacroblocks,ck=function(kk){const mk={width:kk.width,height:kk.height,bitrate:kk.bitrate,framerate:kk.maxFps},Gk=[],Qk=[kk.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],hk=kk.preferQualityLatency?Yk:Ek;for(const ck of Qk)for(const kk of ak)for(const Qk of wk)for(const xk of hk)Gk.push({config:{...mk,codec:kk,hardwareAcceleration:ck,bitrateMode:Qk,latencyMode:xk,avc:{format:"avc"}},containerCodec:"avc"});return Gk.push({config:{...mk,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Gk}({...Gk,bitrate:Math.round(uk(this.config,Gk,hk)*mk/this.config.maxFps),maxFps:mk,...this.encoderPreference});let xk=null,Hk=0;for(let jk=this.firstViableCandidate;jk<ck.length&&null===xk;jk++){const kk=await VideoEncoder.isConfigSupported(ck[jk].config).catch((kk=>(console.warn("VideoEncoder.isConfigSupported threw.",ck[jk].config,kk),null)));null!==kk&&void 0!==kk&&kk.supported&&(xk=ck[jk],Hk=jk,this.firstViableCandidate=jk)}if(null===xk)return void this.markUnavailable(`No supported encoder config at ${Gk.width}x${Gk.height}`);const Jk=new VideoEncoder({output:(kk,mk)=>{this.onEncoderOutput(kk,mk,dk)},error:kk=>{this.failEncoder(dk,kk.message)}}),dk={encoder:Jk,candidates:ck,candidateIndex:Hk,candidate:xk,size:Gk,fps:mk,maxMacroblocks:Qk,sentMismatchedFrame:!1};this.active=dk,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=wc(this.rebuildDueMs,kk)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Jk.configure(xk.config)}catch(Zk){return void this.failEncoder(dk,Zk instanceof Error?Zk.message:String(Zk))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ik(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(kk,mk){console.error("Session replay encoder failed.",kk.candidate.config,mk),this.active===kk&&(this.active=null,"closed"!==kk.encoder.state&&kk.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(kk,mk,Gk){var Qk;let hk=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const ck=null===(Qk=kk[mk])||void 0===Qk?void 0:Qk.config.hardwareAcceleration;if(!("prefer-hardware"===ck&&Gk||"no-preference"!==ck&&hk))return mk+1;for(let xk=mk+1;xk<kk.length;xk++)if(kk[xk].config.hardwareAcceleration!==ck)return xk;return kk.length}(kk.candidates,kk.candidateIndex,kk.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${mk}`))}stopVideo(kk){if(this.unavailable)return;const mk=this.active;this.active=null,null!==mk&&"closed"!==mk.encoder.state&&mk.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(kk)}markUnavailable(kk){console.warn(`Session replay video stopped: ${kk}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:kk})}))}maybePostStats(kk){var mk,Gk,Qk,hk;const ck=kk-this.statsWindowStartMs;if(ck<5e3)return;const xk=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:ck,qualityLevel:this.quality.getLevelIndex(),codec:null!==(mk=null===xk||void 0===xk?void 0:xk.candidate.config.codec)&&void 0!==mk?mk:null,hardwareAcceleration:null!==(Gk=null===xk||void 0===xk?void 0:xk.candidate.config.hardwareAcceleration)&&void 0!==Gk?Gk:null,encodeWidth:null!==(Qk=null===xk||void 0===xk?void 0:xk.size.width)&&void 0!==Qk?Qk:0,encodeHeight:null!==(hk=null===xk||void 0===xk?void 0:xk.size.height)&&void 0!==hk?hk:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=kk}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Yc=null,Oc=null,Kc=0;function bc(kk){let mk=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(kk,{transfer:mk})}self.onmessage=kk=>{const mk=kk.data;if("stillsInit"!==mk.type)if(null===Oc)switch(mk.type){case"init":Yc=new Ec(mk.videoConfig,mk.partPlan,mk.cssSize,bc,mk.encoderPreference,mk.journalRecordingId&&Rk.supported?{recordingId:mk.journalRecordingId,journal:new Rk}:null);break;case"frame":if(null===Yc){console.warn("Session replay video worker got a frame before its pipeline started"),mk.image.close();break}!function(kk,mk,Gk,Qk,hk){if(mk instanceof VideoFrame)return void kk.handleFrame(mk,Qk,hk);let ck;try{ck=new VideoFrame(mk,{timestamp:Gk})}catch(xk){return 0===Kc++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",xk),void(30===Kc&&kk.stopVideo(`Bitmap frames keep failing: ${xk instanceof Error?xk.message:String(xk)}`))}finally{mk.close()}Kc=0,kk.handleFrame(ck,Qk,hk)}(Yc,mk.image,mk.timestampUs,mk.xM,mk.captureFps);break;case"resize":Yc.resize(mk.cssSize);break;case"health":Yc.updateHealth(mk.gameFps,mk.pingMs);break;case"hidden":Yc.setHidden(mk.hidden);break;case"flush":Yc.flushSegment();break;case"cut":Yc.cutAtNextFrame();break;case"gameJoined":Yc.gameJoined()}else!function(kk,mk){switch(mk.type){case"frame":mk.image instanceof ImageBitmap?kk.handleFrame(mk.image,mk.timestampUs,mk.captureFps):mk.image.close();break;case"hidden":kk.setHidden(mk.hidden);break;case"flush":case"cut":case"gameJoined":kk.flush()}}(Oc,mk);else Oc=new Xk(mk.plan,bc)}})();', "Worker", void 0, Gk.p + "sessionReplayVideo.worker.cd1274f0.worker.js")
    }

    function jm(kk) {
      return Math.max(2, 2 * Math.floor(kk / 2))
    }

    function Mm(kk) {
      return Math.ceil(kk.width / 16) * Math.ceil(kk.height / 16)
    }
    class nm {
      constructor(kk) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / kk
      }
      setMaxFps(kk) {
        const mk = 1e3 / kk;
        this.nextDueMs += mk - this.intervalMs, this.intervalMs = mk
      }
      shouldKeep(kk) {
        return !(kk < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = kk - this.nextDueMs > this.intervalMs ? kk + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class em {
      constructor(kk, mk, Gk) {
        this.budgetMsPerSecond = kk, this.minFps = mk, this.smoothedCostMs = Gk
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(kk) {
        const mk = this.paused ? .5 : .05;
        this.smoothedCostMs += (kk - this.smoothedCostMs) * mk
      }
      maxFps(kk) {
        return this.paused ? .1 : Math.min(kk, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Xm {
      static isSupported() {
        const kk = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== kk && "requestFrame" in kk.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(kk, mk, Gk) {
        this.onFrame = mk, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = kk.captureStream(0);
        const Qk = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in Qk ? Qk : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Gk), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const kk of this.stream.getTracks()) kk.stop();
        this.video.srcObject = null
      }
    }
    class Um {
      constructor(kk, mk, Gk, Qk, hk) {
        this.worker = kk, this.grab = Qk, this.events = hk, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Gk.msPerSecond, this.frameCostFloorMs = Gk.frameCostFloorMs, this.budget = new em(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = mk, this.captureFps = this.budgetedFps(), this.frameLimiter = new nm(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(kk) {
        if (this.stop(), this.render = kk, "stream" === this.grab.path) {
          const mk = new Xm(kk.canvas, (kk => {
            this.onStreamFrame(kk)
          }), (kk => {
            this.stream === mk && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${kk instanceof Error?kk.message:String(kk)}`))
          }));
          this.stream = mk
        }
      }
      stop() {
        var kk;
        this.render = null, this.pendingGrab = null, null === (kk = this.stream) || void 0 === kk || kk.close(), this.stream = null
      }
      setMaxFps(kk) {
        this.wantedFps = kk, this.applyFps()
      }
      onAfterRender() {
        const kk = performance.timeOrigin + performance.now(),
          mk = this.render;
        if (null === mk) return;
        const Gk = performance.now();
        if (null !== this.pendingGrab) {
          if (Gk - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(kk)) return;
        const Qk = {
          startMs: Gk,
          timestampUs: Math.round(1e3 * kk),
          xM: {
            width: mk.canvas.width,
            height: mk.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, Qk) : "bitmap" === this.grab.path ? this.grabBitmap(mk.canvas, Qk) : this.grabVideoFrame(mk.canvas, Qk)
      }
      requestStreamFrame(kk, mk) {
        this.pendingGrab = mk;
        try {
          kk.request()
        } catch (Gk) {
          return this.pendingGrab = null, void this.grabFailed(Gk)
        }
        mk.syncMs = performance.now() - mk.startMs
      }
      grabVideoFrame(kk, mk) {
        let Gk;
        try {
          Gk = new VideoFrame(kk, {
            timestamp: mk.timestampUs
          })
        } catch (Qk) {
          return void this.grabFailed(Qk)
        }
        this.deliver(Gk, mk), this.recordCost(Math.max(2 * (performance.now() - mk.startMs), this.frameCostFloorMs))
      }
      grabBitmap(kk, mk) {
        const Gk = this.grab.cssSize(),
          Qk = function(kk, mk, Gk) {
            const Qk = mk.width * mk.height < kk.width * kk.height ? mk : kk;
            let hk = jm(Math.max(Qk.width, 64)),
              ck = jm(Math.max(Qk.height, 64));
            if (Mm({
                width: hk,
                height: ck
              }) > Gk) {
              const kk = hk,
                mk = ck;
              for (hk = jm(hk * Math.sqrt(16 * Gk * 16 / (hk * ck))), ck = jm(hk * mk / kk); Mm({
                  width: hk,
                  height: ck
                }) > Gk;) hk -= 2, ck = jm(hk * mk / kk)
            }
            return {
              width: hk,
              height: ck
            }
          }(0 === Gk.width ? mk.xM : Gk, mk.xM, this.grab.maxMacroblocks);
        this.pendingGrab = mk, createImageBitmap(kk, {
          resizeWidth: Qk.width,
          resizeHeight: Qk.height,
          resizeQuality: "low"
        }).then((kk => {
          this.pendingGrab === mk ? (this.pendingGrab = null, this.deliverMeasured(kk, mk)) : kk.close()
        }), (kk => {
          this.pendingGrab === mk && (this.pendingGrab = null, this.grabFailed(kk))
        })), mk.syncMs = performance.now() - mk.startMs
      }
      onStreamFrame(kk) {
        const mk = this.pendingGrab;
        if (null === mk) return;
        this.pendingGrab = null;
        const Gk = performance.now();
        let Qk;
        try {
          Qk = new VideoFrame(kk, {
            timestamp: mk.timestampUs
          })
        } catch (hk) {
          return void this.grabFailed(hk)
        }
        mk.syncMs += performance.now() - Gk, this.deliverMeasured(Qk, mk)
      }
      deliverMeasured(kk, mk) {
        const Gk = performance.now();
        this.deliver(kk, mk), this.recordCost(Math.max(mk.syncMs + performance.now() - Gk, this.frameCostFloorMs))
      }
      deliver(kk, mk) {
        const Gk = {
          type: "frame",
          image: kk,
          timestampUs: mk.timestampUs,
          xM: mk.xM,
          captureFps: mk.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Gk, [kk])
        } catch (Qk) {
          return kk.close(), void this.grabFailed(Qk)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(kk) {
        this.budget.record(kk), this.applyFps()
      }
      grabFailed(kk) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", kk);
        !(kk instanceof DOMException && "InvalidStateError" === kk.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${kk instanceof Error?kk.message:String(kk)}`))
      }
      applyFps() {
        const kk = this.budgetedFps();
        if (kk === this.captureFps) return;
        this.captureFps = kk, this.frameLimiter.setMaxFps(kk);
        const mk = this.budgetMsPerSecond > 0 && this.budget.paused;
        mk !== this.paused && (this.paused = mk, this.events.pausedChanged(mk, this.budget.averageCostMs), mk && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var gm = Gk(1553);
    class lm {
      constructor(kk) {
        this.events = kk, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var kk;
        const mk = (0, gm.Z)().gameRender();
        if (null === mk || mk.canvas === this.canvas) return mk;
        const Gk = null !== this.canvas;
        return this.canvas = mk.canvas, this.observe(mk.canvas, null !== (kk = mk.contextEvents) && void 0 !== kk ? kk : mk.canvas), Gk ? this.events.onCanvasSwapped(mk) : this.events.onFirstCanvas(mk), mk
      }
      stop() {
        var kk, mk;
        null === (kk = this.resizeObserver) || void 0 === kk || kk.disconnect(), null === (mk = this.listeners) || void 0 === mk || mk.abort()
      }
      observe(kk, mk) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Gk
        } = this.listeners;
        mk.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Gk
        }), mk.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Gk
        });
        const Qk = kk.getBoundingClientRect();
        this.size = {
          width: Math.round(Qk.width),
          height: Math.round(Qk.height)
        }, this.resizeObserver = new ResizeObserver((kk => {
          const mk = kk[kk.length - 1].contentRect,
            Gk = {
              width: Math.round(mk.width),
              height: Math.round(mk.height)
            };
          0 !== Gk.width && 0 !== Gk.height && (this.size = Gk, this.events.onResized(Gk))
        })), this.resizeObserver.observe(kk)
      }
    }
    const pm = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      qm = 12e4;
    class Cm extends Error {
      constructor(kk, mk) {
        super(mk), this.reason = kk
      }
    }
    class om {
      constructor(kk, mk, Gk, Qk, hk) {
        this.access = kk, this.uploadToken = mk, this.transport = Gk, this.callbacks = Qk, this.options = hk, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(kk) {
        return this.segments.has(kk)
      }
      open(kk, mk) {
        this.segments.set(kk, {
          journalId: kk,
          sequence: mk,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(kk, mk) {
        const Gk = this.segments.get(kk);
        if (void 0 !== Gk) {
          Gk.parts.push(mk), Gk.bytes += mk.bytes.byteLength, !Gk.cut && null === Gk.totalParts && Gk.bytes > this.options.maxHeldBytes / 2 && (Gk.cut = !0, this.callbacks.cut());
          for (const kk of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(kk, "byteCap"), this.downUntilMs = this.options.nowMs() + qm
          }
          this.pump()
        }
      }
      close(kk, mk) {
        const Gk = this.segments.get(kk);
        void 0 !== Gk && (Gk.totalParts = mk, this.pump())
      }
      forget(kk) {
        this.segments.delete(kk)
      }
      releaseAll() {
        for (const kk of this.segments.values()) kk.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: kk.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let kk = 0;
        for (const mk of this.segments.values()) kk += mk.bytes;
        return kk
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let mk = this.nextWork(); null !== mk; mk = this.nextWork()) try {
            await this.advance(mk)
          } catch (kk) {
            const Gk = kk instanceof Cm ? kk.reason : "unreachable",
              Qk = "unreachable" === Gk || "refused" === Gk;
            console.warn(`Session replay part joiner failed on video segment ${mk.sequence}; uploading ${Qk?"every held segment":"it"} straight to storage.`, kk), "unreachable" === Gk && (this.downUntilMs = this.options.nowMs() + qm);
            for (const hk of Qk ? [...this.segments.values()] : [mk]) this.handBack(hk, Gk)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const kk of this.segments.values())
          if (kk.sentParts < kk.parts.length || kk.totalParts === kk.parts.length) return kk;
        return null
      }
      async advance(kk) {
        if (kk.sentParts < kk.parts.length) return this.expectHeld(await this.sendPart(kk, kk.parts[kk.sentParts])), void kk.sentParts++;
        for (let mk = 0; this.owns(kk.journalId); mk++) {
          const Gk = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: kk.sequence,
            parts: kk.parts.length
          })));
          if (!this.owns(kk.journalId)) return;
          if ("stored" === Gk.outcome && Gk.stored.parts === kk.parts.length) return this.segments.delete(kk.journalId), void this.callbacks.stored(kk.journalId, kk.sequence, Gk.stored);
          if ("missing" !== Gk.outcome || mk >= 2) throw this.failure(Gk);
          for (const mk of Gk.parts) {
            if (!this.owns(kk.journalId)) return;
            const Gk = kk.parts[mk];
            if (void 0 === Gk) throw new Cm("missing", `the joiner asked for part ${mk} of ${kk.parts.length}`);
            this.expectHeld(await this.sendPart(kk, Gk))
          }
        }
      }
      sendPart(kk, mk) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: kk.sequence,
          index: mk.index,
          meta: {
            ...mk.meta,
            startMs: Math.round(mk.meta.startMs),
            endMs: Math.round(mk.meta.endMs)
          },
          completeUntilUs: mk.completeUntilUs
        }, mk.bytes)))
      }
      expectHeld(kk) {
        if ("buffered" !== kk.outcome) throw this.failure(kk)
      }
      failure(kk) {
        if ("refused" === kk.outcome) return this.refused = !0, new Cm("refused", `refused: ${kk.reason}`);
        const mk = "stored" === kk.outcome ? "shortStored" : "missing" === kk.outcome ? "missing" : "closed";
        return new Cm(mk, `answered ${kk.outcome}`)
      }
      async request(kk) {
        for (let Gk = 1;; Gk++) {
          try {
            return await kk()
          } catch (mk) {
            if (Gk >= 3) throw mk
          }
          await this.options.wait(1e3 * 2 ** (Gk - 1))
        }
      }
      handBack(kk, mk) {
        this.segments.delete(kk.journalId) && (this.stats.handBacks[mk]++, this.callbacks.handBack(kk.journalId, kk.sequence, kk.parts, kk.totalParts))
      }
    }
    const Rm = Dk.b;
    class Pm {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = kk, this.uploadToken = mk, this.nextTelemetrySequence = Gk, this.queuedDomAfter = Qk, this.nowMs = hk, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(kk, mk, Gk, Qk, hk) {
        const ck = this.segment(kk, mk, Gk, Qk);
        if (void 0 === hk) return void this.request(ck, 0);
        const xk = hk.then((() => {
          this.stopped || this.segments.get(im(kk, mk)) !== ck || ck.requested || this.request(ck, 0), this.videoDue === xk && (this.videoDue = null)
        }));
        this.videoDue = xk
      }
      async takeDom(kk) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, kk);
        const mk = this.dom;
        if ((null === mk || void 0 === mk ? void 0 : mk.sequence) !== kk) return;
        this.dom = null;
        const Gk = await mk.upload;
        return void 0 !== Gk && Lm(Gk, this.nowMs()) ? Gk.upload : void 0
      }
      async get(kk, mk, Gk, Qk, hk) {
        const ck = this.segment(kk, mk, Gk, hk),
          xk = ck.requests.find((kk => Qk >= kk.first && Qk < kk.end));
        if (void 0 === this.valid(ck, Qk) && void 0 !== xk) {
          const kk = await xk.answer.catch((() => null));
          if (null !== kk && "rejected" in kk) return kk
        }
        let Hk = this.valid(ck, Qk);
        if (void 0 === Hk) {
          const kk = await this.request(ck, Qk).answer;
          if ("rejected" in kk) return kk;
          Hk = kk[0]
        }
        return Hk
      }
      takeTelemetry(kk) {
        const mk = this.telemetry;
        if ((null === mk || void 0 === mk ? void 0 : mk.sequence) === kk) return this.telemetry = null, Lm(mk.held, this.nowMs()) ? mk.held.target : void 0
      }
      peek(kk, mk, Gk) {
        const Qk = this.segments.get(im(kk, mk));
        return void 0 === Qk ? void 0 : this.valid(Qk, Gk)
      }
      expire(kk, mk, Gk) {
        const Qk = this.segments.get(im(kk, mk)),
          hk = null === Qk || void 0 === Qk ? void 0 : Qk.held.get(Gk);
        if (void 0 !== Qk && void 0 !== hk)
          for (const [ck, xk] of Qk.held) xk.expiresAtMs <= hk.expiresAtMs && Qk.held.delete(ck)
      }
      stop() {
        this.stopped = !0
      }
      forget(kk, mk) {
        this.segments.delete(im(kk, mk))
      }
      segment(kk, mk, Gk, Qk) {
        const hk = im(kk, mk);
        let ck = this.segments.get(hk);
        return void 0 === ck && (ck = {
          kind: kk,
          sequence: mk,
          contentType: Gk,
          slots: Qk,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(hk, ck)), ck
      }
      valid(kk, mk) {
        const Gk = kk.held.get(mk);
        return void 0 !== Gk && Lm(Gk, this.nowMs()) ? Gk.target : void 0
      }
      telemetryToAskFor() {
        const kk = this.nextTelemetrySequence(),
          mk = this.telemetry;
        return this.telemetryAsked === kk || null !== mk && mk.sequence === kk && Lm(mk.held, this.nowMs()) ? null : kk
      }
      domToAskFor() {
        var kk;
        const mk = this.queuedDomAfter(this.domTaken);
        return null === mk || mk.sequence === (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) ? null : mk
      }
      request(kk, mk) {
        const Gk = mk < kk.slots.count ? kk.slots.count : mk + 1,
          Qk = this.nowMs();
        kk.requested = !0;
        const hk = "video" === kk.kind ? this.telemetryToAskFor() : null;
        null !== hk && (this.telemetryAsked = hk);
        const ck = "video" === kk.kind ? this.domToAskFor() : null,
          xk = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: kk.kind,
            sequence: kk.sequence,
            contentType: kk.contentType,
            parts: {
              first: mk,
              count: Gk - mk,
              maxBytes: kk.slots.maxBytes
            },
            ...null === hk ? {} : {
              nextTelemetry: {
                sequence: hk,
                maxBytes: Rm
              }
            },
            ...null === ck ? {} : {
              dom: ck
            }
          });
        if (null !== ck) {
          const kk = xk.then((kk => {
            if ("rejected" in kk || void 0 === kk.domUpload) return;
            const {
              expiresInSecs: mk,
              ...Gk
            } = kk.domUpload;
            return {
              upload: Gk,
              expiresAtMs: Qk + 1e3 * mk
            }
          }), (() => {
            var kk;
            (null === (kk = this.dom) || void 0 === kk ? void 0 : kk.sequence) === ck.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: ck.sequence,
            upload: kk
          }
        }
        const Hk = xk.then((Gk => {
            var ck, xk;
            if ("rejected" in Gk) return Gk;
            const Hk = Qk + 1e3 * Gk.expiresInSecs;
            Gk.targets.forEach(((Gk, Qk) => {
              kk.held.set(mk + Qk, {
                target: Gk,
                expiresAtMs: Hk
              })
            }));
            return null !== hk && hk >= this.nextTelemetrySequence() && (null !== (ck = null === (xk = this.telemetry) || void 0 === xk ? void 0 : xk.sequence) && void 0 !== ck ? ck : -1) <= hk && void 0 !== Gk.telemetryTarget && (this.telemetry = {
              sequence: hk,
              held: {
                target: Gk.telemetryTarget,
                expiresAtMs: Hk
              }
            }), Gk.targets
          })),
          Jk = {
            first: mk,
            end: Gk,
            answer: Hk
          };
        kk.requests.push(Jk);
        const dk = () => {
          kk.requests.splice(kk.requests.indexOf(Jk), 1), null !== hk && this.telemetryAsked === hk && (this.telemetryAsked = null)
        };
        return Hk.then(dk, dk), Jk
      }
    }

    function Lm(kk, mk) {
      return kk.expiresAtMs - 6e4 > mk
    }

    function im(kk, mk) {
      return `${kk}:${mk}`
    }
    const Im = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Tm(kk) {
      return new Promise((mk => {
        const Gk = () => {
            clearTimeout(Qk), window.removeEventListener("online", Gk), mk()
          },
          Qk = setTimeout(Gk, kk);
        window.addEventListener("online", Gk)
      }))
    }
    const Sm = ["video", "dom"],
      um = "video",
      Dm = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      am = "an earlier part of its segment was dropped",
      wm = new Set([403, 408, 409, 429]),
      Em = new Set(["RequestTimeout", "IncompleteBody"]);
    class Ym {
      constructor(kk, mk, Gk, Qk) {
        this.transport = kk, this.uploadToken = mk, this.options = Gk, this.callbacks = Qk, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Pm(kk, mk, (() => {
          var kk;
          return null !== (kk = this.nextSequence.get("telemetry")) && void 0 !== kk ? kk : 0
        }), (kk => {
          const mk = this.queue.find((mk => "dom" === mk.kind && mk.sequence > kk));
          return void 0 === mk ? null : {
            sequence: mk.sequence,
            byteLength: mk.bytes.byteLength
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
        return this.queue.map((kk => {
          let {
            kind: mk,
            sequence: Gk,
            meta: Qk
          } = kk;
          return {
            kind: mk,
            sequence: Gk,
            meta: Qk
          }
        }))
      }
      openSegment(kk, mk, Gk, Qk) {
        const hk = this.takeSequence(kk);
        return this.prefetchTargets(kk, hk, mk, Gk, Qk), hk
      }
      prefetchTargets(kk, mk, Gk, Qk, hk) {
        this.stopped || this.targets.prefetch(kk, mk, Gk, Qk, hk)
      }
      peekTarget(kk, mk, Gk) {
        return this.targets.peek(kk, mk, Gk)
      }
      closeSegment(kk, mk) {
        this.targets.forget(kk, mk), kk === um && this.brokenSegments.delete(mk)
      }
      enqueue(kk) {
        var mk, Gk, Qk;
        const hk = null !== (mk = null !== (Gk = null === (Qk = kk.part) || void 0 === Qk ? void 0 : Qk.sequence) && void 0 !== Gk ? Gk : kk.sequence) && void 0 !== mk ? mk : null;
        if (this.stopped) return this.callbacks.onDropped(kk, "uploader stopped", hk), null;
        if (null !== hk && kk.kind === um && this.brokenSegments.has(hk)) return this.callbacks.onDropped(kk, am, hk), null;
        "still" === kk.kind && this.removeQueued(kk.kind);
        const ck = {
            ...kk,
            sequence: null !== hk && void 0 !== hk ? hk : this.takeSequence(kk.kind)
          },
          xk = this.queue.findIndex(((mk, Gk) => (Gk > 0 || !this.uploadInFlight) && Dm[mk.kind] > Dm[kk.kind]));
        return this.queue.splice(-1 === xk ? this.queue.length : xk, 0, ck), this.queuedBytes += kk.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(ck) ? ck.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const kk of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= kk.bytes.byteLength, this.callbacks.onDropped(kk, "uploader stopped", kk.sequence)
      }
      takeSequence(kk) {
        var mk;
        const Gk = null !== (mk = this.nextSequence.get(kk)) && void 0 !== mk ? mk : 0;
        return this.nextSequence.set(kk, Gk + 1), Gk
      }
      removeQueued(kk) {
        for (let mk = this.queue.length - 1; mk >= (this.uploadInFlight ? 1 : 0); mk--)
          if (this.queue[mk].kind === kk) {
            const [kk] = this.queue.splice(mk, 1);
            this.queuedBytes -= kk.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const kk of Sm)
          for (const mk of [!1, !0])
            for (let Gk = this.uploadInFlight ? 1 : 0; Gk < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const Qk = this.queue[Gk];
              if (Qk.kind !== kk || !0 === Qk.dropLast && !mk) {
                Gk++;
                continue
              }
              const [hk] = this.queue.splice(Gk, 1);
              this.queuedBytes -= hk.bytes.byteLength, this.callbacks.onDropped(hk, "backlog over cap", hk.sequence), this.segmentBroken(hk)
            }
      }
      segmentBroken(kk) {
        if (void 0 !== kk.part && kk.kind === um) {
          this.brokenSegments.add(kk.sequence);
          for (let mk = this.queue.length - 1; mk >= (this.uploadInFlight ? 1 : 0); mk--) {
            const Gk = this.queue[mk];
            Gk.kind === um && void 0 !== Gk.part && Gk.sequence === kk.sequence && (this.queue.splice(mk, 1), this.queuedBytes -= Gk.bytes.byteLength, this.callbacks.onDropped(Gk, am, Gk.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const kk = this.queue[0];
            this.uploadInFlight = !0;
            const mk = await this.upload(kk);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= kk.bytes.byteLength, "uploaded" !== mk.type ? (this.callbacks.onDropped(kk, mk.reason, kk.sequence), this.segmentBroken(kk), "refused" !== mk.type || this.stopped || "telemetry" !== kk.kind || (console.warn(`Session replay uploads refused (${mk.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(mk.reason))) : this.callbacks.onUploaded(kk, kk.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(kk) {
        let mk = null,
          Gk = 0;
        for (let hk = 1;; hk++) {
          try {
            if (null === mk) {
              const Gk = await this.requestTarget(kk);
              if ("rejected" in Gk) {
                if (!Gk.retryable) return {
                  type: "refused",
                  reason: Gk.reason
                };
                throw new Error(`rejected for now: ${Gk.reason}`)
              }
              mk = Gk
            }
            try {
              "put" === mk.type ? await this.transport.put(mk.url, kk.bytes, kk.contentType, mk.ifNoneMatch) : await this.transport.post(mk.target, kk.bytes, kk.contentType)
            } catch (Qk) {
              if (Qk instanceof km.d && null !== Qk.status && Qk.status < 500 && !wm.has(Qk.status) && (null === Qk.storageCode || !Em.has(Qk.storageCode))) return console.warn(`Session replay ${kk.kind} segment ${kk.sequence} refused by storage:`, Qk), {
                type: "dropped",
                reason: Qk.message
              };
              throw Qk
            }
            return {
              type: "uploaded"
            }
          } catch (Qk) {
            const hk = Qk instanceof Error ? Qk.message : String(Qk),
              ck = void 0 === kk.part ? "" : ` part ${kk.part.index}`;
            if (console.warn(`Session replay ${kk.kind} segment ${kk.sequence}${ck} upload failed:`, Qk), Qk instanceof km.d && (403 === Qk.status && (mk = null, void 0 !== kk.part && this.targets.expire(kk.kind, kk.sequence, kk.part.index)), ++Gk >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: hk
            }
          }
          const ck = Math.min(3e4, this.options.baseBackoffMs * 2 ** (hk - 1));
          if (await this.options.wait(ck * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(kk) {
        const {
          part: mk
        } = kk;
        if (void 0 !== mk) {
          const Gk = await this.targets.get(kk.kind, kk.sequence, kk.contentType, mk.index, mk.slots);
          return "rejected" in Gk ? Gk : {
            type: "post",
            target: Gk
          }
        }
        const Gk = "dom" === kk.kind ? await this.targets.takeDom(kk.sequence) : void 0;
        if (void 0 !== Gk) return {
          type: "put",
          url: Gk.uploadUrl,
          ifNoneMatch: Gk.ifNoneMatch
        };
        const Qk = "telemetry" === kk.kind && kk.bytes.byteLength <= Rm ? this.targets.takeTelemetry(kk.sequence) : void 0;
        if (void 0 !== Qk) return {
          type: "post",
          target: Qk
        };
        const hk = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: kk.kind,
          sequence: kk.sequence,
          contentType: kk.contentType,
          byteLength: kk.bytes.byteLength
        });
        return "rejected" in hk ? hk : {
          type: "put",
          url: hk.uploadUrl,
          ifNoneMatch: hk.ifNoneMatch
        }
      }
    }

    function Om(kk) {
      return 8 + kk
    }
    class Km {
      constructor(kk, mk, Gk, Qk, hk) {
        let ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = kk, this.slots = mk, this.manifest = Gk, this.journal = Qk, this.cut = hk, this.joiner = ck, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(kk, mk) {
        switch (kk.type) {
          case "videoSegmentOpened": {
            var Gk, Qk;
            if (null !== (Gk = this.joiner) && void 0 !== Gk && Gk.accepting) {
              var hk;
              const mk = this.uploader.takeSequence("video");
              this.joiner.open(kk.journalId, mk), this.openJournalId = kk.journalId, null === (hk = this.journal) || void 0 === hk || hk.videoQueued(kk.journalId, mk);
              break
            }
            const ck = this.uploader.openSegment("video", "video/mp4", this.slots, mk);
            this.segments.set(kk.journalId, {
              sequence: ck,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = kk.journalId, null === (Qk = this.journal) || void 0 === Qk || Qk.videoQueued(kk.journalId, ck);
            break
          }
          case "videoPart": {
            var ck;
            if (null !== (ck = this.joiner) && void 0 !== ck && ck.owns(kk.journalId)) {
              const {
                index: mk,
                bytes: Gk,
                meta: Qk,
                completeUntilUs: hk,
                completeUntilIndex: ck
              } = kk;
              this.joiner.addPart(kk.journalId, {
                index: mk,
                bytes: Gk,
                meta: Qk,
                completeUntilUs: hk,
                completeUntilIndex: ck
              });
              break
            }
            const mk = this.segments.get(kk.journalId);
            void 0 !== mk && this.enqueuePart(kk.journalId, mk.sequence, kk);
            break
          }
          case "videoSegmentClosed": {
            var xk;
            if (null !== (xk = this.joiner) && void 0 !== xk && xk.owns(kk.journalId)) {
              var Hk;
              if (this.openJournalId === kk.journalId && (this.openJournalId = null), kk.parts > 0) this.joiner.close(kk.journalId, kk.parts);
              else this.joiner.forget(kk.journalId), null === (Hk = this.journal) || void 0 === Hk || Hk.videoSettled(kk.journalId);
              break
            }
            const mk = this.segments.get(kk.journalId);
            if (void 0 === mk) break;
            mk.totalParts = kk.parts, this.openJournalId === kk.journalId && (this.openJournalId = null), this.maybeDone(kk.journalId, mk);
            break
          }
        }
      }
      joinedStored(kk, mk, Gk) {
        this.manifest.setVideoSegment(mk, Gk.meta, null), this.storedWhole.set(mk, kk)
      }
      joinedHandedBack(kk, mk, Gk, Qk) {
        const hk = {
          sequence: mk,
          settledParts: 0,
          totalParts: Qk,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(kk, hk), this.uploader.prefetchTargets("video", mk, "video/mp4", this.slots);
        for (const ck of Gk) this.enqueuePart(kk, mk, ck)
      }
      enqueuePart(kk, mk, Gk) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Gk.bytes,
          meta: {
            type: "video",
            meta: Gk.meta,
            journalId: kk,
            index: Gk.index,
            completeUntilUs: Gk.completeUntilUs,
            completeUntilIndex: Gk.completeUntilIndex
          },
          part: {
            sequence: mk,
            index: Gk.index,
            slots: this.slots
          }
        })
      }
      landed(kk, mk) {
        if (null !== kk.completeUntilUs && kk.meta.endMs > kk.meta.startMs) {
          var Gk, Qk;
          const hk = this.segments.get(kk.journalId);
          void 0 !== hk && (hk.landedParts = kk.index + 1), this.manifest.setVideoSegment(mk, kk.meta, kk.index + 1), null === (Gk = this.journal) || void 0 === Gk || Gk.videoPartLanded(kk.journalId, {
            partsLanded: kk.index + 1,
            completeUntilUs: kk.completeUntilUs,
            meta: kk.meta
          }, null !== (Qk = kk.completeUntilIndex) && void 0 !== Qk ? Qk : 0)
        }
        this.settled(kk)
      }
      dropped(kk) {
        this.settled(kk), kk.journalId === this.openJournalId && kk.journalId !== this.cutJournalId && (this.cutJournalId = kk.journalId, this.cut())
      }
      listed(kk, mk) {
        if (null !== mk)
          for (const [Qk, hk] of this.segments) hk.sequence === kk && (hk.listedParts = Math.max(hk.listedParts, mk), this.maybeDone(Qk, hk));
        else {
          const mk = this.storedWhole.get(kk);
          var Gk;
          void 0 !== mk && (this.storedWhole.delete(kk), null === (Gk = this.journal) || void 0 === Gk || Gk.videoSettled(mk))
        }
      }
      settled(kk) {
        const mk = this.segments.get(kk.journalId);
        void 0 !== mk && (mk.settledParts++, this.maybeDone(kk.journalId, mk))
      }
      maybeDone(kk, mk) {
        if (null === mk.totalParts || mk.settledParts < mk.totalParts) return;
        const Gk = mk.listedParts >= mk.landedParts;
        var Qk, hk;
        mk.uploaded || (mk.uploaded = !0, this.uploader.closeSegment("video", mk.sequence), Gk || null === (Qk = this.journal) || void 0 === Qk || Qk.videoUploaded(kk));
        Gk && (this.segments.delete(kk), null === (hk = this.journal) || void 0 === hk || hk.videoSettled(kk))
      }
    }
    var bm = Gk(7279),
      tm = Gk(7267),
      Bm = Gk(7248);
    const Nm = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Wm = 64, Vm = Ik.m, 9 + Wm * Om(Vm))
    };
    var Wm, Vm;
    const zm = {
        msPerSecond: ck.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: ck.desktop.captureFrameCostFloorMs
      },
      Am = {
        count: 1,
        maxBytes: Nm.maxBytes
      };
    class ym {
      constructor(kk, mk) {
        this.deps = kk, this.videoStatus = mk, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new lm({
          onFirstCanvas: kk => {
            void 0 === kk.noVideo ? this.attachToCanvas(kk) : (0, tm.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = kk.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: kk => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== kk.noVideo ? this.videoUnavailable(kk.noVideo) : null !== this.capture && (this.capture.start(kk), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: kk => {
            this.postToWorker({
              type: "resize",
              cssSize: kk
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
      attachToCanvas(kk) {
        const mk = this.deps.videoConfig;
        let Gk = null,
          Qk = "video";
        if ("recorded_stills" === this.videoStatus ? (Gk = () => {
            this.startStills(kk)
          }, Qk = "stills") : "no_game" === this.videoStatus && null !== mk && (Gk = () => {
            this.startVideo(kk, mk), this.setVideoStatus("not_filmed", null)
          }), null !== Gk) try {
          Gk()
        } catch (hk) {
          console.warn(`Session replay couldn't start its ${Qk}; recording DOM and events without it.`, hk), this.videoUnavailable(`${Qk} couldn't start: ${hk instanceof Error?hk.message:String(hk)}`)
        }
      }
      startVideo(kk, mk) {
        var Gk, Qk, hk;
        const ck = new Zm,
          xk = (0, Ik.r)(mk),
          Hk = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Jk = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => dk), Hk),
          dk = new Km(this.deps.uploader, xk, this.deps.manifest, this.deps.journal, Hk, Jk);
        this.beginCapture(ck, dk), this.joiner = Jk, this.deps.debug.joiner = null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.stats) && void 0 !== Gk ? Gk : null;
        const Zk = (0, Bk.getOperatingSystem)(),
          jk = (0, tk.c)();
        this.postToWorker({
          type: "init",
          videoConfig: mk,
          partPlan: {
            ...xk,
            partDurationMs: mk.partDurationMs,
            keyframeIntervalMs: mk.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: mk.softwareEncoderPlatforms.includes(Zk),
            preferQualityLatency: "ios" === Zk
          },
          journalRecordingId: null !== (Qk = null === (hk = this.deps.journal) || void 0 === hk ? void 0 : hk.recordingId) && void 0 !== Qk ? Qk : null
        });
        const Mk = function(kk, mk, Gk, Qk) {
          const hk = Qk && kk.streamGrabEngines.includes(Gk) ? "stream" : kk.videoFrameGrabPlatforms.includes(mk) ? "videoFrame" : "bitmap";
          return {
            path: hk,
            frameCostFloorMs: Math.max(kk.captureFrameCostFloorMs, "stream" === hk ? 2.5 : 0, "ios" === mk ? 3.5 : 0)
          }
        }(mk, Zk, jk, Xm.isSupported() && !kk.renderer.endsWith("webgpu"));
        this.capture = new Um(ck, mk.maxFps, {
          msPerSecond: mk.captureBudgetMsPerSecond,
          frameCostFloorMs: Mk.frameCostFloorMs
        }, {
          path: Mk.path,
          maxMacroblocks: mk.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: Bm.n
        }), this.capture.start(kk)
      }
      startStills(kk) {
        const mk = new Zm,
          Gk = new Km(this.deps.uploader, Am, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(mk, Gk), this.postToWorker({
          type: "stillsInit",
          plan: Nm
        }), this.capture = new Um(mk, 2, zm, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: kk => {
            this.endVideo(), this.videoStopped("stopped_error", kk)
          },
          pausedChanged: Bm.n
        }), this.capture.start(kk)
      }
      beginCapture(kk, mk) {
        kk.onmessage = kk => {
          this.onWorkerMessage(kk.data, mk)
        }, kk.onerror = mk => {
          console.error("Session replay video worker error.", mk.message), this.worker === kk && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${mk.message||"it didn't load"}`))
        }, this.worker = kk, this.uploads = mk, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(kk, mk, Gk) {
        return new om(kk, this.deps.recording.uploadToken, new Gm(kk.url), {
          stored: (kk, Gk, Qk) => {
            mk().joinedStored(kk, Gk, Qk), this.deps.pageExit.segmentLanded()
          },
          handBack: (kk, Gk, Qk, hk) => {
            mk().joinedHandedBack(kk, Gk, Qk, hk)
          },
          cut: Gk
        }, {
          wait: Tm,
          nowMs: Date.now,
          maxHeldBytes: pm[this.deps.platformType]
        })
      }
      onWorkerMessage(kk, mk) {
        var Gk, Qk, hk, ck;
        switch (kk.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), mk.onWorkerMessage(kk, "videoSegmentOpened" === kk.type ? null === (Gk = this.deps.dom()) || void 0 === Gk ? void 0 : Gk.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(kk, document.hidden);
            break;
          case "stats":
            hk = this.deps.debug, ck = kk.stats, hk.workerStats.push(ck), hk.workerStats.length > 120 && hk.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(kk.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = kk.level, null === (Qk = this.capture) || void 0 === Qk || Qk.setMaxFps(kk.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, vk.e)(),
              level: kk.level,
              maxFps: kk.maxFps,
              reason: kk.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${kk.level} (${kk.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(kk.reason)
        }
      }
      videoUnavailable(kk) {
        var mk, Gk;
        null === (mk = this.capture) || void 0 === mk || mk.stop(), this.capture = null, null === (Gk = this.worker) || void 0 === Gk || Gk.terminate(), this.worker = null, this.videoStopped("stopped_error", kk)
      }
      videoStopped(kk, mk) {
        (0, tm.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = mk, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, mk))
      }
      setVideoStatus(kk, mk) {
        this.videoStatus = kk, (0, tm.q)(kk) || (0, bm.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Bm.p)(kk, mk)
      }
      maybeLogStats(kk) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const mk = Math.round(1e3 * kk.encodedFrames / kk.windowMs);
        console.warn(`Session replay stats: ${mk} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
      }
      onCellular() {
        (0, tm.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var kk;
        null === (kk = this.capture) || void 0 === kk || kk.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const mk = this.worker;
        this.worker = null, setTimeout((() => {
          null === mk || void 0 === mk || mk.terminate()
        }), 15e3)
      }
      postToWorker(kk) {
        var mk;
        null === (mk = this.worker) || void 0 === mk || mk.postMessage(kk)
      }
    }
    const Fm = 3 * Dk.b / 4,
      fm = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var rm = Gk(42843);
    const sm = {
        count: 1,
        maxBytes: Ik.m
      },
      kG = "image/jpeg";
    class mG {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Dk.e;
        this.uploader = kk, this.manifest = mk, this.relay = Gk, this.keepalive = Qk, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(kk, mk) {
        let {
          bytes: Gk,
          small: Qk,
          atMs: hk
        } = kk;
        const ck = Gk.byteLength <= sm.maxBytes ? Gk : Qk;
        null !== ck && (this.latest = {
          bytes: ck,
          small: Qk,
          atMs: hk
        }, mk && this.upload())
      }
      upload() {
        var kk, mk;
        const Gk = this.latest;
        if (this.stopped || null === Gk || Gk.atMs <= (null !== (kk = null === (mk = this.queued) || void 0 === mk ? void 0 : mk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const Qk = this.takeSequence();
        this.queued = {
          atMs: Gk.atMs,
          sequence: Qk
        }, this.uploader.enqueue({
          kind: "still",
          contentType: kG,
          bytes: Gk.bytes,
          meta: {
            type: "still",
            atMs: Gk.atMs,
            sequence: Qk
          },
          part: {
            sequence: Qk,
            index: 0,
            slots: sm
          }
        })
      }
      landed(kk) {
        this.manifest.setStill(kk.atMs, kk.sequence), this.uploader.closeSegment("still", kk.sequence)
      }
      dropped(kk) {
        this.uploader.closeSegment("still", kk.sequence)
      }
      beacon() {
        var kk, mk, Gk, Qk;
        const hk = this.latest;
        if (this.stopped || null === hk || hk.atMs <= (null !== (kk = null === (mk = this.manifest.contents.still) || void 0 === mk ? void 0 : mk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
        const ck = (null === (Gk = this.queued) || void 0 === Gk ? void 0 : Gk.atMs) === hk.atMs ? this.queued : null;
        if (null !== ck && this.keepalive.isInFlight(kG)) return void this.manifest.setStill(hk.atMs, ck.sequence);
        const xk = null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.sequence) && void 0 !== Qk ? Qk : this.nextSequence,
          Hk = this.uploader.peekTarget("still", xk, 0);
        if (void 0 !== Hk)
          for (const Jk of [hk.bytes, hk.small])
            if (null !== Jk && this.sendBeacon(Hk, Jk)) return null === ck && this.takeSequence(), void this.manifest.setStill(hk.atMs, xk)
      }
      sendBeacon(kk, mk) {
        var Gk, Qk;
        const hk = null !== (Gk = null === (Qk = this.relay) || void 0 === Qk ? void 0 : Qk.beacon({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, mk, kG, this.keepalive)) && void 0 !== Gk ? Gk : null;
        if (null !== hk) return hk;
        const {
          form: ck,
          byteLength: xk
        } = (0, rm.h)(kk, mk, kG);
        return this.keepalive.sendUploadBeacon(kk.url, ck, xk)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const kk = this.nextSequence++;
        return this.prefetchNext(), kk
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, kG, sm)
      }
    }
    var GG = Gk(7254),
      QG = Gk(42847),
      hG = Gk(42850),
      cG = Gk(42862),
      xG = Gk(9653),
      HG = Gk(9655);

    function JG(kk) {
      return 50 * Math.floor(kk / 50)
    }
    class dG {
      constructor() {
        this.writer = new xG.d((0, vk.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(kk, mk, Gk) {
        null !== kk && (this.setActionBits(kk.getActionBits(), (0, vk.e)()), this.setPointerLocked(kk.isPointerLocked(), (0, vk.e)()), this.unsubscribers.push(kk.onKey(((kk, mk, Qk, hk, ck, xk) => {
          const Hk = (0, HG.h)(kk);
          ck || !Gk ? this.writer.writeKey(JG(xk), Hk, mk, Qk, hk) : 0 !== Hk && null === (0, HG.k)(kk) && this.writer.writeKey(JG(xk), 0, mk, Qk, hk)
        })), kk.onActions(((kk, mk) => {
          this.setActionBits(kk, mk)
        })), kk.onPointerLock(((kk, mk) => {
          this.setPointerLocked(kk, mk)
        })))), this.unsubscribers.push((0, gm.S)((() => {
          const kk = (0, gm.h)();
          this.writer.writeFrame((0, vk.e)() - kk, kk), this.framesSinceFpsSample++, mk()
        })))
      }
      writeState(kk, mk) {
        this.writer.writeState((0, vk.e)(), {
          backingWidth: kk.canvas.width,
          backingHeight: kk.canvas.height,
          cssWidth: kk.cssWidth,
          cssHeight: kk.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: kk.renderer,
          pingMs: kk.pingMs,
          hidden: mk,
          qualityLevel: kk.qualityLevel
        })
      }
      writeEvent(kk) {
        this.writer.writeEvent((0, vk.e)(), kk)
      }
      sampleFps() {
        const kk = performance.now(),
          mk = kk - this.lastFpsSampleMs,
          Gk = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = kk, this.framesSinceFpsSample = 0, 0 === Gk || mk <= 0 ? null : 1e3 * Gk / mk
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const kk = this.writer.chunkStartMs,
          mk = (0, vk.e)(),
          Gk = this.writer.takeChunk(mk);
        return 0 !== this.actionBits && this.writer.writeActions(mk, this.actionBits), this.pointerLocked && this.writer.writeEvent(mk, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Gk,
          startMs: kk,
          endMs: mk
        }
      }
      stop() {
        for (const kk of this.unsubscribers) kk();
        this.unsubscribers = []
      }
      setPointerLocked(kk, mk) {
        kk !== this.pointerLocked && (this.pointerLocked = kk, this.writer.writeEvent(mk, kk ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(kk, mk) {
        kk !== this.actionBits && (this.actionBits = kk, this.writer.writeActions(JG(mk), kk))
      }
    }
    var ZG = Gk(42871);
    class jG {
      constructor(kk, mk) {
        var Gk;
        this.recording = kk, this.telemetry = new dG, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const Qk = mk.dryRun ? null : null !== (Gk = kk.partJoiner) && void 0 !== Gk ? Gk : null,
          hk = null === Qk ? null : (0, sk.h)(Qm(Qk)),
          xk = mk.dryRun ? new rm.c : new rm.g((0, uk.c)().segmentUploadUrl, {
            relay: hk
          }),
          Hk = mk.dryRun ? function(kk) {
            var mk, Gk, Qk, hk;
            const xk = ck[kk],
              Hk = Ak("replayLowMemoryFps");
            return {
              ...xk,
              maxFps: null !== (mk = Ak("replayMaxFps")) && void 0 !== mk ? mk : xk.maxFps,
              maxMacroblocks: null !== (Gk = Ak("replayMaxMacroblocks")) && void 0 !== Gk ? Gk : xk.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (Qk = Ak("replayCaptureBudgetMs")) && void 0 !== Qk ? Qk : xk.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (hk = Ak("replayCaptureCostFloorMs")) && void 0 !== hk ? hk : xk.captureFrameCostFloorMs,
              softwareEncoderPlatforms: yk("replayEncoder", "software", "hardware", xk.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: yk("replayGrab", "videoFrame", "bitmap", xk.videoFrameGrabPlatforms),
              streamGrabEngines: Fk(xk.streamGrabEngines),
              lowMemoryVideo: null === Hk ? xk.lowMemoryVideo : {
                ...xk.lowMemoryVideo,
                maxFps: Hk
              }
            }
          }(mk.platformType) : kk.videoConfig && (dk = kk.videoConfig, Zk = mk.platformType, {
            ...ck[Zk],
            ...dk
          });
        var dk, Zk;
        const jk = (0, tm.d)(Hk);
        this.videoConfig = Hk && (0, tm.k)(Hk), (0, bm.m)((0, tm.q)(jk) ? "video" : "dom_only", kk), this.manifest = new Ok(kk.recordingId, kk.uploadToken, !mk.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: kk.expiresAtMs - 6e4,
          onSend: kk => {
            var mk;
            null === (mk = this.journal) || void 0 === mk || mk.manifestSent(kk)
          },
          onListed: kk => {
            let {
              list: mk,
              value: Gk
            } = kk;
            var Qk, hk;
            if ("videoSegments" === mk) null === (Qk = this.video.uploads) || void 0 === Qk || Qk.listed(Gk.sequence, null !== (hk = Gk.parts) && void 0 !== hk ? hk : null);
            else if ("telemetrySegments" === mk) {
              var ck;
              null === (ck = this.journal) || void 0 === ck || ck.telemetrySettled(Gk.sequence)
            } else {
              var xk;
              null === (xk = this.journal) || void 0 === xk || xk.domSettled(Gk.sequence)
            }
          }
        }), !mk.dryRun && cG.b.supported && (this.journal = new xm(new cG.b, kk, this.manifest.contents, (0, uk.c)())), this.debug = function() {
          const kk = {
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
          return window.sessionReplayDebug = kk, kk
        }(), this.uploader = new Ym(xk, kk.uploadToken, {
          ...Im,
          maxBacklogBytes: fm[mk.platformType],
          wait: Tm
        }, {
          onUploaded: (kk, mk) => {
            var Gk;
            this.debug.uploadedBytesByKind[kk.kind] = (null !== (Gk = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== Gk ? Gk : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, mk, kk.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (kk, mk, Gk) => {
            var Qk;
            if (console.warn(`Session replay dropped a ${kk.kind} segment: ${mk}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Qk = this.video.uploads) || void 0 === Qk || Qk.dropped(kk.meta);
            else if ("still" === kk.meta.type) this.stills.dropped(kk.meta);
            else if ("telemetry" === kk.meta.type && null !== Gk) {
              var hk;
              null === (hk = this.journal) || void 0 === hk || hk.telemetrySettled(Gk)
            } else if ("dom" === kk.meta.type && null !== Gk) {
              var ck;
              null === (ck = this.journal) || void 0 === ck || ck.domSettled(Gk)
            }
          },
          onStopped: kk => {
            this.stop(`uploads refused: ${kk}`)
          }
        }), this.stills = new mG(this.uploader, this.manifest, hk), this.pageExit = new Hm({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var kk, mk;
            null === (kk = this.dom) || void 0 === kk || kk.cut(), null === (mk = this.dom) || void 0 === mk || mk.cutAfterNextBatch()
          },
          postToWorker: kk => {
            this.video.postToWorker(kk)
          },
          writeEvent: kk => {
            this.telemetry.writeEvent(kk)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var kk;
            null === (kk = this.video.joiner) || void 0 === kk || kk.releaseAll()
          }
        }), this.video = new ym({
          recording: kk,
          videoConfig: this.videoConfig,
          joinerAccess: Qk,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: mk.dryRun ? {
            logStats: !0 === Wk.j.getItem("replayLogStats")
          } : zk,
          platformType: mk.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, jk);
        const Mk = mk.dryRun ? function() {
          var kk;
          const mk = null !== (kk = (0, Vk.h)() ? Nk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : Wk.j.getItem("replayPostHogHost");
          return "string" === typeof mk && mk.length > 0 ? {
            apiHost: mk,
            projectApiKey: "dry-run"
          } : null
        }() : kk.posthog;
        if (this.ownFpsMonitor = null === Mk ? new ZG.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Jk.l.subscribe("sessionReplayLowFps", (kk => {
            let {
              low: mk
            } = kk;
            this.isStopped || this.onLowFps(mk)
          })), Jk.l.subscribe("sessionReplayStayProgress", (kk => {
            !this.isStopped && this.manifest.updateCurrentStay(kk) && this.manifest.sendSoon()
          })), Jk.l.subscribe("sessionReplayGameQuit", (kk => {
            let {
              reasons: mk,
              gameName: Gk
            } = kk;
            mk.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Gk) && this.pageExit.sendManifest()
          })), null !== mk.currentGame && (this.listStay(mk.currentGame), Jk.l.Ij("sessionReplayStayOpened", mk.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== Mk) {
          const Gk = new Lk(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: kk => this.isStopped || this.pageExit.isHiding || document.hidden && !kk
          }, this.journal, new ik.e, mk.dryRun ? null : new bk(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Gk, (0, Bm.e)({
            recording: kk,
            posthog: Mk,
            videoStatus: this.video.videoStatus,
            dryRun: mk.dryRun,
            timelineJournal: this.journal,
            onDomBatch: kk => {
              Gk.add(kk)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var kk, mk;
        return null !== (kk = null === (mk = this.videoConfig) || void 0 === mk ? void 0 : mk.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(kk) {
        const {
          lobbyName: mk,
          ...Gk
        } = kk;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === mk ? Gk : {
          ...Gk,
          lobbyName: mk
        })
      }
      gameJoined(kk) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(kk), Jk.l.Ij("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(kk, mk) {
        this.isStopped || (this.manifest.addCreatorGrant(kk, mk), this.manifest.send())
      }
      onLowFps(kk) {
        this.lowFpsOpen = kk, kk && this.manifest.flagCurrentGame("lowFps")
      }
      start(kk) {
        const mk = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var kk;
          this.flushTelemetry(), null === (kk = this.dom) || void 0 === kk || kk.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(mk), this.telemetry.attach((0, hG.b)(), (() => {
          var kk;
          null === (kk = this.video.capture) || void 0 === kk || kk.onAfterRender()
        }), (0, xk.t)(this.recording));
        for (const Gk of ["error", "unhandledrejection"]) window.addEventListener(Gk, (kk => {
          (0, QG.d)(kk) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: mk
        });
        (0, tm.h)((() => {
          this.video.onCellular()
        }), mk), null !== this.journal && (0, GG.e)(mk)
      }
      stop(kk) {
        var mk, Gk;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
          for (const kk of this.timers) clearTimeout(kk);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Bm.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (mk = this.dom) || void 0 === mk || mk.cut(), null === (Gk = this.dom) || void 0 === Gk || Gk.close(), this.video.endVideo(), this.manifest.send(), (0, bm.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var kk, mk;
        const Gk = this.video.canvasWatch.check();
        if (null === Gk) return;
        const {
          cssSize: Qk
        } = this.video.canvasWatch, hk = (0, Hk.f)();
        this.telemetry.writeState({
          canvas: null !== (kk = Gk.backing) && void 0 !== kk ? kk : Gk.canvas,
          cssWidth: Qk.width,
          cssHeight: Qk.height,
          renderer: Gk.renderer,
          pingMs: hk,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Fm && this.flushTelemetry();
        const ck = this.telemetry.sampleFps(),
          xk = document.hidden ? null : ck;
        if (null === (mk = this.ownFpsMonitor) || void 0 === mk || mk.addSample(xk, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: xk,
            pingMs: hk
          }), null !== this.video.capture) {
          const {
            averageMs: kk,
            fps: mk,
            grabPath: Gk
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: kk,
            budgetFps: mk,
            grabPath: Gk
          }
        }
      }
      onSegmentUploaded(kk, mk, Gk) {
        var Qk;
        if ("video" === kk.type) null === (Qk = this.video.uploads) || void 0 === Qk || Qk.landed(kk, mk);
        else if ("still" === kk.type) this.stills.landed(kk);
        else if ("dom" === kk.type) {
          var hk;
          null === (hk = this.journal) || void 0 === hk || hk.domLanded(mk, kk.chunk), this.manifest.addDomSegment({
            sequence: mk,
            ...kk.chunk
          })
        } else {
          var ck;
          null === (ck = this.journal) || void 0 === ck || ck.telemetryLanded(mk, Gk, kk.startMs, kk.endMs), this.manifest.addTelemetrySegment(mk, kk.startMs, kk.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: kk,
          startMs: mk,
          endMs: Gk
        } = this.telemetry.takeChunk(), Qk = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: kk,
          meta: {
            type: "telemetry",
            startMs: mk,
            endMs: Gk
          }
        });
        var hk;
        null !== Qk && (null === (hk = this.journal) || void 0 === hk || hk.telemetryQueued(Qk, kk, mk, Gk));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38928: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => hk,
      h: () => Hk,
      i: () => ck,
      l: () => xk
    });
    const Qk = 4194304,
      hk = 16777216,
      ck = 25,
      xk = 4096,
      Hk = 8192
  },
  38919: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      f: () => Jk,
      g: () => hk,
      h: () => Hk,
      i: () => xk,
      j: () => Zk,
      k: () => dk,
      m: () => jk
    });
    var Qk = Gk(38928);
    const hk = "/v1/part",
      ck = "/v1/finish",
      xk = "/v1/release",
      Hk = "/v1/relay",
      Jk = Qk.e,
      dk = 6e4,
      Zk = 15e3;

    function jk(kk) {
      return Math.ceil(kk / 16384 * 1e3)
    }
  },
  9653: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Ik,
      h: () => Tk
    });
    var Qk = Gk(9655);
    const hk = 827609666,
      ck = 2,
      xk = 1,
      Hk = 13,
      Jk = 1,
      dk = 2,
      Zk = 3,
      jk = 4,
      Mk = 5,
      nk = 7,
      ek = 19,
      Xk = 6,
      Uk = 7,
      gk = 7,
      lk = 1,
      pk = 2,
      qk = 4,
      Ck = 65535,
      Rk = 10,
      Pk = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Lk = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ik(kk) {
      return Math.max(0, Math.min(Ck, Math.round(kk)))
    }
    class Ik {
      constructor(kk) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(kk)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Hk
      }
      writeFrame(kk, mk) {
        this.reserve(nk);
        const Gk = this.view,
          Qk = this.length;
        Gk.setUint8(Qk, Jk), Gk.setUint32(Qk + 1, this.timeUnits(kk), !0), Gk.setUint16(Qk + 5, ik(100 * mk), !0), this.length += nk
      }
      writeState(kk, mk) {
        this.reserve(ek);
        const Gk = this.view,
          Qk = this.length;
        Gk.setUint8(Qk, dk), Gk.setUint32(Qk + 1, this.timeUnits(kk), !0), Gk.setUint16(Qk + 5, ik(mk.backingWidth), !0), Gk.setUint16(Qk + 7, ik(mk.backingHeight), !0), Gk.setUint16(Qk + 9, ik(mk.cssWidth), !0), Gk.setUint16(Qk + 11, ik(mk.cssHeight), !0), Gk.setUint16(Qk + 13, ik(100 * mk.devicePixelRatio), !0), Gk.setUint8(Qk + 15, Pk.indexOf(mk.renderer)), Gk.setUint16(Qk + 16, null === mk.pingMs ? Ck : ik(Math.min(mk.pingMs, Ck - 1)), !0), Gk.setUint8(Qk + 18, (mk.hidden ? 1 : 0) | (7 & mk.qualityLevel) << 1), this.length += ek
      }
      writeEvent(kk, mk) {
        this.reserve(Xk);
        const Gk = this.length;
        this.view.setUint8(Gk, Zk), this.view.setUint32(Gk + 1, this.timeUnits(kk), !0), this.view.setUint8(Gk + 5, Lk.indexOf(mk)), this.length += Xk
      }
      writeActions(kk, mk) {
        this.reserve(Uk);
        const Gk = this.length;
        this.view.setUint8(Gk, jk), this.view.setUint32(Gk + 1, this.timeUnits(kk), !0), this.view.setUint16(Gk + 5, mk, !0), this.length += Uk
      }
      writeKey(kk, mk, Gk, Qk, hk) {
        this.reserve(gk);
        const ck = this.length;
        this.view.setUint8(ck, Mk), this.view.setUint32(ck + 1, this.timeUnits(kk), !0), this.view.setUint8(ck + 5, mk), this.view.setUint8(ck + 6, (Gk ? lk : 0) | (Qk ? pk : 0) | (hk ? qk : 0)), this.length += gk
      }
      takeChunk(kk) {
        const mk = this.buffer.slice(0, this.length);
        return this.startChunk(kk), mk
      }
      startChunk(kk) {
        this.baseEpochMs = kk, this.view.setUint32(0, hk, !0), this.view.setUint8(4, ck), this.view.setFloat64(5, kk, !0), this.length = Hk
      }
      timeUnits(kk) {
        return Math.max(0, Math.round((kk - this.baseEpochMs) * Rk))
      }
      reserve(kk) {
        if (this.length + kk <= this.buffer.byteLength) return;
        const mk = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(mk).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = mk, this.view = new DataView(mk)
      }
    }

    function Tk(kk) {
      const mk = new DataView(kk),
        Gk = kk.byteLength < Hk ? 0 : mk.getUint8(4);
      if (Gk < xk || Gk > ck || mk.getUint32(0, !0) !== hk) throw new Error(`Not a version ${xk}-${ck} replay telemetry chunk`);
      const ik = mk.getFloat64(5, !0),
        Ik = {
          baseEpochMs: ik,
          inputRecorded: Gk >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        Tk = kk => ik + mk.getUint32(kk, !0) / Rk;
      let vk = Hk;
      for (; vk < kk.byteLength;) {
        const kk = mk.getUint8(vk);
        if (kk === Jk) Ik.frames.push({
          atMs: Tk(vk + 1),
          cpuFrameMs: mk.getUint16(vk + 5, !0) / 100
        }), vk += nk;
        else if (kk === dk) {
          var Sk;
          const kk = mk.getUint16(vk + 16, !0),
            Gk = mk.getUint8(vk + 18);
          Ik.states.push({
            atMs: Tk(vk + 1),
            backingWidth: mk.getUint16(vk + 5, !0),
            backingHeight: mk.getUint16(vk + 7, !0),
            cssWidth: mk.getUint16(vk + 9, !0),
            cssHeight: mk.getUint16(vk + 11, !0),
            devicePixelRatio: mk.getUint16(vk + 13, !0) / 100,
            renderer: null !== (Sk = Pk[mk.getUint8(vk + 15)]) && void 0 !== Sk ? Sk : "unknown",
            pingMs: kk === Ck ? null : kk,
            hidden: 1 === (1 & Gk),
            qualityLevel: Gk >> 1 & 7
          }), vk += ek
        } else if (kk === Zk) {
          var uk;
          Ik.events.push({
            atMs: Tk(vk + 1),
            event: null !== (uk = Lk[mk.getUint8(vk + 5)]) && void 0 !== uk ? uk : "none"
          }), vk += Xk
        } else if (kk === jk && Ik.inputRecorded) Ik.actions.push({
          atMs: Tk(vk + 1),
          bits: mk.getUint16(vk + 5, !0)
        }), vk += Uk;
        else {
          if (kk !== Mk || !Ik.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${vk}`);
          {
            var Dk;
            const kk = mk.getUint8(vk + 6);
            Ik.keys.push({
              atMs: Tk(vk + 1),
              code: null !== (Dk = Qk.e[mk.getUint8(vk + 5)]) && void 0 !== Dk ? Dk : Qk.e[0],
              down: 0 !== (kk & lk),
              bound: 0 !== (kk & pk),
              inPlay: 0 !== (kk & qk)
            }), vk += gk
          }
        }
      }
      return Ik
    }
  },
  42779: (kk, mk, Gk) => {
    function Qk() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function hk(kk) {
      return kk instanceof Uint8Array && (!Qk() || !Buffer.isBuffer(kk))
    }

    function ck(kk) {
      return kk instanceof ArrayBuffer
    }

    function xk(kk) {
      return !!Qk() && Buffer.isBuffer(kk)
    }
    var Hk = Gk(42781).b,
      Jk = Gk(42789).e,
      dk = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    mk.e = function(kk) {
      if (!hk(kk) && !ck(kk) && !xk(kk)) throw new TypeError(dk);
      var mk = !1,
        Gk = !1;
      hk(kk) ? mk = !0 : ck(kk) && (Gk = !0, kk = new Uint8Array(kk));
      var Qk, Hk, Zk, jk = new Jk(kk),
        Mk = jk.maxCompressedLength();
      if (mk ? (Qk = new Uint8Array(Mk), Zk = jk.compressToBuffer(Qk)) : Gk ? (Qk = new ArrayBuffer(Mk), Hk = new Uint8Array(Qk), Zk = jk.compressToBuffer(Hk)) : (Qk = Buffer.alloc(Mk), Zk = jk.compressToBuffer(Qk)), !Qk.slice) {
        var nk = new Uint8Array(Array.prototype.slice.call(Qk, 0, Zk));
        if (mk) return nk;
        if (Gk) return nk.buffer;
        throw new Error("Not implemented")
      }
      return Qk.slice(0, Zk)
    }
  },
  42789: (kk, mk) => {
    var Gk = new Array(15);

    function Qk(kk, mk) {
      return 506832829 * kk >>> mk
    }

    function hk(kk, mk) {
      return kk[mk] + (kk[mk + 1] << 8) + (kk[mk + 2] << 16) + (kk[mk + 3] << 24)
    }

    function ck(kk, mk, Gk) {
      return kk[mk] === kk[Gk] && kk[mk + 1] === kk[Gk + 1] && kk[mk + 2] === kk[Gk + 2] && kk[mk + 3] === kk[Gk + 3]
    }

    function xk(kk, mk, Gk, Qk, hk) {
      return Gk <= 60 ? (Qk[hk] = Gk - 1 << 2, hk += 1) : Gk < 256 ? (Qk[hk] = 240, Qk[hk + 1] = Gk - 1, hk += 2) : (Qk[hk] = 244, Qk[hk + 1] = Gk - 1 & 255, Qk[hk + 2] = Gk - 1 >>> 8, hk += 3),
        function(kk, mk, Gk, Qk, hk) {
          var ck;
          for (ck = 0; ck < hk; ck++) Gk[Qk + ck] = kk[mk + ck]
        }(kk, mk, Qk, hk, Gk), hk + Gk
    }

    function Hk(kk, mk, Gk, Qk) {
      return Qk < 12 && Gk < 2048 ? (kk[mk] = 1 + (Qk - 4 << 2) + (Gk >>> 8 << 5), kk[mk + 1] = 255 & Gk, mk + 2) : (kk[mk] = 2 + (Qk - 1 << 2), kk[mk + 1] = 255 & Gk, kk[mk + 2] = Gk >>> 8, mk + 3)
    }

    function Jk(kk, mk, Gk, Qk) {
      for (; Qk >= 68;) mk = Hk(kk, mk, Gk, 64), Qk -= 64;
      return Qk > 64 && (mk = Hk(kk, mk, Gk, 60), Qk -= 60), Hk(kk, mk, Gk, Qk)
    }

    function dk(kk, mk, Hk, dk, Zk) {
      for (var jk = 1; 1 << jk <= Hk && jk <= 14;) jk += 1;
      var Mk = 32 - (jk -= 1);
      "undefined" === typeof Gk[jk] && (Gk[jk] = new Uint16Array(1 << jk));
      var nk, ek = Gk[jk];
      for (nk = 0; nk < ek.length; nk++) ek[nk] = 0;
      var Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Lk, ik = mk + Hk,
        Ik = mk,
        Tk = mk,
        vk = !0;
      if (Hk >= 15)
        for (Xk = ik - 15, gk = Qk(hk(kk, mk += 1), Mk); vk;) {
          qk = 32, lk = mk;
          do {
            if (Uk = gk, Ck = qk >>> 5, qk += 1, lk = (mk = lk) + Ck, mk > Xk) {
              vk = !1;
              break
            }
            gk = Qk(hk(kk, lk), Mk), pk = Ik + ek[Uk], ek[Uk] = mk - Ik
          } while (!ck(kk, mk, pk));
          if (!vk) break;
          Zk = xk(kk, Tk, mk - Tk, dk, Zk);
          do {
            for (Rk = mk, Pk = 4; mk + Pk < ik && kk[mk + Pk] === kk[pk + Pk];) Pk += 1;
            if (mk += Pk, Zk = Jk(dk, Zk, Rk - pk, Pk), Tk = mk, mk >= Xk) {
              vk = !1;
              break
            }
            ek[Qk(hk(kk, mk - 1), Mk)] = mk - 1 - Ik, pk = Ik + ek[Lk = Qk(hk(kk, mk), Mk)], ek[Lk] = mk - Ik
          } while (ck(kk, mk, pk));
          if (!vk) break;
          gk = Qk(hk(kk, mk += 1), Mk)
        }
      return Tk < ik && (Zk = xk(kk, Tk, ik - Tk, dk, Zk)), Zk
    }

    function Zk(kk) {
      this.array = kk
    }
    Zk.prototype.maxCompressedLength = function() {
      var kk = this.array.length;
      return 32 + kk + Math.floor(kk / 6)
    }, Zk.prototype.compressToBuffer = function(kk) {
      var mk, Gk = this.array,
        Qk = Gk.length,
        hk = 0,
        ck = 0;
      for (ck = function(kk, mk, Gk) {
          do {
            mk[Gk] = 127 & kk, (kk >>>= 7) > 0 && (mk[Gk] += 128), Gk += 1
          } while (kk > 0);
          return Gk
        }(Qk, kk, ck); hk < Qk;) ck = dk(Gk, hk, mk = Math.min(Qk - hk, 65536), kk, ck), hk += mk;
      return ck
    }, mk.e = Zk
  },
  42781: (kk, mk) => {
    var Gk = [0, 255, 65535, 16777215, 4294967295];

    function Qk(kk, mk, Gk, Qk, hk) {
      var ck;
      for (ck = 0; ck < hk; ck++) Gk[Qk + ck] = kk[mk + ck]
    }

    function hk(kk, mk, Gk, Qk) {
      var hk;
      for (hk = 0; hk < Qk; hk++) kk[mk + hk] = kk[mk - Gk + hk]
    }

    function ck(kk) {
      this.array = kk, this.pos = 0
    }
    ck.prototype.readUncompressedLength = function() {
      for (var kk, mk, Gk = 0, Qk = 0; Qk < 32 && this.pos < this.array.length;) {
        if (kk = this.array[this.pos], this.pos += 1, (mk = 127 & kk) << Qk >>> Qk !== mk) return -1;
        if (Gk |= mk << Qk, kk < 128) return Gk;
        Qk += 7
      }
      return -1
    }, ck.prototype.uncompressToBuffer = function(kk) {
      for (var mk, ck, xk, Hk, Jk = this.array, dk = Jk.length, Zk = this.pos, jk = 0; Zk < Jk.length;)
        if (mk = Jk[Zk], Zk += 1, 0 === (3 & mk)) {
          if ((ck = 1 + (mk >>> 2)) > 60) {
            if (Zk + 3 >= dk) return !1;
            xk = ck - 60, ck = 1 + ((ck = Jk[Zk] + (Jk[Zk + 1] << 8) + (Jk[Zk + 2] << 16) + (Jk[Zk + 3] << 24)) & Gk[xk]), Zk += xk
          }
          if (Zk + ck > dk) return !1;
          Qk(Jk, Zk, kk, jk, ck), Zk += ck, jk += ck
        } else {
          switch (3 & mk) {
            case 1:
              ck = 4 + (mk >>> 2 & 7), Hk = Jk[Zk] + (mk >>> 5 << 8), Zk += 1;
              break;
            case 2:
              if (Zk + 1 >= dk) return !1;
              ck = 1 + (mk >>> 2), Hk = Jk[Zk] + (Jk[Zk + 1] << 8), Zk += 2;
              break;
            case 3:
              if (Zk + 3 >= dk) return !1;
              ck = 1 + (mk >>> 2), Hk = Jk[Zk] + (Jk[Zk + 1] << 8) + (Jk[Zk + 2] << 16) + (Jk[Zk + 3] << 24), Zk += 4
          }
          if (0 === Hk || Hk > jk) return !1;
          hk(kk, jk, Hk, ck), jk += ck
        } return !0
    }, mk.b = ck
  },
  41397: kk => {
    kk.exports = function(kk, mk, Gk, Qk) {
      var hk = self || window;
      try {
        try {
          var ck;
          try {
            ck = new hk.Blob([kk])
          } catch (dk) {
            (ck = new(hk.BlobBuilder || hk.WebKitBlobBuilder || hk.MozBlobBuilder || hk.MSBlobBuilder)).append(kk), ck = ck.getBlob()
          }
          var xk = hk.URL || hk.webkitURL,
            Hk = xk.createObjectURL(ck),
            Jk = new hk[mk](Hk, Gk);
          return xk.revokeObjectURL(Hk), Jk
        } catch (dk) {
          return new hk[mk]("data:application/javascript,".concat(encodeURIComponent(kk)), Gk)
        }
      } catch (dk) {
        if (!Qk) throw Error("Inline worker is not supported");
        return new hk[mk](Qk, Gk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);