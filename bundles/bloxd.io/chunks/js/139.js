export const id = 139;
export const ids = [135, 139];
export const modules = {
  43204: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      recoverAudio: () => HU
    });
    var EU = aU(1203),
      cU = aU(8734),
      XU = aU(8009);
    let dU = null;

    function HU(UU) {
      var pU;
      const aU = cU.howlerOutput.ctx;
      if (!aU) return;
      if (null === (pU = dU) || void 0 === pU || pU.abort(), dU = null, "hidden" !== document.visibilityState && ("running" === aU.state ? (0, cU.howlerResumed)() : (0, cU.resumeHowler)(), UU()), "running" === aU.state) return;
      const HU = new AbortController;
      dU = HU;
      const sU = UU => {
        "running" !== aU.state ? (0, EU.b)(UU.timeStamp, cU.resumeHowler) : HU.abort()
      };
      for (const EU of XU.g) document.addEventListener(EU, sU, {
        capture: !0,
        signal: HU.signal
      });
      aU.addEventListener("statechange", (() => {
        "running" === aU.state && HU.abort()
      }), {
        signal: HU.signal
      })
    }
  },
  8734: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Howl: () => EU.Howl,
      Howler: () => EU.Howler,
      howlerOutput: () => vU,
      howlerResumed: () => PU,
      musicOutput: () => lU,
      readyAudioContext: () => ZU,
      resumeHowler: () => FU,
      whenAudioOutput: () => TU
    });
    var EU = aU(8739),
      cU = aU(1203),
      XU = aU(1618);
    const dU = new WeakSet;

    function HU(UU, pU) {
      if (dU.has(UU)) return void(UU._state = "loading");
      const aU = "string" === typeof UU._src ? [UU._src] : UU._src,
        EU = () => {
          UU._src = aU.map(XU.i), pU()
        },
        cU = UU._webAudio && aU.length > 0 ? (0, XU.l)(aU[0]) : null;
      if (null === cU) return void EU();
      const HU = UU._state;
      UU._state = "loading", dU.add(UU);
      const sU = performance.now();
      cU.then((() => {
        if (dU.delete(UU), "loading" === UU._state) {
          if (UU._state = HU, performance.now() - sU > 1e3)
            for (const pU of UU._sounds) pU._muted ||= !pU._loop;
          EU()
        }
      }))
    }
    var sU, hU = aU(8009);
    const DU = EU.Howler,
      vU = DU;

    function AU() {
      var UU, pU;
      if (DU.ctx || !DU.usingWebAudio || "undefined" === typeof AudioContext || !(0, hU.m)()) return;
      const aU = navigator.audioSession;
      let EU;
      "auto" === (null === aU || void 0 === aU ? void 0 : aU.type) && (aU.type = "ambient");
      try {
        EU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const cU = EU.createGain();
      cU.gain.setValueAtTime(DU._muted ? 0 : null !== (UU = DU._volume) && void 0 !== UU ? UU : 1, EU.currentTime), cU.connect(EU.destination), DU.ctx = EU, DU.masterGain = cU, null === (pU = DU._setup) || void 0 === pU || pU.call(DU)
    }
    DU._mobileUnloaded = !0;
    const nU = DU.volume.bind(EU.Howler);
    DU.volume = function() {
      return AU(), nU(...arguments)
    };
    const MU = DU.mute.bind(EU.Howler);
    DU.mute = UU => (AU(), MU(UU));
    const KU = EU.Howl.prototype,
      VU = KU.init;
    KU.init = function(UU) {
      return AU(), VU.call(this, UU)
    };
    const bU = KU.load;
    KU.load = function() {
      return HU(this, (() => {
        bU.call(this)
      })), this
    };
    let CU = [];
    const rU = DU._setup;

    function TU(UU) {
      DU.ctx && DU.masterGain ? UU() : CU.push(UU)
    }

    function fU() {
      for (; DU._html5AudioPool.length < DU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, DU._releaseHtml5Audio(UU)
      }
      for (const pU of DU._howls)
        if (!pU._webAudio)
          for (const aU of pU._getSoundIds()) {
            var UU;
            const EU = null === (UU = pU._soundById(aU)) || void 0 === UU ? void 0 : UU._node;
            EU && !EU._unlocked && (EU._unlocked = !0, EU.load())
          }
    }
    DU._setup = function() {
      if (null === rU || void 0 === rU || rU.call(this), DU.ctx && DU.masterGain && CU.length > 0) {
        const pU = CU;
        CU = [];
        for (const aU of pU) try {
          aU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, hU.m)() && (DU._unlockAudio = () => {
      const UU = DU.ctx;
      if (DU._audioUnlocked || !UU) return;
      DU.autoUnlock = !1;
      const pU = UU.createBuffer(1, 1, 22050);
      DU._scratchBuffer = pU;
      const aU = new AbortController;
      let EU = "afterPaint";
      const XU = () => {
          var EU;
          if (DU._audioUnlocked) return;
          null === (EU = DU._autoResume) || void 0 === EU || EU.call(DU);
          const cU = UU.createBufferSource();
          cU.buffer = pU, cU.connect(UU.destination), cU.start(0), UU.resume().catch((() => {})), cU.onended = () => {
            cU.disconnect(0), DU._audioUnlocked = !0, aU.abort();
            for (const UU of DU._howls) UU._emit("unlock")
          }
        },
        dU = () => {
          fU(), XU()
        },
        HU = pU => {
          if (fU(), "inTap" === EU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XU()
          } else "afterPaint" === EU && (EU = "queued", (0, cU.b)(pU.timeStamp, (() => {
            EU = "inTap", XU()
          })))
        };
      for (const cU of ["touchstart", "touchend"]) document.addEventListener(cU, dU, {
        capture: !0,
        signal: aU.signal
      });
      for (const cU of hU.c) document.addEventListener(cU, HU, {
        capture: !0,
        signal: aU.signal
      })
    });
    let WU = 0;
    const qU = null === (sU = DU._autoSuspend) || void 0 === sU ? void 0 : sU.bind(EU.Howler);

    function lU() {
      ZU();
      const {
        ctx: UU,
        masterGain: pU
      } = DU;
      return UU && pU ? {
        ctx: UU,
        destination: pU,
        holdAwake: UU => {
          var pU, aU;
          (WU += UU ? 1 : -1, UU) ? null === (pU = DU._autoResume) || void 0 === pU || pU.call(DU): null === (aU = DU._autoSuspend) || void 0 === aU || aU.call(DU)
        },
        sleep: () => {
          var pU;
          if (WU > 0 || "suspending" === DU.state || "running" !== UU.state) return;
          RU(), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU);
          const aU = DU._suspendTimer;
          if (null === aU || void 0 === aU) return;
          clearTimeout(aU), DU._suspendTimer = null, DU.state = "suspending";
          const EU = () => {
            var UU, pU;
            (DU.state = "suspended", DU._resumeAfterSuspend) && (delete DU._resumeAfterSuspend, null === (UU = DU._autoResume) || void 0 === UU || UU.call(DU), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU))
          };
          UU.suspend().then(EU, EU)
        },
        wake: FU
      } : null
    }

    function RU() {
      DU._suspendTimer && (clearTimeout(DU._suspendTimer), DU._suspendTimer = null)
    }

    function FU() {
      const UU = DU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === DU.state) return DU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        RU(), UU.resume().then(IU, (() => {}))
      }
    }

    function PU() {
      "suspending" !== DU.state ? IU() : DU._resumeAfterSuspend = !0
    }

    function IU() {
      var UU;
      DU.state = "running";
      for (const pU of DU._howls) pU._emit("resume");
      null === (UU = DU._autoSuspend) || void 0 === UU || UU.call(DU)
    }

    function ZU() {
      var UU;
      (DU.volume(), DU.ctx && DU.autoUnlock) && (null === (UU = DU._unlockAudio) || void 0 === UU || UU.call(DU))
    }
    qU && (DU._autoSuspend = () => WU > 0 ? EU.Howler : qU()), Promise.all([aU.e(268), aU.e(267)]).then((() => aU(14377))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);