export const id = 173;
export const ids = [173];
export const modules = {
  10258: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Xm,
      i: () => Om
    });
    var am = Qm(1123);
    class Xm extends Error {
      constructor(mm) {
        super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
      }
    }
    const Om = new class {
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
        for (const mm of this.waiting) mm()
      }
      remove() {
        this.count--
      }
      whenSlow(mm) {
        return this.count > 0 || mm.aborted ? Promise.resolve(!mm.aborted) : new Promise((xm => {
          const Qm = () => {
            this.waiting.delete(Qm), xm(!mm.aborted)
          };
          this.waiting.add(Qm), mm.addEventListener("abort", Qm, {
            once: !0
          })
        }))
      }
    };
    class nm {
      constructor(mm) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new am.e(45e3, mm), this.slow = new am.e(8e3, (() => {
          this.countedSlow = !0, Om.add()
        }))
      }
      restart() {
        Om.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Om.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Om.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Om.remove())
      }
    }
  },
  42212: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      f: () => Ym,
      i: () => gm,
      j: () => nm,
      m: () => cm,
      q: () => Km
    });
    var am = Qm(898);
    const Xm = 32 * Qm(41929).h,
      Om = 6144,
      nm = 4608,
      gm = 512,
      Ym = function() {
        const mm = em(am.g.maxChunkHorizAddDistance + 1, am.g.maxChunkVertAddDistance + 1);
        let xm = mm;
        for (; ym(xm) < mm;) xm++;
        return xm
      }();

    function cm(mm) {
      return Math.floor(Xm * mm / Om)
    }

    function Km(mm) {
      const xm = ym(mm);
      let Qm = am.g.maxChunkHorizAddDistance,
        Xm = am.g.maxChunkVertAddDistance;
      if (em(Qm + 1, Xm + 1) <= xm) return null;
      for (; em(Qm + 1, Xm + 1) > xm && (Qm > 0 || Xm > 0);) Qm > Xm ? Qm-- : Xm--;
      return {
        horizontal: Qm,
        vertical: Xm
      }
    }

    function ym(mm) {
      return mm - Math.floor(mm / 6)
    }

    function em(mm, xm) {
      const Qm = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && xm >= 2 && mm >= 2.5,
        am = Math.max(mm, xm);
      let Xm = 0;
      for (let Om = -am; Om <= am; Om++)
        for (let nm = -am; nm <= am; nm++)
          for (let gm = -am; gm <= am; gm++) Fm(mm, xm, Om, Qm && 1 === Math.abs(nm) ? 0 : nm, gm) && Xm++;
      return Xm
    }

    function Fm(mm, xm, Qm, am, Xm) {
      const Om = Qm * Qm + Xm * Xm;
      return mm === xm ? Om + am * am <= mm * mm : mm > xm ? Math.abs(am) <= xm && Om + am * am <= mm * mm : Om <= mm * mm && Om + am * am <= xm * xm
    }
  },
  42221: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Tm,
      e: () => Zm,
      g: () => tm,
      j: () => om,
      l: () => Fm
    });
    var am = Qm(41929),
      Xm = Qm(42212);
    const Om = 64 * am.d,
      nm = 40 * am.h,
      gm = 36 * am.h,
      Ym = 20 * am.h,
      cm = 2 * am.h,
      Km = 5 * am.h,
      ym = 3 * am.h;

    function em(mm) {
      return "footprint" !== mm && "gcPressure" !== mm
    }

    function Fm(mm) {
      return em(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const bm = 2 * am.h,
      Vm = 4 * am.h,
      Dm = 35 * am.h + bm + Vm,
      um = 6.5 * am.h,
      Pm = 132.5 * am.d;

    function tm(mm) {
      const xm = um + (0, Xm.m)(mm) + mm * Pm;
      return Math.ceil((2 * Dm + xm) / Om) * Om
    }
    tm(Xm.e), am.h, am.h, am.h, am.h, am.h;
    const Jm = {
        targetBytes: nm,
        leastBytes: Ym
      },
      Am = {
        targetBytes: gm,
        leastBytes: Ym
      };

    function Zm(mm) {
      return mm >= Xm.e ? Jm : Am
    }
    const km = 2 * Om;

    function om(mm, xm, Qm) {
      return mm + xm + km > Qm
    }
    const Sm = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? mm => {
        requestIdleCallback(mm)
      } : null
    };
    class Tm {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sm;
        this.memory = mm, this.readPeakStoredChunks = xm, this.onError = Qm, this.clock = am, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(mm, xm, Qm) {
        this.shedding = {
          shed: mm,
          report: xm,
          readDistanceInUse: Qm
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
      setFootprint(mm) {
        this.footprint = mm
      }
      setGcPressure(mm) {
        this.gcPressure = {
          highEpisode: mm,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(mm) {
        this.ceilingBytes = mm, this.call((() => {
          this.memory.setCeiling(mm)
        }), void 0)
      }
      ceilingMayRefuse(mm, xm) {
        var Qm;
        return om(this.memory.memoryBytes(), mm, null !== (Qm = this.ceilingBytes) && void 0 !== Qm ? Qm : xm)
      }
      reserveAtJoin(mm) {
        let {
          targetBytes: xm,
          leastBytes: Qm
        } = mm;
        const am = this.memory.memoryBytes(),
          Xm = am + Qm,
          Om = Math.max(xm + (this.ballastOn() ? Km : 0), Xm),
          nm = this.call((() => this.memory.reserveUpFront(Om) ? "target" : Om > Xm && this.memory.reserveUpFront(Xm) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== nm) {
          const mm = "least" === nm ? `took ${Xm} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Om} bytes was refused at ${am} bytes; ${mm}`)
        }
        return this.joinReserveTaken = nm, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== nm && this.shedFor("joinReserve"), "none" !== nm
      }
      afterFrame() {
        if (this.stopped) return;
        const mm = this.clock.now(),
          xm = null !== this.stepsHeldUntil && mm >= this.stepsHeldUntil;
        if (xm && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && mm >= this.ballastCheckAt) {
          const xm = this.takeBallast(mm);
          if (this.stopped) return;
          if (0 === xm && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(mm), this.stopped)) return
        }
        const Qm = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          am = xm && "now" === Qm ? "none" : Qm,
          {
            requestIdle: Xm
          } = this.clock;
        "now" === am || null !== this.pendingSince && mm - this.pendingSince >= 500 ? this.step() : "idle" === am && null === this.pendingSince && (null === Xm ? this.step() : (this.pendingSince = mm, Xm((() => {
          null !== this.pendingSince && this.step()
        })))), mm - this.statsAt >= 1e3 && (this.statsAt = mm, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(mm))
      }
      refreshStats() {
        this.call((() => {
          var mm, xm;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (xm = this.shedding.readDistanceInUse()) && void 0 !== xm ? xm : this.distanceInUse);
          null === (mm = this.footprint) || void 0 === mm || mm.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(mm, xm) {
        this.noteWorker(`Mesh${mm}`, xm)
      }
      meshWorkerGone(mm) {
        this.workerGone(`Mesh${mm}`)
      }
      noteWorldgen(mm) {
        this.noteWorker("Worldgen", mm)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(mm, xm) {
        const Qm = this.workers.get(mm);
        null !== Qm && void 0 !== Qm && Qm.gone && (this.replacedRefusals.reserves += Qm.stats.reservesRefused, this.replacedRefusals.allocations += Qm.stats.allocationsRefused), this.workers.set(mm, {
          stats: xm,
          gone: !1
        })
      }
      workerGone(mm) {
        const xm = this.workers.get(mm);
        xm && (xm.gone = !0)
      }
      details() {
        var mm, xm;
        const Qm = this.memory.memoryBytes(),
          Xm = {
            wasmMemoryNow: `${(0,am.l)(Qm)} MiB`,
            wasmMemoryMiB: String(Math.floor(Qm / am.h))
          };
        null !== this.joinReserveTaken && (Xm.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Xm.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Om = this.main;
        if (Om) {
          Xm.wasmMemoryMain = rm(Om);
          const mm = Math.max(0, Om.peakLiveBytes - this.ballastPeakBytes),
            xm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / am.d).toFixed(1);
          Xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${xm} KiB`
        }
        for (const [am, {
            stats: gm,
            gone: Ym
          }] of this.workers) Xm[`wasmMemory${am}`] = rm(gm) + (Ym ? " (gone)" : "");
        const nm = null !== (mm = null === (xm = this.footprint) || void 0 === xm ? void 0 : xm.describe()) && void 0 !== mm ? mm : null;
        return null !== nm && (Xm.wasmMemoryFootprint = nm), Xm
      }
      pageKillSnapshot() {
        var mm, xm, Qm, Xm, Om;
        let nm = (null !== (mm = null === (xm = this.main) || void 0 === xm ? void 0 : xm.reservesRefused) && void 0 !== mm ? mm : 0) + this.replacedRefusals.reserves,
          gm = (null !== (Qm = null === (Xm = this.main) || void 0 === Xm ? void 0 : Xm.allocationsRefused) && void 0 !== Qm ? Qm : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: am
          }
          of this.workers.values()) nm += am.reservesRefused, gm += am.allocationsRefused;
        return {
          wasmMainMiB: Number((0, am.l)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, am.l)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: nm,
          refusedAllocations: gm,
          sheds: this.sheds,
          ...null === (Om = this.footprint) || void 0 === Om ? void 0 : Om.snapshot()
        }
      }
      workersMemoryBytes() {
        let mm = 0;
        for (const {
            stats: xm,
            gone: Qm
          }
          of this.workers.values()) mm += Qm ? 0 : xm.memoryBytes;
        return mm
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(mm) {
        const xm = this.gcPressure;
        if (null === xm) return;
        if (null !== xm.nextAt || "undefined" !== typeof document && document.hidden || (xm.nextAt = mm + 6e4), null === xm.nextAt || mm < xm.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Qm = xm.highEpisode();
        null !== Qm && Qm !== xm.shedEpisode && (xm.shedEpisode = Qm, xm.nextAt = mm + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(cm, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(mm, xm) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(mm)), xm)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(mm) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = mm + 1e3;
        const xm = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, xm), xm
      }
      stepForBallast(mm) {
        const xm = this.reserveStep(ym, !1);
        this.stopped || (xm ? 0 !== this.takeBallast(mm) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(mm) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
      }
      shedFor(mm) {
        const {
          shedding: xm
        } = this;
        if (null === xm) return;
        this.pendingSince = null;
        const Qm = this.call((() => xm.shed(mm)), null);
        if (this.stopped) return;
        if (null === Qm) return void(em(mm) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Qm, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const am = "gcPressure" === mm ? ++this.gcSheds : this.sheds - this.gcSheds;
        xm.report(mm, am, this.details())
      }
      call(mm, xm) {
        if (this.stopped) return xm;
        try {
          return mm()
        } catch (Qm) {
          return this.stop(), this.onError(Qm), xm
        }
      }
    }

    function rm(mm) {
      const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
      return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm.grownBytes.ahead)} inFrame ${xm(mm.grows.onDemandInFrame,mm.grownBytes.onDemandInFrame)} other ${xm(mm.grows.onDemand,mm.grownBytes.onDemand)}; refused reserves ${mm.reservesRefused} allocations ${mm.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);