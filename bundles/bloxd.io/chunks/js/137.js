export const id = 137;
export const ids = [134, 137];
export const modules = {
  39497: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      countDecodesAs: () => Wh,
      decodedAudio: () => Th
    });
    var xh = Bh(6461),
      Vh = Bh(1876),
      kh = Bh(8465);
    const Oh = kh.Howler,
      vh = new Map;
    let Zh = 0;
    const Rh = {
        song: 0,
        sound: 0
      },
      nh = new WeakMap,
      oh = new WeakSet;

    function Wh(hh, bh) {
      return nh.set(hh, bh), hh
    }

    function Th() {
      return {
        bytes: Zh,
        songsDecoded: Rh.song,
        soundsDecoded: Rh.sound
      }
    }

    function Hh(hh) {
      if (oh.has(hh)) return;
      oh.add(hh);
      const bh = 1 === hh.decodeAudioData.length,
        Bh = hh.decodeAudioData.bind(hh);
      hh.decodeAudioData = (hh, xh, Vh) => {
        const kh = hh => {
          const bh = Oh._howls.filter((hh => "loaded" !== hh._state));
          try {
            null === xh || void 0 === xh || xh(hh)
          } finally {
            const Bh = bh.find((hh => "loaded" === hh._state));
            void 0 !== Bh && "string" === typeof Bh._src && function(hh, bh, Bh) {
              var xh, Vh;
              const kh = Bh.length * Bh.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                Oh = nh.get(hh);
              Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
                bytes: kh,
                songBuffer: th(hh) ? Bh : null
              }), void 0 !== Oh && Rh[Oh]++
            }(Bh, Bh._src, hh)
          }
          return hh
        };
        if (!bh) return Bh(hh, kh, Vh);
        const oh = Bh(hh).then(kh);
        return oh.catch((hh => {
          null === Vh || void 0 === Vh || Vh(hh)
        })), oh
      }
    }

    function th(hh) {
      return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
    }(0, xh.h)(Th);
    const fh = kh.Howl.prototype,
      Xh = fh.init;
    fh.init = function(hh) {
      return kh.Howler.volume(), Oh.ctx && Hh(Oh.ctx), Xh.call(this, hh)
    };
    const Kh = fh.unload;
    fh.unload = function() {
      const hh = this._src,
        bh = Kh.call(this);
      if ("string" !== typeof hh) return bh;
      const Bh = vh.get(hh);
      return void 0 !== Bh && function(hh) {
        return !Oh._howls.some((bh => bh._src === hh || "string" === typeof bh._src && hh.indexOf(bh._src) >= 0))
      }(hh) && (vh.delete(hh), Zh -= Bh.bytes, null !== Bh.songBuffer && function(hh) {
        const {
          port1: bh,
          port2: Bh
        } = new MessageChannel;
        try {
          for (let Bh = 0; Bh < hh.numberOfChannels; Bh++) {
            const xh = hh.getChannelData(Bh).buffer;
            bh.postMessage(xh, [xh])
          }
        } catch (xh) {
          console.warn("A stopped song's memory waits for the garbage collector:", xh)
        } finally {
          bh.close(), Bh.close()
        }
      }(Bh.songBuffer)), bh
    };
    const mh = fh._cleanBuffer;
    fh._cleanBuffer = function(hh) {
      const bh = hh.bufferSource,
        Bh = mh.call(this, hh);
      return bh && th(this) && (bh.buffer = null), Bh
    }
  },
  8465: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      Howl: () => Vh.Howl,
      Howler: () => Vh.Howler,
      howlerOutput: () => Zh,
      howlerResumed: () => ih,
      musicOutput: () => wh,
      readyAudioContext: () => Qh,
      resumeHowler: () => Ch,
      whenAudioOutput: () => fh
    });
    var xh, Vh = Bh(8467),
      kh = Bh(1123),
      Oh = Bh(7675);
    const vh = Vh.Howler,
      Zh = vh;

    function Rh() {
      var hh, bh;
      if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
      const Bh = navigator.audioSession;
      let xh;
      "auto" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && (Bh.type = "ambient");
      try {
        xh = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Vh = xh.createGain();
      Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
    }
    vh._mobileUnloaded = !0;
    const nh = vh.volume.bind(Vh.Howler);
    vh.volume = function() {
      return Rh(), nh(...arguments)
    };
    const oh = vh.mute.bind(Vh.Howler);
    vh.mute = hh => (Rh(), oh(hh));
    const Wh = Vh.Howl.prototype,
      Th = Wh.init;
    Wh.init = function(hh) {
      return Rh(), Th.call(this, hh)
    };
    let Hh = [];
    const th = vh._setup;

    function fh(hh) {
      vh.ctx && vh.masterGain ? hh() : Hh.push(hh)
    }

    function Xh() {
      for (; vh._html5AudioPool.length < vh.html5PoolSize;) {
        const hh = new Audio;
        hh._unlocked = !0, vh._releaseHtml5Audio(hh)
      }
      for (const bh of vh._howls)
        if (!bh._webAudio)
          for (const Bh of bh._getSoundIds()) {
            var hh;
            const xh = null === (hh = bh._soundById(Bh)) || void 0 === hh ? void 0 : hh._node;
            xh && !xh._unlocked && (xh._unlocked = !0, xh.load())
          }
    }
    vh._setup = function() {
      if (null === th || void 0 === th || th.call(this), vh.ctx && vh.masterGain && Hh.length > 0) {
        const bh = Hh;
        Hh = [];
        for (const Bh of bh) try {
          Bh()
        } catch (hh) {
          console.error("Audio output waiter failed", hh)
        }
      }
    }, (0, Oh.g)() && (vh._unlockAudio = () => {
      const hh = vh.ctx;
      if (vh._audioUnlocked || !hh) return;
      vh.autoUnlock = !1;
      const bh = hh.createBuffer(1, 1, 22050);
      vh._scratchBuffer = bh;
      const Bh = new AbortController;
      let xh = "afterPaint";
      const Vh = () => {
          var xh;
          if (vh._audioUnlocked) return;
          null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
          const Vh = hh.createBufferSource();
          Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
            Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
            for (const hh of vh._howls) hh._emit("unlock")
          }
        },
        Zh = () => {
          Xh(), Vh()
        },
        Rh = bh => {
          if (Xh(), "inTap" === xh) {
            if ("running" === hh.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vh()
          } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
            xh = "inTap", Vh()
          })))
        };
      for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
        capture: !0,
        signal: Bh.signal
      });
      for (const kh of Oh.b) document.addEventListener(kh, Rh, {
        capture: !0,
        signal: Bh.signal
      })
    });
    let Kh = 0;
    const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);

    function wh() {
      Qh();
      const {
        ctx: hh,
        masterGain: bh
      } = vh;
      return hh && bh ? {
        ctx: hh,
        destination: bh,
        holdAwake: hh => {
          var bh, Bh;
          (Kh += hh ? 1 : -1, hh) ? null === (bh = vh._autoResume) || void 0 === bh || bh.call(vh): null === (Bh = vh._autoSuspend) || void 0 === Bh || Bh.call(vh)
        },
        sleep: () => {
          var bh;
          if (Kh > 0 || "suspending" === vh.state || "running" !== hh.state) return;
          lh(), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh);
          const Bh = vh._suspendTimer;
          if (null === Bh || void 0 === Bh) return;
          clearTimeout(Bh), vh._suspendTimer = null, vh.state = "suspending";
          const xh = () => {
            var hh, bh;
            (vh.state = "suspended", vh._resumeAfterSuspend) && (delete vh._resumeAfterSuspend, null === (hh = vh._autoResume) || void 0 === hh || hh.call(vh), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh))
          };
          hh.suspend().then(xh, xh)
        },
        wake: Ch
      } : null
    }

    function lh() {
      vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
    }

    function Ch() {
      const hh = vh.ctx;
      if (hh && "running" !== hh.state) {
        if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
        lh(), hh.resume().then(Yh, (() => {}))
      }
    }

    function ih() {
      "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
    }

    function Yh() {
      var hh;
      vh.state = "running";
      for (const bh of vh._howls) bh._emit("resume");
      null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
    }

    function Qh() {
      var hh;
      (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
    }
    mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
      console.error("Button click sound failed to load", hh)
    }))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);