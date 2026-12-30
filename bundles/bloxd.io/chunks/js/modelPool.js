export const id = 61;
export const ids = [61];
export const modules = {
  56381: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => WD,
      MODELS_MODULE_RETRY_DELAYS_MS: () => bD,
      pageModelPool: () => AD
    });
    var cD = aD(4148),
      mD = aD(44916),
      kD = aD(44867),
      TD = aD(6563),
      vD = aD(6626),
      nD = aD(3301),
      sD = aD(7594),
      ID = aD(7599),
      uD = aD(967),
      yD = aD(3295),
      SD = aD(42745),
      CD = aD(42752),
      FD = aD(42313),
      jD = aD(45051);
    class VD {
      constructor(DD) {
        var ED;
        this.opts = DD, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (ED = DD.idleEndMs) && void 0 !== ED ? ED : null;
        for (let aD = 0; aD < Math.max(1, DD.count); aD++) this.slots.push({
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
        return this.queue.length + this.slots.filter((DD => null !== DD.job)).length
      }
      build(DD, ED) {
        return null !== this.stopped ? Promise.resolve((0, CD.q)(DD, this.stopped)) : new Promise((aD => {
          this.queue.push({
            word: DD,
            glb: ED,
            attempts: 0,
            resolve: aD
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
        const DD = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const ED of this.slots) {
          if (null !== this.stopped) return;
          if (ED.gaveUp || ED.starting) continue;
          if (null === ED.worker) {
            DD || null !== ED.retry || this.start(ED);
            continue
          }
          if (DD) {
            null === ED.job && this.end(ED);
            continue
          }
          const aD = null === ED.job ? this.queue.shift() : void 0;
          void 0 !== aD && this.run(ED, ED.worker, aD)
        }
      }
      followIdle() {
        const {
          idleEndMs: DD
        } = this;
        null !== DD && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), DD)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(DD) {
        if (DD.losses >= 6) return DD.gaveUp = !0, void(this.slots.every((DD => DD.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        DD.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((ED => {
          let [aD, cD] = ED;
          null === this.stopped && this.launch(DD, aD, cD)
        }), (DD => {
          this.fail(DD)
        }))
      }
      launch(DD, ED, aD) {
        let cD;
        try {
          cD = ED()
        } catch (mD) {
          return void this.lose(DD, `a model worker could not be created (${String(mD)})`)
        }
        DD.worker = cD, DD.timer = new jD.h(3e4, (ED => {
          DD.timer = null, this.lose(DD, `a model worker did not start: ${(0,jD.l)(ED)}`)
        }), void 0, this.opts.visibility), cD.onmessage = ED => {
          let {
            data: aD
          } = ED;
          this.answered(DD, aD)
        }, cD.onerror = ED => {
          this.lose(DD, DD.starting ? `a model worker failed to start: ${ED.message}` : `a model worker failed: ${ED.message}`)
        }, cD.postMessage({
          type: "start",
          module: aD
        })
      }
      end(DD) {
        const ED = DD.worker;
        null !== ED && (ED.onmessage = null, ED.onerror = null, ED.terminate()), DD.worker = null, DD.startedAt = void 0
      }
      clearTimer(DD) {
        var ED;
        null === (ED = DD.timer) || void 0 === ED || ED.cancel(), DD.timer = null, null !== DD.retry && (clearTimeout(DD.retry), DD.retry = null)
      }
      answered(DD, ED) {
        if ("lost" === ED.type) return void this.lose(DD, ED.reason);
        if (DD.starting) return "started" !== ED.type ? void this.lose(DD, `a model worker answered ${ED.type} before it started`) : (this.clearTimer(DD), DD.starting = !1, DD.startedAt = performance.now(), void this.pump());
        const aD = DD.job;
        null !== aD && "started" !== ED.type && ED.seq === DD.seq && ("trapped" !== ED.type ? (DD.job = null, DD.losses = 0, this.jobLosses = 0, aD.resolve(new Uint8Array(ED.record)), this.pump()) : this.lose(DD, ED.trap))
      }
      run(DD, ED, aD) {
        const cD = this.nextSeq++;
        DD.seq = cD, DD.job = aD, aD.attempts++;
        const mD = aD.glb.slice();
        ED.postMessage({
          type: "job",
          seq: cD,
          word: aD.word,
          glb: mD.buffer
        }, [mD.buffer])
      }
      lose(DD, ED) {
        this.clearTimer(DD), void 0 !== DD.startedAt && performance.now() - DD.startedAt >= 6e4 && (DD.losses = 0), this.end(DD), DD.starting = !1;
        const aD = DD.job;
        DD.job = null, null === aD && (DD.losses++, this.backOff(DD)), this.opts.onWorkerLost(ED), null !== aD && (aD.attempts < 2 ? this.queue.unshift(aD) : aD.resolve((0, CD.p)(aD.word, ED)), 0 === (aD.word & SD.d) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(DD) {
        if (null === this.idleEndMs || DD.losses >= 6) return;
        const ED = Math.min(1e3 * 2 ** (DD.losses - 1), 8e3);
        DD.retry = setTimeout((() => {
          DD.retry = null, this.pump()
        }), ED)
      }
      fail(DD) {
        if (null !== this.stopped) return;
        this.stopped = null === DD ? "the model workers stopped" : `the model workers could not start: ${(0,FD.g)(DD)}`;
        const ED = this.stopped;
        this.clearIdleTimer();
        const aD = DD => {
          DD.resolve((0, CD.q)(DD.word, ED))
        };
        for (const mD of this.slots) {
          var cD;
          this.clearTimer(mD), null === (cD = mD.worker) || void 0 === cD || cD.terminate(), mD.worker = null, null !== mD.job && aD(mD.job), mD.job = null
        }
        this.queue.splice(0).forEach(aD), null !== DD && this.opts.onUnavailable(DD)
      }
    }
    var eD = aD(44887);
    const bD = [...cD.m, 5e3, 15e3, 3e4],
      WD = 15e3;
    let wD = null;
    const MD = new Set;

    function AD(DD) {
      return MD.add(DD), wD ??= function() {
        let DD = (0, ID.g)() || (0, sD.h)() || (0, vD.g)() || (0, nD.j)() ? 1 : (ED = navigator.hardwareConcurrency, SD = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, ED > 2 && !(0, yD.A)(SD) ? 2 : 1);
        var ED, SD;
        (0, eD.b)(), (0, eD.f)();
        const CD = new VD({
          module: (0, mD.j)(kD.c, {
            delays: bD,
            onRetry: (DD, ED) => {
              wD === CD && PD((aD => {
                aD.onModuleRetry(DD, ED)
              }))
            }
          }),
          loadWorker: async () => {
            const [DD] = await Promise.all([aD.e(62).then((() => aD(67288))), (0, uD.j)()]);
            return DD.createModelWorker
          },
          count: DD,
          idleEndMs: (0, TD.i)() ? WD : null,
          onUnavailable: DD => {
            if (wD === CD) {
              wD = null;
              const ED = function(DD) {
                return DD instanceof cD.e ? [kD.c.url().href] : void 0
              }(DD);
              PD((aD => {
                aD.onUnavailable(DD, ED)
              }))
            }
          },
          onWorkerLost: DD => {
            wD === CD && PD((ED => {
              ED.onWorkerLost(DD)
            }))
          }
        });
        return CD
      }(), {
        pool: wD,
        unlisten: () => {
          MD.delete(DD)
        }
      }
    }

    function PD(DD) {
      for (const aD of [...MD]) try {
        DD(aD)
      } catch (ED) {
        console.error("[pageModelPool] a listener threw", ED)
      }
    }
  },
  45051: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => cD,
      h: () => vD,
      l: () => TD
    });
    const cD = 12e4,
      mD = 3e4,
      kD = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: DD => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", DD), () => {
          document.removeEventListener("visibilitychange", DD)
        })
      };

    function TD(DD) {
      return `it sent no start within ${Math.round(DD)} ms`
    }
    class vD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD;
        this.timeoutMs = DD, this.onTimeout = ED, this.now = aD, this.visibility = cD, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = cD.listen((() => {
          this.onVisibility()
        })), cD.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const DD = this.step;
        return null === DD ? 0 : Math.min(this.now() - DD.at, DD.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const DD = this.timeoutMs - this.counted;
        if (DD <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const ED = Math.min(DD, 5e3);
        this.step = {
          at: this.now(),
          ms: ED
        }, this.arm(ED, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(DD, ED) {
        this.timer = setTimeout((() => {
          this.timer = null, ED()
        }), DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);