export const id = 44;
export const ids = [44];
export const modules = {
  42196: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => cI,
      k: () => uI,
      l: () => SI,
      m: () => yI,
      p: () => vI,
      q: () => KI,
      r: () => HI
    });
    var AI = eI(2294);
    let XI = !1;
    const aI = [];

    function KI(II) {
      if (II !== XI) {
        XI = II;
        for (const II of aI) II()
      }
    }

    function SI(II) {
      aI.push(II)
    }

    function fI() {
      return XI
    }
    const GI = new Set;

    function uI() {
      for (const II of GI) II()
    }

    function yI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }
    let TI = null;

    function HI(II) {
      TI = II
    }

    function vI() {
      null !== TI ? TI() : console.warn("Chat button tapped with no chat box mounted")
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return XI || (0, AI.isTextEntry)(II)
    }
  },
  12742: (II, LI, eI) => {
    function AI(II, LI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(LI * II.length))]
    }

    function XI(II) {
      return II.toFixed(1)
    }
    eI.d(LI, {
      b: () => XI,
      d: () => AI
    })
  },
  65406: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FIRST_SUMMARIES_FOR_MS: () => tI,
      FIRST_SUMMARY_MS: () => qI,
      FrameDebugLog: () => AL,
      OUTLIER_BURST: () => PI,
      OUTLIER_MS: () => gI,
      OUTLIER_REFILL_MS: () => bI,
      SUMMARY_MS: () => RI,
      startFrameDebug: () => aL
    });
    var AI = eI(7679),
      XI = eI(7667),
      aI = eI(12742),
      KI = eI(1615),
      SI = eI(7537),
      fI = eI(1326),
      GI = eI(1315),
      uI = eI(1628),
      yI = eI(29),
      TI = eI(44247);
    const HI = 9e4;

    function vI(II) {
      requestAnimationFrame((() => {
        setTimeout(II, 0)
      }))
    }

    function cI(II) {
      return performance.getEntriesByName(II, "mark").map((II => II.startTime))
    }

    function JI(II) {
      return function(II) {
        if (II.length <= 70) return II;
        const LI = Math.floor(33.5);
        return `${II.slice(0,LI)}...${II.slice(II.length-(67-LI))}`
      }(II.replace(/^https?:\/\//, ""))
    }

    function BI(II) {
      return {
        source: (0, uI.p)(II.sourceURL, 1 / 0),
        invoker: (0, uI.j)(II.invoker, II.invokerType, 1 / 0)
      }
    }

    function hI(II) {
      const {
        source: LI,
        invoker: eI
      } = BI(II), AI = [II.invokerType || "-"];
      eI !== LI && AI.push(JI(eI)), AI.push(`src ${""===LI?"-":JI(LI)}`), II.sourceCharPosition >= 0 && AI.push(`@${II.sourceCharPosition}`);
      const XI = (0, uI.g)(II.sourceFunctionName).slice(0, 70);
      return "" !== XI && AI.push(`fn ${XI}`), AI.join(" ")
    }

    function pI(II) {
      const {
        source: LI,
        invoker: eI
      } = BI(II);
      return [II.invokerType, eI, LI, II.sourceFunctionName, II.sourceCharPosition].join("\n")
    }

    function zI(II, LI) {
      const eI = LI.startTime + LI.duration;
      return eI > II.joinMs && eI <= II.untilMs && (null === II.endedAtMs || LI.startTime <= II.endedAtMs)
    }
    class dI {
      constructor(II) {
        var LI, eI;
        this.deps = II, this.window = null, this.cutWindow = null, this.loggedWindow = null, this.lastOpenedJoinMs = -1, this.framesLogged = 0, this.droppedFrames = 0, this.marks = void 0, this.afterNextFrame = void 0, this.timedOut = () => {
          const II = this.window;
          if (null === II) return;
          II.endedAtMs = performance.now();
          const LI = () => {
            this.window === II && this.close()
          };
          II.timer = setTimeout(LI, 15e3), this.afterNextFrame(LI)
        }, this.marks = null !== (LI = II.marks) && void 0 !== LI ? LI : cI, this.afterNextFrame = null !== (eI = II.afterNextFrame) && void 0 !== eI ? eI : vI
      }
      onEntry(II) {
        const LI = II.startTime + II.duration,
          eI = this.window,
          AI = this.cutWindow,
          XI = this.loggedWindow;
        if (null !== AI && zI(AI, II) ? this.addToWindow(AI, II) : null !== eI && zI(eI, II) ? this.addToWindow(eI, II) : null !== XI && zI(XI, II) && XI.lateFrames < 3 && (XI.lateFrames++, this.logLateFrame(XI, II)), Math.max(II.blockingDuration, (0, uI.o)(II)) < 1e3) return;
        const aI = this.marks(TI.d)[0];
        void 0 === aI || LI <= aI || (this.framesLogged >= 10 ? this.droppedFrames++ : (this.framesLogged++, this.logLongFrame(II)))
      }
      get dropped() {
        return this.droppedFrames
      }
      joined(II) {
        var LI;
        const eI = null !== (LI = this.marks(TI.d).at(-1)) && void 0 !== LI ? LI : II;
        if (eI === this.lastOpenedJoinMs) return;
        const AI = this.window;
        this.open(eI, II, !1), null !== AI && (clearTimeout(AI.timer), AI.untilMs = eI, this.cutWindow = AI, this.deps.drain(), this.cutWindow = null, this.logWindow(AI, "cut by join"))
      }
      playable(II) {
        const LI = this.window;
        if (null === LI || null !== LI.firstView || null !== LI.endedAtMs) return;
        const eI = this.marks(TI.c).at(-1);
        this.setFirstView(LI, void 0 !== eI && eI > LI.joinMs ? {
          atMs: eI,
          anchor: "mark"
        } : {
          atMs: II,
          anchor: "playable event"
        }, II)
      }
      lateStart(II) {
        const LI = this.marks(TI.d).at(-1);
        if (void 0 === LI || LI === this.lastOpenedJoinMs || II - LI >= HI) return;
        const eI = this.open(LI, II, !0),
          AI = this.marks(TI.c).at(-1);
        void 0 !== AI && AI > LI && this.setFirstView(eI, {
          atMs: AI,
          anchor: "mark"
        }, II)
      }
      hide() {
        const II = this.window;
        null === II || II.hiddenLogged || (II.hiddenLogged = !0, this.deps.drain(), this.logWindow(II, "so far, tab hidden"))
      }
      open(II, LI, eI) {
        this.lastOpenedJoinMs = II;
        const AI = {
          joinMs: II,
          lateStart: eI,
          firstView: null,
          frames: 0,
          durationMs: 0,
          blockingMs: 0,
          scriptMs: 0,
          keys: new Map,
          otherMs: 0,
          timer: setTimeout(this.timedOut, Math.max(0, II + HI - LI)),
          hiddenLogged: !1,
          endedAtMs: null,
          untilMs: 1 / 0,
          lateFrames: 0
        };
        return this.window = AI, AI
      }
      setFirstView(II, LI, eI) {
        II.firstView = LI, clearTimeout(II.timer);
        const AI = Math.min(LI.atMs + 2e4, II.joinMs + HI);
        II.timer = setTimeout(this.timedOut, Math.max(0, AI - eI))
      }
      addToWindow(II, LI) {
        II.frames++, II.durationMs += LI.duration, II.blockingMs += LI.blockingDuration, II.scriptMs += (0, uI.o)(LI);
        for (const eI of LI.scripts) {
          const LI = pI(eI),
            AI = II.keys.get(LI);
          void 0 !== AI ? (AI.ms += eI.duration, AI.count++) : II.keys.size < 64 ? II.keys.set(LI, {
            ms: eI.duration,
            count: 1,
            names: hI(eI)
          }) : II.otherMs += eI.duration
        }
      }
      close() {
        this.deps.drain();
        const II = this.window;
        null !== II && (this.window = null, clearTimeout(II.timer), this.logWindow(II, null), this.loggedWindow = II)
      }
      logLateFrame(II, LI) {
        this.deps.log(`join late frame (window from ${Math.round(II.joinMs)} ms): ${Math.round(LI.duration)} ms at ${Math.round(LI.startTime)} ms, blocking ${Math.round(LI.blockingDuration)}, script ${Math.round((0,uI.o)(LI))}`);
        const eI = [...LI.scripts].sort(((II, LI) => LI.duration - II.duration))[0];
        void 0 !== eI && this.deps.log(`join late s1 ${Math.round(eI.duration)} ms ${hI(eI)}`)
      }
      logWindow(II, LI) {
        var eI;
        const AI = null !== (eI = II.endedAtMs) && void 0 !== eI ? eI : performance.now(),
          XI = [null === II.firstView ? "no first view yet" : `first view +${((II.firstView.atMs-II.joinMs)/1e3).toFixed(1)} s (${II.firstView.anchor})`, `window ${((AI-II.joinMs)/1e3).toFixed(1)} s`, `${II.frames} frames ${Math.round(II.durationMs)} ms, blocking ${Math.round(II.blockingMs)}, script ${Math.round(II.scriptMs)}`, `keys ${II.keys.size} (other ${Math.round(II.otherMs)} ms)`];
        null !== LI && XI.push(LI), this.deps.log(`join loafs${II.lateStart?" (late start)":""}: ${XI.join(", ")}`);
        [...II.keys.values()].sort(((II, LI) => LI.ms - II.ms)).slice(0, 5).forEach(((II, LI) => {
          this.deps.log(`join s${LI+1} ${Math.round(II.ms)} ms x${II.count} ${II.names}`)
        }))
      }
      logLongFrame(II) {
        const LI = II.startTime + II.duration,
          eI = II.renderStart > 0 ? LI - II.renderStart : 0,
          AI = II.styleAndLayoutStart > 0 ? LI - II.styleAndLayoutStart : 0;
        this.deps.log(`loaf ${Math.round(II.duration)} ms at ${Math.round(II.startTime)} ms: blocking ${Math.round(II.blockingDuration)}, script ${Math.round((0,uI.o)(II))}, render ${Math.round(eI)}, style/layout ${Math.round(AI)}, ${II.scripts.length} scripts, menus ${this.deps.openMenus()}`);
        [...II.scripts].sort(((II, LI) => LI.duration - II.duration)).slice(0, 3).forEach(((II, LI) => {
          this.deps.log(`loaf s${LI+1} ${Math.round(II.duration)} ms forced ${Math.round(II.forcedStyleAndLayoutDuration)} ${hI(II)}`)
        }))
      }
    }
    var CI = eI(1636);
    class wI {
      constructor() {
        this.kind = void 0, this.entries = new Float64Array(256), this.next = 0, this.size = 0, this.loafObserver = void 0, this.listener = null, this.onLongFrame = II => {
          var LI;
          const eI = II;
          this.add(eI.startTime, eI.duration, eI.blockingDuration, (0, uI.o)(eI)), null === (LI = this.listener) || void 0 === LI || LI.call(this, eI)
        }, this.onLongTask = II => {
          this.add(II.startTime, II.duration, 0, 0)
        }, this.loafObserver = (0, CI.b)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, CI.b)("longtask", this.onLongTask) ? "longtask" : null
      }
      listen(II) {
        this.listener = II
      }
      drain() {
        var II;
        null === (II = this.loafObserver) || void 0 === II || II.takeRecords().forEach(this.onLongFrame)
      }
      add(II, LI, eI, AI) {
        this.entries.set([II, LI, eI, AI], 4 * this.next), this.next = (this.next + 1) % 64, this.size = Math.min(this.size + 1, 64)
      }
      describe(II, LI) {
        if (null === this.kind) return "long tasks n/a";
        let eI = 0,
          AI = 0,
          XI = 0,
          aI = 0;
        for (let SI = 0; SI < this.size; SI++) {
          const KI = 4 * SI,
            fI = this.entries[KI] + this.entries[KI + 1];
          fI > II && fI <= LI + 2 && (eI++, AI += this.entries[KI + 1], XI += this.entries[KI + 2], aI += this.entries[KI + 3])
        }
        const KI = "loaf" === this.kind && eI > 0 ? ` (blocking ${XI.toFixed(0)}, script ${aI.toFixed(0)})` : "";
        return `${eI} ${this.kind} ${AI.toFixed(0)} ms${KI}`
      }
    }
    var mI = eI(44303);
    const UI = 1e4;

    function sI(II) {
      return Math.round(II).toString()
    }

    function WI(II, LI) {
      return II < 0 ? "not yet" : II < LI ? "before the join" : `+${((II-LI)/1e3).toFixed(1)} s`
    }
    let FI = !1,
      lI = null;

    function nI(II, LI, eI) {
      (0, KI.l)("frame", function(II, LI, eI, AI, XI) {
        const aI = eI.textureMs - LI.textureMs,
          KI = eI.rasterMs - LI.rasterMs,
          SI = eI.encodeMs - LI.encodeMs,
          fI = eI.modelMs - LI.modelMs,
          GI = eI.pageDraws - LI.pageDraws,
          uI = eI.modelPageDraws - LI.modelPageDraws;
        return `icons ${II} (${WI(XI,AI)}): page ${GI+uI} drawn (models ${uI}), ${sI(aI+KI+SI+fI)} ms main thread (textures ${sI(aI)}, raster ${sI(KI)}, encode ${sI(SI)}, models ${sI(fI)}), longest piece ${sI(eI.maxMs)} ms; worker ${eI.workerDraws-LI.workerDraws} drawn, asked ${WI(eI.workerAskedMs,AI)}, started ${WI(eI.workerStartedMs,AI)}`
      }(II, LI, (0, mI.c)(), eI, performance.now()))
    }
    var DI = eI(12729),
      OI = eI(42196);
    const MI = 250,
      NI = 40,
      ZI = 240,
      jI = "ChatInput";
    let QI = !1;

    function iI(II) {
      let LI = 0;
      return eI => {
        LI >= II || (LI++, (0, KI.l)("frame", `${eI}${LI===II?" (last of these lines)":""}`))
      }
    }

    function VI() {
      if (QI) return;
      QI = !0;
      const II = iI(NI),
        LI = iI(NI),
        eI = iI(ZI);
      let AI = 0,
        XI = !1,
        KI = 0,
        SI = 0,
        fI = 0,
        GI = 0,
        uI = null;

      function yI() {
        null !== uI && (clearTimeout(uI), uI = null), 0 !== fI && (eI(`chat keys ${fI} in ${(0,aI.b)(performance.now()-GI)} ms from ${(0,aI.b)(GI)} ms`), fI = 0, SI++)
      }

      function TI() {
        let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        AI = performance.now(), XI = !1, KI = 0, SI = 0, II(`chat ${LI?"already open":"opened"} at ${(0,aI.b)(AI)} ms`)
      }(0, OI.l)((() => {
        (0, OI.e)() ? TI(): function() {
          yI();
          const II = performance.now();
          LI(`chat closed (${XI?"sent":"not sent"}) at ${(0,aI.b)(II)} ms: open ${(0,aI.b)(II-AI)} ms, ${KI} keys in ${SI} batches`)
        }()
      })), (0, OI.m)((() => {
        (0, OI.e)() && (XI = !0)
      })), document.addEventListener("input", (II => {
        (0, OI.e)() && II.target instanceof HTMLElement && II.target.classList.contains(jI) && (KI++, 0 === fI && (GI = performance.now(), uI = setTimeout(yI, MI)), fI++)
      }), {
        capture: !0,
        passive: !0
      }), (0, OI.e)() && TI(!0)
    }
    var EI = eI(55468),
      xI = eI(54261);
    class YI {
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
        }, this.lastMs = 0, this.hidden = new EI.e, this.hiddenBefore = {
          changes: 0,
          hiddenMs: 0
        }
      }
      setSource(II) {
        this.source = II
      }
      start(II) {
        this.before = {
          chunksReceived: -1,
          chunksCancelled: -1,
          chunksStored: -1,
          jobsSent: -1,
          jobsDone: -1,
          jobsInFlight: -1,
          workersLive: -1,
          workersRetired: -1
        }, this.lastMs = II
      }
      take(II) {
        var LI;
        const eI = [];
        if (!0 === (null === (LI = this.source) || void 0 === LI ? void 0 : LI.call(this, this.now)) && (AI = this.now, XI = this.before, AI.chunksReceived !== XI.chunksReceived || AI.chunksCancelled !== XI.chunksCancelled || AI.chunksStored !== XI.chunksStored || AI.jobsSent !== XI.jobsSent || AI.jobsDone !== XI.jobsDone || AI.jobsInFlight !== XI.jobsInFlight || AI.workersLive !== XI.workersLive || AI.workersRetired !== XI.workersRetired)) {
          eI.push(function(II, LI) {
            const eI = [`chunks +${(0,xI.d)(II.chunksReceived,LI.chunksReceived)} got`, `+${(0,xI.d)(II.chunksCancelled,LI.chunksCancelled)} cancelled`];
            II.chunksStored >= 0 && eI.push(`${II.chunksStored} stored`);
            const AI = `jobs +${(0,xI.d)(II.jobsSent,LI.jobsSent)} sent, +${(0,xI.d)(II.jobsDone,LI.jobsDone)} done, ${II.jobsInFlight} in flight`;
            return `${eI.join(", ")}; ${AI}; workers ${II.workersLive} live, ${II.workersRetired} retired`
          }(this.now, this.before));
          const II = this.before;
          this.before = this.now, this.now = II
        }
        var AI, XI;
        const aI = this.hidden.totals(II),
          KI = aI.changes - this.hiddenBefore.changes,
          SI = aI.hiddenMs - this.hiddenBefore.hiddenMs;
        if ((KI > 0 || SI > 0) && (eI.push((0, EI.g)({
            changes: KI,
            hiddenMs: SI
          })), this.hiddenBefore = aI), 0 === eI.length) return null;
        const fI = `load ${Math.round((II-this.lastMs)/1e3)}s: ${eI.join("; ")}`;
        return this.lastMs = II, fI
      }
    }
    class rI {
      constructor() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.run = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
      drawn() {
        this.run = 0
      }
      add(II, LI, eI) {
        this.count++, "paced" === II ? this.paced++ : "skipped" === II && this.skipped++, this.run++, this.run > this.longest && (this.longest = this.run, this.longestMs = LI, this.longestAhead = eI)
      }
      describe() {
        if (0 === this.count) return "0 undrawn";
        const II = this.count - this.paced - this.skipped;
        return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${II} other, longest ${this.longest} in ${(0,aI.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
      }
      reset() {
        this.count = 0, this.paced = 0, this.skipped = 0, this.longest = 0, this.longestMs = 0, this.longestAhead = -1
      }
    }
    const RI = 2e4,
      qI = 5e3,
      tI = 6e4,
      gI = 250,
      PI = 10,
      bI = 6e4,
      kI = 8192;

    function oI(II) {
      return II.mainMs = 0, II.renderMs = 0, II.ticks = 0, II.tickMs = 0, II.rafs = 0, II.pendingBefore = -1, II.pendingMax = -1, II.pendingAfter = -1, II
    }

    function IL() {
      return oI({})
    }
    class LL {
      constructor() {
        this.intervals = new Float64Array(kI), this.totals = IL(), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn = new rI, this.shown = 0, this.dropped = 0
      }
      reset() {
        oI(this.totals), this.frames = 0, this.slow = 0, this.maxMs = 0, this.undrawn.reset(), this.shown = 0, this.dropped = 0
      }
    }

    function eL() {
      var II, LI;
      const eI = GI.h.stack();
      return [null !== (II = null === (LI = (0, SI.f)(eI)) || void 0 === LI ? void 0 : LI.toLowerCase()) && void 0 !== II ? II : null, (0, fI.t)(eI)].filter((II => null !== II)).join("+") || "none"
    }
    class AL {
      constructor() {
        this.longTasks = new wI, this.loafScripts = function(II, LI) {
          const eI = new dI({
            openMenus: LI,
            log: II => {
              (0, KI.l)("frame", II)
            },
            drain: () => {
              II.drain()
            }
          });
          return "loaf" !== II.kind || (II.listen((II => {
            eI.onEntry(II)
          })), yI.i.subscribe("gameJoined", (() => {
            eI.joined(performance.now())
          })), yI.i.subscribe("gamePlayable", (() => {
            eI.playable(performance.now())
          })), (0, KI.A)((() => {
            eI.hide()
          })), eI.lateStart(performance.now())), eI
        }(this.longTasks, eL), this.summary = new LL, this.current = IL(), this.lastDrawnStartMs = -1, this.lastPending = -1, this.ahead = -1, this.tokens = PI, this.lastRefillMs = performance.now(), this.waiting = [], this.outlierTimer = null, this.flushTimer = null, this.startedMs = 0, this.lastFlushMs = 0, this.loadLine = new YI, this.inGameSinceFlush = !1, this.visibilityChanged = () => {
          this.restart(), this.loadLine.hidden.changed(performance.now())
        }, this.restart = () => {
          this.lastDrawnStartMs = -1
        }, this.animationFrame = () => {
          this.current.rafs++
        }, this.wasmFrame = (II, LI, eI, XI, aI, KI) => {
          this.ahead = II.headerWord(AI.R.Pacing) & AI.jb.AheadMask, this.frame(LI, eI, XI, aI, II.headerWord(AI.R.RenderUs) / 1e3, II.headerWord(AI.R.TicksRun), KI, II.headerWord(AI.R.RenderPending))
        }, this.wasmPeekPaced = II => {
          const LI = performance.now();
          this.frame(LI, LI, "paced", II, 0, 0, 0, this.lastPending)
        }, this.jsFrame = (II, LI, eI) => {
          this.frame(II, LI, "drawn", eI, LI - II, 0, 0, -1)
        }, this.jsTick = II => {
          this.current.mainMs += II, this.current.ticks++, this.current.tickMs += II
        }, this.logOutliers = () => {
          this.outlierTimer = null;
          const II = performance.now();
          let LI = 0;
          for (const eI of this.waiting) {
            if (eI.dueMs > II) {
              this.waiting[LI++] = eI;
              continue
            }
            const AI = [`long frame ${(0,aI.b)(eI.intervalMs)} ms ending at ${(0,aI.b)(eI.endMs)} ms: main ${(0,aI.b)(eI.mainMs)} (render ${(0,aI.b)(eI.renderMs)}, ${eI.ticks} ticks ${(0,aI.b)(eI.tickMs)}), outside ${(0,aI.b)(eI.intervalMs-eI.mainMs)}`, `${eI.rafs} rafs`];
            eI.pendingBefore >= 0 && AI.push(`pending ${eI.pendingBefore} -> ${eI.pendingAfter} (max ${eI.pendingMax})`), AI.push(this.longTasks.describe(eI.endMs - eI.intervalMs, eI.endMs)), (0, KI.l)("frame", AI.join("; "))
          }
          this.waiting.length = LI, LI > 0 && (this.outlierTimer = setTimeout(this.logOutliers, this.waiting[0].dueMs - II))
        }, this.flush = () => {
          this.flushTimer = null;
          const II = performance.now(),
            LI = Math.round((II - this.lastFlushMs) / 1e3);
          this.lastFlushMs = II, this.scheduleFlush();
          if (this.logSummary(LI) || this.inGameSinceFlush) {
            const LI = this.loadLine.take(II);
            null !== LI && (0, KI.l)("frame", LI)
          }
          this.inGameSinceFlush = !1, this.summary.reset()
        }, document.addEventListener("visibilitychange", this.visibilityChanged)
      }
      start(II, LI) {
        var eI;
        this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, KI.l)("frame", `start: ${II} client, ${LI}, dpr ${window.devicePixelRatio}, long tasks ${null!==(eI=this.longTasks.kind)&&void 0!==eI?eI:"n/a"}; a summary each ${RI/1e3} s in game (${qI/1e3} s for the first ${tI/1e3} s), outliers over ${gI} ms`)
      }
      setLoadCounts(II) {
        this.loadLine.setSource(II)
      }
      joined() {
        this.startedMs = performance.now(), this.scheduleFlush()
      }
      inGame() {
        this.inGameSinceFlush = !0
      }
      scheduleFlush() {
        null !== this.flushTimer && clearTimeout(this.flushTimer);
        const II = performance.now() - this.startedMs < tI;
        this.flushTimer = setTimeout(this.flush, II ? qI : RI)
      }
      frame(II, LI, eI, AI, aI, KI, SI, fI) {
        if (!AI) return this.restart(), void(this.lastPending = fI);
        const GI = this.current;
        (0, XI.b)(eI) ? (this.lastDrawnStartMs >= 0 && (GI.pendingAfter = this.lastPending, this.closeInterval(II - this.lastDrawnStartMs, II)), this.lastDrawnStartMs = II, oI(GI).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this.summary.undrawn.add(eI, LI - this.lastDrawnStartMs, this.ahead), GI.mainMs += LI - II, GI.renderMs += aI, GI.ticks += KI, GI.tickMs += SI, GI.pendingMax = Math.max(GI.pendingMax, fI), this.lastPending = fI, this.summary.totals.pendingMax = Math.max(this.summary.totals.pendingMax, fI)
      }
      closeInterval(II, LI) {
        const eI = this.summary,
          AI = this.current;
        eI.frames < kI && (eI.intervals[eI.frames] = II), eI.frames++, eI.maxMs = Math.max(eI.maxMs, II), (0, DI.t)(II);
        const XI = eI.totals;
        XI.mainMs += AI.mainMs, XI.renderMs += AI.renderMs, XI.ticks += AI.ticks, XI.tickMs += AI.tickMs, XI.rafs += AI.rafs, II > 50 && eI.slow++, II > gI && this.outlier(II, LI)
      }
      outlier(II, LI) {
        const eI = Math.floor((LI - this.lastRefillMs) / bI);
        eI > 0 && (this.tokens = Math.min(PI, this.tokens + eI), this.lastRefillMs += eI * bI), 0 !== this.tokens ? (this.tokens--, this.summary.shown++, this.waiting.push({
          ...this.current,
          endMs: LI,
          intervalMs: II,
          dueMs: performance.now() + 1e3
        }), this.outlierTimer ??= setTimeout(this.logOutliers, 1e3)) : this.summary.dropped++
      }
      logSummary(II) {
        const LI = this.summary,
          eI = LI.totals;
        if (0 === LI.frames) return LI.undrawn.count > 0 && (0, KI.l)("frame", `${II}s: no frames drawn, ${LI.undrawn.describe()}; pending max ${eI.pendingMax}`), LI.undrawn.count > 0;
        const AI = LI.intervals.subarray(0, Math.min(LI.frames, kI)).sort(),
          XI = [`${LI.frames} frames, median ${(0,aI.b)((0,aI.d)(AI,.5))} p95 ${(0,aI.b)((0,aI.d)(AI,.95))} max ${(0,aI.b)(LI.maxMs)} ms, ${LI.slow} over 50, ${LI.shown+LI.dropped} over ${gI}`, `${eI.rafs} rafs, ${LI.undrawn.describe()}`, `main ${(0,aI.b)(eI.mainMs)} ms (render ${(0,aI.b)(eI.renderMs)}, ${eI.ticks} ticks ${(0,aI.b)(eI.tickMs)})`];
        return eI.pendingMax >= 0 && XI.push(`pending max ${eI.pendingMax}`), this.ahead >= 0 && XI.push(`${this.ahead} frames ahead`), XI.push(`outliers ${LI.shown} logged, ${LI.dropped} dropped`), this.loafScripts.dropped > 0 && XI.push(`loaf lines dropped ${this.loafScripts.dropped}`), (0, KI.l)("frame", `${II}s: ${XI.join("; ")}`), !0
      }
    }
    let XL = null;

    function aL(II, LI) {
      return XL ??= new AL, (0, DI.D)(LI.split(",", 1)[0]), FI || (FI = !0, yI.i.subscribe("gameJoined", (() => {
        null !== lI && (clearTimeout(lI), lI = null)
      })), yI.i.subscribe("gamePlayable", (() => {
        const II = (0, mI.d)();
        null !== II ? (nI("at playable", II.atJoin, II.joinedMs), lI = setTimeout((() => {
          lI = null, nI(UI / 1e3 + " s after playable", II.atJoin, II.joinedMs)
        }), UI)) : (0, KI.l)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
      }))), (0, DI.E)(), VI(), XL.start(II, LI), XL
    }
  },
  12729: (II, LI, eI) => {
    eI.d(LI, {
      A: () => vI,
      D: () => lI,
      E: () => HI,
      c: () => JI,
      e: () => cI,
      g: () => zI,
      k: () => NI,
      n: () => BI,
      p: () => DI,
      q: () => MI,
      t: () => mI,
      u: () => hI,
      w: () => pI
    });
    var AI = eI(29),
      XI = eI(12736),
      aI = eI(12742),
      KI = eI(1615);
    const SI = 40;
    let fI = !1,
      GI = null,
      uI = null,
      yI = 0;

    function TI() {
      let II = 0;
      return LI => {
        II >= SI || (II++, (0, KI.l)("frame", `${LI} at ${(0,aI.b)(performance.now())} ms${II===SI?" (last of these lines)":""}`))
      }
    }

    function HI() {
      if (yI = 0, fI) return;
      fI = !0, document.hidden && (GI = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (GI = performance.now(), uI = null) : uI = performance.now()
      }));
      const II = TI();
      AI.i.subscribe("cameraZoomSet", (LI => {
        0 === yI && LI > 0 ? II(`zoom left first person (to ${LI.toFixed(1)})`) : yI > 0 && 0 === LI && II("zoom back to first person"), yI = LI
      }));
      const LI = TI(),
        eI = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [XI, aI] of Object.entries(eI)) AI.i.subscribe(XI, (() => {
        LI(`emote wheel asked for (${aI})`)
      }))
    }

    function vI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `${II} prewarm ${LI} after ${Math.round(eI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function cI(II, LI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `chat effect prewarm scope ${II}, worn in the room: [${LI.join(", ")}], at ${(0,aI.b)(performance.now())} ms`)
    }

    function JI(II, LI, eI) {
      if ((0, KI.q)("frame")) {
        const AI = "menu" === eI ? "for the menu's tiles" : "for a player present";
        (0, KI.l)("frame", `chat effect prewarm drew ${II} ${AI} after ${Math.round(LI)} ms, at ${(0,aI.b)(performance.now())} ms`)
      }
    }

    function BI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `emote wheel drawn closed (opacity ${eI}) ${II} after ${Math.round(LI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function hI(II, LI, eI) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `join wait prewarm ${II} ${LI} after ${Math.round(eI)} ms, at ${(0,aI.b)(performance.now())} ms`)
    }

    function pI(II) {
      (0, KI.q)("frame") && (0, KI.l)("frame", `join wait prewarm off (${II}), at ${(0,aI.b)(performance.now())} ms`)
    }

    function zI() {
      (0, KI.q)("frame") && (0, KI.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,aI.b)(performance.now())} ms`)
    }
    const dI = 1e3,
      CI = 5e3,
      wI = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function mI(II) {
      var LI;
      wI.watching && (wI.frames++, wI.longestMs = Math.max(wI.longestMs, II), null !== (LI = WI) && void 0 !== LI && LI.tailOver && OI())
    }
    let UI = "unknown",
      sI = null,
      WI = null,
      FI = 0;

    function lI(II) {
      UI = II
    }

    function nI(II) {
      return II.join(",")
    }

    function DI(II, LI) {
      sI = {
        atMs: performance.now(),
        by: II,
        slots: nI(LI)
      }
    }

    function OI() {
      var II;
      const LI = WI;
      if (null === LI) return;
      WI = null, null !== LI.timer && clearTimeout(LI.timer);
      const {
        longestMs: eI,
        frames: AI
      } = wI;
      wI.watching = !1;
      const XI = performance.now(),
        fI = null !== (II = LI.closedMs) && void 0 !== II ? II : XI,
        GI = `to ${Math.round(XI-fI)} ms after its close ${Math.round(fI-LI.openedMs)} ms in`,
        uI = 0 === AI ? "no drawn frames counted" : `longest frame ${(0,aI.b)(eI)} ms of ${AI}`;
      FI++, (0, KI.l)("frame", `${LI.text}; ${uI} ${GI}${FI===SI?" (last of these lines)":""}`)
    }

    function MI(II, LI, eI) {
      if (null !== WI && null === WI.closedMs) return;
      if (OI(), !(0, KI.q)("frame") || FI >= SI) return;
      const AI = performance.now(),
        fI = (0, XI.d)(),
        yI = [`emote wheel opened (${II}) at ${(0,aI.b)(AI)} ms`];
      null === sI ? yI.push("never drawn before", null === fI ? "no render loss" : "a render loss before") : yI.push(`last drawn ${Math.round(AI-sI.atMs)} ms before (${sI.by})`, sI.slots === nI(LI) ? "slots same" : "slots changed", null !== fI && fI >= sI.atMs ? "a render loss since" : "no render loss since"), yI.push(eI ? "face drawn afresh" : "face same", function(II) {
        return null === GI ? "page not hidden since the frame topic started" : null === uI ? `page hidden ${Math.round(II-GI)} ms before, not shown since` : `page last hidden ${Math.round(II-GI)} ms before (for ${Math.round(uI-GI)} ms)`
      }(AI), `backend ${UI}`), WI = {
        openedMs: AI,
        closedMs: null,
        tailOver: !1,
        text: yI.join(", "),
        timer: null
      }, wI.longestMs = 0, wI.frames = 0, wI.watching = !0
    }

    function NI(II) {
      DI("open", II);
      const LI = WI;
      null !== LI && null === LI.closedMs && (LI.closedMs = performance.now(), LI.timer = setTimeout((() => {
        LI.tailOver = !0, LI.timer = setTimeout(OI, CI)
      }), dI))
    }
  },
  7537: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI,
      f: () => GI,
      g: () => HI
    });
    var AI = eI(2299),
      XI = eI(1326);
    const aI = 300,
      KI = 2e3,
      SI = 500,
      fI = 40;

    function GI(II) {
      const LI = II.findLast((II => "dialog" !== II.kind));
      return void 0 === LI ? null : (0, XI.r)(LI)
    }

    function uI(II) {
      const LI = (null !== II && void 0 !== II ? II : "").trim().replace(/[\s=,:]+/g, ".").slice(0, fI);
      return "" === LI ? "-" : LI
    }

    function yI(II) {
      return II ? "1" : "0"
    }

    function TI(II) {
      const LI = new Map;
      let eI = 0,
        AI = II.everythingMenu(),
        XI = II.inGameMenu(),
        fI = "inventory" === XI && II.chestOpen(),
        GI = null,
        TI = !1;
      const HI = AI => {
        II.defer((() => {
          (LI => {
            if (!TI) {
              if (eI === aI) return TI = !0, void II.log(`menu line cap reached: ${aI} lines logged this page load`);
              eI++, II.log(LI)
            }
          })(`${AI} ${function(II,LI){const eI=[...II].filter((II=>{let[,eI]=II;return LI-eI<=KI})).sort(((II,LI)=>LI[1]-II[1])).map((II=>{let[eI,AI]=II;return`
            $ {
              eI
            }: $ {
              Math.max(0, Math.round(LI - AI))
            }
            `}));return eI.length>0?`
            recent = $ {
              eI.join(",")
            }
            `:"via=programmatic"}(LI,II.now())} ${(()=>{const LI=II.page();return`locked=${yI(LI.locked)} hidden=${yI(LI.hidden)} focus=${yI(LI.focused)}`})()}`)
        }))
      };
      return {
        signal: eI => {
          LI.set(eI, II.now())
        },
        everythingMenuChanged: II => {
          const LI = AI;
          AI = II, null === LI && null !== II ? HI(`menu open name=${uI(II)}`) : null !== LI && null === II && HI(`menu close name=${uI(LI)}`)
        },
        inGameMenuChanged: LI => {
          const eI = XI;
          if (XI = LI, "inventory" === LI) return void(fI = II.chestOpen() || null !== GI && II.now() - GI <= SI);
          const AI = "inventory" === eI && (fI || II.chestOpen());
          fI = !1, AI && HI(`chest close to=${uI(LI)} menu=${uI(II.everythingMenu())} alive=${yI(II.alive())}`)
        },
        chestToggled: eI => {
          if (!eI) return void LI.set("serverClose", II.now());
          GI = II.now();
          HI(`chest open again=${yI("inventory"===XI)}`)
        }
      }
    }

    function HI(II) {
      return "Escape" === II.key ? "escape" : (0, AI.i)(II.target) ? null : "Tab" === II.key ? "tab" : "key"
    }
  },
  55468: (II, LI, eI) => {
    function AI(II) {
      return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
    }
    eI.d(LI, {
      e: () => XI,
      g: () => AI
    });
    class XI {
      constructor() {
        this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
      }
      changed(II) {
        this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
      }
      totals(II) {
        return {
          changes: this.changes,
          hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? II - this.hiddenSinceMs : 0)
        }
      }
    }
  },
  44303: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI,
      d: () => HI,
      f: () => uI,
      h: () => yI,
      l: () => fI,
      n: () => GI,
      p: () => SI
    });
    var AI = eI(1615),
      XI = eI(29);
    const aI = {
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

    function KI() {
      return (0, AI.q)("frame")
    }

    function SI(II, LI) {
      if (!KI()) return LI();
      const eI = performance.now();
      try {
        return LI()
      } finally {
        const LI = performance.now() - eI;
        aI[II] += LI, aI.maxMs = Math.max(aI.maxMs, LI)
      }
    }

    function fI(II) {
      KI() && (II ? aI.modelPageDraws++ : aI.pageDraws++)
    }

    function GI() {
      KI() && aI.workerDraws++
    }

    function uI() {
      KI() && aI.workerAskedMs < 0 && (aI.workerAskedMs = performance.now())
    }

    function yI() {
      KI() && aI.workerStartedMs < 0 && (aI.workerStartedMs = performance.now())
    }
    let TI = null;

    function HI() {
      return TI
    }

    function vI() {
      return {
        ...aI
      }
    }
    XI.i.subscribe("gameJoined", (() => {
      KI() && (aI.maxMs = 0, TI = {
        atJoin: vI(),
        joinedMs: performance.now()
      })
    }))
  },
  12736: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => XI
    });
    let AI = null;

    function XI() {
      AI = performance.now()
    }

    function aI() {
      return AI
    }
  },
  44247: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => AI
    });
    const AI = "bloxd-wasm-joined",
      XI = "bloxd-wasm-first-view"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);