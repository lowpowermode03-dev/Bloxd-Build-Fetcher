export const id = 137;
export const ids = [134, 137];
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