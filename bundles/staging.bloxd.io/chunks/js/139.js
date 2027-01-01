export const id = 139;
export const ids = [135, 139];
export const modules = {
  42934: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      recoverAudio: () => yC
    });
    var IC = zC(1252),
      wC = zC(8789),
      cC = zC(8014);
    let gC = null;

    function yC(CC) {
      var FC;
      const zC = wC.howlerOutput.ctx;
      if (!zC) return;
      if (null === (FC = gC) || void 0 === FC || FC.abort(), gC = null, "hidden" !== document.visibilityState && ("running" === zC.state ? (0, wC.howlerResumed)() : (0, wC.resumeHowler)(), CC()), "running" === zC.state) return;
      const yC = new AbortController;
      gC = yC;
      const kC = CC => {
        "running" !== zC.state ? (0, IC.c)(CC.timeStamp, wC.resumeHowler) : yC.abort()
      };
      for (const IC of cC.i) document.addEventListener(IC, kC, {
        capture: !0,
        signal: yC.signal
      });
      zC.addEventListener("statechange", (() => {
        "running" === zC.state && yC.abort()
      }), {
        signal: yC.signal
      })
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);