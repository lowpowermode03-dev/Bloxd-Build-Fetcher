export const id = 136;
export const ids = [133, 135, 136];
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
  39098: (tt, rt, Bt) => {
    async function kt(tt) {
      const rt = await fetch(tt, {
        priority: "low"
      });
      if (!rt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${rt.status}`);
      const Bt = rt.body.getReader();
      for (; !(await Bt.read()).done;);
    }
    Bt.d(rt, {
      c: () => kt
    })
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
  },
  39073: (tt, rt, Bt) => {
    function kt(tt, rt) {
      let {
        afterJoin: Bt,
        joining: kt,
        idle: St,
        fetchFile: Nt,
        PB: gt = () => !1
      } = rt;
      const Lt = rt => {
        rt >= tt.length || gt() || Bt((() => {
          St((() => {
            gt() || (kt() ? Lt(rt) : Nt(tt[rt]).catch((() => {})).finally((() => {
              Lt(rt + 1)
            })))
          }))
        }))
      };
      Lt(0)
    }
    Bt.d(rt, {
      c: () => kt
    })
  },
  39084: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => gt,
      i: () => Nt,
      k: () => St
    });
    class kt {
      constructor(tt) {
        this.maxMs = tt, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(tt) {
        this.entered(), "settled" === this.phase ? tt() : this.waiters.push(tt)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const tt = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (tt > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), tt);
        else {
          this.phase = "settled";
          for (const tt of this.waiters.splice(0)) try {
            tt()
          } catch (rt) {
            console.error("A wait for the join's chunks failed", rt)
          }
        }
      }
    }
    const St = new kt(8e3),
      Nt = new kt(6e4);

    function gt() {
      St.chunkArrived(), Nt.chunkArrived()
    }

    function Lt() {
      St.worldReset(), Nt.worldReset()
    }
  },
  39069: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    const kt = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39075: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      c: () => Ut,
      f: () => Mt
    });
    var kt = Bt(13),
      St = Bt(1226),
      Nt = Bt(39084),
      gt = Bt(19),
      Lt = Bt(956);

    function Yt(tt, rt, Bt) {
      const kt = Bt => {
          (0, St.d)(rt(), (() => {
            "inGame" === rt() ? tt.whenSettled(Bt) : Bt()
          }))
        },
        Nt = gt.g.subscribe("appManagerUpdated|gameState", (rt => {
          if ("inGame" !== rt)
            for (const Bt of tt.left()) kt(Bt);
          else tt.entered()
        }));
      return {
        wait: {
          afterJoin: kt,
          joining: () => {
            const Bt = rt();
            return (0, St.h)(Bt) || "inGame" === Bt && !tt.settled
          },
          idle: Bt
        },
        settledIdle: (tt, rt) => {
          let St = null,
            Nt = !1;
          return kt((() => {
            Nt || (St = Bt(tt, rt))
          })), () => {
            var tt;
            Nt = !0, null === (tt = St) || void 0 === tt || tt()
          }
        },
        stop: () => {
          gt.g.unsubscribe(Nt)
        }
      }
    }
    const Dt = () => kt.e.get("gameState"),
      dt = Yt(Nt.i, Dt, Lt.c),
      xt = Yt(Nt.k, Dt, Lt.c),
      nt = dt.wait,
      Ut = xt.wait,
      Mt = xt.settledIdle
  },
  39091: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(13672),
      St = Bt(39098),
      Nt = Bt(8159),
      gt = Bt(39073);
    const Lt = function(tt) {
      const rt = new Set,
        Bt = new Set,
        St = rt => rt.flatMap((rt => {
          const Bt = (St = (0, kt.v)(rt).src, Nt = tt.canPlay, St.find((tt => {
            var rt;
            const Bt = null === (rt = /\.([^.]+)$/.exec(tt.split("?", 1)[0])) || void 0 === rt ? void 0 : rt[1];
            return void 0 !== Bt && Nt(Bt.toLowerCase())
          })));
          var St, Nt;
          return void 0 === Bt ? [] : [Bt]
        }));
      return Nt => {
        var Lt;
        const Yt = (0, kt.k)(Nt),
          Dt = [];
        rt.has(Yt) || (rt.add(Yt), Dt.push(...St((0, kt.n)(Yt).filter((tt => tt !== Nt)))));
        const [dt, xt] = null !== (Lt = [...kt.d].find((tt => {
          let [, rt] = tt;
          return rt.includes(Yt)
        }))) && void 0 !== Lt ? Lt : [void 0, []];
        if (void 0 !== dt && !Bt.has(dt)) {
          Bt.add(dt);
          for (const tt of xt) rt.has(tt) || (rt.add(tt), Dt.push(...St((0, kt.n)(tt))))
        }
        Dt.length > 0 && (0, gt.c)(Dt, tt)
      }
    }({
      ...Bt(39075).b,
      fetchFile: St.c,
      canPlay: tt => !!Nt.Howler.codecs(tt)
    })
  },
  39103: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Zt,
      f: () => ft,
      g: () => Wt
    });
    var kt = Bt(1652),
      St = Bt(8159);
    const Nt = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      gt = .08,
      Lt = .1,
      Yt = 30;
    let Dt = null,
      dt = !1,
      xt = null,
      nt = null,
      Ut = !1,
      Mt = !1;

    function it(tt) {
      return Math.min(2e4, tt.sampleRate / 2)
    }

    function Wt(tt) {
      Ut = tt, Kt()
    }

    function ft(tt) {
      tt !== Mt && (0, kt.p)("audio") && (0, kt.l)("audio", "lava: muffle " + (tt ? "on" : "off")), Mt = tt, Kt()
    }

    function Kt() {
      const tt = Mt ? "lava" : Ut ? "water" : null;
      if (tt === xt) return;
      const {
        ctx: rt,
        masterGain: Bt
      } = St.howlerOutput;
      if (!rt || !Bt) return xt = null, void((0, kt.p)("audio") && (0, kt.l)("audio", `muffle: no audio output yet, not muffled (${null!==tt&&void 0!==tt?tt:"out"})`));
      xt = tt, null !== nt && (clearTimeout(nt), nt = null), Dt && Dt.context === rt && dt || (Dt = rt.createBiquadFilter(), Dt.type = "lowpass", Dt.Q.value = Nt[null !== tt && void 0 !== tt ? tt : "water"].q, dt = !1);
      const {
        frequency: Wt,
        Q: ft
      } = Dt, Kt = rt.currentTime;
      if (Wt.cancelScheduledValues(Kt), tt) {
        const {
          hz: St,
          q: Lt
        } = Nt[tt];
        return dt ? (Wt.setValueAtTime(Wt.value, Kt), ft.cancelScheduledValues(Kt), ft.setValueAtTime(ft.value, Kt), ft.linearRampToValueAtTime(Lt, Kt + gt)) : (Wt.setValueAtTime(it(rt), Kt), ft.cancelScheduledValues(Kt), ft.setValueAtTime(Lt, Kt), Dt.connect(rt.destination), Bt.connect(Dt), Qt(Bt, rt.destination), dt = !0, (0, kt.p)("audio") && (0, kt.l)("audio", `${tt}: low-pass in the graph (context ${rt.state}, ${rt.sampleRate} Hz)`)), void Wt.exponentialRampToValueAtTime(St, Kt + gt)
      }
      Wt.setValueAtTime(Wt.value, Kt), Wt.exponentialRampToValueAtTime(it(rt), Kt + Lt), nt = setTimeout(Xt, 1e3 * Lt + Yt)
    }

    function Zt() {
      Ut = !1, Mt = !1, xt = null, null !== nt && (clearTimeout(nt), nt = null), Xt()
    }

    function Xt() {
      if (nt = null, !dt || !Dt) return;
      dt = !1;
      const {
        masterGain: tt
      } = St.howlerOutput, rt = Dt.context;
      tt && tt.context === rt && (tt.connect(rt.destination), Qt(tt, Dt)), Dt.disconnect(), (0, kt.p)("audio") && (0, kt.l)("audio", "muffle: low-pass out of the graph")
    }

    function Qt(tt, rt) {
      try {
        tt.disconnect(rt)
      } catch {}
    }(0, St.whenAudioOutput)((function() {
      (Ut || Mt) && Kt()
    }))
  },
  39109: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      e: () => kt
    });
    class kt {
      constructor(tt) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setMultiplierType(tt, rt) {
        var Bt;
        this.multipliers[tt] = rt, null === (Bt = this._onUpdate) || void 0 === Bt || Bt.call(this)
      }
      removeMultiplier(tt) {
        var rt;
        delete this.multipliers[tt], null === (rt = this._onUpdate) || void 0 === rt || rt.call(this)
      }
      getMultiplierType(tt) {
        return this.multipliers[tt]
      }
      getTotalMultipliedVal() {
        let tt = 1;
        for (const rt in this.multipliers) tt *= this.multipliers[rt];
        return tt
      }
    }
    class St {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = tt
      }
      setBooleanType(tt, rt) {
        const Bt = this._getTotalBooleanVal();
        this.booleans[tt] = !!rt;
        const kt = this.getTotalBooleanVal();
        var St;
        kt !== Bt && (null === (St = this._onUpdate) || void 0 === St || St.call(this, kt, this.booleans));
        return kt
      }
      removeBoolean(tt) {
        const rt = this._getTotalBooleanVal();
        delete this.booleans[tt];
        const Bt = this._getTotalBooleanVal();
        var kt;
        null !== Bt && Bt !== rt && (null === (kt = this._onUpdate) || void 0 === kt || kt.call(this, Bt, this.booleans));
        return null !== Bt && void 0 !== Bt && Bt
      }
      getBooleanType(tt) {
        return this.booleans[tt]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var tt;
        null === (tt = this._onUpdate) || void 0 === tt || tt.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Nt extends St {
      getTotalBooleanVal() {
        const tt = this._getTotalBooleanVal();
        if (null === tt) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return tt
      }
      _getTotalBooleanVal() {
        let tt = !1,
          rt = !1;
        for (const Bt in this.booleans) tt = !0, rt ||= this.booleans[Bt];
        return tt ? rt : null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);