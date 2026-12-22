export const id = 130;
export const ids = [128, 130];
export const modules = {
  38839: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      countDecodesAs: () => jk,
      decodedAudio: () => Mk
    });
    var Qk = Gk(6009),
      hk = Gk(7847);
    const ck = hk.Howler,
      xk = new Map;
    let Hk = 0;
    const Jk = {
        song: 0,
        sound: 0
      },
      dk = new WeakMap,
      Zk = new WeakSet;

    function jk(kk, mk) {
      return dk.set(kk, mk), kk
    }

    function Mk() {
      return {
        bytes: Hk,
        songsDecoded: Jk.song,
        soundsDecoded: Jk.sound
      }
    }

    function nk(kk) {
      if (Zk.has(kk)) return;
      Zk.add(kk);
      const mk = 1 === kk.decodeAudioData.length,
        Gk = kk.decodeAudioData.bind(kk);
      kk.decodeAudioData = (kk, Qk, hk) => {
        const Zk = kk => {
          const mk = ck._howls.filter((kk => "loaded" !== kk._state));
          try {
            null === Qk || void 0 === Qk || Qk(kk)
          } finally {
            const Gk = mk.find((kk => "loaded" === kk._state));
            void 0 !== Gk && "string" === typeof Gk._src && function(kk, mk, Gk) {
              var Qk;
              Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
              const hk = dk.get(kk);
              void 0 !== hk && Jk[hk]++
            }(Gk, Gk._src, kk.length * kk.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return kk
        };
        if (!mk) return Gk(kk, Zk, hk);
        const jk = Gk(kk).then(Zk);
        return jk.catch((kk => {
          null === hk || void 0 === hk || hk(kk)
        })), jk
      }
    }(0, Qk.g)(Mk);
    const ek = hk.Howl.prototype,
      Xk = ek.init;
    ek.init = function(kk) {
      return hk.Howler.volume(), ck.ctx && nk(ck.ctx), Xk.call(this, kk)
    };
    const Uk = ek.unload;
    ek.unload = function() {
      const kk = this._src,
        mk = Uk.call(this);
      if ("string" !== typeof kk) return mk;
      const Gk = xk.get(kk);
      return void 0 !== Gk && function(kk) {
        return !ck._howls.some((mk => mk._src === kk || "string" === typeof mk._src && kk.indexOf(mk._src) >= 0))
      }(kk) && (xk.delete(kk), Hk -= Gk), mk
    }
  },
  7847: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Howl: () => hk.Howl,
      Howler: () => hk.Howler,
      howlerOutput: () => Jk,
      howlerResumed: () => Pk,
      musicOutput: () => qk,
      readyAudioContext: () => ik,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Uk
    });
    var Qk, hk = Gk(7852),
      ck = Gk(1114),
      xk = Gk(7197);
    const Hk = hk.Howler,
      Jk = Hk;

    function dk() {
      var kk, mk;
      if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
      const Gk = navigator.audioSession;
      let Qk;
      "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
      try {
        Qk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const hk = Qk.createGain();
      hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
    }
    Hk._mobileUnloaded = !0;
    const Zk = Hk.volume.bind(hk.Howler);
    Hk.volume = function() {
      return dk(), Zk(...arguments)
    };
    const jk = Hk.mute.bind(hk.Howler);
    Hk.mute = kk => (dk(), jk(kk));
    const Mk = hk.Howl.prototype,
      nk = Mk.init;
    Mk.init = function(kk) {
      return dk(), nk.call(this, kk)
    };
    let ek = [];
    const Xk = Hk._setup;

    function Uk(kk) {
      Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
    }

    function gk() {
      for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
      }
      for (const mk of Hk._howls)
        if (!mk._webAudio)
          for (const Gk of mk._getSoundIds()) {
            var kk;
            const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
            Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
          }
    }
    Hk._setup = function() {
      if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
        const mk = ek;
        ek = [];
        for (const Gk of mk) try {
          Gk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, xk.i)() && (Hk._unlockAudio = () => {
      const kk = Hk.ctx;
      if (Hk._audioUnlocked || !kk) return;
      Hk.autoUnlock = !1;
      const mk = kk.createBuffer(1, 1, 22050);
      Hk._scratchBuffer = mk;
      const Gk = new AbortController;
      let Qk = "afterPaint";
      const hk = () => {
          var Qk;
          if (Hk._audioUnlocked) return;
          null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
          const hk = kk.createBufferSource();
          hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
            hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
            for (const kk of Hk._howls) kk._emit("unlock")
          }
        },
        Jk = () => {
          gk(), hk()
        },
        dk = mk => {
          if (gk(), "inTap" === Qk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
          } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
            Qk = "inTap", hk()
          })))
        };
      for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
        capture: !0,
        signal: Gk.signal
      });
      for (const ck of xk.b) document.addEventListener(ck, dk, {
        capture: !0,
        signal: Gk.signal
      })
    });
    let lk = 0;
    const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);

    function qk() {
      ik();
      const {
        ctx: kk,
        masterGain: mk
      } = Hk;
      return kk && mk ? {
        ctx: kk,
        destination: mk,
        holdAwake: kk => {
          var mk, Gk;
          (lk += kk ? 1 : -1, kk) ? null === (mk = Hk._autoResume) || void 0 === mk || mk.call(Hk): null === (Gk = Hk._autoSuspend) || void 0 === Gk || Gk.call(Hk)
        },
        sleep: () => {
          var mk;
          if (lk > 0 || "suspending" === Hk.state || "running" !== kk.state) return;
          Ck(), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk);
          const Gk = Hk._suspendTimer;
          if (null === Gk || void 0 === Gk) return;
          clearTimeout(Gk), Hk._suspendTimer = null, Hk.state = "suspending";
          const Qk = () => {
            var kk, mk;
            (Hk.state = "suspended", Hk._resumeAfterSuspend) && (delete Hk._resumeAfterSuspend, null === (kk = Hk._autoResume) || void 0 === kk || kk.call(Hk), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk))
          };
          kk.suspend().then(Qk, Qk)
        },
        wake: Rk
      } : null
    }

    function Ck() {
      Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
    }

    function Rk() {
      const kk = Hk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Ck(), kk.resume().then(Lk, (() => {}))
      }
    }

    function Pk() {
      "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
    }

    function Lk() {
      var kk;
      Hk.state = "running";
      for (const mk of Hk._howls) mk._emit("resume");
      null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
    }

    function ik() {
      var kk;
      (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
    }
    pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);