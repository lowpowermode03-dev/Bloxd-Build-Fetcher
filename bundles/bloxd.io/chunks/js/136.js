export const id = 136;
export const ids = [133, 135, 136];
export const modules = {
  39007: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      countDecodesAs: () => Si,
      decodedAudio: () => Pi
    });
    var ei = Ui(6310),
      Ri = Ui(8195);
    const Wi = Ri.Howler,
      mi = new Map;
    let li = 0;
    const Gi = {
        song: 0,
        sound: 0
      },
      Ii = new WeakMap,
      vi = new WeakSet;

    function Si(ii, ui) {
      return Ii.set(ii, ui), ii
    }

    function Pi() {
      return {
        bytes: li,
        songsDecoded: Gi.song,
        soundsDecoded: Gi.sound
      }
    }

    function Di(ii) {
      if (vi.has(ii)) return;
      vi.add(ii);
      const ui = 1 === ii.decodeAudioData.length,
        Ui = ii.decodeAudioData.bind(ii);
      ii.decodeAudioData = (ii, ei, Ri) => {
        const vi = ii => {
          const ui = Wi._howls.filter((ii => "loaded" !== ii._state));
          try {
            null === ei || void 0 === ei || ei(ii)
          } finally {
            const Ui = ui.find((ii => "loaded" === ii._state));
            void 0 !== Ui && "string" === typeof Ui._src && function(ii, ui, Ui) {
              var ei;
              li += Ui - (null !== (ei = mi.get(ui)) && void 0 !== ei ? ei : 0), mi.set(ui, Ui);
              const Ri = Ii.get(ii);
              void 0 !== Ri && Gi[Ri]++
            }(Ui, Ui._src, ii.length * ii.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ii
        };
        if (!ui) return Ui(ii, vi, Ri);
        const Si = Ui(ii).then(vi);
        return Si.catch((ii => {
          null === Ri || void 0 === Ri || Ri(ii)
        })), Si
      }
    }(0, ei.g)(Pi);
    const Zi = Ri.Howl.prototype,
      Xi = Zi.init;
    Zi.init = function(ii) {
      return Ri.Howler.volume(), Wi.ctx && Di(Wi.ctx), Xi.call(this, ii)
    };
    const Qi = Zi.unload;
    Zi.unload = function() {
      const ii = this._src,
        ui = Qi.call(this);
      if ("string" !== typeof ii) return ui;
      const Ui = mi.get(ii);
      return void 0 !== Ui && function(ii) {
        return !Wi._howls.some((ui => ui._src === ii || "string" === typeof ui._src && ii.indexOf(ui._src) >= 0))
      }(ii) && (mi.delete(ii), li -= Ui), ui
    }
  },
  39037: (ii, ui, Ui) => {
    async function ei(ii) {
      const ui = await fetch(ii, {
        priority: "low"
      });
      if (!ui.ok) throw new Error(`Fetching ${ii} failed: HTTP ${ui.status}`);
      const Ui = ui.body.getReader();
      for (; !(await Ui.read()).done;);
    }
    Ui.d(ui, {
      c: () => ei
    })
  },
  8195: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      Howl: () => Ri.Howl,
      Howler: () => Ri.Howler,
      howlerOutput: () => Gi,
      howlerResumed: () => Ti,
      musicOutput: () => si,
      readyAudioContext: () => gi,
      resumeHowler: () => ti,
      whenAudioOutput: () => Qi
    });
    var ei, Ri = Ui(8198),
      Wi = Ui(1153),
      mi = Ui(7481);
    const li = Ri.Howler,
      Gi = li;

    function Ii() {
      var ii, ui;
      if (li.ctx || !li.usingWebAudio || "undefined" === typeof AudioContext || !(0, mi.f)()) return;
      const Ui = navigator.audioSession;
      let ei;
      "auto" === (null === Ui || void 0 === Ui ? void 0 : Ui.type) && (Ui.type = "ambient");
      try {
        ei = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Ri = ei.createGain();
      Ri.gain.setValueAtTime(li._muted ? 0 : null !== (ii = li._volume) && void 0 !== ii ? ii : 1, ei.currentTime), Ri.connect(ei.destination), li.ctx = ei, li.masterGain = Ri, null === (ui = li._setup) || void 0 === ui || ui.call(li)
    }
    li._mobileUnloaded = !0;
    const vi = li.volume.bind(Ri.Howler);
    li.volume = function() {
      return Ii(), vi(...arguments)
    };
    const Si = li.mute.bind(Ri.Howler);
    li.mute = ii => (Ii(), Si(ii));
    const Pi = Ri.Howl.prototype,
      Di = Pi.init;
    Pi.init = function(ii) {
      return Ii(), Di.call(this, ii)
    };
    let Zi = [];
    const Xi = li._setup;

    function Qi(ii) {
      li.ctx && li.masterGain ? ii() : Zi.push(ii)
    }

    function zi() {
      for (; li._html5AudioPool.length < li.html5PoolSize;) {
        const ii = new Audio;
        ii._unlocked = !0, li._releaseHtml5Audio(ii)
      }
      for (const ui of li._howls)
        if (!ui._webAudio)
          for (const Ui of ui._getSoundIds()) {
            var ii;
            const ei = null === (ii = ui._soundById(Ui)) || void 0 === ii ? void 0 : ii._node;
            ei && !ei._unlocked && (ei._unlocked = !0, ei.load())
          }
    }
    li._setup = function() {
      if (null === Xi || void 0 === Xi || Xi.call(this), li.ctx && li.masterGain && Zi.length > 0) {
        const ui = Zi;
        Zi = [];
        for (const Ui of ui) try {
          Ui()
        } catch (ii) {
          console.error("Audio output waiter failed", ii)
        }
      }
    }, (0, mi.f)() && (li._unlockAudio = () => {
      const ii = li.ctx;
      if (li._audioUnlocked || !ii) return;
      li.autoUnlock = !1;
      const ui = ii.createBuffer(1, 1, 22050);
      li._scratchBuffer = ui;
      const Ui = new AbortController;
      let ei = "afterPaint";
      const Ri = () => {
          var ei;
          if (li._audioUnlocked) return;
          null === (ei = li._autoResume) || void 0 === ei || ei.call(li);
          const Ri = ii.createBufferSource();
          Ri.buffer = ui, Ri.connect(ii.destination), Ri.start(0), ii.resume().catch((() => {})), Ri.onended = () => {
            Ri.disconnect(0), li._audioUnlocked = !0, Ui.abort();
            for (const ii of li._howls) ii._emit("unlock")
          }
        },
        Gi = () => {
          zi(), Ri()
        },
        Ii = ui => {
          if (zi(), "inTap" === ei) {
            if ("running" === ii.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Ri()
          } else "afterPaint" === ei && (ei = "queued", (0, Wi.b)(ui.timeStamp, (() => {
            ei = "inTap", Ri()
          })))
        };
      for (const Wi of ["touchstart", "touchend"]) document.addEventListener(Wi, Gi, {
        capture: !0,
        signal: Ui.signal
      });
      for (const Wi of mi.b) document.addEventListener(Wi, Ii, {
        capture: !0,
        signal: Ui.signal
      })
    });
    let Yi = 0;
    const di = null === (ei = li._autoSuspend) || void 0 === ei ? void 0 : ei.bind(Ri.Howler);

    function si() {
      gi();
      const {
        ctx: ii,
        masterGain: ui
      } = li;
      return ii && ui ? {
        ctx: ii,
        destination: ui,
        holdAwake: ii => {
          var ui, Ui;
          (Yi += ii ? 1 : -1, ii) ? null === (ui = li._autoResume) || void 0 === ui || ui.call(li): null === (Ui = li._autoSuspend) || void 0 === Ui || Ui.call(li)
        },
        sleep: () => {
          var ui;
          if (Yi > 0 || "suspending" === li.state || "running" !== ii.state) return;
          Oi(), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li);
          const Ui = li._suspendTimer;
          if (null === Ui || void 0 === Ui) return;
          clearTimeout(Ui), li._suspendTimer = null, li.state = "suspending";
          const ei = () => {
            var ii, ui;
            (li.state = "suspended", li._resumeAfterSuspend) && (delete li._resumeAfterSuspend, null === (ii = li._autoResume) || void 0 === ii || ii.call(li), null === (ui = li._autoSuspend) || void 0 === ui || ui.call(li))
          };
          ii.suspend().then(ei, ei)
        },
        wake: ti
      } : null
    }

    function Oi() {
      li._suspendTimer && (clearTimeout(li._suspendTimer), li._suspendTimer = null)
    }

    function ti() {
      const ii = li.ctx;
      if (ii && "running" !== ii.state) {
        if ("suspending" === li.state) return li._resumeAfterSuspend = !0, void ii.resume().catch((() => {}));
        Oi(), ii.resume().then(qi, (() => {}))
      }
    }

    function Ti() {
      "suspending" !== li.state ? qi() : li._resumeAfterSuspend = !0
    }

    function qi() {
      var ii;
      li.state = "running";
      for (const ui of li._howls) ui._emit("resume");
      null === (ii = li._autoSuspend) || void 0 === ii || ii.call(li)
    }

    function gi() {
      var ii;
      (li.volume(), li.ctx && li.autoUnlock) && (null === (ii = li._unlockAudio) || void 0 === ii || ii.call(li))
    }
    di && (li._autoSuspend = () => Yi > 0 ? Ri.Howler : di()), Promise.all([Ui.e(262), Ui.e(261)]).then((() => Ui(13785))).catch((ii => {
      console.error("Button click sound failed to load", ii)
    }))
  },
  39018: (ii, ui, Ui) => {
    function ei(ii, ui) {
      let {
        afterJoin: Ui,
        joining: ei,
        idle: Ri,
        fetchFile: Wi,
        YU: mi = () => !1
      } = ui;
      const li = ui => {
        ui >= ii.length || mi() || Ui((() => {
          Ri((() => {
            mi() || (ei() ? li(ui) : Wi(ii[ui]).catch((() => {})).finally((() => {
              li(ui + 1)
            })))
          }))
        }))
      };
      li(0)
    }
    Ui.d(ui, {
      b: () => ei
    })
  },
  39027: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      g: () => mi,
      j: () => Wi,
      l: () => Ri
    });
    class ei {
      constructor(ii) {
        this.maxMs = ii, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(ii) {
        this.entered(), "settled" === this.phase ? ii() : this.waiters.push(ii)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const ii = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (ii > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), ii);
        else {
          this.phase = "settled";
          for (const ii of this.waiters.splice(0)) try {
            ii()
          } catch (ui) {
            console.error("A wait for the join's chunks failed", ui)
          }
        }
      }
    }
    const Ri = new ei(8e3),
      Wi = new ei(6e4);

    function mi() {
      Ri.chunkArrived(), Wi.chunkArrived()
    }

    function li() {
      Ri.worldReset(), Wi.worldReset()
    }
  },
  39015: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39022: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Pi,
      f: () => Di,
      g: () => Zi
    });
    var ei = Ui(22),
      Ri = Ui(1225),
      Wi = Ui(39027),
      mi = Ui(31),
      li = Ui(952);

    function Gi(ii, ui, Ui) {
      const ei = Ui => {
          (0, Ri.c)(ui(), (() => {
            "inGame" === ui() ? ii.whenSettled(Ui) : Ui()
          }))
        },
        Wi = mi.h.subscribe("appManagerUpdated|gameState", (ui => {
          if ("inGame" !== ui)
            for (const Ui of ii.left()) ei(Ui);
          else ii.entered()
        }));
      return {
        wait: {
          afterJoin: ei,
          joining: () => {
            const Ui = ui();
            return (0, Ri.g)(Ui) || "inGame" === Ui && !ii.settled
          },
          idle: Ui
        },
        settledIdle: (ii, ui) => {
          let Ri = null,
            Wi = !1;
          return ei((() => {
            Wi || (Ri = Ui(ii, ui))
          })), () => {
            var ii;
            Wi = !0, null === (ii = Ri) || void 0 === ii || ii()
          }
        },
        stop: () => {
          mi.h.unsubscribe(Wi)
        }
      }
    }
    const Ii = () => ei.c.get("gameState"),
      vi = Gi(Wi.j, Ii, li.f),
      Si = Gi(Wi.l, Ii, li.f),
      Pi = vi.wait,
      Di = Si.wait,
      Zi = Si.settledIdle
  },
  39034: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(13801),
      Ri = Ui(39037),
      Wi = Ui(8195),
      mi = Ui(39018);
    const li = function(ii) {
      const ui = new Set,
        Ui = new Set,
        Ri = ui => ui.flatMap((ui => {
          const Ui = (Ri = (0, ei.n)(ui).src, Wi = ii.canPlay, Ri.find((ii => {
            var ui;
            const Ui = null === (ui = /\.([^.]+)$/.exec(ii.split("?", 1)[0])) || void 0 === ui ? void 0 : ui[1];
            return void 0 !== Ui && Wi(Ui.toLowerCase())
          })));
          var Ri, Wi;
          return void 0 === Ui ? [] : [Ui]
        }));
      return Wi => {
        var li;
        const Gi = (0, ei.e)(Wi),
          Ii = [];
        ui.has(Gi) || (ui.add(Gi), Ii.push(...Ri((0, ei.g)(Gi).filter((ii => ii !== Wi)))));
        const [vi, Si] = null !== (li = [...ei.b].find((ii => {
          let [, ui] = ii;
          return ui.includes(Gi)
        }))) && void 0 !== li ? li : [void 0, []];
        if (void 0 !== vi && !Ui.has(vi)) {
          Ui.add(vi);
          for (const ii of Si) ui.has(ii) || (ui.add(ii), Ii.push(...Ri((0, ei.g)(ii))))
        }
        Ii.length > 0 && (0, mi.b)(Ii, ii)
      }
    }({
      ...Ui(39022).e,
      fetchFile: Ri.c,
      canPlay: ii => !!Wi.Howler.codecs(ii)
    })
  },
  39041: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => di,
      h: () => zi,
      j: () => Qi
    });
    var ei = Ui(1653),
      Ri = Ui(8195);
    const Wi = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      mi = .08,
      li = .1,
      Gi = 30;
    let Ii = null,
      vi = !1,
      Si = null,
      Pi = null,
      Di = !1,
      Zi = !1;

    function Xi(ii) {
      return Math.min(2e4, ii.sampleRate / 2)
    }

    function Qi(ii) {
      Di = ii, Yi()
    }

    function zi(ii) {
      ii !== Zi && (0, ei.q)("audio") && (0, ei.m)("audio", "lava: muffle " + (ii ? "on" : "off")), Zi = ii, Yi()
    }

    function Yi() {
      const ii = Zi ? "lava" : Di ? "water" : null;
      if (ii === Si) return;
      const {
        ctx: ui,
        masterGain: Ui
      } = Ri.howlerOutput;
      if (!ui || !Ui) return Si = null, void((0, ei.q)("audio") && (0, ei.m)("audio", `muffle: no audio output yet, not muffled (${null!==ii&&void 0!==ii?ii:"out"})`));
      Si = ii, null !== Pi && (clearTimeout(Pi), Pi = null), Ii && Ii.context === ui && vi || (Ii = ui.createBiquadFilter(), Ii.type = "lowpass", Ii.Q.value = Wi[null !== ii && void 0 !== ii ? ii : "water"].q, vi = !1);
      const {
        frequency: Qi,
        Q: zi
      } = Ii, Yi = ui.currentTime;
      if (Qi.cancelScheduledValues(Yi), ii) {
        const {
          hz: Ri,
          q: li
        } = Wi[ii];
        return vi ? (Qi.setValueAtTime(Qi.value, Yi), zi.cancelScheduledValues(Yi), zi.setValueAtTime(zi.value, Yi), zi.linearRampToValueAtTime(li, Yi + mi)) : (Qi.setValueAtTime(Xi(ui), Yi), zi.cancelScheduledValues(Yi), zi.setValueAtTime(li, Yi), Ii.connect(ui.destination), Ui.connect(Ii), Oi(Ui, ui.destination), vi = !0, (0, ei.q)("audio") && (0, ei.m)("audio", `${ii}: low-pass in the graph (context ${ui.state}, ${ui.sampleRate} Hz)`)), void Qi.exponentialRampToValueAtTime(Ri, Yi + mi)
      }
      Qi.setValueAtTime(Qi.value, Yi), Qi.exponentialRampToValueAtTime(Xi(ui), Yi + li), Pi = setTimeout(si, 1e3 * li + Gi)
    }

    function di() {
      Di = !1, Zi = !1, Si = null, null !== Pi && (clearTimeout(Pi), Pi = null), si()
    }

    function si() {
      if (Pi = null, !vi || !Ii) return;
      vi = !1;
      const {
        masterGain: ii
      } = Ri.howlerOutput, ui = Ii.context;
      ii && ii.context === ui && (ii.connect(ui.destination), Oi(ii, Ii)), Ii.disconnect(), (0, ei.q)("audio") && (0, ei.m)("audio", "muffle: low-pass out of the graph")
    }

    function Oi(ii, ui) {
      try {
        ii.disconnect(ui)
      } catch {}
    }(0, Ri.whenAudioOutput)((function() {
      (Di || Zi) && Yi()
    }))
  },
  39046: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      d: () => ei
    });
    class ei {
      constructor(ii) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ii
      }
      setMultiplierType(ii, ui) {
        var Ui;
        this.multipliers[ii] = ui, null === (Ui = this._onUpdate) || void 0 === Ui || Ui.call(this)
      }
      removeMultiplier(ii) {
        var ui;
        delete this.multipliers[ii], null === (ui = this._onUpdate) || void 0 === ui || ui.call(this)
      }
      getMultiplierType(ii) {
        return this.multipliers[ii]
      }
      getTotalMultipliedVal() {
        let ii = 1;
        for (const ui in this.multipliers) ii *= this.multipliers[ui];
        return ii
      }
    }
    class Ri {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ii
      }
      setBooleanType(ii, ui) {
        const Ui = this._getTotalBooleanVal();
        this.booleans[ii] = !!ui;
        const ei = this.getTotalBooleanVal();
        var Ri;
        ei !== Ui && (null === (Ri = this._onUpdate) || void 0 === Ri || Ri.call(this, ei, this.booleans));
        return ei
      }
      removeBoolean(ii) {
        const ui = this._getTotalBooleanVal();
        delete this.booleans[ii];
        const Ui = this._getTotalBooleanVal();
        var ei;
        null !== Ui && Ui !== ui && (null === (ei = this._onUpdate) || void 0 === ei || ei.call(this, Ui, this.booleans));
        return null !== Ui && void 0 !== Ui && Ui
      }
      getBooleanType(ii) {
        return this.booleans[ii]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ii;
        null === (ii = this._onUpdate) || void 0 === ii || ii.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Wi extends Ri {
      getTotalBooleanVal() {
        const ii = this._getTotalBooleanVal();
        if (null === ii) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ii
      }
      _getTotalBooleanVal() {
        let ii = !1,
          ui = !1;
        for (const Ui in this.booleans) ii = !0, ui ||= this.booleans[Ui];
        return ii ? ui : null
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);