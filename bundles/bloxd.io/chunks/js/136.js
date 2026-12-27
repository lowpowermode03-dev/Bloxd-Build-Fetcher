export const id = 136;
export const ids = [133, 135, 136];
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
  39567: (ZZ, fZ, QZ) => {
    async function aZ(ZZ) {
      const fZ = await fetch(ZZ, {
        priority: "low"
      });
      if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
      const QZ = fZ.body.getReader();
      for (; !(await QZ.read()).done;);
    }
    QZ.d(fZ, {
      b: () => aZ
    })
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
  },
  39545: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      let {
        afterJoin: QZ,
        joining: aZ,
        idle: sZ,
        fetchFile: GZ,
        GZ: pZ = () => !1
      } = fZ;
      const yZ = fZ => {
        fZ >= ZZ.length || pZ() || QZ((() => {
          sZ((() => {
            pZ() || (aZ() ? yZ(fZ) : GZ(ZZ[fZ]).catch((() => {})).finally((() => {
              yZ(fZ + 1)
            })))
          }))
        }))
      };
      yZ(0)
    }
    QZ.d(fZ, {
      b: () => aZ
    })
  },
  39560: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      d: () => pZ,
      g: () => GZ,
      j: () => sZ
    });
    class aZ {
      constructor(ZZ) {
        this.maxMs = ZZ, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(ZZ) {
        this.entered(), "settled" === this.phase ? ZZ() : this.waiters.push(ZZ)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const ZZ = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (ZZ > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), ZZ);
        else {
          this.phase = "settled";
          for (const ZZ of this.waiters.splice(0)) try {
            ZZ()
          } catch (fZ) {
            console.error("A wait for the join's chunks failed", fZ)
          }
        }
      }
    }
    const sZ = new aZ(8e3),
      GZ = new aZ(6e4);

    function pZ() {
      sZ.chunkArrived(), GZ.chunkArrived()
    }

    function yZ() {
      sZ.worldReset(), GZ.worldReset()
    }
  },
  39538: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39554: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      f: () => KZ,
      g: () => vZ
    });
    var aZ = QZ(20),
      sZ = QZ(1265),
      GZ = QZ(39560),
      pZ = QZ(23),
      yZ = QZ(944);

    function rZ(ZZ, fZ, QZ) {
      const aZ = QZ => {
          (0, sZ.b)(fZ(), (() => {
            "inGame" === fZ() ? ZZ.whenSettled(QZ) : QZ()
          }))
        },
        GZ = pZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
          if ("inGame" !== fZ)
            for (const QZ of ZZ.left()) aZ(QZ);
          else ZZ.entered()
        }));
      return {
        wait: {
          afterJoin: aZ,
          joining: () => {
            const QZ = fZ();
            return (0, sZ.f)(QZ) || "inGame" === QZ && !ZZ.settled
          },
          idle: QZ
        },
        settledIdle: (ZZ, fZ) => {
          let sZ = null,
            GZ = !1;
          return aZ((() => {
            GZ || (sZ = QZ(ZZ, fZ))
          })), () => {
            var ZZ;
            GZ = !0, null === (ZZ = sZ) || void 0 === ZZ || ZZ()
          }
        },
        stop: () => {
          pZ.l.unsubscribe(GZ)
        }
      }
    }
    const NZ = () => aZ.e.get("gameState"),
      gZ = rZ(GZ.g, NZ, yZ.i),
      IZ = rZ(GZ.j, NZ, yZ.i),
      CZ = gZ.wait,
      KZ = IZ.wait,
      vZ = IZ.settledIdle
  },
  39564: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ
    });
    var aZ = QZ(13968),
      sZ = QZ(39567),
      GZ = QZ(8451),
      pZ = QZ(39545);
    const yZ = function(ZZ) {
      const fZ = new Set,
        QZ = new Set,
        sZ = fZ => fZ.flatMap((fZ => {
          const QZ = (sZ = (0, aZ.q)(fZ).src, GZ = ZZ.canPlay, sZ.find((ZZ => {
            var fZ;
            const QZ = null === (fZ = /\.([^.]+)$/.exec(ZZ.split("?", 1)[0])) || void 0 === fZ ? void 0 : fZ[1];
            return void 0 !== QZ && GZ(QZ.toLowerCase())
          })));
          var sZ, GZ;
          return void 0 === QZ ? [] : [QZ]
        }));
      return GZ => {
        var yZ;
        const rZ = (0, aZ.h)(GZ),
          NZ = [];
        fZ.has(rZ) || (fZ.add(rZ), NZ.push(...sZ((0, aZ.j)(rZ).filter((ZZ => ZZ !== GZ)))));
        const [gZ, IZ] = null !== (yZ = [...aZ.e].find((ZZ => {
          let [, fZ] = ZZ;
          return fZ.includes(rZ)
        }))) && void 0 !== yZ ? yZ : [void 0, []];
        if (void 0 !== gZ && !QZ.has(gZ)) {
          QZ.add(gZ);
          for (const ZZ of IZ) fZ.has(ZZ) || (fZ.add(ZZ), NZ.push(...sZ((0, aZ.j)(ZZ))))
        }
        NZ.length > 0 && (0, pZ.b)(NZ, ZZ)
      }
    }({
      ...QZ(39554).c,
      fetchFile: sZ.b,
      canPlay: ZZ => !!GZ.Howler.codecs(ZZ)
    })
  },
  39569: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => oZ,
      g: () => zZ,
      k: () => qZ
    });
    var aZ = QZ(2275),
      sZ = QZ(8451);
    const GZ = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      pZ = .08,
      yZ = .1,
      rZ = 30;
    let NZ = null,
      gZ = !1,
      IZ = null,
      CZ = null,
      KZ = !1,
      vZ = !1;

    function uZ(ZZ) {
      return Math.min(2e4, ZZ.sampleRate / 2)
    }

    function qZ(ZZ) {
      KZ = ZZ, hZ()
    }

    function zZ(ZZ) {
      ZZ !== vZ && (0, aZ.l)("audio") && (0, aZ.i)("audio", "lava: muffle " + (ZZ ? "on" : "off")), vZ = ZZ, hZ()
    }

    function hZ() {
      const ZZ = vZ ? "lava" : KZ ? "water" : null;
      if (ZZ === IZ) return;
      const {
        ctx: fZ,
        masterGain: QZ
      } = sZ.howlerOutput;
      if (!fZ || !QZ) return IZ = null, void((0, aZ.l)("audio") && (0, aZ.i)("audio", `muffle: no audio output yet, not muffled (${null!==ZZ&&void 0!==ZZ?ZZ:"out"})`));
      IZ = ZZ, null !== CZ && (clearTimeout(CZ), CZ = null), NZ && NZ.context === fZ && gZ || (NZ = fZ.createBiquadFilter(), NZ.type = "lowpass", NZ.Q.value = GZ[null !== ZZ && void 0 !== ZZ ? ZZ : "water"].q, gZ = !1);
      const {
        frequency: qZ,
        Q: zZ
      } = NZ, hZ = fZ.currentTime;
      if (qZ.cancelScheduledValues(hZ), ZZ) {
        const {
          hz: sZ,
          q: yZ
        } = GZ[ZZ];
        return gZ ? (qZ.setValueAtTime(qZ.value, hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(zZ.value, hZ), zZ.linearRampToValueAtTime(yZ, hZ + pZ)) : (qZ.setValueAtTime(uZ(fZ), hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(yZ, hZ), NZ.connect(fZ.destination), QZ.connect(NZ), JZ(QZ, fZ.destination), gZ = !0, (0, aZ.l)("audio") && (0, aZ.i)("audio", `${ZZ}: low-pass in the graph (context ${fZ.state}, ${fZ.sampleRate} Hz)`)), void qZ.exponentialRampToValueAtTime(sZ, hZ + pZ)
      }
      qZ.setValueAtTime(qZ.value, hZ), qZ.exponentialRampToValueAtTime(uZ(fZ), hZ + yZ), CZ = setTimeout(nZ, 1e3 * yZ + rZ)
    }

    function oZ() {
      KZ = !1, vZ = !1, IZ = null, null !== CZ && (clearTimeout(CZ), CZ = null), nZ()
    }

    function nZ() {
      if (CZ = null, !gZ || !NZ) return;
      gZ = !1;
      const {
        masterGain: ZZ
      } = sZ.howlerOutput, fZ = NZ.context;
      ZZ && ZZ.context === fZ && (ZZ.connect(fZ.destination), JZ(ZZ, NZ)), NZ.disconnect(), (0, aZ.l)("audio") && (0, aZ.i)("audio", "muffle: low-pass out of the graph")
    }

    function JZ(ZZ, fZ) {
      try {
        ZZ.disconnect(fZ)
      } catch {}
    }(0, sZ.whenAudioOutput)((function() {
      (KZ || vZ) && hZ()
    }))
  },
  39577: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      e: () => aZ
    });
    class aZ {
      constructor(ZZ) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ZZ
      }
      setMultiplierType(ZZ, fZ) {
        var QZ;
        this.multipliers[ZZ] = fZ, null === (QZ = this._onUpdate) || void 0 === QZ || QZ.call(this)
      }
      removeMultiplier(ZZ) {
        var fZ;
        delete this.multipliers[ZZ], null === (fZ = this._onUpdate) || void 0 === fZ || fZ.call(this)
      }
      getMultiplierType(ZZ) {
        return this.multipliers[ZZ]
      }
      getTotalMultipliedVal() {
        let ZZ = 1;
        for (const fZ in this.multipliers) ZZ *= this.multipliers[fZ];
        return ZZ
      }
    }
    class sZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ZZ
      }
      setBooleanType(ZZ, fZ) {
        const QZ = this._getTotalBooleanVal();
        this.booleans[ZZ] = !!fZ;
        const aZ = this.getTotalBooleanVal();
        var sZ;
        aZ !== QZ && (null === (sZ = this._onUpdate) || void 0 === sZ || sZ.call(this, aZ, this.booleans));
        return aZ
      }
      removeBoolean(ZZ) {
        const fZ = this._getTotalBooleanVal();
        delete this.booleans[ZZ];
        const QZ = this._getTotalBooleanVal();
        var aZ;
        null !== QZ && QZ !== fZ && (null === (aZ = this._onUpdate) || void 0 === aZ || aZ.call(this, QZ, this.booleans));
        return null !== QZ && void 0 !== QZ && QZ
      }
      getBooleanType(ZZ) {
        return this.booleans[ZZ]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ZZ;
        null === (ZZ = this._onUpdate) || void 0 === ZZ || ZZ.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class GZ extends sZ {
      getTotalBooleanVal() {
        const ZZ = this._getTotalBooleanVal();
        if (null === ZZ) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ZZ
      }
      _getTotalBooleanVal() {
        let ZZ = !1,
          fZ = !1;
        for (const QZ in this.booleans) ZZ = !0, fZ ||= this.booleans[QZ];
        return ZZ ? fZ : null
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);