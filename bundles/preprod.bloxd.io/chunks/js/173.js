export const id = 173;
export const ids = [173];
export const modules = {
  10426: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => rU,
      D: () => nU,
      F: () => VU,
      I: () => bU,
      L: () => KU,
      d: () => dU,
      g: () => DU,
      i: () => AU,
      m: () => HU,
      n: () => sU,
      r: () => hU,
      s: () => cU,
      w: () => XU,
      x: () => vU
    });
    var EU = aU(1182);
    const cU = 1e3,
      XU = 500,
      dU = 2500,
      HU = 5e3,
      sU = 2,
      hU = 16e3,
      DU = 250,
      vU = 2e4,
      AU = 8e3;
    class nU extends Error {
      constructor(UU) {
        super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
      }
    }
    class MU {
      constructor() {
        this.count = 0, this.answers = 0, this.waiting = new Set
      }
      get answered() {
        return this.answers
      }
      answer() {
        this.answers++
      }
      get awaited() {
        return this.waiting.size > 0
      }
      add() {
        this.count++;
        for (const UU of this.waiting) UU()
      }
      remove() {
        this.count--
      }
      whenSlow(UU) {
        return this.count > 0 || UU.aborted ? Promise.resolve(!UU.aborted) : new Promise((pU => {
          const aU = () => {
            this.waiting.delete(aU), pU(!UU.aborted)
          };
          this.waiting.add(aU), UU.addEventListener("abort", aU, {
            once: !0
          })
        }))
      }
    }
    const KU = new MU,
      VU = new MU,
      bU = new MU;
    class CU {
      constructor(UU, pU, aU) {
        this.legs = pU, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new EU.b(UU, (() => {
          void 0 !== aU ? this.countdown = new EU.b(DU, (() => {
            pU.awaited && aU(), setTimeout((() => {
              this.count()
            }), 0)
          })) : this.count()
        }))
      }
      count() {
        this.stopped || (this.counted = !0, this.legs.add())
      }
      stop() {
        this.stopped = !0, this.countdown.stop(), this.counted && (this.counted = !1, this.legs.remove())
      }
    }
    class rU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.readAnswers = aU, this.timeout = void 0, this.slow = new CU(8e3, KU), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new EU.b(45e3, (() => {
          this.readAnswers(), UU()
        })), this.quiet = "seat" === pU ? new CU(cU, VU) : null
      }
      stop() {
        var UU, pU;
        this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (UU = this.quiet) || void 0 === UU || UU.stop(), null === (pU = this.silentRoom) || void 0 === pU || pU.stop()
      }
      heard() {
        VU.answer()
      }
      answered() {
        this.stop(), KU.answer()
      }
      socketOpened() {
        this.slow.stop(), KU.answer(), this.stopped || (this.silentRoom = new CU(8e3, bU, this.readAnswers))
      }
    }
  },
  42790: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      f: () => sU,
      j: () => HU,
      l: () => dU,
      m: () => hU,
      n: () => DU
    });
    var EU = aU(951);
    const cU = 32 * aU(42514).e,
      XU = 6144,
      dU = 4608,
      HU = 512,
      sU = function() {
        const UU = AU(EU.f.maxChunkHorizAddDistance + 1, EU.f.maxChunkVertAddDistance + 1);
        let pU = UU;
        for (; vU(pU) < UU;) pU++;
        return pU
      }();

    function hU(UU) {
      return Math.floor(cU * UU / XU)
    }

    function DU(UU) {
      const pU = vU(UU);
      let aU = EU.f.maxChunkHorizAddDistance,
        cU = EU.f.maxChunkVertAddDistance;
      if (AU(aU + 1, cU + 1) <= pU) return null;
      for (; AU(aU + 1, cU + 1) > pU && (aU > 0 || cU > 0);) aU > cU ? aU-- : cU--;
      return {
        horizontal: aU,
        vertical: cU
      }
    }

    function vU(UU) {
      return UU - Math.floor(UU / 6)
    }

    function AU(UU, pU) {
      const aU = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && pU >= 2 && UU >= 2.5,
        EU = Math.max(UU, pU);
      let cU = 0;
      for (let XU = -EU; XU <= EU; XU++)
        for (let dU = -EU; dU <= EU; dU++)
          for (let HU = -EU; HU <= EU; HU++) nU(UU, pU, XU, aU && 1 === Math.abs(dU) ? 0 : dU, HU) && cU++;
      return cU
    }

    function nU(UU, pU, aU, EU, cU) {
      const XU = aU * aU + cU * cU;
      return UU === pU ? XU + EU * EU <= UU * UU : UU > pU ? Math.abs(EU) <= pU && XU + EU * EU <= UU * UU : XU <= UU * UU && XU + EU * EU <= pU * pU
    }
  },
  10439: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => HU,
      d: () => hU,
      g: () => XU,
      k: () => dU,
      m: () => cU,
      q: () => nU,
      t: () => DU,
      v: () => sU,
      w: () => AU,
      z: () => vU
    });
    var EU = aU(2618);
    const cU = new Uint8Array([12]),
      XU = 2e3,
      dU = 257;

    function HU(UU) {
      const pU = new Uint8Array(4);
      return new DataView(pU.buffer).setUint32(0, UU, !0), pU
    }
    class sU extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class hU extends Error {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(UU), this.stage = pU, this.code = aU, this.serverText = EU, this.socketOpened = cU, this.name = "JoinError"
      }
    }
    class DU extends Error {
      constructor(UU) {
        super(UU), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class vU extends Error {
      constructor(UU) {
        super((0, EU.h)(UU), {
          cause: UU
        }), this.name = "TrafficCheckError"
      }
    }
    class AU extends Error {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(UU, {
          cause: aU
        }), this.networkLost = pU, this.httpStatus = EU, this.name = "SeatRequestError"
      }
    }
    class nU extends Error {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.code = pU, this.serverText = aU, this.name = "MatchmakeError"
      }
    }
  },
  42805: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => FU,
      g: () => WU,
      k: () => rU,
      o: () => lU,
      q: () => nU
    });
    var EU = aU(42514),
      cU = aU(42790);
    const XU = 64 * EU.b,
      dU = 40 * EU.e,
      HU = 36 * EU.e,
      sU = 20 * EU.e,
      hU = 2 * EU.e,
      DU = 5 * EU.e,
      vU = 3 * EU.e;

    function AU(UU) {
      return "footprint" !== UU && "gcPressure" !== UU
    }

    function nU(UU) {
      return AU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const MU = 2 * EU.e,
      KU = 4 * EU.e,
      VU = 35 * EU.e + MU + KU,
      bU = 6.5 * EU.e,
      CU = 132.5 * EU.b;

    function rU(UU) {
      const pU = bU + (0, cU.m)(UU) + UU * CU;
      return Math.ceil((2 * VU + pU) / XU) * XU
    }
    rU(cU.d), EU.e, EU.e, EU.e, EU.e, EU.e;
    const TU = {
        targetBytes: dU,
        leastBytes: sU
      },
      fU = {
        targetBytes: HU,
        leastBytes: sU
      };

    function WU(UU) {
      return UU >= cU.d ? TU : fU
    }
    const qU = 2 * XU;

    function lU(UU, pU, aU) {
      return UU + pU + qU > aU
    }
    const RU = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? UU => {
        requestIdleCallback(UU)
      } : null
    };
    class FU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RU;
        this.memory = UU, this.readPeakStoredChunks = pU, this.onError = aU, this.clock = EU, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(UU, pU, aU) {
        this.shedding = {
          shed: UU,
          report: pU,
          readDistanceInUse: aU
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
      setFootprint(UU) {
        this.footprint = UU
      }
      setGcPressure(UU) {
        this.gcPressure = {
          highEpisode: UU,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(UU) {
        this.ceilingBytes = UU, this.call((() => {
          this.memory.setCeiling(UU)
        }), void 0)
      }
      ceilingMayRefuse(UU, pU) {
        var aU;
        return lU(this.memory.memoryBytes(), UU, null !== (aU = this.ceilingBytes) && void 0 !== aU ? aU : pU)
      }
      reserveAtJoin(UU) {
        let {
          targetBytes: pU,
          leastBytes: aU
        } = UU;
        const EU = this.memory.memoryBytes(),
          cU = EU + aU,
          XU = Math.max(pU + (this.ballastOn() ? DU : 0), cU),
          dU = this.call((() => this.memory.reserveUpFront(XU) ? "target" : XU > cU && this.memory.reserveUpFront(cU) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== dU) {
          const UU = "least" === dU ? `took ${cU} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${XU} bytes was refused at ${EU} bytes; ${UU}`)
        }
        return this.joinReserveTaken = dU, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== dU && this.shedFor("joinReserve"), "none" !== dU
      }
      afterFrame() {
        if (this.stopped) return;
        const UU = this.clock.now(),
          pU = null !== this.stepsHeldUntil && UU >= this.stepsHeldUntil;
        if (pU && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && UU >= this.ballastCheckAt) {
          const pU = this.takeBallast(UU);
          if (this.stopped) return;
          if (0 === pU && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(UU), this.stopped)) return
        }
        const aU = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          EU = pU && "now" === aU ? "none" : aU,
          {
            requestIdle: cU
          } = this.clock;
        "now" === EU || null !== this.pendingSince && UU - this.pendingSince >= 500 ? this.step() : "idle" === EU && null === this.pendingSince && (null === cU ? this.step() : (this.pendingSince = UU, cU((() => {
          null !== this.pendingSince && this.step()
        })))), UU - this.statsAt >= 1e3 && (this.statsAt = UU, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(UU))
      }
      refreshStats() {
        this.call((() => {
          var UU, pU;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (pU = this.shedding.readDistanceInUse()) && void 0 !== pU ? pU : this.distanceInUse);
          null === (UU = this.footprint) || void 0 === UU || UU.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(UU, pU) {
        this.noteWorker(`Mesh${UU}`, pU)
      }
      meshWorkerGone(UU) {
        this.workerGone(`Mesh${UU}`)
      }
      noteWorldgen(UU) {
        this.noteWorker("Worldgen", UU)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(UU, pU) {
        const aU = this.workers.get(UU);
        null !== aU && void 0 !== aU && aU.gone && (this.replacedRefusals.reserves += aU.stats.reservesRefused, this.replacedRefusals.allocations += aU.stats.allocationsRefused), this.workers.set(UU, {
          stats: pU,
          gone: !1
        })
      }
      workerGone(UU) {
        const pU = this.workers.get(UU);
        pU && (pU.gone = !0)
      }
      details() {
        var UU, pU;
        const aU = this.memory.memoryBytes(),
          cU = {
            wasmMemoryNow: `${(0,EU.i)(aU)} MiB`,
            wasmMemoryMiB: String(Math.floor(aU / EU.e))
          };
        null !== this.joinReserveTaken && (cU.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (cU.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const XU = this.main;
        if (XU) {
          cU.wasmMemoryMain = PU(XU);
          const UU = Math.max(0, XU.peakLiveBytes - this.ballastPeakBytes),
            pU = 0 === this.peakStoredChunks ? "-" : (UU / this.peakStoredChunks / EU.b).toFixed(1);
          cU.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${pU} KiB`
        }
        for (const [EU, {
            stats: HU,
            gone: sU
          }] of this.workers) cU[`wasmMemory${EU}`] = PU(HU) + (sU ? " (gone)" : "");
        const dU = null !== (UU = null === (pU = this.footprint) || void 0 === pU ? void 0 : pU.describe()) && void 0 !== UU ? UU : null;
        return null !== dU && (cU.wasmMemoryFootprint = dU), cU
      }
      pageKillSnapshot() {
        var UU, pU, aU, cU, XU;
        let dU = (null !== (UU = null === (pU = this.main) || void 0 === pU ? void 0 : pU.reservesRefused) && void 0 !== UU ? UU : 0) + this.replacedRefusals.reserves,
          HU = (null !== (aU = null === (cU = this.main) || void 0 === cU ? void 0 : cU.allocationsRefused) && void 0 !== aU ? aU : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: EU
          }
          of this.workers.values()) dU += EU.reservesRefused, HU += EU.allocationsRefused;
        return {
          wasmMainMiB: Number((0, EU.i)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, EU.i)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: dU,
          refusedAllocations: HU,
          sheds: this.sheds,
          ...null === (XU = this.footprint) || void 0 === XU ? void 0 : XU.snapshot()
        }
      }
      workersMemoryBytes() {
        let UU = 0;
        for (const {
            stats: pU,
            gone: aU
          }
          of this.workers.values()) UU += aU ? 0 : pU.memoryBytes;
        return UU
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(UU) {
        const pU = this.gcPressure;
        if (null === pU) return;
        if (null !== pU.nextAt || "undefined" !== typeof document && document.hidden || (pU.nextAt = UU + 6e4), null === pU.nextAt || UU < pU.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const aU = pU.highEpisode();
        null !== aU && aU !== pU.shedEpisode && (pU.shedEpisode = aU, pU.nextAt = UU + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(hU, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(UU, pU) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(UU)), pU)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(UU) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = UU + 1e3;
        const pU = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, pU), pU
      }
      stepForBallast(UU) {
        const pU = this.reserveStep(vU, !1);
        this.stopped || (pU ? 0 !== this.takeBallast(UU) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(UU) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${UU}: frames grow on demand from here`)
      }
      shedFor(UU) {
        const {
          shedding: pU
        } = this;
        if (null === pU) return;
        this.pendingSince = null;
        const aU = this.call((() => pU.shed(UU)), null);
        if (this.stopped) return;
        if (null === aU) return void(AU(UU) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = aU, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const EU = "gcPressure" === UU ? ++this.gcSheds : this.sheds - this.gcSheds;
        pU.report(UU, EU, this.details())
      }
      call(UU, pU) {
        if (this.stopped) return pU;
        try {
          return UU()
        } catch (aU) {
          return this.stop(), this.onError(aU), pU
        }
      }
    }

    function PU(UU) {
      const pU = (UU, pU) => `${UU}/${(0,EU.i)(pU)}`;
      return `memory ${(0,EU.i)(UU.memoryBytes)} live ${(0,EU.i)(UU.liveBytes)} peak ${(0,EU.i)(UU.peakLiveBytes)} unused ${(0,EU.i)(UU.unusedBytes)} ceiling ${(0,EU.i)(UU.ceilingBytes)} MiB; grows upFront ${pU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${pU(UU.grows.ahead,UU.grownBytes.ahead)} inFrame ${pU(UU.grows.onDemandInFrame,UU.grownBytes.onDemandInFrame)} other ${pU(UU.grows.onDemand,UU.grownBytes.onDemand)}; refused reserves ${UU.reservesRefused} allocations ${UU.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);