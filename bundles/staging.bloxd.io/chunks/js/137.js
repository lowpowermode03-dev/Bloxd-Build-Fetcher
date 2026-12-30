export const id = 137;
export const ids = [134, 137];
export const modules = {
  39517: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      countDecodesAs: () => vK,
      decodedAudio: () => sK
    });
    var pK = iK(6608),
      aK = iK(1112),
      AK = iK(8708);
    const XK = AK.Howler,
      VK = new Map;
    let rK = 0;
    const QK = {
        song: 0,
        sound: 0
      },
      WK = new WeakMap,
      UK = new WeakSet;

    function vK(KK, wK) {
      return WK.set(KK, wK), KK
    }

    function sK() {
      return {
        bytes: rK,
        songsDecoded: QK.song,
        soundsDecoded: QK.sound
      }
    }

    function jK(KK) {
      if (UK.has(KK)) return;
      UK.add(KK);
      const wK = 1 === KK.decodeAudioData.length,
        iK = KK.decodeAudioData.bind(KK);
      KK.decodeAudioData = (KK, pK, aK) => {
        const AK = KK => {
          const wK = XK._howls.filter((KK => "loaded" !== KK._state));
          try {
            null === pK || void 0 === pK || pK(KK)
          } finally {
            const iK = wK.find((KK => "loaded" === KK._state));
            void 0 !== iK && "string" === typeof iK._src && function(KK, wK, iK) {
              var pK, aK;
              const AK = iK.length * iK.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                XK = WK.get(KK);
              rK += AK - (null !== (pK = null === (aK = VK.get(wK)) || void 0 === aK ? void 0 : aK.bytes) && void 0 !== pK ? pK : 0), VK.set(wK, {
                bytes: AK,
                songBuffer: tK(KK) ? iK : null
              }), void 0 !== XK && QK[XK]++
            }(iK, iK._src, KK)
          }
          return KK
        };
        if (!wK) return iK(KK, AK, aK);
        const UK = iK(KK).then(AK);
        return UK.catch((KK => {
          null === aK || void 0 === aK || aK(KK)
        })), UK
      }
    }

    function tK(KK) {
      return "song" === WK.get(KK) && (0, aK.n)("userAgentData" in navigator, navigator.userAgent)
    }(0, pK.f)(sK);
    const RK = AK.Howl.prototype,
      cK = RK.init;
    RK.init = function(KK) {
      return AK.Howler.volume(), XK.ctx && jK(XK.ctx), cK.call(this, KK)
    };
    const PK = RK.unload;
    RK.unload = function() {
      const KK = this._src,
        wK = PK.call(this);
      if ("string" !== typeof KK) return wK;
      const iK = VK.get(KK);
      return void 0 !== iK && function(KK) {
        return !XK._howls.some((wK => wK._src === KK || "string" === typeof wK._src && KK.indexOf(wK._src) >= 0))
      }(KK) && (VK.delete(KK), rK -= iK.bytes, null !== iK.songBuffer && function(KK) {
        const {
          port1: wK,
          port2: iK
        } = new MessageChannel;
        try {
          for (let iK = 0; iK < KK.numberOfChannels; iK++) {
            const pK = KK.getChannelData(iK).buffer;
            wK.postMessage(pK, [pK])
          }
        } catch (pK) {
          console.warn("A stopped song's memory waits for the garbage collector:", pK)
        } finally {
          wK.close(), iK.close()
        }
      }(iK.songBuffer)), wK
    };
    const uK = RK._cleanBuffer;
    RK._cleanBuffer = function(KK) {
      const wK = KK.bufferSource,
        iK = uK.call(this, KK);
      return wK && tK(this) && (wK.buffer = null), iK
    }
  },
  8708: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      Howl: () => aK.Howl,
      Howler: () => aK.Howler,
      howlerOutput: () => rK,
      howlerResumed: () => IK,
      musicOutput: () => YK,
      readyAudioContext: () => HK,
      resumeHowler: () => gK,
      whenAudioOutput: () => RK
    });
    var pK, aK = iK(8711),
      AK = iK(1143),
      XK = iK(7906);
    const VK = aK.Howler,
      rK = VK;

    function QK() {
      var KK, wK;
      if (VK.ctx || !VK.usingWebAudio || "undefined" === typeof AudioContext || !(0, XK.j)()) return;
      const iK = navigator.audioSession;
      let pK;
      "auto" === (null === iK || void 0 === iK ? void 0 : iK.type) && (iK.type = "ambient");
      try {
        pK = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const aK = pK.createGain();
      aK.gain.setValueAtTime(VK._muted ? 0 : null !== (KK = VK._volume) && void 0 !== KK ? KK : 1, pK.currentTime), aK.connect(pK.destination), VK.ctx = pK, VK.masterGain = aK, null === (wK = VK._setup) || void 0 === wK || wK.call(VK)
    }
    VK._mobileUnloaded = !0;
    const WK = VK.volume.bind(aK.Howler);
    VK.volume = function() {
      return QK(), WK(...arguments)
    };
    const UK = VK.mute.bind(aK.Howler);
    VK.mute = KK => (QK(), UK(KK));
    const vK = aK.Howl.prototype,
      sK = vK.init;
    vK.init = function(KK) {
      return QK(), sK.call(this, KK)
    };
    let jK = [];
    const tK = VK._setup;

    function RK(KK) {
      VK.ctx && VK.masterGain ? KK() : jK.push(KK)
    }

    function cK() {
      for (; VK._html5AudioPool.length < VK.html5PoolSize;) {
        const KK = new Audio;
        KK._unlocked = !0, VK._releaseHtml5Audio(KK)
      }
      for (const wK of VK._howls)
        if (!wK._webAudio)
          for (const iK of wK._getSoundIds()) {
            var KK;
            const pK = null === (KK = wK._soundById(iK)) || void 0 === KK ? void 0 : KK._node;
            pK && !pK._unlocked && (pK._unlocked = !0, pK.load())
          }
    }
    VK._setup = function() {
      if (null === tK || void 0 === tK || tK.call(this), VK.ctx && VK.masterGain && jK.length > 0) {
        const wK = jK;
        jK = [];
        for (const iK of wK) try {
          iK()
        } catch (KK) {
          console.error("Audio output waiter failed", KK)
        }
      }
    }, (0, XK.j)() && (VK._unlockAudio = () => {
      const KK = VK.ctx;
      if (VK._audioUnlocked || !KK) return;
      VK.autoUnlock = !1;
      const wK = KK.createBuffer(1, 1, 22050);
      VK._scratchBuffer = wK;
      const iK = new AbortController;
      let pK = "afterPaint";
      const aK = () => {
          var pK;
          if (VK._audioUnlocked) return;
          null === (pK = VK._autoResume) || void 0 === pK || pK.call(VK);
          const aK = KK.createBufferSource();
          aK.buffer = wK, aK.connect(KK.destination), aK.start(0), KK.resume().catch((() => {})), aK.onended = () => {
            aK.disconnect(0), VK._audioUnlocked = !0, iK.abort();
            for (const KK of VK._howls) KK._emit("unlock")
          }
        },
        rK = () => {
          cK(), aK()
        },
        QK = wK => {
          if (cK(), "inTap" === pK) {
            if ("running" === KK.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aK()
          } else "afterPaint" === pK && (pK = "queued", (0, AK.e)(wK.timeStamp, (() => {
            pK = "inTap", aK()
          })))
        };
      for (const AK of ["touchstart", "touchend"]) document.addEventListener(AK, rK, {
        capture: !0,
        signal: iK.signal
      });
      for (const AK of XK.c) document.addEventListener(AK, QK, {
        capture: !0,
        signal: iK.signal
      })
    });
    let PK = 0;
    const uK = null === (pK = VK._autoSuspend) || void 0 === pK ? void 0 : pK.bind(aK.Howler);

    function YK() {
      HK();
      const {
        ctx: KK,
        masterGain: wK
      } = VK;
      return KK && wK ? {
        ctx: KK,
        destination: wK,
        holdAwake: KK => {
          var wK, iK;
          (PK += KK ? 1 : -1, KK) ? null === (wK = VK._autoResume) || void 0 === wK || wK.call(VK): null === (iK = VK._autoSuspend) || void 0 === iK || iK.call(VK)
        },
        sleep: () => {
          var wK;
          if (PK > 0 || "suspending" === VK.state || "running" !== KK.state) return;
          qK(), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK);
          const iK = VK._suspendTimer;
          if (null === iK || void 0 === iK) return;
          clearTimeout(iK), VK._suspendTimer = null, VK.state = "suspending";
          const pK = () => {
            var KK, wK;
            (VK.state = "suspended", VK._resumeAfterSuspend) && (delete VK._resumeAfterSuspend, null === (KK = VK._autoResume) || void 0 === KK || KK.call(VK), null === (wK = VK._autoSuspend) || void 0 === wK || wK.call(VK))
          };
          KK.suspend().then(pK, pK)
        },
        wake: gK
      } : null
    }

    function qK() {
      VK._suspendTimer && (clearTimeout(VK._suspendTimer), VK._suspendTimer = null)
    }

    function gK() {
      const KK = VK.ctx;
      if (KK && "running" !== KK.state) {
        if ("suspending" === VK.state) return VK._resumeAfterSuspend = !0, void KK.resume().catch((() => {}));
        qK(), KK.resume().then(LK, (() => {}))
      }
    }

    function IK() {
      "suspending" !== VK.state ? LK() : VK._resumeAfterSuspend = !0
    }

    function LK() {
      var KK;
      VK.state = "running";
      for (const wK of VK._howls) wK._emit("resume");
      null === (KK = VK._autoSuspend) || void 0 === KK || KK.call(VK)
    }

    function HK() {
      var KK;
      (VK.volume(), VK.ctx && VK.autoUnlock) && (null === (KK = VK._unlockAudio) || void 0 === KK || KK.call(VK))
    }
    uK && (VK._autoSuspend = () => PK > 0 ? aK.Howler : uK()), Promise.all([iK.e(265), iK.e(264)]).then((() => iK(14362))).catch((KK => {
      console.error("Button click sound failed to load", KK)
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);