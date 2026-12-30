export const id = 135;
export const ids = [134, 135, 264];
export const modules = {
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
  14099: (ww, dw, xw) => {
    xw.r(dw);
    var sw = xw(1195),
      Kw = xw(14108),
      ow = xw(8592),
      vw = xw(14115),
      Ow = xw(986),
      Ww = xw(14120),
      Sw = xw(7824),
      Cw = xw(14125),
      Hw = xw(2443);
    let bw = null,
      mw = null,
      Dw = null,
      Yw = 0;

    function tw(ww, dw, xw) {
      if ("loaded" !== ww.state()) return void(mw = {
        volume: dw,
        inputAt: xw
      });
      if (mw = null, (0, Hw.d)(xw)) return;
      const sw = null !== Dw && ww._playLock ? Dw : ww.play(vw.c);
      (0, vw.d)(ww, .5 * dw, sw), Yw = xw, ww._playLock && sw !== Dw && ww.once("resume", (() => {
        (0, Hw.d)(Yw) && (0, vw.d)(ww, 0, sw)
      })), Dw = ww._playLock ? sw : null
    }(0, Hw.v)(((ww, dw) => {
      var xw;
      const Kw = bw ??= function() {
        const ww = new ow.Howl({
          src: [...(0, Cw.q)("uiClick").src]
        });
        return ww.once("load", (() => {
          mw && tw(ww, mw.volume, mw.inputAt)
        })), ww
      }();
      (0, Sw.m)() && "running" !== (null === (xw = ow.howlerOutput.ctx) || void 0 === xw ? void 0 : xw.state) ? (0, sw.d)(performance.now(), (() => {
        tw(Kw, ww, dw)
      })) : tw(Kw, ww, dw)
    })), (0, Ow.e)((() => {
      const ww = (0, Ww.d)((0, Cw.q)("uiClick").src, (ww => !!ow.Howler.codecs(ww)));
      void 0 === ww || bw || (0, Kw.c)(ww).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);