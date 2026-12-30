export const id = 312;
export const ids = [312];
export const modules = {
  42372: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      rasterNametag: () => TD
    });
    var cD = aD(42379),
      mD = aD(42386),
      kD = aD(42456);
    async function TD(DD) {
      var ED;
      await kD.i.load();
      const aD = {
          name: DD.name,
          info: null,
          colour: null !== (ED = DD.nameColour) && void 0 !== ED ? ED : "default",
          ranks: DD.ranks,
          effects: [],
          health: null,
          Pv: null,
          hideNameSeed: null,
          player: !DD.isYou && void 0 === DD.relation
        },
        TD = document.createElement("canvas");
      TD.getContext("2d", {
        willReadFrequently: !0
      });
      const [vD, nD] = (0, mD.b)((0, mD.d)(cD.b.Nametag, aD), TD, !0);
      return 0 === vD || 0 === nD ? null : {
        src: TD.toDataURL("image/png"),
        width: vD,
        height: nD
      }
    }
  },
  42332: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      holdPreviewsLow: () => kD.d,
      openLiveFigure: () => GD,
      pageRenderBackend: () => WD.E,
      rasterNametag: () => bD.rasterNametag,
      yoursOnly: () => wD
    });
    var cD = aD(3814),
      mD = aD(40156),
      kD = aD(42339),
      TD = aD(42346),
      vD = aD(6344),
      nD = aD(7178);
    var sD = aD(42351),
      ID = aD(42358);
    const uD = 16,
      yD = 40;
    let SD = null;

    function CD(DD, ED) {
      let {
        canvas: aD,
        x: cD,
        width: mD
      } = DD;
      if (0 === mD || 0 === aD.height) return null;
      if (SD ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === SD) return null;
      const kD = SD.canvas;
      kD.height = Math.min(aD.height, ED), kD.width = Math.max(1, Math.round(mD * kD.height / aD.height));
      const TD = SD;
      return TD.imageSmoothingQuality = "high", TD.drawImage(aD, cD, 0, mD, aD.height, 0, 0, kD.width, kD.height), {
        cols: kD.width,
        rows: kD.height,
        pixels: TD.getImageData(0, 0, kD.width, kD.height).data
      }
    }
    var FD = aD(727),
      jD = aD(5382);
    const VD = 30,
      eD = 1e4;
    var bD = aD(42372),
      WD = aD(42498);
    const wD = !1,
      MD = (AD = {
        joinedAt: kD.x,
        playable: kD.A
      }, {
        minGapMs: () => {
          const DD = AD.joinedAt();
          return null !== DD && PD() - DD >= 1500 && !AD.playable() ? 1e3 : 250
        },
        now: PD = () => performance.now()
      });
    var AD, PD;
    const ND = TD.d * nD.h / nD.d;

    function GD(DD, ED, aD, nD) {
      const SD = mD.j.openCharacter(DD, "player");
      let bD = !1,
        WD = !1,
        wD = null,
        AD = {
          alpha: cD.d.player.yaw,
          beta: cD.d.player.pitch
        };
      let PD = null,
        GD = null,
        tD = !1;
      const KD = DD => ED => {
          const aD = () => {
            (0, kD.b)((() => {
              const cD = SD.lastShown();
              bD || !tD || "whole" === cD || DD && "capped" === cD ? ED() : aD()
            }))
          };
          aD()
        },
        HD = async () => {
          const DD = SD.dev.canvas(),
            ED = await (cD = () => DD.isConnected && function(DD) {
              const ED = CD((0, sD.e)(DD), uD);
              return null !== ED && (0, ID.e)(ED.pixels)
            }(DD), mD = KD(!0), kD = () => !bD && SD.isReady(), TD = MD, new Promise((DD => {
              let ED = Number.NEGATIVE_INFINITY;
              const aD = () => {
                mD((() => {
                  try {
                    if (!kD()) return void DD(!1);
                    const mD = TD.now(),
                      vD = "function" === typeof TD.minGapMs ? TD.minGapMs() : TD.minGapMs;
                    if (mD - ED >= vD && (ED = mD, cD())) return void DD(!0);
                    aD()
                  } catch (mD) {
                    console.warn("[loading-character] couldn't read a figure's frame", mD), DD(!1)
                  }
                }))
              };
              aD()
            })));
          var cD, mD, kD, TD;
          return !ED || bD || WD || (WD = !0, aD(!0)), ED
        };
      return SD.ready.then((() => !bD && function(DD, ED, aD) {
        for (const TD of FD.t) {
          var cD;
          DD.setCosmetic(TD, null !== (cD = ED.cosmetics[TD]) && void 0 !== cD ? cD : (0, jD.c)(TD))
        }
        const mD = Promise.all(FD.t.map((ED => DD.untilDrawn(ED)))).then((() => {
            var ED;
            return null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD)
          })).then((() => !0)),
          kD = new Promise((DD => {
            setTimeout((() => {
              aD((() => {
                DD(!1)
              }))
            }), eD)
          }));
        return Promise.race([mD, kD])
      }(SD, ED, kD.b))).then((async DD => {
        if (!bD && SD.isReady() && (tD = DD, await HD() && DD)) return (0, sD.f)(SD.dev.canvas(), (() => !bD && SD.isReady()), nD, VD, KD(!1))
      })).catch((DD => {
        console.warn("[loading-character] a figure couldn't draw", DD)
      })), {
        resize: (DD, ED) => {
          const cD = (0, TD.h)(DD, ED, window.devicePixelRatio, void 0, ND),
            mD = null !== wD && (wD[0] !== cD[0] || wD[1] !== cD[1]);
          wD = cD, SD.resize(DD, ED, ND), mD && WD && (WD = !1, aD(!1), HD())
        },
        turn: (DD, ED) => {
          !bD && SD.isReady() && ((DD, ED) => {
            AD = (0, vD.h)(AD, DD, ED), SD.setOrbit({
              yaw: AD.alpha,
              pitch: AD.beta
            })
          })(DD, ED)
        },
        readHitMask: () => {
          var DD;
          null === (DD = GD) || void 0 === DD || DD();
          const ED = DD => {
            GD = (0, kD.b)((() => {
              GD = null;
              const aD = SD.dev.canvas(),
                cD = !bD && SD.isReady() && aD.isConnected ? function(DD) {
                  const ED = CD({
                    canvas: DD,
                    x: 0,
                    width: DD.width
                  }, yD);
                  if (null === ED || !(0, ID.e)(ED.pixels)) return null;
                  const aD = new Uint8Array(ED.cols * ED.rows);
                  for (let cD = 0; cD < aD.length; cD++) aD[cD] = 0 !== ED.pixels[4 * cD + 3] ? 1 : 0;
                  return {
                    cols: ED.cols,
                    rows: ED.rows,
                    drawn: aD
                  }
                }(aD) : null;
              null !== cD ? PD = cD : DD > 1 && !bD && ED(DD - 1)
            }))
          };
          ED(VD)
        },
        hitMask: () => PD,
        close: () => {
          var DD;
          bD = !0, null === (DD = GD) || void 0 === DD || DD(), SD.close()
        }
      }
    }
  },
  42346: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      f: () => mD,
      h: () => TD
    });
    const cD = 4e5,
      mD = 16e5,
      kD = 2;

    function TD(DD, ED, aD) {
      let [mD, TD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, ED], vD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD, nD = Math.min(Number.isFinite(aD) && aD > 0 ? aD : 1, kD);
      const sD = Math.max(0, mD, DD) * Math.max(0, TD, ED) * nD * nD;
      return sD > vD && (nD *= Math.sqrt(vD / sD)), [Math.max(1, Math.floor(Math.max(0, DD) * nD)), Math.max(1, Math.floor(Math.max(0, ED) * nD))]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);