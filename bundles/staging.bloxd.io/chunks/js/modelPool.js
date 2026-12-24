export const id = 60;
export const ids = [60];
export const modules = {
  55588: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => si,
      MODELS_MODULE_RETRY_DELAYS_MS: () => di,
      pageModelPool: () => Ti
    });
    var ei = Ui(3395),
      Ri = Ui(44058),
      Wi = Ui(44012),
      mi = Ui(6212),
      li = Ui(6282),
      Gi = Ui(3144),
      Ii = Ui(7152),
      vi = Ui(7160),
      Si = Ui(1004),
      Pi = Ui(3137),
      Di = Ui(41975),
      Zi = Ui(41982),
      Xi = Ui(41559),
      Qi = Ui(44168);
    class zi {
      constructor(ii) {
        var ui;
        this.opts = ii, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (ui = ii.idleEndMs) && void 0 !== ui ? ui : null;
        for (let Ui = 0; Ui < Math.max(1, ii.count); Ui++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ii => null !== ii.job)).length
      }
      build(ii, ui) {
        return null !== this.stopped ? Promise.resolve((0, Zi.o)(ii, this.stopped)) : new Promise((Ui => {
          this.queue.push({
            word: ii,
            glb: ui,
            attempts: 0,
            resolve: Ui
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
        const ii = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const ui of this.slots) {
          if (null !== this.stopped) return;
          if (ui.gaveUp || ui.starting) continue;
          if (null === ui.worker) {
            ii || null !== ui.retry || this.start(ui);
            continue
          }
          if (ii) {
            null === ui.job && this.end(ui);
            continue
          }
          const Ui = null === ui.job ? this.queue.shift() : void 0;
          void 0 !== Ui && this.run(ui, ui.worker, Ui)
        }
      }
      followIdle() {
        const {
          idleEndMs: ii
        } = this;
        null !== ii && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), ii)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(ii) {
        if (ii.losses >= 6) return ii.gaveUp = !0, void(this.slots.every((ii => ii.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ii.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ui => {
          let [Ui, ei] = ui;
          null === this.stopped && this.launch(ii, Ui, ei)
        }), (ii => {
          this.fail(ii)
        }))
      }
      launch(ii, ui, Ui) {
        let ei;
        try {
          ei = ui()
        } catch (Ri) {
          return void this.lose(ii, `a model worker could not be created (${String(Ri)})`)
        }
        ii.worker = ei, ii.timer = new Qi.f(3e4, (ui => {
          ii.timer = null, this.lose(ii, `a model worker did not start: ${(0,Qi.g)(ui)}`)
        }), void 0, this.opts.visibility), ei.onmessage = ui => {
          let {
            data: Ui
          } = ui;
          this.answered(ii, Ui)
        }, ei.onerror = ui => {
          this.lose(ii, ii.starting ? `a model worker failed to start: ${ui.message}` : `a model worker failed: ${ui.message}`)
        }, ei.postMessage({
          type: "start",
          module: Ui
        })
      }
      end(ii) {
        const ui = ii.worker;
        null !== ui && (ui.onmessage = null, ui.onerror = null, ui.terminate()), ii.worker = null, ii.startedAt = void 0
      }
      clearTimer(ii) {
        var ui;
        null === (ui = ii.timer) || void 0 === ui || ui.cancel(), ii.timer = null, null !== ii.retry && (clearTimeout(ii.retry), ii.retry = null)
      }
      answered(ii, ui) {
        if ("lost" === ui.type) return void this.lose(ii, ui.reason);
        if (ii.starting) return "started" !== ui.type ? void this.lose(ii, `a model worker answered ${ui.type} before it started`) : (this.clearTimer(ii), ii.starting = !1, ii.startedAt = performance.now(), void this.pump());
        const Ui = ii.job;
        null !== Ui && "started" !== ui.type && ui.seq === ii.seq && ("trapped" !== ui.type ? (ii.job = null, ii.losses = 0, this.jobLosses = 0, Ui.resolve(new Uint8Array(ui.record)), this.pump()) : this.lose(ii, ui.trap))
      }
      run(ii, ui, Ui) {
        const ei = this.nextSeq++;
        ii.seq = ei, ii.job = Ui, Ui.attempts++;
        const Ri = Ui.glb.slice();
        ui.postMessage({
          type: "job",
          seq: ei,
          word: Ui.word,
          glb: Ri.buffer
        }, [Ri.buffer])
      }
      lose(ii, ui) {
        this.clearTimer(ii), void 0 !== ii.startedAt && performance.now() - ii.startedAt >= 6e4 && (ii.losses = 0), this.end(ii), ii.starting = !1;
        const Ui = ii.job;
        ii.job = null, null === Ui && (ii.losses++, this.backOff(ii)), this.opts.onWorkerLost(ui), null !== Ui && (Ui.attempts < 2 ? this.queue.unshift(Ui) : Ui.resolve((0, Zi.n)(Ui.word, ui)), 0 === (Ui.word & Di.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(ii) {
        if (null === this.idleEndMs || ii.losses >= 6) return;
        const ui = Math.min(1e3 * 2 ** (ii.losses - 1), 8e3);
        ii.retry = setTimeout((() => {
          ii.retry = null, this.pump()
        }), ui)
      }
      fail(ii) {
        if (null !== this.stopped) return;
        this.stopped = null === ii ? "the model workers stopped" : `the model workers could not start: ${(0,Xi.h)(ii)}`;
        const ui = this.stopped;
        this.clearIdleTimer();
        const Ui = ii => {
          ii.resolve((0, Zi.o)(ii.word, ui))
        };
        for (const Ri of this.slots) {
          var ei;
          this.clearTimer(Ri), null === (ei = Ri.worker) || void 0 === ei || ei.terminate(), Ri.worker = null, null !== Ri.job && Ui(Ri.job), Ri.job = null
        }
        this.queue.splice(0).forEach(Ui), null !== ii && this.opts.onUnavailable(ii)
      }
    }
    var Yi = Ui(44031);
    const di = [...ei.p, 5e3, 15e3, 3e4],
      si = 15e3;
    let Oi = null;
    const ti = new Set;

    function Ti(ii) {
      return ti.add(ii), Oi ??= function() {
        let ii = "fix" === (0, vi.k)() || (0, vi.e)() || (0, Ii.n)() || (0, li.f)() || (0, Gi.i)() ? 1 : (ui = navigator.hardwareConcurrency, Di = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ui > 2 && !(0, Pi.s)(Di) ? 2 : 1);
        var ui, Di;
        (0, Yi.b)(), (0, Yi.c)();
        const Zi = new zi({
          module: (0, Ri.f)(Wi.b, {
            delays: di,
            onRetry: (ii, ui) => {
              Oi === Zi && qi((Ui => {
                Ui.onModuleRetry(ii, ui)
              }))
            }
          }),
          loadWorker: async () => {
            const [ii] = await Promise.all([Ui.e(61).then((() => Ui(66354))), (0, Si.i)()]);
            return ii.createModelWorker
          },
          count: ii,
          idleEndMs: (0, mi.j)() ? si : null,
          onUnavailable: ii => {
            if (Oi === Zi) {
              Oi = null;
              const ui = function(ii) {
                return ii instanceof ei.b ? [Wi.b.url().href] : void 0
              }(ii);
              qi((Ui => {
                Ui.onUnavailable(ii, ui)
              }))
            }
          },
          onWorkerLost: ii => {
            Oi === Zi && qi((ui => {
              ui.onWorkerLost(ii)
            }))
          }
        });
        return Zi
      }(), {
        pool: Oi,
        unlisten: () => {
          ti.delete(ii)
        }
      }
    }

    function qi(ii) {
      for (const Ui of [...ti]) try {
        ii(Ui)
      } catch (ui) {
        console.error("[pageModelPool] a listener threw", ui)
      }
    }
  },
  44168: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      c: () => ei,
      f: () => li,
      g: () => mi
    });
    const ei = 12e4,
      Ri = 3e4,
      Wi = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ii => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ii), () => {
          document.removeEventListener("visibilitychange", ii)
        })
      };

    function mi(ii) {
      return `it sent no start within ${Math.round(ii)} ms`
    }
    class li {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wi;
        this.timeoutMs = ii, this.onTimeout = ui, this.now = Ui, this.visibility = ei, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = ei.listen((() => {
          this.onVisibility()
        })), ei.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ii = this.step;
        return null === ii ? 0 : Math.min(this.now() - ii.at, ii.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ii = this.timeoutMs - this.counted;
        if (ii <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ui = Math.min(ii, 5e3);
        this.step = {
          at: this.now(),
          ms: ui
        }, this.arm(ui, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ii, ui) {
        this.timer = setTimeout((() => {
          this.timer = null, ui()
        }), ii)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);