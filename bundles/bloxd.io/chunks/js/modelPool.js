export const id = 61;
export const ids = [61];
export const modules = {
  56655: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => TU,
      MODELS_MODULE_RETRY_DELAYS_MS: () => rU,
      pageModelPool: () => qU
    });
    var EU = aU(4233),
      cU = aU(45064),
      XU = aU(45014),
      dU = aU(6684),
      HU = aU(6753),
      sU = aU(3351),
      hU = aU(7661),
      DU = aU(7669),
      vU = aU(1030),
      AU = aU(3344),
      nU = aU(42990),
      MU = aU(42998),
      KU = aU(42517),
      VU = aU(45188);
    class bU {
      constructor(UU) {
        var pU;
        this.opts = UU, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (pU = UU.idleEndMs) && void 0 !== pU ? pU : null;
        for (let aU = 0; aU < Math.max(1, UU.count); aU++) this.slots.push({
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
        return this.queue.length + this.slots.filter((UU => null !== UU.job)).length
      }
      build(UU, pU) {
        return null !== this.stopped ? Promise.resolve((0, MU.u)(UU, this.stopped)) : new Promise((aU => {
          this.queue.push({
            word: UU,
            glb: pU,
            attempts: 0,
            resolve: aU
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
        const UU = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const pU of this.slots) {
          if (null !== this.stopped) return;
          if (pU.gaveUp || pU.starting) continue;
          if (null === pU.worker) {
            UU || null !== pU.retry || this.start(pU);
            continue
          }
          if (UU) {
            null === pU.job && this.end(pU);
            continue
          }
          const aU = null === pU.job ? this.queue.shift() : void 0;
          void 0 !== aU && this.run(pU, pU.worker, aU)
        }
      }
      followIdle() {
        const {
          idleEndMs: UU
        } = this;
        null !== UU && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), UU)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(UU) {
        if (UU.losses >= 6) return UU.gaveUp = !0, void(this.slots.every((UU => UU.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        UU.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((pU => {
          let [aU, EU] = pU;
          null === this.stopped && this.launch(UU, aU, EU)
        }), (UU => {
          this.fail(UU)
        }))
      }
      launch(UU, pU, aU) {
        let EU;
        try {
          EU = pU()
        } catch (cU) {
          return void this.lose(UU, `a model worker could not be created (${String(cU)})`)
        }
        UU.worker = EU, UU.timer = new VU.i(3e4, (pU => {
          UU.timer = null, this.lose(UU, `a model worker did not start: ${(0,VU.m)(pU)}`)
        }), void 0, this.opts.visibility), EU.onmessage = pU => {
          let {
            data: aU
          } = pU;
          this.answered(UU, aU)
        }, EU.onerror = pU => {
          this.lose(UU, UU.starting ? `a model worker failed to start: ${pU.message}` : `a model worker failed: ${pU.message}`)
        }, EU.postMessage({
          type: "start",
          module: aU
        })
      }
      end(UU) {
        const pU = UU.worker;
        null !== pU && (pU.onmessage = null, pU.onerror = null, pU.terminate()), UU.worker = null, UU.startedAt = void 0
      }
      clearTimer(UU) {
        var pU;
        null === (pU = UU.timer) || void 0 === pU || pU.cancel(), UU.timer = null, null !== UU.retry && (clearTimeout(UU.retry), UU.retry = null)
      }
      answered(UU, pU) {
        if ("lost" === pU.type) return void this.lose(UU, pU.reason);
        if (UU.starting) return "started" !== pU.type ? void this.lose(UU, `a model worker answered ${pU.type} before it started`) : (this.clearTimer(UU), UU.starting = !1, UU.startedAt = performance.now(), void this.pump());
        const aU = UU.job;
        null !== aU && "started" !== pU.type && pU.seq === UU.seq && ("trapped" !== pU.type ? (UU.job = null, UU.losses = 0, this.jobLosses = 0, aU.resolve(new Uint8Array(pU.record)), this.pump()) : this.lose(UU, pU.trap))
      }
      run(UU, pU, aU) {
        const EU = this.nextSeq++;
        UU.seq = EU, UU.job = aU, aU.attempts++;
        const cU = aU.glb.slice();
        pU.postMessage({
          type: "job",
          seq: EU,
          word: aU.word,
          glb: cU.buffer
        }, [cU.buffer])
      }
      lose(UU, pU) {
        this.clearTimer(UU), void 0 !== UU.startedAt && performance.now() - UU.startedAt >= 6e4 && (UU.losses = 0), this.end(UU), UU.starting = !1;
        const aU = UU.job;
        UU.job = null, null === aU && (UU.losses++, this.backOff(UU)), this.opts.onWorkerLost(pU), null !== aU && (aU.attempts < 2 ? this.queue.unshift(aU) : aU.resolve((0, MU.r)(aU.word, pU)), 0 === (aU.word & nU.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(UU) {
        if (null === this.idleEndMs || UU.losses >= 6) return;
        const pU = Math.min(1e3 * 2 ** (UU.losses - 1), 8e3);
        UU.retry = setTimeout((() => {
          UU.retry = null, this.pump()
        }), pU)
      }
      fail(UU) {
        if (null !== this.stopped) return;
        this.stopped = null === UU ? "the model workers stopped" : `the model workers could not start: ${(0,KU.h)(UU)}`;
        const pU = this.stopped;
        this.clearIdleTimer();
        const aU = UU => {
          UU.resolve((0, MU.u)(UU.word, pU))
        };
        for (const cU of this.slots) {
          var EU;
          this.clearTimer(cU), null === (EU = cU.worker) || void 0 === EU || EU.terminate(), cU.worker = null, null !== cU.job && aU(cU.job), cU.job = null
        }
        this.queue.splice(0).forEach(aU), null !== UU && this.opts.onUnavailable(UU)
      }
    }
    var CU = aU(45028);
    const rU = [...EU.v, 5e3, 15e3, 3e4],
      TU = 15e3;
    let fU = null;
    const WU = new Set;

    function qU(UU) {
      return WU.add(UU), fU ??= FU(), {
        pool: fU,
        unlisten: () => {
          WU.delete(UU)
        }
      }
    }

    function lU(UU) {
      for (const aU of [...WU]) try {
        UU(aU)
      } catch (pU) {
        console.error("[pageModelPool] a listener threw", pU)
      }
    }

    function RU(UU) {
      return UU instanceof EU.e ? [XU.d.url().href] : void 0
    }

    function FU() {
      let UU = (0, DU.j)() || (0, hU.l)() || (0, HU.k)() || (0, sU.j)() ? 1 : (pU = navigator.hardwareConcurrency, EU = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, pU > 2 && !(0, AU.x)(EU) ? 2 : 1);
      var pU, EU;
      (0, CU.b)(), (0, CU.c)();
      const nU = new bU({
        module: (0, cU.i)(XU.d, {
          delays: rU,
          onRetry: (UU, pU) => {
            fU === nU && lU((aU => {
              aU.onModuleRetry(UU, pU)
            }))
          }
        }),
        loadWorker: async () => {
          const [UU] = await Promise.all([aU.e(62).then((() => aU(67702))), (0, vU.k)()]);
          return UU.createModelWorker
        },
        count: UU,
        idleEndMs: (0, dU.h)() ? TU : null,
        onUnavailable: UU => {
          if (fU === nU) {
            fU = null;
            const pU = RU(UU);
            lU((aU => {
              aU.onUnavailable(UU, pU)
            }))
          }
        },
        onWorkerLost: UU => {
          fU === nU && lU((pU => {
            pU.onWorkerLost(UU)
          }))
        }
      });
      return nU
    }
  },
  45188: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => EU,
      i: () => HU,
      m: () => dU
    });
    const EU = 12e4,
      cU = 3e4,
      XU = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: UU => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", UU), () => {
          document.removeEventListener("visibilitychange", UU)
        })
      };

    function dU(UU) {
      return `it sent no start within ${Math.round(UU)} ms`
    }
    class HU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XU;
        this.timeoutMs = UU, this.onTimeout = pU, this.now = aU, this.visibility = EU, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = EU.listen((() => {
          this.onVisibility()
        })), EU.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const UU = this.step;
        return null === UU ? 0 : Math.min(this.now() - UU.at, UU.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const UU = this.timeoutMs - this.counted;
        if (UU <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const pU = Math.min(UU, 5e3);
        this.step = {
          at: this.now(),
          ms: pU
        }, this.arm(pU, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(UU, pU) {
        this.timer = setTimeout((() => {
          this.timer = null, pU()
        }), UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);