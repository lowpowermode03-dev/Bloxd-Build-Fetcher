export const id = 135;
export const ids = [133, 135];
export const modules = {
  39064: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      countDecodesAs: () => xt,
      decodedAudio: () => nt
    });
    var kt = Bt(6146),
      St = Bt(8159);
    const Nt = St.Howler,
      gt = new Map;
    let Lt = 0;
    const Yt = {
        song: 0,
        sound: 0
      },
      Dt = new WeakMap,
      dt = new WeakSet;

    function xt(tt, rt) {
      return Dt.set(tt, rt), tt
    }

    function nt() {
      return {
        bytes: Lt,
        songsDecoded: Yt.song,
        soundsDecoded: Yt.sound
      }
    }

    function Ut(tt) {
      if (dt.has(tt)) return;
      dt.add(tt);
      const rt = 1 === tt.decodeAudioData.length,
        Bt = tt.decodeAudioData.bind(tt);
      tt.decodeAudioData = (tt, kt, St) => {
        const dt = tt => {
          const rt = Nt._howls.filter((tt => "loaded" !== tt._state));
          try {
            null === kt || void 0 === kt || kt(tt)
          } finally {
            const Bt = rt.find((tt => "loaded" === tt._state));
            void 0 !== Bt && "string" === typeof Bt._src && function(tt, rt, Bt) {
              var kt;
              Lt += Bt - (null !== (kt = gt.get(rt)) && void 0 !== kt ? kt : 0), gt.set(rt, Bt);
              const St = Dt.get(tt);
              void 0 !== St && Yt[St]++
            }(Bt, Bt._src, tt.length * tt.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return tt
        };
        if (!rt) return Bt(tt, dt, St);
        const xt = Bt(tt).then(dt);
        return xt.catch((tt => {
          null === St || void 0 === St || St(tt)
        })), xt
      }
    }(0, kt.g)(nt);
    const Mt = St.Howl.prototype,
      it = Mt.init;
    Mt.init = function(tt) {
      return St.Howler.volume(), Nt.ctx && Ut(Nt.ctx), it.call(this, tt)
    };
    const Wt = Mt.unload;
    Mt.unload = function() {
      const tt = this._src,
        rt = Wt.call(this);
      if ("string" !== typeof tt) return rt;
      const Bt = gt.get(tt);
      return void 0 !== Bt && function(tt) {
        return !Nt._howls.some((rt => rt._src === tt || "string" === typeof rt._src && tt.indexOf(rt._src) >= 0))
      }(tt) && (gt.delete(tt), Lt -= Bt), rt
    }
  },
  8159: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      Howl: () => St.Howl,
      Howler: () => St.Howler,
      howlerOutput: () => Yt,
      howlerResumed: () => ht,
      musicOutput: () => Xt,
      readyAudioContext: () => jt,
      resumeHowler: () => wt,
      whenAudioOutput: () => Wt
    });
    var kt, St = Bt(8166),
      Nt = Bt(1120),
      gt = Bt(7361);
    const Lt = St.Howler,
      Yt = Lt;

    function Dt() {
      var tt, rt;
      if (Lt.ctx || !Lt.usingWebAudio || "undefined" === typeof AudioContext || !(0, gt.l)()) return;
      const Bt = navigator.audioSession;
      let kt;
      "auto" === (null === Bt || void 0 === Bt ? void 0 : Bt.type) && (Bt.type = "ambient");
      try {
        kt = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const St = kt.createGain();
      St.gain.setValueAtTime(Lt._muted ? 0 : null !== (tt = Lt._volume) && void 0 !== tt ? tt : 1, kt.currentTime), St.connect(kt.destination), Lt.ctx = kt, Lt.masterGain = St, null === (rt = Lt._setup) || void 0 === rt || rt.call(Lt)
    }
    Lt._mobileUnloaded = !0;
    const dt = Lt.volume.bind(St.Howler);
    Lt.volume = function() {
      return Dt(), dt(...arguments)
    };
    const xt = Lt.mute.bind(St.Howler);
    Lt.mute = tt => (Dt(), xt(tt));
    const nt = St.Howl.prototype,
      Ut = nt.init;
    nt.init = function(tt) {
      return Dt(), Ut.call(this, tt)
    };
    let Mt = [];
    const it = Lt._setup;

    function Wt(tt) {
      Lt.ctx && Lt.masterGain ? tt() : Mt.push(tt)
    }

    function ft() {
      for (; Lt._html5AudioPool.length < Lt.html5PoolSize;) {
        const tt = new Audio;
        tt._unlocked = !0, Lt._releaseHtml5Audio(tt)
      }
      for (const rt of Lt._howls)
        if (!rt._webAudio)
          for (const Bt of rt._getSoundIds()) {
            var tt;
            const kt = null === (tt = rt._soundById(Bt)) || void 0 === tt ? void 0 : tt._node;
            kt && !kt._unlocked && (kt._unlocked = !0, kt.load())
          }
    }
    Lt._setup = function() {
      if (null === it || void 0 === it || it.call(this), Lt.ctx && Lt.masterGain && Mt.length > 0) {
        const rt = Mt;
        Mt = [];
        for (const Bt of rt) try {
          Bt()
        } catch (tt) {
          console.error("Audio output waiter failed", tt)
        }
      }
    }, (0, gt.l)() && (Lt._unlockAudio = () => {
      const tt = Lt.ctx;
      if (Lt._audioUnlocked || !tt) return;
      Lt.autoUnlock = !1;
      const rt = tt.createBuffer(1, 1, 22050);
      Lt._scratchBuffer = rt;
      const Bt = new AbortController;
      let kt = "afterPaint";
      const St = () => {
          var kt;
          if (Lt._audioUnlocked) return;
          null === (kt = Lt._autoResume) || void 0 === kt || kt.call(Lt);
          const St = tt.createBufferSource();
          St.buffer = rt, St.connect(tt.destination), St.start(0), tt.resume().catch((() => {})), St.onended = () => {
            St.disconnect(0), Lt._audioUnlocked = !0, Bt.abort();
            for (const tt of Lt._howls) tt._emit("unlock")
          }
        },
        Yt = () => {
          ft(), St()
        },
        Dt = rt => {
          if (ft(), "inTap" === kt) {
            if ("running" === tt.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), St()
          } else "afterPaint" === kt && (kt = "queued", (0, Nt.d)(rt.timeStamp, (() => {
            kt = "inTap", St()
          })))
        };
      for (const Nt of ["touchstart", "touchend"]) document.addEventListener(Nt, Yt, {
        capture: !0,
        signal: Bt.signal
      });
      for (const Nt of gt.d) document.addEventListener(Nt, Dt, {
        capture: !0,
        signal: Bt.signal
      })
    });
    let Kt = 0;
    const Zt = null === (kt = Lt._autoSuspend) || void 0 === kt ? void 0 : kt.bind(St.Howler);

    function Xt() {
      jt();
      const {
        ctx: tt,
        masterGain: rt
      } = Lt;
      return tt && rt ? {
        ctx: tt,
        destination: rt,
        holdAwake: tt => {
          var rt, Bt;
          (Kt += tt ? 1 : -1, tt) ? null === (rt = Lt._autoResume) || void 0 === rt || rt.call(Lt): null === (Bt = Lt._autoSuspend) || void 0 === Bt || Bt.call(Lt)
        },
        sleep: () => {
          var rt;
          if (Kt > 0 || "suspending" === Lt.state || "running" !== tt.state) return;
          Qt(), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt);
          const Bt = Lt._suspendTimer;
          if (null === Bt || void 0 === Bt) return;
          clearTimeout(Bt), Lt._suspendTimer = null, Lt.state = "suspending";
          const kt = () => {
            var tt, rt;
            (Lt.state = "suspended", Lt._resumeAfterSuspend) && (delete Lt._resumeAfterSuspend, null === (tt = Lt._autoResume) || void 0 === tt || tt.call(Lt), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt))
          };
          tt.suspend().then(kt, kt)
        },
        wake: wt
      } : null
    }

    function Qt() {
      Lt._suspendTimer && (clearTimeout(Lt._suspendTimer), Lt._suspendTimer = null)
    }

    function wt() {
      const tt = Lt.ctx;
      if (tt && "running" !== tt.state) {
        if ("suspending" === Lt.state) return Lt._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
        Qt(), tt.resume().then(Ot, (() => {}))
      }
    }

    function ht() {
      "suspending" !== Lt.state ? Ot() : Lt._resumeAfterSuspend = !0
    }

    function Ot() {
      var tt;
      Lt.state = "running";
      for (const rt of Lt._howls) rt._emit("resume");
      null === (tt = Lt._autoSuspend) || void 0 === tt || tt.call(Lt)
    }

    function jt() {
      var tt;
      (Lt.volume(), Lt.ctx && Lt.autoUnlock) && (null === (tt = Lt._unlockAudio) || void 0 === tt || tt.call(Lt))
    }
    Zt && (Lt._autoSuspend = () => Kt > 0 ? St.Howler : Zt()), Promise.all([Bt.e(262), Bt.e(261)]).then((() => Bt(13661))).catch((tt => {
      console.error("Button click sound failed to load", tt)
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);