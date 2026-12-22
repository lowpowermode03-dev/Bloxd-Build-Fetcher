export const id = 305;
export const ids = [305];
export const modules = {
  41494: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      rasterNametag: () => KI
    });
    var AI = eI(41503),
      XI = eI(41510),
      aI = eI(41598);
    async function KI(II) {
      var LI;
      await aI.j.load();
      const eI = {
          name: II.name,
          info: null,
          colour: null !== (LI = II.nameColour) && void 0 !== LI ? LI : "default",
          ranks: II.ranks,
          effects: [],
          health: null,
          ku: null,
          hideNameSeed: null,
          player: !II.isYou && void 0 === II.relation
        },
        KI = document.createElement("canvas");
      KI.getContext("2d", {
        willReadFrequently: !0
      });
      const [SI, fI] = (0, XI.e)((0, XI.i)(AI.e.Nametag, eI), KI, !0);
      return 0 === SI || 0 === fI ? null : {
        src: KI.toDataURL("image/png"),
        width: SI,
        height: fI
      }
    }
  },
  41469: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      holdPreviewsLow: () => aI.d,
      openLiveFigure: () => sI,
      pageRenderBackend: () => zI.I,
      rasterNametag: () => pI.rasterNametag,
      yoursOnly: () => dI
    });
    var AI = eI(4388),
      XI = eI(39272),
      aI = eI(41471),
      KI = eI(41473),
      SI = eI(5550),
      fI = eI(6305);
    var GI = eI(41480),
      uI = eI(41485);
    const yI = 16,
      TI = 40;
    let HI = null;

    function vI(II, LI) {
      let {
        canvas: eI,
        x: AI,
        width: XI
      } = II;
      if (0 === XI || 0 === eI.height) return null;
      if (HI ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === HI) return null;
      const aI = HI.canvas;
      aI.height = Math.min(eI.height, LI), aI.width = Math.max(1, Math.round(XI * aI.height / eI.height));
      const KI = HI;
      return KI.imageSmoothingQuality = "high", KI.drawImage(eI, AI, 0, XI, eI.height, 0, 0, aI.width, aI.height), {
        cols: aI.width,
        rows: aI.height,
        pixels: KI.getImageData(0, 0, aI.width, aI.height).data
      }
    }
    var cI = eI(757),
      JI = eI(4503);
    const BI = 30,
      hI = 1e4;
    var pI = eI(41494),
      zI = eI(41643);
    const dI = !1,
      CI = (wI = {
        joinedAt: aI.C,
        playable: aI.D
      }, {
        minGapMs: () => {
          const II = wI.joinedAt();
          return null !== II && mI() - II >= 1500 && !wI.playable() ? 1e3 : 250
        },
        now: mI = () => performance.now()
      });
    var wI, mI;
    const UI = KI.b * fI.f / fI.c;

    function sI(II, LI, eI, fI) {
      const HI = XI.h.openCharacter(II, "player");
      let pI = !1,
        zI = !1,
        dI = null,
        wI = {
          alpha: AI.b.player.yaw,
          beta: AI.b.player.pitch
        };
      let mI = null,
        sI = null;
      const WI = async () => {
        const II = HI.dev.canvas(),
          LI = await (AI = () => II.isConnected && function(II) {
            const LI = vI((0, GI.b)(II), yI);
            return null !== LI && (0, uI.b)(LI.pixels)
          }(II), XI = aI.c, KI = () => !pI && HI.isReady(), SI = CI, new Promise((II => {
            let LI = Number.NEGATIVE_INFINITY;
            const eI = () => {
              XI((() => {
                try {
                  if (!KI()) return void II(!1);
                  const XI = SI.now(),
                    aI = "function" === typeof SI.minGapMs ? SI.minGapMs() : SI.minGapMs;
                  if (XI - LI >= aI && (LI = XI, AI())) return void II(!0);
                  eI()
                } catch (XI) {
                  console.warn("[loading-character] couldn't read a figure's frame", XI), II(!1)
                }
              }))
            };
            eI()
          })));
        var AI, XI, KI, SI;
        return !LI || pI || zI || (zI = !0, eI(!0)), LI
      };
      return HI.ready.then((() => !pI && function(II, LI, eI) {
        for (const KI of cI.r) {
          var AI;
          II.setCosmetic(KI, null !== (AI = LI.cosmetics[KI]) && void 0 !== AI ? AI : (0, JI.c)(KI))
        }
        const XI = Promise.all(cI.r.map((LI => II.untilDrawn(LI)))).then((() => !0)),
          aI = new Promise((II => {
            setTimeout((() => {
              eI((() => {
                II(!1)
              }))
            }), hI)
          }));
        return Promise.race([XI, aI])
      }(HI, LI, aI.c))).then((async II => {
        if (!pI && HI.isReady() && await WI() && II) return (0, GI.f)(HI.dev.canvas(), (() => !pI && HI.isReady()), fI, BI)
      })).catch((II => {
        console.warn("[loading-character] a figure couldn't draw", II)
      })), {
        resize: (II, LI) => {
          const AI = (0, KI.d)(II, LI, window.devicePixelRatio, void 0, UI),
            XI = null !== dI && (dI[0] !== AI[0] || dI[1] !== AI[1]);
          dI = AI, HI.resize(II, LI, UI), XI && zI && (zI = !1, eI(!1), WI())
        },
        turn: (II, LI) => {
          !pI && HI.isReady() && ((II, LI) => {
            wI = (0, SI.g)(wI, II, LI), HI.setOrbit({
              yaw: wI.alpha,
              pitch: wI.beta
            })
          })(II, LI)
        },
        readHitMask: () => {
          var II;
          null === (II = sI) || void 0 === II || II();
          const LI = II => {
            sI = (0, aI.c)((() => {
              sI = null;
              const eI = HI.dev.canvas(),
                AI = !pI && HI.isReady() && eI.isConnected ? function(II) {
                  const LI = vI({
                    canvas: II,
                    x: 0,
                    width: II.width
                  }, TI);
                  if (null === LI || !(0, uI.b)(LI.pixels)) return null;
                  const eI = new Uint8Array(LI.cols * LI.rows);
                  for (let AI = 0; AI < eI.length; AI++) eI[AI] = 0 !== LI.pixels[4 * AI + 3] ? 1 : 0;
                  return {
                    cols: LI.cols,
                    rows: LI.rows,
                    drawn: eI
                  }
                }(eI) : null;
              null !== AI ? mI = AI : II > 1 && !pI && LI(II - 1)
            }))
          };
          LI(BI)
        },
        hitMask: () => mI,
        close: () => {
          var II;
          pI = !0, null === (II = sI) || void 0 === II || II(), HI.close()
        }
      }
    }
  },
  41473: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      d: () => aI
    });
    const AI = 4e5,
      XI = 2;

    function aI(II, LI, eI) {
      let [aI, KI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, LI], SI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AI, fI = Math.min(Number.isFinite(eI) && eI > 0 ? eI : 1, XI);
      const GI = Math.max(0, aI, II) * Math.max(0, KI, LI) * fI * fI;
      return GI > SI && (fI *= Math.sqrt(SI / GI)), [Math.max(1, Math.floor(Math.max(0, II) * fI)), Math.max(1, Math.floor(Math.max(0, LI) * fI))]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);