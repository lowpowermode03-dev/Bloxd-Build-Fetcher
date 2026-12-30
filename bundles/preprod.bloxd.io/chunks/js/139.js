export const id = 139;
export const ids = [135, 139];
export const modules = {
  42562: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      recoverAudio: () => gm
    });
    var am = Qm(1139),
      Xm = Qm(8598),
      Om = Qm(7856);
    let nm = null;

    function gm(mm) {
      var xm;
      const Qm = Xm.howlerOutput.ctx;
      if (!Qm) return;
      if (null === (xm = nm) || void 0 === xm || xm.abort(), nm = null, "hidden" !== document.visibilityState && ("running" === Qm.state ? (0, Xm.howlerResumed)() : (0, Xm.resumeHowler)(), mm()), "running" === Qm.state) return;
      const gm = new AbortController;
      nm = gm;
      const Ym = mm => {
        "running" !== Qm.state ? (0, am.b)(mm.timeStamp, Xm.resumeHowler) : gm.abort()
      };
      for (const am of Om.f) document.addEventListener(am, Ym, {
        capture: !0,
        signal: gm.signal
      });
      Qm.addEventListener("statechange", (() => {
        "running" === Qm.state && gm.abort()
      }), {
        signal: gm.signal
      })
    }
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);