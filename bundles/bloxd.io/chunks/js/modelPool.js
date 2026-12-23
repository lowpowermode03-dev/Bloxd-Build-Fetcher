export const id = 59;
export const ids = [59];
export const modules = {
  55290: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => oV,
      MODELS_MODULE_RETRY_DELAYS_MS: () => wV,
      pageModelPool: () => qV
    });
    var kV = FV(3376),
      iV = FV(44090),
      lV = FV(44042),
      fV = FV(5913),
      KV = FV(5972),
      yV = FV(3151),
      IV = FV(6876),
      dV = FV(6887),
      XV = FV(1021),
      MV = FV(3143),
      LV = FV(41879),
      jV = FV(41887),
      RV = FV(41463),
      eV = FV(44191);
    class gV {
      constructor(VV) {
        var GV;
        this.opts = VV, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (GV = VV.idleEndMs) && void 0 !== GV ? GV : null;
        for (let FV = 0; FV < Math.max(1, VV.count); FV++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null
        });
        this.pump()
      }
      get pending() {
        return this.queue.length + this.slots.filter((VV => null !== VV.job)).length
      }
      build(VV, GV) {
        return null !== this.stopped ? Promise.resolve((0, jV.o)(VV, this.stopped)) : new Promise((FV => {
          this.queue.push({
            word: VV,
            glb: GV,
            attempts: 0,
            resolve: FV
          }), this.pump()
        }))
      }
      stopWorkers() {
        this.resting = !0, this.pump()
      }
      startWorkers() {
        this.resting = !1, this.pump()
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const VV = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const GV of this.slots) {
          if (null !== this.stopped) return;
          if (GV.gaveUp || GV.starting) continue;
          if (null === GV.worker) {
            VV || null !== GV.retry || this.start(GV);
            continue
          }
          if (VV) {
            null === GV.job && this.end(GV);
            continue
          }
          const FV = null === GV.job ? this.queue.shift() : void 0;
          void 0 !== FV && this.run(GV, GV.worker, FV)
        }
      }
      followIdle() {
        const {
          idleEndMs: VV
        } = this;
        null !== VV && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), VV)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(VV) {
        if (VV.losses >= 6) return VV.gaveUp = !0, void(this.slots.every((VV => VV.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        VV.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((GV => {
          let [FV, kV] = GV;
          null === this.stopped && this.launch(VV, FV, kV)
        }), (VV => {
          this.fail(VV)
        }))
      }
      launch(VV, GV, FV) {
        let kV;
        try {
          kV = GV()
        } catch (iV) {
          return void this.lose(VV, `a model worker could not be created (${String(iV)})`)
        }
        VV.worker = kV, VV.timer = new eV.l(3e4, (GV => {
          VV.timer = null, this.lose(VV, `a model worker did not start: ${(0,eV.m)(GV)}`)
        }), void 0, this.opts.visibility), kV.onmessage = GV => {
          let {
            data: FV
          } = GV;
          this.answered(VV, FV)
        }, kV.onerror = GV => {
          this.lose(VV, VV.starting ? `a model worker failed to start: ${GV.message}` : `a model worker failed: ${GV.message}`)
        }, kV.postMessage({
          type: "start",
          module: FV
        })
      }
      end(VV) {
        const GV = VV.worker;
        null !== GV && (GV.onmessage = null, GV.onerror = null, GV.terminate()), VV.worker = null, VV.startedAt = void 0
      }
      clearTimer(VV) {
        var GV;
        null === (GV = VV.timer) || void 0 === GV || GV.cancel(), VV.timer = null, null !== VV.retry && (clearTimeout(VV.retry), VV.retry = null)
      }
      answered(VV, GV) {
        if ("lost" === GV.type) return void this.lose(VV, GV.reason);
        if (VV.starting) return "started" !== GV.type ? void this.lose(VV, `a model worker answered ${GV.type} before it started`) : (this.clearTimer(VV), VV.starting = !1, VV.startedAt = performance.now(), void this.pump());
        const FV = VV.job;
        null !== FV && "started" !== GV.type && GV.seq === VV.seq && ("trapped" !== GV.type ? (VV.job = null, VV.losses = 0, this.jobLosses = 0, FV.resolve(new Uint8Array(GV.record)), this.pump()) : this.lose(VV, GV.trap))
      }
      run(VV, GV, FV) {
        const kV = this.nextSeq++;
        VV.seq = kV, VV.job = FV, FV.attempts++;
        const iV = FV.glb.slice();
        GV.postMessage({
          type: "job",
          seq: kV,
          word: FV.word,
          glb: iV.buffer
        }, [iV.buffer])
      }
      lose(VV, GV) {
        this.clearTimer(VV), void 0 !== VV.startedAt && performance.now() - VV.startedAt >= 6e4 && (VV.losses = 0), this.end(VV), VV.starting = !1;
        const FV = VV.job;
        VV.job = null, null === FV && (VV.losses++, this.backOff(VV)), this.opts.onWorkerLost(GV), null !== FV && (FV.attempts < 2 ? this.queue.unshift(FV) : FV.resolve((0, jV.m)(FV.word, GV)), 0 === (FV.word & LV.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(VV) {
        if (null === this.idleEndMs || VV.losses >= 6) return;
        const GV = Math.min(1e3 * 2 ** (VV.losses - 1), 8e3);
        VV.retry = setTimeout((() => {
          VV.retry = null, this.pump()
        }), GV)
      }
      fail(VV) {
        if (null !== this.stopped) return;
        this.stopped = null === VV ? "the model workers stopped" : `the model workers could not start: ${(0,RV.f)(VV)}`;
        const GV = this.stopped;
        this.clearIdleTimer();
        const FV = VV => {
          VV.resolve((0, jV.o)(VV.word, GV))
        };
        for (const iV of this.slots) {
          var kV;
          this.clearTimer(iV), null === (kV = iV.worker) || void 0 === kV || kV.terminate(), iV.worker = null, null !== iV.job && FV(iV.job), iV.job = null
        }
        this.queue.splice(0).forEach(FV), null !== VV && this.opts.onUnavailable(VV)
      }
    }
    var YV = FV(44061);
    const wV = [...kV.u, 5e3, 15e3, 3e4],
      oV = 15e3;
    let OV = null;
    const tV = new Set;

    function qV(VV) {
      return tV.add(VV), OV ??= function() {
        let VV = "fix" === (0, dV.n)() || (0, dV.i)() || (0, IV.k)() || (0, KV.k)() || (0, yV.h)() ? 1 : (GV = navigator.hardwareConcurrency, LV = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, GV > 2 && !(0, MV.q)(LV) ? 2 : 1);
        var GV, LV;
        (0, YV.c)(), (0, YV.d)();
        const jV = new gV({
          module: (0, iV.i)(lV.b, {
            delays: wV,
            onRetry: (VV, GV) => {
              OV === jV && AV((FV => {
                FV.onModuleRetry(VV, GV)
              }))
            }
          }),
          loadWorker: async () => {
            const [VV] = await Promise.all([FV.e(60).then((() => FV(66240))), (0, XV.p)()]);
            return VV.createModelWorker
          },
          count: VV,
          idleEndMs: (0, fV.h)() ? oV : null,
          onUnavailable: VV => {
            if (OV === jV) {
              OV = null;
              const GV = function(VV) {
                return VV instanceof kV.e ? [lV.b.url().href] : void 0
              }(VV);
              AV((FV => {
                FV.onUnavailable(VV, GV)
              }))
            }
          },
          onWorkerLost: VV => {
            OV === jV && AV((GV => {
              GV.onWorkerLost(VV)
            }))
          }
        });
        return jV
      }(), {
        pool: OV,
        unlisten: () => {
          tV.delete(VV)
        }
      }
    }

    function AV(VV) {
      for (const FV of [...tV]) try {
        VV(FV)
      } catch (GV) {
        console.error("[pageModelPool] a listener threw", GV)
      }
    }
  },
  44191: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => kV,
      l: () => KV,
      m: () => fV
    });
    const kV = 12e4,
      iV = 3e4,
      lV = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: VV => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", VV), () => {
          document.removeEventListener("visibilitychange", VV)
        })
      };

    function fV(VV) {
      return `it sent no start within ${Math.round(VV)} ms`
    }
    class KV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lV;
        this.timeoutMs = VV, this.onTimeout = GV, this.now = FV, this.visibility = kV, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kV.listen((() => {
          this.onVisibility()
        })), kV.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const VV = this.step;
        return null === VV ? 0 : Math.min(this.now() - VV.at, VV.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const VV = this.timeoutMs - this.counted;
        if (VV <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const GV = Math.min(VV, 5e3);
        this.step = {
          at: this.now(),
          ms: GV
        }, this.arm(GV, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(VV, GV) {
        this.timer = setTimeout((() => {
          this.timer = null, GV()
        }), VV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);