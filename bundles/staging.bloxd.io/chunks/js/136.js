export const id = 136;
export const ids = [135, 136, 266];
export const modules = {
  14240: (DD, ED, aD) => {
    async function cD(DD) {
      const ED = await fetch(DD, {
        priority: "low"
      });
      if (!ED.ok) throw new Error(`Fetching ${DD} failed: HTTP ${ED.status}`);
      const aD = ED.body.getReader();
      for (; !(await aD.read()).done;);
    }
    aD.d(ED, {
      b: () => cD
    })
  },
  8652: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Howl: () => mD.Howl,
      Howler: () => mD.Howler,
      howlerOutput: () => nD,
      howlerResumed: () => AD,
      musicOutput: () => WD,
      readyAudioContext: () => ND,
      resumeHowler: () => MD,
      whenAudioOutput: () => jD
    });
    var cD, mD = aD(8660),
      kD = aD(1178),
      TD = aD(7889);
    const vD = mD.Howler,
      nD = vD;

    function sD() {
      var DD, ED;
      if (vD.ctx || !vD.usingWebAudio || "undefined" === typeof AudioContext || !(0, TD.k)()) return;
      const aD = navigator.audioSession;
      let cD;
      "auto" === (null === aD || void 0 === aD ? void 0 : aD.type) && (aD.type = "ambient");
      try {
        cD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const mD = cD.createGain();
      mD.gain.setValueAtTime(vD._muted ? 0 : null !== (DD = vD._volume) && void 0 !== DD ? DD : 1, cD.currentTime), mD.connect(cD.destination), vD.ctx = cD, vD.masterGain = mD, null === (ED = vD._setup) || void 0 === ED || ED.call(vD)
    }
    vD._mobileUnloaded = !0;
    const ID = vD.volume.bind(mD.Howler);
    vD.volume = function() {
      return sD(), ID(...arguments)
    };
    const uD = vD.mute.bind(mD.Howler);
    vD.mute = DD => (sD(), uD(DD));
    const yD = mD.Howl.prototype,
      SD = yD.init;
    yD.init = function(DD) {
      return sD(), SD.call(this, DD)
    };
    let CD = [];
    const FD = vD._setup;

    function jD(DD) {
      vD.ctx && vD.masterGain ? DD() : CD.push(DD)
    }

    function VD() {
      for (; vD._html5AudioPool.length < vD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, vD._releaseHtml5Audio(DD)
      }
      for (const ED of vD._howls)
        if (!ED._webAudio)
          for (const aD of ED._getSoundIds()) {
            var DD;
            const cD = null === (DD = ED._soundById(aD)) || void 0 === DD ? void 0 : DD._node;
            cD && !cD._unlocked && (cD._unlocked = !0, cD.load())
          }
    }
    vD._setup = function() {
      if (null === FD || void 0 === FD || FD.call(this), vD.ctx && vD.masterGain && CD.length > 0) {
        const ED = CD;
        CD = [];
        for (const aD of ED) try {
          aD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, TD.k)() && (vD._unlockAudio = () => {
      const DD = vD.ctx;
      if (vD._audioUnlocked || !DD) return;
      vD.autoUnlock = !1;
      const ED = DD.createBuffer(1, 1, 22050);
      vD._scratchBuffer = ED;
      const aD = new AbortController;
      let cD = "afterPaint";
      const mD = () => {
          var cD;
          if (vD._audioUnlocked) return;
          null === (cD = vD._autoResume) || void 0 === cD || cD.call(vD);
          const mD = DD.createBufferSource();
          mD.buffer = ED, mD.connect(DD.destination), mD.start(0), DD.resume().catch((() => {})), mD.onended = () => {
            mD.disconnect(0), vD._audioUnlocked = !0, aD.abort();
            for (const DD of vD._howls) DD._emit("unlock")
          }
        },
        nD = () => {
          VD(), mD()
        },
        sD = ED => {
          if (VD(), "inTap" === cD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), mD()
          } else "afterPaint" === cD && (cD = "queued", (0, kD.b)(ED.timeStamp, (() => {
            cD = "inTap", mD()
          })))
        };
      for (const kD of ["touchstart", "touchend"]) document.addEventListener(kD, nD, {
        capture: !0,
        signal: aD.signal
      });
      for (const kD of TD.e) document.addEventListener(kD, sD, {
        capture: !0,
        signal: aD.signal
      })
    });
    let eD = 0;
    const bD = null === (cD = vD._autoSuspend) || void 0 === cD ? void 0 : cD.bind(mD.Howler);

    function WD() {
      ND();
      const {
        ctx: DD,
        masterGain: ED
      } = vD;
      return DD && ED ? {
        ctx: DD,
        destination: ED,
        holdAwake: DD => {
          var ED, aD;
          (eD += DD ? 1 : -1, DD) ? null === (ED = vD._autoResume) || void 0 === ED || ED.call(vD): null === (aD = vD._autoSuspend) || void 0 === aD || aD.call(vD)
        },
        sleep: () => {
          var ED;
          if (eD > 0 || "suspending" === vD.state || "running" !== DD.state) return;
          wD(), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD);
          const aD = vD._suspendTimer;
          if (null === aD || void 0 === aD) return;
          clearTimeout(aD), vD._suspendTimer = null, vD.state = "suspending";
          const cD = () => {
            var DD, ED;
            (vD.state = "suspended", vD._resumeAfterSuspend) && (delete vD._resumeAfterSuspend, null === (DD = vD._autoResume) || void 0 === DD || DD.call(vD), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD))
          };
          DD.suspend().then(cD, cD)
        },
        wake: MD
      } : null
    }

    function wD() {
      vD._suspendTimer && (clearTimeout(vD._suspendTimer), vD._suspendTimer = null)
    }

    function MD() {
      const DD = vD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === vD.state) return vD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        wD(), DD.resume().then(PD, (() => {}))
      }
    }

    function AD() {
      "suspending" !== vD.state ? PD() : vD._resumeAfterSuspend = !0
    }

    function PD() {
      var DD;
      vD.state = "running";
      for (const ED of vD._howls) ED._emit("resume");
      null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
    }

    function ND() {
      var DD;
      (vD.volume(), vD.ctx && vD.autoUnlock) && (null === (DD = vD._unlockAudio) || void 0 === DD || DD.call(vD))
    }
    bD && (vD._autoSuspend = () => eD > 0 ? mD.Howler : bD()), Promise.all([aD.e(267), aD.e(266)]).then((() => aD(14234))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  },
  14260: (DD, ED, aD) => {
    function cD(DD, ED) {
      let {
        afterJoin: aD,
        joining: cD,
        idle: mD,
        fetchFile: kD,
        ka: TD = () => !1
      } = ED;
      const vD = ED => {
        ED >= DD.length || TD() || aD((() => {
          mD((() => {
            TD() || (cD() ? vD(ED) : kD(DD[ED]).catch((() => {})).finally((() => {
              vD(ED + 1)
            })))
          }))
        }))
      };
      vD(0)
    }
    aD.d(ED, {
      d: () => cD
    })
  },
  14273: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      f: () => TD,
      g: () => kD,
      i: () => mD
    });
    class cD {
      constructor(DD) {
        this.maxMs = DD, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(DD) {
        this.entered(), "settled" === this.phase ? DD() : this.waiters.push(DD)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const DD = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (DD > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), DD);
        else {
          this.phase = "settled";
          for (const DD of this.waiters.splice(0)) try {
            DD()
          } catch (ED) {
            console.error("A wait for the join's chunks failed", ED)
          }
        }
      }
    }
    const mD = new cD(8e3),
      kD = new cD(6e4);

    function TD() {
      mD.chunkArrived(), kD.chunkArrived()
    }

    function vD() {
      mD.worldReset(), kD.worldReset()
    }
  },
  14264: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      g: () => SD,
      h: () => CD
    });
    var cD = aD(25),
      mD = aD(1306),
      kD = aD(14273),
      TD = aD(28),
      vD = aD(905);

    function nD(DD, ED, aD) {
      const cD = aD => {
          (0, mD.c)(ED(), (() => {
            "inGame" === ED() ? DD.whenSettled(aD) : aD()
          }))
        },
        kD = TD.l.subscribe("appManagerUpdated|gameState", (ED => {
          if ("inGame" !== ED)
            for (const aD of DD.left()) cD(aD);
          else DD.entered()
        }));
      return {
        wait: {
          afterJoin: cD,
          joining: () => {
            const aD = ED();
            return (0, mD.g)(aD) || "inGame" === aD && !DD.settled
          },
          idle: aD
        },
        settledIdle: (DD, ED) => {
          let mD = null,
            kD = !1;
          return cD((() => {
            kD || (mD = aD(DD, ED))
          })), () => {
            var DD;
            kD = !0, null === (DD = mD) || void 0 === DD || DD()
          }
        },
        stop: () => {
          TD.l.unsubscribe(kD)
        }
      }
    }
    const sD = () => cD.d.get("gameState"),
      ID = nD(kD.g, sD, vD.f),
      uD = nD(kD.i, sD, vD.f),
      yD = ID.wait,
      SD = uD.wait,
      CD = uD.settledIdle
  },
  14253: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      e: () => nD
    });
    var cD = aD(14255),
      mD = aD(14240),
      kD = aD(8652),
      TD = aD(14260);

    function vD(DD, ED) {
      return DD.find((DD => {
        var aD;
        const cD = null === (aD = /\.([^.]+)$/.exec(DD.split("?", 1)[0])) || void 0 === aD ? void 0 : aD[1];
        return void 0 !== cD && ED(cD.toLowerCase())
      }))
    }
    const nD = function(DD) {
      const ED = new Set,
        aD = new Set,
        mD = ED => ED.flatMap((ED => {
          const aD = vD((0, cD.s)(ED).src, DD.canPlay);
          return void 0 === aD ? [] : [aD]
        }));
      return kD => {
        var vD;
        const nD = (0, cD.l)(kD),
          sD = [];
        ED.has(nD) || (ED.add(nD), sD.push(...mD((0, cD.n)(nD).filter((DD => DD !== kD)))));
        const [ID, uD] = null !== (vD = [...cD.d].find((DD => {
          let [, ED] = DD;
          return ED.includes(nD)
        }))) && void 0 !== vD ? vD : [void 0, []];
        if (void 0 !== ID && !aD.has(ID)) {
          aD.add(ID);
          for (const DD of uD) ED.has(DD) || (ED.add(DD), sD.push(...mD((0, cD.n)(DD))))
        }
        sD.length > 0 && (0, TD.d)(sD, DD)
      }
    }({
      ...aD(14264).c,
      fetchFile: mD.b,
      canPlay: DD => !!kD.Howler.codecs(DD)
    })
  },
  14234: (DD, ED, aD) => {
    aD.r(ED);
    var cD = aD(1178),
      mD = aD(14240),
      kD = aD(8652),
      TD = aD(14245),
      vD = aD(905),
      nD = aD(14253),
      sD = aD(7889),
      ID = aD(14255),
      uD = aD(2355);
    let yD = null,
      SD = null,
      CD = null,
      FD = 0;

    function jD(DD, ED, aD) {
      if ("loaded" !== DD.state()) return void(SD = {
        volume: ED,
        inputAt: aD
      });
      if (SD = null, (0, uD.e)(aD)) return;
      if (FD = aD, null !== CD && DD._playLock) return void(0, TD.e)(DD, .5 * ED, CD);
      const cD = (0, TD.c)(DD, .5 * ED);
      CD = DD._playLock ? cD : null, null !== CD && DD.once("resume", (() => {
        (0, uD.e)(FD) && (0, TD.e)(DD, 0, cD)
      }))
    }(0, uD.t)(((DD, ED) => {
      var aD;
      const mD = yD ??= function() {
        const DD = new kD.Howl({
          src: [...(0, ID.s)("uiClick").src]
        });
        return DD.once("load", (() => {
          SD && jD(DD, SD.volume, SD.inputAt)
        })), DD
      }();
      (0, sD.k)() && "running" !== (null === (aD = kD.howlerOutput.ctx) || void 0 === aD ? void 0 : aD.state) ? (0, cD.b)(performance.now(), (() => {
        jD(mD, DD, ED)
      })) : jD(mD, DD, ED)
    })), (0, vD.f)((() => {
      const DD = (0, nD.b)((0, ID.s)("uiClick").src, (DD => !!kD.Howler.codecs(DD)));
      void 0 === DD || yD || (0, mD.b)(DD).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);