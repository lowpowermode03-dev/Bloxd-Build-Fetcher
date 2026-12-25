export const id = 73;
export const ids = [73];
export const modules = {
  42805: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      SessionReplayRecorder: () => dB
    });
    const kt = {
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
      St = {
        ...kt,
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
      Nt = {
        desktop: kt,
        mobile: {
          ...St,
          maxFps: 5
        },
        tablet: St
      };
    var gt = Bt(5879),
      Lt = Bt(1761),
      Yt = Bt(19),
      Dt = Bt(39145);
    const dt = [2, 4, 9, 3],
      xt = gt.h,
      nt = [xt.MouseInteraction, xt.MouseMove, xt.TouchMove],
      Ut = [xt.MouseMove, xt.MouseInteraction, xt.Scroll, xt.ViewportResize, xt.Input, xt.TouchMove, xt.MediaInteraction, xt.Drag],
      Mt = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function it(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return !1;
      const rt = tt.timestamp;
      return "number" === typeof rt && rt > 0 && rt <= 864e13
    }

    function Wt(tt) {
      var rt;
      return tt.type === gt.d.IncrementalSnapshot ? null === (rt = tt.data) || void 0 === rt ? void 0 : rt.source : void 0
    }
    class ft {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(tt) {
        this.eventCount++;
        const rt = Wt(tt);
        this.timestamps.push(tt.timestamp), this.active.push(function(tt) {
          var rt;
          return Ut.includes(Wt(tt)) || tt.type === gt.d.Custom && (null === (rt = tt.data) || void 0 === rt ? void 0 : rt.tag) === gt.s.active
        }(tt));
        const Bt = function(tt) {
          var rt;
          const Bt = tt.data;
          if (tt.type === gt.d.Custom && "$json_ld" === (null === Bt || void 0 === Bt ? void 0 : Bt.tag)) return;
          const kt = "string" === typeof(null === Bt || void 0 === Bt ? void 0 : Bt.href) ? Bt.href.trim() : void 0,
            St = "string" === typeof(null === Bt || void 0 === Bt || null === (rt = Bt.payload) || void 0 === rt ? void 0 : rt.href) ? Bt.payload.href.trim() : void 0;
          return kt || St || void 0
        }(tt);
        Bt && this.addUrl(Bt), rt === xt.MouseInteraction && dt.includes(tt.data.type) && this.clickCount++, rt === xt.Input && this.keypressCount++, nt.includes(rt) && this.mouseActivityCount++;
        const kt = tt.data;
        if (tt.type === gt.d.Plugin && "rrweb/console@1" === (null === kt || void 0 === kt ? void 0 : kt.plugin)) {
          var St;
          const tt = Mt.get(null === (St = kt.payload) || void 0 === St ? void 0 : St.level);
          "warn" === tt ? this.consoleWarnCount++ : "error" === tt ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(tt) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: tt,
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
      addUrl(tt) {
        const rt = tt.slice(0, Dt.m);
        this.firstUrl ??= rt, this.urls.size < Dt.i && !this.urls.has(rt) && this.urlsLength + rt.length <= Dt.h && (this.urls.add(rt), this.urlsLength += rt.length)
      }
      activeMs() {
        var tt;
        const rt = this.timestamps.map(((tt, rt) => rt)).sort(((tt, rt) => this.timestamps[tt] - this.timestamps[rt]));
        let Bt = 0,
          kt = null,
          St = 0;
        for (const gt of rt) {
          const tt = this.timestamps[gt],
            rt = this.active[gt],
            Lt = !kt || rt && !kt.isActive || kt.isActive && St + 5e3 < tt;
          var Nt;
          if (St = rt ? tt : St, Lt) null !== (Nt = kt) && void 0 !== Nt && Nt.isActive && (Bt += Math.max(1, kt.end - kt.start)), kt = {
            start: tt,
            end: tt,
            isActive: rt
          };
          else kt.end = tt
        }
        return null !== (tt = kt) && void 0 !== tt && tt.isActive && (Bt += Math.max(1, kt.end - kt.start)), Math.floor(Bt)
      }
    }
    const Kt = Dt.e / 3;
    class Zt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = tt, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ft, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(tt) {
        const rt = tt.events.filter(it),
          Bt = rt.map((rt => JSON.stringify([tt.windowId, rt]) + "\n"));
        if (0 === Bt.length) return [];
        const kt = [],
          St = Bt.reduce(((tt, rt) => tt + rt.length), 0);
        !this.isEmpty && this.chars + St > this.chunkChars && kt.push(this.finish());
        let Nt = !1;
        return rt.forEach(((tt, rt) => {
          const St = Bt[rt];
          !this.isEmpty && this.chars + St.length > this.chunkChars && (kt.push(this.finish()), Nt = !1), Nt || (this.counter.addMessage(), Nt = !0), this.counter.addEvent(tt), this.lines.push(St), this.chars += St.length, this.startMs = Math.min(this.startMs, tt.timestamp), this.endMs = Math.max(this.endMs, tt.timestamp), this.holdsSnapshot ||= tt.type === gt.d.FullSnapshot || tt.type === gt.d.Meta
        })), kt.filter((tt => null !== tt))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: tt,
          endMs: rt,
          counter: Bt,
          holdsSnapshot: kt,
          chunkIndex: St,
          tailedChars: Nt
        } = this, gt = {
          text: this.lines.join(""),
          startMs: tt,
          endMs: rt,
          counter: Bt,
          holdsSnapshot: kt,
          chunkIndex: St,
          tailedChars: Nt
        };
        return this.reset(), gt
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Kt) return null;
        const tt = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, tt
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new ft, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Xt(tt) {
      let {
        text: rt
      } = tt;
      return rt.length <= Kt
    }

    function Qt(tt) {
      const {
        text: rt,
        startMs: Bt,
        endMs: kt,
        counter: St,
        chunkIndex: Nt,
        tailedChars: gt
      } = tt;
      return gt !== rt.length && Xt(tt) ? {
        chunkIndex: Nt,
        fromChar: gt,
        text: rt.slice(gt),
        startMs: Bt,
        endMs: kt,
        summary: St.finish(0)
      } : null
    }

    function wt(tt, rt) {
      let {
        startMs: Bt,
        endMs: kt,
        counter: St,
        holdsSnapshot: Nt
      } = tt, {
        bytes: gt,
        inflatedBytes: Lt
      } = rt;
      return gt.byteLength > Dt.c || Lt > Dt.e ? (console.warn(`Session replay: dropped a ${Lt}-byte page recording chunk, over the size limits`), null) : {
        bytes: gt,
        startMs: Bt,
        endMs: kt,
        summary: St.finish(Lt),
        holdsSnapshot: Nt
      }
    }
    var ht = Bt(42812);
    class Ot {
      constructor(tt, rt, Bt, kt, St) {
        this.uploader = tt, this.timing = rt, this.journal = Bt, this.packer = kt, this.exit = St, this.writer = new Zt, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(tt) {
        this.pack(this.writer.add(tt)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const rt = this.journal;
        null === rt || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const tt = this.writer.takeTail();
          null !== tt && rt.domTail(tt)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const tt = this.writer.finish();
        this.pack(null === tt ? [] : [tt])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const tt = this.packing[this.packing.length - 1];
        return void 0 !== tt ? new Promise((rt => {
          const Bt = tt.onQueued;
          tt.onQueued = () => {
            null === Bt || void 0 === Bt || Bt(), rt()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(tt) {
        const rt = tt.filter((tt => {
            const rt = function(tt) {
              let {
                text: rt
              } = tt;
              return rt.length <= Dt.e || (console.warn(`Session replay: dropped a page recording chunk of ${rt.length} characters, over the size limits`), !1)
            }(tt);
            var Bt;
            rt || (null === (Bt = this.journal) || void 0 === Bt || Bt.domTailDropped(tt.chunkIndex));
            return rt
          })),
          Bt = this.journalWorks() && rt.every((tt => Xt(tt))) && this.packing.every((tt => tt.journalled));
        if (this.timing.packsNow(Bt)) {
          for (const tt of rt) this.packing.push({
            text: tt,
            packed: null,
            journalled: this.tailHolds(tt)
          });
          for (const tt of [...this.packing]) this.packHere(tt);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const kt of rt) {
          const tt = null === this.journal ? null : Qt(kt);
          null !== tt && this.journal.domTail(tt);
          const rt = {
            text: kt,
            packed: null,
            journalled: this.tailHolds(kt)
          };
          this.packing.push(rt), this.packer.pack(kt.text).then((tt => {
            rt.packed = tt, this.queuePacked()
          }), (() => {
            this.packHere(rt), this.queuePacked()
          }))
        }
      }
      packHere(tt) {
        const rt = this.packing.indexOf(tt);
        if (!(rt < 0)) try {
          tt.packed ??= (0, ht.b)(tt.text.text)
        } catch (St) {
          var Bt, kt;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", St), this.packing.splice(rt, 1), null === (Bt = this.journal) || void 0 === Bt || Bt.domTailDropped(tt.text.chunkIndex), null === (kt = tt.onQueued) || void 0 === kt || kt.call(tt)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(tt) {
        return this.journalWorks() && Xt(tt)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: tt,
            packed: rt,
            onQueued: Bt
          } = this.packing.shift();
          this.enqueue(tt.chunkIndex, wt(tt, rt)), null === Bt || void 0 === Bt || Bt()
        }
      }
      enqueue(tt, rt) {
        var Bt, kt;
        if (null === rt) return void(null === (kt = this.journal) || void 0 === kt || kt.domTailDropped(tt));
        const {
          startMs: St,
          endMs: Nt,
          summary: gt,
          holdsSnapshot: Lt
        } = rt, Yt = rt.bytes.buffer, Dt = {
          startMs: St,
          endMs: Nt,
          byteLength: Yt.byteLength,
          summary: gt
        }, dt = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Yt,
          meta: {
            type: "dom",
            chunk: Dt
          },
          dropLast: Lt
        };
        if (null !== (Bt = this.exit) && void 0 !== Bt && Bt.takes(Yt.byteLength)) return void this.exit.send(dt, tt);
        const xt = this.uploader.enqueue(dt);
        var nt, Ut;
        null === xt ? null === (nt = this.journal) || void 0 === nt || nt.domTailDropped(tt) : null === (Ut = this.journal) || void 0 === Ut || Ut.domQueued(xt, Yt, Dt, tt)
      }
    }
    var jt = Bt(42831),
      Pt = Bt(42852),
      ct = Bt(6360),
      bt = Bt(42835),
      mt = Bt(9890),
      yt = Bt(42843),
      Ft = Bt(42864),
      pt = Bt(42868),
      st = Bt(42873);

    function Ct() {
      return (0, yt.c)().manifestUrl
    }
    const Vt = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Tt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = rt, this.sendEnabled = Bt, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...Vt,
          ...kt
        };
        const St = Math.round((0, bt.b)());
        this.manifest = {
          recordingId: tt,
          startedAtMs: St,
          endedAtMs: St,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(tt, rt, Bt) {
        const kt = {
            sequence: tt,
            ...rt,
            startMs: Math.round(rt.startMs),
            endMs: Math.round(rt.endMs),
            ...null === Bt ? {} : {
              parts: Bt
            }
          },
          St = this.manifest.videoSegments.findIndex((rt => rt.sequence === tt)); - 1 === St ? this.manifest.videoSegments.push(kt) : this.manifest.videoSegments[St] = kt, this.sendSoon()
      }
      setStill(tt, rt) {
        var Bt, kt;
        tt > (null !== (Bt = null === (kt = this.manifest.still) || void 0 === kt ? void 0 : kt.atMs) && void 0 !== Bt ? Bt : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(tt),
          sequence: rt
        }, this.sendSoon())
      }
      addTelemetrySegment(tt, rt, Bt) {
        this.manifest.telemetrySegments.push({
          sequence: tt,
          startMs: Math.round(rt),
          endMs: Math.round(Bt)
        }), this.sendSoon()
      }
      addDomSegment(tt) {
        this.pendingDom.add(tt), this.sendSoon(2e3)
      }
      addCreatorGrant(tt, rt) {
        this.creatorGrants.set(tt, rt)
      }
      gameJoined(tt) {
        this.gameLeft(), this.manifest.games.push({
          ...tt,
          joinedAtMs: Math.round((0, bt.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(tt) {
        const rt = this.manifest.games.at(-1);
        return !(!rt || (null === tt ? null !== rt.leftAtMs : rt.gameNameWithVariation !== tt)) && (rt.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(tt) {
        const rt = this.manifest.games.at(-1);
        rt && null === rt.leftAtMs && (rt[tt] = !0)
      }
      updateCurrentStay(tt) {
        var rt, Bt, kt;
        const St = this.manifest.games.at(-1);
        if (!St || null !== St.leftAtMs) return !1;
        const Nt = (0, mt.l)(St.furthestStep, tt.furthestStep),
          gt = Math.max(null !== (rt = St.unboundKeyPresses) && void 0 !== rt ? rt : 0, null !== (Bt = tt.unboundKeyPresses) && void 0 !== Bt ? Bt : 0);
        return (Nt !== St.furthestStep || gt !== (null !== (kt = St.unboundKeyPresses) && void 0 !== kt ? kt : 0)) && (void 0 !== Nt && (St.furthestStep = Nt), gt > 0 && (St.unboundKeyPresses = gt), !0)
      }
      gameLeft() {
        const tt = this.manifest.games.at(-1);
        tt && null === tt.leftAtMs && (tt.leftAtMs = Math.round((0, bt.b)()))
      }
      sendSoon() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(tt, (() => []))
      }
      sendShortly(tt) {
        this.schedule(1e3, tt)
      }
      send() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var rt;
        if (this.sending) return void(this.queuedSend = ut(null !== (rt = this.queuedSend) && void 0 !== rt ? rt : [], tt));
        const Bt = this.prepareSend(tt);
        null !== Bt && (this.sending = !0, this.postInTurn(Bt).then((tt => {
          this.sending = !1, this.retries = "retryLater" === tt ? this.retries + 1 : 0;
          const rt = this.queuedSend;
          null !== rt ? (this.queuedSend = null, this.send(rt)) : "retryLater" === tt && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Bt
          }
          of null !== (rt = this.prepareSend(tt)) && void 0 !== rt ? rt : []) {
          var rt;
          Ft.e.sendBeacon(Ct(), JSON.stringify(Bt)) || (0, pt.c)(Ct(), Bt)
        }
      }
      async postInTurn(tt) {
        for (const {
            request: rt,
            items: Bt
          }
          of tt) {
          const tt = await (0, pt.c)(Ct(), rt);
          if ("retryLater" === tt) return tt;
          for (const rt of Bt) rt.ack("uploaded" === tt);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(tt, rt) {
        const Bt = Date.now() + tt;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Bt) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const kt = setTimeout((() => {
          this.send(rt())
        }), tt);
        this.sendTimer = {
          timer: kt,
          dueMs: Bt
        }
      }
      prepareSend(tt) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, bt.b)());
        const rt = this.pendingItems(tt);
        return this.options.onSend({
          ...this.manifest,
          games: rt.flatMap((tt => "games" === tt.list ? [tt.value] : []))
        }), (0, st.c)(this.requestBase(this.manifest.endedAtMs), rt)
      }
      requestBase(tt) {
        const {
          recordingId: rt,
          startedAtMs: Bt,
          still: kt
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: rt,
            startedAtMs: Bt,
            endedAtMs: tt,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === kt ? {} : {
              still: kt
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(tt) {
        const rt = [];
        for (const kt of this.creatorGrants.values()) this.ackedGrants.has(kt) || rt.push({
          list: "creatorGrants",
          value: kt,
          ack: () => {
            this.ackedGrants.add(kt)
          }
        });
        for (const kt of this.manifest.games) {
          const tt = JSON.stringify(kt);
          this.ackedGames.get(kt) !== tt && rt.push({
            list: "games",
            value: {
              ...kt
            },
            ack: () => {
              this.ackedGames.set(kt, tt)
            }
          })
        }
        for (const kt of this.manifest.videoSegments) this.ackedVideo.get(kt.sequence) !== kt && rt.push({
          list: "videoSegments",
          value: kt,
          ack: tt => {
            this.ackedVideo.set(kt.sequence, kt), tt && this.options.onListed({
              list: "videoSegments",
              value: kt
            })
          }
        });
        const Bt = new Set;
        for (const kt of this.manifest.telemetrySegments) Bt.add(kt.sequence), this.ackedTelemetry.has(kt) || rt.push({
          list: "telemetrySegments",
          value: kt,
          ack: tt => {
            this.ackedTelemetry.add(kt), tt && this.options.onListed({
              list: "telemetrySegments",
              value: kt
            })
          }
        });
        for (const kt of this.pendingDom) rt.push({
          list: "domSegments",
          value: kt,
          ack: tt => {
            this.pendingDom.delete(kt), tt && this.options.onListed({
              list: "domSegments",
              value: kt
            })
          }
        });
        for (const kt of ut([], tt)) Bt.has(kt.sequence) || rt.push({
          list: "telemetrySegments",
          value: kt,
          ack: () => {}
        });
        return rt
      }
    }

    function ut(tt, rt) {
      const Bt = [...tt];
      for (const kt of rt) Bt.some((tt => tt.sequence === kt.sequence)) || Bt.push({
        sequence: kt.sequence,
        startMs: Math.round(kt.startMs),
        endMs: Math.round(kt.endMs)
      });
      return Bt
    }
    class Jt {
      constructor(tt, rt, Bt, kt) {
        this.manifest = tt, this.uploader = rt, this.journal = Bt, this.leaving = kt
      }
      takes(tt) {
        return this.leaving() && tt <= Pt.c
      }
      send(tt, rt) {
        var Bt;
        const kt = this.uploader.takeSequence("dom"),
          {
            chunk: St
          } = tt.meta;
        null === (Bt = this.journal) || void 0 === Bt || Bt.domQueued(kt, tt.bytes, St, rt);
        const Nt = this.manifest.requestBase(Math.max(Math.round((0, bt.b)()), St.endMs)),
          gt = {
            ...Nt,
            manifest: {
              ...Nt.manifest,
              domSegments: [{
                sequence: kt,
                ...St
              }]
            },
            domChunks: [(0, ct.k)(new Uint8Array(tt.bytes))]
          };
        (0, pt.c)(Ct(), gt).then((rt => {
          var Bt;
          "uploaded" === rt ? null === (Bt = this.journal) || void 0 === Bt || Bt.domSettled(kt) : this.uploader.enqueue({
            ...tt,
            sequence: kt
          })
        }))
      }
    }
    var At = Bt(6040),
      qt = Bt(112),
      zt = Bt(122),
      lt = Bt(31),
      ot = Bt(7433);
    const et = {
      logStats: !1
    };

    function Ht(tt) {
      const rt = lt.i.getItem(tt);
      return "number" === typeof rt && Number.isFinite(rt) ? rt : null
    }

    function vt(tt, rt, Bt, kt) {
      const St = lt.i.getItem(tt);
      return St === rt ? [(0, qt.getOperatingSystem)()] : St === Bt ? [] : kt
    }

    function It(tt) {
      const rt = lt.i.getItem("replayGrab");
      return "stream" === rt ? [(0, At.c)()] : "videoFrame" === rt || "bitmap" === rt ? [] : tt
    }
    var Gt = Bt(39136),
      Rt = Bt(1487),
      Et = Bt(42876),
      tr = Bt(42884);

    function rr(tt) {
      return `replayJoiner/${tt}`
    }
    class Br {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ft.e;
        this.baseUrl = tt, this.keepalive = rt
      }
      postPart(tt, rt) {
        const Bt = (0, Et.d)(tt, rt),
          kt = Gt.m + (0, Gt.t)(Bt.size);
        return this.post(Gt.e, Bt, Bt.size, kt, tt.sequence)
      }
      finish(tt) {
        const rt = JSON.stringify(tt);
        return this.post(Gt.b, rt, (0, Ft.i)(rt), 2 * Gt.m, tt.sequence)
      }
      release(tt) {
        return !this.keepalive.isInFlight(rr(tt.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Gt.j}`, JSON.stringify(tt))
      }
      async post(tt, rt, Bt, kt, St) {
        const Nt = `${this.baseUrl}${tt}`,
          gt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: rt,
            signal: (0, Rt.t)(kt)
          },
          Lt = Bt <= Ft.d ? await this.keepalive.fetch(Nt, gt, Bt, rr(St)) : await fetch(Nt, gt);
        if (!Lt.ok) throw new tr.b(`Part joiner ${tt} failed with ${Lt.status}`, Lt.status);
        return await Lt.json()
      }
    }

    function kr(tt) {
      return {
        releaseUrl: `${tt.url}${Gt.j}`,
        token: tt.token,
        relay: {
          url: `${tt.url}${Gt.g}`,
          maxBytes: Gt.d
        }
      }
    }
    var Sr = Bt(7440);

    function Nr(tt) {
      return {
        ...tt,
        videoSegments: [],
        telemetrySegments: [],
        games: tt.games.map((tt => ({
          ...tt
        })))
      }
    }
    class gr {
      constructor(tt, rt, Bt, kt) {
        var St;
        this.journal = tt, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: rt.recordingId,
          uploadToken: rt.uploadToken,
          expiresAtMs: rt.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Nr(Bt),
          endpoints: kt,
          lateUploadUntilMs: rt.expiresAtMs + Pt.f,
          ...void 0 === rt.partJoiner ? {} : {
            partJoiner: kr(rt.partJoiner)
          }
        }, null === (St = navigator.locks) || void 0 === St || St.request((0, Sr.w)(rt.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(tt) {
        this.record.manifest = Nr(tt), this.putRecording()
      }
      videoQueued(tt, rt) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, rt + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), tt, rt)
      }
      videoPartLanded(tt, rt, Bt) {
        this.landedVideo.set(tt, {
          segmentId: tt,
          ...rt
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: tt,
          ...rt
        }, Bt)
      }
      telemetryQueued(tt, rt, Bt, kt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: Bt,
          endMs: kt,
          bytes: rt
        })
      }
      videoUploaded(tt) {
        this.journal.removeVideoChunks(this.record.recordingId, tt)
      }
      videoSettled(tt) {
        this.landedVideo.delete(tt), this.journal.removeVideo(this.record.recordingId, tt)
      }
      telemetryLanded(tt, rt, Bt, kt) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: tt,
          startMs: Bt,
          endMs: kt,
          bytes: rt,
          landed: !0
        })
      }
      telemetrySettled(tt) {
        this.journal.removeTelemetry(this.record.recordingId, tt)
      }
      domQueued(tt, rt, Bt, kt) {
        var St;
        this.record.nextDomSequence = Math.max(null !== (St = this.record.nextDomSequence) && void 0 !== St ? St : 0, tt + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: Bt,
          bytes: rt
        }, kt)
      }
      domTail(tt) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...tt
        })
      }
      domTailDropped(tt) {
        this.journal.removeDomTail(this.record.recordingId, tt)
      }
      domLanded(tt, rt) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: tt,
          chunk: rt,
          bytes: null
        })
      }
      domSettled(tt) {
        this.journal.removeDom(this.record.recordingId, tt)
      }
      timelineQueued(tt) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: tt.uuid,
          event: tt
        })
      }
      timelineSettled(tt) {
        this.journal.removeTimeline(this.record.recordingId, tt)
      }
      setMarker() {
        lt.i.setItem(Sr.n, !0)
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
    class Lr {
      constructor(tt) {
        this.deps = tt, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(tt) {
        document.addEventListener("visibilitychange", (() => {
          const tt = document.hidden;
          this.deps.writeEvent(tt ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: tt
          }), tt ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: tt
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: tt
        }), window.addEventListener("pagehide", (tt => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), tt.persisted || this.deps.releaseJoined()
        }), {
          signal: tt
        })
      }
      flushTelemetryOnExit() {
        const tt = performance.now();
        tt - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = tt)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((tt => {
          let {
            sequence: rt,
            meta: Bt
          } = tt;
          return "telemetry" === Bt.type ? [{
            sequence: rt,
            startMs: Bt.startMs,
            endMs: Bt.endMs
          }] : []
        }))
      }
    }
    var Yr = Bt(41596),
      Dr = Bt.n(Yr);

    function dr() {
      return Dr()('/*! For license information please see sessionReplayVideo.worker.ec516bdc.worker.js.LICENSE.txt */\n(()=>{var tt={6:()=>{}},rt={};function Bt(kt){var St=rt[kt];if(void 0!==St)return St.exports;var Nt=rt[kt]={exports:{}};return tt[kt](Nt,Nt.exports,Bt),Nt.exports}(()=>{var tt,rt=Object.getPrototypeOf?tt=>Object.getPrototypeOf(tt):tt=>tt.__proto__;Bt.t=function(kt,St){if(1&St&&(kt=this(kt)),8&St)return kt;if("object"===typeof kt&&kt){if(4&St&&kt.__esModule)return kt;if(16&St&&"function"===typeof kt.then)return kt}var Nt=Object.create(null);Bt.r(Nt);var gt={};tt=tt||[null,rt({}),rt([]),rt(rt)];for(var Lt=2&St&&kt;"object"==typeof Lt&&!~tt.indexOf(Lt);Lt=rt(Lt))Object.getOwnPropertyNames(Lt).forEach((tt=>gt[tt]=()=>kt[tt]));return gt.default=()=>kt,Bt.d(Nt,gt),Nt}})(),Bt.d=(tt,rt)=>{for(var kt in rt)Bt.o(rt,kt)&&!Bt.o(tt,kt)&&Object.defineProperty(tt,kt,{enumerable:!0,get:rt[kt]})},Bt.o=(tt,rt)=>Object.prototype.hasOwnProperty.call(tt,rt),Bt.r=tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(tt,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(tt,"__esModule",{value:!0})};let kt=Date.now()-performance.now();function St(){const tt=performance.now(),rt=Date.now();return Math.abs(rt-(tt+kt))>20&&(kt=rt-tt),tt+kt}class Nt{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(tt){const rt=St()-tt;(rt<this.offsetMs||rt-this.offsetMs>1e3)&&(this.offsetMs=rt)}recordingMs(tt){return tt/1e3+this.offsetMs}}const gt=[66,88,70,80];function Lt(tt){return 8+tt}function Yt(tt){const rt=new Uint8Array(function(tt){return tt.reduce(((tt,rt)=>tt+Lt(rt.bytes.byteLength)),9)}(tt)),Bt=new DataView(rt.buffer);rt.set(gt,0),Bt.setUint8(4,1),Bt.setUint32(5,tt.length,!0);let kt=9,St=9+8*tt.length;for(const Nt of tt)Bt.setUint32(kt,Math.max(0,Math.round(Nt.offsetMs)),!0),Bt.setUint32(kt+4,Nt.bytes.byteLength,!0),rt.set(new Uint8Array(Nt.bytes),St),kt+=8,St+=Nt.bytes.byteLength;return rt.buffer}const Dt=[...[.7,.6,.5,.42,.35].map((tt=>({width:640,quality:tt}))),{width:480,quality:.35},{width:360,quality:.35}],dt=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function xt(){return new nt(Dt,28e3)}class nt{constructor(tt,rt){this.steps=tt,this.targetBytes=rt,this.index=0}get step(){return this.steps[this.index]}record(tt){tt>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):tt<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Ut{constructor(tt){this.post=tt,this.full=xt(),this.small=new nt(dt,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(tt,rt){if(this.due(tt.timestamp))try{this.start(Mt(tt,tt.displayWidth,tt.displayHeight,this.full.step.width),null,rt)}catch(Bt){this.fail(Bt)}}offerEncoded(tt,rt,Bt,kt){if(this.due(Bt))try{this.start(tt,rt.slice(0),kt)}catch(St){this.fail(St)}}due(tt){return!(this.failed||this.encoding||tt-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=tt,!0)}start(tt,rt,Bt){const kt=Mt(tt,tt.width,tt.height,this.small.step.width);this.encoding=!0,this.encode(tt,rt,kt,Bt).finally((()=>{this.encoding=!1}))}async encode(tt,rt,Bt,kt){try{const[St,Nt]=await Promise.all([null!==rt&&void 0!==rt?rt:this.encodeFull(tt),Bt.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Nt.size);const gt=Nt.size<=8192?await Nt.arrayBuffer():null;this.post({type:"still",bytes:St,small:gt,atMs:kt},null===gt?[St]:[St,gt])}catch(St){this.fail(St)}}async encodeFull(tt){const rt=await tt.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(rt.size),rt.arrayBuffer()}fail(tt){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",tt)}}function Mt(tt,rt,Bt,kt){const St=Math.min(kt,rt),Nt=Math.max(1,Math.round(Bt*St/rt)),gt=new OffscreenCanvas(St,Nt),Lt=gt.getContext("2d");if(null===Lt)throw new Error("no 2D context");return Lt.drawImage(tt,0,0,St,Nt),gt}class it{constructor(tt,rt){this.plan=tt,this.post=rt,this.ladder=xt(),this.clock=new Nt,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Ut(rt)}handleFrame(tt,rt,Bt){if(this.clock.noteArrival(rt/1e3),this.stopped||this.encoding||this.hidden)return void tt.close();const kt=this.clock.recordingMs(rt),St=this.pack,Nt=null===St||this.endsPack(St,kt)?this.ladder.step.width:St.maxWidth;let gt;try{if(gt=Mt(tt,tt.width,tt.height,Nt),function(tt){const rt=Mt(tt,tt.width,tt.height,16),Bt=rt.getContext("2d");if(null===Bt)return!1;const{data:kt}=Bt.getImageData(0,0,rt.width,rt.height);for(let St=0;St<kt.length;St+=4)if(0!==kt[St]||0!==kt[St+1]||0!==kt[St+2])return!1;return!0}(gt))return void(null!==St&&this.endsPack(St,kt)&&this.flush())}catch(Lt){return void this.fail(Lt)}finally{tt.close()}this.encoding=!0,this.encode(gt,{atMs:kt,timestampUs:rt,maxWidth:Nt,generation:this.generation},Bt).finally((()=>{this.encoding=!1}))}setHidden(tt){this.hidden=tt,tt&&this.flush()}flush(){this.generation++;const tt=this.pack;if(this.pack=null,null===tt||0===tt.frames.length)return;const rt=this.nextJournalId++,Bt=Yt(tt.frames);this.post({type:"videoSegmentOpened",journalId:rt}),this.post({type:"videoPart",journalId:rt,index:0,bytes:Bt,meta:{startMs:tt.startMs,endMs:tt.lastMs+tt.frameMs,width:tt.width,height:tt.height,codec:"jpeg"},completeUntilUs:tt.lastUs,completeUntilIndex:null},[Bt]),this.post({type:"videoSegmentClosed",journalId:rt,parts:1})}endsPack(tt,rt){return rt-tt.startMs>=this.plan.segmentDurationMs||tt.frames.length>=this.plan.maxFrames}async encode(tt,rt,Bt){try{const kt=await tt.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});rt.maxWidth===this.ladder.step.width&&this.ladder.record(kt.size);const St=await kt.arrayBuffer();if(this.stopped)return;null===Bt||this.hidden||rt.generation!==this.generation?null===Bt&&null!==this.pack&&this.endsPack(this.pack,rt.atMs)&&this.flush():this.add(St,rt,Bt,tt),this.still.offerEncoded(tt,St,rt.timestampUs,rt.atMs)}catch(kt){this.fail(kt)}}add(tt,rt,Bt,kt){var St;let{atMs:Nt,timestampUs:gt,maxWidth:Yt}=rt;const Dt=Lt(tt.byteLength),dt=this.pack;if(null!==dt&&(dt.width!==kt.width||dt.height!==kt.height||this.endsPack(dt,Nt)||dt.bytes+Dt>this.plan.maxBytes)&&this.flush(),9+Dt>this.plan.maxBytes)return;const xt=null!==(St=this.pack)&&void 0!==St?St:{startMs:Nt,lastMs:Nt,lastUs:gt,frameMs:0,maxWidth:Yt,width:kt.width,height:kt.height,bytes:9,frames:[]};xt.frames.push({offsetMs:Nt-xt.startMs,bytes:tt}),xt.bytes+=Dt,xt.lastMs=Nt,xt.lastUs=gt,xt.frameMs=1e3/Bt,this.pack=xt}fail(tt){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${tt instanceof Error?tt.message:String(tt)}`}))}}const Wt="bloxdSessionReplayTails";const ft=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Kt(tt){return new Promise(((rt,Bt)=>{tt.onsuccess=()=>{rt(tt.result)},tt.onerror=()=>{Bt(tt.error)}}))}function Zt(tt){return new Promise(((rt,Bt)=>{tt.oncomplete=()=>{rt()},tt.onerror=()=>{Bt(tt.error)},tt.onabort=()=>{var rt;Bt(null!==(rt=tt.error)&&void 0!==rt?rt:new Error("IndexedDB transaction aborted"))}}))}function Xt(tt){return IDBKeyRange.bound([tt],[tt,[]])}function Qt(tt,rt){return IDBKeyRange.bound([tt,rt],[tt,rt,[]])}class wt{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(tt){this.write(["recordings"],(rt=>{rt.objectStore("recordings").put(tt)}))}putVideoSequence(tt,rt,Bt){this.write(["recordings","videoSequences"],(kt=>{kt.objectStore("recordings").put(tt),kt.objectStore("videoSequences").put({recordingId:tt.recordingId,segmentId:rt,sequence:Bt})}))}appendVideo(tt,rt){this.write(["videoHeaders","videoChunks"],(Bt=>{Bt.objectStore("videoHeaders").put(tt);const kt=Bt.objectStore("videoChunks");for(const tt of rt)kt.put(tt)}))}putVideoProgress(tt,rt){this.write(["videoProgress","videoChunks"],(Bt=>{if(Bt.objectStore("videoProgress").put(tt),rt>0){const{recordingId:kt,segmentId:St}=tt;Bt.objectStore("videoChunks").delete(IDBKeyRange.bound([kt,St,0],[kt,St,rt],!1,!0))}}))}removeVideoChunks(tt,rt){this.write(["videoChunks"],(Bt=>{Bt.objectStore("videoChunks").delete(Qt(tt,rt))}))}removeVideo(tt,rt){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Bt=>{Bt.objectStore("videoHeaders").delete([tt,rt]),Bt.objectStore("videoChunks").delete(Qt(tt,rt)),Bt.objectStore("videoSequences").delete([tt,rt]),Bt.objectStore("videoProgress").delete([tt,rt])}))}putTelemetry(tt){this.write(["telemetry"],(rt=>{rt.objectStore("telemetry").put(tt)}))}removeTelemetry(tt,rt){this.write(["telemetry"],(Bt=>{Bt.objectStore("telemetry").delete([tt,rt])}))}putDom(tt){this.write(["dom"],(rt=>{rt.objectStore("dom").put(tt)}))}queueDom(tt,rt,Bt){this.write(["recordings","dom","domTail"],(kt=>{kt.objectStore("recordings").put(tt),kt.objectStore("dom").put(rt),kt.objectStore("domTail").delete(Qt(rt.recordingId,Bt))}),(kt=>{console.warn(`Session replay couldn\'t journal page recording chunk ${rt.sequence}; a closing tab may lose it.`,kt),this.write(["recordings","domTail"],(kt=>{kt.objectStore("recordings").put(tt),kt.objectStore("domTail").delete(Qt(rt.recordingId,Bt))}))}))}putDomTail(tt){this.tailRecordings.add(tt.recordingId),this.write(["domTail"],(rt=>{rt.objectStore("domTail").put(tt)}))}removeDomTail(tt,rt){this.write(["domTail"],(Bt=>{Bt.objectStore("domTail").delete(Qt(tt,rt))}))}removeDom(tt,rt){this.write(["dom"],(Bt=>{Bt.objectStore("dom").delete([tt,rt])}))}putTimeline(tt){this.write(["timeline"],(rt=>{rt.objectStore("timeline").put(tt)}))}removeTimeline(tt,rt){0!==rt.length&&this.write(["timeline"],(Bt=>{const kt=Bt.objectStore("timeline");for(const St of rt)kt.delete([tt,St])}))}async listRecordings(){const tt=await this.open();return await Kt(tt.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(tt){const rt=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Bt=Xt(tt.recordingId),kt=tt=>Kt(rt.objectStore(tt).getAll(Bt)),[St,Nt,gt,Lt,Yt,Dt,dt,xt]=await Promise.all([kt("videoHeaders"),kt("videoChunks"),kt("videoSequences"),kt("videoProgress"),kt("telemetry"),kt("dom"),kt("domTail"),kt("timeline")]);return{recording:tt,telemetry:Yt,dom:Dt,domTails:dt,timeline:xt,video:St.map((tt=>{var rt,Bt,kt;return{header:tt,sequence:null!==(rt=null===(Bt=gt.find((rt=>rt.segmentId===tt.segmentId)))||void 0===Bt?void 0:Bt.sequence)&&void 0!==rt?rt:null,progress:null!==(kt=Lt.find((rt=>rt.segmentId===tt.segmentId)))&&void 0!==kt?kt:null,chunks:Nt.filter((rt=>rt.segmentId===tt.segmentId))}}))}}async deleteRecording(tt){const rt=(await this.open()).transaction([...ft],"readwrite");rt.objectStore("recordings").delete(tt);for(const Bt of ft.slice(1))rt.objectStore(Bt).delete(Xt(tt));await Zt(rt)}async forgetSent(tt,rt){const Bt=(await this.open()).transaction([...ft],"readwrite"),{recordingId:kt}=tt;Bt.objectStore("recordings").put(tt);for(const St of rt.videoSegmentIds)Bt.objectStore("videoHeaders").delete([kt,St]),Bt.objectStore("videoChunks").delete(Qt(kt,St)),Bt.objectStore("videoSequences").delete([kt,St]),Bt.objectStore("videoProgress").delete([kt,St]);for(const St of rt.telemetrySequences)Bt.objectStore("telemetry").delete([kt,St]);for(const St of rt.domSequences)Bt.objectStore("dom").delete([kt,St]);for(const St of rt.domTailChunks)Bt.objectStore("domTail").delete(Qt(kt,St));for(const St of rt.timelineUuids)Bt.objectStore("timeline").delete([kt,St]);await Zt(Bt)}write(tt,rt){let Bt=arguments.length>2&&void 0!==arguments[2]?arguments[2]:tt=>{this.fail(tt)};if(this.failed)return;const kt=kt=>{try{var St;const Nt=kt.transaction(tt,"readwrite");rt(Nt),null===(St=Nt.commit)||void 0===St||St.call(Nt),Zt(Nt).catch(Bt)}catch(Nt){Bt(Nt)}};null===this.db?this.open().then(kt,(tt=>{this.fail(tt)})):kt(this.db)}fail(tt){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",tt),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const tt=tt=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",tt)};try{const rt=this.db.transaction(["domTail"],"readwrite");for(const tt of this.tailRecordings)rt.objectStore("domTail").delete(Xt(tt));Zt(rt).catch(tt)}catch(rt){tt(rt)}}open(){return this.opening??=new Promise(((tt,rt)=>{const Bt=indexedDB.open(Wt,5);Bt.onupgradeneeded=tt=>{const rt=Bt.result;tt.oldVersion<1&&(rt.createObjectStore("recordings",{keyPath:"recordingId"}),rt.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),rt.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),rt.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),rt.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),tt.oldVersion<2&&rt.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),tt.oldVersion<3&&rt.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),tt.oldVersion<4&&rt.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),rt.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let kt=!1;Bt.onblocked=()=>{kt=!0,rt(new Error("An older tab holds the upload journal at an earlier version"))},Bt.onsuccess=()=>{kt?Bt.result.close():(this.db=Bt.result,this.db.onversionchange=()=>{var tt;this.dropTails(),null===(tt=this.db)||void 0===tt||tt.close(),this.db=null,this.opening=null},tt(Bt.result))},Bt.onerror=()=>{rt(Bt.error)}})),this.opening}}const ht=.56,Ot=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:ht},{fpsScale:.5,areaScale:ht},{fpsScale:1/3,areaScale:ht},{fpsScale:1/6,areaScale:ht},{fpsScale:0,areaScale:ht}];function jt(tt,rt){const{maxFps:Bt,maxMacroblocks:kt}=tt;return{maxFps:Math.max(Math.min(2,Bt),Math.round(Bt*rt.fpsScale)),maxMacroblocks:Math.max(Math.min(510,kt),Math.floor(kt*rt.areaScale))}}class Pt{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Ot.length-1;this.lowestLevel=tt,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return Ot[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(tt){this.firstSampleMs??=tt.nowMs;const rt=null!==tt.pingMs&&tt.pingMs>300,Bt=tt.nowMs-this.firstSampleMs>=3e4;Bt&&(null!==tt.gameFps&&tt.gameFps<24||rt)?this.gameStrugglingSinceMs??=tt.nowMs:this.gameStrugglingSinceMs=null,Bt&&tt.encoderBackpressureDrops>0?this.backpressureSinceMs??=tt.nowMs:this.backpressureSinceMs=null;const kt=null!==this.backpressureSinceMs&&tt.nowMs-this.backpressureSinceMs>=3e3,St=kt||null!==this.gameStrugglingSinceMs&&tt.nowMs-this.gameStrugglingSinceMs>=1e4,Nt=this.steppedDownForGameFps?45:24,gt=0===tt.encoderBackpressureDrops&&!rt&&(null===tt.gameFps||tt.gameFps>=Nt);return St?(this.healthySinceMs=null,this.level<this.lowestLevel&&tt.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=tt.nowMs,this.lastChangeReason=kt?"encoderBackpressure":rt?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):gt&&0!==this.level?(this.healthySinceMs??=tt.nowMs,tt.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=tt.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ct(tt,rt){return tt.width===rt.width&&tt.height===rt.height}function bt(tt){return Math.max(2,2*Math.floor(tt/2))}function mt(tt){return Math.ceil(tt.width/16)*Math.ceil(tt.height/16)}function yt(tt,rt,Bt){const kt=tt.bitrate*mt(rt)/tt.maxMacroblocks;return Bt*Math.min(tt.bitrate,Math.max(tt.minBitrate,kt/Bt))}class Ft{constructor(tt){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/tt}setMaxFps(tt){const rt=1e3/tt;this.nextDueMs+=rt-this.intervalMs,this.intervalMs=rt}shouldKeep(tt){return!(tt<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=tt-this.nextDueMs>this.intervalMs?tt+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const pt=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],st=["variable","constant"],Ct=["realtime","quality"],Vt=["quality","realtime"];class Tt{constructor(){this.canvas=null,this.context=null}scale(tt,rt){if(tt.displayWidth===rt.width&&tt.displayHeight===rt.height)return tt;return this.contextFor(rt).drawImage(tt,0,0,rt.width,rt.height),new VideoFrame(this.canvas,{timestamp:tt.timestamp,alpha:"discard"})}contextFor(tt){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(tt.width,tt.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===tt.width&&this.canvas.height===tt.height||(this.canvas.width=tt.width,this.canvas.height=tt.height),this.context}}function ut(tt){if(!tt)throw new Error("Assertion failed.")}const Jt=Math.PI/180,At=(Math.PI,[1,0,0,0,1,0,0,0,1]),qt=tt=>{const rt=tt*Jt,Bt=Math.round(Math.cos(rt)),kt=Math.round(Math.sin(rt));return[Bt,kt,0,-kt,Bt,0,0,0,1]},zt=(tt,rt)=>[1,0,0,0,1,0,tt,rt,1],lt=(tt,rt)=>{const Bt=new Array(9);for(let kt=0;kt<3;kt++)for(let St=0;St<3;St++)Bt[3*kt+St]=tt[3*kt]*rt[St]+tt[3*kt+1]*rt[3+St]+tt[3*kt+2]*rt[6+St];return Bt},ot=tt=>tt&&tt[tt.length-1],et=tt=>tt>=0&&tt<2**32,Ht=tt=>{let rt=0;for(;0===tt.readBits(1)&&rt<32;)rt++;if(rt>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<rt)-1+tt.readBits(rt)},vt=tt=>{const rt=Ht(tt);return 0===(1&rt)?-(rt>>1):rt+1>>1},It=tt=>tt.constructor===Uint8Array?tt:ArrayBuffer.isView(tt)?new Uint8Array(tt.buffer,tt.byteOffset,tt.byteLength):new Uint8Array(tt),Gt=tt=>tt.constructor===DataView?tt:ArrayBuffer.isView(tt)?new DataView(tt.buffer,tt.byteOffset,tt.byteLength):new DataView(tt),Rt="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const rt=new Uint8Array(3*tt.length);let Bt=0;for(let kt=0;kt<tt.length;kt++){let St=tt.charCodeAt(kt);if(St<128)rt[Bt++]=St;else if(St<2048)rt[Bt++]=192|St>>6,rt[Bt++]=128|63&St;else if(St<55296||St>57343)rt[Bt++]=224|St>>12,rt[Bt++]=128|St>>6&63,rt[Bt++]=128|63&St;else{const Nt=kt+1<tt.length?tt.charCodeAt(kt+1):0;St<56320&&Nt>=56320&&Nt<=57343?(St=65536+(St-55296<<10)+(Nt-56320),kt++,rt[Bt++]=240|St>>18,rt[Bt++]=128|St>>12&63,rt[Bt++]=128|St>>6&63,rt[Bt++]=128|63&St):(rt[Bt++]=239,rt[Bt++]=191,rt[Bt++]=189)}}return rt.slice(0,Bt)}},Et=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Rt),tr={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},rr={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Br={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},kr=tt=>!tt||null==tt.primaries&&null==tt.transfer&&null==tt.matrix&&null==tt.fullRange,Sr=tt=>tt instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&tt instanceof SharedArrayBuffer||ArrayBuffer.isView(tt);class Nr{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let tt;const rt=new Promise((rt=>{let Bt=!1;tt=()=>{Bt||(rt(),this.pending--,Bt=!0)}})),Bt=this.currentPromise;return this.currentPromise=rt,this.pending++,await Bt,tt}}const gr=()=>{let tt,rt;return{promise:new Promise(((Bt,kt)=>{tt=Bt,rt=kt})),resolve:tt,reject:rt}},Lr=tt=>{throw new Error(`Unexpected value: ${tt}`)},Yr=(tt,rt,Bt,kt)=>{Bt>>>=0,Bt&=16777215,kt?(tt.setUint8(rt,255&Bt),tt.setUint8(rt+1,Bt>>>8&255),tt.setUint8(rt+2,Bt>>>16&255)):(tt.setUint8(rt,Bt>>>16&255),tt.setUint8(rt+1,Bt>>>8&255),tt.setUint8(rt+2,255&Bt))},Dr="und",dr=tt=>{let rt=0;for(;0!==tt;)tt&=tt-1,rt++;return rt},xr=/^[a-z]{3}$/,nr=1e6*(1+Number.EPSILON);const Ur=(async()=>{})().constructor,Mr=tt=>tt instanceof Ur||tt instanceof Promise||"function"===typeof tt?.then,ir=function*(tt){for(const rt in tt){const Bt=tt[rt];void 0!==Bt&&(yield{key:rt,value:Bt})}},Wr=tt=>"number"===typeof tt&&!Number.isNaN(tt),fr=tt=>{ut(Number.isInteger(tt.num)),ut(Number.isInteger(tt.den)),ut(0!==tt.den);let rt=Math.abs(tt.num),Bt=Math.abs(tt.den);for(;0!==Bt;){const tt=rt%Bt;rt=Bt,Bt=tt}const kt=rt||1;return{num:tt.num/kt,den:tt.den/kt}};new Map,new Map;const Kr=tt=>Array.isArray(tt)?tt:[tt];class Zr{constructor(){this._listeners=new Map}on(tt,rt,Bt){this._listeners.has(tt)||this._listeners.set(tt,new Set);const kt={fn:rt,once:Bt?.once??!1};return this._listeners.get(tt).add(kt),()=>{this._listeners.get(tt)?.delete(kt)}}_emit(){for(var tt=arguments.length,rt=new Array(tt),Bt=0;Bt<tt;Bt++)rt[Bt]=arguments[Bt];const[kt,St]=rt,Nt=this._listeners.get(kt);if(Nt)for(const Lt of Nt){try{Lt.fn(St)}catch(gt){console.error(gt)}Lt.once&&Nt.delete(Lt)}}}const Xr=tt=>null!==tt&&"object"===typeof tt&&Object.getPrototypeOf(tt)===Object.prototype&&Object.values(tt).every((tt=>"string"===typeof tt));class Qr{constructor(tt,rt){if(this.data=tt,this.mimeType=rt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof rt)throw new TypeError("mimeType must be a string.")}}class wr{constructor(tt,rt,Bt,kt){if(this.data=tt,this.mimeType=rt,this.name=Bt,this.description=kt,!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==rt&&"string"!==typeof rt)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Bt&&"string"!==typeof Bt)throw new TypeError("name, when provided, must be a string.");if(void 0!==kt&&"string"!==typeof kt)throw new TypeError("description, when provided, must be a string.")}}class hr{constructor(tt){this.bytes=tt,this.pos=0}seekToByte(tt){this.pos=8*tt}readBit(){const tt=Math.floor(this.pos/8),rt=this.bytes[tt]??0,Bt=7-(7&this.pos),kt=(rt&1<<Bt)>>Bt;return this.pos++,kt}readBits(tt){if(1===tt)return this.readBit();let rt=0;for(let Bt=0;Bt<tt;Bt++)rt<<=1,rt|=this.readBit();return rt}writeBits(tt,rt){const Bt=this.pos+tt;for(let kt=this.pos;kt<Bt;kt++){const tt=Math.floor(kt/8);let St=this.bytes[tt];const Nt=7-(7&kt);St&=~(1<<Nt),St|=(rt&1<<Bt-kt-1)>>Bt-kt-1<<Nt,this.bytes[tt]=St}this.pos=Bt}copyBits(tt,rt){let Bt=0;for(;Bt<tt-7;Bt+=8)this.writeBits(8,rt.readBits(8));const kt=tt-Bt;kt>0&&this.writeBits(kt,rt.readBits(kt))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const tt=this.pos/8,rt=this.bytes[tt]??0;return this.pos+=8,rt}skipBits(tt){this.pos+=tt}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const tt=new hr(this.bytes);return tt.pos=this.pos,tt}}const Or=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],jr=[-1,1,2,3,4,5,6,8],Pr=tt=>{const rt=5===tt.objectType||29===tt.objectType,Bt=29===tt.objectType,kt=rt?tt.outputSampleRate/2:tt.outputSampleRate,St=Bt?1:tt.outputNumberOfChannels,Nt=jr.indexOf(St);if(-1===Nt)throw new TypeError(`Unsupported number of channels: ${tt.outputNumberOfChannels}`);let gt=16;tt.objectType>=32&&(gt+=6),15===mr(kt)&&(gt+=24),rt&&(gt+=9,15===mr(tt.outputSampleRate)&&(gt+=24));const Lt=Math.ceil(gt/8),Yt=new Uint8Array(Lt),Dt=new hr(Yt);return cr(Dt,tt.objectType),br(Dt,kt),Dt.writeBits(4,Nt),rt&&(br(Dt,tt.outputSampleRate),cr(Dt,2)),Dt.writeBits(3,0),Yt},cr=(tt,rt)=>{rt<32?tt.writeBits(5,rt):(tt.writeBits(5,31),tt.writeBits(6,rt-32))},br=(tt,rt)=>{const Bt=mr(rt);tt.writeBits(4,Bt),15===Bt&&tt.writeBits(24,rt)},mr=tt=>{const rt=Or.indexOf(tt);return-1===rt?15:rt};var yr;!function(tt){tt[tt.Silent=0]="Silent",tt[tt.Errors=1]="Errors",tt[tt.Warnings=2]="Warnings",tt[tt.Info=3]="Info"}(yr||(yr={}));class Fr{constructor(){}static get level(){return Fr._level}static set level(tt){if(tt!==yr.Silent&&tt!==yr.Errors&&tt!==yr.Warnings&&tt!==yr.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Fr._level=tt}static get _emitter(){return Fr._emitterInstance??=new Zr}static on(tt,rt,Bt){return Fr._emitter.on(tt,rt,Bt)}static _error(){for(var tt=arguments.length,rt=new Array(tt),Bt=0;Bt<tt;Bt++)rt[Bt]=arguments[Bt];Fr._emitter._emit("error",rt),Fr._level>=yr.Errors&&console.error(...rt)}static _warn(){for(var tt=arguments.length,rt=new Array(tt),Bt=0;Bt<tt;Bt++)rt[Bt]=arguments[Bt];Fr._emitter._emit("warn",rt),Fr._level>=yr.Warnings&&console.warn(...rt)}static _info(){for(var tt=arguments.length,rt=new Array(tt),Bt=0;Bt<tt;Bt++)rt[Bt]=arguments[Bt];Fr._emitter._emit("info",rt),Fr._level>=yr.Info&&console.info(...rt)}}Fr._level=yr.Info,Fr._emitterInstance=null;const pr=[48e3,44100,32e3],ar=[24e3,22050,16e3],sr="Mediabunny v1.61.3";var Cr,Vr;!function(tt){tt[tt.NON_IDR_SLICE=1]="NON_IDR_SLICE",tt[tt.SLICE_DPA=2]="SLICE_DPA",tt[tt.SLICE_DPB=3]="SLICE_DPB",tt[tt.SLICE_DPC=4]="SLICE_DPC",tt[tt.IDR=5]="IDR",tt[tt.SEI=6]="SEI",tt[tt.SPS=7]="SPS",tt[tt.PPS=8]="PPS",tt[tt.AUD=9]="AUD",tt[tt.SPS_EXT=13]="SPS_EXT"}(Cr||(Cr={})),function(tt){tt[tt.RASL_N=8]="RASL_N",tt[tt.RASL_R=9]="RASL_R",tt[tt.BLA_W_LP=16]="BLA_W_LP",tt[tt.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",tt[tt.VPS_NUT=32]="VPS_NUT",tt[tt.SPS_NUT=33]="SPS_NUT",tt[tt.PPS_NUT=34]="PPS_NUT",tt[tt.AUD_NUT=35]="AUD_NUT",tt[tt.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",tt[tt.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(Vr||(Vr={}));const Tr=function*(tt){let rt=0,Bt=-1;for(;rt<tt.length-2;){const kt=tt.indexOf(0,rt);if(-1===kt||kt>=tt.length-2)break;rt=kt;let St=0;rt+3<tt.length&&0===tt[rt+1]&&0===tt[rt+2]&&1===tt[rt+3]?St=4:0===tt[rt+1]&&1===tt[rt+2]&&(St=3),0!==St?(-1!==Bt&&rt>Bt&&(yield{offset:Bt,length:rt-Bt}),Bt=rt+St,rt=Bt):rt++}-1!==Bt&&Bt<tt.length&&(yield{offset:Bt,length:tt.length-Bt})},ur=tt=>31&tt,Jr=tt=>{const rt=[],Bt=tt.length;for(let kt=0;kt<Bt;kt++)kt+2<Bt&&0===tt[kt]&&0===tt[kt+1]&&3===tt[kt+2]?(rt.push(0,0),kt+=2):rt.push(tt[kt]);return new Uint8Array(rt)},Ar=(new Uint8Array([0,0,0,1]),(tt,rt)=>{const Bt=tt.reduce(((tt,Bt)=>tt+rt+Bt.byteLength),0),kt=new Uint8Array(Bt);let St=0;for(const Nt of tt){const tt=new DataView(kt.buffer,kt.byteOffset,kt.byteLength);switch(rt){case 1:tt.setUint8(St,Nt.byteLength);break;case 2:tt.setUint16(St,Nt.byteLength,!1);break;case 3:Yr(tt,St,Nt.byteLength,!1);break;case 4:tt.setUint32(St,Nt.byteLength,!1)}St+=rt,kt.set(Nt,St),St+=Nt.byteLength}return kt}),qr=tt=>{try{const rt=[],Bt=[],kt=[];for(const Lt of Tr(tt)){const St=tt.subarray(Lt.offset,Lt.offset+Lt.length),Nt=ur(St[0]);Nt===Cr.SPS?rt.push(St):Nt===Cr.PPS?Bt.push(St):Nt===Cr.SPS_EXT&&kt.push(St)}if(0===rt.length)return null;if(0===Bt.length)return null;const St=rt[0],Nt=lr(St);ut(null!==Nt);const gt=100===Nt.profileIdc||110===Nt.profileIdc||122===Nt.profileIdc||144===Nt.profileIdc;return{configurationVersion:1,avcProfileIndication:Nt.profileIdc,profileCompatibility:Nt.constraintFlags,avcLevelIndication:Nt.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:rt,pictureParameterSets:Bt,chromaFormat:gt?Nt.chromaFormatIdc:null,bitDepthLumaMinus8:gt?Nt.bitDepthLumaMinus8:null,bitDepthChromaMinus8:gt?Nt.bitDepthChromaMinus8:null,sequenceParameterSetExt:gt?kt:null}}catch(rt){return Fr._error("Error building AVC Decoder Configuration Record:",rt),null}},zr={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},lr=tt=>{try{const rt=Jr(tt),Bt=new hr(rt);Bt.skipBits(1),Bt.skipBits(2);if(7!==Bt.readBits(5))return null;const kt=Bt.readAlignedByte(),St=Bt.readAlignedByte(),Nt=Bt.readAlignedByte();Ht(Bt);let gt=1,Lt=0,Yt=0,Dt=0;if(100===kt||110===kt||122===kt||244===kt||44===kt||83===kt||86===kt||118===kt||128===kt){gt=Ht(Bt),3===gt&&(Dt=Bt.readBits(1)),Lt=Ht(Bt),Yt=Ht(Bt),Bt.skipBits(1);if(Bt.readBits(1))for(let tt=0;tt<(3!==gt?8:12);tt++){if(Bt.readBits(1)){const rt=tt<6?16:64;let kt=8,St=8;for(let tt=0;tt<rt;tt++){if(0!==St){St=(kt+vt(Bt)+256)%256}kt=0===St?kt:St}}}}Ht(Bt);const dt=Ht(Bt);if(0===dt)Ht(Bt);else if(1===dt){Bt.skipBits(1),vt(Bt),vt(Bt);const tt=Ht(Bt);for(let rt=0;rt<tt;rt++)vt(Bt)}Ht(Bt),Bt.skipBits(1);const xt=Ht(Bt),nt=Ht(Bt),Ut=16*(xt+1),Mt=16*(nt+1);let it=Ut,Wt=Mt;const ft=Bt.readBits(1);ft||Bt.skipBits(1),Bt.skipBits(1);if(Bt.readBits(1)){const tt=Ht(Bt),rt=Ht(Bt),kt=Ht(Bt),St=Ht(Bt);let Nt,Lt;if(0===(0===Dt?gt:0))Nt=1,Lt=2-ft;else{Nt=3===gt?1:2,Lt=(1===gt?2:1)*(2-ft)}it-=Nt*(tt+rt),Wt-=Lt*(kt+St)}let Kt=2,Zt=2,Xt=2,Qt=0,wt={num:1,den:1},ht=null,Ot=null,jt=null,Pt=null;const ct=Bt.pos;if(Bt.readBits(1)){if(Bt.readBits(1)){const tt=Bt.readBits(8);if(255===tt)wt={num:Bt.readBits(16),den:Bt.readBits(16)};else{const rt=zr[tt];rt&&(wt=rt)}}Bt.readBits(1)&&Bt.skipBits(1);if(Bt.readBits(1)){Bt.skipBits(3),Qt=Bt.readBits(1);Bt.readBits(1)&&(Kt=Bt.readBits(8),Zt=Bt.readBits(8),Xt=Bt.readBits(8))}Bt.readBits(1)&&(Ht(Bt),Ht(Bt));Bt.readBits(1)&&(Bt.skipBits(32),Bt.skipBits(32),Bt.skipBits(1));const tt=Bt.readBits(1);tt&&or(Bt);const rt=Bt.readBits(1);rt&&or(Bt),(tt||rt)&&Bt.skipBits(1),Bt.skipBits(1),jt=Bt.pos,Pt=Bt.readBits(1),Pt&&(Bt.skipBits(1),Ht(Bt),Ht(Bt),Ht(Bt),Ht(Bt),ht=Ht(Bt),Ot=Ht(Bt))}if(null===ht){ut(null===Ot);if(44!==kt&&86!==kt&&100!==kt&&110!==kt&&122!==kt&&244!==kt||!(16&St)){const tt=xt+1,rt=(2-ft)*(nt+1),Bt=hB.find((tt=>tt.level>=Nt))??ot(hB),kt=Math.min(Math.floor(Bt.maxDpbMbs/(tt*rt)),16);ht=kt,Ot=kt}else ht=0,Ot=0}return ut(null!==Ot),{emulationUnpreventedBytes:rt,profileIdc:kt,constraintFlags:St,levelIdc:Nt,frameMbsOnlyFlag:ft,chromaFormatIdc:gt,bitDepthLumaMinus8:Lt,bitDepthChromaMinus8:Yt,codedWidth:Ut,codedHeight:Mt,displayWidth:it,displayHeight:Wt,pixelAspectRatio:wt,colourPrimaries:Kt,matrixCoefficients:Xt,transferCharacteristics:Zt,fullRangeFlag:Qt,numReorderFrames:ht,maxDecFrameBuffering:Ot,vuiParametersFlagBitOffset:ct,bitstreamRestrictionFlagBitOffset:jt,bitstreamRestrictionFlag:Pt}}catch(rt){return Fr._error("Error parsing AVC SPS:",rt),null}},or=tt=>{const rt=Ht(tt);tt.skipBits(4),tt.skipBits(4);for(let Bt=0;Bt<=rt;Bt++)Ht(tt),Ht(tt),tt.skipBits(1);tt.skipBits(5),tt.skipBits(5),tt.skipBits(5),tt.skipBits(5)},er=tt=>tt>>1&63,Hr=tt=>{try{const rt=[],Bt=[],kt=[],St=[];for(const Yt of Tr(tt)){const Nt=tt.subarray(Yt.offset,Yt.offset+Yt.length),gt=er(Nt[0]);gt===Vr.VPS_NUT?rt.push(Nt):gt===Vr.SPS_NUT?Bt.push(Nt):gt===Vr.PPS_NUT?kt.push(Nt):gt!==Vr.PREFIX_SEI_NUT&&gt!==Vr.SUFFIX_SEI_NUT||St.push(Nt)}if(0===Bt.length||0===kt.length)return null;const Nt=(tt=>{try{const rt=new hr(Jr(tt));rt.skipBits(16),rt.readBits(4);const Bt=rt.readBits(3),kt=rt.readBits(1),{general_profile_space:St,general_tier_flag:Nt,general_profile_idc:gt,general_profile_compatibility_flags:Lt,general_constraint_indicator_flags:Yt,general_level_idc:Dt}=vr(rt,Bt);Ht(rt);const dt=Ht(rt);let xt=0;3===dt&&(xt=rt.readBits(1));const nt=Ht(rt),Ut=Ht(rt);let Mt=nt,it=Ut;if(rt.readBits(1)){const tt=Ht(rt),Bt=Ht(rt),kt=Ht(rt),St=Ht(rt);let Nt=1,gt=1;const Lt=0===xt?dt:0;1===Lt?(Nt=2,gt=2):2===Lt&&(Nt=2,gt=1),Mt-=(tt+Bt)*Nt,it-=(kt+St)*gt}const Wt=Ht(rt),ft=Ht(rt);Ht(rt);const Kt=rt.readBits(1);let Zt=0;for(let tt=Kt?0:Bt;tt<=Bt;tt++)Ht(rt),Zt=Ht(rt),Ht(rt);Ht(rt),Ht(rt),Ht(rt),Ht(rt),Ht(rt),Ht(rt),rt.readBits(1)&&rt.readBits(1)&&Ir(rt),rt.skipBits(1),rt.skipBits(1),rt.readBits(1)&&(rt.skipBits(4),rt.skipBits(4),Ht(rt),Ht(rt),rt.skipBits(1));const Xt=Ht(rt);if(Gr(rt,Xt),rt.readBits(1)){const tt=Ht(rt);for(let Bt=0;Bt<tt;Bt++)Ht(rt),rt.skipBits(1)}rt.skipBits(1),rt.skipBits(1);let Qt=2,wt=2,ht=2,Ot=0,jt=0,Pt={num:1,den:1};if(rt.readBits(1)){const tt=Er(rt,Bt);Pt=tt.pixelAspectRatio,Qt=tt.colourPrimaries,wt=tt.transferCharacteristics,ht=tt.matrixCoefficients,Ot=tt.fullRangeFlag,jt=tt.minSpatialSegmentationIdc}return{displayWidth:Mt,displayHeight:it,pixelAspectRatio:Pt,colourPrimaries:Qt,transferCharacteristics:wt,matrixCoefficients:ht,fullRangeFlag:Ot,maxDecFrameBuffering:Zt+1,spsMaxSubLayersMinus1:Bt,spsTemporalIdNestingFlag:kt,generalProfileSpace:St,generalTierFlag:Nt,generalProfileIdc:gt,generalProfileCompatibilityFlags:Lt,generalConstraintIndicatorFlags:Yt,generalLevelIdc:Dt,chromaFormatIdc:dt,bitDepthLumaMinus8:Wt,bitDepthChromaMinus8:ft,minSpatialSegmentationIdc:jt}}catch(rt){return Fr._error("Error parsing HEVC SPS:",rt),null}})(Bt[0]);if(!Nt)return null;let gt=0;if(kt.length>0){const tt=kt[0],rt=new hr(Jr(tt));rt.skipBits(16),Ht(rt),Ht(rt),rt.skipBits(1),rt.skipBits(1),rt.skipBits(3),rt.skipBits(1),rt.skipBits(1),Ht(rt),Ht(rt),vt(rt),rt.skipBits(1),rt.skipBits(1),rt.readBits(1)&&Ht(rt),vt(rt),vt(rt),rt.skipBits(1),rt.skipBits(1),rt.skipBits(1),rt.skipBits(1);const Bt=rt.readBits(1),St=rt.readBits(1);gt=Bt||St?Bt&&!St?2:!Bt&&St?3:0:0}const Lt=[...rt.length?[{arrayCompleteness:1,nalUnitType:Vr.VPS_NUT,nalUnits:rt}]:[],...Bt.length?[{arrayCompleteness:1,nalUnitType:Vr.SPS_NUT,nalUnits:Bt}]:[],...kt.length?[{arrayCompleteness:1,nalUnitType:Vr.PPS_NUT,nalUnits:kt}]:[],...St.length?[{arrayCompleteness:1,nalUnitType:er(St[0][0]),nalUnits:St}]:[]];return{configurationVersion:1,generalProfileSpace:Nt.generalProfileSpace,generalTierFlag:Nt.generalTierFlag,generalProfileIdc:Nt.generalProfileIdc,generalProfileCompatibilityFlags:Nt.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Nt.generalConstraintIndicatorFlags,generalLevelIdc:Nt.generalLevelIdc,minSpatialSegmentationIdc:Nt.minSpatialSegmentationIdc,parallelismType:gt,chromaFormatIdc:Nt.chromaFormatIdc,bitDepthLumaMinus8:Nt.bitDepthLumaMinus8,bitDepthChromaMinus8:Nt.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Nt.spsMaxSubLayersMinus1+1,temporalIdNested:Nt.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:Lt}}catch(rt){return Fr._error("Error building HEVC Decoder Configuration Record:",rt),null}},vr=(tt,rt)=>{const Bt=tt.readBits(2),kt=tt.readBits(1),St=tt.readBits(5);let Nt=0;for(let dt=0;dt<32;dt++)Nt=Nt<<1|tt.readBits(1);const gt=new Uint8Array(6);for(let dt=0;dt<6;dt++)gt[dt]=tt.readBits(8);const Lt=tt.readBits(8),Yt=[],Dt=[];for(let dt=0;dt<rt;dt++)Yt.push(tt.readBits(1)),Dt.push(tt.readBits(1));if(rt>0)for(let dt=rt;dt<8;dt++)tt.skipBits(2);for(let dt=0;dt<rt;dt++)Yt[dt]&&tt.skipBits(88),Dt[dt]&&tt.skipBits(8);return{general_profile_space:Bt,general_tier_flag:kt,general_profile_idc:St,general_profile_compatibility_flags:Nt,general_constraint_indicator_flags:gt,general_level_idc:Lt}},Ir=tt=>{for(let rt=0;rt<4;rt++)for(let Bt=0;Bt<(3===rt?2:6);Bt++){if(tt.readBits(1)){const Bt=Math.min(64,1<<4+(rt<<1));rt>1&&vt(tt);for(let rt=0;rt<Bt;rt++)vt(tt)}else Ht(tt)}},Gr=(tt,rt)=>{const Bt=[];for(let kt=0;kt<rt;kt++)Bt[kt]=Rr(tt,kt,rt,Bt)},Rr=(tt,rt,Bt,kt)=>{let St=0,Nt=0,gt=0;if(0!==rt&&(Nt=tt.readBits(1)),Nt){if(rt===Bt){gt=rt-(Ht(tt)+1)}else gt=rt-1;tt.readBits(1),Ht(tt);const Nt=kt[gt]??0;for(let rt=0;rt<=Nt;rt++){tt.readBits(1)||tt.readBits(1)}St=kt[gt]}else{const rt=Ht(tt),Bt=Ht(tt);for(let kt=0;kt<rt;kt++)Ht(tt),tt.readBits(1);for(let kt=0;kt<Bt;kt++)Ht(tt),tt.readBits(1);St=rt+Bt}return St},Er=(tt,rt)=>{let Bt=2,kt=2,St=2,Nt=0,gt=0,Lt={num:1,den:1};if(tt.readBits(1)){const rt=tt.readBits(8);if(255===rt)Lt={num:tt.readBits(16),den:tt.readBits(16)};else{const tt=zr[rt];tt&&(Lt=tt)}}return tt.readBits(1)&&tt.readBits(1),tt.readBits(1)&&(tt.readBits(3),Nt=tt.readBits(1),tt.readBits(1)&&(Bt=tt.readBits(8),kt=tt.readBits(8),St=tt.readBits(8))),tt.readBits(1)&&(Ht(tt),Ht(tt)),tt.readBits(1),tt.readBits(1),tt.readBits(1),tt.readBits(1)&&(Ht(tt),Ht(tt),Ht(tt),Ht(tt)),tt.readBits(1)&&(tt.readBits(32),tt.readBits(32),tt.readBits(1)&&Ht(tt),tt.readBits(1)&&tB(tt,!0,rt)),tt.readBits(1)&&(tt.readBits(1),tt.readBits(1),tt.readBits(1),gt=Ht(tt),Ht(tt),Ht(tt),Ht(tt),Ht(tt)),{pixelAspectRatio:Lt,colourPrimaries:Bt,transferCharacteristics:kt,matrixCoefficients:St,fullRangeFlag:Nt,minSpatialSegmentationIdc:gt}},tB=(tt,rt,Bt)=>{let kt=!1,St=!1,Nt=!1;rt&&(kt=1===tt.readBits(1),St=1===tt.readBits(1),(kt||St)&&(Nt=1===tt.readBits(1),Nt&&(tt.readBits(8),tt.readBits(5),tt.readBits(1),tt.readBits(5)),tt.readBits(4),tt.readBits(4),Nt&&tt.readBits(4),tt.readBits(5),tt.readBits(5),tt.readBits(5)));for(let gt=0;gt<=Bt;gt++){let rt=!0;1===tt.readBits(1)||(rt=1===tt.readBits(1));let Bt=!1;rt?Ht(tt):Bt=1===tt.readBits(1);let gt=1;if(!Bt){gt=Ht(tt)+1}kt&&rB(tt,gt,Nt),St&&rB(tt,gt,Nt)}},rB=(tt,rt,Bt)=>{for(let kt=0;kt<rt;kt++)Ht(tt),Ht(tt),Bt&&(Ht(tt),Ht(tt)),tt.readBits(1)};var BB;!function(tt){tt[tt.audAllowed=0]="audAllowed",tt[tt.beforeFirstVcl=1]="beforeFirstVcl",tt[tt.afterFirstVcl=2]="afterFirstVcl",tt[tt.eoBitstreamAllowed=3]="eoBitstreamAllowed",tt[tt.noMoreDataAllowed=4]="noMoreDataAllowed"}(BB||(BB={}));const kB=tt=>{const rt=Gt(tt),Bt=rt.getUint8(9),kt=rt.getUint16(10,!0),St=rt.getUint32(12,!0),Nt=rt.getInt16(16,!0),gt=rt.getUint8(18);let Lt=null;return gt&&(Lt=tt.subarray(19,21+Bt)),{outputChannelCount:Bt,preSkip:kt,inputSampleRate:St,outputGain:Nt,channelMappingFamily:gt,channelMappingTable:Lt}};var SB;!function(tt){tt[tt.STREAMINFO=0]="STREAMINFO",tt[tt.VORBIS_COMMENT=4]="VORBIS_COMMENT",tt[tt.PICTURE=6]="PICTURE"}(SB||(SB={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const NB=[1,2,3,6],gB=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],LB=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],YB=[16,16,20,20,0,24,24,0],DB=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],dB=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],xB=[32e3,44100,48e3,0],nB=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],UB=[512,1024,2048,4096],MB=tt=>{const rt=iB(tt),Bt=Gt(tt);let kt=rt?4*Math.ceil(rt.frameSize/4):0,St=null;for(;kt+4<=tt.length&&1683496997===Bt.getUint32(kt);){const rt=WB(tt.subarray(kt));if(!rt)break;St??=rt,kt+=rt.frameSize}if(rt)return{frameSize:St?kt:rt.frameSize,sampleRate:rt.sampleRate,numberOfChannels:rt.numberOfChannels,sampleCount:rt.sampleCount,channelLayout:rt.channelLayout,pcmResolution:rt.pcmResolution,bitRate:rt.bitRate,core:rt,hasExtensions:null!==St};if(!St?.asset)return null;const{asset:Nt}=St;return{frameSize:kt,sampleRate:Nt.sampleRate,numberOfChannels:Nt.numberOfChannels,sampleCount:Nt.sampleCount,channelLayout:Nt.channelLayout,pcmResolution:Nt.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},iB=tt=>{if(tt.length<18)return null;if(127!==tt[0]||254!==tt[1]||128!==tt[2]||1!==tt[3])return null;const rt=new hr(tt);if(rt.skipBits(32),rt.skipBits(1),31!==rt.readBits(5))return null;const Bt=rt.readBits(1),kt=rt.readBits(7)+1;if(kt%8!==0)return null;const St=rt.readBits(14)+1;if(St<96)return null;const Nt=rt.readBits(6);if(Nt>=DB.length)return null;const gt=gB[rt.readBits(4)];if(0===gt)return null;const Lt=LB[rt.readBits(5)];if(0!==rt.readBits(1))return null;rt.skipBits(4),rt.skipBits(5);const Yt=rt.readBits(2);if(3===Yt)return null;rt.skipBits(1),Bt&&rt.skipBits(16),rt.skipBits(7);const Dt=YB[rt.readBits(3)];if(0===Dt)return null;const dt=0!==Yt;return{frameSize:St,sampleRate:gt,numberOfChannels:DB[Nt]+(dt?1:0),sampleCount:32*kt,channelLayout:dB[Nt]|(dt?8:0),amode:Nt,lfePresent:dt,bitRate:Lt,pcmResolution:Dt}},WB=tt=>{if(tt.length<10)return null;if(100!==tt[0]||88!==tt[1]||32!==tt[2]||37!==tt[3])return null;const rt=new hr(tt);rt.skipBits(32),rt.skipBits(8);const Bt=rt.readBits(2),kt=rt.readBits(1),St=8+4*kt,Nt=16+4*kt;rt.skipBits(St);const gt=rt.readBits(Nt)+1,Lt={frameSize:gt,asset:null};if(!rt.readBits(1))return Lt;const Yt=xB[rt.readBits(2)],Dt=512*(rt.readBits(3)+1);rt.readBits(1)&&rt.skipBits(36);const dt=rt.readBits(3)+1,xt=rt.readBits(3)+1,nt=[];for(let ft=0;ft<dt;ft++)nt.push(rt.readBits(Bt+1));for(const ft of nt)rt.skipBits(8*dr(ft));if(rt.readBits(1)){rt.skipBits(2);const tt=rt.readBits(2)+1<<2,Bt=rt.readBits(2)+1;rt.skipBits(Bt*tt)}for(let ft=0;ft<xt;ft++)rt.skipBits(Nt);rt.skipBits(9),rt.skipBits(3),rt.readBits(1)&&rt.skipBits(4),rt.readBits(1)&&rt.skipBits(24),rt.readBits(1)&&rt.skipBits(8*(rt.readBits(10)+1));const Ut=rt.readBits(5)+1,Mt=nB[rt.readBits(4)],it=rt.readBits(8)+1;let Wt=0;if(rt.readBits(1)&&(it>2&&rt.skipBits(1),it>6&&rt.skipBits(1),rt.readBits(1))){const tt=rt.readBits(2)+1<<2;Wt=rt.readBits(tt)}return 0===Yt||rt.getBitsLeft()<0?Lt:{frameSize:gt,asset:{sampleRate:Mt,numberOfChannels:it,sampleCount:Math.round(Dt*Mt/Yt),channelLayout:Wt,pcmResolution:Ut}}},fB=tt=>{const rt=new Uint8Array(20),Bt=Gt(rt);Bt.setUint32(0,tt.sampleRate),Bt.setUint32(4,tt.bitRate),Bt.setUint32(8,tt.bitRate),rt[12]=tt.pcmResolution;const kt=tt.core&&!tt.hasExtensions?1:0,St=new hr(rt);return St.seekToByte(13),St.writeBits(2,Math.max(UB.indexOf(tt.sampleCount),0)),St.writeBits(5,kt),St.writeBits(1,tt.core?.lfePresent?1:0),St.writeBits(6,tt.core?.amode??0),St.writeBits(14,tt.core?tt.core.frameSize-1:0),St.writeBits(1,0),St.writeBits(3,0),St.writeBits(16,tt.channelLayout),St.writeBits(1,0),St.writeBits(1,0),St.writeBits(1,0),St.writeBits(5,0),rt},KB=["avc","hevc","vp9","av1","vp8","prores"],ZB=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],XB=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],QB=[...XB,...ZB],wB=["webvtt"],hB=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],OB=["ap4x","ap4h","apch","apcn","apcs","apco"],jB=["dtsc","dtsh","dtsl","dtse"],PB=tt=>{const rt=tt.split("."),Bt=Number(rt[1]),kt=rt[2],St=(Bt<<5)+Number(kt.slice(0,-1)),Nt="H"===kt.slice(-1)?1:0,gt=Number(rt[3]);return[129,St,(Nt<<7)+((8===gt?0:1)<<6)+((12===gt?1:0)<<5)+((rt[4]?Number(rt[4]):0)<<4)+((rt[5]?Number(rt[5][0]):1)<<3)+((rt[5]?Number(rt[5][1]):1)<<2)+(rt[5]?Number(rt[5][2]):0),0]},cB=/^pcm-([usf])(\\d+)(be)?$/,bB=tt=>{if(ut(ZB.includes(tt)),"ulaw"===tt)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===tt)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const rt=cB.exec(tt);let Bt;ut(rt),Bt="u"===rt[1]?"unsigned":"s"===rt[1]?"signed":"float";return{dataType:Bt,sampleSize:Number(rt[2])/8,littleEndian:"be"!==rt[3],silentValue:"pcm-u8"===tt?128:0}},mB=tt=>tt.startsWith("avc1")||tt.startsWith("avc3")?"avc":tt.startsWith("hev1")||tt.startsWith("hvc1")?"hevc":"vp8"===tt?"vp8":tt.startsWith("vp09")?"vp9":tt.startsWith("av01")?"av1":OB.includes(tt)?"prores":"mp3"===tt||"mp4a.69"===tt||"mp4a.6B"===tt||"mp4a.6b"===tt||"mp4a.40.34"===tt?"mp3":tt.startsWith("mp4a.40.")||"mp4a.67"===tt?"aac":"opus"===tt||"Opus"===tt?"opus":"vorbis"===tt?"vorbis":"flac"===tt?"flac":"ac-3"===tt||"ac3"===tt?"ac3":"ec-3"===tt||"eac3"===tt?"eac3":jB.includes(tt)?"dts":"ulaw"===tt?"ulaw":"alaw"===tt?"alaw":cB.test(tt)?tt:"webvtt"===tt?"webvtt":null,yB=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...OB],FB=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,pB=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,aB=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,sB=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,CB=(tt,rt)=>{if(!tt)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Video chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!yB.some((rt=>tt.decoderConfig.codec.startsWith(rt))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.codedWidth)||tt.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(tt.decoderConfig.codedHeight)||tt.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==tt.decoderConfig.displayAspectWidth&&(!Number.isInteger(tt.decoderConfig.displayAspectWidth)||tt.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectHeight&&(!Number.isInteger(tt.decoderConfig.displayAspectHeight)||tt.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==tt.decoderConfig.displayAspectWidth!==(void 0!==tt.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==tt.decoderConfig.description&&!Sr(tt.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==tt.decoderConfig.colorSpace){const{colorSpace:rt}=tt.decoderConfig;if("object"!==typeof rt)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Bt=Object.keys(tr);if(null!=rt.primaries&&!Bt.includes(rt.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Bt.join(", ")}.`);const kt=Object.keys(rr);if(null!=rt.transfer&&!kt.includes(rt.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${kt.join(", ")}.`);const St=Object.keys(Br);if(null!=rt.matrix&&!St.includes(rt.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${St.join(", ")}.`);if(null!=rt.fullRange&&"boolean"!==typeof rt.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(tt.decoderConfig.codec.startsWith("avc1")||tt.decoderConfig.codec.startsWith("avc3")){if(!FB.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(tt.decoderConfig.codec.startsWith("hev1")||tt.decoderConfig.codec.startsWith("hvc1")){if(!pB.test(tt.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(tt.decoderConfig.codec.startsWith("vp8")){if("vp8"!==tt.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(tt.decoderConfig.codec.startsWith("vp09")){if(!aB.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(tt.decoderConfig.codec.startsWith("av01")){if(!sB.test(tt.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(OB.some((rt=>tt.decoderConfig.codec.startsWith(rt)))&&!OB.some((rt=>tt.decoderConfig.codec===rt)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${OB.join(", ")}.`);if(null!==rt&&mB(tt.decoderConfig.codec)!==rt)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${rt}\'.`)},VB=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],TB=(tt,rt)=>{if(!tt)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Audio chunk metadata must be an object.");if(!tt.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof tt.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof tt.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!VB.some((rt=>tt.decoderConfig.codec.startsWith(rt))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(tt.decoderConfig.sampleRate)||tt.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(tt.decoderConfig.numberOfChannels)||tt.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==tt.decoderConfig.description&&!Sr(tt.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(tt.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(tt.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("mp3")||tt.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==tt.decoderConfig.codec&&"mp4a.69"!==tt.decoderConfig.codec&&"mp4a.6B"!==tt.decoderConfig.codec&&"mp4a.6b"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(tt.decoderConfig.codec.startsWith("opus")){if("opus"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(tt.decoderConfig.description&&tt.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(tt.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!tt.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("flac")){if("flac"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const rt=42;if(!tt.decoderConfig.description||tt.decoderConfig.description.byteLength<rt)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(tt.decoderConfig.codec.startsWith("ac-3")||tt.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(tt.decoderConfig.codec.startsWith("ec-3")||tt.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==tt.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(tt.decoderConfig.codec.startsWith("dts")){if(!jB.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${jB.join(", ")}.`)}else if((tt.decoderConfig.codec.startsWith("pcm")||tt.decoderConfig.codec.startsWith("ulaw")||tt.decoderConfig.codec.startsWith("alaw"))&&!ZB.includes(tt.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ZB.join(", ")}).`);if(null!==rt&&mB(tt.decoderConfig.codec)!==rt)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${tt.decoderConfig.codec}\' does not fit to the track codec \'${rt}\'.`)},uB=tt=>{if(!tt)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof tt)throw new TypeError("Subtitle metadata must be an object.");if(!tt.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof tt.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof tt.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var JB;!function(tt){tt[tt.FrameCount=1]="FrameCount",tt[tt.FileSize=2]="FileSize",tt[tt.Toc=4]="Toc"}(JB||(JB={}));class AB{constructor(tt,rt,Bt,kt,St){this.bytes=tt,this.view=rt,this.offset=Bt,this.start=kt,this.end=St,this.bufferPos=kt-Bt}static tempFromBytes(tt){return new AB(tt,Gt(tt),0,0,tt.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(tt){this.bufferPos=tt-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(tt){this.bufferPos+=tt}slice(tt){let rt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-tt;if(tt<this.start||tt+rt>this.end)throw new RangeError("Slicing outside of original slice.");return new AB(this.bytes,this.view,this.offset,tt,tt+rt)}}const qB=(tt,rt)=>{if(tt.filePos<tt.start||tt.filePos+rt>tt.end)throw new RangeError(`Tried reading [${tt.filePos}, ${tt.filePos+rt}), but slice is [${tt.start}, ${tt.end}). This is likely an internal error, please report it alongside the file that caused it.`)},zB=(tt,rt)=>{qB(tt,rt);const Bt=tt.bytes.subarray(tt.bufferPos,tt.bufferPos+rt);return tt.bufferPos+=rt,Bt};var lB,oB;!function(tt){tt[tt.Unsynchronisation=128]="Unsynchronisation",tt[tt.ExtendedHeader=64]="ExtendedHeader",tt[tt.ExperimentalIndicator=32]="ExperimentalIndicator",tt[tt.Footer=16]="Footer"}(lB||(lB={})),function(tt){tt[tt.ISO_8859_1=0]="ISO_8859_1",tt[tt.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",tt[tt.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",tt[tt.UTF_8=3]="UTF_8"}(oB||(oB={}));class eB{constructor(tt){this.mutex=new Nr,this.trackTimestampInfo=new WeakMap,this.output=tt}onTrackClose(tt){}validateTimestamp(tt,rt,Bt){let kt=this.trackTimestampInfo.get(tt);if(kt){if(Bt&&(kt.maxTimestampBeforeLastKeyPacket=kt.maxTimestamp),null!==kt.maxTimestampBeforeLastKeyPacket&&rt<kt.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${rt}s, but largest timestamp is ${kt.maxTimestampBeforeLastKeyPacket}s.`);kt.maxTimestamp=Math.max(kt.maxTimestamp,rt)}else{if(!Bt)throw new Error("First packet must be a key packet.");kt={maxTimestamp:rt,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(tt,kt)}}}const HB=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const vB=tt=>{const rt=Math.floor(tt/36e5),Bt=Math.floor(tt%36e5/6e4),kt=Math.floor(tt%6e4/1e3),St=tt%1e3;return rt.toString().padStart(2,"0")+":"+Bt.toString().padStart(2,"0")+":"+kt.toString().padStart(2,"0")+"."+St.toString().padStart(3,"0")};class IB{constructor(tt){this.writer=tt,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(tt){this.helperView.setUint32(0,tt,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(tt){this.helperView.setUint32(0,Math.floor(tt/2**32),!1),this.helperView.setUint32(4,tt,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(tt){for(let rt=0;rt<tt.length;rt++)this.helperView.setUint8(rt%8,tt.charCodeAt(rt)),rt%8===7&&this.writer.write(this.helper);tt.length%8!==0&&this.writer.write(this.helper.subarray(0,tt.length%8))}writeBox(tt){if(this.offsets.set(tt,this.writer.getPos()),tt.contents&&!tt.children)this.writeBoxHeader(tt,tt.size??tt.contents.byteLength+8),this.writer.write(tt.contents);else{const rt=this.writer.getPos();if(this.writeBoxHeader(tt,0),tt.contents&&this.writer.write(tt.contents),tt.children)for(const St of tt.children)St&&this.writeBox(St);const Bt=this.writer.getPos(),kt=tt.size??Bt-rt;this.writer.seek(rt),this.writeBoxHeader(tt,kt),this.writer.seek(Bt)}}writeBoxHeader(tt,rt){this.writeU32(tt.largeSize?1:rt),this.writeAscii(tt.type),tt.largeSize&&this.writeU64(rt)}measureBoxHeader(tt){return 8+(tt.largeSize?8:0)}patchBox(tt){const rt=this.offsets.get(tt);ut(void 0!==rt);const Bt=this.writer.getPos();this.writer.seek(rt),this.writeBox(tt),this.writer.seek(Bt)}measureBox(tt){if(tt.contents&&!tt.children){return this.measureBoxHeader(tt)+tt.contents.byteLength}{let rt=this.measureBoxHeader(tt);if(tt.contents&&(rt+=tt.contents.byteLength),tt.children)for(const Bt of tt.children)Bt&&(rt+=this.measureBox(Bt));return rt}}}const GB=new Uint8Array(8),RB=new DataView(GB.buffer),EB=tt=>[(tt%256+256)%256],tk=tt=>(RB.setUint16(0,tt,!1),[GB[0],GB[1]]),rk=tt=>(RB.setInt16(0,tt,!1),[GB[0],GB[1]]),Bk=tt=>(RB.setUint32(0,tt,!1),[GB[1],GB[2],GB[3]]),kk=tt=>(RB.setUint32(0,tt,!1),[GB[0],GB[1],GB[2],GB[3]]),Sk=tt=>(RB.setInt32(0,tt,!1),[GB[0],GB[1],GB[2],GB[3]]),Nk=tt=>(RB.setUint32(0,Math.floor(tt/2**32),!1),RB.setUint32(4,tt,!1),[GB[0],GB[1],GB[2],GB[3],GB[4],GB[5],GB[6],GB[7]]),gk=tt=>(RB.setInt32(0,Math.floor(tt/2**32),!1),RB.setUint32(4,tt,!1),[GB[0],GB[1],GB[2],GB[3],GB[4],GB[5],GB[6],GB[7]]),Lk=tt=>(RB.setInt16(0,256*tt,!1),[GB[0],GB[1]]),Yk=tt=>(RB.setInt32(0,65536*tt,!1),[GB[0],GB[1],GB[2],GB[3]]),Dk=tt=>(RB.setInt32(0,2**30*tt,!1),[GB[0],GB[1],GB[2],GB[3]]),dk=(tt,rt)=>{const Bt=[];let kt=tt;do{let tt=127&kt;kt>>=7,Bt.length>0&&(tt|=128),Bt.push(tt),void 0!==rt&&rt--}while(kt>0||rt);return Bt.reverse()},xk=function(tt){let rt=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Bt=Array(tt.length).fill(null).map(((rt,Bt)=>tt.charCodeAt(Bt)));return rt&&Bt.push(0),Bt},nk=tt=>[Yk(tt[0]),Yk(tt[1]),Dk(tt[2]),Yk(tt[3]),Yk(tt[4]),Dk(tt[5]),Yk(tt[6]),Yk(tt[7]),Dk(tt[8])],Uk=(tt,rt,Bt)=>({type:tt,contents:rt&&new Uint8Array(rt.flat(10)),children:Bt}),Mk=(tt,rt,Bt,kt,St)=>Uk(tt,[EB(rt),Bk(Bt),kt??[]],St),ik=()=>Uk("styp",[xk("iso5"),kk(0),xk("iso5"),xk("iso6"),xk("mp41"),xk("cmfc"),xk("dash")]),Wk=(tt,rt)=>{const Bt=Math.max(0,tt.minWrittenTimestamp);let kt=Math.max(0,tt.maxWrittenEndTimestamp-Bt);return Number.isFinite(kt)||(kt=0),Mk("sidx",1,0,[kk(1),kk(HS),Nk(IS(Bt,HS)),Nk(0),tk(0),tk(1),kk(2147483647&rt),kk(IS(kt,HS)),kk(0)])},fk=tt=>({type:"mdat",largeSize:tt}),Kk=tt=>Uk("moov",void 0,[Zk(tt.creationTime,tt.trackDatas),...tt.trackDatas.map((rt=>Xk(rt,tt.creationTime))),tt.isFragmented?YS(tt.trackDatas):null,wS(tt)]),Zk=(tt,rt)=>{const Bt=Math.max(0,...rt.map((tt=>Math.max(0,IS(GS(tt),HS)+IS(tt.startTimestampOffset??0,HS))))),kt=Math.max(0,...rt.map((tt=>tt.track.id)))+1,St=!et(tt)||!et(Bt),Nt=St?Nk:kk;return Mk("mvhd",+St,0,[Nt(tt),Nt(tt),kk(HS),Nt(Bt),Yk(1),Lk(1),Array(10).fill(0),nk(At),Array(24).fill(0),kk(kt)])},Xk=(tt,rt)=>{const Bt=vS(tt),kt=null!==tt.startTimestampOffset&&0!==tt.startTimestampOffset;return Uk("trak",void 0,[Qk(tt,rt),kt?wk(tt):null,hk(tt,rt),void 0!==Bt.name?Uk("udta",void 0,[Uk("name",[...Et.encode(Bt.name)])]):null])},Qk=(tt,rt)=>{const Bt=Math.max(0,IS(GS(tt),HS)+IS(tt.startTimestampOffset??0,HS)),kt=!et(rt)||!et(Bt),St=kt?Nk:kk;let Nt;if("video"===tt.type&&tt.track.metadata.transformationMatrix)Nt=tt.track.metadata.transformationMatrix;else if("video"===tt.type){const{rotation:rt,flip:Bt}=tt.track.metadata;Nt=((tt,rt,Bt)=>{const[kt,St,,Nt,gt]=tt,Lt=Math.abs(kt)*rt+Math.abs(Nt)*Bt,Yt=Math.abs(St)*rt+Math.abs(gt)*Bt;return lt(lt(zt(-rt/2,-Bt/2),tt),zt(Lt/2,Yt/2))})(lt(qt(rt??0),[Bt?-1:1,0,0,0,1,0,0,0,1]),tt.info.width,tt.info.height)}else Nt=At;let gt=2;!1!==tt.track.metadata.disposition?.default&&(gt|=1);const Lt="video"===tt.type?0:"audio"===tt.type?1:"subtitle"===tt.type?2:Lr(tt);return Mk("tkhd",+kt,gt,[St(rt),St(rt),kk(tt.track.id),kk(0),St(Bt),Array(8).fill(0),tk(0),tk(Lt),Lk("audio"===tt.type?1:0),tk(0),nk(Nt),Yk("video"===tt.type?tt.info.width:0),Yk("video"===tt.type?tt.info.height:0)])},wk=tt=>{const rt=tt.startTimestampOffset;if(ut(null!==rt),rt>0){const Bt=IS(rt,HS),kt=IS(GS(tt),HS),St=!et(Bt)||!et(kt),Nt=St?Nk:kk,gt=St?gk:Sk;return Uk("edts",void 0,[Mk("elst",St?1:0,0,[kk(2),Nt(Bt),gt(-1),Yk(1),Nt(kt),gt(0),Yk(1)])])}{const kt=IS(-rt,tt.timescale),St=Math.max(0,IS(GS(tt),HS)+IS(rt,HS)),Nt=!((Bt=kt)>=-(2**31)&&Bt<2**31)||!et(St),gt=Nt?Nk:kk,Lt=Nt?gk:Sk;return Uk("edts",void 0,[Mk("elst",Nt?1:0,0,[kk(1),gt(St),Lt(kt),Yk(1)])])}var Bt},hk=(tt,rt)=>Uk("mdia",void 0,[Ok(tt,rt),ck(!0,jk[tt.type],Pk[tt.type]),bk(tt)]),Ok=(tt,rt)=>{const Bt=IS(GS(tt),tt.timescale),kt=!et(rt)||!et(Bt),St=kt?Nk:kk;return Mk("mdhd",+kt,0,[St(rt),St(rt),kk(tt.timescale),St(Bt),tk(VS(tt.track.metadata.languageCode??Dr)),tk(0)])},jk={video:"vide",audio:"soun",subtitle:"text"},Pk={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},ck=function(tt,rt,Bt){let kt=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Mk("hdlr",0,0,[tt?xk("mhlr"):kk(0),xk(rt),xk(kt),kk(0),kk(0),xk(Bt,!0)])},bk=tt=>Uk("minf",void 0,[mk[tt.type](),yk(),ak(tt)]),mk={video:()=>Mk("vmhd",0,1,[tk(0),tk(0),tk(0),tk(0)]),audio:()=>Mk("smhd",0,0,[tk(0),tk(0)]),subtitle:()=>Mk("nmhd",0,0)},yk=()=>Uk("dinf",void 0,[Fk()]),Fk=()=>Mk("dref",0,0,[kk(1)],[pk()]),pk=()=>Mk("url ",0,1),ak=tt=>{const rt=tt.compositionTimeOffsetTable.length>1||tt.compositionTimeOffsetTable.some((tt=>0!==tt.sampleCompositionTimeOffset));return Uk("stbl",void 0,[sk(tt),rS(tt),rt?gS(tt):null,rt?LS(tt):null,kS(tt),SS(tt),NS(tt),BS(tt)])},sk=tt=>{let rt;if("video"===tt.type)rt=Ck(yS(tt.track.source._codec,tt.info.decoderConfig.codec),tt);else if("audio"===tt.type){const Bt=pS(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime);ut(Bt),rt=Ak(Bt,tt)}else"subtitle"===tt.type&&(rt=tS(sS[tt.track.source._codec],tt));return ut(rt),Mk("stsd",0,0,[kk(1)],[rt])},Ck=(tt,rt)=>Uk(tt,[Array(6).fill(0),tk(1),tk(0),tk(0),Array(12).fill(0),tk(rt.info.width),tk(rt.info.height),kk(4718592),kk(4718592),kk(0),tk(1),EB(18),xk(sr),Array(13).fill(0),tk(rt.info.hasAlphaChannel?32:24),rk(65535)],[FS[rt.track.source._codec]?.(rt)??null,Tk(rt),kr(rt.info.decoderConfig.colorSpace)?null:uk(rt),Vk(rt)]),Vk=tt=>0===tt.avgBitrate&&0===tt.maxBitrate?null:Uk("btrt",[kk(0),kk(tt.maxBitrate),kk(tt.avgBitrate)]),Tk=tt=>tt.info.pixelAspectRatio.num===tt.info.pixelAspectRatio.den?null:Uk("pasp",[kk(tt.info.pixelAspectRatio.num),kk(tt.info.pixelAspectRatio.den)]),uk=tt=>{const rt=tt.info.decoderConfig.colorSpace;return Uk("colr",[xk(tt.muxer.isQuickTime?"nclc":"nclx"),tk(null!=rt?.primaries?tr[rt.primaries]:2),tk(null!=rt?.transfer?rr[rt.transfer]:2),tk(null!=rt?.matrix?Br[rt.matrix]:2),tt.muxer.isQuickTime?[]:EB((rt?.fullRange?1:0)<<7)])},Jk=tt=>{if(!tt.info.decoderConfig)return null;const rt=tt.info.decoderConfig,Bt=rt.codec.split("."),kt=Number(Bt[1]),St=Number(Bt[2]),Nt=(Number(Bt[3])<<4)+((Bt[4]?Number(Bt[4]):1)<<1)+(Bt[8]?Number(Bt[8]):Number(rt.colorSpace?.fullRange??0)),gt=Bt[5]?Number(Bt[5]):rt.colorSpace?.primaries?tr[rt.colorSpace.primaries]:1,Lt=Bt[6]?Number(Bt[6]):rt.colorSpace?.transfer?rr[rt.colorSpace.transfer]:1,Yt=Bt[7]?Number(Bt[7]):rt.colorSpace?.matrix?Br[rt.colorSpace.matrix]:1;return Mk("vpcC",1,0,[EB(kt),EB(St),EB(Nt),EB(gt),EB(Lt),EB(Yt),tk(0)])},Ak=(tt,rt)=>{let Bt,kt=0,St=16;const Nt=ZB.includes(rt.track.source._codec);if(Nt){const tt=rt.track.source._codec,{sampleSize:Bt}=bB(tt);St=8*Bt,St>16&&(kt=1)}if(rt.muxer.isQuickTime&&(kt=1),0===kt)Bt=[Array(6).fill(0),tk(1),tk(kt),tk(0),kk(0),tk(rt.info.numberOfChannels),tk(St),tk(0),tk(0),tk(rt.info.sampleRate<65536?rt.info.sampleRate:0),tk(0)];else{const tt=Nt?0:-2;Bt=[Array(6).fill(0),tk(1),tk(kt),tk(0),kk(0),tk(rt.info.numberOfChannels),tk(Math.min(St,16)),rk(tt),tk(0),tk(rt.info.sampleRate<65536?rt.info.sampleRate:0),tk(0),Nt?[kk(1),kk(St/8),kk(rt.info.numberOfChannels*St/8)]:[kk(0),kk(0),kk(0)],kk(2)]}return Uk(tt,Bt,[aS(rt.track.source._codec,rt.muxer.isQuickTime)?.(rt)??null,Vk(rt)])},qk=tt=>{let rt;switch(tt.track.source._codec){case"aac":rt=64;break;case"mp3":rt=107;break;case"vorbis":rt=221;break;default:throw new Error(`Unhandled audio codec: ${tt.track.source._codec}`)}let Bt=[...EB(rt),...EB(21),...Bk(0),...kk(tt.maxBitrate),...kk(tt.avgBitrate)];if(tt.info.decoderConfig.description){const rt=It(tt.info.decoderConfig.description);Bt=[...Bt,...EB(5),...dk(rt.byteLength),...rt]}return Bt=[...tk(1),...EB(0),...EB(4),...dk(Bt.length),...Bt,...EB(6),...EB(1),...EB(2)],Bt=[...EB(3),...dk(Bt.length),...Bt],Mk("esds",0,0,Bt)},zk=tt=>Uk("wave",void 0,[lk(tt),ek(tt),Uk("\\0\\0\\0\\0")]),lk=tt=>Uk("frma",[xk(pS(tt.track.source._codec,tt.info.decoderConfig.codec,tt.muxer.isQuickTime))]),ek=tt=>{const{littleEndian:rt}=bB(tt.track.source._codec);return Uk("enda",[tk(+rt)])},Hk=tt=>{let rt=tt.info.numberOfChannels,Bt=3840,kt=tt.info.sampleRate,St=0,Nt=0,gt=new Uint8Array(0);const Lt=tt.info.decoderConfig?.description;if(Lt){ut(Lt.byteLength>=18);const tt=It(Lt),Yt=kB(tt);rt=Yt.outputChannelCount,Bt=Yt.preSkip,kt=Yt.inputSampleRate,St=Yt.outputGain,Nt=Yt.channelMappingFamily,Yt.channelMappingTable&&(gt=Yt.channelMappingTable)}return Uk("dOps",[EB(0),EB(rt),tk(Bt),kk(kt),rk(St),EB(Nt),...gt])},vk=tt=>{const rt=tt.info.decoderConfig?.description;ut(rt);const Bt=It(rt);return Mk("dfLa",0,0,[...Bt.subarray(4)])},Ik=tt=>{const{littleEndian:rt,sampleSize:Bt}=bB(tt.track.source._codec);return Mk("pcmC",0,0,[EB(+rt),EB(8*Bt)])},Gk=tt=>{ut(tt.info.primingPacket);const rt=(tt=>{if(tt.length<7)return null;if(11!==tt[0]||119!==tt[1])return null;const rt=new hr(tt);rt.skipBits(16),rt.skipBits(16);const Bt=rt.readBits(2);if(3===Bt)return null;const kt=rt.readBits(6),St=rt.readBits(5);if(St>8)return null;const Nt=rt.readBits(3),gt=rt.readBits(3);return 0!==(1&gt)&&1!==gt&&rt.skipBits(2),0!==(4&gt)&&rt.skipBits(2),2===gt&&rt.skipBits(2),{fscod:Bt,bsid:St,bsmod:Nt,acmod:gt,lfeon:rt.readBits(1),bitRateCode:Math.floor(kt/2)}})(tt.info.primingPacket.data);if(!rt)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Bt=new Uint8Array(3),kt=new hr(Bt);return kt.writeBits(2,rt.fscod),kt.writeBits(5,rt.bsid),kt.writeBits(3,rt.bsmod),kt.writeBits(3,rt.acmod),kt.writeBits(1,rt.lfeon),kt.writeBits(5,rt.bitRateCode),kt.writeBits(5,0),Uk("dac3",[...Bt])},Rk=tt=>{ut(tt.info.primingPacket);const rt=(tt=>{if(tt.length<6)return null;if(11!==tt[0]||119!==tt[1])return null;const rt=new hr(tt);rt.skipBits(16);const Bt=rt.readBits(2);if(rt.skipBits(3),0!==Bt&&2!==Bt)return null;const kt=rt.readBits(11),St=rt.readBits(2);let Nt,gt=0;3===St?(gt=rt.readBits(2),Nt=3):Nt=rt.readBits(2);const Lt=rt.readBits(3),Yt=rt.readBits(1),Dt=rt.readBits(5);if(Dt<11||Dt>16)return null;const dt=NB[Nt];let xt;return xt=St<3?pr[St]/1e3:ar[gt]/1e3,{dataRate:Math.round((kt+1)*xt/(16*dt)),substreams:[{fscod:St,fscod2:gt,bsid:Dt,bsmod:0,acmod:Lt,lfeon:Yt,numDepSub:0,chanLoc:0}]}})(tt.info.primingPacket.data);if(!rt)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Bt=16;for(const gt of rt.substreams)Bt+=23,gt.numDepSub>0?Bt+=9:Bt+=1;const kt=Math.ceil(Bt/8),St=new Uint8Array(kt),Nt=new hr(St);Nt.writeBits(13,rt.dataRate),Nt.writeBits(3,rt.substreams.length-1);for(const gt of rt.substreams)Nt.writeBits(2,gt.fscod),Nt.writeBits(5,gt.bsid),Nt.writeBits(1,0),Nt.writeBits(1,0),Nt.writeBits(3,gt.bsmod),Nt.writeBits(3,gt.acmod),Nt.writeBits(1,gt.lfeon),Nt.writeBits(3,0),Nt.writeBits(4,gt.numDepSub),gt.numDepSub>0?Nt.writeBits(9,gt.chanLoc):Nt.writeBits(1,0);return Uk("dec3",[...St])},Ek=tt=>{ut(tt.info.primingPacket);const rt=MB(tt.info.primingPacket.data);if(!rt)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Uk("ddts",[...fB(rt)])},tS=(tt,rt)=>Uk(tt,[Array(6).fill(0),tk(1)],[CS[rt.track.source._codec](rt),Vk(rt)]),rS=tt=>Mk("stts",0,0,[kk(tt.timeToSampleTable.length),tt.timeToSampleTable.map((tt=>[kk(tt.sampleCount),kk(tt.sampleDelta)]))]),BS=tt=>{if(tt.samples.every((tt=>"key"===tt.type)))return null;const rt=[...tt.samples.entries()].filter((tt=>{let[,rt]=tt;return"key"===rt.type}));return Mk("stss",0,0,[kk(rt.length),rt.map((tt=>{let[rt]=tt;return kk(rt+1)}))])},kS=tt=>Mk("stsc",0,0,[kk(tt.compactlyCodedChunkTable.length),tt.compactlyCodedChunkTable.map((tt=>[kk(tt.firstChunk),kk(tt.samplesPerChunk),kk(1)]))]),SS=tt=>{if("audio"===tt.type&&tt.info.requiresPcmTransformation){const{sampleSize:rt}=bB(tt.track.source._codec);return Mk("stsz",0,0,[kk(rt*tt.info.numberOfChannels),kk(tt.samples.reduce(((rt,Bt)=>rt+IS(Bt.duration,tt.timescale)),0))])}return Mk("stsz",0,0,[kk(0),kk(tt.samples.length),tt.samples.map((tt=>kk(tt.size)))])},NS=tt=>tt.finalizedChunks.length>0&&ot(tt.finalizedChunks).offset>=2**32?Mk("co64",0,0,[kk(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>Nk(tt.offset)))]):Mk("stco",0,0,[kk(tt.finalizedChunks.length),tt.finalizedChunks.map((tt=>kk(tt.offset)))]),gS=tt=>Mk("ctts",1,0,[kk(tt.compositionTimeOffsetTable.length),tt.compositionTimeOffsetTable.map((tt=>[kk(tt.sampleCount),Sk(tt.sampleCompositionTimeOffset)]))]),LS=tt=>{let rt=1/0,Bt=-1/0,kt=1/0,St=-1/0;ut(tt.compositionTimeOffsetTable.length>0),ut(tt.samples.length>0);for(let gt=0;gt<tt.compositionTimeOffsetTable.length;gt++){const kt=tt.compositionTimeOffsetTable[gt];rt=Math.min(rt,kt.sampleCompositionTimeOffset),Bt=Math.max(Bt,kt.sampleCompositionTimeOffset)}for(let gt=0;gt<tt.samples.length;gt++){const rt=tt.samples[gt];kt=Math.min(kt,IS(rt.timestamp,tt.timescale)),St=Math.max(St,IS(rt.timestamp+rt.duration,tt.timescale))}const Nt=Math.max(-rt,0);return St>=2**31?null:Mk("cslg",0,0,[Sk(Nt),Sk(rt),Sk(Bt),Sk(kt),Sk(St)])},YS=tt=>Uk("mvex",void 0,tt.map(DS)),DS=tt=>Mk("trex",0,0,[kk(tt.track.id),kk(1),kk(0),kk(0),kk(0)]),dS=(tt,rt)=>Uk("moof",void 0,[xS(tt),...rt.map(US)]),xS=tt=>Mk("mfhd",0,0,[kk(tt)]),nS=tt=>{let rt=0,Bt=0;const kt="delta"===tt.type;return Bt|=+kt,rt|=kt?1:2,rt<<24|Bt<<16},US=tt=>Uk("traf",void 0,[MS(tt),iS(tt),WS(tt)]),MS=tt=>{ut(tt.currentChunk);let rt=0;rt|=8,rt|=16,rt|=32,rt|=131072;const Bt=tt.currentChunk.samples[1]??tt.currentChunk.samples[0],kt={duration:Bt.timescaleUnitsToNextSample,size:Bt.size,flags:nS(Bt)};return Mk("tfhd",0,131128,[kk(tt.track.id),kk(kt.duration),kk(kt.size),kk(kt.flags)])},iS=tt=>(ut(tt.currentChunk),Mk("tfdt",1,0,[Nk(IS(tt.currentChunk.startTimestamp,tt.timescale))])),WS=tt=>{ut(tt.currentChunk);const rt=tt.currentChunk.samples.map((tt=>tt.timescaleUnitsToNextSample)),Bt=tt.currentChunk.samples.map((tt=>tt.size)),kt=tt.currentChunk.samples.map(nS),St=tt.currentChunk.samples.map((rt=>IS(rt.timestamp-rt.decodeTimestamp,tt.timescale))),Nt=new Set(rt),gt=new Set(Bt),Lt=new Set(kt),Yt=new Set(St),Dt=2===Lt.size&&kt[0]!==kt[1],dt=Nt.size>1,xt=gt.size>1,nt=!Dt&&Lt.size>1,Ut=Yt.size>1||[...Yt].some((tt=>0!==tt));let Mt=0;return Mt|=1,Mt|=4*+Dt,Mt|=256*+dt,Mt|=512*+xt,Mt|=1024*+nt,Mt|=2048*+Ut,Mk("trun",1,Mt,[kk(tt.currentChunk.samples.length),kk(tt.currentChunk.offset-tt.currentChunk.moofOffset||0),Dt?kk(kt[0]):[],tt.currentChunk.samples.map(((tt,Nt)=>[dt?kk(rt[Nt]):[],xt?kk(Bt[Nt]):[],nt?kk(kt[Nt]):[],Ut?Sk(St[Nt]):[]]))])},fS=tt=>Mk("tfra",1,0,[kk(tt.track.id),kk(63),kk(tt.finalizedChunks.length),tt.finalizedChunks.map((rt=>[Nk(IS(rt.samples[0].timestamp,tt.timescale)),Nk(rt.moofOffset),kk(rt.trafIndex+1),kk(1),kk(1)]))]),KS=()=>Mk("mfro",0,0,[kk(0)]),ZS=()=>Uk("vtte"),XS=(tt,rt,Bt,kt,St)=>Uk("vttc",void 0,[null!==St?Uk("vsid",[Sk(St)]):null,null!==Bt?Uk("iden",[...Et.encode(Bt)]):null,null!==rt?Uk("ctim",[...Et.encode(vB(rt))]):null,null!==kt?Uk("sttg",[...Et.encode(kt)]):null,Uk("payl",[...Et.encode(tt)])]),QS=tt=>Uk("vtta",[...Et.encode(tt)]),wS=tt=>{const rt=[],Bt=tt.format._options.metadataFormat??"auto",kt=tt.output._metadataTags;if("mdir"===Bt||"auto"===Bt&&!tt.isQuickTime){const tt=cS(kt);tt&&rt.push(tt)}else if("mdta"===Bt){const tt=bS(kt);tt&&rt.push(tt)}else("udta"===Bt||"auto"===Bt&&tt.isQuickTime)&&hS(rt,tt.output._metadataTags);return 0===rt.length?null:Uk("udta",void 0,rt)},hS=(tt,rt)=>{for(const{key:Bt,value:kt}of ir(rt))switch(Bt){case"title":tt.push(OS("\\xa9nam",kt));break;case"description":tt.push(OS("\\xa9des",kt));break;case"artist":tt.push(OS("\\xa9ART",kt));break;case"album":tt.push(OS("\\xa9alb",kt));break;case"albumArtist":tt.push(OS("albr",kt));break;case"genre":tt.push(OS("\\xa9gen",kt));break;case"date":tt.push(OS("\\xa9day",kt.toISOString().slice(0,10)));break;case"comment":tt.push(OS("\\xa9cmt",kt));break;case"lyrics":tt.push(OS("\\xa9lyr",kt));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Lr(Bt)}if(rt.raw)for(const Bt in rt.raw){const kt=rt.raw[Bt];null==kt||4!==Bt.length||tt.some((tt=>tt.type===Bt))||("string"===typeof kt?tt.push(OS(Bt,kt)):kt instanceof Uint8Array&&tt.push(Uk(Bt,Array.from(kt))))}},OS=(tt,rt)=>{const Bt=Et.encode(rt);return Uk(tt,[tk(Bt.length),tk(VS("und")),Array.from(Bt)])},jS={"image/jpeg":13,"image/png":14,"image/bmp":27},PS=(tt,rt)=>{const Bt=[];for(const{key:kt,value:St}of ir(tt))switch(kt){case"title":Bt.push({key:rt?"title":"\\xa9nam",value:mS(St)});break;case"description":Bt.push({key:rt?"description":"\\xa9des",value:mS(St)});break;case"artist":Bt.push({key:rt?"artist":"\\xa9ART",value:mS(St)});break;case"album":Bt.push({key:rt?"album":"\\xa9alb",value:mS(St)});break;case"albumArtist":Bt.push({key:rt?"album_artist":"aART",value:mS(St)});break;case"comment":Bt.push({key:rt?"comment":"\\xa9cmt",value:mS(St)});break;case"genre":Bt.push({key:rt?"genre":"\\xa9gen",value:mS(St)});break;case"beatsPerMinute":rt||Bt.push({key:"tmpo",value:Uk("data",[kk(21),kk(0),tk(St)])});break;case"lyrics":Bt.push({key:rt?"lyrics":"\\xa9lyr",value:mS(St)});break;case"date":Bt.push({key:rt?"date":"\\xa9day",value:mS(St.toISOString().slice(0,10))});break;case"images":for(const tt of St)"coverFront"===tt.kind&&Bt.push({key:"covr",value:Uk("data",[kk(jS[tt.mimeType]??0),kk(0),Array.from(tt.data)])});break;case"trackNumber":if(rt){const rt=void 0!==tt.tracksTotal?`${St}/${tt.tracksTotal}`:St.toString();Bt.push({key:"track",value:mS(rt)})}else Bt.push({key:"trkn",value:Uk("data",[kk(0),kk(0),tk(0),tk(St),tk(tt.tracksTotal??0),tk(0)])});break;case"discNumber":rt||Bt.push({key:"disc",value:Uk("data",[kk(0),kk(0),tk(0),tk(St),tk(tt.discsTotal??0),tk(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Lr(kt)}if(tt.raw)for(const kt in tt.raw){const St=tt.raw[kt];null==St||!rt&&4!==kt.length||Bt.some((tt=>tt.key===kt))||("string"===typeof St?Bt.push({key:kt,value:mS(St)}):St instanceof Uint8Array?Bt.push({key:kt,value:Uk("data",[kk(0),kk(0),Array.from(St)])}):St instanceof Qr&&Bt.push({key:kt,value:Uk("data",[kk(jS[St.mimeType]??0),kk(0),Array.from(St.data)])}))}return Bt},cS=tt=>{const rt=PS(tt,!1);return 0===rt.length?null:Mk("meta",0,0,void 0,[ck(!1,"mdir","","appl"),Uk("ilst",void 0,rt.map((tt=>Uk(tt.key,void 0,[tt.value]))))])},bS=tt=>{const rt=PS(tt,!0);return 0===rt.length?null:Uk("meta",void 0,[ck(!1,"mdta",""),Mk("keys",0,0,[kk(rt.length)],rt.map((tt=>Uk("mdta",[...Et.encode(tt.key)])))),Uk("ilst",void 0,rt.map(((tt,rt)=>{const Bt=String.fromCharCode(...kk(rt+1));return Uk(Bt,void 0,[tt.value])})))])},mS=tt=>Uk("data",[kk(1),kk(0),...Et.encode(tt)]),yS=(tt,rt)=>{switch(tt){case"avc":return rt.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return rt}},FS={avc:tt=>tt.info.decoderConfig&&Uk("avcC",[...It(tt.info.decoderConfig.description)]),hevc:tt=>tt.info.decoderConfig&&Uk("hvcC",[...It(tt.info.decoderConfig.description)]),vp8:Jk,vp9:Jk,av1:tt=>Uk("av1C",PB(tt.info.decoderConfig.codec)),prores:null},pS=(tt,rt,Bt)=>{switch(tt){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return rt}if(Bt)switch(tt){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},aS=(tt,rt)=>{switch(tt){case"aac":case"mp3":case"vorbis":return qk;case"opus":return Hk;case"flac":return vk;case"ac3":return Gk;case"eac3":return Rk;case"dts":return Ek}if(rt)switch(tt){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return zk}else switch(tt){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ik}return null},sS={webvtt:"wvtt"},CS={webvtt:tt=>Uk("vttC",[...Et.encode(tt.info.config.description)])},VS=tt=>{ut(3===tt.length);let rt=0;for(let Bt=0;Bt<3;Bt++)rt<<=5,rt+=tt.charCodeAt(Bt)-96;return rt};class TS{constructor(tt,rt){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,tt._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=tt,tt._setMonotonicity(rt),tt._writerAcquired=!0}start(){ut(!this.started),this.target._start(),this.started=!0}write(tt){ut(this.started&&!this.finalized),this.maybeTrackWrites(tt),this.target._write(tt,this.pos),this.pos+=tt.byteLength}seek(tt){this.pos=tt}getPos(){return this.pos}async flush(){return ut(this.started&&!this.finalized),this.target._flush()}async finalize(){ut(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(tt){if(!this.trackedWrites)return;let rt=this.getPos();if(rt<this.trackedStart){if(rt+tt.byteLength<=this.trackedStart)return;tt=tt.subarray(this.trackedStart-rt),rt=0}const Bt=rt+tt.byteLength-this.trackedStart;let kt=this.trackedWrites.byteLength;for(;kt<Bt;)kt*=2;if(kt!==this.trackedWrites.byteLength){const tt=new Uint8Array(kt);tt.set(this.trackedWrites,0),this.trackedWrites=tt}this.trackedWrites.set(tt,rt-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,rt+tt.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const tt={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,tt}}Bt(6);class uS extends Zr{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(tt){!1!==this._monotonicity&&(this._monotonicity=tt)}_dispatchWrite(tt,rt){this.onwrite?.(tt,rt),this._emit("write",{start:tt,end:rt})}slice(tt){if(!Number.isInteger(tt)||tt<0)throw new TypeError("offset must be a non-negative integer.");return new lS(this,tt)}}const JS=65536,AS=2**32;class qS extends uS{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!tt||"object"!==typeof tt)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=tt,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(JS,{maxByteLength:AS})}catch{this._buffer=new ArrayBuffer(JS),this._supportsResize=!1}else this._buffer=new ArrayBuffer(JS);this._bytes=new Uint8Array(this._buffer)}_ensureSize(tt){let rt=this._buffer.byteLength;for(;rt<tt;)rt*=2;if(rt!==this._buffer.byteLength){if(rt>AS)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(rt);else{const tt=new ArrayBuffer(rt),Bt=new Uint8Array(tt);Bt.set(this._bytes,0),this._buffer=tt,this._bytes=Bt}}}_start(){}_write(tt,rt){this._ensureSize(rt+tt.byteLength),this._bytes.set(tt,rt),this._maxPos=Math.max(this._maxPos,rt+tt.byteLength),this._dispatchWrite(rt,rt+tt.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(tt,rt){return this._bytes.slice(tt,rt)}}class zS extends uS{_start(){}_write(tt,rt){this._dispatchWrite(rt,rt+tt.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class lS extends uS{constructor(tt,rt){super(),this._baseTarget=tt,this._offset=rt}_start(){}_write(tt,rt){this._baseTarget._write(tt,this._offset+rt),this._dispatchWrite(rt,rt+tt.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(tt){super._setMonotonicity(tt),this._baseTarget._setMonotonicity(tt)}}class oS{constructor(tt,rt){if(this.rootPath=tt,this.getTarget=rt,"string"!==typeof tt)throw new TypeError("rootPath must be a string.");if("function"!==typeof rt)throw new TypeError("getTarget must be a function.")}}const eS=tt=>{const rt=tt.filePos,Bt=zB(tt,9),kt=new hr(Bt);if(4095!==kt.readBits(12))return null;kt.skipBits(1);if(0!==kt.readBits(2))return null;const St=kt.readBits(1),Nt=kt.readBits(2)+1,gt=kt.readBits(4);if(15===gt)return null;kt.skipBits(1);const Lt=kt.readBits(3);if(0===Lt)throw new Error("ADTS frames with channel configuration 0 are not supported.");kt.skipBits(1),kt.skipBits(1),kt.skipBits(1),kt.skipBits(1);const Yt=kt.readBits(13);kt.skipBits(11);const Dt=kt.readBits(2)+1;if(1!==Dt)throw new Error("ADTS frames with more than one AAC frame are not supported.");let dt=null;return 1===St?tt.filePos-=2:dt=kt.readBits(16),{objectType:Nt,samplingFrequencyIndex:gt,channelConfiguration:Lt,frameLength:Yt,numberOfAacFrames:Dt,crcCheck:dt,startPos:rt}},HS=57600,vS=tt=>{const rt={},Bt=tt.track;return void 0!==Bt.metadata.name&&(rt.name=Bt.metadata.name),rt},IS=function(tt,rt){const Bt=tt*rt;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Bt):Bt},GS=tt=>{if(0===tt.samples.length)return 0;let rt=1/0,Bt=-1/0;for(let kt=0;kt<tt.samples.length;kt++){const St=tt.samples[kt];St.timestamp<rt&&(rt=St.timestamp),St.timestamp+St.duration>Bt&&(Bt=St.timestamp+St.duration)}return rt===1/0?0:Bt-rt};class RS extends eB{constructor(tt,rt){super(tt),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new qS,this.auxWriter=new TS(this.auxTarget,!1),this.auxBoxWriter=new IB(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=gr(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=rt,this.formatOptions={...rt._options},this.isQuickTime=rt instanceof QN,this.isCmaf=rt instanceof XN,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(rt instanceof XN?1/0:1),this.auxWriter.start()}async start(){const tt=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((tt=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:tt instanceof qS)),this.boxWriter=new IB(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof qS&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const tt=await this.output._getInitTarget(),rt=new TS(tt,!0);rt.start(),this.initWriter=rt,this.initBoxWriter=new IB(rt)}const rt=this.output.tracks.some((tt=>tt.isVideoTrack()&&"avc"===tt.source._codec));{const tt=this.initBoxWriter??this.boxWriter;if(ut(tt),this.formatOptions.onFtyp&&tt.writer.startTrackingWrites(),tt.writeBox((tt=>{const rt=512;return tt.isQuickTime?Uk("ftyp",[xk("qt  "),kk(rt),xk("qt  ")]):tt.fragmented?tt.cmaf?Uk("ftyp",[xk("iso5"),kk(rt),xk("iso5"),xk("iso6"),xk("mp41"),xk("cmfc"),xk("dash")]):Uk("ftyp",[xk("iso5"),kk(rt),xk("iso5"),xk("iso6"),xk("mp41")]):Uk("ftyp",[xk("isom"),kk(rt),xk("isom"),tt.holdsAvc?xk("avc1"):[],xk("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:rt,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:rt,start:Bt}=tt.writer.stopTrackingWrites();this.formatOptions.onFtyp(rt,Bt)}this.ftypSize=tt.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Bt of this.output.tracks)if(void 0===Bt.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(ut(this.writer),ut(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fk(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Bt of this.output.tracks)Bt.isVideoTrack()&&Bt.metadata.decoderConfig?this.getVideoTrackData(Bt,Bt.metadata.primingPacket??null,{decoderConfig:Bt.metadata.decoderConfig}):Bt.isAudioTrack()&&Bt.metadata.decoderConfig&&this.getAudioTrackData(Bt,Bt.metadata.primingPacket??null,{decoderConfig:Bt.metadata.decoderConfig});tt()}allTracksAreKnown(){for(const tt of this.output.tracks)if(!tt.source._closed&&!this.trackDatas.some((rt=>rt.track===tt)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const tt=this.trackDatas.map((tt=>{if("video"===tt.type)return tt.info.decoderConfig.codec;if("audio"===tt.type)return tt.info.decoderConfig.codec;return{webvtt:"wvtt"}[tt.track.source._codec]}));return(tt=>{let rt=(tt.hasVideo?"video/":tt.hasAudio?"audio/":"application/")+(tt.isQuickTime?"quicktime":"mp4");tt.codecStrings.length>0&&(rt+=`; codecs="${[...new Set(tt.codecStrings)].join(", ")}"`);return rt})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((tt=>"video"===tt.type)),hasAudio:this.trackDatas.some((tt=>"audio"===tt.type)),codecStrings:tt})}getVideoTrackData(tt,rt,Bt){const kt=this.trackDatas.find((rt=>rt.track===tt));if(kt)return kt;CB(Bt,tt.source._codec),ut(Bt),ut(Bt.decoderConfig);const St={...Bt.decoderConfig};ut(void 0!==St.codedWidth),ut(void 0!==St.codedHeight);let Nt=!1;if("avc"!==tt.source._codec||St.description){if("hevc"===tt.source._codec&&!St.description){if(!rt)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const tt=Hr(rt.data);if(!tt)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");St.description=(tt=>{const rt=[];rt.push(tt.configurationVersion),rt.push((3&tt.generalProfileSpace)<<6|(1&tt.generalTierFlag)<<5|31&tt.generalProfileIdc),rt.push(tt.generalProfileCompatibilityFlags>>>24&255),rt.push(tt.generalProfileCompatibilityFlags>>>16&255),rt.push(tt.generalProfileCompatibilityFlags>>>8&255),rt.push(255&tt.generalProfileCompatibilityFlags),rt.push(...tt.generalConstraintIndicatorFlags),rt.push(255&tt.generalLevelIdc),rt.push(240|tt.minSpatialSegmentationIdc>>8&15),rt.push(255&tt.minSpatialSegmentationIdc),rt.push(252|3&tt.parallelismType),rt.push(252|3&tt.chromaFormatIdc),rt.push(248|7&tt.bitDepthLumaMinus8),rt.push(248|7&tt.bitDepthChromaMinus8),rt.push(tt.avgFrameRate>>8&255),rt.push(255&tt.avgFrameRate),rt.push((3&tt.constantFrameRate)<<6|(7&tt.numTemporalLayers)<<3|(1&tt.temporalIdNested)<<2|3&tt.lengthSizeMinusOne),rt.push(255&tt.arrays.length);for(const Bt of tt.arrays){rt.push((1&Bt.arrayCompleteness)<<7|63&Bt.nalUnitType),rt.push(Bt.nalUnits.length>>8&255),rt.push(255&Bt.nalUnits.length);for(const tt of Bt.nalUnits){rt.push(tt.length>>8&255),rt.push(255&tt.length);for(let Bt=0;Bt<tt.length;Bt++)rt.push(tt[Bt])}}return new Uint8Array(rt)})(tt),Nt=!0}}else{if(!rt)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const tt=qr(rt.data);if(!tt)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");St.description=(tt=>{const rt=[];rt.push(tt.configurationVersion),rt.push(tt.avcProfileIndication),rt.push(tt.profileCompatibility),rt.push(tt.avcLevelIndication),rt.push(252|3&tt.lengthSizeMinusOne),rt.push(224|31&tt.sequenceParameterSets.length);for(const Bt of tt.sequenceParameterSets){const tt=Bt.byteLength;rt.push(tt>>8),rt.push(255&tt);for(let kt=0;kt<tt;kt++)rt.push(Bt[kt])}rt.push(tt.pictureParameterSets.length);for(const Bt of tt.pictureParameterSets){const tt=Bt.byteLength;rt.push(tt>>8),rt.push(255&tt);for(let kt=0;kt<tt;kt++)rt.push(Bt[kt])}if((100===tt.avcProfileIndication||110===tt.avcProfileIndication||122===tt.avcProfileIndication||144===tt.avcProfileIndication)&&null!==tt.chromaFormat){ut(null!==tt.bitDepthLumaMinus8),ut(null!==tt.bitDepthChromaMinus8),ut(null!==tt.sequenceParameterSetExt),rt.push(252|3&tt.chromaFormat),rt.push(248|7&tt.bitDepthLumaMinus8),rt.push(248|7&tt.bitDepthChromaMinus8),rt.push(tt.sequenceParameterSetExt.length);for(const Bt of tt.sequenceParameterSetExt){const tt=Bt.byteLength;rt.push(tt>>8),rt.push(255&tt);for(let kt=0;kt<tt;kt++)rt.push(Bt[kt])}}return new Uint8Array(rt)})(tt),Nt=!0}const gt=((tt,rt)=>{const Bt=tt<0?-1:1;let kt=0,St=1,Nt=1,gt=0,Lt=tt=Math.abs(tt);for(;;){const tt=Math.floor(Lt),Yt=tt*Nt+kt,Dt=tt*gt+St;if(Dt>rt)return{num:Bt*Nt,den:gt};if(kt=Nt,St=gt,Nt=Yt,gt=Dt,Lt=1/(Lt-tt),!isFinite(Lt))break}return{num:Bt*Nt,den:gt}})(1/(tt.metadata.frameRate??HS),1e6).den,Lt=St.displayAspectWidth,Yt=St.displayAspectHeight,Dt=void 0===Lt||void 0===Yt?{num:1,den:1}:fr({num:Lt*St.codedHeight,den:Yt*St.codedWidth}),dt="ap4h"===St.codec||"ap4x"===St.codec,xt={muxer:this,track:tt,type:"video",info:{width:St.codedWidth,height:St.codedHeight,pixelAspectRatio:Dt,decoderConfig:St,requiresAnnexBTransformation:Nt,hasAlphaChannel:dt},timescale:gt,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(xt),this.trackDatas.sort(((tt,rt)=>tt.track.id-rt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),xt}getAudioTrackData(tt,rt,Bt){const kt=this.trackDatas.find((rt=>rt.track===tt));if(kt)return kt;TB(Bt,tt.source._codec),ut(Bt),ut(Bt.decoderConfig);const St={...Bt.decoderConfig};let Nt=!1;if("aac"===tt.source._codec&&!St.description){if(!rt)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const tt=eS(AB.tempFromBytes(rt.data));if(!tt)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Bt=Or[tt.samplingFrequencyIndex],kt=jr[tt.channelConfiguration];if(void 0===Bt||void 0===kt)throw new Error("Invalid ADTS frame header.");St.description=Pr({objectType:tt.objectType,outputSampleRate:Bt,outputNumberOfChannels:kt}),Nt=!0}if(!rt){if("ac3"===tt.source._codec||"eac3"===tt.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===tt.source._codec)throw new Error("DTS requires a priming packet.")}const gt={muxer:this,track:tt,type:"audio",info:{numberOfChannels:Bt.decoderConfig.numberOfChannels,sampleRate:Bt.decoderConfig.sampleRate,decoderConfig:St,requiresPcmTransformation:!this.isFragmented&&ZB.includes(tt.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Nt,primingPacket:rt},timescale:St.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0};return this.trackDatas.push(gt),this.trackDatas.sort(((tt,rt)=>tt.track.id-rt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),gt}getSubtitleTrackData(tt,rt){const Bt=this.trackDatas.find((rt=>rt.track===tt));if(Bt)return Bt;uB(rt),ut(rt),ut(rt.config);const kt={muxer:this,track:tt,type:"subtitle",info:{config:rt.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:tt.source._nominalBitrate??tt.metadata.averageBitrate??0,maxBitrate:tt.source._nominalBitrate??tt.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(kt),this.trackDatas.sort(((tt,rt)=>tt.track.id-rt.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),kt}async addEncodedVideoPacket(tt,rt,Bt){const kt=await this.mutex.acquire();try{const kt=this.getVideoTrackData(tt,rt,Bt);let St=rt.data;if(kt.info.requiresAnnexBTransformation){const tt=[...Tr(St)].map((tt=>St.subarray(tt.offset,tt.offset+tt.length)));if(0===tt.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");St=Ar(tt,4)}this.validateTimestamp(kt.track,rt.timestamp,"key"===rt.type);const Nt=this.createSampleForTrack(kt,St,rt.timestamp,rt.duration,rt.type);await this.registerSample(kt,Nt)}finally{kt()}}async addEncodedAudioPacket(tt,rt,Bt){const kt=await this.mutex.acquire();try{const kt=this.getAudioTrackData(tt,rt,Bt);let St=rt.data;if(kt.info.requiresAdtsStripping){const tt=eS(AB.tempFromBytes(St));if(!tt)throw new Error("Expected ADTS frame, didn\'t get one.");const rt=null===tt.crcCheck?7:9;St=St.subarray(rt)}this.validateTimestamp(kt.track,rt.timestamp,"key"===rt.type);let Nt=rt.timestamp,gt=rt.duration;if(kt.info.requiresPcmTransformation){const tt=bB(kt.info.decoderConfig.codec).sampleSize*kt.info.numberOfChannels;if(gt=St.byteLength/tt/kt.info.sampleRate,null!==kt.info.expectedNextPcmPacketTimestamp){const tt=Nt-kt.info.expectedNextPcmPacketTimestamp;if(tt<.01)Nt=kt.info.expectedNextPcmPacketTimestamp;else{const rt=await this.padWithSilence(kt,kt.info.expectedNextPcmPacketTimestamp,tt);Nt=kt.info.expectedNextPcmPacketTimestamp+rt}}kt.info.expectedNextPcmPacketTimestamp=Nt+gt}const Lt=this.createSampleForTrack(kt,St,Nt,gt,rt.type);await this.registerSample(kt,Lt)}finally{kt()}}async padWithSilence(tt,rt,Bt){const kt=IS(Bt,tt.timescale);if(Bt=kt/tt.timescale,kt>0){const{sampleSize:St,silentValue:Nt}=bB(tt.info.decoderConfig.codec),gt=kt*tt.info.numberOfChannels,Lt=new Uint8Array(St*gt).fill(Nt),Yt=this.createSampleForTrack(tt,new Uint8Array(Lt.buffer),rt,Bt,"key");await this.registerSample(tt,Yt)}return Bt}async addSubtitleCue(tt,rt,Bt){const kt=await this.mutex.acquire();try{const kt=this.getSubtitleTrackData(tt,Bt);this.validateTimestamp(kt.track,rt.timestamp,!0),"webvtt"===tt.source._codec&&(kt.cueQueue.push(rt),await this.processWebVTTCues(kt,rt.timestamp))}finally{kt()}}async processWebVTTCues(tt,rt){for(;tt.cueQueue.length>0;){tt.lastCueEndTimestamp??=Math.min(0,tt.cueQueue[0].timestamp);const Bt=new Set([]);for(const Yt of tt.cueQueue)ut(Yt.timestamp<=rt),ut(tt.lastCueEndTimestamp<=Yt.timestamp+Yt.duration),Bt.add(Math.max(Yt.timestamp,tt.lastCueEndTimestamp)),Bt.add(Yt.timestamp+Yt.duration);const kt=[...Bt].sort(((tt,rt)=>tt-rt)),St=kt[0],Nt=kt[1]??St;if(rt<Nt)break;if(tt.lastCueEndTimestamp<St){this.auxWriter.seek(0);const rt=ZS();this.auxBoxWriter.writeBox(rt);const Bt=this.auxTarget._getSlice(0,this.auxWriter.getPos()),kt=this.createSampleForTrack(tt,Bt,tt.lastCueEndTimestamp,St-tt.lastCueEndTimestamp,"key");await this.registerSample(tt,kt),tt.lastCueEndTimestamp=St}this.auxWriter.seek(0);for(let rt=0;rt<tt.cueQueue.length;rt++){const Bt=tt.cueQueue[rt];if(Bt.timestamp>=Nt)break;HB.lastIndex=0;const kt=HB.test(Bt.text),gt=Bt.timestamp+Bt.duration;let Lt=tt.cueToSourceId.get(Bt);if(void 0===Lt&&Nt<gt&&(Lt=tt.nextSourceId++,tt.cueToSourceId.set(Bt,Lt)),Bt.notes){const tt=QS(Bt.notes);this.auxBoxWriter.writeBox(tt)}const Yt=XS(Bt.text,kt?St:null,Bt.identifier??null,Bt.settings??null,Lt??null);this.auxBoxWriter.writeBox(Yt),gt===Nt&&tt.cueQueue.splice(rt--,1)}const gt=this.auxTarget._getSlice(0,this.auxWriter.getPos()),Lt=this.createSampleForTrack(tt,gt,St,Nt-St,"key");await this.registerSample(tt,Lt),tt.lastCueEndTimestamp=Nt}}createSampleForTrack(tt,rt,Bt,kt,St){return{timestamp:Bt,decodeTimestamp:Bt,duration:kt,data:rt,size:rt.byteLength,type:St,timescaleUnitsToNextSample:IS(kt,tt.timescale)}}processTimestamps(tt,rt){if(0===tt.timestampProcessingQueue.length)return;if("audio"===tt.type&&tt.info.requiresPcmTransformation){ut(!this.isFragmented),tt.startTimestampOffset??=tt.timestampProcessingQueue[0].timestamp;let rt=0;for(let Bt=0;Bt<tt.timestampProcessingQueue.length;Bt++){const kt=tt.timestampProcessingQueue[Bt];rt+=IS(kt.duration,tt.timescale)}if(0===tt.timeToSampleTable.length)tt.timeToSampleTable.push({sampleCount:rt,sampleDelta:1});else{ot(tt.timeToSampleTable).sampleCount+=rt}return void(tt.timestampProcessingQueue.length=0)}const Bt=tt.timestampProcessingQueue.map((tt=>tt.timestamp)).sort(((tt,rt)=>tt-rt));this.isFragmented?tt.startTimestampOffset??=Math.min(Bt[0],0):tt.startTimestampOffset??=Bt[0];for(let kt=0;kt<tt.timestampProcessingQueue.length;kt++){const rt=tt.timestampProcessingQueue[kt];rt.decodeTimestamp=Bt[kt];const St=IS(rt.timestamp-rt.decodeTimestamp,tt.timescale),Nt=IS(rt.duration,tt.timescale);if(null!==tt.lastTimescaleUnits){ut(tt.lastSample);const Bt=IS(rt.decodeTimestamp,tt.timescale,!1),kt=Math.round(Bt-tt.lastTimescaleUnits);if(ut(kt>=0),tt.lastTimescaleUnits+=kt,tt.lastSample.timescaleUnitsToNextSample=kt,!this.isFragmented){let rt=ot(tt.timeToSampleTable);if(ut(rt),1===rt.sampleCount){rt.sampleDelta=kt;const Bt=tt.timeToSampleTable[tt.timeToSampleTable.length-2];Bt&&Bt.sampleDelta===kt&&(Bt.sampleCount++,tt.timeToSampleTable.pop(),rt=Bt)}else rt.sampleDelta!==kt&&(rt.sampleCount--,tt.timeToSampleTable.push(rt={sampleCount:1,sampleDelta:kt}));rt.sampleDelta===Nt?rt.sampleCount++:tt.timeToSampleTable.push({sampleCount:1,sampleDelta:Nt});const Bt=ot(tt.compositionTimeOffsetTable);ut(Bt),Bt.sampleCompositionTimeOffset===St?Bt.sampleCount++:tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:St})}}else tt.lastTimescaleUnits=IS(rt.decodeTimestamp,tt.timescale,!1),this.isFragmented||(tt.timeToSampleTable.push({sampleCount:1,sampleDelta:Nt}),tt.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:St}));tt.lastSample=rt}if(tt.timestampProcessingQueue.length=0,ut(tt.lastSample),ut(null!==tt.lastTimescaleUnits),void 0!==rt&&0===tt.lastSample.timescaleUnitsToNextSample){ut("key"===rt.type);const Bt=IS(rt.timestamp,tt.timescale,!1),kt=Math.round(Bt-tt.lastTimescaleUnits);tt.lastSample.timescaleUnitsToNextSample=kt}}async registerSample(tt,rt){"key"===rt.type&&this.processTimestamps(tt,rt),tt.timestampProcessingQueue.push(rt),this.isFragmented?(tt.sampleQueue.push(rt),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(tt,rt):await this.addSampleToTrack(tt,rt)}async addSampleToTrack(tt,rt){if(!this.isFragmented&&(tt.samples.push(rt),"reserve"===this.fastStart)){const rt=tt.track.metadata.maximumPacketCount;if(ut(void 0!==rt),tt.samples.length>rt)throw new Error(`Track #${tt.track.id} has already reached the maximum packet count (${rt}). Either add less packets or increase the maximum packet count.`)}let Bt=!1;if(tt.currentChunk){tt.currentChunk.startTimestamp=Math.min(tt.currentChunk.startTimestamp,rt.timestamp);const kt=rt.timestamp-tt.currentChunk.startTimestamp;if(this.isFragmented){const St=this.trackDatas.every((Bt=>{if(tt===Bt)return"key"===rt.type;const kt=Bt.sampleQueue[0];return kt?"key"===kt.type:Bt.closed}));kt>=this.minimumFragmentDuration&&St&&rt.timestamp>this.maxWrittenTimestamp&&(Bt=!0,await this.finalizeFragment())}else Bt=kt>=.5}else Bt=!0;Bt&&(tt.currentChunk&&await this.finalizeCurrentChunk(tt),tt.currentChunk={startTimestamp:rt.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),ut(tt.currentChunk),tt.currentChunk.samples.push(rt),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,rt.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,rt.timestamp+rt.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,rt.timestamp))}async finalizeCurrentChunk(tt){if(ut(!this.isFragmented),ut(this.writer),!tt.currentChunk)return;tt.finalizedChunks.push(tt.currentChunk),this.finalizedChunks.push(tt.currentChunk);let rt=tt.currentChunk.samples.length;if("audio"===tt.type&&tt.info.requiresPcmTransformation&&(rt=tt.currentChunk.samples.reduce(((rt,Bt)=>rt+IS(Bt.duration,tt.timescale)),0)),0!==tt.compactlyCodedChunkTable.length&&ot(tt.compactlyCodedChunkTable).samplesPerChunk===rt||tt.compactlyCodedChunkTable.push({firstChunk:tt.finalizedChunks.length,samplesPerChunk:rt}),"in-memory"!==this.fastStart){tt.currentChunk.offset=this.writer.getPos();for(const rt of tt.currentChunk.samples)ut(rt.data),this.writer.write(rt.data),rt.data=null;await this.writer.flush()}else tt.currentChunk.offset=0}async interleaveSamples(){let tt=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(ut(this.isFragmented),tt||this.allTracksAreKnown())tt:for(;;){let rt=null,Bt=1/0;for(const St of this.trackDatas){if(!tt&&0===St.sampleQueue.length&&!St.closed)break tt;St.sampleQueue.length>0&&St.sampleQueue[0].timestamp<Bt&&(rt=St,Bt=St.sampleQueue[0].timestamp)}if(!rt)break;const kt=rt.sampleQueue.shift();await this.addSampleToTrack(rt,kt)}}async finalizeFragment(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(ut(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const tt=this.initBoxWriter??this.boxWriter;ut(tt),this.formatOptions.onMoov&&tt.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const rt=Kk(this);if(tt.writeBox(rt),this.formatOptions.onMoov){const{data:rt,start:Bt}=tt.writer.stopTrackingWrites();this.formatOptions.onMoov(rt,Bt)}if(this.isCmaf){ut(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new IB(this.writer);const tt=this.boxWriter.measureBox(ik()),rt=this.boxWriter.measureBox(Wk(this,0));this.segmentHeaderSize=tt+rt,this.writer.seek(this.segmentHeaderSize)}}ut(this.writer),ut(this.boxWriter);const rt=this.trackDatas.filter((tt=>tt.currentChunk));if(0===rt.length)return void(tt&&await this.writer.flush());const Bt=this.nextFragmentNumber++,kt=dS(Bt,rt),St=this.writer.getPos(),Nt=St+this.boxWriter.measureBox(kt);let gt=Nt+8,Lt=1/0;for(let nt=0;nt<rt.length;nt++){const tt=rt[nt];ut(tt.currentChunk),ut(null!==tt.startTimestampOffset),tt.currentChunk.offset=gt,tt.currentChunk.moofOffset=St,tt.currentChunk.trafIndex=nt,tt.currentChunk.startTimestamp-=tt.startTimestampOffset;for(const rt of tt.currentChunk.samples)gt+=rt.size,rt.timestamp-=tt.startTimestampOffset,rt.decodeTimestamp-=tt.startTimestampOffset;Lt=Math.min(Lt,tt.currentChunk.startTimestamp)}const Yt=gt-Nt,Dt=Yt>=2**32;if(Dt)for(const nt of rt)nt.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const dt=dS(Bt,rt);if(this.boxWriter.writeBox(dt),this.formatOptions.onMoof){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(tt,rt,Lt)}ut(this.writer.getPos()===Nt),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const xt=fk(Dt);xt.size=Yt,this.boxWriter.writeBox(xt),this.writer.seek(Nt+(Dt?16:8));for(const nt of rt)for(const tt of nt.currentChunk.samples)this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,rt)}for(const nt of rt)nt.finalizedChunks.push(nt.currentChunk),this.finalizedChunks.push(nt.currentChunk),nt.currentChunk=null;tt&&await this.writer.flush()}async registerSampleFastStartReserve(tt,rt){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(tt,rt)):tt.sampleQueue.push(rt)}async createFastStartReserveMdat(){ut(this.writer),ut(this.boxWriter),this.ensureOneEnabledTrack();const tt=Kk(this),rt=this.boxWriter.measureBox(tt)+this.computeSampleTableSizeUpperBound()+4096;ut(null!==this.ftypSize),this.writer.seek(this.ftypSize+rt),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=fk(!0),this.boxWriter.writeBox(this.mdat);for(const Bt of this.trackDatas){for(const tt of Bt.sampleQueue)await this.addSampleToTrack(Bt,tt);Bt.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){ut("reserve"===this.fastStart);let tt=0;for(const rt of this.trackDatas){const Bt=rt.track.metadata.maximumPacketCount;ut(void 0!==Bt),tt+=8*Math.ceil(2/3*Bt),tt+=4*Bt,tt+=8*Math.ceil(2/3*Bt),tt+=12*Math.ceil(2/3*Bt),tt+=4*Bt,tt+=8*Bt}return tt}async onTrackClose(tt){const rt=await this.mutex.acquire(),Bt=this.trackDatas.find((rt=>rt.track===tt));Bt&&(Bt.closed=!0,"subtitle"===Bt.type&&"webvtt"===tt.source._codec&&await this.processWebVTTCues(Bt,1/0),this.processTimestamps(Bt)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),rt()}ensureOneEnabledTrack(){for(const tt of["video","audio","subtitle"]){const rt=this.trackDatas.filter((rt=>rt.type===tt));if(0===rt.length)continue;if(!rt.some((tt=>!1!==tt.track.metadata.disposition?.default))){const tt=rt[0];tt.track.metadata.disposition={...tt.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){ut(this.isFragmented);const tt=await this.mutex.acquire();try{for(const tt of this.trackDatas)"subtitle"===tt.type&&"webvtt"===tt.track.source._codec&&await this.processWebVTTCues(tt,1/0),this.processTimestamps(tt);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{tt()}}async finalize(){const tt=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Bt of this.trackDatas)Bt.closed=!0,"subtitle"===Bt.type&&"webvtt"===Bt.track.source._codec&&await this.processWebVTTCues(Bt,1/0),this.processTimestamps(Bt);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Bt of this.trackDatas){await this.finalizeCurrentChunk(Bt);const tt=GS(Bt);if(tt>0){let rt=0;for(const tt of Bt.samples)rt+=tt.size;Bt.avgBitrate=Math.round(8*rt/tt)}else Bt.avgBitrate=0;let rt=0,kt=0,St=0;for(let Nt=0;Nt<Bt.samples.length;Nt++){const tt=Bt.samples[Nt];for(kt+=tt.size;tt.decodeTimestamp-Bt.samples[rt].decodeTimestamp>=1;)kt-=Bt.samples[rt].size,rt++;St=Math.max(St,kt)}if(Bt.maxBitrate=8*St,null!==Bt.startTimestampOffset)for(let Nt=0;Nt<Bt.samples.length;Nt++){const tt=Bt.samples[Nt];tt.timestamp-=Bt.startTimestampOffset,tt.decodeTimestamp-=Bt.startTimestampOffset}}if(ut(this.writer),ut(this.boxWriter),"in-memory"===this.fastStart){let tt;this.mdat=fk(!1);for(let Bt=0;Bt<2;Bt++){const rt=Kk(this),Bt=this.boxWriter.measureBox(rt);tt=this.boxWriter.measureBox(this.mdat);let kt=this.writer.getPos()+Bt+tt;for(const St of this.finalizedChunks){St.offset=kt;for(const{data:rt}of St.samples)ut(rt),kt+=rt.byteLength,tt+=rt.byteLength}if(kt<2**32)break;tt>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const rt=Kk(this);if(this.boxWriter.writeBox(rt),this.formatOptions.onMoov){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,rt)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=tt,this.boxWriter.writeBox(this.mdat);for(const Bt of this.finalizedChunks)for(const tt of Bt.samples)ut(tt.data),this.writer.write(tt.data),tt.data=null;if(this.formatOptions.onMdat){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,rt)}}else if(this.isFragmented)if(this.isCmaf){const tt=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ik()),this.boxWriter.writeBox(Wk(this,tt))}else{const tt=this.writer.getPos(),Bt=(rt=this.trackDatas,Uk("mfra",void 0,[...rt.map(fS),KS()]));this.boxWriter.writeBox(Bt);const kt=this.writer.getPos()-tt;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(kt)}else{ut(this.mdat);const tt=this.boxWriter.offsets.get(this.mdat);ut(void 0!==tt);const rt=this.writer.getPos()-tt;if(this.mdat.size=rt,this.mdat.largeSize=rt>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(tt,rt)}const Bt=Kk(this);if("reserve"===this.fastStart){ut(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Bt);const tt=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:tt})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Bt);if(this.formatOptions.onMoov){const{data:tt,start:rt}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(tt,rt)}}var rt;tt()}}var ES;!function(tt){tt[tt.EBML=440786851]="EBML",tt[tt.EBMLVersion=17030]="EBMLVersion",tt[tt.EBMLReadVersion=17143]="EBMLReadVersion",tt[tt.EBMLMaxIDLength=17138]="EBMLMaxIDLength",tt[tt.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",tt[tt.DocType=17026]="DocType",tt[tt.DocTypeVersion=17031]="DocTypeVersion",tt[tt.DocTypeReadVersion=17029]="DocTypeReadVersion",tt[tt.Void=236]="Void",tt[tt.Segment=408125543]="Segment",tt[tt.SeekHead=290298740]="SeekHead",tt[tt.Seek=19899]="Seek",tt[tt.SeekID=21419]="SeekID",tt[tt.SeekPosition=21420]="SeekPosition",tt[tt.Duration=17545]="Duration",tt[tt.Info=357149030]="Info",tt[tt.TimestampScale=2807729]="TimestampScale",tt[tt.MuxingApp=19840]="MuxingApp",tt[tt.WritingApp=22337]="WritingApp",tt[tt.Tracks=374648427]="Tracks",tt[tt.TrackEntry=174]="TrackEntry",tt[tt.TrackNumber=215]="TrackNumber",tt[tt.TrackUID=29637]="TrackUID",tt[tt.TrackType=131]="TrackType",tt[tt.FlagEnabled=185]="FlagEnabled",tt[tt.FlagDefault=136]="FlagDefault",tt[tt.FlagForced=21930]="FlagForced",tt[tt.FlagOriginal=21934]="FlagOriginal",tt[tt.FlagHearingImpaired=21931]="FlagHearingImpaired",tt[tt.FlagVisualImpaired=21932]="FlagVisualImpaired",tt[tt.FlagCommentary=21935]="FlagCommentary",tt[tt.FlagLacing=156]="FlagLacing",tt[tt.Name=21358]="Name",tt[tt.Language=2274716]="Language",tt[tt.LanguageBCP47=2274717]="LanguageBCP47",tt[tt.CodecID=134]="CodecID",tt[tt.CodecPrivate=25506]="CodecPrivate",tt[tt.CodecDelay=22186]="CodecDelay",tt[tt.SeekPreRoll=22203]="SeekPreRoll",tt[tt.DefaultDuration=2352003]="DefaultDuration",tt[tt.Video=224]="Video",tt[tt.PixelWidth=176]="PixelWidth",tt[tt.PixelHeight=186]="PixelHeight",tt[tt.DisplayWidth=21680]="DisplayWidth",tt[tt.DisplayHeight=21690]="DisplayHeight",tt[tt.DisplayUnit=21682]="DisplayUnit",tt[tt.AlphaMode=21440]="AlphaMode",tt[tt.Audio=225]="Audio",tt[tt.SamplingFrequency=181]="SamplingFrequency",tt[tt.Channels=159]="Channels",tt[tt.BitDepth=25188]="BitDepth",tt[tt.SimpleBlock=163]="SimpleBlock",tt[tt.BlockGroup=160]="BlockGroup",tt[tt.Block=161]="Block",tt[tt.BlockAdditions=30113]="BlockAdditions",tt[tt.BlockMore=166]="BlockMore",tt[tt.BlockAdditional=165]="BlockAdditional",tt[tt.BlockAddID=238]="BlockAddID",tt[tt.BlockDuration=155]="BlockDuration",tt[tt.ReferenceBlock=251]="ReferenceBlock",tt[tt.Cluster=524531317]="Cluster",tt[tt.Timestamp=231]="Timestamp",tt[tt.Cues=475249515]="Cues",tt[tt.CuePoint=187]="CuePoint",tt[tt.CueTime=179]="CueTime",tt[tt.CueTrackPositions=183]="CueTrackPositions",tt[tt.CueTrack=247]="CueTrack",tt[tt.CueClusterPosition=241]="CueClusterPosition",tt[tt.Colour=21936]="Colour",tt[tt.MatrixCoefficients=21937]="MatrixCoefficients",tt[tt.TransferCharacteristics=21946]="TransferCharacteristics",tt[tt.Primaries=21947]="Primaries",tt[tt.Range=21945]="Range",tt[tt.Projection=30320]="Projection",tt[tt.ProjectionType=30321]="ProjectionType",tt[tt.ProjectionPoseYaw=30323]="ProjectionPoseYaw",tt[tt.ProjectionPosePitch=30324]="ProjectionPosePitch",tt[tt.ProjectionPoseRoll=30325]="ProjectionPoseRoll",tt[tt.Attachments=423732329]="Attachments",tt[tt.AttachedFile=24999]="AttachedFile",tt[tt.FileDescription=18046]="FileDescription",tt[tt.FileName=18030]="FileName",tt[tt.FileMediaType=18016]="FileMediaType",tt[tt.FileData=18012]="FileData",tt[tt.FileUID=18094]="FileUID",tt[tt.Chapters=272869232]="Chapters",tt[tt.Tags=307544935]="Tags",tt[tt.Tag=29555]="Tag",tt[tt.Targets=25536]="Targets",tt[tt.TargetTypeValue=26826]="TargetTypeValue",tt[tt.TargetType=25546]="TargetType",tt[tt.TagTrackUID=25541]="TagTrackUID",tt[tt.TagEditionUID=25545]="TagEditionUID",tt[tt.TagChapterUID=25540]="TagChapterUID",tt[tt.TagAttachmentUID=25542]="TagAttachmentUID",tt[tt.SimpleTag=26568]="SimpleTag",tt[tt.TagName=17827]="TagName",tt[tt.TagLanguage=17530]="TagLanguage",tt[tt.TagString=17543]="TagString",tt[tt.TagBinary=17541]="TagBinary",tt[tt.ContentEncodings=28032]="ContentEncodings",tt[tt.ContentEncoding=25152]="ContentEncoding",tt[tt.ContentEncodingOrder=20529]="ContentEncodingOrder",tt[tt.ContentEncodingScope=20530]="ContentEncodingScope",tt[tt.ContentCompression=20532]="ContentCompression",tt[tt.ContentCompAlgo=16980]="ContentCompAlgo",tt[tt.ContentCompSettings=16981]="ContentCompSettings",tt[tt.ContentEncryption=20533]="ContentEncryption"}(ES||(ES={}));ES.EBML,ES.Segment,ES.SeekHead,ES.Info,ES.Cluster,ES.Tracks,ES.Cues,ES.Attachments,ES.Chapters,ES.Tags;const tN=new Uint32Array(256);for(let AN=0;AN<256;AN++){let tt=AN<<24;for(let rt=0;rt<8;rt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;tN[AN]=tt>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const rN=new Uint32Array(256);for(let AN=0;AN<256;AN++){let tt=AN<<24;for(let rt=0;rt<8;rt++)tt=2147483648&tt?tt<<1^79764919:tt<<1;rN[AN]=tt>>>0&4294967295}const BN=tt=>{let rt=4294967295;for(let Bt=0;Bt<tt.length;Bt++){const kt=tt[Bt];rt=(rt<<8^rN[rt>>>24^kt])>>>0}return rt},kN=new Uint8Array(16);{const tt=Gt(kN);kN[0]=0,tt.setUint16(1,45069,!1),tt.setUint16(3,1,!1),kN[5]=193,kN[6]=0,kN[7]=0,tt.setUint16(8,1,!1),tt.setUint16(10,61440,!1),tt.setUint32(12,BN(kN.subarray(0,12)),!1)}const SN=new Uint8Array(0);class NN{constructor(tt,rt,Bt,kt){let St=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Nt=arguments.length>5?arguments[5]:void 0,gt=arguments.length>6?arguments[6]:void 0;if(this.data=tt,this.type=rt,this.timestamp=Bt,this.duration=kt,this.sequenceNumber=St,tt===SN&&void 0===Nt)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Nt&&(Nt=tt.byteLength),!(tt instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==rt&&"delta"!==rt)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Bt))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(kt)||kt<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(St))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Nt)||Nt<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==gt&&("object"!==typeof gt||!gt))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==gt?.alpha&&!(gt.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==gt?.alphaByteLength&&(!Number.isInteger(gt.alphaByteLength)||gt.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Nt,this.sideData=gt??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===SN}get microsecondTimestamp(){return Math.trunc(nr*this.timestamp)}get microsecondDuration(){return Math.trunc(nr*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:tt,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(tt,rt){if(!(tt instanceof EncodedVideoChunk||tt instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Bt=new Uint8Array(tt.byteLength);return tt.copyTo(Bt),new NN(Bt,tt.type,tt.timestamp/1e6,(tt.duration??0)/1e6,void 0,void 0,rt)}clone(tt){if(void 0!==tt&&("object"!==typeof tt||null===tt))throw new TypeError("options, when provided, must be an object.");if(void 0!==tt?.data&&!(tt.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==tt?.type&&"key"!==tt.type&&"delta"!==tt.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==tt?.timestamp&&!Number.isFinite(tt.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==tt?.duration&&!Number.isFinite(tt.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==tt?.sequenceNumber&&!Number.isFinite(tt.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==tt?.sideData&&("object"!==typeof tt.sideData||null===tt.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new NN(tt?.data??this.data,tt?.type??this.type,tt?.timestamp??this.timestamp,tt?.duration??this.duration,tt?.sequenceNumber??this.sequenceNumber,this.byteLength,tt?.sideData??this.sideData)}}var gN;!function(tt){tt[tt.PCM=1]="PCM",tt[tt.IEEE_FLOAT=3]="IEEE_FLOAT",tt[tt.ALAW=6]="ALAW",tt[tt.MULAW=7]="MULAW",tt[tt.EXTENSIBLE=65534]="EXTENSIBLE"}(gN||(gN={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let LN=-1/0,YN=-1/0,DN=null;"undefined"!==typeof FinalizationRegistry&&(DN=new FinalizationRegistry((tt=>{const rt=performance.now();"video"===tt.type?(rt-LN>=1e3&&(Fr._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),LN=rt),"undefined"!==typeof VideoFrame&&tt.data instanceof VideoFrame&&tt.data.close()):(rt-YN>=1e3&&(Fr._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),YN=rt),"undefined"!==typeof AudioData&&tt.data instanceof AudioData&&tt.data.close())})));const dN=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(dN);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class xN{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(tt){}close(){if(this._closingPromise)return;const tt=this._connectedTrack;if(!tt)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===tt.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==tt.output.state&&"finalized"!==tt.output.state&&tt.output._muxer.onTrackClose(tt)})()}async _flushOrWaitForOngoingClose(tt){return this._closingPromise??=(async()=>{await this._flushAndClose(tt),this._closed=!0})()}}class nN extends xN{constructor(tt){if(super(),!KB.includes(tt))throw new TypeError(`Invalid video codec \'${tt}\'. Must be one of: ${KB.join(", ")}.`);this._codec=tt}}const UN=(tt,rt)=>{if(tt.metadata.hasOnlyKeyPackets&&"key"!==rt.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class MN extends nN{constructor(tt){super(tt)}add(tt,rt){if(!(tt instanceof NN))throw new TypeError("packet must be an EncodedPacket.");if(tt.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==rt&&(!rt||"object"!==typeof rt))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),UN(this._connectedTrack,tt),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,tt,rt)}}class iN extends xN{constructor(tt){if(super(),!QB.includes(tt))throw new TypeError(`Invalid audio codec \'${tt}\'. Must be one of: ${QB.join(", ")}.`);this._codec=tt}}class WN extends xN{constructor(tt){if(super(),!wB.includes(tt))throw new TypeError(`Invalid subtitle codec \'${tt}\'. Must be one of: ${wB.join(", ")}.`);this._codec=tt}}class fN{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((tt=>KB.includes(tt)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((tt=>QB.includes(tt)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((tt=>wB.includes(tt)))}_codecUnsupportedHint(tt){return""}_isFragmentedIsobmff(){return!1}}class KN extends fN{constructor(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(void 0!==tt.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(tt.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==tt.minimumFragmentDuration&&(!Wr(tt.minimumFragmentDuration)||tt.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==tt.onFtyp&&"function"!==typeof tt.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==tt.onMoov&&"function"!==typeof tt.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==tt.onMdat&&"function"!==typeof tt.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==tt.onMoof&&"function"!==typeof tt.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==tt.metadataFormat&&!["mdir","mdta","udta","auto"].includes(tt.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=tt}getSupportedTrackCounts(){const tt=2**32-1;return{video:{min:0,max:tt},audio:{min:0,max:tt},subtitle:{min:0,max:tt},total:{min:0,max:tt}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(tt){return new RS(tt,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class ZN extends KN{constructor(tt){super(tt)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...KB,...XB,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wB]}_codecUnsupportedHint(tt){return(new QN).getSupportedCodecs().includes(tt)?" Switching to MOV will grant support for this codec.":""}}class XN extends KN{constructor(tt){super(tt)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...KB,...XB,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wB]}}class QN extends KN{constructor(tt){super(tt)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...KB,...QB]}_codecUnsupportedHint(tt){return(new ZN).getSupportedCodecs().includes(tt)?" Switching to MP4 will grant support for this codec.":""}}const wN=["video","audio","subtitle"];class hN{constructor(tt,rt,Bt,kt,St){this.id=tt,this.output=rt,this.type=Bt,this.source=kt,this.metadata=St}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(tt){if(!(tt instanceof hN))throw new TypeError("other must be an OutputTrack.");if(this===tt)return!1;const rt=Kr(this.metadata.group),Bt=Kr(tt.metadata.group);for(const kt of rt){if(this.type!==tt.type&&Bt.some((tt=>kt===tt)))return!0;if(Bt.some((tt=>kt._pairedGroups.has(tt))))return!0}return!1}}class ON extends hN{constructor(tt,rt,Bt,kt){super(tt,rt,"video",Bt,kt)}}class jN extends hN{constructor(tt,rt,Bt,kt){super(tt,rt,"audio",Bt,kt)}}class PN extends hN{constructor(tt,rt,Bt,kt){super(tt,rt,"subtitle",Bt,kt)}}class cN{constructor(){this._pairedGroups=new Set}pairWith(tt){if(!(tt instanceof cN))throw new TypeError("other must be an OutputTrackGroup.");if(this===tt)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(tt),tt._pairedGroups.add(this)}}const bN=tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("metadata must be an object.");if(void 0!==tt.languageCode&&(rt=tt.languageCode,!xr.test(rt)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var rt;if(void 0!==tt.name&&"string"!==typeof tt.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==tt.disposition&&(tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("disposition must be an object.");if(void 0!==tt.default&&"boolean"!==typeof tt.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==tt.primary&&"boolean"!==typeof tt.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==tt.forced&&"boolean"!==typeof tt.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==tt.original&&"boolean"!==typeof tt.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==tt.commentary&&"boolean"!==typeof tt.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==tt.hearingImpaired&&"boolean"!==typeof tt.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==tt.visuallyImpaired&&"boolean"!==typeof tt.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(tt.disposition),void 0!==tt.maximumPacketCount&&(!Number.isInteger(tt.maximumPacketCount)||tt.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==tt.bitrate&&(!Number.isFinite(tt.bitrate)||tt.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==tt.averageBitrate&&(!Number.isFinite(tt.averageBitrate)||tt.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==tt.group&&!(tt.group instanceof cN)&&(!Array.isArray(tt.group)||tt.group.some((tt=>!(tt instanceof cN)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class mN extends Zr{get target(){const tt="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(tt);const rt=this._getRootTarget();if(Mr(rt))throw new TypeError(tt);return rt}constructor(tt){if(super(),this.state="pending",this.defaultTrackGroup=new cN,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Nr,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!tt||"object"!==typeof tt)throw new TypeError("options must be an object.");if(!(tt.format instanceof fN))throw new TypeError("options.format must be an OutputFormat.");if(!(tt.target instanceof uS||tt.target instanceof oS))throw new TypeError("options.target must be a Target or a PathedTarget.");if(tt.target instanceof uS&&this._rememberTarget(tt.target),void 0!==tt.initTarget&&!(tt.initTarget instanceof uS)&&"function"!==typeof tt.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==tt.onFinalize&&"function"!==typeof tt.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=tt.format,this._target=tt.target,this._onFinalize=tt.onFinalize??null,this._initTarget=tt.initTarget??null,this._initTarget instanceof uS&&this._rememberTarget(this._initTarget),this._muxer=tt.format._createMuxer(this)}_getTargetValidated(tt){ut(this._target instanceof oS);const rt=this._target.getTarget(tt),Bt=tt=>{if(!(tt instanceof uS))throw new TypeError("getTarget must return a Target.");return tt};return Mr(rt)?rt.then(Bt):Bt(rt)}async _getTarget(tt){ut(this._target instanceof oS);const rt=await this._getTargetValidated(tt);return this._emit("target",{target:rt,request:tt,isRoot:tt.isRoot}),"canceled"===this.state?await rt._close():this._rememberTarget(rt),rt}_rememberTarget(tt){this._unfinalizedTargets.add(tt),tt.on("finalized",(()=>this._unfinalizedTargets.delete(tt)),{once:!0})}async _getInitTarget(){if(ut(null!==this._initTarget),this._initTarget instanceof uS)return this._initTarget;const tt=await this._initTarget();return"canceled"===this.state?await tt._close():this._rememberTarget(tt),tt}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof uS)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const tt={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},rt=this._getTargetValidated(tt),Bt=rt=>("canceled"===this.state?rt._close():this._rememberTarget(rt),this._emit("target",{target:rt,request:tt,isRoot:!0}),this._rootTarget=rt,rt);return Mr(rt)?this._rootTargetPromise=rt.then(Bt):Bt(rt)}_getRootWriter(tt){return this._rootWriterPromise??=(async()=>{const rt=await this._getRootTarget(),Bt=new TS(rt,"boolean"===typeof tt?tt:tt(rt));return Bt.start(),Bt})()}addVideoTrack(tt){let rt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof nN))throw new TypeError("source must be a VideoSource.");if(bN(rt),void 0!==rt.rotation&&![0,90,180,270].includes(rt.rotation))throw new TypeError(`Invalid video rotation: ${rt.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==rt.flip&&"boolean"!==typeof rt.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==rt.transformationMatrix&&(!Array.isArray(rt.transformationMatrix)||9!==rt.transformationMatrix.length||!rt.transformationMatrix.every((tt=>Number.isFinite(tt)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==rt.frameRate&&(!Number.isFinite(rt.frameRate)||rt.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${rt.frameRate}. Must be a positive number.`);if(void 0!==rt.hasOnlyKeyPackets&&"boolean"!==typeof rt.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==rt.canBeTransparent&&"boolean"!==typeof rt.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==rt.decoderConfig&&CB({decoderConfig:rt.decoderConfig},tt._codec),void 0!==rt.primingPacket){if(!(rt.primingPacket instanceof NN))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===rt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Bt={...rt};return Bt.group??=this.defaultTrackGroup,this._addTrack(new ON(this.tracks.length+1,this,tt,Bt))}addAudioTrack(tt){let rt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof iN))throw new TypeError("source must be an AudioSource.");if(bN(rt),void 0!==rt.decoderConfig&&TB({decoderConfig:rt.decoderConfig},tt._codec),void 0!==rt.primingPacket){if(!(rt.primingPacket instanceof NN))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===rt.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Bt={...rt};return Bt.group??=this.defaultTrackGroup,this._addTrack(new jN(this.tracks.length+1,this,tt,Bt))}addSubtitleTrack(tt){let rt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(tt instanceof WN))throw new TypeError("source must be a SubtitleSource.");bN(rt);const Bt={...rt};return Bt.group??=this.defaultTrackGroup,this._addTrack(new PN(this.tracks.length+1,this,tt,Bt))}setMetadataTags(tt){if((tt=>{if(!tt||"object"!==typeof tt)throw new TypeError("tags must be an object.");if(void 0!==tt.title&&"string"!==typeof tt.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==tt.description&&"string"!==typeof tt.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==tt.artist&&"string"!==typeof tt.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==tt.album&&"string"!==typeof tt.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==tt.albumArtist&&"string"!==typeof tt.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==tt.trackNumber&&(!Number.isInteger(tt.trackNumber)||tt.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==tt.tracksTotal&&(!Number.isInteger(tt.tracksTotal)||tt.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==tt.discNumber&&(!Number.isInteger(tt.discNumber)||tt.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==tt.discsTotal&&(!Number.isInteger(tt.discsTotal)||tt.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==tt.genre&&"string"!==typeof tt.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==tt.date&&(!(tt.date instanceof Date)||Number.isNaN(tt.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==tt.beatsPerMinute&&(!Number.isInteger(tt.beatsPerMinute)||tt.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==tt.lyrics&&"string"!==typeof tt.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==tt.images){if(!Array.isArray(tt.images))throw new TypeError("tags.images, when provided, must be an array.");for(const rt of tt.images){if(!rt||"object"!==typeof rt)throw new TypeError("Each image in tags.images must be an object.");if(!(rt.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof rt.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(rt.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==tt.comment&&"string"!==typeof tt.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==tt.raw){if(!tt.raw||"object"!==typeof tt.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const rt of Object.values(tt.raw))if(null!==rt&&"string"!==typeof rt&&(!Array.isArray(rt)||!rt.every((tt=>"string"===typeof tt)))&&!(rt instanceof Uint8Array)&&!(rt instanceof Qr)&&!(rt instanceof wr)&&!Xr(rt))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(tt),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=tt}_addTrack(tt){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(tt.source._connectedTrack)throw new Error("Source is already used for a track.");const rt=this.format.getSupportedTrackCounts(),Bt=this.tracks.reduce(((rt,Bt)=>rt+(Bt.type===tt.type?1:0)),0),kt=rt[tt.type].max;if(Bt===kt)throw new Error(0===kt?`${this.format._name} does not support ${tt.type} tracks.`:`${this.format._name} does not support more than ${kt} ${tt.type} track`+(1===kt?"":"s")+".");const St=rt.total.max;if(this.tracks.length===St)throw new Error(`${this.format._name} does not support more than ${St} tracks`+(1===St?"":"s")+" in total.");if(tt.isVideoTrack()){const rt=this.format.getSupportedVideoCodecs();if(0===rt.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!rt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${rt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isAudioTrack()){const rt=this.format.getSupportedAudioCodecs();if(0===rt.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!rt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${rt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}else if(tt.isSubtitleTrack()){const rt=this.format.getSupportedSubtitleCodecs();if(0===rt.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(tt.source._codec));if(!rt.includes(tt.source._codec))throw new Error(`Codec \'${tt.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${rt.map((tt=>`\'${tt}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(tt.source._codec))}return this.tracks.push(tt),tt.source._connectedTrack=tt,tt}hasEnoughTracks(){const tt=this.format.getSupportedTrackCounts();for(const Bt of wN){if(this.tracks.reduce(((tt,rt)=>tt+(rt.type===Bt?1:0)),0)<tt[Bt].min)return!1}const rt=tt.total.min;return!(this.tracks.length<rt)}async start(){const tt=this.format.getSupportedTrackCounts();for(const Bt of wN){const rt=this.tracks.reduce(((tt,rt)=>tt+(rt.type===Bt?1:0)),0),kt=tt[Bt].min;if(rt<kt)throw new Error(kt===tt[Bt].max?`${this.format._name} requires exactly ${kt} ${Bt} track${1===kt?"":"s"}.`:`${this.format._name} requires at least ${kt} ${Bt} track${1===kt?"":"s"}.`)}const rt=tt.total.min;if(this.tracks.length<rt)throw new Error(rt===tt.total.max?`${this.format._name} requires exactly ${rt} track`+(1===rt?"":"s")+".":`${this.format._name} requires at least ${rt} track`+(1===rt?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Fr._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const tt=this._mutex.acquire();try{await this._muxer.start();const tt=this.tracks.map((tt=>tt.source._start()));await Promise.all(tt)}finally{(await tt)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!0)));await Promise.all(tt),await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close()))),this._unfinalizedTargets.clear()}finally{tt()}})():void("finalized"===this.state&&Fr._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Fr._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const tt=await this._mutex.acquire();try{const tt=this.tracks.map((tt=>tt.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(tt),await this._muxer.finalize(),this._rootWriterPromise){const tt=await this._rootWriterPromise;tt.finalized||(await tt.flush(),await tt.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(rt){throw this.state="canceled",rt}finally{await Promise.all([...this._unfinalizedTargets].map((tt=>tt._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),tt()}})()}}class yN{constructor(tt,rt,Bt,kt,St){this.frameDurationS=Bt,this.onFragment=St,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=rt,this.lastTimestampUs=rt;const Nt=tt=>{this.boxes.push(tt)};this.output=new mN({format:new ZN({fastStart:"fragmented",minimumFragmentDuration:kt,onFtyp:Nt,onMoov:Nt,onMoof:Nt,onMdat:tt=>{Nt(tt),this.fragmentDone()}}),target:new zS}),this.source=new MN(tt),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(tt,rt){const Bt=new Uint8Array(tt.byteLength);tt.copyTo(Bt),this.addData(Bt,tt.type,tt.timestamp,rt)}addData(tt,rt,Bt,kt){const St=new NN(tt,rt,(Bt-this.firstTimestampUs)/1e6,this.frameDurationS),Nt=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Bt),this.pending=this.pending.then((()=>(this.addingTimestampUs=Bt,this.source.add(St,Nt?{decoderConfig:kt}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var tt;const rt=FN(this.boxes);this.boxes=[],this.onFragment({bytes:rt,endUs:null!==(tt=this.addingTimestampUs)&&void 0!==tt?tt:this.lastTimestampUs+1e6*this.frameDurationS})}}function FN(tt){const rt=new Uint8Array(tt.reduce(((tt,rt)=>tt+rt.byteLength),0));let Bt=0;for(const kt of tt)rt.set(kt,Bt),Bt+=kt.byteLength;return rt}class pN{constructor(tt,rt,Bt,kt){this.plan=tt,this.emit=Bt,this.onSlotsLow=kt,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=rt}get partCount(){return this.nextIndex}addFragment(tt){let{bytes:rt,endUs:Bt}=tt;this.pendingBytes>0&&this.pendingBytes+rt.byteLength>this.plan.maxBytes&&this.emitPending();let kt=0;for(;rt.byteLength-kt>this.plan.maxBytes-this.pendingBytes;){const tt=this.plan.maxBytes-this.pendingBytes;this.hold(rt.subarray(kt,kt+tt)),kt+=tt,this.emitPending()}this.hold(rt.subarray(kt)),this.completeUntilUs=Bt,Bt-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(tt){this.pending.push(tt),this.pendingBytes+=tt.byteLength}emitPending(){var tt;const rt=FN(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(tt=this.completeUntilUs)&&void 0!==tt?tt:this.partStartUs,this.emit({index:this.nextIndex++,bytes:rt,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class aN{constructor(tt,rt,Bt,kt){let St=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,gt=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=tt,this.partPlan=rt,this.post=Bt,this.onSegmentEncoded=kt,this.journal=St,this.onMuxFailed=gt,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Nt,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(tt){this.clock.noteArrival(tt)}recordingMs(tt){return this.clock.recordingMs(tt)}requestCut(){this.cutRequested=!0}needsKeyFrame(tt){const rt=null===this.segment?0:(tt-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||rt>=this.segmentDurationMs))&&(this.pendingCutUs=tt);const Bt=this.keyFrameMissed||this.pendingCutUs===tt;return this.cutRequested=!1,this.keyFrameMissed=!1,Bt}onChunk(tt,rt,Bt){if(null!==rt&&void 0!==rt&&rt.decoderConfig&&(this.decoderConfig=rt.decoderConfig),null!==this.pendingCutUs&&tt.timestamp>=this.pendingCutUs){if("key"!==tt.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(tt.timestamp,Bt),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const kt=this.segment;if(null===kt.journalHeader)return kt.mp4.add(tt,this.decoderConfig),tt.byteLength;const St=new Uint8Array(tt.byteLength);return tt.copyTo(St),kt.mp4.addData(St,tt.type,tt.timestamp,this.decoderConfig),kt.chunkTimestampsUs.push(tt.timestamp),kt.unjournaled.push({recordingId:kt.journalHeader.recordingId,segmentId:kt.journalId,index:kt.chunkCount++,timestampUs:tt.timestamp,key:"key"===tt.type,data:St}),performance.now()-kt.lastJournalMs>=250&&this.journalChunks(kt),tt.byteLength}openSegment(tt,rt){const Bt=this.nextJournalId++,kt=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Bt,containerCodec:rt.containerCodec,codec:rt.codec,width:rt.width,height:rt.height,fps:rt.fps,decoderConfig:this.decoderConfig,firstTimestampUs:tt,epochOffsetMs:this.clock.epochOffsetMs}:null,St=[],Nt=new pN(this.partPlan,tt,(Nt=>{this.postPart(Bt,rt,tt,Nt,null===kt?null:St)}),(()=>{var tt;(null===(tt=this.segment)||void 0===tt?void 0:tt.journalId)===Bt&&this.requestCut()})),gt=this.partPlan.keyframeIntervalMs/1e3*.9,Lt=new yN(rt.containerCodec,tt,1/rt.fps,gt,(tt=>{Nt.addFragment(tt)}));return this.post({type:"videoSegmentOpened",journalId:Bt}),{mp4:Lt,parts:Nt,format:rt,journalId:Bt,journalHeader:kt,unjournaled:[],chunkTimestampsUs:St,chunkCount:0,lastJournalMs:performance.now()}}postPart(tt,rt,Bt,kt,St){const{width:Nt,height:gt,codec:Lt,fps:Yt}=rt,{startMs:Dt}=function(tt,rt,Bt,kt){const St=tt/1e3+Bt;return{startMs:St,endMs:St+rt/1e3+1e3/kt}}(Bt,0,this.clock.epochOffsetMs,Yt),{completeUntilUs:dt}=kt,xt=null===dt?Dt:this.recordingMs(dt),nt=kt.bytes.buffer,Ut=null===St||null===dt?null:function(tt,rt){let Bt=0,kt=tt.length;for(;Bt<kt;){const St=Bt+kt>>1;tt[St]<rt?Bt=St+1:kt=St}return Bt}(St,dt);this.post({type:"videoPart",journalId:tt,index:kt.index,bytes:nt,meta:{startMs:Dt,endMs:xt,width:Nt,height:gt,codec:Lt},completeUntilUs:dt,completeUntilIndex:Ut},[nt])}journalChunks(tt){const rt=tt.journalHeader;null!==this.journal&&null!==rt&&0!==tt.unjournaled.length&&(rt.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...rt},tt.unjournaled),tt.unjournaled=[],tt.lastJournalMs=performance.now())}closeSegment(tt){const rt=this.segment;this.segment=null,this.pendingCutUs=null,null!==rt&&(tt&&this.onSegmentEncoded(),this.journalChunks(rt),this.finishing=this.finishing.then((async()=>{let tt=null;try{await rt.mp4.finish()}catch(Bt){tt=Bt}rt.parts.finish(),this.post({type:"videoSegmentClosed",journalId:rt.journalId,parts:rt.parts.partCount}),null!==tt&&(console.error("Failed to finish a session replay video segment.",tt),this.onMuxFailed(tt instanceof Error?tt.message:String(tt)))})).catch((tt=>{console.error("Failed to close a session replay video segment.",tt)})))}whenFinished(){return this.finishing}}function sN(tt,rt){return null!==tt&&rt>=tt}class CN{constructor(tt,rt,Bt,kt,St){let Nt=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=tt,this.cssSize=Bt,this.post=kt,this.encoderPreference=St,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Tt,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Pt(function(tt){const rt=Ot.map((rt=>jt(tt,rt)));let Bt=rt.length-1;for(;Bt>0&&rt[Bt].maxFps===rt[Bt-1].maxFps&&rt[Bt].maxMacroblocks===rt[Bt-1].maxMacroblocks;)Bt--;return Bt}(tt)),this.limiter=new Ft(tt.maxFps),this.captureFps=tt.maxFps,this.segmenter=new aN(tt.segmentDurationMs,rt,kt,(()=>{this.encoderFailures=0}),Nt,(tt=>{this.stopVideo(`Muxer failed: ${tt}`)})),this.still=new Ut(kt),this.stats=this.emptyStats()}handleFrame(tt,rt,Bt){const kt=performance.now();try{this.stats.deliveredFrames++;const St=tt.timestamp/1e3;if(this.segmenter.noteFrameArrival(St),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(St))return void this.stats.droppedForFpsCap++;if(this.still.offer(tt,this.segmenter.recordingMs(tt.timestamp)),null===Bt)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(rt),this.noteCaptureFps(Bt,kt),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(sN(this.rebuildDueMs,kt)||sN(this.fpsRebuildDueMs,kt)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=sN(this.rebuildDueMs,kt)?null:this.rebuildDueMs,this.fpsRebuildDueMs=sN(this.fpsRebuildDueMs,kt)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,tt)}finally{tt.close();const rt=performance.now()-kt;this.stats.workerBusyMs+=rt,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,rt),this.maybePostStats(kt)}}resize(tt){0!==tt.width&&0!==tt.height&&(this.cssSize=tt,this.scheduleRebuildIfSizeChanged())}updateHealth(tt,rt){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Bt=this.quality.getLevelIndex(),kt=this.levelLimits().maxMacroblocks,St=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:tt,pingMs:rt});if(this.backpressureDropsSinceHealth=0,St){const{maxFps:tt,maxMacroblocks:rt}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:tt,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(tt),this.quality.getLevelIndex()<Bt?this.rebuildDueMs=performance.now()+2e3:(null===this.active||rt!==kt||tt<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(tt){return this.hidden=tt,tt?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(tt){this.suspended=!0;const rt=this.operations.then(tt).catch((tt=>{console.error("Session replay encoder operation failed.",tt)})).finally((()=>{this.operations===rt&&(this.suspended=!1)}));return this.operations=rt,rt}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var tt;null===(tt=this.active)||void 0===tt||tt.encoder.close(),this.active=null}async drainAndCloseSegment(){const tt=this.active;null===tt||await async function(tt,rt){let Bt;const kt=new Promise((tt=>{Bt=setTimeout((()=>{tt(!1)}),rt)}));try{return await Promise.race([tt.then((()=>!0)),kt])}finally{clearTimeout(Bt)}}(tt.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(tt,"flush timed out")}encode(tt,rt){const Bt=this.segmenter.needsKeyFrame(rt.timestamp)||rt.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Bt&&(this.lastKeyframeUs=rt.timestamp);const kt=this.scaleToEncoder(tt,rt);try{tt.encoder.encode(kt,{keyFrame:Bt})}catch(St){return void(St instanceof DOMException&&("InvalidStateError"===St.name||"EncodingError"===St.name)?this.failEncoder(tt,St.message):++this.refusedFrames>=30?this.failEncoder(tt,`refused 30 frames in a row: ${String(St)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",St))}finally{kt!==rt&&kt.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(tt,rt){let Bt=rt;if(!this.scalerFailed)try{Bt=this.scaler.scale(rt,tt.size)}catch(kt){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",kt)}return Bt.displayWidth===tt.size.width&&Bt.displayHeight===tt.size.height||(tt.sentMismatchedFrame=!0),Bt}onEncoderOutput(tt,rt,Bt){const kt=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(tt,rt,{containerCodec:Bt.candidate.containerCodec,codec:Bt.candidate.config.codec,width:Bt.size.width,height:Bt.size.height,fps:Bt.fps}),this.stats.workerBusyMs+=performance.now()-kt}noteBackingSize(tt){null!==this.backingSize&&ct(this.backingSize,tt)||(this.backingSize=tt,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(tt,rt){this.captureFps=tt,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=rt+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(tt){return!ct(tt.size,this.targetSize())||tt.maxMacroblocks!==this.levelLimits().maxMacroblocks||tt.fps!==this.encodeFps()}targetSize(){var tt;return function(tt,rt,Bt){const kt=rt.width*rt.height<tt.width*tt.height?rt:tt;let St=bt(Math.max(kt.width,64)),Nt=bt(Math.max(kt.height,64));if(mt({width:St,height:Nt})>Bt){const tt=St,rt=Nt;for(St=bt(St*Math.sqrt(16*Bt*16/(St*Nt))),Nt=bt(St*rt/tt);mt({width:St,height:Nt})>Bt;)St-=2,Nt=bt(St*rt/tt)}return{width:St,height:Nt}}(this.cssSize,null!==(tt=this.backingSize)&&void 0!==tt?tt:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||ct(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const tt=performance.now(),rt=this.encodeFps(),Bt=this.targetSize(),{maxMacroblocks:kt}=this.levelLimits(),St=kt/this.config.maxMacroblocks,Nt=function(tt){const rt={width:tt.width,height:tt.height,bitrate:tt.bitrate,framerate:tt.maxFps},Bt=[],kt=[tt.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],St=tt.preferQualityLatency?Vt:Ct;for(const Nt of kt)for(const tt of pt)for(const kt of st)for(const gt of St)Bt.push({config:{...rt,codec:tt,hardwareAcceleration:Nt,bitrateMode:kt,latencyMode:gt,avc:{format:"avc"}},containerCodec:"avc"});return Bt.push({config:{...rt,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Bt}({...Bt,bitrate:Math.round(yt(this.config,Bt,St)*rt/this.config.maxFps),maxFps:rt,...this.encoderPreference});let gt=null,Lt=0;for(let xt=this.firstViableCandidate;xt<Nt.length&&null===gt;xt++){const tt=await VideoEncoder.isConfigSupported(Nt[xt].config).catch((tt=>(console.warn("VideoEncoder.isConfigSupported threw.",Nt[xt].config,tt),null)));null!==tt&&void 0!==tt&&tt.supported&&(gt=Nt[xt],Lt=xt,this.firstViableCandidate=xt)}if(null===gt)return void this.markUnavailable(`No supported encoder config at ${Bt.width}x${Bt.height}`);const Yt=new VideoEncoder({output:(tt,rt)=>{this.onEncoderOutput(tt,rt,Dt)},error:tt=>{this.failEncoder(Dt,tt.message)}}),Dt={encoder:Yt,candidates:Nt,candidateIndex:Lt,candidate:gt,size:Bt,fps:rt,maxMacroblocks:kt,sentMismatchedFrame:!1};this.active=Dt,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=sN(this.rebuildDueMs,tt)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Yt.configure(gt.config)}catch(dt){return void this.failEncoder(Dt,dt instanceof Error?dt.message:String(dt))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return jt(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(tt,rt){console.error("Session replay encoder failed.",tt.candidate.config,rt),this.active===tt&&(this.active=null,"closed"!==tt.encoder.state&&tt.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(tt,rt,Bt){var kt;let St=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Nt=null===(kt=tt[rt])||void 0===kt?void 0:kt.config.hardwareAcceleration;if(!("prefer-hardware"===Nt&&Bt||"no-preference"!==Nt&&St))return rt+1;for(let gt=rt+1;gt<tt.length;gt++)if(tt[gt].config.hardwareAcceleration!==Nt)return gt;return tt.length}(tt.candidates,tt.candidateIndex,tt.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${rt}`))}stopVideo(tt){if(this.unavailable)return;const rt=this.active;this.active=null,null!==rt&&"closed"!==rt.encoder.state&&rt.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(tt)}markUnavailable(tt){console.warn(`Session replay video stopped: ${tt}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:tt})}))}maybePostStats(tt){var rt,Bt,kt,St;const Nt=tt-this.statsWindowStartMs;if(Nt<5e3)return;const gt=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Nt,qualityLevel:this.quality.getLevelIndex(),codec:null!==(rt=null===gt||void 0===gt?void 0:gt.candidate.config.codec)&&void 0!==rt?rt:null,hardwareAcceleration:null!==(Bt=null===gt||void 0===gt?void 0:gt.candidate.config.hardwareAcceleration)&&void 0!==Bt?Bt:null,encodeWidth:null!==(kt=null===gt||void 0===gt?void 0:gt.size.width)&&void 0!==kt?kt:0,encodeHeight:null!==(St=null===gt||void 0===gt?void 0:gt.size.height)&&void 0!==St?St:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=tt}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let VN=null,TN=null,uN=0;function JN(tt){let rt=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(tt,{transfer:rt})}self.onmessage=tt=>{const rt=tt.data;if("stillsInit"!==rt.type)if(null===TN)switch(rt.type){case"init":VN=new CN(rt.videoConfig,rt.partPlan,rt.cssSize,JN,rt.encoderPreference,rt.journalRecordingId&&wt.supported?{recordingId:rt.journalRecordingId,journal:new wt}:null);break;case"frame":if(null===VN){console.warn("Session replay video worker got a frame before its pipeline started"),rt.image.close();break}!function(tt,rt,Bt,kt,St){if(rt instanceof VideoFrame)return void tt.handleFrame(rt,kt,St);let Nt;try{Nt=new VideoFrame(rt,{timestamp:Bt})}catch(gt){return 0===uN++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",gt),void(30===uN&&tt.stopVideo(`Bitmap frames keep failing: ${gt instanceof Error?gt.message:String(gt)}`))}finally{rt.close()}uN=0,tt.handleFrame(Nt,kt,St)}(VN,rt.image,rt.timestampUs,rt.IS,rt.captureFps);break;case"resize":VN.resize(rt.cssSize);break;case"health":VN.updateHealth(rt.gameFps,rt.pingMs);break;case"hidden":VN.setHidden(rt.hidden);break;case"flush":VN.flushSegment();break;case"cut":VN.cutAtNextFrame();break;case"gameJoined":VN.gameJoined()}else!function(tt,rt){switch(rt.type){case"frame":rt.image instanceof ImageBitmap?tt.handleFrame(rt.image,rt.timestampUs,rt.captureFps):rt.image.close();break;case"hidden":tt.setHidden(rt.hidden);break;case"flush":case"cut":case"gameJoined":tt.flush()}}(TN,rt);else TN=new it(rt.plan,JN)}})();', "Worker", void 0, Bt.p + "sessionReplayVideo.worker.ec516bdc.worker.js")
    }

    function xr(tt) {
      return Math.max(2, 2 * Math.floor(tt / 2))
    }

    function nr(tt) {
      return Math.ceil(tt.width / 16) * Math.ceil(tt.height / 16)
    }
    class Ur {
      constructor(tt) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / tt
      }
      setMaxFps(tt) {
        const rt = 1e3 / tt;
        this.nextDueMs += rt - this.intervalMs, this.intervalMs = rt
      }
      shouldKeep(tt) {
        return !(tt < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = tt - this.nextDueMs > this.intervalMs ? tt + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Mr {
      constructor(tt, rt, Bt) {
        this.budgetMsPerSecond = tt, this.minFps = rt, this.smoothedCostMs = Bt
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(tt) {
        const rt = this.paused ? .5 : .05;
        this.smoothedCostMs += (tt - this.smoothedCostMs) * rt
      }
      maxFps(tt) {
        return this.paused ? .1 : Math.min(tt, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class ir {
      static isSupported() {
        const tt = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== tt && "requestFrame" in tt.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(tt, rt, Bt) {
        this.onFrame = rt, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = tt.captureStream(0);
        const kt = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in kt ? kt : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Bt), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const tt of this.stream.getTracks()) tt.stop();
        this.video.srcObject = null
      }
    }
    class Wr {
      constructor(tt, rt, Bt, kt, St) {
        this.worker = tt, this.grab = kt, this.events = St, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Bt.msPerSecond, this.frameCostFloorMs = Bt.frameCostFloorMs, this.budget = new Mr(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = rt, this.captureFps = this.budgetedFps(), this.frameLimiter = new Ur(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(tt) {
        if (this.stop(), this.render = tt, "stream" === this.grab.path) {
          const rt = new ir(tt.canvas, (tt => {
            this.onStreamFrame(tt)
          }), (tt => {
            this.stream === rt && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${tt instanceof Error?tt.message:String(tt)}`))
          }));
          this.stream = rt
        }
      }
      stop() {
        var tt;
        this.render = null, this.pendingGrab = null, null === (tt = this.stream) || void 0 === tt || tt.close(), this.stream = null
      }
      setMaxFps(tt) {
        this.wantedFps = tt, this.applyFps()
      }
      onAfterRender() {
        const tt = performance.timeOrigin + performance.now(),
          rt = this.render;
        if (null === rt) return;
        const Bt = performance.now();
        if (null !== this.pendingGrab) {
          if (Bt - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(tt)) return;
        const kt = {
          startMs: Bt,
          timestampUs: Math.round(1e3 * tt),
          IS: {
            width: rt.canvas.width,
            height: rt.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, kt) : "bitmap" === this.grab.path ? this.grabBitmap(rt.canvas, kt) : this.grabVideoFrame(rt.canvas, kt)
      }
      requestStreamFrame(tt, rt) {
        this.pendingGrab = rt;
        try {
          tt.request()
        } catch (Bt) {
          return this.pendingGrab = null, void this.grabFailed(Bt)
        }
        rt.syncMs = performance.now() - rt.startMs
      }
      grabVideoFrame(tt, rt) {
        let Bt;
        try {
          Bt = new VideoFrame(tt, {
            timestamp: rt.timestampUs
          })
        } catch (kt) {
          return void this.grabFailed(kt)
        }
        this.deliver(Bt, rt), this.recordCost(Math.max(2 * (performance.now() - rt.startMs), this.frameCostFloorMs))
      }
      grabBitmap(tt, rt) {
        const Bt = this.grab.cssSize(),
          kt = function(tt, rt, Bt) {
            const kt = rt.width * rt.height < tt.width * tt.height ? rt : tt;
            let St = xr(Math.max(kt.width, 64)),
              Nt = xr(Math.max(kt.height, 64));
            if (nr({
                width: St,
                height: Nt
              }) > Bt) {
              const tt = St,
                rt = Nt;
              for (St = xr(St * Math.sqrt(16 * Bt * 16 / (St * Nt))), Nt = xr(St * rt / tt); nr({
                  width: St,
                  height: Nt
                }) > Bt;) St -= 2, Nt = xr(St * rt / tt)
            }
            return {
              width: St,
              height: Nt
            }
          }(0 === Bt.width ? rt.IS : Bt, rt.IS, this.grab.maxMacroblocks);
        this.pendingGrab = rt, createImageBitmap(tt, {
          resizeWidth: kt.width,
          resizeHeight: kt.height,
          resizeQuality: "low"
        }).then((tt => {
          this.pendingGrab === rt ? (this.pendingGrab = null, this.deliverMeasured(tt, rt)) : tt.close()
        }), (tt => {
          this.pendingGrab === rt && (this.pendingGrab = null, this.grabFailed(tt))
        })), rt.syncMs = performance.now() - rt.startMs
      }
      onStreamFrame(tt) {
        const rt = this.pendingGrab;
        if (null === rt) return;
        this.pendingGrab = null;
        const Bt = performance.now();
        let kt;
        try {
          kt = new VideoFrame(tt, {
            timestamp: rt.timestampUs
          })
        } catch (St) {
          return void this.grabFailed(St)
        }
        rt.syncMs += performance.now() - Bt, this.deliverMeasured(kt, rt)
      }
      deliverMeasured(tt, rt) {
        const Bt = performance.now();
        this.deliver(tt, rt), this.recordCost(Math.max(rt.syncMs + performance.now() - Bt, this.frameCostFloorMs))
      }
      deliver(tt, rt) {
        const Bt = {
          type: "frame",
          image: tt,
          timestampUs: rt.timestampUs,
          IS: rt.IS,
          captureFps: rt.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Bt, [tt])
        } catch (kt) {
          return tt.close(), void this.grabFailed(kt)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(tt) {
        this.budget.record(tt), this.applyFps()
      }
      grabFailed(tt) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", tt);
        !(tt instanceof DOMException && "InvalidStateError" === tt.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${tt instanceof Error?tt.message:String(tt)}`))
      }
      applyFps() {
        const tt = this.budgetedFps();
        if (tt === this.captureFps) return;
        this.captureFps = tt, this.frameLimiter.setMaxFps(tt);
        const rt = this.budgetMsPerSecond > 0 && this.budget.paused;
        rt !== this.paused && (this.paused = rt, this.events.pausedChanged(rt, this.budget.averageCostMs), rt && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var fr = Bt(1590);
    class Kr {
      constructor(tt) {
        this.events = tt, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var tt;
        const rt = (0, fr.rb)().gameRender();
        if (null === rt || rt.canvas === this.canvas) return rt;
        const Bt = null !== this.canvas;
        return this.canvas = rt.canvas, this.observe(rt.canvas, null !== (tt = rt.contextEvents) && void 0 !== tt ? tt : rt.canvas), Bt ? this.events.onCanvasSwapped(rt) : this.events.onFirstCanvas(rt), rt
      }
      stop() {
        var tt, rt;
        null === (tt = this.resizeObserver) || void 0 === tt || tt.disconnect(), null === (rt = this.listeners) || void 0 === rt || rt.abort()
      }
      observe(tt, rt) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Bt
        } = this.listeners;
        rt.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Bt
        }), rt.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Bt
        });
        const kt = tt.getBoundingClientRect();
        this.size = {
          width: Math.round(kt.width),
          height: Math.round(kt.height)
        }, this.resizeObserver = new ResizeObserver((tt => {
          const rt = tt[tt.length - 1].contentRect,
            Bt = {
              width: Math.round(rt.width),
              height: Math.round(rt.height)
            };
          0 !== Bt.width && 0 !== Bt.height && (this.size = Bt, this.events.onResized(Bt))
        })), this.resizeObserver.observe(tt)
      }
    }
    const Zr = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Xr = 12e4;
    class Qr extends Error {
      constructor(tt, rt) {
        super(rt), this.reason = tt
      }
    }
    class wr {
      constructor(tt, rt, Bt, kt, St) {
        this.access = tt, this.uploadToken = rt, this.transport = Bt, this.callbacks = kt, this.options = St, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(tt) {
        return this.segments.has(tt)
      }
      open(tt, rt) {
        this.segments.set(tt, {
          journalId: tt,
          sequence: rt,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(tt, rt) {
        const Bt = this.segments.get(tt);
        if (void 0 !== Bt) {
          Bt.parts.push(rt), Bt.bytes += rt.bytes.byteLength, !Bt.cut && null === Bt.totalParts && Bt.bytes > this.options.maxHeldBytes / 2 && (Bt.cut = !0, this.callbacks.cut());
          for (const tt of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(tt, "byteCap"), this.downUntilMs = this.options.nowMs() + Xr
          }
          this.pump()
        }
      }
      close(tt, rt) {
        const Bt = this.segments.get(tt);
        void 0 !== Bt && (Bt.totalParts = rt, this.pump())
      }
      forget(tt) {
        this.segments.delete(tt)
      }
      releaseAll() {
        for (const tt of this.segments.values()) tt.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: tt.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let tt = 0;
        for (const rt of this.segments.values()) tt += rt.bytes;
        return tt
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let rt = this.nextWork(); null !== rt; rt = this.nextWork()) try {
            await this.advance(rt)
          } catch (tt) {
            const Bt = tt instanceof Qr ? tt.reason : "unreachable",
              kt = "unreachable" === Bt || "refused" === Bt;
            console.warn(`Session replay part joiner failed on video segment ${rt.sequence}; uploading ${kt?"every held segment":"it"} straight to storage.`, tt), "unreachable" === Bt && (this.downUntilMs = this.options.nowMs() + Xr);
            for (const St of kt ? [...this.segments.values()] : [rt]) this.handBack(St, Bt)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const tt of this.segments.values())
          if (tt.sentParts < tt.parts.length || tt.totalParts === tt.parts.length) return tt;
        return null
      }
      async advance(tt) {
        if (tt.sentParts < tt.parts.length) return this.expectHeld(await this.sendPart(tt, tt.parts[tt.sentParts])), void tt.sentParts++;
        for (let rt = 0; this.owns(tt.journalId); rt++) {
          const Bt = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: tt.sequence,
            parts: tt.parts.length
          })));
          if (!this.owns(tt.journalId)) return;
          if ("stored" === Bt.outcome && Bt.stored.parts === tt.parts.length) return this.segments.delete(tt.journalId), void this.callbacks.stored(tt.journalId, tt.sequence, Bt.stored);
          if ("missing" !== Bt.outcome || rt >= 2) throw this.failure(Bt);
          for (const rt of Bt.parts) {
            if (!this.owns(tt.journalId)) return;
            const Bt = tt.parts[rt];
            if (void 0 === Bt) throw new Qr("missing", `the joiner asked for part ${rt} of ${tt.parts.length}`);
            this.expectHeld(await this.sendPart(tt, Bt))
          }
        }
      }
      sendPart(tt, rt) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: tt.sequence,
          index: rt.index,
          meta: {
            ...rt.meta,
            startMs: Math.round(rt.meta.startMs),
            endMs: Math.round(rt.meta.endMs)
          },
          completeUntilUs: rt.completeUntilUs
        }, rt.bytes)))
      }
      expectHeld(tt) {
        if ("buffered" !== tt.outcome) throw this.failure(tt)
      }
      failure(tt) {
        if ("refused" === tt.outcome) return this.refused = !0, new Qr("refused", `refused: ${tt.reason}`);
        const rt = "stored" === tt.outcome ? "shortStored" : "missing" === tt.outcome ? "missing" : "closed";
        return new Qr(rt, `answered ${tt.outcome}`)
      }
      async request(tt) {
        for (let Bt = 1;; Bt++) {
          try {
            return await tt()
          } catch (rt) {
            if (Bt >= 3) throw rt
          }
          await this.options.wait(1e3 * 2 ** (Bt - 1))
        }
      }
      handBack(tt, rt) {
        this.segments.delete(tt.journalId) && (this.stats.handBacks[rt]++, this.callbacks.handBack(tt.journalId, tt.sequence, tt.parts, tt.totalParts))
      }
    }
    const hr = Ft.d;
    class Or {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = tt, this.uploadToken = rt, this.nextTelemetrySequence = Bt, this.queuedDomAfter = kt, this.nowMs = St, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(tt, rt, Bt, kt, St) {
        const Nt = this.segment(tt, rt, Bt, kt);
        if (void 0 === St) return void this.request(Nt, 0);
        const gt = St.then((() => {
          this.stopped || this.segments.get(Pr(tt, rt)) !== Nt || Nt.requested || this.request(Nt, 0), this.videoDue === gt && (this.videoDue = null)
        }));
        this.videoDue = gt
      }
      async takeDom(tt) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, tt);
        const rt = this.dom;
        if ((null === rt || void 0 === rt ? void 0 : rt.sequence) !== tt) return;
        this.dom = null;
        const Bt = await rt.upload;
        return void 0 !== Bt && jr(Bt, this.nowMs()) ? Bt.upload : void 0
      }
      async get(tt, rt, Bt, kt, St) {
        const Nt = this.segment(tt, rt, Bt, St),
          gt = Nt.requests.find((tt => kt >= tt.first && kt < tt.end));
        if (void 0 === this.valid(Nt, kt) && void 0 !== gt) {
          const tt = await gt.answer.catch((() => null));
          if (null !== tt && "rejected" in tt) return tt
        }
        let Lt = this.valid(Nt, kt);
        if (void 0 === Lt) {
          const tt = await this.request(Nt, kt).answer;
          if ("rejected" in tt) return tt;
          Lt = tt[0]
        }
        return Lt
      }
      takeTelemetry(tt) {
        const rt = this.telemetry;
        if ((null === rt || void 0 === rt ? void 0 : rt.sequence) === tt) return this.telemetry = null, jr(rt.held, this.nowMs()) ? rt.held.target : void 0
      }
      peek(tt, rt, Bt) {
        const kt = this.segments.get(Pr(tt, rt));
        return void 0 === kt ? void 0 : this.valid(kt, Bt)
      }
      expire(tt, rt, Bt) {
        const kt = this.segments.get(Pr(tt, rt)),
          St = null === kt || void 0 === kt ? void 0 : kt.held.get(Bt);
        if (void 0 !== kt && void 0 !== St)
          for (const [Nt, gt] of kt.held) gt.expiresAtMs <= St.expiresAtMs && kt.held.delete(Nt)
      }
      stop() {
        this.stopped = !0
      }
      forget(tt, rt) {
        this.segments.delete(Pr(tt, rt))
      }
      segment(tt, rt, Bt, kt) {
        const St = Pr(tt, rt);
        let Nt = this.segments.get(St);
        return void 0 === Nt && (Nt = {
          kind: tt,
          sequence: rt,
          contentType: Bt,
          slots: kt,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(St, Nt)), Nt
      }
      valid(tt, rt) {
        const Bt = tt.held.get(rt);
        return void 0 !== Bt && jr(Bt, this.nowMs()) ? Bt.target : void 0
      }
      telemetryToAskFor() {
        const tt = this.nextTelemetrySequence(),
          rt = this.telemetry;
        return this.telemetryAsked === tt || null !== rt && rt.sequence === tt && jr(rt.held, this.nowMs()) ? null : tt
      }
      domToAskFor() {
        var tt;
        const rt = this.queuedDomAfter(this.domTaken);
        return null === rt || rt.sequence === (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) ? null : rt
      }
      request(tt, rt) {
        const Bt = rt < tt.slots.count ? tt.slots.count : rt + 1,
          kt = this.nowMs();
        tt.requested = !0;
        const St = "video" === tt.kind ? this.telemetryToAskFor() : null;
        null !== St && (this.telemetryAsked = St);
        const Nt = "video" === tt.kind ? this.domToAskFor() : null,
          gt = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: tt.kind,
            sequence: tt.sequence,
            contentType: tt.contentType,
            parts: {
              first: rt,
              count: Bt - rt,
              maxBytes: tt.slots.maxBytes
            },
            ...null === St ? {} : {
              nextTelemetry: {
                sequence: St,
                maxBytes: hr
              }
            },
            ...null === Nt ? {} : {
              dom: Nt
            }
          });
        if (null !== Nt) {
          const tt = gt.then((tt => {
            if ("rejected" in tt || void 0 === tt.domUpload) return;
            const {
              expiresInSecs: rt,
              ...Bt
            } = tt.domUpload;
            return {
              upload: Bt,
              expiresAtMs: kt + 1e3 * rt
            }
          }), (() => {
            var tt;
            (null === (tt = this.dom) || void 0 === tt ? void 0 : tt.sequence) === Nt.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Nt.sequence,
            upload: tt
          }
        }
        const Lt = gt.then((Bt => {
            var Nt, gt;
            if ("rejected" in Bt) return Bt;
            const Lt = kt + 1e3 * Bt.expiresInSecs;
            Bt.targets.forEach(((Bt, kt) => {
              tt.held.set(rt + kt, {
                target: Bt,
                expiresAtMs: Lt
              })
            }));
            return null !== St && St >= this.nextTelemetrySequence() && (null !== (Nt = null === (gt = this.telemetry) || void 0 === gt ? void 0 : gt.sequence) && void 0 !== Nt ? Nt : -1) <= St && void 0 !== Bt.telemetryTarget && (this.telemetry = {
              sequence: St,
              held: {
                target: Bt.telemetryTarget,
                expiresAtMs: Lt
              }
            }), Bt.targets
          })),
          Yt = {
            first: rt,
            end: Bt,
            answer: Lt
          };
        tt.requests.push(Yt);
        const Dt = () => {
          tt.requests.splice(tt.requests.indexOf(Yt), 1), null !== St && this.telemetryAsked === St && (this.telemetryAsked = null)
        };
        return Lt.then(Dt, Dt), Yt
      }
    }

    function jr(tt, rt) {
      return tt.expiresAtMs - 6e4 > rt
    }

    function Pr(tt, rt) {
      return `${tt}:${rt}`
    }
    const cr = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function br(tt) {
      return new Promise((rt => {
        const Bt = () => {
            clearTimeout(kt), window.removeEventListener("online", Bt), rt()
          },
          kt = setTimeout(Bt, tt);
        window.addEventListener("online", Bt)
      }))
    }
    const mr = ["video", "dom"],
      yr = "video",
      Fr = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      pr = "an earlier part of its segment was dropped",
      ar = new Set([403, 408, 409, 429]),
      sr = new Set(["RequestTimeout", "IncompleteBody"]);
    class Cr {
      constructor(tt, rt, Bt, kt) {
        this.transport = tt, this.uploadToken = rt, this.options = Bt, this.callbacks = kt, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Or(tt, rt, (() => {
          var tt;
          return null !== (tt = this.nextSequence.get("telemetry")) && void 0 !== tt ? tt : 0
        }), (tt => {
          const rt = this.queue.find((rt => "dom" === rt.kind && rt.sequence > tt));
          return void 0 === rt ? null : {
            sequence: rt.sequence,
            byteLength: rt.bytes.byteLength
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
        return this.queue.map((tt => {
          let {
            kind: rt,
            sequence: Bt,
            meta: kt
          } = tt;
          return {
            kind: rt,
            sequence: Bt,
            meta: kt
          }
        }))
      }
      openSegment(tt, rt, Bt, kt) {
        const St = this.takeSequence(tt);
        return this.prefetchTargets(tt, St, rt, Bt, kt), St
      }
      prefetchTargets(tt, rt, Bt, kt, St) {
        this.stopped || this.targets.prefetch(tt, rt, Bt, kt, St)
      }
      peekTarget(tt, rt, Bt) {
        return this.targets.peek(tt, rt, Bt)
      }
      closeSegment(tt, rt) {
        this.targets.forget(tt, rt), tt === yr && this.brokenSegments.delete(rt)
      }
      enqueue(tt) {
        var rt, Bt, kt;
        const St = null !== (rt = null !== (Bt = null === (kt = tt.part) || void 0 === kt ? void 0 : kt.sequence) && void 0 !== Bt ? Bt : tt.sequence) && void 0 !== rt ? rt : null;
        if (this.stopped) return this.callbacks.onDropped(tt, "uploader stopped", St), null;
        if (null !== St && tt.kind === yr && this.brokenSegments.has(St)) return this.callbacks.onDropped(tt, pr, St), null;
        "still" === tt.kind && this.removeQueued(tt.kind);
        const Nt = {
            ...tt,
            sequence: null !== St && void 0 !== St ? St : this.takeSequence(tt.kind)
          },
          gt = this.queue.findIndex(((rt, Bt) => (Bt > 0 || !this.uploadInFlight) && Fr[rt.kind] > Fr[tt.kind]));
        return this.queue.splice(-1 === gt ? this.queue.length : gt, 0, Nt), this.queuedBytes += tt.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Nt) ? Nt.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const tt of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= tt.bytes.byteLength, this.callbacks.onDropped(tt, "uploader stopped", tt.sequence)
      }
      takeSequence(tt) {
        var rt;
        const Bt = null !== (rt = this.nextSequence.get(tt)) && void 0 !== rt ? rt : 0;
        return this.nextSequence.set(tt, Bt + 1), Bt
      }
      removeQueued(tt) {
        for (let rt = this.queue.length - 1; rt >= (this.uploadInFlight ? 1 : 0); rt--)
          if (this.queue[rt].kind === tt) {
            const [tt] = this.queue.splice(rt, 1);
            this.queuedBytes -= tt.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const tt of mr)
          for (const rt of [!1, !0])
            for (let Bt = this.uploadInFlight ? 1 : 0; Bt < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const kt = this.queue[Bt];
              if (kt.kind !== tt || !0 === kt.dropLast && !rt) {
                Bt++;
                continue
              }
              const [St] = this.queue.splice(Bt, 1);
              this.queuedBytes -= St.bytes.byteLength, this.callbacks.onDropped(St, "backlog over cap", St.sequence), this.segmentBroken(St)
            }
      }
      segmentBroken(tt) {
        if (void 0 !== tt.part && tt.kind === yr) {
          this.brokenSegments.add(tt.sequence);
          for (let rt = this.queue.length - 1; rt >= (this.uploadInFlight ? 1 : 0); rt--) {
            const Bt = this.queue[rt];
            Bt.kind === yr && void 0 !== Bt.part && Bt.sequence === tt.sequence && (this.queue.splice(rt, 1), this.queuedBytes -= Bt.bytes.byteLength, this.callbacks.onDropped(Bt, pr, Bt.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const tt = this.queue[0];
            this.uploadInFlight = !0;
            const rt = await this.upload(tt);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= tt.bytes.byteLength, "uploaded" !== rt.type ? (this.callbacks.onDropped(tt, rt.reason, tt.sequence), this.segmentBroken(tt), "refused" !== rt.type || this.stopped || "telemetry" !== tt.kind || (console.warn(`Session replay uploads refused (${rt.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(rt.reason))) : this.callbacks.onUploaded(tt, tt.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(tt) {
        let rt = null,
          Bt = 0;
        for (let St = 1;; St++) {
          try {
            if (null === rt) {
              const Bt = await this.requestTarget(tt);
              if ("rejected" in Bt) {
                if (!Bt.retryable) return {
                  type: "refused",
                  reason: Bt.reason
                };
                throw new Error(`rejected for now: ${Bt.reason}`)
              }
              rt = Bt
            }
            try {
              "put" === rt.type ? await this.transport.put(rt.url, tt.bytes, tt.contentType, rt.ifNoneMatch) : await this.transport.post(rt.target, tt.bytes, tt.contentType)
            } catch (kt) {
              if (kt instanceof tr.b && null !== kt.status && kt.status < 500 && !ar.has(kt.status) && (null === kt.storageCode || !sr.has(kt.storageCode))) return console.warn(`Session replay ${tt.kind} segment ${tt.sequence} refused by storage:`, kt), {
                type: "dropped",
                reason: kt.message
              };
              throw kt
            }
            return {
              type: "uploaded"
            }
          } catch (kt) {
            const St = kt instanceof Error ? kt.message : String(kt),
              Nt = void 0 === tt.part ? "" : ` part ${tt.part.index}`;
            if (console.warn(`Session replay ${tt.kind} segment ${tt.sequence}${Nt} upload failed:`, kt), kt instanceof tr.b && (403 === kt.status && (rt = null, void 0 !== tt.part && this.targets.expire(tt.kind, tt.sequence, tt.part.index)), ++Bt >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: St
            }
          }
          const Nt = Math.min(3e4, this.options.baseBackoffMs * 2 ** (St - 1));
          if (await this.options.wait(Nt * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(tt) {
        const {
          part: rt
        } = tt;
        if (void 0 !== rt) {
          const Bt = await this.targets.get(tt.kind, tt.sequence, tt.contentType, rt.index, rt.slots);
          return "rejected" in Bt ? Bt : {
            type: "post",
            target: Bt
          }
        }
        const Bt = "dom" === tt.kind ? await this.targets.takeDom(tt.sequence) : void 0;
        if (void 0 !== Bt) return {
          type: "put",
          url: Bt.uploadUrl,
          ifNoneMatch: Bt.ifNoneMatch
        };
        const kt = "telemetry" === tt.kind && tt.bytes.byteLength <= hr ? this.targets.takeTelemetry(tt.sequence) : void 0;
        if (void 0 !== kt) return {
          type: "post",
          target: kt
        };
        const St = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: tt.kind,
          sequence: tt.sequence,
          contentType: tt.contentType,
          byteLength: tt.bytes.byteLength
        });
        return "rejected" in St ? St : {
          type: "put",
          url: St.uploadUrl,
          ifNoneMatch: St.ifNoneMatch
        }
      }
    }

    function Vr(tt) {
      return 8 + tt
    }
    class Tr {
      constructor(tt, rt, Bt, kt, St) {
        let Nt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = tt, this.slots = rt, this.manifest = Bt, this.journal = kt, this.cut = St, this.joiner = Nt, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(tt, rt) {
        switch (tt.type) {
          case "videoSegmentOpened": {
            var Bt, kt;
            if (null !== (Bt = this.joiner) && void 0 !== Bt && Bt.accepting) {
              var St;
              const rt = this.uploader.takeSequence("video");
              this.joiner.open(tt.journalId, rt), this.openJournalId = tt.journalId, null === (St = this.journal) || void 0 === St || St.videoQueued(tt.journalId, rt);
              break
            }
            const Nt = this.uploader.openSegment("video", "video/mp4", this.slots, rt);
            this.segments.set(tt.journalId, {
              sequence: Nt,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = tt.journalId, null === (kt = this.journal) || void 0 === kt || kt.videoQueued(tt.journalId, Nt);
            break
          }
          case "videoPart": {
            var Nt;
            if (null !== (Nt = this.joiner) && void 0 !== Nt && Nt.owns(tt.journalId)) {
              const {
                index: rt,
                bytes: Bt,
                meta: kt,
                completeUntilUs: St,
                completeUntilIndex: Nt
              } = tt;
              this.joiner.addPart(tt.journalId, {
                index: rt,
                bytes: Bt,
                meta: kt,
                completeUntilUs: St,
                completeUntilIndex: Nt
              });
              break
            }
            const rt = this.segments.get(tt.journalId);
            void 0 !== rt && this.enqueuePart(tt.journalId, rt.sequence, tt);
            break
          }
          case "videoSegmentClosed": {
            var gt;
            if (null !== (gt = this.joiner) && void 0 !== gt && gt.owns(tt.journalId)) {
              var Lt;
              if (this.openJournalId === tt.journalId && (this.openJournalId = null), tt.parts > 0) this.joiner.close(tt.journalId, tt.parts);
              else this.joiner.forget(tt.journalId), null === (Lt = this.journal) || void 0 === Lt || Lt.videoSettled(tt.journalId);
              break
            }
            const rt = this.segments.get(tt.journalId);
            if (void 0 === rt) break;
            rt.totalParts = tt.parts, this.openJournalId === tt.journalId && (this.openJournalId = null), this.maybeDone(tt.journalId, rt);
            break
          }
        }
      }
      joinedStored(tt, rt, Bt) {
        this.manifest.setVideoSegment(rt, Bt.meta, null), this.storedWhole.set(rt, tt)
      }
      joinedHandedBack(tt, rt, Bt, kt) {
        const St = {
          sequence: rt,
          settledParts: 0,
          totalParts: kt,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(tt, St), this.uploader.prefetchTargets("video", rt, "video/mp4", this.slots);
        for (const Nt of Bt) this.enqueuePart(tt, rt, Nt)
      }
      enqueuePart(tt, rt, Bt) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Bt.bytes,
          meta: {
            type: "video",
            meta: Bt.meta,
            journalId: tt,
            index: Bt.index,
            completeUntilUs: Bt.completeUntilUs,
            completeUntilIndex: Bt.completeUntilIndex
          },
          part: {
            sequence: rt,
            index: Bt.index,
            slots: this.slots
          }
        })
      }
      landed(tt, rt) {
        if (null !== tt.completeUntilUs && tt.meta.endMs > tt.meta.startMs) {
          var Bt, kt;
          const St = this.segments.get(tt.journalId);
          void 0 !== St && (St.landedParts = tt.index + 1), this.manifest.setVideoSegment(rt, tt.meta, tt.index + 1), null === (Bt = this.journal) || void 0 === Bt || Bt.videoPartLanded(tt.journalId, {
            partsLanded: tt.index + 1,
            completeUntilUs: tt.completeUntilUs,
            meta: tt.meta
          }, null !== (kt = tt.completeUntilIndex) && void 0 !== kt ? kt : 0)
        }
        this.settled(tt)
      }
      dropped(tt) {
        this.settled(tt), tt.journalId === this.openJournalId && tt.journalId !== this.cutJournalId && (this.cutJournalId = tt.journalId, this.cut())
      }
      listed(tt, rt) {
        if (null !== rt)
          for (const [kt, St] of this.segments) St.sequence === tt && (St.listedParts = Math.max(St.listedParts, rt), this.maybeDone(kt, St));
        else {
          const rt = this.storedWhole.get(tt);
          var Bt;
          void 0 !== rt && (this.storedWhole.delete(tt), null === (Bt = this.journal) || void 0 === Bt || Bt.videoSettled(rt))
        }
      }
      settled(tt) {
        const rt = this.segments.get(tt.journalId);
        void 0 !== rt && (rt.settledParts++, this.maybeDone(tt.journalId, rt))
      }
      maybeDone(tt, rt) {
        if (null === rt.totalParts || rt.settledParts < rt.totalParts) return;
        const Bt = rt.listedParts >= rt.landedParts;
        var kt, St;
        rt.uploaded || (rt.uploaded = !0, this.uploader.closeSegment("video", rt.sequence), Bt || null === (kt = this.journal) || void 0 === kt || kt.videoUploaded(tt));
        Bt && (this.segments.delete(tt), null === (St = this.journal) || void 0 === St || St.videoSettled(tt))
      }
    }
    var ur = Bt(7460),
      Jr = Bt(7446),
      Ar = Bt(7425);
    const qr = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (zr = 64, lr = Pt.k, 9 + zr * Vr(lr))
    };
    var zr, lr;
    const or = {
        msPerSecond: Nt.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Nt.desktop.captureFrameCostFloorMs
      },
      er = {
        count: 1,
        maxBytes: qr.maxBytes
      };
    class Hr {
      constructor(tt, rt) {
        this.deps = tt, this.videoStatus = rt, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Kr({
          onFirstCanvas: tt => {
            void 0 === tt.noVideo ? this.attachToCanvas(tt) : (0, Jr.n)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = tt.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: tt => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== tt.noVideo ? this.videoUnavailable(tt.noVideo) : null !== this.capture && (this.capture.start(tt), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: tt => {
            this.postToWorker({
              type: "resize",
              cssSize: tt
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
      attachToCanvas(tt) {
        const rt = this.deps.videoConfig;
        let Bt = null,
          kt = "video";
        if ("recorded_stills" === this.videoStatus ? (Bt = () => {
            this.startStills(tt)
          }, kt = "stills") : "no_game" === this.videoStatus && null !== rt && (Bt = () => {
            this.startVideo(tt, rt), this.setVideoStatus("not_filmed", null)
          }), null !== Bt) try {
          Bt()
        } catch (St) {
          console.warn(`Session replay couldn't start its ${kt}; recording DOM and events without it.`, St), this.videoUnavailable(`${kt} couldn't start: ${St instanceof Error?St.message:String(St)}`)
        }
      }
      startVideo(tt, rt) {
        var Bt, kt, St;
        const Nt = new dr,
          gt = (0, Pt.o)(rt),
          Lt = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Yt = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => Dt), Lt),
          Dt = new Tr(this.deps.uploader, gt, this.deps.manifest, this.deps.journal, Lt, Yt);
        this.beginCapture(Nt, Dt), this.joiner = Yt, this.deps.debug.joiner = null !== (Bt = null === Yt || void 0 === Yt ? void 0 : Yt.stats) && void 0 !== Bt ? Bt : null;
        const dt = (0, qt.getOperatingSystem)(),
          xt = (0, At.c)();
        this.postToWorker({
          type: "init",
          videoConfig: rt,
          partPlan: {
            ...gt,
            partDurationMs: rt.partDurationMs,
            keyframeIntervalMs: rt.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: rt.softwareEncoderPlatforms.includes(dt),
            preferQualityLatency: "ios" === dt
          },
          journalRecordingId: null !== (kt = null === (St = this.deps.journal) || void 0 === St ? void 0 : St.recordingId) && void 0 !== kt ? kt : null
        });
        const nt = function(tt, rt, Bt, kt) {
          const St = kt && tt.streamGrabEngines.includes(Bt) ? "stream" : tt.videoFrameGrabPlatforms.includes(rt) ? "videoFrame" : "bitmap";
          return {
            path: St,
            frameCostFloorMs: Math.max(tt.captureFrameCostFloorMs, "stream" === St ? 2.5 : 0, "ios" === rt ? 3.5 : 0)
          }
        }(rt, dt, xt, ir.isSupported() && !tt.renderer.endsWith("webgpu"));
        this.capture = new Wr(Nt, rt.maxFps, {
          msPerSecond: rt.captureBudgetMsPerSecond,
          frameCostFloorMs: nt.frameCostFloorMs
        }, {
          path: nt.path,
          maxMacroblocks: rt.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: tt => {
            this.endVideo(), this.videoStopped("stopped_error", tt)
          },
          pausedChanged: Ar.m
        }), this.capture.start(tt)
      }
      startStills(tt) {
        const rt = new dr,
          Bt = new Tr(this.deps.uploader, er, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(rt, Bt), this.postToWorker({
          type: "stillsInit",
          plan: qr
        }), this.capture = new Wr(rt, 2, or, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: tt => {
            this.endVideo(), this.videoStopped("stopped_error", tt)
          },
          pausedChanged: Ar.m
        }), this.capture.start(tt)
      }
      beginCapture(tt, rt) {
        tt.onmessage = tt => {
          this.onWorkerMessage(tt.data, rt)
        }, tt.onerror = rt => {
          console.error("Session replay video worker error.", rt.message), this.worker === tt && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${rt.message||"it didn't load"}`))
        }, this.worker = tt, this.uploads = rt, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(tt, rt, Bt) {
        return new wr(tt, this.deps.recording.uploadToken, new Br(tt.url), {
          stored: (tt, Bt, kt) => {
            rt().joinedStored(tt, Bt, kt), this.deps.pageExit.segmentLanded()
          },
          handBack: (tt, Bt, kt, St) => {
            rt().joinedHandedBack(tt, Bt, kt, St)
          },
          cut: Bt
        }, {
          wait: br,
          nowMs: Date.now,
          maxHeldBytes: Zr[this.deps.platformType]
        })
      }
      onWorkerMessage(tt, rt) {
        var Bt, kt, St, Nt;
        switch (tt.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), rt.onWorkerMessage(tt, "videoSegmentOpened" === tt.type ? null === (Bt = this.deps.dom()) || void 0 === Bt ? void 0 : Bt.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(tt, document.hidden);
            break;
          case "stats":
            St = this.deps.debug, Nt = tt.stats, St.workerStats.push(Nt), St.workerStats.length > 120 && St.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(tt.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = tt.level, null === (kt = this.capture) || void 0 === kt || kt.setMaxFps(tt.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, bt.b)(),
              level: tt.level,
              maxFps: tt.maxFps,
              reason: tt.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${tt.level} (${tt.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(tt.reason)
        }
      }
      videoUnavailable(tt) {
        var rt, Bt;
        null === (rt = this.capture) || void 0 === rt || rt.stop(), this.capture = null, null === (Bt = this.worker) || void 0 === Bt || Bt.terminate(), this.worker = null, this.videoStopped("stopped_error", tt)
      }
      videoStopped(tt, rt) {
        (0, Jr.n)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = rt, "stopped_error" === tt && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(tt, rt))
      }
      setVideoStatus(tt, rt) {
        this.videoStatus = tt, (0, Jr.n)(tt) || (0, ur.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Ar.q)(tt, rt)
      }
      maybeLogStats(tt) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const rt = Math.round(1e3 * tt.encodedFrames / tt.windowMs);
        console.warn(`Session replay stats: ${rt} fps encoded, ${tt.encodeWidth}x${tt.encodeHeight} ${tt.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Jr.n)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var tt;
        null === (tt = this.capture) || void 0 === tt || tt.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const rt = this.worker;
        this.worker = null, setTimeout((() => {
          null === rt || void 0 === rt || rt.terminate()
        }), 15e3)
      }
      postToWorker(tt) {
        var rt;
        null === (rt = this.worker) || void 0 === rt || rt.postMessage(tt)
      }
    }
    const vr = 3 * Ft.d / 4,
      Ir = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Gr = Bt(42893);
    const Rr = {
        count: 1,
        maxBytes: Pt.k
      },
      Er = "image/jpeg";
    class tB {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ft.e;
        this.uploader = tt, this.manifest = rt, this.relay = Bt, this.keepalive = kt, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(tt, rt) {
        let {
          bytes: Bt,
          small: kt,
          atMs: St
        } = tt;
        const Nt = Bt.byteLength <= Rr.maxBytes ? Bt : kt;
        null !== Nt && (this.latest = {
          bytes: Nt,
          small: kt,
          atMs: St
        }, rt && this.upload())
      }
      upload() {
        var tt, rt;
        const Bt = this.latest;
        if (this.stopped || null === Bt || Bt.atMs <= (null !== (tt = null === (rt = this.queued) || void 0 === rt ? void 0 : rt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const kt = this.takeSequence();
        this.queued = {
          atMs: Bt.atMs,
          sequence: kt
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Er,
          bytes: Bt.bytes,
          meta: {
            type: "still",
            atMs: Bt.atMs,
            sequence: kt
          },
          part: {
            sequence: kt,
            index: 0,
            slots: Rr
          }
        })
      }
      landed(tt) {
        this.manifest.setStill(tt.atMs, tt.sequence), this.uploader.closeSegment("still", tt.sequence)
      }
      dropped(tt) {
        this.uploader.closeSegment("still", tt.sequence)
      }
      beacon() {
        var tt, rt, Bt, kt;
        const St = this.latest;
        if (this.stopped || null === St || St.atMs <= (null !== (tt = null === (rt = this.manifest.contents.still) || void 0 === rt ? void 0 : rt.atMs) && void 0 !== tt ? tt : -1 / 0)) return;
        const Nt = (null === (Bt = this.queued) || void 0 === Bt ? void 0 : Bt.atMs) === St.atMs ? this.queued : null;
        if (null !== Nt && this.keepalive.isInFlight(Er)) return void this.manifest.setStill(St.atMs, Nt.sequence);
        const gt = null !== (kt = null === Nt || void 0 === Nt ? void 0 : Nt.sequence) && void 0 !== kt ? kt : this.nextSequence,
          Lt = this.uploader.peekTarget("still", gt, 0);
        if (void 0 !== Lt)
          for (const Yt of [St.bytes, St.small])
            if (null !== Yt && this.sendBeacon(Lt, Yt)) return null === Nt && this.takeSequence(), void this.manifest.setStill(St.atMs, gt)
      }
      sendBeacon(tt, rt) {
        var Bt, kt;
        const St = null !== (Bt = null === (kt = this.relay) || void 0 === kt ? void 0 : kt.beacon({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, rt, Er, this.keepalive)) && void 0 !== Bt ? Bt : null;
        if (null !== St) return St;
        const {
          form: Nt,
          byteLength: gt
        } = (0, Gr.j)(tt, rt, Er);
        return this.keepalive.sendUploadBeacon(tt.url, Nt, gt)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const tt = this.nextSequence++;
        return this.prefetchNext(), tt
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Er, Rr)
      }
    }
    var rB = Bt(7436),
      BB = Bt(42896),
      kB = Bt(42900),
      SB = Bt(42914),
      NB = Bt(9892),
      gB = Bt(9898);

    function LB(tt) {
      return 50 * Math.floor(tt / 50)
    }
    class YB {
      constructor() {
        this.writer = new NB.d((0, bt.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(tt, rt, Bt) {
        null !== tt && (this.setActionBits(tt.getActionBits(), (0, bt.b)()), this.setPointerLocked(tt.isPointerLocked(), (0, bt.b)()), this.unsubscribers.push(tt.onKey(((tt, rt, kt, St, Nt, gt) => {
          const Lt = (0, gB.f)(tt);
          Nt || !Bt ? this.writer.writeKey(LB(gt), Lt, rt, kt, St) : 0 !== Lt && null === (0, gB.j)(tt) && this.writer.writeKey(LB(gt), 0, rt, kt, St)
        })), tt.onActions(((tt, rt) => {
          this.setActionBits(tt, rt)
        })), tt.onPointerLock(((tt, rt) => {
          this.setPointerLocked(tt, rt)
        })))), this.unsubscribers.push((0, fr.fb)((() => {
          const tt = (0, fr.h)();
          this.writer.writeFrame((0, bt.b)() - tt, tt), this.framesSinceFpsSample++, rt()
        })))
      }
      writeState(tt, rt) {
        this.writer.writeState((0, bt.b)(), {
          backingWidth: tt.canvas.width,
          backingHeight: tt.canvas.height,
          cssWidth: tt.cssWidth,
          cssHeight: tt.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: tt.renderer,
          pingMs: tt.pingMs,
          hidden: rt,
          qualityLevel: tt.qualityLevel
        })
      }
      writeEvent(tt) {
        this.writer.writeEvent((0, bt.b)(), tt)
      }
      sampleFps() {
        const tt = performance.now(),
          rt = tt - this.lastFpsSampleMs,
          Bt = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = tt, this.framesSinceFpsSample = 0, 0 === Bt || rt <= 0 ? null : 1e3 * Bt / rt
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const tt = this.writer.chunkStartMs,
          rt = (0, bt.b)(),
          Bt = this.writer.takeChunk(rt);
        return 0 !== this.actionBits && this.writer.writeActions(rt, this.actionBits), this.pointerLocked && this.writer.writeEvent(rt, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Bt,
          startMs: tt,
          endMs: rt
        }
      }
      stop() {
        for (const tt of this.unsubscribers) tt();
        this.unsubscribers = []
      }
      setPointerLocked(tt, rt) {
        tt !== this.pointerLocked && (this.pointerLocked = tt, this.writer.writeEvent(rt, tt ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(tt, rt) {
        tt !== this.actionBits && (this.actionBits = tt, this.writer.writeActions(LB(rt), tt))
      }
    }
    var DB = Bt(42920);
    class dB {
      constructor(tt, rt) {
        var Bt;
        this.recording = tt, this.telemetry = new YB, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const kt = rt.dryRun ? null : null !== (Bt = tt.partJoiner) && void 0 !== Bt ? Bt : null,
          St = null === kt ? null : (0, Et.h)(kr(kt)),
          gt = rt.dryRun ? new Gr.b : new Gr.f((0, yt.c)().segmentUploadUrl, {
            relay: St
          }),
          Lt = rt.dryRun ? function(tt) {
            var rt, Bt, kt, St;
            const gt = Nt[tt],
              Lt = Ht("replayLowMemoryFps");
            return {
              ...gt,
              maxFps: null !== (rt = Ht("replayMaxFps")) && void 0 !== rt ? rt : gt.maxFps,
              maxMacroblocks: null !== (Bt = Ht("replayMaxMacroblocks")) && void 0 !== Bt ? Bt : gt.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (kt = Ht("replayCaptureBudgetMs")) && void 0 !== kt ? kt : gt.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (St = Ht("replayCaptureCostFloorMs")) && void 0 !== St ? St : gt.captureFrameCostFloorMs,
              softwareEncoderPlatforms: vt("replayEncoder", "software", "hardware", gt.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: vt("replayGrab", "videoFrame", "bitmap", gt.videoFrameGrabPlatforms),
              streamGrabEngines: It(gt.streamGrabEngines),
              lowMemoryVideo: null === Lt ? gt.lowMemoryVideo : {
                ...gt.lowMemoryVideo,
                maxFps: Lt
              }
            }
          }(rt.platformType) : tt.videoConfig && (Dt = tt.videoConfig, dt = rt.platformType, {
            ...Nt[dt],
            ...Dt
          });
        var Dt, dt;
        const xt = (0, Jr.e)(Lt);
        this.videoConfig = Lt && (0, Jr.j)(Lt), (0, ur.m)((0, Jr.n)(xt) ? "video" : "dom_only", tt), this.manifest = new Tt(tt.recordingId, tt.uploadToken, !rt.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: tt.expiresAtMs - 6e4,
          onSend: tt => {
            var rt;
            null === (rt = this.journal) || void 0 === rt || rt.manifestSent(tt)
          },
          onListed: tt => {
            let {
              list: rt,
              value: Bt
            } = tt;
            var kt, St;
            if ("videoSegments" === rt) null === (kt = this.video.uploads) || void 0 === kt || kt.listed(Bt.sequence, null !== (St = Bt.parts) && void 0 !== St ? St : null);
            else if ("telemetrySegments" === rt) {
              var Nt;
              null === (Nt = this.journal) || void 0 === Nt || Nt.telemetrySettled(Bt.sequence)
            } else {
              var gt;
              null === (gt = this.journal) || void 0 === gt || gt.domSettled(Bt.sequence)
            }
          }
        }), !rt.dryRun && SB.d.supported && (this.journal = new gr(new SB.d, tt, this.manifest.contents, (0, yt.c)())), this.debug = function() {
          const tt = {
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
          return window.sessionReplayDebug = tt, tt
        }(), this.uploader = new Cr(gt, tt.uploadToken, {
          ...cr,
          maxBacklogBytes: Ir[rt.platformType],
          wait: br
        }, {
          onUploaded: (tt, rt) => {
            var Bt;
            this.debug.uploadedBytesByKind[tt.kind] = (null !== (Bt = this.debug.uploadedBytesByKind[tt.kind]) && void 0 !== Bt ? Bt : 0) + tt.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(tt.meta, rt, tt.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (tt, rt, Bt) => {
            var kt;
            if (console.warn(`Session replay dropped a ${tt.kind} segment: ${rt}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === tt.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kt = this.video.uploads) || void 0 === kt || kt.dropped(tt.meta);
            else if ("still" === tt.meta.type) this.stills.dropped(tt.meta);
            else if ("telemetry" === tt.meta.type && null !== Bt) {
              var St;
              null === (St = this.journal) || void 0 === St || St.telemetrySettled(Bt)
            } else if ("dom" === tt.meta.type && null !== Bt) {
              var Nt;
              null === (Nt = this.journal) || void 0 === Nt || Nt.domSettled(Bt)
            }
          },
          onStopped: tt => {
            this.stop(`uploads refused: ${tt}`)
          }
        }), this.stills = new tB(this.uploader, this.manifest, St), this.pageExit = new Lr({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var tt, rt;
            null === (tt = this.dom) || void 0 === tt || tt.cut(), null === (rt = this.dom) || void 0 === rt || rt.cutAfterNextBatch()
          },
          postToWorker: tt => {
            this.video.postToWorker(tt)
          },
          writeEvent: tt => {
            this.telemetry.writeEvent(tt)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var tt;
            null === (tt = this.video.joiner) || void 0 === tt || tt.releaseAll()
          }
        }), this.video = new Hr({
          recording: tt,
          videoConfig: this.videoConfig,
          joinerAccess: kt,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: rt.dryRun ? {
            logStats: !0 === lt.i.getItem("replayLogStats")
          } : et,
          platformType: rt.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, xt);
        const nt = rt.dryRun ? function() {
          var tt;
          const rt = null !== (tt = (0, ot.d)() ? zt.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== tt ? tt : lt.i.getItem("replayPostHogHost");
          return "string" === typeof rt && rt.length > 0 ? {
            apiHost: rt,
            projectApiKey: "dry-run"
          } : null
        }() : tt.posthog;
        if (this.ownFpsMonitor = null === nt ? new DB.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Yt.g.subscribe("sessionReplayLowFps", (tt => {
            let {
              low: rt
            } = tt;
            this.isStopped || this.onLowFps(rt)
          })), Yt.g.subscribe("sessionReplayStayProgress", (tt => {
            !this.isStopped && this.manifest.updateCurrentStay(tt) && this.manifest.sendSoon()
          })), Yt.g.subscribe("sessionReplayGameQuit", (tt => {
            let {
              reasons: rt,
              gameName: Bt
            } = tt;
            rt.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Bt) && this.pageExit.sendManifest()
          })), null !== rt.currentGame && (this.listStay(rt.currentGame), Yt.g.Fx("sessionReplayStayOpened", rt.currentGame.gameNameWithVariation)), this.start(tt.expiresAtMs), this.dom = null, null !== nt) {
          const Bt = new Ot(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: tt => this.isStopped || this.pageExit.isHiding || document.hidden && !tt
          }, this.journal, new jt.c, rt.dryRun ? null : new Jt(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Bt, (0, Ar.d)({
            recording: tt,
            posthog: nt,
            videoStatus: this.video.videoStatus,
            dryRun: rt.dryRun,
            timelineJournal: this.journal,
            onDomBatch: tt => {
              Bt.add(tt)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var tt, rt;
        return null !== (tt = null === (rt = this.videoConfig) || void 0 === rt ? void 0 : rt.manifestIntervalMs) && void 0 !== tt ? tt : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(tt) {
        const {
          lobbyName: rt,
          ...Bt
        } = tt;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === rt ? Bt : {
          ...Bt,
          lobbyName: rt
        })
      }
      gameJoined(tt) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(tt), Yt.g.Fx("sessionReplayStayOpened", tt.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(tt, rt) {
        this.isStopped || (this.manifest.addCreatorGrant(tt, rt), this.manifest.send())
      }
      onLowFps(tt) {
        this.lowFpsOpen = tt, tt && this.manifest.flagCurrentGame("lowFps")
      }
      start(tt) {
        const rt = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var tt;
          this.flushTelemetry(), null === (tt = this.dom) || void 0 === tt || tt.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, tt - Date.now() - 6e4))), this.pageExit.listen(rt), this.telemetry.attach((0, kB.c)(), (() => {
          var tt;
          null === (tt = this.video.capture) || void 0 === tt || tt.onAfterRender()
        }), (0, gt.y)(this.recording));
        for (const Bt of ["error", "unhandledrejection"]) window.addEventListener(Bt, (tt => {
          (0, BB.e)(tt) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: rt
        });
        (0, Jr.h)((() => {
          this.video.onCellular()
        }), rt), null !== this.journal && (0, rB.d)(rt)
      }
      stop(tt) {
        var rt, Bt;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${tt}`), this.debug.stoppedReason = tt, this.lifetime.abort();
          for (const tt of this.timers) clearTimeout(tt);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Ar.r)(), this.telemetry.stop(), this.flushTelemetry(), null === (rt = this.dom) || void 0 === rt || rt.cut(), null === (Bt = this.dom) || void 0 === Bt || Bt.close(), this.video.endVideo(), this.manifest.send(), (0, ur.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var tt, rt;
        const Bt = this.video.canvasWatch.check();
        if (null === Bt) return;
        const {
          cssSize: kt
        } = this.video.canvasWatch, St = (0, Lt.f)();
        this.telemetry.writeState({
          canvas: null !== (tt = Bt.backing) && void 0 !== tt ? tt : Bt.canvas,
          cssWidth: kt.width,
          cssHeight: kt.height,
          renderer: Bt.renderer,
          pingMs: St,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= vr && this.flushTelemetry();
        const Nt = this.telemetry.sampleFps(),
          gt = document.hidden ? null : Nt;
        if (null === (rt = this.ownFpsMonitor) || void 0 === rt || rt.addSample(gt, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: gt,
            pingMs: St
          }), null !== this.video.capture) {
          const {
            averageMs: tt,
            fps: rt,
            grabPath: Bt
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: tt,
            budgetFps: rt,
            grabPath: Bt
          }
        }
      }
      onSegmentUploaded(tt, rt, Bt) {
        var kt;
        if ("video" === tt.type) null === (kt = this.video.uploads) || void 0 === kt || kt.landed(tt, rt);
        else if ("still" === tt.type) this.stills.landed(tt);
        else if ("dom" === tt.type) {
          var St;
          null === (St = this.journal) || void 0 === St || St.domLanded(rt, tt.chunk), this.manifest.addDomSegment({
            sequence: rt,
            ...tt.chunk
          })
        } else {
          var Nt;
          null === (Nt = this.journal) || void 0 === Nt || Nt.telemetryLanded(rt, Bt, tt.startMs, tt.endMs), this.manifest.addTelemetrySegment(rt, tt.startMs, tt.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: tt,
          startMs: rt,
          endMs: Bt
        } = this.telemetry.takeChunk(), kt = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: tt,
          meta: {
            type: "telemetry",
            startMs: rt,
            endMs: Bt
          }
        });
        var St;
        null !== kt && (null === (St = this.journal) || void 0 === St || St.telemetryQueued(kt, tt, rt, Bt));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39145: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      e: () => St,
      h: () => Lt,
      i: () => Nt,
      m: () => gt
    });
    const kt = 4194304,
      St = 16777216,
      Nt = 25,
      gt = 4096,
      Lt = 8192
  },
  39136: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      d: () => Yt,
      e: () => St,
      g: () => Lt,
      j: () => gt,
      m: () => dt,
      p: () => Dt,
      t: () => xt
    });
    var kt = Bt(39145);
    const St = "/v1/part",
      Nt = "/v1/finish",
      gt = "/v1/release",
      Lt = "/v1/relay",
      Yt = kt.c,
      Dt = 6e4,
      dt = 15e3;

    function xt(tt) {
      return Math.ceil(tt / 16384 * 1e3)
    }
  },
  9892: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Pt,
      e: () => ct
    });
    var kt = Bt(9898);
    const St = 827609666,
      Nt = 2,
      gt = 1,
      Lt = 13,
      Yt = 1,
      Dt = 2,
      dt = 3,
      xt = 4,
      nt = 5,
      Ut = 7,
      Mt = 19,
      it = 6,
      Wt = 7,
      ft = 7,
      Kt = 1,
      Zt = 2,
      Xt = 4,
      Qt = 65535,
      wt = 10,
      ht = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      Ot = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function jt(tt) {
      return Math.max(0, Math.min(Qt, Math.round(tt)))
    }
    class Pt {
      constructor(tt) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(tt)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - Lt
      }
      writeFrame(tt, rt) {
        this.reserve(Ut);
        const Bt = this.view,
          kt = this.length;
        Bt.setUint8(kt, Yt), Bt.setUint32(kt + 1, this.timeUnits(tt), !0), Bt.setUint16(kt + 5, jt(100 * rt), !0), this.length += Ut
      }
      writeState(tt, rt) {
        this.reserve(Mt);
        const Bt = this.view,
          kt = this.length;
        Bt.setUint8(kt, Dt), Bt.setUint32(kt + 1, this.timeUnits(tt), !0), Bt.setUint16(kt + 5, jt(rt.backingWidth), !0), Bt.setUint16(kt + 7, jt(rt.backingHeight), !0), Bt.setUint16(kt + 9, jt(rt.cssWidth), !0), Bt.setUint16(kt + 11, jt(rt.cssHeight), !0), Bt.setUint16(kt + 13, jt(100 * rt.devicePixelRatio), !0), Bt.setUint8(kt + 15, ht.indexOf(rt.renderer)), Bt.setUint16(kt + 16, null === rt.pingMs ? Qt : jt(Math.min(rt.pingMs, Qt - 1)), !0), Bt.setUint8(kt + 18, (rt.hidden ? 1 : 0) | (7 & rt.qualityLevel) << 1), this.length += Mt
      }
      writeEvent(tt, rt) {
        this.reserve(it);
        const Bt = this.length;
        this.view.setUint8(Bt, dt), this.view.setUint32(Bt + 1, this.timeUnits(tt), !0), this.view.setUint8(Bt + 5, Ot.indexOf(rt)), this.length += it
      }
      writeActions(tt, rt) {
        this.reserve(Wt);
        const Bt = this.length;
        this.view.setUint8(Bt, xt), this.view.setUint32(Bt + 1, this.timeUnits(tt), !0), this.view.setUint16(Bt + 5, rt, !0), this.length += Wt
      }
      writeKey(tt, rt, Bt, kt, St) {
        this.reserve(ft);
        const Nt = this.length;
        this.view.setUint8(Nt, nt), this.view.setUint32(Nt + 1, this.timeUnits(tt), !0), this.view.setUint8(Nt + 5, rt), this.view.setUint8(Nt + 6, (Bt ? Kt : 0) | (kt ? Zt : 0) | (St ? Xt : 0)), this.length += ft
      }
      takeChunk(tt) {
        const rt = this.buffer.slice(0, this.length);
        return this.startChunk(tt), rt
      }
      startChunk(tt) {
        this.baseEpochMs = tt, this.view.setUint32(0, St, !0), this.view.setUint8(4, Nt), this.view.setFloat64(5, tt, !0), this.length = Lt
      }
      timeUnits(tt) {
        return Math.max(0, Math.round((tt - this.baseEpochMs) * wt))
      }
      reserve(tt) {
        if (this.length + tt <= this.buffer.byteLength) return;
        const rt = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(rt).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = rt, this.view = new DataView(rt)
      }
    }

    function ct(tt) {
      const rt = new DataView(tt),
        Bt = tt.byteLength < Lt ? 0 : rt.getUint8(4);
      if (Bt < gt || Bt > Nt || rt.getUint32(0, !0) !== St) throw new Error(`Not a version ${gt}-${Nt} replay telemetry chunk`);
      const jt = rt.getFloat64(5, !0),
        Pt = {
          baseEpochMs: jt,
          inputRecorded: Bt >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        ct = tt => jt + rt.getUint32(tt, !0) / wt;
      let bt = Lt;
      for (; bt < tt.byteLength;) {
        const tt = rt.getUint8(bt);
        if (tt === Yt) Pt.frames.push({
          atMs: ct(bt + 1),
          cpuFrameMs: rt.getUint16(bt + 5, !0) / 100
        }), bt += Ut;
        else if (tt === Dt) {
          var mt;
          const tt = rt.getUint16(bt + 16, !0),
            Bt = rt.getUint8(bt + 18);
          Pt.states.push({
            atMs: ct(bt + 1),
            backingWidth: rt.getUint16(bt + 5, !0),
            backingHeight: rt.getUint16(bt + 7, !0),
            cssWidth: rt.getUint16(bt + 9, !0),
            cssHeight: rt.getUint16(bt + 11, !0),
            devicePixelRatio: rt.getUint16(bt + 13, !0) / 100,
            renderer: null !== (mt = ht[rt.getUint8(bt + 15)]) && void 0 !== mt ? mt : "unknown",
            pingMs: tt === Qt ? null : tt,
            hidden: 1 === (1 & Bt),
            qualityLevel: Bt >> 1 & 7
          }), bt += Mt
        } else if (tt === dt) {
          var yt;
          Pt.events.push({
            atMs: ct(bt + 1),
            event: null !== (yt = Ot[rt.getUint8(bt + 5)]) && void 0 !== yt ? yt : "none"
          }), bt += it
        } else if (tt === xt && Pt.inputRecorded) Pt.actions.push({
          atMs: ct(bt + 1),
          bits: rt.getUint16(bt + 5, !0)
        }), bt += Wt;
        else {
          if (tt !== nt || !Pt.inputRecorded) throw new Error(`Unknown replay telemetry record type ${tt} at byte ${bt}`);
          {
            var Ft;
            const tt = rt.getUint8(bt + 6);
            Pt.keys.push({
              atMs: ct(bt + 1),
              code: null !== (Ft = kt.d[rt.getUint8(bt + 5)]) && void 0 !== Ft ? Ft : kt.d[0],
              down: 0 !== (tt & Kt),
              bound: 0 !== (tt & Zt),
              inPlay: 0 !== (tt & Xt)
            }), bt += ft
          }
        }
      }
      return Pt
    }
  },
  42814: (tt, rt, Bt) => {
    function kt() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function St(tt) {
      return tt instanceof Uint8Array && (!kt() || !Buffer.isBuffer(tt))
    }

    function Nt(tt) {
      return tt instanceof ArrayBuffer
    }

    function gt(tt) {
      return !!kt() && Buffer.isBuffer(tt)
    }
    var Lt = Bt(42817).d,
      Yt = Bt(42825).b,
      Dt = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    rt.c = function(tt) {
      if (!St(tt) && !Nt(tt) && !gt(tt)) throw new TypeError(Dt);
      var rt = !1,
        Bt = !1;
      St(tt) ? rt = !0 : Nt(tt) && (Bt = !0, tt = new Uint8Array(tt));
      var kt, Lt, dt, xt = new Yt(tt),
        nt = xt.maxCompressedLength();
      if (rt ? (kt = new Uint8Array(nt), dt = xt.compressToBuffer(kt)) : Bt ? (kt = new ArrayBuffer(nt), Lt = new Uint8Array(kt), dt = xt.compressToBuffer(Lt)) : (kt = Buffer.alloc(nt), dt = xt.compressToBuffer(kt)), !kt.slice) {
        var Ut = new Uint8Array(Array.prototype.slice.call(kt, 0, dt));
        if (rt) return Ut;
        if (Bt) return Ut.buffer;
        throw new Error("Not implemented")
      }
      return kt.slice(0, dt)
    }
  },
  42825: (tt, rt) => {
    var Bt = new Array(15);

    function kt(tt, rt) {
      return 506832829 * tt >>> rt
    }

    function St(tt, rt) {
      return tt[rt] + (tt[rt + 1] << 8) + (tt[rt + 2] << 16) + (tt[rt + 3] << 24)
    }

    function Nt(tt, rt, Bt) {
      return tt[rt] === tt[Bt] && tt[rt + 1] === tt[Bt + 1] && tt[rt + 2] === tt[Bt + 2] && tt[rt + 3] === tt[Bt + 3]
    }

    function gt(tt, rt, Bt, kt, St) {
      return Bt <= 60 ? (kt[St] = Bt - 1 << 2, St += 1) : Bt < 256 ? (kt[St] = 240, kt[St + 1] = Bt - 1, St += 2) : (kt[St] = 244, kt[St + 1] = Bt - 1 & 255, kt[St + 2] = Bt - 1 >>> 8, St += 3),
        function(tt, rt, Bt, kt, St) {
          var Nt;
          for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
        }(tt, rt, kt, St, Bt), St + Bt
    }

    function Lt(tt, rt, Bt, kt) {
      return kt < 12 && Bt < 2048 ? (tt[rt] = 1 + (kt - 4 << 2) + (Bt >>> 8 << 5), tt[rt + 1] = 255 & Bt, rt + 2) : (tt[rt] = 2 + (kt - 1 << 2), tt[rt + 1] = 255 & Bt, tt[rt + 2] = Bt >>> 8, rt + 3)
    }

    function Yt(tt, rt, Bt, kt) {
      for (; kt >= 68;) rt = Lt(tt, rt, Bt, 64), kt -= 64;
      return kt > 64 && (rt = Lt(tt, rt, Bt, 60), kt -= 60), Lt(tt, rt, Bt, kt)
    }

    function Dt(tt, rt, Lt, Dt, dt) {
      for (var xt = 1; 1 << xt <= Lt && xt <= 14;) xt += 1;
      var nt = 32 - (xt -= 1);
      "undefined" === typeof Bt[xt] && (Bt[xt] = new Uint16Array(1 << xt));
      var Ut, Mt = Bt[xt];
      for (Ut = 0; Ut < Mt.length; Ut++) Mt[Ut] = 0;
      var it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot, jt = rt + Lt,
        Pt = rt,
        ct = rt,
        bt = !0;
      if (Lt >= 15)
        for (it = jt - 15, ft = kt(St(tt, rt += 1), nt); bt;) {
          Xt = 32, Kt = rt;
          do {
            if (Wt = ft, Qt = Xt >>> 5, Xt += 1, Kt = (rt = Kt) + Qt, rt > it) {
              bt = !1;
              break
            }
            ft = kt(St(tt, Kt), nt), Zt = Pt + Mt[Wt], Mt[Wt] = rt - Pt
          } while (!Nt(tt, rt, Zt));
          if (!bt) break;
          dt = gt(tt, ct, rt - ct, Dt, dt);
          do {
            for (wt = rt, ht = 4; rt + ht < jt && tt[rt + ht] === tt[Zt + ht];) ht += 1;
            if (rt += ht, dt = Yt(Dt, dt, wt - Zt, ht), ct = rt, rt >= it) {
              bt = !1;
              break
            }
            Mt[kt(St(tt, rt - 1), nt)] = rt - 1 - Pt, Zt = Pt + Mt[Ot = kt(St(tt, rt), nt)], Mt[Ot] = rt - Pt
          } while (Nt(tt, rt, Zt));
          if (!bt) break;
          ft = kt(St(tt, rt += 1), nt)
        }
      return ct < jt && (dt = gt(tt, ct, jt - ct, Dt, dt)), dt
    }

    function dt(tt) {
      this.array = tt
    }
    dt.prototype.maxCompressedLength = function() {
      var tt = this.array.length;
      return 32 + tt + Math.floor(tt / 6)
    }, dt.prototype.compressToBuffer = function(tt) {
      var rt, Bt = this.array,
        kt = Bt.length,
        St = 0,
        Nt = 0;
      for (Nt = function(tt, rt, Bt) {
          do {
            rt[Bt] = 127 & tt, (tt >>>= 7) > 0 && (rt[Bt] += 128), Bt += 1
          } while (tt > 0);
          return Bt
        }(kt, tt, Nt); St < kt;) Nt = Dt(Bt, St, rt = Math.min(kt - St, 65536), tt, Nt), St += rt;
      return Nt
    }, rt.b = dt
  },
  42817: (tt, rt) => {
    var Bt = [0, 255, 65535, 16777215, 4294967295];

    function kt(tt, rt, Bt, kt, St) {
      var Nt;
      for (Nt = 0; Nt < St; Nt++) Bt[kt + Nt] = tt[rt + Nt]
    }

    function St(tt, rt, Bt, kt) {
      var St;
      for (St = 0; St < kt; St++) tt[rt + St] = tt[rt - Bt + St]
    }

    function Nt(tt) {
      this.array = tt, this.pos = 0
    }
    Nt.prototype.readUncompressedLength = function() {
      for (var tt, rt, Bt = 0, kt = 0; kt < 32 && this.pos < this.array.length;) {
        if (tt = this.array[this.pos], this.pos += 1, (rt = 127 & tt) << kt >>> kt !== rt) return -1;
        if (Bt |= rt << kt, tt < 128) return Bt;
        kt += 7
      }
      return -1
    }, Nt.prototype.uncompressToBuffer = function(tt) {
      for (var rt, Nt, gt, Lt, Yt = this.array, Dt = Yt.length, dt = this.pos, xt = 0; dt < Yt.length;)
        if (rt = Yt[dt], dt += 1, 0 === (3 & rt)) {
          if ((Nt = 1 + (rt >>> 2)) > 60) {
            if (dt + 3 >= Dt) return !1;
            gt = Nt - 60, Nt = 1 + ((Nt = Yt[dt] + (Yt[dt + 1] << 8) + (Yt[dt + 2] << 16) + (Yt[dt + 3] << 24)) & Bt[gt]), dt += gt
          }
          if (dt + Nt > Dt) return !1;
          kt(Yt, dt, tt, xt, Nt), dt += Nt, xt += Nt
        } else {
          switch (3 & rt) {
            case 1:
              Nt = 4 + (rt >>> 2 & 7), Lt = Yt[dt] + (rt >>> 5 << 8), dt += 1;
              break;
            case 2:
              if (dt + 1 >= Dt) return !1;
              Nt = 1 + (rt >>> 2), Lt = Yt[dt] + (Yt[dt + 1] << 8), dt += 2;
              break;
            case 3:
              if (dt + 3 >= Dt) return !1;
              Nt = 1 + (rt >>> 2), Lt = Yt[dt] + (Yt[dt + 1] << 8) + (Yt[dt + 2] << 16) + (Yt[dt + 3] << 24), dt += 4
          }
          if (0 === Lt || Lt > xt) return !1;
          St(tt, xt, Lt, Nt), xt += Nt
        } return !0
    }, rt.d = Nt
  },
  41596: tt => {
    tt.exports = function(tt, rt, Bt, kt) {
      var St = self || window;
      try {
        try {
          var Nt;
          try {
            Nt = new St.Blob([tt])
          } catch (Dt) {
            (Nt = new(St.BlobBuilder || St.WebKitBlobBuilder || St.MozBlobBuilder || St.MSBlobBuilder)).append(tt), Nt = Nt.getBlob()
          }
          var gt = St.URL || St.webkitURL,
            Lt = gt.createObjectURL(Nt),
            Yt = new St[rt](Lt, Bt);
          return gt.revokeObjectURL(Lt), Yt
        } catch (Dt) {
          return new St[rt]("data:application/javascript,".concat(encodeURIComponent(tt)), Bt)
        }
      } catch (Dt) {
        if (!kt) throw Error("Inline worker is not supported");
        return new St[rt](kt, Bt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);