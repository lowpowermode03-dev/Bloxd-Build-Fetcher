export const id = 135;
export const ids = [134, 135, 264];
export const modules = {
  14203: (mm, Hm, Um) => {
    async function dm(mm) {
      const Hm = await fetch(mm, {
        priority: "low"
      });
      if (!Hm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${Hm.status}`);
      const Um = Hm.body.getReader();
      for (; !(await Um.read()).done;);
    }
    Um.d(Hm, {
      c: () => dm
    })
  },
  8652: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Howl: () => xm.Howl,
      Howler: () => xm.Howler,
      howlerOutput: () => Pm,
      howlerResumed: () => Qm,
      musicOutput: () => pm,
      readyAudioContext: () => cm,
      resumeHowler: () => Km,
      whenAudioOutput: () => lm
    });
    var dm, xm = Um(8656),
      Am = Um(1147),
      Dm = Um(7851);
    const Bm = xm.Howler,
      Pm = Bm;

    function Lm() {
      var mm, Hm;
      if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
      const Um = navigator.audioSession;
      let dm;
      "auto" === (null === Um || void 0 === Um ? void 0 : Um.type) && (Um.type = "ambient");
      try {
        dm = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const xm = dm.createGain();
      xm.gain.setValueAtTime(Bm._muted ? 0 : null !== (mm = Bm._volume) && void 0 !== mm ? mm : 1, dm.currentTime), xm.connect(dm.destination), Bm.ctx = dm, Bm.masterGain = xm, null === (Hm = Bm._setup) || void 0 === Hm || Hm.call(Bm)
    }
    Bm._mobileUnloaded = !0;
    const Fm = Bm.volume.bind(xm.Howler);
    Bm.volume = function() {
      return Lm(), Fm(...arguments)
    };
    const hm = Bm.mute.bind(xm.Howler);
    Bm.mute = mm => (Lm(), hm(mm));
    const bm = xm.Howl.prototype,
      am = bm.init;
    bm.init = function(mm) {
      return Lm(), am.call(this, mm)
    };
    let km = [];
    const Rm = Bm._setup;

    function lm(mm) {
      Bm.ctx && Bm.masterGain ? mm() : km.push(mm)
    }

    function Im() {
      for (; Bm._html5AudioPool.length < Bm.html5PoolSize;) {
        const mm = new Audio;
        mm._unlocked = !0, Bm._releaseHtml5Audio(mm)
      }
      for (const Hm of Bm._howls)
        if (!Hm._webAudio)
          for (const Um of Hm._getSoundIds()) {
            var mm;
            const dm = null === (mm = Hm._soundById(Um)) || void 0 === mm ? void 0 : mm._node;
            dm && !dm._unlocked && (dm._unlocked = !0, dm.load())
          }
    }
    Bm._setup = function() {
      if (null === Rm || void 0 === Rm || Rm.call(this), Bm.ctx && Bm.masterGain && km.length > 0) {
        const Hm = km;
        km = [];
        for (const Um of Hm) try {
          Um()
        } catch (mm) {
          console.error("Audio output waiter failed", mm)
        }
      }
    }, (0, Dm.i)() && (Bm._unlockAudio = () => {
      const mm = Bm.ctx;
      if (Bm._audioUnlocked || !mm) return;
      Bm.autoUnlock = !1;
      const Hm = mm.createBuffer(1, 1, 22050);
      Bm._scratchBuffer = Hm;
      const Um = new AbortController;
      let dm = "afterPaint";
      const xm = () => {
          var dm;
          if (Bm._audioUnlocked) return;
          null === (dm = Bm._autoResume) || void 0 === dm || dm.call(Bm);
          const xm = mm.createBufferSource();
          xm.buffer = Hm, xm.connect(mm.destination), xm.start(0), mm.resume().catch((() => {})), xm.onended = () => {
            xm.disconnect(0), Bm._audioUnlocked = !0, Um.abort();
            for (const mm of Bm._howls) mm._emit("unlock")
          }
        },
        Pm = () => {
          Im(), xm()
        },
        Lm = Hm => {
          if (Im(), "inTap" === dm) {
            if ("running" === mm.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xm()
          } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
            dm = "inTap", xm()
          })))
        };
      for (const Am of ["touchstart", "touchend"]) document.addEventListener(Am, Pm, {
        capture: !0,
        signal: Um.signal
      });
      for (const Am of Dm.c) document.addEventListener(Am, Lm, {
        capture: !0,
        signal: Um.signal
      })
    });
    let Nm = 0;
    const sm = null === (dm = Bm._autoSuspend) || void 0 === dm ? void 0 : dm.bind(xm.Howler);

    function pm() {
      cm();
      const {
        ctx: mm,
        masterGain: Hm
      } = Bm;
      return mm && Hm ? {
        ctx: mm,
        destination: Hm,
        holdAwake: mm => {
          var Hm, Um;
          (Nm += mm ? 1 : -1, mm) ? null === (Hm = Bm._autoResume) || void 0 === Hm || Hm.call(Bm): null === (Um = Bm._autoSuspend) || void 0 === Um || Um.call(Bm)
        },
        sleep: () => {
          var Hm;
          if (Nm > 0 || "suspending" === Bm.state || "running" !== mm.state) return;
          Mm(), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm);
          const Um = Bm._suspendTimer;
          if (null === Um || void 0 === Um) return;
          clearTimeout(Um), Bm._suspendTimer = null, Bm.state = "suspending";
          const dm = () => {
            var mm, Hm;
            (Bm.state = "suspended", Bm._resumeAfterSuspend) && (delete Bm._resumeAfterSuspend, null === (mm = Bm._autoResume) || void 0 === mm || mm.call(Bm), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm))
          };
          mm.suspend().then(dm, dm)
        },
        wake: Km
      } : null
    }

    function Mm() {
      Bm._suspendTimer && (clearTimeout(Bm._suspendTimer), Bm._suspendTimer = null)
    }

    function Km() {
      const mm = Bm.ctx;
      if (mm && "running" !== mm.state) {
        if ("suspending" === Bm.state) return Bm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
        Mm(), mm.resume().then(qm, (() => {}))
      }
    }

    function Qm() {
      "suspending" !== Bm.state ? qm() : Bm._resumeAfterSuspend = !0
    }

    function qm() {
      var mm;
      Bm.state = "running";
      for (const Hm of Bm._howls) Hm._emit("resume");
      null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
    }

    function cm() {
      var mm;
      (Bm.volume(), Bm.ctx && Bm.autoUnlock) && (null === (mm = Bm._unlockAudio) || void 0 === mm || mm.call(Bm))
    }
    sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
      console.error("Button click sound failed to load", mm)
    }))
  },
  14225: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      let {
        afterJoin: Um,
        joining: dm,
        idle: xm,
        fetchFile: Am,
        Pm: Dm = () => !1
      } = Hm;
      const Bm = Hm => {
        Hm >= mm.length || Dm() || Um((() => {
          xm((() => {
            Dm() || (dm() ? Bm(Hm) : Am(mm[Hm]).catch((() => {})).finally((() => {
              Bm(Hm + 1)
            })))
          }))
        }))
      };
      Bm(0)
    }
    Um.d(Hm, {
      e: () => dm
    })
  },
  14238: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      e: () => Dm,
      f: () => Am,
      g: () => xm
    });
    class dm {
      constructor(mm) {
        this.maxMs = mm, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(mm) {
        this.entered(), "settled" === this.phase ? mm() : this.waiters.push(mm)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const mm = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (mm > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), mm);
        else {
          this.phase = "settled";
          for (const mm of this.waiters.splice(0)) try {
            mm()
          } catch (Hm) {
            console.error("A wait for the join's chunks failed", Hm)
          }
        }
      }
    }
    const xm = new dm(8e3),
      Am = new dm(6e4);

    function Dm() {
      xm.chunkArrived(), Am.chunkArrived()
    }

    function Bm() {
      xm.worldReset(), Am.worldReset()
    }
  },
  14233: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      g: () => am,
      h: () => km
    });
    var dm = Um(14),
      xm = Um(1229),
      Am = Um(14238),
      Dm = Um(17),
      Bm = Um(930);

    function Pm(mm, Hm, Um) {
      const dm = Um => {
          (0, xm.e)(Hm(), (() => {
            "inGame" === Hm() ? mm.whenSettled(Um) : Um()
          }))
        },
        Am = Dm.l.subscribe("appManagerUpdated|gameState", (Hm => {
          if ("inGame" !== Hm)
            for (const Um of mm.left()) dm(Um);
          else mm.entered()
        }));
      return {
        wait: {
          afterJoin: dm,
          joining: () => {
            const Um = Hm();
            return (0, xm.h)(Um) || "inGame" === Um && !mm.settled
          },
          idle: Um
        },
        settledIdle: (mm, Hm) => {
          let xm = null,
            Am = !1;
          return dm((() => {
            Am || (xm = Um(mm, Hm))
          })), () => {
            var mm;
            Am = !0, null === (mm = xm) || void 0 === mm || mm()
          }
        },
        stop: () => {
          Dm.l.unsubscribe(Am)
        }
      }
    }
    const Lm = () => dm.d.get("gameState"),
      Fm = Pm(Am.f, Lm, Bm.e),
      hm = Pm(Am.g, Lm, Bm.e),
      bm = Fm.wait,
      am = hm.wait,
      km = hm.settledIdle
  },
  14215: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm
    });
    var dm = Um(14223),
      xm = Um(14203),
      Am = Um(8652),
      Dm = Um(14225);

    function Bm(mm, Hm) {
      return mm.find((mm => {
        var Um;
        const dm = null === (Um = /\.([^.]+)$/.exec(mm.split("?", 1)[0])) || void 0 === Um ? void 0 : Um[1];
        return void 0 !== dm && Hm(dm.toLowerCase())
      }))
    }
    const Pm = function(mm) {
      const Hm = new Set,
        Um = new Set,
        xm = Hm => Hm.flatMap((Hm => {
          const Um = Bm((0, dm.u)(Hm).src, mm.canPlay);
          return void 0 === Um ? [] : [Um]
        }));
      return Am => {
        var Bm;
        const Pm = (0, dm.i)(Am),
          Lm = [];
        Hm.has(Pm) || (Hm.add(Pm), Lm.push(...xm((0, dm.l)(Pm).filter((mm => mm !== Am)))));
        const [Fm, hm] = null !== (Bm = [...dm.b].find((mm => {
          let [, Hm] = mm;
          return Hm.includes(Pm)
        }))) && void 0 !== Bm ? Bm : [void 0, []];
        if (void 0 !== Fm && !Um.has(Fm)) {
          Um.add(Fm);
          for (const mm of hm) Hm.has(mm) || (Hm.add(mm), Lm.push(...xm((0, dm.l)(mm))))
        }
        Lm.length > 0 && (0, Dm.e)(Lm, mm)
      }
    }({
      ...Um(14233).e,
      fetchFile: xm.c,
      canPlay: mm => !!Am.Howler.codecs(mm)
    })
  },
  14200: (mm, Hm, Um) => {
    Um.r(Hm);
    var dm = Um(1147),
      xm = Um(14203),
      Am = Um(8652),
      Dm = Um(14212),
      Bm = Um(930),
      Pm = Um(14215),
      Lm = Um(7851),
      Fm = Um(14223),
      hm = Um(2302);
    let bm = null,
      am = null,
      km = null,
      Rm = 0;

    function lm(mm, Hm, Um) {
      if ("loaded" !== mm.state()) return void(am = {
        volume: Hm,
        inputAt: Um
      });
      if (am = null, (0, hm.b)(Um)) return;
      const dm = null !== km && mm._playLock ? km : mm.play(Dm.e);
      (0, Dm.i)(mm, .5 * Hm, dm), Rm = Um, mm._playLock && dm !== km && mm.once("resume", (() => {
        (0, hm.b)(Rm) && (0, Dm.i)(mm, 0, dm)
      })), km = mm._playLock ? dm : null
    }(0, hm.o)(((mm, Hm) => {
      var Um;
      const xm = bm ??= function() {
        const mm = new Am.Howl({
          src: [...(0, Fm.u)("uiClick").src]
        });
        return mm.once("load", (() => {
          am && lm(mm, am.volume, am.inputAt)
        })), mm
      }();
      (0, Lm.i)() && "running" !== (null === (Um = Am.howlerOutput.ctx) || void 0 === Um ? void 0 : Um.state) ? (0, dm.e)(performance.now(), (() => {
        lm(xm, mm, Hm)
      })) : lm(xm, mm, Hm)
    })), (0, Bm.e)((() => {
      const mm = (0, Pm.e)((0, Fm.u)("uiClick").src, (mm => !!Am.Howler.codecs(mm)));
      void 0 === mm || bm || (0, xm.c)(mm).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);