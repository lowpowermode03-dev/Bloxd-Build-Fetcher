export const id = 168;
export const ids = [168];
export const modules = {
  9539: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      g: () => VF,
      k: () => UF
    });
    var EF = yF(1059);
    class VF extends Error {
      constructor(FF) {
        super("The game server didn't answer in time"), this.leg = FF, this.name = "SeatRequestTimedOut"
      }
    }
    const UF = new class {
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
        for (const FF of this.waiting) FF()
      }
      remove() {
        this.count--
      }
      whenSlow(FF) {
        return this.count > 0 || FF.aborted ? Promise.resolve(!FF.aborted) : new Promise((LF => {
          const yF = () => {
            this.waiting.delete(yF), LF(!FF.aborted)
          };
          this.waiting.add(yF), FF.addEventListener("abort", yF, {
            once: !0
          })
        }))
      }
    };
    class ZF {
      constructor(FF) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new EF.b(45e3, FF), this.slow = new EF.b(8e3, (() => {
          this.countedSlow = !0, UF.add()
        }))
      }
      restart() {
        UF.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), UF.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), UF.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, UF.remove())
      }
    }
  },
  41556: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => VF,
      e: () => UF
    });
    const EF = 1024,
      VF = 1024 * EF;

    function UF(FF) {
      return (FF / VF).toFixed(1)
    }
  },
  41814: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      g: () => uF,
      j: () => pF,
      n: () => ZF,
      r: () => HF,
      u: () => NF
    });
    var EF = yF(870);
    const VF = 32 * yF(41556).c,
      UF = 6144,
      ZF = 4608,
      pF = 512,
      uF = function() {
        const FF = AF(EF.g.maxChunkHorizAddDistance + 1, EF.g.maxChunkVertAddDistance + 1);
        let LF = FF;
        for (; rF(LF) < FF;) LF++;
        return LF
      }();

    function HF(FF) {
      return Math.floor(VF * FF / UF)
    }

    function NF(FF) {
      const LF = rF(FF);
      let yF = EF.g.maxChunkHorizAddDistance,
        VF = EF.g.maxChunkVertAddDistance;
      if (AF(yF + 1, VF + 1) <= LF) return null;
      for (; AF(yF + 1, VF + 1) > LF && (yF > 0 || VF > 0);) yF > VF ? yF-- : VF--;
      return {
        horizontal: yF,
        vertical: VF
      }
    }

    function rF(FF) {
      return FF - Math.floor(FF / 6)
    }

    function AF(FF, LF) {
      const yF = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && LF >= 2 && FF >= 2.5,
        EF = Math.max(FF, LF);
      let VF = 0;
      for (let UF = -EF; UF <= EF; UF++)
        for (let ZF = -EF; ZF <= EF; ZF++)
          for (let pF = -EF; pF <= EF; pF++) CF(FF, LF, UF, yF && 1 === Math.abs(ZF) ? 0 : ZF, pF) && VF++;
      return VF
    }

    function CF(FF, LF, yF, EF, VF) {
      const UF = yF * yF + VF * VF;
      return FF === LF ? UF + EF * EF <= FF * FF : FF > LF ? Math.abs(EF) <= LF && UF + EF * EF <= FF * FF : UF <= FF * FF && UF + EF * EF <= LF * LF
    }
  },
  41823: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => fF,
      h: () => aF,
      l: () => QF,
      p: () => qF,
      v: () => CF
    });
    var EF = yF(41556),
      VF = yF(41814);
    const UF = 64 * EF.b,
      ZF = 40 * EF.c,
      pF = 36 * EF.c,
      uF = 20 * EF.c,
      HF = 2 * EF.c,
      NF = 5 * EF.c,
      rF = 3 * EF.c;

    function AF(FF) {
      return "footprint" !== FF && "gcPressure" !== FF
    }

    function CF(FF) {
      return AF(FF) ? "wasm memory was refused" : "gcPressure" === FF ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const JF = 2 * EF.c,
      GF = 4 * EF.c,
      eF = 35 * EF.c + JF + GF,
      bF = 6.5 * EF.c,
      vF = 132.5 * EF.b;

    function QF(FF) {
      const LF = bF + (0, VF.r)(FF) + FF * vF;
      return Math.ceil((2 * eF + LF) / UF) * UF
    }
    QF(VF.d), EF.c, EF.c, EF.c;
    const MF = {
        targetBytes: ZF,
        leastBytes: uF
      },
      wF = {
        targetBytes: pF,
        leastBytes: uF
      };

    function aF(FF) {
      return FF >= VF.d ? MF : wF
    }
    const RF = 2 * UF;

    function qF(FF, LF, yF) {
      return FF + LF + RF > yF
    }
    const gF = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? FF => {
        requestIdleCallback(FF)
      } : null
    };
    class fF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gF;
        this.memory = FF, this.readPeakStoredChunks = LF, this.onError = yF, this.clock = EF, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(FF, LF, yF) {
        this.shedding = {
          shed: FF,
          br: LF,
          readDistanceInUse: yF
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
      setFootprint(FF) {
        this.footprint = FF
      }
      setGcPressure(FF) {
        this.gcPressure = {
          highEpisode: FF,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(FF) {
        this.ceilingBytes = FF, this.call((() => {
          this.memory.setCeiling(FF)
        }), void 0)
      }
      ceilingMayRefuse(FF, LF) {
        var yF;
        return qF(this.memory.memoryBytes(), FF, null !== (yF = this.ceilingBytes) && void 0 !== yF ? yF : LF)
      }
      reserveAtJoin(FF) {
        let {
          targetBytes: LF,
          leastBytes: yF
        } = FF;
        const EF = this.memory.memoryBytes(),
          VF = EF + yF,
          UF = Math.max(LF + (this.ballastOn() ? NF : 0), VF),
          ZF = this.call((() => this.memory.reserveUpFront(UF) ? "target" : UF > VF && this.memory.reserveUpFront(VF) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== ZF) {
          const FF = "least" === ZF ? `took ${VF} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${UF} bytes was refused at ${EF} bytes; ${FF}`)
        }
        return this.joinReserveTaken = ZF, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== ZF && this.shedFor("joinReserve"), "none" !== ZF
      }
      afterFrame() {
        if (this.stopped) return;
        const FF = this.clock.now(),
          LF = null !== this.stepsHeldUntil && FF >= this.stepsHeldUntil;
        if (LF && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && FF >= this.ballastCheckAt) {
          const LF = this.takeBallast(FF);
          if (this.stopped) return;
          if (0 === LF && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(FF), this.stopped)) return
        }
        const yF = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          EF = LF && "now" === yF ? "none" : yF,
          {
            requestIdle: VF
          } = this.clock;
        "now" === EF || null !== this.pendingSince && FF - this.pendingSince >= 500 ? this.step() : "idle" === EF && null === this.pendingSince && (null === VF ? this.step() : (this.pendingSince = FF, VF((() => {
          null !== this.pendingSince && this.step()
        })))), FF - this.statsAt >= 1e3 && (this.statsAt = FF, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(FF))
      }
      refreshStats() {
        this.call((() => {
          var FF, LF;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (LF = this.shedding.readDistanceInUse()) && void 0 !== LF ? LF : this.distanceInUse);
          null === (FF = this.footprint) || void 0 === FF || FF.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(FF, LF) {
        this.noteWorker(`Mesh${FF}`, LF)
      }
      meshWorkerGone(FF) {
        this.workerGone(`Mesh${FF}`)
      }
      noteWorldgen(FF) {
        this.noteWorker("Worldgen", FF)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(FF, LF) {
        const yF = this.workers.get(FF);
        null !== yF && void 0 !== yF && yF.gone && (this.replacedRefusals.reserves += yF.stats.reservesRefused, this.replacedRefusals.allocations += yF.stats.allocationsRefused), this.workers.set(FF, {
          stats: LF,
          gone: !1
        })
      }
      workerGone(FF) {
        const LF = this.workers.get(FF);
        LF && (LF.gone = !0)
      }
      details() {
        var FF, LF;
        const yF = this.memory.memoryBytes(),
          VF = {
            wasmMemoryNow: `${(0,EF.e)(yF)} MiB`,
            wasmMemoryMiB: String(Math.floor(yF / EF.c))
          };
        null !== this.joinReserveTaken && (VF.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (VF.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const UF = this.main;
        if (UF) {
          VF.wasmMemoryMain = tF(UF);
          const FF = Math.max(0, UF.peakLiveBytes - this.ballastPeakBytes),
            LF = 0 === this.peakStoredChunks ? "-" : (FF / this.peakStoredChunks / EF.b).toFixed(1);
          VF.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${LF} KiB`
        }
        for (const [EF, {
            stats: pF,
            gone: uF
          }] of this.workers) VF[`wasmMemory${EF}`] = tF(pF) + (uF ? " (gone)" : "");
        const ZF = null !== (FF = null === (LF = this.footprint) || void 0 === LF ? void 0 : LF.describe()) && void 0 !== FF ? FF : null;
        return null !== ZF && (VF.wasmMemoryFootprint = ZF), VF
      }
      pageKillSnapshot() {
        var FF, LF, yF, VF, UF;
        let ZF = (null !== (FF = null === (LF = this.main) || void 0 === LF ? void 0 : LF.reservesRefused) && void 0 !== FF ? FF : 0) + this.replacedRefusals.reserves,
          pF = (null !== (yF = null === (VF = this.main) || void 0 === VF ? void 0 : VF.allocationsRefused) && void 0 !== yF ? yF : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: EF
          }
          of this.workers.values()) ZF += EF.reservesRefused, pF += EF.allocationsRefused;
        return {
          wasmMainMiB: Number((0, EF.e)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, EF.e)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: ZF,
          refusedAllocations: pF,
          sheds: this.sheds,
          ...null === (UF = this.footprint) || void 0 === UF ? void 0 : UF.snapshot()
        }
      }
      workersMemoryBytes() {
        let FF = 0;
        for (const {
            stats: LF,
            gone: yF
          }
          of this.workers.values()) FF += yF ? 0 : LF.memoryBytes;
        return FF
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(FF) {
        const LF = this.gcPressure;
        if (null === LF) return;
        if (null !== LF.nextAt || "undefined" !== typeof document && document.hidden || (LF.nextAt = FF + 6e4), null === LF.nextAt || FF < LF.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const yF = LF.highEpisode();
        null !== yF && yF !== LF.shedEpisode && (LF.shedEpisode = yF, LF.nextAt = FF + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(HF, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(FF, LF) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(FF)), LF)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(FF) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = FF + 1e3;
        const LF = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, LF), LF
      }
      stepForBallast(FF) {
        const LF = this.reserveStep(rF, !1);
        this.stopped || (LF ? 0 !== this.takeBallast(FF) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(FF) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${FF}: frames grow on demand from here`)
      }
      shedFor(FF) {
        const {
          shedding: LF
        } = this;
        if (null === LF) return;
        this.pendingSince = null;
        const yF = this.call((() => LF.shed(FF)), null);
        if (this.stopped) return;
        if (null === yF) return void(AF(FF) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = yF, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const EF = "gcPressure" === FF ? ++this.gcSheds : this.sheds - this.gcSheds;
        LF.br(FF, EF, this.details())
      }
      call(FF, LF) {
        if (this.stopped) return LF;
        try {
          return FF()
        } catch (yF) {
          return this.stop(), this.onError(yF), LF
        }
      }
    }

    function tF(FF) {
      const LF = (FF, LF) => `${FF}/${(0,EF.e)(LF)}`;
      return `memory ${(0,EF.e)(FF.memoryBytes)} live ${(0,EF.e)(FF.liveBytes)} peak ${(0,EF.e)(FF.peakLiveBytes)} unused ${(0,EF.e)(FF.unusedBytes)} ceiling ${(0,EF.e)(FF.ceilingBytes)} MiB; grows upFront ${LF(FF.grows.upFront,FF.grownBytes.upFront)} ahead ${LF(FF.grows.ahead,FF.grownBytes.ahead)} inFrame ${LF(FF.grows.onDemandInFrame,FF.grownBytes.onDemandInFrame)} other ${LF(FF.grows.onDemand,FF.grownBytes.onDemand)}; refused reserves ${FF.reservesRefused} allocations ${FF.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);