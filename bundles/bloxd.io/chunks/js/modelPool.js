export const id = 59;
export const ids = [59];
export const modules = {
  55444: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => gF,
      MODELS_MODULE_RETRY_DELAYS_MS: () => qF,
      pageModelPool: () => XF
    });
    var EF = yF(3371),
      VF = yF(44183),
      UF = yF(3363),
      ZF = yF(44138),
      pF = yF(5899),
      uF = yF(5964),
      HF = yF(5970),
      NF = yF(3133),
      rF = yF(6824),
      AF = yF(6834),
      CF = yF(952),
      JF = yF(3127),
      GF = yF(41974),
      eF = yF(41982);
    const bF = 16 * yF(41556).c;
    class vF {
      constructor() {
        this.stats = null, this.wasmMemoriesBefore = -1, this.launches = 0, this.builds = 0, this.buildMs = 0, this.postedAt = 0
      }
      launched(FF) {
        this.stats = null, this.wasmMemoriesBefore = FF, this.launches++
      }
      posted(FF) {
        this.stats = FF
      }
      jobSent() {
        this.postedAt = performance.now()
      }
      jobBuilt() {
        this.builds++, this.buildMs += performance.now() - this.postedAt
      }
      br(FF, LF) {
        const {
          stats: yF,
          wasmMemoriesBefore: EF,
          launches: VF,
          builds: UF,
          buildMs: ZF
        } = this;
        return null === yF ? null : {
          slot: FF,
          live: LF,
          wasmMemoriesBefore: EF,
          launches: VF,
          builds: UF,
          buildMs: ZF,
          stats: yF
        }
      }
    }
    var QF = yF(41559),
      MF = yF(44290);
    class wF {
      constructor(FF) {
        var LF;
        this.opts = FF, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (LF = FF.idleEndMs) && void 0 !== LF ? LF : null;
        for (let yF = 0; yF < Math.max(1, FF.count); yF++) this.slots.push({
          worker: null,
          starting: !1,
          timer: null,
          job: null,
          seq: 0,
          losses: 0,
          startedAt: void 0,
          gaveUp: !1,
          retry: null,
          memory: new vF
        });
        this.pump()
      }
      get size() {
        return this.slots.length
      }
      get pending() {
        return this.queue.length + this.slots.filter((FF => null !== FF.job)).length
      }
      build(FF, LF) {
        return null !== this.stopped ? Promise.resolve((0, eF.q)(FF, this.stopped)) : new Promise((yF => {
          this.queue.push({
            word: FF,
            glb: LF,
            attempts: 0,
            resolve: yF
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
        return this.slots.flatMap(((FF, LF) => {
          var yF;
          return null !== (yF = FF.memory.br(LF, null !== FF.worker)) && void 0 !== yF ? yF : []
        }))
      }
      dispose() {
        this.fail(null)
      }
      pump() {
        this.followIdle();
        const FF = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const LF of this.slots) {
          if (null !== this.stopped) return;
          if (LF.gaveUp || LF.starting) continue;
          if (null === LF.worker) {
            FF || null !== LF.retry || this.start(LF);
            continue
          }
          if (FF) {
            null === LF.job && this.end(LF);
            continue
          }
          const yF = null === LF.job ? this.queue.shift() : void 0;
          void 0 !== yF && this.run(LF, LF.worker, yF)
        }
      }
      followIdle() {
        const {
          idleEndMs: FF
        } = this;
        null !== FF && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), FF)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(FF) {
        if (FF.losses >= 6) return FF.gaveUp = !0, void(this.slots.every((FF => FF.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        FF.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((LF => {
          let [yF, EF] = LF;
          null === this.stopped && this.launch(FF, yF, EF)
        }), (FF => {
          this.fail(FF)
        }))
      }
      launch(FF, LF, yF) {
        var EF, VF, UF, ZF;
        let pF;
        const uF = null !== (EF = null === (VF = (UF = this.opts).wasmMemoriesBefore) || void 0 === VF ? void 0 : VF.call(UF)) && void 0 !== EF ? EF : -1;
        try {
          pF = LF()
        } catch (HF) {
          return void this.lose(FF, `a model worker could not be created (${String(HF)})`)
        }
        FF.worker = pF, FF.memory.launched(uF), FF.timer = new MF.i(3e4, (LF => {
          FF.timer = null, this.lose(FF, `a model worker did not start: ${(0,MF.m)(LF)}`)
        }), void 0, this.opts.visibility), pF.onmessage = LF => {
          let {
            data: yF
          } = LF;
          this.answered(FF, yF)
        }, pF.onerror = LF => {
          this.lose(FF, FF.starting ? `a model worker failed to start: ${LF.message}` : `a model worker failed: ${LF.message}`)
        }, pF.postMessage({
          type: "start",
          module: yF,
          reserveBytes: null !== (ZF = this.opts.reserveBytes) && void 0 !== ZF ? ZF : 0
        })
      }
      end(FF) {
        const LF = FF.worker;
        null !== LF && (LF.onmessage = null, LF.onerror = null, LF.terminate()), FF.worker = null, FF.startedAt = void 0
      }
      clearTimer(FF) {
        var LF;
        null === (LF = FF.timer) || void 0 === LF || LF.cancel(), FF.timer = null, null !== FF.retry && (clearTimeout(FF.retry), FF.retry = null)
      }
      answered(FF, LF) {
        if ("lost" === LF.type) return void this.lose(FF, LF.reason);
        if ("memory" === LF.type) return void FF.memory.posted(LF.stats);
        if (FF.starting) return "started" !== LF.type ? void this.lose(FF, `a model worker answered ${LF.type} before it started`) : (this.clearTimer(FF), FF.starting = !1, FF.startedAt = performance.now(), void this.pump());
        const yF = FF.job;
        null !== yF && "started" !== LF.type && LF.seq === FF.seq && ("trapped" !== LF.type ? (FF.job = null, FF.memory.jobBuilt(), FF.losses = 0, this.jobLosses = 0, yF.resolve(new Uint8Array(LF.record)), this.pump()) : this.lose(FF, LF.trap))
      }
      run(FF, LF, yF) {
        const EF = this.nextSeq++;
        FF.seq = EF, FF.job = yF, yF.attempts++;
        const VF = yF.glb.slice();
        FF.memory.jobSent(), LF.postMessage({
          type: "job",
          seq: EF,
          word: yF.word,
          glb: VF.buffer
        }, [VF.buffer])
      }
      lose(FF, LF) {
        this.clearTimer(FF), void 0 !== FF.startedAt && performance.now() - FF.startedAt >= 6e4 && (FF.losses = 0), this.end(FF), FF.starting = !1;
        const yF = FF.job;
        FF.job = null, null === yF && (FF.losses++, this.backOff(FF)), this.opts.onWorkerLost(LF), null !== yF && (yF.attempts < 2 ? this.queue.unshift(yF) : yF.resolve((0, eF.o)(yF.word, LF)), 0 === (yF.word & GF.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(FF) {
        if (null === this.idleEndMs || FF.losses >= 6) return;
        const LF = Math.min(1e3 * 2 ** (FF.losses - 1), 8e3);
        FF.retry = setTimeout((() => {
          FF.retry = null, this.pump()
        }), LF)
      }
      fail(FF) {
        if (null !== this.stopped) return;
        this.stopped = null === FF ? "the model workers stopped" : `the model workers could not start: ${(0,QF.i)(FF)}`;
        const LF = this.stopped;
        this.clearIdleTimer();
        const yF = FF => {
          FF.resolve((0, eF.q)(FF.word, LF))
        };
        for (const VF of this.slots) {
          var EF;
          this.clearTimer(VF), null === (EF = VF.worker) || void 0 === EF || EF.terminate(), VF.worker = null, null !== VF.job && yF(VF.job), VF.job = null
        }
        this.queue.splice(0).forEach(yF), null !== FF && this.opts.onUnavailable(FF)
      }
    }
    var aF = yF(44157),
      RF = yF(55434);
    const qF = [...EF.m, 5e3, 15e3, 3e4],
      gF = 15e3;
    let fF = null;
    const tF = new Set;

    function XF(FF) {
      return tF.add(FF), fF ??= function() {
        let FF = "fix" === (0, AF.m)() || (0, AF.e)() || (0, rF.l)() || (0, HF.h)() || (0, NF.g)() ? 1 : (LF = navigator.hardwareConcurrency, GF = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, LF > 2 && !(0, JF.t)(GF) ? 2 : 1);
        var LF, GF;
        (0, aF.c)(), (0, aF.g)();
        const eF = new wF({
          module: (0, VF.g)(ZF.c, {
            delays: qF,
            onRetry: (FF, LF) => {
              fF === eF && kF((yF => {
                yF.onModuleRetry(FF, LF)
              }))
            }
          }),
          loadWorker: async () => {
            const [FF] = await Promise.all([yF.e(60).then((() => yF(66327))), (0, CF.g)()]);
            return FF.createModelWorker
          },
          count: FF,
          idleEndMs: (0, pF.f)() ? gF : null,
          reserveBytes: (0, uF.j)() ? bF : 0,
          wasmMemoriesBefore: () => ((0, UF.N)() ? 1 : 0) + (0, RF.h)(),
          onUnavailable: FF => {
            if (fF === eF) {
              fF = null;
              const LF = function(FF) {
                return FF instanceof EF.c ? [ZF.c.url().href] : void 0
              }(FF);
              kF((yF => {
                yF.onUnavailable(FF, LF)
              }))
            }
          },
          onWorkerLost: FF => {
            fF === eF && kF((LF => {
              LF.onWorkerLost(FF)
            }))
          }
        });
        return eF
      }(), {
        pool: fF,
        unlisten: () => {
          tF.delete(FF)
        }
      }
    }

    function kF(FF) {
      for (const yF of [...tF]) try {
        FF(yF)
      } catch (LF) {
        console.error("[pageModelPool] a listener threw", LF)
      }
    }
  },
  55434: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      h: () => VF
    });
    let EF = 0;

    function VF() {
      return EF
    }

    function UF(FF) {
      EF++;
      let LF = !1;
      const yF = FF.terminate.bind(FF);
      return FF.terminate = () => {
        LF || (LF = !0, EF--), yF()
      }, FF
    }
  },
  44290: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => EF,
      i: () => pF,
      m: () => ZF
    });
    const EF = 12e4,
      VF = 3e4,
      UF = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: FF => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", FF), () => {
          document.removeEventListener("visibilitychange", FF)
        })
      };

    function ZF(FF) {
      return `it sent no start within ${Math.round(FF)} ms`
    }
    class pF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UF;
        this.timeoutMs = FF, this.onTimeout = LF, this.now = yF, this.visibility = EF, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = EF.listen((() => {
          this.onVisibility()
        })), EF.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const FF = this.step;
        return null === FF ? 0 : Math.min(this.now() - FF.at, FF.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const FF = this.timeoutMs - this.counted;
        if (FF <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const LF = Math.min(FF, 5e3);
        this.step = {
          at: this.now(),
          ms: LF
        }, this.arm(LF, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(FF, LF) {
        this.timer = setTimeout((() => {
          this.timer = null, LF()
        }), FF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);