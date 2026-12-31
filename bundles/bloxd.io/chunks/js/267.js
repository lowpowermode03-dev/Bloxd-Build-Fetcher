export const id = 267;
export const ids = [267];
export const modules = {
  14398: (UU, pU, aU) => {
    function EU(UU, pU) {
      let {
        afterJoin: aU,
        joining: EU,
        idle: cU,
        fetchFile: XU,
        Fp: dU = () => !1
      } = pU;
      const HU = pU => {
        pU >= UU.length || dU() || aU((() => {
          cU((() => {
            dU() || (EU() ? HU(pU) : XU(UU[pU]).catch((() => {})).finally((() => {
              HU(pU + 1)
            })))
          }))
        }))
      };
      HU(0)
    }
    aU.d(pU, {
      c: () => EU
    })
  },
  14403: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      d: () => dU,
      g: () => XU,
      k: () => cU
    });
    class EU {
      constructor(UU) {
        this.maxMs = UU, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(UU) {
        this.entered(), "settled" === this.phase ? UU() : this.waiters.push(UU)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const UU = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (UU > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), UU);
        else {
          this.phase = "settled";
          for (const UU of this.waiters.splice(0)) try {
            UU()
          } catch (pU) {
            console.error("A wait for the join's chunks failed", pU)
          }
        }
      }
    }
    const cU = new EU(8e3),
      XU = new EU(6e4);

    function dU() {
      cU.chunkArrived(), XU.chunkArrived()
    }

    function HU() {
      cU.worldReset(), XU.worldReset()
    }
  },
  14401: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      f: () => nU,
      h: () => MU
    });
    var EU = aU(28),
      cU = aU(1320),
      XU = aU(14403),
      dU = aU(31),
      HU = aU(979);

    function sU(UU, pU, aU) {
      const EU = aU => {
          (0, cU.d)(pU(), (() => {
            "inGame" === pU() ? UU.whenSettled(aU) : aU()
          }))
        },
        XU = dU.n.subscribe("appManagerUpdated|gameState", (pU => {
          if ("inGame" !== pU)
            for (const aU of UU.left()) EU(aU);
          else UU.entered()
        }));
      return {
        wait: {
          afterJoin: EU,
          joining: () => {
            const aU = pU();
            return (0, cU.e)(aU) || "inGame" === aU && !UU.settled
          },
          idle: aU
        },
        settledIdle: (UU, pU) => {
          let cU = null,
            XU = !1;
          return EU((() => {
            XU || (cU = aU(UU, pU))
          })), () => {
            var UU;
            XU = !0, null === (UU = cU) || void 0 === UU || UU()
          }
        },
        stop: () => {
          dU.n.unsubscribe(XU)
        }
      }
    }
    const hU = () => EU.e.get("gameState"),
      DU = sU(XU.g, hU, HU.i),
      vU = sU(XU.k, hU, HU.i),
      AU = DU.wait,
      nU = vU.wait,
      MU = vU.settledIdle
  },
  14385: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14398),
      dU = aU(14401),
      HU = aU(1618);

    function sU(UU, pU) {
      return UU.find((UU => {
        var aU;
        const EU = null === (aU = /\.([^.]+)$/.exec(UU.split("?", 1)[0])) || void 0 === aU ? void 0 : aU[1];
        return void 0 !== EU && pU(EU.toLowerCase())
      }))
    }
    const hU = function(UU) {
      const pU = new Set,
        aU = new Set,
        cU = pU => pU.flatMap((pU => {
          const aU = sU((0, EU.u)(pU).src, UU.canPlay);
          return void 0 === aU ? [] : [aU]
        }));
      return dU => {
        var HU;
        const sU = (0, EU.h)(dU),
          hU = [];
        pU.has(sU) || (pU.add(sU), hU.push(...cU((0, EU.l)(sU).filter((UU => UU !== dU)))));
        const [DU, vU] = null !== (HU = [...EU.d].find((UU => {
          let [, pU] = UU;
          return pU.includes(sU)
        }))) && void 0 !== HU ? HU : [void 0, []];
        if (void 0 !== DU && !aU.has(DU)) {
          aU.add(DU);
          for (const UU of vU) pU.has(UU) || (pU.add(UU), hU.push(...cU((0, EU.l)(UU))))
        }
        hU.length > 0 && (0, XU.c)(hU, UU)
      }
    }({
      ...dU.b,
      fetchFile: HU.e,
      canPlay: UU => !!cU.Howler.codecs(UU)
    })
  },
  14377: (UU, pU, aU) => {
    aU.r(pU);
    var EU = aU(1203),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(979),
      HU = aU(14385),
      sU = aU(1618),
      hU = aU(8009),
      DU = aU(14390),
      vU = aU(2358);
    let AU = null,
      nU = null,
      MU = null,
      KU = 0;

    function VU() {
      const UU = new cU.Howl({
        src: [...(0, DU.u)("uiClick").src]
      });
      return UU.once("load", (() => {
        nU && bU(UU, nU.volume, nU.inputAt)
      })), UU
    }

    function bU(UU, pU, aU) {
      if ("loaded" !== UU.state()) return void(nU = {
        volume: pU,
        inputAt: aU
      });
      if (nU = null, (0, vU.e)(aU)) return;
      if (KU = aU, null !== MU && UU._playLock) return void(0, XU.c)(UU, .5 * pU, MU);
      const EU = (0, XU.b)(UU, .5 * pU);
      MU = UU._playLock ? EU : null, null !== MU && UU.once("resume", (() => {
        (0, vU.e)(KU) && (0, XU.c)(UU, 0, EU)
      }))
    }(0, vU.r)(((UU, pU) => {
      var aU;
      const XU = AU ??= VU();
      (0, hU.m)() && "running" !== (null === (aU = cU.howlerOutput.ctx) || void 0 === aU ? void 0 : aU.state) ? (0, EU.b)(performance.now(), (() => {
        bU(XU, UU, pU)
      })) : bU(XU, UU, pU)
    })), (0, dU.i)((() => {
      const UU = (0, HU.d)((0, DU.u)("uiClick").src, (UU => !!cU.Howler.codecs(UU)));
      void 0 === UU || AU || (0, sU.e)(UU).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);