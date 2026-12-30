export const id = 138;
export const ids = [134, 138];
export const modules = {
  42997: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      recoverAudio: () => Bm
    });
    var dm = Um(1147),
      xm = Um(8652),
      Am = Um(7851);
    let Dm = null;

    function Bm(mm) {
      var Hm;
      const Um = xm.howlerOutput.ctx;
      if (!Um) return;
      if (null === (Hm = Dm) || void 0 === Hm || Hm.abort(), Dm = null, "hidden" !== document.visibilityState && ("running" === Um.state ? (0, xm.howlerResumed)() : (0, xm.resumeHowler)(), mm()), "running" === Um.state) return;
      const Bm = new AbortController;
      Dm = Bm;
      const Pm = mm => {
        "running" !== Um.state ? (0, dm.e)(mm.timeStamp, xm.resumeHowler) : Bm.abort()
      };
      for (const dm of Am.d) document.addEventListener(dm, Pm, {
        capture: !0,
        signal: Bm.signal
      });
      Um.addEventListener("statechange", (() => {
        "running" === Um.state && Bm.abort()
      }), {
        signal: Bm.signal
      })
    }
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);