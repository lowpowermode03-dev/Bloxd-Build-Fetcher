export const id = 136;
export const ids = [134, 136, 137];
export const modules = {
  39517: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      countDecodesAs: () => vK,
      decodedAudio: () => sK
    });
    var pK = iK(6608),
      aK = iK(1112),
      AK = iK(8708);
    const XK = AK.Howler,
      VK = new Map;
    let rK = 0;
    const QK = {
        song: 0,
        sound: 0
      },
      WK = new WeakMap,
      UK = new WeakSet;

    function vK(KK, wK) {
      return WK.set(KK, wK), KK
    }

    function sK() {
      return {
        bytes: rK,
        songsDecoded: QK.song,
        soundsDecoded: QK.sound
      }
    }

    function jK(KK) {
      if (UK.has(KK)) return;
      UK.add(KK);
      const wK = 1 === KK.decodeAudioData.length,
        iK = KK.decodeAudioData.bind(KK);
      KK.decodeAudioData = (KK, pK, aK) => {
        const AK = KK => {
          const wK = XK._howls.filter((KK => "loaded" !== KK._state));
          try {
            null === pK || void 0 === pK || pK(KK)
          } finally {
            const iK = wK.find((KK => "loaded" === KK._state));
            void 0 !== iK && "string" === typeof iK._src && function(KK, wK, iK) {
              var pK, aK;
              const AK = iK.length * iK.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                XK = WK.get(KK);
              rK += AK - (null !== (pK = null === (aK = VK.get(wK)) || void 0 === aK ? void 0 : aK.bytes) && void 0 !== pK ? pK : 0), VK.set(wK, {
                bytes: AK,
                songBuffer: tK(KK) ? iK : null
              }), void 0 !== XK && QK[XK]++
            }(iK, iK._src, KK)
          }
          return KK
        };
        if (!wK) return iK(KK, AK, aK);
        const UK = iK(KK).then(AK);
        return UK.catch((KK => {
          null === aK || void 0 === aK || aK(KK)
        })), UK
      }
    }

    function tK(KK) {
      return "song" === WK.get(KK) && (0, aK.n)("userAgentData" in navigator, navigator.userAgent)
    }(0, pK.f)(sK);
    const RK = AK.Howl.prototype,
      cK = RK.init;
    RK.init = function(KK) {
      return AK.Howler.volume(), XK.ctx && jK(XK.ctx), cK.call(this, KK)
    };
    const PK = RK.unload;
    RK.unload = function() {
      const KK = this._src,
        wK = PK.call(this);
      if ("string" !== typeof KK) return wK;
      const iK = VK.get(KK);
      return void 0 !== iK && function(KK) {
        return !XK._howls.some((wK => wK._src === KK || "string" === typeof wK._src && KK.indexOf(wK._src) >= 0))
      }(KK) && (VK.delete(KK), rK -= iK.bytes, null !== iK.songBuffer && function(KK) {
        const {
          port1: wK,
          port2: iK
        } = new MessageChannel;
        try {
          for (let iK = 0; iK < KK.numberOfChannels; iK++) {
            const pK = KK.getChannelData(iK).buffer;
            wK.postMessage(pK, [pK])
          }
        } catch (pK) {
          console.warn("A stopped song's memory waits for the garbage collector:", pK)
        } finally {
          wK.close(), iK.close()
        }
      }(iK.songBuffer)), wK
    };
    const uK = RK._cleanBuffer;
    RK._cleanBuffer = function(KK) {
      const wK = KK.bufferSource,
        iK = uK.call(this, KK);
      return wK && tK(this) && (wK.buffer = null), iK
    }
  },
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
  39526: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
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
  39535: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => uK,
      d: () => cK,
      h: () => RK
    });
    var pK = iK(2373),
      aK = iK(8708);
    const AK = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      XK = .08,
      VK = .1,
      rK = 30;
    let QK = null,
      WK = !1,
      UK = null,
      vK = null,
      sK = !1,
      jK = !1;

    function tK(KK) {
      return Math.min(2e4, KK.sampleRate / 2)
    }

    function RK(KK) {
      sK = KK, PK()
    }

    function cK(KK) {
      KK !== jK && (0, pK.p)("audio") && (0, pK.l)("audio", "lava: muffle " + (KK ? "on" : "off")), jK = KK, PK()
    }

    function PK() {
      const KK = jK ? "lava" : sK ? "water" : null;
      if (KK === UK) return;
      const {
        ctx: wK,
        masterGain: iK
      } = aK.howlerOutput;
      if (!wK || !iK) return UK = null, void((0, pK.p)("audio") && (0, pK.l)("audio", `muffle: no audio output yet, not muffled (${null!==KK&&void 0!==KK?KK:"out"})`));
      UK = KK, null !== vK && (clearTimeout(vK), vK = null), QK && QK.context === wK && WK || (QK = wK.createBiquadFilter(), QK.type = "lowpass", QK.Q.value = AK[null !== KK && void 0 !== KK ? KK : "water"].q, WK = !1);
      const {
        frequency: RK,
        Q: cK
      } = QK, PK = wK.currentTime;
      if (RK.cancelScheduledValues(PK), KK) {
        const {
          hz: aK,
          q: VK
        } = AK[KK];
        return WK ? (RK.setValueAtTime(RK.value, PK), cK.cancelScheduledValues(PK), cK.setValueAtTime(cK.value, PK), cK.linearRampToValueAtTime(VK, PK + XK)) : (RK.setValueAtTime(tK(wK), PK), cK.cancelScheduledValues(PK), cK.setValueAtTime(VK, PK), QK.connect(wK.destination), iK.connect(QK), qK(iK, wK.destination), WK = !0, (0, pK.p)("audio") && (0, pK.l)("audio", `${KK}: low-pass in the graph (context ${wK.state}, ${wK.sampleRate} Hz)`)), void RK.exponentialRampToValueAtTime(aK, PK + XK)
      }
      RK.setValueAtTime(RK.value, PK), RK.exponentialRampToValueAtTime(tK(wK), PK + VK), vK = setTimeout(YK, 1e3 * VK + rK)
    }

    function uK() {
      sK = !1, jK = !1, UK = null, null !== vK && (clearTimeout(vK), vK = null), YK()
    }

    function YK() {
      if (vK = null, !WK || !QK) return;
      WK = !1;
      const {
        masterGain: KK
      } = aK.howlerOutput, wK = QK.context;
      KK && KK.context === wK && (KK.connect(wK.destination), qK(KK, QK)), QK.disconnect(), (0, pK.p)("audio") && (0, pK.l)("audio", "muffle: low-pass out of the graph")
    }

    function qK(KK, wK) {
      try {
        KK.disconnect(wK)
      } catch {}
    }(0, aK.whenAudioOutput)((function() {
      (sK || jK) && PK()
    }))
  },
  39542: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      h: () => pK
    });
    class pK {
      constructor(KK) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = KK
      }
      setMultiplierType(KK, wK) {
        var iK;
        this.multipliers[KK] = wK, null === (iK = this._onUpdate) || void 0 === iK || iK.call(this)
      }
      removeMultiplier(KK) {
        var wK;
        delete this.multipliers[KK], null === (wK = this._onUpdate) || void 0 === wK || wK.call(this)
      }
      getMultiplierType(KK) {
        return this.multipliers[KK]
      }
      getTotalMultipliedVal() {
        let KK = 1;
        for (const wK in this.multipliers) KK *= this.multipliers[wK];
        return KK
      }
    }
    class aK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = KK
      }
      setBooleanType(KK, wK) {
        const iK = this._getTotalBooleanVal();
        this.booleans[KK] = !!wK;
        const pK = this.getTotalBooleanVal();
        var aK;
        pK !== iK && (null === (aK = this._onUpdate) || void 0 === aK || aK.call(this, pK, this.booleans));
        return pK
      }
      removeBoolean(KK) {
        const wK = this._getTotalBooleanVal();
        delete this.booleans[KK];
        const iK = this._getTotalBooleanVal();
        var pK;
        null !== iK && iK !== wK && (null === (pK = this._onUpdate) || void 0 === pK || pK.call(this, iK, this.booleans));
        return null !== iK && void 0 !== iK && iK
      }
      getBooleanType(KK) {
        return this.booleans[KK]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var KK;
        null === (KK = this._onUpdate) || void 0 === KK || KK.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class AK extends aK {
      getTotalBooleanVal() {
        const KK = this._getTotalBooleanVal();
        if (null === KK) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return KK
      }
      _getTotalBooleanVal() {
        let KK = !1,
          wK = !1;
        for (const iK in this.booleans) KK = !0, wK ||= this.booleans[iK];
        return KK ? wK : null
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);