export const id = 172;
export const ids = [172];
export const modules = {
  10236: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      h: () => Kw,
      k: () => ow
    });
    var sw = xw(1173);
    class Kw extends Error {
      constructor(ww) {
        super("The game server didn't answer in time"), this.leg = ww, this.name = "SeatRequestTimedOut"
      }
    }
    const ow = new class {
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
        for (const ww of this.waiting) ww()
      }
      remove() {
        this.count--
      }
      whenSlow(ww) {
        return this.count > 0 || ww.aborted ? Promise.resolve(!ww.aborted) : new Promise((dw => {
          const xw = () => {
            this.waiting.delete(xw), dw(!ww.aborted)
          };
          this.waiting.add(xw), ww.addEventListener("abort", xw, {
            once: !0
          })
        }))
      }
    };
    class vw {
      constructor(ww) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new sw.e(45e3, ww), this.slow = new sw.e(8e3, (() => {
          this.countedSlow = !0, ow.add()
        }))
      }
      restart() {
        ow.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), ow.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), ow.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, ow.remove())
      }
    }
  },
  42360: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => Ww,
      k: () => Ow,
      o: () => vw,
      p: () => Sw,
      t: () => Cw
    });
    var sw = xw(952);
    const Kw = 32 * xw(42094).e,
      ow = 6144,
      vw = 4608,
      Ow = 512,
      Ww = function() {
        const ww = bw(sw.f.maxChunkHorizAddDistance + 1, sw.f.maxChunkVertAddDistance + 1);
        let dw = ww;
        for (; Hw(dw) < ww;) dw++;
        return dw
      }();

    function Sw(ww) {
      return Math.floor(Kw * ww / ow)
    }

    function Cw(ww) {
      const dw = Hw(ww);
      let xw = sw.f.maxChunkHorizAddDistance,
        Kw = sw.f.maxChunkVertAddDistance;
      if (bw(xw + 1, Kw + 1) <= dw) return null;
      for (; bw(xw + 1, Kw + 1) > dw && (xw > 0 || Kw > 0);) xw > Kw ? xw-- : Kw--;
      return {
        horizontal: xw,
        vertical: Kw
      }
    }

    function Hw(ww) {
      return ww - Math.floor(ww / 6)
    }

    function bw(ww, dw) {
      const xw = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && dw >= 2 && ww >= 2.5,
        sw = Math.max(ww, dw);
      let Kw = 0;
      for (let ow = -sw; ow <= sw; ow++)
        for (let vw = -sw; vw <= sw; vw++)
          for (let Ow = -sw; Ow <= sw; Ow++) mw(ww, dw, ow, xw && 1 === Math.abs(vw) ? 0 : vw, Ow) && Kw++;
      return Kw
    }

    function mw(ww, dw, xw, sw, Kw) {
      const ow = xw * xw + Kw * Kw;
      return ww === dw ? ow + sw * sw <= ww * ww : ww > dw ? Math.abs(sw) <= dw && ow + sw * sw <= ww * ww : ow <= ww * ww && ow + sw * sw <= dw * dw
    }
  },
  42365: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Jw,
      e: () => Pw,
      h: () => Vw,
      i: () => Ew,
      n: () => mw
    });
    var sw = xw(42094),
      Kw = xw(42360);
    const ow = 64 * sw.b,
      vw = 40 * sw.e,
      Ow = 36 * sw.e,
      Ww = 20 * sw.e,
      Sw = 2 * sw.e,
      Cw = 5 * sw.e,
      Hw = 3 * sw.e;

    function bw(ww) {
      return "footprint" !== ww && "gcPressure" !== ww
    }

    function mw(ww) {
      return bw(ww) ? "wasm memory was refused" : "gcPressure" === ww ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Dw = 2 * sw.e,
      Yw = 4 * sw.e,
      tw = 35 * sw.e + Dw + Yw,
      Mw = 6.5 * sw.e,
      nw = 132.5 * sw.b;

    function Vw(ww) {
      const dw = Mw + (0, Kw.p)(ww) + ww * nw;
      return Math.ceil((2 * tw + dw) / ow) * ow
    }
    Vw(Kw.c), sw.e, sw.e, sw.e, sw.e, sw.e;
    const Iw = {
        targetBytes: vw,
        leastBytes: Ww
      },
      Nw = {
        targetBytes: Ow,
        leastBytes: Ww
      };

    function Pw(ww) {
      return ww >= Kw.c ? Iw : Nw
    }
    const yw = 2 * ow;

    function Ew(ww, dw, xw) {
      return ww + dw + yw > xw
    }
    const fw = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? ww => {
        requestIdleCallback(ww)
      } : null
    };
    class Jw {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fw;
        this.memory = ww, this.readPeakStoredChunks = dw, this.onError = xw, this.clock = sw, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(ww, dw, xw) {
        this.shedding = {
          shed: ww,
          report: dw,
          readDistanceInUse: xw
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
      setFootprint(ww) {
        this.footprint = ww
      }
      setGcPressure(ww) {
        this.gcPressure = {
          highEpisode: ww,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(ww) {
        this.ceilingBytes = ww, this.call((() => {
          this.memory.setCeiling(ww)
        }), void 0)
      }
      ceilingMayRefuse(ww, dw) {
        var xw;
        return Ew(this.memory.memoryBytes(), ww, null !== (xw = this.ceilingBytes) && void 0 !== xw ? xw : dw)
      }
      reserveAtJoin(ww) {
        let {
          targetBytes: dw,
          leastBytes: xw
        } = ww;
        const sw = this.memory.memoryBytes(),
          Kw = sw + xw,
          ow = Math.max(dw + (this.ballastOn() ? Cw : 0), Kw),
          vw = this.call((() => this.memory.reserveUpFront(ow) ? "target" : ow > Kw && this.memory.reserveUpFront(Kw) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== vw) {
          const ww = "least" === vw ? `took ${Kw} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${ow} bytes was refused at ${sw} bytes; ${ww}`)
        }
        return this.joinReserveTaken = vw, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== vw && this.shedFor("joinReserve"), "none" !== vw
      }
      afterFrame() {
        if (this.stopped) return;
        const ww = this.clock.now(),
          dw = null !== this.stepsHeldUntil && ww >= this.stepsHeldUntil;
        if (dw && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && ww >= this.ballastCheckAt) {
          const dw = this.takeBallast(ww);
          if (this.stopped) return;
          if (0 === dw && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(ww), this.stopped)) return
        }
        const xw = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          sw = dw && "now" === xw ? "none" : xw,
          {
            requestIdle: Kw
          } = this.clock;
        "now" === sw || null !== this.pendingSince && ww - this.pendingSince >= 500 ? this.step() : "idle" === sw && null === this.pendingSince && (null === Kw ? this.step() : (this.pendingSince = ww, Kw((() => {
          null !== this.pendingSince && this.step()
        })))), ww - this.statsAt >= 1e3 && (this.statsAt = ww, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(ww))
      }
      refreshStats() {
        this.call((() => {
          var ww, dw;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (dw = this.shedding.readDistanceInUse()) && void 0 !== dw ? dw : this.distanceInUse);
          null === (ww = this.footprint) || void 0 === ww || ww.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(ww, dw) {
        this.noteWorker(`Mesh${ww}`, dw)
      }
      meshWorkerGone(ww) {
        this.workerGone(`Mesh${ww}`)
      }
      noteWorldgen(ww) {
        this.noteWorker("Worldgen", ww)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(ww, dw) {
        const xw = this.workers.get(ww);
        null !== xw && void 0 !== xw && xw.gone && (this.replacedRefusals.reserves += xw.stats.reservesRefused, this.replacedRefusals.allocations += xw.stats.allocationsRefused), this.workers.set(ww, {
          stats: dw,
          gone: !1
        })
      }
      workerGone(ww) {
        const dw = this.workers.get(ww);
        dw && (dw.gone = !0)
      }
      details() {
        var ww, dw;
        const xw = this.memory.memoryBytes(),
          Kw = {
            wasmMemoryNow: `${(0,sw.g)(xw)} MiB`,
            wasmMemoryMiB: String(Math.floor(xw / sw.e))
          };
        null !== this.joinReserveTaken && (Kw.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Kw.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const ow = this.main;
        if (ow) {
          Kw.wasmMemoryMain = pw(ow);
          const ww = Math.max(0, ow.peakLiveBytes - this.ballastPeakBytes),
            dw = 0 === this.peakStoredChunks ? "-" : (ww / this.peakStoredChunks / sw.b).toFixed(1);
          Kw.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${dw} KiB`
        }
        for (const [sw, {
            stats: Ow,
            gone: Ww
          }] of this.workers) Kw[`wasmMemory${sw}`] = pw(Ow) + (Ww ? " (gone)" : "");
        const vw = null !== (ww = null === (dw = this.footprint) || void 0 === dw ? void 0 : dw.describe()) && void 0 !== ww ? ww : null;
        return null !== vw && (Kw.wasmMemoryFootprint = vw), Kw
      }
      pageKillSnapshot() {
        var ww, dw, xw, Kw, ow;
        let vw = (null !== (ww = null === (dw = this.main) || void 0 === dw ? void 0 : dw.reservesRefused) && void 0 !== ww ? ww : 0) + this.replacedRefusals.reserves,
          Ow = (null !== (xw = null === (Kw = this.main) || void 0 === Kw ? void 0 : Kw.allocationsRefused) && void 0 !== xw ? xw : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: sw
          }
          of this.workers.values()) vw += sw.reservesRefused, Ow += sw.allocationsRefused;
        return {
          wasmMainMiB: Number((0, sw.g)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, sw.g)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: vw,
          refusedAllocations: Ow,
          sheds: this.sheds,
          ...null === (ow = this.footprint) || void 0 === ow ? void 0 : ow.snapshot()
        }
      }
      workersMemoryBytes() {
        let ww = 0;
        for (const {
            stats: dw,
            gone: xw
          }
          of this.workers.values()) ww += xw ? 0 : dw.memoryBytes;
        return ww
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(ww) {
        const dw = this.gcPressure;
        if (null === dw) return;
        if (null !== dw.nextAt || "undefined" !== typeof document && document.hidden || (dw.nextAt = ww + 6e4), null === dw.nextAt || ww < dw.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const xw = dw.highEpisode();
        null !== xw && xw !== dw.shedEpisode && (dw.shedEpisode = xw, dw.nextAt = ww + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Sw, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(ww, dw) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(ww)), dw)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(ww) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = ww + 1e3;
        const dw = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, dw), dw
      }
      stepForBallast(ww) {
        const dw = this.reserveStep(Hw, !1);
        this.stopped || (dw ? 0 !== this.takeBallast(ww) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(ww) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${ww}: frames grow on demand from here`)
      }
      shedFor(ww) {
        const {
          shedding: dw
        } = this;
        if (null === dw) return;
        this.pendingSince = null;
        const xw = this.call((() => dw.shed(ww)), null);
        if (this.stopped) return;
        if (null === xw) return void(bw(ww) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = xw, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const sw = "gcPressure" === ww ? ++this.gcSheds : this.sheds - this.gcSheds;
        dw.report(ww, sw, this.details())
      }
      call(ww, dw) {
        if (this.stopped) return dw;
        try {
          return ww()
        } catch (xw) {
          return this.stop(), this.onError(xw), dw
        }
      }
    }

    function pw(ww) {
      const dw = (ww, dw) => `${ww}/${(0,sw.g)(dw)}`;
      return `memory ${(0,sw.g)(ww.memoryBytes)} live ${(0,sw.g)(ww.liveBytes)} peak ${(0,sw.g)(ww.peakLiveBytes)} unused ${(0,sw.g)(ww.unusedBytes)} ceiling ${(0,sw.g)(ww.ceilingBytes)} MiB; grows upFront ${dw(ww.grows.upFront,ww.grownBytes.upFront)} ahead ${dw(ww.grows.ahead,ww.grownBytes.ahead)} inFrame ${dw(ww.grows.onDemandInFrame,ww.grownBytes.onDemandInFrame)} other ${dw(ww.grows.onDemand,ww.grownBytes.onDemand)}; refused reserves ${ww.reservesRefused} allocations ${ww.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);