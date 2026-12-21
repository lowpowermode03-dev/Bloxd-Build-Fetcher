export const id = 162;
export const ids = [162];
export const modules = {
  9602: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      d: () => OE,
      f: () => pE
    });
    var uE = XE(1168);
    class OE extends Error {
      constructor(EE) {
        super("The game server didn't answer in time"), this.leg = EE, this.name = "SeatRequestTimedOut"
      }
    }
    const pE = new class {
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
        for (const EE of this.waiting) EE()
      }
      remove() {
        this.count--
      }
      whenSlow(EE) {
        return this.count > 0 || EE.aborted ? Promise.resolve(!EE.aborted) : new Promise((mE => {
          const XE = () => {
            this.waiting.delete(XE), mE(!EE.aborted)
          };
          this.waiting.add(XE), EE.addEventListener("abort", XE, {
            once: !0
          })
        }))
      }
    };
    class lE {
      constructor(EE) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new uE.b(45e3, EE), this.slow = new uE.b(8e3, (() => {
          this.countedSlow = !0, pE.add()
        }))
      }
      restart() {
        pE.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), pE.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), pE.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, pE.remove())
      }
    }
  },
  41090: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE,
      h: () => pE
    });
    const uE = 1024,
      OE = 1024 * uE;

    function pE(EE) {
      return (EE / OE).toFixed(1)
    }
  },
  41332: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      g: () => DE,
      i: () => UE,
      l: () => lE,
      p: () => qE,
      r: () => CE
    });
    var uE = XE(939);
    const OE = 32 * XE(41090).f,
      pE = 6144,
      lE = 4608,
      UE = 512,
      DE = function() {
        const EE = cE(uE.f.maxChunkHorizAddDistance + 1, uE.f.maxChunkVertAddDistance + 1);
        let mE = EE;
        for (; IE(mE) < EE;) mE++;
        return mE
      }();

    function qE(EE) {
      return Math.floor(OE * EE / pE)
    }

    function CE(EE) {
      const mE = IE(EE);
      let XE = uE.f.maxChunkHorizAddDistance,
        OE = uE.f.maxChunkVertAddDistance;
      if (cE(XE + 1, OE + 1) <= mE) return null;
      for (; cE(XE + 1, OE + 1) > mE && (XE > 0 || OE > 0);) XE > OE ? XE-- : OE--;
      return {
        horizontal: XE,
        vertical: OE
      }
    }

    function IE(EE) {
      return EE - Math.floor(EE / 6)
    }

    function cE(EE, mE) {
      const XE = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && mE >= 2 && EE >= 2.5,
        uE = Math.max(EE, mE);
      let OE = 0;
      for (let pE = -uE; pE <= uE; pE++)
        for (let lE = -uE; lE <= uE; lE++)
          for (let UE = -uE; UE <= uE; UE++) LE(EE, mE, pE, XE && 1 === Math.abs(lE) ? 0 : lE, UE) && OE++;
      return OE
    }

    function LE(EE, mE, XE, uE, OE) {
      const pE = XE * XE + OE * OE;
      return EE === mE ? pE + uE * uE <= EE * EE : EE > mE ? Math.abs(uE) <= mE && pE + uE * uE <= EE * EE : pE <= EE * EE && pE + uE * uE <= mE * mE
    }
  },
  41340: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => zE,
      h: () => bE,
      j: () => JE,
      k: () => hE,
      r: () => LE
    });
    var uE = XE(41090),
      OE = XE(41332);
    const pE = 64 * uE.e,
      lE = 40 * uE.f,
      UE = 36 * uE.f,
      DE = 20 * uE.f,
      qE = 2 * uE.f,
      CE = 5 * uE.f,
      IE = 3 * uE.f;

    function cE(EE) {
      return "footprint" !== EE && "gcPressure" !== EE
    }

    function LE(EE) {
      return cE(EE) ? "wasm memory was refused" : "gcPressure" === EE ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const ME = 2 * uE.f,
      eE = 4 * uE.f,
      AE = 35 * uE.f + ME + eE,
      PE = 6.5 * uE.f,
      oE = 132.5 * uE.e;

    function JE(EE) {
      const mE = PE + (0, OE.p)(EE) + EE * oE;
      return Math.ceil((2 * AE + mE) / pE) * pE
    }
    JE(OE.d), uE.f, uE.f, uE.f;
    const TE = {
        targetBytes: lE,
        leastBytes: DE
      },
      yE = {
        targetBytes: UE,
        leastBytes: DE
      };

    function bE(EE) {
      return EE >= OE.d ? TE : yE
    }
    const HE = 2 * pE;

    function hE(EE, mE, XE) {
      return EE + mE + HE > XE
    }
    const jE = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? EE => {
        requestIdleCallback(EE)
      } : null
    };
    class zE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jE;
        this.memory = EE, this.readPeakStoredChunks = mE, this.onError = XE, this.clock = uE, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(EE, mE, XE) {
        this.shedding = {
          shed: EE,
          AI: mE,
          readDistanceInUse: XE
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
      setFootprint(EE) {
        this.footprint = EE
      }
      setGcPressure(EE) {
        this.gcPressure = {
          highEpisode: EE,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(EE) {
        this.ceilingBytes = EE, this.call((() => {
          this.memory.setCeiling(EE)
        }), void 0)
      }
      ceilingMayRefuse(EE, mE) {
        var XE;
        return hE(this.memory.memoryBytes(), EE, null !== (XE = this.ceilingBytes) && void 0 !== XE ? XE : mE)
      }
      reserveAtJoin(EE) {
        let {
          targetBytes: mE,
          leastBytes: XE
        } = EE;
        const uE = this.memory.memoryBytes(),
          OE = uE + XE,
          pE = Math.max(mE + (this.ballastOn() ? CE : 0), OE),
          lE = this.call((() => this.memory.reserveUpFront(pE) ? "target" : pE > OE && this.memory.reserveUpFront(OE) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== lE) {
          const EE = "least" === lE ? `took ${OE} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${pE} bytes was refused at ${uE} bytes; ${EE}`)
        }
        return this.joinReserveTaken = lE, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== lE && this.shedFor("joinReserve"), "none" !== lE
      }
      afterFrame() {
        if (this.stopped) return;
        const EE = this.clock.now(),
          mE = null !== this.stepsHeldUntil && EE >= this.stepsHeldUntil;
        if (mE && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && EE >= this.ballastCheckAt) {
          const mE = this.takeBallast(EE);
          if (this.stopped) return;
          if (0 === mE && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(EE), this.stopped)) return
        }
        const XE = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          uE = mE && "now" === XE ? "none" : XE,
          {
            requestIdle: OE
          } = this.clock;
        "now" === uE || null !== this.pendingSince && EE - this.pendingSince >= 500 ? this.step() : "idle" === uE && null === this.pendingSince && (null === OE ? this.step() : (this.pendingSince = EE, OE((() => {
          null !== this.pendingSince && this.step()
        })))), EE - this.statsAt >= 1e3 && (this.statsAt = EE, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(EE))
      }
      refreshStats() {
        this.call((() => {
          var EE, mE;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (mE = this.shedding.readDistanceInUse()) && void 0 !== mE ? mE : this.distanceInUse);
          null === (EE = this.footprint) || void 0 === EE || EE.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(EE, mE) {
        this.noteWorker(`Mesh${EE}`, mE)
      }
      meshWorkerGone(EE) {
        this.workerGone(`Mesh${EE}`)
      }
      noteWorldgen(EE) {
        this.noteWorker("Worldgen", EE)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(EE, mE) {
        const XE = this.workers.get(EE);
        null !== XE && void 0 !== XE && XE.gone && (this.replacedRefusals.reserves += XE.stats.reservesRefused, this.replacedRefusals.allocations += XE.stats.allocationsRefused), this.workers.set(EE, {
          stats: mE,
          gone: !1
        })
      }
      workerGone(EE) {
        const mE = this.workers.get(EE);
        mE && (mE.gone = !0)
      }
      details() {
        var EE, mE;
        const XE = this.memory.memoryBytes(),
          OE = {
            wasmMemoryNow: `${(0,uE.h)(XE)} MiB`,
            wasmMemoryMiB: String(Math.floor(XE / uE.f))
          };
        null !== this.joinReserveTaken && (OE.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (OE.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const pE = this.main;
        if (pE) {
          OE.wasmMemoryMain = QE(pE);
          const EE = Math.max(0, pE.peakLiveBytes - this.ballastPeakBytes),
            mE = 0 === this.peakStoredChunks ? "-" : (EE / this.peakStoredChunks / uE.e).toFixed(1);
          OE.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${mE} KiB`
        }
        for (const [uE, {
            stats: UE,
            gone: DE
          }] of this.workers) OE[`wasmMemory${uE}`] = QE(UE) + (DE ? " (gone)" : "");
        const lE = null !== (EE = null === (mE = this.footprint) || void 0 === mE ? void 0 : mE.describe()) && void 0 !== EE ? EE : null;
        return null !== lE && (OE.wasmMemoryFootprint = lE), OE
      }
      pageKillSnapshot() {
        var EE, mE, XE, OE, pE;
        let lE = (null !== (EE = null === (mE = this.main) || void 0 === mE ? void 0 : mE.reservesRefused) && void 0 !== EE ? EE : 0) + this.replacedRefusals.reserves,
          UE = (null !== (XE = null === (OE = this.main) || void 0 === OE ? void 0 : OE.allocationsRefused) && void 0 !== XE ? XE : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: uE
          }
          of this.workers.values()) lE += uE.reservesRefused, UE += uE.allocationsRefused;
        return {
          wasmMainMiB: Number((0, uE.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, uE.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: lE,
          refusedAllocations: UE,
          sheds: this.sheds,
          ...null === (pE = this.footprint) || void 0 === pE ? void 0 : pE.snapshot()
        }
      }
      workersMemoryBytes() {
        let EE = 0;
        for (const {
            stats: mE,
            gone: XE
          }
          of this.workers.values()) EE += XE ? 0 : mE.memoryBytes;
        return EE
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(EE) {
        const mE = this.gcPressure;
        if (null === mE) return;
        if (null !== mE.nextAt || "undefined" !== typeof document && document.hidden || (mE.nextAt = EE + 6e4), null === mE.nextAt || EE < mE.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const XE = mE.highEpisode();
        null !== XE && XE !== mE.shedEpisode && (mE.shedEpisode = XE, mE.nextAt = EE + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(qE, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(EE, mE) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(EE)), mE)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(EE) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = EE + 1e3;
        const mE = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, mE), mE
      }
      stepForBallast(EE) {
        const mE = this.reserveStep(IE, !1);
        this.stopped || (mE ? 0 !== this.takeBallast(EE) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(EE) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${EE}: frames grow on demand from here`)
      }
      shedFor(EE) {
        const {
          shedding: mE
        } = this;
        if (null === mE) return;
        this.pendingSince = null;
        const XE = this.call((() => mE.shed(EE)), null);
        if (this.stopped) return;
        if (null === XE) return void(cE(EE) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = XE, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const uE = "gcPressure" === EE ? ++this.gcSheds : this.sheds - this.gcSheds;
        mE.AI(EE, uE, this.details())
      }
      call(EE, mE) {
        if (this.stopped) return mE;
        try {
          return EE()
        } catch (XE) {
          return this.stop(), this.onError(XE), mE
        }
      }
    }

    function QE(EE) {
      const mE = (EE, mE) => `${EE}/${(0,uE.h)(mE)}`;
      return `memory ${(0,uE.h)(EE.memoryBytes)} live ${(0,uE.h)(EE.liveBytes)} peak ${(0,uE.h)(EE.peakLiveBytes)} unused ${(0,uE.h)(EE.unusedBytes)} ceiling ${(0,uE.h)(EE.ceilingBytes)} MiB; grows upFront ${mE(EE.grows.upFront,EE.grownBytes.upFront)} ahead ${mE(EE.grows.ahead,EE.grownBytes.ahead)} inFrame ${mE(EE.grows.onDemandInFrame,EE.grownBytes.onDemandInFrame)} other ${mE(EE.grows.onDemand,EE.grownBytes.onDemand)}; refused reserves ${EE.reservesRefused} allocations ${EE.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);