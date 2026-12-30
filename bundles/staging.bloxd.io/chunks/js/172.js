export const id = 172;
export const ids = [172];
export const modules = {
  10413: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => aK,
      d: () => AK
    });
    var pK = iK(1116);
    class aK extends Error {
      constructor(KK) {
        super("The game server didn't answer in time"), this.leg = KK, this.name = "SeatRequestTimedOut"
      }
    }
    const AK = new class {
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
        for (const KK of this.waiting) KK()
      }
      remove() {
        this.count--
      }
      whenSlow(KK) {
        return this.count > 0 || KK.aborted ? Promise.resolve(!KK.aborted) : new Promise((wK => {
          const iK = () => {
            this.waiting.delete(iK), wK(!KK.aborted)
          };
          this.waiting.add(iK), KK.addEventListener("abort", iK, {
            once: !0
          })
        }))
      }
    };
    class XK {
      constructor(KK) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pK.c(45e3, KK), this.slow = new pK.c(8e3, (() => {
          this.countedSlow = !0, AK.add()
        }))
      }
      restart() {
        AK.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), AK.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), AK.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, AK.remove())
      }
    }
  },
  42266: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      f: () => rK,
      j: () => VK,
      m: () => XK,
      n: () => QK,
      q: () => WK
    });
    var pK = iK(866);
    const aK = 32 * iK(42027).e,
      AK = 6144,
      XK = 4608,
      VK = 512,
      rK = function() {
        const KK = vK(pK.k.maxChunkHorizAddDistance + 1, pK.k.maxChunkVertAddDistance + 1);
        let wK = KK;
        for (; UK(wK) < KK;) wK++;
        return wK
      }();

    function QK(KK) {
      return Math.floor(aK * KK / AK)
    }

    function WK(KK) {
      const wK = UK(KK);
      let iK = pK.k.maxChunkHorizAddDistance,
        aK = pK.k.maxChunkVertAddDistance;
      if (vK(iK + 1, aK + 1) <= wK) return null;
      for (; vK(iK + 1, aK + 1) > wK && (iK > 0 || aK > 0);) iK > aK ? iK-- : aK--;
      return {
        horizontal: iK,
        vertical: aK
      }
    }

    function UK(KK) {
      return KK - Math.floor(KK / 6)
    }

    function vK(KK, wK) {
      const iK = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && wK >= 2 && KK >= 2.5,
        pK = Math.max(KK, wK);
      let aK = 0;
      for (let AK = -pK; AK <= pK; AK++)
        for (let XK = -pK; XK <= pK; XK++)
          for (let VK = -pK; VK <= pK; VK++) sK(KK, wK, AK, iK && 1 === Math.abs(XK) ? 0 : XK, VK) && aK++;
      return aK
    }

    function sK(KK, wK, iK, pK, aK) {
      const AK = iK * iK + aK * aK;
      return KK === wK ? AK + pK * pK <= KK * KK : KK > wK ? Math.abs(pK) <= wK && AK + pK * pK <= KK * KK : AK <= KK * KK && AK + pK * pK <= wK * wK
    }
  },
  42279: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => hK,
      e: () => gK,
      f: () => uK,
      h: () => LK,
      m: () => sK
    });
    var pK = iK(42027),
      aK = iK(42266);
    const AK = 64 * pK.d,
      XK = 40 * pK.e,
      VK = 36 * pK.e,
      rK = 20 * pK.e,
      QK = 2 * pK.e,
      WK = 5 * pK.e,
      UK = 3 * pK.e;

    function vK(KK) {
      return "footprint" !== KK && "gcPressure" !== KK
    }

    function sK(KK) {
      return vK(KK) ? "wasm memory was refused" : "gcPressure" === KK ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const jK = 2 * pK.e,
      tK = 4 * pK.e,
      RK = 35 * pK.e + jK + tK,
      cK = 6.5 * pK.e,
      PK = 132.5 * pK.d;

    function uK(KK) {
      const wK = cK + (0, aK.n)(KK) + KK * PK;
      return Math.ceil((2 * RK + wK) / AK) * AK
    }
    uK(aK.e), pK.e, pK.e, pK.e, pK.e, pK.e;
    const YK = {
        targetBytes: XK,
        leastBytes: rK
      },
      qK = {
        targetBytes: VK,
        leastBytes: rK
      };

    function gK(KK) {
      return KK >= aK.e ? YK : qK
    }
    const IK = 2 * AK;

    function LK(KK, wK, iK) {
      return KK + wK + IK > iK
    }
    const HK = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? KK => {
        requestIdleCallback(KK)
      } : null
    };
    class hK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HK;
        this.memory = KK, this.readPeakStoredChunks = wK, this.onError = iK, this.clock = pK, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(KK, wK, iK) {
        this.shedding = {
          shed: KK,
          report: wK,
          readDistanceInUse: iK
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
      setFootprint(KK) {
        this.footprint = KK
      }
      setGcPressure(KK) {
        this.gcPressure = {
          highEpisode: KK,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(KK) {
        this.ceilingBytes = KK, this.call((() => {
          this.memory.setCeiling(KK)
        }), void 0)
      }
      ceilingMayRefuse(KK, wK) {
        var iK;
        return LK(this.memory.memoryBytes(), KK, null !== (iK = this.ceilingBytes) && void 0 !== iK ? iK : wK)
      }
      reserveAtJoin(KK) {
        let {
          targetBytes: wK,
          leastBytes: iK
        } = KK;
        const pK = this.memory.memoryBytes(),
          aK = pK + iK,
          AK = Math.max(wK + (this.ballastOn() ? WK : 0), aK),
          XK = this.call((() => this.memory.reserveUpFront(AK) ? "target" : AK > aK && this.memory.reserveUpFront(aK) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== XK) {
          const KK = "least" === XK ? `took ${aK} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${AK} bytes was refused at ${pK} bytes; ${KK}`)
        }
        return this.joinReserveTaken = XK, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== XK && this.shedFor("joinReserve"), "none" !== XK
      }
      afterFrame() {
        if (this.stopped) return;
        const KK = this.clock.now(),
          wK = null !== this.stepsHeldUntil && KK >= this.stepsHeldUntil;
        if (wK && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && KK >= this.ballastCheckAt) {
          const wK = this.takeBallast(KK);
          if (this.stopped) return;
          if (0 === wK && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(KK), this.stopped)) return
        }
        const iK = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          pK = wK && "now" === iK ? "none" : iK,
          {
            requestIdle: aK
          } = this.clock;
        "now" === pK || null !== this.pendingSince && KK - this.pendingSince >= 500 ? this.step() : "idle" === pK && null === this.pendingSince && (null === aK ? this.step() : (this.pendingSince = KK, aK((() => {
          null !== this.pendingSince && this.step()
        })))), KK - this.statsAt >= 1e3 && (this.statsAt = KK, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(KK))
      }
      refreshStats() {
        this.call((() => {
          var KK, wK;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (wK = this.shedding.readDistanceInUse()) && void 0 !== wK ? wK : this.distanceInUse);
          null === (KK = this.footprint) || void 0 === KK || KK.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(KK, wK) {
        this.noteWorker(`Mesh${KK}`, wK)
      }
      meshWorkerGone(KK) {
        this.workerGone(`Mesh${KK}`)
      }
      noteWorldgen(KK) {
        this.noteWorker("Worldgen", KK)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(KK, wK) {
        const iK = this.workers.get(KK);
        null !== iK && void 0 !== iK && iK.gone && (this.replacedRefusals.reserves += iK.stats.reservesRefused, this.replacedRefusals.allocations += iK.stats.allocationsRefused), this.workers.set(KK, {
          stats: wK,
          gone: !1
        })
      }
      workerGone(KK) {
        const wK = this.workers.get(KK);
        wK && (wK.gone = !0)
      }
      details() {
        var KK, wK;
        const iK = this.memory.memoryBytes(),
          aK = {
            wasmMemoryNow: `${(0,pK.h)(iK)} MiB`,
            wasmMemoryMiB: String(Math.floor(iK / pK.e))
          };
        null !== this.joinReserveTaken && (aK.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (aK.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const AK = this.main;
        if (AK) {
          aK.wasmMemoryMain = NK(AK);
          const KK = Math.max(0, AK.peakLiveBytes - this.ballastPeakBytes),
            wK = 0 === this.peakStoredChunks ? "-" : (KK / this.peakStoredChunks / pK.d).toFixed(1);
          aK.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${wK} KiB`
        }
        for (const [pK, {
            stats: VK,
            gone: rK
          }] of this.workers) aK[`wasmMemory${pK}`] = NK(VK) + (rK ? " (gone)" : "");
        const XK = null !== (KK = null === (wK = this.footprint) || void 0 === wK ? void 0 : wK.describe()) && void 0 !== KK ? KK : null;
        return null !== XK && (aK.wasmMemoryFootprint = XK), aK
      }
      pageKillSnapshot() {
        var KK, wK, iK, aK, AK;
        let XK = (null !== (KK = null === (wK = this.main) || void 0 === wK ? void 0 : wK.reservesRefused) && void 0 !== KK ? KK : 0) + this.replacedRefusals.reserves,
          VK = (null !== (iK = null === (aK = this.main) || void 0 === aK ? void 0 : aK.allocationsRefused) && void 0 !== iK ? iK : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: pK
          }
          of this.workers.values()) XK += pK.reservesRefused, VK += pK.allocationsRefused;
        return {
          wasmMainMiB: Number((0, pK.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, pK.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: XK,
          refusedAllocations: VK,
          sheds: this.sheds,
          ...null === (AK = this.footprint) || void 0 === AK ? void 0 : AK.snapshot()
        }
      }
      workersMemoryBytes() {
        let KK = 0;
        for (const {
            stats: wK,
            gone: iK
          }
          of this.workers.values()) KK += iK ? 0 : wK.memoryBytes;
        return KK
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(KK) {
        const wK = this.gcPressure;
        if (null === wK) return;
        if (null !== wK.nextAt || "undefined" !== typeof document && document.hidden || (wK.nextAt = KK + 6e4), null === wK.nextAt || KK < wK.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const iK = wK.highEpisode();
        null !== iK && iK !== wK.shedEpisode && (wK.shedEpisode = iK, wK.nextAt = KK + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(QK, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(KK, wK) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(KK)), wK)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(KK) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = KK + 1e3;
        const wK = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, wK), wK
      }
      stepForBallast(KK) {
        const wK = this.reserveStep(UK, !1);
        this.stopped || (wK ? 0 !== this.takeBallast(KK) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(KK) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${KK}: frames grow on demand from here`)
      }
      shedFor(KK) {
        const {
          shedding: wK
        } = this;
        if (null === wK) return;
        this.pendingSince = null;
        const iK = this.call((() => wK.shed(KK)), null);
        if (this.stopped) return;
        if (null === iK) return void(vK(KK) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = iK, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const pK = "gcPressure" === KK ? ++this.gcSheds : this.sheds - this.gcSheds;
        wK.report(KK, pK, this.details())
      }
      call(KK, wK) {
        if (this.stopped) return wK;
        try {
          return KK()
        } catch (iK) {
          return this.stop(), this.onError(iK), wK
        }
      }
    }

    function NK(KK) {
      const wK = (KK, wK) => `${KK}/${(0,pK.h)(wK)}`;
      return `memory ${(0,pK.h)(KK.memoryBytes)} live ${(0,pK.h)(KK.liveBytes)} peak ${(0,pK.h)(KK.peakLiveBytes)} unused ${(0,pK.h)(KK.unusedBytes)} ceiling ${(0,pK.h)(KK.ceilingBytes)} MiB; grows upFront ${wK(KK.grows.upFront,KK.grownBytes.upFront)} ahead ${wK(KK.grows.ahead,KK.grownBytes.ahead)} inFrame ${wK(KK.grows.onDemandInFrame,KK.grownBytes.onDemandInFrame)} other ${wK(KK.grows.onDemand,KK.grownBytes.onDemand)}; refused reserves ${KK.reservesRefused} allocations ${KK.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);