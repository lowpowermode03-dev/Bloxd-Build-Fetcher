export const id = 136;
export const ids = [134, 136, 137];
export const modules = {
  39766: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      countDecodesAs: () => bm,
      decodedAudio: () => am
    });
    var dm = Um(6573),
      xm = Um(1116),
      Am = Um(8652);
    const Dm = Am.Howler,
      Bm = new Map;
    let Pm = 0;
    const Lm = {
        song: 0,
        sound: 0
      },
      Fm = new WeakMap,
      hm = new WeakSet;

    function bm(mm, Hm) {
      return Fm.set(mm, Hm), mm
    }

    function am() {
      return {
        bytes: Pm,
        songsDecoded: Lm.song,
        soundsDecoded: Lm.sound
      }
    }

    function km(mm) {
      if (hm.has(mm)) return;
      hm.add(mm);
      const Hm = 1 === mm.decodeAudioData.length,
        Um = mm.decodeAudioData.bind(mm);
      mm.decodeAudioData = (mm, dm, xm) => {
        const Am = mm => {
          const Hm = Dm._howls.filter((mm => "loaded" !== mm._state));
          try {
            null === dm || void 0 === dm || dm(mm)
          } finally {
            const Um = Hm.find((mm => "loaded" === mm._state));
            void 0 !== Um && "string" === typeof Um._src && function(mm, Hm, Um) {
              var dm, xm;
              const Am = Um.length * Um.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                Dm = Fm.get(mm);
              Pm += Am - (null !== (dm = null === (xm = Bm.get(Hm)) || void 0 === xm ? void 0 : xm.bytes) && void 0 !== dm ? dm : 0), Bm.set(Hm, {
                bytes: Am,
                songBuffer: Rm(mm) ? Um : null
              }), void 0 !== Dm && Lm[Dm]++
            }(Um, Um._src, mm)
          }
          return mm
        };
        if (!Hm) return Um(mm, Am, xm);
        const hm = Um(mm).then(Am);
        return hm.catch((mm => {
          null === xm || void 0 === xm || xm(mm)
        })), hm
      }
    }

    function Rm(mm) {
      return "song" === Fm.get(mm) && (0, xm.j)("userAgentData" in navigator, navigator.userAgent)
    }(0, dm.g)(am);
    const lm = Am.Howl.prototype,
      Im = lm.init;
    lm.init = function(mm) {
      return Am.Howler.volume(), Dm.ctx && km(Dm.ctx), Im.call(this, mm)
    };
    const Nm = lm.unload;
    lm.unload = function() {
      const mm = this._src,
        Hm = Nm.call(this);
      if ("string" !== typeof mm) return Hm;
      const Um = Bm.get(mm);
      return void 0 !== Um && function(mm) {
        return !Dm._howls.some((Hm => Hm._src === mm || "string" === typeof Hm._src && mm.indexOf(Hm._src) >= 0))
      }(mm) && (Bm.delete(mm), Pm -= Um.bytes, null !== Um.songBuffer && function(mm) {
        const {
          port1: Hm,
          port2: Um
        } = new MessageChannel;
        try {
          for (let Um = 0; Um < mm.numberOfChannels; Um++) {
            const dm = mm.getChannelData(Um).buffer;
            Hm.postMessage(dm, [dm])
          }
        } catch (dm) {
          console.warn("A stopped song's memory waits for the garbage collector:", dm)
        } finally {
          Hm.close(), Um.close()
        }
      }(Um.songBuffer)), Hm
    };
    const sm = lm._cleanBuffer;
    lm._cleanBuffer = function(mm) {
      const Hm = mm.bufferSource,
        Um = sm.call(this, mm);
      return Hm && Rm(this) && (Hm.buffer = null), Um
    }
  },
  14203: (mm, Hm, Um) => {
    async function dm(mm) {
      const Hm = await fetch(mm, {
        priority: "low"
      });
      if (!Hm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${Hm.status}`);
      const Um = Hm.body.getReader();
      for (; !(await Um.read()).done;);
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  8652: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Howl: () => xm.Howl,
      Howler: () => xm.Howler,
      howlerOutput: () => Pm,
      howlerResumed: () => Qm,
      musicOutput: () => pm,
      readyAudioContext: () => cm,
      resumeHowler: () => Km,
      whenAudioOutput: () => lm
    });
    var dm, xm = Um(8656),
      Am = Um(1147),
      Dm = Um(7851);
    const Bm = xm.Howler,
      Pm = Bm;

    function Lm() {
      var mm, Hm;
      if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
      const Um = navigator.audioSession;
      let dm;
      "auto" === (null === Um || void 0 === Um ? void 0 : Um.type) && (Um.type = "ambient");
      try {
        dm = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xm = dm.createGain();
      xm.gain.setValueAtTime(Bm._muted ? 0 : null !== (mm = Bm._volume) && void 0 !== mm ? mm : 1, dm.currentTime), xm.connect(dm.destination), Bm.ctx = dm, Bm.masterGain = xm, null === (Hm = Bm._setup) || void 0 === Hm || Hm.call(Bm)
    }
    Bm._mobileUnloaded = !0;
    const Fm = Bm.volume.bind(xm.Howler);
    Bm.volume = function() {
      return Lm(), Fm(...arguments)
    };
    const hm = Bm.mute.bind(xm.Howler);
    Bm.mute = mm => (Lm(), hm(mm));
    const bm = xm.Howl.prototype,
      am = bm.init;
    bm.init = function(mm) {
      return Lm(), am.call(this, mm)
    };
    let km = [];
    const Rm = Bm._setup;

    function lm(mm) {
      Bm.ctx && Bm.masterGain ? mm() : km.push(mm)
    }

    function Im() {
      for (; Bm._html5AudioPool.length < Bm.html5PoolSize;) {
        const mm = new Audio;
        mm._unlocked = !0, Bm._releaseHtml5Audio(mm)
      }
      for (const Hm of Bm._howls)
        if (!Hm._webAudio)
          for (const Um of Hm._getSoundIds()) {
            var mm;
            const dm = null === (mm = Hm._soundById(Um)) || void 0 === mm ? void 0 : mm._node;
            dm && !dm._unlocked && (dm._unlocked = !0, dm.load())
          }
    }
    Bm._setup = function() {
      if (null === Rm || void 0 === Rm || Rm.call(this), Bm.ctx && Bm.masterGain && km.length > 0) {
        const Hm = km;
        km = [];
        for (const Um of Hm) try {
          Um()
        } catch (mm) {
          console.error("Audio output waiter failed", mm)
        }
      }
    }, (0, Dm.i)() && (Bm._unlockAudio = () => {
      const mm = Bm.ctx;
      if (Bm._audioUnlocked || !mm) return;
      Bm.autoUnlock = !1;
      const Hm = mm.createBuffer(1, 1, 22050);
      Bm._scratchBuffer = Hm;
      const Um = new AbortController;
      let dm = "afterPaint";
      const xm = () => {
          var dm;
          if (Bm._audioUnlocked) return;
          null === (dm = Bm._autoResume) || void 0 === dm || dm.call(Bm);
          const xm = mm.createBufferSource();
          xm.buffer = Hm, xm.connect(mm.destination), xm.start(0), mm.resume().catch((() => {})), xm.onended = () => {
            xm.disconnect(0), Bm._audioUnlocked = !0, Um.abort();
            for (const mm of Bm._howls) mm._emit("unlock")
          }
        },
        Pm = () => {
          Im(), xm()
        },
        Lm = Hm => {
          if (Im(), "inTap" === dm) {
            if ("running" === mm.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xm()
          } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
            dm = "inTap", xm()
          })))
        };
      for (const Am of ["touchstart", "touchend"]) document.addEventListener(Am, Pm, {
        capture: !0,
        signal: Um.signal
      });
      for (const Am of Dm.c) document.addEventListener(Am, Lm, {
        capture: !0,
        signal: Um.signal
      })
    });
    let Nm = 0;
    const sm = null === (dm = Bm._autoSuspend) || void 0 === dm ? void 0 : dm.bind(xm.Howler);

    function pm() {
      cm();
      const {
        ctx: mm,
        masterGain: Hm
      } = Bm;
      return mm && Hm ? {
        ctx: mm,
        destination: Hm,
        holdAwake: mm => {
          var Hm, Um;
          (Nm += mm ? 1 : -1, mm) ? null === (Hm = Bm._autoResume) || void 0 === Hm || Hm.call(Bm): null === (Um = Bm._autoSuspend) || void 0 === Um || Um.call(Bm)
        },
        sleep: () => {
          var Hm;
          if (Nm > 0 || "suspending" === Bm.state || "running" !== mm.state) return;
          Mm(), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm);
          const Um = Bm._suspendTimer;
          if (null === Um || void 0 === Um) return;
          clearTimeout(Um), Bm._suspendTimer = null, Bm.state = "suspending";
          const dm = () => {
            var mm, Hm;
            (Bm.state = "suspended", Bm._resumeAfterSuspend) && (delete Bm._resumeAfterSuspend, null === (mm = Bm._autoResume) || void 0 === mm || mm.call(Bm), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm))
          };
          mm.suspend().then(dm, dm)
        },
        wake: Km
      } : null
    }

    function Mm() {
      Bm._suspendTimer && (clearTimeout(Bm._suspendTimer), Bm._suspendTimer = null)
    }

    function Km() {
      const mm = Bm.ctx;
      if (mm && "running" !== mm.state) {
        if ("suspending" === Bm.state) return Bm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
        Mm(), mm.resume().then(qm, (() => {}))
      }
    }

    function Qm() {
      "suspending" !== Bm.state ? qm() : Bm._resumeAfterSuspend = !0
    }

    function qm() {
      var mm;
      Bm.state = "running";
      for (const Hm of Bm._howls) Hm._emit("resume");
      null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
    }

    function cm() {
      var mm;
      (Bm.volume(), Bm.ctx && Bm.autoUnlock) && (null === (mm = Bm._unlockAudio) || void 0 === mm || mm.call(Bm))
    }
    sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
      console.error("Button click sound failed to load", mm)
    }))
  },
  14225: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      let {
        afterJoin: Um,
        joining: dm,
        idle: xm,
        fetchFile: Am,
        Pm: Dm = () => !1
      } = Hm;
      const Bm = Hm => {
        Hm >= mm.length || Dm() || Um((() => {
          xm((() => {
            Dm() || (dm() ? Bm(Hm) : Am(mm[Hm]).catch((() => {})).finally((() => {
              Bm(Hm + 1)
            })))
          }))
        }))
      };
      Bm(0)
    }
    Um.d(Hm, {
      e: () => dm
    })
  },
  14238: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      e: () => Dm,
      f: () => Am,
      g: () => xm
    });
    class dm {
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
          } catch (Hm) {
            console.error("A wait for the join's chunks failed", Hm)
          }
        }
      }
    }
    const xm = new dm(8e3),
      Am = new dm(6e4);

    function Dm() {
      xm.chunkArrived(), Am.chunkArrived()
    }

    function Bm() {
      xm.worldReset(), Am.worldReset()
    }
  },
  39775: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  14233: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      g: () => am,
      h: () => km
    });
    var dm = Um(14),
      xm = Um(1229),
      Am = Um(14238),
      Dm = Um(17),
      Bm = Um(930);

    function Pm(mm, Hm, Um) {
      const dm = Um => {
          (0, xm.e)(Hm(), (() => {
            "inGame" === Hm() ? mm.whenSettled(Um) : Um()
          }))
        },
        Am = Dm.l.subscribe("appManagerUpdated|gameState", (Hm => {
          if ("inGame" !== Hm)
            for (const Um of mm.left()) dm(Um);
          else mm.entered()
        }));
      return {
        wait: {
          afterJoin: dm,
          joining: () => {
            const Um = Hm();
            return (0, xm.h)(Um) || "inGame" === Um && !mm.settled
          },
          idle: Um
        },
        settledIdle: (mm, Hm) => {
          let xm = null,
            Am = !1;
          return dm((() => {
            Am || (xm = Um(mm, Hm))
          })), () => {
            var mm;
            Am = !0, null === (mm = xm) || void 0 === mm || mm()
          }
        },
        stop: () => {
          Dm.l.unsubscribe(Am)
        }
      }
    }
    const Lm = () => dm.d.get("gameState"),
      Fm = Pm(Am.f, Lm, Bm.e),
      hm = Pm(Am.g, Lm, Bm.e),
      bm = Fm.wait,
      am = hm.wait,
      km = hm.settledIdle
  },
  14215: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm
    });
    var dm = Um(14223),
      xm = Um(14203),
      Am = Um(8652),
      Dm = Um(14225);

    function Bm(mm, Hm) {
      return mm.find((mm => {
        var Um;
        const dm = null === (Um = /\.([^.]+)$/.exec(mm.split("?", 1)[0])) || void 0 === Um ? void 0 : Um[1];
        return void 0 !== dm && Hm(dm.toLowerCase())
      }))
    }
    const Pm = function(mm) {
      const Hm = new Set,
        Um = new Set,
        xm = Hm => Hm.flatMap((Hm => {
          const Um = Bm((0, dm.u)(Hm).src, mm.canPlay);
          return void 0 === Um ? [] : [Um]
        }));
      return Am => {
        var Bm;
        const Pm = (0, dm.i)(Am),
          Lm = [];
        Hm.has(Pm) || (Hm.add(Pm), Lm.push(...xm((0, dm.l)(Pm).filter((mm => mm !== Am)))));
        const [Fm, hm] = null !== (Bm = [...dm.b].find((mm => {
          let [, Hm] = mm;
          return Hm.includes(Pm)
        }))) && void 0 !== Bm ? Bm : [void 0, []];
        if (void 0 !== Fm && !Um.has(Fm)) {
          Um.add(Fm);
          for (const mm of hm) Hm.has(mm) || (Hm.add(mm), Lm.push(...xm((0, dm.l)(mm))))
        }
        Lm.length > 0 && (0, Dm.e)(Lm, mm)
      }
    }({
      ...Um(14233).e,
      fetchFile: xm.c,
      canPlay: mm => !!Am.Howler.codecs(mm)
    })
  },
  39778: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => sm,
      e: () => Im,
      h: () => lm
    });
    var dm = Um(2342),
      xm = Um(8652);
    const Am = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      Dm = .08,
      Bm = .1,
      Pm = 30;
    let Lm = null,
      Fm = !1,
      hm = null,
      bm = null,
      am = !1,
      km = !1;

    function Rm(mm) {
      return Math.min(2e4, mm.sampleRate / 2)
    }

    function lm(mm) {
      am = mm, Nm()
    }

    function Im(mm) {
      mm !== km && (0, dm.q)("audio") && (0, dm.j)("audio", "lava: muffle " + (mm ? "on" : "off")), km = mm, Nm()
    }

    function Nm() {
      const mm = km ? "lava" : am ? "water" : null;
      if (mm === hm) return;
      const {
        ctx: Hm,
        masterGain: Um
      } = xm.howlerOutput;
      if (!Hm || !Um) return hm = null, void((0, dm.q)("audio") && (0, dm.j)("audio", `muffle: no audio output yet, not muffled (${null!==mm&&void 0!==mm?mm:"out"})`));
      hm = mm, null !== bm && (clearTimeout(bm), bm = null), Lm && Lm.context === Hm && Fm || (Lm = Hm.createBiquadFilter(), Lm.type = "lowpass", Lm.Q.value = Am[null !== mm && void 0 !== mm ? mm : "water"].q, Fm = !1);
      const {
        frequency: lm,
        Q: Im
      } = Lm, Nm = Hm.currentTime;
      if (lm.cancelScheduledValues(Nm), mm) {
        const {
          hz: xm,
          q: Bm
        } = Am[mm];
        return Fm ? (lm.setValueAtTime(lm.value, Nm), Im.cancelScheduledValues(Nm), Im.setValueAtTime(Im.value, Nm), Im.linearRampToValueAtTime(Bm, Nm + Dm)) : (lm.setValueAtTime(Rm(Hm), Nm), Im.cancelScheduledValues(Nm), Im.setValueAtTime(Bm, Nm), Lm.connect(Hm.destination), Um.connect(Lm), Mm(Um, Hm.destination), Fm = !0, (0, dm.q)("audio") && (0, dm.j)("audio", `${mm}: low-pass in the graph (context ${Hm.state}, ${Hm.sampleRate} Hz)`)), void lm.exponentialRampToValueAtTime(xm, Nm + Dm)
      }
      lm.setValueAtTime(lm.value, Nm), lm.exponentialRampToValueAtTime(Rm(Hm), Nm + Bm), bm = setTimeout(pm, 1e3 * Bm + Pm)
    }

    function sm() {
      am = !1, km = !1, hm = null, null !== bm && (clearTimeout(bm), bm = null), pm()
    }

    function pm() {
      if (bm = null, !Fm || !Lm) return;
      Fm = !1;
      const {
        masterGain: mm
      } = xm.howlerOutput, Hm = Lm.context;
      mm && mm.context === Hm && (mm.connect(Hm.destination), Mm(mm, Lm)), Lm.disconnect(), (0, dm.q)("audio") && (0, dm.j)("audio", "muffle: low-pass out of the graph")
    }

    function Mm(mm, Hm) {
      try {
        mm.disconnect(Hm)
      } catch {}
    }(0, xm.whenAudioOutput)((function() {
      (am || km) && Nm()
    }))
  },
  39786: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am,
      h: () => dm
    });
    class dm {
      constructor(mm) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = mm
      }
      setMultiplierType(mm, Hm) {
        var Um;
        this.multipliers[mm] = Hm, null === (Um = this._onUpdate) || void 0 === Um || Um.call(this)
      }
      removeMultiplier(mm) {
        var Hm;
        delete this.multipliers[mm], null === (Hm = this._onUpdate) || void 0 === Hm || Hm.call(this)
      }
      getMultiplierType(mm) {
        return this.multipliers[mm]
      }
      getTotalMultipliedVal() {
        let mm = 1;
        for (const Hm in this.multipliers) mm *= this.multipliers[Hm];
        return mm
      }
    }
    class xm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = mm
      }
      setBooleanType(mm, Hm) {
        const Um = this._getTotalBooleanVal();
        this.booleans[mm] = !!Hm;
        const dm = this.getTotalBooleanVal();
        var xm;
        dm !== Um && (null === (xm = this._onUpdate) || void 0 === xm || xm.call(this, dm, this.booleans));
        return dm
      }
      removeBoolean(mm) {
        const Hm = this._getTotalBooleanVal();
        delete this.booleans[mm];
        const Um = this._getTotalBooleanVal();
        var dm;
        null !== Um && Um !== Hm && (null === (dm = this._onUpdate) || void 0 === dm || dm.call(this, Um, this.booleans));
        return null !== Um && void 0 !== Um && Um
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
    class Am extends xm {
      getTotalBooleanVal() {
        const mm = this._getTotalBooleanVal();
        if (null === mm) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return mm
      }
      _getTotalBooleanVal() {
        let mm = !1,
          Hm = !1;
        for (const Um in this.booleans) mm = !0, Hm ||= this.booleans[Um];
        return mm ? Hm : null
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);