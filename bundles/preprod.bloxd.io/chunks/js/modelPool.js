export const id = 60;
export const ids = [60];
export const modules = {
  55989: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      IOS15_TIER_MODEL_IDLE_END_MS: () => nZ,
      MODELS_MODULE_RETRY_DELAYS_MS: () => oZ,
      pageModelPool: () => bZ
    });
    var aZ = QZ(3420),
      sZ = QZ(44596),
      GZ = QZ(44553),
      pZ = QZ(6303),
      yZ = QZ(6366),
      rZ = QZ(3180),
      NZ = QZ(7301),
      gZ = QZ(7313),
      IZ = QZ(1003),
      CZ = QZ(3174),
      KZ = QZ(42505),
      vZ = QZ(42508),
      uZ = QZ(42053),
      qZ = QZ(44726);
    class zZ {
      constructor(ZZ) {
        var fZ;
        this.opts = ZZ, this.queue = [], this.slots = [], this.stopped = null, this.create = null, this.nextSeq = 0, this.jobLosses = 0, this.resting = !1, this.idleEndMs = void 0, this.idleTimer = null, this.idleEnded = !1, this.idleEndMs = null !== (fZ = ZZ.idleEndMs) && void 0 !== fZ ? fZ : null;
        for (let QZ = 0; QZ < Math.max(1, ZZ.count); QZ++) this.slots.push({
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
        return this.queue.length + this.slots.filter((ZZ => null !== ZZ.job)).length
      }
      build(ZZ, fZ) {
        return null !== this.stopped ? Promise.resolve((0, vZ.q)(ZZ, this.stopped)) : new Promise((QZ => {
          this.queue.push({
            word: ZZ,
            glb: fZ,
            attempts: 0,
            resolve: QZ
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
        const ZZ = (this.resting || this.idleEnded) && 0 === this.queue.length;
        for (const fZ of this.slots) {
          if (null !== this.stopped) return;
          if (fZ.gaveUp || fZ.starting) continue;
          if (null === fZ.worker) {
            ZZ || null !== fZ.retry || this.start(fZ);
            continue
          }
          if (ZZ) {
            null === fZ.job && this.end(fZ);
            continue
          }
          const QZ = null === fZ.job ? this.queue.shift() : void 0;
          void 0 !== QZ && this.run(fZ, fZ.worker, QZ)
        }
      }
      followIdle() {
        const {
          idleEndMs: ZZ
        } = this;
        null !== ZZ && null === this.stopped && (this.pending > 0 ? (this.clearIdleTimer(), this.idleEnded = !1) : this.idleEnded || null !== this.idleTimer || (this.idleTimer = setTimeout((() => {
          this.idleTimer = null, this.idleEnded = !0, this.pump()
        }), ZZ)))
      }
      clearIdleTimer() {
        null !== this.idleTimer && (clearTimeout(this.idleTimer), this.idleTimer = null)
      }
      start(ZZ) {
        if (ZZ.losses >= 6) return ZZ.gaveUp = !0, void(this.slots.every((ZZ => ZZ.gaveUp)) && this.fail(new Error("every model worker went 6 times with no file built")));
        ZZ.starting = !0, this.create ??= this.opts.loadWorker(), Promise.all([this.create, this.opts.module]).then((fZ => {
          let [QZ, aZ] = fZ;
          null === this.stopped && this.launch(ZZ, QZ, aZ)
        }), (ZZ => {
          this.fail(ZZ)
        }))
      }
      launch(ZZ, fZ, QZ) {
        let aZ;
        try {
          aZ = fZ()
        } catch (sZ) {
          return void this.lose(ZZ, `a model worker could not be created (${String(sZ)})`)
        }
        ZZ.worker = aZ, ZZ.timer = new qZ.f(3e4, (fZ => {
          ZZ.timer = null, this.lose(ZZ, `a model worker did not start: ${(0,qZ.i)(fZ)}`)
        }), void 0, this.opts.visibility), aZ.onmessage = fZ => {
          let {
            data: QZ
          } = fZ;
          this.answered(ZZ, QZ)
        }, aZ.onerror = fZ => {
          this.lose(ZZ, ZZ.starting ? `a model worker failed to start: ${fZ.message}` : `a model worker failed: ${fZ.message}`)
        }, aZ.postMessage({
          type: "start",
          module: QZ
        })
      }
      end(ZZ) {
        const fZ = ZZ.worker;
        null !== fZ && (fZ.onmessage = null, fZ.onerror = null, fZ.terminate()), ZZ.worker = null, ZZ.startedAt = void 0
      }
      clearTimer(ZZ) {
        var fZ;
        null === (fZ = ZZ.timer) || void 0 === fZ || fZ.cancel(), ZZ.timer = null, null !== ZZ.retry && (clearTimeout(ZZ.retry), ZZ.retry = null)
      }
      answered(ZZ, fZ) {
        if ("lost" === fZ.type) return void this.lose(ZZ, fZ.reason);
        if (ZZ.starting) return "started" !== fZ.type ? void this.lose(ZZ, `a model worker answered ${fZ.type} before it started`) : (this.clearTimer(ZZ), ZZ.starting = !1, ZZ.startedAt = performance.now(), void this.pump());
        const QZ = ZZ.job;
        null !== QZ && "started" !== fZ.type && fZ.seq === ZZ.seq && ("trapped" !== fZ.type ? (ZZ.job = null, ZZ.losses = 0, this.jobLosses = 0, QZ.resolve(new Uint8Array(fZ.record)), this.pump()) : this.lose(ZZ, fZ.trap))
      }
      run(ZZ, fZ, QZ) {
        const aZ = this.nextSeq++;
        ZZ.seq = aZ, ZZ.job = QZ, QZ.attempts++;
        const sZ = QZ.glb.slice();
        fZ.postMessage({
          type: "job",
          seq: aZ,
          word: QZ.word,
          glb: sZ.buffer
        }, [sZ.buffer])
      }
      lose(ZZ, fZ) {
        this.clearTimer(ZZ), void 0 !== ZZ.startedAt && performance.now() - ZZ.startedAt >= 6e4 && (ZZ.losses = 0), this.end(ZZ), ZZ.starting = !1;
        const QZ = ZZ.job;
        ZZ.job = null, null === QZ && (ZZ.losses++, this.backOff(ZZ)), this.opts.onWorkerLost(fZ), null !== QZ && (QZ.attempts < 2 ? this.queue.unshift(QZ) : QZ.resolve((0, vZ.m)(QZ.word, fZ)), 0 === (QZ.word & KZ.c) && ++this.jobLosses >= 32) ? this.fail(new Error("model workers were lost on 32 jobs with no file built")) : this.pump()
      }
      backOff(ZZ) {
        if (null === this.idleEndMs || ZZ.losses >= 6) return;
        const fZ = Math.min(1e3 * 2 ** (ZZ.losses - 1), 8e3);
        ZZ.retry = setTimeout((() => {
          ZZ.retry = null, this.pump()
        }), fZ)
      }
      fail(ZZ) {
        if (null !== this.stopped) return;
        this.stopped = null === ZZ ? "the model workers stopped" : `the model workers could not start: ${(0,uZ.g)(ZZ)}`;
        const fZ = this.stopped;
        this.clearIdleTimer();
        const QZ = ZZ => {
          ZZ.resolve((0, vZ.q)(ZZ.word, fZ))
        };
        for (const sZ of this.slots) {
          var aZ;
          this.clearTimer(sZ), null === (aZ = sZ.worker) || void 0 === aZ || aZ.terminate(), sZ.worker = null, null !== sZ.job && QZ(sZ.job), sZ.job = null
        }
        this.queue.splice(0).forEach(QZ), null !== ZZ && this.opts.onUnavailable(ZZ)
      }
    }
    var hZ = QZ(44566);
    const oZ = [...aZ.l, 5e3, 15e3, 3e4],
      nZ = 15e3;
    let JZ = null;
    const cZ = new Set;

    function bZ(ZZ) {
      return cZ.add(ZZ), JZ ??= function() {
        let ZZ = "fix" === (0, gZ.o)() || (0, gZ.g)() || (0, NZ.m)() || (0, yZ.i)() || (0, rZ.l)() ? 1 : (fZ = navigator.hardwareConcurrency, KZ = "deviceMemory" in navigator ? navigator.deviceMemory : void 0, fZ > 2 && !(0, CZ.C)(KZ) ? 2 : 1);
        var fZ, KZ;
        (0, hZ.c)(), (0, hZ.e)();
        const vZ = new zZ({
          module: (0, sZ.k)(GZ.b, {
            delays: oZ,
            onRetry: (ZZ, fZ) => {
              JZ === vZ && AZ((QZ => {
                QZ.onModuleRetry(ZZ, fZ)
              }))
            }
          }),
          loadWorker: async () => {
            const [ZZ] = await Promise.all([QZ.e(61).then((() => QZ(67097))), (0, IZ.m)()]);
            return ZZ.createModelWorker
          },
          count: ZZ,
          idleEndMs: (0, pZ.g)() ? nZ : null,
          onUnavailable: ZZ => {
            if (JZ === vZ) {
              JZ = null;
              const fZ = function(ZZ) {
                return ZZ instanceof aZ.c ? [GZ.b.url().href] : void 0
              }(ZZ);
              AZ((QZ => {
                QZ.onUnavailable(ZZ, fZ)
              }))
            }
          },
          onWorkerLost: ZZ => {
            JZ === vZ && AZ((fZ => {
              fZ.onWorkerLost(ZZ)
            }))
          }
        });
        return vZ
      }(), {
        pool: JZ,
        unlisten: () => {
          cZ.delete(ZZ)
        }
      }
    }

    function AZ(ZZ) {
      for (const QZ of [...cZ]) try {
        ZZ(QZ)
      } catch (fZ) {
        console.error("[pageModelPool] a listener threw", fZ)
      }
    }
  },
  44726: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      d: () => aZ,
      f: () => yZ,
      i: () => pZ
    });
    const aZ = 12e4,
      sZ = 3e4,
      GZ = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ZZ => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ZZ), () => {
          document.removeEventListener("visibilitychange", ZZ)
        })
      };

    function pZ(ZZ) {
      return `it sent no start within ${Math.round(ZZ)} ms`
    }
    class yZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GZ;
        this.timeoutMs = ZZ, this.onTimeout = fZ, this.now = QZ, this.visibility = aZ, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = aZ.listen((() => {
          this.onVisibility()
        })), aZ.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ZZ = this.step;
        return null === ZZ ? 0 : Math.min(this.now() - ZZ.at, ZZ.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ZZ = this.timeoutMs - this.counted;
        if (ZZ <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const fZ = Math.min(ZZ, 5e3);
        this.step = {
          at: this.now(),
          ms: fZ
        }, this.arm(fZ, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ZZ, fZ) {
        this.timer = setTimeout((() => {
          this.timer = null, fZ()
        }), ZZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);