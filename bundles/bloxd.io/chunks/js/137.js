export const id = 137;
export const ids = [133, 137];
export const modules = {
  42707: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      recoverAudio: () => yZ
    });
    var aZ = QZ(1173),
      sZ = QZ(8451),
      GZ = QZ(7631);
    let pZ = null;

    function yZ(ZZ) {
      var fZ;
      const QZ = sZ.howlerOutput.ctx;
      if (!QZ) return;
      if (null === (fZ = pZ) || void 0 === fZ || fZ.abort(), pZ = null, "hidden" !== document.visibilityState && ("running" === QZ.state ? (0, sZ.howlerResumed)() : (0, sZ.resumeHowler)(), ZZ()), "running" === QZ.state) return;
      const yZ = new AbortController;
      pZ = yZ;
      const rZ = ZZ => {
        "running" !== QZ.state ? (0, aZ.b)(ZZ.timeStamp, sZ.resumeHowler) : yZ.abort()
      };
      for (const aZ of GZ.e) document.addEventListener(aZ, rZ, {
        capture: !0,
        signal: yZ.signal
      });
      QZ.addEventListener("statechange", (() => {
        "running" === QZ.state && yZ.abort()
      }), {
        signal: yZ.signal
      })
    }
  },
  8451: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      Howl: () => sZ.Howl,
      Howler: () => sZ.Howler,
      howlerOutput: () => rZ,
      howlerResumed: () => bZ,
      musicOutput: () => nZ,
      readyAudioContext: () => WZ,
      resumeHowler: () => cZ,
      whenAudioOutput: () => qZ
    });
    var aZ, sZ = QZ(8455),
      GZ = QZ(1173),
      pZ = QZ(7631);
    const yZ = sZ.Howler,
      rZ = yZ;

    function NZ() {
      var ZZ, fZ;
      if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
      const QZ = navigator.audioSession;
      let aZ;
      "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
      try {
        aZ = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sZ = aZ.createGain();
      sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
    }
    yZ._mobileUnloaded = !0;
    const gZ = yZ.volume.bind(sZ.Howler);
    yZ.volume = function() {
      return NZ(), gZ(...arguments)
    };
    const IZ = yZ.mute.bind(sZ.Howler);
    yZ.mute = ZZ => (NZ(), IZ(ZZ));
    const CZ = sZ.Howl.prototype,
      KZ = CZ.init;
    CZ.init = function(ZZ) {
      return NZ(), KZ.call(this, ZZ)
    };
    let vZ = [];
    const uZ = yZ._setup;

    function qZ(ZZ) {
      yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
    }

    function zZ() {
      for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
        const ZZ = new Audio;
        ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
      }
      for (const fZ of yZ._howls)
        if (!fZ._webAudio)
          for (const QZ of fZ._getSoundIds()) {
            var ZZ;
            const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
            aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
          }
    }
    yZ._setup = function() {
      if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
        const fZ = vZ;
        vZ = [];
        for (const QZ of fZ) try {
          QZ()
        } catch (ZZ) {
          console.error("Audio output waiter failed", ZZ)
        }
      }
    }, (0, pZ.j)() && (yZ._unlockAudio = () => {
      const ZZ = yZ.ctx;
      if (yZ._audioUnlocked || !ZZ) return;
      yZ.autoUnlock = !1;
      const fZ = ZZ.createBuffer(1, 1, 22050);
      yZ._scratchBuffer = fZ;
      const QZ = new AbortController;
      let aZ = "afterPaint";
      const sZ = () => {
          var aZ;
          if (yZ._audioUnlocked) return;
          null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
          const sZ = ZZ.createBufferSource();
          sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
            sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
            for (const ZZ of yZ._howls) ZZ._emit("unlock")
          }
        },
        rZ = () => {
          zZ(), sZ()
        },
        NZ = fZ => {
          if (zZ(), "inTap" === aZ) {
            if ("running" === ZZ.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
          } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
            aZ = "inTap", sZ()
          })))
        };
      for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
        capture: !0,
        signal: QZ.signal
      });
      for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
        capture: !0,
        signal: QZ.signal
      })
    });
    let hZ = 0;
    const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);

    function nZ() {
      WZ();
      const {
        ctx: ZZ,
        masterGain: fZ
      } = yZ;
      return ZZ && fZ ? {
        ctx: ZZ,
        destination: fZ,
        holdAwake: ZZ => {
          var fZ, QZ;
          (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
        },
        sleep: () => {
          var fZ;
          if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
          JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
          const QZ = yZ._suspendTimer;
          if (null === QZ || void 0 === QZ) return;
          clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
          const aZ = () => {
            var ZZ, fZ;
            (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
          };
          ZZ.suspend().then(aZ, aZ)
        },
        wake: cZ
      } : null
    }

    function JZ() {
      yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
    }

    function cZ() {
      const ZZ = yZ.ctx;
      if (ZZ && "running" !== ZZ.state) {
        if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
        JZ(), ZZ.resume().then(AZ, (() => {}))
      }
    }

    function bZ() {
      "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
    }

    function AZ() {
      var ZZ;
      yZ.state = "running";
      for (const fZ of yZ._howls) fZ._emit("resume");
      null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
    }

    function WZ() {
      var ZZ;
      (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
    }
    oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
      console.error("Button click sound failed to load", ZZ)
    }))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);