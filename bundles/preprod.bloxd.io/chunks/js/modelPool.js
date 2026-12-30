export const id = 61;
export const ids = [61];
export const modules = {
  55972: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => Jm,
      MODELS_MODULE_RETRY_DELAYS_MS: () => tm,
      pageModelPool: () => km
    });
    var am = Qm(4176),
      Xm = Qm(44513),
      Om = Qm(44475),
      nm = Qm(6571),
      gm = Qm(6625),
      Ym = Qm(3265),
      cm = Qm(7526),
      Km = Qm(7528),
      ym = Qm(978),
      em = Qm(3256),
      Fm = Qm(42361),
      bm = Qm(42369),
      Vm = Qm(41938),
      Dm = Qm(44624);
    class um {
      constructor(mm) {
        var xm;
        this.opts = mm, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (xm = mm.idleEndMs) && void 0 !== xm ? xm : null;
        for (let Qm = 0; Qm < Math.max(1, mm.count); Qm++) this.slots.push({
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
        return this.queue.length + this.slots.filter((mm => null !== mm.job)).length
      }
      build(mm, xm) {
        return null !== this.stopped ? Promise.resolve((0, bm.r)(mm, this.stopped)) : new Promise((Qm => {
          this.queue.push({
            word: mm,
            glb: xm,
            attempts: 0,
            resolve: Qm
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
        const mm = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const xm of this.slots) {
          if (null !== this.stopped) return;
          if (xm.gaveUp || xm.starting) continue;
          if (null === xm.worker) {
            mm || null !== xm.retry || this.start(xm);
            continue
          }
          if (mm) {
            null === xm.job && this.end(xm);
            continue
          }
          const Qm = null === xm.job ? this.queue.shift() : void 0;
          void 0 !== Qm && this.run(xm, xm.worker, Qm)
        }
      }
      followIdle() {
        const {
          idleEndMs: mm
        } = this;
        null !== mm && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), mm)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(mm) {
        if (mm.losses >= 6) return mm.gaveUp = !0, void(this.slots.every((mm => mm.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        mm.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((xm => {
          let [Qm, am] = xm;
          null === this.stopped && this.launch(mm, Qm, am)
        }), (mm => {
          this.fail(mm)
        }))
      }
      launch(mm, xm, Qm) {
        let am;
        try {
          am = xm()
        } catch (Xm) {
          return void this.lose(mm, `a model worker could not be created (${String(Xm)})`)
        }
        mm.worker = am, mm.timer = new Dm.h(3e4, (xm => {
          mm.timer = null, this.lose(mm, `a model worker did not start: ${(0,Dm.l)(xm)}`)
        }), void 0, this.opts.visibility), am.onmessage = xm => {
          let {
            data: Qm
          } = xm;
          this.answered(mm, Qm)
        }, am.onerror = xm => {
          this.lose(mm, mm.starting ? `a model worker failed to start: ${xm.message}` : `a model worker failed: ${xm.message}`)
        }, am.postMessage({
          type: "start",
          module: Qm
        })
      }
      end(mm) {
        const xm = mm.worker;
        null !== xm && (xm.onmessage = null, xm.onerror = null, xm.terminate()), mm.worker = null, mm.startedAt = void 0
      }
      clearTimer(mm) {
        var xm;
        null === (xm = mm.timer) || void 0 === xm || xm.cancel(), mm.timer = null, null !== mm.retry && (clearTimeout(mm.retry), mm.retry = null)
      }
      answered(mm, xm) {
        if ("lost" === xm.type) return void this.lose(mm, xm.reason);
        if (mm.starting) return "started" !== xm.type ? void this.lose(mm, `a model worker answered ${xm.type} before it started`) : (this.clearTimer(mm), mm.starting = !1, mm.startedAt = performance.now(), void this.pump());
        const Qm = mm.job;
        null !== Qm && "started" !== xm.type && xm.seq === mm.seq && ("trapped" !== xm.type ? (mm.job = null, mm.losses = 0, this.jobLosses = 0, Qm.resolve(new Uint8Array(xm.record)), this.pump()) : this.lose(mm, xm.trap))
      }
      run(mm, xm, Qm) {
        const am = this.nextSeq++;
        mm.seq = am, mm.job = Qm, Qm.attempts++;
        const Xm = Qm.glb.slice();
        xm.postMessage({
          type: "job",
          seq: am,
          word: Qm.word,
          glb: Xm.buffer
        }, [Xm.buffer])
      }
      lose(mm, xm) {
        this.clearTimer(mm), void 0 !== mm.startedAt && performance.now() - mm.startedAt >= 6e4 && (mm.losses = 0), this.end(mm), mm.starting = !1;
        const Qm = mm.job;
        mm.job = null, null === Qm && (mm.losses++, this.backOff(mm)), this.opts.onWorkerLost(xm), null !== Qm && (Qm.attempts < 2 ? this.queue.unshift(Qm) : Qm.resolve((0, bm.n)(Qm.word, xm)), 0 === (Qm.word & Fm.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(mm) {
        if (null === this.idleEndMs || mm.losses >= 6) return;
        const xm = Math.min(1e3 * 2 ** (mm.losses - 1), 8e3);
        mm.retry = setTimeout((() => {
          mm.retry = null, this.pump()
        }), xm)
      }
      fail(mm) {
        if (null !== this.stopped) return;
        this.stopped = null === mm ? "the model workers stopped" : `the model workers could not start: ${(0,Vm.d)(mm)}`;
        const xm = this.stopped;
        this.clearIdleTimer();
        const Qm = mm => {
          mm.resolve((0, bm.r)(mm.word, xm))
        };
        for (const Xm of this.slots) {
          var am;
          this.clearTimer(Xm), null === (am = Xm.worker) || void 0 === am || am.terminate(), Xm.worker = null, null !== Xm.job && Qm(Xm.job), Xm.job = null
        }
        this.queue.splice(0).forEach(Qm), null !== mm && this.opts.onUnavailable(mm)
      }
    }
    var Pm = Qm(44492);
    const tm = [...am.o, 5e3, 15e3, 3e4],
      Jm = 15e3;
    let Am = null;
    const Zm = new Set;

    function km(mm) {
      return Zm.add(mm), Am ??= function() {
        let mm = (0, Km.f)() || (0, cm.l)() || (0, gm.g)() || (0, Ym.i)() ? 1 : (xm = navigator.hardwareConcurrency, Fm = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, xm > 2 && !(0, em.z)(Fm) ? 2 : 1);
        var xm, Fm;
        (0, Pm.c)(), (0, Pm.g)();
        const bm = new um({
          module: (0, Xm.g)(Om.c, {
            delays: tm,
            onRetry: (mm, xm) => {
              Am === bm && om((Qm => {
                Qm.onModuleRetry(mm, xm)
              }))
            }
          }),
          loadWorker: async () => {
            const [mm] = await Promise.all([Qm.e(62).then((() => Qm(66820))), (0, ym.k)()]);
            return mm.createModelWorker
          },
          count: mm,
          idleEndMs: (0, nm.h)() ? Jm : null,
          onUnavailable: mm => {
            if (Am === bm) {
              Am = null;
              const xm = function(mm) {
                return mm instanceof am.c ? [Om.c.url().href] : void 0
              }(mm);
              om((Qm => {
                Qm.onUnavailable(mm, xm)
              }))
            }
          },
          onWorkerLost: mm => {
            Am === bm && om((xm => {
              xm.onWorkerLost(mm)
            }))
          }
        });
        return bm
      }(), {
        pool: Am,
        unlisten: () => {
          Zm.delete(mm)
        }
      }
    }

    function om(mm) {
      for (const Qm of [...Zm]) try {
        mm(Qm)
      } catch (xm) {
        console.error("[pageModelPool] a listener threw", xm)
      }
    }
  },
  44624: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      e: () => am,
      h: () => gm,
      l: () => nm
    });
    const am = 12e4,
      Xm = 3e4,
      Om = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: mm => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        })
      };

    function nm(mm) {
      return `it sent no start within ${Math.round(mm)} ms`
    }
    class gm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Om;
        this.timeoutMs = mm, this.onTimeout = xm, this.now = Qm, this.visibility = am, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = am.listen((() => {
          this.onVisibility()
        })), am.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const mm = this.step;
        return null === mm ? 0 : Math.min(this.now() - mm.at, mm.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const mm = this.timeoutMs - this.counted;
        if (mm <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const xm = Math.min(mm, 5e3);
        this.step = {
          at: this.now(),
          ms: xm
        }, this.arm(xm, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(mm, xm) {
        this.timer = setTimeout((() => {
          this.timer = null, xm()
        }), mm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);