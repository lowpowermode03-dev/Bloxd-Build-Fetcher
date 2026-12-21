export const id = 298;
export const ids = [298];
export const modules = {
  41143: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      rasterNametag: () => lE
    });
    var uE = XE(41148),
      OE = XE(41151),
      pE = XE(41221);
    async function lE(EE) {
      var mE;
      await pE.n.load();
      const XE = {
          name: EE.name,
          info: null,
          colour: null !== (mE = EE.nameColour) && void 0 !== mE ? mE : "default",
          ranks: EE.ranks,
          effects: [],
          health: null,
          YD: null,
          hideNameSeed: null,
          player: !EE.isYou && void 0 === EE.relation
        },
        lE = document.createElement("canvas");
      lE.getContext("2d", {
        willReadFrequently: !0
      });
      const [UE, DE] = (0, OE.d)((0, OE.h)(uE.e.Nametag, XE), lE, !0);
      return 0 === UE || 0 === DE ? null : {
        src: lE.toDataURL("image/png"),
        width: UE,
        height: DE
      }
    }
  },
  41110: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      holdPreviewsLow: () => pE.f,
      openLiveFigure: () => zE,
      pageRenderBackend: () => TE.M,
      rasterNametag: () => JE.rasterNametag,
      yoursOnly: () => yE
    });
    var uE = XE(4493),
      OE = XE(38912),
      pE = XE(41116),
      lE = XE(41123),
      UE = XE(5626),
      DE = XE(6498);
    var qE = XE(41125),
      CE = XE(41134);
    const IE = 16,
      cE = 40;
    let LE = null;

    function ME(EE, mE) {
      let {
        canvas: XE,
        x: uE,
        width: OE
      } = EE;
      if (0 === OE || 0 === XE.height) return null;
      if (LE ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === LE) return null;
      const pE = LE.canvas;
      pE.height = Math.min(XE.height, mE), pE.width = Math.max(1, Math.round(OE * pE.height / XE.height));
      const lE = LE;
      return lE.imageSmoothingQuality = "high", lE.drawImage(XE, uE, 0, OE, XE.height, 0, 0, pE.width, pE.height), {
        cols: pE.width,
        rows: pE.height,
        pixels: lE.getImageData(0, 0, pE.width, pE.height).data
      }
    }
    var eE = XE(787),
      AE = XE(4586);
    const PE = 30,
      oE = 1e4;
    var JE = XE(41143),
      TE = XE(41261);
    const yE = !1,
      bE = (HE = {
        joinedAt: pE.A,
        playable: pE.D
      }, {
        minGapMs: () => {
          const EE = HE.joinedAt();
          return null !== EE && hE() - EE >= 1500 && !HE.playable() ? 1e3 : 250
        },
        now: hE = () => performance.now()
      });
    var HE, hE;
    const jE = lE.e * DE.g / DE.d;

    function zE(EE, mE, XE, DE) {
      const LE = OE.h.openCharacter(EE, "player");
      let JE = !1,
        TE = !1,
        yE = null,
        HE = {
          alpha: uE.c.player.yaw,
          beta: uE.c.player.pitch
        };
      let hE = null,
        zE = null;
      const QE = async () => {
        const EE = LE.dev.canvas(),
          mE = await (uE = () => EE.isConnected && function(EE) {
            const mE = ME((0, qE.d)(EE), IE);
            return null !== mE && (0, CE.c)(mE.pixels)
          }(EE), OE = pE.b, lE = () => !JE && LE.isReady(), UE = bE, new Promise((EE => {
            let mE = Number.NEGATIVE_INFINITY;
            const XE = () => {
              OE((() => {
                try {
                  if (!lE()) return void EE(!1);
                  const OE = UE.now(),
                    pE = "function" === typeof UE.minGapMs ? UE.minGapMs() : UE.minGapMs;
                  if (OE - mE >= pE && (mE = OE, uE())) return void EE(!0);
                  XE()
                } catch (OE) {
                  console.warn("[loading-character] couldn't read a figure's frame", OE), EE(!1)
                }
              }))
            };
            XE()
          })));
        var uE, OE, lE, UE;
        return !mE || JE || TE || (TE = !0, XE(!0)), mE
      };
      return LE.ready.then((() => !JE && function(EE, mE, XE) {
        for (const lE of eE.y) {
          var uE;
          EE.setCosmetic(lE, null !== (uE = mE.cosmetics[lE]) && void 0 !== uE ? uE : (0, AE.d)(lE))
        }
        const OE = Promise.all(eE.y.map((mE => EE.untilDrawn(mE)))).then((() => !0)),
          pE = new Promise((EE => {
            setTimeout((() => {
              XE((() => {
                EE(!1)
              }))
            }), oE)
          }));
        return Promise.race([OE, pE])
      }(LE, mE, pE.b))).then((async EE => {
        if (!JE && LE.isReady() && await QE() && EE) return (0, qE.e)(LE.dev.canvas(), (() => !JE && LE.isReady()), DE, PE)
      })).catch((EE => {
        console.warn("[loading-character] a figure couldn't draw", EE)
      })), {
        resize: (EE, mE) => {
          const uE = (0, lE.i)(EE, mE, window.devicePixelRatio, void 0, jE),
            OE = null !== yE && (yE[0] !== uE[0] || yE[1] !== uE[1]);
          yE = uE, LE.resize(EE, mE, jE), OE && TE && (TE = !1, XE(!1), QE())
        },
        turn: (EE, mE) => {
          !JE && LE.isReady() && ((EE, mE) => {
            HE = (0, UE.j)(HE, EE, mE), LE.setOrbit({
              yaw: HE.alpha,
              pitch: HE.beta
            })
          })(EE, mE)
        },
        readHitMask: () => {
          var EE;
          null === (EE = zE) || void 0 === EE || EE();
          const mE = EE => {
            zE = (0, pE.b)((() => {
              zE = null;
              const XE = LE.dev.canvas(),
                uE = !JE && LE.isReady() && XE.isConnected ? function(EE) {
                  const mE = ME({
                    canvas: EE,
                    x: 0,
                    width: EE.width
                  }, cE);
                  if (null === mE || !(0, CE.c)(mE.pixels)) return null;
                  const XE = new Uint8Array(mE.cols * mE.rows);
                  for (let uE = 0; uE < XE.length; uE++) XE[uE] = 0 !== mE.pixels[4 * uE + 3] ? 1 : 0;
                  return {
                    cols: mE.cols,
                    rows: mE.rows,
                    drawn: XE
                  }
                }(XE) : null;
              null !== uE ? hE = uE : EE > 1 && !JE && mE(EE - 1)
            }))
          };
          mE(PE)
        },
        hitMask: () => hE,
        close: () => {
          var EE;
          JE = !0, null === (EE = zE) || void 0 === EE || EE(), LE.close()
        }
      }
    }
  },
  41123: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      i: () => pE
    });
    const uE = 4e5,
      OE = 2;

    function pE(EE, mE, XE) {
      let [pE, lE] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [EE, mE], UE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uE, DE = Math.min(Number.isFinite(XE) && XE > 0 ? XE : 1, OE);
      const qE = Math.max(0, pE, EE) * Math.max(0, lE, mE) * DE * DE;
      return qE > UE && (DE *= Math.sqrt(UE / qE)), [Math.max(1, Math.floor(Math.max(0, EE) * DE)), Math.max(1, Math.floor(Math.max(0, mE) * DE))]
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);