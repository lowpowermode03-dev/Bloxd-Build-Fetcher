export const id = 168;
export const ids = [168];
export const modules = {
  9605: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      e: () => hk,
      i: () => ck
    });
    var Qk = Gk(1104);
    class hk extends Error {
      constructor(kk) {
        super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
      }
    }
    const ck = new class {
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
        for (const kk of this.waiting) kk()
      }
      remove() {
        this.count--
      }
      whenSlow(kk) {
        return this.count > 0 || kk.aborted ? Promise.resolve(!kk.aborted) : new Promise((mk => {
          const Gk = () => {
            this.waiting.delete(Gk), mk(!kk.aborted)
          };
          this.waiting.add(Gk), kk.addEventListener("abort", Gk, {
            once: !0
          })
        }))
      }
    };
    class xk {
      constructor(kk) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Qk.e(45e3, kk), this.slow = new Qk.e(8e3, (() => {
          this.countedSlow = !0, ck.add()
        }))
      }
      restart() {
        ck.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), ck.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), ck.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, ck.remove())
      }
    }
  },
  41412: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1024,
      hk = 1024 * Qk;

    function ck(kk) {
      return (kk / hk).toFixed(1)
    }
  },
  41686: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => Jk,
      j: () => Hk,
      m: () => xk,
      q: () => dk,
      r: () => Zk
    });
    var Qk = Gk(906);
    const hk = 32 * Gk(41412).f,
      ck = 6144,
      xk = 4608,
      Hk = 512,
      Jk = function() {
        const kk = Mk(Qk.f.maxChunkHorizAddDistance + 1, Qk.f.maxChunkVertAddDistance + 1);
        let mk = kk;
        for (; jk(mk) < kk;) mk++;
        return mk
      }();

    function dk(kk) {
      return Math.floor(hk * kk / ck)
    }

    function Zk(kk) {
      const mk = jk(kk);
      let Gk = Qk.f.maxChunkHorizAddDistance,
        hk = Qk.f.maxChunkVertAddDistance;
      if (Mk(Gk + 1, hk + 1) <= mk) return null;
      for (; Mk(Gk + 1, hk + 1) > mk && (Gk > 0 || hk > 0);) Gk > hk ? Gk-- : hk--;
      return {
        horizontal: Gk,
        vertical: hk
      }
    }

    function jk(kk) {
      return kk - Math.floor(kk / 6)
    }

    function Mk(kk, mk) {
      const Gk = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && mk >= 2 && kk >= 2.5,
        Qk = Math.max(kk, mk);
      let hk = 0;
      for (let ck = -Qk; ck <= Qk; ck++)
        for (let xk = -Qk; xk <= Qk; xk++)
          for (let Hk = -Qk; Hk <= Qk; Hk++) nk(kk, mk, ck, Gk && 1 === Math.abs(xk) ? 0 : xk, Hk) && hk++;
      return hk
    }

    function nk(kk, mk, Gk, Qk, hk) {
      const ck = Gk * Gk + hk * hk;
      return kk === mk ? ck + Qk * Qk <= kk * kk : kk > mk ? Math.abs(Qk) <= mk && ck + Qk * Qk <= kk * kk : ck <= kk * kk && ck + Qk * Qk <= mk * mk
    }
  },
  41696: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Ik,
      j: () => Rk,
      m: () => pk,
      p: () => Lk,
      u: () => nk
    });
    var Qk = Gk(41412),
      hk = Gk(41686);
    const ck = 64 * Qk.d,
      xk = 40 * Qk.f,
      Hk = 36 * Qk.f,
      Jk = 20 * Qk.f,
      dk = 2 * Qk.f,
      Zk = 5 * Qk.f,
      jk = 3 * Qk.f;

    function Mk(kk) {
      return "footprint" !== kk && "gcPressure" !== kk
    }

    function nk(kk) {
      return Mk(kk) ? "wasm memory was refused" : "gcPressure" === kk ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const ek = 2 * Qk.f,
      Xk = 4 * Qk.f,
      Uk = 35 * Qk.f + ek + Xk,
      gk = 6.5 * Qk.f,
      lk = 132.5 * Qk.d;

    function pk(kk) {
      const mk = gk + (0, hk.q)(kk) + kk * lk;
      return Math.ceil((2 * Uk + mk) / ck) * ck
    }
    pk(hk.d), Qk.f, Qk.f, Qk.f;
    const qk = {
        targetBytes: xk,
        leastBytes: Jk
      },
      Ck = {
        targetBytes: Hk,
        leastBytes: Jk
      };

    function Rk(kk) {
      return kk >= hk.d ? qk : Ck
    }
    const Pk = 2 * ck;

    function Lk(kk, mk, Gk) {
      return kk + mk + Pk > Gk
    }
    const ik = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? kk => {
        requestIdleCallback(kk)
      } : null
    };
    class Ik {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ik;
        this.memory = kk, this.readPeakStoredChunks = mk, this.onError = Gk, this.clock = Qk, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(kk, mk, Gk) {
        this.shedding = {
          shed: kk,
          Ej: mk,
          readDistanceInUse: Gk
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
      setFootprint(kk) {
        this.footprint = kk
      }
      setGcPressure(kk) {
        this.gcPressure = {
          highEpisode: kk,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(kk) {
        this.ceilingBytes = kk, this.call((() => {
          this.memory.setCeiling(kk)
        }), void 0)
      }
      ceilingMayRefuse(kk, mk) {
        var Gk;
        return Lk(this.memory.memoryBytes(), kk, null !== (Gk = this.ceilingBytes) && void 0 !== Gk ? Gk : mk)
      }
      reserveAtJoin(kk) {
        let {
          targetBytes: mk,
          leastBytes: Gk
        } = kk;
        const Qk = this.memory.memoryBytes(),
          hk = Qk + Gk,
          ck = Math.max(mk + (this.ballastOn() ? Zk : 0), hk),
          xk = this.call((() => this.memory.reserveUpFront(ck) ? "target" : ck > hk && this.memory.reserveUpFront(hk) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== xk) {
          const kk = "least" === xk ? `took ${hk} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ck} bytes was refused at ${Qk} bytes; ${kk}`)
        }
        return this.joinReserveTaken = xk, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== xk && this.shedFor("joinReserve"), "none" !== xk
      }
      afterFrame() {
        if (this.stopped) return;
        const kk = this.clock.now(),
          mk = null !== this.stepsHeldUntil && kk >= this.stepsHeldUntil;
        if (mk && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && kk >= this.ballastCheckAt) {
          const mk = this.takeBallast(kk);
          if (this.stopped) return;
          if (0 === mk && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(kk), this.stopped)) return
        }
        const Gk = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          Qk = mk && "now" === Gk ? "none" : Gk,
          {
            requestIdle: hk
          } = this.clock;
        "now" === Qk || null !== this.pendingSince && kk - this.pendingSince >= 500 ? this.step() : "idle" === Qk && null === this.pendingSince && (null === hk ? this.step() : (this.pendingSince = kk, hk((() => {
          null !== this.pendingSince && this.step()
        })))), kk - this.statsAt >= 1e3 && (this.statsAt = kk, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(kk))
      }
      refreshStats() {
        this.call((() => {
          var kk, mk;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (mk = this.shedding.readDistanceInUse()) && void 0 !== mk ? mk : this.distanceInUse);
          null === (kk = this.footprint) || void 0 === kk || kk.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(kk, mk) {
        this.noteWorker(`Mesh${kk}`, mk)
      }
      meshWorkerGone(kk) {
        this.workerGone(`Mesh${kk}`)
      }
      noteWorldgen(kk) {
        this.noteWorker("Worldgen", kk)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(kk, mk) {
        const Gk = this.workers.get(kk);
        null !== Gk && void 0 !== Gk && Gk.gone && (this.replacedRefusals.reserves += Gk.stats.reservesRefused, this.replacedRefusals.allocations += Gk.stats.allocationsRefused), this.workers.set(kk, {
          stats: mk,
          gone: !1
        })
      }
      workerGone(kk) {
        const mk = this.workers.get(kk);
        mk && (mk.gone = !0)
      }
      details() {
        var kk, mk;
        const Gk = this.memory.memoryBytes(),
          hk = {
            wasmMemoryNow: `${(0,Qk.h)(Gk)} MiB`,
            wasmMemoryMiB: String(Math.floor(Gk / Qk.f))
          };
        null !== this.joinReserveTaken && (hk.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (hk.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const ck = this.main;
        if (ck) {
          hk.wasmMemoryMain = Tk(ck);
          const kk = Math.max(0, ck.peakLiveBytes - this.ballastPeakBytes),
            mk = 0 === this.peakStoredChunks ? "-" : (kk / this.peakStoredChunks / Qk.d).toFixed(1);
          hk.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${mk} KiB`
        }
        for (const [Qk, {
            stats: Hk,
            gone: Jk
          }] of this.workers) hk[`wasmMemory${Qk}`] = Tk(Hk) + (Jk ? " (gone)" : "");
        const xk = null !== (kk = null === (mk = this.footprint) || void 0 === mk ? void 0 : mk.describe()) && void 0 !== kk ? kk : null;
        return null !== xk && (hk.wasmMemoryFootprint = xk), hk
      }
      pageKillSnapshot() {
        var kk, mk, Gk, hk, ck;
        let xk = (null !== (kk = null === (mk = this.main) || void 0 === mk ? void 0 : mk.reservesRefused) && void 0 !== kk ? kk : 0) + this.replacedRefusals.reserves,
          Hk = (null !== (Gk = null === (hk = this.main) || void 0 === hk ? void 0 : hk.allocationsRefused) && void 0 !== Gk ? Gk : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: Qk
          }
          of this.workers.values()) xk += Qk.reservesRefused, Hk += Qk.allocationsRefused;
        return {
          wasmMainMiB: Number((0, Qk.h)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, Qk.h)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: xk,
          refusedAllocations: Hk,
          sheds: this.sheds,
          ...null === (ck = this.footprint) || void 0 === ck ? void 0 : ck.snapshot()
        }
      }
      workersMemoryBytes() {
        let kk = 0;
        for (const {
            stats: mk,
            gone: Gk
          }
          of this.workers.values()) kk += Gk ? 0 : mk.memoryBytes;
        return kk
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(kk) {
        const mk = this.gcPressure;
        if (null === mk) return;
        if (null !== mk.nextAt || "undefined" !== typeof document && document.hidden || (mk.nextAt = kk + 6e4), null === mk.nextAt || kk < mk.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Gk = mk.highEpisode();
        null !== Gk && Gk !== mk.shedEpisode && (mk.shedEpisode = Gk, mk.nextAt = kk + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(dk, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(kk, mk) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(kk)), mk)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(kk) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = kk + 1e3;
        const mk = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, mk), mk
      }
      stepForBallast(kk) {
        const mk = this.reserveStep(jk, !1);
        this.stopped || (mk ? 0 !== this.takeBallast(kk) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(kk) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${kk}: frames grow on demand from here`)
      }
      shedFor(kk) {
        const {
          shedding: mk
        } = this;
        if (null === mk) return;
        this.pendingSince = null;
        const Gk = this.call((() => mk.shed(kk)), null);
        if (this.stopped) return;
        if (null === Gk) return void(Mk(kk) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Gk, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const Qk = "gcPressure" === kk ? ++this.gcSheds : this.sheds - this.gcSheds;
        mk.Ej(kk, Qk, this.details())
      }
      call(kk, mk) {
        if (this.stopped) return mk;
        try {
          return kk()
        } catch (Gk) {
          return this.stop(), this.onError(Gk), mk
        }
      }
    }

    function Tk(kk) {
      const mk = (kk, mk) => `${kk}/${(0,Qk.h)(mk)}`;
      return `memory ${(0,Qk.h)(kk.memoryBytes)} live ${(0,Qk.h)(kk.liveBytes)} peak ${(0,Qk.h)(kk.peakLiveBytes)} unused ${(0,Qk.h)(kk.unusedBytes)} ceiling ${(0,Qk.h)(kk.ceilingBytes)} MiB; grows upFront ${mk(kk.grows.upFront,kk.grownBytes.upFront)} ahead ${mk(kk.grows.ahead,kk.grownBytes.ahead)} inFrame ${mk(kk.grows.onDemandInFrame,kk.grownBytes.onDemandInFrame)} other ${mk(kk.grows.onDemand,kk.grownBytes.onDemand)}; refused reserves ${kk.reservesRefused} allocations ${kk.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);