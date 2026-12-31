export const id = 136;
export const ids = [135, 136, 267];
export const modules = {
  8734: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Howl: () => EU.Howl,
      Howler: () => EU.Howler,
      howlerOutput: () => vU,
      howlerResumed: () => PU,
      musicOutput: () => lU,
      readyAudioContext: () => ZU,
      resumeHowler: () => FU,
      whenAudioOutput: () => TU
    });
    var EU = aU(8739),
      cU = aU(1203),
      XU = aU(1618);
    const dU = new WeakSet;

    function HU(UU, pU) {
      if (dU.has(UU)) return void(UU._state = "loading");
      const aU = "string" === typeof UU._src ? [UU._src] : UU._src,
        EU = () => {
          UU._src = aU.map(XU.i), pU()
        },
        cU = UU._webAudio && aU.length > 0 ? (0, XU.l)(aU[0]) : null;
      if (null === cU) return void EU();
      const HU = UU._state;
      UU._state = "loading", dU.add(UU);
      const sU = performance.now();
      cU.then((() => {
        if (dU.delete(UU), "loading" === UU._state) {
          if (UU._state = HU, performance.now() - sU > 1e3)
            for (const pU of UU._sounds) pU._muted ||= !pU._loop;
          EU()
        }
      }))
    }
    var sU, hU = aU(8009);
    const DU = EU.Howler,
      vU = DU;

    function AU() {
      var UU, pU;
      if (DU.ctx || !DU.usingWebAudio || "undefined" === typeof AudioContext || !(0, hU.m)()) return;
      const aU = navigator.audioSession;
      let EU;
      "auto" === (null === aU || void 0 === aU ? void 0 : aU.type) && (aU.type = "ambient");
      try {
        EU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const cU = EU.createGain();
      cU.gain.setValueAtTime(DU._muted ? 0 : null !== (UU = DU._volume) && void 0 !== UU ? UU : 1, EU.currentTime), cU.connect(EU.destination), DU.ctx = EU, DU.masterGain = cU, null === (pU = DU._setup) || void 0 === pU || pU.call(DU)
    }
    DU._mobileUnloaded = !0;
    const nU = DU.volume.bind(EU.Howler);
    DU.volume = function() {
      return AU(), nU(...arguments)
    };
    const MU = DU.mute.bind(EU.Howler);
    DU.mute = UU => (AU(), MU(UU));
    const KU = EU.Howl.prototype,
      VU = KU.init;
    KU.init = function(UU) {
      return AU(), VU.call(this, UU)
    };
    const bU = KU.load;
    KU.load = function() {
      return HU(this, (() => {
        bU.call(this)
      })), this
    };
    let CU = [];
    const rU = DU._setup;

    function TU(UU) {
      DU.ctx && DU.masterGain ? UU() : CU.push(UU)
    }

    function fU() {
      for (; DU._html5AudioPool.length < DU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, DU._releaseHtml5Audio(UU)
      }
      for (const pU of DU._howls)
        if (!pU._webAudio)
          for (const aU of pU._getSoundIds()) {
            var UU;
            const EU = null === (UU = pU._soundById(aU)) || void 0 === UU ? void 0 : UU._node;
            EU && !EU._unlocked && (EU._unlocked = !0, EU.load())
          }
    }
    DU._setup = function() {
      if (null === rU || void 0 === rU || rU.call(this), DU.ctx && DU.masterGain && CU.length > 0) {
        const pU = CU;
        CU = [];
        for (const aU of pU) try {
          aU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, hU.m)() && (DU._unlockAudio = () => {
      const UU = DU.ctx;
      if (DU._audioUnlocked || !UU) return;
      DU.autoUnlock = !1;
      const pU = UU.createBuffer(1, 1, 22050);
      DU._scratchBuffer = pU;
      const aU = new AbortController;
      let EU = "afterPaint";
      const XU = () => {
          var EU;
          if (DU._audioUnlocked) return;
          null === (EU = DU._autoResume) || void 0 === EU || EU.call(DU);
          const cU = UU.createBufferSource();
          cU.buffer = pU, cU.connect(UU.destination), cU.start(0), UU.resume().catch((() => {})), cU.onended = () => {
            cU.disconnect(0), DU._audioUnlocked = !0, aU.abort();
            for (const UU of DU._howls) UU._emit("unlock")
          }
        },
        dU = () => {
          fU(), XU()
        },
        HU = pU => {
          if (fU(), "inTap" === EU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XU()
          } else "afterPaint" === EU && (EU = "queued", (0, cU.b)(pU.timeStamp, (() => {
            EU = "inTap", XU()
          })))
        };
      for (const cU of ["touchstart", "touchend"]) document.addEventListener(cU, dU, {
        capture: !0,
        signal: aU.signal
      });
      for (const cU of hU.c) document.addEventListener(cU, HU, {
        capture: !0,
        signal: aU.signal
      })
    });
    let WU = 0;
    const qU = null === (sU = DU._autoSuspend) || void 0 === sU ? void 0 : sU.bind(EU.Howler);

    function lU() {
      ZU();
      const {
        ctx: UU,
        masterGain: pU
      } = DU;
      return UU && pU ? {
        ctx: UU,
        destination: pU,
        holdAwake: UU => {
          var pU, aU;
          (WU += UU ? 1 : -1, UU) ? null === (pU = DU._autoResume) || void 0 === pU || pU.call(DU): null === (aU = DU._autoSuspend) || void 0 === aU || aU.call(DU)
        },
        sleep: () => {
          var pU;
          if (WU > 0 || "suspending" === DU.state || "running" !== UU.state) return;
          RU(), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU);
          const aU = DU._suspendTimer;
          if (null === aU || void 0 === aU) return;
          clearTimeout(aU), DU._suspendTimer = null, DU.state = "suspending";
          const EU = () => {
            var UU, pU;
            (DU.state = "suspended", DU._resumeAfterSuspend) && (delete DU._resumeAfterSuspend, null === (UU = DU._autoResume) || void 0 === UU || UU.call(DU), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU))
          };
          UU.suspend().then(EU, EU)
        },
        wake: FU
      } : null
    }

    function RU() {
      DU._suspendTimer && (clearTimeout(DU._suspendTimer), DU._suspendTimer = null)
    }

    function FU() {
      const UU = DU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === DU.state) return DU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        RU(), UU.resume().then(IU, (() => {}))
      }
    }

    function PU() {
      "suspending" !== DU.state ? IU() : DU._resumeAfterSuspend = !0
    }

    function IU() {
      var UU;
      DU.state = "running";
      for (const pU of DU._howls) pU._emit("resume");
      null === (UU = DU._autoSuspend) || void 0 === UU || UU.call(DU)
    }

    function ZU() {
      var UU;
      (DU.volume(), DU.ctx && DU.autoUnlock) && (null === (UU = DU._unlockAudio) || void 0 === UU || UU.call(DU))
    }
    qU && (DU._autoSuspend = () => WU > 0 ? EU.Howler : qU()), Promise.all([aU.e(268), aU.e(267)]).then((() => aU(14377))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  },
  14398: (UU, pU, aU) => {
    function EU(UU, pU) {
      let {
        afterJoin: aU,
        joining: EU,
        idle: cU,
        fetchFile: XU,
        Fp: dU = () => !1
      } = pU;
      const HU = pU => {
        pU >= UU.length || dU() || aU((() => {
          cU((() => {
            dU() || (EU() ? HU(pU) : XU(UU[pU]).catch((() => {})).finally((() => {
              HU(pU + 1)
            })))
          }))
        }))
      };
      HU(0)
    }
    aU.d(pU, {
      c: () => EU
    })
  },
  14403: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      d: () => dU,
      g: () => XU,
      k: () => cU
    });
    class EU {
      constructor(UU) {
        this.maxMs = UU, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(UU) {
        this.entered(), "settled" === this.phase ? UU() : this.waiters.push(UU)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const UU = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (UU > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), UU);
        else {
          this.phase = "settled";
          for (const UU of this.waiters.splice(0)) try {
            UU()
          } catch (pU) {
            console.error("A wait for the join's chunks failed", pU)
          }
        }
      }
    }
    const cU = new EU(8e3),
      XU = new EU(6e4);

    function dU() {
      cU.chunkArrived(), XU.chunkArrived()
    }

    function HU() {
      cU.worldReset(), XU.worldReset()
    }
  },
  14401: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      f: () => nU,
      h: () => MU
    });
    var EU = aU(28),
      cU = aU(1320),
      XU = aU(14403),
      dU = aU(31),
      HU = aU(979);

    function sU(UU, pU, aU) {
      const EU = aU => {
          (0, cU.d)(pU(), (() => {
            "inGame" === pU() ? UU.whenSettled(aU) : aU()
          }))
        },
        XU = dU.n.subscribe("appManagerUpdated|gameState", (pU => {
          if ("inGame" !== pU)
            for (const aU of UU.left()) EU(aU);
          else UU.entered()
        }));
      return {
        wait: {
          afterJoin: EU,
          joining: () => {
            const aU = pU();
            return (0, cU.e)(aU) || "inGame" === aU && !UU.settled
          },
          idle: aU
        },
        settledIdle: (UU, pU) => {
          let cU = null,
            XU = !1;
          return EU((() => {
            XU || (cU = aU(UU, pU))
          })), () => {
            var UU;
            XU = !0, null === (UU = cU) || void 0 === UU || UU()
          }
        },
        stop: () => {
          dU.n.unsubscribe(XU)
        }
      }
    }
    const hU = () => EU.e.get("gameState"),
      DU = sU(XU.g, hU, HU.i),
      vU = sU(XU.k, hU, HU.i),
      AU = DU.wait,
      nU = vU.wait,
      MU = vU.settledIdle
  },
  14385: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14398),
      dU = aU(14401),
      HU = aU(1618);

    function sU(UU, pU) {
      return UU.find((UU => {
        var aU;
        const EU = null === (aU = /\.([^.]+)$/.exec(UU.split("?", 1)[0])) || void 0 === aU ? void 0 : aU[1];
        return void 0 !== EU && pU(EU.toLowerCase())
      }))
    }
    const hU = function(UU) {
      const pU = new Set,
        aU = new Set,
        cU = pU => pU.flatMap((pU => {
          const aU = sU((0, EU.u)(pU).src, UU.canPlay);
          return void 0 === aU ? [] : [aU]
        }));
      return dU => {
        var HU;
        const sU = (0, EU.h)(dU),
          hU = [];
        pU.has(sU) || (pU.add(sU), hU.push(...cU((0, EU.l)(sU).filter((UU => UU !== dU)))));
        const [DU, vU] = null !== (HU = [...EU.d].find((UU => {
          let [, pU] = UU;
          return pU.includes(sU)
        }))) && void 0 !== HU ? HU : [void 0, []];
        if (void 0 !== DU && !aU.has(DU)) {
          aU.add(DU);
          for (const UU of vU) pU.has(UU) || (pU.add(UU), hU.push(...cU((0, EU.l)(UU))))
        }
        hU.length > 0 && (0, XU.c)(hU, UU)
      }
    }({
      ...dU.b,
      fetchFile: HU.e,
      canPlay: UU => !!cU.Howler.codecs(UU)
    })
  },
  14377: (UU, pU, aU) => {
    aU.r(pU);
    var EU = aU(1203),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(979),
      HU = aU(14385),
      sU = aU(1618),
      hU = aU(8009),
      DU = aU(14390),
      vU = aU(2358);
    let AU = null,
      nU = null,
      MU = null,
      KU = 0;

    function VU() {
      const UU = new cU.Howl({
        src: [...(0, DU.u)("uiClick").src]
      });
      return UU.once("load", (() => {
        nU && bU(UU, nU.volume, nU.inputAt)
      })), UU
    }

    function bU(UU, pU, aU) {
      if ("loaded" !== UU.state()) return void(nU = {
        volume: pU,
        inputAt: aU
      });
      if (nU = null, (0, vU.e)(aU)) return;
      if (KU = aU, null !== MU && UU._playLock) return void(0, XU.c)(UU, .5 * pU, MU);
      const EU = (0, XU.b)(UU, .5 * pU);
      MU = UU._playLock ? EU : null, null !== MU && UU.once("resume", (() => {
        (0, vU.e)(KU) && (0, XU.c)(UU, 0, EU)
      }))
    }(0, vU.r)(((UU, pU) => {
      var aU;
      const XU = AU ??= VU();
      (0, hU.m)() && "running" !== (null === (aU = cU.howlerOutput.ctx) || void 0 === aU ? void 0 : aU.state) ? (0, EU.b)(performance.now(), (() => {
        bU(XU, UU, pU)
      })) : bU(XU, UU, pU)
    })), (0, dU.i)((() => {
      const UU = (0, HU.d)((0, DU.u)("uiClick").src, (UU => !!cU.Howler.codecs(UU)));
      void 0 === UU || AU || (0, sU.e)(UU).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);