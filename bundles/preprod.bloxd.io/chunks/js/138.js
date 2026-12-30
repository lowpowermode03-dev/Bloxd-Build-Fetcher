export const id = 138;
export const ids = [135, 138];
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