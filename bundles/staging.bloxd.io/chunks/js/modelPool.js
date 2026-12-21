export const id = 59;
export const ids = [59];
export const modules = {
  54857: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => jE,
      MODELS_MODULE_RETRY_DELAYS_MS: () => hE,
      pageModelPool: () => SE
    });
    var uE = XE(3375),
      OE = XE(43671),
      pE = XE(3369),
      lE = XE(43613),
      UE = XE(5828),
      DE = XE(5990),
      qE = XE(5996),
      CE = XE(3109),
      IE = XE(6873),
      cE = XE(6887),
      LE = XE(1040),
      ME = XE(3107),
      eE = XE(41474),
      AE = XE(41478);
    const PE = 16 * XE(41090).f;
    class oE {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(EE) {
        this.stats = null, this.wasmMemoriesBefore = EE, this.launches++
      }
      posted(EE) {
        this.stats = EE
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      AI(EE, mE) {
        const {
          stats: XE,
          wasmMemoriesBefore: uE,
          launches: OE,
          builds: pE,
          buildMs: lE
        } = this;
        return null === XE ? null : {
          slot: EE,
          live: mE,
          wasmMemoriesBefore: uE,
          launches: OE,
          builds: pE,
          buildMs: lE,
          stats: XE
        }
      }
    }
    var JE = XE(41095),
      TE = XE(43774);
    class yE {
      constructor(EE) {
        var mE;
        this.opts = EE, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (mE = EE.idleEndMs) && void 0 !== mE ? mE : null;
        for (let XE = 0; XE < Math.max(1, EE.count); XE++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new oE
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((EE => null !== EE.job)).length
      }
      build(EE, mE) {
        return null !== this.stopped ? Promise.resolve((0, AE.u)(EE, this.stopped)) : new Promise((XE => {
          this.queue.push({
            word: EE,
            glb: mE,
            attempts: 0,
            resolve: XE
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
        return this.slots.flatMap(((EE, mE) => {
          var XE;
          return null !== (XE = EE.memory.AI(mE, null !== EE.worker)) && void 0 !== XE ? XE : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const EE = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const mE of this.slots) {
          if (null !== this.stopped) return;
          if (mE.gaveUp || mE.starting) continue;
          if (null === mE.worker) {
            EE || null !== mE.retry || this.start(mE);
            continue
          }
          if (EE) {
            null === mE.job && this.end(mE);
            continue
          }
          const XE = null === mE.job ? this.queue.shift() : void 0;
          void 0 !== XE && this.run(mE, mE.worker, XE)
        }
      }
      followIdle() {
        const {
          idleEndMs: EE
        } = this;
        null !== EE && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), EE)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(EE) {
        if (EE.losses >= 6) return EE.gaveUp = !0, void(this.slots.every((EE => EE.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        EE.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((mE => {
          let [XE, uE] = mE;
          null === this.stopped && this.launch(EE, XE, uE)
        }), (EE => {
          this.fail(EE)
        }))
      }
      launch(EE, mE, XE) {
        var uE, OE, pE, lE;
        let UE;
        const DE = null !== (uE = null === (OE = (pE = this.opts).wasmMemoriesBefore) || void 0 === OE ? void 0 : OE.call(pE)) && void 0 !== uE ? uE : -1;
        try {
          UE = mE()
        } catch (qE) {
          return void this.lose(EE, `a model worker could not be created (${String(qE)})`)
        }
        EE.worker = UE, EE.memory.launched(DE), EE.timer = new TE.i(3e4, (mE => {
          EE.timer = null, this.lose(EE, `a model worker did not start: ${(0,TE.j)(mE)}`)
        }), void 0, this.opts.visibility), UE.onmessage = mE => {
          let {
            data: XE
          } = mE;
          this.answered(EE, XE)
        }, UE.onerror = mE => {
          this.lose(EE, EE.starting ? `a model worker failed to start: ${mE.message}` : `a model worker failed: ${mE.message}`)
        }, UE.postMessage({
          type: "start",
          module: XE,
          reserveBytes: null !== (lE = this.opts.reserveBytes) && void 0 !== lE ? lE : 0
        })
      }
      end(EE) {
        const mE = EE.worker;
        null !== mE && (mE.onmessage = null, mE.onerror = null, mE.terminate()), EE.worker = null, EE.startedAt = void 0
      }
      clearTimer(EE) {
        var mE;
        null === (mE = EE.timer) || void 0 === mE || mE.cancel(), EE.timer = null, null !== EE.retry && (clearTimeout(EE.retry), EE.retry = null)
      }
      answered(EE, mE) {
        if ("lost" === mE.type) return void this.lose(EE, mE.reason);
        if ("memory" === mE.type) return void EE.memory.posted(mE.stats);
        if (EE.starting) return "started" !== mE.type ? void this.lose(EE, `a model worker answered ${mE.type} before it started`) : (this.clearTimer(EE), EE.starting = !1, EE.startedAt = performance.now(), void this.pump());
        const XE = EE.job;
        null !== XE && "started" !== mE.type && mE.seq === EE.seq && ("trapped" !== mE.type ? (EE.job = null, EE.memory.jobBuilt(), EE.losses = 0, this.jobLosses = 0, XE.resolve(new Uint8Array(mE.record)), this.pump()) : this.lose(EE, mE.trap))
      }
      run(EE, mE, XE) {
        const uE = this.nextSeq++;
        EE.seq = uE, EE.job = XE, XE.attempts++;
        const OE = XE.glb.slice();
        EE.memory.jobSent(), mE.postMessage({
          type: "job",
          seq: uE,
          word: XE.word,
          glb: OE.buffer
        }, [OE.buffer])
      }
      lose(EE, mE) {
        this.clearTimer(EE), void 0 !== EE.startedAt && performance.now() - EE.startedAt >= 6e4 && (EE.losses = 0), this.end(EE), EE.starting = !1;
        const XE = EE.job;
        EE.job = null, null === XE && (EE.losses++, this.backOff(EE)), this.opts.onWorkerLost(mE), null !== XE && (XE.attempts < 2 ? this.queue.unshift(XE) : XE.resolve((0, AE.q)(XE.word, mE)), 0 === (XE.word & eE.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(EE) {
        if (null === this.idleEndMs || EE.losses >= 6) return;
        const mE = Math.min(1e3 * 2 ** (EE.losses - 1), 8e3);
        EE.retry = setTimeout((() => {
          EE.retry = null, this.pump()
        }), mE)
      }
      fail(EE) {
        if (null !== this.stopped) return;
        this.stopped = null === EE ? "the model workers stopped" : `the model workers could not start: ${(0,JE.k)(EE)}`;
        const mE = this.stopped;
        this.clearIdleTimer();
        const XE = EE => {
          EE.resolve((0, AE.u)(EE.word, mE))
        };
        for (const OE of this.slots) {
          var uE;
          this.clearTimer(OE), null === (uE = OE.worker) || void 0 === uE || uE.terminate(), OE.worker = null, null !== OE.job && XE(OE.job), OE.job = null
        }
        this.queue.splice(0).forEach(XE), null !== EE && this.opts.onUnavailable(EE)
      }
    }
    var bE = XE(43639),
      HE = XE(54846);
    const hE = [...uE.p, 5e3, 15e3, 3e4],
      jE = 15e3;
    let zE = null;
    const QE = new Set;

    function SE(EE) {
      return QE.add(EE), zE ??= function() {
        let EE = "fix" === (0, cE.n)() || (0, cE.f)() || (0, IE.l)() || (0, qE.k)() || (0, CE.g)() ? 1 : (mE = navigator.hardwareConcurrency, eE = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, mE > 2 && !(0, ME.u)(eE) ? 2 : 1);
        var mE, eE;
        (0, bE.c)(), (0, bE.g)();
        const AE = new yE({
          module: (0, OE.g)(lE.d, {
            delays: hE,
            onRetry: (EE, mE) => {
              zE === AE && iE((XE => {
                XE.onModuleRetry(EE, mE)
              }))
            }
          }),
          loadWorker: async () => {
            const [EE] = await Promise.all([XE.e(60).then((() => XE(65457))), (0, LE.j)()]);
            return EE.createModelWorker
          },
          count: EE,
          idleEndMs: (0, UE.h)() ? jE : null,
          reserveBytes: (0, DE.h)() ? PE : 0,
          wasmMemoriesBefore: () => ((0, pE.M)() ? 1 : 0) + (0, HE.f)(),
          onUnavailable: EE => {
            if (zE === AE) {
              zE = null;
              const mE = function(EE) {
                return EE instanceof uE.d ? [lE.d.url().href] : void 0
              }(EE);
              iE((XE => {
                XE.onUnavailable(EE, mE)
              }))
            }
          },
          onWorkerLost: EE => {
            zE === AE && iE((mE => {
              mE.onWorkerLost(EE)
            }))
          }
        });
        return AE
      }(), {
        pool: zE,
        unlisten: () => {
          QE.delete(EE)
        }
      }
    }

    function iE(EE) {
      for (const XE of [...QE]) try {
        EE(XE)
      } catch (mE) {
        console.error("[pageModelPool] a listener threw", mE)
      }
    }
  },
  54846: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      f: () => OE
    });
    let uE = 0;

    function OE() {
      return uE
    }

    function pE(EE) {
      uE++;
      let mE = !1;
      const XE = EE.terminate.bind(EE);
      return EE.terminate = () => {
        mE || (mE = !0, uE--), XE()
      }, EE
    }
  },
  43774: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => uE,
      i: () => UE,
      j: () => lE
    });
    const uE = 12e4,
      OE = 3e4,
      pE = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: EE => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", EE), () => {
          document.removeEventListener("visibilitychange", EE)
        })
      };

    function lE(EE) {
      return `it sent no start within ${Math.round(EE)} ms`
    }
    class UE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pE;
        this.timeoutMs = EE, this.onTimeout = mE, this.now = XE, this.visibility = uE, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = uE.listen((() => {
          this.onVisibility()
        })), uE.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const EE = this.step;
        return null === EE ? 0 : Math.min(this.now() - EE.at, EE.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const EE = this.timeoutMs - this.counted;
        if (EE <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const mE = Math.min(EE, 5e3);
        this.step = {
          at: this.now(),
          ms: mE
        }, this.arm(mE, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(EE, mE) {
        this.timer = setTimeout((() => {
          this.timer = null, mE()
        }), EE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);