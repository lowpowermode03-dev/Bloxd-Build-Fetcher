export const id = 135;
export const ids = [134, 135, 264];
export const modules = {
  14371: (KK, wK, iK) => {
    async function pK(KK) {
      const wK = await fetch(KK, {
        priority: "low"
      });
      if (!wK.ok) throw new Error(`Fetching ${KK} failed: HTTP ${wK.status}`);
      const iK = wK.body.getReader();
      for (; !(await iK.read()).done;);
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  8708: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Howl: () => aK.Howl,
      Howler: () => aK.Howler,
      howlerOutput: () => rK,
      howlerResumed: () => IK,
      musicOutput: () => YK,
      readyAudioContext: () => HK,
      resumeHowler: () => gK,
      whenAudioOutput: () => RK
    });
    var pK, aK = iK(8711),
      AK = iK(1143),
      XK = iK(7906);
    const VK = aK.Howler,
      rK = VK;

    function QK() {
      var KK, wK;
      if (VK.ctx || !VK.usingWebAudio || "undefined" === typeof AudioContext || !(0, XK.j)()) return;
      const iK = navigator.audioSession;
      let pK;
      "auto" === (null === iK || void 0 === iK ? void 0 : iK.type) && (iK.type = "ambient");
      try {
        pK = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aK = pK.createGain();
      aK.gain.setValueAtTime(VK._muted ? 0 : null !== (KK = VK._volume) && void 0 !== KK ? KK : 1, pK.currentTime), aK.connect(pK.destination), VK.ctx = pK, VK.masterGain = aK, null === (wK = VK._setup) || void 0 === wK || wK.call(VK)
    }
    VK._mobileUnloaded = !0;
    const WK = VK.volume.bind(aK.Howler);
    VK.volume = function() {
      return QK(), WK(...arguments)
    };
    const UK = VK.mute.bind(aK.Howler);
    VK.mute = KK => (QK(), UK(KK));
    const vK = aK.Howl.prototype,
      sK = vK.init;
    vK.init = function(KK) {
      return QK(), sK.call(this, KK)
    };
    let jK = [];
    const tK = VK._setup;

    function RK(KK) {
      VK.ctx && VK.masterGain ? KK() : jK.push(KK)
    }

    function cK() {
      for (; VK._html5AudioPool.length < VK.html5PoolSize;) {
        const KK = new Audio;
        KK._unlocked = !0, VK._releaseHtml5Audio(KK)
      }
      for (const wK of VK._howls)
        if (!wK._webAudio)
          for (const iK of wK._getSoundIds()) {
            var KK;
            const pK = null === (KK = wK._soundById(iK)) || void 0 === KK ? void 0 : KK._node;
            pK && !pK._unlocked && (pK._unlocked = !0, pK.load())
          }
    }
    VK._setup = function() {
      if (null === tK || void 0 === tK || tK.call(this), VK.ctx && VK.masterGain && jK.length > 0) {
        const wK = jK;
        jK = [];
        for (const iK of wK) try {
          iK()
        } catch (KK) {
          console.error("Audio output waiter failed", KK)
        }
      }
    }, (0, XK.j)() && (VK._unlockAudio = () => {
      const KK = VK.ctx;
      if (VK._audioUnlocked || !KK) return;
      VK.autoUnlock = !1;
      const wK = KK.createBuffer(1, 1, 22050);
      VK._scratchBuffer = wK;
      const iK = new AbortController;
      let pK = "afterPaint";
      const aK = () => {
          var pK;
          if (VK._audioUnlocked) return;
          null === (pK = VK._autoResume) || void 0 === pK || pK.call(VK);
          const aK = KK.createBufferSource();
          aK.buffer = wK, aK.connect(KK.destination), aK.start(0), KK.resume().catch((() => {})), aK.onended = () => {
            aK.disconnect(0), VK._audioUnlocked = !0, iK.abort();
            for (const KK of VK._howls) KK._emit("unlock")
          }
        },
        rK = () => {
          cK(), aK()
        },
        QK = wK => {
          if (cK(), "inTap" === pK) {
            if ("running" === KK.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aK()
          } else "afterPaint" === pK && (pK = "queued", (0, AK.e)(wK.timeStamp, (() => {
            pK = "inTap", aK()
          })))
        };
      for (const AK of ["touchstart", "touchend"]) document.addEventListener(AK, rK, {
        capture: !0,
        signal: iK.signal
      });
      for (const AK of XK.c) document.addEventListener(AK, QK, {
        capture: !0,
        signal: iK.signal
      })
    });
    let PK = 0;
    const uK = null === (pK = VK._autoSuspend) || void 0 === pK ? void 0 : pK.bind(aK.Howler);

    function YK() {
      HK();
      const {
        ctx: KK,
        masterGain: wK
      } = VK;
      return KK && wK ? {
        ctx: KK,
        destination: wK,
        holdAwake: KK => {
          var wK, iK;
          (PK += KK ? 1 : -1, KK) ? null === (wK = VK._autoResume) || void 0 === wK || wK.call(VK): null === (iK = VK._autoSuspend) || void 0 === iK || iK.call(VK)
        },
        sleep: () => {
          var wK;
          if (PK > 0 || "suspending" === VK.state || "running" !== KK.state) return;
          qK(), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK);
          const iK = VK._suspendTimer;
          if (null === iK || void 0 === iK) return;
          clearTimeout(iK), VK._suspendTimer = null, VK.state = "suspending";
          const pK = () => {
            var KK, wK;
            (VK.state = "suspended", VK._resumeAfterSuspend) && (delete VK._resumeAfterSuspend, null === (KK = VK._autoResume) || void 0 === KK || KK.call(VK), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK))
          };
          KK.suspend().then(pK, pK)
        },
        wake: gK
      } : null
    }

    function qK() {
      VK._suspendTimer && (clearTimeout(VK._suspendTimer), VK._suspendTimer = null)
    }

    function gK() {
      const KK = VK.ctx;
      if (KK && "running" !== KK.state) {
        if ("suspending" === VK.state) return VK._resumeAfterSuspend = !0, void KK.resume().catch((() => {}));
        qK(), KK.resume().then(LK, (() => {}))
      }
    }

    function IK() {
      "suspending" !== VK.state ? LK() : VK._resumeAfterSuspend = !0
    }

    function LK() {
      var KK;
      VK.state = "running";
      for (const wK of VK._howls) wK._emit("resume");
      null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
    }

    function HK() {
      var KK;
      (VK.volume(), VK.ctx && VK.autoUnlock) && (null === (KK = VK._unlockAudio) || void 0 === KK || KK.call(VK))
    }
    uK && (VK._autoSuspend = () => PK > 0 ? aK.Howler : uK()), Promise.all([iK.e(265), iK.e(264)]).then((() => iK(14362))).catch((KK => {
      console.error("Button click sound failed to load", KK)
    }))
  },
  14398: (KK, wK, iK) => {
    function pK(KK, wK) {
      let {
        afterJoin: iK,
        joining: pK,
        idle: aK,
        fetchFile: AK,
        VK: XK = () => !1
      } = wK;
      const VK = wK => {
        wK >= KK.length || XK() || iK((() => {
          aK((() => {
            XK() || (pK() ? VK(wK) : AK(KK[wK]).catch((() => {})).finally((() => {
              VK(wK + 1)
            })))
          }))
        }))
      };
      VK(0)
    }
    iK.d(wK, {
      c: () => pK
    })
  },
  14408: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      h: () => XK,
      i: () => AK,
      j: () => aK
    });
    class pK {
      constructor(KK) {
        this.maxMs = KK, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(KK) {
        this.entered(), "settled" === this.phase ? KK() : this.waiters.push(KK)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const KK = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (KK > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), KK);
        else {
          this.phase = "settled";
          for (const KK of this.waiters.splice(0)) try {
            KK()
          } catch (wK) {
            console.error("A wait for the join's chunks failed", wK)
          }
        }
      }
    }
    const aK = new pK(8e3),
      AK = new pK(6e4);

    function XK() {
      aK.chunkArrived(), AK.chunkArrived()
    }

    function VK() {
      aK.worldReset(), AK.worldReset()
    }
  },
  14400: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      g: () => sK,
      k: () => jK
    });
    var pK = iK(26),
      aK = iK(1234),
      AK = iK(14408),
      XK = iK(29),
      VK = iK(896);

    function rK(KK, wK, iK) {
      const pK = iK => {
          (0, aK.d)(wK(), (() => {
            "inGame" === wK() ? KK.whenSettled(iK) : iK()
          }))
        },
        AK = XK.m.subscribe("appManagerUpdated|gameState", (wK => {
          if ("inGame" !== wK)
            for (const iK of KK.left()) pK(iK);
          else KK.entered()
        }));
      return {
        wait: {
          afterJoin: pK,
          joining: () => {
            const iK = wK();
            return (0, aK.g)(iK) || "inGame" === iK && !KK.settled
          },
          idle: iK
        },
        settledIdle: (KK, wK) => {
          let aK = null,
            AK = !1;
          return pK((() => {
            AK || (aK = iK(KK, wK))
          })), () => {
            var KK;
            AK = !0, null === (KK = aK) || void 0 === KK || KK()
          }
        },
        stop: () => {
          XK.m.unsubscribe(AK)
        }
      }
    }
    const QK = () => pK.e.get("gameState"),
      WK = rK(AK.i, QK, VK.f),
      UK = rK(AK.j, QK, VK.f),
      vK = WK.wait,
      sK = UK.wait,
      jK = UK.settledIdle
  },
  14385: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      f: () => rK
    });
    var pK = iK(14391),
      aK = iK(14371),
      AK = iK(8708),
      XK = iK(14398);

    function VK(KK, wK) {
      return KK.find((KK => {
        var iK;
        const pK = null === (iK = /\.([^.]+)$/.exec(KK.split("?", 1)[0])) || void 0 === iK ? void 0 : iK[1];
        return void 0 !== pK && wK(pK.toLowerCase())
      }))
    }
    const rK = function(KK) {
      const wK = new Set,
        iK = new Set,
        aK = wK => wK.flatMap((wK => {
          const iK = VK((0, pK.w)(wK).src, KK.canPlay);
          return void 0 === iK ? [] : [iK]
        }));
      return AK => {
        var VK;
        const rK = (0, pK.j)(AK),
          QK = [];
        wK.has(rK) || (wK.add(rK), QK.push(...aK((0, pK.l)(rK).filter((KK => KK !== AK)))));
        const [WK, UK] = null !== (VK = [...pK.e].find((KK => {
          let [, wK] = KK;
          return wK.includes(rK)
        }))) && void 0 !== VK ? VK : [void 0, []];
        if (void 0 !== WK && !iK.has(WK)) {
          iK.add(WK);
          for (const KK of UK) wK.has(KK) || (wK.add(KK), QK.push(...aK((0, pK.l)(KK))))
        }
        QK.length > 0 && (0, XK.c)(QK, KK)
      }
    }({
      ...iK(14400).d,
      fetchFile: aK.d,
      canPlay: KK => !!AK.Howler.codecs(KK)
    })
  },
  14362: (KK, wK, iK) => {
    iK.r(wK);
    var pK = iK(1143),
      aK = iK(14371),
      AK = iK(8708),
      XK = iK(14377),
      VK = iK(896),
      rK = iK(14385),
      QK = iK(7906),
      WK = iK(14391),
      UK = iK(2319);
    let vK = null,
      sK = null,
      jK = null,
      tK = 0;

    function RK(KK, wK, iK) {
      if ("loaded" !== KK.state()) return void(sK = {
        volume: wK,
        inputAt: iK
      });
      if (sK = null, (0, UK.e)(iK)) return;
      const pK = null !== jK && KK._playLock ? jK : KK.play(XK.b);
      (0, XK.d)(KK, .5 * wK, pK), tK = iK, KK._playLock && pK !== jK && KK.once("resume", (() => {
        (0, UK.e)(tK) && (0, XK.d)(KK, 0, pK)
      })), jK = KK._playLock ? pK : null
    }(0, UK.q)(((KK, wK) => {
      var iK;
      const aK = vK ??= function() {
        const KK = new AK.Howl({
          src: [...(0, WK.w)("uiClick").src]
        });
        return KK.once("load", (() => {
          sK && RK(KK, sK.volume, sK.inputAt)
        })), KK
      }();
      (0, QK.j)() && "running" !== (null === (iK = AK.howlerOutput.ctx) || void 0 === iK ? void 0 : iK.state) ? (0, pK.e)(performance.now(), (() => {
        RK(aK, KK, wK)
      })) : RK(aK, KK, wK)
    })), (0, VK.f)((() => {
      const KK = (0, rK.c)((0, WK.w)("uiClick").src, (KK => !!AK.Howler.codecs(KK)));
      void 0 === KK || vK || (0, aK.d)(KK).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);