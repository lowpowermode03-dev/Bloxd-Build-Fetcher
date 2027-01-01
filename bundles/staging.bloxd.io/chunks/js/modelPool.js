export const id = 61;
export const ids = [61];
export const modules = {
  56192: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => SC,
      MODELS_MODULE_RETRY_DELAYS_MS: () => UC,
      pageModelPool: () => VC
    });
    var IC = zC(4229),
      wC = zC(44816),
      cC = zC(44769),
      gC = zC(6678),
      yC = zC(6755),
      kC = zC(3357),
      GC = zC(7712),
      vC = zC(7717),
      pC = zC(1066),
      nC = zC(3348),
      MC = zC(42720),
      NC = zC(42729),
      iC = zC(42282),
      tC = zC(44952);
    class JC {
      constructor(CC) {
        var FC;
        this.opts = CC, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (FC = CC.idleEndMs) && void 0 !== FC ? FC : null;
        for (let zC = 0; zC < Math.max(1, CC.count); zC++) this.slots.push({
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
        return this.queue.length + this.slots.filter((CC => null !== CC.job)).length
      }
      build(CC, FC) {
        return null !== this.stopped ? Promise.resolve((0, NC.z)(CC, this.stopped)) : new Promise((zC => {
          this.queue.push({
            word: CC,
            glb: FC,
            attempts: 0,
            resolve: zC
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
        const CC = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const FC of this.slots) {
          if (null !== this.stopped) return;
          if (FC.gaveUp || FC.starting) continue;
          if (null === FC.worker) {
            CC || null !== FC.retry || this.start(FC);
            continue
          }
          if (CC) {
            null === FC.job && this.end(FC);
            continue
          }
          const zC = null === FC.job ? this.queue.shift() : void 0;
          void 0 !== zC && this.run(FC, FC.worker, zC)
        }
      }
      followIdle() {
        const {
          idleEndMs: CC
        } = this;
        null !== CC && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), CC)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(CC) {
        if (CC.losses >= 6) return CC.gaveUp = !0, void(this.slots.every((CC => CC.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        CC.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((FC => {
          let [zC, IC] = FC;
          null === this.stopped && this.launch(CC, zC, IC)
        }), (CC => {
          this.fail(CC)
        }))
      }
      launch(CC, FC, zC) {
        let IC;
        try {
          IC = FC()
        } catch (wC) {
          return void this.lose(CC, `a model worker could not be created (${String(wC)})`)
        }
        CC.worker = IC, CC.timer = new tC.j(3e4, (FC => {
          CC.timer = null, this.lose(CC, `a model worker did not start: ${(0,tC.k)(FC)}`)
        }), void 0, this.opts.visibility), IC.onmessage = FC => {
          let {
            data: zC
          } = FC;
          this.answered(CC, zC)
        }, IC.onerror = FC => {
          this.lose(CC, CC.starting ? `a model worker failed to start: ${FC.message}` : `a model worker failed: ${FC.message}`)
        }, IC.postMessage({
          type: "start",
          module: zC
        })
      }
      end(CC) {
        const FC = CC.worker;
        null !== FC && (FC.onmessage = null, FC.onerror = null, FC.terminate()), CC.worker = null, CC.startedAt = void 0
      }
      clearTimer(CC) {
        var FC;
        null === (FC = CC.timer) || void 0 === FC || FC.cancel(), CC.timer = null, null !== CC.retry && (clearTimeout(CC.retry), CC.retry = null)
      }
      answered(CC, FC) {
        if ("lost" === FC.type) return void this.lose(CC, FC.reason);
        if (CC.starting) return "started" !== FC.type ? void this.lose(CC, `a model worker answered ${FC.type} before it started`) : (this.clearTimer(CC), CC.starting = !1, CC.startedAt = performance.now(), void this.pump());
        const zC = CC.job;
        null !== zC && "started" !== FC.type && FC.seq === CC.seq && ("trapped" !== FC.type ? (CC.job = null, CC.losses = 0, this.jobLosses = 0, zC.resolve(new Uint8Array(FC.record)), this.pump()) : this.lose(CC, FC.trap))
      }
      run(CC, FC, zC) {
        const IC = this.nextSeq++;
        CC.seq = IC, CC.job = zC, zC.attempts++;
        const wC = zC.glb.slice();
        FC.postMessage({
          type: "job",
          seq: IC,
          word: zC.word,
          glb: wC.buffer
        }, [wC.buffer])
      }
      lose(CC, FC) {
        this.clearTimer(CC), void 0 !== CC.startedAt && performance.now() - CC.startedAt >= 6e4 && (CC.losses = 0), this.end(CC), CC.starting = !1;
        const zC = CC.job;
        CC.job = null, null === zC && (CC.losses++, this.backOff(CC)), this.opts.onWorkerLost(FC), null !== zC && (zC.attempts < 2 ? this.queue.unshift(zC) : zC.resolve((0, NC.w)(zC.word, FC)), 0 === (zC.word & MC.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(CC) {
        if (null === this.idleEndMs || CC.losses >= 6) return;
        const FC = Math.min(1e3 * 2 ** (CC.losses - 1), 8e3);
        CC.retry = setTimeout((() => {
          CC.retry = null, this.pump()
        }), FC)
      }
      fail(CC) {
        if (null !== this.stopped) return;
        this.stopped = null === CC ? "the model workers stopped" : `the model workers could not start: ${(0,iC.j)(CC)}`;
        const FC = this.stopped;
        this.clearIdleTimer();
        const zC = CC => {
          CC.resolve((0, NC.z)(CC.word, FC))
        };
        for (const wC of this.slots) {
          var IC;
          this.clearTimer(wC), null === (IC = wC.worker) || void 0 === IC || IC.terminate(), wC.worker = null, null !== wC.job && zC(wC.job), wC.job = null
        }
        this.queue.splice(0).forEach(zC), null !== CC && this.opts.onUnavailable(CC)
      }
    }
    var fC = zC(44783);
    const UC = [...IC.l, 5e3, 15e3, 3e4],
      SC = 15e3;
    let PC = null;
    const WC = new Set;

    function VC(CC) {
      return WC.add(CC), PC ??= RC(), {
        pool: PC,
        unlisten: () => {
          WC.delete(CC)
        }
      }
    }

    function aC(CC) {
      for (const zC of [...WC]) try {
        CC(zC)
      } catch (FC) {
        console.error("[pageModelPool] a listener threw", FC)
      }
    }

    function HC(CC) {
      return CC instanceof IC.b ? [cC.e.url().href] : void 0
    }

    function RC() {
      let CC = (0, vC.m)() || (0, GC.i)() || (0, yC.h)() || (0, kC.f)() ? 1 : (FC = navigator.hardwareConcurrency, IC = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, FC > 2 && !(0, nC.x)(IC) ? 2 : 1);
      var FC, IC;
      (0, fC.e)(), (0, fC.i)();
      const MC = new JC({
        module: (0, wC.j)(cC.e, {
          delays: UC,
          onRetry: (CC, FC) => {
            PC === MC && aC((zC => {
              zC.onModuleRetry(CC, FC)
            }))
          }
        }),
        loadWorker: async () => {
          const [CC] = await Promise.all([zC.e(62).then((() => zC(66974))), (0, pC.l)()]);
          return CC.createModelWorker
        },
        count: CC,
        idleEndMs: (0, gC.h)() ? SC : null,
        onUnavailable: CC => {
          if (PC === MC) {
            PC = null;
            const FC = HC(CC);
            aC((zC => {
              zC.onUnavailable(CC, FC)
            }))
          }
        },
        onWorkerLost: CC => {
          PC === MC && aC((FC => {
            FC.onWorkerLost(CC)
          }))
        }
      });
      return MC
    }
  },
  44952: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => IC,
      j: () => yC,
      k: () => gC
    });
    const IC = 12e4,
      wC = 3e4,
      cC = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: CC => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", CC), () => {
          document.removeEventListener("visibilitychange", CC)
        })
      };

    function gC(CC) {
      return `it sent no start within ${Math.round(CC)} ms`
    }
    class yC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cC;
        this.timeoutMs = CC, this.onTimeout = FC, this.now = zC, this.visibility = IC, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = IC.listen((() => {
          this.onVisibility()
        })), IC.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const CC = this.step;
        return null === CC ? 0 : Math.min(this.now() - CC.at, CC.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const CC = this.timeoutMs - this.counted;
        if (CC <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const FC = Math.min(CC, 5e3);
        this.step = {
          at: this.now(),
          ms: FC
        }, this.arm(FC, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(CC, FC) {
        this.timer = setTimeout((() => {
          this.timer = null, FC()
        }), CC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);