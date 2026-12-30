export const id = 61;
export const ids = [61];
export const modules = {
  55987: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Iw,
      MODELS_MODULE_RETRY_DELAYS_MS: () => Vw,
      pageModelPool: () => yw
    });
    var sw = xw(4181),
      Kw = xw(44588),
      ow = xw(44542),
      vw = xw(6464),
      Ow = xw(6524),
      Ww = xw(3325),
      Sw = xw(7475),
      Cw = xw(7486),
      Hw = xw(1049),
      bw = xw(3322),
      mw = xw(42528),
      Dw = xw(42537),
      Yw = xw(42097),
      tw = xw(44708);
    class Mw {
      constructor(ww) {
        var dw;
        this.opts = ww, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (dw = ww.idleEndMs) && void 0 !== dw ? dw : null;
        for (let xw = 0; xw < Math.max(1, ww.count); xw++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ww => null !== ww.job)).length
      }
      build(ww, dw) {
        return null !== this.stopped ? Promise.resolve((0, Dw.p)(ww, this.stopped)) : new Promise((xw => {
          this.queue.push({
            word: ww,
            glb: dw,
            attempts: 0,
            resolve: xw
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
        const ww = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const dw of this.slots) {
          if (null !== this.stopped) return;
          if (dw.gaveUp || dw.starting) continue;
          if (null === dw.worker) {
            ww || null !== dw.retry || this.start(dw);
            continue
          }
          if (ww) {
            null === dw.job && this.end(dw);
            continue
          }
          const xw = null === dw.job ? this.queue.shift() : void 0;
          void 0 !== xw && this.run(dw, dw.worker, xw)
        }
      }
      followIdle() {
        const {
          idleEndMs: ww
        } = this;
        null !== ww && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), ww)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(ww) {
        if (ww.losses >= 6) return ww.gaveUp = !0, void(this.slots.every((ww => ww.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ww.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((dw => {
          let [xw, sw] = dw;
          null === this.stopped && this.launch(ww, xw, sw)
        }), (ww => {
          this.fail(ww)
        }))
      }
      launch(ww, dw, xw) {
        let sw;
        try {
          sw = dw()
        } catch (Kw) {
          return void this.lose(ww, `a model worker could not be created (${String(Kw)})`)
        }
        ww.worker = sw, ww.timer = new tw.e(3e4, (dw => {
          ww.timer = null, this.lose(ww, `a model worker did not start: ${(0,tw.g)(dw)}`)
        }), void 0, this.opts.visibility), sw.onmessage = dw => {
          let {
            data: xw
          } = dw;
          this.answered(ww, xw)
        }, sw.onerror = dw => {
          this.lose(ww, ww.starting ? `a model worker failed to start: ${dw.message}` : `a model worker failed: ${dw.message}`)
        }, sw.postMessage({
          type: "start",
          module: xw
        })
      }
      end(ww) {
        const dw = ww.worker;
        null !== dw && (dw.onmessage = null, dw.onerror = null, dw.terminate()), ww.worker = null, ww.startedAt = void 0
      }
      clearTimer(ww) {
        var dw;
        null === (dw = ww.timer) || void 0 === dw || dw.cancel(), ww.timer = null, null !== ww.retry && (clearTimeout(ww.retry), ww.retry = null)
      }
      answered(ww, dw) {
        if ("lost" === dw.type) return void this.lose(ww, dw.reason);
        if (ww.starting) return "started" !== dw.type ? void this.lose(ww, `a model worker answered ${dw.type} before it started`) : (this.clearTimer(ww), ww.starting = !1, ww.startedAt = performance.now(), void this.pump());
        const xw = ww.job;
        null !== xw && "started" !== dw.type && dw.seq === ww.seq && ("trapped" !== dw.type ? (ww.job = null, ww.losses = 0, this.jobLosses = 0, xw.resolve(new Uint8Array(dw.record)), this.pump()) : this.lose(ww, dw.trap))
      }
      run(ww, dw, xw) {
        const sw = this.nextSeq++;
        ww.seq = sw, ww.job = xw, xw.attempts++;
        const Kw = xw.glb.slice();
        dw.postMessage({
          type: "job",
          seq: sw,
          word: xw.word,
          glb: Kw.buffer
        }, [Kw.buffer])
      }
      lose(ww, dw) {
        this.clearTimer(ww), void 0 !== ww.startedAt && performance.now() - ww.startedAt >= 6e4 && (ww.losses = 0), this.end(ww), ww.starting = !1;
        const xw = ww.job;
        ww.job = null, null === xw && (ww.losses++, this.backOff(ww)), this.opts.onWorkerLost(dw), null !== xw && (xw.attempts < 2 ? this.queue.unshift(xw) : xw.resolve((0, Dw.l)(xw.word, dw)), 0 === (xw.word & mw.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(ww) {
        if (null === this.idleEndMs || ww.losses >= 6) return;
        const dw = Math.min(1e3 * 2 ** (ww.losses - 1), 8e3);
        ww.retry = setTimeout((() => {
          ww.retry = null, this.pump()
        }), dw)
      }
      fail(ww) {
        if (null !== this.stopped) return;
        this.stopped = null === ww ? "the model workers stopped" : `the model workers could not start: ${(0,Yw.l)(ww)}`;
        const dw = this.stopped;
        this.clearIdleTimer();
        const xw = ww => {
          ww.resolve((0, Dw.p)(ww.word, dw))
        };
        for (const Kw of this.slots) {
          var sw;
          this.clearTimer(Kw), null === (sw = Kw.worker) || void 0 === sw || sw.terminate(), Kw.worker = null, null !== Kw.job && xw(Kw.job), Kw.job = null
        }
        this.queue.splice(0).forEach(xw), null !== ww && this.opts.onUnavailable(ww)
      }
    }
    var nw = xw(44558);
    const Vw = [...sw.q, 5e3, 15e3, 3e4],
      Iw = 15e3;
    let Nw = null;
    const Pw = new Set;

    function yw(ww) {
      return Pw.add(ww), Nw ??= function() {
        let ww = "fix" === (0, Cw.n)() || (0, Cw.f)() || (0, Sw.i)() || (0, Ow.e)() || (0, Ww.h)() ? 1 : (dw = navigator.hardwareConcurrency, mw = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, dw > 2 && !(0, bw.u)(mw) ? 2 : 1);
        var dw, mw;
        (0, nw.e)(), (0, nw.h)();
        const Dw = new Mw({
          module: (0, Kw.d)(ow.c, {
            delays: Vw,
            onRetry: (ww, dw) => {
              Nw === Dw && Ew((xw => {
                xw.onModuleRetry(ww, dw)
              }))
            }
          }),
          loadWorker: async () => {
            const [ww] = await Promise.all([xw.e(62).then((() => xw(66676))), (0, Hw.j)()]);
            return ww.createModelWorker
          },
          count: ww,
          idleEndMs: (0, vw.h)() ? Iw : null,
          onUnavailable: ww => {
            if (Nw === Dw) {
              Nw = null;
              const dw = function(ww) {
                return ww instanceof sw.d ? [ow.c.url().href] : void 0
              }(ww);
              Ew((xw => {
                xw.onUnavailable(ww, dw)
              }))
            }
          },
          onWorkerLost: ww => {
            Nw === Dw && Ew((dw => {
              dw.onWorkerLost(ww)
            }))
          }
        });
        return Dw
      }(), {
        pool: Nw,
        unlisten: () => {
          Pw.delete(ww)
        }
      }
    }

    function Ew(ww) {
      for (const xw of [...Pw]) try {
        ww(xw)
      } catch (dw) {
        console.error("[pageModelPool] a listener threw", dw)
      }
    }
  },
  44708: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => sw,
      e: () => Ow,
      g: () => vw
    });
    const sw = 12e4,
      Kw = 3e4,
      ow = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ww => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ww), () => {
          document.removeEventListener("visibilitychange", ww)
        })
      };

    function vw(ww) {
      return `it sent no start within ${Math.round(ww)} ms`
    }
    class Ow {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ow;
        this.timeoutMs = ww, this.onTimeout = dw, this.now = xw, this.visibility = sw, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = sw.listen((() => {
          this.onVisibility()
        })), sw.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ww = this.step;
        return null === ww ? 0 : Math.min(this.now() - ww.at, ww.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ww = this.timeoutMs - this.counted;
        if (ww <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const dw = Math.min(ww, 5e3);
        this.step = {
          at: this.now(),
          ms: dw
        }, this.arm(dw, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ww, dw) {
        this.timer = setTimeout((() => {
          this.timer = null, dw()
        }), ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);