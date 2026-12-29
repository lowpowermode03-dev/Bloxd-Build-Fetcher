export const id = 61;
export const ids = [61];
export const modules = {
  56115: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => wh,
      MODELS_MODULE_RETRY_DELAYS_MS: () => mh,
      pageModelPool: () => ih
    });
    var xh = Bh(4039),
      Vh = Bh(44525),
      kh = Bh(44481),
      Oh = Bh(6360),
      vh = Bh(6428),
      Zh = Bh(3171),
      Rh = Bh(7345),
      nh = Bh(7359),
      oh = Bh(974),
      Wh = Bh(3166),
      Th = Bh(42446),
      Hh = Bh(42448),
      th = Bh(42001),
      fh = Bh(44670);
    class Xh {
      constructor(hh) {
        var bh;
        this.opts = hh, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (bh = hh.idleEndMs) && void 0 !== bh ? bh : null;
        for (let Bh = 0; Bh < Math.max(1, hh.count); Bh++) this.slots.push({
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
        return this.queue.length + this.slots.filter((hh => null !== hh.job)).length
      }
      build(hh, bh) {
        return null !== this.stopped ? Promise.resolve((0, Hh.t)(hh, this.stopped)) : new Promise((Bh => {
          this.queue.push({
            word: hh,
            glb: bh,
            attempts: 0,
            resolve: Bh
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
        const hh = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const bh of this.slots) {
          if (null !== this.stopped) return;
          if (bh.gaveUp || bh.starting) continue;
          if (null === bh.worker) {
            hh || null !== bh.retry || this.start(bh);
            continue
          }
          if (hh) {
            null === bh.job && this.end(bh);
            continue
          }
          const Bh = null === bh.job ? this.queue.shift() : void 0;
          void 0 !== Bh && this.run(bh, bh.worker, Bh)
        }
      }
      followIdle() {
        const {
          idleEndMs: hh
        } = this;
        null !== hh && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), hh)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(hh) {
        if (hh.losses >= 6) return hh.gaveUp = !0, void(this.slots.every((hh => hh.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        hh.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((bh => {
          let [Bh, xh] = bh;
          null === this.stopped && this.launch(hh, Bh, xh)
        }), (hh => {
          this.fail(hh)
        }))
      }
      launch(hh, bh, Bh) {
        let xh;
        try {
          xh = bh()
        } catch (Vh) {
          return void this.lose(hh, `a model worker could not be created (${String(Vh)})`)
        }
        hh.worker = xh, hh.timer = new fh.h(3e4, (bh => {
          hh.timer = null, this.lose(hh, `a model worker did not start: ${(0,fh.k)(bh)}`)
        }), void 0, this.opts.visibility), xh.onmessage = bh => {
          let {
            data: Bh
          } = bh;
          this.answered(hh, Bh)
        }, xh.onerror = bh => {
          this.lose(hh, hh.starting ? `a model worker failed to start: ${bh.message}` : `a model worker failed: ${bh.message}`)
        }, xh.postMessage({
          type: "start",
          module: Bh
        })
      }
      end(hh) {
        const bh = hh.worker;
        null !== bh && (bh.onmessage = null, bh.onerror = null, bh.terminate()), hh.worker = null, hh.startedAt = void 0
      }
      clearTimer(hh) {
        var bh;
        null === (bh = hh.timer) || void 0 === bh || bh.cancel(), hh.timer = null, null !== hh.retry && (clearTimeout(hh.retry), hh.retry = null)
      }
      answered(hh, bh) {
        if ("lost" === bh.type) return void this.lose(hh, bh.reason);
        if (hh.starting) return "started" !== bh.type ? void this.lose(hh, `a model worker answered ${bh.type} before it started`) : (this.clearTimer(hh), hh.starting = !1, hh.startedAt = performance.now(), void this.pump());
        const Bh = hh.job;
        null !== Bh && "started" !== bh.type && bh.seq === hh.seq && ("trapped" !== bh.type ? (hh.job = null, hh.losses = 0, this.jobLosses = 0, Bh.resolve(new Uint8Array(bh.record)), this.pump()) : this.lose(hh, bh.trap))
      }
      run(hh, bh, Bh) {
        const xh = this.nextSeq++;
        hh.seq = xh, hh.job = Bh, Bh.attempts++;
        const Vh = Bh.glb.slice();
        bh.postMessage({
          type: "job",
          seq: xh,
          word: Bh.word,
          glb: Vh.buffer
        }, [Vh.buffer])
      }
      lose(hh, bh) {
        this.clearTimer(hh), void 0 !== hh.startedAt && performance.now() - hh.startedAt >= 6e4 && (hh.losses = 0), this.end(hh), hh.starting = !1;
        const Bh = hh.job;
        hh.job = null, null === Bh && (hh.losses++, this.backOff(hh)), this.opts.onWorkerLost(bh), null !== Bh && (Bh.attempts < 2 ? this.queue.unshift(Bh) : Bh.resolve((0, Hh.p)(Bh.word, bh)), 0 === (Bh.word & Th.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(hh) {
        if (null === this.idleEndMs || hh.losses >= 6) return;
        const bh = Math.min(1e3 * 2 ** (hh.losses - 1), 8e3);
        hh.retry = setTimeout((() => {
          hh.retry = null, this.pump()
        }), bh)
      }
      fail(hh) {
        if (null !== this.stopped) return;
        this.stopped = null === hh ? "the model workers stopped" : `the model workers could not start: ${(0,th.e)(hh)}`;
        const bh = this.stopped;
        this.clearIdleTimer();
        const Bh = hh => {
          hh.resolve((0, Hh.t)(hh.word, bh))
        };
        for (const Vh of this.slots) {
          var xh;
          this.clearTimer(Vh), null === (xh = Vh.worker) || void 0 === xh || xh.terminate(), Vh.worker = null, null !== Vh.job && Bh(Vh.job), Vh.job = null
        }
        this.queue.splice(0).forEach(Bh), null !== hh && this.opts.onUnavailable(hh)
      }
    }
    var Kh = Bh(44495);
    const mh = [...xh.o, 5e3, 15e3, 3e4],
      wh = 15e3;
    let lh = null;
    const Ch = new Set;

    function ih(hh) {
      return Ch.add(hh), lh ??= function() {
        let hh = "fix" === (0, nh.j)() || (0, nh.d)() || (0, Rh.l)() || (0, vh.j)() || (0, Zh.j)() ? 1 : (bh = navigator.hardwareConcurrency, Th = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, bh > 2 && !(0, Wh.x)(Th) ? 2 : 1);
        var bh, Th;
        (0, Kh.c)(), (0, Kh.d)();
        const Hh = new Xh({
          module: (0, Vh.i)(kh.c, {
            delays: mh,
            onRetry: (hh, bh) => {
              lh === Hh && Yh((Bh => {
                Bh.onModuleRetry(hh, bh)
              }))
            }
          }),
          loadWorker: async () => {
            const [hh] = await Promise.all([Bh.e(62).then((() => Bh(67072))), (0, oh.m)()]);
            return hh.createModelWorker
          },
          count: hh,
          idleEndMs: (0, Oh.e)() ? wh : null,
          onUnavailable: hh => {
            if (lh === Hh) {
              lh = null;
              const bh = function(hh) {
                return hh instanceof xh.c ? [kh.c.url().href] : void 0
              }(hh);
              Yh((Bh => {
                Bh.onUnavailable(hh, bh)
              }))
            }
          },
          onWorkerLost: hh => {
            lh === Hh && Yh((bh => {
              bh.onWorkerLost(hh)
            }))
          }
        });
        return Hh
      }(), {
        pool: lh,
        unlisten: () => {
          Ch.delete(hh)
        }
      }
    }

    function Yh(hh) {
      for (const Bh of [...Ch]) try {
        hh(Bh)
      } catch (bh) {
        console.error("[pageModelPool] a listener threw", bh)
      }
    }
  },
  44670: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => xh,
      h: () => vh,
      k: () => Oh
    });
    const xh = 12e4,
      Vh = 3e4,
      kh = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: hh => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", hh), () => {
          document.removeEventListener("visibilitychange", hh)
        })
      };

    function Oh(hh) {
      return `it sent no start within ${Math.round(hh)} ms`
    }
    class vh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kh;
        this.timeoutMs = hh, this.onTimeout = bh, this.now = Bh, this.visibility = xh, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = xh.listen((() => {
          this.onVisibility()
        })), xh.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const hh = this.step;
        return null === hh ? 0 : Math.min(this.now() - hh.at, hh.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const hh = this.timeoutMs - this.counted;
        if (hh <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const bh = Math.min(hh, 5e3);
        this.step = {
          at: this.now(),
          ms: bh
        }, this.arm(bh, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(hh, bh) {
        this.timer = setTimeout((() => {
          this.timer = null, bh()
        }), hh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);