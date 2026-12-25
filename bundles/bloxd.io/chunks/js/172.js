export const id = 172;
export const ids = [172];
export const modules = {
  9859: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      f: () => St,
      j: () => Nt
    });
    var kt = Bt(1110);
    class St extends Error {
      constructor(tt) {
        super("The game server didn't answer in time"), this.leg = tt, this.name = "SeatRequestTimedOut"
      }
    }
    const Nt = new class {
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
        for (const tt of this.waiting) tt()
      }
      remove() {
        this.count--
      }
      whenSlow(tt) {
        return this.count > 0 || tt.aborted ? Promise.resolve(!tt.aborted) : new Promise((rt => {
          const Bt = () => {
            this.waiting.delete(Bt), rt(!tt.aborted)
          };
          this.waiting.add(Bt), tt.addEventListener("abort", Bt, {
            once: !0
          })
        }))
      }
    };
    class gt {
      constructor(tt) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kt.d(45e3, tt), this.slow = new kt.d(8e3, (() => {
          this.countedSlow = !0, Nt.add()
        }))
      }
      restart() {
        Nt.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), Nt.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), Nt.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, Nt.remove())
      }
    }
  },
  41610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      g: () => Nt
    });
    const kt = 1024,
      St = 1024 * kt;

    function Nt(tt) {
      return (tt / St).toFixed(1)
    }
  },
  41863: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      e: () => Yt,
      h: () => Lt,
      j: () => gt,
      l: () => Dt,
      n: () => dt
    });
    var kt = Bt(931);
    const St = 32 * Bt(41610).f,
      Nt = 6144,
      gt = 4608,
      Lt = 512,
      Yt = function() {
        const tt = nt(kt.h.maxChunkHorizAddDistance + 1, kt.h.maxChunkVertAddDistance + 1);
        let rt = tt;
        for (; xt(rt) < tt;) rt++;
        return rt
      }();

    function Dt(tt) {
      return Math.floor(St * tt / Nt)
    }

    function dt(tt) {
      const rt = xt(tt);
      let Bt = kt.h.maxChunkHorizAddDistance,
        St = kt.h.maxChunkVertAddDistance;
      if (nt(Bt + 1, St + 1) <= rt) return null;
      for (; nt(Bt + 1, St + 1) > rt && (Bt > 0 || St > 0);) Bt > St ? Bt-- : St--;
      return {
        horizontal: Bt,
        vertical: St
      }
    }

    function xt(tt) {
      return tt - Math.floor(tt / 6)
    }

    function nt(tt, rt) {
      const Bt = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && rt >= 2 && tt >= 2.5,
        kt = Math.max(tt, rt);
      let St = 0;
      for (let Nt = -kt; Nt <= kt; Nt++)
        for (let gt = -kt; gt <= kt; gt++)
          for (let Lt = -kt; Lt <= kt; Lt++) Ut(tt, rt, Nt, Bt && 1 === Math.abs(gt) ? 0 : gt, Lt) && St++;
      return St
    }

    function Ut(tt, rt, Bt, kt, St) {
      const Nt = Bt * Bt + St * St;
      return tt === rt ? Nt + kt * kt <= tt * tt : tt > rt ? Math.abs(kt) <= rt && Nt + kt * kt <= tt * tt : Nt <= tt * tt && Nt + kt * kt <= rt * rt
    }
  },
  41880: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Pt,
      i: () => wt,
      j: () => Zt,
      n: () => Ot,
      t: () => Ut
    });
    var kt = Bt(41610),
      St = Bt(41863);
    const Nt = 64 * kt.e,
      gt = 40 * kt.f,
      Lt = 36 * kt.f,
      Yt = 20 * kt.f,
      Dt = 2 * kt.f,
      dt = 5 * kt.f,
      xt = 3 * kt.f;

    function nt(tt) {
      return "footprint" !== tt && "gcPressure" !== tt
    }

    function Ut(tt) {
      return nt(tt) ? "wasm memory was refused" : "gcPressure" === tt ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Mt = 2 * kt.f,
      it = 4 * kt.f,
      Wt = 35 * kt.f + Mt + it,
      ft = 6.5 * kt.f,
      Kt = 132.5 * kt.e;

    function Zt(tt) {
      const rt = ft + (0, St.l)(tt) + tt * Kt;
      return Math.ceil((2 * Wt + rt) / Nt) * Nt
    }
    Zt(St.b), kt.f, kt.f, kt.f, kt.f, kt.f;
    const Xt = {
        targetBytes: gt,
        leastBytes: Yt
      },
      Qt = {
        targetBytes: Lt,
        leastBytes: Yt
      };

    function wt(tt) {
      return tt >= St.b ? Xt : Qt
    }
    const ht = 2 * Nt;

    function Ot(tt, rt, Bt) {
      return tt + rt + ht > Bt
    }
    const jt = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? tt => {
        requestIdleCallback(tt)
      } : null
    };
    class Pt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt;
        this.memory = tt, this.readPeakStoredChunks = rt, this.onError = Bt, this.clock = kt, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(tt, rt, Bt) {
        this.shedding = {
          shed: tt,
          report: rt,
          readDistanceInUse: Bt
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
      setFootprint(tt) {
        this.footprint = tt
      }
      setGcPressure(tt) {
        this.gcPressure = {
          highEpisode: tt,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(tt) {
        this.ceilingBytes = tt, this.call((() => {
          this.memory.setCeiling(tt)
        }), void 0)
      }
      ceilingMayRefuse(tt, rt) {
        var Bt;
        return Ot(this.memory.memoryBytes(), tt, null !== (Bt = this.ceilingBytes) && void 0 !== Bt ? Bt : rt)
      }
      reserveAtJoin(tt) {
        let {
          targetBytes: rt,
          leastBytes: Bt
        } = tt;
        const kt = this.memory.memoryBytes(),
          St = kt + Bt,
          Nt = Math.max(rt + (this.ballastOn() ? dt : 0), St),
          gt = this.call((() => this.memory.reserveUpFront(Nt) ? "target" : Nt > St && this.memory.reserveUpFront(St) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== gt) {
          const tt = "least" === gt ? `took ${St} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Nt} bytes was refused at ${kt} bytes; ${tt}`)
        }
        return this.joinReserveTaken = gt, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== gt && this.shedFor("joinReserve"), "none" !== gt
      }
      afterFrame() {
        if (this.stopped) return;
        const tt = this.clock.now(),
          rt = null !== this.stepsHeldUntil && tt >= this.stepsHeldUntil;
        if (rt && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && tt >= this.ballastCheckAt) {
          const rt = this.takeBallast(tt);
          if (this.stopped) return;
          if (0 === rt && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(tt), this.stopped)) return
        }
        const Bt = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          kt = rt && "now" === Bt ? "none" : Bt,
          {
            requestIdle: St
          } = this.clock;
        "now" === kt || null !== this.pendingSince && tt - this.pendingSince >= 500 ? this.step() : "idle" === kt && null === this.pendingSince && (null === St ? this.step() : (this.pendingSince = tt, St((() => {
          null !== this.pendingSince && this.step()
        })))), tt - this.statsAt >= 1e3 && (this.statsAt = tt, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(tt))
      }
      refreshStats() {
        this.call((() => {
          var tt, rt;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (rt = this.shedding.readDistanceInUse()) && void 0 !== rt ? rt : this.distanceInUse);
          null === (tt = this.footprint) || void 0 === tt || tt.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(tt, rt) {
        this.noteWorker(`Mesh${tt}`, rt)
      }
      meshWorkerGone(tt) {
        this.workerGone(`Mesh${tt}`)
      }
      noteWorldgen(tt) {
        this.noteWorker("Worldgen", tt)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(tt, rt) {
        const Bt = this.workers.get(tt);
        null !== Bt && void 0 !== Bt && Bt.gone && (this.replacedRefusals.reserves += Bt.stats.reservesRefused, this.replacedRefusals.allocations += Bt.stats.allocationsRefused), this.workers.set(tt, {
          stats: rt,
          gone: !1
        })
      }
      workerGone(tt) {
        const rt = this.workers.get(tt);
        rt && (rt.gone = !0)
      }
      details() {
        var tt, rt;
        const Bt = this.memory.memoryBytes(),
          St = {
            wasmMemoryNow: `${(0,kt.g)(Bt)} MiB`,
            wasmMemoryMiB: String(Math.floor(Bt / kt.f))
          };
        null !== this.joinReserveTaken && (St.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (St.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const Nt = this.main;
        if (Nt) {
          St.wasmMemoryMain = ct(Nt);
          const tt = Math.max(0, Nt.peakLiveBytes - this.ballastPeakBytes),
            rt = 0 === this.peakStoredChunks ? "-" : (tt / this.peakStoredChunks / kt.e).toFixed(1);
          St.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${rt} KiB`
        }
        for (const [kt, {
            stats: Lt,
            gone: Yt
          }] of this.workers) St[`wasmMemory${kt}`] = ct(Lt) + (Yt ? " (gone)" : "");
        const gt = null !== (tt = null === (rt = this.footprint) || void 0 === rt ? void 0 : rt.describe()) && void 0 !== tt ? tt : null;
        return null !== gt && (St.wasmMemoryFootprint = gt), St
      }
      pageKillSnapshot() {
        var tt, rt, Bt, St, Nt;
        let gt = (null !== (tt = null === (rt = this.main) || void 0 === rt ? void 0 : rt.reservesRefused) && void 0 !== tt ? tt : 0) + this.replacedRefusals.reserves,
          Lt = (null !== (Bt = null === (St = this.main) || void 0 === St ? void 0 : St.allocationsRefused) && void 0 !== Bt ? Bt : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: kt
          }
          of this.workers.values()) gt += kt.reservesRefused, Lt += kt.allocationsRefused;
        return {
          wasmMainMiB: Number((0, kt.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, kt.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: gt,
          refusedAllocations: Lt,
          sheds: this.sheds,
          ...null === (Nt = this.footprint) || void 0 === Nt ? void 0 : Nt.snapshot()
        }
      }
      workersMemoryBytes() {
        let tt = 0;
        for (const {
            stats: rt,
            gone: Bt
          }
          of this.workers.values()) tt += Bt ? 0 : rt.memoryBytes;
        return tt
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(tt) {
        const rt = this.gcPressure;
        if (null === rt) return;
        if (null !== rt.nextAt || "undefined" !== typeof document && document.hidden || (rt.nextAt = tt + 6e4), null === rt.nextAt || tt < rt.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Bt = rt.highEpisode();
        null !== Bt && Bt !== rt.shedEpisode && (rt.shedEpisode = Bt, rt.nextAt = tt + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Dt, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(tt, rt) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(tt)), rt)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(tt) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = tt + 1e3;
        const rt = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, rt), rt
      }
      stepForBallast(tt) {
        const rt = this.reserveStep(xt, !1);
        this.stopped || (rt ? 0 !== this.takeBallast(tt) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(tt) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${tt}: frames grow on demand from here`)
      }
      shedFor(tt) {
        const {
          shedding: rt
        } = this;
        if (null === rt) return;
        this.pendingSince = null;
        const Bt = this.call((() => rt.shed(tt)), null);
        if (this.stopped) return;
        if (null === Bt) return void(nt(tt) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Bt, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const kt = "gcPressure" === tt ? ++this.gcSheds : this.sheds - this.gcSheds;
        rt.report(tt, kt, this.details())
      }
      call(tt, rt) {
        if (this.stopped) return rt;
        try {
          return tt()
        } catch (Bt) {
          return this.stop(), this.onError(Bt), rt
        }
      }
    }

    function ct(tt) {
      const rt = (tt, rt) => `${tt}/${(0,kt.g)(rt)}`;
      return `memory ${(0,kt.g)(tt.memoryBytes)} live ${(0,kt.g)(tt.liveBytes)} peak ${(0,kt.g)(tt.peakLiveBytes)} unused ${(0,kt.g)(tt.unusedBytes)} ceiling ${(0,kt.g)(tt.ceilingBytes)} MiB; grows upFront ${rt(tt.grows.upFront,tt.grownBytes.upFront)} ahead ${rt(tt.grows.ahead,tt.grownBytes.ahead)} inFrame ${rt(tt.grows.onDemandInFrame,tt.grownBytes.onDemandInFrame)} other ${rt(tt.grows.onDemand,tt.grownBytes.onDemand)}; refused reserves ${tt.reservesRefused} allocations ${tt.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);