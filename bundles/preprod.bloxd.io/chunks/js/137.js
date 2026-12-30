export const id = 137;
export const ids = [135, 137, 138];
export const modules = {
  39471: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      countDecodesAs: () => em,
      decodedAudio: () => Fm
    });
    var am = Qm(6644),
      Xm = Qm(1117),
      Om = Qm(8598);
    const nm = Om.Howler,
      gm = new Map;
    let Ym = 0;
    const cm = {
        song: 0,
        sound: 0
      },
      Km = new WeakMap,
      ym = new WeakSet;

    function em(mm, xm) {
      return Km.set(mm, xm), mm
    }

    function Fm() {
      return {
        bytes: Ym,
        songsDecoded: cm.song,
        soundsDecoded: cm.sound
      }
    }

    function bm(mm) {
      if (ym.has(mm)) return;
      ym.add(mm);
      const xm = 1 === mm.decodeAudioData.length,
        Qm = mm.decodeAudioData.bind(mm);
      mm.decodeAudioData = (mm, am, Xm) => {
        const Om = mm => {
          const xm = nm._howls.filter((mm => "loaded" !== mm._state));
          try {
            null === am || void 0 === am || am(mm)
          } finally {
            const Qm = xm.find((mm => "loaded" === mm._state));
            void 0 !== Qm && "string" === typeof Qm._src && function(mm, xm, Qm) {
              var am, Xm;
              const Om = Qm.length * Qm.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                nm = Km.get(mm);
              Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
                bytes: Om,
                songBuffer: Vm(mm) ? Qm : null
              }), void 0 !== nm && cm[nm]++
            }(Qm, Qm._src, mm)
          }
          return mm
        };
        if (!xm) return Qm(mm, Om, Xm);
        const ym = Qm(mm).then(Om);
        return ym.catch((mm => {
          null === Xm || void 0 === Xm || Xm(mm)
        })), ym
      }
    }

    function Vm(mm) {
      return "song" === Km.get(mm) && (0, Xm.i)("userAgentData" in navigator, navigator.userAgent)
    }(0, am.g)(Fm);
    const Dm = Om.Howl.prototype,
      um = Dm.init;
    Dm.init = function(mm) {
      return Om.Howler.volume(), nm.ctx && bm(nm.ctx), um.call(this, mm)
    };
    const Pm = Dm.unload;
    Dm.unload = function() {
      const mm = this._src,
        xm = Pm.call(this);
      if ("string" !== typeof mm) return xm;
      const Qm = gm.get(mm);
      return void 0 !== Qm && function(mm) {
        return !nm._howls.some((xm => xm._src === mm || "string" === typeof xm._src && mm.indexOf(xm._src) >= 0))
      }(mm) && (gm.delete(mm), Ym -= Qm.bytes, null !== Qm.songBuffer && function(mm) {
        const {
          port1: xm,
          port2: Qm
        } = new MessageChannel;
        try {
          for (let Qm = 0; Qm < mm.numberOfChannels; Qm++) {
            const am = mm.getChannelData(Qm).buffer;
            xm.postMessage(am, [am])
          }
        } catch (am) {
          console.warn("A stopped song's memory waits for the garbage collector:", am)
        } finally {
          xm.close(), Qm.close()
        }
      }(Qm.songBuffer)), xm
    };
    const tm = Dm._cleanBuffer;
    Dm._cleanBuffer = function(mm) {
      const xm = mm.bufferSource,
        Qm = tm.call(this, mm);
      return xm && Vm(this) && (xm.buffer = null), Qm
    }
  },
  14101: (mm, xm, Qm) => {
    async function am(mm) {
      const xm = await fetch(mm, {
        priority: "low"
      });
      if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
      const Qm = xm.body.getReader();
      for (; !(await Qm.read()).done;);
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  8598: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      Howl: () => Xm.Howl,
      Howler: () => Xm.Howler,
      howlerOutput: () => Ym,
      howlerResumed: () => km,
      musicOutput: () => Jm,
      readyAudioContext: () => Sm,
      resumeHowler: () => Zm,
      whenAudioOutput: () => Dm
    });
    var am, Xm = Qm(8603),
      Om = Qm(1139),
      nm = Qm(7856);
    const gm = Xm.Howler,
      Ym = gm;

    function cm() {
      var mm, xm;
      if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
      const Qm = navigator.audioSession;
      let am;
      "auto" === (null === Qm || void 0 === Qm ? void 0 : Qm.type) && (Qm.type = "ambient");
      try {
        am = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Xm = am.createGain();
      Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
    }
    gm._mobileUnloaded = !0;
    const Km = gm.volume.bind(Xm.Howler);
    gm.volume = function() {
      return cm(), Km(...arguments)
    };
    const ym = gm.mute.bind(Xm.Howler);
    gm.mute = mm => (cm(), ym(mm));
    const em = Xm.Howl.prototype,
      Fm = em.init;
    em.init = function(mm) {
      return cm(), Fm.call(this, mm)
    };
    let bm = [];
    const Vm = gm._setup;

    function Dm(mm) {
      gm.ctx && gm.masterGain ? mm() : bm.push(mm)
    }

    function um() {
      for (; gm._html5AudioPool.length < gm.html5PoolSize;) {
        const mm = new Audio;
        mm._unlocked = !0, gm._releaseHtml5Audio(mm)
      }
      for (const xm of gm._howls)
        if (!xm._webAudio)
          for (const Qm of xm._getSoundIds()) {
            var mm;
            const am = null === (mm = xm._soundById(Qm)) || void 0 === mm ? void 0 : mm._node;
            am && !am._unlocked && (am._unlocked = !0, am.load())
          }
    }
    gm._setup = function() {
      if (null === Vm || void 0 === Vm || Vm.call(this), gm.ctx && gm.masterGain && bm.length > 0) {
        const xm = bm;
        bm = [];
        for (const Qm of xm) try {
          Qm()
        } catch (mm) {
          console.error("Audio output waiter failed", mm)
        }
      }
    }, (0, nm.h)() && (gm._unlockAudio = () => {
      const mm = gm.ctx;
      if (gm._audioUnlocked || !mm) return;
      gm.autoUnlock = !1;
      const xm = mm.createBuffer(1, 1, 22050);
      gm._scratchBuffer = xm;
      const Qm = new AbortController;
      let am = "afterPaint";
      const Xm = () => {
          var am;
          if (gm._audioUnlocked) return;
          null === (am = gm._autoResume) || void 0 === am || am.call(gm);
          const Xm = mm.createBufferSource();
          Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
            Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
            for (const mm of gm._howls) mm._emit("unlock")
          }
        },
        Ym = () => {
          um(), Xm()
        },
        cm = xm => {
          if (um(), "inTap" === am) {
            if ("running" === mm.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Xm()
          } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
            am = "inTap", Xm()
          })))
        };
      for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
        capture: !0,
        signal: Qm.signal
      });
      for (const Om of nm.b) document.addEventListener(Om, cm, {
        capture: !0,
        signal: Qm.signal
      })
    });
    let Pm = 0;
    const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);

    function Jm() {
      Sm();
      const {
        ctx: mm,
        masterGain: xm
      } = gm;
      return mm && xm ? {
        ctx: mm,
        destination: xm,
        holdAwake: mm => {
          var xm, Qm;
          (Pm += mm ? 1 : -1, mm) ? null === (xm = gm._autoResume) || void 0 === xm || xm.call(gm): null === (Qm = gm._autoSuspend) || void 0 === Qm || Qm.call(gm)
        },
        sleep: () => {
          var xm;
          if (Pm > 0 || "suspending" === gm.state || "running" !== mm.state) return;
          Am(), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm);
          const Qm = gm._suspendTimer;
          if (null === Qm || void 0 === Qm) return;
          clearTimeout(Qm), gm._suspendTimer = null, gm.state = "suspending";
          const am = () => {
            var mm, xm;
            (gm.state = "suspended", gm._resumeAfterSuspend) && (delete gm._resumeAfterSuspend, null === (mm = gm._autoResume) || void 0 === mm || mm.call(gm), null === (xm = gm._autoSuspend) || void 0 === xm || xm.call(gm))
          };
          mm.suspend().then(am, am)
        },
        wake: Zm
      } : null
    }

    function Am() {
      gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
    }

    function Zm() {
      const mm = gm.ctx;
      if (mm && "running" !== mm.state) {
        if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
        Am(), mm.resume().then(om, (() => {}))
      }
    }

    function km() {
      "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
    }

    function om() {
      var mm;
      gm.state = "running";
      for (const xm of gm._howls) xm._emit("resume");
      null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
    }

    function Sm() {
      var mm;
      (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
    }
    tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
      console.error("Button click sound failed to load", mm)
    }))
  },
  14123: (mm, xm, Qm) => {
    function am(mm, xm) {
      let {
        afterJoin: Qm,
        joining: am,
        idle: Xm,
        fetchFile: Om,
        bQ: nm = () => !1
      } = xm;
      const gm = xm => {
        xm >= mm.length || nm() || Qm((() => {
          Xm((() => {
            nm() || (am() ? gm(xm) : Om(mm[xm]).catch((() => {})).finally((() => {
              gm(xm + 1)
            })))
          }))
        }))
      };
      gm(0)
    }
    Qm.d(xm, {
      d: () => am
    })
  },
  14132: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => Om,
      l: () => Xm
    });
    class am {
      constructor(mm) {
        this.maxMs = mm, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(mm) {
        this.entered(), "settled" === this.phase ? mm() : this.waiters.push(mm)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const mm = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (mm > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), mm);
        else {
          this.phase = "settled";
          for (const mm of this.waiters.splice(0)) try {
            mm()
          } catch (xm) {
            console.error("A wait for the join's chunks failed", xm)
          }
        }
      }
    }
    const Xm = new am(8e3),
      Om = new am(6e4);

    function nm() {
      Xm.chunkArrived(), Om.chunkArrived()
    }

    function gm() {
      Xm.worldReset(), Om.worldReset()
    }
  },
  39477: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    const am = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  14127: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => Fm,
      h: () => bm
    });
    var am = Qm(16),
      Xm = Qm(1238),
      Om = Qm(14132),
      nm = Qm(23),
      gm = Qm(922);

    function Ym(mm, xm, Qm) {
      const am = Qm => {
          (0, Xm.b)(xm(), (() => {
            "inGame" === xm() ? mm.whenSettled(Qm) : Qm()
          }))
        },
        Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
          if ("inGame" !== xm)
            for (const Qm of mm.left()) am(Qm);
          else mm.entered()
        }));
      return {
        wait: {
          afterJoin: am,
          joining: () => {
            const Qm = xm();
            return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
          },
          idle: Qm
        },
        settledIdle: (mm, xm) => {
          let Xm = null,
            Om = !1;
          return am((() => {
            Om || (Xm = Qm(mm, xm))
          })), () => {
            var mm;
            Om = !0, null === (mm = Xm) || void 0 === mm || mm()
          }
        },
        stop: () => {
          nm.k.unsubscribe(Om)
        }
      }
    }
    const cm = () => am.e.get("gameState"),
      Km = Ym(Om.j, cm, gm.d),
      ym = Ym(Om.l, cm, gm.d),
      em = Km.wait,
      Fm = ym.wait,
      bm = ym.settledIdle
  },
  14111: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      e: () => Ym
    });
    var am = Qm(14117),
      Xm = Qm(14101),
      Om = Qm(8598),
      nm = Qm(14123);

    function gm(mm, xm) {
      return mm.find((mm => {
        var Qm;
        const am = null === (Qm = /\.([^.]+)$/.exec(mm.split("?", 1)[0])) || void 0 === Qm ? void 0 : Qm[1];
        return void 0 !== am && xm(am.toLowerCase())
      }))
    }
    const Ym = function(mm) {
      const xm = new Set,
        Qm = new Set,
        Xm = xm => xm.flatMap((xm => {
          const Qm = gm((0, am.s)(xm).src, mm.canPlay);
          return void 0 === Qm ? [] : [Qm]
        }));
      return Om => {
        var gm;
        const Ym = (0, am.h)(Om),
          cm = [];
        xm.has(Ym) || (xm.add(Ym), cm.push(...Xm((0, am.l)(Ym).filter((mm => mm !== Om)))));
        const [Km, ym] = null !== (gm = [...am.d].find((mm => {
          let [, xm] = mm;
          return xm.includes(Ym)
        }))) && void 0 !== gm ? gm : [void 0, []];
        if (void 0 !== Km && !Qm.has(Km)) {
          Qm.add(Km);
          for (const mm of ym) xm.has(mm) || (xm.add(mm), cm.push(...Xm((0, am.l)(mm))))
        }
        cm.length > 0 && (0, nm.d)(cm, mm)
      }
    }({
      ...Qm(14127).d,
      fetchFile: Xm.b,
      canPlay: mm => !!Om.Howler.codecs(mm)
    })
  },
  39485: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => tm,
      f: () => um,
      i: () => Dm
    });
    var am = Qm(2338),
      Xm = Qm(8598);
    const Om = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      nm = .08,
      gm = .1,
      Ym = 30;
    let cm = null,
      Km = !1,
      ym = null,
      em = null,
      Fm = !1,
      bm = !1;

    function Vm(mm) {
      return Math.min(2e4, mm.sampleRate / 2)
    }

    function Dm(mm) {
      Fm = mm, Pm()
    }

    function um(mm) {
      mm !== bm && (0, am.o)("audio") && (0, am.j)("audio", "lava: muffle " + (mm ? "on" : "off")), bm = mm, Pm()
    }

    function Pm() {
      const mm = bm ? "lava" : Fm ? "water" : null;
      if (mm === ym) return;
      const {
        ctx: xm,
        masterGain: Qm
      } = Xm.howlerOutput;
      if (!xm || !Qm) return ym = null, void((0, am.o)("audio") && (0, am.j)("audio", `muffle: no audio output yet, not muffled (${null!==mm&&void 0!==mm?mm:"out"})`));
      ym = mm, null !== em && (clearTimeout(em), em = null), cm && cm.context === xm && Km || (cm = xm.createBiquadFilter(), cm.type = "lowpass", cm.Q.value = Om[null !== mm && void 0 !== mm ? mm : "water"].q, Km = !1);
      const {
        frequency: Dm,
        Q: um
      } = cm, Pm = xm.currentTime;
      if (Dm.cancelScheduledValues(Pm), mm) {
        const {
          hz: Xm,
          q: gm
        } = Om[mm];
        return Km ? (Dm.setValueAtTime(Dm.value, Pm), um.cancelScheduledValues(Pm), um.setValueAtTime(um.value, Pm), um.linearRampToValueAtTime(gm, Pm + nm)) : (Dm.setValueAtTime(Vm(xm), Pm), um.cancelScheduledValues(Pm), um.setValueAtTime(gm, Pm), cm.connect(xm.destination), Qm.connect(cm), Am(Qm, xm.destination), Km = !0, (0, am.o)("audio") && (0, am.j)("audio", `${mm}: low-pass in the graph (context ${xm.state}, ${xm.sampleRate} Hz)`)), void Dm.exponentialRampToValueAtTime(Xm, Pm + nm)
      }
      Dm.setValueAtTime(Dm.value, Pm), Dm.exponentialRampToValueAtTime(Vm(xm), Pm + gm), em = setTimeout(Jm, 1e3 * gm + Ym)
    }

    function tm() {
      Fm = !1, bm = !1, ym = null, null !== em && (clearTimeout(em), em = null), Jm()
    }

    function Jm() {
      if (em = null, !Km || !cm) return;
      Km = !1;
      const {
        masterGain: mm
      } = Xm.howlerOutput, xm = cm.context;
      mm && mm.context === xm && (mm.connect(xm.destination), Am(mm, cm)), cm.disconnect(), (0, am.o)("audio") && (0, am.j)("audio", "muffle: low-pass out of the graph")
    }

    function Am(mm, xm) {
      try {
        mm.disconnect(xm)
      } catch {}
    }(0, Xm.whenAudioOutput)((function() {
      (Fm || bm) && Pm()
    }))
  },
  39491: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      e: () => am
    });
    class am {
      constructor(mm) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = mm
      }
      setMultiplierType(mm, xm) {
        var Qm;
        this.multipliers[mm] = xm, null === (Qm = this._onUpdate) || void 0 === Qm || Qm.call(this)
      }
      removeMultiplier(mm) {
        var xm;
        delete this.multipliers[mm], null === (xm = this._onUpdate) || void 0 === xm || xm.call(this)
      }
      getMultiplierType(mm) {
        return this.multipliers[mm]
      }
      getTotalMultipliedVal() {
        let mm = 1;
        for (const xm in this.multipliers) mm *= this.multipliers[xm];
        return mm
      }
    }
    class Xm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = mm
      }
      setBooleanType(mm, xm) {
        const Qm = this._getTotalBooleanVal();
        this.booleans[mm] = !!xm;
        const am = this.getTotalBooleanVal();
        var Xm;
        am !== Qm && (null === (Xm = this._onUpdate) || void 0 === Xm || Xm.call(this, am, this.booleans));
        return am
      }
      removeBoolean(mm) {
        const xm = this._getTotalBooleanVal();
        delete this.booleans[mm];
        const Qm = this._getTotalBooleanVal();
        var am;
        null !== Qm && Qm !== xm && (null === (am = this._onUpdate) || void 0 === am || am.call(this, Qm, this.booleans));
        return null !== Qm && void 0 !== Qm && Qm
      }
      getBooleanType(mm) {
        return this.booleans[mm]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var mm;
        null === (mm = this._onUpdate) || void 0 === mm || mm.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Om extends Xm {
      getTotalBooleanVal() {
        const mm = this._getTotalBooleanVal();
        if (null === mm) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return mm
      }
      _getTotalBooleanVal() {
        let mm = !1,
          xm = !1;
        for (const Qm in this.booleans) mm = !0, xm ||= this.booleans[Qm];
        return mm ? xm : null
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);