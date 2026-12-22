export const id = 131;
export const ids = [128, 130, 131];
export const modules = {
  38839: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      countDecodesAs: () => jk,
      decodedAudio: () => Mk
    });
    var Qk = Gk(6009),
      hk = Gk(7847);
    const ck = hk.Howler,
      xk = new Map;
    let Hk = 0;
    const Jk = {
        song: 0,
        sound: 0
      },
      dk = new WeakMap,
      Zk = new WeakSet;

    function jk(kk, mk) {
      return dk.set(kk, mk), kk
    }

    function Mk() {
      return {
        bytes: Hk,
        songsDecoded: Jk.song,
        soundsDecoded: Jk.sound
      }
    }

    function nk(kk) {
      if (Zk.has(kk)) return;
      Zk.add(kk);
      const mk = 1 === kk.decodeAudioData.length,
        Gk = kk.decodeAudioData.bind(kk);
      kk.decodeAudioData = (kk, Qk, hk) => {
        const Zk = kk => {
          const mk = ck._howls.filter((kk => "loaded" !== kk._state));
          try {
            null === Qk || void 0 === Qk || Qk(kk)
          } finally {
            const Gk = mk.find((kk => "loaded" === kk._state));
            void 0 !== Gk && "string" === typeof Gk._src && function(kk, mk, Gk) {
              var Qk;
              Hk += Gk - (null !== (Qk = xk.get(mk)) && void 0 !== Qk ? Qk : 0), xk.set(mk, Gk);
              const hk = dk.get(kk);
              void 0 !== hk && Jk[hk]++
            }(Gk, Gk._src, kk.length * kk.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return kk
        };
        if (!mk) return Gk(kk, Zk, hk);
        const jk = Gk(kk).then(Zk);
        return jk.catch((kk => {
          null === hk || void 0 === hk || hk(kk)
        })), jk
      }
    }(0, Qk.g)(Mk);
    const ek = hk.Howl.prototype,
      Xk = ek.init;
    ek.init = function(kk) {
      return hk.Howler.volume(), ck.ctx && nk(ck.ctx), Xk.call(this, kk)
    };
    const Uk = ek.unload;
    ek.unload = function() {
      const kk = this._src,
        mk = Uk.call(this);
      if ("string" !== typeof kk) return mk;
      const Gk = xk.get(kk);
      return void 0 !== Gk && function(kk) {
        return !ck._howls.some((mk => mk._src === kk || "string" === typeof mk._src && kk.indexOf(mk._src) >= 0))
      }(kk) && (xk.delete(kk), Hk -= Gk), mk
    }
  },
  38866: (kk, mk, Gk) => {
    async function Qk(kk) {
      const mk = await fetch(kk, {
        priority: "low"
      });
      if (!mk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${mk.status}`);
      const Gk = mk.body.getReader();
      for (; !(await Gk.read()).done;);
    }
    Gk.d(mk, {
      e: () => Qk
    })
  },
  7847: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      Howl: () => hk.Howl,
      Howler: () => hk.Howler,
      howlerOutput: () => Jk,
      howlerResumed: () => Pk,
      musicOutput: () => qk,
      readyAudioContext: () => ik,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Uk
    });
    var Qk, hk = Gk(7852),
      ck = Gk(1114),
      xk = Gk(7197);
    const Hk = hk.Howler,
      Jk = Hk;

    function dk() {
      var kk, mk;
      if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
      const Gk = navigator.audioSession;
      let Qk;
      "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
      try {
        Qk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const hk = Qk.createGain();
      hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
    }
    Hk._mobileUnloaded = !0;
    const Zk = Hk.volume.bind(hk.Howler);
    Hk.volume = function() {
      return dk(), Zk(...arguments)
    };
    const jk = Hk.mute.bind(hk.Howler);
    Hk.mute = kk => (dk(), jk(kk));
    const Mk = hk.Howl.prototype,
      nk = Mk.init;
    Mk.init = function(kk) {
      return dk(), nk.call(this, kk)
    };
    let ek = [];
    const Xk = Hk._setup;

    function Uk(kk) {
      Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
    }

    function gk() {
      for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
      }
      for (const mk of Hk._howls)
        if (!mk._webAudio)
          for (const Gk of mk._getSoundIds()) {
            var kk;
            const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
            Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
          }
    }
    Hk._setup = function() {
      if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
        const mk = ek;
        ek = [];
        for (const Gk of mk) try {
          Gk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, xk.i)() && (Hk._unlockAudio = () => {
      const kk = Hk.ctx;
      if (Hk._audioUnlocked || !kk) return;
      Hk.autoUnlock = !1;
      const mk = kk.createBuffer(1, 1, 22050);
      Hk._scratchBuffer = mk;
      const Gk = new AbortController;
      let Qk = "afterPaint";
      const hk = () => {
          var Qk;
          if (Hk._audioUnlocked) return;
          null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
          const hk = kk.createBufferSource();
          hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
            hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
            for (const kk of Hk._howls) kk._emit("unlock")
          }
        },
        Jk = () => {
          gk(), hk()
        },
        dk = mk => {
          if (gk(), "inTap" === Qk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
          } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
            Qk = "inTap", hk()
          })))
        };
      for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
        capture: !0,
        signal: Gk.signal
      });
      for (const ck of xk.b) document.addEventListener(ck, dk, {
        capture: !0,
        signal: Gk.signal
      })
    });
    let lk = 0;
    const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);

    function qk() {
      ik();
      const {
        ctx: kk,
        masterGain: mk
      } = Hk;
      return kk && mk ? {
        ctx: kk,
        destination: mk,
        holdAwake: kk => {
          var mk, Gk;
          (lk += kk ? 1 : -1, kk) ? null === (mk = Hk._autoResume) || void 0 === mk || mk.call(Hk): null === (Gk = Hk._autoSuspend) || void 0 === Gk || Gk.call(Hk)
        },
        sleep: () => {
          var mk;
          if (lk > 0 || "suspending" === Hk.state || "running" !== kk.state) return;
          Ck(), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk);
          const Gk = Hk._suspendTimer;
          if (null === Gk || void 0 === Gk) return;
          clearTimeout(Gk), Hk._suspendTimer = null, Hk.state = "suspending";
          const Qk = () => {
            var kk, mk;
            (Hk.state = "suspended", Hk._resumeAfterSuspend) && (delete Hk._resumeAfterSuspend, null === (kk = Hk._autoResume) || void 0 === kk || kk.call(Hk), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk))
          };
          kk.suspend().then(Qk, Qk)
        },
        wake: Rk
      } : null
    }

    function Ck() {
      Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
    }

    function Rk() {
      const kk = Hk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Ck(), kk.resume().then(Lk, (() => {}))
      }
    }

    function Pk() {
      "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
    }

    function Lk() {
      var kk;
      Hk.state = "running";
      for (const mk of Hk._howls) mk._emit("resume");
      null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
    }

    function ik() {
      var kk;
      (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
    }
    pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  38843: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      let {
        afterJoin: Gk,
        joining: Qk,
        idle: hk,
        fetchFile: ck,
        Nm: xk = () => !1
      } = mk;
      const Hk = mk => {
        mk >= kk.length || xk() || Gk((() => {
          hk((() => {
            xk() || (Qk() ? Hk(mk) : ck(kk[mk]).catch((() => {})).finally((() => {
              Hk(mk + 1)
            })))
          }))
        }))
      };
      Hk(0)
    }
    Gk.d(mk, {
      d: () => Qk
    })
  },
  38854: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => xk,
      h: () => ck,
      k: () => hk
    });
    class Qk {
      constructor(kk) {
        this.maxMs = kk, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(kk) {
        this.entered(), "settled" === this.phase ? kk() : this.waiters.push(kk)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const kk = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (kk > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), kk);
        else {
          this.phase = "settled";
          for (const kk of this.waiters.splice(0)) try {
            kk()
          } catch (mk) {
            console.error("A wait for the join's chunks failed", mk)
          }
        }
      }
    }
    const hk = new Qk(8e3),
      ck = new Qk(6e4);

    function xk() {
      hk.chunkArrived(), ck.chunkArrived()
    }

    function Hk() {
      hk.worldReset(), ck.worldReset()
    }
  },
  38841: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38849: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk,
      f: () => nk,
      j: () => ek
    });
    var Qk = Gk(19),
      hk = Gk(1196),
      ck = Gk(38854),
      xk = Gk(27),
      Hk = Gk(932);

    function Jk(kk, mk, Gk) {
      const Qk = Gk => {
          (0, hk.e)(mk(), (() => {
            "inGame" === mk() ? kk.whenSettled(Gk) : Gk()
          }))
        },
        ck = xk.l.subscribe("appManagerUpdated|gameState", (mk => {
          if ("inGame" !== mk)
            for (const Gk of kk.left()) Qk(Gk);
          else kk.entered()
        }));
      return {
        wait: {
          afterJoin: Qk,
          joining: () => {
            const Gk = mk();
            return (0, hk.i)(Gk) || "inGame" === Gk && !kk.settled
          },
          idle: Gk
        },
        settledIdle: (kk, mk) => {
          let hk = null,
            ck = !1;
          return Qk((() => {
            ck || (hk = Gk(kk, mk))
          })), () => {
            var kk;
            ck = !0, null === (kk = hk) || void 0 === kk || kk()
          }
        },
        stop: () => {
          xk.l.unsubscribe(ck)
        }
      }
    }
    const dk = () => Qk.b.get("gameState"),
      Zk = Jk(ck.h, dk, Hk.h),
      jk = Jk(ck.k, dk, Hk.h),
      Mk = Zk.wait,
      nk = jk.wait,
      ek = jk.settledIdle
  },
  38858: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk
    });
    var Qk = Gk(13480),
      hk = Gk(38866),
      ck = Gk(7847),
      xk = Gk(38843);
    const Hk = function(kk) {
      const mk = new Set,
        Gk = new Set,
        hk = mk => mk.flatMap((mk => {
          const Gk = (hk = (0, Qk.q)(mk).src, ck = kk.canPlay, hk.find((kk => {
            var mk;
            const Gk = null === (mk = /\.([^.]+)$/.exec(kk.split("?", 1)[0])) || void 0 === mk ? void 0 : mk[1];
            return void 0 !== Gk && ck(Gk.toLowerCase())
          })));
          var hk, ck;
          return void 0 === Gk ? [] : [Gk]
        }));
      return ck => {
        var Hk;
        const Jk = (0, Qk.h)(ck),
          dk = [];
        mk.has(Jk) || (mk.add(Jk), dk.push(...hk((0, Qk.k)(Jk).filter((kk => kk !== ck)))));
        const [Zk, jk] = null !== (Hk = [...Qk.e].find((kk => {
          let [, mk] = kk;
          return mk.includes(Jk)
        }))) && void 0 !== Hk ? Hk : [void 0, []];
        if (void 0 !== Zk && !Gk.has(Zk)) {
          Gk.add(Zk);
          for (const kk of jk) mk.has(kk) || (mk.add(kk), dk.push(...hk((0, Qk.k)(kk))))
        }
        dk.length > 0 && (0, xk.d)(dk, kk)
      }
    }({
      ...Gk(38849).b,
      fetchFile: hk.e,
      canPlay: kk => !!ck.Howler.codecs(kk)
    })
  },
  38871: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => pk,
      h: () => gk,
      l: () => Uk
    });
    var Qk = Gk(1612),
      hk = Gk(7847);
    const ck = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      xk = .08,
      Hk = .1,
      Jk = 30;
    let dk = null,
      Zk = !1,
      jk = null,
      Mk = null,
      nk = !1,
      ek = !1;

    function Xk(kk) {
      return Math.min(2e4, kk.sampleRate / 2)
    }

    function Uk(kk) {
      nk = kk, lk()
    }

    function gk(kk) {
      kk !== ek && (0, Qk.u)("audio") && (0, Qk.m)("audio", "lava: muffle " + (kk ? "on" : "off")), ek = kk, lk()
    }

    function lk() {
      const kk = ek ? "lava" : nk ? "water" : null;
      if (kk === jk) return;
      const {
        ctx: mk,
        masterGain: Gk
      } = hk.howlerOutput;
      if (!mk || !Gk) return jk = null, void((0, Qk.u)("audio") && (0, Qk.m)("audio", `muffle: no audio output yet, not muffled (${null!==kk&&void 0!==kk?kk:"out"})`));
      jk = kk, null !== Mk && (clearTimeout(Mk), Mk = null), dk && dk.context === mk && Zk || (dk = mk.createBiquadFilter(), dk.type = "lowpass", dk.Q.value = ck[null !== kk && void 0 !== kk ? kk : "water"].q, Zk = !1);
      const {
        frequency: Uk,
        Q: gk
      } = dk, lk = mk.currentTime;
      if (Uk.cancelScheduledValues(lk), kk) {
        const {
          hz: hk,
          q: Hk
        } = ck[kk];
        return Zk ? (Uk.setValueAtTime(Uk.value, lk), gk.cancelScheduledValues(lk), gk.setValueAtTime(gk.value, lk), gk.linearRampToValueAtTime(Hk, lk + xk)) : (Uk.setValueAtTime(Xk(mk), lk), gk.cancelScheduledValues(lk), gk.setValueAtTime(Hk, lk), dk.connect(mk.destination), Gk.connect(dk), Ck(Gk, mk.destination), Zk = !0, (0, Qk.u)("audio") && (0, Qk.m)("audio", `${kk}: low-pass in the graph (context ${mk.state}, ${mk.sampleRate} Hz)`)), void Uk.exponentialRampToValueAtTime(hk, lk + xk)
      }
      Uk.setValueAtTime(Uk.value, lk), Uk.exponentialRampToValueAtTime(Xk(mk), lk + Hk), Mk = setTimeout(qk, 1e3 * Hk + Jk)
    }

    function pk() {
      nk = !1, ek = !1, jk = null, null !== Mk && (clearTimeout(Mk), Mk = null), qk()
    }

    function qk() {
      if (Mk = null, !Zk || !dk) return;
      Zk = !1;
      const {
        masterGain: kk
      } = hk.howlerOutput, mk = dk.context;
      kk && kk.context === mk && (kk.connect(mk.destination), Ck(kk, dk)), dk.disconnect(), (0, Qk.u)("audio") && (0, Qk.m)("audio", "muffle: low-pass out of the graph")
    }

    function Ck(kk, mk) {
      try {
        kk.disconnect(mk)
      } catch {}
    }(0, hk.whenAudioOutput)((function() {
      (nk || ek) && lk()
    }))
  },
  38873: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => Qk
    });
    class Qk {
      constructor(kk) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setMultiplierType(kk, mk) {
        var Gk;
        this.multipliers[kk] = mk, null === (Gk = this._onUpdate) || void 0 === Gk || Gk.call(this)
      }
      removeMultiplier(kk) {
        var mk;
        delete this.multipliers[kk], null === (mk = this._onUpdate) || void 0 === mk || mk.call(this)
      }
      getMultiplierType(kk) {
        return this.multipliers[kk]
      }
      getTotalMultipliedVal() {
        let kk = 1;
        for (const mk in this.multipliers) kk *= this.multipliers[mk];
        return kk
      }
    }
    class hk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setBooleanType(kk, mk) {
        const Gk = this._getTotalBooleanVal();
        this.booleans[kk] = !!mk;
        const Qk = this.getTotalBooleanVal();
        var hk;
        Qk !== Gk && (null === (hk = this._onUpdate) || void 0 === hk || hk.call(this, Qk, this.booleans));
        return Qk
      }
      removeBoolean(kk) {
        const mk = this._getTotalBooleanVal();
        delete this.booleans[kk];
        const Gk = this._getTotalBooleanVal();
        var Qk;
        null !== Gk && Gk !== mk && (null === (Qk = this._onUpdate) || void 0 === Qk || Qk.call(this, Gk, this.booleans));
        return null !== Gk && void 0 !== Gk && Gk
      }
      getBooleanType(kk) {
        return this.booleans[kk]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var kk;
        null === (kk = this._onUpdate) || void 0 === kk || kk.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class ck extends hk {
      getTotalBooleanVal() {
        const kk = this._getTotalBooleanVal();
        if (null === kk) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return kk
      }
      _getTotalBooleanVal() {
        let kk = !1,
          mk = !1;
        for (const Gk in this.booleans) kk = !0, mk ||= this.booleans[Gk];
        return kk ? mk : null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);