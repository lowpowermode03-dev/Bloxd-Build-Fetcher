export const id = 136;
export const ids = [135, 136, 267];
export const modules = {
  8789: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      Howl: () => IC.Howl,
      Howler: () => IC.Howler,
      howlerOutput: () => pC,
      howlerResumed: () => OC,
      musicOutput: () => aC,
      readyAudioContext: () => xC,
      resumeHowler: () => RC,
      whenAudioOutput: () => SC
    });
    var IC = zC(8792),
      wC = zC(1252),
      cC = zC(1612);
    const gC = new WeakSet;

    function yC(CC, FC) {
      if (gC.has(CC)) return void(CC._state = "loading");
      const zC = "string" === typeof CC._src ? [CC._src] : CC._src,
        IC = () => {
          CC._src = zC.map(cC.k), FC()
        },
        wC = CC._webAudio && zC.length > 0 ? (0, cC.p)(zC[0]) : null;
      if (null === wC) return void IC();
      const yC = CC._state;
      CC._state = "loading", gC.add(CC);
      const kC = performance.now();
      wC.then((() => {
        if (gC.delete(CC), "loading" === CC._state) {
          if (CC._state = yC, performance.now() - kC > 1e3)
            for (const FC of CC._sounds) FC._muted ||= !FC._loop;
          IC()
        }
      }))
    }
    var kC, GC = zC(8014);
    const vC = IC.Howler,
      pC = vC;

    function nC() {
      var CC, FC;
      if (vC.ctx || !vC.usingWebAudio || "undefined" === typeof AudioContext || !(0, GC.m)()) return;
      const zC = navigator.audioSession;
      let IC;
      "auto" === (null === zC || void 0 === zC ? void 0 : zC.type) && (zC.type = "ambient");
      try {
        IC = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const wC = IC.createGain();
      wC.gain.setValueAtTime(vC._muted ? 0 : null !== (CC = vC._volume) && void 0 !== CC ? CC : 1, IC.currentTime), wC.connect(IC.destination), vC.ctx = IC, vC.masterGain = wC, null === (FC = vC._setup) || void 0 === FC || FC.call(vC)
    }
    vC._mobileUnloaded = !0;
    const MC = vC.volume.bind(IC.Howler);
    vC.volume = function() {
      return nC(), MC(...arguments)
    };
    const NC = vC.mute.bind(IC.Howler);
    vC.mute = CC => (nC(), NC(CC));
    const iC = IC.Howl.prototype,
      tC = iC.init;
    iC.init = function(CC) {
      return nC(), tC.call(this, CC)
    };
    const JC = iC.load;
    iC.load = function() {
      return yC(this, (() => {
        JC.call(this)
      })), this
    };
    let fC = [];
    const UC = vC._setup;

    function SC(CC) {
      vC.ctx && vC.masterGain ? CC() : fC.push(CC)
    }

    function PC() {
      for (; vC._html5AudioPool.length < vC.html5PoolSize;) {
        const CC = new Audio;
        CC._unlocked = !0, vC._releaseHtml5Audio(CC)
      }
      for (const FC of vC._howls)
        if (!FC._webAudio)
          for (const zC of FC._getSoundIds()) {
            var CC;
            const IC = null === (CC = FC._soundById(zC)) || void 0 === CC ? void 0 : CC._node;
            IC && !IC._unlocked && (IC._unlocked = !0, IC.load())
          }
    }
    vC._setup = function() {
      if (null === UC || void 0 === UC || UC.call(this), vC.ctx && vC.masterGain && fC.length > 0) {
        const FC = fC;
        fC = [];
        for (const zC of FC) try {
          zC()
        } catch (CC) {
          console.error("Audio output waiter failed", CC)
        }
      }
    }, (0, GC.m)() && (vC._unlockAudio = () => {
      const CC = vC.ctx;
      if (vC._audioUnlocked || !CC) return;
      vC.autoUnlock = !1;
      const FC = CC.createBuffer(1, 1, 22050);
      vC._scratchBuffer = FC;
      const zC = new AbortController;
      let IC = "afterPaint";
      const cC = () => {
          var IC;
          if (vC._audioUnlocked) return;
          null === (IC = vC._autoResume) || void 0 === IC || IC.call(vC);
          const wC = CC.createBufferSource();
          wC.buffer = FC, wC.connect(CC.destination), wC.start(0), CC.resume().catch((() => {})), wC.onended = () => {
            wC.disconnect(0), vC._audioUnlocked = !0, zC.abort();
            for (const CC of vC._howls) CC._emit("unlock")
          }
        },
        gC = () => {
          PC(), cC()
        },
        yC = FC => {
          if (PC(), "inTap" === IC) {
            if ("running" === CC.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), cC()
          } else "afterPaint" === IC && (IC = "queued", (0, wC.c)(FC.timeStamp, (() => {
            IC = "inTap", cC()
          })))
        };
      for (const wC of ["touchstart", "touchend"]) document.addEventListener(wC, gC, {
        capture: !0,
        signal: zC.signal
      });
      for (const wC of GC.e) document.addEventListener(wC, yC, {
        capture: !0,
        signal: zC.signal
      })
    });
    let WC = 0;
    const VC = null === (kC = vC._autoSuspend) || void 0 === kC ? void 0 : kC.bind(IC.Howler);

    function aC() {
      xC();
      const {
        ctx: CC,
        masterGain: FC
      } = vC;
      return CC && FC ? {
        ctx: CC,
        destination: FC,
        holdAwake: CC => {
          var FC, zC;
          (WC += CC ? 1 : -1, CC) ? null === (FC = vC._autoResume) || void 0 === FC || FC.call(vC): null === (zC = vC._autoSuspend) || void 0 === zC || zC.call(vC)
        },
        sleep: () => {
          var FC;
          if (WC > 0 || "suspending" === vC.state || "running" !== CC.state) return;
          HC(), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC);
          const zC = vC._suspendTimer;
          if (null === zC || void 0 === zC) return;
          clearTimeout(zC), vC._suspendTimer = null, vC.state = "suspending";
          const IC = () => {
            var CC, FC;
            (vC.state = "suspended", vC._resumeAfterSuspend) && (delete vC._resumeAfterSuspend, null === (CC = vC._autoResume) || void 0 === CC || CC.call(vC), null === (FC = vC._autoSuspend) || void 0 === FC || FC.call(vC))
          };
          CC.suspend().then(IC, IC)
        },
        wake: RC
      } : null
    }

    function HC() {
      vC._suspendTimer && (clearTimeout(vC._suspendTimer), vC._suspendTimer = null)
    }

    function RC() {
      const CC = vC.ctx;
      if (CC && "running" !== CC.state) {
        if ("suspending" === vC.state) return vC._resumeAfterSuspend = !0, void CC.resume().catch((() => {}));
        HC(), CC.resume().then(bC, (() => {}))
      }
    }

    function OC() {
      "suspending" !== vC.state ? bC() : vC._resumeAfterSuspend = !0
    }

    function bC() {
      var CC;
      vC.state = "running";
      for (const FC of vC._howls) FC._emit("resume");
      null === (CC = vC._autoSuspend) || void 0 === CC || CC.call(vC)
    }

    function xC() {
      var CC;
      (vC.volume(), vC.ctx && vC.autoUnlock) && (null === (CC = vC._unlockAudio) || void 0 === CC || CC.call(vC))
    }
    VC && (vC._autoSuspend = () => WC > 0 ? IC.Howler : VC()), Promise.all([zC.e(268), zC.e(267)]).then((() => zC(14443))).catch((CC => {
      console.error("Button click sound failed to load", CC)
    }))
  },
  14467: (CC, FC, zC) => {
    function IC(CC, FC) {
      let {
        afterJoin: zC,
        joining: IC,
        idle: wC,
        fetchFile: cC,
        EF: gC = () => !1
      } = FC;
      const yC = FC => {
        FC >= CC.length || gC() || zC((() => {
          wC((() => {
            gC() || (IC() ? yC(FC) : cC(CC[FC]).catch((() => {})).finally((() => {
              yC(FC + 1)
            })))
          }))
        }))
      };
      yC(0)
    }
    zC.d(FC, {
      b: () => IC
    })
  },
  14480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => gC,
      f: () => cC,
      h: () => wC
    });
    class IC {
      constructor(CC) {
        this.maxMs = CC, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(CC) {
        this.entered(), "settled" === this.phase ? CC() : this.waiters.push(CC)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const CC = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (CC > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), CC);
        else {
          this.phase = "settled";
          for (const CC of this.waiters.splice(0)) try {
            CC()
          } catch (FC) {
            console.error("A wait for the join's chunks failed", FC)
          }
        }
      }
    }
    const wC = new IC(8e3),
      cC = new IC(6e4);

    function gC() {
      wC.chunkArrived(), cC.chunkArrived()
    }

    function yC() {
      wC.worldReset(), cC.worldReset()
    }
  },
  14475: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => MC,
      k: () => NC
    });
    var IC = zC(29),
      wC = zC(1345),
      cC = zC(14480),
      gC = zC(37),
      yC = zC(1021);

    function kC(CC, FC, zC) {
      const IC = zC => {
          (0, wC.c)(FC(), (() => {
            "inGame" === FC() ? CC.whenSettled(zC) : zC()
          }))
        },
        cC = gC.k.subscribe("appManagerUpdated|gameState", (FC => {
          if ("inGame" !== FC)
            for (const zC of CC.left()) IC(zC);
          else CC.entered()
        }));
      return {
        wait: {
          afterJoin: IC,
          joining: () => {
            const zC = FC();
            return (0, wC.e)(zC) || "inGame" === zC && !CC.settled
          },
          idle: zC
        },
        settledIdle: (CC, FC) => {
          let wC = null,
            cC = !1;
          return IC((() => {
            cC || (wC = zC(CC, FC))
          })), () => {
            var CC;
            cC = !0, null === (CC = wC) || void 0 === CC || CC()
          }
        },
        stop: () => {
          gC.k.unsubscribe(cC)
        }
      }
    }
    const GC = () => IC.b.get("gameState"),
      vC = kC(cC.f, GC, yC.g),
      pC = kC(cC.h, GC, yC.g),
      nC = vC.wait,
      MC = pC.wait,
      NC = pC.settledIdle
  },
  14455: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      h: () => GC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14467),
      gC = zC(14475),
      yC = zC(1612);

    function kC(CC, FC) {
      return CC.find((CC => {
        var zC;
        const IC = null === (zC = /\.([^.]+)$/.exec(CC.split("?", 1)[0])) || void 0 === zC ? void 0 : zC[1];
        return void 0 !== IC && FC(IC.toLowerCase())
      }))
    }
    const GC = function(CC) {
      const FC = new Set,
        zC = new Set,
        wC = FC => FC.flatMap((FC => {
          const zC = kC((0, IC.l)(FC).src, CC.canPlay);
          return void 0 === zC ? [] : [zC]
        }));
      return gC => {
        var yC;
        const kC = (0, IC.d)(gC),
          GC = [];
        FC.has(kC) || (FC.add(kC), GC.push(...wC((0, IC.f)(kC).filter((CC => CC !== gC)))));
        const [vC, pC] = null !== (yC = [...IC.b].find((CC => {
          let [, FC] = CC;
          return FC.includes(kC)
        }))) && void 0 !== yC ? yC : [void 0, []];
        if (void 0 !== vC && !zC.has(vC)) {
          zC.add(vC);
          for (const CC of pC) FC.has(CC) || (FC.add(CC), GC.push(...wC((0, IC.f)(CC))))
        }
        GC.length > 0 && (0, cC.b)(GC, CC)
      }
    }({
      ...gC.d,
      fetchFile: yC.e,
      canPlay: CC => !!wC.Howler.codecs(CC)
    })
  },
  14443: (CC, FC, zC) => {
    zC.r(FC);
    var IC = zC(1252),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(1021),
      yC = zC(14455),
      kC = zC(1612),
      GC = zC(8014),
      vC = zC(14459),
      pC = zC(2333);
    let nC = null,
      MC = null,
      NC = null,
      iC = 0;

    function tC() {
      const CC = new wC.Howl({
        src: [...(0, vC.l)("uiClick").src]
      });
      return CC.once("load", (() => {
        MC && JC(CC, MC.volume, MC.inputAt)
      })), CC
    }

    function JC(CC, FC, zC) {
      if ("loaded" !== CC.state()) return void(MC = {
        volume: FC,
        inputAt: zC
      });
      if (MC = null, (0, pC.e)(zC)) return;
      if (iC = zC, null !== NC && CC._playLock) return void(0, cC.g)(CC, .5 * FC, NC);
      const IC = (0, cC.e)(CC, .5 * FC);
      NC = CC._playLock ? IC : null, null !== NC && CC.once("resume", (() => {
        (0, pC.e)(iC) && (0, cC.g)(CC, 0, IC)
      }))
    }(0, pC.u)(((CC, FC) => {
      var zC;
      const cC = nC ??= tC();
      (0, GC.m)() && "running" !== (null === (zC = wC.howlerOutput.ctx) || void 0 === zC ? void 0 : zC.state) ? (0, IC.c)(performance.now(), (() => {
        JC(cC, CC, FC)
      })) : JC(cC, CC, FC)
    })), (0, gC.g)((() => {
      const CC = (0, yC.e)((0, vC.l)("uiClick").src, (CC => !!wC.Howler.codecs(CC)));
      void 0 === CC || nC || (0, kC.e)(CC).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);