export const id = 60;
export const ids = [60];
export const modules = {
  55464: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Xt,
      MODELS_MODULE_RETRY_DELAYS_MS: () => Zt,
      pageModelPool: () => ht
    });
    var kt = Bt(3304),
      St = Bt(44115),
      Nt = Bt(44076),
      gt = Bt(6079),
      Lt = Bt(6122),
      Yt = Bt(3097),
      Dt = Bt(6969),
      dt = Bt(6977),
      xt = Bt(992),
      nt = Bt(3094),
      Ut = Bt(42033),
      Mt = Bt(42040),
      it = Bt(41614),
      Wt = Bt(44239);
    class ft {
      constructor(tt) {
        var rt;
        this.opts = tt, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (rt = tt.idleEndMs) && void 0 !== rt ? rt : null;
        for (let Bt = 0; Bt < Math.max(1, tt.count); Bt++) this.slots.push({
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
        return this.queue.length + this.slots.filter((tt => null !== tt.job)).length
      }
      build(tt, rt) {
        return null !== this.stopped ? Promise.resolve((0, Mt.u)(tt, this.stopped)) : new Promise((Bt => {
          this.queue.push({
            word: tt,
            glb: rt,
            attempts: 0,
            resolve: Bt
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
        const tt = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const rt of this.slots) {
          if (null !== this.stopped) return;
          if (rt.gaveUp || rt.starting) continue;
          if (null === rt.worker) {
            tt || null !== rt.retry || this.start(rt);
            continue
          }
          if (tt) {
            null === rt.job && this.end(rt);
            continue
          }
          const Bt = null === rt.job ? this.queue.shift() : void 0;
          void 0 !== Bt && this.run(rt, rt.worker, Bt)
        }
      }
      followIdle() {
        const {
          idleEndMs: tt
        } = this;
        null !== tt && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), tt)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(tt) {
        if (tt.losses >= 6) return tt.gaveUp = !0, void(this.slots.every((tt => tt.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        tt.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((rt => {
          let [Bt, kt] = rt;
          null === this.stopped && this.launch(tt, Bt, kt)
        }), (tt => {
          this.fail(tt)
        }))
      }
      launch(tt, rt, Bt) {
        let kt;
        try {
          kt = rt()
        } catch (St) {
          return void this.lose(tt, `a model worker could not be created (${String(St)})`)
        }
        tt.worker = kt, tt.timer = new Wt.f(3e4, (rt => {
          tt.timer = null, this.lose(tt, `a model worker did not start: ${(0,Wt.j)(rt)}`)
        }), void 0, this.opts.visibility), kt.onmessage = rt => {
          let {
            data: Bt
          } = rt;
          this.answered(tt, Bt)
        }, kt.onerror = rt => {
          this.lose(tt, tt.starting ? `a model worker failed to start: ${rt.message}` : `a model worker failed: ${rt.message}`)
        }, kt.postMessage({
          type: "start",
          module: Bt
        })
      }
      end(tt) {
        const rt = tt.worker;
        null !== rt && (rt.onmessage = null, rt.onerror = null, rt.terminate()), tt.worker = null, tt.startedAt = void 0
      }
      clearTimer(tt) {
        var rt;
        null === (rt = tt.timer) || void 0 === rt || rt.cancel(), tt.timer = null, null !== tt.retry && (clearTimeout(tt.retry), tt.retry = null)
      }
      answered(tt, rt) {
        if ("lost" === rt.type) return void this.lose(tt, rt.reason);
        if (tt.starting) return "started" !== rt.type ? void this.lose(tt, `a model worker answered ${rt.type} before it started`) : (this.clearTimer(tt), tt.starting = !1, tt.startedAt = performance.now(), void this.pump());
        const Bt = tt.job;
        null !== Bt && "started" !== rt.type && rt.seq === tt.seq && ("trapped" !== rt.type ? (tt.job = null, tt.losses = 0, this.jobLosses = 0, Bt.resolve(new Uint8Array(rt.record)), this.pump()) : this.lose(tt, rt.trap))
      }
      run(tt, rt, Bt) {
        const kt = this.nextSeq++;
        tt.seq = kt, tt.job = Bt, Bt.attempts++;
        const St = Bt.glb.slice();
        rt.postMessage({
          type: "job",
          seq: kt,
          word: Bt.word,
          glb: St.buffer
        }, [St.buffer])
      }
      lose(tt, rt) {
        this.clearTimer(tt), void 0 !== tt.startedAt && performance.now() - tt.startedAt >= 6e4 && (tt.losses = 0), this.end(tt), tt.starting = !1;
        const Bt = tt.job;
        tt.job = null, null === Bt && (tt.losses++, this.backOff(tt)), this.opts.onWorkerLost(rt), null !== Bt && (Bt.attempts < 2 ? this.queue.unshift(Bt) : Bt.resolve((0, Mt.q)(Bt.word, rt)), 0 === (Bt.word & Ut.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(tt) {
        if (null === this.idleEndMs || tt.losses >= 6) return;
        const rt = Math.min(1e3 * 2 ** (tt.losses - 1), 8e3);
        tt.retry = setTimeout((() => {
          tt.retry = null, this.pump()
        }), rt)
      }
      fail(tt) {
        if (null !== this.stopped) return;
        this.stopped = null === tt ? "the model workers stopped" : `the model workers could not start: ${(0,it.h)(tt)}`;
        const rt = this.stopped;
        this.clearIdleTimer();
        const Bt = tt => {
          tt.resolve((0, Mt.u)(tt.word, rt))
        };
        for (const St of this.slots) {
          var kt;
          this.clearTimer(St), null === (kt = St.worker) || void 0 === kt || kt.terminate(), St.worker = null, null !== St.job && Bt(St.job), St.job = null
        }
        this.queue.splice(0).forEach(Bt), null !== tt && this.opts.onUnavailable(tt)
      }
    }
    var Kt = Bt(44089);
    const Zt = [...kt.s, 5e3, 15e3, 3e4],
      Xt = 15e3;
    let Qt = null;
    const wt = new Set;

    function ht(tt) {
      return wt.add(tt), Qt ??= function() {
        let tt = "fix" === (0, dt.p)() || (0, dt.d)() || (0, Dt.n)() || (0, Lt.k)() || (0, Yt.e)() ? 1 : (rt = navigator.hardwareConcurrency, Ut = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, rt > 2 && !(0, nt.s)(Ut) ? 2 : 1);
        var rt, Ut;
        (0, Kt.b)(), (0, Kt.c)();
        const Mt = new ft({
          module: (0, St.j)(Nt.c, {
            delays: Zt,
            onRetry: (tt, rt) => {
              Qt === Mt && Ot((Bt => {
                Bt.onModuleRetry(tt, rt)
              }))
            }
          }),
          loadWorker: async () => {
            const [tt] = await Promise.all([Bt.e(61).then((() => Bt(66214))), (0, xt.k)()]);
            return tt.createModelWorker
          },
          count: tt,
          idleEndMs: (0, gt.g)() ? Xt : null,
          onUnavailable: tt => {
            if (Qt === Mt) {
              Qt = null;
              const rt = function(tt) {
                return tt instanceof kt.c ? [Nt.c.url().href] : void 0
              }(tt);
              Ot((Bt => {
                Bt.onUnavailable(tt, rt)
              }))
            }
          },
          onWorkerLost: tt => {
            Qt === Mt && Ot((rt => {
              rt.onWorkerLost(tt)
            }))
          }
        });
        return Mt
      }(), {
        pool: Qt,
        unlisten: () => {
          wt.delete(tt)
        }
      }
    }

    function Ot(tt) {
      for (const Bt of [...wt]) try {
        tt(Bt)
      } catch (rt) {
        console.error("[pageModelPool] a listener threw", rt)
      }
    }
  },
  44239: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => kt,
      f: () => Lt,
      j: () => gt
    });
    const kt = 12e4,
      St = 3e4,
      Nt = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: tt => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", tt), () => {
          document.removeEventListener("visibilitychange", tt)
        })
      };

    function gt(tt) {
      return `it sent no start within ${Math.round(tt)} ms`
    }
    class Lt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nt;
        this.timeoutMs = tt, this.onTimeout = rt, this.now = Bt, this.visibility = kt, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = kt.listen((() => {
          this.onVisibility()
        })), kt.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const tt = this.step;
        return null === tt ? 0 : Math.min(this.now() - tt.at, tt.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const tt = this.timeoutMs - this.counted;
        if (tt <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const rt = Math.min(tt, 5e3);
        this.step = {
          at: this.now(),
          ms: rt
        }, this.arm(rt, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(tt, rt) {
        this.timer = setTimeout((() => {
          this.timer = null, rt()
        }), tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);