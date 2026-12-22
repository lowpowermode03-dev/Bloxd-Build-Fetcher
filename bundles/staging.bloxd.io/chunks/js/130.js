export const id = 130;
export const ids = [128, 130];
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);