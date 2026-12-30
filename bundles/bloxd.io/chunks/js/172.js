export const id = 172;
export const ids = [172];
export const modules = {
  10306: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      d: () => xm,
      f: () => Am
    });
    var dm = Um(1120);
    class xm extends Error {
      constructor(mm) {
        super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
      }
    }
    const Am = new class {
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
        return this.count > 0 || mm.aborted ? Promise.resolve(!mm.aborted) : new Promise((Hm => {
          const Um = () => {
            this.waiting.delete(Um), Hm(!mm.aborted)
          };
          this.waiting.add(Um), mm.addEventListener("abort", Um, {
            once: !0
          })
        }))
      }
    };
    class Dm {
      constructor(mm) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new dm.c(45e3, mm), this.slow = new dm.c(8e3, (() => {
          this.countedSlow = !0, Am.add()
        }))
      }
      restart() {
        Am.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Am.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Am.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Am.remove())
      }
    }
  },
  42595: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => Pm,
      e: () => Bm,
      f: () => Dm,
      h: () => Lm,
      k: () => Fm
    });
    var dm = Um(911);
    const xm = 32 * Um(42335).e,
      Am = 6144,
      Dm = 4608,
      Bm = 512,
      Pm = function() {
        const mm = bm(dm.h.maxChunkHorizAddDistance + 1, dm.h.maxChunkVertAddDistance + 1);
        let Hm = mm;
        for (; hm(Hm) < mm;) Hm++;
        return Hm
      }();

    function Lm(mm) {
      return Math.floor(xm * mm / Am)
    }

    function Fm(mm) {
      const Hm = hm(mm);
      let Um = dm.h.maxChunkHorizAddDistance,
        xm = dm.h.maxChunkVertAddDistance;
      if (bm(Um + 1, xm + 1) <= Hm) return null;
      for (; bm(Um + 1, xm + 1) > Hm && (Um > 0 || xm > 0);) Um > xm ? Um-- : xm--;
      return {
        horizontal: Um,
        vertical: xm
      }
    }

    function hm(mm) {
      return mm - Math.floor(mm / 6)
    }

    function bm(mm, Hm) {
      const Um = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Hm >= 2 && mm >= 2.5,
        dm = Math.max(mm, Hm);
      let xm = 0;
      for (let Am = -dm; Am <= dm; Am++)
        for (let Dm = -dm; Dm <= dm; Dm++)
          for (let Bm = -dm; Bm <= dm; Bm++) am(mm, Hm, Am, Um && 1 === Math.abs(Dm) ? 0 : Dm, Bm) && xm++;
      return xm
    }

    function am(mm, Hm, Um, dm, xm) {
      const Am = Um * Um + xm * xm;
      return mm === Hm ? Am + dm * dm <= mm * mm : mm > Hm ? Math.abs(dm) <= Hm && Am + dm * dm <= mm * mm : Am <= mm * mm && Am + dm * dm <= Hm * Hm
    }
  },
  42611: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Xm,
      g: () => Km,
      h: () => sm,
      i: () => qm,
      o: () => am
    });
    var dm = Um(42335),
      xm = Um(42595);
    const Am = 64 * dm.b,
      Dm = 40 * dm.e,
      Bm = 36 * dm.e,
      Pm = 20 * dm.e,
      Lm = 2 * dm.e,
      Fm = 5 * dm.e,
      hm = 3 * dm.e;

    function bm(mm) {
      return "footprint" !== mm && "gcPressure" !== mm
    }

    function am(mm) {
      return bm(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const km = 2 * dm.e,
      Rm = 4 * dm.e,
      lm = 35 * dm.e + km + Rm,
      Im = 6.5 * dm.e,
      Nm = 132.5 * dm.b;

    function sm(mm) {
      const Hm = Im + (0, xm.h)(mm) + mm * Nm;
      return Math.ceil((2 * lm + Hm) / Am) * Am
    }
    sm(xm.c), dm.e, dm.e, dm.e, dm.e, dm.e;
    const pm = {
        targetBytes: Dm,
        leastBytes: Pm
      },
      Mm = {
        targetBytes: Bm,
        leastBytes: Pm
      };

    function Km(mm) {
      return mm >= xm.c ? pm : Mm
    }
    const Qm = 2 * Am;

    function qm(mm, Hm, Um) {
      return mm + Hm + Qm > Um
    }
    const cm = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? mm => {
        requestIdleCallback(mm)
      } : null
    };
    class Xm {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cm;
        this.memory = mm, this.readPeakStoredChunks = Hm, this.onError = Um, this.clock = dm, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(mm, Hm, Um) {
        this.shedding = {
          shed: mm,
          report: Hm,
          readDistanceInUse: Um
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
      ceilingMayRefuse(mm, Hm) {
        var Um;
        return qm(this.memory.memoryBytes(), mm, null !== (Um = this.ceilingBytes) && void 0 !== Um ? Um : Hm)
      }
      reserveAtJoin(mm) {
        let {
          targetBytes: Hm,
          leastBytes: Um
        } = mm;
        const dm = this.memory.memoryBytes(),
          xm = dm + Um,
          Am = Math.max(Hm + (this.ballastOn() ? Fm : 0), xm),
          Dm = this.call((() => this.memory.reserveUpFront(Am) ? "target" : Am > xm && this.memory.reserveUpFront(xm) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Dm) {
          const mm = "least" === Dm ? `took ${xm} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Am} bytes was refused at ${dm} bytes; ${mm}`)
        }
        return this.joinReserveTaken = Dm, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Dm && this.shedFor("joinReserve"), "none" !== Dm
      }
      afterFrame() {
        if (this.stopped) return;
        const mm = this.clock.now(),
          Hm = null !== this.stepsHeldUntil && mm >= this.stepsHeldUntil;
        if (Hm && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && mm >= this.ballastCheckAt) {
          const Hm = this.takeBallast(mm);
          if (this.stopped) return;
          if (0 === Hm && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(mm), this.stopped)) return
        }
        const Um = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          dm = Hm && "now" === Um ? "none" : Um,
          {
            requestIdle: xm
          } = this.clock;
        "now" === dm || null !== this.pendingSince && mm - this.pendingSince >= 500 ? this.step() : "idle" === dm && null === this.pendingSince && (null === xm ? this.step() : (this.pendingSince = mm, xm((() => {
          null !== this.pendingSince && this.step()
        })))), mm - this.statsAt >= 1e3 && (this.statsAt = mm, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(mm))
      }
      refreshStats() {
        this.call((() => {
          var mm, Hm;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (Hm = this.shedding.readDistanceInUse()) && void 0 !== Hm ? Hm : this.distanceInUse);
          null === (mm = this.footprint) || void 0 === mm || mm.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(mm, Hm) {
        this.noteWorker(`Mesh${mm}`, Hm)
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
      noteWorker(mm, Hm) {
        const Um = this.workers.get(mm);
        null !== Um && void 0 !== Um && Um.gone && (this.replacedRefusals.reserves += Um.stats.reservesRefused, this.replacedRefusals.allocations += Um.stats.allocationsRefused), this.workers.set(mm, {
          stats: Hm,
          gone: !1
        })
      }
      workerGone(mm) {
        const Hm = this.workers.get(mm);
        Hm && (Hm.gone = !0)
      }
      details() {
        var mm, Hm;
        const Um = this.memory.memoryBytes(),
          xm = {
            wasmMemoryNow: `${(0,dm.h)(Um)} MiB`,
            wasmMemoryMiB: String(Math.floor(Um / dm.e))
          };
        null !== this.joinReserveTaken && (xm.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (xm.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Am = this.main;
        if (Am) {
          xm.wasmMemoryMain = tm(Am);
          const mm = Math.max(0, Am.peakLiveBytes - this.ballastPeakBytes),
            Hm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / dm.b).toFixed(1);
          xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Hm} KiB`
        }
        for (const [dm, {
            stats: Bm,
            gone: Pm
          }] of this.workers) xm[`wasmMemory${dm}`] = tm(Bm) + (Pm ? " (gone)" : "");
        const Dm = null !== (mm = null === (Hm = this.footprint) || void 0 === Hm ? void 0 : Hm.describe()) && void 0 !== mm ? mm : null;
        return null !== Dm && (xm.wasmMemoryFootprint = Dm), xm
      }
      pageKillSnapshot() {
        var mm, Hm, Um, xm, Am;
        let Dm = (null !== (mm = null === (Hm = this.main) || void 0 === Hm ? void 0 : Hm.reservesRefused) && void 0 !== mm ? mm : 0) + this.replacedRefusals.reserves,
          Bm = (null !== (Um = null === (xm = this.main) || void 0 === xm ? void 0 : xm.allocationsRefused) && void 0 !== Um ? Um : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: dm
          }
          of this.workers.values()) Dm += dm.reservesRefused, Bm += dm.allocationsRefused;
        return {
          wasmMainMiB: Number((0, dm.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, dm.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Dm,
          refusedAllocations: Bm,
          sheds: this.sheds,
          ...null === (Am = this.footprint) || void 0 === Am ? void 0 : Am.snapshot()
        }
      }
      workersMemoryBytes() {
        let mm = 0;
        for (const {
            stats: Hm,
            gone: Um
          }
          of this.workers.values()) mm += Um ? 0 : Hm.memoryBytes;
        return mm
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(mm) {
        const Hm = this.gcPressure;
        if (null === Hm) return;
        if (null !== Hm.nextAt || "undefined" !== typeof document && document.hidden || (Hm.nextAt = mm + 6e4), null === Hm.nextAt || mm < Hm.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Um = Hm.highEpisode();
        null !== Um && Um !== Hm.shedEpisode && (Hm.shedEpisode = Um, Hm.nextAt = mm + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Lm, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(mm, Hm) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(mm)), Hm)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(mm) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = mm + 1e3;
        const Hm = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Hm), Hm
      }
      stepForBallast(mm) {
        const Hm = this.reserveStep(hm, !1);
        this.stopped || (Hm ? 0 !== this.takeBallast(mm) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(mm) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
      }
      shedFor(mm) {
        const {
          shedding: Hm
        } = this;
        if (null === Hm) return;
        this.pendingSince = null;
        const Um = this.call((() => Hm.shed(mm)), null);
        if (this.stopped) return;
        if (null === Um) return void(bm(mm) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Um, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const dm = "gcPressure" === mm ? ++this.gcSheds : this.sheds - this.gcSheds;
        Hm.report(mm, dm, this.details())
      }
      call(mm, Hm) {
        if (this.stopped) return Hm;
        try {
          return mm()
        } catch (Um) {
          return this.stop(), this.onError(Um), Hm
        }
      }
    }

    function tm(mm) {
      const Hm = (mm, Hm) => `${mm}/${(0,dm.h)(Hm)}`;
      return `memory ${(0,dm.h)(mm.memoryBytes)} live ${(0,dm.h)(mm.liveBytes)} peak ${(0,dm.h)(mm.peakLiveBytes)} unused ${(0,dm.h)(mm.unusedBytes)} ceiling ${(0,dm.h)(mm.ceilingBytes)} MiB; grows upFront ${Hm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${Hm(mm.grows.ahead,mm.grownBytes.ahead)} inFrame ${Hm(mm.grows.onDemandInFrame,mm.grownBytes.onDemandInFrame)} other ${Hm(mm.grows.onDemand,mm.grownBytes.onDemand)}; refused reserves ${mm.reservesRefused} allocations ${mm.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);