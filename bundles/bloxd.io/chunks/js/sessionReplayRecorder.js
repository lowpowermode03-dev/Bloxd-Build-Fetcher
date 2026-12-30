export const id = 74;
export const ids = [74];
export const modules = {
  43514: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      SessionReplayRecorder: () => FU
    });
    const dm = {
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
      xm = {
        ...dm,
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
      Am = {
        desktop: dm,
        mobile: {
          ...xm,
          maxFps: 5
        },
        tablet: xm
      };
    var Dm = Um(6290),
      Bm = Um(1764),
      Pm = Um(17),
      Lm = Um(39996);
    const Fm = [2, 4, 9, 3],
      hm = Dm.e,
      bm = [hm.MouseInteraction, hm.MouseMove, hm.TouchMove],
      am = [hm.MouseMove, hm.MouseInteraction, hm.Scroll, hm.ViewportResize, hm.Input, hm.TouchMove, hm.MediaInteraction, hm.Drag],
      km = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Rm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return !1;
      const Hm = mm.timestamp;
      return "number" === typeof Hm && Hm > 0 && Hm <= 864e13
    }

    function lm(mm) {
      var Hm;
      return mm.type === Dm.d.IncrementalSnapshot ? null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.source : void 0
    }
    class Im {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(mm) {
        this.eventCount++;
        const Hm = lm(mm);
        this.timestamps.push(mm.timestamp), this.active.push(function(mm) {
          var Hm;
          return am.includes(lm(mm)) || mm.type === Dm.d.Custom && (null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.tag) === Dm.q.active
        }(mm));
        const Um = function(mm) {
          var Hm;
          const Um = mm.data;
          if (mm.type === Dm.d.Custom && "$json_ld" === (null === Um || void 0 === Um ? void 0 : Um.tag)) return;
          const dm = "string" === typeof(null === Um || void 0 === Um ? void 0 : Um.href) ? Um.href.trim() : void 0,
            xm = "string" === typeof(null === Um || void 0 === Um || null === (Hm = Um.payload) || void 0 === Hm ? void 0 : Hm.href) ? Um.payload.href.trim() : void 0;
          return dm || xm || void 0
        }(mm);
        Um && this.addUrl(Um), Hm === hm.MouseInteraction && Fm.includes(mm.data.type) && this.clickCount++, Hm === hm.Input && this.keypressCount++, bm.includes(Hm) && this.mouseActivityCount++;
        const dm = mm.data;
        if (mm.type === Dm.d.Plugin && "rrweb/console@1" === (null === dm || void 0 === dm ? void 0 : dm.plugin)) {
          var xm;
          const mm = km.get(null === (xm = dm.payload) || void 0 === xm ? void 0 : xm.level);
          "warn" === mm ? this.consoleWarnCount++ : "error" === mm ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(mm) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: mm,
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
      addUrl(mm) {
        const Hm = mm.slice(0, Lm.j);
        this.firstUrl ??= Hm, this.urls.size < Lm.h && !this.urls.has(Hm) && this.urlsLength + Hm.length <= Lm.g && (this.urls.add(Hm), this.urlsLength += Hm.length)
      }
      activeMs() {
        var mm;
        const Hm = this.timestamps.map(((mm, Hm) => Hm)).sort(((mm, Hm) => this.timestamps[mm] - this.timestamps[Hm]));
        let Um = 0,
          dm = null,
          xm = 0;
        for (const Dm of Hm) {
          const mm = this.timestamps[Dm],
            Hm = this.active[Dm],
            Bm = !dm || Hm && !dm.isActive || dm.isActive && xm + 5e3 < mm;
          var Am;
          if (xm = Hm ? mm : xm, Bm) null !== (Am = dm) && void 0 !== Am && Am.isActive && (Um += Math.max(1, dm.end - dm.start)), dm = {
            start: mm,
            end: mm,
            isActive: Hm
          };
          else dm.end = mm
        }
        return null !== (mm = dm) && void 0 !== mm && mm.isActive && (Um += Math.max(1, dm.end - dm.start)), Math.floor(Um)
      }
    }
    const Nm = Lm.d / 3;
    class sm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = mm, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Im, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(mm) {
        const Hm = mm.events.filter(Rm),
          Um = Hm.map((Hm => JSON.stringify([mm.windowId, Hm]) + "\n"));
        if (0 === Um.length) return [];
        const dm = [],
          xm = Um.reduce(((mm, Hm) => mm + Hm.length), 0);
        !this.isEmpty && this.chars + xm > this.chunkChars && dm.push(this.finish());
        let Am = !1;
        return Hm.forEach(((mm, Hm) => {
          const xm = Um[Hm];
          !this.isEmpty && this.chars + xm.length > this.chunkChars && (dm.push(this.finish()), Am = !1), Am || (this.counter.addMessage(), Am = !0), this.counter.addEvent(mm), this.lines.push(xm), this.chars += xm.length, this.startMs = Math.min(this.startMs, mm.timestamp), this.endMs = Math.max(this.endMs, mm.timestamp), this.holdsSnapshot ||= mm.type === Dm.d.FullSnapshot || mm.type === Dm.d.Meta
        })), dm.filter((mm => null !== mm))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: mm,
          endMs: Hm,
          counter: Um,
          holdsSnapshot: dm,
          chunkIndex: xm,
          tailedChars: Am
        } = this, Dm = {
          text: this.lines.join(""),
          startMs: mm,
          endMs: Hm,
          counter: Um,
          holdsSnapshot: dm,
          chunkIndex: xm,
          tailedChars: Am
        };
        return this.reset(), Dm
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Nm) return null;
        const mm = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, mm
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new Im, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function pm(mm) {
      let {
        text: Hm
      } = mm;
      return Hm.length <= Nm
    }

    function Mm(mm) {
      const {
        text: Hm,
        startMs: Um,
        endMs: dm,
        counter: xm,
        chunkIndex: Am,
        tailedChars: Dm
      } = mm;
      return Dm !== Hm.length && pm(mm) ? {
        chunkIndex: Am,
        fromChar: Dm,
        text: Hm.slice(Dm),
        startMs: Um,
        endMs: dm,
        summary: xm.finish(0)
      } : null
    }

    function Km(mm, Hm) {
      let {
        startMs: Um,
        endMs: dm,
        counter: xm,
        holdsSnapshot: Am
      } = mm, {
        bytes: Dm,
        inflatedBytes: Bm
      } = Hm;
      return Dm.byteLength > Lm.b || Bm > Lm.d ? (console.warn(`Session replay: dropped a ${Bm}-byte page recording chunk, over the size limits`), null) : {
        bytes: Dm,
        startMs: Um,
        endMs: dm,
        summary: xm.finish(Bm),
        holdsSnapshot: Am
      }
    }
    var Qm = Um(43523);
    class qm {
      constructor(mm, Hm, Um, dm, xm) {
        this.uploader = mm, this.timing = Hm, this.journal = Um, this.packer = dm, this.exit = xm, this.writer = new sm, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(mm) {
        this.pack(this.writer.add(mm)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const Hm = this.journal;
        null === Hm || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const mm = this.writer.takeTail();
          null !== mm && Hm.domTail(mm)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const mm = this.writer.finish();
        this.pack(null === mm ? [] : [mm])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const mm = this.packing[this.packing.length - 1];
        return void 0 !== mm ? new Promise((Hm => {
          const Um = mm.onQueued;
          mm.onQueued = () => {
            null === Um || void 0 === Um || Um(), Hm()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(mm) {
        const Hm = mm.filter((mm => {
            const Hm = function(mm) {
              let {
                text: Hm
              } = mm;
              return Hm.length <= Lm.d || (console.warn(`Session replay: dropped a page recording chunk of ${Hm.length} characters, over the size limits`), !1)
            }(mm);
            var Um;
            Hm || (null === (Um = this.journal) || void 0 === Um || Um.domTailDropped(mm.chunkIndex));
            return Hm
          })),
          Um = this.journalWorks() && Hm.every((mm => pm(mm))) && this.packing.every((mm => mm.journalled));
        if (this.timing.packsNow(Um)) {
          for (const mm of Hm) this.packing.push({
            text: mm,
            packed: null,
            journalled: this.tailHolds(mm)
          });
          for (const mm of [...this.packing]) this.packHere(mm);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const dm of Hm) {
          const mm = null === this.journal ? null : Mm(dm);
          null !== mm && this.journal.domTail(mm);
          const Hm = {
            text: dm,
            packed: null,
            journalled: this.tailHolds(dm)
          };
          this.packing.push(Hm), this.packer.pack(dm.text).then((mm => {
            Hm.packed = mm, this.queuePacked()
          }), (() => {
            this.packHere(Hm), this.queuePacked()
          }))
        }
      }
      packHere(mm) {
        const Hm = this.packing.indexOf(mm);
        if (!(Hm < 0)) try {
          mm.packed ??= (0, Qm.d)(mm.text.text)
        } catch (xm) {
          var Um, dm;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", xm), this.packing.splice(Hm, 1), null === (Um = this.journal) || void 0 === Um || Um.domTailDropped(mm.text.chunkIndex), null === (dm = mm.onQueued) || void 0 === dm || dm.call(mm)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(mm) {
        return this.journalWorks() && pm(mm)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: mm,
            packed: Hm,
            onQueued: Um
          } = this.packing.shift();
          this.enqueue(mm.chunkIndex, Km(mm, Hm)), null === Um || void 0 === Um || Um()
        }
      }
      enqueue(mm, Hm) {
        var Um, dm;
        if (null === Hm) return void(null === (dm = this.journal) || void 0 === dm || dm.domTailDropped(mm));
        const {
          startMs: xm,
          endMs: Am,
          summary: Dm,
          holdsSnapshot: Bm
        } = Hm, Pm = Hm.bytes.buffer, Lm = {
          startMs: xm,
          endMs: Am,
          byteLength: Pm.byteLength,
          summary: Dm
        }, Fm = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Pm,
          meta: {
            type: "dom",
            chunk: Lm
          },
          dropLast: Bm
        };
        if (null !== (Um = this.exit) && void 0 !== Um && Um.takes(Pm.byteLength)) return void this.exit.send(Fm, mm);
        const hm = this.uploader.enqueue(Fm);
        var bm, am;
        null === hm ? null === (bm = this.journal) || void 0 === bm || bm.domTailDropped(mm) : null === (am = this.journal) || void 0 === am || am.domQueued(hm, Pm, Lm, mm)
      }
    }
    var cm = Um(43550),
      Xm = Um(43566),
      tm = Um(6815),
      jm = Um(43554),
      Zm = Um(10343),
      Cm = Um(43560),
      nm = Um(43579),
      om = Um(43587),
      zm = Um(43594);

    function Jm() {
      return (0, Cm.e)().manifestUrl
    }
    const um = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Tm {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = Hm, this.sendEnabled = Um, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...um,
          ...dm
        };
        const xm = Math.round((0, jm.c)());
        this.manifest = {
          recordingId: mm,
          startedAtMs: xm,
          endedAtMs: xm,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(mm, Hm, Um) {
        const dm = {
            sequence: mm,
            ...Hm,
            startMs: Math.round(Hm.startMs),
            endMs: Math.round(Hm.endMs),
            ...null === Um ? {} : {
              parts: Um
            }
          },
          xm = this.manifest.videoSegments.findIndex((Hm => Hm.sequence === mm)); - 1 === xm ? this.manifest.videoSegments.push(dm) : this.manifest.videoSegments[xm] = dm, this.sendSoon()
      }
      setStill(mm, Hm) {
        var Um, dm;
        mm > (null !== (Um = null === (dm = this.manifest.still) || void 0 === dm ? void 0 : dm.atMs) && void 0 !== Um ? Um : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(mm),
          sequence: Hm
        }, this.sendSoon())
      }
      addTelemetrySegment(mm, Hm, Um) {
        this.manifest.telemetrySegments.push({
          sequence: mm,
          startMs: Math.round(Hm),
          endMs: Math.round(Um)
        }), this.sendSoon()
      }
      addDomSegment(mm) {
        this.pendingDom.add(mm), this.sendSoon(2e3)
      }
      addCreatorGrant(mm, Hm) {
        this.creatorGrants.set(mm, Hm)
      }
      gameJoined(mm) {
        this.gameLeft(), this.manifest.games.push({
          ...mm,
          joinedAtMs: Math.round((0, jm.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(mm) {
        const Hm = this.manifest.games.at(-1);
        return !(!Hm || (null === mm ? null !== Hm.leftAtMs : Hm.gameNameWithVariation !== mm)) && (Hm.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(mm) {
        const Hm = this.manifest.games.at(-1);
        Hm && null === Hm.leftAtMs && (Hm[mm] = !0)
      }
      updateCurrentStay(mm) {
        var Hm, Um, dm;
        const xm = this.manifest.games.at(-1);
        if (!xm || null !== xm.leftAtMs) return !1;
        const Am = (0, Zm.n)(xm.furthestStep, mm.furthestStep),
          Dm = Math.max(null !== (Hm = xm.unboundKeyPresses) && void 0 !== Hm ? Hm : 0, null !== (Um = mm.unboundKeyPresses) && void 0 !== Um ? Um : 0);
        return (Am !== xm.furthestStep || Dm !== (null !== (dm = xm.unboundKeyPresses) && void 0 !== dm ? dm : 0)) && (void 0 !== Am && (xm.furthestStep = Am), Dm > 0 && (xm.unboundKeyPresses = Dm), !0)
      }
      gameLeft() {
        const mm = this.manifest.games.at(-1);
        mm && null === mm.leftAtMs && (mm.leftAtMs = Math.round((0, jm.c)()))
      }
      sendSoon() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(mm, (() => []))
      }
      sendShortly(mm) {
        this.schedule(1e3, mm)
      }
      send() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var Hm;
        if (this.sending) return void(this.queuedSend = em(null !== (Hm = this.queuedSend) && void 0 !== Hm ? Hm : [], mm));
        const Um = this.prepareSend(mm);
        null !== Um && (this.sending = !0, this.postInTurn(Um).then((mm => {
          this.sending = !1, this.retries = "retryLater" === mm ? this.retries + 1 : 0;
          const Hm = this.queuedSend;
          null !== Hm ? (this.queuedSend = null, this.send(Hm)) : "retryLater" === mm && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Um
          }
          of null !== (Hm = this.prepareSend(mm)) && void 0 !== Hm ? Hm : []) {
          var Hm;
          nm.g.sendBeacon(Jm(), JSON.stringify(Um)) || (0, om.e)(Jm(), Um)
        }
      }
      async postInTurn(mm) {
        for (const {
            request: Hm,
            items: Um
          }
          of mm) {
          const mm = await (0, om.e)(Jm(), Hm);
          if ("retryLater" === mm) return mm;
          for (const Hm of Um) Hm.ack("uploaded" === mm);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(mm, Hm) {
        const Um = Date.now() + mm;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Um) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const dm = setTimeout((() => {
          this.send(Hm())
        }), mm);
        this.sendTimer = {
          timer: dm,
          dueMs: Um
        }
      }
      prepareSend(mm) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, jm.c)());
        const Hm = this.pendingItems(mm);
        return this.options.onSend({
          ...this.manifest,
          games: Hm.flatMap((mm => "games" === mm.list ? [mm.value] : []))
        }), (0, zm.e)(this.requestBase(this.manifest.endedAtMs), Hm)
      }
      requestBase(mm) {
        const {
          recordingId: Hm,
          startedAtMs: Um,
          still: dm
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: Hm,
            startedAtMs: Um,
            endedAtMs: mm,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === dm ? {} : {
              still: dm
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(mm) {
        const Hm = [];
        for (const dm of this.creatorGrants.values()) this.ackedGrants.has(dm) || Hm.push({
          list: "creatorGrants",
          value: dm,
          ack: () => {
            this.ackedGrants.add(dm)
          }
        });
        for (const dm of this.manifest.games) {
          const mm = JSON.stringify(dm);
          this.ackedGames.get(dm) !== mm && Hm.push({
            list: "games",
            value: {
              ...dm
            },
            ack: () => {
              this.ackedGames.set(dm, mm)
            }
          })
        }
        for (const dm of this.manifest.videoSegments) this.ackedVideo.get(dm.sequence) !== dm && Hm.push({
          list: "videoSegments",
          value: dm,
          ack: mm => {
            this.ackedVideo.set(dm.sequence, dm), mm && this.options.onListed({
              list: "videoSegments",
              value: dm
            })
          }
        });
        const Um = new Set;
        for (const dm of this.manifest.telemetrySegments) Um.add(dm.sequence), this.ackedTelemetry.has(dm) || Hm.push({
          list: "telemetrySegments",
          value: dm,
          ack: mm => {
            this.ackedTelemetry.add(dm), mm && this.options.onListed({
              list: "telemetrySegments",
              value: dm
            })
          }
        });
        for (const dm of this.pendingDom) Hm.push({
          list: "domSegments",
          value: dm,
          ack: mm => {
            this.pendingDom.delete(dm), mm && this.options.onListed({
              list: "domSegments",
              value: dm
            })
          }
        });
        for (const dm of em([], mm)) Um.has(dm.sequence) || Hm.push({
          list: "telemetrySegments",
          value: dm,
          ack: () => {}
        });
        return Hm
      }
    }

    function em(mm, Hm) {
      const Um = [...mm];
      for (const dm of Hm) Um.some((mm => mm.sequence === dm.sequence)) || Um.push({
        sequence: dm.sequence,
        startMs: Math.round(dm.startMs),
        endMs: Math.round(dm.endMs)
      });
      return Um
    }
    class Sm {
      constructor(mm, Hm, Um, dm) {
        this.manifest = mm, this.uploader = Hm, this.journal = Um, this.leaving = dm
      }
      takes(mm) {
        return this.leaving() && mm <= Xm.c
      }
      send(mm, Hm) {
        var Um;
        const dm = this.uploader.takeSequence("dom"),
          {
            chunk: xm
          } = mm.meta;
        null === (Um = this.journal) || void 0 === Um || Um.domQueued(dm, mm.bytes, xm, Hm);
        const Am = this.manifest.requestBase(Math.max(Math.round((0, jm.c)()), xm.endMs)),
          Dm = {
            ...Am,
            manifest: {
              ...Am.manifest,
              domSegments: [{
                sequence: dm,
                ...xm
              }]
            },
            domChunks: [(0, tm.h)(new Uint8Array(mm.bytes))]
          };
        (0, om.e)(Jm(), Dm).then((Hm => {
          var Um;
          "uploaded" === Hm ? null === (Um = this.journal) || void 0 === Um || Um.domSettled(dm) : this.uploader.enqueue({
            ...mm,
            sequence: dm
          })
        }))
      }
    }
    var rm = Um(6444),
      gm = Um(92),
      ym = Um(106),
      Em = Um(25),
      Vm = Um(7927);
    const Wm = {
      logStats: !1
    };

    function Om(mm) {
      const Hm = Em.f.getItem(mm);
      return "number" === typeof Hm && Number.isFinite(Hm) ? Hm : null
    }

    function fm(mm, Hm, Um, dm) {
      const xm = Em.f.getItem(mm);
      return xm === Hm ? [(0, gm.getOperatingSystem)()] : xm === Um ? [] : dm
    }

    function Gm(mm) {
      const Hm = Em.f.getItem("replayGrab");
      return "stream" === Hm ? [(0, rm.c)()] : "videoFrame" === Hm || "bitmap" === Hm ? [] : mm
    }
    var wm = Um(39991),
      Ym = Um(1493),
      im = Um(43601),
      mH = Um(43607);

    function HH(mm) {
      return `replayJoiner/${mm}`
    }
    class UH {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.g;
        this.baseUrl = mm, this.keepalive = Hm
      }
      postPart(mm, Hm) {
        const Um = (0, im.f)(mm, Hm),
          dm = wm.r + (0, wm.y)(Um.size);
        return this.post(wm.g, Um, Um.size, dm, mm.sequence)
      }
      finish(mm) {
        const Hm = JSON.stringify(mm);
        return this.post(wm.b, Hm, (0, nm.j)(Hm), 2 * wm.r, mm.sequence)
      }
      release(mm) {
        return !this.keepalive.isInFlight(HH(mm.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${wm.n}`, JSON.stringify(mm))
      }
      async post(mm, Hm, Um, dm, xm) {
        const Am = `${this.baseUrl}${mm}`,
          Dm = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Hm,
            signal: (0, Ym.D)(dm)
          },
          Bm = Um <= nm.c ? await this.keepalive.fetch(Am, Dm, Um, HH(xm)) : await fetch(Am, Dm);
        if (!Bm.ok) throw new mH.b(`Part joiner ${mm} failed with ${Bm.status}`, Bm.status);
        return await Bm.json()
      }
    }

    function dH(mm) {
      return {
        releaseUrl: `${mm.url}${wm.n}`,
        token: mm.token,
        relay: {
          url: `${mm.url}${wm.j}`,
          maxBytes: wm.e
        }
      }
    }
    var xH = Um(7933);

    function AH(mm) {
      return {
        ...mm,
        videoSegments: [],
        telemetrySegments: [],
        games: mm.games.map((mm => ({
          ...mm
        })))
      }
    }
    class DH {
      constructor(mm, Hm, Um, dm) {
        var xm;
        this.journal = mm, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: Hm.recordingId,
          uploadToken: Hm.uploadToken,
          expiresAtMs: Hm.expiresAtMs,
          nextVideoSequence: 0,
          manifest: AH(Um),
          endpoints: dm,
          lateUploadUntilMs: Hm.expiresAtMs + Xm.g,
          ...void 0 === Hm.partJoiner ? {} : {
            partJoiner: dH(Hm.partJoiner)
          }
        }, null === (xm = navigator.locks) || void 0 === xm || xm.request((0, xH.t)(Hm.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(mm) {
        this.record.manifest = AH(mm), this.putRecording()
      }
      videoQueued(mm, Hm) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, Hm + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), mm, Hm)
      }
      videoPartLanded(mm, Hm, Um) {
        this.landedVideo.set(mm, {
          segmentId: mm,
          ...Hm
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: mm,
          ...Hm
        }, Um)
      }
      telemetryQueued(mm, Hm, Um, dm) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: mm,
          startMs: Um,
          endMs: dm,
          bytes: Hm
        })
      }
      videoUploaded(mm) {
        this.journal.removeVideoChunks(this.record.recordingId, mm)
      }
      videoSettled(mm) {
        this.landedVideo.delete(mm), this.journal.removeVideo(this.record.recordingId, mm)
      }
      telemetryLanded(mm, Hm, Um, dm) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: mm,
          startMs: Um,
          endMs: dm,
          bytes: Hm,
          landed: !0
        })
      }
      telemetrySettled(mm) {
        this.journal.removeTelemetry(this.record.recordingId, mm)
      }
      domQueued(mm, Hm, Um, dm) {
        var xm;
        this.record.nextDomSequence = Math.max(null !== (xm = this.record.nextDomSequence) && void 0 !== xm ? xm : 0, mm + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: mm,
          chunk: Um,
          bytes: Hm
        }, dm)
      }
      domTail(mm) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...mm
        })
      }
      domTailDropped(mm) {
        this.journal.removeDomTail(this.record.recordingId, mm)
      }
      domLanded(mm, Hm) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: mm,
          chunk: Hm,
          bytes: null
        })
      }
      domSettled(mm) {
        this.journal.removeDom(this.record.recordingId, mm)
      }
      timelineQueued(mm) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: mm.uuid,
          event: mm
        })
      }
      timelineSettled(mm) {
        this.journal.removeTimeline(this.record.recordingId, mm)
      }
      setMarker() {
        Em.f.setItem(xH.n, !0)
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
    class BH {
      constructor(mm) {
        this.deps = mm, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(mm) {
        document.addEventListener("visibilitychange", (() => {
          const mm = document.hidden;
          this.deps.writeEvent(mm ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: mm
          }), mm ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: mm
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: mm
        }), window.addEventListener("pagehide", (mm => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), mm.persisted || this.deps.releaseJoined()
        }), {
          signal: mm
        })
      }
      flushTelemetryOnExit() {
        const mm = performance.now();
        mm - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = mm)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((mm => {
          let {
            sequence: Hm,
            meta: Um
          } = mm;
          return "telemetry" === Um.type ? [{
            sequence: Hm,
            startMs: Um.startMs,
            endMs: Um.endMs
          }] : []
        }))
      }
    }
    var PH = Um(42325),
      LH = Um.n(PH);

    function FH() {
      return LH()('/*! For license information please see sessionReplayVideo.worker.b9077b22.worker.js.LICENSE.txt */\n(()=>{var mm={8:()=>{}},Hm={};function Um(dm){var xm=Hm[dm];if(void 0!==xm)return xm.exports;var Am=Hm[dm]={exports:{}};return mm[dm](Am,Am.exports,Um),Am.exports}(()=>{var mm,Hm=Object.getPrototypeOf?mm=>Object.getPrototypeOf(mm):mm=>mm.__proto__;Um.t=function(dm,xm){if(1&xm&&(dm=this(dm)),8&xm)return dm;if("object"===typeof dm&&dm){if(4&xm&&dm.__esModule)return dm;if(16&xm&&"function"===typeof dm.then)return dm}var Am=Object.create(null);Um.r(Am);var Dm={};mm=mm||[null,Hm({}),Hm([]),Hm(Hm)];for(var Bm=2&xm&&dm;"object"==typeof Bm&&!~mm.indexOf(Bm);Bm=Hm(Bm))Object.getOwnPropertyNames(Bm).forEach((mm=>Dm[mm]=()=>dm[mm]));return Dm.default=()=>dm,Um.d(Am,Dm),Am}})(),Um.d=(mm,Hm)=>{for(var dm in Hm)Um.o(Hm,dm)&&!Um.o(mm,dm)&&Object.defineProperty(mm,dm,{enumerable:!0,get:Hm[dm]})},Um.o=(mm,Hm)=>Object.prototype.hasOwnProperty.call(mm,Hm),Um.r=mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(mm,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(mm,"__esModule",{value:!0})};let dm=Date.now()-performance.now();function xm(){const mm=performance.now(),Hm=Date.now();return Math.abs(Hm-(mm+dm))>20&&(dm=Hm-mm),mm+dm}class Am{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(mm){const Hm=xm()-mm;(Hm<this.offsetMs||Hm-this.offsetMs>1e3)&&(this.offsetMs=Hm)}recordingMs(mm){return mm/1e3+this.offsetMs}}const Dm=[66,88,70,80];function Bm(mm){return 8+mm}function Pm(mm){const Hm=new Uint8Array(function(mm){return mm.reduce(((mm,Hm)=>mm+Bm(Hm.bytes.byteLength)),9)}(mm)),Um=new DataView(Hm.buffer);Hm.set(Dm,0),Um.setUint8(4,1),Um.setUint32(5,mm.length,!0);let dm=9,xm=9+8*mm.length;for(const Am of mm)Um.setUint32(dm,Math.max(0,Math.round(Am.offsetMs)),!0),Um.setUint32(dm+4,Am.bytes.byteLength,!0),Hm.set(new Uint8Array(Am.bytes),xm),dm+=8,xm+=Am.bytes.byteLength;return Hm.buffer}const Lm=[...[.7,.6,.5,.42,.35].map((mm=>({width:640,quality:mm}))),{width:480,quality:.35},{width:360,quality:.35}],Fm=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function hm(){return new bm(Lm,28e3)}class bm{constructor(mm,Hm){this.steps=mm,this.targetBytes=Hm,this.index=0}get step(){return this.steps[this.index]}record(mm){mm>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):mm<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class am{constructor(mm){this.post=mm,this.full=hm(),this.small=new bm(Fm,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(mm,Hm){if(this.due(mm.timestamp))try{this.start(km(mm,mm.displayWidth,mm.displayHeight,this.full.step.width),null,Hm)}catch(Um){this.fail(Um)}}offerEncoded(mm,Hm,Um,dm){if(this.due(Um))try{this.start(mm,Hm.slice(0),dm)}catch(xm){this.fail(xm)}}due(mm){return!(this.failed||this.encoding||mm-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=mm,!0)}start(mm,Hm,Um){const dm=km(mm,mm.width,mm.height,this.small.step.width);this.encoding=!0,this.encode(mm,Hm,dm,Um).finally((()=>{this.encoding=!1}))}async encode(mm,Hm,Um,dm){try{const[xm,Am]=await Promise.all([null!==Hm&&void 0!==Hm?Hm:this.encodeFull(mm),Um.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Am.size);const Dm=Am.size<=8192?await Am.arrayBuffer():null;this.post({type:"still",bytes:xm,small:Dm,atMs:dm},null===Dm?[xm]:[xm,Dm])}catch(xm){this.fail(xm)}}async encodeFull(mm){const Hm=await mm.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(Hm.size),Hm.arrayBuffer()}fail(mm){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",mm)}}function km(mm,Hm,Um,dm){const xm=Math.min(dm,Hm),Am=Math.max(1,Math.round(Um*xm/Hm)),Dm=new OffscreenCanvas(xm,Am),Bm=Dm.getContext("2d");if(null===Bm)throw new Error("no 2D context");return Bm.drawImage(mm,0,0,xm,Am),Dm}class Rm{constructor(mm,Hm){this.plan=mm,this.post=Hm,this.ladder=hm(),this.clock=new Am,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new am(Hm)}handleFrame(mm,Hm,Um){if(this.clock.noteArrival(Hm/1e3),this.stopped||this.encoding||this.hidden)return void mm.close();const dm=this.clock.recordingMs(Hm),xm=this.pack,Am=null===xm||this.endsPack(xm,dm)?this.ladder.step.width:xm.maxWidth;let Dm;try{if(Dm=km(mm,mm.width,mm.height,Am),function(mm){const Hm=km(mm,mm.width,mm.height,16),Um=Hm.getContext("2d");if(null===Um)return!1;const{data:dm}=Um.getImageData(0,0,Hm.width,Hm.height);for(let xm=0;xm<dm.length;xm+=4)if(0!==dm[xm]||0!==dm[xm+1]||0!==dm[xm+2])return!1;return!0}(Dm))return void(null!==xm&&this.endsPack(xm,dm)&&this.flush())}catch(Bm){return void this.fail(Bm)}finally{mm.close()}this.encoding=!0,this.encode(Dm,{atMs:dm,timestampUs:Hm,maxWidth:Am,generation:this.generation},Um).finally((()=>{this.encoding=!1}))}setHidden(mm){this.hidden=mm,mm&&this.flush()}flush(){this.generation++;const mm=this.pack;if(this.pack=null,null===mm||0===mm.frames.length)return;const Hm=this.nextJournalId++,Um=Pm(mm.frames);this.post({type:"videoSegmentOpened",journalId:Hm}),this.post({type:"videoPart",journalId:Hm,index:0,bytes:Um,meta:{startMs:mm.startMs,endMs:mm.lastMs+mm.frameMs,width:mm.width,height:mm.height,codec:"jpeg"},completeUntilUs:mm.lastUs,completeUntilIndex:null},[Um]),this.post({type:"videoSegmentClosed",journalId:Hm,parts:1})}endsPack(mm,Hm){return Hm-mm.startMs>=this.plan.segmentDurationMs||mm.frames.length>=this.plan.maxFrames}async encode(mm,Hm,Um){try{const dm=await mm.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});Hm.maxWidth===this.ladder.step.width&&this.ladder.record(dm.size);const xm=await dm.arrayBuffer();if(this.stopped)return;null===Um||this.hidden||Hm.generation!==this.generation?null===Um&&null!==this.pack&&this.endsPack(this.pack,Hm.atMs)&&this.flush():this.add(xm,Hm,Um,mm),this.still.offerEncoded(mm,xm,Hm.timestampUs,Hm.atMs)}catch(dm){this.fail(dm)}}add(mm,Hm,Um,dm){var xm;let{atMs:Am,timestampUs:Dm,maxWidth:Pm}=Hm;const Lm=Bm(mm.byteLength),Fm=this.pack;if(null!==Fm&&(Fm.width!==dm.width||Fm.height!==dm.height||this.endsPack(Fm,Am)||Fm.bytes+Lm>this.plan.maxBytes)&&this.flush(),9+Lm>this.plan.maxBytes)return;const hm=null!==(xm=this.pack)&&void 0!==xm?xm:{startMs:Am,lastMs:Am,lastUs:Dm,frameMs:0,maxWidth:Pm,width:dm.width,height:dm.height,bytes:9,frames:[]};hm.frames.push({offsetMs:Am-hm.startMs,bytes:mm}),hm.bytes+=Lm,hm.lastMs=Am,hm.lastUs=Dm,hm.frameMs=1e3/Um,this.pack=hm}fail(mm){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${mm instanceof Error?mm.message:String(mm)}`}))}}const lm="bloxdSessionReplayTails";const Im=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Nm(mm){return new Promise(((Hm,Um)=>{mm.onsuccess=()=>{Hm(mm.result)},mm.onerror=()=>{Um(mm.error)}}))}function sm(mm){return new Promise(((Hm,Um)=>{mm.oncomplete=()=>{Hm()},mm.onerror=()=>{Um(mm.error)},mm.onabort=()=>{var Hm;Um(null!==(Hm=mm.error)&&void 0!==Hm?Hm:new Error("IndexedDB transaction aborted"))}}))}function pm(mm){return IDBKeyRange.bound([mm],[mm,[]])}function Mm(mm,Hm){return IDBKeyRange.bound([mm,Hm],[mm,Hm,[]])}class Km{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(mm){this.write(["recordings"],(Hm=>{Hm.objectStore("recordings").put(mm)}))}putVideoSequence(mm,Hm,Um){this.write(["recordings","videoSequences"],(dm=>{dm.objectStore("recordings").put(mm),dm.objectStore("videoSequences").put({recordingId:mm.recordingId,segmentId:Hm,sequence:Um})}))}appendVideo(mm,Hm){this.write(["videoHeaders","videoChunks"],(Um=>{Um.objectStore("videoHeaders").put(mm);const dm=Um.objectStore("videoChunks");for(const mm of Hm)dm.put(mm)}))}putVideoProgress(mm,Hm){this.write(["videoProgress","videoChunks"],(Um=>{if(Um.objectStore("videoProgress").put(mm),Hm>0){const{recordingId:dm,segmentId:xm}=mm;Um.objectStore("videoChunks").delete(IDBKeyRange.bound([dm,xm,0],[dm,xm,Hm],!1,!0))}}))}removeVideoChunks(mm,Hm){this.write(["videoChunks"],(Um=>{Um.objectStore("videoChunks").delete(Mm(mm,Hm))}))}removeVideo(mm,Hm){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Um=>{Um.objectStore("videoHeaders").delete([mm,Hm]),Um.objectStore("videoChunks").delete(Mm(mm,Hm)),Um.objectStore("videoSequences").delete([mm,Hm]),Um.objectStore("videoProgress").delete([mm,Hm])}))}putTelemetry(mm){this.write(["telemetry"],(Hm=>{Hm.objectStore("telemetry").put(mm)}))}removeTelemetry(mm,Hm){this.write(["telemetry"],(Um=>{Um.objectStore("telemetry").delete([mm,Hm])}))}putDom(mm){this.write(["dom"],(Hm=>{Hm.objectStore("dom").put(mm)}))}queueDom(mm,Hm,Um){this.write(["recordings","dom","domTail"],(dm=>{dm.objectStore("recordings").put(mm),dm.objectStore("dom").put(Hm),dm.objectStore("domTail").delete(Mm(Hm.recordingId,Um))}),(dm=>{console.warn(`Session replay couldn\'t journal page recording chunk ${Hm.sequence}; a closing tab may lose it.`,dm),this.write(["recordings","domTail"],(dm=>{dm.objectStore("recordings").put(mm),dm.objectStore("domTail").delete(Mm(Hm.recordingId,Um))}))}))}putDomTail(mm){this.tailRecordings.add(mm.recordingId),this.write(["domTail"],(Hm=>{Hm.objectStore("domTail").put(mm)}))}removeDomTail(mm,Hm){this.write(["domTail"],(Um=>{Um.objectStore("domTail").delete(Mm(mm,Hm))}))}removeDom(mm,Hm){this.write(["dom"],(Um=>{Um.objectStore("dom").delete([mm,Hm])}))}putTimeline(mm){this.write(["timeline"],(Hm=>{Hm.objectStore("timeline").put(mm)}))}removeTimeline(mm,Hm){0!==Hm.length&&this.write(["timeline"],(Um=>{const dm=Um.objectStore("timeline");for(const xm of Hm)dm.delete([mm,xm])}))}async listRecordings(){const mm=await this.open();return await Nm(mm.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(mm){const Hm=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Um=pm(mm.recordingId),dm=mm=>Nm(Hm.objectStore(mm).getAll(Um)),[xm,Am,Dm,Bm,Pm,Lm,Fm,hm]=await Promise.all([dm("videoHeaders"),dm("videoChunks"),dm("videoSequences"),dm("videoProgress"),dm("telemetry"),dm("dom"),dm("domTail"),dm("timeline")]);return{recording:mm,telemetry:Pm,dom:Lm,domTails:Fm,timeline:hm,video:xm.map((mm=>{var Hm,Um,dm;return{header:mm,sequence:null!==(Hm=null===(Um=Dm.find((Hm=>Hm.segmentId===mm.segmentId)))||void 0===Um?void 0:Um.sequence)&&void 0!==Hm?Hm:null,progress:null!==(dm=Bm.find((Hm=>Hm.segmentId===mm.segmentId)))&&void 0!==dm?dm:null,chunks:Am.filter((Hm=>Hm.segmentId===mm.segmentId))}}))}}async deleteRecording(mm){const Hm=(await this.open()).transaction([...Im],"readwrite");Hm.objectStore("recordings").delete(mm);for(const Um of Im.slice(1))Hm.objectStore(Um).delete(pm(mm));await sm(Hm)}async forgetSent(mm,Hm){const Um=(await this.open()).transaction([...Im],"readwrite"),{recordingId:dm}=mm;Um.objectStore("recordings").put(mm);for(const xm of Hm.videoSegmentIds)Um.objectStore("videoHeaders").delete([dm,xm]),Um.objectStore("videoChunks").delete(Mm(dm,xm)),Um.objectStore("videoSequences").delete([dm,xm]),Um.objectStore("videoProgress").delete([dm,xm]);for(const xm of Hm.telemetrySequences)Um.objectStore("telemetry").delete([dm,xm]);for(const xm of Hm.domSequences)Um.objectStore("dom").delete([dm,xm]);for(const xm of Hm.domTailChunks)Um.objectStore("domTail").delete(Mm(dm,xm));for(const xm of Hm.timelineUuids)Um.objectStore("timeline").delete([dm,xm]);await sm(Um)}write(mm,Hm){let Um=arguments.length>2&&void 0!==arguments[2]?arguments[2]:mm=>{this.fail(mm)};if(this.failed)return;const dm=dm=>{try{var xm;const Am=dm.transaction(mm,"readwrite");Hm(Am),null===(xm=Am.commit)||void 0===xm||xm.call(Am),sm(Am).catch(Um)}catch(Am){Um(Am)}};null===this.db?this.open().then(dm,(mm=>{this.fail(mm)})):dm(this.db)}fail(mm){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",mm),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const mm=mm=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",mm)};try{const Hm=this.db.transaction(["domTail"],"readwrite");for(const mm of this.tailRecordings)Hm.objectStore("domTail").delete(pm(mm));sm(Hm).catch(mm)}catch(Hm){mm(Hm)}}open(){return this.opening??=new Promise(((mm,Hm)=>{const Um=indexedDB.open(lm,5);Um.onupgradeneeded=mm=>{const Hm=Um.result;mm.oldVersion<1&&(Hm.createObjectStore("recordings",{keyPath:"recordingId"}),Hm.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),Hm.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),Hm.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),Hm.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),mm.oldVersion<2&&Hm.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),mm.oldVersion<3&&Hm.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),mm.oldVersion<4&&Hm.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),Hm.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let dm=!1;Um.onblocked=()=>{dm=!0,Hm(new Error("An older tab holds the upload journal at an earlier version"))},Um.onsuccess=()=>{dm?Um.result.close():(this.db=Um.result,this.db.onversionchange=()=>{var mm;this.dropTails(),null===(mm=this.db)||void 0===mm||mm.close(),this.db=null,this.opening=null},mm(Um.result))},Um.onerror=()=>{Hm(Um.error)}})),this.opening}}const Qm=.56,qm=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Qm},{fpsScale:.5,areaScale:Qm},{fpsScale:1/3,areaScale:Qm},{fpsScale:1/6,areaScale:Qm},{fpsScale:0,areaScale:Qm}];function cm(mm,Hm){const{maxFps:Um,maxMacroblocks:dm}=mm;return{maxFps:Math.max(Math.min(2,Um),Math.round(Um*Hm.fpsScale)),maxMacroblocks:Math.max(Math.min(510,dm),Math.floor(dm*Hm.areaScale))}}class Xm{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:qm.length-1;this.lowestLevel=mm,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return qm[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(mm){this.firstSampleMs??=mm.nowMs;const Hm=null!==mm.pingMs&&mm.pingMs>300,Um=mm.nowMs-this.firstSampleMs>=3e4;Um&&(null!==mm.gameFps&&mm.gameFps<24||Hm)?this.gameStrugglingSinceMs??=mm.nowMs:this.gameStrugglingSinceMs=null,Um&&mm.encoderBackpressureDrops>0?this.backpressureSinceMs??=mm.nowMs:this.backpressureSinceMs=null;const dm=null!==this.backpressureSinceMs&&mm.nowMs-this.backpressureSinceMs>=3e3,xm=dm||null!==this.gameStrugglingSinceMs&&mm.nowMs-this.gameStrugglingSinceMs>=1e4,Am=this.steppedDownForGameFps?45:24,Dm=0===mm.encoderBackpressureDrops&&!Hm&&(null===mm.gameFps||mm.gameFps>=Am);return xm?(this.healthySinceMs=null,this.level<this.lowestLevel&&mm.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=mm.nowMs,this.lastChangeReason=dm?"encoderBackpressure":Hm?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):Dm&&0!==this.level?(this.healthySinceMs??=mm.nowMs,mm.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=mm.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function tm(mm,Hm){return mm.width===Hm.width&&mm.height===Hm.height}function jm(mm){return Math.max(2,2*Math.floor(mm/2))}function Zm(mm){return Math.ceil(mm.width/16)*Math.ceil(mm.height/16)}function Cm(mm,Hm,Um){const dm=mm.bitrate*Zm(Hm)/mm.maxMacroblocks;return Um*Math.min(mm.bitrate,Math.max(mm.minBitrate,dm/Um))}class nm{constructor(mm){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/mm}setMaxFps(mm){const Hm=1e3/mm;this.nextDueMs+=Hm-this.intervalMs,this.intervalMs=Hm}shouldKeep(mm){return!(mm<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=mm-this.nextDueMs>this.intervalMs?mm+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const om=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],zm=["variable","constant"],Jm=["realtime","quality"],um=["quality","realtime"];class Tm{constructor(){this.canvas=null,this.context=null}scale(mm,Hm){if(mm.displayWidth===Hm.width&&mm.displayHeight===Hm.height)return mm;return this.contextFor(Hm).drawImage(mm,0,0,Hm.width,Hm.height),new VideoFrame(this.canvas,{timestamp:mm.timestamp,alpha:"discard"})}contextFor(mm){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(mm.width,mm.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===mm.width&&this.canvas.height===mm.height||(this.canvas.width=mm.width,this.canvas.height=mm.height),this.context}}function em(mm){if(!mm)throw new Error("Assertion failed.")}const Sm=Math.PI/180,rm=(Math.PI,[1,0,0,0,1,0,0,0,1]),gm=mm=>{const Hm=mm*Sm,Um=Math.round(Math.cos(Hm)),dm=Math.round(Math.sin(Hm));return[Um,dm,0,-dm,Um,0,0,0,1]},ym=(mm,Hm)=>[1,0,0,0,1,0,mm,Hm,1],Em=(mm,Hm)=>{const Um=new Array(9);for(let dm=0;dm<3;dm++)for(let xm=0;xm<3;xm++)Um[3*dm+xm]=mm[3*dm]*Hm[xm]+mm[3*dm+1]*Hm[3+xm]+mm[3*dm+2]*Hm[6+xm];return Um},Vm=mm=>mm&&mm[mm.length-1],Wm=mm=>mm>=0&&mm<2**32,Om=mm=>{let Hm=0;for(;0===mm.readBits(1)&&Hm<32;)Hm++;if(Hm>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<Hm)-1+mm.readBits(Hm)},fm=mm=>{const Hm=Om(mm);return 0===(1&Hm)?-(Hm>>1):Hm+1>>1},Gm=mm=>mm.constructor===Uint8Array?mm:ArrayBuffer.isView(mm)?new Uint8Array(mm.buffer,mm.byteOffset,mm.byteLength):new Uint8Array(mm),wm=mm=>mm.constructor===DataView?mm:ArrayBuffer.isView(mm)?new DataView(mm.buffer,mm.byteOffset,mm.byteLength):new DataView(mm),Ym="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const Hm=new Uint8Array(3*mm.length);let Um=0;for(let dm=0;dm<mm.length;dm++){let xm=mm.charCodeAt(dm);if(xm<128)Hm[Um++]=xm;else if(xm<2048)Hm[Um++]=192|xm>>6,Hm[Um++]=128|63&xm;else if(xm<55296||xm>57343)Hm[Um++]=224|xm>>12,Hm[Um++]=128|xm>>6&63,Hm[Um++]=128|63&xm;else{const Am=dm+1<mm.length?mm.charCodeAt(dm+1):0;xm<56320&&Am>=56320&&Am<=57343?(xm=65536+(xm-55296<<10)+(Am-56320),dm++,Hm[Um++]=240|xm>>18,Hm[Um++]=128|xm>>12&63,Hm[Um++]=128|xm>>6&63,Hm[Um++]=128|63&xm):(Hm[Um++]=239,Hm[Um++]=191,Hm[Um++]=189)}}return Hm.slice(0,Um)}},im=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Ym),mH={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},HH={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},UH={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},dH=mm=>!mm||null==mm.primaries&&null==mm.transfer&&null==mm.matrix&&null==mm.fullRange,xH=mm=>mm instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&mm instanceof SharedArrayBuffer||ArrayBuffer.isView(mm);class AH{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let mm;const Hm=new Promise((Hm=>{let Um=!1;mm=()=>{Um||(Hm(),this.pending--,Um=!0)}})),Um=this.currentPromise;return this.currentPromise=Hm,this.pending++,await Um,mm}}const DH=()=>{let mm,Hm;return{promise:new Promise(((Um,dm)=>{mm=Um,Hm=dm})),resolve:mm,reject:Hm}},BH=mm=>{throw new Error(`Unexpected value: ${mm}`)},PH=(mm,Hm,Um,dm)=>{Um>>>=0,Um&=16777215,dm?(mm.setUint8(Hm,255&Um),mm.setUint8(Hm+1,Um>>>8&255),mm.setUint8(Hm+2,Um>>>16&255)):(mm.setUint8(Hm,Um>>>16&255),mm.setUint8(Hm+1,Um>>>8&255),mm.setUint8(Hm+2,255&Um))},LH="und",FH=mm=>{let Hm=0;for(;0!==mm;)mm&=mm-1,Hm++;return Hm},hH=/^[a-z]{3}$/,bH=1e6*(1+Number.EPSILON);const aH=(async()=>{})().constructor,kH=mm=>mm instanceof aH||mm instanceof Promise||"function"===typeof mm?.then,RH=function*(mm){for(const Hm in mm){const Um=mm[Hm];void 0!==Um&&(yield{key:Hm,value:Um})}},lH=mm=>"number"===typeof mm&&!Number.isNaN(mm),IH=mm=>{em(Number.isInteger(mm.num)),em(Number.isInteger(mm.den)),em(0!==mm.den);let Hm=Math.abs(mm.num),Um=Math.abs(mm.den);for(;0!==Um;){const mm=Hm%Um;Hm=Um,Um=mm}const dm=Hm||1;return{num:mm.num/dm,den:mm.den/dm}};new Map,new Map;const NH=mm=>Array.isArray(mm)?mm:[mm];class sH{constructor(){this._listeners=new Map}on(mm,Hm,Um){this._listeners.has(mm)||this._listeners.set(mm,new Set);const dm={fn:Hm,once:Um?.once??!1};return this._listeners.get(mm).add(dm),()=>{this._listeners.get(mm)?.delete(dm)}}_emit(){for(var mm=arguments.length,Hm=new Array(mm),Um=0;Um<mm;Um++)Hm[Um]=arguments[Um];const[dm,xm]=Hm,Am=this._listeners.get(dm);if(Am)for(const Bm of Am){try{Bm.fn(xm)}catch(Dm){console.error(Dm)}Bm.once&&Am.delete(Bm)}}}const pH=mm=>null!==mm&&"object"===typeof mm&&Object.getPrototypeOf(mm)===Object.prototype&&Object.values(mm).every((mm=>"string"===typeof mm));class MH{constructor(mm,Hm){if(this.data=mm,this.mimeType=Hm,!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof Hm)throw new TypeError("mimeType must be a string.")}}class KH{constructor(mm,Hm,Um,dm){if(this.data=mm,this.mimeType=Hm,this.name=Um,this.description=dm,!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==Hm&&"string"!==typeof Hm)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Um&&"string"!==typeof Um)throw new TypeError("name, when provided, must be a string.");if(void 0!==dm&&"string"!==typeof dm)throw new TypeError("description, when provided, must be a string.")}}class QH{constructor(mm){this.bytes=mm,this.pos=0}seekToByte(mm){this.pos=8*mm}readBit(){const mm=Math.floor(this.pos/8),Hm=this.bytes[mm]??0,Um=7-(7&this.pos),dm=(Hm&1<<Um)>>Um;return this.pos++,dm}readBits(mm){if(1===mm)return this.readBit();let Hm=0;for(let Um=0;Um<mm;Um++)Hm<<=1,Hm|=this.readBit();return Hm}writeBits(mm,Hm){const Um=this.pos+mm;for(let dm=this.pos;dm<Um;dm++){const mm=Math.floor(dm/8);let xm=this.bytes[mm];const Am=7-(7&dm);xm&=~(1<<Am),xm|=(Hm&1<<Um-dm-1)>>Um-dm-1<<Am,this.bytes[mm]=xm}this.pos=Um}copyBits(mm,Hm){let Um=0;for(;Um<mm-7;Um+=8)this.writeBits(8,Hm.readBits(8));const dm=mm-Um;dm>0&&this.writeBits(dm,Hm.readBits(dm))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const mm=this.pos/8,Hm=this.bytes[mm]??0;return this.pos+=8,Hm}skipBits(mm){this.pos+=mm}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const mm=new QH(this.bytes);return mm.pos=this.pos,mm}}const qH=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],cH=[-1,1,2,3,4,5,6,8],vH=mm=>{const Hm=5===mm.objectType||29===mm.objectType,Um=29===mm.objectType,dm=Hm?mm.outputSampleRate/2:mm.outputSampleRate,xm=Um?1:mm.outputNumberOfChannels,Am=cH.indexOf(xm);if(-1===Am)throw new TypeError(`Unsupported number of channels: ${mm.outputNumberOfChannels}`);let Dm=16;mm.objectType>=32&&(Dm+=6),15===jH(dm)&&(Dm+=24),Hm&&(Dm+=9,15===jH(mm.outputSampleRate)&&(Dm+=24));const Bm=Math.ceil(Dm/8),Pm=new Uint8Array(Bm),Lm=new QH(Pm);return XH(Lm,mm.objectType),tH(Lm,dm),Lm.writeBits(4,Am),Hm&&(tH(Lm,mm.outputSampleRate),XH(Lm,2)),Lm.writeBits(3,0),Pm},XH=(mm,Hm)=>{Hm<32?mm.writeBits(5,Hm):(mm.writeBits(5,31),mm.writeBits(6,Hm-32))},tH=(mm,Hm)=>{const Um=jH(Hm);mm.writeBits(4,Um),15===Um&&mm.writeBits(24,Hm)},jH=mm=>{const Hm=qH.indexOf(mm);return-1===Hm?15:Hm};var ZH;!function(mm){mm[mm.Silent=0]="Silent",mm[mm.Errors=1]="Errors",mm[mm.Warnings=2]="Warnings",mm[mm.Info=3]="Info"}(ZH||(ZH={}));class CH{constructor(){}static get level(){return CH._level}static set level(mm){if(mm!==ZH.Silent&&mm!==ZH.Errors&&mm!==ZH.Warnings&&mm!==ZH.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");CH._level=mm}static get _emitter(){return CH._emitterInstance??=new sH}static on(mm,Hm,Um){return CH._emitter.on(mm,Hm,Um)}static _error(){for(var mm=arguments.length,Hm=new Array(mm),Um=0;Um<mm;Um++)Hm[Um]=arguments[Um];CH._emitter._emit("error",Hm),CH._level>=ZH.Errors&&console.error(...Hm)}static _warn(){for(var mm=arguments.length,Hm=new Array(mm),Um=0;Um<mm;Um++)Hm[Um]=arguments[Um];CH._emitter._emit("warn",Hm),CH._level>=ZH.Warnings&&console.warn(...Hm)}static _info(){for(var mm=arguments.length,Hm=new Array(mm),Um=0;Um<mm;Um++)Hm[Um]=arguments[Um];CH._emitter._emit("info",Hm),CH._level>=ZH.Info&&console.info(...Hm)}}CH._level=ZH.Info,CH._emitterInstance=null;const nH=[48e3,44100,32e3],oH=[24e3,22050,16e3],zH="Mediabunny v1.61.3";var JH,uH;!function(mm){mm[mm.NON_IDR_SLICE=1]="NON_IDR_SLICE",mm[mm.SLICE_DPA=2]="SLICE_DPA",mm[mm.SLICE_DPB=3]="SLICE_DPB",mm[mm.SLICE_DPC=4]="SLICE_DPC",mm[mm.IDR=5]="IDR",mm[mm.SEI=6]="SEI",mm[mm.SPS=7]="SPS",mm[mm.PPS=8]="PPS",mm[mm.AUD=9]="AUD",mm[mm.SPS_EXT=13]="SPS_EXT"}(JH||(JH={})),function(mm){mm[mm.RASL_N=8]="RASL_N",mm[mm.RASL_R=9]="RASL_R",mm[mm.BLA_W_LP=16]="BLA_W_LP",mm[mm.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",mm[mm.VPS_NUT=32]="VPS_NUT",mm[mm.SPS_NUT=33]="SPS_NUT",mm[mm.PPS_NUT=34]="PPS_NUT",mm[mm.AUD_NUT=35]="AUD_NUT",mm[mm.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",mm[mm.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(uH||(uH={}));const TH=function*(mm){let Hm=0,Um=-1;for(;Hm<mm.length-2;){const dm=mm.indexOf(0,Hm);if(-1===dm||dm>=mm.length-2)break;Hm=dm;let xm=0;Hm+3<mm.length&&0===mm[Hm+1]&&0===mm[Hm+2]&&1===mm[Hm+3]?xm=4:0===mm[Hm+1]&&1===mm[Hm+2]&&(xm=3),0!==xm?(-1!==Um&&Hm>Um&&(yield{offset:Um,length:Hm-Um}),Um=Hm+xm,Hm=Um):Hm++}-1!==Um&&Um<mm.length&&(yield{offset:Um,length:mm.length-Um})},eH=mm=>31&mm,SH=mm=>{const Hm=[],Um=mm.length;for(let dm=0;dm<Um;dm++)dm+2<Um&&0===mm[dm]&&0===mm[dm+1]&&3===mm[dm+2]?(Hm.push(0,0),dm+=2):Hm.push(mm[dm]);return new Uint8Array(Hm)},rH=(new Uint8Array([0,0,0,1]),(mm,Hm)=>{const Um=mm.reduce(((mm,Um)=>mm+Hm+Um.byteLength),0),dm=new Uint8Array(Um);let xm=0;for(const Am of mm){const mm=new DataView(dm.buffer,dm.byteOffset,dm.byteLength);switch(Hm){case 1:mm.setUint8(xm,Am.byteLength);break;case 2:mm.setUint16(xm,Am.byteLength,!1);break;case 3:PH(mm,xm,Am.byteLength,!1);break;case 4:mm.setUint32(xm,Am.byteLength,!1)}xm+=Hm,dm.set(Am,xm),xm+=Am.byteLength}return dm}),gH=mm=>{try{const Hm=[],Um=[],dm=[];for(const Bm of TH(mm)){const xm=mm.subarray(Bm.offset,Bm.offset+Bm.length),Am=eH(xm[0]);Am===JH.SPS?Hm.push(xm):Am===JH.PPS?Um.push(xm):Am===JH.SPS_EXT&&dm.push(xm)}if(0===Hm.length)return null;if(0===Um.length)return null;const xm=Hm[0],Am=EH(xm);em(null!==Am);const Dm=100===Am.profileIdc||110===Am.profileIdc||122===Am.profileIdc||144===Am.profileIdc;return{configurationVersion:1,avcProfileIndication:Am.profileIdc,profileCompatibility:Am.constraintFlags,avcLevelIndication:Am.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:Hm,pictureParameterSets:Um,chromaFormat:Dm?Am.chromaFormatIdc:null,bitDepthLumaMinus8:Dm?Am.bitDepthLumaMinus8:null,bitDepthChromaMinus8:Dm?Am.bitDepthChromaMinus8:null,sequenceParameterSetExt:Dm?dm:null}}catch(Hm){return CH._error("Error building AVC Decoder Configuration Record:",Hm),null}},yH={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},EH=mm=>{try{const Hm=SH(mm),Um=new QH(Hm);Um.skipBits(1),Um.skipBits(2);if(7!==Um.readBits(5))return null;const dm=Um.readAlignedByte(),xm=Um.readAlignedByte(),Am=Um.readAlignedByte();Om(Um);let Dm=1,Bm=0,Pm=0,Lm=0;if(100===dm||110===dm||122===dm||244===dm||44===dm||83===dm||86===dm||118===dm||128===dm){Dm=Om(Um),3===Dm&&(Lm=Um.readBits(1)),Bm=Om(Um),Pm=Om(Um),Um.skipBits(1);if(Um.readBits(1))for(let mm=0;mm<(3!==Dm?8:12);mm++){if(Um.readBits(1)){const Hm=mm<6?16:64;let dm=8,xm=8;for(let mm=0;mm<Hm;mm++){if(0!==xm){xm=(dm+fm(Um)+256)%256}dm=0===xm?dm:xm}}}}Om(Um);const Fm=Om(Um);if(0===Fm)Om(Um);else if(1===Fm){Um.skipBits(1),fm(Um),fm(Um);const mm=Om(Um);for(let Hm=0;Hm<mm;Hm++)fm(Um)}Om(Um),Um.skipBits(1);const hm=Om(Um),bm=Om(Um),am=16*(hm+1),km=16*(bm+1);let Rm=am,lm=km;const Im=Um.readBits(1);Im||Um.skipBits(1),Um.skipBits(1);if(Um.readBits(1)){const mm=Om(Um),Hm=Om(Um),dm=Om(Um),xm=Om(Um);let Am,Bm;if(0===(0===Lm?Dm:0))Am=1,Bm=2-Im;else{Am=3===Dm?1:2,Bm=(1===Dm?2:1)*(2-Im)}Rm-=Am*(mm+Hm),lm-=Bm*(dm+xm)}let Nm=2,sm=2,pm=2,Mm=0,Km={num:1,den:1},Qm=null,qm=null,cm=null,Xm=null;const tm=Um.pos;if(Um.readBits(1)){if(Um.readBits(1)){const mm=Um.readBits(8);if(255===mm)Km={num:Um.readBits(16),den:Um.readBits(16)};else{const Hm=yH[mm];Hm&&(Km=Hm)}}Um.readBits(1)&&Um.skipBits(1);if(Um.readBits(1)){Um.skipBits(3),Mm=Um.readBits(1);Um.readBits(1)&&(Nm=Um.readBits(8),sm=Um.readBits(8),pm=Um.readBits(8))}Um.readBits(1)&&(Om(Um),Om(Um));Um.readBits(1)&&(Um.skipBits(32),Um.skipBits(32),Um.skipBits(1));const mm=Um.readBits(1);mm&&VH(Um);const Hm=Um.readBits(1);Hm&&VH(Um),(mm||Hm)&&Um.skipBits(1),Um.skipBits(1),cm=Um.pos,Xm=Um.readBits(1),Xm&&(Um.skipBits(1),Om(Um),Om(Um),Om(Um),Om(Um),Qm=Om(Um),qm=Om(Um))}if(null===Qm){em(null===qm);if(44!==dm&&86!==dm&&100!==dm&&110!==dm&&122!==dm&&244!==dm||!(16&xm)){const mm=hm+1,Hm=(2-Im)*(bm+1),Um=QU.find((mm=>mm.level>=Am))??Vm(QU),dm=Math.min(Math.floor(Um.maxDpbMbs/(mm*Hm)),16);Qm=dm,qm=dm}else Qm=0,qm=0}return em(null!==qm),{emulationUnpreventedBytes:Hm,profileIdc:dm,constraintFlags:xm,levelIdc:Am,frameMbsOnlyFlag:Im,chromaFormatIdc:Dm,bitDepthLumaMinus8:Bm,bitDepthChromaMinus8:Pm,codedWidth:am,codedHeight:km,displayWidth:Rm,displayHeight:lm,pixelAspectRatio:Km,colourPrimaries:Nm,matrixCoefficients:pm,transferCharacteristics:sm,fullRangeFlag:Mm,numReorderFrames:Qm,maxDecFrameBuffering:qm,vuiParametersFlagBitOffset:tm,bitstreamRestrictionFlagBitOffset:cm,bitstreamRestrictionFlag:Xm}}catch(Hm){return CH._error("Error parsing AVC SPS:",Hm),null}},VH=mm=>{const Hm=Om(mm);mm.skipBits(4),mm.skipBits(4);for(let Um=0;Um<=Hm;Um++)Om(mm),Om(mm),mm.skipBits(1);mm.skipBits(5),mm.skipBits(5),mm.skipBits(5),mm.skipBits(5)},WH=mm=>mm>>1&63,OH=mm=>{try{const Hm=[],Um=[],dm=[],xm=[];for(const Pm of TH(mm)){const Am=mm.subarray(Pm.offset,Pm.offset+Pm.length),Dm=WH(Am[0]);Dm===uH.VPS_NUT?Hm.push(Am):Dm===uH.SPS_NUT?Um.push(Am):Dm===uH.PPS_NUT?dm.push(Am):Dm!==uH.PREFIX_SEI_NUT&&Dm!==uH.SUFFIX_SEI_NUT||xm.push(Am)}if(0===Um.length||0===dm.length)return null;const Am=(mm=>{try{const Hm=new QH(SH(mm));Hm.skipBits(16),Hm.readBits(4);const Um=Hm.readBits(3),dm=Hm.readBits(1),{general_profile_space:xm,general_tier_flag:Am,general_profile_idc:Dm,general_profile_compatibility_flags:Bm,general_constraint_indicator_flags:Pm,general_level_idc:Lm}=fH(Hm,Um);Om(Hm);const Fm=Om(Hm);let hm=0;3===Fm&&(hm=Hm.readBits(1));const bm=Om(Hm),am=Om(Hm);let km=bm,Rm=am;if(Hm.readBits(1)){const mm=Om(Hm),Um=Om(Hm),dm=Om(Hm),xm=Om(Hm);let Am=1,Dm=1;const Bm=0===hm?Fm:0;1===Bm?(Am=2,Dm=2):2===Bm&&(Am=2,Dm=1),km-=(mm+Um)*Am,Rm-=(dm+xm)*Dm}const lm=Om(Hm),Im=Om(Hm);Om(Hm);const Nm=Hm.readBits(1);let sm=0;for(let mm=Nm?0:Um;mm<=Um;mm++)Om(Hm),sm=Om(Hm),Om(Hm);Om(Hm),Om(Hm),Om(Hm),Om(Hm),Om(Hm),Om(Hm),Hm.readBits(1)&&Hm.readBits(1)&&GH(Hm),Hm.skipBits(1),Hm.skipBits(1),Hm.readBits(1)&&(Hm.skipBits(4),Hm.skipBits(4),Om(Hm),Om(Hm),Hm.skipBits(1));const pm=Om(Hm);if(wH(Hm,pm),Hm.readBits(1)){const mm=Om(Hm);for(let Um=0;Um<mm;Um++)Om(Hm),Hm.skipBits(1)}Hm.skipBits(1),Hm.skipBits(1);let Mm=2,Km=2,Qm=2,qm=0,cm=0,Xm={num:1,den:1};if(Hm.readBits(1)){const mm=iH(Hm,Um);Xm=mm.pixelAspectRatio,Mm=mm.colourPrimaries,Km=mm.transferCharacteristics,Qm=mm.matrixCoefficients,qm=mm.fullRangeFlag,cm=mm.minSpatialSegmentationIdc}return{displayWidth:km,displayHeight:Rm,pixelAspectRatio:Xm,colourPrimaries:Mm,transferCharacteristics:Km,matrixCoefficients:Qm,fullRangeFlag:qm,maxDecFrameBuffering:sm+1,spsMaxSubLayersMinus1:Um,spsTemporalIdNestingFlag:dm,generalProfileSpace:xm,generalTierFlag:Am,generalProfileIdc:Dm,generalProfileCompatibilityFlags:Bm,generalConstraintIndicatorFlags:Pm,generalLevelIdc:Lm,chromaFormatIdc:Fm,bitDepthLumaMinus8:lm,bitDepthChromaMinus8:Im,minSpatialSegmentationIdc:cm}}catch(Hm){return CH._error("Error parsing HEVC SPS:",Hm),null}})(Um[0]);if(!Am)return null;let Dm=0;if(dm.length>0){const mm=dm[0],Hm=new QH(SH(mm));Hm.skipBits(16),Om(Hm),Om(Hm),Hm.skipBits(1),Hm.skipBits(1),Hm.skipBits(3),Hm.skipBits(1),Hm.skipBits(1),Om(Hm),Om(Hm),fm(Hm),Hm.skipBits(1),Hm.skipBits(1),Hm.readBits(1)&&Om(Hm),fm(Hm),fm(Hm),Hm.skipBits(1),Hm.skipBits(1),Hm.skipBits(1),Hm.skipBits(1);const Um=Hm.readBits(1),xm=Hm.readBits(1);Dm=Um||xm?Um&&!xm?2:!Um&&xm?3:0:0}const Bm=[...Hm.length?[{arrayCompleteness:1,nalUnitType:uH.VPS_NUT,nalUnits:Hm}]:[],...Um.length?[{arrayCompleteness:1,nalUnitType:uH.SPS_NUT,nalUnits:Um}]:[],...dm.length?[{arrayCompleteness:1,nalUnitType:uH.PPS_NUT,nalUnits:dm}]:[],...xm.length?[{arrayCompleteness:1,nalUnitType:WH(xm[0][0]),nalUnits:xm}]:[]];return{configurationVersion:1,generalProfileSpace:Am.generalProfileSpace,generalTierFlag:Am.generalTierFlag,generalProfileIdc:Am.generalProfileIdc,generalProfileCompatibilityFlags:Am.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Am.generalConstraintIndicatorFlags,generalLevelIdc:Am.generalLevelIdc,minSpatialSegmentationIdc:Am.minSpatialSegmentationIdc,parallelismType:Dm,chromaFormatIdc:Am.chromaFormatIdc,bitDepthLumaMinus8:Am.bitDepthLumaMinus8,bitDepthChromaMinus8:Am.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Am.spsMaxSubLayersMinus1+1,temporalIdNested:Am.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Bm}}catch(Hm){return CH._error("Error building HEVC Decoder Configuration Record:",Hm),null}},fH=(mm,Hm)=>{const Um=mm.readBits(2),dm=mm.readBits(1),xm=mm.readBits(5);let Am=0;for(let Fm=0;Fm<32;Fm++)Am=Am<<1|mm.readBits(1);const Dm=new Uint8Array(6);for(let Fm=0;Fm<6;Fm++)Dm[Fm]=mm.readBits(8);const Bm=mm.readBits(8),Pm=[],Lm=[];for(let Fm=0;Fm<Hm;Fm++)Pm.push(mm.readBits(1)),Lm.push(mm.readBits(1));if(Hm>0)for(let Fm=Hm;Fm<8;Fm++)mm.skipBits(2);for(let Fm=0;Fm<Hm;Fm++)Pm[Fm]&&mm.skipBits(88),Lm[Fm]&&mm.skipBits(8);return{general_profile_space:Um,general_tier_flag:dm,general_profile_idc:xm,general_profile_compatibility_flags:Am,general_constraint_indicator_flags:Dm,general_level_idc:Bm}},GH=mm=>{for(let Hm=0;Hm<4;Hm++)for(let Um=0;Um<(3===Hm?2:6);Um++){if(mm.readBits(1)){const Um=Math.min(64,1<<4+(Hm<<1));Hm>1&&fm(mm);for(let Hm=0;Hm<Um;Hm++)fm(mm)}else Om(mm)}},wH=(mm,Hm)=>{const Um=[];for(let dm=0;dm<Hm;dm++)Um[dm]=YH(mm,dm,Hm,Um)},YH=(mm,Hm,Um,dm)=>{let xm=0,Am=0,Dm=0;if(0!==Hm&&(Am=mm.readBits(1)),Am){if(Hm===Um){Dm=Hm-(Om(mm)+1)}else Dm=Hm-1;mm.readBits(1),Om(mm);const Am=dm[Dm]??0;for(let Hm=0;Hm<=Am;Hm++){mm.readBits(1)||mm.readBits(1)}xm=dm[Dm]}else{const Hm=Om(mm),Um=Om(mm);for(let dm=0;dm<Hm;dm++)Om(mm),mm.readBits(1);for(let dm=0;dm<Um;dm++)Om(mm),mm.readBits(1);xm=Hm+Um}return xm},iH=(mm,Hm)=>{let Um=2,dm=2,xm=2,Am=0,Dm=0,Bm={num:1,den:1};if(mm.readBits(1)){const Hm=mm.readBits(8);if(255===Hm)Bm={num:mm.readBits(16),den:mm.readBits(16)};else{const mm=yH[Hm];mm&&(Bm=mm)}}return mm.readBits(1)&&mm.readBits(1),mm.readBits(1)&&(mm.readBits(3),Am=mm.readBits(1),mm.readBits(1)&&(Um=mm.readBits(8),dm=mm.readBits(8),xm=mm.readBits(8))),mm.readBits(1)&&(Om(mm),Om(mm)),mm.readBits(1),mm.readBits(1),mm.readBits(1),mm.readBits(1)&&(Om(mm),Om(mm),Om(mm),Om(mm)),mm.readBits(1)&&(mm.readBits(32),mm.readBits(32),mm.readBits(1)&&Om(mm),mm.readBits(1)&&mU(mm,!0,Hm)),mm.readBits(1)&&(mm.readBits(1),mm.readBits(1),mm.readBits(1),Dm=Om(mm),Om(mm),Om(mm),Om(mm),Om(mm)),{pixelAspectRatio:Bm,colourPrimaries:Um,transferCharacteristics:dm,matrixCoefficients:xm,fullRangeFlag:Am,minSpatialSegmentationIdc:Dm}},mU=(mm,Hm,Um)=>{let dm=!1,xm=!1,Am=!1;Hm&&(dm=1===mm.readBits(1),xm=1===mm.readBits(1),(dm||xm)&&(Am=1===mm.readBits(1),Am&&(mm.readBits(8),mm.readBits(5),mm.readBits(1),mm.readBits(5)),mm.readBits(4),mm.readBits(4),Am&&mm.readBits(4),mm.readBits(5),mm.readBits(5),mm.readBits(5)));for(let Dm=0;Dm<=Um;Dm++){let Hm=!0;1===mm.readBits(1)||(Hm=1===mm.readBits(1));let Um=!1;Hm?Om(mm):Um=1===mm.readBits(1);let Dm=1;if(!Um){Dm=Om(mm)+1}dm&&HU(mm,Dm,Am),xm&&HU(mm,Dm,Am)}},HU=(mm,Hm,Um)=>{for(let dm=0;dm<Hm;dm++)Om(mm),Om(mm),Um&&(Om(mm),Om(mm)),mm.readBits(1)};var UU;!function(mm){mm[mm.audAllowed=0]="audAllowed",mm[mm.beforeFirstVcl=1]="beforeFirstVcl",mm[mm.afterFirstVcl=2]="afterFirstVcl",mm[mm.eoBitstreamAllowed=3]="eoBitstreamAllowed",mm[mm.noMoreDataAllowed=4]="noMoreDataAllowed"}(UU||(UU={}));const dU=mm=>{const Hm=wm(mm),Um=Hm.getUint8(9),dm=Hm.getUint16(10,!0),xm=Hm.getUint32(12,!0),Am=Hm.getInt16(16,!0),Dm=Hm.getUint8(18);let Bm=null;return Dm&&(Bm=mm.subarray(19,21+Um)),{outputChannelCount:Um,preSkip:dm,inputSampleRate:xm,outputGain:Am,channelMappingFamily:Dm,channelMappingTable:Bm}};var xU;!function(mm){mm[mm.STREAMINFO=0]="STREAMINFO",mm[mm.VORBIS_COMMENT=4]="VORBIS_COMMENT",mm[mm.PICTURE=6]="PICTURE"}(xU||(xU={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const AU=[1,2,3,6],DU=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],BU=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],PU=[16,16,20,20,0,24,24,0],LU=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],FU=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],hU=[32e3,44100,48e3,0],bU=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],aU=[512,1024,2048,4096],kU=mm=>{const Hm=RU(mm),Um=wm(mm);let dm=Hm?4*Math.ceil(Hm.frameSize/4):0,xm=null;for(;dm+4<=mm.length&&1683496997===Um.getUint32(dm);){const Hm=lU(mm.subarray(dm));if(!Hm)break;xm??=Hm,dm+=Hm.frameSize}if(Hm)return{frameSize:xm?dm:Hm.frameSize,sampleRate:Hm.sampleRate,numberOfChannels:Hm.numberOfChannels,sampleCount:Hm.sampleCount,channelLayout:Hm.channelLayout,pcmResolution:Hm.pcmResolution,bitRate:Hm.bitRate,core:Hm,hasExtensions:null!==xm};if(!xm?.asset)return null;const{asset:Am}=xm;return{frameSize:dm,sampleRate:Am.sampleRate,numberOfChannels:Am.numberOfChannels,sampleCount:Am.sampleCount,channelLayout:Am.channelLayout,pcmResolution:Am.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},RU=mm=>{if(mm.length<18)return null;if(127!==mm[0]||254!==mm[1]||128!==mm[2]||1!==mm[3])return null;const Hm=new QH(mm);if(Hm.skipBits(32),Hm.skipBits(1),31!==Hm.readBits(5))return null;const Um=Hm.readBits(1),dm=Hm.readBits(7)+1;if(dm%8!==0)return null;const xm=Hm.readBits(14)+1;if(xm<96)return null;const Am=Hm.readBits(6);if(Am>=LU.length)return null;const Dm=DU[Hm.readBits(4)];if(0===Dm)return null;const Bm=BU[Hm.readBits(5)];if(0!==Hm.readBits(1))return null;Hm.skipBits(4),Hm.skipBits(5);const Pm=Hm.readBits(2);if(3===Pm)return null;Hm.skipBits(1),Um&&Hm.skipBits(16),Hm.skipBits(7);const Lm=PU[Hm.readBits(3)];if(0===Lm)return null;const Fm=0!==Pm;return{frameSize:xm,sampleRate:Dm,numberOfChannels:LU[Am]+(Fm?1:0),sampleCount:32*dm,channelLayout:FU[Am]|(Fm?8:0),amode:Am,lfePresent:Fm,bitRate:Bm,pcmResolution:Lm}},lU=mm=>{if(mm.length<10)return null;if(100!==mm[0]||88!==mm[1]||32!==mm[2]||37!==mm[3])return null;const Hm=new QH(mm);Hm.skipBits(32),Hm.skipBits(8);const Um=Hm.readBits(2),dm=Hm.readBits(1),xm=8+4*dm,Am=16+4*dm;Hm.skipBits(xm);const Dm=Hm.readBits(Am)+1,Bm={frameSize:Dm,asset:null};if(!Hm.readBits(1))return Bm;const Pm=hU[Hm.readBits(2)],Lm=512*(Hm.readBits(3)+1);Hm.readBits(1)&&Hm.skipBits(36);const Fm=Hm.readBits(3)+1,hm=Hm.readBits(3)+1,bm=[];for(let Im=0;Im<Fm;Im++)bm.push(Hm.readBits(Um+1));for(const Im of bm)Hm.skipBits(8*FH(Im));if(Hm.readBits(1)){Hm.skipBits(2);const mm=Hm.readBits(2)+1<<2,Um=Hm.readBits(2)+1;Hm.skipBits(Um*mm)}for(let Im=0;Im<hm;Im++)Hm.skipBits(Am);Hm.skipBits(9),Hm.skipBits(3),Hm.readBits(1)&&Hm.skipBits(4),Hm.readBits(1)&&Hm.skipBits(24),Hm.readBits(1)&&Hm.skipBits(8*(Hm.readBits(10)+1));const am=Hm.readBits(5)+1,km=bU[Hm.readBits(4)],Rm=Hm.readBits(8)+1;let lm=0;if(Hm.readBits(1)&&(Rm>2&&Hm.skipBits(1),Rm>6&&Hm.skipBits(1),Hm.readBits(1))){const mm=Hm.readBits(2)+1<<2;lm=Hm.readBits(mm)}return 0===Pm||Hm.getBitsLeft()<0?Bm:{frameSize:Dm,asset:{sampleRate:km,numberOfChannels:Rm,sampleCount:Math.round(Lm*km/Pm),channelLayout:lm,pcmResolution:am}}},IU=mm=>{const Hm=new Uint8Array(20),Um=wm(Hm);Um.setUint32(0,mm.sampleRate),Um.setUint32(4,mm.bitRate),Um.setUint32(8,mm.bitRate),Hm[12]=mm.pcmResolution;const dm=mm.core&&!mm.hasExtensions?1:0,xm=new QH(Hm);return xm.seekToByte(13),xm.writeBits(2,Math.max(aU.indexOf(mm.sampleCount),0)),xm.writeBits(5,dm),xm.writeBits(1,mm.core?.lfePresent?1:0),xm.writeBits(6,mm.core?.amode??0),xm.writeBits(14,mm.core?mm.core.frameSize-1:0),xm.writeBits(1,0),xm.writeBits(3,0),xm.writeBits(16,mm.channelLayout),xm.writeBits(1,0),xm.writeBits(1,0),xm.writeBits(1,0),xm.writeBits(5,0),Hm},NU=["avc","hevc","vp9","av1","vp8","prores"],sU=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],pU=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],MU=[...pU,...sU],KU=["webvtt"],QU=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],qU=["ap4x","ap4h","apch","apcn","apcs","apco"],cU=["dtsc","dtsh","dtsl","dtse"],vU=mm=>{const Hm=mm.split("."),Um=Number(Hm[1]),dm=Hm[2],xm=(Um<<5)+Number(dm.slice(0,-1)),Am="H"===dm.slice(-1)?1:0,Dm=Number(Hm[3]);return[129,xm,(Am<<7)+((8===Dm?0:1)<<6)+((12===Dm?1:0)<<5)+((Hm[4]?Number(Hm[4]):0)<<4)+((Hm[5]?Number(Hm[5][0]):1)<<3)+((Hm[5]?Number(Hm[5][1]):1)<<2)+(Hm[5]?Number(Hm[5][2]):0),0]},XU=/^pcm-([usf])(\\d+)(be)?$/,tU=mm=>{if(em(sU.includes(mm)),"ulaw"===mm)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===mm)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const Hm=XU.exec(mm);let Um;em(Hm),Um="u"===Hm[1]?"unsigned":"s"===Hm[1]?"signed":"float";return{dataType:Um,sampleSize:Number(Hm[2])/8,littleEndian:"be"!==Hm[3],silentValue:"pcm-u8"===mm?128:0}},jU=mm=>mm.startsWith("avc1")||mm.startsWith("avc3")?"avc":mm.startsWith("hev1")||mm.startsWith("hvc1")?"hevc":"vp8"===mm?"vp8":mm.startsWith("vp09")?"vp9":mm.startsWith("av01")?"av1":qU.includes(mm)?"prores":"mp3"===mm||"mp4a.69"===mm||"mp4a.6B"===mm||"mp4a.6b"===mm||"mp4a.40.34"===mm?"mp3":mm.startsWith("mp4a.40.")||"mp4a.67"===mm?"aac":"opus"===mm||"Opus"===mm?"opus":"vorbis"===mm?"vorbis":"flac"===mm?"flac":"ac-3"===mm||"ac3"===mm?"ac3":"ec-3"===mm||"eac3"===mm?"eac3":cU.includes(mm)?"dts":"ulaw"===mm?"ulaw":"alaw"===mm?"alaw":XU.test(mm)?mm:"webvtt"===mm?"webvtt":null,ZU=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...qU],CU=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,nU=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,oU=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,zU=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,JU=(mm,Hm)=>{if(!mm)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Video chunk metadata must be an object.");if(!mm.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof mm.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof mm.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ZU.some((Hm=>mm.decoderConfig.codec.startsWith(Hm))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(mm.decoderConfig.codedWidth)||mm.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(mm.decoderConfig.codedHeight)||mm.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==mm.decoderConfig.displayAspectWidth&&(!Number.isInteger(mm.decoderConfig.displayAspectWidth)||mm.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==mm.decoderConfig.displayAspectHeight&&(!Number.isInteger(mm.decoderConfig.displayAspectHeight)||mm.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==mm.decoderConfig.displayAspectWidth!==(void 0!==mm.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==mm.decoderConfig.description&&!xH(mm.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==mm.decoderConfig.colorSpace){const{colorSpace:Hm}=mm.decoderConfig;if("object"!==typeof Hm)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Um=Object.keys(mH);if(null!=Hm.primaries&&!Um.includes(Hm.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Um.join(", ")}.`);const dm=Object.keys(HH);if(null!=Hm.transfer&&!dm.includes(Hm.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${dm.join(", ")}.`);const xm=Object.keys(UH);if(null!=Hm.matrix&&!xm.includes(Hm.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${xm.join(", ")}.`);if(null!=Hm.fullRange&&"boolean"!==typeof Hm.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(mm.decoderConfig.codec.startsWith("avc1")||mm.decoderConfig.codec.startsWith("avc3")){if(!CU.test(mm.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(mm.decoderConfig.codec.startsWith("hev1")||mm.decoderConfig.codec.startsWith("hvc1")){if(!nU.test(mm.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(mm.decoderConfig.codec.startsWith("vp8")){if("vp8"!==mm.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(mm.decoderConfig.codec.startsWith("vp09")){if(!oU.test(mm.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(mm.decoderConfig.codec.startsWith("av01")){if(!zU.test(mm.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(qU.some((Hm=>mm.decoderConfig.codec.startsWith(Hm)))&&!qU.some((Hm=>mm.decoderConfig.codec===Hm)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${qU.join(", ")}.`);if(null!==Hm&&jU(mm.decoderConfig.codec)!==Hm)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${mm.decoderConfig.codec}\' does not fit to the track codec \'${Hm}\'.`)},uU=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],TU=(mm,Hm)=>{if(!mm)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Audio chunk metadata must be an object.");if(!mm.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof mm.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof mm.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!uU.some((Hm=>mm.decoderConfig.codec.startsWith(Hm))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(mm.decoderConfig.sampleRate)||mm.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(mm.decoderConfig.numberOfChannels)||mm.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==mm.decoderConfig.description&&!xH(mm.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(mm.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==mm.decoderConfig.codec&&"mp4a.6B"!==mm.decoderConfig.codec&&"mp4a.6b"!==mm.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(mm.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("mp3")||mm.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==mm.decoderConfig.codec&&"mp4a.69"!==mm.decoderConfig.codec&&"mp4a.6B"!==mm.decoderConfig.codec&&"mp4a.6b"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(mm.decoderConfig.codec.startsWith("opus")){if("opus"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(mm.decoderConfig.description&&mm.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(mm.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!mm.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("flac")){if("flac"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const Hm=42;if(!mm.decoderConfig.description||mm.decoderConfig.description.byteLength<Hm)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("ac-3")||mm.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(mm.decoderConfig.codec.startsWith("ec-3")||mm.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(mm.decoderConfig.codec.startsWith("dts")){if(!cU.includes(mm.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${cU.join(", ")}.`)}else if((mm.decoderConfig.codec.startsWith("pcm")||mm.decoderConfig.codec.startsWith("ulaw")||mm.decoderConfig.codec.startsWith("alaw"))&&!sU.includes(mm.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${sU.join(", ")}).`);if(null!==Hm&&jU(mm.decoderConfig.codec)!==Hm)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${mm.decoderConfig.codec}\' does not fit to the track codec \'${Hm}\'.`)},eU=mm=>{if(!mm)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Subtitle metadata must be an object.");if(!mm.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof mm.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof mm.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var SU;!function(mm){mm[mm.FrameCount=1]="FrameCount",mm[mm.FileSize=2]="FileSize",mm[mm.Toc=4]="Toc"}(SU||(SU={}));class rU{constructor(mm,Hm,Um,dm,xm){this.bytes=mm,this.view=Hm,this.offset=Um,this.start=dm,this.end=xm,this.bufferPos=dm-Um}static tempFromBytes(mm){return new rU(mm,wm(mm),0,0,mm.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(mm){this.bufferPos=mm-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(mm){this.bufferPos+=mm}slice(mm){let Hm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-mm;if(mm<this.start||mm+Hm>this.end)throw new RangeError("Slicing outside of original slice.");return new rU(this.bytes,this.view,this.offset,mm,mm+Hm)}}const gU=(mm,Hm)=>{if(mm.filePos<mm.start||mm.filePos+Hm>mm.end)throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+Hm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)},yU=(mm,Hm)=>{gU(mm,Hm);const Um=mm.bytes.subarray(mm.bufferPos,mm.bufferPos+Hm);return mm.bufferPos+=Hm,Um};var EU,VU;!function(mm){mm[mm.Unsynchronisation=128]="Unsynchronisation",mm[mm.ExtendedHeader=64]="ExtendedHeader",mm[mm.ExperimentalIndicator=32]="ExperimentalIndicator",mm[mm.Footer=16]="Footer"}(EU||(EU={})),function(mm){mm[mm.ISO_8859_1=0]="ISO_8859_1",mm[mm.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",mm[mm.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",mm[mm.UTF_8=3]="UTF_8"}(VU||(VU={}));class WU{constructor(mm){this.mutex=new AH,this.trackTimestampInfo=new WeakMap,this.output=mm}onTrackClose(mm){}validateTimestamp(mm,Hm,Um){let dm=this.trackTimestampInfo.get(mm);if(dm){if(Um&&(dm.maxTimestampBeforeLastKeyPacket=dm.maxTimestamp),null!==dm.maxTimestampBeforeLastKeyPacket&&Hm<dm.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Hm}s, but largest timestamp is ${dm.maxTimestampBeforeLastKeyPacket}s.`);dm.maxTimestamp=Math.max(dm.maxTimestamp,Hm)}else{if(!Um)throw new Error("First packet must be a key packet.");dm={maxTimestamp:Hm,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(mm,dm)}}}const OU=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const fU=mm=>{const Hm=Math.floor(mm/36e5),Um=Math.floor(mm%36e5/6e4),dm=Math.floor(mm%6e4/1e3),xm=mm%1e3;return Hm.toString().padStart(2,"0")+":"+Um.toString().padStart(2,"0")+":"+dm.toString().padStart(2,"0")+"."+xm.toString().padStart(3,"0")};class GU{constructor(mm){this.writer=mm,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(mm){this.helperView.setUint32(0,mm,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(mm){this.helperView.setUint32(0,Math.floor(mm/2**32),!1),this.helperView.setUint32(4,mm,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(mm){for(let Hm=0;Hm<mm.length;Hm++)this.helperView.setUint8(Hm%8,mm.charCodeAt(Hm)),Hm%8===7&&this.writer.write(this.helper);mm.length%8!==0&&this.writer.write(this.helper.subarray(0,mm.length%8))}writeBox(mm){if(this.offsets.set(mm,this.writer.getPos()),mm.contents&&!mm.children)this.writeBoxHeader(mm,mm.size??mm.contents.byteLength+8),this.writer.write(mm.contents);else{const Hm=this.writer.getPos();if(this.writeBoxHeader(mm,0),mm.contents&&this.writer.write(mm.contents),mm.children)for(const xm of mm.children)xm&&this.writeBox(xm);const Um=this.writer.getPos(),dm=mm.size??Um-Hm;this.writer.seek(Hm),this.writeBoxHeader(mm,dm),this.writer.seek(Um)}}writeBoxHeader(mm,Hm){this.writeU32(mm.largeSize?1:Hm),this.writeAscii(mm.type),mm.largeSize&&this.writeU64(Hm)}measureBoxHeader(mm){return 8+(mm.largeSize?8:0)}patchBox(mm){const Hm=this.offsets.get(mm);em(void 0!==Hm);const Um=this.writer.getPos();this.writer.seek(Hm),this.writeBox(mm),this.writer.seek(Um)}measureBox(mm){if(mm.contents&&!mm.children){return this.measureBoxHeader(mm)+mm.contents.byteLength}{let Hm=this.measureBoxHeader(mm);if(mm.contents&&(Hm+=mm.contents.byteLength),mm.children)for(const Um of mm.children)Um&&(Hm+=this.measureBox(Um));return Hm}}}const wU=new Uint8Array(8),YU=new DataView(wU.buffer),iU=mm=>[(mm%256+256)%256],md=mm=>(YU.setUint16(0,mm,!1),[wU[0],wU[1]]),Hd=mm=>(YU.setInt16(0,mm,!1),[wU[0],wU[1]]),Ud=mm=>(YU.setUint32(0,mm,!1),[wU[1],wU[2],wU[3]]),dd=mm=>(YU.setUint32(0,mm,!1),[wU[0],wU[1],wU[2],wU[3]]),xd=mm=>(YU.setInt32(0,mm,!1),[wU[0],wU[1],wU[2],wU[3]]),Ad=mm=>(YU.setUint32(0,Math.floor(mm/2**32),!1),YU.setUint32(4,mm,!1),[wU[0],wU[1],wU[2],wU[3],wU[4],wU[5],wU[6],wU[7]]),Dd=mm=>(YU.setInt32(0,Math.floor(mm/2**32),!1),YU.setUint32(4,mm,!1),[wU[0],wU[1],wU[2],wU[3],wU[4],wU[5],wU[6],wU[7]]),Bd=mm=>(YU.setInt16(0,256*mm,!1),[wU[0],wU[1]]),Pd=mm=>(YU.setInt32(0,65536*mm,!1),[wU[0],wU[1],wU[2],wU[3]]),Ld=mm=>(YU.setInt32(0,2**30*mm,!1),[wU[0],wU[1],wU[2],wU[3]]),Fd=(mm,Hm)=>{const Um=[];let dm=mm;do{let mm=127&dm;dm>>=7,Um.length>0&&(mm|=128),Um.push(mm),void 0!==Hm&&Hm--}while(dm>0||Hm);return Um.reverse()},hd=function(mm){let Hm=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Um=Array(mm.length).fill(null).map(((Hm,Um)=>mm.charCodeAt(Um)));return Hm&&Um.push(0),Um},bd=mm=>[Pd(mm[0]),Pd(mm[1]),Ld(mm[2]),Pd(mm[3]),Pd(mm[4]),Ld(mm[5]),Pd(mm[6]),Pd(mm[7]),Ld(mm[8])],kd=(mm,Hm,Um)=>({type:mm,contents:Hm&&new Uint8Array(Hm.flat(10)),children:Um}),Rd=(mm,Hm,Um,dm,xm)=>kd(mm,[iU(Hm),Ud(Um),dm??[]],xm),ld=()=>kd("styp",[hd("iso5"),dd(0),hd("iso5"),hd("iso6"),hd("mp41"),hd("cmfc"),hd("dash")]),Id=(mm,Hm)=>{const Um=Math.max(0,mm.minWrittenTimestamp);let dm=Math.max(0,mm.maxWrittenEndTimestamp-Um);return Number.isFinite(dm)||(dm=0),Rd("sidx",1,0,[dd(1),dd(Ox),Ad(Gx(Um,Ox)),Ad(0),md(0),md(1),dd(2147483647&Hm),dd(Gx(dm,Ox)),dd(0)])},Nd=mm=>({type:"mdat",largeSize:mm}),sd=mm=>kd("moov",void 0,[pd(mm.creationTime,mm.trackDatas),...mm.trackDatas.map((Hm=>Md(Hm,mm.creationTime))),mm.isFragmented?Px(mm.trackDatas):null,Kx(mm)]),pd=(mm,Hm)=>{const Um=Math.max(0,...Hm.map((mm=>Math.max(0,Gx(wx(mm),Ox)+Gx(mm.startTimestampOffset??0,Ox))))),dm=Math.max(0,...Hm.map((mm=>mm.track.id)))+1,xm=!Wm(mm)||!Wm(Um),Am=xm?Ad:dd;return Rd("mvhd",+xm,0,[Am(mm),Am(mm),dd(Ox),Am(Um),Pd(1),Bd(1),Array(10).fill(0),bd(rm),Array(24).fill(0),dd(dm)])},Md=(mm,Hm)=>{const Um=fx(mm),dm=null!==mm.startTimestampOffset&&0!==mm.startTimestampOffset;return kd("trak",void 0,[Kd(mm,Hm),dm?Qd(mm):null,qd(mm,Hm),void 0!==Um.name?kd("udta",void 0,[kd("name",[...im.encode(Um.name)])]):null])},Kd=(mm,Hm)=>{const Um=Math.max(0,Gx(wx(mm),Ox)+Gx(mm.startTimestampOffset??0,Ox)),dm=!Wm(Hm)||!Wm(Um),xm=dm?Ad:dd;let Am;if("video"===mm.type&&mm.track.metadata.transformationMatrix)Am=mm.track.metadata.transformationMatrix;else if("video"===mm.type){const{rotation:Hm,flip:Um}=mm.track.metadata;Am=((mm,Hm,Um)=>{const[dm,xm,,Am,Dm]=mm,Bm=Math.abs(dm)*Hm+Math.abs(Am)*Um,Pm=Math.abs(xm)*Hm+Math.abs(Dm)*Um;return Em(Em(ym(-Hm/2,-Um/2),mm),ym(Bm/2,Pm/2))})(Em(gm(Hm??0),[Um?-1:1,0,0,0,1,0,0,0,1]),mm.info.width,mm.info.height)}else Am=rm;let Dm=2;!1!==mm.track.metadata.disposition?.default&&(Dm|=1);const Bm="video"===mm.type?0:"audio"===mm.type?1:"subtitle"===mm.type?2:BH(mm);return Rd("tkhd",+dm,Dm,[xm(Hm),xm(Hm),dd(mm.track.id),dd(0),xm(Um),Array(8).fill(0),md(0),md(Bm),Bd("audio"===mm.type?1:0),md(0),bd(Am),Pd("video"===mm.type?mm.info.width:0),Pd("video"===mm.type?mm.info.height:0)])},Qd=mm=>{const Hm=mm.startTimestampOffset;if(em(null!==Hm),Hm>0){const Um=Gx(Hm,Ox),dm=Gx(wx(mm),Ox),xm=!Wm(Um)||!Wm(dm),Am=xm?Ad:dd,Dm=xm?Dd:xd;return kd("edts",void 0,[Rd("elst",xm?1:0,0,[dd(2),Am(Um),Dm(-1),Pd(1),Am(dm),Dm(0),Pd(1)])])}{const dm=Gx(-Hm,mm.timescale),xm=Math.max(0,Gx(wx(mm),Ox)+Gx(Hm,Ox)),Am=!((Um=dm)>=-(2**31)&&Um<2**31)||!Wm(xm),Dm=Am?Ad:dd,Bm=Am?Dd:xd;return kd("edts",void 0,[Rd("elst",Am?1:0,0,[dd(1),Dm(xm),Bm(dm),Pd(1)])])}var Um},qd=(mm,Hm)=>kd("mdia",void 0,[cd(mm,Hm),td(!0,vd[mm.type],Xd[mm.type]),jd(mm)]),cd=(mm,Hm)=>{const Um=Gx(wx(mm),mm.timescale),dm=!Wm(Hm)||!Wm(Um),xm=dm?Ad:dd;return Rd("mdhd",+dm,0,[xm(Hm),xm(Hm),dd(mm.timescale),xm(Um),md(ux(mm.track.metadata.languageCode??LH)),md(0)])},vd={video:"vide",audio:"soun",subtitle:"text"},Xd={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},td=function(mm,Hm,Um){let dm=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Rd("hdlr",0,0,[mm?hd("mhlr"):dd(0),hd(Hm),hd(dm),dd(0),dd(0),hd(Um,!0)])},jd=mm=>kd("minf",void 0,[Zd[mm.type](),Cd(),zd(mm)]),Zd={video:()=>Rd("vmhd",0,1,[md(0),md(0),md(0),md(0)]),audio:()=>Rd("smhd",0,0,[md(0),md(0)]),subtitle:()=>Rd("nmhd",0,0)},Cd=()=>kd("dinf",void 0,[nd()]),nd=()=>Rd("dref",0,0,[dd(1)],[od()]),od=()=>Rd("url ",0,1),zd=mm=>{const Hm=mm.compositionTimeOffsetTable.length>1||mm.compositionTimeOffsetTable.some((mm=>0!==mm.sampleCompositionTimeOffset));return kd("stbl",void 0,[Jd(mm),Hx(mm),Hm?Dx(mm):null,Hm?Bx(mm):null,dx(mm),xx(mm),Ax(mm),Ux(mm)])},Jd=mm=>{let Hm;if("video"===mm.type)Hm=ud(Zx(mm.track.source._codec,mm.info.decoderConfig.codec),mm);else if("audio"===mm.type){const Um=nx(mm.track.source._codec,mm.info.decoderConfig.codec,mm.muxer.isQuickTime);em(Um),Hm=gd(Um,mm)}else"subtitle"===mm.type&&(Hm=mx(zx[mm.track.source._codec],mm));return em(Hm),Rd("stsd",0,0,[dd(1)],[Hm])},ud=(mm,Hm)=>kd(mm,[Array(6).fill(0),md(1),md(0),md(0),Array(12).fill(0),md(Hm.info.width),md(Hm.info.height),dd(4718592),dd(4718592),dd(0),md(1),iU(18),hd(zH),Array(13).fill(0),md(Hm.info.hasAlphaChannel?32:24),Hd(65535)],[Cx[Hm.track.source._codec]?.(Hm)??null,ed(Hm),dH(Hm.info.decoderConfig.colorSpace)?null:Sd(Hm),Td(Hm)]),Td=mm=>0===mm.avgBitrate&&0===mm.maxBitrate?null:kd("btrt",[dd(0),dd(mm.maxBitrate),dd(mm.avgBitrate)]),ed=mm=>mm.info.pixelAspectRatio.num===mm.info.pixelAspectRatio.den?null:kd("pasp",[dd(mm.info.pixelAspectRatio.num),dd(mm.info.pixelAspectRatio.den)]),Sd=mm=>{const Hm=mm.info.decoderConfig.colorSpace;return kd("colr",[hd(mm.muxer.isQuickTime?"nclc":"nclx"),md(null!=Hm?.primaries?mH[Hm.primaries]:2),md(null!=Hm?.transfer?HH[Hm.transfer]:2),md(null!=Hm?.matrix?UH[Hm.matrix]:2),mm.muxer.isQuickTime?[]:iU((Hm?.fullRange?1:0)<<7)])},rd=mm=>{if(!mm.info.decoderConfig)return null;const Hm=mm.info.decoderConfig,Um=Hm.codec.split("."),dm=Number(Um[1]),xm=Number(Um[2]),Am=(Number(Um[3])<<4)+((Um[4]?Number(Um[4]):1)<<1)+(Um[8]?Number(Um[8]):Number(Hm.colorSpace?.fullRange??0)),Dm=Um[5]?Number(Um[5]):Hm.colorSpace?.primaries?mH[Hm.colorSpace.primaries]:1,Bm=Um[6]?Number(Um[6]):Hm.colorSpace?.transfer?HH[Hm.colorSpace.transfer]:1,Pm=Um[7]?Number(Um[7]):Hm.colorSpace?.matrix?UH[Hm.colorSpace.matrix]:1;return Rd("vpcC",1,0,[iU(dm),iU(xm),iU(Am),iU(Dm),iU(Bm),iU(Pm),md(0)])},gd=(mm,Hm)=>{let Um,dm=0,xm=16;const Am=sU.includes(Hm.track.source._codec);if(Am){const mm=Hm.track.source._codec,{sampleSize:Um}=tU(mm);xm=8*Um,xm>16&&(dm=1)}if(Hm.muxer.isQuickTime&&(dm=1),0===dm)Um=[Array(6).fill(0),md(1),md(dm),md(0),dd(0),md(Hm.info.numberOfChannels),md(xm),md(0),md(0),md(Hm.info.sampleRate<65536?Hm.info.sampleRate:0),md(0)];else{const mm=Am?0:-2;Um=[Array(6).fill(0),md(1),md(dm),md(0),dd(0),md(Hm.info.numberOfChannels),md(Math.min(xm,16)),Hd(mm),md(0),md(Hm.info.sampleRate<65536?Hm.info.sampleRate:0),md(0),Am?[dd(1),dd(xm/8),dd(Hm.info.numberOfChannels*xm/8)]:[dd(0),dd(0),dd(0)],dd(2)]}return kd(mm,Um,[ox(Hm.track.source._codec,Hm.muxer.isQuickTime)?.(Hm)??null,Td(Hm)])},yd=mm=>{let Hm;switch(mm.track.source._codec){case"aac":Hm=64;break;case"mp3":Hm=107;break;case"vorbis":Hm=221;break;default:throw new Error(`Unhandled audio codec: ${mm.track.source._codec}`)}let Um=[...iU(Hm),...iU(21),...Ud(0),...dd(mm.maxBitrate),...dd(mm.avgBitrate)];if(mm.info.decoderConfig.description){const Hm=Gm(mm.info.decoderConfig.description);Um=[...Um,...iU(5),...Fd(Hm.byteLength),...Hm]}return Um=[...md(1),...iU(0),...iU(4),...Fd(Um.length),...Um,...iU(6),...iU(1),...iU(2)],Um=[...iU(3),...Fd(Um.length),...Um],Rd("esds",0,0,Um)},Ed=mm=>kd("wave",void 0,[Vd(mm),Wd(mm),kd("\\0\\0\\0\\0")]),Vd=mm=>kd("frma",[hd(nx(mm.track.source._codec,mm.info.decoderConfig.codec,mm.muxer.isQuickTime))]),Wd=mm=>{const{littleEndian:Hm}=tU(mm.track.source._codec);return kd("enda",[md(+Hm)])},Od=mm=>{let Hm=mm.info.numberOfChannels,Um=3840,dm=mm.info.sampleRate,xm=0,Am=0,Dm=new Uint8Array(0);const Bm=mm.info.decoderConfig?.description;if(Bm){em(Bm.byteLength>=18);const mm=Gm(Bm),Pm=dU(mm);Hm=Pm.outputChannelCount,Um=Pm.preSkip,dm=Pm.inputSampleRate,xm=Pm.outputGain,Am=Pm.channelMappingFamily,Pm.channelMappingTable&&(Dm=Pm.channelMappingTable)}return kd("dOps",[iU(0),iU(Hm),md(Um),dd(dm),Hd(xm),iU(Am),...Dm])},fd=mm=>{const Hm=mm.info.decoderConfig?.description;em(Hm);const Um=Gm(Hm);return Rd("dfLa",0,0,[...Um.subarray(4)])},Gd=mm=>{const{littleEndian:Hm,sampleSize:Um}=tU(mm.track.source._codec);return Rd("pcmC",0,0,[iU(+Hm),iU(8*Um)])},wd=mm=>{em(mm.info.primingPacket);const Hm=(mm=>{if(mm.length<7)return null;if(11!==mm[0]||119!==mm[1])return null;const Hm=new QH(mm);Hm.skipBits(16),Hm.skipBits(16);const Um=Hm.readBits(2);if(3===Um)return null;const dm=Hm.readBits(6),xm=Hm.readBits(5);if(xm>8)return null;const Am=Hm.readBits(3),Dm=Hm.readBits(3);return 0!==(1&Dm)&&1!==Dm&&Hm.skipBits(2),0!==(4&Dm)&&Hm.skipBits(2),2===Dm&&Hm.skipBits(2),{fscod:Um,bsid:xm,bsmod:Am,acmod:Dm,lfeon:Hm.readBits(1),bitRateCode:Math.floor(dm/2)}})(mm.info.primingPacket.data);if(!Hm)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Um=new Uint8Array(3),dm=new QH(Um);return dm.writeBits(2,Hm.fscod),dm.writeBits(5,Hm.bsid),dm.writeBits(3,Hm.bsmod),dm.writeBits(3,Hm.acmod),dm.writeBits(1,Hm.lfeon),dm.writeBits(5,Hm.bitRateCode),dm.writeBits(5,0),kd("dac3",[...Um])},Yd=mm=>{em(mm.info.primingPacket);const Hm=(mm=>{if(mm.length<6)return null;if(11!==mm[0]||119!==mm[1])return null;const Hm=new QH(mm);Hm.skipBits(16);const Um=Hm.readBits(2);if(Hm.skipBits(3),0!==Um&&2!==Um)return null;const dm=Hm.readBits(11),xm=Hm.readBits(2);let Am,Dm=0;3===xm?(Dm=Hm.readBits(2),Am=3):Am=Hm.readBits(2);const Bm=Hm.readBits(3),Pm=Hm.readBits(1),Lm=Hm.readBits(5);if(Lm<11||Lm>16)return null;const Fm=AU[Am];let hm;return hm=xm<3?nH[xm]/1e3:oH[Dm]/1e3,{dataRate:Math.round((dm+1)*hm/(16*Fm)),substreams:[{fscod:xm,fscod2:Dm,bsid:Lm,bsmod:0,acmod:Bm,lfeon:Pm,numDepSub:0,chanLoc:0}]}})(mm.info.primingPacket.data);if(!Hm)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Um=16;for(const Dm of Hm.substreams)Um+=23,Dm.numDepSub>0?Um+=9:Um+=1;const dm=Math.ceil(Um/8),xm=new Uint8Array(dm),Am=new QH(xm);Am.writeBits(13,Hm.dataRate),Am.writeBits(3,Hm.substreams.length-1);for(const Dm of Hm.substreams)Am.writeBits(2,Dm.fscod),Am.writeBits(5,Dm.bsid),Am.writeBits(1,0),Am.writeBits(1,0),Am.writeBits(3,Dm.bsmod),Am.writeBits(3,Dm.acmod),Am.writeBits(1,Dm.lfeon),Am.writeBits(3,0),Am.writeBits(4,Dm.numDepSub),Dm.numDepSub>0?Am.writeBits(9,Dm.chanLoc):Am.writeBits(1,0);return kd("dec3",[...xm])},id=mm=>{em(mm.info.primingPacket);const Hm=kU(mm.info.primingPacket.data);if(!Hm)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return kd("ddts",[...IU(Hm)])},mx=(mm,Hm)=>kd(mm,[Array(6).fill(0),md(1)],[Jx[Hm.track.source._codec](Hm),Td(Hm)]),Hx=mm=>Rd("stts",0,0,[dd(mm.timeToSampleTable.length),mm.timeToSampleTable.map((mm=>[dd(mm.sampleCount),dd(mm.sampleDelta)]))]),Ux=mm=>{if(mm.samples.every((mm=>"key"===mm.type)))return null;const Hm=[...mm.samples.entries()].filter((mm=>{let[,Hm]=mm;return"key"===Hm.type}));return Rd("stss",0,0,[dd(Hm.length),Hm.map((mm=>{let[Hm]=mm;return dd(Hm+1)}))])},dx=mm=>Rd("stsc",0,0,[dd(mm.compactlyCodedChunkTable.length),mm.compactlyCodedChunkTable.map((mm=>[dd(mm.firstChunk),dd(mm.samplesPerChunk),dd(1)]))]),xx=mm=>{if("audio"===mm.type&&mm.info.requiresPcmTransformation){const{sampleSize:Hm}=tU(mm.track.source._codec);return Rd("stsz",0,0,[dd(Hm*mm.info.numberOfChannels),dd(mm.samples.reduce(((Hm,Um)=>Hm+Gx(Um.duration,mm.timescale)),0))])}return Rd("stsz",0,0,[dd(0),dd(mm.samples.length),mm.samples.map((mm=>dd(mm.size)))])},Ax=mm=>mm.finalizedChunks.length>0&&Vm(mm.finalizedChunks).offset>=2**32?Rd("co64",0,0,[dd(mm.finalizedChunks.length),mm.finalizedChunks.map((mm=>Ad(mm.offset)))]):Rd("stco",0,0,[dd(mm.finalizedChunks.length),mm.finalizedChunks.map((mm=>dd(mm.offset)))]),Dx=mm=>Rd("ctts",1,0,[dd(mm.compositionTimeOffsetTable.length),mm.compositionTimeOffsetTable.map((mm=>[dd(mm.sampleCount),xd(mm.sampleCompositionTimeOffset)]))]),Bx=mm=>{let Hm=1/0,Um=-1/0,dm=1/0,xm=-1/0;em(mm.compositionTimeOffsetTable.length>0),em(mm.samples.length>0);for(let Dm=0;Dm<mm.compositionTimeOffsetTable.length;Dm++){const dm=mm.compositionTimeOffsetTable[Dm];Hm=Math.min(Hm,dm.sampleCompositionTimeOffset),Um=Math.max(Um,dm.sampleCompositionTimeOffset)}for(let Dm=0;Dm<mm.samples.length;Dm++){const Hm=mm.samples[Dm];dm=Math.min(dm,Gx(Hm.timestamp,mm.timescale)),xm=Math.max(xm,Gx(Hm.timestamp+Hm.duration,mm.timescale))}const Am=Math.max(-Hm,0);return xm>=2**31?null:Rd("cslg",0,0,[xd(Am),xd(Hm),xd(Um),xd(dm),xd(xm)])},Px=mm=>kd("mvex",void 0,mm.map(Lx)),Lx=mm=>Rd("trex",0,0,[dd(mm.track.id),dd(1),dd(0),dd(0),dd(0)]),Fx=(mm,Hm)=>kd("moof",void 0,[hx(mm),...Hm.map(ax)]),hx=mm=>Rd("mfhd",0,0,[dd(mm)]),bx=mm=>{let Hm=0,Um=0;const dm="delta"===mm.type;return Um|=+dm,Hm|=dm?1:2,Hm<<24|Um<<16},ax=mm=>kd("traf",void 0,[kx(mm),Rx(mm),lx(mm)]),kx=mm=>{em(mm.currentChunk);let Hm=0;Hm|=8,Hm|=16,Hm|=32,Hm|=131072;const Um=mm.currentChunk.samples[1]??mm.currentChunk.samples[0],dm={duration:Um.timescaleUnitsToNextSample,size:Um.size,flags:bx(Um)};return Rd("tfhd",0,131128,[dd(mm.track.id),dd(dm.duration),dd(dm.size),dd(dm.flags)])},Rx=mm=>(em(mm.currentChunk),Rd("tfdt",1,0,[Ad(Gx(mm.currentChunk.startTimestamp,mm.timescale))])),lx=mm=>{em(mm.currentChunk);const Hm=mm.currentChunk.samples.map((mm=>mm.timescaleUnitsToNextSample)),Um=mm.currentChunk.samples.map((mm=>mm.size)),dm=mm.currentChunk.samples.map(bx),xm=mm.currentChunk.samples.map((Hm=>Gx(Hm.timestamp-Hm.decodeTimestamp,mm.timescale))),Am=new Set(Hm),Dm=new Set(Um),Bm=new Set(dm),Pm=new Set(xm),Lm=2===Bm.size&&dm[0]!==dm[1],Fm=Am.size>1,hm=Dm.size>1,bm=!Lm&&Bm.size>1,am=Pm.size>1||[...Pm].some((mm=>0!==mm));let km=0;return km|=1,km|=4*+Lm,km|=256*+Fm,km|=512*+hm,km|=1024*+bm,km|=2048*+am,Rd("trun",1,km,[dd(mm.currentChunk.samples.length),dd(mm.currentChunk.offset-mm.currentChunk.moofOffset||0),Lm?dd(dm[0]):[],mm.currentChunk.samples.map(((mm,Am)=>[Fm?dd(Hm[Am]):[],hm?dd(Um[Am]):[],bm?dd(dm[Am]):[],am?xd(xm[Am]):[]]))])},Ix=mm=>Rd("tfra",1,0,[dd(mm.track.id),dd(63),dd(mm.finalizedChunks.length),mm.finalizedChunks.map((Hm=>[Ad(Gx(Hm.samples[0].timestamp,mm.timescale)),Ad(Hm.moofOffset),dd(Hm.trafIndex+1),dd(1),dd(1)]))]),Nx=()=>Rd("mfro",0,0,[dd(0)]),sx=()=>kd("vtte"),px=(mm,Hm,Um,dm,xm)=>kd("vttc",void 0,[null!==xm?kd("vsid",[xd(xm)]):null,null!==Um?kd("iden",[...im.encode(Um)]):null,null!==Hm?kd("ctim",[...im.encode(fU(Hm))]):null,null!==dm?kd("sttg",[...im.encode(dm)]):null,kd("payl",[...im.encode(mm)])]),Mx=mm=>kd("vtta",[...im.encode(mm)]),Kx=mm=>{const Hm=[],Um=mm.format._options.metadataFormat??"auto",dm=mm.output._metadataTags;if("mdir"===Um||"auto"===Um&&!mm.isQuickTime){const mm=Xx(dm);mm&&Hm.push(mm)}else if("mdta"===Um){const mm=tx(dm);mm&&Hm.push(mm)}else("udta"===Um||"auto"===Um&&mm.isQuickTime)&&Qx(Hm,mm.output._metadataTags);return 0===Hm.length?null:kd("udta",void 0,Hm)},Qx=(mm,Hm)=>{for(const{key:Um,value:dm}of RH(Hm))switch(Um){case"title":mm.push(qx("\\xa9nam",dm));break;case"description":mm.push(qx("\\xa9des",dm));break;case"artist":mm.push(qx("\\xa9ART",dm));break;case"album":mm.push(qx("\\xa9alb",dm));break;case"albumArtist":mm.push(qx("albr",dm));break;case"genre":mm.push(qx("\\xa9gen",dm));break;case"date":mm.push(qx("\\xa9day",dm.toISOString().slice(0,10)));break;case"comment":mm.push(qx("\\xa9cmt",dm));break;case"lyrics":mm.push(qx("\\xa9lyr",dm));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:BH(Um)}if(Hm.raw)for(const Um in Hm.raw){const dm=Hm.raw[Um];null==dm||4!==Um.length||mm.some((mm=>mm.type===Um))||("string"===typeof dm?mm.push(qx(Um,dm)):dm instanceof Uint8Array&&mm.push(kd(Um,Array.from(dm))))}},qx=(mm,Hm)=>{const Um=im.encode(Hm);return kd(mm,[md(Um.length),md(ux("und")),Array.from(Um)])},cx={"image/jpeg":13,"image/png":14,"image/bmp":27},vx=(mm,Hm)=>{const Um=[];for(const{key:dm,value:xm}of RH(mm))switch(dm){case"title":Um.push({key:Hm?"title":"\\xa9nam",value:jx(xm)});break;case"description":Um.push({key:Hm?"description":"\\xa9des",value:jx(xm)});break;case"artist":Um.push({key:Hm?"artist":"\\xa9ART",value:jx(xm)});break;case"album":Um.push({key:Hm?"album":"\\xa9alb",value:jx(xm)});break;case"albumArtist":Um.push({key:Hm?"album_artist":"aART",value:jx(xm)});break;case"comment":Um.push({key:Hm?"comment":"\\xa9cmt",value:jx(xm)});break;case"genre":Um.push({key:Hm?"genre":"\\xa9gen",value:jx(xm)});break;case"beatsPerMinute":Hm||Um.push({key:"tmpo",value:kd("data",[dd(21),dd(0),md(xm)])});break;case"lyrics":Um.push({key:Hm?"lyrics":"\\xa9lyr",value:jx(xm)});break;case"date":Um.push({key:Hm?"date":"\\xa9day",value:jx(xm.toISOString().slice(0,10))});break;case"images":for(const mm of xm)"coverFront"===mm.kind&&Um.push({key:"covr",value:kd("data",[dd(cx[mm.mimeType]??0),dd(0),Array.from(mm.data)])});break;case"trackNumber":if(Hm){const Hm=void 0!==mm.tracksTotal?`${xm}/${mm.tracksTotal}`:xm.toString();Um.push({key:"track",value:jx(Hm)})}else Um.push({key:"trkn",value:kd("data",[dd(0),dd(0),md(0),md(xm),md(mm.tracksTotal??0),md(0)])});break;case"discNumber":Hm||Um.push({key:"disc",value:kd("data",[dd(0),dd(0),md(0),md(xm),md(mm.discsTotal??0),md(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:BH(dm)}if(mm.raw)for(const dm in mm.raw){const xm=mm.raw[dm];null==xm||!Hm&&4!==dm.length||Um.some((mm=>mm.key===dm))||("string"===typeof xm?Um.push({key:dm,value:jx(xm)}):xm instanceof Uint8Array?Um.push({key:dm,value:kd("data",[dd(0),dd(0),Array.from(xm)])}):xm instanceof MH&&Um.push({key:dm,value:kd("data",[dd(cx[xm.mimeType]??0),dd(0),Array.from(xm.data)])}))}return Um},Xx=mm=>{const Hm=vx(mm,!1);return 0===Hm.length?null:Rd("meta",0,0,void 0,[td(!1,"mdir","","appl"),kd("ilst",void 0,Hm.map((mm=>kd(mm.key,void 0,[mm.value]))))])},tx=mm=>{const Hm=vx(mm,!0);return 0===Hm.length?null:kd("meta",void 0,[td(!1,"mdta",""),Rd("keys",0,0,[dd(Hm.length)],Hm.map((mm=>kd("mdta",[...im.encode(mm.key)])))),kd("ilst",void 0,Hm.map(((mm,Hm)=>{const Um=String.fromCharCode(...dd(Hm+1));return kd(Um,void 0,[mm.value])})))])},jx=mm=>kd("data",[dd(1),dd(0),...im.encode(mm)]),Zx=(mm,Hm)=>{switch(mm){case"avc":return Hm.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return Hm}},Cx={avc:mm=>mm.info.decoderConfig&&kd("avcC",[...Gm(mm.info.decoderConfig.description)]),hevc:mm=>mm.info.decoderConfig&&kd("hvcC",[...Gm(mm.info.decoderConfig.description)]),vp8:rd,vp9:rd,av1:mm=>kd("av1C",vU(mm.info.decoderConfig.codec)),prores:null},nx=(mm,Hm,Um)=>{switch(mm){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return Hm}if(Um)switch(mm){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(mm){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},ox=(mm,Hm)=>{switch(mm){case"aac":case"mp3":case"vorbis":return yd;case"opus":return Od;case"flac":return fd;case"ac3":return wd;case"eac3":return Yd;case"dts":return id}if(Hm)switch(mm){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ed}else switch(mm){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Gd}return null},zx={webvtt:"wvtt"},Jx={webvtt:mm=>kd("vttC",[...im.encode(mm.info.config.description)])},ux=mm=>{em(3===mm.length);let Hm=0;for(let Um=0;Um<3;Um++)Hm<<=5,Hm+=mm.charCodeAt(Um)-96;return Hm};class Tx{constructor(mm,Hm){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,mm._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=mm,mm._setMonotonicity(Hm),mm._writerAcquired=!0}start(){em(!this.started),this.target._start(),this.started=!0}write(mm){em(this.started&&!this.finalized),this.maybeTrackWrites(mm),this.target._write(mm,this.pos),this.pos+=mm.byteLength}seek(mm){this.pos=mm}getPos(){return this.pos}async flush(){return em(this.started&&!this.finalized),this.target._flush()}async finalize(){em(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(mm){if(!this.trackedWrites)return;let Hm=this.getPos();if(Hm<this.trackedStart){if(Hm+mm.byteLength<=this.trackedStart)return;mm=mm.subarray(this.trackedStart-Hm),Hm=0}const Um=Hm+mm.byteLength-this.trackedStart;let dm=this.trackedWrites.byteLength;for(;dm<Um;)dm*=2;if(dm!==this.trackedWrites.byteLength){const mm=new Uint8Array(dm);mm.set(this.trackedWrites,0),this.trackedWrites=mm}this.trackedWrites.set(mm,Hm-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,Hm+mm.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const mm={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,mm}}Um(8);class ex extends sH{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(mm){!1!==this._monotonicity&&(this._monotonicity=mm)}_dispatchWrite(mm,Hm){this.onwrite?.(mm,Hm),this._emit("write",{start:mm,end:Hm})}slice(mm){if(!Number.isInteger(mm)||mm<0)throw new TypeError("offset must be a non-negative integer.");return new Ex(this,mm)}}const Sx=65536,rx=2**32;class gx extends ex{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!mm||"object"!==typeof mm)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==mm.onFinalize&&"function"!==typeof mm.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=mm,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Sx,{maxByteLength:rx})}catch{this._buffer=new ArrayBuffer(Sx),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Sx);this._bytes=new Uint8Array(this._buffer)}_ensureSize(mm){let Hm=this._buffer.byteLength;for(;Hm<mm;)Hm*=2;if(Hm!==this._buffer.byteLength){if(Hm>rx)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(Hm);else{const mm=new ArrayBuffer(Hm),Um=new Uint8Array(mm);Um.set(this._bytes,0),this._buffer=mm,this._bytes=Um}}}_start(){}_write(mm,Hm){this._ensureSize(Hm+mm.byteLength),this._bytes.set(mm,Hm),this._maxPos=Math.max(this._maxPos,Hm+mm.byteLength),this._dispatchWrite(Hm,Hm+mm.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(mm,Hm){return this._bytes.slice(mm,Hm)}}class yx extends ex{_start(){}_write(mm,Hm){this._dispatchWrite(Hm,Hm+mm.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class Ex extends ex{constructor(mm,Hm){super(),this._baseTarget=mm,this._offset=Hm}_start(){}_write(mm,Hm){this._baseTarget._write(mm,this._offset+Hm),this._dispatchWrite(Hm,Hm+mm.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(mm){super._setMonotonicity(mm),this._baseTarget._setMonotonicity(mm)}}class Vx{constructor(mm,Hm){if(this.rootPath=mm,this.getTarget=Hm,"string"!==typeof mm)throw new TypeError("rootPath must be a string.");if("function"!==typeof Hm)throw new TypeError("getTarget must be a function.")}}const Wx=mm=>{const Hm=mm.filePos,Um=yU(mm,9),dm=new QH(Um);if(4095!==dm.readBits(12))return null;dm.skipBits(1);if(0!==dm.readBits(2))return null;const xm=dm.readBits(1),Am=dm.readBits(2)+1,Dm=dm.readBits(4);if(15===Dm)return null;dm.skipBits(1);const Bm=dm.readBits(3);if(0===Bm)throw new Error("ADTS frames with channel configuration 0 are not supported.");dm.skipBits(1),dm.skipBits(1),dm.skipBits(1),dm.skipBits(1);const Pm=dm.readBits(13);dm.skipBits(11);const Lm=dm.readBits(2)+1;if(1!==Lm)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Fm=null;return 1===xm?mm.filePos-=2:Fm=dm.readBits(16),{objectType:Am,samplingFrequencyIndex:Dm,channelConfiguration:Bm,frameLength:Pm,numberOfAacFrames:Lm,crcCheck:Fm,startPos:Hm}},Ox=57600,fx=mm=>{const Hm={},Um=mm.track;return void 0!==Um.metadata.name&&(Hm.name=Um.metadata.name),Hm},Gx=function(mm,Hm){const Um=mm*Hm;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Um):Um},wx=mm=>{if(0===mm.samples.length)return 0;let Hm=1/0,Um=-1/0;for(let dm=0;dm<mm.samples.length;dm++){const xm=mm.samples[dm];xm.timestamp<Hm&&(Hm=xm.timestamp),xm.timestamp+xm.duration>Um&&(Um=xm.timestamp+xm.duration)}return Hm===1/0?0:Um-Hm};class Yx extends WU{constructor(mm,Hm){super(mm),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new gx,this.auxWriter=new Tx(this.auxTarget,!1),this.auxBoxWriter=new GU(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=DH(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=Hm,this.formatOptions={...Hm._options},this.isQuickTime=Hm instanceof MA,this.isCmaf=Hm instanceof pA,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(Hm instanceof pA?1/0:1),this.auxWriter.start()}async start(){const mm=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((mm=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:mm instanceof gx)),this.boxWriter=new GU(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof gx&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const mm=await this.output._getInitTarget(),Hm=new Tx(mm,!0);Hm.start(),this.initWriter=Hm,this.initBoxWriter=new GU(Hm)}const Hm=this.output.tracks.some((mm=>mm.isVideoTrack()&&"avc"===mm.source._codec));{const mm=this.initBoxWriter??this.boxWriter;if(em(mm),this.formatOptions.onFtyp&&mm.writer.startTrackingWrites(),mm.writeBox((mm=>{const Hm=512;return mm.isQuickTime?kd("ftyp",[hd("qt  "),dd(Hm),hd("qt  ")]):mm.fragmented?mm.cmaf?kd("ftyp",[hd("iso5"),dd(Hm),hd("iso5"),hd("iso6"),hd("mp41"),hd("cmfc"),hd("dash")]):kd("ftyp",[hd("iso5"),dd(Hm),hd("iso5"),hd("iso6"),hd("mp41")]):kd("ftyp",[hd("isom"),dd(Hm),hd("isom"),mm.holdsAvc?hd("avc1"):[],hd("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:Hm,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:Hm,start:Um}=mm.writer.stopTrackingWrites();this.formatOptions.onFtyp(Hm,Um)}this.ftypSize=mm.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Um of this.output.tracks)if(void 0===Um.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(em(this.writer),em(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Nd(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Um of this.output.tracks)Um.isVideoTrack()&&Um.metadata.decoderConfig?this.getVideoTrackData(Um,Um.metadata.primingPacket??null,{decoderConfig:Um.metadata.decoderConfig}):Um.isAudioTrack()&&Um.metadata.decoderConfig&&this.getAudioTrackData(Um,Um.metadata.primingPacket??null,{decoderConfig:Um.metadata.decoderConfig});mm()}allTracksAreKnown(){for(const mm of this.output.tracks)if(!mm.source._closed&&!this.trackDatas.some((Hm=>Hm.track===mm)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const mm=this.trackDatas.map((mm=>{if("video"===mm.type)return mm.info.decoderConfig.codec;if("audio"===mm.type)return mm.info.decoderConfig.codec;return{webvtt:"wvtt"}[mm.track.source._codec]}));return(mm=>{let Hm=(mm.hasVideo?"video/":mm.hasAudio?"audio/":"application/")+(mm.isQuickTime?"quicktime":"mp4");mm.codecStrings.length>0&&(Hm+=`; codecs="${[...new Set(mm.codecStrings)].join(", ")}"`);return Hm})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((mm=>"video"===mm.type)),hasAudio:this.trackDatas.some((mm=>"audio"===mm.type)),codecStrings:mm})}getVideoTrackData(mm,Hm,Um){const dm=this.trackDatas.find((Hm=>Hm.track===mm));if(dm)return dm;JU(Um,mm.source._codec),em(Um),em(Um.decoderConfig);const xm={...Um.decoderConfig};em(void 0!==xm.codedWidth),em(void 0!==xm.codedHeight);let Am=!1;if("avc"!==mm.source._codec||xm.description){if("hevc"===mm.source._codec&&!xm.description){if(!Hm)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const mm=OH(Hm.data);if(!mm)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");xm.description=(mm=>{const Hm=[];Hm.push(mm.configurationVersion),Hm.push((3&mm.generalProfileSpace)<<6|(1&mm.generalTierFlag)<<5|31&mm.generalProfileIdc),Hm.push(mm.generalProfileCompatibilityFlags>>>24&255),Hm.push(mm.generalProfileCompatibilityFlags>>>16&255),Hm.push(mm.generalProfileCompatibilityFlags>>>8&255),Hm.push(255&mm.generalProfileCompatibilityFlags),Hm.push(...mm.generalConstraintIndicatorFlags),Hm.push(255&mm.generalLevelIdc),Hm.push(240|mm.minSpatialSegmentationIdc>>8&15),Hm.push(255&mm.minSpatialSegmentationIdc),Hm.push(252|3&mm.parallelismType),Hm.push(252|3&mm.chromaFormatIdc),Hm.push(248|7&mm.bitDepthLumaMinus8),Hm.push(248|7&mm.bitDepthChromaMinus8),Hm.push(mm.avgFrameRate>>8&255),Hm.push(255&mm.avgFrameRate),Hm.push((3&mm.constantFrameRate)<<6|(7&mm.numTemporalLayers)<<3|(1&mm.temporalIdNested)<<2|3&mm.lengthSizeMinusOne),Hm.push(255&mm.arrays.length);for(const Um of mm.arrays){Hm.push((1&Um.arrayCompleteness)<<7|63&Um.nalUnitType),Hm.push(Um.nalUnits.length>>8&255),Hm.push(255&Um.nalUnits.length);for(const mm of Um.nalUnits){Hm.push(mm.length>>8&255),Hm.push(255&mm.length);for(let Um=0;Um<mm.length;Um++)Hm.push(mm[Um])}}return new Uint8Array(Hm)})(mm),Am=!0}}else{if(!Hm)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const mm=gH(Hm.data);if(!mm)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");xm.description=(mm=>{const Hm=[];Hm.push(mm.configurationVersion),Hm.push(mm.avcProfileIndication),Hm.push(mm.profileCompatibility),Hm.push(mm.avcLevelIndication),Hm.push(252|3&mm.lengthSizeMinusOne),Hm.push(224|31&mm.sequenceParameterSets.length);for(const Um of mm.sequenceParameterSets){const mm=Um.byteLength;Hm.push(mm>>8),Hm.push(255&mm);for(let dm=0;dm<mm;dm++)Hm.push(Um[dm])}Hm.push(mm.pictureParameterSets.length);for(const Um of mm.pictureParameterSets){const mm=Um.byteLength;Hm.push(mm>>8),Hm.push(255&mm);for(let dm=0;dm<mm;dm++)Hm.push(Um[dm])}if((100===mm.avcProfileIndication||110===mm.avcProfileIndication||122===mm.avcProfileIndication||144===mm.avcProfileIndication)&&null!==mm.chromaFormat){em(null!==mm.bitDepthLumaMinus8),em(null!==mm.bitDepthChromaMinus8),em(null!==mm.sequenceParameterSetExt),Hm.push(252|3&mm.chromaFormat),Hm.push(248|7&mm.bitDepthLumaMinus8),Hm.push(248|7&mm.bitDepthChromaMinus8),Hm.push(mm.sequenceParameterSetExt.length);for(const Um of mm.sequenceParameterSetExt){const mm=Um.byteLength;Hm.push(mm>>8),Hm.push(255&mm);for(let dm=0;dm<mm;dm++)Hm.push(Um[dm])}}return new Uint8Array(Hm)})(mm),Am=!0}const Dm=((mm,Hm)=>{const Um=mm<0?-1:1;let dm=0,xm=1,Am=1,Dm=0,Bm=mm=Math.abs(mm);for(;;){const mm=Math.floor(Bm),Pm=mm*Am+dm,Lm=mm*Dm+xm;if(Lm>Hm)return{num:Um*Am,den:Dm};if(dm=Am,xm=Dm,Am=Pm,Dm=Lm,Bm=1/(Bm-mm),!isFinite(Bm))break}return{num:Um*Am,den:Dm}})(1/(mm.metadata.frameRate??Ox),1e6).den,Bm=xm.displayAspectWidth,Pm=xm.displayAspectHeight,Lm=void 0===Bm||void 0===Pm?{num:1,den:1}:IH({num:Bm*xm.codedHeight,den:Pm*xm.codedWidth}),Fm="ap4h"===xm.codec||"ap4x"===xm.codec,hm={muxer:this,track:mm,type:"video",info:{width:xm.codedWidth,height:xm.codedHeight,pixelAspectRatio:Lm,decoderConfig:xm,requiresAnnexBTransformation:Am,hasAlphaChannel:Fm},timescale:Dm,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0};return this.trackDatas.push(hm),this.trackDatas.sort(((mm,Hm)=>mm.track.id-Hm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),hm}getAudioTrackData(mm,Hm,Um){const dm=this.trackDatas.find((Hm=>Hm.track===mm));if(dm)return dm;TU(Um,mm.source._codec),em(Um),em(Um.decoderConfig);const xm={...Um.decoderConfig};let Am=!1;if("aac"===mm.source._codec&&!xm.description){if(!Hm)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const mm=Wx(rU.tempFromBytes(Hm.data));if(!mm)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Um=qH[mm.samplingFrequencyIndex],dm=cH[mm.channelConfiguration];if(void 0===Um||void 0===dm)throw new Error("Invalid ADTS frame header.");xm.description=vH({objectType:mm.objectType,outputSampleRate:Um,outputNumberOfChannels:dm}),Am=!0}if(!Hm){if("ac3"===mm.source._codec||"eac3"===mm.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===mm.source._codec)throw new Error("DTS requires a priming packet.")}const Dm={muxer:this,track:mm,type:"audio",info:{numberOfChannels:Um.decoderConfig.numberOfChannels,sampleRate:Um.decoderConfig.sampleRate,decoderConfig:xm,requiresPcmTransformation:!this.isFragmented&&sU.includes(mm.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Am,primingPacket:Hm},timescale:xm.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0};return this.trackDatas.push(Dm),this.trackDatas.sort(((mm,Hm)=>mm.track.id-Hm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Dm}getSubtitleTrackData(mm,Hm){const Um=this.trackDatas.find((Hm=>Hm.track===mm));if(Um)return Um;eU(Hm),em(Hm),em(Hm.config);const dm={muxer:this,track:mm,type:"subtitle",info:{config:Hm.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(dm),this.trackDatas.sort(((mm,Hm)=>mm.track.id-Hm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dm}async addEncodedVideoPacket(mm,Hm,Um){const dm=await this.mutex.acquire();try{const dm=this.getVideoTrackData(mm,Hm,Um);let xm=Hm.data;if(dm.info.requiresAnnexBTransformation){const mm=[...TH(xm)].map((mm=>xm.subarray(mm.offset,mm.offset+mm.length)));if(0===mm.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");xm=rH(mm,4)}this.validateTimestamp(dm.track,Hm.timestamp,"key"===Hm.type);const Am=this.createSampleForTrack(dm,xm,Hm.timestamp,Hm.duration,Hm.type);await this.registerSample(dm,Am)}finally{dm()}}async addEncodedAudioPacket(mm,Hm,Um){const dm=await this.mutex.acquire();try{const dm=this.getAudioTrackData(mm,Hm,Um);let xm=Hm.data;if(dm.info.requiresAdtsStripping){const mm=Wx(rU.tempFromBytes(xm));if(!mm)throw new Error("Expected ADTS frame, didn\'t get one.");const Hm=null===mm.crcCheck?7:9;xm=xm.subarray(Hm)}this.validateTimestamp(dm.track,Hm.timestamp,"key"===Hm.type);let Am=Hm.timestamp,Dm=Hm.duration;if(dm.info.requiresPcmTransformation){const mm=tU(dm.info.decoderConfig.codec).sampleSize*dm.info.numberOfChannels;if(Dm=xm.byteLength/mm/dm.info.sampleRate,null!==dm.info.expectedNextPcmPacketTimestamp){const mm=Am-dm.info.expectedNextPcmPacketTimestamp;if(mm<.01)Am=dm.info.expectedNextPcmPacketTimestamp;else{const Hm=await this.padWithSilence(dm,dm.info.expectedNextPcmPacketTimestamp,mm);Am=dm.info.expectedNextPcmPacketTimestamp+Hm}}dm.info.expectedNextPcmPacketTimestamp=Am+Dm}const Bm=this.createSampleForTrack(dm,xm,Am,Dm,Hm.type);await this.registerSample(dm,Bm)}finally{dm()}}async padWithSilence(mm,Hm,Um){const dm=Gx(Um,mm.timescale);if(Um=dm/mm.timescale,dm>0){const{sampleSize:xm,silentValue:Am}=tU(mm.info.decoderConfig.codec),Dm=dm*mm.info.numberOfChannels,Bm=new Uint8Array(xm*Dm).fill(Am),Pm=this.createSampleForTrack(mm,new Uint8Array(Bm.buffer),Hm,Um,"key");await this.registerSample(mm,Pm)}return Um}async addSubtitleCue(mm,Hm,Um){const dm=await this.mutex.acquire();try{const dm=this.getSubtitleTrackData(mm,Um);this.validateTimestamp(dm.track,Hm.timestamp,!0),"webvtt"===mm.source._codec&&(dm.cueQueue.push(Hm),await this.processWebVTTCues(dm,Hm.timestamp))}finally{dm()}}async processWebVTTCues(mm,Hm){for(;mm.cueQueue.length>0;){mm.lastCueEndTimestamp??=Math.min(0,mm.cueQueue[0].timestamp);const Um=new Set([]);for(const Pm of mm.cueQueue)em(Pm.timestamp<=Hm),em(mm.lastCueEndTimestamp<=Pm.timestamp+Pm.duration),Um.add(Math.max(Pm.timestamp,mm.lastCueEndTimestamp)),Um.add(Pm.timestamp+Pm.duration);const dm=[...Um].sort(((mm,Hm)=>mm-Hm)),xm=dm[0],Am=dm[1]??xm;if(Hm<Am)break;if(mm.lastCueEndTimestamp<xm){this.auxWriter.seek(0);const Hm=sx();this.auxBoxWriter.writeBox(Hm);const Um=this.auxTarget._getSlice(0,this.auxWriter.getPos()),dm=this.createSampleForTrack(mm,Um,mm.lastCueEndTimestamp,xm-mm.lastCueEndTimestamp,"key");await this.registerSample(mm,dm),mm.lastCueEndTimestamp=xm}this.auxWriter.seek(0);for(let Hm=0;Hm<mm.cueQueue.length;Hm++){const Um=mm.cueQueue[Hm];if(Um.timestamp>=Am)break;OU.lastIndex=0;const dm=OU.test(Um.text),Dm=Um.timestamp+Um.duration;let Bm=mm.cueToSourceId.get(Um);if(void 0===Bm&&Am<Dm&&(Bm=mm.nextSourceId++,mm.cueToSourceId.set(Um,Bm)),Um.notes){const mm=Mx(Um.notes);this.auxBoxWriter.writeBox(mm)}const Pm=px(Um.text,dm?xm:null,Um.identifier??null,Um.settings??null,Bm??null);this.auxBoxWriter.writeBox(Pm),Dm===Am&&mm.cueQueue.splice(Hm--,1)}const Dm=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Bm=this.createSampleForTrack(mm,Dm,xm,Am-xm,"key");await this.registerSample(mm,Bm),mm.lastCueEndTimestamp=Am}}createSampleForTrack(mm,Hm,Um,dm,xm){return{timestamp:Um,decodeTimestamp:Um,duration:dm,data:Hm,size:Hm.byteLength,type:xm,timescaleUnitsToNextSample:Gx(dm,mm.timescale)}}processTimestamps(mm,Hm){if(0===mm.timestampProcessingQueue.length)return;if("audio"===mm.type&&mm.info.requiresPcmTransformation){em(!this.isFragmented),mm.startTimestampOffset??=mm.timestampProcessingQueue[0].timestamp;let Hm=0;for(let Um=0;Um<mm.timestampProcessingQueue.length;Um++){const dm=mm.timestampProcessingQueue[Um];Hm+=Gx(dm.duration,mm.timescale)}if(0===mm.timeToSampleTable.length)mm.timeToSampleTable.push({sampleCount:Hm,sampleDelta:1});else{Vm(mm.timeToSampleTable).sampleCount+=Hm}return void(mm.timestampProcessingQueue.length=0)}const Um=mm.timestampProcessingQueue.map((mm=>mm.timestamp)).sort(((mm,Hm)=>mm-Hm));this.isFragmented?mm.startTimestampOffset??=Math.min(Um[0],0):mm.startTimestampOffset??=Um[0];for(let dm=0;dm<mm.timestampProcessingQueue.length;dm++){const Hm=mm.timestampProcessingQueue[dm];Hm.decodeTimestamp=Um[dm];const xm=Gx(Hm.timestamp-Hm.decodeTimestamp,mm.timescale),Am=Gx(Hm.duration,mm.timescale);if(null!==mm.lastTimescaleUnits){em(mm.lastSample);const Um=Gx(Hm.decodeTimestamp,mm.timescale,!1),dm=Math.round(Um-mm.lastTimescaleUnits);if(em(dm>=0),mm.lastTimescaleUnits+=dm,mm.lastSample.timescaleUnitsToNextSample=dm,!this.isFragmented){let Hm=Vm(mm.timeToSampleTable);if(em(Hm),1===Hm.sampleCount){Hm.sampleDelta=dm;const Um=mm.timeToSampleTable[mm.timeToSampleTable.length-2];Um&&Um.sampleDelta===dm&&(Um.sampleCount++,mm.timeToSampleTable.pop(),Hm=Um)}else Hm.sampleDelta!==dm&&(Hm.sampleCount--,mm.timeToSampleTable.push(Hm={sampleCount:1,sampleDelta:dm}));Hm.sampleDelta===Am?Hm.sampleCount++:mm.timeToSampleTable.push({sampleCount:1,sampleDelta:Am});const Um=Vm(mm.compositionTimeOffsetTable);em(Um),Um.sampleCompositionTimeOffset===xm?Um.sampleCount++:mm.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:xm})}}else mm.lastTimescaleUnits=Gx(Hm.decodeTimestamp,mm.timescale,!1),this.isFragmented||(mm.timeToSampleTable.push({sampleCount:1,sampleDelta:Am}),mm.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:xm}));mm.lastSample=Hm}if(mm.timestampProcessingQueue.length=0,em(mm.lastSample),em(null!==mm.lastTimescaleUnits),void 0!==Hm&&0===mm.lastSample.timescaleUnitsToNextSample){em("key"===Hm.type);const Um=Gx(Hm.timestamp,mm.timescale,!1),dm=Math.round(Um-mm.lastTimescaleUnits);mm.lastSample.timescaleUnitsToNextSample=dm}}async registerSample(mm,Hm){"key"===Hm.type&&this.processTimestamps(mm,Hm),mm.timestampProcessingQueue.push(Hm),this.isFragmented?(mm.sampleQueue.push(Hm),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(mm,Hm):await this.addSampleToTrack(mm,Hm)}async addSampleToTrack(mm,Hm){if(!this.isFragmented&&(mm.samples.push(Hm),"reserve"===this.fastStart)){const Hm=mm.track.metadata.maximumPacketCount;if(em(void 0!==Hm),mm.samples.length>Hm)throw new Error(`Track #${mm.track.id} has already reached the maximum packet count (${Hm}). Either add less packets or increase the maximum packet count.`)}let Um=!1;if(mm.currentChunk){mm.currentChunk.startTimestamp=Math.min(mm.currentChunk.startTimestamp,Hm.timestamp);const dm=Hm.timestamp-mm.currentChunk.startTimestamp;if(this.isFragmented){const xm=this.trackDatas.every((Um=>{if(mm===Um)return"key"===Hm.type;const dm=Um.sampleQueue[0];return dm?"key"===dm.type:Um.closed}));dm>=this.minimumFragmentDuration&&xm&&Hm.timestamp>this.maxWrittenTimestamp&&(Um=!0,await this.finalizeFragment())}else Um=dm>=.5}else Um=!0;Um&&(mm.currentChunk&&await this.finalizeCurrentChunk(mm),mm.currentChunk={startTimestamp:Hm.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),em(mm.currentChunk),mm.currentChunk.samples.push(Hm),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,Hm.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,Hm.timestamp+Hm.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,Hm.timestamp))}async finalizeCurrentChunk(mm){if(em(!this.isFragmented),em(this.writer),!mm.currentChunk)return;mm.finalizedChunks.push(mm.currentChunk),this.finalizedChunks.push(mm.currentChunk);let Hm=mm.currentChunk.samples.length;if("audio"===mm.type&&mm.info.requiresPcmTransformation&&(Hm=mm.currentChunk.samples.reduce(((Hm,Um)=>Hm+Gx(Um.duration,mm.timescale)),0)),0!==mm.compactlyCodedChunkTable.length&&Vm(mm.compactlyCodedChunkTable).samplesPerChunk===Hm||mm.compactlyCodedChunkTable.push({firstChunk:mm.finalizedChunks.length,samplesPerChunk:Hm}),"in-memory"!==this.fastStart){mm.currentChunk.offset=this.writer.getPos();for(const Hm of mm.currentChunk.samples)em(Hm.data),this.writer.write(Hm.data),Hm.data=null;await this.writer.flush()}else mm.currentChunk.offset=0}async interleaveSamples(){let mm=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(em(this.isFragmented),mm||this.allTracksAreKnown())mm:for(;;){let Hm=null,Um=1/0;for(const xm of this.trackDatas){if(!mm&&0===xm.sampleQueue.length&&!xm.closed)break mm;xm.sampleQueue.length>0&&xm.sampleQueue[0].timestamp<Um&&(Hm=xm,Um=xm.sampleQueue[0].timestamp)}if(!Hm)break;const dm=Hm.sampleQueue.shift();await this.addSampleToTrack(Hm,dm)}}async finalizeFragment(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(em(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const mm=this.initBoxWriter??this.boxWriter;em(mm),this.formatOptions.onMoov&&mm.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const Hm=sd(this);if(mm.writeBox(Hm),this.formatOptions.onMoov){const{data:Hm,start:Um}=mm.writer.stopTrackingWrites();this.formatOptions.onMoov(Hm,Um)}if(this.isCmaf){em(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new GU(this.writer);const mm=this.boxWriter.measureBox(ld()),Hm=this.boxWriter.measureBox(Id(this,0));this.segmentHeaderSize=mm+Hm,this.writer.seek(this.segmentHeaderSize)}}em(this.writer),em(this.boxWriter);const Hm=this.trackDatas.filter((mm=>mm.currentChunk));if(0===Hm.length)return void(mm&&await this.writer.flush());const Um=this.nextFragmentNumber++,dm=Fx(Um,Hm),xm=this.writer.getPos(),Am=xm+this.boxWriter.measureBox(dm);let Dm=Am+8,Bm=1/0;for(let bm=0;bm<Hm.length;bm++){const mm=Hm[bm];em(mm.currentChunk),em(null!==mm.startTimestampOffset),mm.currentChunk.offset=Dm,mm.currentChunk.moofOffset=xm,mm.currentChunk.trafIndex=bm,mm.currentChunk.startTimestamp-=mm.startTimestampOffset;for(const Hm of mm.currentChunk.samples)Dm+=Hm.size,Hm.timestamp-=mm.startTimestampOffset,Hm.decodeTimestamp-=mm.startTimestampOffset;Bm=Math.min(Bm,mm.currentChunk.startTimestamp)}const Pm=Dm-Am,Lm=Pm>=2**32;if(Lm)for(const bm of Hm)bm.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Fm=Fx(Um,Hm);if(this.boxWriter.writeBox(Fm),this.formatOptions.onMoof){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(mm,Hm,Bm)}em(this.writer.getPos()===Am),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const hm=Nd(Lm);hm.size=Pm,this.boxWriter.writeBox(hm),this.writer.seek(Am+(Lm?16:8));for(const bm of Hm)for(const mm of bm.currentChunk.samples)this.writer.write(mm.data),mm.data=null;if(this.formatOptions.onMdat){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,Hm)}for(const bm of Hm)bm.finalizedChunks.push(bm.currentChunk),this.finalizedChunks.push(bm.currentChunk),bm.currentChunk=null;mm&&await this.writer.flush()}async registerSampleFastStartReserve(mm,Hm){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(mm,Hm)):mm.sampleQueue.push(Hm)}async createFastStartReserveMdat(){em(this.writer),em(this.boxWriter),this.ensureOneEnabledTrack();const mm=sd(this),Hm=this.boxWriter.measureBox(mm)+this.computeSampleTableSizeUpperBound()+4096;em(null!==this.ftypSize),this.writer.seek(this.ftypSize+Hm),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Nd(!0),this.boxWriter.writeBox(this.mdat);for(const Um of this.trackDatas){for(const mm of Um.sampleQueue)await this.addSampleToTrack(Um,mm);Um.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){em("reserve"===this.fastStart);let mm=0;for(const Hm of this.trackDatas){const Um=Hm.track.metadata.maximumPacketCount;em(void 0!==Um),mm+=8*Math.ceil(2/3*Um),mm+=4*Um,mm+=8*Math.ceil(2/3*Um),mm+=12*Math.ceil(2/3*Um),mm+=4*Um,mm+=8*Um}return mm}async onTrackClose(mm){const Hm=await this.mutex.acquire(),Um=this.trackDatas.find((Hm=>Hm.track===mm));Um&&(Um.closed=!0,"subtitle"===Um.type&&"webvtt"===mm.source._codec&&await this.processWebVTTCues(Um,1/0),this.processTimestamps(Um)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),Hm()}ensureOneEnabledTrack(){for(const mm of["video","audio","subtitle"]){const Hm=this.trackDatas.filter((Hm=>Hm.type===mm));if(0===Hm.length)continue;if(!Hm.some((mm=>!1!==mm.track.metadata.disposition?.default))){const mm=Hm[0];mm.track.metadata.disposition={...mm.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){em(this.isFragmented);const mm=await this.mutex.acquire();try{for(const mm of this.trackDatas)"subtitle"===mm.type&&"webvtt"===mm.track.source._codec&&await this.processWebVTTCues(mm,1/0),this.processTimestamps(mm);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{mm()}}async finalize(){const mm=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Um of this.trackDatas)Um.closed=!0,"subtitle"===Um.type&&"webvtt"===Um.track.source._codec&&await this.processWebVTTCues(Um,1/0),this.processTimestamps(Um);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Um of this.trackDatas){await this.finalizeCurrentChunk(Um);const mm=wx(Um);if(mm>0){let Hm=0;for(const mm of Um.samples)Hm+=mm.size;Um.avgBitrate=Math.round(8*Hm/mm)}else Um.avgBitrate=0;let Hm=0,dm=0,xm=0;for(let Am=0;Am<Um.samples.length;Am++){const mm=Um.samples[Am];for(dm+=mm.size;mm.decodeTimestamp-Um.samples[Hm].decodeTimestamp>=1;)dm-=Um.samples[Hm].size,Hm++;xm=Math.max(xm,dm)}if(Um.maxBitrate=8*xm,null!==Um.startTimestampOffset)for(let Am=0;Am<Um.samples.length;Am++){const mm=Um.samples[Am];mm.timestamp-=Um.startTimestampOffset,mm.decodeTimestamp-=Um.startTimestampOffset}}if(em(this.writer),em(this.boxWriter),"in-memory"===this.fastStart){let mm;this.mdat=Nd(!1);for(let Um=0;Um<2;Um++){const Hm=sd(this),Um=this.boxWriter.measureBox(Hm);mm=this.boxWriter.measureBox(this.mdat);let dm=this.writer.getPos()+Um+mm;for(const xm of this.finalizedChunks){xm.offset=dm;for(const{data:Hm}of xm.samples)em(Hm),dm+=Hm.byteLength,mm+=Hm.byteLength}if(dm<2**32)break;mm>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const Hm=sd(this);if(this.boxWriter.writeBox(Hm),this.formatOptions.onMoov){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(mm,Hm)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=mm,this.boxWriter.writeBox(this.mdat);for(const Um of this.finalizedChunks)for(const mm of Um.samples)em(mm.data),this.writer.write(mm.data),mm.data=null;if(this.formatOptions.onMdat){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,Hm)}}else if(this.isFragmented)if(this.isCmaf){const mm=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ld()),this.boxWriter.writeBox(Id(this,mm))}else{const mm=this.writer.getPos(),Um=(Hm=this.trackDatas,kd("mfra",void 0,[...Hm.map(Ix),Nx()]));this.boxWriter.writeBox(Um);const dm=this.writer.getPos()-mm;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(dm)}else{em(this.mdat);const mm=this.boxWriter.offsets.get(this.mdat);em(void 0!==mm);const Hm=this.writer.getPos()-mm;if(this.mdat.size=Hm,this.mdat.largeSize=Hm>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,Hm)}const Um=sd(this);if("reserve"===this.fastStart){em(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Um);const mm=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:mm})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Um);if(this.formatOptions.onMoov){const{data:mm,start:Hm}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(mm,Hm)}}var Hm;mm()}}var ix;!function(mm){mm[mm.EBML=440786851]="EBML",mm[mm.EBMLVersion=17030]="EBMLVersion",mm[mm.EBMLReadVersion=17143]="EBMLReadVersion",mm[mm.EBMLMaxIDLength=17138]="EBMLMaxIDLength",mm[mm.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",mm[mm.DocType=17026]="DocType",mm[mm.DocTypeVersion=17031]="DocTypeVersion",mm[mm.DocTypeReadVersion=17029]="DocTypeReadVersion",mm[mm.Void=236]="Void",mm[mm.Segment=408125543]="Segment",mm[mm.SeekHead=290298740]="SeekHead",mm[mm.Seek=19899]="Seek",mm[mm.SeekID=21419]="SeekID",mm[mm.SeekPosition=21420]="SeekPosition",mm[mm.Duration=17545]="Duration",mm[mm.Info=357149030]="Info",mm[mm.TimestampScale=2807729]="TimestampScale",mm[mm.MuxingApp=19840]="MuxingApp",mm[mm.WritingApp=22337]="WritingApp",mm[mm.Tracks=374648427]="Tracks",mm[mm.TrackEntry=174]="TrackEntry",mm[mm.TrackNumber=215]="TrackNumber",mm[mm.TrackUID=29637]="TrackUID",mm[mm.TrackType=131]="TrackType",mm[mm.FlagEnabled=185]="FlagEnabled",mm[mm.FlagDefault=136]="FlagDefault",mm[mm.FlagForced=21930]="FlagForced",mm[mm.FlagOriginal=21934]="FlagOriginal",mm[mm.FlagHearingImpaired=21931]="FlagHearingImpaired",mm[mm.FlagVisualImpaired=21932]="FlagVisualImpaired",mm[mm.FlagCommentary=21935]="FlagCommentary",mm[mm.FlagLacing=156]="FlagLacing",mm[mm.Name=21358]="Name",mm[mm.Language=2274716]="Language",mm[mm.LanguageBCP47=2274717]="LanguageBCP47",mm[mm.CodecID=134]="CodecID",mm[mm.CodecPrivate=25506]="CodecPrivate",mm[mm.CodecDelay=22186]="CodecDelay",mm[mm.SeekPreRoll=22203]="SeekPreRoll",mm[mm.DefaultDuration=2352003]="DefaultDuration",mm[mm.Video=224]="Video",mm[mm.PixelWidth=176]="PixelWidth",mm[mm.PixelHeight=186]="PixelHeight",mm[mm.DisplayWidth=21680]="DisplayWidth",mm[mm.DisplayHeight=21690]="DisplayHeight",mm[mm.DisplayUnit=21682]="DisplayUnit",mm[mm.AlphaMode=21440]="AlphaMode",mm[mm.Audio=225]="Audio",mm[mm.SamplingFrequency=181]="SamplingFrequency",mm[mm.Channels=159]="Channels",mm[mm.BitDepth=25188]="BitDepth",mm[mm.SimpleBlock=163]="SimpleBlock",mm[mm.BlockGroup=160]="BlockGroup",mm[mm.Block=161]="Block",mm[mm.BlockAdditions=30113]="BlockAdditions",mm[mm.BlockMore=166]="BlockMore",mm[mm.BlockAdditional=165]="BlockAdditional",mm[mm.BlockAddID=238]="BlockAddID",mm[mm.BlockDuration=155]="BlockDuration",mm[mm.ReferenceBlock=251]="ReferenceBlock",mm[mm.Cluster=524531317]="Cluster",mm[mm.Timestamp=231]="Timestamp",mm[mm.Cues=475249515]="Cues",mm[mm.CuePoint=187]="CuePoint",mm[mm.CueTime=179]="CueTime",mm[mm.CueTrackPositions=183]="CueTrackPositions",mm[mm.CueTrack=247]="CueTrack",mm[mm.CueClusterPosition=241]="CueClusterPosition",mm[mm.Colour=21936]="Colour",mm[mm.MatrixCoefficients=21937]="MatrixCoefficients",mm[mm.TransferCharacteristics=21946]="TransferCharacteristics",mm[mm.Primaries=21947]="Primaries",mm[mm.Range=21945]="Range",mm[mm.Projection=30320]="Projection",mm[mm.ProjectionType=30321]="ProjectionType",mm[mm.ProjectionPoseYaw=30323]="ProjectionPoseYaw",mm[mm.ProjectionPosePitch=30324]="ProjectionPosePitch",mm[mm.ProjectionPoseRoll=30325]="ProjectionPoseRoll",mm[mm.Attachments=423732329]="Attachments",mm[mm.AttachedFile=24999]="AttachedFile",mm[mm.FileDescription=18046]="FileDescription",mm[mm.FileName=18030]="FileName",mm[mm.FileMediaType=18016]="FileMediaType",mm[mm.FileData=18012]="FileData",mm[mm.FileUID=18094]="FileUID",mm[mm.Chapters=272869232]="Chapters",mm[mm.Tags=307544935]="Tags",mm[mm.Tag=29555]="Tag",mm[mm.Targets=25536]="Targets",mm[mm.TargetTypeValue=26826]="TargetTypeValue",mm[mm.TargetType=25546]="TargetType",mm[mm.TagTrackUID=25541]="TagTrackUID",mm[mm.TagEditionUID=25545]="TagEditionUID",mm[mm.TagChapterUID=25540]="TagChapterUID",mm[mm.TagAttachmentUID=25542]="TagAttachmentUID",mm[mm.SimpleTag=26568]="SimpleTag",mm[mm.TagName=17827]="TagName",mm[mm.TagLanguage=17530]="TagLanguage",mm[mm.TagString=17543]="TagString",mm[mm.TagBinary=17541]="TagBinary",mm[mm.ContentEncodings=28032]="ContentEncodings",mm[mm.ContentEncoding=25152]="ContentEncoding",mm[mm.ContentEncodingOrder=20529]="ContentEncodingOrder",mm[mm.ContentEncodingScope=20530]="ContentEncodingScope",mm[mm.ContentCompression=20532]="ContentCompression",mm[mm.ContentCompAlgo=16980]="ContentCompAlgo",mm[mm.ContentCompSettings=16981]="ContentCompSettings",mm[mm.ContentEncryption=20533]="ContentEncryption"}(ix||(ix={}));ix.EBML,ix.Segment,ix.SeekHead,ix.Info,ix.Cluster,ix.Tracks,ix.Cues,ix.Attachments,ix.Chapters,ix.Tags;const mA=new Uint32Array(256);for(let rA=0;rA<256;rA++){let mm=rA<<24;for(let Hm=0;Hm<8;Hm++)mm=2147483648&mm?mm<<1^79764919:mm<<1;mA[rA]=mm>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const HA=new Uint32Array(256);for(let rA=0;rA<256;rA++){let mm=rA<<24;for(let Hm=0;Hm<8;Hm++)mm=2147483648&mm?mm<<1^79764919:mm<<1;HA[rA]=mm>>>0&4294967295}const UA=mm=>{let Hm=4294967295;for(let Um=0;Um<mm.length;Um++){const dm=mm[Um];Hm=(Hm<<8^HA[Hm>>>24^dm])>>>0}return Hm},dA=new Uint8Array(16);{const mm=wm(dA);dA[0]=0,mm.setUint16(1,45069,!1),mm.setUint16(3,1,!1),dA[5]=193,dA[6]=0,dA[7]=0,mm.setUint16(8,1,!1),mm.setUint16(10,61440,!1),mm.setUint32(12,UA(dA.subarray(0,12)),!1)}const xA=new Uint8Array(0);class AA{constructor(mm,Hm,Um,dm){let xm=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Am=arguments.length>5?arguments[5]:void 0,Dm=arguments.length>6?arguments[6]:void 0;if(this.data=mm,this.type=Hm,this.timestamp=Um,this.duration=dm,this.sequenceNumber=xm,mm===xA&&void 0===Am)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Am&&(Am=mm.byteLength),!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==Hm&&"delta"!==Hm)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Um))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(dm)||dm<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(xm))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Am)||Am<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==Dm&&("object"!==typeof Dm||!Dm))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==Dm?.alpha&&!(Dm.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==Dm?.alphaByteLength&&(!Number.isInteger(Dm.alphaByteLength)||Dm.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Am,this.sideData=Dm??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===xA}get microsecondTimestamp(){return Math.trunc(bH*this.timestamp)}get microsecondDuration(){return Math.trunc(bH*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:mm,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(mm,Hm){if(!(mm instanceof EncodedVideoChunk||mm instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Um=new Uint8Array(mm.byteLength);return mm.copyTo(Um),new AA(Um,mm.type,mm.timestamp/1e6,(mm.duration??0)/1e6,void 0,void 0,Hm)}clone(mm){if(void 0!==mm&&("object"!==typeof mm||null===mm))throw new TypeError("options, when provided, must be an object.");if(void 0!==mm?.data&&!(mm.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==mm?.type&&"key"!==mm.type&&"delta"!==mm.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==mm?.timestamp&&!Number.isFinite(mm.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==mm?.duration&&!Number.isFinite(mm.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==mm?.sequenceNumber&&!Number.isFinite(mm.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==mm?.sideData&&("object"!==typeof mm.sideData||null===mm.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new AA(mm?.data??this.data,mm?.type??this.type,mm?.timestamp??this.timestamp,mm?.duration??this.duration,mm?.sequenceNumber??this.sequenceNumber,this.byteLength,mm?.sideData??this.sideData)}}var DA;!function(mm){mm[mm.PCM=1]="PCM",mm[mm.IEEE_FLOAT=3]="IEEE_FLOAT",mm[mm.ALAW=6]="ALAW",mm[mm.MULAW=7]="MULAW",mm[mm.EXTENSIBLE=65534]="EXTENSIBLE"}(DA||(DA={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let BA=-1/0,PA=-1/0,LA=null;"undefined"!==typeof FinalizationRegistry&&(LA=new FinalizationRegistry((mm=>{const Hm=performance.now();"video"===mm.type?(Hm-BA>=1e3&&(CH._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),BA=Hm),"undefined"!==typeof VideoFrame&&mm.data instanceof VideoFrame&&mm.data.close()):(Hm-PA>=1e3&&(CH._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),PA=Hm),"undefined"!==typeof AudioData&&mm.data instanceof AudioData&&mm.data.close())})));const FA=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(FA);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class hA{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(mm){}close(){if(this._closingPromise)return;const mm=this._connectedTrack;if(!mm)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===mm.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==mm.output.state&&"finalized"!==mm.output.state&&mm.output._muxer.onTrackClose(mm)})()}async _flushOrWaitForOngoingClose(mm){return this._closingPromise??=(async()=>{await this._flushAndClose(mm),this._closed=!0})()}}class bA extends hA{constructor(mm){if(super(),!NU.includes(mm))throw new TypeError(`Invalid video codec \'${mm}\'. Must be one of: ${NU.join(", ")}.`);this._codec=mm}}const aA=(mm,Hm)=>{if(mm.metadata.hasOnlyKeyPackets&&"key"!==Hm.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class kA extends bA{constructor(mm){super(mm)}add(mm,Hm){if(!(mm instanceof AA))throw new TypeError("packet must be an EncodedPacket.");if(mm.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==Hm&&(!Hm||"object"!==typeof Hm))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),aA(this._connectedTrack,mm),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,mm,Hm)}}class RA extends hA{constructor(mm){if(super(),!MU.includes(mm))throw new TypeError(`Invalid audio codec \'${mm}\'. Must be one of: ${MU.join(", ")}.`);this._codec=mm}}class lA extends hA{constructor(mm){if(super(),!KU.includes(mm))throw new TypeError(`Invalid subtitle codec \'${mm}\'. Must be one of: ${KU.join(", ")}.`);this._codec=mm}}class IA{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((mm=>NU.includes(mm)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((mm=>MU.includes(mm)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((mm=>KU.includes(mm)))}_codecUnsupportedHint(mm){return""}_isFragmentedIsobmff(){return!1}}class NA extends IA{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!mm||"object"!==typeof mm)throw new TypeError("options must be an object.");if(void 0!==mm.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(mm.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==mm.minimumFragmentDuration&&(!lH(mm.minimumFragmentDuration)||mm.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==mm.onFtyp&&"function"!==typeof mm.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==mm.onMoov&&"function"!==typeof mm.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==mm.onMdat&&"function"!==typeof mm.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==mm.onMoof&&"function"!==typeof mm.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==mm.metadataFormat&&!["mdir","mdta","udta","auto"].includes(mm.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=mm}getSupportedTrackCounts(){const mm=2**32-1;return{video:{min:0,max:mm},audio:{min:0,max:mm},subtitle:{min:0,max:mm},total:{min:0,max:mm}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(mm){return new Yx(mm,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class sA extends NA{constructor(mm){super(mm)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...NU,...pU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...KU]}_codecUnsupportedHint(mm){return(new MA).getSupportedCodecs().includes(mm)?" Switching to MOV will grant support for this codec.":""}}class pA extends NA{constructor(mm){super(mm)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...NU,...pU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...KU]}}class MA extends NA{constructor(mm){super(mm)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...NU,...MU]}_codecUnsupportedHint(mm){return(new sA).getSupportedCodecs().includes(mm)?" Switching to MP4 will grant support for this codec.":""}}const KA=["video","audio","subtitle"];class QA{constructor(mm,Hm,Um,dm,xm){this.id=mm,this.output=Hm,this.type=Um,this.source=dm,this.metadata=xm}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(mm){if(!(mm instanceof QA))throw new TypeError("other must be an OutputTrack.");if(this===mm)return!1;const Hm=NH(this.metadata.group),Um=NH(mm.metadata.group);for(const dm of Hm){if(this.type!==mm.type&&Um.some((mm=>dm===mm)))return!0;if(Um.some((mm=>dm._pairedGroups.has(mm))))return!0}return!1}}class qA extends QA{constructor(mm,Hm,Um,dm){super(mm,Hm,"video",Um,dm)}}class cA extends QA{constructor(mm,Hm,Um,dm){super(mm,Hm,"audio",Um,dm)}}class vA extends QA{constructor(mm,Hm,Um,dm){super(mm,Hm,"subtitle",Um,dm)}}class XA{constructor(){this._pairedGroups=new Set}pairWith(mm){if(!(mm instanceof XA))throw new TypeError("other must be an OutputTrackGroup.");if(this===mm)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(mm),mm._pairedGroups.add(this)}}const tA=mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("metadata must be an object.");if(void 0!==mm.languageCode&&(Hm=mm.languageCode,!hH.test(Hm)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var Hm;if(void 0!==mm.name&&"string"!==typeof mm.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==mm.disposition&&(mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("disposition must be an object.");if(void 0!==mm.default&&"boolean"!==typeof mm.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==mm.primary&&"boolean"!==typeof mm.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==mm.forced&&"boolean"!==typeof mm.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==mm.original&&"boolean"!==typeof mm.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==mm.commentary&&"boolean"!==typeof mm.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==mm.hearingImpaired&&"boolean"!==typeof mm.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==mm.visuallyImpaired&&"boolean"!==typeof mm.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(mm.disposition),void 0!==mm.maximumPacketCount&&(!Number.isInteger(mm.maximumPacketCount)||mm.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==mm.bitrate&&(!Number.isFinite(mm.bitrate)||mm.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==mm.averageBitrate&&(!Number.isFinite(mm.averageBitrate)||mm.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==mm.group&&!(mm.group instanceof XA)&&(!Array.isArray(mm.group)||mm.group.some((mm=>!(mm instanceof XA)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class jA extends sH{get target(){const mm="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(mm);const Hm=this._getRootTarget();if(kH(Hm))throw new TypeError(mm);return Hm}constructor(mm){if(super(),this.state="pending",this.defaultTrackGroup=new XA,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new AH,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!mm||"object"!==typeof mm)throw new TypeError("options must be an object.");if(!(mm.format instanceof IA))throw new TypeError("options.format must be an OutputFormat.");if(!(mm.target instanceof ex||mm.target instanceof Vx))throw new TypeError("options.target must be a Target or a PathedTarget.");if(mm.target instanceof ex&&this._rememberTarget(mm.target),void 0!==mm.initTarget&&!(mm.initTarget instanceof ex)&&"function"!==typeof mm.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==mm.onFinalize&&"function"!==typeof mm.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=mm.format,this._target=mm.target,this._onFinalize=mm.onFinalize??null,this._initTarget=mm.initTarget??null,this._initTarget instanceof ex&&this._rememberTarget(this._initTarget),this._muxer=mm.format._createMuxer(this)}_getTargetValidated(mm){em(this._target instanceof Vx);const Hm=this._target.getTarget(mm),Um=mm=>{if(!(mm instanceof ex))throw new TypeError("getTarget must return a Target.");return mm};return kH(Hm)?Hm.then(Um):Um(Hm)}async _getTarget(mm){em(this._target instanceof Vx);const Hm=await this._getTargetValidated(mm);return this._emit("target",{target:Hm,request:mm,isRoot:mm.isRoot}),"canceled"===this.state?await Hm._close():this._rememberTarget(Hm),Hm}_rememberTarget(mm){this._unfinalizedTargets.add(mm),mm.on("finalized",(()=>this._unfinalizedTargets.delete(mm)),{once:!0})}async _getInitTarget(){if(em(null!==this._initTarget),this._initTarget instanceof ex)return this._initTarget;const mm=await this._initTarget();return"canceled"===this.state?await mm._close():this._rememberTarget(mm),mm}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof ex)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const mm={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},Hm=this._getTargetValidated(mm),Um=Hm=>("canceled"===this.state?Hm._close():this._rememberTarget(Hm),this._emit("target",{target:Hm,request:mm,isRoot:!0}),this._rootTarget=Hm,Hm);return kH(Hm)?this._rootTargetPromise=Hm.then(Um):Um(Hm)}_getRootWriter(mm){return this._rootWriterPromise??=(async()=>{const Hm=await this._getRootTarget(),Um=new Tx(Hm,"boolean"===typeof mm?mm:mm(Hm));return Um.start(),Um})()}addVideoTrack(mm){let Hm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof bA))throw new TypeError("source must be a VideoSource.");if(tA(Hm),void 0!==Hm.rotation&&![0,90,180,270].includes(Hm.rotation))throw new TypeError(`Invalid video rotation: ${Hm.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==Hm.flip&&"boolean"!==typeof Hm.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==Hm.transformationMatrix&&(!Array.isArray(Hm.transformationMatrix)||9!==Hm.transformationMatrix.length||!Hm.transformationMatrix.every((mm=>Number.isFinite(mm)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==Hm.frameRate&&(!Number.isFinite(Hm.frameRate)||Hm.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${Hm.frameRate}. Must be a positive number.`);if(void 0!==Hm.hasOnlyKeyPackets&&"boolean"!==typeof Hm.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==Hm.canBeTransparent&&"boolean"!==typeof Hm.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==Hm.decoderConfig&&JU({decoderConfig:Hm.decoderConfig},mm._codec),void 0!==Hm.primingPacket){if(!(Hm.primingPacket instanceof AA))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Hm.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Um={...Hm};return Um.group??=this.defaultTrackGroup,this._addTrack(new qA(this.tracks.length+1,this,mm,Um))}addAudioTrack(mm){let Hm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof RA))throw new TypeError("source must be an AudioSource.");if(tA(Hm),void 0!==Hm.decoderConfig&&TU({decoderConfig:Hm.decoderConfig},mm._codec),void 0!==Hm.primingPacket){if(!(Hm.primingPacket instanceof AA))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===Hm.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Um={...Hm};return Um.group??=this.defaultTrackGroup,this._addTrack(new cA(this.tracks.length+1,this,mm,Um))}addSubtitleTrack(mm){let Hm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof lA))throw new TypeError("source must be a SubtitleSource.");tA(Hm);const Um={...Hm};return Um.group??=this.defaultTrackGroup,this._addTrack(new vA(this.tracks.length+1,this,mm,Um))}setMetadataTags(mm){if((mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("tags must be an object.");if(void 0!==mm.title&&"string"!==typeof mm.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==mm.description&&"string"!==typeof mm.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==mm.artist&&"string"!==typeof mm.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==mm.album&&"string"!==typeof mm.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==mm.albumArtist&&"string"!==typeof mm.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==mm.trackNumber&&(!Number.isInteger(mm.trackNumber)||mm.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==mm.tracksTotal&&(!Number.isInteger(mm.tracksTotal)||mm.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==mm.discNumber&&(!Number.isInteger(mm.discNumber)||mm.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==mm.discsTotal&&(!Number.isInteger(mm.discsTotal)||mm.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==mm.genre&&"string"!==typeof mm.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==mm.date&&(!(mm.date instanceof Date)||Number.isNaN(mm.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==mm.beatsPerMinute&&(!Number.isInteger(mm.beatsPerMinute)||mm.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==mm.lyrics&&"string"!==typeof mm.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==mm.images){if(!Array.isArray(mm.images))throw new TypeError("tags.images, when provided, must be an array.");for(const Hm of mm.images){if(!Hm||"object"!==typeof Hm)throw new TypeError("Each image in tags.images must be an object.");if(!(Hm.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof Hm.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(Hm.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==mm.comment&&"string"!==typeof mm.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==mm.raw){if(!mm.raw||"object"!==typeof mm.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const Hm of Object.values(mm.raw))if(null!==Hm&&"string"!==typeof Hm&&(!Array.isArray(Hm)||!Hm.every((mm=>"string"===typeof mm)))&&!(Hm instanceof Uint8Array)&&!(Hm instanceof MH)&&!(Hm instanceof KH)&&!pH(Hm))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(mm),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=mm}_addTrack(mm){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(mm.source._connectedTrack)throw new Error("Source is already used for a track.");const Hm=this.format.getSupportedTrackCounts(),Um=this.tracks.reduce(((Hm,Um)=>Hm+(Um.type===mm.type?1:0)),0),dm=Hm[mm.type].max;if(Um===dm)throw new Error(0===dm?`${this.format._name} does not support ${mm.type} tracks.`:`${this.format._name} does not support more than ${dm} ${mm.type} track`+(1===dm?"":"s")+".");const xm=Hm.total.max;if(this.tracks.length===xm)throw new Error(`${this.format._name} does not support more than ${xm} tracks`+(1===xm?"":"s")+" in total.");if(mm.isVideoTrack()){const Hm=this.format.getSupportedVideoCodecs();if(0===Hm.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!Hm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${Hm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}else if(mm.isAudioTrack()){const Hm=this.format.getSupportedAudioCodecs();if(0===Hm.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!Hm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Hm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}else if(mm.isSubtitleTrack()){const Hm=this.format.getSupportedSubtitleCodecs();if(0===Hm.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!Hm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Hm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}return this.tracks.push(mm),mm.source._connectedTrack=mm,mm}hasEnoughTracks(){const mm=this.format.getSupportedTrackCounts();for(const Um of KA){if(this.tracks.reduce(((mm,Hm)=>mm+(Hm.type===Um?1:0)),0)<mm[Um].min)return!1}const Hm=mm.total.min;return!(this.tracks.length<Hm)}async start(){const mm=this.format.getSupportedTrackCounts();for(const Um of KA){const Hm=this.tracks.reduce(((mm,Hm)=>mm+(Hm.type===Um?1:0)),0),dm=mm[Um].min;if(Hm<dm)throw new Error(dm===mm[Um].max?`${this.format._name} requires exactly ${dm} ${Um} track${1===dm?"":"s"}.`:`${this.format._name} requires at least ${dm} ${Um} track${1===dm?"":"s"}.`)}const Hm=mm.total.min;if(this.tracks.length<Hm)throw new Error(Hm===mm.total.max?`${this.format._name} requires exactly ${Hm} track`+(1===Hm?"":"s")+".":`${this.format._name} requires at least ${Hm} track`+(1===Hm?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(CH._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const mm=this._mutex.acquire();try{await this._muxer.start();const mm=this.tracks.map((mm=>mm.source._start()));await Promise.all(mm)}finally{(await mm)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const mm=await this._mutex.acquire();try{const mm=this.tracks.map((mm=>mm.source._flushOrWaitForOngoingClose(!0)));await Promise.all(mm),await Promise.all([...this._unfinalizedTargets].map((mm=>mm._close()))),this._unfinalizedTargets.clear()}finally{mm()}})():void("finalized"===this.state&&CH._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(CH._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const mm=await this._mutex.acquire();try{const mm=this.tracks.map((mm=>mm.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(mm),await this._muxer.finalize(),this._rootWriterPromise){const mm=await this._rootWriterPromise;mm.finalized||(await mm.flush(),await mm.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(Hm){throw this.state="canceled",Hm}finally{await Promise.all([...this._unfinalizedTargets].map((mm=>mm._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),mm()}})()}}class ZA{constructor(mm,Hm,Um,dm,xm){this.frameDurationS=Um,this.onFragment=xm,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=Hm,this.lastTimestampUs=Hm;const Am=mm=>{this.boxes.push(mm)};this.output=new jA({format:new sA({fastStart:"fragmented",minimumFragmentDuration:dm,onFtyp:Am,onMoov:Am,onMoof:Am,onMdat:mm=>{Am(mm),this.fragmentDone()}}),target:new yx}),this.source=new kA(mm),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(mm,Hm){const Um=new Uint8Array(mm.byteLength);mm.copyTo(Um),this.addData(Um,mm.type,mm.timestamp,Hm)}addData(mm,Hm,Um,dm){const xm=new AA(mm,Hm,(Um-this.firstTimestampUs)/1e6,this.frameDurationS),Am=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Um),this.pending=this.pending.then((()=>(this.addingTimestampUs=Um,this.source.add(xm,Am?{decoderConfig:dm}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var mm;const Hm=CA(this.boxes);this.boxes=[],this.onFragment({bytes:Hm,endUs:null!==(mm=this.addingTimestampUs)&&void 0!==mm?mm:this.lastTimestampUs+1e6*this.frameDurationS})}}function CA(mm){const Hm=new Uint8Array(mm.reduce(((mm,Hm)=>mm+Hm.byteLength),0));let Um=0;for(const dm of mm)Hm.set(dm,Um),Um+=dm.byteLength;return Hm}class nA{constructor(mm,Hm,Um,dm){this.plan=mm,this.emit=Um,this.onSlotsLow=dm,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=Hm}get partCount(){return this.nextIndex}addFragment(mm){let{bytes:Hm,endUs:Um}=mm;this.pendingBytes>0&&this.pendingBytes+Hm.byteLength>this.plan.maxBytes&&this.emitPending();let dm=0;for(;Hm.byteLength-dm>this.plan.maxBytes-this.pendingBytes;){const mm=this.plan.maxBytes-this.pendingBytes;this.hold(Hm.subarray(dm,dm+mm)),dm+=mm,this.emitPending()}this.hold(Hm.subarray(dm)),this.completeUntilUs=Um,Um-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(mm){this.pending.push(mm),this.pendingBytes+=mm.byteLength}emitPending(){var mm;const Hm=CA(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(mm=this.completeUntilUs)&&void 0!==mm?mm:this.partStartUs,this.emit({index:this.nextIndex++,bytes:Hm,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class oA{constructor(mm,Hm,Um,dm){let xm=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,Dm=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=mm,this.partPlan=Hm,this.post=Um,this.onSegmentEncoded=dm,this.journal=xm,this.onMuxFailed=Dm,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Am,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(mm){this.clock.noteArrival(mm)}recordingMs(mm){return this.clock.recordingMs(mm)}requestCut(){this.cutRequested=!0}needsKeyFrame(mm){const Hm=null===this.segment?0:(mm-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||Hm>=this.segmentDurationMs))&&(this.pendingCutUs=mm);const Um=this.keyFrameMissed||this.pendingCutUs===mm;return this.cutRequested=!1,this.keyFrameMissed=!1,Um}onChunk(mm,Hm,Um){if(null!==Hm&&void 0!==Hm&&Hm.decoderConfig&&(this.decoderConfig=Hm.decoderConfig),null!==this.pendingCutUs&&mm.timestamp>=this.pendingCutUs){if("key"!==mm.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(mm.timestamp,Um),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const dm=this.segment;if(null===dm.journalHeader)return dm.mp4.add(mm,this.decoderConfig),mm.byteLength;const xm=new Uint8Array(mm.byteLength);return mm.copyTo(xm),dm.mp4.addData(xm,mm.type,mm.timestamp,this.decoderConfig),dm.chunkTimestampsUs.push(mm.timestamp),dm.unjournaled.push({recordingId:dm.journalHeader.recordingId,segmentId:dm.journalId,index:dm.chunkCount++,timestampUs:mm.timestamp,key:"key"===mm.type,data:xm}),performance.now()-dm.lastJournalMs>=250&&this.journalChunks(dm),mm.byteLength}openSegment(mm,Hm){const Um=this.nextJournalId++,dm=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Um,containerCodec:Hm.containerCodec,codec:Hm.codec,width:Hm.width,height:Hm.height,fps:Hm.fps,decoderConfig:this.decoderConfig,firstTimestampUs:mm,epochOffsetMs:this.clock.epochOffsetMs}:null,xm=[],Am=new nA(this.partPlan,mm,(Am=>{this.postPart(Um,Hm,mm,Am,null===dm?null:xm)}),(()=>{var mm;(null===(mm=this.segment)||void 0===mm?void 0:mm.journalId)===Um&&this.requestCut()})),Dm=this.partPlan.keyframeIntervalMs/1e3*.9,Bm=new ZA(Hm.containerCodec,mm,1/Hm.fps,Dm,(mm=>{Am.addFragment(mm)}));return this.post({type:"videoSegmentOpened",journalId:Um}),{mp4:Bm,parts:Am,format:Hm,journalId:Um,journalHeader:dm,unjournaled:[],chunkTimestampsUs:xm,chunkCount:0,lastJournalMs:performance.now()}}postPart(mm,Hm,Um,dm,xm){const{width:Am,height:Dm,codec:Bm,fps:Pm}=Hm,{startMs:Lm}=function(mm,Hm,Um,dm){const xm=mm/1e3+Um;return{startMs:xm,endMs:xm+Hm/1e3+1e3/dm}}(Um,0,this.clock.epochOffsetMs,Pm),{completeUntilUs:Fm}=dm,hm=null===Fm?Lm:this.recordingMs(Fm),bm=dm.bytes.buffer,am=null===xm||null===Fm?null:function(mm,Hm){let Um=0,dm=mm.length;for(;Um<dm;){const xm=Um+dm>>1;mm[xm]<Hm?Um=xm+1:dm=xm}return Um}(xm,Fm);this.post({type:"videoPart",journalId:mm,index:dm.index,bytes:bm,meta:{startMs:Lm,endMs:hm,width:Am,height:Dm,codec:Bm},completeUntilUs:Fm,completeUntilIndex:am},[bm])}journalChunks(mm){const Hm=mm.journalHeader;null!==this.journal&&null!==Hm&&0!==mm.unjournaled.length&&(Hm.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...Hm},mm.unjournaled),mm.unjournaled=[],mm.lastJournalMs=performance.now())}closeSegment(mm){const Hm=this.segment;this.segment=null,this.pendingCutUs=null,null!==Hm&&(mm&&this.onSegmentEncoded(),this.journalChunks(Hm),this.finishing=this.finishing.then((async()=>{let mm=null;try{await Hm.mp4.finish()}catch(Um){mm=Um}Hm.parts.finish(),this.post({type:"videoSegmentClosed",journalId:Hm.journalId,parts:Hm.parts.partCount}),null!==mm&&(console.error("Failed to finish a session replay video segment.",mm),this.onMuxFailed(mm instanceof Error?mm.message:String(mm)))})).catch((mm=>{console.error("Failed to close a session replay video segment.",mm)})))}whenFinished(){return this.finishing}}function zA(mm,Hm){return null!==mm&&Hm>=mm}class JA{constructor(mm,Hm,Um,dm,xm){let Am=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=mm,this.cssSize=Um,this.post=dm,this.encoderPreference=xm,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Tm,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Xm(function(mm){const Hm=qm.map((Hm=>cm(mm,Hm)));let Um=Hm.length-1;for(;Um>0&&Hm[Um].maxFps===Hm[Um-1].maxFps&&Hm[Um].maxMacroblocks===Hm[Um-1].maxMacroblocks;)Um--;return Um}(mm)),this.limiter=new nm(mm.maxFps),this.captureFps=mm.maxFps,this.segmenter=new oA(mm.segmentDurationMs,Hm,dm,(()=>{this.encoderFailures=0}),Am,(mm=>{this.stopVideo(`Muxer failed: ${mm}`)})),this.still=new am(dm),this.stats=this.emptyStats()}handleFrame(mm,Hm,Um){const dm=performance.now();try{this.stats.deliveredFrames++;const xm=mm.timestamp/1e3;if(this.segmenter.noteFrameArrival(xm),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(xm))return void this.stats.droppedForFpsCap++;if(this.still.offer(mm,this.segmenter.recordingMs(mm.timestamp)),null===Um)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(Hm),this.noteCaptureFps(Um,dm),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(zA(this.rebuildDueMs,dm)||zA(this.fpsRebuildDueMs,dm)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=zA(this.rebuildDueMs,dm)?null:this.rebuildDueMs,this.fpsRebuildDueMs=zA(this.fpsRebuildDueMs,dm)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,mm)}finally{mm.close();const Hm=performance.now()-dm;this.stats.workerBusyMs+=Hm,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,Hm),this.maybePostStats(dm)}}resize(mm){0!==mm.width&&0!==mm.height&&(this.cssSize=mm,this.scheduleRebuildIfSizeChanged())}updateHealth(mm,Hm){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Um=this.quality.getLevelIndex(),dm=this.levelLimits().maxMacroblocks,xm=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:mm,pingMs:Hm});if(this.backpressureDropsSinceHealth=0,xm){const{maxFps:mm,maxMacroblocks:Hm}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:mm,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(mm),this.quality.getLevelIndex()<Um?this.rebuildDueMs=performance.now()+2e3:(null===this.active||Hm!==dm||mm<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(mm){return this.hidden=mm,mm?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(mm){this.suspended=!0;const Hm=this.operations.then(mm).catch((mm=>{console.error("Session replay encoder operation failed.",mm)})).finally((()=>{this.operations===Hm&&(this.suspended=!1)}));return this.operations=Hm,Hm}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var mm;null===(mm=this.active)||void 0===mm||mm.encoder.close(),this.active=null}async drainAndCloseSegment(){const mm=this.active;null===mm||await async function(mm,Hm){let Um;const dm=new Promise((mm=>{Um=setTimeout((()=>{mm(!1)}),Hm)}));try{return await Promise.race([mm.then((()=>!0)),dm])}finally{clearTimeout(Um)}}(mm.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(mm,"flush timed out")}encode(mm,Hm){const Um=this.segmenter.needsKeyFrame(Hm.timestamp)||Hm.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Um&&(this.lastKeyframeUs=Hm.timestamp);const dm=this.scaleToEncoder(mm,Hm);try{mm.encoder.encode(dm,{keyFrame:Um})}catch(xm){return void(xm instanceof DOMException&&("InvalidStateError"===xm.name||"EncodingError"===xm.name)?this.failEncoder(mm,xm.message):++this.refusedFrames>=30?this.failEncoder(mm,`refused 30 frames in a row: ${String(xm)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",xm))}finally{dm!==Hm&&dm.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(mm,Hm){let Um=Hm;if(!this.scalerFailed)try{Um=this.scaler.scale(Hm,mm.size)}catch(dm){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",dm)}return Um.displayWidth===mm.size.width&&Um.displayHeight===mm.size.height||(mm.sentMismatchedFrame=!0),Um}onEncoderOutput(mm,Hm,Um){const dm=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(mm,Hm,{containerCodec:Um.candidate.containerCodec,codec:Um.candidate.config.codec,width:Um.size.width,height:Um.size.height,fps:Um.fps}),this.stats.workerBusyMs+=performance.now()-dm}noteBackingSize(mm){null!==this.backingSize&&tm(this.backingSize,mm)||(this.backingSize=mm,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(mm,Hm){this.captureFps=mm,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=Hm+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(mm){return!tm(mm.size,this.targetSize())||mm.maxMacroblocks!==this.levelLimits().maxMacroblocks||mm.fps!==this.encodeFps()}targetSize(){var mm;return function(mm,Hm,Um){const dm=Hm.width*Hm.height<mm.width*mm.height?Hm:mm;let xm=jm(Math.max(dm.width,64)),Am=jm(Math.max(dm.height,64));if(Zm({width:xm,height:Am})>Um){const mm=xm,Hm=Am;for(xm=jm(xm*Math.sqrt(16*Um*16/(xm*Am))),Am=jm(xm*Hm/mm);Zm({width:xm,height:Am})>Um;)xm-=2,Am=jm(xm*Hm/mm)}return{width:xm,height:Am}}(this.cssSize,null!==(mm=this.backingSize)&&void 0!==mm?mm:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||tm(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const mm=performance.now(),Hm=this.encodeFps(),Um=this.targetSize(),{maxMacroblocks:dm}=this.levelLimits(),xm=dm/this.config.maxMacroblocks,Am=function(mm){const Hm={width:mm.width,height:mm.height,bitrate:mm.bitrate,framerate:mm.maxFps},Um=[],dm=[mm.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],xm=mm.preferQualityLatency?um:Jm;for(const Am of dm)for(const mm of om)for(const dm of zm)for(const Dm of xm)Um.push({config:{...Hm,codec:mm,hardwareAcceleration:Am,bitrateMode:dm,latencyMode:Dm,avc:{format:"avc"}},containerCodec:"avc"});return Um.push({config:{...Hm,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Um}({...Um,bitrate:Math.round(Cm(this.config,Um,xm)*Hm/this.config.maxFps),maxFps:Hm,...this.encoderPreference});let Dm=null,Bm=0;for(let hm=this.firstViableCandidate;hm<Am.length&&null===Dm;hm++){const mm=await VideoEncoder.isConfigSupported(Am[hm].config).catch((mm=>(console.warn("VideoEncoder.isConfigSupported threw.",Am[hm].config,mm),null)));null!==mm&&void 0!==mm&&mm.supported&&(Dm=Am[hm],Bm=hm,this.firstViableCandidate=hm)}if(null===Dm)return void this.markUnavailable(`No supported encoder config at ${Um.width}x${Um.height}`);const Pm=new VideoEncoder({output:(mm,Hm)=>{this.onEncoderOutput(mm,Hm,Lm)},error:mm=>{this.failEncoder(Lm,mm.message)}}),Lm={encoder:Pm,candidates:Am,candidateIndex:Bm,candidate:Dm,size:Um,fps:Hm,maxMacroblocks:dm,sentMismatchedFrame:!1};this.active=Lm,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=zA(this.rebuildDueMs,mm)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Pm.configure(Dm.config)}catch(Fm){return void this.failEncoder(Lm,Fm instanceof Error?Fm.message:String(Fm))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return cm(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(mm,Hm){console.error("Session replay encoder failed.",mm.candidate.config,Hm),this.active===mm&&(this.active=null,"closed"!==mm.encoder.state&&mm.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(mm,Hm,Um){var dm;let xm=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Am=null===(dm=mm[Hm])||void 0===dm?void 0:dm.config.hardwareAcceleration;if(!("prefer-hardware"===Am&&Um||"no-preference"!==Am&&xm))return Hm+1;for(let Dm=Hm+1;Dm<mm.length;Dm++)if(mm[Dm].config.hardwareAcceleration!==Am)return Dm;return mm.length}(mm.candidates,mm.candidateIndex,mm.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${Hm}`))}stopVideo(mm){if(this.unavailable)return;const Hm=this.active;this.active=null,null!==Hm&&"closed"!==Hm.encoder.state&&Hm.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(mm)}markUnavailable(mm){console.warn(`Session replay video stopped: ${mm}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:mm})}))}maybePostStats(mm){var Hm,Um,dm,xm;const Am=mm-this.statsWindowStartMs;if(Am<5e3)return;const Dm=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Am,qualityLevel:this.quality.getLevelIndex(),codec:null!==(Hm=null===Dm||void 0===Dm?void 0:Dm.candidate.config.codec)&&void 0!==Hm?Hm:null,hardwareAcceleration:null!==(Um=null===Dm||void 0===Dm?void 0:Dm.candidate.config.hardwareAcceleration)&&void 0!==Um?Um:null,encodeWidth:null!==(dm=null===Dm||void 0===Dm?void 0:Dm.size.width)&&void 0!==dm?dm:0,encodeHeight:null!==(xm=null===Dm||void 0===Dm?void 0:Dm.size.height)&&void 0!==xm?xm:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=mm}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let uA=null,TA=null,eA=0;function SA(mm){let Hm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(mm,{transfer:Hm})}self.onmessage=mm=>{const Hm=mm.data;if("stillsInit"!==Hm.type)if(null===TA)switch(Hm.type){case"init":uA=new JA(Hm.videoConfig,Hm.partPlan,Hm.cssSize,SA,Hm.encoderPreference,Hm.journalRecordingId&&Km.supported?{recordingId:Hm.journalRecordingId,journal:new Km}:null);break;case"frame":if(null===uA){console.warn("Session replay video worker got a frame before its pipeline started"),Hm.image.close();break}!function(mm,Hm,Um,dm,xm){if(Hm instanceof VideoFrame)return void mm.handleFrame(Hm,dm,xm);let Am;try{Am=new VideoFrame(Hm,{timestamp:Um})}catch(Dm){return 0===eA++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",Dm),void(30===eA&&mm.stopVideo(`Bitmap frames keep failing: ${Dm instanceof Error?Dm.message:String(Dm)}`))}finally{Hm.close()}eA=0,mm.handleFrame(Am,dm,xm)}(uA,Hm.image,Hm.timestampUs,Hm.OF,Hm.captureFps);break;case"resize":uA.resize(Hm.cssSize);break;case"health":uA.updateHealth(Hm.gameFps,Hm.pingMs);break;case"hidden":uA.setHidden(Hm.hidden);break;case"flush":uA.flushSegment();break;case"cut":uA.cutAtNextFrame();break;case"gameJoined":uA.gameJoined()}else!function(mm,Hm){switch(Hm.type){case"frame":Hm.image instanceof ImageBitmap?mm.handleFrame(Hm.image,Hm.timestampUs,Hm.captureFps):Hm.image.close();break;case"hidden":mm.setHidden(Hm.hidden);break;case"flush":case"cut":case"gameJoined":mm.flush()}}(TA,Hm);else TA=new Rm(Hm.plan,SA)}})();', "Worker", void 0, Um.p + "sessionReplayVideo.worker.b9077b22.worker.js")
    }

    function hH(mm) {
      return Math.max(2, 2 * Math.floor(mm / 2))
    }

    function bH(mm) {
      return Math.ceil(mm.width / 16) * Math.ceil(mm.height / 16)
    }
    class aH {
      constructor(mm) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / mm
      }
      setMaxFps(mm) {
        const Hm = 1e3 / mm;
        this.nextDueMs += Hm - this.intervalMs, this.intervalMs = Hm
      }
      shouldKeep(mm) {
        return !(mm < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = mm - this.nextDueMs > this.intervalMs ? mm + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class kH {
      constructor(mm, Hm, Um) {
        this.budgetMsPerSecond = mm, this.minFps = Hm, this.smoothedCostMs = Um
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(mm) {
        const Hm = this.paused ? .5 : .05;
        this.smoothedCostMs += (mm - this.smoothedCostMs) * Hm
      }
      maxFps(mm) {
        return this.paused ? .1 : Math.min(mm, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class RH {
      static isSupported() {
        const mm = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== mm && "requestFrame" in mm.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(mm, Hm, Um) {
        this.onFrame = Hm, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = mm.captureStream(0);
        const dm = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in dm ? dm : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Um), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const mm of this.stream.getTracks()) mm.stop();
        this.video.srcObject = null
      }
    }
    class lH {
      constructor(mm, Hm, Um, dm, xm) {
        this.worker = mm, this.grab = dm, this.events = xm, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Um.msPerSecond, this.frameCostFloorMs = Um.frameCostFloorMs, this.budget = new kH(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = Hm, this.captureFps = this.budgetedFps(), this.frameLimiter = new aH(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(mm) {
        if (this.stop(), this.render = mm, "stream" === this.grab.path) {
          const Hm = new RH(mm.canvas, (mm => {
            this.onStreamFrame(mm)
          }), (mm => {
            this.stream === Hm && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${mm instanceof Error?mm.message:String(mm)}`))
          }));
          this.stream = Hm
        }
      }
      stop() {
        var mm;
        this.render = null, this.pendingGrab = null, null === (mm = this.stream) || void 0 === mm || mm.close(), this.stream = null
      }
      setMaxFps(mm) {
        this.wantedFps = mm, this.applyFps()
      }
      onAfterRender() {
        const mm = performance.timeOrigin + performance.now(),
          Hm = this.render;
        if (null === Hm) return;
        const Um = performance.now();
        if (null !== this.pendingGrab) {
          if (Um - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(mm)) return;
        const dm = {
          startMs: Um,
          timestampUs: Math.round(1e3 * mm),
          OF: {
            width: Hm.canvas.width,
            height: Hm.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, dm) : "bitmap" === this.grab.path ? this.grabBitmap(Hm.canvas, dm) : this.grabVideoFrame(Hm.canvas, dm)
      }
      requestStreamFrame(mm, Hm) {
        this.pendingGrab = Hm;
        try {
          mm.request()
        } catch (Um) {
          return this.pendingGrab = null, void this.grabFailed(Um)
        }
        Hm.syncMs = performance.now() - Hm.startMs
      }
      grabVideoFrame(mm, Hm) {
        let Um;
        try {
          Um = new VideoFrame(mm, {
            timestamp: Hm.timestampUs
          })
        } catch (dm) {
          return void this.grabFailed(dm)
        }
        this.deliver(Um, Hm), this.recordCost(Math.max(2 * (performance.now() - Hm.startMs), this.frameCostFloorMs))
      }
      grabBitmap(mm, Hm) {
        const Um = this.grab.cssSize(),
          dm = function(mm, Hm, Um) {
            const dm = Hm.width * Hm.height < mm.width * mm.height ? Hm : mm;
            let xm = hH(Math.max(dm.width, 64)),
              Am = hH(Math.max(dm.height, 64));
            if (bH({
                width: xm,
                height: Am
              }) > Um) {
              const mm = xm,
                Hm = Am;
              for (xm = hH(xm * Math.sqrt(16 * Um * 16 / (xm * Am))), Am = hH(xm * Hm / mm); bH({
                  width: xm,
                  height: Am
                }) > Um;) xm -= 2, Am = hH(xm * Hm / mm)
            }
            return {
              width: xm,
              height: Am
            }
          }(0 === Um.width ? Hm.OF : Um, Hm.OF, this.grab.maxMacroblocks);
        this.pendingGrab = Hm, createImageBitmap(mm, {
          resizeWidth: dm.width,
          resizeHeight: dm.height,
          resizeQuality: "low"
        }).then((mm => {
          this.pendingGrab === Hm ? (this.pendingGrab = null, this.deliverMeasured(mm, Hm)) : mm.close()
        }), (mm => {
          this.pendingGrab === Hm && (this.pendingGrab = null, this.grabFailed(mm))
        })), Hm.syncMs = performance.now() - Hm.startMs
      }
      onStreamFrame(mm) {
        const Hm = this.pendingGrab;
        if (null === Hm) return;
        this.pendingGrab = null;
        const Um = performance.now();
        let dm;
        try {
          dm = new VideoFrame(mm, {
            timestamp: Hm.timestampUs
          })
        } catch (xm) {
          return void this.grabFailed(xm)
        }
        Hm.syncMs += performance.now() - Um, this.deliverMeasured(dm, Hm)
      }
      deliverMeasured(mm, Hm) {
        const Um = performance.now();
        this.deliver(mm, Hm), this.recordCost(Math.max(Hm.syncMs + performance.now() - Um, this.frameCostFloorMs))
      }
      deliver(mm, Hm) {
        const Um = {
          type: "frame",
          image: mm,
          timestampUs: Hm.timestampUs,
          OF: Hm.OF,
          captureFps: Hm.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Um, [mm])
        } catch (dm) {
          return mm.close(), void this.grabFailed(dm)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(mm) {
        this.budget.record(mm), this.applyFps()
      }
      grabFailed(mm) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", mm);
        !(mm instanceof DOMException && "InvalidStateError" === mm.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${mm instanceof Error?mm.message:String(mm)}`))
      }
      applyFps() {
        const mm = this.budgetedFps();
        if (mm === this.captureFps) return;
        this.captureFps = mm, this.frameLimiter.setMaxFps(mm);
        const Hm = this.budgetMsPerSecond > 0 && this.budget.paused;
        Hm !== this.paused && (this.paused = Hm, this.events.pausedChanged(Hm, this.budget.averageCostMs), Hm && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var IH = Um(1603);
    class NH {
      constructor(mm) {
        this.events = mm, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var mm;
        const Hm = (0, IH.vb)().gameRender();
        if (null === Hm || Hm.canvas === this.canvas) return Hm;
        const Um = null !== this.canvas;
        return this.canvas = Hm.canvas, this.observe(Hm.canvas, null !== (mm = Hm.contextEvents) && void 0 !== mm ? mm : Hm.canvas), Um ? this.events.onCanvasSwapped(Hm) : this.events.onFirstCanvas(Hm), Hm
      }
      stop() {
        var mm, Hm;
        null === (mm = this.resizeObserver) || void 0 === mm || mm.disconnect(), null === (Hm = this.listeners) || void 0 === Hm || Hm.abort()
      }
      observe(mm, Hm) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Um
        } = this.listeners;
        Hm.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Um
        }), Hm.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Um
        });
        const dm = mm.getBoundingClientRect();
        this.size = {
          width: Math.round(dm.width),
          height: Math.round(dm.height)
        }, this.resizeObserver = new ResizeObserver((mm => {
          const Hm = mm[mm.length - 1].contentRect,
            Um = {
              width: Math.round(Hm.width),
              height: Math.round(Hm.height)
            };
          0 !== Um.width && 0 !== Um.height && (this.size = Um, this.events.onResized(Um))
        })), this.resizeObserver.observe(mm)
      }
    }
    const sH = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      pH = 12e4;
    class MH extends Error {
      constructor(mm, Hm) {
        super(Hm), this.reason = mm
      }
    }
    class KH {
      constructor(mm, Hm, Um, dm, xm) {
        this.access = mm, this.uploadToken = Hm, this.transport = Um, this.callbacks = dm, this.options = xm, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(mm) {
        return this.segments.has(mm)
      }
      open(mm, Hm) {
        this.segments.set(mm, {
          journalId: mm,
          sequence: Hm,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(mm, Hm) {
        const Um = this.segments.get(mm);
        if (void 0 !== Um) {
          Um.parts.push(Hm), Um.bytes += Hm.bytes.byteLength, !Um.cut && null === Um.totalParts && Um.bytes > this.options.maxHeldBytes / 2 && (Um.cut = !0, this.callbacks.cut());
          for (const mm of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(mm, "byteCap"), this.downUntilMs = this.options.nowMs() + pH
          }
          this.pump()
        }
      }
      close(mm, Hm) {
        const Um = this.segments.get(mm);
        void 0 !== Um && (Um.totalParts = Hm, this.pump())
      }
      forget(mm) {
        this.segments.delete(mm)
      }
      releaseAll() {
        for (const mm of this.segments.values()) mm.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: mm.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let mm = 0;
        for (const Hm of this.segments.values()) mm += Hm.bytes;
        return mm
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let Hm = this.nextWork(); null !== Hm; Hm = this.nextWork()) try {
            await this.advance(Hm)
          } catch (mm) {
            const Um = mm instanceof MH ? mm.reason : "unreachable",
              dm = "unreachable" === Um || "refused" === Um;
            console.warn(`Session replay part joiner failed on video segment ${Hm.sequence}; uploading ${dm?"every held segment":"it"} straight to storage.`, mm), "unreachable" === Um && (this.downUntilMs = this.options.nowMs() + pH);
            for (const xm of dm ? [...this.segments.values()] : [Hm]) this.handBack(xm, Um)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const mm of this.segments.values())
          if (mm.sentParts < mm.parts.length || mm.totalParts === mm.parts.length) return mm;
        return null
      }
      async advance(mm) {
        if (mm.sentParts < mm.parts.length) return this.expectHeld(await this.sendPart(mm, mm.parts[mm.sentParts])), void mm.sentParts++;
        for (let Hm = 0; this.owns(mm.journalId); Hm++) {
          const Um = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: mm.sequence,
            parts: mm.parts.length
          })));
          if (!this.owns(mm.journalId)) return;
          if ("stored" === Um.outcome && Um.stored.parts === mm.parts.length) return this.segments.delete(mm.journalId), void this.callbacks.stored(mm.journalId, mm.sequence, Um.stored);
          if ("missing" !== Um.outcome || Hm >= 2) throw this.failure(Um);
          for (const Hm of Um.parts) {
            if (!this.owns(mm.journalId)) return;
            const Um = mm.parts[Hm];
            if (void 0 === Um) throw new MH("missing", `the joiner asked for part ${Hm} of ${mm.parts.length}`);
            this.expectHeld(await this.sendPart(mm, Um))
          }
        }
      }
      sendPart(mm, Hm) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: mm.sequence,
          index: Hm.index,
          meta: {
            ...Hm.meta,
            startMs: Math.round(Hm.meta.startMs),
            endMs: Math.round(Hm.meta.endMs)
          },
          completeUntilUs: Hm.completeUntilUs
        }, Hm.bytes)))
      }
      expectHeld(mm) {
        if ("buffered" !== mm.outcome) throw this.failure(mm)
      }
      failure(mm) {
        if ("refused" === mm.outcome) return this.refused = !0, new MH("refused", `refused: ${mm.reason}`);
        const Hm = "stored" === mm.outcome ? "shortStored" : "missing" === mm.outcome ? "missing" : "closed";
        return new MH(Hm, `answered ${mm.outcome}`)
      }
      async request(mm) {
        for (let Um = 1;; Um++) {
          try {
            return await mm()
          } catch (Hm) {
            if (Um >= 3) throw Hm
          }
          await this.options.wait(1e3 * 2 ** (Um - 1))
        }
      }
      handBack(mm, Hm) {
        this.segments.delete(mm.journalId) && (this.stats.handBacks[Hm]++, this.callbacks.handBack(mm.journalId, mm.sequence, mm.parts, mm.totalParts))
      }
    }
    const QH = nm.c;
    class qH {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = mm, this.uploadToken = Hm, this.nextTelemetrySequence = Um, this.queuedDomAfter = dm, this.nowMs = xm, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(mm, Hm, Um, dm, xm) {
        const Am = this.segment(mm, Hm, Um, dm);
        if (void 0 === xm) return void this.request(Am, 0);
        const Dm = xm.then((() => {
          this.stopped || this.segments.get(vH(mm, Hm)) !== Am || Am.requested || this.request(Am, 0), this.videoDue === Dm && (this.videoDue = null)
        }));
        this.videoDue = Dm
      }
      async takeDom(mm) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, mm);
        const Hm = this.dom;
        if ((null === Hm || void 0 === Hm ? void 0 : Hm.sequence) !== mm) return;
        this.dom = null;
        const Um = await Hm.upload;
        return void 0 !== Um && cH(Um, this.nowMs()) ? Um.upload : void 0
      }
      async get(mm, Hm, Um, dm, xm) {
        const Am = this.segment(mm, Hm, Um, xm),
          Dm = Am.requests.find((mm => dm >= mm.first && dm < mm.end));
        if (void 0 === this.valid(Am, dm) && void 0 !== Dm) {
          const mm = await Dm.answer.catch((() => null));
          if (null !== mm && "rejected" in mm) return mm
        }
        let Bm = this.valid(Am, dm);
        if (void 0 === Bm) {
          const mm = await this.request(Am, dm).answer;
          if ("rejected" in mm) return mm;
          Bm = mm[0]
        }
        return Bm
      }
      takeTelemetry(mm) {
        const Hm = this.telemetry;
        if ((null === Hm || void 0 === Hm ? void 0 : Hm.sequence) === mm) return this.telemetry = null, cH(Hm.held, this.nowMs()) ? Hm.held.target : void 0
      }
      peek(mm, Hm, Um) {
        const dm = this.segments.get(vH(mm, Hm));
        return void 0 === dm ? void 0 : this.valid(dm, Um)
      }
      expire(mm, Hm, Um) {
        const dm = this.segments.get(vH(mm, Hm)),
          xm = null === dm || void 0 === dm ? void 0 : dm.held.get(Um);
        if (void 0 !== dm && void 0 !== xm)
          for (const [Am, Dm] of dm.held) Dm.expiresAtMs <= xm.expiresAtMs && dm.held.delete(Am)
      }
      stop() {
        this.stopped = !0
      }
      forget(mm, Hm) {
        this.segments.delete(vH(mm, Hm))
      }
      segment(mm, Hm, Um, dm) {
        const xm = vH(mm, Hm);
        let Am = this.segments.get(xm);
        return void 0 === Am && (Am = {
          kind: mm,
          sequence: Hm,
          contentType: Um,
          slots: dm,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(xm, Am)), Am
      }
      valid(mm, Hm) {
        const Um = mm.held.get(Hm);
        return void 0 !== Um && cH(Um, this.nowMs()) ? Um.target : void 0
      }
      telemetryToAskFor() {
        const mm = this.nextTelemetrySequence(),
          Hm = this.telemetry;
        return this.telemetryAsked === mm || null !== Hm && Hm.sequence === mm && cH(Hm.held, this.nowMs()) ? null : mm
      }
      domToAskFor() {
        var mm;
        const Hm = this.queuedDomAfter(this.domTaken);
        return null === Hm || Hm.sequence === (null === (mm = this.dom) || void 0 === mm ? void 0 : mm.sequence) ? null : Hm
      }
      request(mm, Hm) {
        const Um = Hm < mm.slots.count ? mm.slots.count : Hm + 1,
          dm = this.nowMs();
        mm.requested = !0;
        const xm = "video" === mm.kind ? this.telemetryToAskFor() : null;
        null !== xm && (this.telemetryAsked = xm);
        const Am = "video" === mm.kind ? this.domToAskFor() : null,
          Dm = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: mm.kind,
            sequence: mm.sequence,
            contentType: mm.contentType,
            parts: {
              first: Hm,
              count: Um - Hm,
              maxBytes: mm.slots.maxBytes
            },
            ...null === xm ? {} : {
              nextTelemetry: {
                sequence: xm,
                maxBytes: QH
              }
            },
            ...null === Am ? {} : {
              dom: Am
            }
          });
        if (null !== Am) {
          const mm = Dm.then((mm => {
            if ("rejected" in mm || void 0 === mm.domUpload) return;
            const {
              expiresInSecs: Hm,
              ...Um
            } = mm.domUpload;
            return {
              upload: Um,
              expiresAtMs: dm + 1e3 * Hm
            }
          }), (() => {
            var mm;
            (null === (mm = this.dom) || void 0 === mm ? void 0 : mm.sequence) === Am.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Am.sequence,
            upload: mm
          }
        }
        const Bm = Dm.then((Um => {
            var Am, Dm;
            if ("rejected" in Um) return Um;
            const Bm = dm + 1e3 * Um.expiresInSecs;
            Um.targets.forEach(((Um, dm) => {
              mm.held.set(Hm + dm, {
                target: Um,
                expiresAtMs: Bm
              })
            }));
            return null !== xm && xm >= this.nextTelemetrySequence() && (null !== (Am = null === (Dm = this.telemetry) || void 0 === Dm ? void 0 : Dm.sequence) && void 0 !== Am ? Am : -1) <= xm && void 0 !== Um.telemetryTarget && (this.telemetry = {
              sequence: xm,
              held: {
                target: Um.telemetryTarget,
                expiresAtMs: Bm
              }
            }), Um.targets
          })),
          Pm = {
            first: Hm,
            end: Um,
            answer: Bm
          };
        mm.requests.push(Pm);
        const Lm = () => {
          mm.requests.splice(mm.requests.indexOf(Pm), 1), null !== xm && this.telemetryAsked === xm && (this.telemetryAsked = null)
        };
        return Bm.then(Lm, Lm), Pm
      }
    }

    function cH(mm, Hm) {
      return mm.expiresAtMs - 6e4 > Hm
    }

    function vH(mm, Hm) {
      return `${mm}:${Hm}`
    }
    const XH = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function tH(mm) {
      return new Promise((Hm => {
        const Um = () => {
            clearTimeout(dm), window.removeEventListener("online", Um), Hm()
          },
          dm = setTimeout(Um, mm);
        window.addEventListener("online", Um)
      }))
    }
    const jH = ["video", "dom"],
      ZH = "video",
      CH = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      nH = "an earlier part of its segment was dropped",
      oH = new Set([403, 408, 409, 429]),
      zH = new Set(["RequestTimeout", "IncompleteBody"]);
    class JH {
      constructor(mm, Hm, Um, dm) {
        this.transport = mm, this.uploadToken = Hm, this.options = Um, this.callbacks = dm, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new qH(mm, Hm, (() => {
          var mm;
          return null !== (mm = this.nextSequence.get("telemetry")) && void 0 !== mm ? mm : 0
        }), (mm => {
          const Hm = this.queue.find((Hm => "dom" === Hm.kind && Hm.sequence > mm));
          return void 0 === Hm ? null : {
            sequence: Hm.sequence,
            byteLength: Hm.bytes.byteLength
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
        return this.queue.map((mm => {
          let {
            kind: Hm,
            sequence: Um,
            meta: dm
          } = mm;
          return {
            kind: Hm,
            sequence: Um,
            meta: dm
          }
        }))
      }
      openSegment(mm, Hm, Um, dm) {
        const xm = this.takeSequence(mm);
        return this.prefetchTargets(mm, xm, Hm, Um, dm), xm
      }
      prefetchTargets(mm, Hm, Um, dm, xm) {
        this.stopped || this.targets.prefetch(mm, Hm, Um, dm, xm)
      }
      peekTarget(mm, Hm, Um) {
        return this.targets.peek(mm, Hm, Um)
      }
      closeSegment(mm, Hm) {
        this.targets.forget(mm, Hm), mm === ZH && this.brokenSegments.delete(Hm)
      }
      enqueue(mm) {
        var Hm, Um, dm;
        const xm = null !== (Hm = null !== (Um = null === (dm = mm.part) || void 0 === dm ? void 0 : dm.sequence) && void 0 !== Um ? Um : mm.sequence) && void 0 !== Hm ? Hm : null;
        if (this.stopped) return this.callbacks.onDropped(mm, "uploader stopped", xm), null;
        if (null !== xm && mm.kind === ZH && this.brokenSegments.has(xm)) return this.callbacks.onDropped(mm, nH, xm), null;
        "still" === mm.kind && this.removeQueued(mm.kind);
        const Am = {
            ...mm,
            sequence: null !== xm && void 0 !== xm ? xm : this.takeSequence(mm.kind)
          },
          Dm = this.queue.findIndex(((Hm, Um) => (Um > 0 || !this.uploadInFlight) && CH[Hm.kind] > CH[mm.kind]));
        return this.queue.splice(-1 === Dm ? this.queue.length : Dm, 0, Am), this.queuedBytes += mm.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Am) ? Am.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const mm of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= mm.bytes.byteLength, this.callbacks.onDropped(mm, "uploader stopped", mm.sequence)
      }
      takeSequence(mm) {
        var Hm;
        const Um = null !== (Hm = this.nextSequence.get(mm)) && void 0 !== Hm ? Hm : 0;
        return this.nextSequence.set(mm, Um + 1), Um
      }
      removeQueued(mm) {
        for (let Hm = this.queue.length - 1; Hm >= (this.uploadInFlight ? 1 : 0); Hm--)
          if (this.queue[Hm].kind === mm) {
            const [mm] = this.queue.splice(Hm, 1);
            this.queuedBytes -= mm.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const mm of jH)
          for (const Hm of [!1, !0])
            for (let Um = this.uploadInFlight ? 1 : 0; Um < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const dm = this.queue[Um];
              if (dm.kind !== mm || !0 === dm.dropLast && !Hm) {
                Um++;
                continue
              }
              const [xm] = this.queue.splice(Um, 1);
              this.queuedBytes -= xm.bytes.byteLength, this.callbacks.onDropped(xm, "backlog over cap", xm.sequence), this.segmentBroken(xm)
            }
      }
      segmentBroken(mm) {
        if (void 0 !== mm.part && mm.kind === ZH) {
          this.brokenSegments.add(mm.sequence);
          for (let Hm = this.queue.length - 1; Hm >= (this.uploadInFlight ? 1 : 0); Hm--) {
            const Um = this.queue[Hm];
            Um.kind === ZH && void 0 !== Um.part && Um.sequence === mm.sequence && (this.queue.splice(Hm, 1), this.queuedBytes -= Um.bytes.byteLength, this.callbacks.onDropped(Um, nH, Um.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const mm = this.queue[0];
            this.uploadInFlight = !0;
            const Hm = await this.upload(mm);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= mm.bytes.byteLength, "uploaded" !== Hm.type ? (this.callbacks.onDropped(mm, Hm.reason, mm.sequence), this.segmentBroken(mm), "refused" !== Hm.type || this.stopped || "telemetry" !== mm.kind || (console.warn(`Session replay uploads refused (${Hm.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(Hm.reason))) : this.callbacks.onUploaded(mm, mm.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(mm) {
        let Hm = null,
          Um = 0;
        for (let xm = 1;; xm++) {
          try {
            if (null === Hm) {
              const Um = await this.requestTarget(mm);
              if ("rejected" in Um) {
                if (!Um.retryable) return {
                  type: "refused",
                  reason: Um.reason
                };
                throw new Error(`rejected for now: ${Um.reason}`)
              }
              Hm = Um
            }
            try {
              "put" === Hm.type ? await this.transport.put(Hm.url, mm.bytes, mm.contentType, Hm.ifNoneMatch) : await this.transport.post(Hm.target, mm.bytes, mm.contentType)
            } catch (dm) {
              if (dm instanceof mH.b && null !== dm.status && dm.status < 500 && !oH.has(dm.status) && (null === dm.storageCode || !zH.has(dm.storageCode))) return console.warn(`Session replay ${mm.kind} segment ${mm.sequence} refused by storage:`, dm), {
                type: "dropped",
                reason: dm.message
              };
              throw dm
            }
            return {
              type: "uploaded"
            }
          } catch (dm) {
            const xm = dm instanceof Error ? dm.message : String(dm),
              Am = void 0 === mm.part ? "" : ` part ${mm.part.index}`;
            if (console.warn(`Session replay ${mm.kind} segment ${mm.sequence}${Am} upload failed:`, dm), dm instanceof mH.b && (403 === dm.status && (Hm = null, void 0 !== mm.part && this.targets.expire(mm.kind, mm.sequence, mm.part.index)), ++Um >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: xm
            }
          }
          const Am = Math.min(3e4, this.options.baseBackoffMs * 2 ** (xm - 1));
          if (await this.options.wait(Am * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(mm) {
        const {
          part: Hm
        } = mm;
        if (void 0 !== Hm) {
          const Um = await this.targets.get(mm.kind, mm.sequence, mm.contentType, Hm.index, Hm.slots);
          return "rejected" in Um ? Um : {
            type: "post",
            target: Um
          }
        }
        const Um = "dom" === mm.kind ? await this.targets.takeDom(mm.sequence) : void 0;
        if (void 0 !== Um) return {
          type: "put",
          url: Um.uploadUrl,
          ifNoneMatch: Um.ifNoneMatch
        };
        const dm = "telemetry" === mm.kind && mm.bytes.byteLength <= QH ? this.targets.takeTelemetry(mm.sequence) : void 0;
        if (void 0 !== dm) return {
          type: "post",
          target: dm
        };
        const xm = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: mm.kind,
          sequence: mm.sequence,
          contentType: mm.contentType,
          byteLength: mm.bytes.byteLength
        });
        return "rejected" in xm ? xm : {
          type: "put",
          url: xm.uploadUrl,
          ifNoneMatch: xm.ifNoneMatch
        }
      }
    }

    function uH(mm) {
      return 8 + mm
    }
    class TH {
      constructor(mm, Hm, Um, dm, xm) {
        let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = mm, this.slots = Hm, this.manifest = Um, this.journal = dm, this.cut = xm, this.joiner = Am, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(mm, Hm) {
        switch (mm.type) {
          case "videoSegmentOpened": {
            var Um, dm;
            if (null !== (Um = this.joiner) && void 0 !== Um && Um.accepting) {
              var xm;
              const Hm = this.uploader.takeSequence("video");
              this.joiner.open(mm.journalId, Hm), this.openJournalId = mm.journalId, null === (xm = this.journal) || void 0 === xm || xm.videoQueued(mm.journalId, Hm);
              break
            }
            const Am = this.uploader.openSegment("video", "video/mp4", this.slots, Hm);
            this.segments.set(mm.journalId, {
              sequence: Am,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = mm.journalId, null === (dm = this.journal) || void 0 === dm || dm.videoQueued(mm.journalId, Am);
            break
          }
          case "videoPart": {
            var Am;
            if (null !== (Am = this.joiner) && void 0 !== Am && Am.owns(mm.journalId)) {
              const {
                index: Hm,
                bytes: Um,
                meta: dm,
                completeUntilUs: xm,
                completeUntilIndex: Am
              } = mm;
              this.joiner.addPart(mm.journalId, {
                index: Hm,
                bytes: Um,
                meta: dm,
                completeUntilUs: xm,
                completeUntilIndex: Am
              });
              break
            }
            const Hm = this.segments.get(mm.journalId);
            void 0 !== Hm && this.enqueuePart(mm.journalId, Hm.sequence, mm);
            break
          }
          case "videoSegmentClosed": {
            var Dm;
            if (null !== (Dm = this.joiner) && void 0 !== Dm && Dm.owns(mm.journalId)) {
              var Bm;
              if (this.openJournalId === mm.journalId && (this.openJournalId = null), mm.parts > 0) this.joiner.close(mm.journalId, mm.parts);
              else this.joiner.forget(mm.journalId), null === (Bm = this.journal) || void 0 === Bm || Bm.videoSettled(mm.journalId);
              break
            }
            const Hm = this.segments.get(mm.journalId);
            if (void 0 === Hm) break;
            Hm.totalParts = mm.parts, this.openJournalId === mm.journalId && (this.openJournalId = null), this.maybeDone(mm.journalId, Hm);
            break
          }
        }
      }
      joinedStored(mm, Hm, Um) {
        this.manifest.setVideoSegment(Hm, Um.meta, null), this.storedWhole.set(Hm, mm)
      }
      joinedHandedBack(mm, Hm, Um, dm) {
        const xm = {
          sequence: Hm,
          settledParts: 0,
          totalParts: dm,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(mm, xm), this.uploader.prefetchTargets("video", Hm, "video/mp4", this.slots);
        for (const Am of Um) this.enqueuePart(mm, Hm, Am)
      }
      enqueuePart(mm, Hm, Um) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Um.bytes,
          meta: {
            type: "video",
            meta: Um.meta,
            journalId: mm,
            index: Um.index,
            completeUntilUs: Um.completeUntilUs,
            completeUntilIndex: Um.completeUntilIndex
          },
          part: {
            sequence: Hm,
            index: Um.index,
            slots: this.slots
          }
        })
      }
      landed(mm, Hm) {
        if (null !== mm.completeUntilUs && mm.meta.endMs > mm.meta.startMs) {
          var Um, dm;
          const xm = this.segments.get(mm.journalId);
          void 0 !== xm && (xm.landedParts = mm.index + 1), this.manifest.setVideoSegment(Hm, mm.meta, mm.index + 1), null === (Um = this.journal) || void 0 === Um || Um.videoPartLanded(mm.journalId, {
            partsLanded: mm.index + 1,
            completeUntilUs: mm.completeUntilUs,
            meta: mm.meta
          }, null !== (dm = mm.completeUntilIndex) && void 0 !== dm ? dm : 0)
        }
        this.settled(mm)
      }
      dropped(mm) {
        this.settled(mm), mm.journalId === this.openJournalId && mm.journalId !== this.cutJournalId && (this.cutJournalId = mm.journalId, this.cut())
      }
      listed(mm, Hm) {
        if (null !== Hm)
          for (const [dm, xm] of this.segments) xm.sequence === mm && (xm.listedParts = Math.max(xm.listedParts, Hm), this.maybeDone(dm, xm));
        else {
          const Hm = this.storedWhole.get(mm);
          var Um;
          void 0 !== Hm && (this.storedWhole.delete(mm), null === (Um = this.journal) || void 0 === Um || Um.videoSettled(Hm))
        }
      }
      settled(mm) {
        const Hm = this.segments.get(mm.journalId);
        void 0 !== Hm && (Hm.settledParts++, this.maybeDone(mm.journalId, Hm))
      }
      maybeDone(mm, Hm) {
        if (null === Hm.totalParts || Hm.settledParts < Hm.totalParts) return;
        const Um = Hm.listedParts >= Hm.landedParts;
        var dm, xm;
        Hm.uploaded || (Hm.uploaded = !0, this.uploader.closeSegment("video", Hm.sequence), Um || null === (dm = this.journal) || void 0 === dm || dm.videoUploaded(mm));
        Um && (this.segments.delete(mm), null === (xm = this.journal) || void 0 === xm || xm.videoSettled(mm))
      }
    }
    var eH = Um(7944),
      SH = Um(7935),
      rH = Um(7918);
    const gH = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (yH = 64, EH = Xm.n, 9 + yH * uH(EH))
    };
    var yH, EH;
    const VH = {
        msPerSecond: Am.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Am.desktop.captureFrameCostFloorMs
      },
      WH = {
        count: 1,
        maxBytes: gH.maxBytes
      };
    class OH {
      constructor(mm, Hm) {
        this.deps = mm, this.videoStatus = Hm, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new NH({
          onFirstCanvas: mm => {
            void 0 === mm.noVideo ? this.attachToCanvas(mm) : (0, SH.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = mm.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: mm => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== mm.noVideo ? this.videoUnavailable(mm.noVideo) : null !== this.capture && (this.capture.start(mm), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: mm => {
            this.postToWorker({
              type: "resize",
              cssSize: mm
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
      attachToCanvas(mm) {
        const Hm = this.deps.videoConfig;
        let Um = null,
          dm = "video";
        if ("recorded_stills" === this.videoStatus ? (Um = () => {
            this.startStills(mm)
          }, dm = "stills") : "no_game" === this.videoStatus && null !== Hm && (Um = () => {
            this.startVideo(mm, Hm), this.setVideoStatus("not_filmed", null)
          }), null !== Um) try {
          Um()
        } catch (xm) {
          console.warn(`Session replay couldn't start its ${dm}; recording DOM and events without it.`, xm), this.videoUnavailable(`${dm} couldn't start: ${xm instanceof Error?xm.message:String(xm)}`)
        }
      }
      startVideo(mm, Hm) {
        var Um, dm, xm;
        const Am = new FH,
          Dm = (0, Xm.t)(Hm),
          Bm = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Pm = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Lm), Bm),
          Lm = new TH(this.deps.uploader, Dm, this.deps.manifest, this.deps.journal, Bm, Pm);
        this.beginCapture(Am, Lm), this.joiner = Pm, this.deps.debug.joiner = null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.stats) && void 0 !== Um ? Um : null;
        const Fm = (0, gm.getOperatingSystem)(),
          hm = (0, rm.c)();
        this.postToWorker({
          type: "init",
          videoConfig: Hm,
          partPlan: {
            ...Dm,
            partDurationMs: Hm.partDurationMs,
            keyframeIntervalMs: Hm.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: Hm.softwareEncoderPlatforms.includes(Fm),
            preferQualityLatency: "ios" === Fm
          },
          journalRecordingId: null !== (dm = null === (xm = this.deps.journal) || void 0 === xm ? void 0 : xm.recordingId) && void 0 !== dm ? dm : null
        });
        const bm = function(mm, Hm, Um, dm) {
          const xm = dm && mm.streamGrabEngines.includes(Um) ? "stream" : mm.videoFrameGrabPlatforms.includes(Hm) ? "videoFrame" : "bitmap";
          return {
            path: xm,
            frameCostFloorMs: Math.max(mm.captureFrameCostFloorMs, "stream" === xm ? 2.5 : 0, "ios" === Hm ? 3.5 : 0)
          }
        }(Hm, Fm, hm, RH.isSupported() && !mm.renderer.endsWith("webgpu"));
        this.capture = new lH(Am, Hm.maxFps, {
          msPerSecond: Hm.captureBudgetMsPerSecond,
          frameCostFloorMs: bm.frameCostFloorMs
        }, {
          path: bm.path,
          maxMacroblocks: Hm.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: mm => {
            this.endVideo(), this.videoStopped("stopped_error", mm)
          },
          pausedChanged: rH.g
        }), this.capture.start(mm)
      }
      startStills(mm) {
        const Hm = new FH,
          Um = new TH(this.deps.uploader, WH, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(Hm, Um), this.postToWorker({
          type: "stillsInit",
          plan: gH
        }), this.capture = new lH(Hm, 2, VH, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: mm => {
            this.endVideo(), this.videoStopped("stopped_error", mm)
          },
          pausedChanged: rH.g
        }), this.capture.start(mm)
      }
      beginCapture(mm, Hm) {
        mm.onmessage = mm => {
          this.onWorkerMessage(mm.data, Hm)
        }, mm.onerror = Hm => {
          console.error("Session replay video worker error.", Hm.message), this.worker === mm && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Hm.message||"it didn't load"}`))
        }, this.worker = mm, this.uploads = Hm, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(mm, Hm, Um) {
        return new KH(mm, this.deps.recording.uploadToken, new UH(mm.url), {
          stored: (mm, Um, dm) => {
            Hm().joinedStored(mm, Um, dm), this.deps.pageExit.segmentLanded()
          },
          handBack: (mm, Um, dm, xm) => {
            Hm().joinedHandedBack(mm, Um, dm, xm)
          },
          cut: Um
        }, {
          wait: tH,
          nowMs: Date.now,
          maxHeldBytes: sH[this.deps.platformType]
        })
      }
      onWorkerMessage(mm, Hm) {
        var Um, dm, xm, Am;
        switch (mm.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), Hm.onWorkerMessage(mm, "videoSegmentOpened" === mm.type ? null === (Um = this.deps.dom()) || void 0 === Um ? void 0 : Um.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(mm, document.hidden);
            break;
          case "stats":
            xm = this.deps.debug, Am = mm.stats, xm.workerStats.push(Am), xm.workerStats.length > 120 && xm.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(mm.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = mm.level, null === (dm = this.capture) || void 0 === dm || dm.setMaxFps(mm.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, jm.c)(),
              level: mm.level,
              maxFps: mm.maxFps,
              reason: mm.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${mm.level} (${mm.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(mm.reason)
        }
      }
      videoUnavailable(mm) {
        var Hm, Um;
        null === (Hm = this.capture) || void 0 === Hm || Hm.stop(), this.capture = null, null === (Um = this.worker) || void 0 === Um || Um.terminate(), this.worker = null, this.videoStopped("stopped_error", mm)
      }
      videoStopped(mm, Hm) {
        (0, SH.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Hm, "stopped_error" === mm && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(mm, Hm))
      }
      setVideoStatus(mm, Hm) {
        this.videoStatus = mm, (0, SH.q)(mm) || (0, eH.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, rH.k)(mm, Hm)
      }
      maybeLogStats(mm) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const Hm = Math.round(1e3 * mm.encodedFrames / mm.windowMs);
        console.warn(`Session replay stats: ${Hm} fps encoded, ${mm.encodeWidth}x${mm.encodeHeight} ${mm.hardwareAcceleration}`)
      }
      onCellular() {
        (0, SH.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var mm;
        null === (mm = this.capture) || void 0 === mm || mm.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const Hm = this.worker;
        this.worker = null, setTimeout((() => {
          null === Hm || void 0 === Hm || Hm.terminate()
        }), 15e3)
      }
      postToWorker(mm) {
        var Hm;
        null === (Hm = this.worker) || void 0 === Hm || Hm.postMessage(mm)
      }
    }
    const fH = 3 * nm.c / 4,
      GH = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var wH = Um(43614);
    const YH = {
        count: 1,
        maxBytes: Xm.n
      },
      iH = "image/jpeg";
    class mU {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nm.g;
        this.uploader = mm, this.manifest = Hm, this.relay = Um, this.keepalive = dm, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(mm, Hm) {
        let {
          bytes: Um,
          small: dm,
          atMs: xm
        } = mm;
        const Am = Um.byteLength <= YH.maxBytes ? Um : dm;
        null !== Am && (this.latest = {
          bytes: Am,
          small: dm,
          atMs: xm
        }, Hm && this.upload())
      }
      upload() {
        var mm, Hm;
        const Um = this.latest;
        if (this.stopped || null === Um || Um.atMs <= (null !== (mm = null === (Hm = this.queued) || void 0 === Hm ? void 0 : Hm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
        const dm = this.takeSequence();
        this.queued = {
          atMs: Um.atMs,
          sequence: dm
        }, this.uploader.enqueue({
          kind: "still",
          contentType: iH,
          bytes: Um.bytes,
          meta: {
            type: "still",
            atMs: Um.atMs,
            sequence: dm
          },
          part: {
            sequence: dm,
            index: 0,
            slots: YH
          }
        })
      }
      landed(mm) {
        this.manifest.setStill(mm.atMs, mm.sequence), this.uploader.closeSegment("still", mm.sequence)
      }
      dropped(mm) {
        this.uploader.closeSegment("still", mm.sequence)
      }
      beacon() {
        var mm, Hm, Um, dm;
        const xm = this.latest;
        if (this.stopped || null === xm || xm.atMs <= (null !== (mm = null === (Hm = this.manifest.contents.still) || void 0 === Hm ? void 0 : Hm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
        const Am = (null === (Um = this.queued) || void 0 === Um ? void 0 : Um.atMs) === xm.atMs ? this.queued : null;
        if (null !== Am && this.keepalive.isInFlight(iH)) return void this.manifest.setStill(xm.atMs, Am.sequence);
        const Dm = null !== (dm = null === Am || void 0 === Am ? void 0 : Am.sequence) && void 0 !== dm ? dm : this.nextSequence,
          Bm = this.uploader.peekTarget("still", Dm, 0);
        if (void 0 !== Bm)
          for (const Pm of [xm.bytes, xm.small])
            if (null !== Pm && this.sendBeacon(Bm, Pm)) return null === Am && this.takeSequence(), void this.manifest.setStill(xm.atMs, Dm)
      }
      sendBeacon(mm, Hm) {
        var Um, dm;
        const xm = null !== (Um = null === (dm = this.relay) || void 0 === dm ? void 0 : dm.beacon({
          method: "POST",
          url: mm.url,
          fields: mm.fields
        }, Hm, iH, this.keepalive)) && void 0 !== Um ? Um : null;
        if (null !== xm) return xm;
        const {
          form: Am,
          byteLength: Dm
        } = (0, wH.j)(mm, Hm, iH);
        return this.keepalive.sendUploadBeacon(mm.url, Am, Dm)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const mm = this.nextSequence++;
        return this.prefetchNext(), mm
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, iH, YH)
      }
    }
    var HU = Um(7931),
      UU = Um(43617),
      dU = Um(43619),
      xU = Um(43636),
      AU = Um(10351),
      DU = Um(10353);

    function BU(mm) {
      return 50 * Math.floor(mm / 50)
    }
    class PU {
      constructor() {
        this.writer = new AU.d((0, jm.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(mm, Hm, Um) {
        null !== mm && (this.setActionBits(mm.getActionBits(), (0, jm.c)()), this.setPointerLocked(mm.isPointerLocked(), (0, jm.c)()), this.unsubscribers.push(mm.onKey(((mm, Hm, dm, xm, Am, Dm) => {
          const Bm = (0, DU.d)(mm);
          Am || !Um ? this.writer.writeKey(BU(Dm), Bm, Hm, dm, xm) : 0 !== Bm && null === (0, DU.e)(mm) && this.writer.writeKey(BU(Dm), 0, Hm, dm, xm)
        })), mm.onActions(((mm, Hm) => {
          this.setActionBits(mm, Hm)
        })), mm.onPointerLock(((mm, Hm) => {
          this.setPointerLocked(mm, Hm)
        })))), this.unsubscribers.push((0, IH.jb)((() => {
          const mm = (0, IH.h)();
          this.writer.writeFrame((0, jm.c)() - mm, mm), this.framesSinceFpsSample++, Hm()
        })))
      }
      writeState(mm, Hm) {
        this.writer.writeState((0, jm.c)(), {
          backingWidth: mm.canvas.width,
          backingHeight: mm.canvas.height,
          cssWidth: mm.cssWidth,
          cssHeight: mm.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: mm.renderer,
          pingMs: mm.pingMs,
          hidden: Hm,
          qualityLevel: mm.qualityLevel
        })
      }
      writeEvent(mm) {
        this.writer.writeEvent((0, jm.c)(), mm)
      }
      sampleFps() {
        const mm = performance.now(),
          Hm = mm - this.lastFpsSampleMs,
          Um = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = mm, this.framesSinceFpsSample = 0, 0 === Um || Hm <= 0 ? null : 1e3 * Um / Hm
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const mm = this.writer.chunkStartMs,
          Hm = (0, jm.c)(),
          Um = this.writer.takeChunk(Hm);
        return 0 !== this.actionBits && this.writer.writeActions(Hm, this.actionBits), this.pointerLocked && this.writer.writeEvent(Hm, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Um,
          startMs: mm,
          endMs: Hm
        }
      }
      stop() {
        for (const mm of this.unsubscribers) mm();
        this.unsubscribers = []
      }
      setPointerLocked(mm, Hm) {
        mm !== this.pointerLocked && (this.pointerLocked = mm, this.writer.writeEvent(Hm, mm ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(mm, Hm) {
        mm !== this.actionBits && (this.actionBits = mm, this.writer.writeActions(BU(Hm), mm))
      }
    }
    var LU = Um(43638);
    class FU {
      constructor(mm, Hm) {
        var Um;
        this.recording = mm, this.telemetry = new PU, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const dm = Hm.dryRun ? null : null !== (Um = mm.partJoiner) && void 0 !== Um ? Um : null,
          xm = null === dm ? null : (0, im.i)(dH(dm)),
          Dm = Hm.dryRun ? new wH.e : new wH.g((0, Cm.e)().segmentUploadUrl, {
            relay: xm
          }),
          Bm = Hm.dryRun ? function(mm) {
            var Hm, Um, dm, xm;
            const Dm = Am[mm],
              Bm = Om("replayLowMemoryFps");
            return {
              ...Dm,
              maxFps: null !== (Hm = Om("replayMaxFps")) && void 0 !== Hm ? Hm : Dm.maxFps,
              maxMacroblocks: null !== (Um = Om("replayMaxMacroblocks")) && void 0 !== Um ? Um : Dm.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (dm = Om("replayCaptureBudgetMs")) && void 0 !== dm ? dm : Dm.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (xm = Om("replayCaptureCostFloorMs")) && void 0 !== xm ? xm : Dm.captureFrameCostFloorMs,
              softwareEncoderPlatforms: fm("replayEncoder", "software", "hardware", Dm.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: fm("replayGrab", "videoFrame", "bitmap", Dm.videoFrameGrabPlatforms),
              streamGrabEngines: Gm(Dm.streamGrabEngines),
              lowMemoryVideo: null === Bm ? Dm.lowMemoryVideo : {
                ...Dm.lowMemoryVideo,
                maxFps: Bm
              }
            }
          }(Hm.platformType) : mm.videoConfig && (Lm = mm.videoConfig, Fm = Hm.platformType, {
            ...Am[Fm],
            ...Lm
          });
        var Lm, Fm;
        const hm = (0, SH.d)(Bm);
        this.videoConfig = Bm && (0, SH.j)(Bm), (0, eH.k)((0, SH.q)(hm) ? "video" : "dom_only", mm), this.manifest = new Tm(mm.recordingId, mm.uploadToken, !Hm.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: mm.expiresAtMs - 6e4,
          onSend: mm => {
            var Hm;
            null === (Hm = this.journal) || void 0 === Hm || Hm.manifestSent(mm)
          },
          onListed: mm => {
            let {
              list: Hm,
              value: Um
            } = mm;
            var dm, xm;
            if ("videoSegments" === Hm) null === (dm = this.video.uploads) || void 0 === dm || dm.listed(Um.sequence, null !== (xm = Um.parts) && void 0 !== xm ? xm : null);
            else if ("telemetrySegments" === Hm) {
              var Am;
              null === (Am = this.journal) || void 0 === Am || Am.telemetrySettled(Um.sequence)
            } else {
              var Dm;
              null === (Dm = this.journal) || void 0 === Dm || Dm.domSettled(Um.sequence)
            }
          }
        }), !Hm.dryRun && xU.b.supported && (this.journal = new DH(new xU.b, mm, this.manifest.contents, (0, Cm.e)())), this.debug = function() {
          const mm = {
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
          return window.sessionReplayDebug = mm, mm
        }(), this.uploader = new JH(Dm, mm.uploadToken, {
          ...XH,
          maxBacklogBytes: GH[Hm.platformType],
          wait: tH
        }, {
          onUploaded: (mm, Hm) => {
            var Um;
            this.debug.uploadedBytesByKind[mm.kind] = (null !== (Um = this.debug.uploadedBytesByKind[mm.kind]) && void 0 !== Um ? Um : 0) + mm.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(mm.meta, Hm, mm.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (mm, Hm, Um) => {
            var dm;
            if (console.warn(`Session replay dropped a ${mm.kind} segment: ${Hm}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === mm.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (dm = this.video.uploads) || void 0 === dm || dm.dropped(mm.meta);
            else if ("still" === mm.meta.type) this.stills.dropped(mm.meta);
            else if ("telemetry" === mm.meta.type && null !== Um) {
              var xm;
              null === (xm = this.journal) || void 0 === xm || xm.telemetrySettled(Um)
            } else if ("dom" === mm.meta.type && null !== Um) {
              var Am;
              null === (Am = this.journal) || void 0 === Am || Am.domSettled(Um)
            }
          },
          onStopped: mm => {
            this.stop(`uploads refused: ${mm}`)
          }
        }), this.stills = new mU(this.uploader, this.manifest, xm), this.pageExit = new BH({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var mm, Hm;
            null === (mm = this.dom) || void 0 === mm || mm.cut(), null === (Hm = this.dom) || void 0 === Hm || Hm.cutAfterNextBatch()
          },
          postToWorker: mm => {
            this.video.postToWorker(mm)
          },
          writeEvent: mm => {
            this.telemetry.writeEvent(mm)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var mm;
            null === (mm = this.video.joiner) || void 0 === mm || mm.releaseAll()
          }
        }), this.video = new OH({
          recording: mm,
          videoConfig: this.videoConfig,
          joinerAccess: dm,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: Hm.dryRun ? {
            logStats: !0 === Em.f.getItem("replayLogStats")
          } : Wm,
          platformType: Hm.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, hm);
        const bm = Hm.dryRun ? function() {
          var mm;
          const Hm = null !== (mm = (0, Vm.f)() ? ym.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== mm ? mm : Em.f.getItem("replayPostHogHost");
          return "string" === typeof Hm && Hm.length > 0 ? {
            apiHost: Hm,
            projectApiKey: "dry-run"
          } : null
        }() : mm.posthog;
        if (this.ownFpsMonitor = null === bm ? new LU.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Pm.l.subscribe("sessionReplayLowFps", (mm => {
            let {
              low: Hm
            } = mm;
            this.isStopped || this.onLowFps(Hm)
          })), Pm.l.subscribe("sessionReplayStayProgress", (mm => {
            !this.isStopped && this.manifest.updateCurrentStay(mm) && this.manifest.sendSoon()
          })), Pm.l.subscribe("sessionReplayGameQuit", (mm => {
            let {
              reasons: Hm,
              gameName: Um
            } = mm;
            Hm.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Um) && this.pageExit.sendManifest()
          })), null !== Hm.currentGame && (this.listStay(Hm.currentGame), Pm.l.Oh("sessionReplayStayOpened", Hm.currentGame.gameNameWithVariation)), this.start(mm.expiresAtMs), this.dom = null, null !== bm) {
          const Um = new qm(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: mm => this.isStopped || this.pageExit.isHiding || document.hidden && !mm
          }, this.journal, new cm.e, Hm.dryRun ? null : new Sm(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Um, (0, rH.c)({
            recording: mm,
            posthog: bm,
            videoStatus: this.video.videoStatus,
            dryRun: Hm.dryRun,
            timelineJournal: this.journal,
            onDomBatch: mm => {
              Um.add(mm)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.videoConfig) || void 0 === Hm ? void 0 : Hm.manifestIntervalMs) && void 0 !== mm ? mm : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(mm) {
        const {
          lobbyName: Hm,
          ...Um
        } = mm;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Hm ? Um : {
          ...Um,
          lobbyName: Hm
        })
      }
      gameJoined(mm) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(mm), Pm.l.Oh("sessionReplayStayOpened", mm.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(mm, Hm) {
        this.isStopped || (this.manifest.addCreatorGrant(mm, Hm), this.manifest.send())
      }
      onLowFps(mm) {
        this.lowFpsOpen = mm, mm && this.manifest.flagCurrentGame("lowFps")
      }
      start(mm) {
        const Hm = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var mm;
          this.flushTelemetry(), null === (mm = this.dom) || void 0 === mm || mm.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, mm - Date.now() - 6e4))), this.pageExit.listen(Hm), this.telemetry.attach((0, dU.d)(), (() => {
          var mm;
          null === (mm = this.video.capture) || void 0 === mm || mm.onAfterRender()
        }), (0, Dm.A)(this.recording));
        for (const Um of ["error", "unhandledrejection"]) window.addEventListener(Um, (mm => {
          (0, UU.b)(mm) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: Hm
        });
        (0, SH.f)((() => {
          this.video.onCellular()
        }), Hm), null !== this.journal && (0, HU.e)(Hm)
      }
      stop(mm) {
        var Hm, Um;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${mm}`), this.debug.stoppedReason = mm, this.lifetime.abort();
          for (const mm of this.timers) clearTimeout(mm);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, rH.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (Hm = this.dom) || void 0 === Hm || Hm.cut(), null === (Um = this.dom) || void 0 === Um || Um.close(), this.video.endVideo(), this.manifest.send(), (0, eH.k)("events_only", this.recording)
        }
      }
      onStateTick() {
        var mm, Hm;
        const Um = this.video.canvasWatch.check();
        if (null === Um) return;
        const {
          cssSize: dm
        } = this.video.canvasWatch, xm = (0, Bm.c)();
        this.telemetry.writeState({
          canvas: null !== (mm = Um.backing) && void 0 !== mm ? mm : Um.canvas,
          cssWidth: dm.width,
          cssHeight: dm.height,
          renderer: Um.renderer,
          pingMs: xm,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= fH && this.flushTelemetry();
        const Am = this.telemetry.sampleFps(),
          Dm = document.hidden ? null : Am;
        if (null === (Hm = this.ownFpsMonitor) || void 0 === Hm || Hm.addSample(Dm, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: Dm,
            pingMs: xm
          }), null !== this.video.capture) {
          const {
            averageMs: mm,
            fps: Hm,
            grabPath: Um
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: mm,
            budgetFps: Hm,
            grabPath: Um
          }
        }
      }
      onSegmentUploaded(mm, Hm, Um) {
        var dm;
        if ("video" === mm.type) null === (dm = this.video.uploads) || void 0 === dm || dm.landed(mm, Hm);
        else if ("still" === mm.type) this.stills.landed(mm);
        else if ("dom" === mm.type) {
          var xm;
          null === (xm = this.journal) || void 0 === xm || xm.domLanded(Hm, mm.chunk), this.manifest.addDomSegment({
            sequence: Hm,
            ...mm.chunk
          })
        } else {
          var Am;
          null === (Am = this.journal) || void 0 === Am || Am.telemetryLanded(Hm, Um, mm.startMs, mm.endMs), this.manifest.addTelemetrySegment(Hm, mm.startMs, mm.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: mm,
          startMs: Hm,
          endMs: Um
        } = this.telemetry.takeChunk(), dm = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: mm,
          meta: {
            type: "telemetry",
            startMs: Hm,
            endMs: Um
          }
        });
        var xm;
        null !== dm && (null === (xm = this.journal) || void 0 === xm || xm.telemetryQueued(dm, mm, Hm, Um));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39996: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => xm,
      g: () => Bm,
      h: () => Am,
      j: () => Dm
    });
    const dm = 4194304,
      xm = 16777216,
      Am = 25,
      Dm = 4096,
      Bm = 8192
  },
  39991: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      e: () => Pm,
      g: () => xm,
      j: () => Bm,
      n: () => Dm,
      r: () => Fm,
      u: () => Lm,
      y: () => hm
    });
    var dm = Um(39996);
    const xm = "/v1/part",
      Am = "/v1/finish",
      Dm = "/v1/release",
      Bm = "/v1/relay",
      Pm = dm.b,
      Lm = 6e4,
      Fm = 15e3;

    function hm(mm) {
      return Math.ceil(mm / 16384 * 1e3)
    }
  },
  10351: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Xm,
      g: () => tm
    });
    var dm = Um(10353);
    const xm = 827609666,
      Am = 2,
      Dm = 1,
      Bm = 13,
      Pm = 1,
      Lm = 2,
      Fm = 3,
      hm = 4,
      bm = 5,
      am = 7,
      km = 19,
      Rm = 6,
      lm = 7,
      Im = 7,
      Nm = 1,
      sm = 2,
      pm = 4,
      Mm = 65535,
      Km = 10,
      Qm = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      qm = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function cm(mm) {
      return Math.max(0, Math.min(Mm, Math.round(mm)))
    }
    class Xm {
      constructor(mm) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(mm)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Bm
      }
      writeFrame(mm, Hm) {
        this.reserve(am);
        const Um = this.view,
          dm = this.length;
        Um.setUint8(dm, Pm), Um.setUint32(dm + 1, this.timeUnits(mm), !0), Um.setUint16(dm + 5, cm(100 * Hm), !0), this.length += am
      }
      writeState(mm, Hm) {
        this.reserve(km);
        const Um = this.view,
          dm = this.length;
        Um.setUint8(dm, Lm), Um.setUint32(dm + 1, this.timeUnits(mm), !0), Um.setUint16(dm + 5, cm(Hm.backingWidth), !0), Um.setUint16(dm + 7, cm(Hm.backingHeight), !0), Um.setUint16(dm + 9, cm(Hm.cssWidth), !0), Um.setUint16(dm + 11, cm(Hm.cssHeight), !0), Um.setUint16(dm + 13, cm(100 * Hm.devicePixelRatio), !0), Um.setUint8(dm + 15, Qm.indexOf(Hm.renderer)), Um.setUint16(dm + 16, null === Hm.pingMs ? Mm : cm(Math.min(Hm.pingMs, Mm - 1)), !0), Um.setUint8(dm + 18, (Hm.hidden ? 1 : 0) | (7 & Hm.qualityLevel) << 1), this.length += km
      }
      writeEvent(mm, Hm) {
        this.reserve(Rm);
        const Um = this.length;
        this.view.setUint8(Um, Fm), this.view.setUint32(Um + 1, this.timeUnits(mm), !0), this.view.setUint8(Um + 5, qm.indexOf(Hm)), this.length += Rm
      }
      writeActions(mm, Hm) {
        this.reserve(lm);
        const Um = this.length;
        this.view.setUint8(Um, hm), this.view.setUint32(Um + 1, this.timeUnits(mm), !0), this.view.setUint16(Um + 5, Hm, !0), this.length += lm
      }
      writeKey(mm, Hm, Um, dm, xm) {
        this.reserve(Im);
        const Am = this.length;
        this.view.setUint8(Am, bm), this.view.setUint32(Am + 1, this.timeUnits(mm), !0), this.view.setUint8(Am + 5, Hm), this.view.setUint8(Am + 6, (Um ? Nm : 0) | (dm ? sm : 0) | (xm ? pm : 0)), this.length += Im
      }
      takeChunk(mm) {
        const Hm = this.buffer.slice(0, this.length);
        return this.startChunk(mm), Hm
      }
      startChunk(mm) {
        this.baseEpochMs = mm, this.view.setUint32(0, xm, !0), this.view.setUint8(4, Am), this.view.setFloat64(5, mm, !0), this.length = Bm
      }
      timeUnits(mm) {
        return Math.max(0, Math.round((mm - this.baseEpochMs) * Km))
      }
      reserve(mm) {
        if (this.length + mm <= this.buffer.byteLength) return;
        const Hm = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(Hm).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = Hm, this.view = new DataView(Hm)
      }
    }

    function tm(mm) {
      const Hm = new DataView(mm),
        Um = mm.byteLength < Bm ? 0 : Hm.getUint8(4);
      if (Um < Dm || Um > Am || Hm.getUint32(0, !0) !== xm) throw new Error(`Not a version ${Dm}-${Am} replay telemetry chunk`);
      const cm = Hm.getFloat64(5, !0),
        Xm = {
          baseEpochMs: cm,
          inputRecorded: Um >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        tm = mm => cm + Hm.getUint32(mm, !0) / Km;
      let jm = Bm;
      for (; jm < mm.byteLength;) {
        const mm = Hm.getUint8(jm);
        if (mm === Pm) Xm.frames.push({
          atMs: tm(jm + 1),
          cpuFrameMs: Hm.getUint16(jm + 5, !0) / 100
        }), jm += am;
        else if (mm === Lm) {
          var Zm;
          const mm = Hm.getUint16(jm + 16, !0),
            Um = Hm.getUint8(jm + 18);
          Xm.states.push({
            atMs: tm(jm + 1),
            backingWidth: Hm.getUint16(jm + 5, !0),
            backingHeight: Hm.getUint16(jm + 7, !0),
            cssWidth: Hm.getUint16(jm + 9, !0),
            cssHeight: Hm.getUint16(jm + 11, !0),
            devicePixelRatio: Hm.getUint16(jm + 13, !0) / 100,
            renderer: null !== (Zm = Qm[Hm.getUint8(jm + 15)]) && void 0 !== Zm ? Zm : "unknown",
            pingMs: mm === Mm ? null : mm,
            hidden: 1 === (1 & Um),
            qualityLevel: Um >> 1 & 7
          }), jm += km
        } else if (mm === Fm) {
          var Cm;
          Xm.events.push({
            atMs: tm(jm + 1),
            event: null !== (Cm = qm[Hm.getUint8(jm + 5)]) && void 0 !== Cm ? Cm : "none"
          }), jm += Rm
        } else if (mm === hm && Xm.inputRecorded) Xm.actions.push({
          atMs: tm(jm + 1),
          bits: Hm.getUint16(jm + 5, !0)
        }), jm += lm;
        else {
          if (mm !== bm || !Xm.inputRecorded) throw new Error(`Unknown replay telemetry record type ${mm} at byte ${jm}`);
          {
            var nm;
            const mm = Hm.getUint8(jm + 6);
            Xm.keys.push({
              atMs: tm(jm + 1),
              code: null !== (nm = dm.c[Hm.getUint8(jm + 5)]) && void 0 !== nm ? nm : dm.c[0],
              down: 0 !== (mm & Nm),
              bound: 0 !== (mm & sm),
              inPlay: 0 !== (mm & pm)
            }), jm += Im
          }
        }
      }
      return Xm
    }
  },
  43530: (mm, Hm, Um) => {
    function dm() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function xm(mm) {
      return mm instanceof Uint8Array && (!dm() || !Buffer.isBuffer(mm))
    }

    function Am(mm) {
      return mm instanceof ArrayBuffer
    }

    function Dm(mm) {
      return !!dm() && Buffer.isBuffer(mm)
    }
    var Bm = Um(43533).c,
      Pm = Um(43541).c,
      Lm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Hm.e = function(mm) {
      if (!xm(mm) && !Am(mm) && !Dm(mm)) throw new TypeError(Lm);
      var Hm = !1,
        Um = !1;
      xm(mm) ? Hm = !0 : Am(mm) && (Um = !0, mm = new Uint8Array(mm));
      var dm, Bm, Fm, hm = new Pm(mm),
        bm = hm.maxCompressedLength();
      if (Hm ? (dm = new Uint8Array(bm), Fm = hm.compressToBuffer(dm)) : Um ? (dm = new ArrayBuffer(bm), Bm = new Uint8Array(dm), Fm = hm.compressToBuffer(Bm)) : (dm = Buffer.alloc(bm), Fm = hm.compressToBuffer(dm)), !dm.slice) {
        var am = new Uint8Array(Array.prototype.slice.call(dm, 0, Fm));
        if (Hm) return am;
        if (Um) return am.buffer;
        throw new Error("Not implemented")
      }
      return dm.slice(0, Fm)
    }
  },
  43541: (mm, Hm) => {
    var Um = new Array(15);

    function dm(mm, Hm) {
      return 506832829 * mm >>> Hm
    }

    function xm(mm, Hm) {
      return mm[Hm] + (mm[Hm + 1] << 8) + (mm[Hm + 2] << 16) + (mm[Hm + 3] << 24)
    }

    function Am(mm, Hm, Um) {
      return mm[Hm] === mm[Um] && mm[Hm + 1] === mm[Um + 1] && mm[Hm + 2] === mm[Um + 2] && mm[Hm + 3] === mm[Um + 3]
    }

    function Dm(mm, Hm, Um, dm, xm) {
      return Um <= 60 ? (dm[xm] = Um - 1 << 2, xm += 1) : Um < 256 ? (dm[xm] = 240, dm[xm + 1] = Um - 1, xm += 2) : (dm[xm] = 244, dm[xm + 1] = Um - 1 & 255, dm[xm + 2] = Um - 1 >>> 8, xm += 3),
        function(mm, Hm, Um, dm, xm) {
          var Am;
          for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
        }(mm, Hm, dm, xm, Um), xm + Um
    }

    function Bm(mm, Hm, Um, dm) {
      return dm < 12 && Um < 2048 ? (mm[Hm] = 1 + (dm - 4 << 2) + (Um >>> 8 << 5), mm[Hm + 1] = 255 & Um, Hm + 2) : (mm[Hm] = 2 + (dm - 1 << 2), mm[Hm + 1] = 255 & Um, mm[Hm + 2] = Um >>> 8, Hm + 3)
    }

    function Pm(mm, Hm, Um, dm) {
      for (; dm >= 68;) Hm = Bm(mm, Hm, Um, 64), dm -= 64;
      return dm > 64 && (Hm = Bm(mm, Hm, Um, 60), dm -= 60), Bm(mm, Hm, Um, dm)
    }

    function Lm(mm, Hm, Bm, Lm, Fm) {
      for (var hm = 1; 1 << hm <= Bm && hm <= 14;) hm += 1;
      var bm = 32 - (hm -= 1);
      "undefined" === typeof Um[hm] && (Um[hm] = new Uint16Array(1 << hm));
      var am, km = Um[hm];
      for (am = 0; am < km.length; am++) km[am] = 0;
      var Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm, cm = Hm + Bm,
        Xm = Hm,
        tm = Hm,
        jm = !0;
      if (Bm >= 15)
        for (Rm = cm - 15, Im = dm(xm(mm, Hm += 1), bm); jm;) {
          pm = 32, Nm = Hm;
          do {
            if (lm = Im, Mm = pm >>> 5, pm += 1, Nm = (Hm = Nm) + Mm, Hm > Rm) {
              jm = !1;
              break
            }
            Im = dm(xm(mm, Nm), bm), sm = Xm + km[lm], km[lm] = Hm - Xm
          } while (!Am(mm, Hm, sm));
          if (!jm) break;
          Fm = Dm(mm, tm, Hm - tm, Lm, Fm);
          do {
            for (Km = Hm, Qm = 4; Hm + Qm < cm && mm[Hm + Qm] === mm[sm + Qm];) Qm += 1;
            if (Hm += Qm, Fm = Pm(Lm, Fm, Km - sm, Qm), tm = Hm, Hm >= Rm) {
              jm = !1;
              break
            }
            km[dm(xm(mm, Hm - 1), bm)] = Hm - 1 - Xm, sm = Xm + km[qm = dm(xm(mm, Hm), bm)], km[qm] = Hm - Xm
          } while (Am(mm, Hm, sm));
          if (!jm) break;
          Im = dm(xm(mm, Hm += 1), bm)
        }
      return tm < cm && (Fm = Dm(mm, tm, cm - tm, Lm, Fm)), Fm
    }

    function Fm(mm) {
      this.array = mm
    }
    Fm.prototype.maxCompressedLength = function() {
      var mm = this.array.length;
      return 32 + mm + Math.floor(mm / 6)
    }, Fm.prototype.compressToBuffer = function(mm) {
      var Hm, Um = this.array,
        dm = Um.length,
        xm = 0,
        Am = 0;
      for (Am = function(mm, Hm, Um) {
          do {
            Hm[Um] = 127 & mm, (mm >>>= 7) > 0 && (Hm[Um] += 128), Um += 1
          } while (mm > 0);
          return Um
        }(dm, mm, Am); xm < dm;) Am = Lm(Um, xm, Hm = Math.min(dm - xm, 65536), mm, Am), xm += Hm;
      return Am
    }, Hm.c = Fm
  },
  43533: (mm, Hm) => {
    var Um = [0, 255, 65535, 16777215, 4294967295];

    function dm(mm, Hm, Um, dm, xm) {
      var Am;
      for (Am = 0; Am < xm; Am++) Um[dm + Am] = mm[Hm + Am]
    }

    function xm(mm, Hm, Um, dm) {
      var xm;
      for (xm = 0; xm < dm; xm++) mm[Hm + xm] = mm[Hm - Um + xm]
    }

    function Am(mm) {
      this.array = mm, this.pos = 0
    }
    Am.prototype.readUncompressedLength = function() {
      for (var mm, Hm, Um = 0, dm = 0; dm < 32 && this.pos < this.array.length;) {
        if (mm = this.array[this.pos], this.pos += 1, (Hm = 127 & mm) << dm >>> dm !== Hm) return -1;
        if (Um |= Hm << dm, mm < 128) return Um;
        dm += 7
      }
      return -1
    }, Am.prototype.uncompressToBuffer = function(mm) {
      for (var Hm, Am, Dm, Bm, Pm = this.array, Lm = Pm.length, Fm = this.pos, hm = 0; Fm < Pm.length;)
        if (Hm = Pm[Fm], Fm += 1, 0 === (3 & Hm)) {
          if ((Am = 1 + (Hm >>> 2)) > 60) {
            if (Fm + 3 >= Lm) return !1;
            Dm = Am - 60, Am = 1 + ((Am = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24)) & Um[Dm]), Fm += Dm
          }
          if (Fm + Am > Lm) return !1;
          dm(Pm, Fm, mm, hm, Am), Fm += Am, hm += Am
        } else {
          switch (3 & Hm) {
            case 1:
              Am = 4 + (Hm >>> 2 & 7), Bm = Pm[Fm] + (Hm >>> 5 << 8), Fm += 1;
              break;
            case 2:
              if (Fm + 1 >= Lm) return !1;
              Am = 1 + (Hm >>> 2), Bm = Pm[Fm] + (Pm[Fm + 1] << 8), Fm += 2;
              break;
            case 3:
              if (Fm + 3 >= Lm) return !1;
              Am = 1 + (Hm >>> 2), Bm = Pm[Fm] + (Pm[Fm + 1] << 8) + (Pm[Fm + 2] << 16) + (Pm[Fm + 3] << 24), Fm += 4
          }
          if (0 === Bm || Bm > hm) return !1;
          xm(mm, hm, Bm, Am), hm += Am
        } return !0
    }, Hm.c = Am
  },
  42325: mm => {
    mm.exports = function(mm, Hm, Um, dm) {
      var xm = self || window;
      try {
        try {
          var Am;
          try {
            Am = new xm.Blob([mm])
          } catch (Lm) {
            (Am = new(xm.BlobBuilder || xm.WebKitBlobBuilder || xm.MozBlobBuilder || xm.MSBlobBuilder)).append(mm), Am = Am.getBlob()
          }
          var Dm = xm.URL || xm.webkitURL,
            Bm = Dm.createObjectURL(Am),
            Pm = new xm[Hm](Bm, Um);
          return Dm.revokeObjectURL(Bm), Pm
        } catch (Lm) {
          return new xm[Hm]("data:application/javascript,".concat(encodeURIComponent(mm)), Um)
        }
      } catch (Lm) {
        if (!dm) throw Error("Inline worker is not supported");
        return new xm[Hm](dm, Um)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);