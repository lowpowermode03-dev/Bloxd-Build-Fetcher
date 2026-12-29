export const id = 172;
export const ids = [172];
export const modules = {
  10149: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(1093);
    class Vh extends Error {
      constructor(hh) {
        super("The game server didn't answer in time"), this.leg = hh, this.name = "SeatRequestTimedOut"
      }
    }
    const kh = new class {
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
        for (const hh of this.waiting) hh()
      }
      remove() {
        this.count--
      }
      whenSlow(hh) {
        return this.count > 0 || hh.aborted ? Promise.resolve(!hh.aborted) : new Promise((bh => {
          const Bh = () => {
            this.waiting.delete(Bh), bh(!hh.aborted)
          };
          this.waiting.add(Bh), hh.addEventListener("abort", Bh, {
            once: !0
          })
        }))
      }
    };
    class Oh {
      constructor(hh) {
        this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new xh.d(45e3, hh), this.slow = new xh.d(8e3, (() => {
          this.countedSlow = !0, kh.add()
        }))
      }
      restart() {
        kh.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
      }
      stop() {
        this.timeout.stop(), this.slow.stop(), this.uncountSlow()
      }
      answered() {
        this.stop(), kh.answer()
      }
      socketOpened() {
        this.slow.stop(), this.uncountSlow(), kh.answer()
      }
      uncountSlow() {
        this.countedSlow && (this.countedSlow = !1, kh.remove())
      }
    }
  },
  42270: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      h: () => Zh,
      l: () => vh,
      p: () => Oh,
      q: () => Rh,
      r: () => nh
    });
    var xh = Bh(889);
    const Vh = 32 * Bh(41996).c,
      kh = 6144,
      Oh = 4608,
      vh = 512,
      Zh = function() {
        const hh = Wh(xh.l.maxChunkHorizAddDistance + 1, xh.l.maxChunkVertAddDistance + 1);
        let bh = hh;
        for (; oh(bh) < hh;) bh++;
        return bh
      }();

    function Rh(hh) {
      return Math.floor(Vh * hh / kh)
    }

    function nh(hh) {
      const bh = oh(hh);
      let Bh = xh.l.maxChunkHorizAddDistance,
        Vh = xh.l.maxChunkVertAddDistance;
      if (Wh(Bh + 1, Vh + 1) <= bh) return null;
      for (; Wh(Bh + 1, Vh + 1) > bh && (Bh > 0 || Vh > 0);) Bh > Vh ? Bh-- : Vh--;
      return {
        horizontal: Bh,
        vertical: Vh
      }
    }

    function oh(hh) {
      return hh - Math.floor(hh / 6)
    }

    function Wh(hh, bh) {
      const Bh = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && bh >= 2 && hh >= 2.5,
        xh = Math.max(hh, bh);
      let Vh = 0;
      for (let kh = -xh; kh <= xh; kh++)
        for (let Oh = -xh; Oh <= xh; Oh++)
          for (let vh = -xh; vh <= xh; vh++) Th(hh, bh, kh, Bh && 1 === Math.abs(Oh) ? 0 : Oh, vh) && Vh++;
      return Vh
    }

    function Th(hh, bh, Bh, xh, Vh) {
      const kh = Bh * Bh + Vh * Vh;
      return hh === bh ? kh + xh * xh <= hh * hh : hh > bh ? Math.abs(xh) <= bh && kh + xh * xh <= hh * hh : kh <= hh * hh && kh + xh * xh <= bh * bh
    }
  },
  42285: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Lh,
      g: () => Ch,
      k: () => mh,
      l: () => Yh,
      r: () => Th
    });
    var xh = Bh(41996),
      Vh = Bh(42270);
    const kh = 64 * xh.b,
      Oh = 40 * xh.c,
      vh = 36 * xh.c,
      Zh = 20 * xh.c,
      Rh = 2 * xh.c,
      nh = 5 * xh.c,
      oh = 3 * xh.c;

    function Wh(hh) {
      return "footprint" !== hh && "gcPressure" !== hh
    }

    function Th(hh) {
      return Wh(hh) ? "wasm memory was refused" : "gcPressure" === hh ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
    }
    const Hh = 2 * xh.c,
      th = 4 * xh.c,
      fh = 35 * xh.c + Hh + th,
      Xh = 6.5 * xh.c,
      Kh = 132.5 * xh.b;

    function mh(hh) {
      const bh = Xh + (0, Vh.q)(hh) + hh * Kh;
      return Math.ceil((2 * fh + bh) / kh) * kh
    }
    mh(Vh.e), xh.c, xh.c, xh.c, xh.c, xh.c;
    const wh = {
        targetBytes: Oh,
        leastBytes: Zh
      },
      lh = {
        targetBytes: vh,
        leastBytes: Zh
      };

    function Ch(hh) {
      return hh >= Vh.e ? wh : lh
    }
    const ih = 2 * kh;

    function Yh(hh, bh, Bh) {
      return hh + bh + ih > Bh
    }
    const Qh = {
      now: () => performance.now(),
      requestIdle: "function" === typeof requestIdleCallback ? hh => {
        requestIdleCallback(hh)
      } : null
    };
    class Lh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qh;
        this.memory = hh, this.readPeakStoredChunks = bh, this.onError = Bh, this.clock = xh, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt = -1 / 0, this.main = null, this.peakStoredChunks = 0, this.workers = new Map, this.replacedRefusals = {
          reserves: 0,
          allocations: 0
        }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
      }
      setShed(hh, bh, Bh) {
        this.shedding = {
          shed: hh,
          report: bh,
          readDistanceInUse: Bh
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
      setFootprint(hh) {
        this.footprint = hh
      }
      setGcPressure(hh) {
        this.gcPressure = {
          highEpisode: hh,
          shedEpisode: null,
          nextAt: null
        }
      }
      setCeiling(hh) {
        this.ceilingBytes = hh, this.call((() => {
          this.memory.setCeiling(hh)
        }), void 0)
      }
      ceilingMayRefuse(hh, bh) {
        var Bh;
        return Yh(this.memory.memoryBytes(), hh, null !== (Bh = this.ceilingBytes) && void 0 !== Bh ? Bh : bh)
      }
      reserveAtJoin(hh) {
        let {
          targetBytes: bh,
          leastBytes: Bh
        } = hh;
        const xh = this.memory.memoryBytes(),
          Vh = xh + Bh,
          kh = Math.max(bh + (this.ballastOn() ? nh : 0), Vh),
          Oh = this.call((() => this.memory.reserveUpFront(kh) ? "target" : kh > Vh && this.memory.reserveUpFront(Vh) ? "least" : "none"), "none");
        if (this.stopped) return !1;
        if ("target" !== Oh) {
          const hh = "least" === Oh ? `took ${Vh} bytes instead` : "frames grow it in steps";
          console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${kh} bytes was refused at ${xh} bytes; ${hh}`)
        }
        return this.joinReserveTaken = Oh, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Oh && this.shedFor("joinReserve"), "none" !== Oh
      }
      afterFrame() {
        if (this.stopped) return;
        const hh = this.clock.now(),
          bh = null !== this.stepsHeldUntil && hh >= this.stepsHeldUntil;
        if (bh && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
        if (null === this.stepsHeldUntil && hh >= this.ballastCheckAt) {
          const bh = this.takeBallast(hh);
          if (this.stopped) return;
          if (0 === bh && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(hh), this.stopped)) return
        }
        const Bh = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
          xh = bh && "now" === Bh ? "none" : Bh,
          {
            requestIdle: Vh
          } = this.clock;
        "now" === xh || null !== this.pendingSince && hh - this.pendingSince >= 500 ? this.step() : "idle" === xh && null === this.pendingSince && (null === Vh ? this.step() : (this.pendingSince = hh, Vh((() => {
          null !== this.pendingSince && this.step()
        })))), hh - this.statsAt >= 1e3 && (this.statsAt = hh, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(hh))
      }
      refreshStats() {
        this.call((() => {
          var hh, bh;
          (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (bh = this.shedding.readDistanceInUse()) && void 0 !== bh ? bh : this.distanceInUse);
          null === (hh = this.footprint) || void 0 === hh || hh.read(this.memory.memoryBytes() + this.workersMemoryBytes())
        }), void 0)
      }
      stop() {
        this.stopped = !0, this.pendingSince = null
      }
      noteMeshWorker(hh, bh) {
        this.noteWorker(`Mesh${hh}`, bh)
      }
      meshWorkerGone(hh) {
        this.workerGone(`Mesh${hh}`)
      }
      noteWorldgen(hh) {
        this.noteWorker("Worldgen", hh)
      }
      worldgenGone() {
        this.workerGone("Worldgen")
      }
      noteWorker(hh, bh) {
        const Bh = this.workers.get(hh);
        null !== Bh && void 0 !== Bh && Bh.gone && (this.replacedRefusals.reserves += Bh.stats.reservesRefused, this.replacedRefusals.allocations += Bh.stats.allocationsRefused), this.workers.set(hh, {
          stats: bh,
          gone: !1
        })
      }
      workerGone(hh) {
        const bh = this.workers.get(hh);
        bh && (bh.gone = !0)
      }
      details() {
        var hh, bh;
        const Bh = this.memory.memoryBytes(),
          Vh = {
            wasmMemoryNow: `${(0,xh.f)(Bh)} MiB`,
            wasmMemoryMiB: String(Math.floor(Bh / xh.c))
          };
        null !== this.joinReserveTaken && (Vh.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (Vh.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
        const kh = this.main;
        if (kh) {
          Vh.wasmMemoryMain = ph(kh);
          const hh = Math.max(0, kh.peakLiveBytes - this.ballastPeakBytes),
            bh = 0 === this.peakStoredChunks ? "-" : (hh / this.peakStoredChunks / xh.b).toFixed(1);
          Vh.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${bh} KiB`
        }
        for (const [xh, {
            stats: vh,
            gone: Zh
          }] of this.workers) Vh[`wasmMemory${xh}`] = ph(vh) + (Zh ? " (gone)" : "");
        const Oh = null !== (hh = null === (bh = this.footprint) || void 0 === bh ? void 0 : bh.describe()) && void 0 !== hh ? hh : null;
        return null !== Oh && (Vh.wasmMemoryFootprint = Oh), Vh
      }
      pageKillSnapshot() {
        var hh, bh, Bh, Vh, kh;
        let Oh = (null !== (hh = null === (bh = this.main) || void 0 === bh ? void 0 : bh.reservesRefused) && void 0 !== hh ? hh : 0) + this.replacedRefusals.reserves,
          vh = (null !== (Bh = null === (Vh = this.main) || void 0 === Vh ? void 0 : Vh.allocationsRefused) && void 0 !== Bh ? Bh : 0) + this.replacedRefusals.allocations;
        for (const {
            stats: xh
          }
          of this.workers.values()) Oh += xh.reservesRefused, vh += xh.allocationsRefused;
        return {
          wasmMainMiB: Number((0, xh.f)(this.memory.memoryBytes())),
          wasmWorkersMiB: Number((0, xh.f)(this.workersMemoryBytes())),
          peakStoredChunks: this.peakStoredChunks,
          refusedReserves: Oh,
          refusedAllocations: vh,
          sheds: this.sheds,
          ...null === (kh = this.footprint) || void 0 === kh ? void 0 : kh.snapshot()
        }
      }
      workersMemoryBytes() {
        let hh = 0;
        for (const {
            stats: bh,
            gone: Bh
          }
          of this.workers.values()) hh += Bh ? 0 : bh.memoryBytes;
        return hh
      }
      checkFootprint() {
        null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
      }
      checkGcPressure(hh) {
        const bh = this.gcPressure;
        if (null === bh) return;
        if (null !== bh.nextAt || "undefined" !== typeof document && document.hidden || (bh.nextAt = hh + 6e4), null === bh.nextAt || hh < bh.nextAt) return;
        if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
        const Bh = bh.highEpisode();
        null !== Bh && Bh !== bh.shedEpisode && (bh.shedEpisode = Bh, bh.nextAt = hh + 3e4, this.shedFor("gcPressure"))
      }
      step() {
        this.reserveStep(Rh, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
      }
      reserveStep(hh, bh) {
        return this.pendingSince = null, this.call((() => this.memory.reserveAhead(hh)), bh)
      }
      ballastOn() {
        return null !== this.shedding
      }
      takeBallast(hh) {
        if (!this.ballastOn() || null === this.joinReserveTaken) return null;
        this.ballastCheckAt = hh + 1e3;
        const bh = this.call((() => this.memory.takeBallast()), 0);
        return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, bh), bh
      }
      stepForBallast(hh) {
        const bh = this.reserveStep(oh, !1);
        this.stopped || (bh ? 0 !== this.takeBallast(hh) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
      }
      takePressure() {
        return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
      }
      stopSteps(hh) {
        this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${hh}: frames grow on demand from here`)
      }
      shedFor(hh) {
        const {
          shedding: bh
        } = this;
        if (null === bh) return;
        this.pendingSince = null;
        const Bh = this.call((() => bh.shed(hh)), null);
        if (this.stopped) return;
        if (null === Bh) return void(Wh(hh) && this.stopSteps("nothing is left to shed"));
        this.sheds++, this.shedCap = Bh, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
        const xh = "gcPressure" === hh ? ++this.gcSheds : this.sheds - this.gcSheds;
        bh.report(hh, xh, this.details())
      }
      call(hh, bh) {
        if (this.stopped) return bh;
        try {
          return hh()
        } catch (Bh) {
          return this.stop(), this.onError(Bh), bh
        }
      }
    }

    function ph(hh) {
      const bh = (hh, bh) => `${hh}/${(0,xh.f)(bh)}`;
      return `memory ${(0,xh.f)(hh.memoryBytes)} live ${(0,xh.f)(hh.liveBytes)} peak ${(0,xh.f)(hh.peakLiveBytes)} unused ${(0,xh.f)(hh.unusedBytes)} ceiling ${(0,xh.f)(hh.ceilingBytes)} MiB; grows upFront ${bh(hh.grows.upFront,hh.grownBytes.upFront)} ahead ${bh(hh.grows.ahead,hh.grownBytes.ahead)} inFrame ${bh(hh.grows.onDemandInFrame,hh.grownBytes.onDemandInFrame)} other ${bh(hh.grows.onDemand,hh.grownBytes.onDemand)}; refused reserves ${hh.reservesRefused} allocations ${hh.allocationsRefused}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);