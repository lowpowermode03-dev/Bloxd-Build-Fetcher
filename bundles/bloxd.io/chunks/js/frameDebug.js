export const id = 44;
export const ids = [44];
export const modules = {
  42293: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => GF,
      i: () => NF,
      k: () => pF,
      o: () => rF,
      q: () => JF,
      s: () => ZF,
      v: () => CF
    });
    var EF = yF(2378);
    let VF = !1;
    const UF = [];

    function ZF(FF) {
      if (FF !== VF) {
        VF = FF;
        for (const FF of UF) FF()
      }
    }

    function pF(FF) {
      UF.push(FF)
    }

    function uF() {
      return VF
    }
    const HF = new Set;

    function NF() {
      for (const FF of HF) FF()
    }

    function rF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }
    let AF = null;

    function CF(FF) {
      AF = FF
    }

    function JF() {
      null !== AF ? AF() : console.warn("Chat button tapped with no chat box mounted")
    }

    function GF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return VF || (0, EF.isTextEntry)(FF)
    }
  },
  12905: (FF, LF, yF) => {
    function EF(FF, LF) {
      return 0 === FF.length ? 0 : FF[Math.min(FF.length - 1, Math.floor(LF * FF.length))]
    }

    function VF(FF) {
      return FF.toFixed(1)
    }
    yF.d(LF, {
      b: () => VF,
      f: () => EF
    })
  },
  65318: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      FIRST_SUMMARIES_FOR_MS: () => jF,
      FIRST_SUMMARY_MS: () => OF,
      FrameDebugLog: () => EL,
      OUTLIER_BURST: () => xF,
      OUTLIER_MS: () => YF,
      OUTLIER_REFILL_MS: () => TF,
      SUMMARY_MS: () => lF,
      startFrameDebug: () => UL
    });
    var EF = yF(7760),
      VF = yF(7747),
      UF = yF(12905),
      ZF = yF(1669),
      pF = yF(7630),
      uF = yF(1325),
      HF = yF(1309),
      NF = yF(1693),
      rF = yF(22),
      AF = yF(44381);
    const CF = 9e4;

    function JF(FF) {
      requestAnimationFrame((() => {
        setTimeout(FF, 0)
      }))
    }

    function GF(FF) {
      return performance.getEntriesByName(FF, "mark").map((FF => FF.startTime))
    }

    function eF(FF) {
      return function(FF) {
        if (FF.length <= 70) return FF;
        const LF = Math.floor(33.5);
        return `${FF.slice(0,LF)}...${FF.slice(FF.length-(67-LF))}`
      }(FF.replace(/^https?:\/\//, ""))
    }

    function bF(FF) {
      return {
        source: (0, NF.m)(FF.sourceURL, 1 / 0),
        invoker: (0, NF.g)(FF.invoker, FF.invokerType, 1 / 0)
      }
    }

    function vF(FF) {
      const {
        source: LF,
        invoker: yF
      } = bF(FF), EF = [FF.invokerType || "-"];
      yF !== LF && EF.push(eF(yF)), EF.push(`src ${""===LF?"-":eF(LF)}`), FF.sourceCharPosition >= 0 && EF.push(`@${FF.sourceCharPosition}`);
      const VF = (0, NF.f)(FF.sourceFunctionName).slice(0, 70);
      return "" !== VF && EF.push(`fn ${VF}`), EF.join(" ")
    }

    function QF(FF) {
      const {
        source: LF,
        invoker: yF
      } = bF(FF);
      return [FF.invokerType, yF, LF, FF.sourceFunctionName, FF.sourceCharPosition].join("\n")
    }

    function MF(FF, LF) {
      const yF = LF.startTime + LF.duration;
      return yF > FF.joinMs && yF <= FF.untilMs && (null === FF.endedAtMs || LF.startTime <= FF.endedAtMs)
    }
    class wF {
      constructor(FF) {
        var LF, yF;
        this.deps = FF, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const FF = this.window;
          if (null === FF) return;
          FF.endedAtMs = performance.now();
          const LF = () => {
            this.window === FF && this.close()
          };
          FF.timer = setTimeout(LF, 15e3), this.afterNextFrame(LF)
        }, this.marks = null !== (LF = FF.marks) && void 0 !== LF ? LF : GF, this.afterNextFrame = null !== (yF = FF.afterNextFrame) && void 0 !== yF ? yF : JF
      }
      onEntry(FF) {
        const LF = FF.startTime + FF.duration,
          yF = this.window,
          EF = this.cutWindow,
          VF = this.loggedWindow;
        if (null !== EF && MF(EF, FF) ? this.addToWindow(EF, FF) : null !== yF && MF(yF, FF) ? this.addToWindow(yF, FF) : null !== VF && MF(VF, FF) && VF.lateFrames < 3 && (VF.lateFrames++, this.logLateFrame(VF, FF)), Math.max(FF.blockingDuration, (0, NF.l)(FF)) < 1e3) return;
        const UF = this.marks(AF.f)[0];
        void 0 === UF || LF <= UF || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(FF)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(FF) {
        var LF;
        const yF = null !== (LF = this.marks(AF.f).at(-1)) && void 0 !== LF ? LF : FF;
        if (yF === this.lastOpenedJoinMs) return;
        const EF = this.window;
        this.open(yF, FF, !1), null !== EF && (clearTimeout(EF.timer), EF.untilMs = yF, this.cutWindow = EF, this.deps.drain(), this.cutWindow = null, this.logWindow(EF, "cut by join"))
      }
      playable(FF) {
        const LF = this.window;
        if (null === LF || null !== LF.firstView || null !== LF.endedAtMs) return;
        const yF = this.marks(AF.b).at(-1);
        this.setFirstView(LF, void 0 !== yF && yF > LF.joinMs ? {
          atMs: yF,
          anchor: "mark"
        } : {
          atMs: FF,
          anchor: "playable event"
        }, FF)
      }
      lateStart(FF) {
        const LF = this.marks(AF.f).at(-1);
        if (void 0 === LF || LF === this.lastOpenedJoinMs || FF - LF >= CF) return;
        const yF = this.open(LF, FF, !0),
          EF = this.marks(AF.b).at(-1);
        void 0 !== EF && EF > LF && this.setFirstView(yF, {
          atMs: EF,
          anchor: "mark"
        }, FF)
      }
      hide() {
        const FF = this.window;
        null === FF || FF.hiddenLogged || (FF.hiddenLogged = !0, this.deps.drain(), this.logWindow(FF, "so far, tab hidden"))
      }
      open(FF, LF, yF) {
        this.lastOpenedJoinMs = FF;
        const EF = {
          joinMs: FF,
          lateStart: yF,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, FF + CF - LF)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = EF, EF
      }
      setFirstView(FF, LF, yF) {
        FF.firstView = LF, clearTimeout(FF.timer);
        const EF = Math.min(LF.atMs + 2e4, FF.joinMs + CF);
        FF.timer = setTimeout(this.timedOut, Math.max(0, EF - yF))
      }
      addToWindow(FF, LF) {
        FF.frames++, FF.durationMs += LF.duration, FF.blockingMs += LF.blockingDuration, FF.scriptMs += (0, NF.l)(LF);
        for (const yF of LF.scripts) {
          const LF = QF(yF),
            EF = FF.keys.get(LF);
          void 0 !== EF ? (EF.ms += yF.duration, EF.count++) : FF.keys.size < 64 ? FF.keys.set(LF, {
            ms: yF.duration,
            count: 1,
            names: vF(yF)
          }) : FF.otherMs += yF.duration
        }
      }
      close() {
        this.deps.drain();
        const FF = this.window;
        null !== FF && (this.window = null, clearTimeout(FF.timer), this.logWindow(FF, null), this.loggedWindow = FF)
      }
      logLateFrame(FF, LF) {
        this.deps.log(`join late frame (window from ${Math.round(FF.joinMs)} ms): ${Math.round(LF.duration)} ms at ${Math.round(LF.startTime)} ms, blocking ${Math.round(LF.blockingDuration)}, script ${Math.round((0,NF.l)(LF))}`);
        const yF = [...LF.scripts].sort(((FF, LF) => LF.duration - FF.duration))[0];
        void 0 !== yF && this.deps.log(`join late s1 ${Math.round(yF.duration)} ms ${vF(yF)}`)
      }
      logWindow(FF, LF) {
        var yF;
        const EF = null !== (yF = FF.endedAtMs) && void 0 !== yF ? yF : performance.now(),
          VF = [null === FF.firstView ? "no first view yet" : `first view +${((FF.firstView.atMs-FF.joinMs)/1e3).toFixed(1)} s (${FF.firstView.anchor})`, `window ${((EF-FF.joinMs)/1e3).toFixed(1)} s`, `${FF.frames} frames ${Math.round(FF.durationMs)} ms, blocking ${Math.round(FF.blockingMs)}, script ${Math.round(FF.scriptMs)}`, `keys ${FF.keys.size} (other ${Math.round(FF.otherMs)} ms)`];
        null !== LF && VF.push(LF), this.deps.log(`join loafs${FF.lateStart?" (late start)":""}: ${VF.join(", ")}`);
        [...FF.keys.values()].sort(((FF, LF) => LF.ms - FF.ms)).slice(0, 5).forEach(((FF, LF) => {
          this.deps.log(`join s${LF+1} ${Math.round(FF.ms)} ms x${FF.count} ${FF.names}`)
        }))
      }
      logLongFrame(FF) {
        const LF = FF.startTime + FF.duration,
          yF = FF.renderStart > 0 ? LF - FF.renderStart : 0,
          EF = FF.styleAndLayoutStart > 0 ? LF - FF.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(FF.duration)} ms at ${Math.round(FF.startTime)} ms: blocking ${Math.round(FF.blockingDuration)}, script ${Math.round((0,NF.l)(FF))}, render ${Math.round(yF)}, style/layout ${Math.round(EF)}, ${FF.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...FF.scripts].sort(((FF, LF) => LF.duration - FF.duration)).slice(0, 3).forEach(((FF, LF) => {
          this.deps.log(`loaf s${LF+1} ${Math.round(FF.duration)} ms forced ${Math.round(FF.forcedStyleAndLayoutDuration)} ${vF(FF)}`)
        }))
      }
    }
    var aF = yF(1697);
    class RF {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = FF => {
          var LF;
          const yF = FF;
          this.add(yF.startTime, yF.duration, yF.blockingDuration, (0, NF.l)(yF)), null === (LF = this.listener) || void 0 === LF || LF.call(this, yF)
        }, this.onLongTask = FF => {
          this.add(FF.startTime, FF.duration, 0, 0)
        }, this.loafObserver = (0, aF.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, aF.c)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(FF) {
        this.listener = FF
      }
      drain() {
        var FF;
        null === (FF = this.loafObserver) || void 0 === FF || FF.takeRecords().forEach(this.onLongFrame)
      }
      add(FF, LF, yF, EF) {
        this.entries.set([FF, LF, yF, EF], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(FF, LF) {
        if (null === this.kind) return "long tasks n/a";
        let yF = 0,
          EF = 0,
          VF = 0,
          UF = 0;
        for (let pF = 0; pF < this.size; pF++) {
          const ZF = 4 * pF,
            uF = this.entries[ZF] + this.entries[ZF + 1];
          uF > FF && uF <= LF + 2 && (yF++, EF += this.entries[ZF + 1], VF += this.entries[ZF + 2], UF += this.entries[ZF + 3])
        }
        const ZF = "loaf" === this.kind && yF > 0 ? ` (blocking ${VF.toFixed(0)}, script ${UF.toFixed(0)})` : "";
        return `${yF} ${this.kind} ${EF.toFixed(0)} ms${ZF}`
      }
    }
    var qF = yF(44436);
    const gF = 1e4;

    function fF(FF) {
      return Math.round(FF).toString()
    }

    function tF(FF, LF) {
      return FF < 0 ? "not yet" : FF < LF ? "before the join" : `+${((FF-LF)/1e3).toFixed(1)} s`
    }
    let XF = !1,
      kF = null;

    function PF(FF, LF, yF) {
      (0, ZF.i)("frame", function(FF, LF, yF, EF, VF) {
        const UF = yF.textureMs - LF.textureMs,
          ZF = yF.rasterMs - LF.rasterMs,
          pF = yF.encodeMs - LF.encodeMs,
          uF = yF.modelMs - LF.modelMs,
          HF = yF.pageDraws - LF.pageDraws,
          NF = yF.modelPageDraws - LF.modelPageDraws;
        return `icons ${FF} (${tF(VF,EF)}): page ${HF+NF} drawn (models ${NF}), ${fF(UF+ZF+pF+uF)} ms main thread (textures ${fF(UF)}, raster ${fF(ZF)}, encode ${fF(pF)}, models ${fF(uF)}), longest piece ${fF(yF.maxMs)} ms; worker ${yF.workerDraws-LF.workerDraws} drawn, asked ${tF(yF.workerAskedMs,EF)}, started ${tF(yF.workerStartedMs,EF)}`
      }(FF, LF, (0, qF.e)(), yF, performance.now()))
    }
    var nF = yF(12889),
      IF = yF(42293);
    const DF = 250,
      WF = 40,
      KF = 240,
      cF = "ChatInput";
    let mF = !1;

    function hF(FF) {
      let LF = 0;
      return yF => {
        LF >= FF || (LF++, (0, ZF.i)("frame", `${yF}${LF===FF?" (last of these lines)":""}`))
      }
    }

    function zF() {
      if (mF) return;
      mF = !0;
      const FF = hF(WF),
        LF = hF(WF),
        yF = hF(KF);
      let EF = 0,
        VF = !1,
        ZF = 0,
        pF = 0,
        uF = 0,
        HF = 0,
        NF = null;

      function rF() {
        null !== NF && (clearTimeout(NF), NF = null), 0 !== uF && (yF(`chat keys ${uF} in ${(0,UF.b)(performance.now()-HF)} ms from ${(0,UF.b)(HF)} ms`), uF = 0, pF++)
      }

      function AF() {
        let LF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        EF = performance.now(), VF = !1, ZF = 0, pF = 0, FF(`chat ${LF?"already open":"opened"} at ${(0,UF.b)(EF)} ms`)
      }(0, IF.k)((() => {
        (0, IF.c)() ? AF(): function() {
          rF();
          const FF = performance.now();
          LF(`chat closed (${VF?"sent":"not sent"}) at ${(0,UF.b)(FF)} ms: open ${(0,UF.b)(FF-EF)} ms, ${ZF} keys in ${pF} batches`)
        }()
      })), (0, IF.o)((() => {
        (0, IF.c)() && (VF = !0)
      })), document.addEventListener("input", (FF => {
        (0, IF.c)() && FF.target instanceof HTMLElement && FF.target.classList.contains(cF) && (ZF++, 0 === uF && (HF = performance.now(), NF = setTimeout(rF, DF)), uF++)
      }), {
        capture: !0,
        passive: !0
      }), (0, IF.c)() && AF(!0)
    }
    var BF = yF(55374),
      oF = yF(54232);
    class sF {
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
        }, this.lastMs = 0, this.hidden = new BF.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(FF) {
        this.source = FF
      }
      start(FF) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = FF
      }
      take(FF) {
        var LF;
        const yF = [];
        if (!0 === (null === (LF = this.source) || void 0 === LF ? void 0 : LF.call(this, this.now)) && (EF = this.now, VF = this.before, EF.chunksReceived !== VF.chunksReceived || EF.chunksCancelled !== VF.chunksCancelled || EF.chunksStored !== VF.chunksStored || EF.jobsSent !== VF.jobsSent || EF.jobsDone !== VF.jobsDone || EF.jobsInFlight !== VF.jobsInFlight || EF.workersLive !== VF.workersLive || EF.workersRetired !== VF.workersRetired)) {
          yF.push(function(FF, LF) {
            const yF = [`chunks +${(0,oF.c)(FF.chunksReceived,LF.chunksReceived)} got`, `+${(0,oF.c)(FF.chunksCancelled,LF.chunksCancelled)} cancelled`];
            FF.chunksStored >= 0 && yF.push(`${FF.chunksStored} stored`);
            const EF = `jobs +${(0,oF.c)(FF.jobsSent,LF.jobsSent)} sent, +${(0,oF.c)(FF.jobsDone,LF.jobsDone)} done, ${FF.jobsInFlight} in flight`;
            return `${yF.join(", ")}; ${EF}; workers ${FF.workersLive} live, ${FF.workersRetired} retired`
          }(this.now, this.before));
          const FF = this.before;
          this.before = this.now, this.now = FF
        }
        var EF, VF;
        const UF = this.hidden.totals(FF),
          ZF = UF.changes - this.hiddenBefore.changes,
          pF = UF.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((ZF > 0 || pF > 0) && (yF.push((0, BF.i)({
            changes: ZF,
            hiddenMs: pF
          })), this.hiddenBefore = UF), 0 === yF.length) return null;
        const uF = `load ${Math.round((FF-this.lastMs)/1e3)}s: ${yF.join("; ")}`;
        return this.lastMs = FF, uF
      }
    }
    class SF {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(FF, LF, yF) {
        this.count++, "paced" === FF ? this.paced++ : "skipped" === FF && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = LF, this.longestAhead = yF)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const FF = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${FF} other, longest ${this.longest} in ${(0,UF.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const lF = 2e4,
      OF = 5e3,
      jF = 6e4,
      YF = 250,
      xF = 10,
      TF = 6e4,
      iF = 8192;

    function dF(FF) {
      return FF.mainMs = 0, FF.renderMs = 0, FF.ticks = 0, FF.tickMs = 0, FF.rafs = 0, FF.pendingBefore = -1, FF.pendingMax = -1, FF.pendingAfter = -1, FF
    }

    function FL() {
      return dF({})
    }
    class LL {
      constructor() {
        this.intervals = new Float64Array(iF), this.totals = FL(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new SF, this.shown = 0, this.dropped = 0
      }
      reset() {
        dF(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function yL() {
      var FF, LF;
      const yF = HF.e.stack();
      return [null !== (FF = null === (LF = (0, pF.f)(yF)) || void 0 === LF ? void 0 : LF.toLowerCase()) && void 0 !== FF ? FF : null, (0, uF.w)(yF)].filter((FF => null !== FF)).join("+") || "none"
    }
    class EL {
      constructor() {
        this.longTasks = new RF, this.loafScripts = function(FF, LF) {
          const yF = new wF({
            openMenus: LF,
            log: FF => {
              (0, ZF.i)("frame", FF)
            },
            drain: () => {
              FF.drain()
            }
          });
          return "loaf" !== FF.kind || (FF.listen((FF => {
            yF.onEntry(FF)
          })), rF.j.subscribe("gameJoined", (() => {
            yF.joined(performance.now())
          })), rF.j.subscribe("gamePlayable", (() => {
            yF.playable(performance.now())
          })), (0, ZF.A)((() => {
            yF.hide()
          })), yF.lateStart(performance.now())), yF
        }(this.longTasks, yL), this.summary = new LL, this.current = FL(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = xF, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new sF, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (FF, LF, yF, VF, UF, ZF) => {
          this.ahead = FF.headerWord(EF.M.Pacing) & EF.cb.AheadMask, this.frame(LF, yF, VF, UF, FF.headerWord(EF.M.RenderUs) / 1e3, FF.headerWord(EF.M.TicksRun), ZF, FF.headerWord(EF.M.RenderPending))
        }, this.wasmPeekPaced = FF => {
          const LF = performance.now();
          this.frame(LF, LF, "paced", FF, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (FF, LF, yF) => {
          this.frame(FF, LF, "drawn", yF, LF - FF, 0, 0, -1)
        }, this.jsTick = FF => {
          this.current.mainMs += FF, this.current.ticks++, this.current.tickMs += FF
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const FF = performance.now();
          let LF = 0;
          for (const yF of this.waiting) {
            if (yF.dueMs > FF) {
              this.waiting[LF++] = yF;
              continue
            }
            const EF = [`long frame ${(0,UF.b)(yF.intervalMs)} ms ending at ${(0,UF.b)(yF.endMs)} ms: main ${(0,UF.b)(yF.mainMs)} (render ${(0,UF.b)(yF.renderMs)}, ${yF.ticks} ticks ${(0,UF.b)(yF.tickMs)}), outside ${(0,UF.b)(yF.intervalMs-yF.mainMs)}`, `${yF.rafs} rafs`];
            yF.pendingBefore >= 0 && EF.push(`pending ${yF.pendingBefore} -> ${yF.pendingAfter} (max ${yF.pendingMax})`), EF.push(this.longTasks.describe(yF.endMs - yF.intervalMs, yF.endMs)), (0, ZF.i)("frame", EF.join("; "))
          }
          this.waiting.length = LF, LF > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - FF))
        }, this.flush = () => {
          this.flushTimer = null;
          const FF = performance.now(),
            LF = Math.round((FF - this.lastFlushMs) / 1e3);
          this.lastFlushMs = FF, this.scheduleFlush();
          if (this.logSummary(LF) || this.inGameSinceFlush) {
            const LF = this.loadLine.take(FF);
            null !== LF && (0, ZF.i)("frame", LF)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(FF, LF) {
        var yF;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, ZF.i)("frame", `start: ${FF} client, ${LF}, dpr ${window.devicePixelRatio}, long tasks ${null!==(yF=this.longTasks.kind)&&void 0!==yF?yF:"n/a"}; a summary each ${lF/1e3} s in game (${OF/1e3} s for the first ${jF/1e3} s), outliers over ${YF} ms`)
      }
      setLoadCounts(FF) {
        this.loadLine.setSource(FF)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const FF = performance.now() - this.startedMs < jF;
        this.flushTimer = setTimeout(this.flush, FF ? OF : lF)
      }
      frame(FF, LF, yF, EF, UF, ZF, pF, uF) {
        if (!EF) return this.restart(), void(this.lastPending = uF);
        const HF = this.current;
        (0, VF.d)(yF) ? (this.lastDrawnStartMs >= 0 && (HF.pendingAfter = this.lastPending, this.closeInterval(FF - this.lastDrawnStartMs, FF)), this.lastDrawnStartMs = FF, dF(HF).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(yF, LF - this.lastDrawnStartMs, this.ahead), HF.mainMs += LF - FF, HF.renderMs += UF, HF.ticks += ZF, HF.tickMs += pF, HF.pendingMax = Math.max(HF.pendingMax, uF), this.lastPending = uF, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, uF)
      }
      closeInterval(FF, LF) {
        const yF = this.summary,
          EF = this.current;
        yF.frames < iF && (yF.intervals[yF.frames] = FF), yF.frames++, yF.maxMs = Math.max(yF.maxMs, FF), (0, nF.s)(FF);
        const VF = yF.totals;
        VF.mainMs += EF.mainMs, VF.renderMs += EF.renderMs, VF.ticks += EF.ticks, VF.tickMs += EF.tickMs, VF.rafs += EF.rafs, FF > 50 && yF.slow++, FF > YF && this.outlier(FF, LF)
      }
      outlier(FF, LF) {
        const yF = Math.floor((LF - this.lastRefillMs) / TF);
        yF > 0 && (this.tokens = Math.min(xF, this.tokens + yF), this.lastRefillMs += yF * TF), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: LF,
          intervalMs: FF,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(FF) {
        const LF = this.summary,
          yF = LF.totals;
        if (0 === LF.frames) return LF.undrawn.count > 0 && (0, ZF.i)("frame", `${FF}s: no frames drawn, ${LF.undrawn.describe()}; pending max ${yF.pendingMax}`), LF.undrawn.count > 0;
        const EF = LF.intervals.subarray(0, Math.min(LF.frames, iF)).sort(),
          VF = [`${LF.frames} frames, median ${(0,UF.b)((0,UF.f)(EF,.5))} p95 ${(0,UF.b)((0,UF.f)(EF,.95))} max ${(0,UF.b)(LF.maxMs)} ms, ${LF.slow} over 50, ${LF.shown+LF.dropped} over ${YF}`, `${yF.rafs} rafs, ${LF.undrawn.describe()}`, `main ${(0,UF.b)(yF.mainMs)} ms (render ${(0,UF.b)(yF.renderMs)}, ${yF.ticks} ticks ${(0,UF.b)(yF.tickMs)})`];
        return yF.pendingMax >= 0 && VF.push(`pending max ${yF.pendingMax}`), this.ahead >= 0 && VF.push(`${this.ahead} frames ahead`), VF.push(`outliers ${LF.shown} logged, ${LF.dropped} dropped`), this.loafScripts.dropped > 0 && VF.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, ZF.i)("frame", `${FF}s: ${VF.join("; ")}`), !0
      }
    }
    let VL = null;

    function UL(FF, LF) {
      return VL ??= new EL, (0, nF.D)(LF.split(",", 1)[0]), XF || (XF = !0, rF.j.subscribe("gameJoined", (() => {
        null !== kF && (clearTimeout(kF), kF = null)
      })), rF.j.subscribe("gamePlayable", (() => {
        const FF = (0, qF.g)();
        null !== FF ? (PF("at playable", FF.atJoin, FF.joinedMs), kF = setTimeout((() => {
          kF = null, PF(gF / 1e3 + " s after playable", FF.atJoin, FF.joinedMs)
        }), gF)) : (0, ZF.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, nF.H)(), zF(), VL.start(FF, LF), VL
    }
  },
  12889: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => JF,
      D: () => kF,
      H: () => CF,
      d: () => eF,
      e: () => GF,
      h: () => MF,
      k: () => WF,
      l: () => bF,
      m: () => nF,
      q: () => DF,
      s: () => qF,
      v: () => vF,
      z: () => QF
    });
    var EF = yF(22),
      VF = yF(12898),
      UF = yF(12905),
      ZF = yF(1669);
    const pF = 40;
    let uF = !1,
      HF = null,
      NF = null,
      rF = 0;

    function AF() {
      let FF = 0;
      return LF => {
        FF >= pF || (FF++, (0, ZF.i)("frame", `${LF} at ${(0,UF.b)(performance.now())} ms${FF===pF?" (last of these lines)":""}`))
      }
    }

    function CF() {
      if (rF = 0, uF) return;
      uF = !0, document.hidden && (HF = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (HF = performance.now(), NF = null) : NF = performance.now()
      }));
      const FF = AF();
      EF.j.subscribe("cameraZoomSet", (LF => {
        0 === rF && LF > 0 ? FF(`zoom left first person (to ${LF.toFixed(1)})`) : rF > 0 && 0 === LF && FF("zoom back to first person"), rF = LF
      }));
      const LF = AF(),
        yF = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [VF, UF] of Object.entries(yF)) EF.j.subscribe(VF, (() => {
        LF(`emote wheel asked for (${UF})`)
      }))
    }

    function JF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `${FF} prewarm ${LF} after ${Math.round(yF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function GF(FF, LF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `chat effect prewarm scope ${FF}, worn in the room: [${LF.join(", ")}], at ${(0,UF.b)(performance.now())} ms`)
    }

    function eF(FF, LF, yF) {
      if ((0, ZF.o)("frame")) {
        const EF = "menu" === yF ? "for the menu's tiles" : "for a player present";
        (0, ZF.i)("frame", `chat effect prewarm drew ${FF} ${EF} after ${Math.round(LF)} ms, at ${(0,UF.b)(performance.now())} ms`)
      }
    }

    function bF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `emote wheel drawn closed (opacity ${yF}) ${FF} after ${Math.round(LF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function vF(FF, LF, yF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `join wait prewarm ${FF} ${LF} after ${Math.round(yF)} ms, at ${(0,UF.b)(performance.now())} ms`)
    }

    function QF(FF) {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `join wait prewarm off (${FF}), at ${(0,UF.b)(performance.now())} ms`)
    }

    function MF() {
      (0, ZF.o)("frame") && (0, ZF.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,UF.b)(performance.now())} ms`)
    }
    const wF = 1e3,
      aF = 5e3,
      RF = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function qF(FF) {
      var LF;
      RF.watching && (RF.frames++, RF.longestMs = Math.max(RF.longestMs, FF), null !== (LF = tF) && void 0 !== LF && LF.tailOver && IF())
    }
    let gF = "unknown",
      fF = null,
      tF = null,
      XF = 0;

    function kF(FF) {
      gF = FF
    }

    function PF(FF) {
      return FF.join(",")
    }

    function nF(FF, LF) {
      fF = {
        atMs: performance.now(),
        by: FF,
        slots: PF(LF)
      }
    }

    function IF() {
      var FF;
      const LF = tF;
      if (null === LF) return;
      tF = null, null !== LF.timer && clearTimeout(LF.timer);
      const {
        longestMs: yF,
        frames: EF
      } = RF;
      RF.watching = !1;
      const VF = performance.now(),
        uF = null !== (FF = LF.closedMs) && void 0 !== FF ? FF : VF,
        HF = `to ${Math.round(VF-uF)} ms after its close ${Math.round(uF-LF.openedMs)} ms in`,
        NF = 0 === EF ? "no drawn frames counted" : `longest frame ${(0,UF.b)(yF)} ms of ${EF}`;
      XF++, (0, ZF.i)("frame", `${LF.text}; ${NF} ${HF}${XF===pF?" (last of these lines)":""}`)
    }

    function DF(FF, LF, yF) {
      if (null !== tF && null === tF.closedMs) return;
      if (IF(), !(0, ZF.o)("frame") || XF >= pF) return;
      const EF = performance.now(),
        uF = (0, VF.c)(),
        rF = [`emote wheel opened (${FF}) at ${(0,UF.b)(EF)} ms`];
      null === fF ? rF.push("never drawn before", null === uF ? "no render loss" : "a render loss before") : rF.push(`last drawn ${Math.round(EF-fF.atMs)} ms before (${fF.by})`, fF.slots === PF(LF) ? "slots same" : "slots changed", null !== uF && uF >= fF.atMs ? "a render loss since" : "no render loss since"), rF.push(yF ? "face drawn afresh" : "face same", function(FF) {
        return null === HF ? "page not hidden since the frame topic started" : null === NF ? `page hidden ${Math.round(FF-HF)} ms before, not shown since` : `page last hidden ${Math.round(FF-HF)} ms before (for ${Math.round(NF-HF)} ms)`
      }(EF), `backend ${gF}`), tF = {
        openedMs: EF,
        closedMs: null,
        tailOver: !1,
        text: rF.join(", "),
        timer: null
      }, RF.longestMs = 0, RF.frames = 0, RF.watching = !0
    }

    function WF(FF) {
      nF("open", FF);
      const LF = tF;
      null !== LF && null === LF.closedMs && (LF.closedMs = performance.now(), LF.timer = setTimeout((() => {
        LF.tailOver = !0, LF.timer = setTimeout(IF, aF)
      }), wF))
    }
  },
  7630: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => AF,
      f: () => HF,
      g: () => CF
    });
    var EF = yF(2384),
      VF = yF(1325);
    const UF = 300,
      ZF = 2e3,
      pF = 500,
      uF = 40;

    function HF(FF) {
      const LF = FF.findLast((FF => "dialog" !== FF.kind));
      return void 0 === LF ? null : (0, VF.u)(LF)
    }

    function NF(FF) {
      const LF = (null !== FF && void 0 !== FF ? FF : "").trim().replace(/[\s=,:]+/g, ".").slice(0, uF);
      return "" === LF ? "-" : LF
    }

    function rF(FF) {
      return FF ? "1" : "0"
    }

    function AF(FF) {
      const LF = new Map;
      let yF = 0,
        EF = FF.everythingMenu(),
        VF = FF.inGameMenu(),
        uF = "inventory" === VF && FF.chestOpen(),
        HF = null,
        AF = !1;
      const CF = EF => {
        FF.defer((() => {
          (LF => {
            if (!AF) {
              if (yF === UF) return AF = !0, void FF.log(`menu line cap reached: ${UF} lines logged this page load`);
              yF++, FF.log(LF)
            }
          })(`${EF} ${function(FF,LF){const yF=[...FF].filter((FF=>{let[,yF]=FF;return LF-yF<=ZF})).sort(((FF,LF)=>LF[1]-FF[1])).map((FF=>{let[yF,EF]=FF;return`
            $ {
              yF
            }: $ {
              Math.max(0, Math.round(LF - EF))
            }
            `}));return yF.length>0?`
            recent = $ {
              yF.join(",")
            }
            `:"via=programmatic"}(LF,FF.now())} ${(()=>{const LF=FF.page();return`locked=${rF(LF.locked)} hidden=${rF(LF.hidden)} focus=${rF(LF.focused)}`})()}`)
        }))
      };
      return {
        signal: yF => {
          LF.set(yF, FF.now())
        },
        everythingMenuChanged: FF => {
          const LF = EF;
          EF = FF, null === LF && null !== FF ? CF(`menu open name=${NF(FF)}`) : null !== LF && null === FF && CF(`menu close name=${NF(LF)}`)
        },
        inGameMenuChanged: LF => {
          const yF = VF;
          if (VF = LF, "inventory" === LF) return void(uF = FF.chestOpen() || null !== HF && FF.now() - HF <= pF);
          const EF = "inventory" === yF && (uF || FF.chestOpen());
          uF = !1, EF && CF(`chest close to=${NF(LF)} menu=${NF(FF.everythingMenu())} alive=${rF(FF.alive())}`)
        },
        chestToggled: yF => {
          if (!yF) return void LF.set("serverClose", FF.now());
          HF = FF.now();
          CF(`chest open again=${rF("inventory"===VF)}`)
        }
      }
    }

    function CF(FF) {
      return "Escape" === FF.key ? "escape" : (0, EF.g)(FF.target) ? null : "Tab" === FF.key ? "tab" : "key"
    }
  },
  55374: (FF, LF, yF) => {
    function EF(FF) {
      return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
    }
    yF.d(LF, {
      e: () => VF,
      i: () => EF
    });
    class VF {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(FF) {
        this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(FF) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? FF - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44436: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      g: () => CF,
      j: () => NF,
      n: () => rF,
      p: () => uF,
      r: () => HF,
      v: () => pF
    });
    var EF = yF(1669),
      VF = yF(22);
    const UF = {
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

    function ZF() {
      return (0, EF.o)("frame")
    }

    function pF(FF, LF) {
      if (!ZF()) return LF();
      const yF = performance.now();
      try {
        return LF()
      } finally {
        const LF = performance.now() - yF;
        UF[FF] += LF, UF.maxMs = Math.max(UF.maxMs, LF)
      }
    }

    function uF(FF) {
      ZF() && (FF ? UF.modelPageDraws++ : UF.pageDraws++)
    }

    function HF() {
      ZF() && UF.workerDraws++
    }

    function NF() {
      ZF() && UF.workerAskedMs < 0 && (UF.workerAskedMs = performance.now())
    }

    function rF() {
      ZF() && UF.workerStartedMs < 0 && (UF.workerStartedMs = performance.now())
    }
    let AF = null;

    function CF() {
      return AF
    }

    function JF() {
      return {
        ...UF
      }
    }
    VF.j.subscribe("gameJoined", (() => {
      ZF() && (UF.maxMs = 0, AF = {
        atJoin: JF(),
        joinedMs: performance.now()
      })
    }))
  },
  12898: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    let EF = null;

    function VF() {
      EF = performance.now()
    }

    function UF() {
      return EF
    }
  },
  44381: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      f: () => EF
    });
    const EF = "bloxd-wasm-joined",
      VF = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);