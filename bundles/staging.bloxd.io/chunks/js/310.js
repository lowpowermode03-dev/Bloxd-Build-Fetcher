export const id = 310;
export const ids = [310];
export const modules = {
  42074: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      rasterNametag: () => XK
    });
    var pK = iK(42080),
      aK = iK(42084),
      AK = iK(42159);
    async function XK(KK) {
      var wK;
      await AK.m.load();
      const iK = {
          name: KK.name,
          info: null,
          colour: null !== (wK = KK.nameColour) && void 0 !== wK ? wK : "default",
          ranks: KK.ranks,
          effects: [],
          health: null,
          DV: null,
          hideNameSeed: null,
          player: !KK.isYou && void 0 === KK.relation
        },
        XK = document.createElement("canvas");
      XK.getContext("2d", {
        willReadFrequently: !0
      });
      const [VK, rK] = (0, aK.d)((0, aK.h)(pK.d.Nametag, iK), XK, !0);
      return 0 === VK || 0 === rK ? null : {
        src: XK.toDataURL("image/png"),
        width: VK,
        height: rK
      }
    }
  },
  42050: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      holdPreviewsLow: () => AK.e,
      openLiveFigure: () => hK,
      pageRenderBackend: () => YK.E,
      rasterNametag: () => uK.rasterNametag,
      yoursOnly: () => qK
    });
    var pK = iK(3794),
      aK = iK(39887),
      AK = iK(42053),
      XK = iK(42055),
      VK = iK(6312),
      rK = iK(7109);
    var QK = iK(42060),
      WK = iK(42064);
    const UK = 16,
      vK = 40;
    let sK = null;

    function jK(KK, wK) {
      let {
        canvas: iK,
        x: pK,
        width: aK
      } = KK;
      if (0 === aK || 0 === iK.height) return null;
      if (sK ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === sK) return null;
      const AK = sK.canvas;
      AK.height = Math.min(iK.height, wK), AK.width = Math.max(1, Math.round(aK * AK.height / iK.height));
      const XK = sK;
      return XK.imageSmoothingQuality = "high", XK.drawImage(iK, pK, 0, aK, iK.height, 0, 0, AK.width, AK.height), {
        cols: AK.width,
        rows: AK.height,
        pixels: XK.getImageData(0, 0, AK.width, AK.height).data
      }
    }
    var tK = iK(722),
      RK = iK(5405);
    const cK = 30,
      PK = 1e4;
    var uK = iK(42074),
      YK = iK(42197);
    const qK = !1,
      gK = (IK = {
        joinedAt: AK.I,
        playable: AK.J
      }, {
        minGapMs: () => {
          const KK = IK.joinedAt();
          return null !== KK && LK() - KK >= 1500 && !IK.playable() ? 1e3 : 250
        },
        now: LK = () => performance.now()
      });
    var IK, LK;
    const HK = XK.e * rK.f / rK.c;

    function hK(KK, wK, iK, rK) {
      const sK = aK.g.openCharacter(KK, "player");
      let uK = !1,
        YK = !1,
        qK = null,
        IK = {
          alpha: pK.d.player.yaw,
          beta: pK.d.player.pitch
        };
      let LK = null,
        hK = null,
        NK = !1;
      const bK = KK => wK => {
          const iK = () => {
            (0, AK.c)((() => {
              const pK = sK.lastShown();
              uK || !NK || "whole" === pK || KK && "capped" === pK ? wK() : iK()
            }))
          };
          iK()
        },
        CK = async () => {
          const KK = sK.dev.canvas(),
            wK = await (pK = () => KK.isConnected && function(KK) {
              const wK = jK((0, QK.c)(KK), UK);
              return null !== wK && (0, WK.d)(wK.pixels)
            }(KK), aK = bK(!0), AK = () => !uK && sK.isReady(), XK = gK, new Promise((KK => {
              let wK = Number.NEGATIVE_INFINITY;
              const iK = () => {
                aK((() => {
                  try {
                    if (!AK()) return void KK(!1);
                    const aK = XK.now(),
                      VK = "function" === typeof XK.minGapMs ? XK.minGapMs() : XK.minGapMs;
                    if (aK - wK >= VK && (wK = aK, pK())) return void KK(!0);
                    iK()
                  } catch (aK) {
                    console.warn("[loading-character] couldn't read a figure's frame", aK), KK(!1)
                  }
                }))
              };
              iK()
            })));
          var pK, aK, AK, XK;
          return !wK || uK || YK || (YK = !0, iK(!0)), wK
        };
      return sK.ready.then((() => !uK && function(KK, wK, iK) {
        for (const XK of tK.t) {
          var pK;
          KK.setCosmetic(XK, null !== (pK = wK.cosmetics[XK]) && void 0 !== pK ? pK : (0, RK.b)(XK))
        }
        const aK = Promise.all(tK.t.map((wK => KK.untilDrawn(wK)))).then((() => {
            var wK;
            return null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK)
          })).then((() => !0)),
          AK = new Promise((KK => {
            setTimeout((() => {
              iK((() => {
                KK(!1)
              }))
            }), PK)
          }));
        return Promise.race([aK, AK])
      }(sK, wK, AK.c))).then((async KK => {
        if (!uK && sK.isReady() && (NK = KK, await CK() && KK)) return (0, QK.d)(sK.dev.canvas(), (() => !uK && sK.isReady()), rK, cK, bK(!1))
      })).catch((KK => {
        console.warn("[loading-character] a figure couldn't draw", KK)
      })), {
        resize: (KK, wK) => {
          const pK = (0, XK.j)(KK, wK, window.devicePixelRatio, void 0, HK),
            aK = null !== qK && (qK[0] !== pK[0] || qK[1] !== pK[1]);
          qK = pK, sK.resize(KK, wK, HK), aK && YK && (YK = !1, iK(!1), CK())
        },
        turn: (KK, wK) => {
          !uK && sK.isReady() && ((KK, wK) => {
            IK = (0, VK.m)(IK, KK, wK), sK.setOrbit({
              yaw: IK.alpha,
              pitch: IK.beta
            })
          })(KK, wK)
        },
        readHitMask: () => {
          var KK;
          null === (KK = hK) || void 0 === KK || KK();
          const wK = KK => {
            hK = (0, AK.c)((() => {
              hK = null;
              const iK = sK.dev.canvas(),
                pK = !uK && sK.isReady() && iK.isConnected ? function(KK) {
                  const wK = jK({
                    canvas: KK,
                    x: 0,
                    width: KK.width
                  }, vK);
                  if (null === wK || !(0, WK.d)(wK.pixels)) return null;
                  const iK = new Uint8Array(wK.cols * wK.rows);
                  for (let pK = 0; pK < iK.length; pK++) iK[pK] = 0 !== wK.pixels[4 * pK + 3] ? 1 : 0;
                  return {
                    cols: wK.cols,
                    rows: wK.rows,
                    drawn: iK
                  }
                }(iK) : null;
              null !== pK ? LK = pK : KK > 1 && !uK && wK(KK - 1)
            }))
          };
          wK(cK)
        },
        hitMask: () => LK,
        close: () => {
          var KK;
          uK = !0, null === (KK = hK) || void 0 === KK || KK(), sK.close()
        }
      }
    }
  },
  42055: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      g: () => aK,
      j: () => XK
    });
    const pK = 4e5,
      aK = 16e5,
      AK = 2;

    function XK(KK, wK, iK) {
      let [aK, XK] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [KK, wK], VK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pK, rK = Math.min(Number.isFinite(iK) && iK > 0 ? iK : 1, AK);
      const QK = Math.max(0, aK, KK) * Math.max(0, XK, wK) * rK * rK;
      return QK > VK && (rK *= Math.sqrt(VK / QK)), [Math.max(1, Math.floor(Math.max(0, KK) * rK)), Math.max(1, Math.floor(Math.max(0, wK) * rK))]
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);