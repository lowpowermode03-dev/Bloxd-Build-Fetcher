export const id = 61;
export const ids = [61];
export const modules = {
  56178: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => YK,
      MODELS_MODULE_RETRY_DELAYS_MS: () => uK,
      pageModelPool: () => IK
    });
    var pK = iK(4155),
      aK = iK(44559),
      AK = iK(44505),
      XK = iK(6520),
      VK = iK(6588),
      rK = iK(3299),
      QK = iK(7540),
      WK = iK(7553),
      UK = iK(956),
      vK = iK(3295),
      sK = iK(42450),
      jK = iK(42455),
      tK = iK(42030),
      RK = iK(44688);
    class cK {
      constructor(KK) {
        var wK;
        this.opts = KK, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (wK = KK.idleEndMs) && void 0 !== wK ? wK : null;
        for (let iK = 0; iK < Math.max(1, KK.count); iK++) this.slots.push({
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
        return this.queue.length + this.slots.filter((KK => null !== KK.job)).length
      }
      build(KK, wK) {
        return null !== this.stopped ? Promise.resolve((0, jK.w)(KK, this.stopped)) : new Promise((iK => {
          this.queue.push({
            word: KK,
            glb: wK,
            attempts: 0,
            resolve: iK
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
        const KK = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const wK of this.slots) {
          if (null !== this.stopped) return;
          if (wK.gaveUp || wK.starting) continue;
          if (null === wK.worker) {
            KK || null !== wK.retry || this.start(wK);
            continue
          }
          if (KK) {
            null === wK.job && this.end(wK);
            continue
          }
          const iK = null === wK.job ? this.queue.shift() : void 0;
          void 0 !== iK && this.run(wK, wK.worker, iK)
        }
      }
      followIdle() {
        const {
          idleEndMs: KK
        } = this;
        null !== KK && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), KK)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(KK) {
        if (KK.losses >= 6) return KK.gaveUp = !0, void(this.slots.every((KK => KK.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        KK.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((wK => {
          let [iK, pK] = wK;
          null === this.stopped && this.launch(KK, iK, pK)
        }), (KK => {
          this.fail(KK)
        }))
      }
      launch(KK, wK, iK) {
        let pK;
        try {
          pK = wK()
        } catch (aK) {
          return void this.lose(KK, `a model worker could not be created (${String(aK)})`)
        }
        KK.worker = pK, KK.timer = new RK.k(3e4, (wK => {
          KK.timer = null, this.lose(KK, `a model worker did not start: ${(0,RK.l)(wK)}`)
        }), void 0, this.opts.visibility), pK.onmessage = wK => {
          let {
            data: iK
          } = wK;
          this.answered(KK, iK)
        }, pK.onerror = wK => {
          this.lose(KK, KK.starting ? `a model worker failed to start: ${wK.message}` : `a model worker failed: ${wK.message}`)
        }, pK.postMessage({
          type: "start",
          module: iK
        })
      }
      end(KK) {
        const wK = KK.worker;
        null !== wK && (wK.onmessage = null, wK.onerror = null, wK.terminate()), KK.worker = null, KK.startedAt = void 0
      }
      clearTimer(KK) {
        var wK;
        null === (wK = KK.timer) || void 0 === wK || wK.cancel(), KK.timer = null, null !== KK.retry && (clearTimeout(KK.retry), KK.retry = null)
      }
      answered(KK, wK) {
        if ("lost" === wK.type) return void this.lose(KK, wK.reason);
        if (KK.starting) return "started" !== wK.type ? void this.lose(KK, `a model worker answered ${wK.type} before it started`) : (this.clearTimer(KK), KK.starting = !1, KK.startedAt = performance.now(), void this.pump());
        const iK = KK.job;
        null !== iK && "started" !== wK.type && wK.seq === KK.seq && ("trapped" !== wK.type ? (KK.job = null, KK.losses = 0, this.jobLosses = 0, iK.resolve(new Uint8Array(wK.record)), this.pump()) : this.lose(KK, wK.trap))
      }
      run(KK, wK, iK) {
        const pK = this.nextSeq++;
        KK.seq = pK, KK.job = iK, iK.attempts++;
        const aK = iK.glb.slice();
        wK.postMessage({
          type: "job",
          seq: pK,
          word: iK.word,
          glb: aK.buffer
        }, [aK.buffer])
      }
      lose(KK, wK) {
        this.clearTimer(KK), void 0 !== KK.startedAt && performance.now() - KK.startedAt >= 6e4 && (KK.losses = 0), this.end(KK), KK.starting = !1;
        const iK = KK.job;
        KK.job = null, null === iK && (KK.losses++, this.backOff(KK)), this.opts.onWorkerLost(wK), null !== iK && (iK.attempts < 2 ? this.queue.unshift(iK) : iK.resolve((0, jK.u)(iK.word, wK)), 0 === (iK.word & sK.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(KK) {
        if (null === this.idleEndMs || KK.losses >= 6) return;
        const wK = Math.min(1e3 * 2 ** (KK.losses - 1), 8e3);
        KK.retry = setTimeout((() => {
          KK.retry = null, this.pump()
        }), wK)
      }
      fail(KK) {
        if (null !== this.stopped) return;
        this.stopped = null === KK ? "the model workers stopped" : `the model workers could not start: ${(0,tK.k)(KK)}`;
        const wK = this.stopped;
        this.clearIdleTimer();
        const iK = KK => {
          KK.resolve((0, jK.w)(KK.word, wK))
        };
        for (const aK of this.slots) {
          var pK;
          this.clearTimer(aK), null === (pK = aK.worker) || void 0 === pK || pK.terminate(), aK.worker = null, null !== aK.job && iK(aK.job), aK.job = null
        }
        this.queue.splice(0).forEach(iK), null !== KK && this.opts.onUnavailable(KK)
      }
    }
    var PK = iK(44528);
    const uK = [...pK.o, 5e3, 15e3, 3e4],
      YK = 15e3;
    let qK = null;
    const gK = new Set;

    function IK(KK) {
      return gK.add(KK), qK ??= function() {
        let KK = "fix" === (0, WK.l)() || (0, WK.d)() || (0, QK.k)() || (0, VK.k)() || (0, rK.j)() ? 1 : (wK = navigator.hardwareConcurrency, sK = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, wK > 2 && !(0, vK.q)(sK) ? 2 : 1);
        var wK, sK;
        (0, PK.c)(), (0, PK.e)();
        const jK = new cK({
          module: (0, aK.h)(AK.b, {
            delays: uK,
            onRetry: (KK, wK) => {
              qK === jK && LK((iK => {
                iK.onModuleRetry(KK, wK)
              }))
            }
          }),
          loadWorker: async () => {
            const [KK] = await Promise.all([iK.e(62).then((() => iK(67096))), (0, UK.l)()]);
            return KK.createModelWorker
          },
          count: KK,
          idleEndMs: (0, XK.h)() ? YK : null,
          onUnavailable: KK => {
            if (qK === jK) {
              qK = null;
              const wK = function(KK) {
                return KK instanceof pK.c ? [AK.b.url().href] : void 0
              }(KK);
              LK((iK => {
                iK.onUnavailable(KK, wK)
              }))
            }
          },
          onWorkerLost: KK => {
            qK === jK && LK((wK => {
              wK.onWorkerLost(KK)
            }))
          }
        });
        return jK
      }(), {
        pool: qK,
        unlisten: () => {
          gK.delete(KK)
        }
      }
    }

    function LK(KK) {
      for (const iK of [...gK]) try {
        KK(iK)
      } catch (wK) {
        console.error("[pageModelPool] a listener threw", wK)
      }
    }
  },
  44688: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK,
      k: () => VK,
      l: () => XK
    });
    const pK = 12e4,
      aK = 3e4,
      AK = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: KK => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", KK), () => {
          document.removeEventListener("visibilitychange", KK)
        })
      };

    function XK(KK) {
      return `it sent no start within ${Math.round(KK)} ms`
    }
    class VK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AK;
        this.timeoutMs = KK, this.onTimeout = wK, this.now = iK, this.visibility = pK, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = pK.listen((() => {
          this.onVisibility()
        })), pK.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const KK = this.step;
        return null === KK ? 0 : Math.min(this.now() - KK.at, KK.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const KK = this.timeoutMs - this.counted;
        if (KK <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const wK = Math.min(KK, 5e3);
        this.step = {
          at: this.now(),
          ms: wK
        }, this.arm(wK, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(KK, wK) {
        this.timer = setTimeout((() => {
          this.timer = null, wK()
        }), KK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);