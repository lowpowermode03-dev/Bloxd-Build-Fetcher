export const id = 61;
export const ids = [61];
export const modules = {
  56220: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => pm,
      MODELS_MODULE_RETRY_DELAYS_MS: () => sm,
      pageModelPool: () => Qm
    });
    var dm = Um(4164),
      xm = Um(44873),
      Am = Um(44822),
      Dm = Um(6484),
      Bm = Um(6550),
      Pm = Um(3289),
      Lm = Um(7479),
      Fm = Um(7494),
      hm = Um(966),
      bm = Um(3280),
      am = Um(42783),
      km = Um(42787),
      Rm = Um(42338),
      lm = Um(45002);
    class Im {
      constructor(mm) {
        var Hm;
        this.opts = mm, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (Hm = mm.idleEndMs) && void 0 !== Hm ? Hm : null;
        for (let Um = 0; Um < Math.max(1, mm.count); Um++) this.slots.push({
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
      build(mm, Hm) {
        return null !== this.stopped ? Promise.resolve((0, km.t)(mm, this.stopped)) : new Promise((Um => {
          this.queue.push({
            word: mm,
            glb: Hm,
            attempts: 0,
            resolve: Um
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
        for (const Hm of this.slots) {
          if (null !== this.stopped) return;
          if (Hm.gaveUp || Hm.starting) continue;
          if (null === Hm.worker) {
            mm || null !== Hm.retry || this.start(Hm);
            continue
          }
          if (mm) {
            null === Hm.job && this.end(Hm);
            continue
          }
          const Um = null === Hm.job ? this.queue.shift() : void 0;
          void 0 !== Um && this.run(Hm, Hm.worker, Um)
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
        mm.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((Hm => {
          let [Um, dm] = Hm;
          null === this.stopped && this.launch(mm, Um, dm)
        }), (mm => {
          this.fail(mm)
        }))
      }
      launch(mm, Hm, Um) {
        let dm;
        try {
          dm = Hm()
        } catch (xm) {
          return void this.lose(mm, `a model worker could not be created (${String(xm)})`)
        }
        mm.worker = dm, mm.timer = new lm.h(3e4, (Hm => {
          mm.timer = null, this.lose(mm, `a model worker did not start: ${(0,lm.i)(Hm)}`)
        }), void 0, this.opts.visibility), dm.onmessage = Hm => {
          let {
            data: Um
          } = Hm;
          this.answered(mm, Um)
        }, dm.onerror = Hm => {
          this.lose(mm, mm.starting ? `a model worker failed to start: ${Hm.message}` : `a model worker failed: ${Hm.message}`)
        }, dm.postMessage({
          type: "start",
          module: Um
        })
      }
      end(mm) {
        const Hm = mm.worker;
        null !== Hm && (Hm.onmessage = null, Hm.onerror = null, Hm.terminate()), mm.worker = null, mm.startedAt = void 0
      }
      clearTimer(mm) {
        var Hm;
        null === (Hm = mm.timer) || void 0 === Hm || Hm.cancel(), mm.timer = null, null !== mm.retry && (clearTimeout(mm.retry), mm.retry = null)
      }
      answered(mm, Hm) {
        if ("lost" === Hm.type) return void this.lose(mm, Hm.reason);
        if (mm.starting) return "started" !== Hm.type ? void this.lose(mm, `a model worker answered ${Hm.type} before it started`) : (this.clearTimer(mm), mm.starting = !1, mm.startedAt = performance.now(), void this.pump());
        const Um = mm.job;
        null !== Um && "started" !== Hm.type && Hm.seq === mm.seq && ("trapped" !== Hm.type ? (mm.job = null, mm.losses = 0, this.jobLosses = 0, Um.resolve(new Uint8Array(Hm.record)), this.pump()) : this.lose(mm, Hm.trap))
      }
      run(mm, Hm, Um) {
        const dm = this.nextSeq++;
        mm.seq = dm, mm.job = Um, Um.attempts++;
        const xm = Um.glb.slice();
        Hm.postMessage({
          type: "job",
          seq: dm,
          word: Um.word,
          glb: xm.buffer
        }, [xm.buffer])
      }
      lose(mm, Hm) {
        this.clearTimer(mm), void 0 !== mm.startedAt && performance.now() - mm.startedAt >= 6e4 && (mm.losses = 0), this.end(mm), mm.starting = !1;
        const Um = mm.job;
        mm.job = null, null === Um && (mm.losses++, this.backOff(mm)), this.opts.onWorkerLost(Hm), null !== Um && (Um.attempts < 2 ? this.queue.unshift(Um) : Um.resolve((0, km.r)(Um.word, Hm)), 0 === (Um.word & am.e) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(mm) {
        if (null === this.idleEndMs || mm.losses >= 6) return;
        const Hm = Math.min(1e3 * 2 ** (mm.losses - 1), 8e3);
        mm.retry = setTimeout((() => {
          mm.retry = null, this.pump()
        }), Hm)
      }
      fail(mm) {
        if (null !== this.stopped) return;
        this.stopped = null === mm ? "the model workers stopped" : `the model workers could not start: ${(0,Rm.g)(mm)}`;
        const Hm = this.stopped;
        this.clearIdleTimer();
        const Um = mm => {
          mm.resolve((0, km.t)(mm.word, Hm))
        };
        for (const xm of this.slots) {
          var dm;
          this.clearTimer(xm), null === (dm = xm.worker) || void 0 === dm || dm.terminate(), xm.worker = null, null !== xm.job && Um(xm.job), xm.job = null
        }
        this.queue.splice(0).forEach(Um), null !== mm && this.opts.onUnavailable(mm)
      }
    }
    var Nm = Um(44843);
    const sm = [...dm.u, 5e3, 15e3, 3e4],
      pm = 15e3;
    let Mm = null;
    const Km = new Set;

    function Qm(mm) {
      return Km.add(mm), Mm ??= function() {
        let mm = "fix" === (0, Fm.m)() || (0, Fm.f)() || (0, Lm.j)() || (0, Bm.j)() || (0, Pm.e)() ? 1 : (Hm = navigator.hardwareConcurrency, am = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, Hm > 2 && !(0, bm.u)(am) ? 2 : 1);
        var Hm, am;
        (0, Nm.e)(), (0, Nm.h)();
        const km = new Im({
          module: (0, xm.i)(Am.d, {
            delays: sm,
            onRetry: (mm, Hm) => {
              Mm === km && qm((Um => {
                Um.onModuleRetry(mm, Hm)
              }))
            }
          }),
          loadWorker: async () => {
            const [mm] = await Promise.all([Um.e(62).then((() => Um(67057))), (0, hm.j)()]);
            return mm.createModelWorker
          },
          count: mm,
          idleEndMs: (0, Dm.k)() ? pm : null,
          onUnavailable: mm => {
            if (Mm === km) {
              Mm = null;
              const Hm = function(mm) {
                return mm instanceof dm.e ? [Am.d.url().href] : void 0
              }(mm);
              qm((Um => {
                Um.onUnavailable(mm, Hm)
              }))
            }
          },
          onWorkerLost: mm => {
            Mm === km && qm((Hm => {
              Hm.onWorkerLost(mm)
            }))
          }
        });
        return km
      }(), {
        pool: Mm,
        unlisten: () => {
          Km.delete(mm)
        }
      }
    }

    function qm(mm) {
      for (const Um of [...Km]) try {
        mm(Um)
      } catch (Hm) {
        console.error("[pageModelPool] a listener threw", Hm)
      }
    }
  },
  45002: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      e: () => dm,
      h: () => Bm,
      i: () => Dm
    });
    const dm = 12e4,
      xm = 3e4,
      Am = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: mm => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", mm), () => {
          document.removeEventListener("visibilitychange", mm)
        })
      };

    function Dm(mm) {
      return `it sent no start within ${Math.round(mm)} ms`
    }
    class Bm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Am;
        this.timeoutMs = mm, this.onTimeout = Hm, this.now = Um, this.visibility = dm, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = dm.listen((() => {
          this.onVisibility()
        })), dm.hidden() || this.next()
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
        const Hm = Math.min(mm, 5e3);
        this.step = {
          at: this.now(),
          ms: Hm
        }, this.arm(Hm, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(mm, Hm) {
        this.timer = setTimeout((() => {
          this.timer = null, Hm()
        }), mm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);