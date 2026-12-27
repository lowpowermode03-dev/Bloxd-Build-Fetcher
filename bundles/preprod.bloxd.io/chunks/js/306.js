export const id = 306;
export const ids = [306];
export const modules = {
  42114: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      rasterNametag: () => pZ
    });
    var aZ = QZ(42120),
      sZ = QZ(42129),
      GZ = QZ(42205);
    async function pZ(ZZ) {
      var fZ;
      await GZ.l.load();
      const QZ = {
          name: ZZ.name,
          info: null,
          colour: null !== (fZ = ZZ.nameColour) && void 0 !== fZ ? fZ : "default",
          ranks: ZZ.ranks,
          effects: [],
          health: null,
          lg: null,
          hideNameSeed: null,
          player: !ZZ.isYou && void 0 === ZZ.relation
        },
        pZ = document.createElement("canvas");
      pZ.getContext("2d", {
        willReadFrequently: !0
      });
      const [yZ, rZ] = (0, sZ.b)((0, sZ.f)(aZ.c.Nametag, QZ), pZ, !0);
      return 0 === yZ || 0 === rZ ? null : {
        src: pZ.toDataURL("image/png"),
        width: yZ,
        height: rZ
      }
    }
  },
  42078: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      holdPreviewsLow: () => GZ.h,
      openLiveFigure: () => SZ,
      pageRenderBackend: () => nZ.C,
      rasterNametag: () => oZ.rasterNametag,
      yoursOnly: () => JZ
    });
    var aZ = QZ(4822),
      sZ = QZ(39895),
      GZ = QZ(42087),
      pZ = QZ(42092),
      yZ = QZ(6099),
      rZ = QZ(6883);
    var NZ = QZ(42100),
      gZ = QZ(42102);
    const IZ = 16,
      CZ = 40;
    let KZ = null;

    function vZ(ZZ, fZ) {
      let {
        canvas: QZ,
        x: aZ,
        width: sZ
      } = ZZ;
      if (0 === sZ || 0 === QZ.height) return null;
      if (KZ ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === KZ) return null;
      const GZ = KZ.canvas;
      GZ.height = Math.min(QZ.height, fZ), GZ.width = Math.max(1, Math.round(sZ * GZ.height / QZ.height));
      const pZ = KZ;
      return pZ.imageSmoothingQuality = "high", pZ.drawImage(QZ, aZ, 0, sZ, QZ.height, 0, 0, GZ.width, GZ.height), {
        cols: GZ.width,
        rows: GZ.height,
        pixels: pZ.getImageData(0, 0, GZ.width, GZ.height).data
      }
    }
    var uZ = QZ(764),
      qZ = QZ(4940);
    const zZ = 30,
      hZ = 1e4;
    var oZ = QZ(42114),
      nZ = QZ(42249);
    const JZ = !1,
      cZ = (bZ = {
        joinedAt: GZ.B,
        playable: GZ.F
      }, {
        minGapMs: () => {
          const ZZ = bZ.joinedAt();
          return null !== ZZ && AZ() - ZZ >= 1500 && !bZ.playable() ? 1e3 : 250
        },
        now: AZ = () => performance.now()
      });
    var bZ, AZ;
    const WZ = pZ.d * rZ.h / rZ.d;

    function SZ(ZZ, fZ, QZ, rZ) {
      const KZ = sZ.j.openCharacter(ZZ, "player");
      let oZ = !1,
        nZ = !1,
        JZ = null,
        bZ = {
          alpha: aZ.c.player.yaw,
          beta: aZ.c.player.pitch
        };
      let AZ = null,
        SZ = null,
        LZ = !1;
      const eZ = ZZ => fZ => {
          const QZ = () => {
            (0, GZ.d)((() => {
              const aZ = KZ.lastShown();
              oZ || !LZ || "whole" === aZ || ZZ && "capped" === aZ ? fZ() : QZ()
            }))
          };
          QZ()
        },
        MZ = async () => {
          const ZZ = KZ.dev.canvas(),
            fZ = await (aZ = () => ZZ.isConnected && function(ZZ) {
              const fZ = vZ((0, NZ.b)(ZZ), IZ);
              return null !== fZ && (0, gZ.d)(fZ.pixels)
            }(ZZ), sZ = eZ(!0), GZ = () => !oZ && KZ.isReady(), pZ = cZ, new Promise((ZZ => {
              let fZ = Number.NEGATIVE_INFINITY;
              const QZ = () => {
                sZ((() => {
                  try {
                    if (!GZ()) return void ZZ(!1);
                    const sZ = pZ.now(),
                      yZ = "function" === typeof pZ.minGapMs ? pZ.minGapMs() : pZ.minGapMs;
                    if (sZ - fZ >= yZ && (fZ = sZ, aZ())) return void ZZ(!0);
                    QZ()
                  } catch (sZ) {
                    console.warn("[loading-character] couldn't read a figure's frame", sZ), ZZ(!1)
                  }
                }))
              };
              QZ()
            })));
          var aZ, sZ, GZ, pZ;
          return !fZ || oZ || nZ || (nZ = !0, QZ(!0)), fZ
        };
      return KZ.ready.then((() => !oZ && function(ZZ, fZ, QZ) {
        for (const pZ of uZ.p) {
          var aZ;
          ZZ.setCosmetic(pZ, null !== (aZ = fZ.cosmetics[pZ]) && void 0 !== aZ ? aZ : (0, qZ.d)(pZ))
        }
        const sZ = Promise.all(uZ.p.map((fZ => ZZ.untilDrawn(fZ)))).then((() => {
            var fZ;
            return null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ)
          })).then((() => !0)),
          GZ = new Promise((ZZ => {
            setTimeout((() => {
              QZ((() => {
                ZZ(!1)
              }))
            }), hZ)
          }));
        return Promise.race([sZ, GZ])
      }(KZ, fZ, GZ.d))).then((async ZZ => {
        if (!oZ && KZ.isReady() && (LZ = ZZ, await MZ() && ZZ)) return (0, NZ.c)(KZ.dev.canvas(), (() => !oZ && KZ.isReady()), rZ, zZ, eZ(!1))
      })).catch((ZZ => {
        console.warn("[loading-character] a figure couldn't draw", ZZ)
      })), {
        resize: (ZZ, fZ) => {
          const aZ = (0, pZ.k)(ZZ, fZ, window.devicePixelRatio, void 0, WZ),
            sZ = null !== JZ && (JZ[0] !== aZ[0] || JZ[1] !== aZ[1]);
          JZ = aZ, KZ.resize(ZZ, fZ, WZ), sZ && nZ && (nZ = !1, QZ(!1), MZ())
        },
        turn: (ZZ, fZ) => {
          !oZ && KZ.isReady() && ((ZZ, fZ) => {
            bZ = (0, yZ.j)(bZ, ZZ, fZ), KZ.setOrbit({
              yaw: bZ.alpha,
              pitch: bZ.beta
            })
          })(ZZ, fZ)
        },
        readHitMask: () => {
          var ZZ;
          null === (ZZ = SZ) || void 0 === ZZ || ZZ();
          const fZ = ZZ => {
            SZ = (0, GZ.d)((() => {
              SZ = null;
              const QZ = KZ.dev.canvas(),
                aZ = !oZ && KZ.isReady() && QZ.isConnected ? function(ZZ) {
                  const fZ = vZ({
                    canvas: ZZ,
                    x: 0,
                    width: ZZ.width
                  }, CZ);
                  if (null === fZ || !(0, gZ.d)(fZ.pixels)) return null;
                  const QZ = new Uint8Array(fZ.cols * fZ.rows);
                  for (let aZ = 0; aZ < QZ.length; aZ++) QZ[aZ] = 0 !== fZ.pixels[4 * aZ + 3] ? 1 : 0;
                  return {
                    cols: fZ.cols,
                    rows: fZ.rows,
                    drawn: QZ
                  }
                }(QZ) : null;
              null !== aZ ? AZ = aZ : ZZ > 1 && !oZ && fZ(ZZ - 1)
            }))
          };
          fZ(zZ)
        },
        hitMask: () => AZ,
        close: () => {
          var ZZ;
          oZ = !0, null === (ZZ = SZ) || void 0 === ZZ || ZZ(), KZ.close()
        }
      }
    }
  },
  42092: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => sZ,
      k: () => pZ
    });
    const aZ = 4e5,
      sZ = 16e5,
      GZ = 2;

    function pZ(ZZ, fZ, QZ) {
      let [sZ, pZ] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ZZ, fZ], yZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ, rZ = Math.min(Number.isFinite(QZ) && QZ > 0 ? QZ : 1, GZ);
      const NZ = Math.max(0, sZ, ZZ) * Math.max(0, pZ, fZ) * rZ * rZ;
      return NZ > yZ && (rZ *= Math.sqrt(yZ / NZ)), [Math.max(1, Math.floor(Math.max(0, ZZ) * rZ)), Math.max(1, Math.floor(Math.max(0, fZ) * rZ))]
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);