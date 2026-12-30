export const id = 136;
export const ids = [134, 136, 137];
export const modules = {
  39610: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      countDecodesAs: () => bw,
      decodedAudio: () => mw
    });
    var sw = xw(6542),
      Kw = xw(1169),
      ow = xw(8592);
    const vw = ow.Howler,
      Ow = new Map;
    let Ww = 0;
    const Sw = {
        song: 0,
        sound: 0
      },
      Cw = new WeakMap,
      Hw = new WeakSet;

    function bw(ww, dw) {
      return Cw.set(ww, dw), ww
    }

    function mw() {
      return {
        bytes: Ww,
        songsDecoded: Sw.song,
        soundsDecoded: Sw.sound
      }
    }

    function Dw(ww) {
      if (Hw.has(ww)) return;
      Hw.add(ww);
      const dw = 1 === ww.decodeAudioData.length,
        xw = ww.decodeAudioData.bind(ww);
      ww.decodeAudioData = (ww, sw, Kw) => {
        const ow = ww => {
          const dw = vw._howls.filter((ww => "loaded" !== ww._state));
          try {
            null === sw || void 0 === sw || sw(ww)
          } finally {
            const xw = dw.find((ww => "loaded" === ww._state));
            void 0 !== xw && "string" === typeof xw._src && function(ww, dw, xw) {
              var sw, Kw;
              const ow = xw.length * xw.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                vw = Cw.get(ww);
              Ww += ow - (null !== (sw = null === (Kw = Ow.get(dw)) || void 0 === Kw ? void 0 : Kw.bytes) && void 0 !== sw ? sw : 0), Ow.set(dw, {
                bytes: ow,
                songBuffer: Yw(ww) ? xw : null
              }), void 0 !== vw && Sw[vw]++
            }(xw, xw._src, ww)
          }
          return ww
        };
        if (!dw) return xw(ww, ow, Kw);
        const Hw = xw(ww).then(ow);
        return Hw.catch((ww => {
          null === Kw || void 0 === Kw || Kw(ww)
        })), Hw
      }
    }

    function Yw(ww) {
      return "song" === Cw.get(ww) && (0, Kw.n)("userAgentData" in navigator, navigator.userAgent)
    }(0, sw.h)(mw);
    const tw = ow.Howl.prototype,
      Mw = tw.init;
    tw.init = function(ww) {
      return ow.Howler.volume(), vw.ctx && Dw(vw.ctx), Mw.call(this, ww)
    };
    const nw = tw.unload;
    tw.unload = function() {
      const ww = this._src,
        dw = nw.call(this);
      if ("string" !== typeof ww) return dw;
      const xw = Ow.get(ww);
      return void 0 !== xw && function(ww) {
        return !vw._howls.some((dw => dw._src === ww || "string" === typeof dw._src && ww.indexOf(dw._src) >= 0))
      }(ww) && (Ow.delete(ww), Ww -= xw.bytes, null !== xw.songBuffer && function(ww) {
        const {
          port1: dw,
          port2: xw
        } = new MessageChannel;
        try {
          for (let xw = 0; xw < ww.numberOfChannels; xw++) {
            const sw = ww.getChannelData(xw).buffer;
            dw.postMessage(sw, [sw])
          }
        } catch (sw) {
          console.warn("A stopped song's memory waits for the garbage collector:", sw)
        } finally {
          dw.close(), xw.close()
        }
      }(xw.songBuffer)), dw
    };
    const Vw = tw._cleanBuffer;
    tw._cleanBuffer = function(ww) {
      const dw = ww.bufferSource,
        xw = Vw.call(this, ww);
      return dw && Yw(this) && (dw.buffer = null), xw
    }
  },
  14108: (ww, dw, xw) => {
    async function sw(ww) {
      const dw = await fetch(ww, {
        priority: "low"
      });
      if (!dw.ok) throw new Error(`Fetching ${ww} failed: HTTP ${dw.status}`);
      const xw = dw.body.getReader();
      for (; !(await xw.read()).done;);
    }
    xw.d(dw, {
      c: () => sw
    })
  },
  8592: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      Howl: () => Kw.Howl,
      Howler: () => Kw.Howler,
      howlerOutput: () => Ww,
      howlerResumed: () => yw,
      musicOutput: () => Iw,
      readyAudioContext: () => fw,
      resumeHowler: () => Pw,
      whenAudioOutput: () => tw
    });
    var sw, Kw = xw(8597),
      ow = xw(1195),
      vw = xw(7824);
    const Ow = Kw.Howler,
      Ww = Ow;

    function Sw() {
      var ww, dw;
      if (Ow.ctx || !Ow.usingWebAudio || "undefined" === typeof AudioContext || !(0, vw.m)()) return;
      const xw = navigator.audioSession;
      let sw;
      "auto" === (null === xw || void 0 === xw ? void 0 : xw.type) && (xw.type = "ambient");
      try {
        sw = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Kw = sw.createGain();
      Kw.gain.setValueAtTime(Ow._muted ? 0 : null !== (ww = Ow._volume) && void 0 !== ww ? ww : 1, sw.currentTime), Kw.connect(sw.destination), Ow.ctx = sw, Ow.masterGain = Kw, null === (dw = Ow._setup) || void 0 === dw || dw.call(Ow)
    }
    Ow._mobileUnloaded = !0;
    const Cw = Ow.volume.bind(Kw.Howler);
    Ow.volume = function() {
      return Sw(), Cw(...arguments)
    };
    const Hw = Ow.mute.bind(Kw.Howler);
    Ow.mute = ww => (Sw(), Hw(ww));
    const bw = Kw.Howl.prototype,
      mw = bw.init;
    bw.init = function(ww) {
      return Sw(), mw.call(this, ww)
    };
    let Dw = [];
    const Yw = Ow._setup;

    function tw(ww) {
      Ow.ctx && Ow.masterGain ? ww() : Dw.push(ww)
    }

    function Mw() {
      for (; Ow._html5AudioPool.length < Ow.html5PoolSize;) {
        const ww = new Audio;
        ww._unlocked = !0, Ow._releaseHtml5Audio(ww)
      }
      for (const dw of Ow._howls)
        if (!dw._webAudio)
          for (const xw of dw._getSoundIds()) {
            var ww;
            const sw = null === (ww = dw._soundById(xw)) || void 0 === ww ? void 0 : ww._node;
            sw && !sw._unlocked && (sw._unlocked = !0, sw.load())
          }
    }
    Ow._setup = function() {
      if (null === Yw || void 0 === Yw || Yw.call(this), Ow.ctx && Ow.masterGain && Dw.length > 0) {
        const dw = Dw;
        Dw = [];
        for (const xw of dw) try {
          xw()
        } catch (ww) {
          console.error("Audio output waiter failed", ww)
        }
      }
    }, (0, vw.m)() && (Ow._unlockAudio = () => {
      const ww = Ow.ctx;
      if (Ow._audioUnlocked || !ww) return;
      Ow.autoUnlock = !1;
      const dw = ww.createBuffer(1, 1, 22050);
      Ow._scratchBuffer = dw;
      const xw = new AbortController;
      let sw = "afterPaint";
      const Kw = () => {
          var sw;
          if (Ow._audioUnlocked) return;
          null === (sw = Ow._autoResume) || void 0 === sw || sw.call(Ow);
          const Kw = ww.createBufferSource();
          Kw.buffer = dw, Kw.connect(ww.destination), Kw.start(0), ww.resume().catch((() => {})), Kw.onended = () => {
            Kw.disconnect(0), Ow._audioUnlocked = !0, xw.abort();
            for (const ww of Ow._howls) ww._emit("unlock")
          }
        },
        Ww = () => {
          Mw(), Kw()
        },
        Sw = dw => {
          if (Mw(), "inTap" === sw) {
            if ("running" === ww.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kw()
          } else "afterPaint" === sw && (sw = "queued", (0, ow.d)(dw.timeStamp, (() => {
            sw = "inTap", Kw()
          })))
        };
      for (const ow of ["touchstart", "touchend"]) document.addEventListener(ow, Ww, {
        capture: !0,
        signal: xw.signal
      });
      for (const ow of vw.c) document.addEventListener(ow, Sw, {
        capture: !0,
        signal: xw.signal
      })
    });
    let nw = 0;
    const Vw = null === (sw = Ow._autoSuspend) || void 0 === sw ? void 0 : sw.bind(Kw.Howler);

    function Iw() {
      fw();
      const {
        ctx: ww,
        masterGain: dw
      } = Ow;
      return ww && dw ? {
        ctx: ww,
        destination: dw,
        holdAwake: ww => {
          var dw, xw;
          (nw += ww ? 1 : -1, ww) ? null === (dw = Ow._autoResume) || void 0 === dw || dw.call(Ow): null === (xw = Ow._autoSuspend) || void 0 === xw || xw.call(Ow)
        },
        sleep: () => {
          var dw;
          if (nw > 0 || "suspending" === Ow.state || "running" !== ww.state) return;
          Nw(), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow);
          const xw = Ow._suspendTimer;
          if (null === xw || void 0 === xw) return;
          clearTimeout(xw), Ow._suspendTimer = null, Ow.state = "suspending";
          const sw = () => {
            var ww, dw;
            (Ow.state = "suspended", Ow._resumeAfterSuspend) && (delete Ow._resumeAfterSuspend, null === (ww = Ow._autoResume) || void 0 === ww || ww.call(Ow), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow))
          };
          ww.suspend().then(sw, sw)
        },
        wake: Pw
      } : null
    }

    function Nw() {
      Ow._suspendTimer && (clearTimeout(Ow._suspendTimer), Ow._suspendTimer = null)
    }

    function Pw() {
      const ww = Ow.ctx;
      if (ww && "running" !== ww.state) {
        if ("suspending" === Ow.state) return Ow._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
        Nw(), ww.resume().then(Ew, (() => {}))
      }
    }

    function yw() {
      "suspending" !== Ow.state ? Ew() : Ow._resumeAfterSuspend = !0
    }

    function Ew() {
      var ww;
      Ow.state = "running";
      for (const dw of Ow._howls) dw._emit("resume");
      null === (ww = Ow._autoSuspend) || void 0 === ww || ww.call(Ow)
    }

    function fw() {
      var ww;
      (Ow.volume(), Ow.ctx && Ow.autoUnlock) && (null === (ww = Ow._unlockAudio) || void 0 === ww || ww.call(Ow))
    }
    Vw && (Ow._autoSuspend = () => nw > 0 ? Kw.Howler : Vw()), Promise.all([xw.e(265), xw.e(264)]).then((() => xw(14099))).catch((ww => {
      console.error("Button click sound failed to load", ww)
    }))
  },
  14128: (ww, dw, xw) => {
    function sw(ww, dw) {
      let {
        afterJoin: xw,
        joining: sw,
        idle: Kw,
        fetchFile: ow,
        Sw: vw = () => !1
      } = dw;
      const Ow = dw => {
        dw >= ww.length || vw() || xw((() => {
          Kw((() => {
            vw() || (sw() ? Ow(dw) : ow(ww[dw]).catch((() => {})).finally((() => {
              Ow(dw + 1)
            })))
          }))
        }))
      };
      Ow(0)
    }
    xw.d(dw, {
      d: () => sw
    })
  },
  14143: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      e: () => vw,
      f: () => ow,
      j: () => Kw
    });
    class sw {
      constructor(ww) {
        this.maxMs = ww, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(ww) {
        this.entered(), "settled" === this.phase ? ww() : this.waiters.push(ww)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const ww = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (ww > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), ww);
        else {
          this.phase = "settled";
          for (const ww of this.waiters.splice(0)) try {
            ww()
          } catch (dw) {
            console.error("A wait for the join's chunks failed", dw)
          }
        }
      }
    }
    const Kw = new sw(8e3),
      ow = new sw(6e4);

    function vw() {
      Kw.chunkArrived(), ow.chunkArrived()
    }

    function Ow() {
      Kw.worldReset(), ow.worldReset()
    }
  },
  39612: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  14136: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw,
      f: () => mw,
      i: () => Dw
    });
    var sw = xw(14),
      Kw = xw(1307),
      ow = xw(14143),
      vw = xw(17),
      Ow = xw(986);

    function Ww(ww, dw, xw) {
      const sw = xw => {
          (0, Kw.c)(dw(), (() => {
            "inGame" === dw() ? ww.whenSettled(xw) : xw()
          }))
        },
        ow = vw.m.subscribe("appManagerUpdated|gameState", (dw => {
          if ("inGame" !== dw)
            for (const xw of ww.left()) sw(xw);
          else ww.entered()
        }));
      return {
        wait: {
          afterJoin: sw,
          joining: () => {
            const xw = dw();
            return (0, Kw.g)(xw) || "inGame" === xw && !ww.settled
          },
          idle: xw
        },
        settledIdle: (ww, dw) => {
          let Kw = null,
            ow = !1;
          return sw((() => {
            ow || (Kw = xw(ww, dw))
          })), () => {
            var ww;
            ow = !0, null === (ww = Kw) || void 0 === ww || ww()
          }
        },
        stop: () => {
          vw.m.unsubscribe(ow)
        }
      }
    }
    const Sw = () => sw.c.get("gameState"),
      Cw = Ww(ow.f, Sw, Ow.e),
      Hw = Ww(ow.j, Sw, Ow.e),
      bw = Cw.wait,
      mw = Hw.wait,
      Dw = Hw.settledIdle
  },
  14120: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      g: () => Ww
    });
    var sw = xw(14125),
      Kw = xw(14108),
      ow = xw(8592),
      vw = xw(14128);

    function Ow(ww, dw) {
      return ww.find((ww => {
        var xw;
        const sw = null === (xw = /\.([^.]+)$/.exec(ww.split("?", 1)[0])) || void 0 === xw ? void 0 : xw[1];
        return void 0 !== sw && dw(sw.toLowerCase())
      }))
    }
    const Ww = function(ww) {
      const dw = new Set,
        xw = new Set,
        Kw = dw => dw.flatMap((dw => {
          const xw = Ow((0, sw.q)(dw).src, ww.canPlay);
          return void 0 === xw ? [] : [xw]
        }));
      return ow => {
        var Ow;
        const Ww = (0, sw.k)(ow),
          Sw = [];
        dw.has(Ww) || (dw.add(Ww), Sw.push(...Kw((0, sw.m)(Ww).filter((ww => ww !== ow)))));
        const [Cw, Hw] = null !== (Ow = [...sw.e].find((ww => {
          let [, dw] = ww;
          return dw.includes(Ww)
        }))) && void 0 !== Ow ? Ow : [void 0, []];
        if (void 0 !== Cw && !xw.has(Cw)) {
          xw.add(Cw);
          for (const ww of Hw) dw.has(ww) || (dw.add(ww), Sw.push(...Kw((0, sw.m)(ww))))
        }
        Sw.length > 0 && (0, vw.d)(Sw, ww)
      }
    }({
      ...xw(14136).e,
      fetchFile: Kw.c,
      canPlay: ww => !!ow.Howler.codecs(ww)
    })
  },
  39620: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Vw,
      f: () => Mw,
      j: () => tw
    });
    var sw = xw(2482),
      Kw = xw(8592);
    const ow = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      vw = .08,
      Ow = .1,
      Ww = 30;
    let Sw = null,
      Cw = !1,
      Hw = null,
      bw = null,
      mw = !1,
      Dw = !1;

    function Yw(ww) {
      return Math.min(2e4, ww.sampleRate / 2)
    }

    function tw(ww) {
      mw = ww, nw()
    }

    function Mw(ww) {
      ww !== Dw && (0, sw.m)("audio") && (0, sw.h)("audio", "lava: muffle " + (ww ? "on" : "off")), Dw = ww, nw()
    }

    function nw() {
      const ww = Dw ? "lava" : mw ? "water" : null;
      if (ww === Hw) return;
      const {
        ctx: dw,
        masterGain: xw
      } = Kw.howlerOutput;
      if (!dw || !xw) return Hw = null, void((0, sw.m)("audio") && (0, sw.h)("audio", `muffle: no audio output yet, not muffled (${null!==ww&&void 0!==ww?ww:"out"})`));
      Hw = ww, null !== bw && (clearTimeout(bw), bw = null), Sw && Sw.context === dw && Cw || (Sw = dw.createBiquadFilter(), Sw.type = "lowpass", Sw.Q.value = ow[null !== ww && void 0 !== ww ? ww : "water"].q, Cw = !1);
      const {
        frequency: tw,
        Q: Mw
      } = Sw, nw = dw.currentTime;
      if (tw.cancelScheduledValues(nw), ww) {
        const {
          hz: Kw,
          q: Ow
        } = ow[ww];
        return Cw ? (tw.setValueAtTime(tw.value, nw), Mw.cancelScheduledValues(nw), Mw.setValueAtTime(Mw.value, nw), Mw.linearRampToValueAtTime(Ow, nw + vw)) : (tw.setValueAtTime(Yw(dw), nw), Mw.cancelScheduledValues(nw), Mw.setValueAtTime(Ow, nw), Sw.connect(dw.destination), xw.connect(Sw), Nw(xw, dw.destination), Cw = !0, (0, sw.m)("audio") && (0, sw.h)("audio", `${ww}: low-pass in the graph (context ${dw.state}, ${dw.sampleRate} Hz)`)), void tw.exponentialRampToValueAtTime(Kw, nw + vw)
      }
      tw.setValueAtTime(tw.value, nw), tw.exponentialRampToValueAtTime(Yw(dw), nw + Ow), bw = setTimeout(Iw, 1e3 * Ow + Ww)
    }

    function Vw() {
      mw = !1, Dw = !1, Hw = null, null !== bw && (clearTimeout(bw), bw = null), Iw()
    }

    function Iw() {
      if (bw = null, !Cw || !Sw) return;
      Cw = !1;
      const {
        masterGain: ww
      } = Kw.howlerOutput, dw = Sw.context;
      ww && ww.context === dw && (ww.connect(dw.destination), Nw(ww, Sw)), Sw.disconnect(), (0, sw.m)("audio") && (0, sw.h)("audio", "muffle: low-pass out of the graph")
    }

    function Nw(ww, dw) {
      try {
        ww.disconnect(dw)
      } catch {}
    }(0, Kw.whenAudioOutput)((function() {
      (mw || Dw) && nw()
    }))
  },
  39625: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      f: () => sw
    });
    class sw {
      constructor(ww) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ww
      }
      setMultiplierType(ww, dw) {
        var xw;
        this.multipliers[ww] = dw, null === (xw = this._onUpdate) || void 0 === xw || xw.call(this)
      }
      removeMultiplier(ww) {
        var dw;
        delete this.multipliers[ww], null === (dw = this._onUpdate) || void 0 === dw || dw.call(this)
      }
      getMultiplierType(ww) {
        return this.multipliers[ww]
      }
      getTotalMultipliedVal() {
        let ww = 1;
        for (const dw in this.multipliers) ww *= this.multipliers[dw];
        return ww
      }
    }
    class Kw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ww
      }
      setBooleanType(ww, dw) {
        const xw = this._getTotalBooleanVal();
        this.booleans[ww] = !!dw;
        const sw = this.getTotalBooleanVal();
        var Kw;
        sw !== xw && (null === (Kw = this._onUpdate) || void 0 === Kw || Kw.call(this, sw, this.booleans));
        return sw
      }
      removeBoolean(ww) {
        const dw = this._getTotalBooleanVal();
        delete this.booleans[ww];
        const xw = this._getTotalBooleanVal();
        var sw;
        null !== xw && xw !== dw && (null === (sw = this._onUpdate) || void 0 === sw || sw.call(this, xw, this.booleans));
        return null !== xw && void 0 !== xw && xw
      }
      getBooleanType(ww) {
        return this.booleans[ww]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ww;
        null === (ww = this._onUpdate) || void 0 === ww || ww.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class ow extends Kw {
      getTotalBooleanVal() {
        const ww = this._getTotalBooleanVal();
        if (null === ww) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ww
      }
      _getTotalBooleanVal() {
        let ww = !1,
          dw = !1;
        for (const xw in this.booleans) ww = !0, dw ||= this.booleans[xw];
        return ww ? dw : null
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);