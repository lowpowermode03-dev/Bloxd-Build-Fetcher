export const id = 138;
export const ids = [135, 138];
export const modules = {
  39778: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      countDecodesAs: () => yD,
      decodedAudio: () => SD
    });
    var cD = aD(6646),
      mD = aD(1137),
      kD = aD(8652);
    const TD = kD.Howler,
      vD = new Map;
    let nD = 0;
    const sD = {
        song: 0,
        sound: 0
      },
      ID = new WeakMap,
      uD = new WeakSet;

    function yD(DD, ED) {
      return ID.set(DD, ED), DD
    }

    function SD() {
      return {
        bytes: nD,
        songsDecoded: sD.song,
        soundsDecoded: sD.sound
      }
    }

    function CD(DD) {
      if (uD.has(DD)) return;
      uD.add(DD);
      const ED = 1 === DD.decodeAudioData.length,
        aD = DD.decodeAudioData.bind(DD);
      DD.decodeAudioData = (DD, cD, mD) => {
        const kD = DD => {
          const ED = TD._howls.filter((DD => "loaded" !== DD._state));
          try {
            null === cD || void 0 === cD || cD(DD)
          } finally {
            const aD = ED.find((DD => "loaded" === DD._state));
            void 0 !== aD && "string" === typeof aD._src && function(DD, ED, aD) {
              var cD, mD;
              const kD = aD.length * aD.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                TD = ID.get(DD);
              nD += kD - (null !== (cD = null === (mD = vD.get(ED)) || void 0 === mD ? void 0 : mD.bytes) && void 0 !== cD ? cD : 0), vD.set(ED, {
                bytes: kD,
                songBuffer: FD(DD) ? aD : null
              }), void 0 !== TD && sD[TD]++
            }(aD, aD._src, DD)
          }
          return DD
        };
        if (!ED) return aD(DD, kD, mD);
        const uD = aD(DD).then(kD);
        return uD.catch((DD => {
          null === mD || void 0 === mD || mD(DD)
        })), uD
      }
    }

    function FD(DD) {
      return "song" === ID.get(DD) && (0, mD.n)("userAgentData" in navigator, navigator.userAgent)
    }(0, cD.f)(SD);
    const jD = kD.Howl.prototype,
      VD = jD.init;
    jD.init = function(DD) {
      return kD.Howler.volume(), TD.ctx && CD(TD.ctx), VD.call(this, DD)
    };
    const eD = jD.unload;
    jD.unload = function() {
      const DD = this._src,
        ED = eD.call(this);
      if ("string" !== typeof DD) return ED;
      const aD = vD.get(DD);
      return void 0 !== aD && function(DD) {
        return !TD._howls.some((ED => ED._src === DD || "string" === typeof ED._src && DD.indexOf(ED._src) >= 0))
      }(DD) && (vD.delete(DD), nD -= aD.bytes, null !== aD.songBuffer && function(DD) {
        const {
          port1: ED,
          port2: aD
        } = new MessageChannel;
        try {
          for (let aD = 0; aD < DD.numberOfChannels; aD++) {
            const cD = DD.getChannelData(aD).buffer;
            ED.postMessage(cD, [cD])
          }
        } catch (cD) {
          console.warn("A stopped song's memory waits for the garbage collector:", cD)
        } finally {
          ED.close(), aD.close()
        }
      }(aD.songBuffer)), ED
    };
    const bD = jD._cleanBuffer;
    jD._cleanBuffer = function(DD) {
      const ED = DD.bufferSource,
        aD = bD.call(this, DD);
      return ED && FD(this) && (ED.buffer = null), aD
    }
  },
  8652: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      Howl: () => mD.Howl,
      Howler: () => mD.Howler,
      howlerOutput: () => nD,
      howlerResumed: () => AD,
      musicOutput: () => WD,
      readyAudioContext: () => ND,
      resumeHowler: () => MD,
      whenAudioOutput: () => jD
    });
    var cD, mD = aD(8660),
      kD = aD(1178),
      TD = aD(7889);
    const vD = mD.Howler,
      nD = vD;

    function sD() {
      var DD, ED;
      if (vD.ctx || !vD.usingWebAudio || "undefined" === typeof AudioContext || !(0, TD.k)()) return;
      const aD = navigator.audioSession;
      let cD;
      "auto" === (null === aD || void 0 === aD ? void 0 : aD.type) && (aD.type = "ambient");
      try {
        cD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const mD = cD.createGain();
      mD.gain.setValueAtTime(vD._muted ? 0 : null !== (DD = vD._volume) && void 0 !== DD ? DD : 1, cD.currentTime), mD.connect(cD.destination), vD.ctx = cD, vD.masterGain = mD, null === (ED = vD._setup) || void 0 === ED || ED.call(vD)
    }
    vD._mobileUnloaded = !0;
    const ID = vD.volume.bind(mD.Howler);
    vD.volume = function() {
      return sD(), ID(...arguments)
    };
    const uD = vD.mute.bind(mD.Howler);
    vD.mute = DD => (sD(), uD(DD));
    const yD = mD.Howl.prototype,
      SD = yD.init;
    yD.init = function(DD) {
      return sD(), SD.call(this, DD)
    };
    let CD = [];
    const FD = vD._setup;

    function jD(DD) {
      vD.ctx && vD.masterGain ? DD() : CD.push(DD)
    }

    function VD() {
      for (; vD._html5AudioPool.length < vD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, vD._releaseHtml5Audio(DD)
      }
      for (const ED of vD._howls)
        if (!ED._webAudio)
          for (const aD of ED._getSoundIds()) {
            var DD;
            const cD = null === (DD = ED._soundById(aD)) || void 0 === DD ? void 0 : DD._node;
            cD && !cD._unlocked && (cD._unlocked = !0, cD.load())
          }
    }
    vD._setup = function() {
      if (null === FD || void 0 === FD || FD.call(this), vD.ctx && vD.masterGain && CD.length > 0) {
        const ED = CD;
        CD = [];
        for (const aD of ED) try {
          aD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, TD.k)() && (vD._unlockAudio = () => {
      const DD = vD.ctx;
      if (vD._audioUnlocked || !DD) return;
      vD.autoUnlock = !1;
      const ED = DD.createBuffer(1, 1, 22050);
      vD._scratchBuffer = ED;
      const aD = new AbortController;
      let cD = "afterPaint";
      const mD = () => {
          var cD;
          if (vD._audioUnlocked) return;
          null === (cD = vD._autoResume) || void 0 === cD || cD.call(vD);
          const mD = DD.createBufferSource();
          mD.buffer = ED, mD.connect(DD.destination), mD.start(0), DD.resume().catch((() => {})), mD.onended = () => {
            mD.disconnect(0), vD._audioUnlocked = !0, aD.abort();
            for (const DD of vD._howls) DD._emit("unlock")
          }
        },
        nD = () => {
          VD(), mD()
        },
        sD = ED => {
          if (VD(), "inTap" === cD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), mD()
          } else "afterPaint" === cD && (cD = "queued", (0, kD.b)(ED.timeStamp, (() => {
            cD = "inTap", mD()
          })))
        };
      for (const kD of ["touchstart", "touchend"]) document.addEventListener(kD, nD, {
        capture: !0,
        signal: aD.signal
      });
      for (const kD of TD.e) document.addEventListener(kD, sD, {
        capture: !0,
        signal: aD.signal
      })
    });
    let eD = 0;
    const bD = null === (cD = vD._autoSuspend) || void 0 === cD ? void 0 : cD.bind(mD.Howler);

    function WD() {
      ND();
      const {
        ctx: DD,
        masterGain: ED
      } = vD;
      return DD && ED ? {
        ctx: DD,
        destination: ED,
        holdAwake: DD => {
          var ED, aD;
          (eD += DD ? 1 : -1, DD) ? null === (ED = vD._autoResume) || void 0 === ED || ED.call(vD): null === (aD = vD._autoSuspend) || void 0 === aD || aD.call(vD)
        },
        sleep: () => {
          var ED;
          if (eD > 0 || "suspending" === vD.state || "running" !== DD.state) return;
          wD(), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD);
          const aD = vD._suspendTimer;
          if (null === aD || void 0 === aD) return;
          clearTimeout(aD), vD._suspendTimer = null, vD.state = "suspending";
          const cD = () => {
            var DD, ED;
            (vD.state = "suspended", vD._resumeAfterSuspend) && (delete vD._resumeAfterSuspend, null === (DD = vD._autoResume) || void 0 === DD || DD.call(vD), null === (ED = vD._autoSuspend) || void 0 === ED || ED.call(vD))
          };
          DD.suspend().then(cD, cD)
        },
        wake: MD
      } : null
    }

    function wD() {
      vD._suspendTimer && (clearTimeout(vD._suspendTimer), vD._suspendTimer = null)
    }

    function MD() {
      const DD = vD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === vD.state) return vD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        wD(), DD.resume().then(PD, (() => {}))
      }
    }

    function AD() {
      "suspending" !== vD.state ? PD() : vD._resumeAfterSuspend = !0
    }

    function PD() {
      var DD;
      vD.state = "running";
      for (const ED of vD._howls) ED._emit("resume");
      null === (DD = vD._autoSuspend) || void 0 === DD || DD.call(vD)
    }

    function ND() {
      var DD;
      (vD.volume(), vD.ctx && vD.autoUnlock) && (null === (DD = vD._unlockAudio) || void 0 === DD || DD.call(vD))
    }
    bD && (vD._autoSuspend = () => eD > 0 ? mD.Howler : bD()), Promise.all([aD.e(267), aD.e(266)]).then((() => aD(14234))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);