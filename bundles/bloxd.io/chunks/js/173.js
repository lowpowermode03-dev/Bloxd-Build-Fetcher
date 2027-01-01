export const id = 173;
export const ids = [173];
export const modules = {
  10489: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => UC,
      B: () => MC,
      C: () => tC,
      D: () => JC,
      F: () => iC,
      e: () => gC,
      f: () => vC,
      j: () => nC,
      m: () => yC,
      p: () => kC,
      q: () => GC,
      s: () => wC,
      u: () => cC,
      x: () => pC
    });
    var IC = zC(1229);
    const wC = 1e3,
      cC = 500,
      gC = 2500,
      yC = 5e3,
      kC = 2,
      GC = 16e3,
      vC = 250,
      pC = 2e4,
      nC = 8e3;
    class MC extends Error {
      constructor(CC) {
        super("The game server didn't answer in time"), this.leg = CC, this.name = "SeatRequestTimedOut"
      }
    }
    class NC {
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
        for (const CC of this.waiting) CC()
      }
      remove() {
        this.count--
      }
      whenSlow(CC) {
        return this.count > 0 || CC.aborted ? Promise.resolve(!CC.aborted) : new Promise((FC => {
          const zC = () => {
            this.waiting.delete(zC), FC(!CC.aborted)
          };
          this.waiting.add(zC), CC.addEventListener("abort", zC, {
            once: !0
          })
        }))
      }
    }
    const iC = new NC,
      tC = new NC,
      JC = new NC;
    class fC {
      constructor(CC, FC, zC) {
        this.legs = FC, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new IC.e(CC, (() => {
          void 0 !== zC ? this.countdown = new IC.e(vC, (() => {
            FC.awaited && zC(), setTimeout((() => {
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
    class UC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.readAnswers = zC, this.timeout = void 0, this.slow = new fC(8e3, iC), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new IC.e(45e3, (() => {
          this.readAnswers(), CC()
        })), this.quiet = "seat" === FC ? new fC(wC, tC) : null
      }
      stop() {
        var CC, FC;
        this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (CC = this.quiet) || void 0 === CC || CC.stop(), null === (FC = this.silentRoom) || void 0 === FC || FC.stop()
      }
      heard() {
        tC.answer()
      }
      answered() {
        this.stop(), iC.answer()
      }
      socketOpened() {
        this.slow.stop(), iC.answer(), this.stopped || (this.silentRoom = new fC(8e3, JC, this.readAnswers))
      }
    }
  },
  42540: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => kC,
      g: () => yC,
      k: () => gC,
      m: () => GC,
      p: () => vC
    });
    var IC = zC(990);
    const wC = 32 * zC(42280).d,
      cC = 6144,
      gC = 4608,
      yC = 512,
      kC = function() {
        const CC = nC(IC.j.maxChunkHorizAddDistance + 1, IC.j.maxChunkVertAddDistance + 1);
        let FC = CC;
        for (; pC(FC) < CC;) FC++;
        return FC
      }();

    function GC(CC) {
      return Math.floor(wC * CC / cC)
    }

    function vC(CC) {
      const FC = pC(CC);
      let zC = IC.j.maxChunkHorizAddDistance,
        wC = IC.j.maxChunkVertAddDistance;
      if (nC(zC + 1, wC + 1) <= FC) return null;
      for (; nC(zC + 1, wC + 1) > FC && (zC > 0 || wC > 0);) zC > wC ? zC-- : wC--;
      return {
        horizontal: zC,
        vertical: wC
      }
    }

    function pC(CC) {
      return CC - Math.floor(CC / 6)
    }

    function nC(CC, FC) {
      const zC = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && FC >= 2 && CC >= 2.5,
        IC = Math.max(CC, FC);
      let wC = 0;
      for (let cC = -IC; cC <= IC; cC++)
        for (let gC = -IC; gC <= IC; gC++)
          for (let yC = -IC; yC <= IC; yC++) MC(CC, FC, cC, zC && 1 === Math.abs(gC) ? 0 : gC, yC) && wC++;
      return wC
    }

    function MC(CC, FC, zC, IC, wC) {
      const cC = zC * zC + wC * wC;
      return CC === FC ? cC + IC * IC <= CC * CC : CC > FC ? Math.abs(IC) <= FC && cC + IC * IC <= CC * CC : cC <= CC * CC && cC + IC * IC <= FC * FC
    }
  },
  10505: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      c: () => cC,
      d: () => gC,
      h: () => wC,
      k: () => MC,
      n: () => vC,
      o: () => kC,
      r: () => nC,
      v: () => pC,
      x: () => yC
    });
    var IC = zC(2616);
    const wC = new Uint8Array([12]),
      cC = 2e3,
      gC = 257;

    function yC(CC) {
      const FC = new Uint8Array(4);
      return new DataView(FC.buffer).setUint32(0, CC, !0), FC
    }
    class kC extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class GC extends Error {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(CC), this.stage = FC, this.code = zC, this.serverText = IC, this.socketOpened = wC, this.name = "JoinError"
      }
    }
    class vC extends Error {
      constructor(CC) {
        super(CC), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class pC extends Error {
      constructor(CC) {
        super((0, IC.f)(CC), {
          cause: CC
        }), this.name = "TrafficCheckError"
      }
    }
    class nC extends Error {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(CC, {
          cause: zC
        }), this.networkLost = FC, this.httpStatus = IC, this.name = "SeatRequestError"
      }
    }
    class MC extends Error {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(CC), this.code = FC, this.serverText = zC, this.name = "MatchmakeError"
      }
    }
  },
  42551: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => RC,
      j: () => WC,
      m: () => UC,
      p: () => aC,
      v: () => MC
    });
    var IC = zC(42280),
      wC = zC(42540);
    const cC = 64 * IC.b,
      gC = 40 * IC.d,
      yC = 36 * IC.d,
      kC = 20 * IC.d,
      GC = 2 * IC.d,
      vC = 5 * IC.d,
      pC = 3 * IC.d;

    function nC(CC) {
      return "footprint" !== CC && "gcPressure" !== CC
    }

    function MC(CC) {
      return nC(CC) ? "wasm memory was refused" : "gcPressure" === CC ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const NC = 2 * IC.d,
      iC = 4 * IC.d,
      tC = 35 * IC.d + NC + iC,
      JC = 6.5 * IC.d,
      fC = 132.5 * IC.b;

    function UC(CC) {
      const FC = JC + (0, wC.m)(CC) + CC * fC;
      return Math.ceil((2 * tC + FC) / cC) * cC
    }
    UC(wC.c), IC.d, IC.d, IC.d, IC.d, IC.d;
    const SC = {
        targetBytes: gC,
        leastBytes: kC
      },
      PC = {
        targetBytes: yC,
        leastBytes: kC
      };

    function WC(CC) {
      return CC >= wC.c ? SC : PC
    }
    const VC = 2 * cC;

    function aC(CC, FC, zC) {
      return CC + FC + VC > zC
    }
    const HC = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? CC => {
        requestIdleCallback(CC)
      } : null
    };
    class RC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HC;
        this.memory = CC, this.readPeakStoredChunks = FC, this.onError = zC, this.clock = IC, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(CC, FC, zC) {
        this.shedding = {
          shed: CC,
          report: FC,
          readDistanceInUse: zC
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
      setFootprint(CC) {
        this.footprint = CC
      }
      setGcPressure(CC) {
        this.gcPressure = {
          highEpisode: CC,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(CC) {
        this.ceilingBytes = CC, this.call((() => {
          this.memory.setCeiling(CC)
        }), void 0)
      }
      ceilingMayRefuse(CC, FC) {
        var zC;
        return aC(this.memory.memoryBytes(), CC, null !== (zC = this.ceilingBytes) && void 0 !== zC ? zC : FC)
      }
      reserveAtJoin(CC) {
        let {
          targetBytes: FC,
          leastBytes: zC
        } = CC;
        const IC = this.memory.memoryBytes(),
          wC = IC + zC,
          cC = Math.max(FC + (this.ballastOn() ? vC : 0), wC),
          gC = this.call((() => this.memory.reserveUpFront(cC) ? "target" : cC > wC && this.memory.reserveUpFront(wC) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== gC) {
          const CC = "least" === gC ? `took ${wC} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${cC} bytes was refused at ${IC} bytes; ${CC}`)
        }
        return this.joinReserveTaken = gC, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== gC && this.shedFor("joinReserve"), "none" !== gC
      }
      afterFrame() {
        if (this.stopped) return;
        const CC = this.clock.now(),
          FC = null !== this.stepsHeldUntil && CC >= this.stepsHeldUntil;
        if (FC && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && CC >= this.ballastCheckAt) {
          const FC = this.takeBallast(CC);
          if (this.stopped) return;
          if (0 === FC && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(CC), this.stopped)) return
        }
        const zC = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          IC = FC && "now" === zC ? "none" : zC,
          {
            requestIdle: wC
          } = this.clock;
        "now" === IC || null !== this.pendingSince && CC - this.pendingSince >= 500 ? this.step() : "idle" === IC && null === this.pendingSince && (null === wC ? this.step() : (this.pendingSince = CC, wC((() => {
          null !== this.pendingSince && this.step()
        })))), CC - this.statsAt >= 1e3 && (this.statsAt = CC, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(CC))
      }
      refreshStats() {
        this.call((() => {
          var CC, FC;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (FC = this.shedding.readDistanceInUse()) && void 0 !== FC ? FC : this.distanceInUse);
          null === (CC = this.footprint) || void 0 === CC || CC.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(CC, FC) {
        this.noteWorker(`Mesh${CC}`, FC)
      }
      meshWorkerGone(CC) {
        this.workerGone(`Mesh${CC}`)
      }
      noteWorldgen(CC) {
        this.noteWorker("Worldgen", CC)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(CC, FC) {
        const zC = this.workers.get(CC);
        null !== zC && void 0 !== zC && zC.gone && (this.replacedRefusals.reserves += zC.stats.reservesRefused, this.replacedRefusals.allocations += zC.stats.allocationsRefused), this.workers.set(CC, {
          stats: FC,
          gone: !1
        })
      }
      workerGone(CC) {
        const FC = this.workers.get(CC);
        FC && (FC.gone = !0)
      }
      details() {
        var CC, FC;
        const zC = this.memory.memoryBytes(),
          wC = {
            wasmMemoryNow: `${(0,IC.g)(zC)} MiB`,
            wasmMemoryMiB: String(Math.floor(zC / IC.d))
          };
        null !== this.joinReserveTaken && (wC.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (wC.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const cC = this.main;
        if (cC) {
          wC.wasmMemoryMain = OC(cC);
          const CC = Math.max(0, cC.peakLiveBytes - this.ballastPeakBytes),
            FC = 0 === this.peakStoredChunks ? "-" : (CC / this.peakStoredChunks / IC.b).toFixed(1);
          wC.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${FC} KiB`
        }
        for (const [IC, {
            stats: yC,
            gone: kC
          }] of this.workers) wC[`wasmMemory${IC}`] = OC(yC) + (kC ? " (gone)" : "");
        const gC = null !== (CC = null === (FC = this.footprint) || void 0 === FC ? void 0 : FC.describe()) && void 0 !== CC ? CC : null;
        return null !== gC && (wC.wasmMemoryFootprint = gC), wC
      }
      pageKillSnapshot() {
        var CC, FC, zC, wC, cC;
        let gC = (null !== (CC = null === (FC = this.main) || void 0 === FC ? void 0 : FC.reservesRefused) && void 0 !== CC ? CC : 0) + this.replacedRefusals.reserves,
          yC = (null !== (zC = null === (wC = this.main) || void 0 === wC ? void 0 : wC.allocationsRefused) && void 0 !== zC ? zC : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: IC
          }
          of this.workers.values()) gC += IC.reservesRefused, yC += IC.allocationsRefused;
        return {
          wasmMainMiB: Number((0, IC.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, IC.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: gC,
          refusedAllocations: yC,
          sheds: this.sheds,
          ...null === (cC = this.footprint) || void 0 === cC ? void 0 : cC.snapshot()
        }
      }
      workersMemoryBytes() {
        let CC = 0;
        for (const {
            stats: FC,
            gone: zC
          }
          of this.workers.values()) CC += zC ? 0 : FC.memoryBytes;
        return CC
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(CC) {
        const FC = this.gcPressure;
        if (null === FC) return;
        if (null !== FC.nextAt || "undefined" !== typeof document && document.hidden || (FC.nextAt = CC + 6e4), null === FC.nextAt || CC < FC.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const zC = FC.highEpisode();
        null !== zC && zC !== FC.shedEpisode && (FC.shedEpisode = zC, FC.nextAt = CC + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(GC, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(CC, FC) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(CC)), FC)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(CC) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = CC + 1e3;
        const FC = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, FC), FC
      }
      stepForBallast(CC) {
        const FC = this.reserveStep(pC, !1);
        this.stopped || (FC ? 0 !== this.takeBallast(CC) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(CC) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${CC}: frames grow on demand from here`)
      }
      shedFor(CC) {
        const {
          shedding: FC
        } = this;
        if (null === FC) return;
        this.pendingSince = null;
        const zC = this.call((() => FC.shed(CC)), null);
        if (this.stopped) return;
        if (null === zC) return void(nC(CC) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = zC, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const IC = "gcPressure" === CC ? ++this.gcSheds : this.sheds - this.gcSheds;
        FC.report(CC, IC, this.details())
      }
      call(CC, FC) {
        if (this.stopped) return FC;
        try {
          return CC()
        } catch (zC) {
          return this.stop(), this.onError(zC), FC
        }
      }
    }

    function OC(CC) {
      const FC = (CC, FC) => `${CC}/${(0,IC.g)(FC)}`;
      return `memory ${(0,IC.g)(CC.memoryBytes)} live ${(0,IC.g)(CC.liveBytes)} peak ${(0,IC.g)(CC.peakLiveBytes)} unused ${(0,IC.g)(CC.unusedBytes)} ceiling ${(0,IC.g)(CC.ceilingBytes)} MiB; grows upFront ${FC(CC.grows.upFront,CC.grownBytes.upFront)} ahead ${FC(CC.grows.ahead,CC.grownBytes.ahead)} inFrame ${FC(CC.grows.onDemandInFrame,CC.grownBytes.onDemandInFrame)} other ${FC(CC.grows.onDemand,CC.grownBytes.onDemand)}; refused reserves ${CC.reservesRefused} allocations ${CC.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);