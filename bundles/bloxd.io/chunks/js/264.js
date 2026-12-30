export const id = 264;
export const ids = [264];
export const modules = {
  14371: (KK, wK, iK) => {
    async function pK(KK) {
      const wK = await fetch(KK, {
        priority: "low"
      });
      if (!wK.ok) throw new Error(`Fetching ${KK} failed: HTTP ${wK.status}`);
      const iK = wK.body.getReader();
      for (; !(await iK.read()).done;);
    }
    iK.d(wK, {
      d: () => pK
    })
  },
  14398: (KK, wK, iK) => {
    function pK(KK, wK) {
      let {
        afterJoin: iK,
        joining: pK,
        idle: aK,
        fetchFile: AK,
        VK: XK = () => !1
      } = wK;
      const VK = wK => {
        wK >= KK.length || XK() || iK((() => {
          aK((() => {
            XK() || (pK() ? VK(wK) : AK(KK[wK]).catch((() => {})).finally((() => {
              VK(wK + 1)
            })))
          }))
        }))
      };
      VK(0)
    }
    iK.d(wK, {
      c: () => pK
    })
  },
  14408: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      h: () => XK,
      i: () => AK,
      j: () => aK
    });
    class pK {
      constructor(KK) {
        this.maxMs = KK, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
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
      whenSettled(KK) {
        this.entered(), "settled" === this.phase ? KK() : this.waiters.push(KK)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const KK = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (KK > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), KK);
        else {
          this.phase = "settled";
          for (const KK of this.waiters.splice(0)) try {
            KK()
          } catch (wK) {
            console.error("A wait for the join's chunks failed", wK)
          }
        }
      }
    }
    const aK = new pK(8e3),
      AK = new pK(6e4);

    function XK() {
      aK.chunkArrived(), AK.chunkArrived()
    }

    function VK() {
      aK.worldReset(), AK.worldReset()
    }
  },
  14400: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      g: () => sK,
      k: () => jK
    });
    var pK = iK(26),
      aK = iK(1234),
      AK = iK(14408),
      XK = iK(29),
      VK = iK(896);

    function rK(KK, wK, iK) {
      const pK = iK => {
          (0, aK.d)(wK(), (() => {
            "inGame" === wK() ? KK.whenSettled(iK) : iK()
          }))
        },
        AK = XK.m.subscribe("appManagerUpdated|gameState", (wK => {
          if ("inGame" !== wK)
            for (const iK of KK.left()) pK(iK);
          else KK.entered()
        }));
      return {
        wait: {
          afterJoin: pK,
          joining: () => {
            const iK = wK();
            return (0, aK.g)(iK) || "inGame" === iK && !KK.settled
          },
          idle: iK
        },
        settledIdle: (KK, wK) => {
          let aK = null,
            AK = !1;
          return pK((() => {
            AK || (aK = iK(KK, wK))
          })), () => {
            var KK;
            AK = !0, null === (KK = aK) || void 0 === KK || KK()
          }
        },
        stop: () => {
          XK.m.unsubscribe(AK)
        }
      }
    }
    const QK = () => pK.e.get("gameState"),
      WK = rK(AK.i, QK, VK.f),
      UK = rK(AK.j, QK, VK.f),
      vK = WK.wait,
      sK = UK.wait,
      jK = UK.settledIdle
  },
  14385: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      f: () => rK
    });
    var pK = iK(14391),
      aK = iK(14371),
      AK = iK(8708),
      XK = iK(14398);

    function VK(KK, wK) {
      return KK.find((KK => {
        var iK;
        const pK = null === (iK = /\.([^.]+)$/.exec(KK.split("?", 1)[0])) || void 0 === iK ? void 0 : iK[1];
        return void 0 !== pK && wK(pK.toLowerCase())
      }))
    }
    const rK = function(KK) {
      const wK = new Set,
        iK = new Set,
        aK = wK => wK.flatMap((wK => {
          const iK = VK((0, pK.w)(wK).src, KK.canPlay);
          return void 0 === iK ? [] : [iK]
        }));
      return AK => {
        var VK;
        const rK = (0, pK.j)(AK),
          QK = [];
        wK.has(rK) || (wK.add(rK), QK.push(...aK((0, pK.l)(rK).filter((KK => KK !== AK)))));
        const [WK, UK] = null !== (VK = [...pK.e].find((KK => {
          let [, wK] = KK;
          return wK.includes(rK)
        }))) && void 0 !== VK ? VK : [void 0, []];
        if (void 0 !== WK && !iK.has(WK)) {
          iK.add(WK);
          for (const KK of UK) wK.has(KK) || (wK.add(KK), QK.push(...aK((0, pK.l)(KK))))
        }
        QK.length > 0 && (0, XK.c)(QK, KK)
      }
    }({
      ...iK(14400).d,
      fetchFile: aK.d,
      canPlay: KK => !!AK.Howler.codecs(KK)
    })
  },
  14362: (KK, wK, iK) => {
    iK.r(wK);
    var pK = iK(1143),
      aK = iK(14371),
      AK = iK(8708),
      XK = iK(14377),
      VK = iK(896),
      rK = iK(14385),
      QK = iK(7906),
      WK = iK(14391),
      UK = iK(2319);
    let vK = null,
      sK = null,
      jK = null,
      tK = 0;

    function RK(KK, wK, iK) {
      if ("loaded" !== KK.state()) return void(sK = {
        volume: wK,
        inputAt: iK
      });
      if (sK = null, (0, UK.e)(iK)) return;
      const pK = null !== jK && KK._playLock ? jK : KK.play(XK.b);
      (0, XK.d)(KK, .5 * wK, pK), tK = iK, KK._playLock && pK !== jK && KK.once("resume", (() => {
        (0, UK.e)(tK) && (0, XK.d)(KK, 0, pK)
      })), jK = KK._playLock ? pK : null
    }(0, UK.q)(((KK, wK) => {
      var iK;
      const aK = vK ??= function() {
        const KK = new AK.Howl({
          src: [...(0, WK.w)("uiClick").src]
        });
        return KK.once("load", (() => {
          sK && RK(KK, sK.volume, sK.inputAt)
        })), KK
      }();
      (0, QK.j)() && "running" !== (null === (iK = AK.howlerOutput.ctx) || void 0 === iK ? void 0 : iK.state) ? (0, pK.e)(performance.now(), (() => {
        RK(aK, KK, wK)
      })) : RK(aK, KK, wK)
    })), (0, VK.f)((() => {
      const KK = (0, rK.c)((0, WK.w)("uiClick").src, (KK => !!AK.Howler.codecs(KK)));
      void 0 === KK || vK || (0, aK.d)(KK).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);