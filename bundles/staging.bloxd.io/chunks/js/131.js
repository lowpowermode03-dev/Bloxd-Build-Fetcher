export const id = 131;
export const ids = [128, 130, 131];
export const modules = {
  38887: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      countDecodesAs: () => yI,
      decodedAudio: () => TI
    });
    var AI = eI(5853),
      XI = eI(7735);
    const aI = XI.Howler,
      KI = new Map;
    let SI = 0;
    const fI = {
        song: 0,
        sound: 0
      },
      GI = new WeakMap,
      uI = new WeakSet;

    function yI(II, LI) {
      return GI.set(II, LI), II
    }

    function TI() {
      return {
        bytes: SI,
        songsDecoded: fI.song,
        soundsDecoded: fI.sound
      }
    }

    function HI(II) {
      if (uI.has(II)) return;
      uI.add(II);
      const LI = 1 === II.decodeAudioData.length,
        eI = II.decodeAudioData.bind(II);
      II.decodeAudioData = (II, AI, XI) => {
        const uI = II => {
          const LI = aI._howls.filter((II => "loaded" !== II._state));
          try {
            null === AI || void 0 === AI || AI(II)
          } finally {
            const eI = LI.find((II => "loaded" === II._state));
            void 0 !== eI && "string" === typeof eI._src && function(II, LI, eI) {
              var AI;
              SI += eI - (null !== (AI = KI.get(LI)) && void 0 !== AI ? AI : 0), KI.set(LI, eI);
              const XI = GI.get(II);
              void 0 !== XI && fI[XI]++
            }(eI, eI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return II
        };
        if (!LI) return eI(II, uI, XI);
        const yI = eI(II).then(uI);
        return yI.catch((II => {
          null === XI || void 0 === XI || XI(II)
        })), yI
      }
    }(0, AI.h)(TI);
    const vI = XI.Howl.prototype,
      cI = vI.init;
    vI.init = function(II) {
      return XI.Howler.volume(), aI.ctx && HI(aI.ctx), cI.call(this, II)
    };
    const JI = vI.unload;
    vI.unload = function() {
      const II = this._src,
        LI = JI.call(this);
      if ("string" !== typeof II) return LI;
      const eI = KI.get(II);
      return void 0 !== eI && function(II) {
        return !aI._howls.some((LI => LI._src === II || "string" === typeof LI._src && II.indexOf(LI._src) >= 0))
      }(II) && (KI.delete(II), SI -= eI), LI
    }
  },
  38930: (II, LI, eI) => {
    async function AI(II) {
      const LI = await fetch(II, {
        priority: "low"
      });
      if (!LI.ok) throw new Error(`Fetching ${II} failed: HTTP ${LI.status}`);
      const eI = LI.body.getReader();
      for (; !(await eI.read()).done;);
    }
    eI.d(LI, {
      d: () => AI
    })
  },
  7735: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Howl: () => XI.Howl,
      Howler: () => XI.Howler,
      howlerOutput: () => fI,
      howlerResumed: () => wI,
      musicOutput: () => zI,
      readyAudioContext: () => UI,
      resumeHowler: () => CI,
      whenAudioOutput: () => JI
    });
    var AI, XI = eI(7740),
      aI = eI(1119),
      KI = eI(7046);
    const SI = XI.Howler,
      fI = SI;

    function GI() {
      var II, LI;
      if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
      const eI = navigator.audioSession;
      let AI;
      "auto" === (null === eI || void 0 === eI ? void 0 : eI.type) && (eI.type = "ambient");
      try {
        AI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const XI = AI.createGain();
      XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
    }
    SI._mobileUnloaded = !0;
    const uI = SI.volume.bind(XI.Howler);
    SI.volume = function() {
      return GI(), uI(...arguments)
    };
    const yI = SI.mute.bind(XI.Howler);
    SI.mute = II => (GI(), yI(II));
    const TI = XI.Howl.prototype,
      HI = TI.init;
    TI.init = function(II) {
      return GI(), HI.call(this, II)
    };
    let vI = [];
    const cI = SI._setup;

    function JI(II) {
      SI.ctx && SI.masterGain ? II() : vI.push(II)
    }

    function BI() {
      for (; SI._html5AudioPool.length < SI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, SI._releaseHtml5Audio(II)
      }
      for (const LI of SI._howls)
        if (!LI._webAudio)
          for (const eI of LI._getSoundIds()) {
            var II;
            const AI = null === (II = LI._soundById(eI)) || void 0 === II ? void 0 : II._node;
            AI && !AI._unlocked && (AI._unlocked = !0, AI.load())
          }
    }
    SI._setup = function() {
      if (null === cI || void 0 === cI || cI.call(this), SI.ctx && SI.masterGain && vI.length > 0) {
        const LI = vI;
        vI = [];
        for (const eI of LI) try {
          eI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, KI.m)() && (SI._unlockAudio = () => {
      const II = SI.ctx;
      if (SI._audioUnlocked || !II) return;
      SI.autoUnlock = !1;
      const LI = II.createBuffer(1, 1, 22050);
      SI._scratchBuffer = LI;
      const eI = new AbortController;
      let AI = "afterPaint";
      const XI = () => {
          var AI;
          if (SI._audioUnlocked) return;
          null === (AI = SI._autoResume) || void 0 === AI || AI.call(SI);
          const XI = II.createBufferSource();
          XI.buffer = LI, XI.connect(II.destination), XI.start(0), II.resume().catch((() => {})), XI.onended = () => {
            XI.disconnect(0), SI._audioUnlocked = !0, eI.abort();
            for (const II of SI._howls) II._emit("unlock")
          }
        },
        fI = () => {
          BI(), XI()
        },
        GI = LI => {
          if (BI(), "inTap" === AI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XI()
          } else "afterPaint" === AI && (AI = "queued", (0, aI.e)(LI.timeStamp, (() => {
            AI = "inTap", XI()
          })))
        };
      for (const aI of ["touchstart", "touchend"]) document.addEventListener(aI, fI, {
        capture: !0,
        signal: eI.signal
      });
      for (const aI of KI.e) document.addEventListener(aI, GI, {
        capture: !0,
        signal: eI.signal
      })
    });
    let hI = 0;
    const pI = null === (AI = SI._autoSuspend) || void 0 === AI ? void 0 : AI.bind(XI.Howler);

    function zI() {
      UI();
      const {
        ctx: II,
        masterGain: LI
      } = SI;
      return II && LI ? {
        ctx: II,
        destination: LI,
        holdAwake: II => {
          var LI, eI;
          (hI += II ? 1 : -1, II) ? null === (LI = SI._autoResume) || void 0 === LI || LI.call(SI): null === (eI = SI._autoSuspend) || void 0 === eI || eI.call(SI)
        },
        sleep: () => {
          var LI;
          if (hI > 0 || "suspending" === SI.state || "running" !== II.state) return;
          dI(), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI);
          const eI = SI._suspendTimer;
          if (null === eI || void 0 === eI) return;
          clearTimeout(eI), SI._suspendTimer = null, SI.state = "suspending";
          const AI = () => {
            var II, LI;
            (SI.state = "suspended", SI._resumeAfterSuspend) && (delete SI._resumeAfterSuspend, null === (II = SI._autoResume) || void 0 === II || II.call(SI), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI))
          };
          II.suspend().then(AI, AI)
        },
        wake: CI
      } : null
    }

    function dI() {
      SI._suspendTimer && (clearTimeout(SI._suspendTimer), SI._suspendTimer = null)
    }

    function CI() {
      const II = SI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === SI.state) return SI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        dI(), II.resume().then(mI, (() => {}))
      }
    }

    function wI() {
      "suspending" !== SI.state ? mI() : SI._resumeAfterSuspend = !0
    }

    function mI() {
      var II;
      SI.state = "running";
      for (const LI of SI._howls) LI._emit("resume");
      null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
    }

    function UI() {
      var II;
      (SI.volume(), SI.ctx && SI.autoUnlock) && (null === (II = SI._unlockAudio) || void 0 === II || II.call(SI))
    }
    pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  },
  38901: (II, LI, eI) => {
    function AI(II, LI) {
      let {
        afterJoin: eI,
        joining: AI,
        idle: XI,
        fetchFile: aI,
        VL: KI = () => !1
      } = LI;
      const SI = LI => {
        LI >= II.length || KI() || eI((() => {
          XI((() => {
            KI() || (AI() ? SI(LI) : aI(II[LI]).catch((() => {})).finally((() => {
              SI(LI + 1)
            })))
          }))
        }))
      };
      SI(0)
    }
    eI.d(LI, {
      b: () => AI
    })
  },
  38916: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      h: () => KI,
      l: () => aI,
      n: () => XI
    });
    class AI {
      constructor(II) {
        this.maxMs = II, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(II) {
        this.entered(), "settled" === this.phase ? II() : this.waiters.push(II)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const II = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (II > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), II);
        else {
          this.phase = "settled";
          for (const II of this.waiters.splice(0)) try {
            II()
          } catch (LI) {
            console.error("A wait for the join's chunks failed", LI)
          }
        }
      }
    }
    const XI = new AI(8e3),
      aI = new AI(6e4);

    function KI() {
      XI.chunkArrived(), aI.chunkArrived()
    }

    function SI() {
      XI.worldReset(), aI.worldReset()
    }
  },
  38895: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38909: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI,
      g: () => HI,
      k: () => vI
    });
    var AI = eI(26),
      XI = eI(1228),
      aI = eI(38916),
      KI = eI(29),
      SI = eI(915);

    function fI(II, LI, eI) {
      const AI = eI => {
          (0, XI.d)(LI(), (() => {
            "inGame" === LI() ? II.whenSettled(eI) : eI()
          }))
        },
        aI = KI.i.subscribe("appManagerUpdated|gameState", (LI => {
          if ("inGame" !== LI)
            for (const eI of II.left()) AI(eI);
          else II.entered()
        }));
      return {
        wait: {
          afterJoin: AI,
          joining: () => {
            const eI = LI();
            return (0, XI.h)(eI) || "inGame" === eI && !II.settled
          },
          idle: eI
        },
        settledIdle: (II, LI) => {
          let XI = null,
            aI = !1;
          return AI((() => {
            aI || (XI = eI(II, LI))
          })), () => {
            var II;
            aI = !0, null === (II = XI) || void 0 === II || II()
          }
        },
        stop: () => {
          KI.i.unsubscribe(aI)
        }
      }
    }
    const GI = () => AI.e.get("gameState"),
      uI = fI(aI.l, GI, SI.f),
      yI = fI(aI.n, GI, SI.f),
      TI = uI.wait,
      HI = yI.wait,
      vI = yI.settledIdle
  },
  38925: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(13280),
      XI = eI(38930),
      aI = eI(7735),
      KI = eI(38901);
    const SI = function(II) {
      const LI = new Set,
        eI = new Set,
        XI = LI => LI.flatMap((LI => {
          const eI = (XI = (0, AI.u)(LI).src, aI = II.canPlay, XI.find((II => {
            var LI;
            const eI = null === (LI = /\.([^.]+)$/.exec(II.split("?", 1)[0])) || void 0 === LI ? void 0 : LI[1];
            return void 0 !== eI && aI(eI.toLowerCase())
          })));
          var XI, aI;
          return void 0 === eI ? [] : [eI]
        }));
      return aI => {
        var SI;
        const fI = (0, AI.i)(aI),
          GI = [];
        LI.has(fI) || (LI.add(fI), GI.push(...XI((0, AI.m)(fI).filter((II => II !== aI)))));
        const [uI, yI] = null !== (SI = [...AI.d].find((II => {
          let [, LI] = II;
          return LI.includes(fI)
        }))) && void 0 !== SI ? SI : [void 0, []];
        if (void 0 !== uI && !eI.has(uI)) {
          eI.add(uI);
          for (const II of yI) LI.has(II) || (LI.add(II), GI.push(...XI((0, AI.m)(II))))
        }
        GI.length > 0 && (0, KI.b)(GI, II)
      }
    }({
      ...eI(38909).e,
      fetchFile: XI.d,
      canPlay: II => !!aI.Howler.codecs(II)
    })
  },
  38933: (II, LI, eI) => {
    eI.d(LI, {
      e: () => pI,
      f: () => BI,
      i: () => JI
    });
    var AI = eI(1615),
      XI = eI(7735);
    const aI = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      KI = .08,
      SI = .1,
      fI = 30;
    let GI = null,
      uI = !1,
      yI = null,
      TI = null,
      HI = !1,
      vI = !1;

    function cI(II) {
      return Math.min(2e4, II.sampleRate / 2)
    }

    function JI(II) {
      HI = II, hI()
    }

    function BI(II) {
      II !== vI && (0, AI.q)("audio") && (0, AI.l)("audio", "lava: muffle " + (II ? "on" : "off")), vI = II, hI()
    }

    function hI() {
      const II = vI ? "lava" : HI ? "water" : null;
      if (II === yI) return;
      const {
        ctx: LI,
        masterGain: eI
      } = XI.howlerOutput;
      if (!LI || !eI) return yI = null, void((0, AI.q)("audio") && (0, AI.l)("audio", `muffle: no audio output yet, not muffled (${null!==II&&void 0!==II?II:"out"})`));
      yI = II, null !== TI && (clearTimeout(TI), TI = null), GI && GI.context === LI && uI || (GI = LI.createBiquadFilter(), GI.type = "lowpass", GI.Q.value = aI[null !== II && void 0 !== II ? II : "water"].q, uI = !1);
      const {
        frequency: JI,
        Q: BI
      } = GI, hI = LI.currentTime;
      if (JI.cancelScheduledValues(hI), II) {
        const {
          hz: XI,
          q: SI
        } = aI[II];
        return uI ? (JI.setValueAtTime(JI.value, hI), BI.cancelScheduledValues(hI), BI.setValueAtTime(BI.value, hI), BI.linearRampToValueAtTime(SI, hI + KI)) : (JI.setValueAtTime(cI(LI), hI), BI.cancelScheduledValues(hI), BI.setValueAtTime(SI, hI), GI.connect(LI.destination), eI.connect(GI), dI(eI, LI.destination), uI = !0, (0, AI.q)("audio") && (0, AI.l)("audio", `${II}: low-pass in the graph (context ${LI.state}, ${LI.sampleRate} Hz)`)), void JI.exponentialRampToValueAtTime(XI, hI + KI)
      }
      JI.setValueAtTime(JI.value, hI), JI.exponentialRampToValueAtTime(cI(LI), hI + SI), TI = setTimeout(zI, 1e3 * SI + fI)
    }

    function pI() {
      HI = !1, vI = !1, yI = null, null !== TI && (clearTimeout(TI), TI = null), zI()
    }

    function zI() {
      if (TI = null, !uI || !GI) return;
      uI = !1;
      const {
        masterGain: II
      } = XI.howlerOutput, LI = GI.context;
      II && II.context === LI && (II.connect(LI.destination), dI(II, GI)), GI.disconnect(), (0, AI.q)("audio") && (0, AI.l)("audio", "muffle: low-pass out of the graph")
    }

    function dI(II, LI) {
      try {
        II.disconnect(LI)
      } catch {}
    }(0, XI.whenAudioOutput)((function() {
      (HI || vI) && hI()
    }))
  },
  38941: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => AI
    });
    class AI {
      constructor(II) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setMultiplierType(II, LI) {
        var eI;
        this.multipliers[II] = LI, null === (eI = this._onUpdate) || void 0 === eI || eI.call(this)
      }
      removeMultiplier(II) {
        var LI;
        delete this.multipliers[II], null === (LI = this._onUpdate) || void 0 === LI || LI.call(this)
      }
      getMultiplierType(II) {
        return this.multipliers[II]
      }
      getTotalMultipliedVal() {
        let II = 1;
        for (const LI in this.multipliers) II *= this.multipliers[LI];
        return II
      }
    }
    class XI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setBooleanType(II, LI) {
        const eI = this._getTotalBooleanVal();
        this.booleans[II] = !!LI;
        const AI = this.getTotalBooleanVal();
        var XI;
        AI !== eI && (null === (XI = this._onUpdate) || void 0 === XI || XI.call(this, AI, this.booleans));
        return AI
      }
      removeBoolean(II) {
        const LI = this._getTotalBooleanVal();
        delete this.booleans[II];
        const eI = this._getTotalBooleanVal();
        var AI;
        null !== eI && eI !== LI && (null === (AI = this._onUpdate) || void 0 === AI || AI.call(this, eI, this.booleans));
        return null !== eI && void 0 !== eI && eI
      }
      getBooleanType(II) {
        return this.booleans[II]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var II;
        null === (II = this._onUpdate) || void 0 === II || II.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class aI extends XI {
      getTotalBooleanVal() {
        const II = this._getTotalBooleanVal();
        if (null === II) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return II
      }
      _getTotalBooleanVal() {
        let II = !1,
          LI = !1;
        for (const eI in this.booleans) II = !0, LI ||= this.booleans[eI];
        return II ? LI : null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);