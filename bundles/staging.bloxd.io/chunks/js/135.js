export const id = 135;
export const ids = [133, 135];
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
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);