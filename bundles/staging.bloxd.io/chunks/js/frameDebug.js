export const id = 44;
export const ids = [44];
export const modules = {
  42215: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => RV,
      l: () => dV,
      m: () => KV,
      q: () => XV,
      t: () => jV,
      x: () => fV,
      z: () => LV
    });
    var kV = FV(2423);
    let iV = !1;
    const lV = [];

    function fV(VV) {
      if (VV !== iV) {
        iV = VV;
        for (const VV of lV) VV()
      }
    }

    function KV(VV) {
      lV.push(VV)
    }

    function yV() {
      return iV
    }
    const IV = new Set;

    function dV() {
      for (const VV of IV) VV()
    }

    function XV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }
    let MV = null;

    function LV(VV) {
      MV = VV
    }

    function jV() {
      null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
    }

    function RV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return iV || (0, kV.isTextEntry)(VV)
    }
  },
  12951: (VV, GV, FV) => {
    function kV(VV, GV) {
      return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(GV * VV.length))]
    }

    function iV(VV) {
      return VV.toFixed(1)
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    })
  },
  65237: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FIRST_SUMMARIES_FOR_MS: () => sV,
      FIRST_SUMMARY_MS: () => xV,
      FrameDebugLog: () => kG,
      OUTLIER_BURST: () => zV,
      OUTLIER_MS: () => NV,
      OUTLIER_REFILL_MS: () => bV,
      SUMMARY_MS: () => nV,
      startFrameDebug: () => lG
    });
    var kV = FV(7867),
      iV = FV(7854),
      lV = FV(12951),
      fV = FV(1754),
      KV = FV(7724),
      yV = FV(1428),
      IV = FV(1422),
      dV = FV(1766),
      XV = FV(27),
      MV = FV(44273);
    const LV = 9e4;

    function jV(VV) {
      requestAnimationFrame((() => {
        setTimeout(VV, 0)
      }))
    }

    function RV(VV) {
      return performance.getEntriesByName(VV, "mark").map((VV => VV.startTime))
    }

    function eV(VV) {
      return function(VV) {
        if (VV.length <= 70) return VV;
        const GV = Math.floor(33.5);
        return `${VV.slice(0,GV)}...${VV.slice(VV.length-(67-GV))}`
      }(VV.replace(/^https?:\/\//, ""))
    }

    function gV(VV) {
      return {
        source: (0, dV.t)(VV.sourceURL, 1 / 0),
        invoker: (0, dV.n)(VV.invoker, VV.invokerType, 1 / 0)
      }
    }

    function YV(VV) {
      const {
        source: GV,
        invoker: FV
      } = gV(VV), kV = [VV.invokerType || "-"];
      FV !== GV && kV.push(eV(FV)), kV.push(`src ${""===GV?"-":eV(GV)}`), VV.sourceCharPosition >= 0 && kV.push(`@${VV.sourceCharPosition}`);
      const iV = (0, dV.j)(VV.sourceFunctionName).slice(0, 70);
      return "" !== iV && kV.push(`fn ${iV}`), kV.join(" ")
    }

    function wV(VV) {
      const {
        source: GV,
        invoker: FV
      } = gV(VV);
      return [VV.invokerType, FV, GV, VV.sourceFunctionName, VV.sourceCharPosition].join("\n")
    }

    function oV(VV, GV) {
      const FV = GV.startTime + GV.duration;
      return FV > VV.joinMs && FV <= VV.untilMs && (null === VV.endedAtMs || GV.startTime <= VV.endedAtMs)
    }
    class OV {
      constructor(VV) {
        var GV, FV;
        this.deps = VV, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const VV = this.window;
          if (null === VV) return;
          VV.endedAtMs = performance.now();
          const GV = () => {
            this.window === VV && this.close()
          };
          VV.timer = setTimeout(GV, 15e3), this.afterNextFrame(GV)
        }, this.marks = null !== (GV = VV.marks) && void 0 !== GV ? GV : RV, this.afterNextFrame = null !== (FV = VV.afterNextFrame) && void 0 !== FV ? FV : jV
      }
      onEntry(VV) {
        const GV = VV.startTime + VV.duration,
          FV = this.window,
          kV = this.cutWindow,
          iV = this.loggedWindow;
        if (null !== kV && oV(kV, VV) ? this.addToWindow(kV, VV) : null !== FV && oV(FV, VV) ? this.addToWindow(FV, VV) : null !== iV && oV(iV, VV) && iV.lateFrames < 3 && (iV.lateFrames++, this.logLateFrame(iV, VV)), Math.max(VV.blockingDuration, (0, dV.r)(VV)) < 1e3) return;
        const lV = this.marks(MV.f)[0];
        void 0 === lV || GV <= lV || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(VV)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(VV) {
        var GV;
        const FV = null !== (GV = this.marks(MV.f).at(-1)) && void 0 !== GV ? GV : VV;
        if (FV === this.lastOpenedJoinMs) return;
        const kV = this.window;
        this.open(FV, VV, !1), null !== kV && (clearTimeout(kV.timer), kV.untilMs = FV, this.cutWindow = kV, this.deps.drain(), this.cutWindow = null, this.logWindow(kV, "cut by join"))
      }
      playable(VV) {
        const GV = this.window;
        if (null === GV || null !== GV.firstView || null !== GV.endedAtMs) return;
        const FV = this.marks(MV.d).at(-1);
        this.setFirstView(GV, void 0 !== FV && FV > GV.joinMs ? {
          atMs: FV,
          anchor: "mark"
        } : {
          atMs: VV,
          anchor: "playable event"
        }, VV)
      }
      lateStart(VV) {
        const GV = this.marks(MV.f).at(-1);
        if (void 0 === GV || GV === this.lastOpenedJoinMs || VV - GV >= LV) return;
        const FV = this.open(GV, VV, !0),
          kV = this.marks(MV.d).at(-1);
        void 0 !== kV && kV > GV && this.setFirstView(FV, {
          atMs: kV,
          anchor: "mark"
        }, VV)
      }
      hide() {
        const VV = this.window;
        null === VV || VV.hiddenLogged || (VV.hiddenLogged = !0, this.deps.drain(), this.logWindow(VV, "so far, tab hidden"))
      }
      open(VV, GV, FV) {
        this.lastOpenedJoinMs = VV;
        const kV = {
          joinMs: VV,
          lateStart: FV,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, VV + LV - GV)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = kV, kV
      }
      setFirstView(VV, GV, FV) {
        VV.firstView = GV, clearTimeout(VV.timer);
        const kV = Math.min(GV.atMs + 2e4, VV.joinMs + LV);
        VV.timer = setTimeout(this.timedOut, Math.max(0, kV - FV))
      }
      addToWindow(VV, GV) {
        VV.frames++, VV.durationMs += GV.duration, VV.blockingMs += GV.blockingDuration, VV.scriptMs += (0, dV.r)(GV);
        for (const FV of GV.scripts) {
          const GV = wV(FV),
            kV = VV.keys.get(GV);
          void 0 !== kV ? (kV.ms += FV.duration, kV.count++) : VV.keys.size < 64 ? VV.keys.set(GV, {
            ms: FV.duration,
            count: 1,
            names: YV(FV)
          }) : VV.otherMs += FV.duration
        }
      }
      close() {
        this.deps.drain();
        const VV = this.window;
        null !== VV && (this.window = null, clearTimeout(VV.timer), this.logWindow(VV, null), this.loggedWindow = VV)
      }
      logLateFrame(VV, GV) {
        this.deps.log(`join late frame (window from ${Math.round(VV.joinMs)} ms): ${Math.round(GV.duration)} ms at ${Math.round(GV.startTime)} ms, blocking ${Math.round(GV.blockingDuration)}, script ${Math.round((0,dV.r)(GV))}`);
        const FV = [...GV.scripts].sort(((VV, GV) => GV.duration - VV.duration))[0];
        void 0 !== FV && this.deps.log(`join late s1 ${Math.round(FV.duration)} ms ${YV(FV)}`)
      }
      logWindow(VV, GV) {
        var FV;
        const kV = null !== (FV = VV.endedAtMs) && void 0 !== FV ? FV : performance.now(),
          iV = [null === VV.firstView ? "no first view yet" : `first view +${((VV.firstView.atMs-VV.joinMs)/1e3).toFixed(1)} s (${VV.firstView.anchor})`, `window ${((kV-VV.joinMs)/1e3).toFixed(1)} s`, `${VV.frames} frames ${Math.round(VV.durationMs)} ms, blocking ${Math.round(VV.blockingMs)}, script ${Math.round(VV.scriptMs)}`, `keys ${VV.keys.size} (other ${Math.round(VV.otherMs)} ms)`];
        null !== GV && iV.push(GV), this.deps.log(`join loafs${VV.lateStart?" (late start)":""}: ${iV.join(", ")}`);
        [...VV.keys.values()].sort(((VV, GV) => GV.ms - VV.ms)).slice(0, 5).forEach(((VV, GV) => {
          this.deps.log(`join s${GV+1} ${Math.round(VV.ms)} ms x${VV.count} ${VV.names}`)
        }))
      }
      logLongFrame(VV) {
        const GV = VV.startTime + VV.duration,
          FV = VV.renderStart > 0 ? GV - VV.renderStart : 0,
          kV = VV.styleAndLayoutStart > 0 ? GV - VV.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(VV.duration)} ms at ${Math.round(VV.startTime)} ms: blocking ${Math.round(VV.blockingDuration)}, script ${Math.round((0,dV.r)(VV))}, render ${Math.round(FV)}, style/layout ${Math.round(kV)}, ${VV.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...VV.scripts].sort(((VV, GV) => GV.duration - VV.duration)).slice(0, 3).forEach(((VV, GV) => {
          this.deps.log(`loaf s${GV+1} ${Math.round(VV.duration)} ms forced ${Math.round(VV.forcedStyleAndLayoutDuration)} ${YV(VV)}`)
        }))
      }
    }
    var tV = FV(1771);
    class qV {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = VV => {
          var GV;
          const FV = VV;
          this.add(FV.startTime, FV.duration, FV.blockingDuration, (0, dV.r)(FV)), null === (GV = this.listener) || void 0 === GV || GV.call(this, FV)
        }, this.onLongTask = VV => {
          this.add(VV.startTime, VV.duration, 0, 0)
        }, this.loafObserver = (0, tV.d)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, tV.d)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(VV) {
        this.listener = VV
      }
      drain() {
        var VV;
        null === (VV = this.loafObserver) || void 0 === VV || VV.takeRecords().forEach(this.onLongFrame)
      }
      add(VV, GV, FV, kV) {
        this.entries.set([VV, GV, FV, kV], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(VV, GV) {
        if (null === this.kind) return "long tasks n/a";
        let FV = 0,
          kV = 0,
          iV = 0,
          lV = 0;
        for (let KV = 0; KV < this.size; KV++) {
          const fV = 4 * KV,
            yV = this.entries[fV] + this.entries[fV + 1];
          yV > VV && yV <= GV + 2 && (FV++, kV += this.entries[fV + 1], iV += this.entries[fV + 2], lV += this.entries[fV + 3])
        }
        const fV = "loaf" === this.kind && FV > 0 ? ` (blocking ${iV.toFixed(0)}, script ${lV.toFixed(0)})` : "";
        return `${FV} ${this.kind} ${kV.toFixed(0)} ms${fV}`
      }
    }
    var AV = FV(44317);
    const TV = 1e4;

    function cV(VV) {
      return Math.round(VV).toString()
    }

    function pV(VV, GV) {
      return VV < 0 ? "not yet" : VV < GV ? "before the join" : `+${((VV-GV)/1e3).toFixed(1)} s`
    }
    let aV = !1,
      BV = null;

    function mV(VV, GV, FV) {
      (0, fV.l)("frame", function(VV, GV, FV, kV, iV) {
        const lV = FV.textureMs - GV.textureMs,
          fV = FV.rasterMs - GV.rasterMs,
          KV = FV.encodeMs - GV.encodeMs,
          yV = FV.modelMs - GV.modelMs,
          IV = FV.pageDraws - GV.pageDraws,
          dV = FV.modelPageDraws - GV.modelPageDraws;
        return `icons ${VV} (${pV(iV,kV)}): page ${IV+dV} drawn (models ${dV}), ${cV(lV+fV+KV+yV)} ms main thread (textures ${cV(lV)}, raster ${cV(fV)}, encode ${cV(KV)}, models ${cV(yV)}), longest piece ${cV(FV.maxMs)} ms; worker ${FV.workerDraws-GV.workerDraws} drawn, asked ${pV(FV.workerAskedMs,kV)}, started ${pV(FV.workerStartedMs,kV)}`
      }(VV, GV, (0, AV.d)(), FV, performance.now()))
    }
    var DV = FV(12943),
      CV = FV(42215);
    const UV = 250,
      JV = 40,
      EV = 240,
      uV = "ChatInput";
    let rV = !1;

    function ZV(VV) {
      let GV = 0;
      return FV => {
        GV >= VV || (GV++, (0, fV.l)("frame", `${FV}${GV===VV?" (last of these lines)":""}`))
      }
    }

    function WV() {
      if (rV) return;
      rV = !0;
      const VV = ZV(JV),
        GV = ZV(JV),
        FV = ZV(EV);
      let kV = 0,
        iV = !1,
        fV = 0,
        KV = 0,
        yV = 0,
        IV = 0,
        dV = null;

      function XV() {
        null !== dV && (clearTimeout(dV), dV = null), 0 !== yV && (FV(`chat keys ${yV} in ${(0,lV.b)(performance.now()-IV)} ms from ${(0,lV.b)(IV)} ms`), yV = 0, KV++)
      }

      function MV() {
        let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        kV = performance.now(), iV = !1, fV = 0, KV = 0, VV(`chat ${GV?"already open":"opened"} at ${(0,lV.b)(kV)} ms`)
      }(0, CV.m)((() => {
        (0, CV.d)() ? MV(): function() {
          XV();
          const VV = performance.now();
          GV(`chat closed (${iV?"sent":"not sent"}) at ${(0,lV.b)(VV)} ms: open ${(0,lV.b)(VV-kV)} ms, ${fV} keys in ${KV} batches`)
        }()
      })), (0, CV.q)((() => {
        (0, CV.d)() && (iV = !0)
      })), document.addEventListener("input", (VV => {
        (0, CV.d)() && VV.target instanceof HTMLElement && VV.target.classList.contains(uV) && (fV++, 0 === yV && (IV = performance.now(), dV = setTimeout(XV, UV)), yV++)
      }), {
        capture: !0,
        passive: !0
      }), (0, CV.d)() && MV(!0)
    }
    var vV = FV(55223),
      SV = FV(54027);
    class PV {
      constructor() {
        this.source = null, this.now = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = 0, this.hidden = new vV.b, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(VV) {
        this.source = VV
      }
      start(VV) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = VV
      }
      take(VV) {
        var GV;
        const FV = [];
        if (!0 === (null === (GV = this.source) || void 0 === GV ? void 0 : GV.call(this, this.now)) && (kV = this.now, iV = this.before, kV.chunksReceived !== iV.chunksReceived || kV.chunksCancelled !== iV.chunksCancelled || kV.chunksStored !== iV.chunksStored || kV.jobsSent !== iV.jobsSent || kV.jobsDone !== iV.jobsDone || kV.jobsInFlight !== iV.jobsInFlight || kV.workersLive !== iV.workersLive || kV.workersRetired !== iV.workersRetired)) {
          FV.push(function(VV, GV) {
            const FV = [`chunks +${(0,SV.e)(VV.chunksReceived,GV.chunksReceived)} got`, `+${(0,SV.e)(VV.chunksCancelled,GV.chunksCancelled)} cancelled`];
            VV.chunksStored >= 0 && FV.push(`${VV.chunksStored} stored`);
            const kV = `jobs +${(0,SV.e)(VV.jobsSent,GV.jobsSent)} sent, +${(0,SV.e)(VV.jobsDone,GV.jobsDone)} done, ${VV.jobsInFlight} in flight`;
            return `${FV.join(", ")}; ${kV}; workers ${VV.workersLive} live, ${VV.workersRetired} retired`
          }(this.now, this.before));
          const VV = this.before;
          this.before = this.now, this.now = VV
        }
        var kV, iV;
        const lV = this.hidden.totals(VV),
          fV = lV.changes - this.hiddenBefore.changes,
          KV = lV.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((fV > 0 || KV > 0) && (FV.push((0, vV.d)({
            changes: fV,
            hiddenMs: KV
          })), this.hiddenBefore = lV), 0 === FV.length) return null;
        const yV = `load ${Math.round((VV-this.lastMs)/1e3)}s: ${FV.join("; ")}`;
        return this.lastMs = VV, yV
      }
    }
    class HV {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(VV, GV, FV) {
        this.count++, "paced" === VV ? this.paced++ : "skipped" === VV && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = GV, this.longestAhead = FV)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const VV = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${VV} other, longest ${this.longest} in ${(0,lV.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const nV = 2e4,
      xV = 5e3,
      sV = 6e4,
      NV = 250,
      zV = 10,
      bV = 6e4,
      hV = 8192;

    function QV(VV) {
      return VV.mainMs = 0, VV.renderMs = 0, VV.ticks = 0, VV.tickMs = 0, VV.rafs = 0, VV.pendingBefore = -1, VV.pendingMax = -1, VV.pendingAfter = -1, VV
    }

    function VG() {
      return QV({})
    }
    class GG {
      constructor() {
        this.intervals = new Float64Array(hV), this.totals = VG(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new HV, this.shown = 0, this.dropped = 0
      }
      reset() {
        QV(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function FG() {
      var VV, GV;
      const FV = IV.f.stack();
      return [null !== (VV = null === (GV = (0, KV.d)(FV)) || void 0 === GV ? void 0 : GV.toLowerCase()) && void 0 !== VV ? VV : null, (0, yV.x)(FV)].filter((VV => null !== VV)).join("+") || "none"
    }
    class kG {
      constructor() {
        this.longTasks = new qV, this.loafScripts = function(VV, GV) {
          const FV = new OV({
            openMenus: GV,
            log: VV => {
              (0, fV.l)("frame", VV)
            },
            drain: () => {
              VV.drain()
            }
          });
          return "loaf" !== VV.kind || (VV.listen((VV => {
            FV.onEntry(VV)
          })), XV.i.subscribe("gameJoined", (() => {
            FV.joined(performance.now())
          })), XV.i.subscribe("gamePlayable", (() => {
            FV.playable(performance.now())
          })), (0, fV.y)((() => {
            FV.hide()
          })), FV.lateStart(performance.now())), FV
        }(this.longTasks, FG), this.summary = new GG, this.current = VG(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = zV, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new PV, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (VV, GV, FV, iV, lV, fV) => {
          this.ahead = VV.headerWord(kV.S.Pacing) & kV.ib.AheadMask, this.frame(GV, FV, iV, lV, VV.headerWord(kV.S.RenderUs) / 1e3, VV.headerWord(kV.S.TicksRun), fV, VV.headerWord(kV.S.RenderPending))
        }, this.wasmPeekPaced = VV => {
          const GV = performance.now();
          this.frame(GV, GV, "paced", VV, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (VV, GV, FV) => {
          this.frame(VV, GV, "drawn", FV, GV - VV, 0, 0, -1)
        }, this.jsTick = VV => {
          this.current.mainMs += VV, this.current.ticks++, this.current.tickMs += VV
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const VV = performance.now();
          let GV = 0;
          for (const FV of this.waiting) {
            if (FV.dueMs > VV) {
              this.waiting[GV++] = FV;
              continue
            }
            const kV = [`long frame ${(0,lV.b)(FV.intervalMs)} ms ending at ${(0,lV.b)(FV.endMs)} ms: main ${(0,lV.b)(FV.mainMs)} (render ${(0,lV.b)(FV.renderMs)}, ${FV.ticks} ticks ${(0,lV.b)(FV.tickMs)}), outside ${(0,lV.b)(FV.intervalMs-FV.mainMs)}`, `${FV.rafs} rafs`];
            FV.pendingBefore >= 0 && kV.push(`pending ${FV.pendingBefore} -> ${FV.pendingAfter} (max ${FV.pendingMax})`), kV.push(this.longTasks.describe(FV.endMs - FV.intervalMs, FV.endMs)), (0, fV.l)("frame", kV.join("; "))
          }
          this.waiting.length = GV, GV > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - VV))
        }, this.flush = () => {
          this.flushTimer = null;
          const VV = performance.now(),
            GV = Math.round((VV - this.lastFlushMs) / 1e3);
          this.lastFlushMs = VV, this.scheduleFlush();
          if (this.logSummary(GV) || this.inGameSinceFlush) {
            const GV = this.loadLine.take(VV);
            null !== GV && (0, fV.l)("frame", GV)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(VV, GV) {
        var FV;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, fV.l)("frame", `start: ${VV} client, ${GV}, dpr ${window.devicePixelRatio}, long tasks ${null!==(FV=this.longTasks.kind)&&void 0!==FV?FV:"n/a"}; a summary each ${nV/1e3} s in game (${xV/1e3} s for the first ${sV/1e3} s), outliers over ${NV} ms`)
      }
      setLoadCounts(VV) {
        this.loadLine.setSource(VV)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const VV = performance.now() - this.startedMs < sV;
        this.flushTimer = setTimeout(this.flush, VV ? xV : nV)
      }
      frame(VV, GV, FV, kV, lV, fV, KV, yV) {
        if (!kV) return this.restart(), void(this.lastPending = yV);
        const IV = this.current;
        (0, iV.c)(FV) ? (this.lastDrawnStartMs >= 0 && (IV.pendingAfter = this.lastPending, this.closeInterval(VV - this.lastDrawnStartMs, VV)), this.lastDrawnStartMs = VV, QV(IV).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(FV, GV - this.lastDrawnStartMs, this.ahead), IV.mainMs += GV - VV, IV.renderMs += lV, IV.ticks += fV, IV.tickMs += KV, IV.pendingMax = Math.max(IV.pendingMax, yV), this.lastPending = yV, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, yV)
      }
      closeInterval(VV, GV) {
        const FV = this.summary,
          kV = this.current;
        FV.frames < hV && (FV.intervals[FV.frames] = VV), FV.frames++, FV.maxMs = Math.max(FV.maxMs, VV), (0, DV.s)(VV);
        const iV = FV.totals;
        iV.mainMs += kV.mainMs, iV.renderMs += kV.renderMs, iV.ticks += kV.ticks, iV.tickMs += kV.tickMs, iV.rafs += kV.rafs, VV > 50 && FV.slow++, VV > NV && this.outlier(VV, GV)
      }
      outlier(VV, GV) {
        const FV = Math.floor((GV - this.lastRefillMs) / bV);
        FV > 0 && (this.tokens = Math.min(zV, this.tokens + FV), this.lastRefillMs += FV * bV), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: GV,
          intervalMs: VV,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(VV) {
        const GV = this.summary,
          FV = GV.totals;
        if (0 === GV.frames) return GV.undrawn.count > 0 && (0, fV.l)("frame", `${VV}s: no frames drawn, ${GV.undrawn.describe()}; pending max ${FV.pendingMax}`), GV.undrawn.count > 0;
        const kV = GV.intervals.subarray(0, Math.min(GV.frames, hV)).sort(),
          iV = [`${GV.frames} frames, median ${(0,lV.b)((0,lV.d)(kV,.5))} p95 ${(0,lV.b)((0,lV.d)(kV,.95))} max ${(0,lV.b)(GV.maxMs)} ms, ${GV.slow} over 50, ${GV.shown+GV.dropped} over ${NV}`, `${FV.rafs} rafs, ${GV.undrawn.describe()}`, `main ${(0,lV.b)(FV.mainMs)} ms (render ${(0,lV.b)(FV.renderMs)}, ${FV.ticks} ticks ${(0,lV.b)(FV.tickMs)})`];
        return FV.pendingMax >= 0 && iV.push(`pending max ${FV.pendingMax}`), this.ahead >= 0 && iV.push(`${this.ahead} frames ahead`), iV.push(`outliers ${GV.shown} logged, ${GV.dropped} dropped`), this.loafScripts.dropped > 0 && iV.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, fV.l)("frame", `${VV}s: ${iV.join("; ")}`), !0
      }
    }
    let iG = null;

    function lG(VV, GV) {
      return iG ??= new kG, (0, DV.E)(GV.split(",", 1)[0]), aV || (aV = !0, XV.i.subscribe("gameJoined", (() => {
        null !== BV && (clearTimeout(BV), BV = null)
      })), XV.i.subscribe("gamePlayable", (() => {
        const VV = (0, AV.g)();
        null !== VV ? (mV("at playable", VV.atJoin, VV.joinedMs), BV = setTimeout((() => {
          BV = null, mV(TV / 1e3 + " s after playable", VV.atJoin, VV.joinedMs)
        }), TV)) : (0, fV.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, DV.H)(), WV(), iG.start(VV, GV), iG
    }
  },
  12943: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => jV,
      E: () => BV,
      H: () => LV,
      d: () => eV,
      e: () => RV,
      i: () => oV,
      j: () => JV,
      m: () => gV,
      o: () => DV,
      r: () => UV,
      s: () => AV,
      w: () => YV,
      x: () => wV
    });
    var kV = FV(27),
      iV = FV(12947),
      lV = FV(12951),
      fV = FV(1754);
    const KV = 40;
    let yV = !1,
      IV = null,
      dV = null,
      XV = 0;

    function MV() {
      let VV = 0;
      return GV => {
        VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
      }
    }

    function LV() {
      if (XV = 0, yV) return;
      yV = !0, document.hidden && (IV = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (IV = performance.now(), dV = null) : dV = performance.now()
      }));
      const VV = MV();
      kV.i.subscribe("cameraZoomSet", (GV => {
        0 === XV && GV > 0 ? VV(`zoom left first person (to ${GV.toFixed(1)})`) : XV > 0 && 0 === GV && VV("zoom back to first person"), XV = GV
      }));
      const GV = MV(),
        FV = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [iV, lV] of Object.entries(FV)) kV.i.subscribe(iV, (() => {
        GV(`emote wheel asked for (${lV})`)
      }))
    }

    function jV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `${VV} prewarm ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function RV(VV, GV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `chat effect prewarm scope ${VV}, worn in the room: [${GV.join(", ")}], at ${(0,lV.b)(performance.now())} ms`)
    }

    function eV(VV, GV, FV) {
      if ((0, fV.o)("frame")) {
        const kV = "menu" === FV ? "for the menu's tiles" : "for a player present";
        (0, fV.l)("frame", `chat effect prewarm drew ${VV} ${kV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
      }
    }

    function gV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel drawn closed (opacity ${FV}) ${VV} after ${Math.round(GV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function YV(VV, GV, FV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm ${VV} ${GV} after ${Math.round(FV)} ms, at ${(0,lV.b)(performance.now())} ms`)
    }

    function wV(VV) {
      (0, fV.o)("frame") && (0, fV.l)("frame", `join wait prewarm off (${VV}), at ${(0,lV.b)(performance.now())} ms`)
    }

    function oV() {
      (0, fV.o)("frame") && (0, fV.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,lV.b)(performance.now())} ms`)
    }
    const OV = 1e3,
      tV = 5e3,
      qV = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function AV(VV) {
      var GV;
      qV.watching && (qV.frames++, qV.longestMs = Math.max(qV.longestMs, VV), null !== (GV = pV) && void 0 !== GV && GV.tailOver && CV())
    }
    let TV = "unknown",
      cV = null,
      pV = null,
      aV = 0;

    function BV(VV) {
      TV = VV
    }

    function mV(VV) {
      return VV.join(",")
    }

    function DV(VV, GV) {
      cV = {
        atMs: performance.now(),
        by: VV,
        slots: mV(GV)
      }
    }

    function CV() {
      var VV;
      const GV = pV;
      if (null === GV) return;
      pV = null, null !== GV.timer && clearTimeout(GV.timer);
      const {
        longestMs: FV,
        frames: kV
      } = qV;
      qV.watching = !1;
      const iV = performance.now(),
        yV = null !== (VV = GV.closedMs) && void 0 !== VV ? VV : iV,
        IV = `to ${Math.round(iV-yV)} ms after its close ${Math.round(yV-GV.openedMs)} ms in`,
        dV = 0 === kV ? "no drawn frames counted" : `longest frame ${(0,lV.b)(FV)} ms of ${kV}`;
      aV++, (0, fV.l)("frame", `${GV.text}; ${dV} ${IV}${aV===KV?" (last of these lines)":""}`)
    }

    function UV(VV, GV, FV) {
      if (null !== pV && null === pV.closedMs) return;
      if (CV(), !(0, fV.o)("frame") || aV >= KV) return;
      const kV = performance.now(),
        yV = (0, iV.b)(),
        XV = [`emote wheel opened (${VV}) at ${(0,lV.b)(kV)} ms`];
      null === cV ? XV.push("never drawn before", null === yV ? "no render loss" : "a render loss before") : XV.push(`last drawn ${Math.round(kV-cV.atMs)} ms before (${cV.by})`, cV.slots === mV(GV) ? "slots same" : "slots changed", null !== yV && yV >= cV.atMs ? "a render loss since" : "no render loss since"), XV.push(FV ? "face drawn afresh" : "face same", function(VV) {
        return null === IV ? "page not hidden since the frame topic started" : null === dV ? `page hidden ${Math.round(VV-IV)} ms before, not shown since` : `page last hidden ${Math.round(VV-IV)} ms before (for ${Math.round(dV-IV)} ms)`
      }(kV), `backend ${TV}`), pV = {
        openedMs: kV,
        closedMs: null,
        tailOver: !1,
        text: XV.join(", "),
        timer: null
      }, qV.longestMs = 0, qV.frames = 0, qV.watching = !0
    }

    function JV(VV) {
      DV("open", VV);
      const GV = pV;
      null !== GV && null === GV.closedMs && (GV.closedMs = performance.now(), GV.timer = setTimeout((() => {
        GV.tailOver = !0, GV.timer = setTimeout(CV, tV)
      }), OV))
    }
  },
  7724: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => MV,
      d: () => IV,
      h: () => LV
    });
    var kV = FV(2429),
      iV = FV(1428);
    const lV = 300,
      fV = 2e3,
      KV = 500,
      yV = 40;

    function IV(VV) {
      const GV = VV.findLast((VV => "dialog" !== VV.kind));
      return void 0 === GV ? null : (0, iV.t)(GV)
    }

    function dV(VV) {
      const GV = (null !== VV && void 0 !== VV ? VV : "").trim().replace(/[\s=,:]+/g, ".").slice(0, yV);
      return "" === GV ? "-" : GV
    }

    function XV(VV) {
      return VV ? "1" : "0"
    }

    function MV(VV) {
      const GV = new Map;
      let FV = 0,
        kV = VV.everythingMenu(),
        iV = VV.inGameMenu(),
        yV = "inventory" === iV && VV.chestOpen(),
        IV = null,
        MV = !1;
      const LV = kV => {
        VV.defer((() => {
          (GV => {
            if (!MV) {
              if (FV === lV) return MV = !0, void VV.log(`menu line cap reached: ${lV} lines logged this page load`);
              FV++, VV.log(GV)
            }
          })(`${kV} ${function(VV,GV){const FV=[...VV].filter((VV=>{let[,FV]=VV;return GV-FV<=fV})).sort(((VV,GV)=>GV[1]-VV[1])).map((VV=>{let[FV,kV]=VV;return`
            $ {
              FV
            }: $ {
              Math.max(0, Math.round(GV - kV))
            }
            `}));return FV.length>0?`
            recent = $ {
              FV.join(",")
            }
            `:"via=programmatic"}(GV,VV.now())} ${(()=>{const GV=VV.page();return`locked=${XV(GV.locked)} hidden=${XV(GV.hidden)} focus=${XV(GV.focused)}`})()}`)
        }))
      };
      return {
        signal: FV => {
          GV.set(FV, VV.now())
        },
        everythingMenuChanged: VV => {
          const GV = kV;
          kV = VV, null === GV && null !== VV ? LV(`menu open name=${dV(VV)}`) : null !== GV && null === VV && LV(`menu close name=${dV(GV)}`)
        },
        inGameMenuChanged: GV => {
          const FV = iV;
          if (iV = GV, "inventory" === GV) return void(yV = VV.chestOpen() || null !== IV && VV.now() - IV <= KV);
          const kV = "inventory" === FV && (yV || VV.chestOpen());
          yV = !1, kV && LV(`chest close to=${dV(GV)} menu=${dV(VV.everythingMenu())} alive=${XV(VV.alive())}`)
        },
        chestToggled: FV => {
          if (!FV) return void GV.set("serverClose", VV.now());
          IV = VV.now();
          LV(`chest open again=${XV("inventory"===iV)}`)
        }
      }
    }

    function LV(VV) {
      return "Escape" === VV.key ? "escape" : (0, kV.e)(VV.target) ? null : "Tab" === VV.key ? "tab" : "key"
    }
  },
  55223: (VV, GV, FV) => {
    function kV(VV) {
      return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    });
    class iV {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(VV) {
        this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(VV) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? VV - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44317: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      g: () => LV,
      h: () => dV,
      l: () => XV,
      m: () => yV,
      n: () => IV,
      r: () => KV
    });
    var kV = FV(1754),
      iV = FV(27);
    const lV = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function fV() {
      return (0, kV.o)("frame")
    }

    function KV(VV, GV) {
      if (!fV()) return GV();
      const FV = performance.now();
      try {
        return GV()
      } finally {
        const GV = performance.now() - FV;
        lV[VV] += GV, lV.maxMs = Math.max(lV.maxMs, GV)
      }
    }

    function yV(VV) {
      fV() && (VV ? lV.modelPageDraws++ : lV.pageDraws++)
    }

    function IV() {
      fV() && lV.workerDraws++
    }

    function dV() {
      fV() && lV.workerAskedMs < 0 && (lV.workerAskedMs = performance.now())
    }

    function XV() {
      fV() && lV.workerStartedMs < 0 && (lV.workerStartedMs = performance.now())
    }
    let MV = null;

    function LV() {
      return MV
    }

    function jV() {
      return {
        ...lV
      }
    }
    iV.i.subscribe("gameJoined", (() => {
      fV() && (lV.maxMs = 0, MV = {
        atJoin: jV(),
        joinedMs: performance.now()
      })
    }))
  },
  12947: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      e: () => iV
    });
    let kV = null;

    function iV() {
      kV = performance.now()
    }

    function lV() {
      return kV
    }
  },
  44273: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => kV
    });
    const kV = "bloxd-wasm-joined",
      iV = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);