export const id = 170;
export const ids = [170];
export const modules = {
  9662: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => iV,
      g: () => lV
    });
    var kV = FV(1173);
    class iV extends Error {
      constructor(VV) {
        super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
      }
    }
    const lV = new class {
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
        for (const VV of this.waiting) VV()
      }
      remove() {
        this.count--
      }
      whenSlow(VV) {
        return this.count > 0 || VV.aborted ? Promise.resolve(!VV.aborted) : new Promise((GV => {
          const FV = () => {
            this.waiting.delete(FV), GV(!VV.aborted)
          };
          this.waiting.add(FV), VV.addEventListener("abort", FV, {
            once: !0
          })
        }))
      }
    };
    class fV {
      constructor(VV) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kV.c(45e3, VV), this.slow = new kV.c(8e3, (() => {
          this.countedSlow = !0, lV.add()
        }))
      }
      restart() {
        lV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), lV.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), lV.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, lV.remove())
      }
    }
  },
  41457: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      c: () => iV,
      d: () => lV
    });
    const kV = 1024,
      iV = 1024 * kV;

    function lV(VV) {
      return (VV / iV).toFixed(1)
    }
  },
  41714: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      e: () => yV,
      g: () => KV,
      h: () => fV,
      k: () => IV,
      n: () => dV
    });
    var kV = FV(948);
    const iV = 32 * FV(41457).c,
      lV = 6144,
      fV = 4608,
      KV = 512,
      yV = function() {
        const VV = MV(kV.h.maxChunkHorizAddDistance + 1, kV.h.maxChunkVertAddDistance + 1);
        let GV = VV;
        for (; XV(GV) < VV;) GV++;
        return GV
      }();

    function IV(VV) {
      return Math.floor(iV * VV / lV)
    }

    function dV(VV) {
      const GV = XV(VV);
      let FV = kV.h.maxChunkHorizAddDistance,
        iV = kV.h.maxChunkVertAddDistance;
      if (MV(FV + 1, iV + 1) <= GV) return null;
      for (; MV(FV + 1, iV + 1) > GV && (FV > 0 || iV > 0);) FV > iV ? FV-- : iV--;
      return {
        horizontal: FV,
        vertical: iV
      }
    }

    function XV(VV) {
      return VV - Math.floor(VV / 6)
    }

    function MV(VV, GV) {
      const FV = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && GV >= 2 && VV >= 2.5,
        kV = Math.max(VV, GV);
      let iV = 0;
      for (let lV = -kV; lV <= kV; lV++)
        for (let fV = -kV; fV <= kV; fV++)
          for (let KV = -kV; KV <= kV; KV++) LV(VV, GV, lV, FV && 1 === Math.abs(fV) ? 0 : fV, KV) && iV++;
      return iV
    }

    function LV(VV, GV, FV, kV, iV) {
      const lV = FV * FV + iV * iV;
      return VV === GV ? lV + kV * kV <= VV * VV : VV > GV ? Math.abs(kV) <= GV && lV + kV * kV <= VV * VV : lV <= VV * VV && lV + kV * kV <= GV * GV
    }
  },
  41724: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => cV,
      j: () => tV,
      l: () => wV,
      p: () => AV,
      v: () => LV
    });
    var kV = FV(41457),
      iV = FV(41714);
    const lV = 64 * kV.b,
      fV = 40 * kV.c,
      KV = 36 * kV.c,
      yV = 20 * kV.c,
      IV = 2 * kV.c,
      dV = 5 * kV.c,
      XV = 3 * kV.c;

    function MV(VV) {
      return "footprint" !== VV && "gcPressure" !== VV
    }

    function LV(VV) {
      return MV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const jV = 2 * kV.c,
      RV = 4 * kV.c,
      eV = 35 * kV.c + jV + RV,
      gV = 6.5 * kV.c,
      YV = 132.5 * kV.b;

    function wV(VV) {
      const GV = gV + (0, iV.k)(VV) + VV * YV;
      return Math.ceil((2 * eV + GV) / lV) * lV
    }
    wV(iV.b), kV.c, kV.c, kV.c, kV.c, kV.c;
    const oV = {
        targetBytes: fV,
        leastBytes: yV
      },
      OV = {
        targetBytes: KV,
        leastBytes: yV
      };

    function tV(VV) {
      return VV >= iV.b ? oV : OV
    }
    const qV = 2 * lV;

    function AV(VV, GV, FV) {
      return VV + GV + qV > FV
    }
    const TV = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? VV => {
        requestIdleCallback(VV)
      } : null
    };
    class cV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TV;
        this.memory = VV, this.readPeakStoredChunks = GV, this.onError = FV, this.clock = kV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(VV, GV, FV) {
        this.shedding = {
          shed: VV,
          report: GV,
          readDistanceInUse: FV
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
      setFootprint(VV) {
        this.footprint = VV
      }
      setGcPressure(VV) {
        this.gcPressure = {
          highEpisode: VV,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(VV) {
        this.ceilingBytes = VV, this.call((() => {
          this.memory.setCeiling(VV)
        }), void 0)
      }
      ceilingMayRefuse(VV, GV) {
        var FV;
        return AV(this.memory.memoryBytes(), VV, null !== (FV = this.ceilingBytes) && void 0 !== FV ? FV : GV)
      }
      reserveAtJoin(VV) {
        let {
          targetBytes: GV,
          leastBytes: FV
        } = VV;
        const kV = this.memory.memoryBytes(),
          iV = kV + FV,
          lV = Math.max(GV + (this.ballastOn() ? dV : 0), iV),
          fV = this.call((() => this.memory.reserveUpFront(lV) ? "target" : lV > iV && this.memory.reserveUpFront(iV) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== fV) {
          const VV = "least" === fV ? `took ${iV} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${lV} bytes was refused at ${kV} bytes; ${VV}`)
        }
        return this.joinReserveTaken = fV, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== fV && this.shedFor("joinReserve"), "none" !== fV
      }
      afterFrame() {
        if (this.stopped) return;
        const VV = this.clock.now(),
          GV = null !== this.stepsHeldUntil && VV >= this.stepsHeldUntil;
        if (GV && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && VV >= this.ballastCheckAt) {
          const GV = this.takeBallast(VV);
          if (this.stopped) return;
          if (0 === GV && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(VV), this.stopped)) return
        }
        const FV = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          kV = GV && "now" === FV ? "none" : FV,
          {
            requestIdle: iV
          } = this.clock;
        "now" === kV || null !== this.pendingSince && VV - this.pendingSince >= 500 ? this.step() : "idle" === kV && null === this.pendingSince && (null === iV ? this.step() : (this.pendingSince = VV, iV((() => {
          null !== this.pendingSince && this.step()
        })))), VV - this.statsAt >= 1e3 && (this.statsAt = VV, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(VV))
      }
      refreshStats() {
        this.call((() => {
          var VV, GV;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (GV = this.shedding.readDistanceInUse()) && void 0 !== GV ? GV : this.distanceInUse);
          null === (VV = this.footprint) || void 0 === VV || VV.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(VV, GV) {
        this.noteWorker(`Mesh${VV}`, GV)
      }
      meshWorkerGone(VV) {
        this.workerGone(`Mesh${VV}`)
      }
      noteWorldgen(VV) {
        this.noteWorker("Worldgen", VV)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(VV, GV) {
        const FV = this.workers.get(VV);
        null !== FV && void 0 !== FV && FV.gone && (this.replacedRefusals.reserves += FV.stats.reservesRefused, this.replacedRefusals.allocations += FV.stats.allocationsRefused), this.workers.set(VV, {
          stats: GV,
          gone: !1
        })
      }
      workerGone(VV) {
        const GV = this.workers.get(VV);
        GV && (GV.gone = !0)
      }
      details() {
        var VV, GV;
        const FV = this.memory.memoryBytes(),
          iV = {
            wasmMemoryNow: `${(0,kV.d)(FV)} MiB`,
            wasmMemoryMiB: String(Math.floor(FV / kV.c))
          };
        null !== this.joinReserveTaken && (iV.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (iV.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const lV = this.main;
        if (lV) {
          iV.wasmMemoryMain = pV(lV);
          const VV = Math.max(0, lV.peakLiveBytes - this.ballastPeakBytes),
            GV = 0 === this.peakStoredChunks ? "-" : (VV / this.peakStoredChunks / kV.b).toFixed(1);
          iV.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${GV} KiB`
        }
        for (const [kV, {
            stats: KV,
            gone: yV
          }] of this.workers) iV[`wasmMemory${kV}`] = pV(KV) + (yV ? " (gone)" : "");
        const fV = null !== (VV = null === (GV = this.footprint) || void 0 === GV ? void 0 : GV.describe()) && void 0 !== VV ? VV : null;
        return null !== fV && (iV.wasmMemoryFootprint = fV), iV
      }
      pageKillSnapshot() {
        var VV, GV, FV, iV, lV;
        let fV = (null !== (VV = null === (GV = this.main) || void 0 === GV ? void 0 : GV.reservesRefused) && void 0 !== VV ? VV : 0) + this.replacedRefusals.reserves,
          KV = (null !== (FV = null === (iV = this.main) || void 0 === iV ? void 0 : iV.allocationsRefused) && void 0 !== FV ? FV : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: kV
          }
          of this.workers.values()) fV += kV.reservesRefused, KV += kV.allocationsRefused;
        return {
          wasmMainMiB: Number((0, kV.d)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, kV.d)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: fV,
          refusedAllocations: KV,
          sheds: this.sheds,
          ...null === (lV = this.footprint) || void 0 === lV ? void 0 : lV.snapshot()
        }
      }
      workersMemoryBytes() {
        let VV = 0;
        for (const {
            stats: GV,
            gone: FV
          }
          of this.workers.values()) VV += FV ? 0 : GV.memoryBytes;
        return VV
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(VV) {
        const GV = this.gcPressure;
        if (null === GV) return;
        if (null !== GV.nextAt || "undefined" !== typeof document && document.hidden || (GV.nextAt = VV + 6e4), null === GV.nextAt || VV < GV.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const FV = GV.highEpisode();
        null !== FV && FV !== GV.shedEpisode && (GV.shedEpisode = FV, GV.nextAt = VV + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(IV, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(VV, GV) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(VV)), GV)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(VV) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = VV + 1e3;
        const GV = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, GV), GV
      }
      stepForBallast(VV) {
        const GV = this.reserveStep(XV, !1);
        this.stopped || (GV ? 0 !== this.takeBallast(VV) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(VV) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${VV}: frames grow on demand from here`)
      }
      shedFor(VV) {
        const {
          shedding: GV
        } = this;
        if (null === GV) return;
        this.pendingSince = null;
        const FV = this.call((() => GV.shed(VV)), null);
        if (this.stopped) return;
        if (null === FV) return void(MV(VV) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = FV, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const kV = "gcPressure" === VV ? ++this.gcSheds : this.sheds - this.gcSheds;
        GV.report(VV, kV, this.details())
      }
      call(VV, GV) {
        if (this.stopped) return GV;
        try {
          return VV()
        } catch (FV) {
          return this.stop(), this.onError(FV), GV
        }
      }
    }

    function pV(VV) {
      const GV = (VV, GV) => `${VV}/${(0,kV.d)(GV)}`;
      return `memory ${(0,kV.d)(VV.memoryBytes)} live ${(0,kV.d)(VV.liveBytes)} peak ${(0,kV.d)(VV.peakLiveBytes)} unused ${(0,kV.d)(VV.unusedBytes)} ceiling ${(0,kV.d)(VV.ceilingBytes)} MiB; grows upFront ${GV(VV.grows.upFront,VV.grownBytes.upFront)} ahead ${GV(VV.grows.ahead,VV.grownBytes.ahead)} inFrame ${GV(VV.grows.onDemandInFrame,VV.grownBytes.onDemandInFrame)} other ${GV(VV.grows.onDemand,VV.grownBytes.onDemand)}; refused reserves ${VV.reservesRefused} allocations ${VV.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);