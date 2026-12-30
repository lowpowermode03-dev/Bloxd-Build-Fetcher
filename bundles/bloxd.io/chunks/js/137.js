export const id = 137;
export const ids = [134, 137];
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);