export const id = 131;
export const ids = [128, 130, 131];
export const modules = {
  38974: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      countDecodesAs: () => rF,
      decodedAudio: () => AF
    });
    var EF = yF(5995),
      VF = yF(7838);
    const UF = VF.Howler,
      ZF = new Map;
    let pF = 0;
    const uF = {
        song: 0,
        sound: 0
      },
      HF = new WeakMap,
      NF = new WeakSet;

    function rF(FF, LF) {
      return HF.set(FF, LF), FF
    }

    function AF() {
      return {
        bytes: pF,
        songsDecoded: uF.song,
        soundsDecoded: uF.sound
      }
    }

    function CF(FF) {
      if (NF.has(FF)) return;
      NF.add(FF);
      const LF = 1 === FF.decodeAudioData.length,
        yF = FF.decodeAudioData.bind(FF);
      FF.decodeAudioData = (FF, EF, VF) => {
        const NF = FF => {
          const LF = UF._howls.filter((FF => "loaded" !== FF._state));
          try {
            null === EF || void 0 === EF || EF(FF)
          } finally {
            const yF = LF.find((FF => "loaded" === FF._state));
            void 0 !== yF && "string" === typeof yF._src && function(FF, LF, yF) {
              var EF;
              pF += yF - (null !== (EF = ZF.get(LF)) && void 0 !== EF ? EF : 0), ZF.set(LF, yF);
              const VF = HF.get(FF);
              void 0 !== VF && uF[VF]++
            }(yF, yF._src, FF.length * FF.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return FF
        };
        if (!LF) return yF(FF, NF, VF);
        const rF = yF(FF).then(NF);
        return rF.catch((FF => {
          null === VF || void 0 === VF || VF(FF)
        })), rF
      }
    }(0, EF.g)(AF);
    const JF = VF.Howl.prototype,
      GF = JF.init;
    JF.init = function(FF) {
      return VF.Howler.volume(), UF.ctx && CF(UF.ctx), GF.call(this, FF)
    };
    const eF = JF.unload;
    JF.unload = function() {
      const FF = this._src,
        LF = eF.call(this);
      if ("string" !== typeof FF) return LF;
      const yF = ZF.get(FF);
      return void 0 !== yF && function(FF) {
        return !UF._howls.some((LF => LF._src === FF || "string" === typeof LF._src && FF.indexOf(LF._src) >= 0))
      }(FF) && (ZF.delete(FF), pF -= yF), LF
    }
  },
  39009: (FF, LF, yF) => {
    async function EF(FF) {
      const LF = await fetch(FF, {
        priority: "low"
      });
      if (!LF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${LF.status}`);
      const yF = LF.body.getReader();
      for (; !(await yF.read()).done;);
    }
    yF.d(LF, {
      b: () => EF
    })
  },
  7838: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      Howl: () => VF.Howl,
      Howler: () => VF.Howler,
      howlerOutput: () => uF,
      howlerResumed: () => RF,
      musicOutput: () => MF,
      readyAudioContext: () => gF,
      resumeHowler: () => aF,
      whenAudioOutput: () => eF
    });
    var EF, VF = yF(7840),
      UF = yF(1084),
      ZF = yF(7188);
    const pF = VF.Howler,
      uF = pF;

    function HF() {
      var FF, LF;
      if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
      const yF = navigator.audioSession;
      let EF;
      "auto" === (null === yF || void 0 === yF ? void 0 : yF.type) && (yF.type = "ambient");
      try {
        EF = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const VF = EF.createGain();
      VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
    }
    pF._mobileUnloaded = !0;
    const NF = pF.volume.bind(VF.Howler);
    pF.volume = function() {
      return HF(), NF(...arguments)
    };
    const rF = pF.mute.bind(VF.Howler);
    pF.mute = FF => (HF(), rF(FF));
    const AF = VF.Howl.prototype,
      CF = AF.init;
    AF.init = function(FF) {
      return HF(), CF.call(this, FF)
    };
    let JF = [];
    const GF = pF._setup;

    function eF(FF) {
      pF.ctx && pF.masterGain ? FF() : JF.push(FF)
    }

    function bF() {
      for (; pF._html5AudioPool.length < pF.html5PoolSize;) {
        const FF = new Audio;
        FF._unlocked = !0, pF._releaseHtml5Audio(FF)
      }
      for (const LF of pF._howls)
        if (!LF._webAudio)
          for (const yF of LF._getSoundIds()) {
            var FF;
            const EF = null === (FF = LF._soundById(yF)) || void 0 === FF ? void 0 : FF._node;
            EF && !EF._unlocked && (EF._unlocked = !0, EF.load())
          }
    }
    pF._setup = function() {
      if (null === GF || void 0 === GF || GF.call(this), pF.ctx && pF.masterGain && JF.length > 0) {
        const LF = JF;
        JF = [];
        for (const yF of LF) try {
          yF()
        } catch (FF) {
          console.error("Audio output waiter failed", FF)
        }
      }
    }, (0, ZF.j)() && (pF._unlockAudio = () => {
      const FF = pF.ctx;
      if (pF._audioUnlocked || !FF) return;
      pF.autoUnlock = !1;
      const LF = FF.createBuffer(1, 1, 22050);
      pF._scratchBuffer = LF;
      const yF = new AbortController;
      let EF = "afterPaint";
      const VF = () => {
          var EF;
          if (pF._audioUnlocked) return;
          null === (EF = pF._autoResume) || void 0 === EF || EF.call(pF);
          const VF = FF.createBufferSource();
          VF.buffer = LF, VF.connect(FF.destination), VF.start(0), FF.resume().catch((() => {})), VF.onended = () => {
            VF.disconnect(0), pF._audioUnlocked = !0, yF.abort();
            for (const FF of pF._howls) FF._emit("unlock")
          }
        },
        uF = () => {
          bF(), VF()
        },
        HF = LF => {
          if (bF(), "inTap" === EF) {
            if ("running" === FF.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), VF()
          } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
            EF = "inTap", VF()
          })))
        };
      for (const UF of ["touchstart", "touchend"]) document.addEventListener(UF, uF, {
        capture: !0,
        signal: yF.signal
      });
      for (const UF of ZF.c) document.addEventListener(UF, HF, {
        capture: !0,
        signal: yF.signal
      })
    });
    let vF = 0;
    const QF = null === (EF = pF._autoSuspend) || void 0 === EF ? void 0 : EF.bind(VF.Howler);

    function MF() {
      gF();
      const {
        ctx: FF,
        masterGain: LF
      } = pF;
      return FF && LF ? {
        ctx: FF,
        destination: LF,
        holdAwake: FF => {
          var LF, yF;
          (vF += FF ? 1 : -1, FF) ? null === (LF = pF._autoResume) || void 0 === LF || LF.call(pF): null === (yF = pF._autoSuspend) || void 0 === yF || yF.call(pF)
        },
        sleep: () => {
          var LF;
          if (vF > 0 || "suspending" === pF.state || "running" !== FF.state) return;
          wF(), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF);
          const yF = pF._suspendTimer;
          if (null === yF || void 0 === yF) return;
          clearTimeout(yF), pF._suspendTimer = null, pF.state = "suspending";
          const EF = () => {
            var FF, LF;
            (pF.state = "suspended", pF._resumeAfterSuspend) && (delete pF._resumeAfterSuspend, null === (FF = pF._autoResume) || void 0 === FF || FF.call(pF), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF))
          };
          FF.suspend().then(EF, EF)
        },
        wake: aF
      } : null
    }

    function wF() {
      pF._suspendTimer && (clearTimeout(pF._suspendTimer), pF._suspendTimer = null)
    }

    function aF() {
      const FF = pF.ctx;
      if (FF && "running" !== FF.state) {
        if ("suspending" === pF.state) return pF._resumeAfterSuspend = !0, void FF.resume().catch((() => {}));
        wF(), FF.resume().then(qF, (() => {}))
      }
    }

    function RF() {
      "suspending" !== pF.state ? qF() : pF._resumeAfterSuspend = !0
    }

    function qF() {
      var FF;
      pF.state = "running";
      for (const LF of pF._howls) LF._emit("resume");
      null === (FF = pF._autoSuspend) || void 0 === FF || FF.call(pF)
    }

    function gF() {
      var FF;
      (pF.volume(), pF.ctx && pF.autoUnlock) && (null === (FF = pF._unlockAudio) || void 0 === FF || FF.call(pF))
    }
    QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
      console.error("Button click sound failed to load", FF)
    }))
  },
  38987: (FF, LF, yF) => {
    function EF(FF, LF) {
      let {
        afterJoin: yF,
        joining: EF,
        idle: VF,
        fetchFile: UF,
        hL: ZF = () => !1
      } = LF;
      const pF = LF => {
        LF >= FF.length || ZF() || yF((() => {
          VF((() => {
            ZF() || (EF() ? pF(LF) : UF(FF[LF]).catch((() => {})).finally((() => {
              pF(LF + 1)
            })))
          }))
        }))
      };
      pF(0)
    }
    yF.d(LF, {
      d: () => EF
    })
  },
  38998: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => ZF,
      h: () => UF,
      i: () => VF
    });
    class EF {
      constructor(FF) {
        this.maxMs = FF, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(FF) {
        this.entered(), "settled" === this.phase ? FF() : this.waiters.push(FF)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const FF = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (FF > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), FF);
        else {
          this.phase = "settled";
          for (const FF of this.waiters.splice(0)) try {
            FF()
          } catch (LF) {
            console.error("A wait for the join's chunks failed", LF)
          }
        }
      }
    }
    const VF = new EF(8e3),
      UF = new EF(6e4);

    function ZF() {
      VF.chunkArrived(), UF.chunkArrived()
    }

    function pF() {
      VF.worldReset(), UF.worldReset()
    }
  },
  38979: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38995: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      g: () => CF,
      h: () => JF
    });
    var EF = yF(15),
      VF = yF(1209),
      UF = yF(38998),
      ZF = yF(22),
      pF = yF(894);

    function uF(FF, LF, yF) {
      const EF = yF => {
          (0, VF.c)(LF(), (() => {
            "inGame" === LF() ? FF.whenSettled(yF) : yF()
          }))
        },
        UF = ZF.j.subscribe("appManagerUpdated|gameState", (LF => {
          if ("inGame" !== LF)
            for (const yF of FF.left()) EF(yF);
          else FF.entered()
        }));
      return {
        wait: {
          afterJoin: EF,
          joining: () => {
            const yF = LF();
            return (0, VF.d)(yF) || "inGame" === yF && !FF.settled
          },
          idle: yF
        },
        settledIdle: (FF, LF) => {
          let VF = null,
            UF = !1;
          return EF((() => {
            UF || (VF = yF(FF, LF))
          })), () => {
            var FF;
            UF = !0, null === (FF = VF) || void 0 === FF || FF()
          }
        },
        stop: () => {
          ZF.j.unsubscribe(UF)
        }
      }
    }
    const HF = () => EF.b.get("gameState"),
      NF = uF(UF.h, HF, pF.i),
      rF = uF(UF.i, HF, pF.i),
      AF = NF.wait,
      CF = rF.wait,
      JF = rF.settledIdle
  },
  39002: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(13462),
      VF = yF(39009),
      UF = yF(7838),
      ZF = yF(38987);
    const pF = function(FF) {
      const LF = new Set,
        yF = new Set,
        VF = LF => LF.flatMap((LF => {
          const yF = (VF = (0, EF.q)(LF).src, UF = FF.canPlay, VF.find((FF => {
            var LF;
            const yF = null === (LF = /\.([^.]+)$/.exec(FF.split("?", 1)[0])) || void 0 === LF ? void 0 : LF[1];
            return void 0 !== yF && UF(yF.toLowerCase())
          })));
          var VF, UF;
          return void 0 === yF ? [] : [yF]
        }));
      return UF => {
        var pF;
        const uF = (0, EF.g)(UF),
          HF = [];
        LF.has(uF) || (LF.add(uF), HF.push(...VF((0, EF.i)(uF).filter((FF => FF !== UF)))));
        const [NF, rF] = null !== (pF = [...EF.d].find((FF => {
          let [, LF] = FF;
          return LF.includes(uF)
        }))) && void 0 !== pF ? pF : [void 0, []];
        if (void 0 !== NF && !yF.has(NF)) {
          yF.add(NF);
          for (const FF of rF) LF.has(FF) || (LF.add(FF), HF.push(...VF((0, EF.i)(FF))))
        }
        HF.length > 0 && (0, ZF.d)(HF, FF)
      }
    }({
      ...yF(38995).e,
      fetchFile: VF.b,
      canPlay: FF => !!UF.Howler.codecs(FF)
    })
  },
  39011: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => QF,
      g: () => bF,
      h: () => eF
    });
    var EF = yF(1669),
      VF = yF(7838);
    const UF = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      ZF = .08,
      pF = .1,
      uF = 30;
    let HF = null,
      NF = !1,
      rF = null,
      AF = null,
      CF = !1,
      JF = !1;

    function GF(FF) {
      return Math.min(2e4, FF.sampleRate / 2)
    }

    function eF(FF) {
      CF = FF, vF()
    }

    function bF(FF) {
      FF !== JF && (0, EF.o)("audio") && (0, EF.i)("audio", "lava: muffle " + (FF ? "on" : "off")), JF = FF, vF()
    }

    function vF() {
      const FF = JF ? "lava" : CF ? "water" : null;
      if (FF === rF) return;
      const {
        ctx: LF,
        masterGain: yF
      } = VF.howlerOutput;
      if (!LF || !yF) return rF = null, void((0, EF.o)("audio") && (0, EF.i)("audio", `muffle: no audio output yet, not muffled (${null!==FF&&void 0!==FF?FF:"out"})`));
      rF = FF, null !== AF && (clearTimeout(AF), AF = null), HF && HF.context === LF && NF || (HF = LF.createBiquadFilter(), HF.type = "lowpass", HF.Q.value = UF[null !== FF && void 0 !== FF ? FF : "water"].q, NF = !1);
      const {
        frequency: eF,
        Q: bF
      } = HF, vF = LF.currentTime;
      if (eF.cancelScheduledValues(vF), FF) {
        const {
          hz: VF,
          q: pF
        } = UF[FF];
        return NF ? (eF.setValueAtTime(eF.value, vF), bF.cancelScheduledValues(vF), bF.setValueAtTime(bF.value, vF), bF.linearRampToValueAtTime(pF, vF + ZF)) : (eF.setValueAtTime(GF(LF), vF), bF.cancelScheduledValues(vF), bF.setValueAtTime(pF, vF), HF.connect(LF.destination), yF.connect(HF), wF(yF, LF.destination), NF = !0, (0, EF.o)("audio") && (0, EF.i)("audio", `${FF}: low-pass in the graph (context ${LF.state}, ${LF.sampleRate} Hz)`)), void eF.exponentialRampToValueAtTime(VF, vF + ZF)
      }
      eF.setValueAtTime(eF.value, vF), eF.exponentialRampToValueAtTime(GF(LF), vF + pF), AF = setTimeout(MF, 1e3 * pF + uF)
    }

    function QF() {
      CF = !1, JF = !1, rF = null, null !== AF && (clearTimeout(AF), AF = null), MF()
    }

    function MF() {
      if (AF = null, !NF || !HF) return;
      NF = !1;
      const {
        masterGain: FF
      } = VF.howlerOutput, LF = HF.context;
      FF && FF.context === LF && (FF.connect(LF.destination), wF(FF, HF)), HF.disconnect(), (0, EF.o)("audio") && (0, EF.i)("audio", "muffle: low-pass out of the graph")
    }

    function wF(FF, LF) {
      try {
        FF.disconnect(LF)
      } catch {}
    }(0, VF.whenAudioOutput)((function() {
      (CF || JF) && vF()
    }))
  },
  39019: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => EF
    });
    class EF {
      constructor(FF) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setMultiplierType(FF, LF) {
        var yF;
        this.multipliers[FF] = LF, null === (yF = this._onUpdate) || void 0 === yF || yF.call(this)
      }
      removeMultiplier(FF) {
        var LF;
        delete this.multipliers[FF], null === (LF = this._onUpdate) || void 0 === LF || LF.call(this)
      }
      getMultiplierType(FF) {
        return this.multipliers[FF]
      }
      getTotalMultipliedVal() {
        let FF = 1;
        for (const LF in this.multipliers) FF *= this.multipliers[LF];
        return FF
      }
    }
    class VF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = FF
      }
      setBooleanType(FF, LF) {
        const yF = this._getTotalBooleanVal();
        this.booleans[FF] = !!LF;
        const EF = this.getTotalBooleanVal();
        var VF;
        EF !== yF && (null === (VF = this._onUpdate) || void 0 === VF || VF.call(this, EF, this.booleans));
        return EF
      }
      removeBoolean(FF) {
        const LF = this._getTotalBooleanVal();
        delete this.booleans[FF];
        const yF = this._getTotalBooleanVal();
        var EF;
        null !== yF && yF !== LF && (null === (EF = this._onUpdate) || void 0 === EF || EF.call(this, yF, this.booleans));
        return null !== yF && void 0 !== yF && yF
      }
      getBooleanType(FF) {
        return this.booleans[FF]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var FF;
        null === (FF = this._onUpdate) || void 0 === FF || FF.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class UF extends VF {
      getTotalBooleanVal() {
        const FF = this._getTotalBooleanVal();
        if (null === FF) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return FF
      }
      _getTotalBooleanVal() {
        let FF = !1,
          LF = !1;
        for (const yF in this.booleans) FF = !0, LF ||= this.booleans[yF];
        return FF ? LF : null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);