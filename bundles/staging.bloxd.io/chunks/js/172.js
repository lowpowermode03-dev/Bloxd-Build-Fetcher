export const id = 172;
export const ids = [172];
export const modules = {
  9859: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      g: () => Ri,
      j: () => Wi
    });
    var ei = Ui(1129);
    class Ri extends Error {
      constructor(ii) {
        super("The game server didn't answer in time"), this.leg = ii, this.name = "SeatRequestTimedOut"
      }
    }
    const Wi = new class {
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
        for (const ii of this.waiting) ii()
      }
      remove() {
        this.count--
      }
      whenSlow(ii) {
        return this.count > 0 || ii.aborted ? Promise.resolve(!ii.aborted) : new Promise((ui => {
          const Ui = () => {
            this.waiting.delete(Ui), ui(!ii.aborted)
          };
          this.waiting.add(Ui), ii.addEventListener("abort", Ui, {
            once: !0
          })
        }))
      }
    };
    class mi {
      constructor(ii) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new ei.b(45e3, ii), this.slow = new ei.b(8e3, (() => {
          this.countedSlow = !0, Wi.add()
        }))
      }
      restart() {
        Wi.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Wi.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Wi.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Wi.remove())
      }
    }
  },
  41550: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri,
      k: () => Wi
    });
    const ei = 1024,
      Ri = 1024 * ei;

    function Wi(ii) {
      return (ii / Ri).toFixed(1)
    }
  },
  41828: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      g: () => Gi,
      h: () => li,
      l: () => mi,
      n: () => Ii,
      p: () => vi
    });
    var ei = Ui(914);
    const Ri = 32 * Ui(41550).h,
      Wi = 6144,
      mi = 4608,
      li = 512,
      Gi = function() {
        const ii = Pi(ei.e.maxChunkHorizAddDistance + 1, ei.e.maxChunkVertAddDistance + 1);
        let ui = ii;
        for (; Si(ui) < ii;) ui++;
        return ui
      }();

    function Ii(ii) {
      return Math.floor(Ri * ii / Wi)
    }

    function vi(ii) {
      const ui = Si(ii);
      let Ui = ei.e.maxChunkHorizAddDistance,
        Ri = ei.e.maxChunkVertAddDistance;
      if (Pi(Ui + 1, Ri + 1) <= ui) return null;
      for (; Pi(Ui + 1, Ri + 1) > ui && (Ui > 0 || Ri > 0);) Ui > Ri ? Ui-- : Ri--;
      return {
        horizontal: Ui,
        vertical: Ri
      }
    }

    function Si(ii) {
      return ii - Math.floor(ii / 6)
    }

    function Pi(ii, ui) {
      const Ui = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ui >= 2 && ii >= 2.5,
        ei = Math.max(ii, ui);
      let Ri = 0;
      for (let Wi = -ei; Wi <= ei; Wi++)
        for (let mi = -ei; mi <= ei; mi++)
          for (let li = -ei; li <= ei; li++) Di(ii, ui, Wi, Ui && 1 === Math.abs(mi) ? 0 : mi, li) && Ri++;
      return Ri
    }

    function Di(ii, ui, Ui, ei, Ri) {
      const Wi = Ui * Ui + Ri * Ri;
      return ii === ui ? Wi + ei * ei <= ii * ii : ii > ui ? Math.abs(ei) <= ui && Wi + ei * ei <= ii * ii : Wi <= ii * ii && Wi + ei * ei <= ui * ui
    }
  },
  41840: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ri,
      j: () => ti,
      k: () => di,
      o: () => qi,
      w: () => Di
    });
    var ei = Ui(41550),
      Ri = Ui(41828);
    const Wi = 64 * ei.d,
      mi = 40 * ei.h,
      li = 36 * ei.h,
      Gi = 20 * ei.h,
      Ii = 2 * ei.h,
      vi = 5 * ei.h,
      Si = 3 * ei.h;

    function Pi(ii) {
      return "footprint" !== ii && "gcPressure" !== ii
    }

    function Di(ii) {
      return Pi(ii) ? "wasm memory was refused" : "gcPressure" === ii ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Zi = 2 * ei.h,
      Xi = 4 * ei.h,
      Qi = 35 * ei.h + Zi + Xi,
      zi = 6.5 * ei.h,
      Yi = 132.5 * ei.d;

    function di(ii) {
      const ui = zi + (0, Ri.n)(ii) + ii * Yi;
      return Math.ceil((2 * Qi + ui) / Wi) * Wi
    }
    di(Ri.e), ei.h, ei.h, ei.h, ei.h, ei.h;
    const si = {
        targetBytes: mi,
        leastBytes: Gi
      },
      Oi = {
        targetBytes: li,
        leastBytes: Gi
      };

    function ti(ii) {
      return ii >= Ri.e ? si : Oi
    }
    const Ti = 2 * Wi;

    function qi(ii, ui, Ui) {
      return ii + ui + Ti > Ui
    }
    const gi = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ii => {
        requestIdleCallback(ii)
      } : null
    };
    class ri {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gi;
        this.memory = ii, this.readPeakStoredChunks = ui, this.onError = Ui, this.clock = ei, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ii, ui, Ui) {
        this.shedding = {
          shed: ii,
          report: ui,
          readDistanceInUse: Ui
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
      setFootprint(ii) {
        this.footprint = ii
      }
      setGcPressure(ii) {
        this.gcPressure = {
          highEpisode: ii,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ii) {
        this.ceilingBytes = ii, this.call((() => {
          this.memory.setCeiling(ii)
        }), void 0)
      }
      ceilingMayRefuse(ii, ui) {
        var Ui;
        return qi(this.memory.memoryBytes(), ii, null !== (Ui = this.ceilingBytes) && void 0 !== Ui ? Ui : ui)
      }
      reserveAtJoin(ii) {
        let {
          targetBytes: ui,
          leastBytes: Ui
        } = ii;
        const ei = this.memory.memoryBytes(),
          Ri = ei + Ui,
          Wi = Math.max(ui + (this.ballastOn() ? vi : 0), Ri),
          mi = this.call((() => this.memory.reserveUpFront(Wi) ? "target" : Wi > Ri && this.memory.reserveUpFront(Ri) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== mi) {
          const ii = "least" === mi ? `took ${Ri} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Wi} bytes was refused at ${ei} bytes; ${ii}`)
        }
        return this.joinReserveTaken = mi, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== mi && this.shedFor("joinReserve"), "none" !== mi
      }
      afterFrame() {
        if (this.stopped) return;
        const ii = this.clock.now(),
          ui = null !== this.stepsHeldUntil && ii >= this.stepsHeldUntil;
        if (ui && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ii >= this.ballastCheckAt) {
          const ui = this.takeBallast(ii);
          if (this.stopped) return;
          if (0 === ui && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ii), this.stopped)) return
        }
        const Ui = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          ei = ui && "now" === Ui ? "none" : Ui,
          {
            requestIdle: Ri
          } = this.clock;
        "now" === ei || null !== this.pendingSince && ii - this.pendingSince >= 500 ? this.step() : "idle" === ei && null === this.pendingSince && (null === Ri ? this.step() : (this.pendingSince = ii, Ri((() => {
          null !== this.pendingSince && this.step()
        })))), ii - this.statsAt >= 1e3 && (this.statsAt = ii, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ii))
      }
      refreshStats() {
        this.call((() => {
          var ii, ui;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ui = this.shedding.readDistanceInUse()) && void 0 !== ui ? ui : this.distanceInUse);
          null === (ii = this.footprint) || void 0 === ii || ii.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ii, ui) {
        this.noteWorker(`Mesh${ii}`, ui)
      }
      meshWorkerGone(ii) {
        this.workerGone(`Mesh${ii}`)
      }
      noteWorldgen(ii) {
        this.noteWorker("Worldgen", ii)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ii, ui) {
        const Ui = this.workers.get(ii);
        null !== Ui && void 0 !== Ui && Ui.gone && (this.replacedRefusals.reserves += Ui.stats.reservesRefused, this.replacedRefusals.allocations += Ui.stats.allocationsRefused), this.workers.set(ii, {
          stats: ui,
          gone: !1
        })
      }
      workerGone(ii) {
        const ui = this.workers.get(ii);
        ui && (ui.gone = !0)
      }
      details() {
        var ii, ui;
        const Ui = this.memory.memoryBytes(),
          Ri = {
            wasmMemoryNow: `${(0,ei.k)(Ui)} MiB`,
            wasmMemoryMiB: String(Math.floor(Ui / ei.h))
          };
        null !== this.joinReserveTaken && (Ri.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Ri.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Wi = this.main;
        if (Wi) {
          Ri.wasmMemoryMain = ki(Wi);
          const ii = Math.max(0, Wi.peakLiveBytes - this.ballastPeakBytes),
            ui = 0 === this.peakStoredChunks ? "-" : (ii / this.peakStoredChunks / ei.d).toFixed(1);
          Ri.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ui} KiB`
        }
        for (const [ei, {
            stats: li,
            gone: Gi
          }] of this.workers) Ri[`wasmMemory${ei}`] = ki(li) + (Gi ? " (gone)" : "");
        const mi = null !== (ii = null === (ui = this.footprint) || void 0 === ui ? void 0 : ui.describe()) && void 0 !== ii ? ii : null;
        return null !== mi && (Ri.wasmMemoryFootprint = mi), Ri
      }
      pageKillSnapshot() {
        var ii, ui, Ui, Ri, Wi;
        let mi = (null !== (ii = null === (ui = this.main) || void 0 === ui ? void 0 : ui.reservesRefused) && void 0 !== ii ? ii : 0) + this.replacedRefusals.reserves,
          li = (null !== (Ui = null === (Ri = this.main) || void 0 === Ri ? void 0 : Ri.allocationsRefused) && void 0 !== Ui ? Ui : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: ei
          }
          of this.workers.values()) mi += ei.reservesRefused, li += ei.allocationsRefused;
        return {
          wasmMainMiB: Number((0, ei.k)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, ei.k)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: mi,
          refusedAllocations: li,
          sheds: this.sheds,
          ...null === (Wi = this.footprint) || void 0 === Wi ? void 0 : Wi.snapshot()
        }
      }
      workersMemoryBytes() {
        let ii = 0;
        for (const {
            stats: ui,
            gone: Ui
          }
          of this.workers.values()) ii += Ui ? 0 : ui.memoryBytes;
        return ii
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ii) {
        const ui = this.gcPressure;
        if (null === ui) return;
        if (null !== ui.nextAt || "undefined" !== typeof document && document.hidden || (ui.nextAt = ii + 6e4), null === ui.nextAt || ii < ui.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Ui = ui.highEpisode();
        null !== Ui && Ui !== ui.shedEpisode && (ui.shedEpisode = Ui, ui.nextAt = ii + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Ii, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(ii, ui) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ii)), ui)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ii) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = ii + 1e3;
        const ui = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ui), ui
      }
      stepForBallast(ii) {
        const ui = this.reserveStep(Si, !1);
        this.stopped || (ui ? 0 !== this.takeBallast(ii) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ii) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ii}: frames grow on demand from here`)
      }
      shedFor(ii) {
        const {
          shedding: ui
        } = this;
        if (null === ui) return;
        this.pendingSince = null;
        const Ui = this.call((() => ui.shed(ii)), null);
        if (this.stopped) return;
        if (null === Ui) return void(Pi(ii) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Ui, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const ei = "gcPressure" === ii ? ++this.gcSheds : this.sheds - this.gcSheds;
        ui.report(ii, ei, this.details())
      }
      call(ii, ui) {
        if (this.stopped) return ui;
        try {
          return ii()
        } catch (Ui) {
          return this.stop(), this.onError(Ui), ui
        }
      }
    }

    function ki(ii) {
      const ui = (ii, ui) => `${ii}/${(0,ei.k)(ui)}`;
      return `memory ${(0,ei.k)(ii.memoryBytes)} live ${(0,ei.k)(ii.liveBytes)} peak ${(0,ei.k)(ii.peakLiveBytes)} unused ${(0,ei.k)(ii.unusedBytes)} ceiling ${(0,ei.k)(ii.ceilingBytes)} MiB; grows upFront ${ui(ii.grows.upFront,ii.grownBytes.upFront)} ahead ${ui(ii.grows.ahead,ii.grownBytes.ahead)} inFrame ${ui(ii.grows.onDemandInFrame,ii.grownBytes.onDemandInFrame)} other ${ui(ii.grows.onDemand,ii.grownBytes.onDemand)}; refused reserves ${ii.reservesRefused} allocations ${ii.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);