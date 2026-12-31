export const id = 313;
export const ids = [313];
export const modules = {
  42580: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      rasterNametag: () => dU
    });
    var EU = aU(42582),
      cU = aU(42588),
      XU = aU(42668);
    async function dU(UU) {
      var pU;
      await XU.i.load();
      const aU = {
          name: UU.name,
          info: null,
          colour: null !== (pU = UU.nameColour) && void 0 !== pU ? pU : "default",
          ranks: UU.ranks,
          effects: [],
          health: null,
          bs: null,
          hideNameSeed: null,
          player: !UU.isYou && void 0 === UU.relation
        },
        dU = document.createElement("canvas");
      dU.getContext("2d", {
        willReadFrequently: !0
      });
      const [HU, sU] = (0, cU.e)((0, cU.f)(EU.d.Nametag, aU), dU, !0);
      return 0 === HU || 0 === sU ? null : {
        src: dU.toDataURL("image/png"),
        width: HU,
        height: sU
      }
    }
  },
  42547: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      holdPreviewsLow: () => XU.e,
      openLiveFigure: () => ZU,
      pageRenderBackend: () => qU.O,
      rasterNametag: () => WU.rasterNametag,
      yoursOnly: () => lU
    });
    var EU = aU(3828),
      cU = aU(40427),
      XU = aU(42555),
      dU = aU(42557),
      HU = aU(6452),
      sU = aU(7266);
    var hU = aU(42563),
      DU = aU(42568);
    const vU = 16,
      AU = 40;
    let nU = null;

    function MU(UU) {
      const pU = VU({
        canvas: UU,
        x: 0,
        width: UU.width
      }, AU);
      if (null === pU || !(0, DU.b)(pU.pixels)) return null;
      const aU = new Uint8Array(pU.cols * pU.rows);
      for (let EU = 0; EU < aU.length; EU++) aU[EU] = 0 !== pU.pixels[4 * EU + 3] ? 1 : 0;
      return {
        cols: pU.cols,
        rows: pU.rows,
        drawn: aU
      }
    }

    function KU(UU) {
      const pU = VU((0, hU.c)(UU), vU);
      return null !== pU && (0, DU.b)(pU.pixels)
    }

    function VU(UU, pU) {
      let {
        canvas: aU,
        x: EU,
        width: cU
      } = UU;
      if (0 === cU || 0 === aU.height) return null;
      if (nU ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === nU) return null;
      const XU = nU.canvas;
      XU.height = Math.min(aU.height, pU), XU.width = Math.max(1, Math.round(cU * XU.height / aU.height));
      const dU = nU;
      return dU.imageSmoothingQuality = "high", dU.drawImage(aU, EU, 0, cU, aU.height, 0, 0, XU.width, XU.height), {
        cols: XU.width,
        rows: XU.height,
        pixels: dU.getImageData(0, 0, XU.width, XU.height).data
      }
    }
    var bU = aU(789),
      CU = aU(5509);
    const rU = 30,
      TU = 1e4;

    function fU(UU, pU, aU) {
      for (const dU of bU.o) {
        var EU;
        UU.setCosmetic(dU, null !== (EU = pU.cosmetics[dU]) && void 0 !== EU ? EU : (0, CU.b)(dU))
      }
      const cU = Promise.all(bU.o.map((pU => UU.untilDrawn(pU)))).then((() => {
          var pU;
          return null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU)
        })).then((() => !0)),
        XU = new Promise((UU => {
          setTimeout((() => {
            aU((() => {
              UU(!1)
            }))
          }), TU)
        }));
      return Promise.race([cU, XU])
    }
    var WU = aU(42580),
      qU = aU(42715);
    const lU = !1,
      RU = (FU = {
        joinedAt: XU.E,
        playable: XU.F
      }, {
        minGapMs: () => {
          const UU = FU.joinedAt();
          return null !== UU && PU() - UU >= 1500 && !FU.playable() ? 1e3 : 250
        },
        now: PU = () => performance.now()
      });
    var FU, PU;
    const IU = dU.d * sU.c / sU.b;

    function ZU(UU, pU, aU, sU) {
      const DU = cU.g.openCharacter(UU, "player");
      let vU = !1,
        AU = !1,
        nU = null,
        VU = {
          alpha: EU.b.player.yaw,
          beta: EU.b.player.pitch
        };
      const bU = (UU, pU) => {
        VU = (0, HU.i)(VU, UU, pU), DU.setOrbit({
          yaw: VU.alpha,
          pitch: VU.beta
        })
      };
      let CU = null,
        TU = null,
        WU = !1;
      const qU = UU => pU => {
          const aU = () => {
            (0, XU.c)((() => {
              const EU = DU.lastShown();
              vU || !WU || "whole" === EU || UU && "capped" === EU ? pU() : aU()
            }))
          };
          aU()
        },
        lU = async () => {
          const UU = DU.dev.canvas(),
            pU = await (EU = () => UU.isConnected && KU(UU), cU = qU(!0), XU = () => !vU && DU.isReady(), dU = RU, new Promise((UU => {
              let pU = Number.NEGATIVE_INFINITY;
              const aU = () => {
                cU((() => {
                  try {
                    if (!XU()) return void UU(!1);
                    const cU = dU.now(),
                      HU = "function" === typeof dU.minGapMs ? dU.minGapMs() : dU.minGapMs;
                    if (cU - pU >= HU && (pU = cU, EU())) return void UU(!0);
                    aU()
                  } catch (cU) {
                    console.warn("[loading-character] couldn't read a figure's frame", cU), UU(!1)
                  }
                }))
              };
              aU()
            })));
          var EU, cU, XU, dU;
          return !pU || vU || AU || (AU = !0, aU(!0)), pU
        };
      return DU.ready.then((() => !vU && fU(DU, pU, XU.c))).then((async UU => {
        if (!vU && DU.isReady() && (WU = UU, await lU() && UU)) return (0, hU.e)(DU.dev.canvas(), (() => !vU && DU.isReady()), sU, rU, qU(!1))
      })).catch((UU => {
        console.warn("[loading-character] a figure couldn't draw", UU)
      })), {
        resize: (UU, pU) => {
          const EU = (0, dU.g)(UU, pU, window.devicePixelRatio, void 0, IU),
            cU = null !== nU && (nU[0] !== EU[0] || nU[1] !== EU[1]);
          nU = EU, DU.resize(UU, pU, IU), cU && AU && (AU = !1, aU(!1), lU())
        },
        turn: (UU, pU) => {
          !vU && DU.isReady() && bU(UU, pU)
        },
        readHitMask: () => {
          var UU;
          null === (UU = TU) || void 0 === UU || UU();
          const pU = UU => {
            TU = (0, XU.c)((() => {
              TU = null;
              const aU = DU.dev.canvas(),
                EU = !vU && DU.isReady() && aU.isConnected ? MU(aU) : null;
              null !== EU ? CU = EU : UU > 1 && !vU && pU(UU - 1)
            }))
          };
          pU(rU)
        },
        hitMask: () => CU,
        close: () => {
          var UU;
          vU = !0, null === (UU = TU) || void 0 === UU || UU(), DU.close()
        }
      }
    }
  },
  42557: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      e: () => cU,
      g: () => dU
    });
    const EU = 4e5,
      cU = 16e5,
      XU = 2;

    function dU(UU, pU, aU) {
      let [cU, dU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, pU], HU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU, sU = Math.min(Number.isFinite(aU) && aU > 0 ? aU : 1, XU);
      const hU = Math.max(0, cU, UU) * Math.max(0, dU, pU) * sU * sU;
      return hU > HU && (sU *= Math.sqrt(HU / hU)), [Math.max(1, Math.floor(Math.max(0, UU) * sU)), Math.max(1, Math.floor(Math.max(0, pU) * sU))]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);