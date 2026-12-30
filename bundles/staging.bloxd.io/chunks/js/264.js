export const id = 264;
export const ids = [264];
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