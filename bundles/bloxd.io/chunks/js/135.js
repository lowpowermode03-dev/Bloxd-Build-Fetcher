export const id = 135;
export const ids = [133, 135];
export const modules = {
  39533: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      countDecodesAs: () => CZ,
      decodedAudio: () => KZ
    });
    var aZ = QZ(6382),
      sZ = QZ(1866),
      GZ = QZ(8451);
    const pZ = GZ.Howler,
      yZ = new Map;
    let rZ = 0;
    const NZ = {
        song: 0,
        sound: 0
      },
      gZ = new WeakMap,
      IZ = new WeakSet;

    function CZ(ZZ, fZ) {
      return gZ.set(ZZ, fZ), ZZ
    }

    function KZ() {
      return {
        bytes: rZ,
        songsDecoded: NZ.song,
        soundsDecoded: NZ.sound
      }
    }

    function vZ(ZZ) {
      if (IZ.has(ZZ)) return;
      IZ.add(ZZ);
      const fZ = 1 === ZZ.decodeAudioData.length,
        QZ = ZZ.decodeAudioData.bind(ZZ);
      ZZ.decodeAudioData = (ZZ, aZ, sZ) => {
        const GZ = ZZ => {
          const fZ = pZ._howls.filter((ZZ => "loaded" !== ZZ._state));
          try {
            null === aZ || void 0 === aZ || aZ(ZZ)
          } finally {
            const QZ = fZ.find((ZZ => "loaded" === ZZ._state));
            void 0 !== QZ && "string" === typeof QZ._src && function(ZZ, fZ, QZ) {
              var aZ, sZ;
              const GZ = QZ.length * QZ.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                pZ = gZ.get(ZZ);
              rZ += GZ - (null !== (aZ = null === (sZ = yZ.get(fZ)) || void 0 === sZ ? void 0 : sZ.bytes) && void 0 !== aZ ? aZ : 0), yZ.set(fZ, {
                bytes: GZ,
                songBuffer: uZ(ZZ) ? QZ : null
              }), void 0 !== pZ && NZ[pZ]++
            }(QZ, QZ._src, ZZ)
          }
          return ZZ
        };
        if (!fZ) return QZ(ZZ, GZ, sZ);
        const IZ = QZ(ZZ).then(GZ);
        return IZ.catch((ZZ => {
          null === sZ || void 0 === sZ || sZ(ZZ)
        })), IZ
      }
    }

    function uZ(ZZ) {
      return "song" === gZ.get(ZZ) && (0, sZ.l)("userAgentData" in navigator, navigator.userAgent)
    }(0, aZ.f)(KZ);
    const qZ = GZ.Howl.prototype,
      zZ = qZ.init;
    qZ.init = function(ZZ) {
      return GZ.Howler.volume(), pZ.ctx && vZ(pZ.ctx), zZ.call(this, ZZ)
    };
    const hZ = qZ.unload;
    qZ.unload = function() {
      const ZZ = this._src,
        fZ = hZ.call(this);
      if ("string" !== typeof ZZ) return fZ;
      const QZ = yZ.get(ZZ);
      return void 0 !== QZ && function(ZZ) {
        return !pZ._howls.some((fZ => fZ._src === ZZ || "string" === typeof fZ._src && ZZ.indexOf(fZ._src) >= 0))
      }(ZZ) && (yZ.delete(ZZ), rZ -= QZ.bytes, null !== QZ.songBuffer && function(ZZ) {
        const {
          port1: fZ,
          port2: QZ
        } = new MessageChannel;
        try {
          for (let QZ = 0; QZ < ZZ.numberOfChannels; QZ++) {
            const aZ = ZZ.getChannelData(QZ).buffer;
            fZ.postMessage(aZ, [aZ])
          }
        } catch (aZ) {
          console.warn("A stopped song's memory waits for the garbage collector:", aZ)
        } finally {
          fZ.close(), QZ.close()
        }
      }(QZ.songBuffer)), fZ
    };
    const oZ = qZ._cleanBuffer;
    qZ._cleanBuffer = function(ZZ) {
      const fZ = ZZ.bufferSource,
        QZ = oZ.call(this, ZZ);
      return fZ && uZ(this) && (fZ.buffer = null), QZ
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