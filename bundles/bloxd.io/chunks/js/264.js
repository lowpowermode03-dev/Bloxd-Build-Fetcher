export const id = 264;
export const ids = [264];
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