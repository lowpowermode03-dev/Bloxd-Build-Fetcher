export const id = 267;
export const ids = [267];
export const modules = {
  14467: (CC, FC, zC) => {
    function IC(CC, FC) {
      let {
        afterJoin: zC,
        joining: IC,
        idle: wC,
        fetchFile: cC,
        EF: gC = () => !1
      } = FC;
      const yC = FC => {
        FC >= CC.length || gC() || zC((() => {
          wC((() => {
            gC() || (IC() ? yC(FC) : cC(CC[FC]).catch((() => {})).finally((() => {
              yC(FC + 1)
            })))
          }))
        }))
      };
      yC(0)
    }
    zC.d(FC, {
      b: () => IC
    })
  },
  14480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => gC,
      f: () => cC,
      h: () => wC
    });
    class IC {
      constructor(CC) {
        this.maxMs = CC, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(CC) {
        this.entered(), "settled" === this.phase ? CC() : this.waiters.push(CC)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const CC = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (CC > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), CC);
        else {
          this.phase = "settled";
          for (const CC of this.waiters.splice(0)) try {
            CC()
          } catch (FC) {
            console.error("A wait for the join's chunks failed", FC)
          }
        }
      }
    }
    const wC = new IC(8e3),
      cC = new IC(6e4);

    function gC() {
      wC.chunkArrived(), cC.chunkArrived()
    }

    function yC() {
      wC.worldReset(), cC.worldReset()
    }
  },
  14475: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => MC,
      k: () => NC
    });
    var IC = zC(29),
      wC = zC(1345),
      cC = zC(14480),
      gC = zC(37),
      yC = zC(1021);

    function kC(CC, FC, zC) {
      const IC = zC => {
          (0, wC.c)(FC(), (() => {
            "inGame" === FC() ? CC.whenSettled(zC) : zC()
          }))
        },
        cC = gC.k.subscribe("appManagerUpdated|gameState", (FC => {
          if ("inGame" !== FC)
            for (const zC of CC.left()) IC(zC);
          else CC.entered()
        }));
      return {
        wait: {
          afterJoin: IC,
          joining: () => {
            const zC = FC();
            return (0, wC.e)(zC) || "inGame" === zC && !CC.settled
          },
          idle: zC
        },
        settledIdle: (CC, FC) => {
          let wC = null,
            cC = !1;
          return IC((() => {
            cC || (wC = zC(CC, FC))
          })), () => {
            var CC;
            cC = !0, null === (CC = wC) || void 0 === CC || CC()
          }
        },
        stop: () => {
          gC.k.unsubscribe(cC)
        }
      }
    }
    const GC = () => IC.b.get("gameState"),
      vC = kC(cC.f, GC, yC.g),
      pC = kC(cC.h, GC, yC.g),
      nC = vC.wait,
      MC = pC.wait,
      NC = pC.settledIdle
  },
  14455: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      h: () => GC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14467),
      gC = zC(14475),
      yC = zC(1612);

    function kC(CC, FC) {
      return CC.find((CC => {
        var zC;
        const IC = null === (zC = /\.([^.]+)$/.exec(CC.split("?", 1)[0])) || void 0 === zC ? void 0 : zC[1];
        return void 0 !== IC && FC(IC.toLowerCase())
      }))
    }
    const GC = function(CC) {
      const FC = new Set,
        zC = new Set,
        wC = FC => FC.flatMap((FC => {
          const zC = kC((0, IC.l)(FC).src, CC.canPlay);
          return void 0 === zC ? [] : [zC]
        }));
      return gC => {
        var yC;
        const kC = (0, IC.d)(gC),
          GC = [];
        FC.has(kC) || (FC.add(kC), GC.push(...wC((0, IC.f)(kC).filter((CC => CC !== gC)))));
        const [vC, pC] = null !== (yC = [...IC.b].find((CC => {
          let [, FC] = CC;
          return FC.includes(kC)
        }))) && void 0 !== yC ? yC : [void 0, []];
        if (void 0 !== vC && !zC.has(vC)) {
          zC.add(vC);
          for (const CC of pC) FC.has(CC) || (FC.add(CC), GC.push(...wC((0, IC.f)(CC))))
        }
        GC.length > 0 && (0, cC.b)(GC, CC)
      }
    }({
      ...gC.d,
      fetchFile: yC.e,
      canPlay: CC => !!wC.Howler.codecs(CC)
    })
  },
  14443: (CC, FC, zC) => {
    zC.r(FC);
    var IC = zC(1252),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(1021),
      yC = zC(14455),
      kC = zC(1612),
      GC = zC(8014),
      vC = zC(14459),
      pC = zC(2333);
    let nC = null,
      MC = null,
      NC = null,
      iC = 0;

    function tC() {
      const CC = new wC.Howl({
        src: [...(0, vC.l)("uiClick").src]
      });
      return CC.once("load", (() => {
        MC && JC(CC, MC.volume, MC.inputAt)
      })), CC
    }

    function JC(CC, FC, zC) {
      if ("loaded" !== CC.state()) return void(MC = {
        volume: FC,
        inputAt: zC
      });
      if (MC = null, (0, pC.e)(zC)) return;
      if (iC = zC, null !== NC && CC._playLock) return void(0, cC.g)(CC, .5 * FC, NC);
      const IC = (0, cC.e)(CC, .5 * FC);
      NC = CC._playLock ? IC : null, null !== NC && CC.once("resume", (() => {
        (0, pC.e)(iC) && (0, cC.g)(CC, 0, IC)
      }))
    }(0, pC.u)(((CC, FC) => {
      var zC;
      const cC = nC ??= tC();
      (0, GC.m)() && "running" !== (null === (zC = wC.howlerOutput.ctx) || void 0 === zC ? void 0 : zC.state) ? (0, IC.c)(performance.now(), (() => {
        JC(cC, CC, FC)
      })) : JC(cC, CC, FC)
    })), (0, gC.g)((() => {
      const CC = (0, yC.e)((0, vC.l)("uiClick").src, (CC => !!wC.Howler.codecs(CC)));
      void 0 === CC || nC || (0, kC.e)(CC).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);