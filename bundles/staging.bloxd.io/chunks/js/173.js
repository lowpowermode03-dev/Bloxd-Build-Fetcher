export const id = 173;
export const ids = [173];
export const modules = {
  10341: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      g: () => mD,
      k: () => kD
    });
    var cD = aD(1144);
    class mD extends Error {
      constructor(DD) {
        super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
      }
    }
    const kD = new class {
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
        for (const DD of this.waiting) DD()
      }
      remove() {
        this.count--
      }
      whenSlow(DD) {
        return this.count > 0 || DD.aborted ? Promise.resolve(!DD.aborted) : new Promise((ED => {
          const aD = () => {
            this.waiting.delete(aD), ED(!DD.aborted)
          };
          this.waiting.add(aD), DD.addEventListener("abort", aD, {
            once: !0
          })
        }))
      }
    };
    class TD {
      constructor(DD) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new cD.c(45e3, DD), this.slow = new cD.c(8e3, (() => {
          this.countedSlow = !0, kD.add()
        }))
      }
      restart() {
        kD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), kD.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), kD.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, kD.remove())
      }
    }
  },
  42569: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      g: () => nD,
      h: () => vD,
      l: () => TD,
      m: () => sD,
      n: () => ID
    });
    var cD = aD(879);
    const mD = 32 * aD(42308).e,
      kD = 6144,
      TD = 4608,
      vD = 512,
      nD = function() {
        const DD = yD(cD.f.maxChunkHorizAddDistance + 1, cD.f.maxChunkVertAddDistance + 1);
        let ED = DD;
        for (; uD(ED) < DD;) ED++;
        return ED
      }();

    function sD(DD) {
      return Math.floor(mD * DD / kD)
    }

    function ID(DD) {
      const ED = uD(DD);
      let aD = cD.f.maxChunkHorizAddDistance,
        mD = cD.f.maxChunkVertAddDistance;
      if (yD(aD + 1, mD + 1) <= ED) return null;
      for (; yD(aD + 1, mD + 1) > ED && (aD > 0 || mD > 0);) aD > mD ? aD-- : mD--;
      return {
        horizontal: aD,
        vertical: mD
      }
    }

    function uD(DD) {
      return DD - Math.floor(DD / 6)
    }

    function yD(DD, ED) {
      const aD = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && ED >= 2 && DD >= 2.5,
        cD = Math.max(DD, ED);
      let mD = 0;
      for (let kD = -cD; kD <= cD; kD++)
        for (let TD = -cD; TD <= cD; TD++)
          for (let vD = -cD; vD <= cD; vD++) SD(DD, ED, kD, aD && 1 === Math.abs(TD) ? 0 : TD, vD) && mD++;
      return mD
    }

    function SD(DD, ED, aD, cD, mD) {
      const kD = aD * aD + mD * mD;
      return DD === ED ? kD + cD * cD <= DD * DD : DD > ED ? Math.abs(cD) <= ED && kD + cD * cD <= DD * DD : kD <= DD * DD && kD + cD * cD <= ED * ED
    }
  },
  42580: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => GD,
      g: () => MD,
      j: () => bD,
      k: () => PD,
      p: () => SD
    });
    var cD = aD(42308),
      mD = aD(42569);
    const kD = 64 * cD.b,
      TD = 40 * cD.e,
      vD = 36 * cD.e,
      nD = 20 * cD.e,
      sD = 2 * cD.e,
      ID = 5 * cD.e,
      uD = 3 * cD.e;

    function yD(DD) {
      return "footprint" !== DD && "gcPressure" !== DD
    }

    function SD(DD) {
      return yD(DD) ? "wasm memory was refused" : "gcPressure" === DD ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const CD = 2 * cD.e,
      FD = 4 * cD.e,
      jD = 35 * cD.e + CD + FD,
      VD = 6.5 * cD.e,
      eD = 132.5 * cD.b;

    function bD(DD) {
      const ED = VD + (0, mD.m)(DD) + DD * eD;
      return Math.ceil((2 * jD + ED) / kD) * kD
    }
    bD(mD.d), cD.e, cD.e, cD.e, cD.e, cD.e;
    const WD = {
        targetBytes: TD,
        leastBytes: nD
      },
      wD = {
        targetBytes: vD,
        leastBytes: nD
      };

    function MD(DD) {
      return DD >= mD.d ? WD : wD
    }
    const AD = 2 * kD;

    function PD(DD, ED, aD) {
      return DD + ED + AD > aD
    }
    const ND = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? DD => {
        requestIdleCallback(DD)
      } : null
    };
    class GD {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ND;
        this.memory = DD, this.readPeakStoredChunks = ED, this.onError = aD, this.clock = cD, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(DD, ED, aD) {
        this.shedding = {
          shed: DD,
          report: ED,
          readDistanceInUse: aD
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
      setFootprint(DD) {
        this.footprint = DD
      }
      setGcPressure(DD) {
        this.gcPressure = {
          highEpisode: DD,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(DD) {
        this.ceilingBytes = DD, this.call((() => {
          this.memory.setCeiling(DD)
        }), void 0)
      }
      ceilingMayRefuse(DD, ED) {
        var aD;
        return PD(this.memory.memoryBytes(), DD, null !== (aD = this.ceilingBytes) && void 0 !== aD ? aD : ED)
      }
      reserveAtJoin(DD) {
        let {
          targetBytes: ED,
          leastBytes: aD
        } = DD;
        const cD = this.memory.memoryBytes(),
          mD = cD + aD,
          kD = Math.max(ED + (this.ballastOn() ? ID : 0), mD),
          TD = this.call((() => this.memory.reserveUpFront(kD) ? "target" : kD > mD && this.memory.reserveUpFront(mD) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== TD) {
          const DD = "least" === TD ? `took ${mD} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${kD} bytes was refused at ${cD} bytes; ${DD}`)
        }
        return this.joinReserveTaken = TD, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== TD && this.shedFor("joinReserve"), "none" !== TD
      }
      afterFrame() {
        if (this.stopped) return;
        const DD = this.clock.now(),
          ED = null !== this.stepsHeldUntil && DD >= this.stepsHeldUntil;
        if (ED && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && DD >= this.ballastCheckAt) {
          const ED = this.takeBallast(DD);
          if (this.stopped) return;
          if (0 === ED && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(DD), this.stopped)) return
        }
        const aD = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          cD = ED && "now" === aD ? "none" : aD,
          {
            requestIdle: mD
          } = this.clock;
        "now" === cD || null !== this.pendingSince && DD - this.pendingSince >= 500 ? this.step() : "idle" === cD && null === this.pendingSince && (null === mD ? this.step() : (this.pendingSince = DD, mD((() => {
          null !== this.pendingSince && this.step()
        })))), DD - this.statsAt >= 1e3 && (this.statsAt = DD, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(DD))
      }
      refreshStats() {
        this.call((() => {
          var DD, ED;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (ED = this.shedding.readDistanceInUse()) && void 0 !== ED ? ED : this.distanceInUse);
          null === (DD = this.footprint) || void 0 === DD || DD.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(DD, ED) {
        this.noteWorker(`Mesh${DD}`, ED)
      }
      meshWorkerGone(DD) {
        this.workerGone(`Mesh${DD}`)
      }
      noteWorldgen(DD) {
        this.noteWorker("Worldgen", DD)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(DD, ED) {
        const aD = this.workers.get(DD);
        null !== aD && void 0 !== aD && aD.gone && (this.replacedRefusals.reserves += aD.stats.reservesRefused, this.replacedRefusals.allocations += aD.stats.allocationsRefused), this.workers.set(DD, {
          stats: ED,
          gone: !1
        })
      }
      workerGone(DD) {
        const ED = this.workers.get(DD);
        ED && (ED.gone = !0)
      }
      details() {
        var DD, ED;
        const aD = this.memory.memoryBytes(),
          mD = {
            wasmMemoryNow: `${(0,cD.g)(aD)} MiB`,
            wasmMemoryMiB: String(Math.floor(aD / cD.e))
          };
        null !== this.joinReserveTaken && (mD.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (mD.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const kD = this.main;
        if (kD) {
          mD.wasmMemoryMain = tD(kD);
          const DD = Math.max(0, kD.peakLiveBytes - this.ballastPeakBytes),
            ED = 0 === this.peakStoredChunks ? "-" : (DD / this.peakStoredChunks / cD.b).toFixed(1);
          mD.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${ED} KiB`
        }
        for (const [cD, {
            stats: vD,
            gone: nD
          }] of this.workers) mD[`wasmMemory${cD}`] = tD(vD) + (nD ? " (gone)" : "");
        const TD = null !== (DD = null === (ED = this.footprint) || void 0 === ED ? void 0 : ED.describe()) && void 0 !== DD ? DD : null;
        return null !== TD && (mD.wasmMemoryFootprint = TD), mD
      }
      pageKillSnapshot() {
        var DD, ED, aD, mD, kD;
        let TD = (null !== (DD = null === (ED = this.main) || void 0 === ED ? void 0 : ED.reservesRefused) && void 0 !== DD ? DD : 0) + this.replacedRefusals.reserves,
          vD = (null !== (aD = null === (mD = this.main) || void 0 === mD ? void 0 : mD.allocationsRefused) && void 0 !== aD ? aD : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: cD
          }
          of this.workers.values()) TD += cD.reservesRefused, vD += cD.allocationsRefused;
        return {
          wasmMainMiB: Number((0, cD.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, cD.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: TD,
          refusedAllocations: vD,
          sheds: this.sheds,
          ...null === (kD = this.footprint) || void 0 === kD ? void 0 : kD.snapshot()
        }
      }
      workersMemoryBytes() {
        let DD = 0;
        for (const {
            stats: ED,
            gone: aD
          }
          of this.workers.values()) DD += aD ? 0 : ED.memoryBytes;
        return DD
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(DD) {
        const ED = this.gcPressure;
        if (null === ED) return;
        if (null !== ED.nextAt || "undefined" !== typeof document && document.hidden || (ED.nextAt = DD + 6e4), null === ED.nextAt || DD < ED.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const aD = ED.highEpisode();
        null !== aD && aD !== ED.shedEpisode && (ED.shedEpisode = aD, ED.nextAt = DD + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(sD, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(DD, ED) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(DD)), ED)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(DD) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = DD + 1e3;
        const ED = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, ED), ED
      }
      stepForBallast(DD) {
        const ED = this.reserveStep(uD, !1);
        this.stopped || (ED ? 0 !== this.takeBallast(DD) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(DD) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${DD}: frames grow on demand from here`)
      }
      shedFor(DD) {
        const {
          shedding: ED
        } = this;
        if (null === ED) return;
        this.pendingSince = null;
        const aD = this.call((() => ED.shed(DD)), null);
        if (this.stopped) return;
        if (null === aD) return void(yD(DD) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = aD, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const cD = "gcPressure" === DD ? ++this.gcSheds : this.sheds - this.gcSheds;
        ED.report(DD, cD, this.details())
      }
      call(DD, ED) {
        if (this.stopped) return ED;
        try {
          return DD()
        } catch (aD) {
          return this.stop(), this.onError(aD), ED
        }
      }
    }

    function tD(DD) {
      const ED = (DD, ED) => `${DD}/${(0,cD.g)(ED)}`;
      return `memory ${(0,cD.g)(DD.memoryBytes)} live ${(0,cD.g)(DD.liveBytes)} peak ${(0,cD.g)(DD.peakLiveBytes)} unused ${(0,cD.g)(DD.unusedBytes)} ceiling ${(0,cD.g)(DD.ceilingBytes)} MiB; grows upFront ${ED(DD.grows.upFront,DD.grownBytes.upFront)} ahead ${ED(DD.grows.ahead,DD.grownBytes.ahead)} inFrame ${ED(DD.grows.onDemandInFrame,DD.grownBytes.onDemandInFrame)} other ${ED(DD.grows.onDemand,DD.grownBytes.onDemand)}; refused reserves ${DD.reservesRefused} allocations ${DD.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);