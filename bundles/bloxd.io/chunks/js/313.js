export const id = 313;
export const ids = [313];
export const modules = {
  42341: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      rasterNametag: () => gC
    });
    var IC = zC(42348),
      wC = zC(42356),
      cC = zC(42428);
    async function gC(CC) {
      var FC;
      await cC.h.load();
      const zC = {
          name: CC.name,
          info: null,
          colour: null !== (FC = CC.nameColour) && void 0 !== FC ? FC : "default",
          ranks: CC.ranks,
          effects: [],
          health: null,
          Sk: null,
          hideNameSeed: null,
          player: !CC.isYou && void 0 === CC.relation
        },
        gC = document.createElement("canvas");
      gC.getContext("2d", {
        willReadFrequently: !0
      });
      const [yC, kC] = (0, wC.c)((0, wC.g)(IC.b.Nametag, zC), gC, !0);
      return 0 === yC || 0 === kC ? null : {
        src: gC.toDataURL("image/png"),
        width: yC,
        height: kC
      }
    }
  },
  42305: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      holdPreviewsLow: () => cC.i,
      openLiveFigure: () => xC,
      pageRenderBackend: () => VC.Q,
      rasterNametag: () => WC.rasterNametag,
      yoursOnly: () => aC
    });
    var IC = zC(3857),
      wC = zC(40123),
      cC = zC(42308),
      gC = zC(42316),
      yC = zC(6436),
      kC = zC(7273);
    var GC = zC(42320),
      vC = zC(42328);
    const pC = 16,
      nC = 40;
    let MC = null;

    function NC(CC) {
      const FC = tC({
        canvas: CC,
        x: 0,
        width: CC.width
      }, nC);
      if (null === FC || !(0, vC.d)(FC.pixels)) return null;
      const zC = new Uint8Array(FC.cols * FC.rows);
      for (let IC = 0; IC < zC.length; IC++) zC[IC] = 0 !== FC.pixels[4 * IC + 3] ? 1 : 0;
      return {
        cols: FC.cols,
        rows: FC.rows,
        drawn: zC
      }
    }

    function iC(CC) {
      const FC = tC((0, GC.e)(CC), pC);
      return null !== FC && (0, vC.d)(FC.pixels)
    }

    function tC(CC, FC) {
      let {
        canvas: zC,
        x: IC,
        width: wC
      } = CC;
      if (0 === wC || 0 === zC.height) return null;
      if (MC ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === MC) return null;
      const cC = MC.canvas;
      cC.height = Math.min(zC.height, FC), cC.width = Math.max(1, Math.round(wC * cC.height / zC.height));
      const gC = MC;
      return gC.imageSmoothingQuality = "high", gC.drawImage(zC, IC, 0, wC, zC.height, 0, 0, cC.width, cC.height), {
        cols: cC.width,
        rows: cC.height,
        pixels: gC.getImageData(0, 0, cC.width, cC.height).data
      }
    }
    var JC = zC(830),
      fC = zC(5500);
    const UC = 30,
      SC = 1e4;

    function PC(CC, FC, zC) {
      for (const gC of JC.r) {
        var IC;
        CC.setCosmetic(gC, null !== (IC = FC.cosmetics[gC]) && void 0 !== IC ? IC : (0, fC.c)(gC))
      }
      const wC = Promise.all(JC.r.map((FC => CC.untilDrawn(FC)))).then((() => {
          var FC;
          return null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC)
        })).then((() => !0)),
        cC = new Promise((CC => {
          setTimeout((() => {
            zC((() => {
              CC(!1)
            }))
          }), SC)
        }));
      return Promise.race([wC, cC])
    }
    var WC = zC(42341),
      VC = zC(42471);
    const aC = !1,
      HC = (RC = {
        joinedAt: cC.E,
        playable: cC.F
      }, {
        minGapMs: () => {
          const CC = RC.joinedAt();
          return null !== CC && OC() - CC >= 1500 && !RC.playable() ? 1e3 : 250
        },
        now: OC = () => performance.now()
      });
    var RC, OC;
    const bC = gC.c * kC.e / kC.d;

    function xC(CC, FC, zC, kC) {
      const vC = wC.h.openCharacter(CC, "player");
      let pC = !1,
        nC = !1,
        MC = null,
        tC = {
          alpha: IC.c.player.yaw,
          beta: IC.c.player.pitch
        };
      const JC = (CC, FC) => {
        tC = (0, yC.j)(tC, CC, FC), vC.setOrbit({
          yaw: tC.alpha,
          pitch: tC.beta
        })
      };
      let fC = null,
        SC = null,
        WC = !1;
      const VC = CC => FC => {
          const zC = () => {
            (0, cC.e)((() => {
              const IC = vC.lastShown();
              pC || !WC || "whole" === IC || CC && "capped" === IC ? FC() : zC()
            }))
          };
          zC()
        },
        aC = async () => {
          const CC = vC.dev.canvas(),
            FC = await (IC = () => CC.isConnected && iC(CC), wC = VC(!0), cC = () => !pC && vC.isReady(), gC = HC, new Promise((CC => {
              let FC = Number.NEGATIVE_INFINITY;
              const zC = () => {
                wC((() => {
                  try {
                    if (!cC()) return void CC(!1);
                    const wC = gC.now(),
                      yC = "function" === typeof gC.minGapMs ? gC.minGapMs() : gC.minGapMs;
                    if (wC - FC >= yC && (FC = wC, IC())) return void CC(!0);
                    zC()
                  } catch (wC) {
                    console.warn("[loading-character] couldn't read a figure's frame", wC), CC(!1)
                  }
                }))
              };
              zC()
            })));
          var IC, wC, cC, gC;
          return !FC || pC || nC || (nC = !0, zC(!0)), FC
        };
      return vC.ready.then((() => !pC && PC(vC, FC, cC.e))).then((async CC => {
        if (!pC && vC.isReady() && (WC = CC, await aC() && CC)) return (0, GC.h)(vC.dev.canvas(), (() => !pC && vC.isReady()), kC, UC, VC(!1))
      })).catch((CC => {
        console.warn("[loading-character] a figure couldn't draw", CC)
      })), {
        resize: (CC, FC) => {
          const IC = (0, gC.f)(CC, FC, window.devicePixelRatio, void 0, bC),
            wC = null !== MC && (MC[0] !== IC[0] || MC[1] !== IC[1]);
          MC = IC, vC.resize(CC, FC, bC), wC && nC && (nC = !1, zC(!1), aC())
        },
        turn: (CC, FC) => {
          !pC && vC.isReady() && JC(CC, FC)
        },
        readHitMask: () => {
          var CC;
          null === (CC = SC) || void 0 === CC || CC();
          const FC = CC => {
            SC = (0, cC.e)((() => {
              SC = null;
              const zC = vC.dev.canvas(),
                IC = !pC && vC.isReady() && zC.isConnected ? NC(zC) : null;
              null !== IC ? fC = IC : CC > 1 && !pC && FC(CC - 1)
            }))
          };
          FC(UC)
        },
        hitMask: () => fC,
        close: () => {
          var CC;
          pC = !0, null === (CC = SC) || void 0 === CC || CC(), vC.close()
        }
      }
    }
  },
  42316: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      d: () => wC,
      f: () => gC
    });
    const IC = 4e5,
      wC = 16e5,
      cC = 2;

    function gC(CC, FC, zC) {
      let [wC, gC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, FC], yC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IC, kC = Math.min(Number.isFinite(zC) && zC > 0 ? zC : 1, cC);
      const GC = Math.max(0, wC, CC) * Math.max(0, gC, FC) * kC * kC;
      return GC > yC && (kC *= Math.sqrt(yC / GC)), [Math.max(1, Math.floor(Math.max(0, CC) * kC)), Math.max(1, Math.floor(Math.max(0, FC) * kC))]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);