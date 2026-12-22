export const id = 59;
export const ids = [59];
export const modules = {
  55411: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => ik,
      MODELS_MODULE_RETRY_DELAYS_MS: () => Lk,
      pageModelPool: () => vk
    });
    var Qk = Gk(3363),
      hk = Gk(44099),
      ck = Gk(3358),
      xk = Gk(44061),
      Hk = Gk(5919),
      Jk = Gk(5980),
      dk = Gk(5985),
      Zk = Gk(3121),
      jk = Gk(6816),
      Mk = Gk(6829),
      nk = Gk(980),
      ek = Gk(3117),
      Xk = Gk(41851),
      Uk = Gk(41855);
    const gk = 16 * Gk(41412).f;
    class lk {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(kk) {
        this.stats = null, this.wasmMemoriesBefore = kk, this.launches++
      }
      posted(kk) {
        this.stats = kk
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      Ej(kk, mk) {
        const {
          stats: Gk,
          wasmMemoriesBefore: Qk,
          launches: hk,
          builds: ck,
          buildMs: xk
        } = this;
        return null === Gk ? null : {
          slot: kk,
          live: mk,
          wasmMemoriesBefore: Qk,
          launches: hk,
          builds: ck,
          buildMs: xk,
          stats: Gk
        }
      }
    }
    var pk = Gk(41421),
      qk = Gk(44211);
    class Ck {
      constructor(kk) {
        var mk;
        this.opts = kk, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (mk = kk.idleEndMs) && void 0 !== mk ? mk : null;
        for (let Gk = 0; Gk < Math.max(1, kk.count); Gk++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new lk
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((kk => null !== kk.job)).length
      }
      build(kk, mk) {
        return null !== this.stopped ? Promise.resolve((0, Uk.r)(kk, this.stopped)) : new Promise((Gk => {
          this.queue.push({
            word: kk,
            glb: mk,
            attempts: 0,
            resolve: Gk
          }), this.pump()
        }))
      }
      stopWorkers() {
        this.resting = !0, this.pump()
      }
      startWorkers() {
        this.resting = !1, this.pump()
      }
      memoryReport() {
        return this.slots.flatMap(((kk, mk) => {
          var Gk;
          return null !== (Gk = kk.memory.Ej(mk, null !== kk.worker)) && void 0 !== Gk ? Gk : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const kk = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const mk of this.slots) {
          if (null !== this.stopped) return;
          if (mk.gaveUp || mk.starting) continue;
          if (null === mk.worker) {
            kk || null !== mk.retry || this.start(mk);
            continue
          }
          if (kk) {
            null === mk.job && this.end(mk);
            continue
          }
          const Gk = null === mk.job ? this.queue.shift() : void 0;
          void 0 !== Gk && this.run(mk, mk.worker, Gk)
        }
      }
      followIdle() {
        const {
          idleEndMs: kk
        } = this;
        null !== kk && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), kk)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(kk) {
        if (kk.losses >= 6) return kk.gaveUp = !0, void(this.slots.every((kk => kk.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        kk.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((mk => {
          let [Gk, Qk] = mk;
          null === this.stopped && this.launch(kk, Gk, Qk)
        }), (kk => {
          this.fail(kk)
        }))
      }
      launch(kk, mk, Gk) {
        var Qk, hk, ck, xk;
        let Hk;
        const Jk = null !== (Qk = null === (hk = (ck = this.opts).wasmMemoriesBefore) || void 0 === hk ? void 0 : hk.call(ck)) && void 0 !== Qk ? Qk : -1;
        try {
          Hk = mk()
        } catch (dk) {
          return void this.lose(kk, `a model worker could not be created (${String(dk)})`)
        }
        kk.worker = Hk, kk.memory.launched(Jk), kk.timer = new qk.h(3e4, (mk => {
          kk.timer = null, this.lose(kk, `a model worker did not start: ${(0,qk.l)(mk)}`)
        }), void 0, this.opts.visibility), Hk.onmessage = mk => {
          let {
            data: Gk
          } = mk;
          this.answered(kk, Gk)
        }, Hk.onerror = mk => {
          this.lose(kk, kk.starting ? `a model worker failed to start: ${mk.message}` : `a model worker failed: ${mk.message}`)
        }, Hk.postMessage({
          type: "start",
          module: Gk,
          reserveBytes: null !== (xk = this.opts.reserveBytes) && void 0 !== xk ? xk : 0
        })
      }
      end(kk) {
        const mk = kk.worker;
        null !== mk && (mk.onmessage = null, mk.onerror = null, mk.terminate()), kk.worker = null, kk.startedAt = void 0
      }
      clearTimer(kk) {
        var mk;
        null === (mk = kk.timer) || void 0 === mk || mk.cancel(), kk.timer = null, null !== kk.retry && (clearTimeout(kk.retry), kk.retry = null)
      }
      answered(kk, mk) {
        if ("lost" === mk.type) return void this.lose(kk, mk.reason);
        if ("memory" === mk.type) return void kk.memory.posted(mk.stats);
        if (kk.starting) return "started" !== mk.type ? void this.lose(kk, `a model worker answered ${mk.type} before it started`) : (this.clearTimer(kk), kk.starting = !1, kk.startedAt = performance.now(), void this.pump());
        const Gk = kk.job;
        null !== Gk && "started" !== mk.type && mk.seq === kk.seq && ("trapped" !== mk.type ? (kk.job = null, kk.memory.jobBuilt(), kk.losses = 0, this.jobLosses = 0, Gk.resolve(new Uint8Array(mk.record)), this.pump()) : this.lose(kk, mk.trap))
      }
      run(kk, mk, Gk) {
        const Qk = this.nextSeq++;
        kk.seq = Qk, kk.job = Gk, Gk.attempts++;
        const hk = Gk.glb.slice();
        kk.memory.jobSent(), mk.postMessage({
          type: "job",
          seq: Qk,
          word: Gk.word,
          glb: hk.buffer
        }, [hk.buffer])
      }
      lose(kk, mk) {
        this.clearTimer(kk), void 0 !== kk.startedAt && performance.now() - kk.startedAt >= 6e4 && (kk.losses = 0), this.end(kk), kk.starting = !1;
        const Gk = kk.job;
        kk.job = null, null === Gk && (kk.losses++, this.backOff(kk)), this.opts.onWorkerLost(mk), null !== Gk && (Gk.attempts < 2 ? this.queue.unshift(Gk) : Gk.resolve((0, Uk.n)(Gk.word, mk)), 0 === (Gk.word & Xk.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(kk) {
        if (null === this.idleEndMs || kk.losses >= 6) return;
        const mk = Math.min(1e3 * 2 ** (kk.losses - 1), 8e3);
        kk.retry = setTimeout((() => {
          kk.retry = null, this.pump()
        }), mk)
      }
      fail(kk) {
        if (null !== this.stopped) return;
        this.stopped = null === kk ? "the model workers stopped" : `the model workers could not start: ${(0,pk.g)(kk)}`;
        const mk = this.stopped;
        this.clearIdleTimer();
        const Gk = kk => {
          kk.resolve((0, Uk.r)(kk.word, mk))
        };
        for (const hk of this.slots) {
          var Qk;
          this.clearTimer(hk), null === (Qk = hk.worker) || void 0 === Qk || Qk.terminate(), hk.worker = null, null !== hk.job && Gk(hk.job), hk.job = null
        }
        this.queue.splice(0).forEach(Gk), null !== kk && this.opts.onUnavailable(kk)
      }
    }
    var Rk = Gk(44075),
      Pk = Gk(55403);
    const Lk = [...Qk.q, 5e3, 15e3, 3e4],
      ik = 15e3;
    let Ik = null;
    const Tk = new Set;

    function vk(kk) {
      return Tk.add(kk), Ik ??= function() {
        let kk = "fix" === (0, Mk.h)() || (0, Mk.c)() || (0, jk.k)() || (0, dk.l)() || (0, Zk.g)() ? 1 : (mk = navigator.hardwareConcurrency, Xk = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, mk > 2 && !(0, ek.y)(Xk) ? 2 : 1);
        var mk, Xk;
        (0, Rk.d)(), (0, Rk.e)();
        const Uk = new Ck({
          module: (0, hk.j)(xk.c, {
            delays: Lk,
            onRetry: (kk, mk) => {
              Ik === Uk && Sk((Gk => {
                Gk.onModuleRetry(kk, mk)
              }))
            }
          }),
          loadWorker: async () => {
            const [kk] = await Promise.all([Gk.e(60).then((() => Gk(66360))), (0, nk.l)()]);
            return kk.createModelWorker
          },
          count: kk,
          idleEndMs: (0, Hk.i)() ? ik : null,
          reserveBytes: (0, Jk.i)() ? gk : 0,
          wasmMemoriesBefore: () => ((0, ck.M)() ? 1 : 0) + (0, Pk.i)(),
          onUnavailable: kk => {
            if (Ik === Uk) {
              Ik = null;
              const mk = function(kk) {
                return kk instanceof Qk.e ? [xk.c.url().href] : void 0
              }(kk);
              Sk((Gk => {
                Gk.onUnavailable(kk, mk)
              }))
            }
          },
          onWorkerLost: kk => {
            Ik === Uk && Sk((mk => {
              mk.onWorkerLost(kk)
            }))
          }
        });
        return Uk
      }(), {
        pool: Ik,
        unlisten: () => {
          Tk.delete(kk)
        }
      }
    }

    function Sk(kk) {
      for (const Gk of [...Tk]) try {
        kk(Gk)
      } catch (mk) {
        console.error("[pageModelPool] a listener threw", mk)
      }
    }
  },
  55403: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      i: () => hk
    });
    let Qk = 0;

    function hk() {
      return Qk
    }

    function ck(kk) {
      Qk++;
      let mk = !1;
      const Gk = kk.terminate.bind(kk);
      return kk.terminate = () => {
        mk || (mk = !0, Qk--), Gk()
      }, kk
    }
  },
  44211: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      g: () => Qk,
      h: () => Hk,
      l: () => xk
    });
    const Qk = 12e4,
      hk = 3e4,
      ck = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: kk => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", kk), () => {
          document.removeEventListener("visibilitychange", kk)
        })
      };

    function xk(kk) {
      return `it sent no start within ${Math.round(kk)} ms`
    }
    class Hk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ck;
        this.timeoutMs = kk, this.onTimeout = mk, this.now = Gk, this.visibility = Qk, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Qk.listen((() => {
          this.onVisibility()
        })), Qk.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const kk = this.step;
        return null === kk ? 0 : Math.min(this.now() - kk.at, kk.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const kk = this.timeoutMs - this.counted;
        if (kk <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const mk = Math.min(kk, 5e3);
        this.step = {
          at: this.now(),
          ms: mk
        }, this.arm(mk, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(kk, mk) {
        this.timer = setTimeout((() => {
          this.timer = null, mk()
        }), kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);