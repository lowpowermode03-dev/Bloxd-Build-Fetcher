export const id = 168;
export const ids = [168];
export const modules = {
  9409: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      i: () => XI,
      k: () => aI
    });
    var AI = eI(1097);
    class XI extends Error {
      constructor(II) {
        super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
      }
    }
    const aI = new class {
      constructor() {
        this.count = 0, this.answers = 0, this.waiting = new Set
      }
      get answered() {
        return this.answers
      }
      answer() {
        this.answers++
      }
      add() {
        this.count++;
        for (const II of this.waiting) II()
      }
      remove() {
        this.count--
      }
      whenSlow(II) {
        return this.count > 0 || II.aborted ? Promise.resolve(!II.aborted) : new Promise((LI => {
          const eI = () => {
            this.waiting.delete(eI), LI(!II.aborted)
          };
          this.waiting.add(eI), II.addEventListener("abort", eI, {
            once: !0
          })
        }))
      }
    };
    class KI {
      constructor(II) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new AI.c(45e3, II), this.slow = new AI.c(8e3, (() => {
          this.countedSlow = !0, aI.add()
        }))
      }
      restart() {
        aI.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), aI.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), aI.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, aI.remove())
      }
    }
  },
  41442: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => XI,
      i: () => aI
    });
    const AI = 1024,
      XI = 1024 * AI;

    function aI(II) {
      return (II / XI).toFixed(1)
    }
  },
  41717: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      g: () => fI,
      h: () => SI,
      k: () => KI,
      m: () => GI,
      q: () => uI
    });
    var AI = eI(896);
    const XI = 32 * eI(41442).g,
      aI = 6144,
      KI = 4608,
      SI = 512,
      fI = function() {
        const II = TI(AI.i.maxChunkHorizAddDistance + 1, AI.i.maxChunkVertAddDistance + 1);
        let LI = II;
        for (; yI(LI) < II;) LI++;
        return LI
      }();

    function GI(II) {
      return Math.floor(XI * II / aI)
    }

    function uI(II) {
      const LI = yI(II);
      let eI = AI.i.maxChunkHorizAddDistance,
        XI = AI.i.maxChunkVertAddDistance;
      if (TI(eI + 1, XI + 1) <= LI) return null;
      for (; TI(eI + 1, XI + 1) > LI && (eI > 0 || XI > 0);) eI > XI ? eI-- : XI--;
      return {
        horizontal: eI,
        vertical: XI
      }
    }

    function yI(II) {
      return II - Math.floor(II / 6)
    }

    function TI(II, LI) {
      const eI = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && LI >= 2 && II >= 2.5,
        AI = Math.max(II, LI);
      let XI = 0;
      for (let aI = -AI; aI <= AI; aI++)
        for (let KI = -AI; KI <= AI; KI++)
          for (let SI = -AI; SI <= AI; SI++) HI(II, LI, aI, eI && 1 === Math.abs(KI) ? 0 : KI, SI) && XI++;
      return XI
    }

    function HI(II, LI, eI, AI, XI) {
      const aI = eI * eI + XI * XI;
      return II === LI ? aI + AI * AI <= II * II : II > LI ? Math.abs(AI) <= LI && aI + AI * AI <= II * II : aI <= II * II && aI + AI * AI <= LI * LI
    }
  },
  41729: (II, LI, eI) => {
    eI.d(LI, {
      e: () => sI,
      k: () => CI,
      n: () => pI,
      p: () => mI,
      x: () => HI
    });
    var AI = eI(41442),
      XI = eI(41717);
    const aI = 64 * AI.c,
      KI = 40 * AI.g,
      SI = 36 * AI.g,
      fI = 20 * AI.g,
      GI = 2 * AI.g,
      uI = 5 * AI.g,
      yI = 3 * AI.g;

    function TI(II) {
      return "footprint" !== II && "gcPressure" !== II
    }

    function HI(II) {
      return TI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const vI = 2 * AI.g,
      cI = 4 * AI.g,
      JI = 35 * AI.g + vI + cI,
      BI = 6.5 * AI.g,
      hI = 132.5 * AI.c;

    function pI(II) {
      const LI = BI + (0, XI.m)(II) + II * hI;
      return Math.ceil((2 * JI + LI) / aI) * aI
    }
    pI(XI.c), AI.g, AI.g, AI.g;
    const zI = {
        targetBytes: KI,
        leastBytes: fI
      },
      dI = {
        targetBytes: SI,
        leastBytes: fI
      };

    function CI(II) {
      return II >= XI.c ? zI : dI
    }
    const wI = 2 * aI;

    function mI(II, LI, eI) {
      return II + LI + wI > eI
    }
    const UI = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? II => {
        requestIdleCallback(II)
      } : null
    };
    class sI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UI;
        this.memory = II, this.readPeakStoredChunks = LI, this.onError = eI, this.clock = AI, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(II, LI, eI) {
        this.shedding = {
          shed: II,
          report: LI,
          readDistanceInUse: eI
        }
      }
      setShedUntilBallast() {
        this.shedUntilBallast = !0
      }
      get shedCount() {
        return this.sheds
      }
      shedDistanceInUse() {
        return this.distanceInUse
      }
      setFootprint(II) {
        this.footprint = II
      }
      setGcPressure(II) {
        this.gcPressure = {
          highEpisode: II,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(II) {
        this.ceilingBytes = II, this.call((() => {
          this.memory.setCeiling(II)
        }), void 0)
      }
      ceilingMayRefuse(II, LI) {
        var eI;
        return mI(this.memory.memoryBytes(), II, null !== (eI = this.ceilingBytes) && void 0 !== eI ? eI : LI)
      }
      reserveAtJoin(II) {
        let {
          targetBytes: LI,
          leastBytes: eI
        } = II;
        const AI = this.memory.memoryBytes(),
          XI = AI + eI,
          aI = Math.max(LI + (this.ballastOn() ? uI : 0), XI),
          KI = this.call((() => this.memory.reserveUpFront(aI) ? "target" : aI > XI && this.memory.reserveUpFront(XI) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== KI) {
          const II = "least" === KI ? `took ${XI} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${aI} bytes was refused at ${AI} bytes; ${II}`)
        }
        return this.joinReserveTaken = KI, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== KI && this.shedFor("joinReserve"), "none" !== KI
      }
      afterFrame() {
        if (this.stopped) return;
        const II = this.clock.now(),
          LI = null !== this.stepsHeldUntil && II >= this.stepsHeldUntil;
        if (LI && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && II >= this.ballastCheckAt) {
          const LI = this.takeBallast(II);
          if (this.stopped) return;
          if (0 === LI && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(II), this.stopped)) return
        }
        const eI = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          AI = LI && "now" === eI ? "none" : eI,
          {
            requestIdle: XI
          } = this.clock;
        "now" === AI || null !== this.pendingSince && II - this.pendingSince >= 500 ? this.step() : "idle" === AI && null === this.pendingSince && (null === XI ? this.step() : (this.pendingSince = II, XI((() => {
          null !== this.pendingSince && this.step()
        })))), II - this.statsAt >= 1e3 && (this.statsAt = II, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(II))
      }
      refreshStats() {
        this.call((() => {
          var II, LI;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (LI = this.shedding.readDistanceInUse()) && void 0 !== LI ? LI : this.distanceInUse);
          null === (II = this.footprint) || void 0 === II || II.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(II, LI) {
        this.noteWorker(`Mesh${II}`, LI)
      }
      meshWorkerGone(II) {
        this.workerGone(`Mesh${II}`)
      }
      noteWorldgen(II) {
        this.noteWorker("Worldgen", II)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(II, LI) {
        const eI = this.workers.get(II);
        null !== eI && void 0 !== eI && eI.gone && (this.replacedRefusals.reserves += eI.stats.reservesRefused, this.replacedRefusals.allocations += eI.stats.allocationsRefused), this.workers.set(II, {
          stats: LI,
          gone: !1
        })
      }
      workerGone(II) {
        const LI = this.workers.get(II);
        LI && (LI.gone = !0)
      }
      details() {
        var II, LI;
        const eI = this.memory.memoryBytes(),
          XI = {
            wasmMemoryNow: `${(0,AI.i)(eI)} MiB`,
            wasmMemoryMiB: String(Math.floor(eI / AI.g))
          };
        null !== this.joinReserveTaken && (XI.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (XI.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const aI = this.main;
        if (aI) {
          XI.wasmMemoryMain = WI(aI);
          const II = Math.max(0, aI.peakLiveBytes - this.ballastPeakBytes),
            LI = 0 === this.peakStoredChunks ? "-" : (II / this.peakStoredChunks / AI.c).toFixed(1);
          XI.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${LI} KiB`
        }
        for (const [AI, {
            stats: SI,
            gone: fI
          }] of this.workers) XI[`wasmMemory${AI}`] = WI(SI) + (fI ? " (gone)" : "");
        const KI = null !== (II = null === (LI = this.footprint) || void 0 === LI ? void 0 : LI.describe()) && void 0 !== II ? II : null;
        return null !== KI && (XI.wasmMemoryFootprint = KI), XI
      }
      pageKillSnapshot() {
        var II, LI, eI, XI, aI;
        let KI = (null !== (II = null === (LI = this.main) || void 0 === LI ? void 0 : LI.reservesRefused) && void 0 !== II ? II : 0) + this.replacedRefusals.reserves,
          SI = (null !== (eI = null === (XI = this.main) || void 0 === XI ? void 0 : XI.allocationsRefused) && void 0 !== eI ? eI : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: AI
          }
          of this.workers.values()) KI += AI.reservesRefused, SI += AI.allocationsRefused;
        return {
          wasmMainMiB: Number((0, AI.i)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, AI.i)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: KI,
          refusedAllocations: SI,
          sheds: this.sheds,
          ...null === (aI = this.footprint) || void 0 === aI ? void 0 : aI.snapshot()
        }
      }
      workersMemoryBytes() {
        let II = 0;
        for (const {
            stats: LI,
            gone: eI
          }
          of this.workers.values()) II += eI ? 0 : LI.memoryBytes;
        return II
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(II) {
        const LI = this.gcPressure;
        if (null === LI) return;
        if (null !== LI.nextAt || "undefined" !== typeof document && document.hidden || (LI.nextAt = II + 6e4), null === LI.nextAt || II < LI.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const eI = LI.highEpisode();
        null !== eI && eI !== LI.shedEpisode && (LI.shedEpisode = eI, LI.nextAt = II + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(GI, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(II, LI) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(II)), LI)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(II) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = II + 1e3;
        const LI = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, LI), LI
      }
      stepForBallast(II) {
        const LI = this.reserveStep(yI, !1);
        this.stopped || (LI ? 0 !== this.takeBallast(II) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(II) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${II}: frames grow on demand from here`)
      }
      shedFor(II) {
        const {
          shedding: LI
        } = this;
        if (null === LI) return;
        this.pendingSince = null;
        const eI = this.call((() => LI.shed(II)), null);
        if (this.stopped) return;
        if (null === eI) return void(TI(II) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = eI, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const AI = "gcPressure" === II ? ++this.gcSheds : this.sheds - this.gcSheds;
        LI.report(II, AI, this.details())
      }
      call(II, LI) {
        if (this.stopped) return LI;
        try {
          return II()
        } catch (eI) {
          return this.stop(), this.onError(eI), LI
        }
      }
    }

    function WI(II) {
      const LI = (II, LI) => `${II}/${(0,AI.i)(LI)}`;
      return `memory ${(0,AI.i)(II.memoryBytes)} live ${(0,AI.i)(II.liveBytes)} peak ${(0,AI.i)(II.peakLiveBytes)} unused ${(0,AI.i)(II.unusedBytes)} ceiling ${(0,AI.i)(II.ceilingBytes)} MiB; grows upFront ${LI(II.grows.upFront,II.grownBytes.upFront)} ahead ${LI(II.grows.ahead,II.grownBytes.ahead)} inFrame ${LI(II.grows.onDemandInFrame,II.grownBytes.onDemandInFrame)} other ${LI(II.grows.onDemand,II.grownBytes.onDemand)}; refused reserves ${II.reservesRefused} allocations ${II.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);