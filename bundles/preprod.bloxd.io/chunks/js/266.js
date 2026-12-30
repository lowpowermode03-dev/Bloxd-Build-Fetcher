export const id = 266;
export const ids = [266];
export const modules = {
  14101: (mm, xm, Qm) => {
    async function am(mm) {
      const xm = await fetch(mm, {
        priority: "low"
      });
      if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
      const Qm = xm.body.getReader();
      for (; !(await Qm.read()).done;);
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  14123: (mm, xm, Qm) => {
    function am(mm, xm) {
      let {
        afterJoin: Qm,
        joining: am,
        idle: Xm,
        fetchFile: Om,
        bQ: nm = () => !1
      } = xm;
      const gm = xm => {
        xm >= mm.length || nm() || Qm((() => {
          Xm((() => {
            nm() || (am() ? gm(xm) : Om(mm[xm]).catch((() => {})).finally((() => {
              gm(xm + 1)
            })))
          }))
        }))
      };
      gm(0)
    }
    Qm.d(xm, {
      d: () => am
    })
  },
  14132: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => Om,
      l: () => Xm
    });
    class am {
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
          } catch (xm) {
            console.error("A wait for the join's chunks failed", xm)
          }
        }
      }
    }
    const Xm = new am(8e3),
      Om = new am(6e4);

    function nm() {
      Xm.chunkArrived(), Om.chunkArrived()
    }

    function gm() {
      Xm.worldReset(), Om.worldReset()
    }
  },
  14127: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => Fm,
      h: () => bm
    });
    var am = Qm(16),
      Xm = Qm(1238),
      Om = Qm(14132),
      nm = Qm(23),
      gm = Qm(922);

    function Ym(mm, xm, Qm) {
      const am = Qm => {
          (0, Xm.b)(xm(), (() => {
            "inGame" === xm() ? mm.whenSettled(Qm) : Qm()
          }))
        },
        Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
          if ("inGame" !== xm)
            for (const Qm of mm.left()) am(Qm);
          else mm.entered()
        }));
      return {
        wait: {
          afterJoin: am,
          joining: () => {
            const Qm = xm();
            return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
          },
          idle: Qm
        },
        settledIdle: (mm, xm) => {
          let Xm = null,
            Om = !1;
          return am((() => {
            Om || (Xm = Qm(mm, xm))
          })), () => {
            var mm;
            Om = !0, null === (mm = Xm) || void 0 === mm || mm()
          }
        },
        stop: () => {
          nm.k.unsubscribe(Om)
        }
      }
    }
    const cm = () => am.e.get("gameState"),
      Km = Ym(Om.j, cm, gm.d),
      ym = Ym(Om.l, cm, gm.d),
      em = Km.wait,
      Fm = ym.wait,
      bm = ym.settledIdle
  },
  14111: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      e: () => Ym
    });
    var am = Qm(14117),
      Xm = Qm(14101),
      Om = Qm(8598),
      nm = Qm(14123);

    function gm(mm, xm) {
      return mm.find((mm => {
        var Qm;
        const am = null === (Qm = /\.([^.]+)$/.exec(mm.split("?", 1)[0])) || void 0 === Qm ? void 0 : Qm[1];
        return void 0 !== am && xm(am.toLowerCase())
      }))
    }
    const Ym = function(mm) {
      const xm = new Set,
        Qm = new Set,
        Xm = xm => xm.flatMap((xm => {
          const Qm = gm((0, am.s)(xm).src, mm.canPlay);
          return void 0 === Qm ? [] : [Qm]
        }));
      return Om => {
        var gm;
        const Ym = (0, am.h)(Om),
          cm = [];
        xm.has(Ym) || (xm.add(Ym), cm.push(...Xm((0, am.l)(Ym).filter((mm => mm !== Om)))));
        const [Km, ym] = null !== (gm = [...am.d].find((mm => {
          let [, xm] = mm;
          return xm.includes(Ym)
        }))) && void 0 !== gm ? gm : [void 0, []];
        if (void 0 !== Km && !Qm.has(Km)) {
          Qm.add(Km);
          for (const mm of ym) xm.has(mm) || (xm.add(mm), cm.push(...Xm((0, am.l)(mm))))
        }
        cm.length > 0 && (0, nm.d)(cm, mm)
      }
    }({
      ...Qm(14127).d,
      fetchFile: Xm.b,
      canPlay: mm => !!Om.Howler.codecs(mm)
    })
  },
  14093: (mm, xm, Qm) => {
    Qm.r(xm);
    var am = Qm(1139),
      Xm = Qm(14101),
      Om = Qm(8598),
      nm = Qm(14109),
      gm = Qm(922),
      Ym = Qm(14111),
      cm = Qm(7856),
      Km = Qm(14117),
      ym = Qm(2294);
    let em = null,
      Fm = null,
      bm = null,
      Vm = 0;

    function Dm(mm, xm, Qm) {
      if ("loaded" !== mm.state()) return void(Fm = {
        volume: xm,
        inputAt: Qm
      });
      if (Fm = null, (0, ym.d)(Qm)) return;
      if (Vm = Qm, null !== bm && mm._playLock) return void(0, nm.f)(mm, .5 * xm, bm);
      const am = (0, nm.e)(mm, .5 * xm);
      bm = mm._playLock ? am : null, null !== bm && mm.once("resume", (() => {
        (0, ym.d)(Vm) && (0, nm.f)(mm, 0, am)
      }))
    }(0, ym.t)(((mm, xm) => {
      var Qm;
      const Xm = em ??= function() {
        const mm = new Om.Howl({
          src: [...(0, Km.s)("uiClick").src]
        });
        return mm.once("load", (() => {
          Fm && Dm(mm, Fm.volume, Fm.inputAt)
        })), mm
      }();
      (0, cm.h)() && "running" !== (null === (Qm = Om.howlerOutput.ctx) || void 0 === Qm ? void 0 : Qm.state) ? (0, am.b)(performance.now(), (() => {
        Dm(Xm, mm, xm)
      })) : Dm(Xm, mm, xm)
    })), (0, gm.d)((() => {
      const mm = (0, Ym.d)((0, Km.s)("uiClick").src, (mm => !!Om.Howler.codecs(mm)));
      void 0 === mm || em || (0, Xm.b)(mm).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);