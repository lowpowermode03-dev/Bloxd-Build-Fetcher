export const id = 171;
export const ids = [171];
export const modules = {
  10131: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(1149);
    class sZ extends Error {
      constructor(ZZ) {
        super("The game server didn't answer in time"), this.leg = ZZ, this.name = "SeatRequestTimedOut"
      }
    }
    const GZ = new class {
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
        for (const ZZ of this.waiting) ZZ()
      }
      remove() {
        this.count--
      }
      whenSlow(ZZ) {
        return this.count > 0 || ZZ.aborted ? Promise.resolve(!ZZ.aborted) : new Promise((fZ => {
          const QZ = () => {
            this.waiting.delete(QZ), fZ(!ZZ.aborted)
          };
          this.waiting.add(QZ), ZZ.addEventListener("abort", QZ, {
            once: !0
          })
        }))
      }
    };
    class pZ {
      constructor(ZZ) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new aZ.b(45e3, ZZ), this.slow = new aZ.b(8e3, (() => {
          this.countedSlow = !0, GZ.add()
        }))
      }
      restart() {
        GZ.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), GZ.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), GZ.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, GZ.remove())
      }
    }
  },
  42048: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 1024,
      sZ = 1024 * aZ;

    function GZ(ZZ) {
      return (ZZ / sZ).toFixed(1)
    }
  },
  42326: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      d: () => rZ,
      f: () => yZ,
      j: () => pZ,
      k: () => NZ,
      o: () => gZ
    });
    var aZ = QZ(913);
    const sZ = 32 * QZ(42048).f,
      GZ = 6144,
      pZ = 4608,
      yZ = 512,
      rZ = function() {
        const ZZ = CZ(aZ.h.maxChunkHorizAddDistance + 1, aZ.h.maxChunkVertAddDistance + 1);
        let fZ = ZZ;
        for (; IZ(fZ) < ZZ;) fZ++;
        return fZ
      }();

    function NZ(ZZ) {
      return Math.floor(sZ * ZZ / GZ)
    }

    function gZ(ZZ) {
      const fZ = IZ(ZZ);
      let QZ = aZ.h.maxChunkHorizAddDistance,
        sZ = aZ.h.maxChunkVertAddDistance;
      if (CZ(QZ + 1, sZ + 1) <= fZ) return null;
      for (; CZ(QZ + 1, sZ + 1) > fZ && (QZ > 0 || sZ > 0);) QZ > sZ ? QZ-- : sZ--;
      return {
        horizontal: QZ,
        vertical: sZ
      }
    }

    function IZ(ZZ) {
      return ZZ - Math.floor(ZZ / 6)
    }

    function CZ(ZZ, fZ) {
      const QZ = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && fZ >= 2 && ZZ >= 2.5,
        aZ = Math.max(ZZ, fZ);
      let sZ = 0;
      for (let GZ = -aZ; GZ <= aZ; GZ++)
        for (let pZ = -aZ; pZ <= aZ; pZ++)
          for (let yZ = -aZ; yZ <= aZ; yZ++) KZ(ZZ, fZ, GZ, QZ && 1 === Math.abs(pZ) ? 0 : pZ, yZ) && sZ++;
      return sZ
    }

    function KZ(ZZ, fZ, QZ, aZ, sZ) {
      const GZ = QZ * QZ + sZ * sZ;
      return ZZ === fZ ? GZ + aZ * aZ <= ZZ * ZZ : ZZ > fZ ? Math.abs(aZ) <= fZ && GZ + aZ * aZ <= ZZ * ZZ : GZ <= ZZ * ZZ && GZ + aZ * aZ <= fZ * fZ
    }
  },
  42338: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => SZ,
      j: () => cZ,
      n: () => oZ,
      q: () => AZ,
      s: () => KZ
    });
    var aZ = QZ(42048),
      sZ = QZ(42326);
    const GZ = 64 * aZ.e,
      pZ = 40 * aZ.f,
      yZ = 36 * aZ.f,
      rZ = 20 * aZ.f,
      NZ = 2 * aZ.f,
      gZ = 5 * aZ.f,
      IZ = 3 * aZ.f;

    function CZ(ZZ) {
      return "footprint" !== ZZ && "gcPressure" !== ZZ
    }

    function KZ(ZZ) {
      return CZ(ZZ) ? "wasm memory was refused" : "gcPressure" === ZZ ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const vZ = 2 * aZ.f,
      uZ = 4 * aZ.f,
      qZ = 35 * aZ.f + vZ + uZ,
      zZ = 6.5 * aZ.f,
      hZ = 132.5 * aZ.e;

    function oZ(ZZ) {
      const fZ = zZ + (0, sZ.k)(ZZ) + ZZ * hZ;
      return Math.ceil((2 * qZ + fZ) / GZ) * GZ
    }
    oZ(sZ.c), aZ.f, aZ.f, aZ.f, aZ.f, aZ.f;
    const nZ = {
        targetBytes: pZ,
        leastBytes: rZ
      },
      JZ = {
        targetBytes: yZ,
        leastBytes: rZ
      };

    function cZ(ZZ) {
      return ZZ >= sZ.c ? nZ : JZ
    }
    const bZ = 2 * GZ;

    function AZ(ZZ, fZ, QZ) {
      return ZZ + fZ + bZ > QZ
    }
    const WZ = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ZZ => {
        requestIdleCallback(ZZ)
      } : null
    };
    class SZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WZ;
        this.memory = ZZ, this.readPeakStoredChunks = fZ, this.onError = QZ, this.clock = aZ, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ZZ, fZ, QZ) {
        this.shedding = {
          shed: ZZ,
          report: fZ,
          readDistanceInUse: QZ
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
      setFootprint(ZZ) {
        this.footprint = ZZ
      }
      setGcPressure(ZZ) {
        this.gcPressure = {
          highEpisode: ZZ,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ZZ) {
        this.ceilingBytes = ZZ, this.call((() => {
          this.memory.setCeiling(ZZ)
        }), void 0)
      }
      ceilingMayRefuse(ZZ, fZ) {
        var QZ;
        return AZ(this.memory.memoryBytes(), ZZ, null !== (QZ = this.ceilingBytes) && void 0 !== QZ ? QZ : fZ)
      }
      reserveAtJoin(ZZ) {
        let {
          targetBytes: fZ,
          leastBytes: QZ
        } = ZZ;
        const aZ = this.memory.memoryBytes(),
          sZ = aZ + QZ,
          GZ = Math.max(fZ + (this.ballastOn() ? gZ : 0), sZ),
          pZ = this.call((() => this.memory.reserveUpFront(GZ) ? "target" : GZ > sZ && this.memory.reserveUpFront(sZ) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== pZ) {
          const ZZ = "least" === pZ ? `took ${sZ} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${GZ} bytes was refused at ${aZ} bytes; ${ZZ}`)
        }
        return this.joinReserveTaken = pZ, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pZ && this.shedFor("joinReserve"), "none" !== pZ
      }
      afterFrame() {
        if (this.stopped) return;
        const ZZ = this.clock.now(),
          fZ = null !== this.stepsHeldUntil && ZZ >= this.stepsHeldUntil;
        if (fZ && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ZZ >= this.ballastCheckAt) {
          const fZ = this.takeBallast(ZZ);
          if (this.stopped) return;
          if (0 === fZ && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ZZ), this.stopped)) return
        }
        const QZ = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          aZ = fZ && "now" === QZ ? "none" : QZ,
          {
            requestIdle: sZ
          } = this.clock;
        "now" === aZ || null !== this.pendingSince && ZZ - this.pendingSince >= 500 ? this.step() : "idle" === aZ && null === this.pendingSince && (null === sZ ? this.step() : (this.pendingSince = ZZ, sZ((() => {
          null !== this.pendingSince && this.step()
        })))), ZZ - this.statsAt >= 1e3 && (this.statsAt = ZZ, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ZZ))
      }
      refreshStats() {
        this.call((() => {
          var ZZ, fZ;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (fZ = this.shedding.readDistanceInUse()) && void 0 !== fZ ? fZ : this.distanceInUse);
          null === (ZZ = this.footprint) || void 0 === ZZ || ZZ.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ZZ, fZ) {
        this.noteWorker(`Mesh${ZZ}`, fZ)
      }
      meshWorkerGone(ZZ) {
        this.workerGone(`Mesh${ZZ}`)
      }
      noteWorldgen(ZZ) {
        this.noteWorker("Worldgen", ZZ)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ZZ, fZ) {
        const QZ = this.workers.get(ZZ);
        null !== QZ && void 0 !== QZ && QZ.gone && (this.replacedRefusals.reserves += QZ.stats.reservesRefused, this.replacedRefusals.allocations += QZ.stats.allocationsRefused), this.workers.set(ZZ, {
          stats: fZ,
          gone: !1
        })
      }
      workerGone(ZZ) {
        const fZ = this.workers.get(ZZ);
        fZ && (fZ.gone = !0)
      }
      details() {
        var ZZ, fZ;
        const QZ = this.memory.memoryBytes(),
          sZ = {
            wasmMemoryNow: `${(0,aZ.h)(QZ)} MiB`,
            wasmMemoryMiB: String(Math.floor(QZ / aZ.f))
          };
        null !== this.joinReserveTaken && (sZ.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (sZ.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const GZ = this.main;
        if (GZ) {
          sZ.wasmMemoryMain = LZ(GZ);
          const ZZ = Math.max(0, GZ.peakLiveBytes - this.ballastPeakBytes),
            fZ = 0 === this.peakStoredChunks ? "-" : (ZZ / this.peakStoredChunks / aZ.e).toFixed(1);
          sZ.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${fZ} KiB`
        }
        for (const [aZ, {
            stats: yZ,
            gone: rZ
          }] of this.workers) sZ[`wasmMemory${aZ}`] = LZ(yZ) + (rZ ? " (gone)" : "");
        const pZ = null !== (ZZ = null === (fZ = this.footprint) || void 0 === fZ ? void 0 : fZ.describe()) && void 0 !== ZZ ? ZZ : null;
        return null !== pZ && (sZ.wasmMemoryFootprint = pZ), sZ
      }
      pageKillSnapshot() {
        var ZZ, fZ, QZ, sZ, GZ;
        let pZ = (null !== (ZZ = null === (fZ = this.main) || void 0 === fZ ? void 0 : fZ.reservesRefused) && void 0 !== ZZ ? ZZ : 0) + this.replacedRefusals.reserves,
          yZ = (null !== (QZ = null === (sZ = this.main) || void 0 === sZ ? void 0 : sZ.allocationsRefused) && void 0 !== QZ ? QZ : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: aZ
          }
          of this.workers.values()) pZ += aZ.reservesRefused, yZ += aZ.allocationsRefused;
        return {
          wasmMainMiB: Number((0, aZ.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, aZ.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: pZ,
          refusedAllocations: yZ,
          sheds: this.sheds,
          ...null === (GZ = this.footprint) || void 0 === GZ ? void 0 : GZ.snapshot()
        }
      }
      workersMemoryBytes() {
        let ZZ = 0;
        for (const {
            stats: fZ,
            gone: QZ
          }
          of this.workers.values()) ZZ += QZ ? 0 : fZ.memoryBytes;
        return ZZ
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ZZ) {
        const fZ = this.gcPressure;
        if (null === fZ) return;
        if (null !== fZ.nextAt || "undefined" !== typeof document && document.hidden || (fZ.nextAt = ZZ + 6e4), null === fZ.nextAt || ZZ < fZ.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const QZ = fZ.highEpisode();
        null !== QZ && QZ !== fZ.shedEpisode && (fZ.shedEpisode = QZ, fZ.nextAt = ZZ + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(NZ, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(ZZ, fZ) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ZZ)), fZ)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ZZ) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = ZZ + 1e3;
        const fZ = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, fZ), fZ
      }
      stepForBallast(ZZ) {
        const fZ = this.reserveStep(IZ, !1);
        this.stopped || (fZ ? 0 !== this.takeBallast(ZZ) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ZZ) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ZZ}: frames grow on demand from here`)
      }
      shedFor(ZZ) {
        const {
          shedding: fZ
        } = this;
        if (null === fZ) return;
        this.pendingSince = null;
        const QZ = this.call((() => fZ.shed(ZZ)), null);
        if (this.stopped) return;
        if (null === QZ) return void(CZ(ZZ) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = QZ, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const aZ = "gcPressure" === ZZ ? ++this.gcSheds : this.sheds - this.gcSheds;
        fZ.report(ZZ, aZ, this.details())
      }
      call(ZZ, fZ) {
        if (this.stopped) return fZ;
        try {
          return ZZ()
        } catch (QZ) {
          return this.stop(), this.onError(QZ), fZ
        }
      }
    }

    function LZ(ZZ) {
      const fZ = (ZZ, fZ) => `${ZZ}/${(0,aZ.h)(fZ)}`;
      return `memory ${(0,aZ.h)(ZZ.memoryBytes)} live ${(0,aZ.h)(ZZ.liveBytes)} peak ${(0,aZ.h)(ZZ.peakLiveBytes)} unused ${(0,aZ.h)(ZZ.unusedBytes)} ceiling ${(0,aZ.h)(ZZ.ceilingBytes)} MiB; grows upFront ${fZ(ZZ.grows.upFront,ZZ.grownBytes.upFront)} ahead ${fZ(ZZ.grows.ahead,ZZ.grownBytes.ahead)} inFrame ${fZ(ZZ.grows.onDemandInFrame,ZZ.grownBytes.onDemandInFrame)} other ${fZ(ZZ.grows.onDemand,ZZ.grownBytes.onDemand)}; refused reserves ${ZZ.reservesRefused} allocations ${ZZ.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);