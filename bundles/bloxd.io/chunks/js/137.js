export const id = 137;
export const ids = [133, 137];
export const modules = {
  42256: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      recoverAudio: () => Lt
    });
    var kt = Bt(1120),
      St = Bt(8159),
      Nt = Bt(7361);
    let gt = null;

    function Lt(tt) {
      var rt;
      const Bt = St.howlerOutput.ctx;
      if (!Bt) return;
      if (null === (rt = gt) || void 0 === rt || rt.abort(), gt = null, "hidden" !== document.visibilityState && ("running" === Bt.state ? (0, St.howlerResumed)() : (0, St.resumeHowler)(), tt()), "running" === Bt.state) return;
      const Lt = new AbortController;
      gt = Lt;
      const Yt = tt => {
        "running" !== Bt.state ? (0, kt.d)(tt.timeStamp, St.resumeHowler) : Lt.abort()
      };
      for (const kt of Nt.g) document.addEventListener(kt, Yt, {
        capture: !0,
        signal: Lt.signal
      });
      Bt.addEventListener("statechange", (() => {
        "running" === Bt.state && Lt.abort()
      }), {
        signal: Lt.signal
      })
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