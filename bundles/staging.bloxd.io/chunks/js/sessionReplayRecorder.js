export const id = 73;
export const ids = [73];
export const modules = {
  42727: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      SessionReplayRecorder: () => SU
    });
    const ei = {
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
      Ri = {
        ...ei,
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
      Wi = {
        desktop: ei,
        mobile: {
          ...Ri,
          maxFps: 5
        },
        tablet: Ri
      };
    var mi = Ui(6019),
      li = Ui(1774),
      Gi = Ui(31),
      Ii = Ui(39087);
    const vi = [2, 4, 9, 3],
      Si = mi.i,
      Pi = [Si.MouseInteraction, Si.MouseMove, Si.TouchMove],
      Di = [Si.MouseMove, Si.MouseInteraction, Si.Scroll, Si.ViewportResize, Si.Input, Si.TouchMove, Si.MediaInteraction, Si.Drag],
      Zi = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Xi(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return !1;
      const ui = ii.timestamp;
      return "number" === typeof ui && ui > 0 && ui <= 864e13
    }

    function Qi(ii) {
      var ui;
      return ii.type === mi.e.IncrementalSnapshot ? null === (ui = ii.data) || void 0 === ui ? void 0 : ui.source : void 0
    }
    class zi {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(ii) {
        this.eventCount++;
        const ui = Qi(ii);
        this.timestamps.push(ii.timestamp), this.active.push(function(ii) {
          var ui;
          return Di.includes(Qi(ii)) || ii.type === mi.e.Custom && (null === (ui = ii.data) || void 0 === ui ? void 0 : ui.tag) === mi.s.active
        }(ii));
        const Ui = function(ii) {
          var ui;
          const Ui = ii.data;
          if (ii.type === mi.e.Custom && "$json_ld" === (null === Ui || void 0 === Ui ? void 0 : Ui.tag)) return;
          const ei = "string" === typeof(null === Ui || void 0 === Ui ? void 0 : Ui.href) ? Ui.href.trim() : void 0,
            Ri = "string" === typeof(null === Ui || void 0 === Ui || null === (ui = Ui.payload) || void 0 === ui ? void 0 : ui.href) ? Ui.payload.href.trim() : void 0;
          return ei || Ri || void 0
        }(ii);
        Ui && this.addUrl(Ui), ui === Si.MouseInteraction && vi.includes(ii.data.type) && this.clickCount++, ui === Si.Input && this.keypressCount++, Pi.includes(ui) && this.mouseActivityCount++;
        const ei = ii.data;
        if (ii.type === mi.e.Plugin && "rrweb/console@1" === (null === ei || void 0 === ei ? void 0 : ei.plugin)) {
          var Ri;
          const ii = Zi.get(null === (Ri = ei.payload) || void 0 === Ri ? void 0 : Ri.level);
          "warn" === ii ? this.consoleWarnCount++ : "error" === ii ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(ii) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: ii,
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
      addUrl(ii) {
        const ui = ii.slice(0, Ii.q);
        this.firstUrl ??= ui, this.urls.size < Ii.n && !this.urls.has(ui) && this.urlsLength + ui.length <= Ii.l && (this.urls.add(ui), this.urlsLength += ui.length)
      }
      activeMs() {
        var ii;
        const ui = this.timestamps.map(((ii, ui) => ui)).sort(((ii, ui) => this.timestamps[ii] - this.timestamps[ui]));
        let Ui = 0,
          ei = null,
          Ri = 0;
        for (const mi of ui) {
          const ii = this.timestamps[mi],
            ui = this.active[mi],
            li = !ei || ui && !ei.isActive || ei.isActive && Ri + 5e3 < ii;
          var Wi;
          if (Ri = ui ? ii : Ri, li) null !== (Wi = ei) && void 0 !== Wi && Wi.isActive && (Ui += Math.max(1, ei.end - ei.start)), ei = {
            start: ii,
            end: ii,
            isActive: ui
          };
          else ei.end = ii
        }
        return null !== (ii = ei) && void 0 !== ii && ii.isActive && (Ui += Math.max(1, ei.end - ei.start)), Math.floor(Ui)
      }
    }
    const Yi = Ii.i / 3;
    class di {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = ii, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zi, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(ii) {
        const ui = ii.events.filter(Xi),
          Ui = ui.map((ui => JSON.stringify([ii.windowId, ui]) + "\n"));
        if (0 === Ui.length) return [];
        const ei = [],
          Ri = Ui.reduce(((ii, ui) => ii + ui.length), 0);
        !this.isEmpty && this.chars + Ri > this.chunkChars && ei.push(this.finish());
        let Wi = !1;
        return ui.forEach(((ii, ui) => {
          const Ri = Ui[ui];
          !this.isEmpty && this.chars + Ri.length > this.chunkChars && (ei.push(this.finish()), Wi = !1), Wi || (this.counter.addMessage(), Wi = !0), this.counter.addEvent(ii), this.lines.push(Ri), this.chars += Ri.length, this.startMs = Math.min(this.startMs, ii.timestamp), this.endMs = Math.max(this.endMs, ii.timestamp), this.holdsSnapshot ||= ii.type === mi.e.FullSnapshot || ii.type === mi.e.Meta
        })), ei.filter((ii => null !== ii))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: ii,
          endMs: ui,
          counter: Ui,
          holdsSnapshot: ei,
          chunkIndex: Ri,
          tailedChars: Wi
        } = this, mi = {
          text: this.lines.join(""),
          startMs: ii,
          endMs: ui,
          counter: Ui,
          holdsSnapshot: ei,
          chunkIndex: Ri,
          tailedChars: Wi
        };
        return this.reset(), mi
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Yi) return null;
        const ii = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, ii
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new zi, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function si(ii) {
      let {
        text: ui
      } = ii;
      return ui.length <= Yi
    }

    function Oi(ii) {
      const {
        text: ui,
        startMs: Ui,
        endMs: ei,
        counter: Ri,
        chunkIndex: Wi,
        tailedChars: mi
      } = ii;
      return mi !== ui.length && si(ii) ? {
        chunkIndex: Wi,
        fromChar: mi,
        text: ui.slice(mi),
        startMs: Ui,
        endMs: ei,
        summary: Ri.finish(0)
      } : null
    }

    function ti(ii, ui) {
      let {
        startMs: Ui,
        endMs: ei,
        counter: Ri,
        holdsSnapshot: Wi
      } = ii, {
        bytes: mi,
        inflatedBytes: li
      } = ui;
      return mi.byteLength > Ii.e || li > Ii.i ? (console.warn(`Session replay: dropped a ${li}-byte page recording chunk, over the size limits`), null) : {
        bytes: mi,
        startMs: Ui,
        endMs: ei,
        summary: Ri.finish(li),
        holdsSnapshot: Wi
      }
    }
    var Ti = Ui(42730);
    class qi {
      constructor(ii, ui, Ui, ei, Ri) {
        this.uploader = ii, this.timing = ui, this.journal = Ui, this.packer = ei, this.exit = Ri, this.writer = new di, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(ii) {
        this.pack(this.writer.add(ii)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ui = this.journal;
        null === ui || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const ii = this.writer.takeTail();
          null !== ii && ui.domTail(ii)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const ii = this.writer.finish();
        this.pack(null === ii ? [] : [ii])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const ii = this.packing[this.packing.length - 1];
        return void 0 !== ii ? new Promise((ui => {
          const Ui = ii.onQueued;
          ii.onQueued = () => {
            null === Ui || void 0 === Ui || Ui(), ui()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(ii) {
        const ui = ii.filter((ii => {
            const ui = function(ii) {
              let {
                text: ui
              } = ii;
              return ui.length <= Ii.i || (console.warn(`Session replay: dropped a page recording chunk of ${ui.length} characters, over the size limits`), !1)
            }(ii);
            var Ui;
            ui || (null === (Ui = this.journal) || void 0 === Ui || Ui.domTailDropped(ii.chunkIndex));
            return ui
          })),
          Ui = this.journalWorks() && ui.every((ii => si(ii))) && this.packing.every((ii => ii.journalled));
        if (this.timing.packsNow(Ui)) {
          for (const ii of ui) this.packing.push({
            text: ii,
            packed: null,
            journalled: this.tailHolds(ii)
          });
          for (const ii of [...this.packing]) this.packHere(ii);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const ei of ui) {
          const ii = null === this.journal ? null : Oi(ei);
          null !== ii && this.journal.domTail(ii);
          const ui = {
            text: ei,
            packed: null,
            journalled: this.tailHolds(ei)
          };
          this.packing.push(ui), this.packer.pack(ei.text).then((ii => {
            ui.packed = ii, this.queuePacked()
          }), (() => {
            this.packHere(ui), this.queuePacked()
          }))
        }
      }
      packHere(ii) {
        const ui = this.packing.indexOf(ii);
        if (!(ui < 0)) try {
          ii.packed ??= (0, Ti.e)(ii.text.text)
        } catch (Ri) {
          var Ui, ei;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Ri), this.packing.splice(ui, 1), null === (Ui = this.journal) || void 0 === Ui || Ui.domTailDropped(ii.text.chunkIndex), null === (ei = ii.onQueued) || void 0 === ei || ei.call(ii)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(ii) {
        return this.journalWorks() && si(ii)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: ii,
            packed: ui,
            onQueued: Ui
          } = this.packing.shift();
          this.enqueue(ii.chunkIndex, ti(ii, ui)), null === Ui || void 0 === Ui || Ui()
        }
      }
      enqueue(ii, ui) {
        var Ui, ei;
        if (null === ui) return void(null === (ei = this.journal) || void 0 === ei || ei.domTailDropped(ii));
        const {
          startMs: Ri,
          endMs: Wi,
          summary: mi,
          holdsSnapshot: li
        } = ui, Gi = ui.bytes.buffer, Ii = {
          startMs: Ri,
          endMs: Wi,
          byteLength: Gi.byteLength,
          summary: mi
        }, vi = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Gi,
          meta: {
            type: "dom",
            chunk: Ii
          },
          dropLast: li
        };
        if (null !== (Ui = this.exit) && void 0 !== Ui && Ui.takes(Gi.byteLength)) return void this.exit.send(vi, ii);
        const Si = this.uploader.enqueue(vi);
        var Pi, Di;
        null === Si ? null === (Pi = this.journal) || void 0 === Pi || Pi.domTailDropped(ii) : null === (Di = this.journal) || void 0 === Di || Di.domQueued(Si, Gi, Ii, ii)
      }
    }
    var gi = Ui(42753),
      ri = Ui(42767),
      ki = Ui(6521),
      ji = Ui(42757),
      ni = Ui(9887),
      Vi = Ui(42762),
      Hi = Ui(42773),
      Ei = Ui(42775),
      fi = Ui(42781);

    function Ni() {
      return (0, Vi.c)().manifestUrl
    }
    const yi = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Ki {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ui, this.sendEnabled = Ui, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...yi,
          ...ei
        };
        const Ri = Math.round((0, ji.d)());
        this.manifest = {
          recordingId: ii,
          startedAtMs: Ri,
          endedAtMs: Ri,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(ii, ui, Ui) {
        const ei = {
            sequence: ii,
            ...ui,
            startMs: Math.round(ui.startMs),
            endMs: Math.round(ui.endMs),
            ...null === Ui ? {} : {
              parts: Ui
            }
          },
          Ri = this.manifest.videoSegments.findIndex((ui => ui.sequence === ii)); - 1 === Ri ? this.manifest.videoSegments.push(ei) : this.manifest.videoSegments[Ri] = ei, this.sendSoon()
      }
      setStill(ii, ui) {
        var Ui, ei;
        ii > (null !== (Ui = null === (ei = this.manifest.still) || void 0 === ei ? void 0 : ei.atMs) && void 0 !== Ui ? Ui : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(ii),
          sequence: ui
        }, this.sendSoon())
      }
      addTelemetrySegment(ii, ui, Ui) {
        this.manifest.telemetrySegments.push({
          sequence: ii,
          startMs: Math.round(ui),
          endMs: Math.round(Ui)
        }), this.sendSoon()
      }
      addDomSegment(ii) {
        this.pendingDom.add(ii), this.sendSoon(2e3)
      }
      addCreatorGrant(ii, ui) {
        this.creatorGrants.set(ii, ui)
      }
      gameJoined(ii) {
        this.gameLeft(), this.manifest.games.push({
          ...ii,
          joinedAtMs: Math.round((0, ji.d)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(ii) {
        const ui = this.manifest.games.at(-1);
        return !(!ui || (null === ii ? null !== ui.leftAtMs : ui.gameNameWithVariation !== ii)) && (ui.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(ii) {
        const ui = this.manifest.games.at(-1);
        ui && null === ui.leftAtMs && (ui[ii] = !0)
      }
      updateCurrentStay(ii) {
        var ui, Ui, ei;
        const Ri = this.manifest.games.at(-1);
        if (!Ri || null !== Ri.leftAtMs) return !1;
        const Wi = (0, ni.n)(Ri.furthestStep, ii.furthestStep),
          mi = Math.max(null !== (ui = Ri.unboundKeyPresses) && void 0 !== ui ? ui : 0, null !== (Ui = ii.unboundKeyPresses) && void 0 !== Ui ? Ui : 0);
        return (Wi !== Ri.furthestStep || mi !== (null !== (ei = Ri.unboundKeyPresses) && void 0 !== ei ? ei : 0)) && (void 0 !== Wi && (Ri.furthestStep = Wi), mi > 0 && (Ri.unboundKeyPresses = mi), !0)
      }
      gameLeft() {
        const ii = this.manifest.games.at(-1);
        ii && null === ii.leftAtMs && (ii.leftAtMs = Math.round((0, ji.d)()))
      }
      sendSoon() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(ii, (() => []))
      }
      sendShortly(ii) {
        this.schedule(1e3, ii)
      }
      send() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var ui;
        if (this.sending) return void(this.queuedSend = ci(null !== (ui = this.queuedSend) && void 0 !== ui ? ui : [], ii));
        const Ui = this.prepareSend(ii);
        null !== Ui && (this.sending = !0, this.postInTurn(Ui).then((ii => {
          this.sending = !1, this.retries = "retryLater" === ii ? this.retries + 1 : 0;
          const ui = this.queuedSend;
          null !== ui ? (this.queuedSend = null, this.send(ui)) : "retryLater" === ii && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Ui
          }
          of null !== (ui = this.prepareSend(ii)) && void 0 !== ui ? ui : []) {
          var ui;
          Hi.f.sendBeacon(Ni(), JSON.stringify(Ui)) || (0, Ei.e)(Ni(), Ui)
        }
      }
      async postInTurn(ii) {
        for (const {
            request: ui,
            items: Ui
          }
          of ii) {
          const ii = await (0, Ei.e)(Ni(), ui);
          if ("retryLater" === ii) return ii;
          for (const ui of Ui) ui.ack("uploaded" === ii);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(ii, ui) {
        const Ui = Date.now() + ii;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Ui) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const ei = setTimeout((() => {
          this.send(ui())
        }), ii);
        this.sendTimer = {
          timer: ei,
          dueMs: Ui
        }
      }
      prepareSend(ii) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, ji.d)());
        const ui = this.pendingItems(ii);
        return this.options.onSend({
          ...this.manifest,
          games: ui.flatMap((ii => "games" === ii.list ? [ii.value] : []))
        }), (0, fi.d)(this.requestBase(this.manifest.endedAtMs), ui)
      }
      requestBase(ii) {
        const {
          recordingId: ui,
          startedAtMs: Ui,
          still: ei
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: ui,
            startedAtMs: Ui,
            endedAtMs: ii,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === ei ? {} : {
              still: ei
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(ii) {
        const ui = [];
        for (const ei of this.creatorGrants.values()) this.ackedGrants.has(ei) || ui.push({
          list: "creatorGrants",
          value: ei,
          ack: () => {
            this.ackedGrants.add(ei)
          }
        });
        for (const ei of this.manifest.games) {
          const ii = JSON.stringify(ei);
          this.ackedGames.get(ei) !== ii && ui.push({
            list: "games",
            value: {
              ...ei
            },
            ack: () => {
              this.ackedGames.set(ei, ii)
            }
          })
        }
        for (const ei of this.manifest.videoSegments) this.ackedVideo.get(ei.sequence) !== ei && ui.push({
          list: "videoSegments",
          value: ei,
          ack: ii => {
            this.ackedVideo.set(ei.sequence, ei), ii && this.options.onListed({
              list: "videoSegments",
              value: ei
            })
          }
        });
        const Ui = new Set;
        for (const ei of this.manifest.telemetrySegments) Ui.add(ei.sequence), this.ackedTelemetry.has(ei) || ui.push({
          list: "telemetrySegments",
          value: ei,
          ack: ii => {
            this.ackedTelemetry.add(ei), ii && this.options.onListed({
              list: "telemetrySegments",
              value: ei
            })
          }
        });
        for (const ei of this.pendingDom) ui.push({
          list: "domSegments",
          value: ei,
          ack: ii => {
            this.pendingDom.delete(ei), ii && this.options.onListed({
              list: "domSegments",
              value: ei
            })
          }
        });
        for (const ei of ci([], ii)) Ui.has(ei.sequence) || ui.push({
          list: "telemetrySegments",
          value: ei,
          ack: () => {}
        });
        return ui
      }
    }

    function ci(ii, ui) {
      const Ui = [...ii];
      for (const ei of ui) Ui.some((ii => ii.sequence === ei.sequence)) || Ui.push({
        sequence: ei.sequence,
        startMs: Math.round(ei.startMs),
        endMs: Math.round(ei.endMs)
      });
      return Ui
    }
    class oi {
      constructor(ii, ui, Ui, ei) {
        this.manifest = ii, this.uploader = ui, this.journal = Ui, this.leaving = ei
      }
      takes(ii) {
        return this.leaving() && ii <= ri.b
      }
      send(ii, ui) {
        var Ui;
        const ei = this.uploader.takeSequence("dom"),
          {
            chunk: Ri
          } = ii.meta;
        null === (Ui = this.journal) || void 0 === Ui || Ui.domQueued(ei, ii.bytes, Ri, ui);
        const Wi = this.manifest.requestBase(Math.max(Math.round((0, ji.d)()), Ri.endMs)),
          mi = {
            ...Wi,
            manifest: {
              ...Wi.manifest,
              domSegments: [{
                sequence: ei,
                ...Ri
              }]
            },
            domChunks: [(0, ki.g)(new Uint8Array(ii.bytes))]
          };
        (0, Ei.e)(Ni(), mi).then((ui => {
          var Ui;
          "uploaded" === ui ? null === (Ui = this.journal) || void 0 === Ui || Ui.domSettled(ei) : this.uploader.enqueue({
            ...ii,
            sequence: ei
          })
        }))
      }
    }
    var Fi = Ui(6179),
      xi = Ui(121),
      ai = Ui(135),
      Ai = Ui(45),
      Mi = Ui(7549);
    const bi = {
      logStats: !1
    };

    function Ji(ii) {
      const ui = Ai.i.getItem(ii);
      return "number" === typeof ui && Number.isFinite(ui) ? ui : null
    }

    function wi(ii, ui, Ui, ei) {
      const Ri = Ai.i.getItem(ii);
      return Ri === ui ? [(0, xi.getOperatingSystem)()] : Ri === Ui ? [] : ei
    }

    function Bi(ii) {
      const ui = Ai.i.getItem("replayGrab");
      return "stream" === ui ? [(0, Fi.d)()] : "videoFrame" === ui || "bitmap" === ui ? [] : ii
    }
    var Li = Ui(39083),
      Ci = Ui(1495),
      iu = Ui(42785),
      uu = Ui(42791);

    function Uu(ii) {
      return `replayJoiner/${ii}`
    }
    class eu {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hi.f;
        this.baseUrl = ii, this.keepalive = ui
      }
      postPart(ii, ui) {
        const Ui = (0, iu.f)(ii, ui),
          ei = Li.m + (0, Li.p)(Ui.size);
        return this.post(Li.e, Ui, Ui.size, ei, ii.sequence)
      }
      finish(ii) {
        const ui = JSON.stringify(ii);
        return this.post(Li.c, ui, (0, Hi.j)(ui), 2 * Li.m, ii.sequence)
      }
      release(ii) {
        return !this.keepalive.isInFlight(Uu(ii.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Li.k}`, JSON.stringify(ii))
      }
      async post(ii, ui, Ui, ei, Ri) {
        const Wi = `${this.baseUrl}${ii}`,
          mi = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ui,
            signal: (0, Ci.o)(ei)
          },
          li = Ui <= Hi.c ? await this.keepalive.fetch(Wi, mi, Ui, Uu(Ri)) : await fetch(Wi, mi);
        if (!li.ok) throw new uu.c(`Part joiner ${ii} failed with ${li.status}`, li.status);
        return await li.json()
      }
    }

    function Ru(ii) {
      return {
        releaseUrl: `${ii.url}${Li.k}`,
        token: ii.token,
        relay: {
          url: `${ii.url}${Li.g}`,
          maxBytes: Li.d
        }
      }
    }
    var Wu = Ui(7554);

    function mu(ii) {
      return {
        ...ii,
        videoSegments: [],
        telemetrySegments: [],
        games: ii.games.map((ii => ({
          ...ii
        })))
      }
    }
    class lu {
      constructor(ii, ui, Ui, ei) {
        var Ri;
        this.journal = ii, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ui.recordingId,
          uploadToken: ui.uploadToken,
          expiresAtMs: ui.expiresAtMs,
          nextVideoSequence: 0,
          manifest: mu(Ui),
          endpoints: ei,
          lateUploadUntilMs: ui.expiresAtMs + ri.d,
          ...void 0 === ui.partJoiner ? {} : {
            partJoiner: Ru(ui.partJoiner)
          }
        }, null === (Ri = navigator.locks) || void 0 === Ri || Ri.request((0, Wu.t)(ui.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(ii) {
        this.record.manifest = mu(ii), this.putRecording()
      }
      videoQueued(ii, ui) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ui + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), ii, ui)
      }
      videoPartLanded(ii, ui, Ui) {
        this.landedVideo.set(ii, {
          segmentId: ii,
          ...ui
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: ii,
          ...ui
        }, Ui)
      }
      telemetryQueued(ii, ui, Ui, ei) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ii,
          startMs: Ui,
          endMs: ei,
          bytes: ui
        })
      }
      videoUploaded(ii) {
        this.journal.removeVideoChunks(this.record.recordingId, ii)
      }
      videoSettled(ii) {
        this.landedVideo.delete(ii), this.journal.removeVideo(this.record.recordingId, ii)
      }
      telemetryLanded(ii, ui, Ui, ei) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: ii,
          startMs: Ui,
          endMs: ei,
          bytes: ui,
          landed: !0
        })
      }
      telemetrySettled(ii) {
        this.journal.removeTelemetry(this.record.recordingId, ii)
      }
      domQueued(ii, ui, Ui, ei) {
        var Ri;
        this.record.nextDomSequence = Math.max(null !== (Ri = this.record.nextDomSequence) && void 0 !== Ri ? Ri : 0, ii + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: ii,
          chunk: Ui,
          bytes: ui
        }, ei)
      }
      domTail(ii) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...ii
        })
      }
      domTailDropped(ii) {
        this.journal.removeDomTail(this.record.recordingId, ii)
      }
      domLanded(ii, ui) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: ii,
          chunk: ui,
          bytes: null
        })
      }
      domSettled(ii) {
        this.journal.removeDom(this.record.recordingId, ii)
      }
      timelineQueued(ii) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: ii.uuid,
          event: ii
        })
      }
      timelineSettled(ii) {
        this.journal.removeTimeline(this.record.recordingId, ii)
      }
      setMarker() {
        Ai.i.setItem(Wu.m, !0)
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
    class Gu {
      constructor(ii) {
        this.deps = ii, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(ii) {
        document.addEventListener("visibilitychange", (() => {
          const ii = document.hidden;
          this.deps.writeEvent(ii ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: ii
          }), ii ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: ii
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: ii
        }), window.addEventListener("pagehide", (ii => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), ii.persisted || this.deps.releaseJoined()
        }), {
          signal: ii
        })
      }
      flushTelemetryOnExit() {
        const ii = performance.now();
        ii - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = ii)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((ii => {
          let {
            sequence: ui,
            meta: Ui
          } = ii;
          return "telemetry" === Ui.type ? [{
            sequence: ui,
            startMs: Ui.startMs,
            endMs: Ui.endMs
          }] : []
        }))
      }
    }
    var Iu = Ui(41539),
      vu = Ui.n(Iu);

    function Su() {
      return vu()('/*! For license information please see sessionReplayVideo.worker.eb71eabb.worker.js.LICENSE.txt */\n(()=>{var ii={11:()=>{}},ui={};function Ui(ei){var Ri=ui[ei];if(void 0!==Ri)return Ri.exports;var Wi=ui[ei]={exports:{}};return ii[ei](Wi,Wi.exports,Ui),Wi.exports}(()=>{var ii,ui=Object.getPrototypeOf?ii=>Object.getPrototypeOf(ii):ii=>ii.__proto__;Ui.t=function(ei,Ri){if(1&Ri&&(ei=this(ei)),8&Ri)return ei;if("object"===typeof ei&&ei){if(4&Ri&&ei.__esModule)return ei;if(16&Ri&&"function"===typeof ei.then)return ei}var Wi=Object.create(null);Ui.r(Wi);var mi={};ii=ii||[null,ui({}),ui([]),ui(ui)];for(var li=2&Ri&&ei;"object"==typeof li&&!~ii.indexOf(li);li=ui(li))Object.getOwnPropertyNames(li).forEach((ii=>mi[ii]=()=>ei[ii]));return mi.default=()=>ei,Ui.d(Wi,mi),Wi}})(),Ui.d=(ii,ui)=>{for(var ei in ui)Ui.o(ui,ei)&&!Ui.o(ii,ei)&&Object.defineProperty(ii,ei,{enumerable:!0,get:ui[ei]})},Ui.o=(ii,ui)=>Object.prototype.hasOwnProperty.call(ii,ui),Ui.r=ii=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ii,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ii,"__esModule",{value:!0})};let ei=Date.now()-performance.now();function Ri(){const ii=performance.now(),ui=Date.now();return Math.abs(ui-(ii+ei))>20&&(ei=ui-ii),ii+ei}class Wi{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(ii){const ui=Ri()-ii;(ui<this.offsetMs||ui-this.offsetMs>1e3)&&(this.offsetMs=ui)}recordingMs(ii){return ii/1e3+this.offsetMs}}const mi=[66,88,70,80];function li(ii){return 8+ii}function Gi(ii){const ui=new Uint8Array(function(ii){return ii.reduce(((ii,ui)=>ii+li(ui.bytes.byteLength)),9)}(ii)),Ui=new DataView(ui.buffer);ui.set(mi,0),Ui.setUint8(4,1),Ui.setUint32(5,ii.length,!0);let ei=9,Ri=9+8*ii.length;for(const Wi of ii)Ui.setUint32(ei,Math.max(0,Math.round(Wi.offsetMs)),!0),Ui.setUint32(ei+4,Wi.bytes.byteLength,!0),ui.set(new Uint8Array(Wi.bytes),Ri),ei+=8,Ri+=Wi.bytes.byteLength;return ui.buffer}const Ii=[...[.7,.6,.5,.42,.35].map((ii=>({width:640,quality:ii}))),{width:480,quality:.35},{width:360,quality:.35}],vi=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function Si(){return new Pi(Ii,28e3)}class Pi{constructor(ii,ui){this.steps=ii,this.targetBytes=ui,this.index=0}get step(){return this.steps[this.index]}record(ii){ii>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):ii<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Di{constructor(ii){this.post=ii,this.full=Si(),this.small=new Pi(vi,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(ii,ui){if(this.due(ii.timestamp))try{this.start(Zi(ii,ii.displayWidth,ii.displayHeight,this.full.step.width),null,ui)}catch(Ui){this.fail(Ui)}}offerEncoded(ii,ui,Ui,ei){if(this.due(Ui))try{this.start(ii,ui.slice(0),ei)}catch(Ri){this.fail(Ri)}}due(ii){return!(this.failed||this.encoding||ii-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=ii,!0)}start(ii,ui,Ui){const ei=Zi(ii,ii.width,ii.height,this.small.step.width);this.encoding=!0,this.encode(ii,ui,ei,Ui).finally((()=>{this.encoding=!1}))}async encode(ii,ui,Ui,ei){try{const[Ri,Wi]=await Promise.all([null!==ui&&void 0!==ui?ui:this.encodeFull(ii),Ui.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Wi.size);const mi=Wi.size<=8192?await Wi.arrayBuffer():null;this.post({type:"still",bytes:Ri,small:mi,atMs:ei},null===mi?[Ri]:[Ri,mi])}catch(Ri){this.fail(Ri)}}async encodeFull(ii){const ui=await ii.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(ui.size),ui.arrayBuffer()}fail(ii){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",ii)}}function Zi(ii,ui,Ui,ei){const Ri=Math.min(ei,ui),Wi=Math.max(1,Math.round(Ui*Ri/ui)),mi=new OffscreenCanvas(Ri,Wi),li=mi.getContext("2d");if(null===li)throw new Error("no 2D context");return li.drawImage(ii,0,0,Ri,Wi),mi}class Xi{constructor(ii,ui){this.plan=ii,this.post=ui,this.ladder=Si(),this.clock=new Wi,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Di(ui)}handleFrame(ii,ui,Ui){if(this.clock.noteArrival(ui/1e3),this.stopped||this.encoding||this.hidden)return void ii.close();const ei=this.clock.recordingMs(ui),Ri=this.pack,Wi=null===Ri||this.endsPack(Ri,ei)?this.ladder.step.width:Ri.maxWidth;let mi;try{if(mi=Zi(ii,ii.width,ii.height,Wi),function(ii){const ui=Zi(ii,ii.width,ii.height,16),Ui=ui.getContext("2d");if(null===Ui)return!1;const{data:ei}=Ui.getImageData(0,0,ui.width,ui.height);for(let Ri=0;Ri<ei.length;Ri+=4)if(0!==ei[Ri]||0!==ei[Ri+1]||0!==ei[Ri+2])return!1;return!0}(mi))return void(null!==Ri&&this.endsPack(Ri,ei)&&this.flush())}catch(li){return void this.fail(li)}finally{ii.close()}this.encoding=!0,this.encode(mi,{atMs:ei,timestampUs:ui,maxWidth:Wi,generation:this.generation},Ui).finally((()=>{this.encoding=!1}))}setHidden(ii){this.hidden=ii,ii&&this.flush()}flush(){this.generation++;const ii=this.pack;if(this.pack=null,null===ii||0===ii.frames.length)return;const ui=this.nextJournalId++,Ui=Gi(ii.frames);this.post({type:"videoSegmentOpened",journalId:ui}),this.post({type:"videoPart",journalId:ui,index:0,bytes:Ui,meta:{startMs:ii.startMs,endMs:ii.lastMs+ii.frameMs,width:ii.width,height:ii.height,codec:"jpeg"},completeUntilUs:ii.lastUs,completeUntilIndex:null},[Ui]),this.post({type:"videoSegmentClosed",journalId:ui,parts:1})}endsPack(ii,ui){return ui-ii.startMs>=this.plan.segmentDurationMs||ii.frames.length>=this.plan.maxFrames}async encode(ii,ui,Ui){try{const ei=await ii.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});ui.maxWidth===this.ladder.step.width&&this.ladder.record(ei.size);const Ri=await ei.arrayBuffer();if(this.stopped)return;null===Ui||this.hidden||ui.generation!==this.generation?null===Ui&&null!==this.pack&&this.endsPack(this.pack,ui.atMs)&&this.flush():this.add(Ri,ui,Ui,ii),this.still.offerEncoded(ii,Ri,ui.timestampUs,ui.atMs)}catch(ei){this.fail(ei)}}add(ii,ui,Ui,ei){var Ri;let{atMs:Wi,timestampUs:mi,maxWidth:Gi}=ui;const Ii=li(ii.byteLength),vi=this.pack;if(null!==vi&&(vi.width!==ei.width||vi.height!==ei.height||this.endsPack(vi,Wi)||vi.bytes+Ii>this.plan.maxBytes)&&this.flush(),9+Ii>this.plan.maxBytes)return;const Si=null!==(Ri=this.pack)&&void 0!==Ri?Ri:{startMs:Wi,lastMs:Wi,lastUs:mi,frameMs:0,maxWidth:Gi,width:ei.width,height:ei.height,bytes:9,frames:[]};Si.frames.push({offsetMs:Wi-Si.startMs,bytes:ii}),Si.bytes+=Ii,Si.lastMs=Wi,Si.lastUs=mi,Si.frameMs=1e3/Ui,this.pack=Si}fail(ii){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${ii instanceof Error?ii.message:String(ii)}`}))}}const Qi="bloxdSessionReplayTails";const zi=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Yi(ii){return new Promise(((ui,Ui)=>{ii.onsuccess=()=>{ui(ii.result)},ii.onerror=()=>{Ui(ii.error)}}))}function di(ii){return new Promise(((ui,Ui)=>{ii.oncomplete=()=>{ui()},ii.onerror=()=>{Ui(ii.error)},ii.onabort=()=>{var ui;Ui(null!==(ui=ii.error)&&void 0!==ui?ui:new Error("IndexedDB transaction aborted"))}}))}function si(ii){return IDBKeyRange.bound([ii],[ii,[]])}function Oi(ii,ui){return IDBKeyRange.bound([ii,ui],[ii,ui,[]])}class ti{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(ii){this.write(["recordings"],(ui=>{ui.objectStore("recordings").put(ii)}))}putVideoSequence(ii,ui,Ui){this.write(["recordings","videoSequences"],(ei=>{ei.objectStore("recordings").put(ii),ei.objectStore("videoSequences").put({recordingId:ii.recordingId,segmentId:ui,sequence:Ui})}))}appendVideo(ii,ui){this.write(["videoHeaders","videoChunks"],(Ui=>{Ui.objectStore("videoHeaders").put(ii);const ei=Ui.objectStore("videoChunks");for(const ii of ui)ei.put(ii)}))}putVideoProgress(ii,ui){this.write(["videoProgress","videoChunks"],(Ui=>{if(Ui.objectStore("videoProgress").put(ii),ui>0){const{recordingId:ei,segmentId:Ri}=ii;Ui.objectStore("videoChunks").delete(IDBKeyRange.bound([ei,Ri,0],[ei,Ri,ui],!1,!0))}}))}removeVideoChunks(ii,ui){this.write(["videoChunks"],(Ui=>{Ui.objectStore("videoChunks").delete(Oi(ii,ui))}))}removeVideo(ii,ui){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Ui=>{Ui.objectStore("videoHeaders").delete([ii,ui]),Ui.objectStore("videoChunks").delete(Oi(ii,ui)),Ui.objectStore("videoSequences").delete([ii,ui]),Ui.objectStore("videoProgress").delete([ii,ui])}))}putTelemetry(ii){this.write(["telemetry"],(ui=>{ui.objectStore("telemetry").put(ii)}))}removeTelemetry(ii,ui){this.write(["telemetry"],(Ui=>{Ui.objectStore("telemetry").delete([ii,ui])}))}putDom(ii){this.write(["dom"],(ui=>{ui.objectStore("dom").put(ii)}))}queueDom(ii,ui,Ui){this.write(["recordings","dom","domTail"],(ei=>{ei.objectStore("recordings").put(ii),ei.objectStore("dom").put(ui),ei.objectStore("domTail").delete(Oi(ui.recordingId,Ui))}),(ei=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ui.sequence}; a closing tab may lose it.`,ei),this.write(["recordings","domTail"],(ei=>{ei.objectStore("recordings").put(ii),ei.objectStore("domTail").delete(Oi(ui.recordingId,Ui))}))}))}putDomTail(ii){this.tailRecordings.add(ii.recordingId),this.write(["domTail"],(ui=>{ui.objectStore("domTail").put(ii)}))}removeDomTail(ii,ui){this.write(["domTail"],(Ui=>{Ui.objectStore("domTail").delete(Oi(ii,ui))}))}removeDom(ii,ui){this.write(["dom"],(Ui=>{Ui.objectStore("dom").delete([ii,ui])}))}putTimeline(ii){this.write(["timeline"],(ui=>{ui.objectStore("timeline").put(ii)}))}removeTimeline(ii,ui){0!==ui.length&&this.write(["timeline"],(Ui=>{const ei=Ui.objectStore("timeline");for(const Ri of ui)ei.delete([ii,Ri])}))}async listRecordings(){const ii=await this.open();return await Yi(ii.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(ii){const ui=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Ui=si(ii.recordingId),ei=ii=>Yi(ui.objectStore(ii).getAll(Ui)),[Ri,Wi,mi,li,Gi,Ii,vi,Si]=await Promise.all([ei("videoHeaders"),ei("videoChunks"),ei("videoSequences"),ei("videoProgress"),ei("telemetry"),ei("dom"),ei("domTail"),ei("timeline")]);return{recording:ii,telemetry:Gi,dom:Ii,domTails:vi,timeline:Si,video:Ri.map((ii=>{var ui,Ui,ei;return{header:ii,sequence:null!==(ui=null===(Ui=mi.find((ui=>ui.segmentId===ii.segmentId)))||void 0===Ui?void 0:Ui.sequence)&&void 0!==ui?ui:null,progress:null!==(ei=li.find((ui=>ui.segmentId===ii.segmentId)))&&void 0!==ei?ei:null,chunks:Wi.filter((ui=>ui.segmentId===ii.segmentId))}}))}}async deleteRecording(ii){const ui=(await this.open()).transaction([...zi],"readwrite");ui.objectStore("recordings").delete(ii);for(const Ui of zi.slice(1))ui.objectStore(Ui).delete(si(ii));await di(ui)}async forgetSent(ii,ui){const Ui=(await this.open()).transaction([...zi],"readwrite"),{recordingId:ei}=ii;Ui.objectStore("recordings").put(ii);for(const Ri of ui.videoSegmentIds)Ui.objectStore("videoHeaders").delete([ei,Ri]),Ui.objectStore("videoChunks").delete(Oi(ei,Ri)),Ui.objectStore("videoSequences").delete([ei,Ri]),Ui.objectStore("videoProgress").delete([ei,Ri]);for(const Ri of ui.telemetrySequences)Ui.objectStore("telemetry").delete([ei,Ri]);for(const Ri of ui.domSequences)Ui.objectStore("dom").delete([ei,Ri]);for(const Ri of ui.domTailChunks)Ui.objectStore("domTail").delete(Oi(ei,Ri));for(const Ri of ui.timelineUuids)Ui.objectStore("timeline").delete([ei,Ri]);await di(Ui)}write(ii,ui){let Ui=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ii=>{this.fail(ii)};if(this.failed)return;const ei=ei=>{try{var Ri;const Wi=ei.transaction(ii,"readwrite");ui(Wi),null===(Ri=Wi.commit)||void 0===Ri||Ri.call(Wi),di(Wi).catch(Ui)}catch(Wi){Ui(Wi)}};null===this.db?this.open().then(ei,(ii=>{this.fail(ii)})):ei(this.db)}fail(ii){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",ii),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const ii=ii=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",ii)};try{const ui=this.db.transaction(["domTail"],"readwrite");for(const ii of this.tailRecordings)ui.objectStore("domTail").delete(si(ii));di(ui).catch(ii)}catch(ui){ii(ui)}}open(){return this.opening??=new Promise(((ii,ui)=>{const Ui=indexedDB.open(Qi,5);Ui.onupgradeneeded=ii=>{const ui=Ui.result;ii.oldVersion<1&&(ui.createObjectStore("recordings",{keyPath:"recordingId"}),ui.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ui.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ui.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ui.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),ii.oldVersion<2&&ui.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),ii.oldVersion<3&&ui.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),ii.oldVersion<4&&ui.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),ui.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let ei=!1;Ui.onblocked=()=>{ei=!0,ui(new Error("An older tab holds the upload journal at an earlier version"))},Ui.onsuccess=()=>{ei?Ui.result.close():(this.db=Ui.result,this.db.onversionchange=()=>{var ii;this.dropTails(),null===(ii=this.db)||void 0===ii||ii.close(),this.db=null,this.opening=null},ii(Ui.result))},Ui.onerror=()=>{ui(Ui.error)}})),this.opening}}const Ti=.56,qi=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:Ti},{fpsScale:.5,areaScale:Ti},{fpsScale:1/3,areaScale:Ti},{fpsScale:1/6,areaScale:Ti},{fpsScale:0,areaScale:Ti}];function gi(ii,ui){const{maxFps:Ui,maxMacroblocks:ei}=ii;return{maxFps:Math.max(Math.min(2,Ui),Math.round(Ui*ui.fpsScale)),maxMacroblocks:Math.max(Math.min(510,ei),Math.floor(ei*ui.areaScale))}}class ri{constructor(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:qi.length-1;this.lowestLevel=ii,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return qi[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(ii){this.firstSampleMs??=ii.nowMs;const ui=null!==ii.pingMs&&ii.pingMs>300,Ui=ii.nowMs-this.firstSampleMs>=3e4;Ui&&(null!==ii.gameFps&&ii.gameFps<24||ui)?this.gameStrugglingSinceMs??=ii.nowMs:this.gameStrugglingSinceMs=null,Ui&&ii.encoderBackpressureDrops>0?this.backpressureSinceMs??=ii.nowMs:this.backpressureSinceMs=null;const ei=null!==this.backpressureSinceMs&&ii.nowMs-this.backpressureSinceMs>=3e3,Ri=ei||null!==this.gameStrugglingSinceMs&&ii.nowMs-this.gameStrugglingSinceMs>=1e4,Wi=this.steppedDownForGameFps?45:24,mi=0===ii.encoderBackpressureDrops&&!ui&&(null===ii.gameFps||ii.gameFps>=Wi);return Ri?(this.healthySinceMs=null,this.level<this.lowestLevel&&ii.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=ii.nowMs,this.lastChangeReason=ei?"encoderBackpressure":ui?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):mi&&0!==this.level?(this.healthySinceMs??=ii.nowMs,ii.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=ii.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ki(ii,ui){return ii.width===ui.width&&ii.height===ui.height}function ji(ii){return Math.max(2,2*Math.floor(ii/2))}function ni(ii){return Math.ceil(ii.width/16)*Math.ceil(ii.height/16)}function Vi(ii,ui,Ui){const ei=ii.bitrate*ni(ui)/ii.maxMacroblocks;return Ui*Math.min(ii.bitrate,Math.max(ii.minBitrate,ei/Ui))}class Hi{constructor(ii){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/ii}setMaxFps(ii){const ui=1e3/ii;this.nextDueMs+=ui-this.intervalMs,this.intervalMs=ui}shouldKeep(ii){return!(ii<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=ii-this.nextDueMs>this.intervalMs?ii+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const Ei=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],fi=["variable","constant"],Ni=["realtime","quality"],yi=["quality","realtime"];class Ki{constructor(){this.canvas=null,this.context=null}scale(ii,ui){if(ii.displayWidth===ui.width&&ii.displayHeight===ui.height)return ii;return this.contextFor(ui).drawImage(ii,0,0,ui.width,ui.height),new VideoFrame(this.canvas,{timestamp:ii.timestamp,alpha:"discard"})}contextFor(ii){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(ii.width,ii.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===ii.width&&this.canvas.height===ii.height||(this.canvas.width=ii.width,this.canvas.height=ii.height),this.context}}function ci(ii){if(!ii)throw new Error("Assertion failed.")}const oi=Math.PI/180,Fi=(Math.PI,[1,0,0,0,1,0,0,0,1]),xi=ii=>{const ui=ii*oi,Ui=Math.round(Math.cos(ui)),ei=Math.round(Math.sin(ui));return[Ui,ei,0,-ei,Ui,0,0,0,1]},ai=(ii,ui)=>[1,0,0,0,1,0,ii,ui,1],Ai=(ii,ui)=>{const Ui=new Array(9);for(let ei=0;ei<3;ei++)for(let Ri=0;Ri<3;Ri++)Ui[3*ei+Ri]=ii[3*ei]*ui[Ri]+ii[3*ei+1]*ui[3+Ri]+ii[3*ei+2]*ui[6+Ri];return Ui},Mi=ii=>ii&&ii[ii.length-1],bi=ii=>ii>=0&&ii<2**32,Ji=ii=>{let ui=0;for(;0===ii.readBits(1)&&ui<32;)ui++;if(ui>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ui)-1+ii.readBits(ui)},wi=ii=>{const ui=Ji(ii);return 0===(1&ui)?-(ui>>1):ui+1>>1},Bi=ii=>ii.constructor===Uint8Array?ii:ArrayBuffer.isView(ii)?new Uint8Array(ii.buffer,ii.byteOffset,ii.byteLength):new Uint8Array(ii),Li=ii=>ii.constructor===DataView?ii:ArrayBuffer.isView(ii)?new DataView(ii.buffer,ii.byteOffset,ii.byteLength):new DataView(ii),Ci="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ui=new Uint8Array(3*ii.length);let Ui=0;for(let ei=0;ei<ii.length;ei++){let Ri=ii.charCodeAt(ei);if(Ri<128)ui[Ui++]=Ri;else if(Ri<2048)ui[Ui++]=192|Ri>>6,ui[Ui++]=128|63&Ri;else if(Ri<55296||Ri>57343)ui[Ui++]=224|Ri>>12,ui[Ui++]=128|Ri>>6&63,ui[Ui++]=128|63&Ri;else{const Wi=ei+1<ii.length?ii.charCodeAt(ei+1):0;Ri<56320&&Wi>=56320&&Wi<=57343?(Ri=65536+(Ri-55296<<10)+(Wi-56320),ei++,ui[Ui++]=240|Ri>>18,ui[Ui++]=128|Ri>>12&63,ui[Ui++]=128|Ri>>6&63,ui[Ui++]=128|63&Ri):(ui[Ui++]=239,ui[Ui++]=191,ui[Ui++]=189)}}return ui.slice(0,Ui)}},iu=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Ci),uu={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Uu={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},eu={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Ru=ii=>!ii||null==ii.primaries&&null==ii.transfer&&null==ii.matrix&&null==ii.fullRange,Wu=ii=>ii instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&ii instanceof SharedArrayBuffer||ArrayBuffer.isView(ii);class mu{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let ii;const ui=new Promise((ui=>{let Ui=!1;ii=()=>{Ui||(ui(),this.pending--,Ui=!0)}})),Ui=this.currentPromise;return this.currentPromise=ui,this.pending++,await Ui,ii}}const lu=()=>{let ii,ui;return{promise:new Promise(((Ui,ei)=>{ii=Ui,ui=ei})),resolve:ii,reject:ui}},Gu=ii=>{throw new Error(`Unexpected value: ${ii}`)},Iu=(ii,ui,Ui,ei)=>{Ui>>>=0,Ui&=16777215,ei?(ii.setUint8(ui,255&Ui),ii.setUint8(ui+1,Ui>>>8&255),ii.setUint8(ui+2,Ui>>>16&255)):(ii.setUint8(ui,Ui>>>16&255),ii.setUint8(ui+1,Ui>>>8&255),ii.setUint8(ui+2,255&Ui))},vu="und",Su=ii=>{let ui=0;for(;0!==ii;)ii&=ii-1,ui++;return ui},Pu=/^[a-z]{3}$/,Du=1e6*(1+Number.EPSILON);const Zu=(async()=>{})().constructor,Xu=ii=>ii instanceof Zu||ii instanceof Promise||"function"===typeof ii?.then,Qu=function*(ii){for(const ui in ii){const Ui=ii[ui];void 0!==Ui&&(yield{key:ui,value:Ui})}},zu=ii=>"number"===typeof ii&&!Number.isNaN(ii),Yu=ii=>{ci(Number.isInteger(ii.num)),ci(Number.isInteger(ii.den)),ci(0!==ii.den);let ui=Math.abs(ii.num),Ui=Math.abs(ii.den);for(;0!==Ui;){const ii=ui%Ui;ui=Ui,Ui=ii}const ei=ui||1;return{num:ii.num/ei,den:ii.den/ei}};new Map,new Map;const du=ii=>Array.isArray(ii)?ii:[ii];class su{constructor(){this._listeners=new Map}on(ii,ui,Ui){this._listeners.has(ii)||this._listeners.set(ii,new Set);const ei={fn:ui,once:Ui?.once??!1};return this._listeners.get(ii).add(ei),()=>{this._listeners.get(ii)?.delete(ei)}}_emit(){for(var ii=arguments.length,ui=new Array(ii),Ui=0;Ui<ii;Ui++)ui[Ui]=arguments[Ui];const[ei,Ri]=ui,Wi=this._listeners.get(ei);if(Wi)for(const li of Wi){try{li.fn(Ri)}catch(mi){console.error(mi)}li.once&&Wi.delete(li)}}}const Ou=ii=>null!==ii&&"object"===typeof ii&&Object.getPrototypeOf(ii)===Object.prototype&&Object.values(ii).every((ii=>"string"===typeof ii));class tu{constructor(ii,ui){if(this.data=ii,this.mimeType=ui,!(ii instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ui)throw new TypeError("mimeType must be a string.")}}class Tu{constructor(ii,ui,Ui,ei){if(this.data=ii,this.mimeType=ui,this.name=Ui,this.description=ei,!(ii instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ui&&"string"!==typeof ui)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Ui&&"string"!==typeof Ui)throw new TypeError("name, when provided, must be a string.");if(void 0!==ei&&"string"!==typeof ei)throw new TypeError("description, when provided, must be a string.")}}class qu{constructor(ii){this.bytes=ii,this.pos=0}seekToByte(ii){this.pos=8*ii}readBit(){const ii=Math.floor(this.pos/8),ui=this.bytes[ii]??0,Ui=7-(7&this.pos),ei=(ui&1<<Ui)>>Ui;return this.pos++,ei}readBits(ii){if(1===ii)return this.readBit();let ui=0;for(let Ui=0;Ui<ii;Ui++)ui<<=1,ui|=this.readBit();return ui}writeBits(ii,ui){const Ui=this.pos+ii;for(let ei=this.pos;ei<Ui;ei++){const ii=Math.floor(ei/8);let Ri=this.bytes[ii];const Wi=7-(7&ei);Ri&=~(1<<Wi),Ri|=(ui&1<<Ui-ei-1)>>Ui-ei-1<<Wi,this.bytes[ii]=Ri}this.pos=Ui}copyBits(ii,ui){let Ui=0;for(;Ui<ii-7;Ui+=8)this.writeBits(8,ui.readBits(8));const ei=ii-Ui;ei>0&&this.writeBits(ei,ui.readBits(ei))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const ii=this.pos/8,ui=this.bytes[ii]??0;return this.pos+=8,ui}skipBits(ii){this.pos+=ii}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const ii=new qu(this.bytes);return ii.pos=this.pos,ii}}const hu=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],gu=[-1,1,2,3,4,5,6,8],ru=ii=>{const ui=5===ii.objectType||29===ii.objectType,Ui=29===ii.objectType,ei=ui?ii.outputSampleRate/2:ii.outputSampleRate,Ri=Ui?1:ii.outputNumberOfChannels,Wi=gu.indexOf(Ri);if(-1===Wi)throw new TypeError(`Unsupported number of channels: ${ii.outputNumberOfChannels}`);let mi=16;ii.objectType>=32&&(mi+=6),15===nu(ei)&&(mi+=24),ui&&(mi+=9,15===nu(ii.outputSampleRate)&&(mi+=24));const li=Math.ceil(mi/8),Gi=new Uint8Array(li),Ii=new qu(Gi);return ku(Ii,ii.objectType),ju(Ii,ei),Ii.writeBits(4,Wi),ui&&(ju(Ii,ii.outputSampleRate),ku(Ii,2)),Ii.writeBits(3,0),Gi},ku=(ii,ui)=>{ui<32?ii.writeBits(5,ui):(ii.writeBits(5,31),ii.writeBits(6,ui-32))},ju=(ii,ui)=>{const Ui=nu(ui);ii.writeBits(4,Ui),15===Ui&&ii.writeBits(24,ui)},nu=ii=>{const ui=hu.indexOf(ii);return-1===ui?15:ui};var Vu;!function(ii){ii[ii.Silent=0]="Silent",ii[ii.Errors=1]="Errors",ii[ii.Warnings=2]="Warnings",ii[ii.Info=3]="Info"}(Vu||(Vu={}));class Hu{constructor(){}static get level(){return Hu._level}static set level(ii){if(ii!==Vu.Silent&&ii!==Vu.Errors&&ii!==Vu.Warnings&&ii!==Vu.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Hu._level=ii}static get _emitter(){return Hu._emitterInstance??=new su}static on(ii,ui,Ui){return Hu._emitter.on(ii,ui,Ui)}static _error(){for(var ii=arguments.length,ui=new Array(ii),Ui=0;Ui<ii;Ui++)ui[Ui]=arguments[Ui];Hu._emitter._emit("error",ui),Hu._level>=Vu.Errors&&console.error(...ui)}static _warn(){for(var ii=arguments.length,ui=new Array(ii),Ui=0;Ui<ii;Ui++)ui[Ui]=arguments[Ui];Hu._emitter._emit("warn",ui),Hu._level>=Vu.Warnings&&console.warn(...ui)}static _info(){for(var ii=arguments.length,ui=new Array(ii),Ui=0;Ui<ii;Ui++)ui[Ui]=arguments[Ui];Hu._emitter._emit("info",ui),Hu._level>=Vu.Info&&console.info(...ui)}}Hu._level=Vu.Info,Hu._emitterInstance=null;const Eu=[48e3,44100,32e3],fu=[24e3,22050,16e3],Nu="Mediabunny v1.61.3";var yu,Ku;!function(ii){ii[ii.NON_IDR_SLICE=1]="NON_IDR_SLICE",ii[ii.SLICE_DPA=2]="SLICE_DPA",ii[ii.SLICE_DPB=3]="SLICE_DPB",ii[ii.SLICE_DPC=4]="SLICE_DPC",ii[ii.IDR=5]="IDR",ii[ii.SEI=6]="SEI",ii[ii.SPS=7]="SPS",ii[ii.PPS=8]="PPS",ii[ii.AUD=9]="AUD",ii[ii.SPS_EXT=13]="SPS_EXT"}(yu||(yu={})),function(ii){ii[ii.RASL_N=8]="RASL_N",ii[ii.RASL_R=9]="RASL_R",ii[ii.BLA_W_LP=16]="BLA_W_LP",ii[ii.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",ii[ii.VPS_NUT=32]="VPS_NUT",ii[ii.SPS_NUT=33]="SPS_NUT",ii[ii.PPS_NUT=34]="PPS_NUT",ii[ii.AUD_NUT=35]="AUD_NUT",ii[ii.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",ii[ii.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Ku||(Ku={}));const cu=function*(ii){let ui=0,Ui=-1;for(;ui<ii.length-2;){const ei=ii.indexOf(0,ui);if(-1===ei||ei>=ii.length-2)break;ui=ei;let Ri=0;ui+3<ii.length&&0===ii[ui+1]&&0===ii[ui+2]&&1===ii[ui+3]?Ri=4:0===ii[ui+1]&&1===ii[ui+2]&&(Ri=3),0!==Ri?(-1!==Ui&&ui>Ui&&(yield{offset:Ui,length:ui-Ui}),Ui=ui+Ri,ui=Ui):ui++}-1!==Ui&&Ui<ii.length&&(yield{offset:Ui,length:ii.length-Ui})},ou=ii=>31&ii,Fu=ii=>{const ui=[],Ui=ii.length;for(let ei=0;ei<Ui;ei++)ei+2<Ui&&0===ii[ei]&&0===ii[ei+1]&&3===ii[ei+2]?(ui.push(0,0),ei+=2):ui.push(ii[ei]);return new Uint8Array(ui)},xu=(new Uint8Array([0,0,0,1]),(ii,ui)=>{const Ui=ii.reduce(((ii,Ui)=>ii+ui+Ui.byteLength),0),ei=new Uint8Array(Ui);let Ri=0;for(const Wi of ii){const ii=new DataView(ei.buffer,ei.byteOffset,ei.byteLength);switch(ui){case 1:ii.setUint8(Ri,Wi.byteLength);break;case 2:ii.setUint16(Ri,Wi.byteLength,!1);break;case 3:Iu(ii,Ri,Wi.byteLength,!1);break;case 4:ii.setUint32(Ri,Wi.byteLength,!1)}Ri+=ui,ei.set(Wi,Ri),Ri+=Wi.byteLength}return ei}),au=ii=>{try{const ui=[],Ui=[],ei=[];for(const li of cu(ii)){const Ri=ii.subarray(li.offset,li.offset+li.length),Wi=ou(Ri[0]);Wi===yu.SPS?ui.push(Ri):Wi===yu.PPS?Ui.push(Ri):Wi===yu.SPS_EXT&&ei.push(Ri)}if(0===ui.length)return null;if(0===Ui.length)return null;const Ri=ui[0],Wi=Mu(Ri);ci(null!==Wi);const mi=100===Wi.profileIdc||110===Wi.profileIdc||122===Wi.profileIdc||144===Wi.profileIdc;return{configurationVersion:1,avcProfileIndication:Wi.profileIdc,profileCompatibility:Wi.constraintFlags,avcLevelIndication:Wi.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ui,pictureParameterSets:Ui,chromaFormat:mi?Wi.chromaFormatIdc:null,bitDepthLumaMinus8:mi?Wi.bitDepthLumaMinus8:null,bitDepthChromaMinus8:mi?Wi.bitDepthChromaMinus8:null,sequenceParameterSetExt:mi?ei:null}}catch(ui){return Hu._error("Error building AVC Decoder Configuration Record:",ui),null}},Au={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Mu=ii=>{try{const ui=Fu(ii),Ui=new qu(ui);Ui.skipBits(1),Ui.skipBits(2);if(7!==Ui.readBits(5))return null;const ei=Ui.readAlignedByte(),Ri=Ui.readAlignedByte(),Wi=Ui.readAlignedByte();Ji(Ui);let mi=1,li=0,Gi=0,Ii=0;if(100===ei||110===ei||122===ei||244===ei||44===ei||83===ei||86===ei||118===ei||128===ei){mi=Ji(Ui),3===mi&&(Ii=Ui.readBits(1)),li=Ji(Ui),Gi=Ji(Ui),Ui.skipBits(1);if(Ui.readBits(1))for(let ii=0;ii<(3!==mi?8:12);ii++){if(Ui.readBits(1)){const ui=ii<6?16:64;let ei=8,Ri=8;for(let ii=0;ii<ui;ii++){if(0!==Ri){Ri=(ei+wi(Ui)+256)%256}ei=0===Ri?ei:Ri}}}}Ji(Ui);const vi=Ji(Ui);if(0===vi)Ji(Ui);else if(1===vi){Ui.skipBits(1),wi(Ui),wi(Ui);const ii=Ji(Ui);for(let ui=0;ui<ii;ui++)wi(Ui)}Ji(Ui),Ui.skipBits(1);const Si=Ji(Ui),Pi=Ji(Ui),Di=16*(Si+1),Zi=16*(Pi+1);let Xi=Di,Qi=Zi;const zi=Ui.readBits(1);zi||Ui.skipBits(1),Ui.skipBits(1);if(Ui.readBits(1)){const ii=Ji(Ui),ui=Ji(Ui),ei=Ji(Ui),Ri=Ji(Ui);let Wi,li;if(0===(0===Ii?mi:0))Wi=1,li=2-zi;else{Wi=3===mi?1:2,li=(1===mi?2:1)*(2-zi)}Xi-=Wi*(ii+ui),Qi-=li*(ei+Ri)}let Yi=2,di=2,si=2,Oi=0,ti={num:1,den:1},Ti=null,qi=null,gi=null,ri=null;const ki=Ui.pos;if(Ui.readBits(1)){if(Ui.readBits(1)){const ii=Ui.readBits(8);if(255===ii)ti={num:Ui.readBits(16),den:Ui.readBits(16)};else{const ui=Au[ii];ui&&(ti=ui)}}Ui.readBits(1)&&Ui.skipBits(1);if(Ui.readBits(1)){Ui.skipBits(3),Oi=Ui.readBits(1);Ui.readBits(1)&&(Yi=Ui.readBits(8),di=Ui.readBits(8),si=Ui.readBits(8))}Ui.readBits(1)&&(Ji(Ui),Ji(Ui));Ui.readBits(1)&&(Ui.skipBits(32),Ui.skipBits(32),Ui.skipBits(1));const ii=Ui.readBits(1);ii&&bu(Ui);const ui=Ui.readBits(1);ui&&bu(Ui),(ii||ui)&&Ui.skipBits(1),Ui.skipBits(1),gi=Ui.pos,ri=Ui.readBits(1),ri&&(Ui.skipBits(1),Ji(Ui),Ji(Ui),Ji(Ui),Ji(Ui),Ti=Ji(Ui),qi=Ji(Ui))}if(null===Ti){ci(null===qi);if(44!==ei&&86!==ei&&100!==ei&&110!==ei&&122!==ei&&244!==ei||!(16&Ri)){const ii=Si+1,ui=(2-zi)*(Pi+1),Ui=qU.find((ii=>ii.level>=Wi))??Mi(qU),ei=Math.min(Math.floor(Ui.maxDpbMbs/(ii*ui)),16);Ti=ei,qi=ei}else Ti=0,qi=0}return ci(null!==qi),{emulationUnpreventedBytes:ui,profileIdc:ei,constraintFlags:Ri,levelIdc:Wi,frameMbsOnlyFlag:zi,chromaFormatIdc:mi,bitDepthLumaMinus8:li,bitDepthChromaMinus8:Gi,codedWidth:Di,codedHeight:Zi,displayWidth:Xi,displayHeight:Qi,pixelAspectRatio:ti,colourPrimaries:Yi,matrixCoefficients:si,transferCharacteristics:di,fullRangeFlag:Oi,numReorderFrames:Ti,maxDecFrameBuffering:qi,vuiParametersFlagBitOffset:ki,bitstreamRestrictionFlagBitOffset:gi,bitstreamRestrictionFlag:ri}}catch(ui){return Hu._error("Error parsing AVC SPS:",ui),null}},bu=ii=>{const ui=Ji(ii);ii.skipBits(4),ii.skipBits(4);for(let Ui=0;Ui<=ui;Ui++)Ji(ii),Ji(ii),ii.skipBits(1);ii.skipBits(5),ii.skipBits(5),ii.skipBits(5),ii.skipBits(5)},Ju=ii=>ii>>1&63,wu=ii=>{try{const ui=[],Ui=[],ei=[],Ri=[];for(const Gi of cu(ii)){const Wi=ii.subarray(Gi.offset,Gi.offset+Gi.length),mi=Ju(Wi[0]);mi===Ku.VPS_NUT?ui.push(Wi):mi===Ku.SPS_NUT?Ui.push(Wi):mi===Ku.PPS_NUT?ei.push(Wi):mi!==Ku.PREFIX_SEI_NUT&&mi!==Ku.SUFFIX_SEI_NUT||Ri.push(Wi)}if(0===Ui.length||0===ei.length)return null;const Wi=(ii=>{try{const ui=new qu(Fu(ii));ui.skipBits(16),ui.readBits(4);const Ui=ui.readBits(3),ei=ui.readBits(1),{general_profile_space:Ri,general_tier_flag:Wi,general_profile_idc:mi,general_profile_compatibility_flags:li,general_constraint_indicator_flags:Gi,general_level_idc:Ii}=Bu(ui,Ui);Ji(ui);const vi=Ji(ui);let Si=0;3===vi&&(Si=ui.readBits(1));const Pi=Ji(ui),Di=Ji(ui);let Zi=Pi,Xi=Di;if(ui.readBits(1)){const ii=Ji(ui),Ui=Ji(ui),ei=Ji(ui),Ri=Ji(ui);let Wi=1,mi=1;const li=0===Si?vi:0;1===li?(Wi=2,mi=2):2===li&&(Wi=2,mi=1),Zi-=(ii+Ui)*Wi,Xi-=(ei+Ri)*mi}const Qi=Ji(ui),zi=Ji(ui);Ji(ui);const Yi=ui.readBits(1);let di=0;for(let ii=Yi?0:Ui;ii<=Ui;ii++)Ji(ui),di=Ji(ui),Ji(ui);Ji(ui),Ji(ui),Ji(ui),Ji(ui),Ji(ui),Ji(ui),ui.readBits(1)&&ui.readBits(1)&&pu(ui),ui.skipBits(1),ui.skipBits(1),ui.readBits(1)&&(ui.skipBits(4),ui.skipBits(4),Ji(ui),Ji(ui),ui.skipBits(1));const si=Ji(ui);if(Lu(ui,si),ui.readBits(1)){const ii=Ji(ui);for(let Ui=0;Ui<ii;Ui++)Ji(ui),ui.skipBits(1)}ui.skipBits(1),ui.skipBits(1);let Oi=2,ti=2,Ti=2,qi=0,gi=0,ri={num:1,den:1};if(ui.readBits(1)){const ii=iU(ui,Ui);ri=ii.pixelAspectRatio,Oi=ii.colourPrimaries,ti=ii.transferCharacteristics,Ti=ii.matrixCoefficients,qi=ii.fullRangeFlag,gi=ii.minSpatialSegmentationIdc}return{displayWidth:Zi,displayHeight:Xi,pixelAspectRatio:ri,colourPrimaries:Oi,transferCharacteristics:ti,matrixCoefficients:Ti,fullRangeFlag:qi,maxDecFrameBuffering:di+1,spsMaxSubLayersMinus1:Ui,spsTemporalIdNestingFlag:ei,generalProfileSpace:Ri,generalTierFlag:Wi,generalProfileIdc:mi,generalProfileCompatibilityFlags:li,generalConstraintIndicatorFlags:Gi,generalLevelIdc:Ii,chromaFormatIdc:vi,bitDepthLumaMinus8:Qi,bitDepthChromaMinus8:zi,minSpatialSegmentationIdc:gi}}catch(ui){return Hu._error("Error parsing HEVC SPS:",ui),null}})(Ui[0]);if(!Wi)return null;let mi=0;if(ei.length>0){const ii=ei[0],ui=new qu(Fu(ii));ui.skipBits(16),Ji(ui),Ji(ui),ui.skipBits(1),ui.skipBits(1),ui.skipBits(3),ui.skipBits(1),ui.skipBits(1),Ji(ui),Ji(ui),wi(ui),ui.skipBits(1),ui.skipBits(1),ui.readBits(1)&&Ji(ui),wi(ui),wi(ui),ui.skipBits(1),ui.skipBits(1),ui.skipBits(1),ui.skipBits(1);const Ui=ui.readBits(1),Ri=ui.readBits(1);mi=Ui||Ri?Ui&&!Ri?2:!Ui&&Ri?3:0:0}const li=[...ui.length?[{arrayCompleteness:1,nalUnitType:Ku.VPS_NUT,nalUnits:ui}]:[],...Ui.length?[{arrayCompleteness:1,nalUnitType:Ku.SPS_NUT,nalUnits:Ui}]:[],...ei.length?[{arrayCompleteness:1,nalUnitType:Ku.PPS_NUT,nalUnits:ei}]:[],...Ri.length?[{arrayCompleteness:1,nalUnitType:Ju(Ri[0][0]),nalUnits:Ri}]:[]];return{configurationVersion:1,generalProfileSpace:Wi.generalProfileSpace,generalTierFlag:Wi.generalTierFlag,generalProfileIdc:Wi.generalProfileIdc,generalProfileCompatibilityFlags:Wi.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Wi.generalConstraintIndicatorFlags,generalLevelIdc:Wi.generalLevelIdc,minSpatialSegmentationIdc:Wi.minSpatialSegmentationIdc,parallelismType:mi,chromaFormatIdc:Wi.chromaFormatIdc,bitDepthLumaMinus8:Wi.bitDepthLumaMinus8,bitDepthChromaMinus8:Wi.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Wi.spsMaxSubLayersMinus1+1,temporalIdNested:Wi.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:li}}catch(ui){return Hu._error("Error building HEVC Decoder Configuration Record:",ui),null}},Bu=(ii,ui)=>{const Ui=ii.readBits(2),ei=ii.readBits(1),Ri=ii.readBits(5);let Wi=0;for(let vi=0;vi<32;vi++)Wi=Wi<<1|ii.readBits(1);const mi=new Uint8Array(6);for(let vi=0;vi<6;vi++)mi[vi]=ii.readBits(8);const li=ii.readBits(8),Gi=[],Ii=[];for(let vi=0;vi<ui;vi++)Gi.push(ii.readBits(1)),Ii.push(ii.readBits(1));if(ui>0)for(let vi=ui;vi<8;vi++)ii.skipBits(2);for(let vi=0;vi<ui;vi++)Gi[vi]&&ii.skipBits(88),Ii[vi]&&ii.skipBits(8);return{general_profile_space:Ui,general_tier_flag:ei,general_profile_idc:Ri,general_profile_compatibility_flags:Wi,general_constraint_indicator_flags:mi,general_level_idc:li}},pu=ii=>{for(let ui=0;ui<4;ui++)for(let Ui=0;Ui<(3===ui?2:6);Ui++){if(ii.readBits(1)){const Ui=Math.min(64,1<<4+(ui<<1));ui>1&&wi(ii);for(let ui=0;ui<Ui;ui++)wi(ii)}else Ji(ii)}},Lu=(ii,ui)=>{const Ui=[];for(let ei=0;ei<ui;ei++)Ui[ei]=Cu(ii,ei,ui,Ui)},Cu=(ii,ui,Ui,ei)=>{let Ri=0,Wi=0,mi=0;if(0!==ui&&(Wi=ii.readBits(1)),Wi){if(ui===Ui){mi=ui-(Ji(ii)+1)}else mi=ui-1;ii.readBits(1),Ji(ii);const Wi=ei[mi]??0;for(let ui=0;ui<=Wi;ui++){ii.readBits(1)||ii.readBits(1)}Ri=ei[mi]}else{const ui=Ji(ii),Ui=Ji(ii);for(let ei=0;ei<ui;ei++)Ji(ii),ii.readBits(1);for(let ei=0;ei<Ui;ei++)Ji(ii),ii.readBits(1);Ri=ui+Ui}return Ri},iU=(ii,ui)=>{let Ui=2,ei=2,Ri=2,Wi=0,mi=0,li={num:1,den:1};if(ii.readBits(1)){const ui=ii.readBits(8);if(255===ui)li={num:ii.readBits(16),den:ii.readBits(16)};else{const ii=Au[ui];ii&&(li=ii)}}return ii.readBits(1)&&ii.readBits(1),ii.readBits(1)&&(ii.readBits(3),Wi=ii.readBits(1),ii.readBits(1)&&(Ui=ii.readBits(8),ei=ii.readBits(8),Ri=ii.readBits(8))),ii.readBits(1)&&(Ji(ii),Ji(ii)),ii.readBits(1),ii.readBits(1),ii.readBits(1),ii.readBits(1)&&(Ji(ii),Ji(ii),Ji(ii),Ji(ii)),ii.readBits(1)&&(ii.readBits(32),ii.readBits(32),ii.readBits(1)&&Ji(ii),ii.readBits(1)&&uU(ii,!0,ui)),ii.readBits(1)&&(ii.readBits(1),ii.readBits(1),ii.readBits(1),mi=Ji(ii),Ji(ii),Ji(ii),Ji(ii),Ji(ii)),{pixelAspectRatio:li,colourPrimaries:Ui,transferCharacteristics:ei,matrixCoefficients:Ri,fullRangeFlag:Wi,minSpatialSegmentationIdc:mi}},uU=(ii,ui,Ui)=>{let ei=!1,Ri=!1,Wi=!1;ui&&(ei=1===ii.readBits(1),Ri=1===ii.readBits(1),(ei||Ri)&&(Wi=1===ii.readBits(1),Wi&&(ii.readBits(8),ii.readBits(5),ii.readBits(1),ii.readBits(5)),ii.readBits(4),ii.readBits(4),Wi&&ii.readBits(4),ii.readBits(5),ii.readBits(5),ii.readBits(5)));for(let mi=0;mi<=Ui;mi++){let ui=!0;1===ii.readBits(1)||(ui=1===ii.readBits(1));let Ui=!1;ui?Ji(ii):Ui=1===ii.readBits(1);let mi=1;if(!Ui){mi=Ji(ii)+1}ei&&UU(ii,mi,Wi),Ri&&UU(ii,mi,Wi)}},UU=(ii,ui,Ui)=>{for(let ei=0;ei<ui;ei++)Ji(ii),Ji(ii),Ui&&(Ji(ii),Ji(ii)),ii.readBits(1)};var eU;!function(ii){ii[ii.audAllowed=0]="audAllowed",ii[ii.beforeFirstVcl=1]="beforeFirstVcl",ii[ii.afterFirstVcl=2]="afterFirstVcl",ii[ii.eoBitstreamAllowed=3]="eoBitstreamAllowed",ii[ii.noMoreDataAllowed=4]="noMoreDataAllowed"}(eU||(eU={}));const RU=ii=>{const ui=Li(ii),Ui=ui.getUint8(9),ei=ui.getUint16(10,!0),Ri=ui.getUint32(12,!0),Wi=ui.getInt16(16,!0),mi=ui.getUint8(18);let li=null;return mi&&(li=ii.subarray(19,21+Ui)),{outputChannelCount:Ui,preSkip:ei,inputSampleRate:Ri,outputGain:Wi,channelMappingFamily:mi,channelMappingTable:li}};var WU;!function(ii){ii[ii.STREAMINFO=0]="STREAMINFO",ii[ii.VORBIS_COMMENT=4]="VORBIS_COMMENT",ii[ii.PICTURE=6]="PICTURE"}(WU||(WU={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const mU=[1,2,3,6],lU=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],GU=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],IU=[16,16,20,20,0,24,24,0],vU=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],SU=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],PU=[32e3,44100,48e3,0],DU=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],ZU=[512,1024,2048,4096],XU=ii=>{const ui=QU(ii),Ui=Li(ii);let ei=ui?4*Math.ceil(ui.frameSize/4):0,Ri=null;for(;ei+4<=ii.length&&1683496997===Ui.getUint32(ei);){const ui=zU(ii.subarray(ei));if(!ui)break;Ri??=ui,ei+=ui.frameSize}if(ui)return{frameSize:Ri?ei:ui.frameSize,sampleRate:ui.sampleRate,numberOfChannels:ui.numberOfChannels,sampleCount:ui.sampleCount,channelLayout:ui.channelLayout,pcmResolution:ui.pcmResolution,bitRate:ui.bitRate,core:ui,hasExtensions:null!==Ri};if(!Ri?.asset)return null;const{asset:Wi}=Ri;return{frameSize:ei,sampleRate:Wi.sampleRate,numberOfChannels:Wi.numberOfChannels,sampleCount:Wi.sampleCount,channelLayout:Wi.channelLayout,pcmResolution:Wi.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},QU=ii=>{if(ii.length<18)return null;if(127!==ii[0]||254!==ii[1]||128!==ii[2]||1!==ii[3])return null;const ui=new qu(ii);if(ui.skipBits(32),ui.skipBits(1),31!==ui.readBits(5))return null;const Ui=ui.readBits(1),ei=ui.readBits(7)+1;if(ei%8!==0)return null;const Ri=ui.readBits(14)+1;if(Ri<96)return null;const Wi=ui.readBits(6);if(Wi>=vU.length)return null;const mi=lU[ui.readBits(4)];if(0===mi)return null;const li=GU[ui.readBits(5)];if(0!==ui.readBits(1))return null;ui.skipBits(4),ui.skipBits(5);const Gi=ui.readBits(2);if(3===Gi)return null;ui.skipBits(1),Ui&&ui.skipBits(16),ui.skipBits(7);const Ii=IU[ui.readBits(3)];if(0===Ii)return null;const vi=0!==Gi;return{frameSize:Ri,sampleRate:mi,numberOfChannels:vU[Wi]+(vi?1:0),sampleCount:32*ei,channelLayout:SU[Wi]|(vi?8:0),amode:Wi,lfePresent:vi,bitRate:li,pcmResolution:Ii}},zU=ii=>{if(ii.length<10)return null;if(100!==ii[0]||88!==ii[1]||32!==ii[2]||37!==ii[3])return null;const ui=new qu(ii);ui.skipBits(32),ui.skipBits(8);const Ui=ui.readBits(2),ei=ui.readBits(1),Ri=8+4*ei,Wi=16+4*ei;ui.skipBits(Ri);const mi=ui.readBits(Wi)+1,li={frameSize:mi,asset:null};if(!ui.readBits(1))return li;const Gi=PU[ui.readBits(2)],Ii=512*(ui.readBits(3)+1);ui.readBits(1)&&ui.skipBits(36);const vi=ui.readBits(3)+1,Si=ui.readBits(3)+1,Pi=[];for(let zi=0;zi<vi;zi++)Pi.push(ui.readBits(Ui+1));for(const zi of Pi)ui.skipBits(8*Su(zi));if(ui.readBits(1)){ui.skipBits(2);const ii=ui.readBits(2)+1<<2,Ui=ui.readBits(2)+1;ui.skipBits(Ui*ii)}for(let zi=0;zi<Si;zi++)ui.skipBits(Wi);ui.skipBits(9),ui.skipBits(3),ui.readBits(1)&&ui.skipBits(4),ui.readBits(1)&&ui.skipBits(24),ui.readBits(1)&&ui.skipBits(8*(ui.readBits(10)+1));const Di=ui.readBits(5)+1,Zi=DU[ui.readBits(4)],Xi=ui.readBits(8)+1;let Qi=0;if(ui.readBits(1)&&(Xi>2&&ui.skipBits(1),Xi>6&&ui.skipBits(1),ui.readBits(1))){const ii=ui.readBits(2)+1<<2;Qi=ui.readBits(ii)}return 0===Gi||ui.getBitsLeft()<0?li:{frameSize:mi,asset:{sampleRate:Zi,numberOfChannels:Xi,sampleCount:Math.round(Ii*Zi/Gi),channelLayout:Qi,pcmResolution:Di}}},YU=ii=>{const ui=new Uint8Array(20),Ui=Li(ui);Ui.setUint32(0,ii.sampleRate),Ui.setUint32(4,ii.bitRate),Ui.setUint32(8,ii.bitRate),ui[12]=ii.pcmResolution;const ei=ii.core&&!ii.hasExtensions?1:0,Ri=new qu(ui);return Ri.seekToByte(13),Ri.writeBits(2,Math.max(ZU.indexOf(ii.sampleCount),0)),Ri.writeBits(5,ei),Ri.writeBits(1,ii.core?.lfePresent?1:0),Ri.writeBits(6,ii.core?.amode??0),Ri.writeBits(14,ii.core?ii.core.frameSize-1:0),Ri.writeBits(1,0),Ri.writeBits(3,0),Ri.writeBits(16,ii.channelLayout),Ri.writeBits(1,0),Ri.writeBits(1,0),Ri.writeBits(1,0),Ri.writeBits(5,0),ui},dU=["avc","hevc","vp9","av1","vp8","prores"],sU=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],OU=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],tU=[...OU,...sU],TU=["webvtt"],qU=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],hU=["ap4x","ap4h","apch","apcn","apcs","apco"],gU=["dtsc","dtsh","dtsl","dtse"],rU=ii=>{const ui=ii.split("."),Ui=Number(ui[1]),ei=ui[2],Ri=(Ui<<5)+Number(ei.slice(0,-1)),Wi="H"===ei.slice(-1)?1:0,mi=Number(ui[3]);return[129,Ri,(Wi<<7)+((8===mi?0:1)<<6)+((12===mi?1:0)<<5)+((ui[4]?Number(ui[4]):0)<<4)+((ui[5]?Number(ui[5][0]):1)<<3)+((ui[5]?Number(ui[5][1]):1)<<2)+(ui[5]?Number(ui[5][2]):0),0]},kU=/^pcm-([usf])(\\d+)(be)?$/,jU=ii=>{if(ci(sU.includes(ii)),"ulaw"===ii)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===ii)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ui=kU.exec(ii);let Ui;ci(ui),Ui="u"===ui[1]?"unsigned":"s"===ui[1]?"signed":"float";return{dataType:Ui,sampleSize:Number(ui[2])/8,littleEndian:"be"!==ui[3],silentValue:"pcm-u8"===ii?128:0}},nU=ii=>ii.startsWith("avc1")||ii.startsWith("avc3")?"avc":ii.startsWith("hev1")||ii.startsWith("hvc1")?"hevc":"vp8"===ii?"vp8":ii.startsWith("vp09")?"vp9":ii.startsWith("av01")?"av1":hU.includes(ii)?"prores":"mp3"===ii||"mp4a.69"===ii||"mp4a.6B"===ii||"mp4a.6b"===ii||"mp4a.40.34"===ii?"mp3":ii.startsWith("mp4a.40.")||"mp4a.67"===ii?"aac":"opus"===ii||"Opus"===ii?"opus":"vorbis"===ii?"vorbis":"flac"===ii?"flac":"ac-3"===ii||"ac3"===ii?"ac3":"ec-3"===ii||"eac3"===ii?"eac3":gU.includes(ii)?"dts":"ulaw"===ii?"ulaw":"alaw"===ii?"alaw":kU.test(ii)?ii:"webvtt"===ii?"webvtt":null,VU=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...hU],HU=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,EU=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,fU=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,NU=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,yU=(ii,ui)=>{if(!ii)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof ii)throw new TypeError("Video chunk metadata must be an object.");if(!ii.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof ii.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof ii.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!VU.some((ui=>ii.decoderConfig.codec.startsWith(ui))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ii.decoderConfig.codedWidth)||ii.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(ii.decoderConfig.codedHeight)||ii.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==ii.decoderConfig.displayAspectWidth&&(!Number.isInteger(ii.decoderConfig.displayAspectWidth)||ii.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==ii.decoderConfig.displayAspectHeight&&(!Number.isInteger(ii.decoderConfig.displayAspectHeight)||ii.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==ii.decoderConfig.displayAspectWidth!==(void 0!==ii.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==ii.decoderConfig.description&&!Wu(ii.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==ii.decoderConfig.colorSpace){const{colorSpace:ui}=ii.decoderConfig;if("object"!==typeof ui)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Ui=Object.keys(uu);if(null!=ui.primaries&&!Ui.includes(ui.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ui.join(", ")}.`);const ei=Object.keys(Uu);if(null!=ui.transfer&&!ei.includes(ui.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${ei.join(", ")}.`);const Ri=Object.keys(eu);if(null!=ui.matrix&&!Ri.includes(ui.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Ri.join(", ")}.`);if(null!=ui.fullRange&&"boolean"!==typeof ui.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(ii.decoderConfig.codec.startsWith("avc1")||ii.decoderConfig.codec.startsWith("avc3")){if(!HU.test(ii.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(ii.decoderConfig.codec.startsWith("hev1")||ii.decoderConfig.codec.startsWith("hvc1")){if(!EU.test(ii.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(ii.decoderConfig.codec.startsWith("vp8")){if("vp8"!==ii.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(ii.decoderConfig.codec.startsWith("vp09")){if(!fU.test(ii.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(ii.decoderConfig.codec.startsWith("av01")){if(!NU.test(ii.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(hU.some((ui=>ii.decoderConfig.codec.startsWith(ui)))&&!hU.some((ui=>ii.decoderConfig.codec===ui)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${hU.join(", ")}.`);if(null!==ui&&nU(ii.decoderConfig.codec)!==ui)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${ii.decoderConfig.codec}\' does not fit to the track codec \'${ui}\'.`)},KU=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],cU=(ii,ui)=>{if(!ii)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof ii)throw new TypeError("Audio chunk metadata must be an object.");if(!ii.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof ii.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof ii.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!KU.some((ui=>ii.decoderConfig.codec.startsWith(ui))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(ii.decoderConfig.sampleRate)||ii.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(ii.decoderConfig.numberOfChannels)||ii.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==ii.decoderConfig.description&&!Wu(ii.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(ii.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==ii.decoderConfig.codec&&"mp4a.6B"!==ii.decoderConfig.codec&&"mp4a.6b"!==ii.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(ii.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(ii.decoderConfig.codec.startsWith("mp3")||ii.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==ii.decoderConfig.codec&&"mp4a.69"!==ii.decoderConfig.codec&&"mp4a.6B"!==ii.decoderConfig.codec&&"mp4a.6b"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(ii.decoderConfig.codec.startsWith("opus")){if("opus"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(ii.decoderConfig.description&&ii.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(ii.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!ii.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(ii.decoderConfig.codec.startsWith("flac")){if("flac"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ui=42;if(!ii.decoderConfig.description||ii.decoderConfig.description.byteLength<ui)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(ii.decoderConfig.codec.startsWith("ac-3")||ii.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(ii.decoderConfig.codec.startsWith("ec-3")||ii.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==ii.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(ii.decoderConfig.codec.startsWith("dts")){if(!gU.includes(ii.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${gU.join(", ")}.`)}else if((ii.decoderConfig.codec.startsWith("pcm")||ii.decoderConfig.codec.startsWith("ulaw")||ii.decoderConfig.codec.startsWith("alaw"))&&!sU.includes(ii.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${sU.join(", ")}).`);if(null!==ui&&nU(ii.decoderConfig.codec)!==ui)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${ii.decoderConfig.codec}\' does not fit to the track codec \'${ui}\'.`)},oU=ii=>{if(!ii)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof ii)throw new TypeError("Subtitle metadata must be an object.");if(!ii.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof ii.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof ii.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var FU;!function(ii){ii[ii.FrameCount=1]="FrameCount",ii[ii.FileSize=2]="FileSize",ii[ii.Toc=4]="Toc"}(FU||(FU={}));class xU{constructor(ii,ui,Ui,ei,Ri){this.bytes=ii,this.view=ui,this.offset=Ui,this.start=ei,this.end=Ri,this.bufferPos=ei-Ui}static tempFromBytes(ii){return new xU(ii,Li(ii),0,0,ii.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(ii){this.bufferPos=ii-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(ii){this.bufferPos+=ii}slice(ii){let ui=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-ii;if(ii<this.start||ii+ui>this.end)throw new RangeError("Slicing outside of original slice.");return new xU(this.bytes,this.view,this.offset,ii,ii+ui)}}const aU=(ii,ui)=>{if(ii.filePos<ii.start||ii.filePos+ui>ii.end)throw new RangeError(`Tried reading [${ii.filePos}, ${ii.filePos+ui}), but slice is [${ii.start}, ${ii.end}). This is likely an internal error, please report it alongside the file that caused it.`)},AU=(ii,ui)=>{aU(ii,ui);const Ui=ii.bytes.subarray(ii.bufferPos,ii.bufferPos+ui);return ii.bufferPos+=ui,Ui};var MU,bU;!function(ii){ii[ii.Unsynchronisation=128]="Unsynchronisation",ii[ii.ExtendedHeader=64]="ExtendedHeader",ii[ii.ExperimentalIndicator=32]="ExperimentalIndicator",ii[ii.Footer=16]="Footer"}(MU||(MU={})),function(ii){ii[ii.ISO_8859_1=0]="ISO_8859_1",ii[ii.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",ii[ii.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",ii[ii.UTF_8=3]="UTF_8"}(bU||(bU={}));class JU{constructor(ii){this.mutex=new mu,this.trackTimestampInfo=new WeakMap,this.output=ii}onTrackClose(ii){}validateTimestamp(ii,ui,Ui){let ei=this.trackTimestampInfo.get(ii);if(ei){if(Ui&&(ei.maxTimestampBeforeLastKeyPacket=ei.maxTimestamp),null!==ei.maxTimestampBeforeLastKeyPacket&&ui<ei.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ui}s, but largest timestamp is ${ei.maxTimestampBeforeLastKeyPacket}s.`);ei.maxTimestamp=Math.max(ei.maxTimestamp,ui)}else{if(!Ui)throw new Error("First packet must be a key packet.");ei={maxTimestamp:ui,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(ii,ei)}}}const wU=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const BU=ii=>{const ui=Math.floor(ii/36e5),Ui=Math.floor(ii%36e5/6e4),ei=Math.floor(ii%6e4/1e3),Ri=ii%1e3;return ui.toString().padStart(2,"0")+":"+Ui.toString().padStart(2,"0")+":"+ei.toString().padStart(2,"0")+"."+Ri.toString().padStart(3,"0")};class pU{constructor(ii){this.writer=ii,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(ii){this.helperView.setUint32(0,ii,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(ii){this.helperView.setUint32(0,Math.floor(ii/2**32),!1),this.helperView.setUint32(4,ii,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(ii){for(let ui=0;ui<ii.length;ui++)this.helperView.setUint8(ui%8,ii.charCodeAt(ui)),ui%8===7&&this.writer.write(this.helper);ii.length%8!==0&&this.writer.write(this.helper.subarray(0,ii.length%8))}writeBox(ii){if(this.offsets.set(ii,this.writer.getPos()),ii.contents&&!ii.children)this.writeBoxHeader(ii,ii.size??ii.contents.byteLength+8),this.writer.write(ii.contents);else{const ui=this.writer.getPos();if(this.writeBoxHeader(ii,0),ii.contents&&this.writer.write(ii.contents),ii.children)for(const Ri of ii.children)Ri&&this.writeBox(Ri);const Ui=this.writer.getPos(),ei=ii.size??Ui-ui;this.writer.seek(ui),this.writeBoxHeader(ii,ei),this.writer.seek(Ui)}}writeBoxHeader(ii,ui){this.writeU32(ii.largeSize?1:ui),this.writeAscii(ii.type),ii.largeSize&&this.writeU64(ui)}measureBoxHeader(ii){return 8+(ii.largeSize?8:0)}patchBox(ii){const ui=this.offsets.get(ii);ci(void 0!==ui);const Ui=this.writer.getPos();this.writer.seek(ui),this.writeBox(ii),this.writer.seek(Ui)}measureBox(ii){if(ii.contents&&!ii.children){return this.measureBoxHeader(ii)+ii.contents.byteLength}{let ui=this.measureBoxHeader(ii);if(ii.contents&&(ui+=ii.contents.byteLength),ii.children)for(const Ui of ii.children)Ui&&(ui+=this.measureBox(Ui));return ui}}}const LU=new Uint8Array(8),CU=new DataView(LU.buffer),ie=ii=>[(ii%256+256)%256],ue=ii=>(CU.setUint16(0,ii,!1),[LU[0],LU[1]]),Ue=ii=>(CU.setInt16(0,ii,!1),[LU[0],LU[1]]),ee=ii=>(CU.setUint32(0,ii,!1),[LU[1],LU[2],LU[3]]),Re=ii=>(CU.setUint32(0,ii,!1),[LU[0],LU[1],LU[2],LU[3]]),We=ii=>(CU.setInt32(0,ii,!1),[LU[0],LU[1],LU[2],LU[3]]),me=ii=>(CU.setUint32(0,Math.floor(ii/2**32),!1),CU.setUint32(4,ii,!1),[LU[0],LU[1],LU[2],LU[3],LU[4],LU[5],LU[6],LU[7]]),le=ii=>(CU.setInt32(0,Math.floor(ii/2**32),!1),CU.setUint32(4,ii,!1),[LU[0],LU[1],LU[2],LU[3],LU[4],LU[5],LU[6],LU[7]]),Ge=ii=>(CU.setInt16(0,256*ii,!1),[LU[0],LU[1]]),Ie=ii=>(CU.setInt32(0,65536*ii,!1),[LU[0],LU[1],LU[2],LU[3]]),ve=ii=>(CU.setInt32(0,2**30*ii,!1),[LU[0],LU[1],LU[2],LU[3]]),Se=(ii,ui)=>{const Ui=[];let ei=ii;do{let ii=127&ei;ei>>=7,Ui.length>0&&(ii|=128),Ui.push(ii),void 0!==ui&&ui--}while(ei>0||ui);return Ui.reverse()},Pe=function(ii){let ui=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Ui=Array(ii.length).fill(null).map(((ui,Ui)=>ii.charCodeAt(Ui)));return ui&&Ui.push(0),Ui},De=ii=>[Ie(ii[0]),Ie(ii[1]),ve(ii[2]),Ie(ii[3]),Ie(ii[4]),ve(ii[5]),Ie(ii[6]),Ie(ii[7]),ve(ii[8])],Ze=(ii,ui,Ui)=>({type:ii,contents:ui&&new Uint8Array(ui.flat(10)),children:Ui}),Xe=(ii,ui,Ui,ei,Ri)=>Ze(ii,[ie(ui),ee(Ui),ei??[]],Ri),Qe=()=>Ze("styp",[Pe("iso5"),Re(0),Pe("iso5"),Pe("iso6"),Pe("mp41"),Pe("cmfc"),Pe("dash")]),ze=(ii,ui)=>{const Ui=Math.max(0,ii.minWrittenTimestamp);let ei=Math.max(0,ii.maxWrittenEndTimestamp-Ui);return Number.isFinite(ei)||(ei=0),Xe("sidx",1,0,[Re(1),Re(JR),me(BR(Ui,JR)),me(0),ue(0),ue(1),Re(2147483647&ui),Re(BR(ei,JR)),Re(0)])},Ye=ii=>({type:"mdat",largeSize:ii}),de=ii=>Ze("moov",void 0,[se(ii.creationTime,ii.trackDatas),...ii.trackDatas.map((ui=>Oe(ui,ii.creationTime))),ii.isFragmented?GR(ii.trackDatas):null,tR(ii)]),se=(ii,ui)=>{const Ui=Math.max(0,...ui.map((ii=>Math.max(0,BR(pR(ii),JR)+BR(ii.startTimestampOffset??0,JR))))),ei=Math.max(0,...ui.map((ii=>ii.track.id)))+1,Ri=!bi(ii)||!bi(Ui),Wi=Ri?me:Re;return Xe("mvhd",+Ri,0,[Wi(ii),Wi(ii),Re(JR),Wi(Ui),Ie(1),Ge(1),Array(10).fill(0),De(Fi),Array(24).fill(0),Re(ei)])},Oe=(ii,ui)=>{const Ui=wR(ii),ei=null!==ii.startTimestampOffset&&0!==ii.startTimestampOffset;return Ze("trak",void 0,[te(ii,ui),ei?Te(ii):null,qe(ii,ui),void 0!==Ui.name?Ze("udta",void 0,[Ze("name",[...iu.encode(Ui.name)])]):null])},te=(ii,ui)=>{const Ui=Math.max(0,BR(pR(ii),JR)+BR(ii.startTimestampOffset??0,JR)),ei=!bi(ui)||!bi(Ui),Ri=ei?me:Re;let Wi;if("video"===ii.type&&ii.track.metadata.transformationMatrix)Wi=ii.track.metadata.transformationMatrix;else if("video"===ii.type){const{rotation:ui,flip:Ui}=ii.track.metadata;Wi=((ii,ui,Ui)=>{const[ei,Ri,,Wi,mi]=ii,li=Math.abs(ei)*ui+Math.abs(Wi)*Ui,Gi=Math.abs(Ri)*ui+Math.abs(mi)*Ui;return Ai(Ai(ai(-ui/2,-Ui/2),ii),ai(li/2,Gi/2))})(Ai(xi(ui??0),[Ui?-1:1,0,0,0,1,0,0,0,1]),ii.info.width,ii.info.height)}else Wi=Fi;let mi=2;!1!==ii.track.metadata.disposition?.default&&(mi|=1);const li="video"===ii.type?0:"audio"===ii.type?1:"subtitle"===ii.type?2:Gu(ii);return Xe("tkhd",+ei,mi,[Ri(ui),Ri(ui),Re(ii.track.id),Re(0),Ri(Ui),Array(8).fill(0),ue(0),ue(li),Ge("audio"===ii.type?1:0),ue(0),De(Wi),Ie("video"===ii.type?ii.info.width:0),Ie("video"===ii.type?ii.info.height:0)])},Te=ii=>{const ui=ii.startTimestampOffset;if(ci(null!==ui),ui>0){const Ui=BR(ui,JR),ei=BR(pR(ii),JR),Ri=!bi(Ui)||!bi(ei),Wi=Ri?me:Re,mi=Ri?le:We;return Ze("edts",void 0,[Xe("elst",Ri?1:0,0,[Re(2),Wi(Ui),mi(-1),Ie(1),Wi(ei),mi(0),Ie(1)])])}{const ei=BR(-ui,ii.timescale),Ri=Math.max(0,BR(pR(ii),JR)+BR(ui,JR)),Wi=!((Ui=ei)>=-(2**31)&&Ui<2**31)||!bi(Ri),mi=Wi?me:Re,li=Wi?le:We;return Ze("edts",void 0,[Xe("elst",Wi?1:0,0,[Re(1),mi(Ri),li(ei),Ie(1)])])}var Ui},qe=(ii,ui)=>Ze("mdia",void 0,[he(ii,ui),ke(!0,ge[ii.type],re[ii.type]),je(ii)]),he=(ii,ui)=>{const Ui=BR(pR(ii),ii.timescale),ei=!bi(ui)||!bi(Ui),Ri=ei?me:Re;return Xe("mdhd",+ei,0,[Ri(ui),Ri(ui),Re(ii.timescale),Ri(Ui),ue(yR(ii.track.metadata.languageCode??vu)),ue(0)])},ge={video:"vide",audio:"soun",subtitle:"text"},re={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},ke=function(ii,ui,Ui){let ei=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Xe("hdlr",0,0,[ii?Pe("mhlr"):Re(0),Pe(ui),Pe(ei),Re(0),Re(0),Pe(Ui,!0)])},je=ii=>Ze("minf",void 0,[ne[ii.type](),Ve(),fe(ii)]),ne={video:()=>Xe("vmhd",0,1,[ue(0),ue(0),ue(0),ue(0)]),audio:()=>Xe("smhd",0,0,[ue(0),ue(0)]),subtitle:()=>Xe("nmhd",0,0)},Ve=()=>Ze("dinf",void 0,[He()]),He=()=>Xe("dref",0,0,[Re(1)],[Ee()]),Ee=()=>Xe("url ",0,1),fe=ii=>{const ui=ii.compositionTimeOffsetTable.length>1||ii.compositionTimeOffsetTable.some((ii=>0!==ii.sampleCompositionTimeOffset));return Ze("stbl",void 0,[Ne(ii),uR(ii),ui?mR(ii):null,ui?lR(ii):null,eR(ii),RR(ii),WR(ii),UR(ii)])},Ne=ii=>{let ui;if("video"===ii.type)ui=ye(nR(ii.track.source._codec,ii.info.decoderConfig.codec),ii);else if("audio"===ii.type){const Ui=HR(ii.track.source._codec,ii.info.decoderConfig.codec,ii.muxer.isQuickTime);ci(Ui),ui=xe(Ui,ii)}else"subtitle"===ii.type&&(ui=iR(fR[ii.track.source._codec],ii));return ci(ui),Xe("stsd",0,0,[Re(1)],[ui])},ye=(ii,ui)=>Ze(ii,[Array(6).fill(0),ue(1),ue(0),ue(0),Array(12).fill(0),ue(ui.info.width),ue(ui.info.height),Re(4718592),Re(4718592),Re(0),ue(1),ie(18),Pe(Nu),Array(13).fill(0),ue(ui.info.hasAlphaChannel?32:24),Ue(65535)],[VR[ui.track.source._codec]?.(ui)??null,ce(ui),Ru(ui.info.decoderConfig.colorSpace)?null:oe(ui),Ke(ui)]),Ke=ii=>0===ii.avgBitrate&&0===ii.maxBitrate?null:Ze("btrt",[Re(0),Re(ii.maxBitrate),Re(ii.avgBitrate)]),ce=ii=>ii.info.pixelAspectRatio.num===ii.info.pixelAspectRatio.den?null:Ze("pasp",[Re(ii.info.pixelAspectRatio.num),Re(ii.info.pixelAspectRatio.den)]),oe=ii=>{const ui=ii.info.decoderConfig.colorSpace;return Ze("colr",[Pe(ii.muxer.isQuickTime?"nclc":"nclx"),ue(null!=ui?.primaries?uu[ui.primaries]:2),ue(null!=ui?.transfer?Uu[ui.transfer]:2),ue(null!=ui?.matrix?eu[ui.matrix]:2),ii.muxer.isQuickTime?[]:ie((ui?.fullRange?1:0)<<7)])},Fe=ii=>{if(!ii.info.decoderConfig)return null;const ui=ii.info.decoderConfig,Ui=ui.codec.split("."),ei=Number(Ui[1]),Ri=Number(Ui[2]),Wi=(Number(Ui[3])<<4)+((Ui[4]?Number(Ui[4]):1)<<1)+(Ui[8]?Number(Ui[8]):Number(ui.colorSpace?.fullRange??0)),mi=Ui[5]?Number(Ui[5]):ui.colorSpace?.primaries?uu[ui.colorSpace.primaries]:1,li=Ui[6]?Number(Ui[6]):ui.colorSpace?.transfer?Uu[ui.colorSpace.transfer]:1,Gi=Ui[7]?Number(Ui[7]):ui.colorSpace?.matrix?eu[ui.colorSpace.matrix]:1;return Xe("vpcC",1,0,[ie(ei),ie(Ri),ie(Wi),ie(mi),ie(li),ie(Gi),ue(0)])},xe=(ii,ui)=>{let Ui,ei=0,Ri=16;const Wi=sU.includes(ui.track.source._codec);if(Wi){const ii=ui.track.source._codec,{sampleSize:Ui}=jU(ii);Ri=8*Ui,Ri>16&&(ei=1)}if(ui.muxer.isQuickTime&&(ei=1),0===ei)Ui=[Array(6).fill(0),ue(1),ue(ei),ue(0),Re(0),ue(ui.info.numberOfChannels),ue(Ri),ue(0),ue(0),ue(ui.info.sampleRate<65536?ui.info.sampleRate:0),ue(0)];else{const ii=Wi?0:-2;Ui=[Array(6).fill(0),ue(1),ue(ei),ue(0),Re(0),ue(ui.info.numberOfChannels),ue(Math.min(Ri,16)),Ue(ii),ue(0),ue(ui.info.sampleRate<65536?ui.info.sampleRate:0),ue(0),Wi?[Re(1),Re(Ri/8),Re(ui.info.numberOfChannels*Ri/8)]:[Re(0),Re(0),Re(0)],Re(2)]}return Ze(ii,Ui,[ER(ui.track.source._codec,ui.muxer.isQuickTime)?.(ui)??null,Ke(ui)])},ae=ii=>{let ui;switch(ii.track.source._codec){case"aac":ui=64;break;case"mp3":ui=107;break;case"vorbis":ui=221;break;default:throw new Error(`Unhandled audio codec: ${ii.track.source._codec}`)}let Ui=[...ie(ui),...ie(21),...ee(0),...Re(ii.maxBitrate),...Re(ii.avgBitrate)];if(ii.info.decoderConfig.description){const ui=Bi(ii.info.decoderConfig.description);Ui=[...Ui,...ie(5),...Se(ui.byteLength),...ui]}return Ui=[...ue(1),...ie(0),...ie(4),...Se(Ui.length),...Ui,...ie(6),...ie(1),...ie(2)],Ui=[...ie(3),...Se(Ui.length),...Ui],Xe("esds",0,0,Ui)},Ae=ii=>Ze("wave",void 0,[Me(ii),be(ii),Ze("\\0\\0\\0\\0")]),Me=ii=>Ze("frma",[Pe(HR(ii.track.source._codec,ii.info.decoderConfig.codec,ii.muxer.isQuickTime))]),be=ii=>{const{littleEndian:ui}=jU(ii.track.source._codec);return Ze("enda",[ue(+ui)])},Je=ii=>{let ui=ii.info.numberOfChannels,Ui=3840,ei=ii.info.sampleRate,Ri=0,Wi=0,mi=new Uint8Array(0);const li=ii.info.decoderConfig?.description;if(li){ci(li.byteLength>=18);const ii=Bi(li),Gi=RU(ii);ui=Gi.outputChannelCount,Ui=Gi.preSkip,ei=Gi.inputSampleRate,Ri=Gi.outputGain,Wi=Gi.channelMappingFamily,Gi.channelMappingTable&&(mi=Gi.channelMappingTable)}return Ze("dOps",[ie(0),ie(ui),ue(Ui),Re(ei),Ue(Ri),ie(Wi),...mi])},we=ii=>{const ui=ii.info.decoderConfig?.description;ci(ui);const Ui=Bi(ui);return Xe("dfLa",0,0,[...Ui.subarray(4)])},Be=ii=>{const{littleEndian:ui,sampleSize:Ui}=jU(ii.track.source._codec);return Xe("pcmC",0,0,[ie(+ui),ie(8*Ui)])},pe=ii=>{ci(ii.info.primingPacket);const ui=(ii=>{if(ii.length<7)return null;if(11!==ii[0]||119!==ii[1])return null;const ui=new qu(ii);ui.skipBits(16),ui.skipBits(16);const Ui=ui.readBits(2);if(3===Ui)return null;const ei=ui.readBits(6),Ri=ui.readBits(5);if(Ri>8)return null;const Wi=ui.readBits(3),mi=ui.readBits(3);return 0!==(1&mi)&&1!==mi&&ui.skipBits(2),0!==(4&mi)&&ui.skipBits(2),2===mi&&ui.skipBits(2),{fscod:Ui,bsid:Ri,bsmod:Wi,acmod:mi,lfeon:ui.readBits(1),bitRateCode:Math.floor(ei/2)}})(ii.info.primingPacket.data);if(!ui)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Ui=new Uint8Array(3),ei=new qu(Ui);return ei.writeBits(2,ui.fscod),ei.writeBits(5,ui.bsid),ei.writeBits(3,ui.bsmod),ei.writeBits(3,ui.acmod),ei.writeBits(1,ui.lfeon),ei.writeBits(5,ui.bitRateCode),ei.writeBits(5,0),Ze("dac3",[...Ui])},Le=ii=>{ci(ii.info.primingPacket);const ui=(ii=>{if(ii.length<6)return null;if(11!==ii[0]||119!==ii[1])return null;const ui=new qu(ii);ui.skipBits(16);const Ui=ui.readBits(2);if(ui.skipBits(3),0!==Ui&&2!==Ui)return null;const ei=ui.readBits(11),Ri=ui.readBits(2);let Wi,mi=0;3===Ri?(mi=ui.readBits(2),Wi=3):Wi=ui.readBits(2);const li=ui.readBits(3),Gi=ui.readBits(1),Ii=ui.readBits(5);if(Ii<11||Ii>16)return null;const vi=mU[Wi];let Si;return Si=Ri<3?Eu[Ri]/1e3:fu[mi]/1e3,{dataRate:Math.round((ei+1)*Si/(16*vi)),substreams:[{fscod:Ri,fscod2:mi,bsid:Ii,bsmod:0,acmod:li,lfeon:Gi,numDepSub:0,chanLoc:0}]}})(ii.info.primingPacket.data);if(!ui)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Ui=16;for(const mi of ui.substreams)Ui+=23,mi.numDepSub>0?Ui+=9:Ui+=1;const ei=Math.ceil(Ui/8),Ri=new Uint8Array(ei),Wi=new qu(Ri);Wi.writeBits(13,ui.dataRate),Wi.writeBits(3,ui.substreams.length-1);for(const mi of ui.substreams)Wi.writeBits(2,mi.fscod),Wi.writeBits(5,mi.bsid),Wi.writeBits(1,0),Wi.writeBits(1,0),Wi.writeBits(3,mi.bsmod),Wi.writeBits(3,mi.acmod),Wi.writeBits(1,mi.lfeon),Wi.writeBits(3,0),Wi.writeBits(4,mi.numDepSub),mi.numDepSub>0?Wi.writeBits(9,mi.chanLoc):Wi.writeBits(1,0);return Ze("dec3",[...Ri])},Ce=ii=>{ci(ii.info.primingPacket);const ui=XU(ii.info.primingPacket.data);if(!ui)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Ze("ddts",[...YU(ui)])},iR=(ii,ui)=>Ze(ii,[Array(6).fill(0),ue(1)],[NR[ui.track.source._codec](ui),Ke(ui)]),uR=ii=>Xe("stts",0,0,[Re(ii.timeToSampleTable.length),ii.timeToSampleTable.map((ii=>[Re(ii.sampleCount),Re(ii.sampleDelta)]))]),UR=ii=>{if(ii.samples.every((ii=>"key"===ii.type)))return null;const ui=[...ii.samples.entries()].filter((ii=>{let[,ui]=ii;return"key"===ui.type}));return Xe("stss",0,0,[Re(ui.length),ui.map((ii=>{let[ui]=ii;return Re(ui+1)}))])},eR=ii=>Xe("stsc",0,0,[Re(ii.compactlyCodedChunkTable.length),ii.compactlyCodedChunkTable.map((ii=>[Re(ii.firstChunk),Re(ii.samplesPerChunk),Re(1)]))]),RR=ii=>{if("audio"===ii.type&&ii.info.requiresPcmTransformation){const{sampleSize:ui}=jU(ii.track.source._codec);return Xe("stsz",0,0,[Re(ui*ii.info.numberOfChannels),Re(ii.samples.reduce(((ui,Ui)=>ui+BR(Ui.duration,ii.timescale)),0))])}return Xe("stsz",0,0,[Re(0),Re(ii.samples.length),ii.samples.map((ii=>Re(ii.size)))])},WR=ii=>ii.finalizedChunks.length>0&&Mi(ii.finalizedChunks).offset>=2**32?Xe("co64",0,0,[Re(ii.finalizedChunks.length),ii.finalizedChunks.map((ii=>me(ii.offset)))]):Xe("stco",0,0,[Re(ii.finalizedChunks.length),ii.finalizedChunks.map((ii=>Re(ii.offset)))]),mR=ii=>Xe("ctts",1,0,[Re(ii.compositionTimeOffsetTable.length),ii.compositionTimeOffsetTable.map((ii=>[Re(ii.sampleCount),We(ii.sampleCompositionTimeOffset)]))]),lR=ii=>{let ui=1/0,Ui=-1/0,ei=1/0,Ri=-1/0;ci(ii.compositionTimeOffsetTable.length>0),ci(ii.samples.length>0);for(let mi=0;mi<ii.compositionTimeOffsetTable.length;mi++){const ei=ii.compositionTimeOffsetTable[mi];ui=Math.min(ui,ei.sampleCompositionTimeOffset),Ui=Math.max(Ui,ei.sampleCompositionTimeOffset)}for(let mi=0;mi<ii.samples.length;mi++){const ui=ii.samples[mi];ei=Math.min(ei,BR(ui.timestamp,ii.timescale)),Ri=Math.max(Ri,BR(ui.timestamp+ui.duration,ii.timescale))}const Wi=Math.max(-ui,0);return Ri>=2**31?null:Xe("cslg",0,0,[We(Wi),We(ui),We(Ui),We(ei),We(Ri)])},GR=ii=>Ze("mvex",void 0,ii.map(IR)),IR=ii=>Xe("trex",0,0,[Re(ii.track.id),Re(1),Re(0),Re(0),Re(0)]),vR=(ii,ui)=>Ze("moof",void 0,[SR(ii),...ui.map(DR)]),SR=ii=>Xe("mfhd",0,0,[Re(ii)]),PR=ii=>{let ui=0,Ui=0;const ei="delta"===ii.type;return Ui|=+ei,ui|=ei?1:2,ui<<24|Ui<<16},DR=ii=>Ze("traf",void 0,[ZR(ii),XR(ii),QR(ii)]),ZR=ii=>{ci(ii.currentChunk);let ui=0;ui|=8,ui|=16,ui|=32,ui|=131072;const Ui=ii.currentChunk.samples[1]??ii.currentChunk.samples[0],ei={duration:Ui.timescaleUnitsToNextSample,size:Ui.size,flags:PR(Ui)};return Xe("tfhd",0,131128,[Re(ii.track.id),Re(ei.duration),Re(ei.size),Re(ei.flags)])},XR=ii=>(ci(ii.currentChunk),Xe("tfdt",1,0,[me(BR(ii.currentChunk.startTimestamp,ii.timescale))])),QR=ii=>{ci(ii.currentChunk);const ui=ii.currentChunk.samples.map((ii=>ii.timescaleUnitsToNextSample)),Ui=ii.currentChunk.samples.map((ii=>ii.size)),ei=ii.currentChunk.samples.map(PR),Ri=ii.currentChunk.samples.map((ui=>BR(ui.timestamp-ui.decodeTimestamp,ii.timescale))),Wi=new Set(ui),mi=new Set(Ui),li=new Set(ei),Gi=new Set(Ri),Ii=2===li.size&&ei[0]!==ei[1],vi=Wi.size>1,Si=mi.size>1,Pi=!Ii&&li.size>1,Di=Gi.size>1||[...Gi].some((ii=>0!==ii));let Zi=0;return Zi|=1,Zi|=4*+Ii,Zi|=256*+vi,Zi|=512*+Si,Zi|=1024*+Pi,Zi|=2048*+Di,Xe("trun",1,Zi,[Re(ii.currentChunk.samples.length),Re(ii.currentChunk.offset-ii.currentChunk.moofOffset||0),Ii?Re(ei[0]):[],ii.currentChunk.samples.map(((ii,Wi)=>[vi?Re(ui[Wi]):[],Si?Re(Ui[Wi]):[],Pi?Re(ei[Wi]):[],Di?We(Ri[Wi]):[]]))])},zR=ii=>Xe("tfra",1,0,[Re(ii.track.id),Re(63),Re(ii.finalizedChunks.length),ii.finalizedChunks.map((ui=>[me(BR(ui.samples[0].timestamp,ii.timescale)),me(ui.moofOffset),Re(ui.trafIndex+1),Re(1),Re(1)]))]),YR=()=>Xe("mfro",0,0,[Re(0)]),dR=()=>Ze("vtte"),sR=(ii,ui,Ui,ei,Ri)=>Ze("vttc",void 0,[null!==Ri?Ze("vsid",[We(Ri)]):null,null!==Ui?Ze("iden",[...iu.encode(Ui)]):null,null!==ui?Ze("ctim",[...iu.encode(BU(ui))]):null,null!==ei?Ze("sttg",[...iu.encode(ei)]):null,Ze("payl",[...iu.encode(ii)])]),OR=ii=>Ze("vtta",[...iu.encode(ii)]),tR=ii=>{const ui=[],Ui=ii.format._options.metadataFormat??"auto",ei=ii.output._metadataTags;if("mdir"===Ui||"auto"===Ui&&!ii.isQuickTime){const ii=rR(ei);ii&&ui.push(ii)}else if("mdta"===Ui){const ii=kR(ei);ii&&ui.push(ii)}else("udta"===Ui||"auto"===Ui&&ii.isQuickTime)&&TR(ui,ii.output._metadataTags);return 0===ui.length?null:Ze("udta",void 0,ui)},TR=(ii,ui)=>{for(const{key:Ui,value:ei}of Qu(ui))switch(Ui){case"title":ii.push(qR("\\xa9nam",ei));break;case"description":ii.push(qR("\\xa9des",ei));break;case"artist":ii.push(qR("\\xa9ART",ei));break;case"album":ii.push(qR("\\xa9alb",ei));break;case"albumArtist":ii.push(qR("albr",ei));break;case"genre":ii.push(qR("\\xa9gen",ei));break;case"date":ii.push(qR("\\xa9day",ei.toISOString().slice(0,10)));break;case"comment":ii.push(qR("\\xa9cmt",ei));break;case"lyrics":ii.push(qR("\\xa9lyr",ei));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Gu(Ui)}if(ui.raw)for(const Ui in ui.raw){const ei=ui.raw[Ui];null==ei||4!==Ui.length||ii.some((ii=>ii.type===Ui))||("string"===typeof ei?ii.push(qR(Ui,ei)):ei instanceof Uint8Array&&ii.push(Ze(Ui,Array.from(ei))))}},qR=(ii,ui)=>{const Ui=iu.encode(ui);return Ze(ii,[ue(Ui.length),ue(yR("und")),Array.from(Ui)])},hR={"image/jpeg":13,"image/png":14,"image/bmp":27},gR=(ii,ui)=>{const Ui=[];for(const{key:ei,value:Ri}of Qu(ii))switch(ei){case"title":Ui.push({key:ui?"title":"\\xa9nam",value:jR(Ri)});break;case"description":Ui.push({key:ui?"description":"\\xa9des",value:jR(Ri)});break;case"artist":Ui.push({key:ui?"artist":"\\xa9ART",value:jR(Ri)});break;case"album":Ui.push({key:ui?"album":"\\xa9alb",value:jR(Ri)});break;case"albumArtist":Ui.push({key:ui?"album_artist":"aART",value:jR(Ri)});break;case"comment":Ui.push({key:ui?"comment":"\\xa9cmt",value:jR(Ri)});break;case"genre":Ui.push({key:ui?"genre":"\\xa9gen",value:jR(Ri)});break;case"beatsPerMinute":ui||Ui.push({key:"tmpo",value:Ze("data",[Re(21),Re(0),ue(Ri)])});break;case"lyrics":Ui.push({key:ui?"lyrics":"\\xa9lyr",value:jR(Ri)});break;case"date":Ui.push({key:ui?"date":"\\xa9day",value:jR(Ri.toISOString().slice(0,10))});break;case"images":for(const ii of Ri)"coverFront"===ii.kind&&Ui.push({key:"covr",value:Ze("data",[Re(hR[ii.mimeType]??0),Re(0),Array.from(ii.data)])});break;case"trackNumber":if(ui){const ui=void 0!==ii.tracksTotal?`${Ri}/${ii.tracksTotal}`:Ri.toString();Ui.push({key:"track",value:jR(ui)})}else Ui.push({key:"trkn",value:Ze("data",[Re(0),Re(0),ue(0),ue(Ri),ue(ii.tracksTotal??0),ue(0)])});break;case"discNumber":ui||Ui.push({key:"disc",value:Ze("data",[Re(0),Re(0),ue(0),ue(Ri),ue(ii.discsTotal??0),ue(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Gu(ei)}if(ii.raw)for(const ei in ii.raw){const Ri=ii.raw[ei];null==Ri||!ui&&4!==ei.length||Ui.some((ii=>ii.key===ei))||("string"===typeof Ri?Ui.push({key:ei,value:jR(Ri)}):Ri instanceof Uint8Array?Ui.push({key:ei,value:Ze("data",[Re(0),Re(0),Array.from(Ri)])}):Ri instanceof tu&&Ui.push({key:ei,value:Ze("data",[Re(hR[Ri.mimeType]??0),Re(0),Array.from(Ri.data)])}))}return Ui},rR=ii=>{const ui=gR(ii,!1);return 0===ui.length?null:Xe("meta",0,0,void 0,[ke(!1,"mdir","","appl"),Ze("ilst",void 0,ui.map((ii=>Ze(ii.key,void 0,[ii.value]))))])},kR=ii=>{const ui=gR(ii,!0);return 0===ui.length?null:Ze("meta",void 0,[ke(!1,"mdta",""),Xe("keys",0,0,[Re(ui.length)],ui.map((ii=>Ze("mdta",[...iu.encode(ii.key)])))),Ze("ilst",void 0,ui.map(((ii,ui)=>{const Ui=String.fromCharCode(...Re(ui+1));return Ze(Ui,void 0,[ii.value])})))])},jR=ii=>Ze("data",[Re(1),Re(0),...iu.encode(ii)]),nR=(ii,ui)=>{switch(ii){case"avc":return ui.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ui}},VR={avc:ii=>ii.info.decoderConfig&&Ze("avcC",[...Bi(ii.info.decoderConfig.description)]),hevc:ii=>ii.info.decoderConfig&&Ze("hvcC",[...Bi(ii.info.decoderConfig.description)]),vp8:Fe,vp9:Fe,av1:ii=>Ze("av1C",rU(ii.info.decoderConfig.codec)),prores:null},HR=(ii,ui,Ui)=>{switch(ii){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ui}if(Ui)switch(ii){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(ii){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},ER=(ii,ui)=>{switch(ii){case"aac":case"mp3":case"vorbis":return ae;case"opus":return Je;case"flac":return we;case"ac3":return pe;case"eac3":return Le;case"dts":return Ce}if(ui)switch(ii){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ae}else switch(ii){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Be}return null},fR={webvtt:"wvtt"},NR={webvtt:ii=>Ze("vttC",[...iu.encode(ii.info.config.description)])},yR=ii=>{ci(3===ii.length);let ui=0;for(let Ui=0;Ui<3;Ui++)ui<<=5,ui+=ii.charCodeAt(Ui)-96;return ui};class KR{constructor(ii,ui){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,ii._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=ii,ii._setMonotonicity(ui),ii._writerAcquired=!0}start(){ci(!this.started),this.target._start(),this.started=!0}write(ii){ci(this.started&&!this.finalized),this.maybeTrackWrites(ii),this.target._write(ii,this.pos),this.pos+=ii.byteLength}seek(ii){this.pos=ii}getPos(){return this.pos}async flush(){return ci(this.started&&!this.finalized),this.target._flush()}async finalize(){ci(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(ii){if(!this.trackedWrites)return;let ui=this.getPos();if(ui<this.trackedStart){if(ui+ii.byteLength<=this.trackedStart)return;ii=ii.subarray(this.trackedStart-ui),ui=0}const Ui=ui+ii.byteLength-this.trackedStart;let ei=this.trackedWrites.byteLength;for(;ei<Ui;)ei*=2;if(ei!==this.trackedWrites.byteLength){const ii=new Uint8Array(ei);ii.set(this.trackedWrites,0),this.trackedWrites=ii}this.trackedWrites.set(ii,ui-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ui+ii.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const ii={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,ii}}Ui(11);class cR extends su{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(ii){!1!==this._monotonicity&&(this._monotonicity=ii)}_dispatchWrite(ii,ui){this.onwrite?.(ii,ui),this._emit("write",{start:ii,end:ui})}slice(ii){if(!Number.isInteger(ii)||ii<0)throw new TypeError("offset must be a non-negative integer.");return new AR(this,ii)}}const oR=65536,FR=2**32;class xR extends cR{constructor(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!ii||"object"!==typeof ii)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==ii.onFinalize&&"function"!==typeof ii.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=ii,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(oR,{maxByteLength:FR})}catch{this._buffer=new ArrayBuffer(oR),this._supportsResize=!1}else this._buffer=new ArrayBuffer(oR);this._bytes=new Uint8Array(this._buffer)}_ensureSize(ii){let ui=this._buffer.byteLength;for(;ui<ii;)ui*=2;if(ui!==this._buffer.byteLength){if(ui>FR)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ui);else{const ii=new ArrayBuffer(ui),Ui=new Uint8Array(ii);Ui.set(this._bytes,0),this._buffer=ii,this._bytes=Ui}}}_start(){}_write(ii,ui){this._ensureSize(ui+ii.byteLength),this._bytes.set(ii,ui),this._maxPos=Math.max(this._maxPos,ui+ii.byteLength),this._dispatchWrite(ui,ui+ii.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(ii,ui){return this._bytes.slice(ii,ui)}}class aR extends cR{_start(){}_write(ii,ui){this._dispatchWrite(ui,ui+ii.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class AR extends cR{constructor(ii,ui){super(),this._baseTarget=ii,this._offset=ui}_start(){}_write(ii,ui){this._baseTarget._write(ii,this._offset+ui),this._dispatchWrite(ui,ui+ii.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(ii){super._setMonotonicity(ii),this._baseTarget._setMonotonicity(ii)}}class MR{constructor(ii,ui){if(this.rootPath=ii,this.getTarget=ui,"string"!==typeof ii)throw new TypeError("rootPath must be a string.");if("function"!==typeof ui)throw new TypeError("getTarget must be a function.")}}const bR=ii=>{const ui=ii.filePos,Ui=AU(ii,9),ei=new qu(Ui);if(4095!==ei.readBits(12))return null;ei.skipBits(1);if(0!==ei.readBits(2))return null;const Ri=ei.readBits(1),Wi=ei.readBits(2)+1,mi=ei.readBits(4);if(15===mi)return null;ei.skipBits(1);const li=ei.readBits(3);if(0===li)throw new Error("ADTS frames with channel configuration 0 are not supported.");ei.skipBits(1),ei.skipBits(1),ei.skipBits(1),ei.skipBits(1);const Gi=ei.readBits(13);ei.skipBits(11);const Ii=ei.readBits(2)+1;if(1!==Ii)throw new Error("ADTS frames with more than one AAC frame are not supported.");let vi=null;return 1===Ri?ii.filePos-=2:vi=ei.readBits(16),{objectType:Wi,samplingFrequencyIndex:mi,channelConfiguration:li,frameLength:Gi,numberOfAacFrames:Ii,crcCheck:vi,startPos:ui}},JR=57600,wR=ii=>{const ui={},Ui=ii.track;return void 0!==Ui.metadata.name&&(ui.name=Ui.metadata.name),ui},BR=function(ii,ui){const Ui=ii*ui;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Ui):Ui},pR=ii=>{if(0===ii.samples.length)return 0;let ui=1/0,Ui=-1/0;for(let ei=0;ei<ii.samples.length;ei++){const Ri=ii.samples[ei];Ri.timestamp<ui&&(ui=Ri.timestamp),Ri.timestamp+Ri.duration>Ui&&(Ui=Ri.timestamp+Ri.duration)}return ui===1/0?0:Ui-ui};class LR extends JU{constructor(ii,ui){super(ii),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new xR,this.auxWriter=new KR(this.auxTarget,!1),this.auxBoxWriter=new pU(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=lu(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ui,this.formatOptions={...ui._options},this.isQuickTime=ui instanceof OW,this.isCmaf=ui instanceof sW,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ui instanceof sW?1/0:1),this.auxWriter.start()}async start(){const ii=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((ii=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:ii instanceof xR)),this.boxWriter=new pU(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof xR&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const ii=await this.output._getInitTarget(),ui=new KR(ii,!0);ui.start(),this.initWriter=ui,this.initBoxWriter=new pU(ui)}const ui=this.output.tracks.some((ii=>ii.isVideoTrack()&&"avc"===ii.source._codec));{const ii=this.initBoxWriter??this.boxWriter;if(ci(ii),this.formatOptions.onFtyp&&ii.writer.startTrackingWrites(),ii.writeBox((ii=>{const ui=512;return ii.isQuickTime?Ze("ftyp",[Pe("qt  "),Re(ui),Pe("qt  ")]):ii.fragmented?ii.cmaf?Ze("ftyp",[Pe("iso5"),Re(ui),Pe("iso5"),Pe("iso6"),Pe("mp41"),Pe("cmfc"),Pe("dash")]):Ze("ftyp",[Pe("iso5"),Re(ui),Pe("iso5"),Pe("iso6"),Pe("mp41")]):Ze("ftyp",[Pe("isom"),Re(ui),Pe("isom"),ii.holdsAvc?Pe("avc1"):[],Pe("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ui,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ui,start:Ui}=ii.writer.stopTrackingWrites();this.formatOptions.onFtyp(ui,Ui)}this.ftypSize=ii.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Ui of this.output.tracks)if(void 0===Ui.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ci(this.writer),ci(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ye(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Ui of this.output.tracks)Ui.isVideoTrack()&&Ui.metadata.decoderConfig?this.getVideoTrackData(Ui,Ui.metadata.primingPacket??null,{decoderConfig:Ui.metadata.decoderConfig}):Ui.isAudioTrack()&&Ui.metadata.decoderConfig&&this.getAudioTrackData(Ui,Ui.metadata.primingPacket??null,{decoderConfig:Ui.metadata.decoderConfig});ii()}allTracksAreKnown(){for(const ii of this.output.tracks)if(!ii.source._closed&&!this.trackDatas.some((ui=>ui.track===ii)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const ii=this.trackDatas.map((ii=>{if("video"===ii.type)return ii.info.decoderConfig.codec;if("audio"===ii.type)return ii.info.decoderConfig.codec;return{webvtt:"wvtt"}[ii.track.source._codec]}));return(ii=>{let ui=(ii.hasVideo?"video/":ii.hasAudio?"audio/":"application/")+(ii.isQuickTime?"quicktime":"mp4");ii.codecStrings.length>0&&(ui+=`; codecs="${[...new Set(ii.codecStrings)].join(", ")}"`);return ui})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((ii=>"video"===ii.type)),hasAudio:this.trackDatas.some((ii=>"audio"===ii.type)),codecStrings:ii})}getVideoTrackData(ii,ui,Ui){const ei=this.trackDatas.find((ui=>ui.track===ii));if(ei)return ei;yU(Ui,ii.source._codec),ci(Ui),ci(Ui.decoderConfig);const Ri={...Ui.decoderConfig};ci(void 0!==Ri.codedWidth),ci(void 0!==Ri.codedHeight);let Wi=!1;if("avc"!==ii.source._codec||Ri.description){if("hevc"===ii.source._codec&&!Ri.description){if(!ui)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const ii=wu(ui.data);if(!ii)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Ri.description=(ii=>{const ui=[];ui.push(ii.configurationVersion),ui.push((3&ii.generalProfileSpace)<<6|(1&ii.generalTierFlag)<<5|31&ii.generalProfileIdc),ui.push(ii.generalProfileCompatibilityFlags>>>24&255),ui.push(ii.generalProfileCompatibilityFlags>>>16&255),ui.push(ii.generalProfileCompatibilityFlags>>>8&255),ui.push(255&ii.generalProfileCompatibilityFlags),ui.push(...ii.generalConstraintIndicatorFlags),ui.push(255&ii.generalLevelIdc),ui.push(240|ii.minSpatialSegmentationIdc>>8&15),ui.push(255&ii.minSpatialSegmentationIdc),ui.push(252|3&ii.parallelismType),ui.push(252|3&ii.chromaFormatIdc),ui.push(248|7&ii.bitDepthLumaMinus8),ui.push(248|7&ii.bitDepthChromaMinus8),ui.push(ii.avgFrameRate>>8&255),ui.push(255&ii.avgFrameRate),ui.push((3&ii.constantFrameRate)<<6|(7&ii.numTemporalLayers)<<3|(1&ii.temporalIdNested)<<2|3&ii.lengthSizeMinusOne),ui.push(255&ii.arrays.length);for(const Ui of ii.arrays){ui.push((1&Ui.arrayCompleteness)<<7|63&Ui.nalUnitType),ui.push(Ui.nalUnits.length>>8&255),ui.push(255&Ui.nalUnits.length);for(const ii of Ui.nalUnits){ui.push(ii.length>>8&255),ui.push(255&ii.length);for(let Ui=0;Ui<ii.length;Ui++)ui.push(ii[Ui])}}return new Uint8Array(ui)})(ii),Wi=!0}}else{if(!ui)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const ii=au(ui.data);if(!ii)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Ri.description=(ii=>{const ui=[];ui.push(ii.configurationVersion),ui.push(ii.avcProfileIndication),ui.push(ii.profileCompatibility),ui.push(ii.avcLevelIndication),ui.push(252|3&ii.lengthSizeMinusOne),ui.push(224|31&ii.sequenceParameterSets.length);for(const Ui of ii.sequenceParameterSets){const ii=Ui.byteLength;ui.push(ii>>8),ui.push(255&ii);for(let ei=0;ei<ii;ei++)ui.push(Ui[ei])}ui.push(ii.pictureParameterSets.length);for(const Ui of ii.pictureParameterSets){const ii=Ui.byteLength;ui.push(ii>>8),ui.push(255&ii);for(let ei=0;ei<ii;ei++)ui.push(Ui[ei])}if((100===ii.avcProfileIndication||110===ii.avcProfileIndication||122===ii.avcProfileIndication||144===ii.avcProfileIndication)&&null!==ii.chromaFormat){ci(null!==ii.bitDepthLumaMinus8),ci(null!==ii.bitDepthChromaMinus8),ci(null!==ii.sequenceParameterSetExt),ui.push(252|3&ii.chromaFormat),ui.push(248|7&ii.bitDepthLumaMinus8),ui.push(248|7&ii.bitDepthChromaMinus8),ui.push(ii.sequenceParameterSetExt.length);for(const Ui of ii.sequenceParameterSetExt){const ii=Ui.byteLength;ui.push(ii>>8),ui.push(255&ii);for(let ei=0;ei<ii;ei++)ui.push(Ui[ei])}}return new Uint8Array(ui)})(ii),Wi=!0}const mi=((ii,ui)=>{const Ui=ii<0?-1:1;let ei=0,Ri=1,Wi=1,mi=0,li=ii=Math.abs(ii);for(;;){const ii=Math.floor(li),Gi=ii*Wi+ei,Ii=ii*mi+Ri;if(Ii>ui)return{num:Ui*Wi,den:mi};if(ei=Wi,Ri=mi,Wi=Gi,mi=Ii,li=1/(li-ii),!isFinite(li))break}return{num:Ui*Wi,den:mi}})(1/(ii.metadata.frameRate??JR),1e6).den,li=Ri.displayAspectWidth,Gi=Ri.displayAspectHeight,Ii=void 0===li||void 0===Gi?{num:1,den:1}:Yu({num:li*Ri.codedHeight,den:Gi*Ri.codedWidth}),vi="ap4h"===Ri.codec||"ap4x"===Ri.codec,Si={muxer:this,track:ii,type:"video",info:{width:Ri.codedWidth,height:Ri.codedHeight,pixelAspectRatio:Ii,decoderConfig:Ri,requiresAnnexBTransformation:Wi,hasAlphaChannel:vi},timescale:mi,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ii.source._nominalBitrate??ii.metadata.averageBitrate??0,maxBitrate:ii.source._nominalBitrate??ii.metadata.bitrate??0};return this.trackDatas.push(Si),this.trackDatas.sort(((ii,ui)=>ii.track.id-ui.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),Si}getAudioTrackData(ii,ui,Ui){const ei=this.trackDatas.find((ui=>ui.track===ii));if(ei)return ei;cU(Ui,ii.source._codec),ci(Ui),ci(Ui.decoderConfig);const Ri={...Ui.decoderConfig};let Wi=!1;if("aac"===ii.source._codec&&!Ri.description){if(!ui)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const ii=bR(xU.tempFromBytes(ui.data));if(!ii)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Ui=hu[ii.samplingFrequencyIndex],ei=gu[ii.channelConfiguration];if(void 0===Ui||void 0===ei)throw new Error("Invalid ADTS frame header.");Ri.description=ru({objectType:ii.objectType,outputSampleRate:Ui,outputNumberOfChannels:ei}),Wi=!0}if(!ui){if("ac3"===ii.source._codec||"eac3"===ii.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===ii.source._codec)throw new Error("DTS requires a priming packet.")}const mi={muxer:this,track:ii,type:"audio",info:{numberOfChannels:Ui.decoderConfig.numberOfChannels,sampleRate:Ui.decoderConfig.sampleRate,decoderConfig:Ri,requiresPcmTransformation:!this.isFragmented&&sU.includes(ii.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Wi,primingPacket:ui},timescale:Ri.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ii.source._nominalBitrate??ii.metadata.averageBitrate??0,maxBitrate:ii.source._nominalBitrate??ii.metadata.bitrate??0};return this.trackDatas.push(mi),this.trackDatas.sort(((ii,ui)=>ii.track.id-ui.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),mi}getSubtitleTrackData(ii,ui){const Ui=this.trackDatas.find((ui=>ui.track===ii));if(Ui)return Ui;oU(ui),ci(ui),ci(ui.config);const ei={muxer:this,track:ii,type:"subtitle",info:{config:ui.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:ii.source._nominalBitrate??ii.metadata.averageBitrate??0,maxBitrate:ii.source._nominalBitrate??ii.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(ei),this.trackDatas.sort(((ii,ui)=>ii.track.id-ui.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ei}async addEncodedVideoPacket(ii,ui,Ui){const ei=await this.mutex.acquire();try{const ei=this.getVideoTrackData(ii,ui,Ui);let Ri=ui.data;if(ei.info.requiresAnnexBTransformation){const ii=[...cu(Ri)].map((ii=>Ri.subarray(ii.offset,ii.offset+ii.length)));if(0===ii.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Ri=xu(ii,4)}this.validateTimestamp(ei.track,ui.timestamp,"key"===ui.type);const Wi=this.createSampleForTrack(ei,Ri,ui.timestamp,ui.duration,ui.type);await this.registerSample(ei,Wi)}finally{ei()}}async addEncodedAudioPacket(ii,ui,Ui){const ei=await this.mutex.acquire();try{const ei=this.getAudioTrackData(ii,ui,Ui);let Ri=ui.data;if(ei.info.requiresAdtsStripping){const ii=bR(xU.tempFromBytes(Ri));if(!ii)throw new Error("Expected ADTS frame, didn\'t get one.");const ui=null===ii.crcCheck?7:9;Ri=Ri.subarray(ui)}this.validateTimestamp(ei.track,ui.timestamp,"key"===ui.type);let Wi=ui.timestamp,mi=ui.duration;if(ei.info.requiresPcmTransformation){const ii=jU(ei.info.decoderConfig.codec).sampleSize*ei.info.numberOfChannels;if(mi=Ri.byteLength/ii/ei.info.sampleRate,null!==ei.info.expectedNextPcmPacketTimestamp){const ii=Wi-ei.info.expectedNextPcmPacketTimestamp;if(ii<.01)Wi=ei.info.expectedNextPcmPacketTimestamp;else{const ui=await this.padWithSilence(ei,ei.info.expectedNextPcmPacketTimestamp,ii);Wi=ei.info.expectedNextPcmPacketTimestamp+ui}}ei.info.expectedNextPcmPacketTimestamp=Wi+mi}const li=this.createSampleForTrack(ei,Ri,Wi,mi,ui.type);await this.registerSample(ei,li)}finally{ei()}}async padWithSilence(ii,ui,Ui){const ei=BR(Ui,ii.timescale);if(Ui=ei/ii.timescale,ei>0){const{sampleSize:Ri,silentValue:Wi}=jU(ii.info.decoderConfig.codec),mi=ei*ii.info.numberOfChannels,li=new Uint8Array(Ri*mi).fill(Wi),Gi=this.createSampleForTrack(ii,new Uint8Array(li.buffer),ui,Ui,"key");await this.registerSample(ii,Gi)}return Ui}async addSubtitleCue(ii,ui,Ui){const ei=await this.mutex.acquire();try{const ei=this.getSubtitleTrackData(ii,Ui);this.validateTimestamp(ei.track,ui.timestamp,!0),"webvtt"===ii.source._codec&&(ei.cueQueue.push(ui),await this.processWebVTTCues(ei,ui.timestamp))}finally{ei()}}async processWebVTTCues(ii,ui){for(;ii.cueQueue.length>0;){ii.lastCueEndTimestamp??=Math.min(0,ii.cueQueue[0].timestamp);const Ui=new Set([]);for(const Gi of ii.cueQueue)ci(Gi.timestamp<=ui),ci(ii.lastCueEndTimestamp<=Gi.timestamp+Gi.duration),Ui.add(Math.max(Gi.timestamp,ii.lastCueEndTimestamp)),Ui.add(Gi.timestamp+Gi.duration);const ei=[...Ui].sort(((ii,ui)=>ii-ui)),Ri=ei[0],Wi=ei[1]??Ri;if(ui<Wi)break;if(ii.lastCueEndTimestamp<Ri){this.auxWriter.seek(0);const ui=dR();this.auxBoxWriter.writeBox(ui);const Ui=this.auxTarget._getSlice(0,this.auxWriter.getPos()),ei=this.createSampleForTrack(ii,Ui,ii.lastCueEndTimestamp,Ri-ii.lastCueEndTimestamp,"key");await this.registerSample(ii,ei),ii.lastCueEndTimestamp=Ri}this.auxWriter.seek(0);for(let ui=0;ui<ii.cueQueue.length;ui++){const Ui=ii.cueQueue[ui];if(Ui.timestamp>=Wi)break;wU.lastIndex=0;const ei=wU.test(Ui.text),mi=Ui.timestamp+Ui.duration;let li=ii.cueToSourceId.get(Ui);if(void 0===li&&Wi<mi&&(li=ii.nextSourceId++,ii.cueToSourceId.set(Ui,li)),Ui.notes){const ii=OR(Ui.notes);this.auxBoxWriter.writeBox(ii)}const Gi=sR(Ui.text,ei?Ri:null,Ui.identifier??null,Ui.settings??null,li??null);this.auxBoxWriter.writeBox(Gi),mi===Wi&&ii.cueQueue.splice(ui--,1)}const mi=this.auxTarget._getSlice(0,this.auxWriter.getPos()),li=this.createSampleForTrack(ii,mi,Ri,Wi-Ri,"key");await this.registerSample(ii,li),ii.lastCueEndTimestamp=Wi}}createSampleForTrack(ii,ui,Ui,ei,Ri){return{timestamp:Ui,decodeTimestamp:Ui,duration:ei,data:ui,size:ui.byteLength,type:Ri,timescaleUnitsToNextSample:BR(ei,ii.timescale)}}processTimestamps(ii,ui){if(0===ii.timestampProcessingQueue.length)return;if("audio"===ii.type&&ii.info.requiresPcmTransformation){ci(!this.isFragmented),ii.startTimestampOffset??=ii.timestampProcessingQueue[0].timestamp;let ui=0;for(let Ui=0;Ui<ii.timestampProcessingQueue.length;Ui++){const ei=ii.timestampProcessingQueue[Ui];ui+=BR(ei.duration,ii.timescale)}if(0===ii.timeToSampleTable.length)ii.timeToSampleTable.push({sampleCount:ui,sampleDelta:1});else{Mi(ii.timeToSampleTable).sampleCount+=ui}return void(ii.timestampProcessingQueue.length=0)}const Ui=ii.timestampProcessingQueue.map((ii=>ii.timestamp)).sort(((ii,ui)=>ii-ui));this.isFragmented?ii.startTimestampOffset??=Math.min(Ui[0],0):ii.startTimestampOffset??=Ui[0];for(let ei=0;ei<ii.timestampProcessingQueue.length;ei++){const ui=ii.timestampProcessingQueue[ei];ui.decodeTimestamp=Ui[ei];const Ri=BR(ui.timestamp-ui.decodeTimestamp,ii.timescale),Wi=BR(ui.duration,ii.timescale);if(null!==ii.lastTimescaleUnits){ci(ii.lastSample);const Ui=BR(ui.decodeTimestamp,ii.timescale,!1),ei=Math.round(Ui-ii.lastTimescaleUnits);if(ci(ei>=0),ii.lastTimescaleUnits+=ei,ii.lastSample.timescaleUnitsToNextSample=ei,!this.isFragmented){let ui=Mi(ii.timeToSampleTable);if(ci(ui),1===ui.sampleCount){ui.sampleDelta=ei;const Ui=ii.timeToSampleTable[ii.timeToSampleTable.length-2];Ui&&Ui.sampleDelta===ei&&(Ui.sampleCount++,ii.timeToSampleTable.pop(),ui=Ui)}else ui.sampleDelta!==ei&&(ui.sampleCount--,ii.timeToSampleTable.push(ui={sampleCount:1,sampleDelta:ei}));ui.sampleDelta===Wi?ui.sampleCount++:ii.timeToSampleTable.push({sampleCount:1,sampleDelta:Wi});const Ui=Mi(ii.compositionTimeOffsetTable);ci(Ui),Ui.sampleCompositionTimeOffset===Ri?Ui.sampleCount++:ii.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Ri})}}else ii.lastTimescaleUnits=BR(ui.decodeTimestamp,ii.timescale,!1),this.isFragmented||(ii.timeToSampleTable.push({sampleCount:1,sampleDelta:Wi}),ii.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Ri}));ii.lastSample=ui}if(ii.timestampProcessingQueue.length=0,ci(ii.lastSample),ci(null!==ii.lastTimescaleUnits),void 0!==ui&&0===ii.lastSample.timescaleUnitsToNextSample){ci("key"===ui.type);const Ui=BR(ui.timestamp,ii.timescale,!1),ei=Math.round(Ui-ii.lastTimescaleUnits);ii.lastSample.timescaleUnitsToNextSample=ei}}async registerSample(ii,ui){"key"===ui.type&&this.processTimestamps(ii,ui),ii.timestampProcessingQueue.push(ui),this.isFragmented?(ii.sampleQueue.push(ui),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(ii,ui):await this.addSampleToTrack(ii,ui)}async addSampleToTrack(ii,ui){if(!this.isFragmented&&(ii.samples.push(ui),"reserve"===this.fastStart)){const ui=ii.track.metadata.maximumPacketCount;if(ci(void 0!==ui),ii.samples.length>ui)throw new Error(`Track #${ii.track.id} has already reached the maximum packet count (${ui}). Either add less packets or increase the maximum packet count.`)}let Ui=!1;if(ii.currentChunk){ii.currentChunk.startTimestamp=Math.min(ii.currentChunk.startTimestamp,ui.timestamp);const ei=ui.timestamp-ii.currentChunk.startTimestamp;if(this.isFragmented){const Ri=this.trackDatas.every((Ui=>{if(ii===Ui)return"key"===ui.type;const ei=Ui.sampleQueue[0];return ei?"key"===ei.type:Ui.closed}));ei>=this.minimumFragmentDuration&&Ri&&ui.timestamp>this.maxWrittenTimestamp&&(Ui=!0,await this.finalizeFragment())}else Ui=ei>=.5}else Ui=!0;Ui&&(ii.currentChunk&&await this.finalizeCurrentChunk(ii),ii.currentChunk={startTimestamp:ui.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ci(ii.currentChunk),ii.currentChunk.samples.push(ui),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ui.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ui.timestamp+ui.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ui.timestamp))}async finalizeCurrentChunk(ii){if(ci(!this.isFragmented),ci(this.writer),!ii.currentChunk)return;ii.finalizedChunks.push(ii.currentChunk),this.finalizedChunks.push(ii.currentChunk);let ui=ii.currentChunk.samples.length;if("audio"===ii.type&&ii.info.requiresPcmTransformation&&(ui=ii.currentChunk.samples.reduce(((ui,Ui)=>ui+BR(Ui.duration,ii.timescale)),0)),0!==ii.compactlyCodedChunkTable.length&&Mi(ii.compactlyCodedChunkTable).samplesPerChunk===ui||ii.compactlyCodedChunkTable.push({firstChunk:ii.finalizedChunks.length,samplesPerChunk:ui}),"in-memory"!==this.fastStart){ii.currentChunk.offset=this.writer.getPos();for(const ui of ii.currentChunk.samples)ci(ui.data),this.writer.write(ui.data),ui.data=null;await this.writer.flush()}else ii.currentChunk.offset=0}async interleaveSamples(){let ii=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ci(this.isFragmented),ii||this.allTracksAreKnown())ii:for(;;){let ui=null,Ui=1/0;for(const Ri of this.trackDatas){if(!ii&&0===Ri.sampleQueue.length&&!Ri.closed)break ii;Ri.sampleQueue.length>0&&Ri.sampleQueue[0].timestamp<Ui&&(ui=Ri,Ui=Ri.sampleQueue[0].timestamp)}if(!ui)break;const ei=ui.sampleQueue.shift();await this.addSampleToTrack(ui,ei)}}async finalizeFragment(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ci(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const ii=this.initBoxWriter??this.boxWriter;ci(ii),this.formatOptions.onMoov&&ii.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ui=de(this);if(ii.writeBox(ui),this.formatOptions.onMoov){const{data:ui,start:Ui}=ii.writer.stopTrackingWrites();this.formatOptions.onMoov(ui,Ui)}if(this.isCmaf){ci(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new pU(this.writer);const ii=this.boxWriter.measureBox(Qe()),ui=this.boxWriter.measureBox(ze(this,0));this.segmentHeaderSize=ii+ui,this.writer.seek(this.segmentHeaderSize)}}ci(this.writer),ci(this.boxWriter);const ui=this.trackDatas.filter((ii=>ii.currentChunk));if(0===ui.length)return void(ii&&await this.writer.flush());const Ui=this.nextFragmentNumber++,ei=vR(Ui,ui),Ri=this.writer.getPos(),Wi=Ri+this.boxWriter.measureBox(ei);let mi=Wi+8,li=1/0;for(let Pi=0;Pi<ui.length;Pi++){const ii=ui[Pi];ci(ii.currentChunk),ci(null!==ii.startTimestampOffset),ii.currentChunk.offset=mi,ii.currentChunk.moofOffset=Ri,ii.currentChunk.trafIndex=Pi,ii.currentChunk.startTimestamp-=ii.startTimestampOffset;for(const ui of ii.currentChunk.samples)mi+=ui.size,ui.timestamp-=ii.startTimestampOffset,ui.decodeTimestamp-=ii.startTimestampOffset;li=Math.min(li,ii.currentChunk.startTimestamp)}const Gi=mi-Wi,Ii=Gi>=2**32;if(Ii)for(const Pi of ui)Pi.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const vi=vR(Ui,ui);if(this.boxWriter.writeBox(vi),this.formatOptions.onMoof){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(ii,ui,li)}ci(this.writer.getPos()===Wi),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const Si=Ye(Ii);Si.size=Gi,this.boxWriter.writeBox(Si),this.writer.seek(Wi+(Ii?16:8));for(const Pi of ui)for(const ii of Pi.currentChunk.samples)this.writer.write(ii.data),ii.data=null;if(this.formatOptions.onMdat){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ii,ui)}for(const Pi of ui)Pi.finalizedChunks.push(Pi.currentChunk),this.finalizedChunks.push(Pi.currentChunk),Pi.currentChunk=null;ii&&await this.writer.flush()}async registerSampleFastStartReserve(ii,ui){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(ii,ui)):ii.sampleQueue.push(ui)}async createFastStartReserveMdat(){ci(this.writer),ci(this.boxWriter),this.ensureOneEnabledTrack();const ii=de(this),ui=this.boxWriter.measureBox(ii)+this.computeSampleTableSizeUpperBound()+4096;ci(null!==this.ftypSize),this.writer.seek(this.ftypSize+ui),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Ye(!0),this.boxWriter.writeBox(this.mdat);for(const Ui of this.trackDatas){for(const ii of Ui.sampleQueue)await this.addSampleToTrack(Ui,ii);Ui.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ci("reserve"===this.fastStart);let ii=0;for(const ui of this.trackDatas){const Ui=ui.track.metadata.maximumPacketCount;ci(void 0!==Ui),ii+=8*Math.ceil(2/3*Ui),ii+=4*Ui,ii+=8*Math.ceil(2/3*Ui),ii+=12*Math.ceil(2/3*Ui),ii+=4*Ui,ii+=8*Ui}return ii}async onTrackClose(ii){const ui=await this.mutex.acquire(),Ui=this.trackDatas.find((ui=>ui.track===ii));Ui&&(Ui.closed=!0,"subtitle"===Ui.type&&"webvtt"===ii.source._codec&&await this.processWebVTTCues(Ui,1/0),this.processTimestamps(Ui)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ui()}ensureOneEnabledTrack(){for(const ii of["video","audio","subtitle"]){const ui=this.trackDatas.filter((ui=>ui.type===ii));if(0===ui.length)continue;if(!ui.some((ii=>!1!==ii.track.metadata.disposition?.default))){const ii=ui[0];ii.track.metadata.disposition={...ii.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ci(this.isFragmented);const ii=await this.mutex.acquire();try{for(const ii of this.trackDatas)"subtitle"===ii.type&&"webvtt"===ii.track.source._codec&&await this.processWebVTTCues(ii,1/0),this.processTimestamps(ii);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{ii()}}async finalize(){const ii=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Ui of this.trackDatas)Ui.closed=!0,"subtitle"===Ui.type&&"webvtt"===Ui.track.source._codec&&await this.processWebVTTCues(Ui,1/0),this.processTimestamps(Ui);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Ui of this.trackDatas){await this.finalizeCurrentChunk(Ui);const ii=pR(Ui);if(ii>0){let ui=0;for(const ii of Ui.samples)ui+=ii.size;Ui.avgBitrate=Math.round(8*ui/ii)}else Ui.avgBitrate=0;let ui=0,ei=0,Ri=0;for(let Wi=0;Wi<Ui.samples.length;Wi++){const ii=Ui.samples[Wi];for(ei+=ii.size;ii.decodeTimestamp-Ui.samples[ui].decodeTimestamp>=1;)ei-=Ui.samples[ui].size,ui++;Ri=Math.max(Ri,ei)}if(Ui.maxBitrate=8*Ri,null!==Ui.startTimestampOffset)for(let Wi=0;Wi<Ui.samples.length;Wi++){const ii=Ui.samples[Wi];ii.timestamp-=Ui.startTimestampOffset,ii.decodeTimestamp-=Ui.startTimestampOffset}}if(ci(this.writer),ci(this.boxWriter),"in-memory"===this.fastStart){let ii;this.mdat=Ye(!1);for(let Ui=0;Ui<2;Ui++){const ui=de(this),Ui=this.boxWriter.measureBox(ui);ii=this.boxWriter.measureBox(this.mdat);let ei=this.writer.getPos()+Ui+ii;for(const Ri of this.finalizedChunks){Ri.offset=ei;for(const{data:ui}of Ri.samples)ci(ui),ei+=ui.byteLength,ii+=ui.byteLength}if(ei<2**32)break;ii>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ui=de(this);if(this.boxWriter.writeBox(ui),this.formatOptions.onMoov){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ii,ui)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=ii,this.boxWriter.writeBox(this.mdat);for(const Ui of this.finalizedChunks)for(const ii of Ui.samples)ci(ii.data),this.writer.write(ii.data),ii.data=null;if(this.formatOptions.onMdat){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ii,ui)}}else if(this.isFragmented)if(this.isCmaf){const ii=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Qe()),this.boxWriter.writeBox(ze(this,ii))}else{const ii=this.writer.getPos(),Ui=(ui=this.trackDatas,Ze("mfra",void 0,[...ui.map(zR),YR()]));this.boxWriter.writeBox(Ui);const ei=this.writer.getPos()-ii;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(ei)}else{ci(this.mdat);const ii=this.boxWriter.offsets.get(this.mdat);ci(void 0!==ii);const ui=this.writer.getPos()-ii;if(this.mdat.size=ui,this.mdat.largeSize=ui>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(ii,ui)}const Ui=de(this);if("reserve"===this.fastStart){ci(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ui);const ii=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:ii})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Ui);if(this.formatOptions.onMoov){const{data:ii,start:ui}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(ii,ui)}}var ui;ii()}}var CR;!function(ii){ii[ii.EBML=440786851]="EBML",ii[ii.EBMLVersion=17030]="EBMLVersion",ii[ii.EBMLReadVersion=17143]="EBMLReadVersion",ii[ii.EBMLMaxIDLength=17138]="EBMLMaxIDLength",ii[ii.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",ii[ii.DocType=17026]="DocType",ii[ii.DocTypeVersion=17031]="DocTypeVersion",ii[ii.DocTypeReadVersion=17029]="DocTypeReadVersion",ii[ii.Void=236]="Void",ii[ii.Segment=408125543]="Segment",ii[ii.SeekHead=290298740]="SeekHead",ii[ii.Seek=19899]="Seek",ii[ii.SeekID=21419]="SeekID",ii[ii.SeekPosition=21420]="SeekPosition",ii[ii.Duration=17545]="Duration",ii[ii.Info=357149030]="Info",ii[ii.TimestampScale=2807729]="TimestampScale",ii[ii.MuxingApp=19840]="MuxingApp",ii[ii.WritingApp=22337]="WritingApp",ii[ii.Tracks=374648427]="Tracks",ii[ii.TrackEntry=174]="TrackEntry",ii[ii.TrackNumber=215]="TrackNumber",ii[ii.TrackUID=29637]="TrackUID",ii[ii.TrackType=131]="TrackType",ii[ii.FlagEnabled=185]="FlagEnabled",ii[ii.FlagDefault=136]="FlagDefault",ii[ii.FlagForced=21930]="FlagForced",ii[ii.FlagOriginal=21934]="FlagOriginal",ii[ii.FlagHearingImpaired=21931]="FlagHearingImpaired",ii[ii.FlagVisualImpaired=21932]="FlagVisualImpaired",ii[ii.FlagCommentary=21935]="FlagCommentary",ii[ii.FlagLacing=156]="FlagLacing",ii[ii.Name=21358]="Name",ii[ii.Language=2274716]="Language",ii[ii.LanguageBCP47=2274717]="LanguageBCP47",ii[ii.CodecID=134]="CodecID",ii[ii.CodecPrivate=25506]="CodecPrivate",ii[ii.CodecDelay=22186]="CodecDelay",ii[ii.SeekPreRoll=22203]="SeekPreRoll",ii[ii.DefaultDuration=2352003]="DefaultDuration",ii[ii.Video=224]="Video",ii[ii.PixelWidth=176]="PixelWidth",ii[ii.PixelHeight=186]="PixelHeight",ii[ii.DisplayWidth=21680]="DisplayWidth",ii[ii.DisplayHeight=21690]="DisplayHeight",ii[ii.DisplayUnit=21682]="DisplayUnit",ii[ii.AlphaMode=21440]="AlphaMode",ii[ii.Audio=225]="Audio",ii[ii.SamplingFrequency=181]="SamplingFrequency",ii[ii.Channels=159]="Channels",ii[ii.BitDepth=25188]="BitDepth",ii[ii.SimpleBlock=163]="SimpleBlock",ii[ii.BlockGroup=160]="BlockGroup",ii[ii.Block=161]="Block",ii[ii.BlockAdditions=30113]="BlockAdditions",ii[ii.BlockMore=166]="BlockMore",ii[ii.BlockAdditional=165]="BlockAdditional",ii[ii.BlockAddID=238]="BlockAddID",ii[ii.BlockDuration=155]="BlockDuration",ii[ii.ReferenceBlock=251]="ReferenceBlock",ii[ii.Cluster=524531317]="Cluster",ii[ii.Timestamp=231]="Timestamp",ii[ii.Cues=475249515]="Cues",ii[ii.CuePoint=187]="CuePoint",ii[ii.CueTime=179]="CueTime",ii[ii.CueTrackPositions=183]="CueTrackPositions",ii[ii.CueTrack=247]="CueTrack",ii[ii.CueClusterPosition=241]="CueClusterPosition",ii[ii.Colour=21936]="Colour",ii[ii.MatrixCoefficients=21937]="MatrixCoefficients",ii[ii.TransferCharacteristics=21946]="TransferCharacteristics",ii[ii.Primaries=21947]="Primaries",ii[ii.Range=21945]="Range",ii[ii.Projection=30320]="Projection",ii[ii.ProjectionType=30321]="ProjectionType",ii[ii.ProjectionPoseYaw=30323]="ProjectionPoseYaw",ii[ii.ProjectionPosePitch=30324]="ProjectionPosePitch",ii[ii.ProjectionPoseRoll=30325]="ProjectionPoseRoll",ii[ii.Attachments=423732329]="Attachments",ii[ii.AttachedFile=24999]="AttachedFile",ii[ii.FileDescription=18046]="FileDescription",ii[ii.FileName=18030]="FileName",ii[ii.FileMediaType=18016]="FileMediaType",ii[ii.FileData=18012]="FileData",ii[ii.FileUID=18094]="FileUID",ii[ii.Chapters=272869232]="Chapters",ii[ii.Tags=307544935]="Tags",ii[ii.Tag=29555]="Tag",ii[ii.Targets=25536]="Targets",ii[ii.TargetTypeValue=26826]="TargetTypeValue",ii[ii.TargetType=25546]="TargetType",ii[ii.TagTrackUID=25541]="TagTrackUID",ii[ii.TagEditionUID=25545]="TagEditionUID",ii[ii.TagChapterUID=25540]="TagChapterUID",ii[ii.TagAttachmentUID=25542]="TagAttachmentUID",ii[ii.SimpleTag=26568]="SimpleTag",ii[ii.TagName=17827]="TagName",ii[ii.TagLanguage=17530]="TagLanguage",ii[ii.TagString=17543]="TagString",ii[ii.TagBinary=17541]="TagBinary",ii[ii.ContentEncodings=28032]="ContentEncodings",ii[ii.ContentEncoding=25152]="ContentEncoding",ii[ii.ContentEncodingOrder=20529]="ContentEncodingOrder",ii[ii.ContentEncodingScope=20530]="ContentEncodingScope",ii[ii.ContentCompression=20532]="ContentCompression",ii[ii.ContentCompAlgo=16980]="ContentCompAlgo",ii[ii.ContentCompSettings=16981]="ContentCompSettings",ii[ii.ContentEncryption=20533]="ContentEncryption"}(CR||(CR={}));CR.EBML,CR.Segment,CR.SeekHead,CR.Info,CR.Cluster,CR.Tracks,CR.Cues,CR.Attachments,CR.Chapters,CR.Tags;const iW=new Uint32Array(256);for(let FW=0;FW<256;FW++){let ii=FW<<24;for(let ui=0;ui<8;ui++)ii=2147483648&ii?ii<<1^79764919:ii<<1;iW[FW]=ii>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const uW=new Uint32Array(256);for(let FW=0;FW<256;FW++){let ii=FW<<24;for(let ui=0;ui<8;ui++)ii=2147483648&ii?ii<<1^79764919:ii<<1;uW[FW]=ii>>>0&4294967295}const UW=ii=>{let ui=4294967295;for(let Ui=0;Ui<ii.length;Ui++){const ei=ii[Ui];ui=(ui<<8^uW[ui>>>24^ei])>>>0}return ui},eW=new Uint8Array(16);{const ii=Li(eW);eW[0]=0,ii.setUint16(1,45069,!1),ii.setUint16(3,1,!1),eW[5]=193,eW[6]=0,eW[7]=0,ii.setUint16(8,1,!1),ii.setUint16(10,61440,!1),ii.setUint32(12,UW(eW.subarray(0,12)),!1)}const RW=new Uint8Array(0);class WW{constructor(ii,ui,Ui,ei){let Ri=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Wi=arguments.length>5?arguments[5]:void 0,mi=arguments.length>6?arguments[6]:void 0;if(this.data=ii,this.type=ui,this.timestamp=Ui,this.duration=ei,this.sequenceNumber=Ri,ii===RW&&void 0===Wi)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Wi&&(Wi=ii.byteLength),!(ii instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ui&&"delta"!==ui)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Ui))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(ei)||ei<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Ri))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Wi)||Wi<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==mi&&("object"!==typeof mi||!mi))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==mi?.alpha&&!(mi.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==mi?.alphaByteLength&&(!Number.isInteger(mi.alphaByteLength)||mi.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Wi,this.sideData=mi??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===RW}get microsecondTimestamp(){return Math.trunc(Du*this.timestamp)}get microsecondDuration(){return Math.trunc(Du*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:ii,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(ii,ui){if(!(ii instanceof EncodedVideoChunk||ii instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Ui=new Uint8Array(ii.byteLength);return ii.copyTo(Ui),new WW(Ui,ii.type,ii.timestamp/1e6,(ii.duration??0)/1e6,void 0,void 0,ui)}clone(ii){if(void 0!==ii&&("object"!==typeof ii||null===ii))throw new TypeError("options, when provided, must be an object.");if(void 0!==ii?.data&&!(ii.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==ii?.type&&"key"!==ii.type&&"delta"!==ii.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==ii?.timestamp&&!Number.isFinite(ii.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==ii?.duration&&!Number.isFinite(ii.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==ii?.sequenceNumber&&!Number.isFinite(ii.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==ii?.sideData&&("object"!==typeof ii.sideData||null===ii.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new WW(ii?.data??this.data,ii?.type??this.type,ii?.timestamp??this.timestamp,ii?.duration??this.duration,ii?.sequenceNumber??this.sequenceNumber,this.byteLength,ii?.sideData??this.sideData)}}var mW;!function(ii){ii[ii.PCM=1]="PCM",ii[ii.IEEE_FLOAT=3]="IEEE_FLOAT",ii[ii.ALAW=6]="ALAW",ii[ii.MULAW=7]="MULAW",ii[ii.EXTENSIBLE=65534]="EXTENSIBLE"}(mW||(mW={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let lW=-1/0,GW=-1/0,IW=null;"undefined"!==typeof FinalizationRegistry&&(IW=new FinalizationRegistry((ii=>{const ui=performance.now();"video"===ii.type?(ui-lW>=1e3&&(Hu._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),lW=ui),"undefined"!==typeof VideoFrame&&ii.data instanceof VideoFrame&&ii.data.close()):(ui-GW>=1e3&&(Hu._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),GW=ui),"undefined"!==typeof AudioData&&ii.data instanceof AudioData&&ii.data.close())})));const vW=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(vW);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class SW{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(ii){}close(){if(this._closingPromise)return;const ii=this._connectedTrack;if(!ii)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===ii.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==ii.output.state&&"finalized"!==ii.output.state&&ii.output._muxer.onTrackClose(ii)})()}async _flushOrWaitForOngoingClose(ii){return this._closingPromise??=(async()=>{await this._flushAndClose(ii),this._closed=!0})()}}class PW extends SW{constructor(ii){if(super(),!dU.includes(ii))throw new TypeError(`Invalid video codec \'${ii}\'. Must be one of: ${dU.join(", ")}.`);this._codec=ii}}const DW=(ii,ui)=>{if(ii.metadata.hasOnlyKeyPackets&&"key"!==ui.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class ZW extends PW{constructor(ii){super(ii)}add(ii,ui){if(!(ii instanceof WW))throw new TypeError("packet must be an EncodedPacket.");if(ii.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ui&&(!ui||"object"!==typeof ui))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),DW(this._connectedTrack,ii),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,ii,ui)}}class XW extends SW{constructor(ii){if(super(),!tU.includes(ii))throw new TypeError(`Invalid audio codec \'${ii}\'. Must be one of: ${tU.join(", ")}.`);this._codec=ii}}class QW extends SW{constructor(ii){if(super(),!TU.includes(ii))throw new TypeError(`Invalid subtitle codec \'${ii}\'. Must be one of: ${TU.join(", ")}.`);this._codec=ii}}class zW{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((ii=>dU.includes(ii)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((ii=>tU.includes(ii)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((ii=>TU.includes(ii)))}_codecUnsupportedHint(ii){return""}_isFragmentedIsobmff(){return!1}}class YW extends zW{constructor(){let ii=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!ii||"object"!==typeof ii)throw new TypeError("options must be an object.");if(void 0!==ii.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(ii.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==ii.minimumFragmentDuration&&(!zu(ii.minimumFragmentDuration)||ii.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==ii.onFtyp&&"function"!==typeof ii.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==ii.onMoov&&"function"!==typeof ii.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==ii.onMdat&&"function"!==typeof ii.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==ii.onMoof&&"function"!==typeof ii.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==ii.metadataFormat&&!["mdir","mdta","udta","auto"].includes(ii.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=ii}getSupportedTrackCounts(){const ii=2**32-1;return{video:{min:0,max:ii},audio:{min:0,max:ii},subtitle:{min:0,max:ii},total:{min:0,max:ii}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(ii){return new LR(ii,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class dW extends YW{constructor(ii){super(ii)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...dU,...OU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TU]}_codecUnsupportedHint(ii){return(new OW).getSupportedCodecs().includes(ii)?" Switching to MOV will grant support for this codec.":""}}class sW extends YW{constructor(ii){super(ii)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...dU,...OU,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...TU]}}class OW extends YW{constructor(ii){super(ii)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...dU,...tU]}_codecUnsupportedHint(ii){return(new dW).getSupportedCodecs().includes(ii)?" Switching to MP4 will grant support for this codec.":""}}const tW=["video","audio","subtitle"];class TW{constructor(ii,ui,Ui,ei,Ri){this.id=ii,this.output=ui,this.type=Ui,this.source=ei,this.metadata=Ri}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(ii){if(!(ii instanceof TW))throw new TypeError("other must be an OutputTrack.");if(this===ii)return!1;const ui=du(this.metadata.group),Ui=du(ii.metadata.group);for(const ei of ui){if(this.type!==ii.type&&Ui.some((ii=>ei===ii)))return!0;if(Ui.some((ii=>ei._pairedGroups.has(ii))))return!0}return!1}}class qW extends TW{constructor(ii,ui,Ui,ei){super(ii,ui,"video",Ui,ei)}}class hW extends TW{constructor(ii,ui,Ui,ei){super(ii,ui,"audio",Ui,ei)}}class gW extends TW{constructor(ii,ui,Ui,ei){super(ii,ui,"subtitle",Ui,ei)}}class rW{constructor(){this._pairedGroups=new Set}pairWith(ii){if(!(ii instanceof rW))throw new TypeError("other must be an OutputTrackGroup.");if(this===ii)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(ii),ii._pairedGroups.add(this)}}const kW=ii=>{if(!ii||"object"!==typeof ii)throw new TypeError("metadata must be an object.");if(void 0!==ii.languageCode&&(ui=ii.languageCode,!Pu.test(ui)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ui;if(void 0!==ii.name&&"string"!==typeof ii.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==ii.disposition&&(ii=>{if(!ii||"object"!==typeof ii)throw new TypeError("disposition must be an object.");if(void 0!==ii.default&&"boolean"!==typeof ii.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==ii.primary&&"boolean"!==typeof ii.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==ii.forced&&"boolean"!==typeof ii.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==ii.original&&"boolean"!==typeof ii.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==ii.commentary&&"boolean"!==typeof ii.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==ii.hearingImpaired&&"boolean"!==typeof ii.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==ii.visuallyImpaired&&"boolean"!==typeof ii.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(ii.disposition),void 0!==ii.maximumPacketCount&&(!Number.isInteger(ii.maximumPacketCount)||ii.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==ii.bitrate&&(!Number.isFinite(ii.bitrate)||ii.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==ii.averageBitrate&&(!Number.isFinite(ii.averageBitrate)||ii.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==ii.group&&!(ii.group instanceof rW)&&(!Array.isArray(ii.group)||ii.group.some((ii=>!(ii instanceof rW)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class jW extends su{get target(){const ii="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(ii);const ui=this._getRootTarget();if(Xu(ui))throw new TypeError(ii);return ui}constructor(ii){if(super(),this.state="pending",this.defaultTrackGroup=new rW,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new mu,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!ii||"object"!==typeof ii)throw new TypeError("options must be an object.");if(!(ii.format instanceof zW))throw new TypeError("options.format must be an OutputFormat.");if(!(ii.target instanceof cR||ii.target instanceof MR))throw new TypeError("options.target must be a Target or a PathedTarget.");if(ii.target instanceof cR&&this._rememberTarget(ii.target),void 0!==ii.initTarget&&!(ii.initTarget instanceof cR)&&"function"!==typeof ii.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==ii.onFinalize&&"function"!==typeof ii.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=ii.format,this._target=ii.target,this._onFinalize=ii.onFinalize??null,this._initTarget=ii.initTarget??null,this._initTarget instanceof cR&&this._rememberTarget(this._initTarget),this._muxer=ii.format._createMuxer(this)}_getTargetValidated(ii){ci(this._target instanceof MR);const ui=this._target.getTarget(ii),Ui=ii=>{if(!(ii instanceof cR))throw new TypeError("getTarget must return a Target.");return ii};return Xu(ui)?ui.then(Ui):Ui(ui)}async _getTarget(ii){ci(this._target instanceof MR);const ui=await this._getTargetValidated(ii);return this._emit("target",{target:ui,request:ii,isRoot:ii.isRoot}),"canceled"===this.state?await ui._close():this._rememberTarget(ui),ui}_rememberTarget(ii){this._unfinalizedTargets.add(ii),ii.on("finalized",(()=>this._unfinalizedTargets.delete(ii)),{once:!0})}async _getInitTarget(){if(ci(null!==this._initTarget),this._initTarget instanceof cR)return this._initTarget;const ii=await this._initTarget();return"canceled"===this.state?await ii._close():this._rememberTarget(ii),ii}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof cR)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const ii={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},ui=this._getTargetValidated(ii),Ui=ui=>("canceled"===this.state?ui._close():this._rememberTarget(ui),this._emit("target",{target:ui,request:ii,isRoot:!0}),this._rootTarget=ui,ui);return Xu(ui)?this._rootTargetPromise=ui.then(Ui):Ui(ui)}_getRootWriter(ii){return this._rootWriterPromise??=(async()=>{const ui=await this._getRootTarget(),Ui=new KR(ui,"boolean"===typeof ii?ii:ii(ui));return Ui.start(),Ui})()}addVideoTrack(ii){let ui=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ii instanceof PW))throw new TypeError("source must be a VideoSource.");if(kW(ui),void 0!==ui.rotation&&![0,90,180,270].includes(ui.rotation))throw new TypeError(`Invalid video rotation: ${ui.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ui.flip&&"boolean"!==typeof ui.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ui.transformationMatrix&&(!Array.isArray(ui.transformationMatrix)||9!==ui.transformationMatrix.length||!ui.transformationMatrix.every((ii=>Number.isFinite(ii)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ui.frameRate&&(!Number.isFinite(ui.frameRate)||ui.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ui.frameRate}. Must be a positive number.`);if(void 0!==ui.hasOnlyKeyPackets&&"boolean"!==typeof ui.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ui.canBeTransparent&&"boolean"!==typeof ui.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ui.decoderConfig&&yU({decoderConfig:ui.decoderConfig},ii._codec),void 0!==ui.primingPacket){if(!(ui.primingPacket instanceof WW))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ui.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ui={...ui};return Ui.group??=this.defaultTrackGroup,this._addTrack(new qW(this.tracks.length+1,this,ii,Ui))}addAudioTrack(ii){let ui=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ii instanceof XW))throw new TypeError("source must be an AudioSource.");if(kW(ui),void 0!==ui.decoderConfig&&cU({decoderConfig:ui.decoderConfig},ii._codec),void 0!==ui.primingPacket){if(!(ui.primingPacket instanceof WW))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ui.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Ui={...ui};return Ui.group??=this.defaultTrackGroup,this._addTrack(new hW(this.tracks.length+1,this,ii,Ui))}addSubtitleTrack(ii){let ui=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(ii instanceof QW))throw new TypeError("source must be a SubtitleSource.");kW(ui);const Ui={...ui};return Ui.group??=this.defaultTrackGroup,this._addTrack(new gW(this.tracks.length+1,this,ii,Ui))}setMetadataTags(ii){if((ii=>{if(!ii||"object"!==typeof ii)throw new TypeError("tags must be an object.");if(void 0!==ii.title&&"string"!==typeof ii.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==ii.description&&"string"!==typeof ii.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==ii.artist&&"string"!==typeof ii.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==ii.album&&"string"!==typeof ii.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==ii.albumArtist&&"string"!==typeof ii.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==ii.trackNumber&&(!Number.isInteger(ii.trackNumber)||ii.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==ii.tracksTotal&&(!Number.isInteger(ii.tracksTotal)||ii.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==ii.discNumber&&(!Number.isInteger(ii.discNumber)||ii.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==ii.discsTotal&&(!Number.isInteger(ii.discsTotal)||ii.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==ii.genre&&"string"!==typeof ii.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==ii.date&&(!(ii.date instanceof Date)||Number.isNaN(ii.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==ii.beatsPerMinute&&(!Number.isInteger(ii.beatsPerMinute)||ii.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==ii.lyrics&&"string"!==typeof ii.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==ii.images){if(!Array.isArray(ii.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ui of ii.images){if(!ui||"object"!==typeof ui)throw new TypeError("Each image in tags.images must be an object.");if(!(ui.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ui.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ui.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==ii.comment&&"string"!==typeof ii.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==ii.raw){if(!ii.raw||"object"!==typeof ii.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ui of Object.values(ii.raw))if(null!==ui&&"string"!==typeof ui&&(!Array.isArray(ui)||!ui.every((ii=>"string"===typeof ii)))&&!(ui instanceof Uint8Array)&&!(ui instanceof tu)&&!(ui instanceof Tu)&&!Ou(ui))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(ii),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=ii}_addTrack(ii){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(ii.source._connectedTrack)throw new Error("Source is already used for a track.");const ui=this.format.getSupportedTrackCounts(),Ui=this.tracks.reduce(((ui,Ui)=>ui+(Ui.type===ii.type?1:0)),0),ei=ui[ii.type].max;if(Ui===ei)throw new Error(0===ei?`${this.format._name} does not support ${ii.type} tracks.`:`${this.format._name} does not support more than ${ei} ${ii.type} track`+(1===ei?"":"s")+".");const Ri=ui.total.max;if(this.tracks.length===Ri)throw new Error(`${this.format._name} does not support more than ${Ri} tracks`+(1===Ri?"":"s")+" in total.");if(ii.isVideoTrack()){const ui=this.format.getSupportedVideoCodecs();if(0===ui.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(ii.source._codec));if(!ui.includes(ii.source._codec))throw new Error(`Codec \'${ii.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ui.map((ii=>`\'${ii}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ii.source._codec))}else if(ii.isAudioTrack()){const ui=this.format.getSupportedAudioCodecs();if(0===ui.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(ii.source._codec));if(!ui.includes(ii.source._codec))throw new Error(`Codec \'${ii.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ui.map((ii=>`\'${ii}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ii.source._codec))}else if(ii.isSubtitleTrack()){const ui=this.format.getSupportedSubtitleCodecs();if(0===ui.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(ii.source._codec));if(!ui.includes(ii.source._codec))throw new Error(`Codec \'${ii.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ui.map((ii=>`\'${ii}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(ii.source._codec))}return this.tracks.push(ii),ii.source._connectedTrack=ii,ii}hasEnoughTracks(){const ii=this.format.getSupportedTrackCounts();for(const Ui of tW){if(this.tracks.reduce(((ii,ui)=>ii+(ui.type===Ui?1:0)),0)<ii[Ui].min)return!1}const ui=ii.total.min;return!(this.tracks.length<ui)}async start(){const ii=this.format.getSupportedTrackCounts();for(const Ui of tW){const ui=this.tracks.reduce(((ii,ui)=>ii+(ui.type===Ui?1:0)),0),ei=ii[Ui].min;if(ui<ei)throw new Error(ei===ii[Ui].max?`${this.format._name} requires exactly ${ei} ${Ui} track${1===ei?"":"s"}.`:`${this.format._name} requires at least ${ei} ${Ui} track${1===ei?"":"s"}.`)}const ui=ii.total.min;if(this.tracks.length<ui)throw new Error(ui===ii.total.max?`${this.format._name} requires exactly ${ui} track`+(1===ui?"":"s")+".":`${this.format._name} requires at least ${ui} track`+(1===ui?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Hu._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const ii=this._mutex.acquire();try{await this._muxer.start();const ii=this.tracks.map((ii=>ii.source._start()));await Promise.all(ii)}finally{(await ii)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const ii=await this._mutex.acquire();try{const ii=this.tracks.map((ii=>ii.source._flushOrWaitForOngoingClose(!0)));await Promise.all(ii),await Promise.all([...this._unfinalizedTargets].map((ii=>ii._close()))),this._unfinalizedTargets.clear()}finally{ii()}})():void("finalized"===this.state&&Hu._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Hu._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const ii=await this._mutex.acquire();try{const ii=this.tracks.map((ii=>ii.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(ii),await this._muxer.finalize(),this._rootWriterPromise){const ii=await this._rootWriterPromise;ii.finalized||(await ii.flush(),await ii.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ui){throw this.state="canceled",ui}finally{await Promise.all([...this._unfinalizedTargets].map((ii=>ii._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),ii()}})()}}class nW{constructor(ii,ui,Ui,ei,Ri){this.frameDurationS=Ui,this.onFragment=Ri,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ui,this.lastTimestampUs=ui;const Wi=ii=>{this.boxes.push(ii)};this.output=new jW({format:new dW({fastStart:"fragmented",minimumFragmentDuration:ei,onFtyp:Wi,onMoov:Wi,onMoof:Wi,onMdat:ii=>{Wi(ii),this.fragmentDone()}}),target:new aR}),this.source=new ZW(ii),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(ii,ui){const Ui=new Uint8Array(ii.byteLength);ii.copyTo(Ui),this.addData(Ui,ii.type,ii.timestamp,ui)}addData(ii,ui,Ui,ei){const Ri=new WW(ii,ui,(Ui-this.firstTimestampUs)/1e6,this.frameDurationS),Wi=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Ui),this.pending=this.pending.then((()=>(this.addingTimestampUs=Ui,this.source.add(Ri,Wi?{decoderConfig:ei}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var ii;const ui=VW(this.boxes);this.boxes=[],this.onFragment({bytes:ui,endUs:null!==(ii=this.addingTimestampUs)&&void 0!==ii?ii:this.lastTimestampUs+1e6*this.frameDurationS})}}function VW(ii){const ui=new Uint8Array(ii.reduce(((ii,ui)=>ii+ui.byteLength),0));let Ui=0;for(const ei of ii)ui.set(ei,Ui),Ui+=ei.byteLength;return ui}class HW{constructor(ii,ui,Ui,ei){this.plan=ii,this.emit=Ui,this.onSlotsLow=ei,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ui}get partCount(){return this.nextIndex}addFragment(ii){let{bytes:ui,endUs:Ui}=ii;this.pendingBytes>0&&this.pendingBytes+ui.byteLength>this.plan.maxBytes&&this.emitPending();let ei=0;for(;ui.byteLength-ei>this.plan.maxBytes-this.pendingBytes;){const ii=this.plan.maxBytes-this.pendingBytes;this.hold(ui.subarray(ei,ei+ii)),ei+=ii,this.emitPending()}this.hold(ui.subarray(ei)),this.completeUntilUs=Ui,Ui-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(ii){this.pending.push(ii),this.pendingBytes+=ii.byteLength}emitPending(){var ii;const ui=VW(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(ii=this.completeUntilUs)&&void 0!==ii?ii:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ui,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class EW{constructor(ii,ui,Ui,ei){let Ri=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,mi=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=ii,this.partPlan=ui,this.post=Ui,this.onSegmentEncoded=ei,this.journal=Ri,this.onMuxFailed=mi,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Wi,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(ii){this.clock.noteArrival(ii)}recordingMs(ii){return this.clock.recordingMs(ii)}requestCut(){this.cutRequested=!0}needsKeyFrame(ii){const ui=null===this.segment?0:(ii-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ui>=this.segmentDurationMs))&&(this.pendingCutUs=ii);const Ui=this.keyFrameMissed||this.pendingCutUs===ii;return this.cutRequested=!1,this.keyFrameMissed=!1,Ui}onChunk(ii,ui,Ui){if(null!==ui&&void 0!==ui&&ui.decoderConfig&&(this.decoderConfig=ui.decoderConfig),null!==this.pendingCutUs&&ii.timestamp>=this.pendingCutUs){if("key"!==ii.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(ii.timestamp,Ui),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const ei=this.segment;if(null===ei.journalHeader)return ei.mp4.add(ii,this.decoderConfig),ii.byteLength;const Ri=new Uint8Array(ii.byteLength);return ii.copyTo(Ri),ei.mp4.addData(Ri,ii.type,ii.timestamp,this.decoderConfig),ei.chunkTimestampsUs.push(ii.timestamp),ei.unjournaled.push({recordingId:ei.journalHeader.recordingId,segmentId:ei.journalId,index:ei.chunkCount++,timestampUs:ii.timestamp,key:"key"===ii.type,data:Ri}),performance.now()-ei.lastJournalMs>=250&&this.journalChunks(ei),ii.byteLength}openSegment(ii,ui){const Ui=this.nextJournalId++,ei=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Ui,containerCodec:ui.containerCodec,codec:ui.codec,width:ui.width,height:ui.height,fps:ui.fps,decoderConfig:this.decoderConfig,firstTimestampUs:ii,epochOffsetMs:this.clock.epochOffsetMs}:null,Ri=[],Wi=new HW(this.partPlan,ii,(Wi=>{this.postPart(Ui,ui,ii,Wi,null===ei?null:Ri)}),(()=>{var ii;(null===(ii=this.segment)||void 0===ii?void 0:ii.journalId)===Ui&&this.requestCut()})),mi=this.partPlan.keyframeIntervalMs/1e3*.9,li=new nW(ui.containerCodec,ii,1/ui.fps,mi,(ii=>{Wi.addFragment(ii)}));return this.post({type:"videoSegmentOpened",journalId:Ui}),{mp4:li,parts:Wi,format:ui,journalId:Ui,journalHeader:ei,unjournaled:[],chunkTimestampsUs:Ri,chunkCount:0,lastJournalMs:performance.now()}}postPart(ii,ui,Ui,ei,Ri){const{width:Wi,height:mi,codec:li,fps:Gi}=ui,{startMs:Ii}=function(ii,ui,Ui,ei){const Ri=ii/1e3+Ui;return{startMs:Ri,endMs:Ri+ui/1e3+1e3/ei}}(Ui,0,this.clock.epochOffsetMs,Gi),{completeUntilUs:vi}=ei,Si=null===vi?Ii:this.recordingMs(vi),Pi=ei.bytes.buffer,Di=null===Ri||null===vi?null:function(ii,ui){let Ui=0,ei=ii.length;for(;Ui<ei;){const Ri=Ui+ei>>1;ii[Ri]<ui?Ui=Ri+1:ei=Ri}return Ui}(Ri,vi);this.post({type:"videoPart",journalId:ii,index:ei.index,bytes:Pi,meta:{startMs:Ii,endMs:Si,width:Wi,height:mi,codec:li},completeUntilUs:vi,completeUntilIndex:Di},[Pi])}journalChunks(ii){const ui=ii.journalHeader;null!==this.journal&&null!==ui&&0!==ii.unjournaled.length&&(ui.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...ui},ii.unjournaled),ii.unjournaled=[],ii.lastJournalMs=performance.now())}closeSegment(ii){const ui=this.segment;this.segment=null,this.pendingCutUs=null,null!==ui&&(ii&&this.onSegmentEncoded(),this.journalChunks(ui),this.finishing=this.finishing.then((async()=>{let ii=null;try{await ui.mp4.finish()}catch(Ui){ii=Ui}ui.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ui.journalId,parts:ui.parts.partCount}),null!==ii&&(console.error("Failed to finish a session replay video segment.",ii),this.onMuxFailed(ii instanceof Error?ii.message:String(ii)))})).catch((ii=>{console.error("Failed to close a session replay video segment.",ii)})))}whenFinished(){return this.finishing}}function fW(ii,ui){return null!==ii&&ui>=ii}class NW{constructor(ii,ui,Ui,ei,Ri){let Wi=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=ii,this.cssSize=Ui,this.post=ei,this.encoderPreference=Ri,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Ki,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ri(function(ii){const ui=qi.map((ui=>gi(ii,ui)));let Ui=ui.length-1;for(;Ui>0&&ui[Ui].maxFps===ui[Ui-1].maxFps&&ui[Ui].maxMacroblocks===ui[Ui-1].maxMacroblocks;)Ui--;return Ui}(ii)),this.limiter=new Hi(ii.maxFps),this.captureFps=ii.maxFps,this.segmenter=new EW(ii.segmentDurationMs,ui,ei,(()=>{this.encoderFailures=0}),Wi,(ii=>{this.stopVideo(`Muxer failed: ${ii}`)})),this.still=new Di(ei),this.stats=this.emptyStats()}handleFrame(ii,ui,Ui){const ei=performance.now();try{this.stats.deliveredFrames++;const Ri=ii.timestamp/1e3;if(this.segmenter.noteFrameArrival(Ri),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Ri))return void this.stats.droppedForFpsCap++;if(this.still.offer(ii,this.segmenter.recordingMs(ii.timestamp)),null===Ui)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ui),this.noteCaptureFps(Ui,ei),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(fW(this.rebuildDueMs,ei)||fW(this.fpsRebuildDueMs,ei)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=fW(this.rebuildDueMs,ei)?null:this.rebuildDueMs,this.fpsRebuildDueMs=fW(this.fpsRebuildDueMs,ei)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,ii)}finally{ii.close();const ui=performance.now()-ei;this.stats.workerBusyMs+=ui,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ui),this.maybePostStats(ei)}}resize(ii){0!==ii.width&&0!==ii.height&&(this.cssSize=ii,this.scheduleRebuildIfSizeChanged())}updateHealth(ii,ui){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Ui=this.quality.getLevelIndex(),ei=this.levelLimits().maxMacroblocks,Ri=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:ii,pingMs:ui});if(this.backpressureDropsSinceHealth=0,Ri){const{maxFps:ii,maxMacroblocks:ui}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:ii,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(ii),this.quality.getLevelIndex()<Ui?this.rebuildDueMs=performance.now()+2e3:(null===this.active||ui!==ei||ii<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(ii){return this.hidden=ii,ii?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(ii){this.suspended=!0;const ui=this.operations.then(ii).catch((ii=>{console.error("Session replay encoder operation failed.",ii)})).finally((()=>{this.operations===ui&&(this.suspended=!1)}));return this.operations=ui,ui}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var ii;null===(ii=this.active)||void 0===ii||ii.encoder.close(),this.active=null}async drainAndCloseSegment(){const ii=this.active;null===ii||await async function(ii,ui){let Ui;const ei=new Promise((ii=>{Ui=setTimeout((()=>{ii(!1)}),ui)}));try{return await Promise.race([ii.then((()=>!0)),ei])}finally{clearTimeout(Ui)}}(ii.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(ii,"flush timed out")}encode(ii,ui){const Ui=this.segmenter.needsKeyFrame(ui.timestamp)||ui.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Ui&&(this.lastKeyframeUs=ui.timestamp);const ei=this.scaleToEncoder(ii,ui);try{ii.encoder.encode(ei,{keyFrame:Ui})}catch(Ri){return void(Ri instanceof DOMException&&("InvalidStateError"===Ri.name||"EncodingError"===Ri.name)?this.failEncoder(ii,Ri.message):++this.refusedFrames>=30?this.failEncoder(ii,`refused 30 frames in a row: ${String(Ri)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Ri))}finally{ei!==ui&&ei.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(ii,ui){let Ui=ui;if(!this.scalerFailed)try{Ui=this.scaler.scale(ui,ii.size)}catch(ei){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",ei)}return Ui.displayWidth===ii.size.width&&Ui.displayHeight===ii.size.height||(ii.sentMismatchedFrame=!0),Ui}onEncoderOutput(ii,ui,Ui){const ei=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(ii,ui,{containerCodec:Ui.candidate.containerCodec,codec:Ui.candidate.config.codec,width:Ui.size.width,height:Ui.size.height,fps:Ui.fps}),this.stats.workerBusyMs+=performance.now()-ei}noteBackingSize(ii){null!==this.backingSize&&ki(this.backingSize,ii)||(this.backingSize=ii,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(ii,ui){this.captureFps=ii,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=ui+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(ii){return!ki(ii.size,this.targetSize())||ii.maxMacroblocks!==this.levelLimits().maxMacroblocks||ii.fps!==this.encodeFps()}targetSize(){var ii;return function(ii,ui,Ui){const ei=ui.width*ui.height<ii.width*ii.height?ui:ii;let Ri=ji(Math.max(ei.width,64)),Wi=ji(Math.max(ei.height,64));if(ni({width:Ri,height:Wi})>Ui){const ii=Ri,ui=Wi;for(Ri=ji(Ri*Math.sqrt(16*Ui*16/(Ri*Wi))),Wi=ji(Ri*ui/ii);ni({width:Ri,height:Wi})>Ui;)Ri-=2,Wi=ji(Ri*ui/ii)}return{width:Ri,height:Wi}}(this.cssSize,null!==(ii=this.backingSize)&&void 0!==ii?ii:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||ki(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const ii=performance.now(),ui=this.encodeFps(),Ui=this.targetSize(),{maxMacroblocks:ei}=this.levelLimits(),Ri=ei/this.config.maxMacroblocks,Wi=function(ii){const ui={width:ii.width,height:ii.height,bitrate:ii.bitrate,framerate:ii.maxFps},Ui=[],ei=[ii.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Ri=ii.preferQualityLatency?yi:Ni;for(const Wi of ei)for(const ii of Ei)for(const ei of fi)for(const mi of Ri)Ui.push({config:{...ui,codec:ii,hardwareAcceleration:Wi,bitrateMode:ei,latencyMode:mi,avc:{format:"avc"}},containerCodec:"avc"});return Ui.push({config:{...ui,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Ui}({...Ui,bitrate:Math.round(Vi(this.config,Ui,Ri)*ui/this.config.maxFps),maxFps:ui,...this.encoderPreference});let mi=null,li=0;for(let Si=this.firstViableCandidate;Si<Wi.length&&null===mi;Si++){const ii=await VideoEncoder.isConfigSupported(Wi[Si].config).catch((ii=>(console.warn("VideoEncoder.isConfigSupported threw.",Wi[Si].config,ii),null)));null!==ii&&void 0!==ii&&ii.supported&&(mi=Wi[Si],li=Si,this.firstViableCandidate=Si)}if(null===mi)return void this.markUnavailable(`No supported encoder config at ${Ui.width}x${Ui.height}`);const Gi=new VideoEncoder({output:(ii,ui)=>{this.onEncoderOutput(ii,ui,Ii)},error:ii=>{this.failEncoder(Ii,ii.message)}}),Ii={encoder:Gi,candidates:Wi,candidateIndex:li,candidate:mi,size:Ui,fps:ui,maxMacroblocks:ei,sentMismatchedFrame:!1};this.active=Ii,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=fW(this.rebuildDueMs,ii)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Gi.configure(mi.config)}catch(vi){return void this.failEncoder(Ii,vi instanceof Error?vi.message:String(vi))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return gi(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(ii,ui){console.error("Session replay encoder failed.",ii.candidate.config,ui),this.active===ii&&(this.active=null,"closed"!==ii.encoder.state&&ii.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(ii,ui,Ui){var ei;let Ri=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Wi=null===(ei=ii[ui])||void 0===ei?void 0:ei.config.hardwareAcceleration;if(!("prefer-hardware"===Wi&&Ui||"no-preference"!==Wi&&Ri))return ui+1;for(let mi=ui+1;mi<ii.length;mi++)if(ii[mi].config.hardwareAcceleration!==Wi)return mi;return ii.length}(ii.candidates,ii.candidateIndex,ii.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ui}`))}stopVideo(ii){if(this.unavailable)return;const ui=this.active;this.active=null,null!==ui&&"closed"!==ui.encoder.state&&ui.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(ii)}markUnavailable(ii){console.warn(`Session replay video stopped: ${ii}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:ii})}))}maybePostStats(ii){var ui,Ui,ei,Ri;const Wi=ii-this.statsWindowStartMs;if(Wi<5e3)return;const mi=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Wi,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ui=null===mi||void 0===mi?void 0:mi.candidate.config.codec)&&void 0!==ui?ui:null,hardwareAcceleration:null!==(Ui=null===mi||void 0===mi?void 0:mi.candidate.config.hardwareAcceleration)&&void 0!==Ui?Ui:null,encodeWidth:null!==(ei=null===mi||void 0===mi?void 0:mi.size.width)&&void 0!==ei?ei:0,encodeHeight:null!==(Ri=null===mi||void 0===mi?void 0:mi.size.height)&&void 0!==Ri?Ri:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=ii}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let yW=null,KW=null,cW=0;function oW(ii){let ui=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(ii,{transfer:ui})}self.onmessage=ii=>{const ui=ii.data;if("stillsInit"!==ui.type)if(null===KW)switch(ui.type){case"init":yW=new NW(ui.videoConfig,ui.partPlan,ui.cssSize,oW,ui.encoderPreference,ui.journalRecordingId&&ti.supported?{recordingId:ui.journalRecordingId,journal:new ti}:null);break;case"frame":if(null===yW){console.warn("Session replay video worker got a frame before its pipeline started"),ui.image.close();break}!function(ii,ui,Ui,ei,Ri){if(ui instanceof VideoFrame)return void ii.handleFrame(ui,ei,Ri);let Wi;try{Wi=new VideoFrame(ui,{timestamp:Ui})}catch(mi){return 0===cW++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",mi),void(30===cW&&ii.stopVideo(`Bitmap frames keep failing: ${mi instanceof Error?mi.message:String(mi)}`))}finally{ui.close()}cW=0,ii.handleFrame(Wi,ei,Ri)}(yW,ui.image,ui.timestampUs,ui.AS,ui.captureFps);break;case"resize":yW.resize(ui.cssSize);break;case"health":yW.updateHealth(ui.gameFps,ui.pingMs);break;case"hidden":yW.setHidden(ui.hidden);break;case"flush":yW.flushSegment();break;case"cut":yW.cutAtNextFrame();break;case"gameJoined":yW.gameJoined()}else!function(ii,ui){switch(ui.type){case"frame":ui.image instanceof ImageBitmap?ii.handleFrame(ui.image,ui.timestampUs,ui.captureFps):ui.image.close();break;case"hidden":ii.setHidden(ui.hidden);break;case"flush":case"cut":case"gameJoined":ii.flush()}}(KW,ui);else KW=new Xi(ui.plan,oW)}})();', "Worker", void 0, Ui.p + "sessionReplayVideo.worker.eb71eabb.worker.js")
    }

    function Pu(ii) {
      return Math.max(2, 2 * Math.floor(ii / 2))
    }

    function Du(ii) {
      return Math.ceil(ii.width / 16) * Math.ceil(ii.height / 16)
    }
    class Zu {
      constructor(ii) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / ii
      }
      setMaxFps(ii) {
        const ui = 1e3 / ii;
        this.nextDueMs += ui - this.intervalMs, this.intervalMs = ui
      }
      shouldKeep(ii) {
        return !(ii < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = ii - this.nextDueMs > this.intervalMs ? ii + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Xu {
      constructor(ii, ui, Ui) {
        this.budgetMsPerSecond = ii, this.minFps = ui, this.smoothedCostMs = Ui
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(ii) {
        const ui = this.paused ? .5 : .05;
        this.smoothedCostMs += (ii - this.smoothedCostMs) * ui
      }
      maxFps(ii) {
        return this.paused ? .1 : Math.min(ii, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Qu {
      static isSupported() {
        const ii = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== ii && "requestFrame" in ii.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(ii, ui, Ui) {
        this.onFrame = ui, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = ii.captureStream(0);
        const ei = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in ei ? ei : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ui), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const ii of this.stream.getTracks()) ii.stop();
        this.video.srcObject = null
      }
    }
    class zu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.worker = ii, this.grab = ei, this.events = Ri, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Ui.msPerSecond, this.frameCostFloorMs = Ui.frameCostFloorMs, this.budget = new Xu(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = ui, this.captureFps = this.budgetedFps(), this.frameLimiter = new Zu(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(ii) {
        if (this.stop(), this.render = ii, "stream" === this.grab.path) {
          const ui = new Qu(ii.canvas, (ii => {
            this.onStreamFrame(ii)
          }), (ii => {
            this.stream === ui && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ii instanceof Error?ii.message:String(ii)}`))
          }));
          this.stream = ui
        }
      }
      stop() {
        var ii;
        this.render = null, this.pendingGrab = null, null === (ii = this.stream) || void 0 === ii || ii.close(), this.stream = null
      }
      setMaxFps(ii) {
        this.wantedFps = ii, this.applyFps()
      }
      onAfterRender() {
        const ii = performance.timeOrigin + performance.now(),
          ui = this.render;
        if (null === ui) return;
        const Ui = performance.now();
        if (null !== this.pendingGrab) {
          if (Ui - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(ii)) return;
        const ei = {
          startMs: Ui,
          timestampUs: Math.round(1e3 * ii),
          AS: {
            width: ui.canvas.width,
            height: ui.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, ei) : "bitmap" === this.grab.path ? this.grabBitmap(ui.canvas, ei) : this.grabVideoFrame(ui.canvas, ei)
      }
      requestStreamFrame(ii, ui) {
        this.pendingGrab = ui;
        try {
          ii.request()
        } catch (Ui) {
          return this.pendingGrab = null, void this.grabFailed(Ui)
        }
        ui.syncMs = performance.now() - ui.startMs
      }
      grabVideoFrame(ii, ui) {
        let Ui;
        try {
          Ui = new VideoFrame(ii, {
            timestamp: ui.timestampUs
          })
        } catch (ei) {
          return void this.grabFailed(ei)
        }
        this.deliver(Ui, ui), this.recordCost(Math.max(2 * (performance.now() - ui.startMs), this.frameCostFloorMs))
      }
      grabBitmap(ii, ui) {
        const Ui = this.grab.cssSize(),
          ei = function(ii, ui, Ui) {
            const ei = ui.width * ui.height < ii.width * ii.height ? ui : ii;
            let Ri = Pu(Math.max(ei.width, 64)),
              Wi = Pu(Math.max(ei.height, 64));
            if (Du({
                width: Ri,
                height: Wi
              }) > Ui) {
              const ii = Ri,
                ui = Wi;
              for (Ri = Pu(Ri * Math.sqrt(16 * Ui * 16 / (Ri * Wi))), Wi = Pu(Ri * ui / ii); Du({
                  width: Ri,
                  height: Wi
                }) > Ui;) Ri -= 2, Wi = Pu(Ri * ui / ii)
            }
            return {
              width: Ri,
              height: Wi
            }
          }(0 === Ui.width ? ui.AS : Ui, ui.AS, this.grab.maxMacroblocks);
        this.pendingGrab = ui, createImageBitmap(ii, {
          resizeWidth: ei.width,
          resizeHeight: ei.height,
          resizeQuality: "low"
        }).then((ii => {
          this.pendingGrab === ui ? (this.pendingGrab = null, this.deliverMeasured(ii, ui)) : ii.close()
        }), (ii => {
          this.pendingGrab === ui && (this.pendingGrab = null, this.grabFailed(ii))
        })), ui.syncMs = performance.now() - ui.startMs
      }
      onStreamFrame(ii) {
        const ui = this.pendingGrab;
        if (null === ui) return;
        this.pendingGrab = null;
        const Ui = performance.now();
        let ei;
        try {
          ei = new VideoFrame(ii, {
            timestamp: ui.timestampUs
          })
        } catch (Ri) {
          return void this.grabFailed(Ri)
        }
        ui.syncMs += performance.now() - Ui, this.deliverMeasured(ei, ui)
      }
      deliverMeasured(ii, ui) {
        const Ui = performance.now();
        this.deliver(ii, ui), this.recordCost(Math.max(ui.syncMs + performance.now() - Ui, this.frameCostFloorMs))
      }
      deliver(ii, ui) {
        const Ui = {
          type: "frame",
          image: ii,
          timestampUs: ui.timestampUs,
          AS: ui.AS,
          captureFps: ui.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Ui, [ii])
        } catch (ei) {
          return ii.close(), void this.grabFailed(ei)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(ii) {
        this.budget.record(ii), this.applyFps()
      }
      grabFailed(ii) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", ii);
        !(ii instanceof DOMException && "InvalidStateError" === ii.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ii instanceof Error?ii.message:String(ii)}`))
      }
      applyFps() {
        const ii = this.budgetedFps();
        if (ii === this.captureFps) return;
        this.captureFps = ii, this.frameLimiter.setMaxFps(ii);
        const ui = this.budgetMsPerSecond > 0 && this.budget.paused;
        ui !== this.paused && (this.paused = ui, this.events.pausedChanged(ui, this.budget.averageCostMs), ui && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Yu = Ui(1609);
    class du {
      constructor(ii) {
        this.events = ii, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var ii;
        const ui = (0, Yu.jb)().gameRender();
        if (null === ui || ui.canvas === this.canvas) return ui;
        const Ui = null !== this.canvas;
        return this.canvas = ui.canvas, this.observe(ui.canvas, null !== (ii = ui.contextEvents) && void 0 !== ii ? ii : ui.canvas), Ui ? this.events.onCanvasSwapped(ui) : this.events.onFirstCanvas(ui), ui
      }
      stop() {
        var ii, ui;
        null === (ii = this.resizeObserver) || void 0 === ii || ii.disconnect(), null === (ui = this.listeners) || void 0 === ui || ui.abort()
      }
      observe(ii, ui) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Ui
        } = this.listeners;
        ui.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Ui
        }), ui.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Ui
        });
        const ei = ii.getBoundingClientRect();
        this.size = {
          width: Math.round(ei.width),
          height: Math.round(ei.height)
        }, this.resizeObserver = new ResizeObserver((ii => {
          const ui = ii[ii.length - 1].contentRect,
            Ui = {
              width: Math.round(ui.width),
              height: Math.round(ui.height)
            };
          0 !== Ui.width && 0 !== Ui.height && (this.size = Ui, this.events.onResized(Ui))
        })), this.resizeObserver.observe(ii)
      }
    }
    const su = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Ou = 12e4;
    class tu extends Error {
      constructor(ii, ui) {
        super(ui), this.reason = ii
      }
    }
    class Tu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.access = ii, this.uploadToken = ui, this.transport = Ui, this.callbacks = ei, this.options = Ri, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(ii) {
        return this.segments.has(ii)
      }
      open(ii, ui) {
        this.segments.set(ii, {
          journalId: ii,
          sequence: ui,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(ii, ui) {
        const Ui = this.segments.get(ii);
        if (void 0 !== Ui) {
          Ui.parts.push(ui), Ui.bytes += ui.bytes.byteLength, !Ui.cut && null === Ui.totalParts && Ui.bytes > this.options.maxHeldBytes / 2 && (Ui.cut = !0, this.callbacks.cut());
          for (const ii of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(ii, "byteCap"), this.downUntilMs = this.options.nowMs() + Ou
          }
          this.pump()
        }
      }
      close(ii, ui) {
        const Ui = this.segments.get(ii);
        void 0 !== Ui && (Ui.totalParts = ui, this.pump())
      }
      forget(ii) {
        this.segments.delete(ii)
      }
      releaseAll() {
        for (const ii of this.segments.values()) ii.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: ii.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let ii = 0;
        for (const ui of this.segments.values()) ii += ui.bytes;
        return ii
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ui = this.nextWork(); null !== ui; ui = this.nextWork()) try {
            await this.advance(ui)
          } catch (ii) {
            const Ui = ii instanceof tu ? ii.reason : "unreachable",
              ei = "unreachable" === Ui || "refused" === Ui;
            console.warn(`Session replay part joiner failed on video segment ${ui.sequence}; uploading ${ei?"every held segment":"it"} straight to storage.`, ii), "unreachable" === Ui && (this.downUntilMs = this.options.nowMs() + Ou);
            for (const Ri of ei ? [...this.segments.values()] : [ui]) this.handBack(Ri, Ui)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const ii of this.segments.values())
          if (ii.sentParts < ii.parts.length || ii.totalParts === ii.parts.length) return ii;
        return null
      }
      async advance(ii) {
        if (ii.sentParts < ii.parts.length) return this.expectHeld(await this.sendPart(ii, ii.parts[ii.sentParts])), void ii.sentParts++;
        for (let ui = 0; this.owns(ii.journalId); ui++) {
          const Ui = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: ii.sequence,
            parts: ii.parts.length
          })));
          if (!this.owns(ii.journalId)) return;
          if ("stored" === Ui.outcome && Ui.stored.parts === ii.parts.length) return this.segments.delete(ii.journalId), void this.callbacks.stored(ii.journalId, ii.sequence, Ui.stored);
          if ("missing" !== Ui.outcome || ui >= 2) throw this.failure(Ui);
          for (const ui of Ui.parts) {
            if (!this.owns(ii.journalId)) return;
            const Ui = ii.parts[ui];
            if (void 0 === Ui) throw new tu("missing", `the joiner asked for part ${ui} of ${ii.parts.length}`);
            this.expectHeld(await this.sendPart(ii, Ui))
          }
        }
      }
      sendPart(ii, ui) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: ii.sequence,
          index: ui.index,
          meta: {
            ...ui.meta,
            startMs: Math.round(ui.meta.startMs),
            endMs: Math.round(ui.meta.endMs)
          },
          completeUntilUs: ui.completeUntilUs
        }, ui.bytes)))
      }
      expectHeld(ii) {
        if ("buffered" !== ii.outcome) throw this.failure(ii)
      }
      failure(ii) {
        if ("refused" === ii.outcome) return this.refused = !0, new tu("refused", `refused: ${ii.reason}`);
        const ui = "stored" === ii.outcome ? "shortStored" : "missing" === ii.outcome ? "missing" : "closed";
        return new tu(ui, `answered ${ii.outcome}`)
      }
      async request(ii) {
        for (let Ui = 1;; Ui++) {
          try {
            return await ii()
          } catch (ui) {
            if (Ui >= 3) throw ui
          }
          await this.options.wait(1e3 * 2 ** (Ui - 1))
        }
      }
      handBack(ii, ui) {
        this.segments.delete(ii.journalId) && (this.stats.handBacks[ui]++, this.callbacks.handBack(ii.journalId, ii.sequence, ii.parts, ii.totalParts))
      }
    }
    const qu = Hi.c;
    class hu {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = ii, this.uploadToken = ui, this.nextTelemetrySequence = Ui, this.queuedDomAfter = ei, this.nowMs = Ri, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(ii, ui, Ui, ei, Ri) {
        const Wi = this.segment(ii, ui, Ui, ei);
        if (void 0 === Ri) return void this.request(Wi, 0);
        const mi = Ri.then((() => {
          this.stopped || this.segments.get(ru(ii, ui)) !== Wi || Wi.requested || this.request(Wi, 0), this.videoDue === mi && (this.videoDue = null)
        }));
        this.videoDue = mi
      }
      async takeDom(ii) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, ii);
        const ui = this.dom;
        if ((null === ui || void 0 === ui ? void 0 : ui.sequence) !== ii) return;
        this.dom = null;
        const Ui = await ui.upload;
        return void 0 !== Ui && gu(Ui, this.nowMs()) ? Ui.upload : void 0
      }
      async get(ii, ui, Ui, ei, Ri) {
        const Wi = this.segment(ii, ui, Ui, Ri),
          mi = Wi.requests.find((ii => ei >= ii.first && ei < ii.end));
        if (void 0 === this.valid(Wi, ei) && void 0 !== mi) {
          const ii = await mi.answer.catch((() => null));
          if (null !== ii && "rejected" in ii) return ii
        }
        let li = this.valid(Wi, ei);
        if (void 0 === li) {
          const ii = await this.request(Wi, ei).answer;
          if ("rejected" in ii) return ii;
          li = ii[0]
        }
        return li
      }
      takeTelemetry(ii) {
        const ui = this.telemetry;
        if ((null === ui || void 0 === ui ? void 0 : ui.sequence) === ii) return this.telemetry = null, gu(ui.held, this.nowMs()) ? ui.held.target : void 0
      }
      peek(ii, ui, Ui) {
        const ei = this.segments.get(ru(ii, ui));
        return void 0 === ei ? void 0 : this.valid(ei, Ui)
      }
      expire(ii, ui, Ui) {
        const ei = this.segments.get(ru(ii, ui)),
          Ri = null === ei || void 0 === ei ? void 0 : ei.held.get(Ui);
        if (void 0 !== ei && void 0 !== Ri)
          for (const [Wi, mi] of ei.held) mi.expiresAtMs <= Ri.expiresAtMs && ei.held.delete(Wi)
      }
      stop() {
        this.stopped = !0
      }
      forget(ii, ui) {
        this.segments.delete(ru(ii, ui))
      }
      segment(ii, ui, Ui, ei) {
        const Ri = ru(ii, ui);
        let Wi = this.segments.get(Ri);
        return void 0 === Wi && (Wi = {
          kind: ii,
          sequence: ui,
          contentType: Ui,
          slots: ei,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Ri, Wi)), Wi
      }
      valid(ii, ui) {
        const Ui = ii.held.get(ui);
        return void 0 !== Ui && gu(Ui, this.nowMs()) ? Ui.target : void 0
      }
      telemetryToAskFor() {
        const ii = this.nextTelemetrySequence(),
          ui = this.telemetry;
        return this.telemetryAsked === ii || null !== ui && ui.sequence === ii && gu(ui.held, this.nowMs()) ? null : ii
      }
      domToAskFor() {
        var ii;
        const ui = this.queuedDomAfter(this.domTaken);
        return null === ui || ui.sequence === (null === (ii = this.dom) || void 0 === ii ? void 0 : ii.sequence) ? null : ui
      }
      request(ii, ui) {
        const Ui = ui < ii.slots.count ? ii.slots.count : ui + 1,
          ei = this.nowMs();
        ii.requested = !0;
        const Ri = "video" === ii.kind ? this.telemetryToAskFor() : null;
        null !== Ri && (this.telemetryAsked = Ri);
        const Wi = "video" === ii.kind ? this.domToAskFor() : null,
          mi = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: ii.kind,
            sequence: ii.sequence,
            contentType: ii.contentType,
            parts: {
              first: ui,
              count: Ui - ui,
              maxBytes: ii.slots.maxBytes
            },
            ...null === Ri ? {} : {
              nextTelemetry: {
                sequence: Ri,
                maxBytes: qu
              }
            },
            ...null === Wi ? {} : {
              dom: Wi
            }
          });
        if (null !== Wi) {
          const ii = mi.then((ii => {
            if ("rejected" in ii || void 0 === ii.domUpload) return;
            const {
              expiresInSecs: ui,
              ...Ui
            } = ii.domUpload;
            return {
              upload: Ui,
              expiresAtMs: ei + 1e3 * ui
            }
          }), (() => {
            var ii;
            (null === (ii = this.dom) || void 0 === ii ? void 0 : ii.sequence) === Wi.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Wi.sequence,
            upload: ii
          }
        }
        const li = mi.then((Ui => {
            var Wi, mi;
            if ("rejected" in Ui) return Ui;
            const li = ei + 1e3 * Ui.expiresInSecs;
            Ui.targets.forEach(((Ui, ei) => {
              ii.held.set(ui + ei, {
                target: Ui,
                expiresAtMs: li
              })
            }));
            return null !== Ri && Ri >= this.nextTelemetrySequence() && (null !== (Wi = null === (mi = this.telemetry) || void 0 === mi ? void 0 : mi.sequence) && void 0 !== Wi ? Wi : -1) <= Ri && void 0 !== Ui.telemetryTarget && (this.telemetry = {
              sequence: Ri,
              held: {
                target: Ui.telemetryTarget,
                expiresAtMs: li
              }
            }), Ui.targets
          })),
          Gi = {
            first: ui,
            end: Ui,
            answer: li
          };
        ii.requests.push(Gi);
        const Ii = () => {
          ii.requests.splice(ii.requests.indexOf(Gi), 1), null !== Ri && this.telemetryAsked === Ri && (this.telemetryAsked = null)
        };
        return li.then(Ii, Ii), Gi
      }
    }

    function gu(ii, ui) {
      return ii.expiresAtMs - 6e4 > ui
    }

    function ru(ii, ui) {
      return `${ii}:${ui}`
    }
    const ku = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function ju(ii) {
      return new Promise((ui => {
        const Ui = () => {
            clearTimeout(ei), window.removeEventListener("online", Ui), ui()
          },
          ei = setTimeout(Ui, ii);
        window.addEventListener("online", Ui)
      }))
    }
    const nu = ["video", "dom"],
      Vu = "video",
      Hu = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Eu = "an earlier part of its segment was dropped",
      fu = new Set([403, 408, 409, 429]),
      Nu = new Set(["RequestTimeout", "IncompleteBody"]);
    class yu {
      constructor(ii, ui, Ui, ei) {
        this.transport = ii, this.uploadToken = ui, this.options = Ui, this.callbacks = ei, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new hu(ii, ui, (() => {
          var ii;
          return null !== (ii = this.nextSequence.get("telemetry")) && void 0 !== ii ? ii : 0
        }), (ii => {
          const ui = this.queue.find((ui => "dom" === ui.kind && ui.sequence > ii));
          return void 0 === ui ? null : {
            sequence: ui.sequence,
            byteLength: ui.bytes.byteLength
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
        return this.queue.map((ii => {
          let {
            kind: ui,
            sequence: Ui,
            meta: ei
          } = ii;
          return {
            kind: ui,
            sequence: Ui,
            meta: ei
          }
        }))
      }
      openSegment(ii, ui, Ui, ei) {
        const Ri = this.takeSequence(ii);
        return this.prefetchTargets(ii, Ri, ui, Ui, ei), Ri
      }
      prefetchTargets(ii, ui, Ui, ei, Ri) {
        this.stopped || this.targets.prefetch(ii, ui, Ui, ei, Ri)
      }
      peekTarget(ii, ui, Ui) {
        return this.targets.peek(ii, ui, Ui)
      }
      closeSegment(ii, ui) {
        this.targets.forget(ii, ui), ii === Vu && this.brokenSegments.delete(ui)
      }
      enqueue(ii) {
        var ui, Ui, ei;
        const Ri = null !== (ui = null !== (Ui = null === (ei = ii.part) || void 0 === ei ? void 0 : ei.sequence) && void 0 !== Ui ? Ui : ii.sequence) && void 0 !== ui ? ui : null;
        if (this.stopped) return this.callbacks.onDropped(ii, "uploader stopped", Ri), null;
        if (null !== Ri && ii.kind === Vu && this.brokenSegments.has(Ri)) return this.callbacks.onDropped(ii, Eu, Ri), null;
        "still" === ii.kind && this.removeQueued(ii.kind);
        const Wi = {
            ...ii,
            sequence: null !== Ri && void 0 !== Ri ? Ri : this.takeSequence(ii.kind)
          },
          mi = this.queue.findIndex(((ui, Ui) => (Ui > 0 || !this.uploadInFlight) && Hu[ui.kind] > Hu[ii.kind]));
        return this.queue.splice(-1 === mi ? this.queue.length : mi, 0, Wi), this.queuedBytes += ii.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Wi) ? Wi.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const ii of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= ii.bytes.byteLength, this.callbacks.onDropped(ii, "uploader stopped", ii.sequence)
      }
      takeSequence(ii) {
        var ui;
        const Ui = null !== (ui = this.nextSequence.get(ii)) && void 0 !== ui ? ui : 0;
        return this.nextSequence.set(ii, Ui + 1), Ui
      }
      removeQueued(ii) {
        for (let ui = this.queue.length - 1; ui >= (this.uploadInFlight ? 1 : 0); ui--)
          if (this.queue[ui].kind === ii) {
            const [ii] = this.queue.splice(ui, 1);
            this.queuedBytes -= ii.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const ii of nu)
          for (const ui of [!1, !0])
            for (let Ui = this.uploadInFlight ? 1 : 0; Ui < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const ei = this.queue[Ui];
              if (ei.kind !== ii || !0 === ei.dropLast && !ui) {
                Ui++;
                continue
              }
              const [Ri] = this.queue.splice(Ui, 1);
              this.queuedBytes -= Ri.bytes.byteLength, this.callbacks.onDropped(Ri, "backlog over cap", Ri.sequence), this.segmentBroken(Ri)
            }
      }
      segmentBroken(ii) {
        if (void 0 !== ii.part && ii.kind === Vu) {
          this.brokenSegments.add(ii.sequence);
          for (let ui = this.queue.length - 1; ui >= (this.uploadInFlight ? 1 : 0); ui--) {
            const Ui = this.queue[ui];
            Ui.kind === Vu && void 0 !== Ui.part && Ui.sequence === ii.sequence && (this.queue.splice(ui, 1), this.queuedBytes -= Ui.bytes.byteLength, this.callbacks.onDropped(Ui, Eu, Ui.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const ii = this.queue[0];
            this.uploadInFlight = !0;
            const ui = await this.upload(ii);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ii.bytes.byteLength, "uploaded" !== ui.type ? (this.callbacks.onDropped(ii, ui.reason, ii.sequence), this.segmentBroken(ii), "refused" !== ui.type || this.stopped || "telemetry" !== ii.kind || (console.warn(`Session replay uploads refused (${ui.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ui.reason))) : this.callbacks.onUploaded(ii, ii.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(ii) {
        let ui = null,
          Ui = 0;
        for (let Ri = 1;; Ri++) {
          try {
            if (null === ui) {
              const Ui = await this.requestTarget(ii);
              if ("rejected" in Ui) {
                if (!Ui.retryable) return {
                  type: "refused",
                  reason: Ui.reason
                };
                throw new Error(`rejected for now: ${Ui.reason}`)
              }
              ui = Ui
            }
            try {
              "put" === ui.type ? await this.transport.put(ui.url, ii.bytes, ii.contentType, ui.ifNoneMatch) : await this.transport.post(ui.target, ii.bytes, ii.contentType)
            } catch (ei) {
              if (ei instanceof uu.c && null !== ei.status && ei.status < 500 && !fu.has(ei.status) && (null === ei.storageCode || !Nu.has(ei.storageCode))) return console.warn(`Session replay ${ii.kind} segment ${ii.sequence} refused by storage:`, ei), {
                type: "dropped",
                reason: ei.message
              };
              throw ei
            }
            return {
              type: "uploaded"
            }
          } catch (ei) {
            const Ri = ei instanceof Error ? ei.message : String(ei),
              Wi = void 0 === ii.part ? "" : ` part ${ii.part.index}`;
            if (console.warn(`Session replay ${ii.kind} segment ${ii.sequence}${Wi} upload failed:`, ei), ei instanceof uu.c && (403 === ei.status && (ui = null, void 0 !== ii.part && this.targets.expire(ii.kind, ii.sequence, ii.part.index)), ++Ui >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Ri
            }
          }
          const Wi = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Ri - 1));
          if (await this.options.wait(Wi * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(ii) {
        const {
          part: ui
        } = ii;
        if (void 0 !== ui) {
          const Ui = await this.targets.get(ii.kind, ii.sequence, ii.contentType, ui.index, ui.slots);
          return "rejected" in Ui ? Ui : {
            type: "post",
            target: Ui
          }
        }
        const Ui = "dom" === ii.kind ? await this.targets.takeDom(ii.sequence) : void 0;
        if (void 0 !== Ui) return {
          type: "put",
          url: Ui.uploadUrl,
          ifNoneMatch: Ui.ifNoneMatch
        };
        const ei = "telemetry" === ii.kind && ii.bytes.byteLength <= qu ? this.targets.takeTelemetry(ii.sequence) : void 0;
        if (void 0 !== ei) return {
          type: "post",
          target: ei
        };
        const Ri = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: ii.kind,
          sequence: ii.sequence,
          contentType: ii.contentType,
          byteLength: ii.bytes.byteLength
        });
        return "rejected" in Ri ? Ri : {
          type: "put",
          url: Ri.uploadUrl,
          ifNoneMatch: Ri.ifNoneMatch
        }
      }
    }

    function Ku(ii) {
      return 8 + ii
    }
    class cu {
      constructor(ii, ui, Ui, ei, Ri) {
        let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = ii, this.slots = ui, this.manifest = Ui, this.journal = ei, this.cut = Ri, this.joiner = Wi, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(ii, ui) {
        switch (ii.type) {
          case "videoSegmentOpened": {
            var Ui, ei;
            if (null !== (Ui = this.joiner) && void 0 !== Ui && Ui.accepting) {
              var Ri;
              const ui = this.uploader.takeSequence("video");
              this.joiner.open(ii.journalId, ui), this.openJournalId = ii.journalId, null === (Ri = this.journal) || void 0 === Ri || Ri.videoQueued(ii.journalId, ui);
              break
            }
            const Wi = this.uploader.openSegment("video", "video/mp4", this.slots, ui);
            this.segments.set(ii.journalId, {
              sequence: Wi,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = ii.journalId, null === (ei = this.journal) || void 0 === ei || ei.videoQueued(ii.journalId, Wi);
            break
          }
          case "videoPart": {
            var Wi;
            if (null !== (Wi = this.joiner) && void 0 !== Wi && Wi.owns(ii.journalId)) {
              const {
                index: ui,
                bytes: Ui,
                meta: ei,
                completeUntilUs: Ri,
                completeUntilIndex: Wi
              } = ii;
              this.joiner.addPart(ii.journalId, {
                index: ui,
                bytes: Ui,
                meta: ei,
                completeUntilUs: Ri,
                completeUntilIndex: Wi
              });
              break
            }
            const ui = this.segments.get(ii.journalId);
            void 0 !== ui && this.enqueuePart(ii.journalId, ui.sequence, ii);
            break
          }
          case "videoSegmentClosed": {
            var mi;
            if (null !== (mi = this.joiner) && void 0 !== mi && mi.owns(ii.journalId)) {
              var li;
              if (this.openJournalId === ii.journalId && (this.openJournalId = null), ii.parts > 0) this.joiner.close(ii.journalId, ii.parts);
              else this.joiner.forget(ii.journalId), null === (li = this.journal) || void 0 === li || li.videoSettled(ii.journalId);
              break
            }
            const ui = this.segments.get(ii.journalId);
            if (void 0 === ui) break;
            ui.totalParts = ii.parts, this.openJournalId === ii.journalId && (this.openJournalId = null), this.maybeDone(ii.journalId, ui);
            break
          }
        }
      }
      joinedStored(ii, ui, Ui) {
        this.manifest.setVideoSegment(ui, Ui.meta, null), this.storedWhole.set(ui, ii)
      }
      joinedHandedBack(ii, ui, Ui, ei) {
        const Ri = {
          sequence: ui,
          settledParts: 0,
          totalParts: ei,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(ii, Ri), this.uploader.prefetchTargets("video", ui, "video/mp4", this.slots);
        for (const Wi of Ui) this.enqueuePart(ii, ui, Wi)
      }
      enqueuePart(ii, ui, Ui) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Ui.bytes,
          meta: {
            type: "video",
            meta: Ui.meta,
            journalId: ii,
            index: Ui.index,
            completeUntilUs: Ui.completeUntilUs,
            completeUntilIndex: Ui.completeUntilIndex
          },
          part: {
            sequence: ui,
            index: Ui.index,
            slots: this.slots
          }
        })
      }
      landed(ii, ui) {
        if (null !== ii.completeUntilUs && ii.meta.endMs > ii.meta.startMs) {
          var Ui, ei;
          const Ri = this.segments.get(ii.journalId);
          void 0 !== Ri && (Ri.landedParts = ii.index + 1), this.manifest.setVideoSegment(ui, ii.meta, ii.index + 1), null === (Ui = this.journal) || void 0 === Ui || Ui.videoPartLanded(ii.journalId, {
            partsLanded: ii.index + 1,
            completeUntilUs: ii.completeUntilUs,
            meta: ii.meta
          }, null !== (ei = ii.completeUntilIndex) && void 0 !== ei ? ei : 0)
        }
        this.settled(ii)
      }
      dropped(ii) {
        this.settled(ii), ii.journalId === this.openJournalId && ii.journalId !== this.cutJournalId && (this.cutJournalId = ii.journalId, this.cut())
      }
      listed(ii, ui) {
        if (null !== ui)
          for (const [ei, Ri] of this.segments) Ri.sequence === ii && (Ri.listedParts = Math.max(Ri.listedParts, ui), this.maybeDone(ei, Ri));
        else {
          const ui = this.storedWhole.get(ii);
          var Ui;
          void 0 !== ui && (this.storedWhole.delete(ii), null === (Ui = this.journal) || void 0 === Ui || Ui.videoSettled(ui))
        }
      }
      settled(ii) {
        const ui = this.segments.get(ii.journalId);
        void 0 !== ui && (ui.settledParts++, this.maybeDone(ii.journalId, ui))
      }
      maybeDone(ii, ui) {
        if (null === ui.totalParts || ui.settledParts < ui.totalParts) return;
        const Ui = ui.listedParts >= ui.landedParts;
        var ei, Ri;
        ui.uploaded || (ui.uploaded = !0, this.uploader.closeSegment("video", ui.sequence), Ui || null === (ei = this.journal) || void 0 === ei || ei.videoUploaded(ii));
        Ui && (this.segments.delete(ii), null === (Ri = this.journal) || void 0 === Ri || Ri.videoSettled(ii))
      }
    }
    var ou = Ui(7562),
      Fu = Ui(7557),
      xu = Ui(7541);
    const au = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Au = 64, Mu = ri.i, 9 + Au * Ku(Mu))
    };
    var Au, Mu;
    const bu = {
        msPerSecond: Wi.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Wi.desktop.captureFrameCostFloorMs
      },
      Ju = {
        count: 1,
        maxBytes: au.maxBytes
      };
    class wu {
      constructor(ii, ui) {
        this.deps = ii, this.videoStatus = ui, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new du({
          onFirstCanvas: ii => {
            void 0 === ii.noVideo ? this.attachToCanvas(ii) : (0, Fu.h)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ii.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: ii => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== ii.noVideo ? this.videoUnavailable(ii.noVideo) : null !== this.capture && (this.capture.start(ii), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: ii => {
            this.postToWorker({
              type: "resize",
              cssSize: ii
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
      attachToCanvas(ii) {
        const ui = this.deps.videoConfig;
        let Ui = null,
          ei = "video";
        if ("recorded_stills" === this.videoStatus ? (Ui = () => {
            this.startStills(ii)
          }, ei = "stills") : "no_game" === this.videoStatus && null !== ui && (Ui = () => {
            this.startVideo(ii, ui), this.setVideoStatus("not_filmed", null)
          }), null !== Ui) try {
          Ui()
        } catch (Ri) {
          console.warn(`Session replay couldn't start its ${ei}; recording DOM and events without it.`, Ri), this.videoUnavailable(`${ei} couldn't start: ${Ri instanceof Error?Ri.message:String(Ri)}`)
        }
      }
      startVideo(ii, ui) {
        var Ui, ei, Ri;
        const Wi = new Su,
          mi = (0, ri.l)(ui),
          li = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Gi = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Ii), li),
          Ii = new cu(this.deps.uploader, mi, this.deps.manifest, this.deps.journal, li, Gi);
        this.beginCapture(Wi, Ii), this.joiner = Gi, this.deps.debug.joiner = null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.stats) && void 0 !== Ui ? Ui : null;
        const vi = (0, xi.getOperatingSystem)(),
          Si = (0, Fi.d)();
        this.postToWorker({
          type: "init",
          videoConfig: ui,
          partPlan: {
            ...mi,
            partDurationMs: ui.partDurationMs,
            keyframeIntervalMs: ui.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ui.softwareEncoderPlatforms.includes(vi),
            preferQualityLatency: "ios" === vi
          },
          journalRecordingId: null !== (ei = null === (Ri = this.deps.journal) || void 0 === Ri ? void 0 : Ri.recordingId) && void 0 !== ei ? ei : null
        });
        const Pi = function(ii, ui, Ui, ei) {
          const Ri = ei && ii.streamGrabEngines.includes(Ui) ? "stream" : ii.videoFrameGrabPlatforms.includes(ui) ? "videoFrame" : "bitmap";
          return {
            path: Ri,
            frameCostFloorMs: Math.max(ii.captureFrameCostFloorMs, "stream" === Ri ? 2.5 : 0, "ios" === ui ? 3.5 : 0)
          }
        }(ui, vi, Si, Qu.isSupported() && !ii.renderer.endsWith("webgpu"));
        this.capture = new zu(Wi, ui.maxFps, {
          msPerSecond: ui.captureBudgetMsPerSecond,
          frameCostFloorMs: Pi.frameCostFloorMs
        }, {
          path: Pi.path,
          maxMacroblocks: ui.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ii => {
            this.endVideo(), this.videoStopped("stopped_error", ii)
          },
          pausedChanged: xu.j
        }), this.capture.start(ii)
      }
      startStills(ii) {
        const ui = new Su,
          Ui = new cu(this.deps.uploader, Ju, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(ui, Ui), this.postToWorker({
          type: "stillsInit",
          plan: au
        }), this.capture = new zu(ui, 2, bu, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: ii => {
            this.endVideo(), this.videoStopped("stopped_error", ii)
          },
          pausedChanged: xu.j
        }), this.capture.start(ii)
      }
      beginCapture(ii, ui) {
        ii.onmessage = ii => {
          this.onWorkerMessage(ii.data, ui)
        }, ii.onerror = ui => {
          console.error("Session replay video worker error.", ui.message), this.worker === ii && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ui.message||"it didn't load"}`))
        }, this.worker = ii, this.uploads = ui, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(ii, ui, Ui) {
        return new Tu(ii, this.deps.recording.uploadToken, new eu(ii.url), {
          stored: (ii, Ui, ei) => {
            ui().joinedStored(ii, Ui, ei), this.deps.pageExit.segmentLanded()
          },
          handBack: (ii, Ui, ei, Ri) => {
            ui().joinedHandedBack(ii, Ui, ei, Ri)
          },
          cut: Ui
        }, {
          wait: ju,
          nowMs: Date.now,
          maxHeldBytes: su[this.deps.platformType]
        })
      }
      onWorkerMessage(ii, ui) {
        var Ui, ei, Ri, Wi;
        switch (ii.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), ui.onWorkerMessage(ii, "videoSegmentOpened" === ii.type ? null === (Ui = this.deps.dom()) || void 0 === Ui ? void 0 : Ui.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(ii, document.hidden);
            break;
          case "stats":
            Ri = this.deps.debug, Wi = ii.stats, Ri.workerStats.push(Wi), Ri.workerStats.length > 120 && Ri.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(ii.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = ii.level, null === (ei = this.capture) || void 0 === ei || ei.setMaxFps(ii.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, ji.d)(),
              level: ii.level,
              maxFps: ii.maxFps,
              reason: ii.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ii.level} (${ii.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(ii.reason)
        }
      }
      videoUnavailable(ii) {
        var ui, Ui;
        null === (ui = this.capture) || void 0 === ui || ui.stop(), this.capture = null, null === (Ui = this.worker) || void 0 === Ui || Ui.terminate(), this.worker = null, this.videoStopped("stopped_error", ii)
      }
      videoStopped(ii, ui) {
        (0, Fu.h)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ui, "stopped_error" === ii && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ii, ui))
      }
      setVideoStatus(ii, ui) {
        this.videoStatus = ii, (0, Fu.h)(ii) || (0, ou.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, xu.n)(ii, ui)
      }
      maybeLogStats(ii) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ui = Math.round(1e3 * ii.encodedFrames / ii.windowMs);
        console.warn(`Session replay stats: ${ui} fps encoded, ${ii.encodeWidth}x${ii.encodeHeight} ${ii.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Fu.h)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var ii;
        null === (ii = this.capture) || void 0 === ii || ii.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ui = this.worker;
        this.worker = null, setTimeout((() => {
          null === ui || void 0 === ui || ui.terminate()
        }), 15e3)
      }
      postToWorker(ii) {
        var ui;
        null === (ui = this.worker) || void 0 === ui || ui.postMessage(ii)
      }
    }
    const Bu = 3 * Hi.c / 4,
      pu = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Lu = Ui(42796);
    const Cu = {
        count: 1,
        maxBytes: ri.i
      },
      iU = "image/jpeg";
    class uU {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hi.f;
        this.uploader = ii, this.manifest = ui, this.relay = Ui, this.keepalive = ei, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(ii, ui) {
        let {
          bytes: Ui,
          small: ei,
          atMs: Ri
        } = ii;
        const Wi = Ui.byteLength <= Cu.maxBytes ? Ui : ei;
        null !== Wi && (this.latest = {
          bytes: Wi,
          small: ei,
          atMs: Ri
        }, ui && this.upload())
      }
      upload() {
        var ii, ui;
        const Ui = this.latest;
        if (this.stopped || null === Ui || Ui.atMs <= (null !== (ii = null === (ui = this.queued) || void 0 === ui ? void 0 : ui.atMs) && void 0 !== ii ? ii : -1 / 0)) return;
        const ei = this.takeSequence();
        this.queued = {
          atMs: Ui.atMs,
          sequence: ei
        }, this.uploader.enqueue({
          kind: "still",
          contentType: iU,
          bytes: Ui.bytes,
          meta: {
            type: "still",
            atMs: Ui.atMs,
            sequence: ei
          },
          part: {
            sequence: ei,
            index: 0,
            slots: Cu
          }
        })
      }
      landed(ii) {
        this.manifest.setStill(ii.atMs, ii.sequence), this.uploader.closeSegment("still", ii.sequence)
      }
      dropped(ii) {
        this.uploader.closeSegment("still", ii.sequence)
      }
      beacon() {
        var ii, ui, Ui, ei;
        const Ri = this.latest;
        if (this.stopped || null === Ri || Ri.atMs <= (null !== (ii = null === (ui = this.manifest.contents.still) || void 0 === ui ? void 0 : ui.atMs) && void 0 !== ii ? ii : -1 / 0)) return;
        const Wi = (null === (Ui = this.queued) || void 0 === Ui ? void 0 : Ui.atMs) === Ri.atMs ? this.queued : null;
        if (null !== Wi && this.keepalive.isInFlight(iU)) return void this.manifest.setStill(Ri.atMs, Wi.sequence);
        const mi = null !== (ei = null === Wi || void 0 === Wi ? void 0 : Wi.sequence) && void 0 !== ei ? ei : this.nextSequence,
          li = this.uploader.peekTarget("still", mi, 0);
        if (void 0 !== li)
          for (const Gi of [Ri.bytes, Ri.small])
            if (null !== Gi && this.sendBeacon(li, Gi)) return null === Wi && this.takeSequence(), void this.manifest.setStill(Ri.atMs, mi)
      }
      sendBeacon(ii, ui) {
        var Ui, ei;
        const Ri = null !== (Ui = null === (ei = this.relay) || void 0 === ei ? void 0 : ei.beacon({
          method: "POST",
          url: ii.url,
          fields: ii.fields
        }, ui, iU, this.keepalive)) && void 0 !== Ui ? Ui : null;
        if (null !== Ri) return Ri;
        const {
          form: Wi,
          byteLength: mi
        } = (0, Lu.e)(ii, ui, iU);
        return this.keepalive.sendUploadBeacon(ii.url, Wi, mi)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const ii = this.nextSequence++;
        return this.prefetchNext(), ii
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, iU, Cu)
      }
    }
    var UU = Ui(7551),
      eU = Ui(42804),
      RU = Ui(42809),
      WU = Ui(42817),
      mU = Ui(9896),
      lU = Ui(9900);

    function GU(ii) {
      return 50 * Math.floor(ii / 50)
    }
    class IU {
      constructor() {
        this.writer = new mU.e((0, ji.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(ii, ui, Ui) {
        null !== ii && (this.setActionBits(ii.getActionBits(), (0, ji.d)()), this.setPointerLocked(ii.isPointerLocked(), (0, ji.d)()), this.unsubscribers.push(ii.onKey(((ii, ui, ei, Ri, Wi, mi) => {
          const li = (0, lU.e)(ii);
          Wi || !Ui ? this.writer.writeKey(GU(mi), li, ui, ei, Ri) : 0 !== li && null === (0, lU.i)(ii) && this.writer.writeKey(GU(mi), 0, ui, ei, Ri)
        })), ii.onActions(((ii, ui) => {
          this.setActionBits(ii, ui)
        })), ii.onPointerLock(((ii, ui) => {
          this.setPointerLocked(ii, ui)
        })))), this.unsubscribers.push((0, Yu.cb)((() => {
          const ii = (0, Yu.j)();
          this.writer.writeFrame((0, ji.d)() - ii, ii), this.framesSinceFpsSample++, ui()
        })))
      }
      writeState(ii, ui) {
        this.writer.writeState((0, ji.d)(), {
          backingWidth: ii.canvas.width,
          backingHeight: ii.canvas.height,
          cssWidth: ii.cssWidth,
          cssHeight: ii.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: ii.renderer,
          pingMs: ii.pingMs,
          hidden: ui,
          qualityLevel: ii.qualityLevel
        })
      }
      writeEvent(ii) {
        this.writer.writeEvent((0, ji.d)(), ii)
      }
      sampleFps() {
        const ii = performance.now(),
          ui = ii - this.lastFpsSampleMs,
          Ui = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = ii, this.framesSinceFpsSample = 0, 0 === Ui || ui <= 0 ? null : 1e3 * Ui / ui
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const ii = this.writer.chunkStartMs,
          ui = (0, ji.d)(),
          Ui = this.writer.takeChunk(ui);
        return 0 !== this.actionBits && this.writer.writeActions(ui, this.actionBits), this.pointerLocked && this.writer.writeEvent(ui, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Ui,
          startMs: ii,
          endMs: ui
        }
      }
      stop() {
        for (const ii of this.unsubscribers) ii();
        this.unsubscribers = []
      }
      setPointerLocked(ii, ui) {
        ii !== this.pointerLocked && (this.pointerLocked = ii, this.writer.writeEvent(ui, ii ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(ii, ui) {
        ii !== this.actionBits && (this.actionBits = ii, this.writer.writeActions(GU(ui), ii))
      }
    }
    var vU = Ui(42823);
    class SU {
      constructor(ii, ui) {
        var Ui;
        this.recording = ii, this.telemetry = new IU, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const ei = ui.dryRun ? null : null !== (Ui = ii.partJoiner) && void 0 !== Ui ? Ui : null,
          Ri = null === ei ? null : (0, iu.j)(Ru(ei)),
          mi = ui.dryRun ? new Lu.c : new Lu.d((0, Vi.c)().segmentUploadUrl, {
            relay: Ri
          }),
          li = ui.dryRun ? function(ii) {
            var ui, Ui, ei, Ri;
            const mi = Wi[ii],
              li = Ji("replayLowMemoryFps");
            return {
              ...mi,
              maxFps: null !== (ui = Ji("replayMaxFps")) && void 0 !== ui ? ui : mi.maxFps,
              maxMacroblocks: null !== (Ui = Ji("replayMaxMacroblocks")) && void 0 !== Ui ? Ui : mi.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (ei = Ji("replayCaptureBudgetMs")) && void 0 !== ei ? ei : mi.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Ri = Ji("replayCaptureCostFloorMs")) && void 0 !== Ri ? Ri : mi.captureFrameCostFloorMs,
              softwareEncoderPlatforms: wi("replayEncoder", "software", "hardware", mi.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: wi("replayGrab", "videoFrame", "bitmap", mi.videoFrameGrabPlatforms),
              streamGrabEngines: Bi(mi.streamGrabEngines),
              lowMemoryVideo: null === li ? mi.lowMemoryVideo : {
                ...mi.lowMemoryVideo,
                maxFps: li
              }
            }
          }(ui.platformType) : ii.videoConfig && (Ii = ii.videoConfig, vi = ui.platformType, {
            ...Wi[vi],
            ...Ii
          });
        var Ii, vi;
        const Si = (0, Fu.b)(li);
        this.videoConfig = li && (0, Fu.d)(li), (0, ou.m)((0, Fu.h)(Si) ? "video" : "dom_only", ii), this.manifest = new Ki(ii.recordingId, ii.uploadToken, !ui.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: ii.expiresAtMs - 6e4,
          onSend: ii => {
            var ui;
            null === (ui = this.journal) || void 0 === ui || ui.manifestSent(ii)
          },
          onListed: ii => {
            let {
              list: ui,
              value: Ui
            } = ii;
            var ei, Ri;
            if ("videoSegments" === ui) null === (ei = this.video.uploads) || void 0 === ei || ei.listed(Ui.sequence, null !== (Ri = Ui.parts) && void 0 !== Ri ? Ri : null);
            else if ("telemetrySegments" === ui) {
              var Wi;
              null === (Wi = this.journal) || void 0 === Wi || Wi.telemetrySettled(Ui.sequence)
            } else {
              var mi;
              null === (mi = this.journal) || void 0 === mi || mi.domSettled(Ui.sequence)
            }
          }
        }), !ui.dryRun && WU.b.supported && (this.journal = new lu(new WU.b, ii, this.manifest.contents, (0, Vi.c)())), this.debug = function() {
          const ii = {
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
          return window.sessionReplayDebug = ii, ii
        }(), this.uploader = new yu(mi, ii.uploadToken, {
          ...ku,
          maxBacklogBytes: pu[ui.platformType],
          wait: ju
        }, {
          onUploaded: (ii, ui) => {
            var Ui;
            this.debug.uploadedBytesByKind[ii.kind] = (null !== (Ui = this.debug.uploadedBytesByKind[ii.kind]) && void 0 !== Ui ? Ui : 0) + ii.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ii.meta, ui, ii.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (ii, ui, Ui) => {
            var ei;
            if (console.warn(`Session replay dropped a ${ii.kind} segment: ${ui}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ii.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (ei = this.video.uploads) || void 0 === ei || ei.dropped(ii.meta);
            else if ("still" === ii.meta.type) this.stills.dropped(ii.meta);
            else if ("telemetry" === ii.meta.type && null !== Ui) {
              var Ri;
              null === (Ri = this.journal) || void 0 === Ri || Ri.telemetrySettled(Ui)
            } else if ("dom" === ii.meta.type && null !== Ui) {
              var Wi;
              null === (Wi = this.journal) || void 0 === Wi || Wi.domSettled(Ui)
            }
          },
          onStopped: ii => {
            this.stop(`uploads refused: ${ii}`)
          }
        }), this.stills = new uU(this.uploader, this.manifest, Ri), this.pageExit = new Gu({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var ii, ui;
            null === (ii = this.dom) || void 0 === ii || ii.cut(), null === (ui = this.dom) || void 0 === ui || ui.cutAfterNextBatch()
          },
          postToWorker: ii => {
            this.video.postToWorker(ii)
          },
          writeEvent: ii => {
            this.telemetry.writeEvent(ii)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var ii;
            null === (ii = this.video.joiner) || void 0 === ii || ii.releaseAll()
          }
        }), this.video = new wu({
          recording: ii,
          videoConfig: this.videoConfig,
          joinerAccess: ei,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ui.dryRun ? {
            logStats: !0 === Ai.i.getItem("replayLogStats")
          } : bi,
          platformType: ui.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, Si);
        const Pi = ui.dryRun ? function() {
          var ii;
          const ui = null !== (ii = (0, Mi.e)() ? ai.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ii ? ii : Ai.i.getItem("replayPostHogHost");
          return "string" === typeof ui && ui.length > 0 ? {
            apiHost: ui,
            projectApiKey: "dry-run"
          } : null
        }() : ii.posthog;
        if (this.ownFpsMonitor = null === Pi ? new vU.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Gi.h.subscribe("sessionReplayLowFps", (ii => {
            let {
              low: ui
            } = ii;
            this.isStopped || this.onLowFps(ui)
          })), Gi.h.subscribe("sessionReplayStayProgress", (ii => {
            !this.isStopped && this.manifest.updateCurrentStay(ii) && this.manifest.sendSoon()
          })), Gi.h.subscribe("sessionReplayGameQuit", (ii => {
            let {
              reasons: ui,
              gameName: Ui
            } = ii;
            ui.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Ui) && this.pageExit.sendManifest()
          })), null !== ui.currentGame && (this.listStay(ui.currentGame), Gi.h.dS("sessionReplayStayOpened", ui.currentGame.gameNameWithVariation)), this.start(ii.expiresAtMs), this.dom = null, null !== Pi) {
          const Ui = new qi(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: ii => this.isStopped || this.pageExit.isHiding || document.hidden && !ii
          }, this.journal, new gi.b, ui.dryRun ? null : new oi(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Ui, (0, xu.d)({
            recording: ii,
            posthog: Pi,
            videoStatus: this.video.videoStatus,
            dryRun: ui.dryRun,
            timelineJournal: this.journal,
            onDomBatch: ii => {
              Ui.add(ii)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var ii, ui;
        return null !== (ii = null === (ui = this.videoConfig) || void 0 === ui ? void 0 : ui.manifestIntervalMs) && void 0 !== ii ? ii : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(ii) {
        const {
          lobbyName: ui,
          ...Ui
        } = ii;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ui ? Ui : {
          ...Ui,
          lobbyName: ui
        })
      }
      gameJoined(ii) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(ii), Gi.h.dS("sessionReplayStayOpened", ii.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(ii, ui) {
        this.isStopped || (this.manifest.addCreatorGrant(ii, ui), this.manifest.send())
      }
      onLowFps(ii) {
        this.lowFpsOpen = ii, ii && this.manifest.flagCurrentGame("lowFps")
      }
      start(ii) {
        const ui = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var ii;
          this.flushTelemetry(), null === (ii = this.dom) || void 0 === ii || ii.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, ii - Date.now() - 6e4))), this.pageExit.listen(ui), this.telemetry.attach((0, RU.c)(), (() => {
          var ii;
          null === (ii = this.video.capture) || void 0 === ii || ii.onAfterRender()
        }), (0, mi.B)(this.recording));
        for (const Ui of ["error", "unhandledrejection"]) window.addEventListener(Ui, (ii => {
          (0, eU.c)(ii) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ui
        });
        (0, Fu.c)((() => {
          this.video.onCellular()
        }), ui), null !== this.journal && (0, UU.e)(ui)
      }
      stop(ii) {
        var ui, Ui;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${ii}`), this.debug.stoppedReason = ii, this.lifetime.abort();
          for (const ii of this.timers) clearTimeout(ii);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, xu.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (ui = this.dom) || void 0 === ui || ui.cut(), null === (Ui = this.dom) || void 0 === Ui || Ui.close(), this.video.endVideo(), this.manifest.send(), (0, ou.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var ii, ui;
        const Ui = this.video.canvasWatch.check();
        if (null === Ui) return;
        const {
          cssSize: ei
        } = this.video.canvasWatch, Ri = (0, li.e)();
        this.telemetry.writeState({
          canvas: null !== (ii = Ui.backing) && void 0 !== ii ? ii : Ui.canvas,
          cssWidth: ei.width,
          cssHeight: ei.height,
          renderer: Ui.renderer,
          pingMs: Ri,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Bu && this.flushTelemetry();
        const Wi = this.telemetry.sampleFps(),
          mi = document.hidden ? null : Wi;
        if (null === (ui = this.ownFpsMonitor) || void 0 === ui || ui.addSample(mi, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: mi,
            pingMs: Ri
          }), null !== this.video.capture) {
          const {
            averageMs: ii,
            fps: ui,
            grabPath: Ui
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: ii,
            budgetFps: ui,
            grabPath: Ui
          }
        }
      }
      onSegmentUploaded(ii, ui, Ui) {
        var ei;
        if ("video" === ii.type) null === (ei = this.video.uploads) || void 0 === ei || ei.landed(ii, ui);
        else if ("still" === ii.type) this.stills.landed(ii);
        else if ("dom" === ii.type) {
          var Ri;
          null === (Ri = this.journal) || void 0 === Ri || Ri.domLanded(ui, ii.chunk), this.manifest.addDomSegment({
            sequence: ui,
            ...ii.chunk
          })
        } else {
          var Wi;
          null === (Wi = this.journal) || void 0 === Wi || Wi.telemetryLanded(ui, Ui, ii.startMs, ii.endMs), this.manifest.addTelemetrySegment(ui, ii.startMs, ii.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: ii,
          startMs: ui,
          endMs: Ui
        } = this.telemetry.takeChunk(), ei = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: ii,
          meta: {
            type: "telemetry",
            startMs: ui,
            endMs: Ui
          }
        });
        var Ri;
        null !== ei && (null === (Ri = this.journal) || void 0 === Ri || Ri.telemetryQueued(ei, ii, ui, Ui));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39087: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      i: () => Ri,
      l: () => li,
      n: () => Wi,
      q: () => mi
    });
    const ei = 4194304,
      Ri = 16777216,
      Wi = 25,
      mi = 4096,
      li = 8192
  },
  39083: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      d: () => Gi,
      e: () => Ri,
      g: () => li,
      k: () => mi,
      m: () => vi,
      n: () => Ii,
      p: () => Si
    });
    var ei = Ui(39087);
    const Ri = "/v1/part",
      Wi = "/v1/finish",
      mi = "/v1/release",
      li = "/v1/relay",
      Gi = ei.e,
      Ii = 6e4,
      vi = 15e3;

    function Si(ii) {
      return Math.ceil(ii / 16384 * 1e3)
    }
  },
  9896: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ri,
      g: () => ki
    });
    var ei = Ui(9900);
    const Ri = 827609666,
      Wi = 2,
      mi = 1,
      li = 13,
      Gi = 1,
      Ii = 2,
      vi = 3,
      Si = 4,
      Pi = 5,
      Di = 7,
      Zi = 19,
      Xi = 6,
      Qi = 7,
      zi = 7,
      Yi = 1,
      di = 2,
      si = 4,
      Oi = 65535,
      ti = 10,
      Ti = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      qi = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function gi(ii) {
      return Math.max(0, Math.min(Oi, Math.round(ii)))
    }
    class ri {
      constructor(ii) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(ii)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - li
      }
      writeFrame(ii, ui) {
        this.reserve(Di);
        const Ui = this.view,
          ei = this.length;
        Ui.setUint8(ei, Gi), Ui.setUint32(ei + 1, this.timeUnits(ii), !0), Ui.setUint16(ei + 5, gi(100 * ui), !0), this.length += Di
      }
      writeState(ii, ui) {
        this.reserve(Zi);
        const Ui = this.view,
          ei = this.length;
        Ui.setUint8(ei, Ii), Ui.setUint32(ei + 1, this.timeUnits(ii), !0), Ui.setUint16(ei + 5, gi(ui.backingWidth), !0), Ui.setUint16(ei + 7, gi(ui.backingHeight), !0), Ui.setUint16(ei + 9, gi(ui.cssWidth), !0), Ui.setUint16(ei + 11, gi(ui.cssHeight), !0), Ui.setUint16(ei + 13, gi(100 * ui.devicePixelRatio), !0), Ui.setUint8(ei + 15, Ti.indexOf(ui.renderer)), Ui.setUint16(ei + 16, null === ui.pingMs ? Oi : gi(Math.min(ui.pingMs, Oi - 1)), !0), Ui.setUint8(ei + 18, (ui.hidden ? 1 : 0) | (7 & ui.qualityLevel) << 1), this.length += Zi
      }
      writeEvent(ii, ui) {
        this.reserve(Xi);
        const Ui = this.length;
        this.view.setUint8(Ui, vi), this.view.setUint32(Ui + 1, this.timeUnits(ii), !0), this.view.setUint8(Ui + 5, qi.indexOf(ui)), this.length += Xi
      }
      writeActions(ii, ui) {
        this.reserve(Qi);
        const Ui = this.length;
        this.view.setUint8(Ui, Si), this.view.setUint32(Ui + 1, this.timeUnits(ii), !0), this.view.setUint16(Ui + 5, ui, !0), this.length += Qi
      }
      writeKey(ii, ui, Ui, ei, Ri) {
        this.reserve(zi);
        const Wi = this.length;
        this.view.setUint8(Wi, Pi), this.view.setUint32(Wi + 1, this.timeUnits(ii), !0), this.view.setUint8(Wi + 5, ui), this.view.setUint8(Wi + 6, (Ui ? Yi : 0) | (ei ? di : 0) | (Ri ? si : 0)), this.length += zi
      }
      takeChunk(ii) {
        const ui = this.buffer.slice(0, this.length);
        return this.startChunk(ii), ui
      }
      startChunk(ii) {
        this.baseEpochMs = ii, this.view.setUint32(0, Ri, !0), this.view.setUint8(4, Wi), this.view.setFloat64(5, ii, !0), this.length = li
      }
      timeUnits(ii) {
        return Math.max(0, Math.round((ii - this.baseEpochMs) * ti))
      }
      reserve(ii) {
        if (this.length + ii <= this.buffer.byteLength) return;
        const ui = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ui).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ui, this.view = new DataView(ui)
      }
    }

    function ki(ii) {
      const ui = new DataView(ii),
        Ui = ii.byteLength < li ? 0 : ui.getUint8(4);
      if (Ui < mi || Ui > Wi || ui.getUint32(0, !0) !== Ri) throw new Error(`Not a version ${mi}-${Wi} replay telemetry chunk`);
      const gi = ui.getFloat64(5, !0),
        ri = {
          baseEpochMs: gi,
          inputRecorded: Ui >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        ki = ii => gi + ui.getUint32(ii, !0) / ti;
      let ji = li;
      for (; ji < ii.byteLength;) {
        const ii = ui.getUint8(ji);
        if (ii === Gi) ri.frames.push({
          atMs: ki(ji + 1),
          cpuFrameMs: ui.getUint16(ji + 5, !0) / 100
        }), ji += Di;
        else if (ii === Ii) {
          var ni;
          const ii = ui.getUint16(ji + 16, !0),
            Ui = ui.getUint8(ji + 18);
          ri.states.push({
            atMs: ki(ji + 1),
            backingWidth: ui.getUint16(ji + 5, !0),
            backingHeight: ui.getUint16(ji + 7, !0),
            cssWidth: ui.getUint16(ji + 9, !0),
            cssHeight: ui.getUint16(ji + 11, !0),
            devicePixelRatio: ui.getUint16(ji + 13, !0) / 100,
            renderer: null !== (ni = Ti[ui.getUint8(ji + 15)]) && void 0 !== ni ? ni : "unknown",
            pingMs: ii === Oi ? null : ii,
            hidden: 1 === (1 & Ui),
            qualityLevel: Ui >> 1 & 7
          }), ji += Zi
        } else if (ii === vi) {
          var Vi;
          ri.events.push({
            atMs: ki(ji + 1),
            event: null !== (Vi = qi[ui.getUint8(ji + 5)]) && void 0 !== Vi ? Vi : "none"
          }), ji += Xi
        } else if (ii === Si && ri.inputRecorded) ri.actions.push({
          atMs: ki(ji + 1),
          bits: ui.getUint16(ji + 5, !0)
        }), ji += Qi;
        else {
          if (ii !== Pi || !ri.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ii} at byte ${ji}`);
          {
            var Hi;
            const ii = ui.getUint8(ji + 6);
            ri.keys.push({
              atMs: ki(ji + 1),
              code: null !== (Hi = ei.b[ui.getUint8(ji + 5)]) && void 0 !== Hi ? Hi : ei.b[0],
              down: 0 !== (ii & Yi),
              bound: 0 !== (ii & di),
              inPlay: 0 !== (ii & si)
            }), ji += zi
          }
        }
      }
      return ri
    }
  },
  42734: (ii, ui, Ui) => {
    function ei() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Ri(ii) {
      return ii instanceof Uint8Array && (!ei() || !Buffer.isBuffer(ii))
    }

    function Wi(ii) {
      return ii instanceof ArrayBuffer
    }

    function mi(ii) {
      return !!ei() && Buffer.isBuffer(ii)
    }
    var li = Ui(42741).c,
      Gi = Ui(42747).c,
      Ii = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ui.c = function(ii) {
      if (!Ri(ii) && !Wi(ii) && !mi(ii)) throw new TypeError(Ii);
      var ui = !1,
        Ui = !1;
      Ri(ii) ? ui = !0 : Wi(ii) && (Ui = !0, ii = new Uint8Array(ii));
      var ei, li, vi, Si = new Gi(ii),
        Pi = Si.maxCompressedLength();
      if (ui ? (ei = new Uint8Array(Pi), vi = Si.compressToBuffer(ei)) : Ui ? (ei = new ArrayBuffer(Pi), li = new Uint8Array(ei), vi = Si.compressToBuffer(li)) : (ei = Buffer.alloc(Pi), vi = Si.compressToBuffer(ei)), !ei.slice) {
        var Di = new Uint8Array(Array.prototype.slice.call(ei, 0, vi));
        if (ui) return Di;
        if (Ui) return Di.buffer;
        throw new Error("Not implemented")
      }
      return ei.slice(0, vi)
    }
  },
  42747: (ii, ui) => {
    var Ui = new Array(15);

    function ei(ii, ui) {
      return 506832829 * ii >>> ui
    }

    function Ri(ii, ui) {
      return ii[ui] + (ii[ui + 1] << 8) + (ii[ui + 2] << 16) + (ii[ui + 3] << 24)
    }

    function Wi(ii, ui, Ui) {
      return ii[ui] === ii[Ui] && ii[ui + 1] === ii[Ui + 1] && ii[ui + 2] === ii[Ui + 2] && ii[ui + 3] === ii[Ui + 3]
    }

    function mi(ii, ui, Ui, ei, Ri) {
      return Ui <= 60 ? (ei[Ri] = Ui - 1 << 2, Ri += 1) : Ui < 256 ? (ei[Ri] = 240, ei[Ri + 1] = Ui - 1, Ri += 2) : (ei[Ri] = 244, ei[Ri + 1] = Ui - 1 & 255, ei[Ri + 2] = Ui - 1 >>> 8, Ri += 3),
        function(ii, ui, Ui, ei, Ri) {
          var Wi;
          for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
        }(ii, ui, ei, Ri, Ui), Ri + Ui
    }

    function li(ii, ui, Ui, ei) {
      return ei < 12 && Ui < 2048 ? (ii[ui] = 1 + (ei - 4 << 2) + (Ui >>> 8 << 5), ii[ui + 1] = 255 & Ui, ui + 2) : (ii[ui] = 2 + (ei - 1 << 2), ii[ui + 1] = 255 & Ui, ii[ui + 2] = Ui >>> 8, ui + 3)
    }

    function Gi(ii, ui, Ui, ei) {
      for (; ei >= 68;) ui = li(ii, ui, Ui, 64), ei -= 64;
      return ei > 64 && (ui = li(ii, ui, Ui, 60), ei -= 60), li(ii, ui, Ui, ei)
    }

    function Ii(ii, ui, li, Ii, vi) {
      for (var Si = 1; 1 << Si <= li && Si <= 14;) Si += 1;
      var Pi = 32 - (Si -= 1);
      "undefined" === typeof Ui[Si] && (Ui[Si] = new Uint16Array(1 << Si));
      var Di, Zi = Ui[Si];
      for (Di = 0; Di < Zi.length; Di++) Zi[Di] = 0;
      var Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, qi, gi = ui + li,
        ri = ui,
        ki = ui,
        ji = !0;
      if (li >= 15)
        for (Xi = gi - 15, zi = ei(Ri(ii, ui += 1), Pi); ji;) {
          si = 32, Yi = ui;
          do {
            if (Qi = zi, Oi = si >>> 5, si += 1, Yi = (ui = Yi) + Oi, ui > Xi) {
              ji = !1;
              break
            }
            zi = ei(Ri(ii, Yi), Pi), di = ri + Zi[Qi], Zi[Qi] = ui - ri
          } while (!Wi(ii, ui, di));
          if (!ji) break;
          vi = mi(ii, ki, ui - ki, Ii, vi);
          do {
            for (ti = ui, Ti = 4; ui + Ti < gi && ii[ui + Ti] === ii[di + Ti];) Ti += 1;
            if (ui += Ti, vi = Gi(Ii, vi, ti - di, Ti), ki = ui, ui >= Xi) {
              ji = !1;
              break
            }
            Zi[ei(Ri(ii, ui - 1), Pi)] = ui - 1 - ri, di = ri + Zi[qi = ei(Ri(ii, ui), Pi)], Zi[qi] = ui - ri
          } while (Wi(ii, ui, di));
          if (!ji) break;
          zi = ei(Ri(ii, ui += 1), Pi)
        }
      return ki < gi && (vi = mi(ii, ki, gi - ki, Ii, vi)), vi
    }

    function vi(ii) {
      this.array = ii
    }
    vi.prototype.maxCompressedLength = function() {
      var ii = this.array.length;
      return 32 + ii + Math.floor(ii / 6)
    }, vi.prototype.compressToBuffer = function(ii) {
      var ui, Ui = this.array,
        ei = Ui.length,
        Ri = 0,
        Wi = 0;
      for (Wi = function(ii, ui, Ui) {
          do {
            ui[Ui] = 127 & ii, (ii >>>= 7) > 0 && (ui[Ui] += 128), Ui += 1
          } while (ii > 0);
          return Ui
        }(ei, ii, Wi); Ri < ei;) Wi = Ii(Ui, Ri, ui = Math.min(ei - Ri, 65536), ii, Wi), Ri += ui;
      return Wi
    }, ui.c = vi
  },
  42741: (ii, ui) => {
    var Ui = [0, 255, 65535, 16777215, 4294967295];

    function ei(ii, ui, Ui, ei, Ri) {
      var Wi;
      for (Wi = 0; Wi < Ri; Wi++) Ui[ei + Wi] = ii[ui + Wi]
    }

    function Ri(ii, ui, Ui, ei) {
      var Ri;
      for (Ri = 0; Ri < ei; Ri++) ii[ui + Ri] = ii[ui - Ui + Ri]
    }

    function Wi(ii) {
      this.array = ii, this.pos = 0
    }
    Wi.prototype.readUncompressedLength = function() {
      for (var ii, ui, Ui = 0, ei = 0; ei < 32 && this.pos < this.array.length;) {
        if (ii = this.array[this.pos], this.pos += 1, (ui = 127 & ii) << ei >>> ei !== ui) return -1;
        if (Ui |= ui << ei, ii < 128) return Ui;
        ei += 7
      }
      return -1
    }, Wi.prototype.uncompressToBuffer = function(ii) {
      for (var ui, Wi, mi, li, Gi = this.array, Ii = Gi.length, vi = this.pos, Si = 0; vi < Gi.length;)
        if (ui = Gi[vi], vi += 1, 0 === (3 & ui)) {
          if ((Wi = 1 + (ui >>> 2)) > 60) {
            if (vi + 3 >= Ii) return !1;
            mi = Wi - 60, Wi = 1 + ((Wi = Gi[vi] + (Gi[vi + 1] << 8) + (Gi[vi + 2] << 16) + (Gi[vi + 3] << 24)) & Ui[mi]), vi += mi
          }
          if (vi + Wi > Ii) return !1;
          ei(Gi, vi, ii, Si, Wi), vi += Wi, Si += Wi
        } else {
          switch (3 & ui) {
            case 1:
              Wi = 4 + (ui >>> 2 & 7), li = Gi[vi] + (ui >>> 5 << 8), vi += 1;
              break;
            case 2:
              if (vi + 1 >= Ii) return !1;
              Wi = 1 + (ui >>> 2), li = Gi[vi] + (Gi[vi + 1] << 8), vi += 2;
              break;
            case 3:
              if (vi + 3 >= Ii) return !1;
              Wi = 1 + (ui >>> 2), li = Gi[vi] + (Gi[vi + 1] << 8) + (Gi[vi + 2] << 16) + (Gi[vi + 3] << 24), vi += 4
          }
          if (0 === li || li > Si) return !1;
          Ri(ii, Si, li, Wi), Si += Wi
        } return !0
    }, ui.c = Wi
  },
  41539: ii => {
    ii.exports = function(ii, ui, Ui, ei) {
      var Ri = self || window;
      try {
        try {
          var Wi;
          try {
            Wi = new Ri.Blob([ii])
          } catch (Ii) {
            (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
          }
          var mi = Ri.URL || Ri.webkitURL,
            li = mi.createObjectURL(Wi),
            Gi = new Ri[ui](li, Ui);
          return mi.revokeObjectURL(li), Gi
        } catch (Ii) {
          return new Ri[ui]("data:application/javascript,".concat(encodeURIComponent(ii)), Ui)
        }
      } catch (Ii) {
        if (!ei) throw Error("Inline worker is not supported");
        return new Ri[ui](ei, Ui)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);