export const id = 137;
export const ids = [135, 137, 138];
export const modules = {
  39736: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      countDecodesAs: () => nC,
      decodedAudio: () => MC
    });
    var IC = zC(6785),
      wC = zC(1224),
      cC = zC(8789);
    const gC = cC.Howler,
      yC = new Map;
    let kC = 0;
    const GC = {
        song: 0,
        sound: 0
      },
      vC = new WeakMap,
      pC = new WeakSet;

    function nC(CC, FC) {
      return vC.set(CC, FC), CC
    }

    function MC() {
      return {
        bytes: kC,
        songsDecoded: GC.song,
        soundsDecoded: GC.sound
      }
    }

    function NC(CC) {
      if (pC.has(CC)) return;
      pC.add(CC);
      const FC = 1 === CC.decodeAudioData.length,
        zC = CC.decodeAudioData.bind(CC);
      CC.decodeAudioData = (CC, IC, wC) => {
        const cC = CC => {
          const FC = gC._howls.filter((CC => "loaded" !== CC._state));
          try {
            null === IC || void 0 === IC || IC(CC)
          } finally {
            const zC = FC.find((CC => "loaded" === CC._state));
            void 0 !== zC && "string" === typeof zC._src && iC(zC, zC._src, CC)
          }
          return CC
        };
        if (!FC) return zC(CC, cC, wC);
        const yC = zC(CC).then(cC);
        return yC.catch((CC => {
          null === wC || void 0 === wC || wC(CC)
        })), yC
      }
    }

    function iC(CC, FC, zC) {
      var IC, wC;
      const cC = zC.length * zC.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
        gC = vC.get(CC);
      kC += cC - (null !== (IC = null === (wC = yC.get(FC)) || void 0 === wC ? void 0 : wC.bytes) && void 0 !== IC ? IC : 0), yC.set(FC, {
        bytes: cC,
        songBuffer: tC(CC) ? zC : null
      }), void 0 !== gC && GC[gC]++
    }

    function tC(CC) {
      return "song" === vC.get(CC) && (0, wC.n)("userAgentData" in navigator, navigator.userAgent)
    }

    function JC(CC) {
      const {
        port1: FC,
        port2: zC
      } = new MessageChannel;
      try {
        for (let zC = 0; zC < CC.numberOfChannels; zC++) {
          const IC = CC.getChannelData(zC).buffer;
          FC.postMessage(IC, [IC])
        }
      } catch (IC) {
        console.warn("A stopped song's memory waits for the garbage collector:", IC)
      } finally {
        FC.close(), zC.close()
      }
    }

    function fC(CC) {
      return !gC._howls.some((FC => FC._src === CC || "string" === typeof FC._src && CC.indexOf(FC._src) >= 0))
    }(0, IC.d)(MC);
    const UC = cC.Howl.prototype,
      SC = UC.init;
    UC.init = function(CC) {
      return cC.Howler.volume(), gC.ctx && NC(gC.ctx), SC.call(this, CC)
    };
    const PC = UC.unload;
    UC.unload = function() {
      const CC = this._src,
        FC = PC.call(this);
      if ("string" !== typeof CC) return FC;
      const zC = yC.get(CC);
      return void 0 !== zC && fC(CC) && (yC.delete(CC), kC -= zC.bytes, null !== zC.songBuffer && JC(zC.songBuffer)), FC
    };
    const WC = UC._cleanBuffer;
    UC._cleanBuffer = function(CC) {
      const FC = CC.bufferSource,
        zC = WC.call(this, CC);
      return FC && tC(this) && (FC.buffer = null), zC
    }
  },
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
  39738: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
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
  39740: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => UC,
      d: () => JC,
      e: () => tC
    });
    var IC = zC(2370),
      wC = zC(8789);
    const cC = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      gC = .08,
      yC = .1,
      kC = 30;
    let GC = null,
      vC = !1,
      pC = null,
      nC = null,
      MC = !1,
      NC = !1;

    function iC(CC) {
      return Math.min(2e4, CC.sampleRate / 2)
    }

    function tC(CC) {
      MC = CC, fC()
    }

    function JC(CC) {
      CC !== NC && (0, IC.o)("audio") && (0, IC.l)("audio", "lava: muffle " + (CC ? "on" : "off")), NC = CC, fC()
    }

    function fC() {
      const CC = NC ? "lava" : MC ? "water" : null;
      if (CC === pC) return;
      const {
        ctx: FC,
        masterGain: zC
      } = wC.howlerOutput;
      if (!FC || !zC) return pC = null, void((0, IC.o)("audio") && (0, IC.l)("audio", `muffle: no audio output yet, not muffled (${null!==CC&&void 0!==CC?CC:"out"})`));
      pC = CC, null !== nC && (clearTimeout(nC), nC = null), GC && GC.context === FC && vC || (GC = FC.createBiquadFilter(), GC.type = "lowpass", GC.Q.value = cC[null !== CC && void 0 !== CC ? CC : "water"].q, vC = !1);
      const {
        frequency: tC,
        Q: JC
      } = GC, fC = FC.currentTime;
      if (tC.cancelScheduledValues(fC), CC) {
        const {
          hz: wC,
          q: yC
        } = cC[CC];
        return vC ? (tC.setValueAtTime(tC.value, fC), JC.cancelScheduledValues(fC), JC.setValueAtTime(JC.value, fC), JC.linearRampToValueAtTime(yC, fC + gC)) : (tC.setValueAtTime(iC(FC), fC), JC.cancelScheduledValues(fC), JC.setValueAtTime(yC, fC), GC.connect(FC.destination), zC.connect(GC), PC(zC, FC.destination), vC = !0, (0, IC.o)("audio") && (0, IC.l)("audio", `${CC}: low-pass in the graph (context ${FC.state}, ${FC.sampleRate} Hz)`)), void tC.exponentialRampToValueAtTime(wC, fC + gC)
      }
      tC.setValueAtTime(tC.value, fC), tC.exponentialRampToValueAtTime(iC(FC), fC + yC), nC = setTimeout(SC, 1e3 * yC + kC)
    }

    function UC() {
      MC = !1, NC = !1, pC = null, null !== nC && (clearTimeout(nC), nC = null), SC()
    }

    function SC() {
      if (nC = null, !vC || !GC) return;
      vC = !1;
      const {
        masterGain: CC
      } = wC.howlerOutput, FC = GC.context;
      CC && CC.context === FC && (CC.connect(FC.destination), PC(CC, GC)), GC.disconnect(), (0, IC.o)("audio") && (0, IC.l)("audio", "muffle: low-pass out of the graph")
    }

    function PC(CC, FC) {
      try {
        CC.disconnect(FC)
      } catch {}
    }(0, wC.whenAudioOutput)((function() {
      (MC || NC) && fC()
    }))
  },
  39748: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => IC
    });
    class IC {
      constructor(CC) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = CC
      }
      setMultiplierType(CC, FC) {
        var zC;
        this.multipliers[CC] = FC, null === (zC = this._onUpdate) || void 0 === zC || zC.call(this)
      }
      removeMultiplier(CC) {
        var FC;
        delete this.multipliers[CC], null === (FC = this._onUpdate) || void 0 === FC || FC.call(this)
      }
      getMultiplierType(CC) {
        return this.multipliers[CC]
      }
      getTotalMultipliedVal() {
        let CC = 1;
        for (const FC in this.multipliers) CC *= this.multipliers[FC];
        return CC
      }
    }
    class wC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = CC
      }
      setBooleanType(CC, FC) {
        const zC = this._getTotalBooleanVal();
        this.booleans[CC] = !!FC;
        const IC = this.getTotalBooleanVal();
        var wC;
        IC !== zC && (null === (wC = this._onUpdate) || void 0 === wC || wC.call(this, IC, this.booleans));
        return IC
      }
      removeBoolean(CC) {
        const FC = this._getTotalBooleanVal();
        delete this.booleans[CC];
        const zC = this._getTotalBooleanVal();
        var IC;
        null !== zC && zC !== FC && (null === (IC = this._onUpdate) || void 0 === IC || IC.call(this, zC, this.booleans));
        return null !== zC && void 0 !== zC && zC
      }
      getBooleanType(CC) {
        return this.booleans[CC]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var CC;
        null === (CC = this._onUpdate) || void 0 === CC || CC.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class cC extends wC {
      getTotalBooleanVal() {
        const CC = this._getTotalBooleanVal();
        if (null === CC) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return CC
      }
      _getTotalBooleanVal() {
        let CC = !1,
          FC = !1;
        for (const zC in this.booleans) CC = !0, FC ||= this.booleans[zC];
        return CC ? FC : null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);