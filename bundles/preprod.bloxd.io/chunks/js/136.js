export const id = 136;
export const ids = [134, 136, 137];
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
  14125: (hh, bh, Bh) => {
    async function xh(hh) {
      const bh = await fetch(hh, {
        priority: "low"
      });
      if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
      const Bh = bh.body.getReader();
      for (; !(await Bh.read()).done;);
    }
    Bh.d(bh, {
      c: () => xh
    })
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
  },
  14156: (hh, bh, Bh) => {
    function xh(hh, bh) {
      let {
        afterJoin: Bh,
        joining: xh,
        idle: Vh,
        fetchFile: kh,
        Zh: Oh = () => !1
      } = bh;
      const vh = bh => {
        bh >= hh.length || Oh() || Bh((() => {
          Vh((() => {
            Oh() || (xh() ? vh(bh) : kh(hh[bh]).catch((() => {})).finally((() => {
              vh(bh + 1)
            })))
          }))
        }))
      };
      vh(0)
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  14167: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      h: () => kh,
      k: () => Vh
    });
    class xh {
      constructor(hh) {
        this.maxMs = hh, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(hh) {
        this.entered(), "settled" === this.phase ? hh() : this.waiters.push(hh)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const hh = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (hh > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), hh);
        else {
          this.phase = "settled";
          for (const hh of this.waiters.splice(0)) try {
            hh()
          } catch (bh) {
            console.error("A wait for the join's chunks failed", bh)
          }
        }
      }
    }
    const Vh = new xh(8e3),
      kh = new xh(6e4);

    function Oh() {
      Vh.chunkArrived(), kh.chunkArrived()
    }

    function vh() {
      Vh.worldReset(), kh.worldReset()
    }
  },
  39501: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  14162: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh,
      c: () => Th,
      f: () => Hh
    });
    var xh = Bh(19),
      Vh = Bh(1230),
      kh = Bh(14167),
      Oh = Bh(23),
      vh = Bh(913);

    function Zh(hh, bh, Bh) {
      const xh = Bh => {
          (0, Vh.e)(bh(), (() => {
            "inGame" === bh() ? hh.whenSettled(Bh) : Bh()
          }))
        },
        kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
          if ("inGame" !== bh)
            for (const Bh of hh.left()) xh(Bh);
          else hh.entered()
        }));
      return {
        wait: {
          afterJoin: xh,
          joining: () => {
            const Bh = bh();
            return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
          },
          idle: Bh
        },
        settledIdle: (hh, bh) => {
          let Vh = null,
            kh = !1;
          return xh((() => {
            kh || (Vh = Bh(hh, bh))
          })), () => {
            var hh;
            kh = !0, null === (hh = Vh) || void 0 === hh || hh()
          }
        },
        stop: () => {
          Oh.i.unsubscribe(kh)
        }
      }
    }
    const Rh = () => xh.d.get("gameState"),
      nh = Zh(kh.h, Rh, vh.h),
      oh = Zh(kh.k, Rh, vh.h),
      Wh = nh.wait,
      Th = oh.wait,
      Hh = oh.settledIdle
  },
  14142: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      e: () => Zh
    });
    var xh = Bh(14148),
      Vh = Bh(14125),
      kh = Bh(8465),
      Oh = Bh(14156);

    function vh(hh, bh) {
      return hh.find((hh => {
        var Bh;
        const xh = null === (Bh = /\.([^.]+)$/.exec(hh.split("?", 1)[0])) || void 0 === Bh ? void 0 : Bh[1];
        return void 0 !== xh && bh(xh.toLowerCase())
      }))
    }
    const Zh = function(hh) {
      const bh = new Set,
        Bh = new Set,
        Vh = bh => bh.flatMap((bh => {
          const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
          return void 0 === Bh ? [] : [Bh]
        }));
      return kh => {
        var vh;
        const Zh = (0, xh.h)(kh),
          Rh = [];
        bh.has(Zh) || (bh.add(Zh), Rh.push(...Vh((0, xh.l)(Zh).filter((hh => hh !== kh)))));
        const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
          let [, bh] = hh;
          return bh.includes(Zh)
        }))) && void 0 !== vh ? vh : [void 0, []];
        if (void 0 !== nh && !Bh.has(nh)) {
          Bh.add(nh);
          for (const hh of oh) bh.has(hh) || (bh.add(hh), Rh.push(...Vh((0, xh.l)(hh))))
        }
        Rh.length > 0 && (0, Oh.e)(Rh, hh)
      }
    }({
      ...Bh(14162).b,
      fetchFile: Vh.c,
      canPlay: hh => !!kh.Howler.codecs(hh)
    })
  },
  39509: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh,
      e: () => Xh,
      h: () => fh
    });
    var xh = Bh(2275),
      Vh = Bh(8465);
    const kh = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      Oh = .08,
      vh = .1,
      Zh = 30;
    let Rh = null,
      nh = !1,
      oh = null,
      Wh = null,
      Th = !1,
      Hh = !1;

    function th(hh) {
      return Math.min(2e4, hh.sampleRate / 2)
    }

    function fh(hh) {
      Th = hh, Kh()
    }

    function Xh(hh) {
      hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
    }

    function Kh() {
      const hh = Hh ? "lava" : Th ? "water" : null;
      if (hh === oh) return;
      const {
        ctx: bh,
        masterGain: Bh
      } = Vh.howlerOutput;
      if (!bh || !Bh) return oh = null, void((0, xh.m)("audio") && (0, xh.h)("audio", `muffle: no audio output yet, not muffled (${null!==hh&&void 0!==hh?hh:"out"})`));
      oh = hh, null !== Wh && (clearTimeout(Wh), Wh = null), Rh && Rh.context === bh && nh || (Rh = bh.createBiquadFilter(), Rh.type = "lowpass", Rh.Q.value = kh[null !== hh && void 0 !== hh ? hh : "water"].q, nh = !1);
      const {
        frequency: fh,
        Q: Xh
      } = Rh, Kh = bh.currentTime;
      if (fh.cancelScheduledValues(Kh), hh) {
        const {
          hz: Vh,
          q: vh
        } = kh[hh];
        return nh ? (fh.setValueAtTime(fh.value, Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(Xh.value, Kh), Xh.linearRampToValueAtTime(vh, Kh + Oh)) : (fh.setValueAtTime(th(bh), Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(vh, Kh), Rh.connect(bh.destination), Bh.connect(Rh), lh(Bh, bh.destination), nh = !0, (0, xh.m)("audio") && (0, xh.h)("audio", `${hh}: low-pass in the graph (context ${bh.state}, ${bh.sampleRate} Hz)`)), void fh.exponentialRampToValueAtTime(Vh, Kh + Oh)
      }
      fh.setValueAtTime(fh.value, Kh), fh.exponentialRampToValueAtTime(th(bh), Kh + vh), Wh = setTimeout(wh, 1e3 * vh + Zh)
    }

    function mh() {
      Th = !1, Hh = !1, oh = null, null !== Wh && (clearTimeout(Wh), Wh = null), wh()
    }

    function wh() {
      if (Wh = null, !nh || !Rh) return;
      nh = !1;
      const {
        masterGain: hh
      } = Vh.howlerOutput, bh = Rh.context;
      hh && hh.context === bh && (hh.connect(bh.destination), lh(hh, Rh)), Rh.disconnect(), (0, xh.m)("audio") && (0, xh.h)("audio", "muffle: low-pass out of the graph")
    }

    function lh(hh, bh) {
      try {
        hh.disconnect(bh)
      } catch {}
    }(0, Vh.whenAudioOutput)((function() {
      (Th || Hh) && Kh()
    }))
  },
  39514: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => xh
    });
    class xh {
      constructor(hh) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = hh
      }
      setMultiplierType(hh, bh) {
        var Bh;
        this.multipliers[hh] = bh, null === (Bh = this._onUpdate) || void 0 === Bh || Bh.call(this)
      }
      removeMultiplier(hh) {
        var bh;
        delete this.multipliers[hh], null === (bh = this._onUpdate) || void 0 === bh || bh.call(this)
      }
      getMultiplierType(hh) {
        return this.multipliers[hh]
      }
      getTotalMultipliedVal() {
        let hh = 1;
        for (const bh in this.multipliers) hh *= this.multipliers[bh];
        return hh
      }
    }
    class Vh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = hh
      }
      setBooleanType(hh, bh) {
        const Bh = this._getTotalBooleanVal();
        this.booleans[hh] = !!bh;
        const xh = this.getTotalBooleanVal();
        var Vh;
        xh !== Bh && (null === (Vh = this._onUpdate) || void 0 === Vh || Vh.call(this, xh, this.booleans));
        return xh
      }
      removeBoolean(hh) {
        const bh = this._getTotalBooleanVal();
        delete this.booleans[hh];
        const Bh = this._getTotalBooleanVal();
        var xh;
        null !== Bh && Bh !== bh && (null === (xh = this._onUpdate) || void 0 === xh || xh.call(this, Bh, this.booleans));
        return null !== Bh && void 0 !== Bh && Bh
      }
      getBooleanType(hh) {
        return this.booleans[hh]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var hh;
        null === (hh = this._onUpdate) || void 0 === hh || hh.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class kh extends Vh {
      getTotalBooleanVal() {
        const hh = this._getTotalBooleanVal();
        if (null === hh) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return hh
      }
      _getTotalBooleanVal() {
        let hh = !1,
          bh = !1;
        for (const Bh in this.booleans) hh = !0, bh ||= this.booleans[Bh];
        return hh ? bh : null
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);