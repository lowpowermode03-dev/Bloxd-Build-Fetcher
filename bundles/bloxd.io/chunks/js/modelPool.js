export const id = 59;
export const ids = [59];
export const modules = {
  55547: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => UI,
      MODELS_MODULE_RETRY_DELAYS_MS: () => mI,
      pageModelPool: () => FI
    });
    var AI = eI(3263),
      XI = eI(44036),
      aI = eI(3261),
      KI = eI(43999),
      SI = eI(5763),
      fI = eI(5822),
      GI = eI(5831),
      uI = eI(3058),
      yI = eI(6691),
      TI = eI(6699),
      HI = eI(977),
      vI = eI(3054),
      cI = eI(41865),
      JI = eI(41873);
    const BI = 16 * eI(41442).g;
    class hI {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(II) {
        this.stats = null, this.wasmMemoriesBefore = II, this.launches++
      }
      posted(II) {
        this.stats = II
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      report(II, LI) {
        const {
          stats: eI,
          wasmMemoriesBefore: AI,
          launches: XI,
          builds: aI,
          buildMs: KI
        } = this;
        return null === eI ? null : {
          slot: II,
          live: LI,
          wasmMemoriesBefore: AI,
          launches: XI,
          builds: aI,
          buildMs: KI,
          stats: eI
        }
      }
    }
    var pI = eI(41447),
      zI = eI(44153);
    class dI {
      constructor(II) {
        var LI;
        this.opts = II, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (LI = II.idleEndMs) && void 0 !== LI ? LI : null;
        for (let eI = 0; eI < Math.max(1, II.count); eI++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new hI
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((II => null !== II.job)).length
      }
      build(II, LI) {
        return null !== this.stopped ? Promise.resolve((0, JI.r)(II, this.stopped)) : new Promise((eI => {
          this.queue.push({
            word: II,
            glb: LI,
            attempts: 0,
            resolve: eI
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
        return this.slots.flatMap(((II, LI) => {
          var eI;
          return null !== (eI = II.memory.report(LI, null !== II.worker)) && void 0 !== eI ? eI : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const II = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const LI of this.slots) {
          if (null !== this.stopped) return;
          if (LI.gaveUp || LI.starting) continue;
          if (null === LI.worker) {
            II || null !== LI.retry || this.start(LI);
            continue
          }
          if (II) {
            null === LI.job && this.end(LI);
            continue
          }
          const eI = null === LI.job ? this.queue.shift() : void 0;
          void 0 !== eI && this.run(LI, LI.worker, eI)
        }
      }
      followIdle() {
        const {
          idleEndMs: II
        } = this;
        null !== II && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), II)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(II) {
        if (II.losses >= 6) return II.gaveUp = !0, void(this.slots.every((II => II.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        II.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((LI => {
          let [eI, AI] = LI;
          null === this.stopped && this.launch(II, eI, AI)
        }), (II => {
          this.fail(II)
        }))
      }
      launch(II, LI, eI) {
        var AI, XI, aI, KI;
        let SI;
        const fI = null !== (AI = null === (XI = (aI = this.opts).wasmMemoriesBefore) || void 0 === XI ? void 0 : XI.call(aI)) && void 0 !== AI ? AI : -1;
        try {
          SI = LI()
        } catch (GI) {
          return void this.lose(II, `a model worker could not be created (${String(GI)})`)
        }
        II.worker = SI, II.memory.launched(fI), II.timer = new zI.m(3e4, (LI => {
          II.timer = null, this.lose(II, `a model worker did not start: ${(0,zI.q)(LI)}`)
        }), void 0, this.opts.visibility), SI.onmessage = LI => {
          let {
            data: eI
          } = LI;
          this.answered(II, eI)
        }, SI.onerror = LI => {
          this.lose(II, II.starting ? `a model worker failed to start: ${LI.message}` : `a model worker failed: ${LI.message}`)
        }, SI.postMessage({
          type: "start",
          module: eI,
          reserveBytes: null !== (KI = this.opts.reserveBytes) && void 0 !== KI ? KI : 0
        })
      }
      end(II) {
        const LI = II.worker;
        null !== LI && (LI.onmessage = null, LI.onerror = null, LI.terminate()), II.worker = null, II.startedAt = void 0
      }
      clearTimer(II) {
        var LI;
        null === (LI = II.timer) || void 0 === LI || LI.cancel(), II.timer = null, null !== II.retry && (clearTimeout(II.retry), II.retry = null)
      }
      answered(II, LI) {
        if ("lost" === LI.type) return void this.lose(II, LI.reason);
        if ("memory" === LI.type) return void II.memory.posted(LI.stats);
        if (II.starting) return "started" !== LI.type ? void this.lose(II, `a model worker answered ${LI.type} before it started`) : (this.clearTimer(II), II.starting = !1, II.startedAt = performance.now(), void this.pump());
        const eI = II.job;
        null !== eI && "started" !== LI.type && LI.seq === II.seq && ("trapped" !== LI.type ? (II.job = null, II.memory.jobBuilt(), II.losses = 0, this.jobLosses = 0, eI.resolve(new Uint8Array(LI.record)), this.pump()) : this.lose(II, LI.trap))
      }
      run(II, LI, eI) {
        const AI = this.nextSeq++;
        II.seq = AI, II.job = eI, eI.attempts++;
        const XI = eI.glb.slice();
        II.memory.jobSent(), LI.postMessage({
          type: "job",
          seq: AI,
          word: eI.word,
          glb: XI.buffer
        }, [XI.buffer])
      }
      lose(II, LI) {
        this.clearTimer(II), void 0 !== II.startedAt && performance.now() - II.startedAt >= 6e4 && (II.losses = 0), this.end(II), II.starting = !1;
        const eI = II.job;
        II.job = null, null === eI && (II.losses++, this.backOff(II)), this.opts.onWorkerLost(LI), null !== eI && (eI.attempts < 2 ? this.queue.unshift(eI) : eI.resolve((0, JI.o)(eI.word, LI)), 0 === (eI.word & cI.b) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(II) {
        if (null === this.idleEndMs || II.losses >= 6) return;
        const LI = Math.min(1e3 * 2 ** (II.losses - 1), 8e3);
        II.retry = setTimeout((() => {
          II.retry = null, this.pump()
        }), LI)
      }
      fail(II) {
        if (null !== this.stopped) return;
        this.stopped = null === II ? "the model workers stopped" : `the model workers could not start: ${(0,pI.f)(II)}`;
        const LI = this.stopped;
        this.clearIdleTimer();
        const eI = II => {
          II.resolve((0, JI.r)(II.word, LI))
        };
        for (const XI of this.slots) {
          var AI;
          this.clearTimer(XI), null === (AI = XI.worker) || void 0 === AI || AI.terminate(), XI.worker = null, null !== XI.job && eI(XI.job), XI.job = null
        }
        this.queue.splice(0).forEach(eI), null !== II && this.opts.onUnavailable(II)
      }
    }
    var CI = eI(44017),
      wI = eI(55537);
    const mI = [...AI.o, 5e3, 15e3, 3e4],
      UI = 15e3;
    let sI = null;
    const WI = new Set;

    function FI(II) {
      return WI.add(II), sI ??= function() {
        let II = "fix" === (0, TI.o)() || (0, TI.f)() || (0, yI.m)() || (0, GI.i)() || (0, uI.k)() ? 1 : (LI = navigator.hardwareConcurrency, cI = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, LI > 2 && !(0, vI.t)(cI) ? 2 : 1);
        var LI, cI;
        (0, CI.b)(), (0, CI.c)();
        const JI = new dI({
          module: (0, XI.h)(KI.e, {
            delays: mI,
            onRetry: (II, LI) => {
              sI === JI && lI((eI => {
                eI.onModuleRetry(II, LI)
              }))
            }
          }),
          loadWorker: async () => {
            const [II] = await Promise.all([eI.e(60).then((() => eI(66445))), (0, HI.i)()]);
            return II.createModelWorker
          },
          count: II,
          idleEndMs: (0, SI.j)() ? UI : null,
          reserveBytes: (0, fI.k)() ? BI : 0,
          wasmMemoriesBefore: () => ((0, aI.B)() ? 1 : 0) + (0, wI.e)(),
          onUnavailable: II => {
            if (sI === JI) {
              sI = null;
              const LI = function(II) {
                return II instanceof AI.c ? [KI.e.url().href] : void 0
              }(II);
              lI((eI => {
                eI.onUnavailable(II, LI)
              }))
            }
          },
          onWorkerLost: II => {
            sI === JI && lI((LI => {
              LI.onWorkerLost(II)
            }))
          }
        });
        return JI
      }(), {
        pool: sI,
        unlisten: () => {
          WI.delete(II)
        }
      }
    }

    function lI(II) {
      for (const eI of [...WI]) try {
        II(eI)
      } catch (LI) {
        console.error("[pageModelPool] a listener threw", LI)
      }
    }
  },
  55537: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      e: () => XI
    });
    let AI = 0;

    function XI() {
      return AI
    }

    function aI(II) {
      AI++;
      let LI = !1;
      const eI = II.terminate.bind(II);
      return II.terminate = () => {
        LI || (LI = !0, AI--), eI()
      }, II
    }
  },
  44153: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => AI,
      m: () => SI,
      q: () => KI
    });
    const AI = 12e4,
      XI = 3e4,
      aI = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: II => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", II), () => {
          document.removeEventListener("visibilitychange", II)
        })
      };

    function KI(II) {
      return `it sent no start within ${Math.round(II)} ms`
    }
    class SI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aI;
        this.timeoutMs = II, this.onTimeout = LI, this.now = eI, this.visibility = AI, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = AI.listen((() => {
          this.onVisibility()
        })), AI.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const II = this.step;
        return null === II ? 0 : Math.min(this.now() - II.at, II.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const II = this.timeoutMs - this.counted;
        if (II <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const LI = Math.min(II, 5e3);
        this.step = {
          at: this.now(),
          ms: LI
        }, this.arm(LI, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(II, LI) {
        this.timer = setTimeout((() => {
          this.timer = null, LI()
        }), II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);