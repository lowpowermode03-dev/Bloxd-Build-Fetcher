export const id = 138;
export const ids = [135, 138];
export const modules = {
  40043: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      countDecodesAs: () => AU,
      decodedAudio: () => nU
    });
    var EU = aU(6784),
      cU = aU(1179),
      XU = aU(8734);
    const dU = XU.Howler,
      HU = new Map;
    let sU = 0;
    const hU = {
        song: 0,
        sound: 0
      },
      DU = new WeakMap,
      vU = new WeakSet;

    function AU(UU, pU) {
      return DU.set(UU, pU), UU
    }

    function nU() {
      return {
        bytes: sU,
        songsDecoded: hU.song,
        soundsDecoded: hU.sound
      }
    }

    function MU(UU) {
      if (vU.has(UU)) return;
      vU.add(UU);
      const pU = 1 === UU.decodeAudioData.length,
        aU = UU.decodeAudioData.bind(UU);
      UU.decodeAudioData = (UU, EU, cU) => {
        const XU = UU => {
          const pU = dU._howls.filter((UU => "loaded" !== UU._state));
          try {
            null === EU || void 0 === EU || EU(UU)
          } finally {
            const aU = pU.find((UU => "loaded" === UU._state));
            void 0 !== aU && "string" === typeof aU._src && KU(aU, aU._src, UU)
          }
          return UU
        };
        if (!pU) return aU(UU, XU, cU);
        const HU = aU(UU).then(XU);
        return HU.catch((UU => {
          null === cU || void 0 === cU || cU(UU)
        })), HU
      }
    }

    function KU(UU, pU, aU) {
      var EU, cU;
      const XU = aU.length * aU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
        dU = DU.get(UU);
      sU += XU - (null !== (EU = null === (cU = HU.get(pU)) || void 0 === cU ? void 0 : cU.bytes) && void 0 !== EU ? EU : 0), HU.set(pU, {
        bytes: XU,
        songBuffer: VU(UU) ? aU : null
      }), void 0 !== dU && hU[dU]++
    }

    function VU(UU) {
      return "song" === DU.get(UU) && (0, cU.l)("userAgentData" in navigator, navigator.userAgent)
    }

    function bU(UU) {
      const {
        port1: pU,
        port2: aU
      } = new MessageChannel;
      try {
        for (let aU = 0; aU < UU.numberOfChannels; aU++) {
          const EU = UU.getChannelData(aU).buffer;
          pU.postMessage(EU, [EU])
        }
      } catch (EU) {
        console.warn("A stopped song's memory waits for the garbage collector:", EU)
      } finally {
        pU.close(), aU.close()
      }
    }

    function CU(UU) {
      return !dU._howls.some((pU => pU._src === UU || "string" === typeof pU._src && UU.indexOf(pU._src) >= 0))
    }(0, EU.g)(nU);
    const rU = XU.Howl.prototype,
      TU = rU.init;
    rU.init = function(UU) {
      return XU.Howler.volume(), dU.ctx && MU(dU.ctx), TU.call(this, UU)
    };
    const fU = rU.unload;
    rU.unload = function() {
      const UU = this._src,
        pU = fU.call(this);
      if ("string" !== typeof UU) return pU;
      const aU = HU.get(UU);
      return void 0 !== aU && CU(UU) && (HU.delete(UU), sU -= aU.bytes, null !== aU.songBuffer && bU(aU.songBuffer)), pU
    };
    const WU = rU._cleanBuffer;
    rU._cleanBuffer = function(UU) {
      const pU = UU.bufferSource,
        aU = WU.call(this, UU);
      return pU && VU(this) && (pU.buffer = null), aU
    }
  },
  8734: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      Howl: () => EU.Howl,
      Howler: () => EU.Howler,
      howlerOutput: () => vU,
      howlerResumed: () => PU,
      musicOutput: () => lU,
      readyAudioContext: () => ZU,
      resumeHowler: () => FU,
      whenAudioOutput: () => TU
    });
    var EU = aU(8739),
      cU = aU(1203),
      XU = aU(1618);
    const dU = new WeakSet;

    function HU(UU, pU) {
      if (dU.has(UU)) return void(UU._state = "loading");
      const aU = "string" === typeof UU._src ? [UU._src] : UU._src,
        EU = () => {
          UU._src = aU.map(XU.i), pU()
        },
        cU = UU._webAudio && aU.length > 0 ? (0, XU.l)(aU[0]) : null;
      if (null === cU) return void EU();
      const HU = UU._state;
      UU._state = "loading", dU.add(UU);
      const sU = performance.now();
      cU.then((() => {
        if (dU.delete(UU), "loading" === UU._state) {
          if (UU._state = HU, performance.now() - sU > 1e3)
            for (const pU of UU._sounds) pU._muted ||= !pU._loop;
          EU()
        }
      }))
    }
    var sU, hU = aU(8009);
    const DU = EU.Howler,
      vU = DU;

    function AU() {
      var UU, pU;
      if (DU.ctx || !DU.usingWebAudio || "undefined" === typeof AudioContext || !(0, hU.m)()) return;
      const aU = navigator.audioSession;
      let EU;
      "auto" === (null === aU || void 0 === aU ? void 0 : aU.type) && (aU.type = "ambient");
      try {
        EU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const cU = EU.createGain();
      cU.gain.setValueAtTime(DU._muted ? 0 : null !== (UU = DU._volume) && void 0 !== UU ? UU : 1, EU.currentTime), cU.connect(EU.destination), DU.ctx = EU, DU.masterGain = cU, null === (pU = DU._setup) || void 0 === pU || pU.call(DU)
    }
    DU._mobileUnloaded = !0;
    const nU = DU.volume.bind(EU.Howler);
    DU.volume = function() {
      return AU(), nU(...arguments)
    };
    const MU = DU.mute.bind(EU.Howler);
    DU.mute = UU => (AU(), MU(UU));
    const KU = EU.Howl.prototype,
      VU = KU.init;
    KU.init = function(UU) {
      return AU(), VU.call(this, UU)
    };
    const bU = KU.load;
    KU.load = function() {
      return HU(this, (() => {
        bU.call(this)
      })), this
    };
    let CU = [];
    const rU = DU._setup;

    function TU(UU) {
      DU.ctx && DU.masterGain ? UU() : CU.push(UU)
    }

    function fU() {
      for (; DU._html5AudioPool.length < DU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, DU._releaseHtml5Audio(UU)
      }
      for (const pU of DU._howls)
        if (!pU._webAudio)
          for (const aU of pU._getSoundIds()) {
            var UU;
            const EU = null === (UU = pU._soundById(aU)) || void 0 === UU ? void 0 : UU._node;
            EU && !EU._unlocked && (EU._unlocked = !0, EU.load())
          }
    }
    DU._setup = function() {
      if (null === rU || void 0 === rU || rU.call(this), DU.ctx && DU.masterGain && CU.length > 0) {
        const pU = CU;
        CU = [];
        for (const aU of pU) try {
          aU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, hU.m)() && (DU._unlockAudio = () => {
      const UU = DU.ctx;
      if (DU._audioUnlocked || !UU) return;
      DU.autoUnlock = !1;
      const pU = UU.createBuffer(1, 1, 22050);
      DU._scratchBuffer = pU;
      const aU = new AbortController;
      let EU = "afterPaint";
      const XU = () => {
          var EU;
          if (DU._audioUnlocked) return;
          null === (EU = DU._autoResume) || void 0 === EU || EU.call(DU);
          const cU = UU.createBufferSource();
          cU.buffer = pU, cU.connect(UU.destination), cU.start(0), UU.resume().catch((() => {})), cU.onended = () => {
            cU.disconnect(0), DU._audioUnlocked = !0, aU.abort();
            for (const UU of DU._howls) UU._emit("unlock")
          }
        },
        dU = () => {
          fU(), XU()
        },
        HU = pU => {
          if (fU(), "inTap" === EU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XU()
          } else "afterPaint" === EU && (EU = "queued", (0, cU.b)(pU.timeStamp, (() => {
            EU = "inTap", XU()
          })))
        };
      for (const cU of ["touchstart", "touchend"]) document.addEventListener(cU, dU, {
        capture: !0,
        signal: aU.signal
      });
      for (const cU of hU.c) document.addEventListener(cU, HU, {
        capture: !0,
        signal: aU.signal
      })
    });
    let WU = 0;
    const qU = null === (sU = DU._autoSuspend) || void 0 === sU ? void 0 : sU.bind(EU.Howler);

    function lU() {
      ZU();
      const {
        ctx: UU,
        masterGain: pU
      } = DU;
      return UU && pU ? {
        ctx: UU,
        destination: pU,
        holdAwake: UU => {
          var pU, aU;
          (WU += UU ? 1 : -1, UU) ? null === (pU = DU._autoResume) || void 0 === pU || pU.call(DU): null === (aU = DU._autoSuspend) || void 0 === aU || aU.call(DU)
        },
        sleep: () => {
          var pU;
          if (WU > 0 || "suspending" === DU.state || "running" !== UU.state) return;
          RU(), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU);
          const aU = DU._suspendTimer;
          if (null === aU || void 0 === aU) return;
          clearTimeout(aU), DU._suspendTimer = null, DU.state = "suspending";
          const EU = () => {
            var UU, pU;
            (DU.state = "suspended", DU._resumeAfterSuspend) && (delete DU._resumeAfterSuspend, null === (UU = DU._autoResume) || void 0 === UU || UU.call(DU), null === (pU = DU._autoSuspend) || void 0 === pU || pU.call(DU))
          };
          UU.suspend().then(EU, EU)
        },
        wake: FU
      } : null
    }

    function RU() {
      DU._suspendTimer && (clearTimeout(DU._suspendTimer), DU._suspendTimer = null)
    }

    function FU() {
      const UU = DU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === DU.state) return DU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        RU(), UU.resume().then(IU, (() => {}))
      }
    }

    function PU() {
      "suspending" !== DU.state ? IU() : DU._resumeAfterSuspend = !0
    }

    function IU() {
      var UU;
      DU.state = "running";
      for (const pU of DU._howls) pU._emit("resume");
      null === (UU = DU._autoSuspend) || void 0 === UU || UU.call(DU)
    }

    function ZU() {
      var UU;
      (DU.volume(), DU.ctx && DU.autoUnlock) && (null === (UU = DU._unlockAudio) || void 0 === UU || UU.call(DU))
    }
    qU && (DU._autoSuspend = () => WU > 0 ? EU.Howler : qU()), Promise.all([aU.e(268), aU.e(267)]).then((() => aU(14377))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);