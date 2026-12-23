export const id = 304;
export const ids = [304];
export const modules = {
  41519: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      rasterNametag: () => fV
    });
    var kV = FV(41527),
      iV = FV(41531),
      lV = FV(41602);
    async function fV(VV) {
      var GV;
      await lV.i.load();
      const FV = {
          name: VV.name,
          info: null,
          colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
          ranks: VV.ranks,
          effects: [],
          health: null,
          By: null,
          hideNameSeed: null,
          player: !VV.isYou && void 0 === VV.relation
        },
        fV = document.createElement("canvas");
      fV.getContext("2d", {
        willReadFrequently: !0
      });
      const [KV, yV] = (0, iV.d)((0, iV.f)(kV.c.Nametag, FV), fV, !0);
      return 0 === KV || 0 === yV ? null : {
        src: fV.toDataURL("image/png"),
        width: KV,
        height: yV
      }
    }
  },
  41483: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      holdPreviewsLow: () => lV.f,
      openLiveFigure: () => cV,
      pageRenderBackend: () => oV.O,
      rasterNametag: () => wV.rasterNametag,
      yoursOnly: () => OV
    });
    var kV = FV(4554),
      iV = FV(39350),
      lV = FV(41492),
      fV = FV(41497),
      KV = FV(5700),
      yV = FV(6476);
    var IV = FV(41500),
      dV = FV(41509);
    const XV = 16,
      MV = 40;
    let LV = null;

    function jV(VV, GV) {
      let {
        canvas: FV,
        x: kV,
        width: iV
      } = VV;
      if (0 === iV || 0 === FV.height) return null;
      if (LV ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === LV) return null;
      const lV = LV.canvas;
      lV.height = Math.min(FV.height, GV), lV.width = Math.max(1, Math.round(iV * lV.height / FV.height));
      const fV = LV;
      return fV.imageSmoothingQuality = "high", fV.drawImage(FV, kV, 0, iV, FV.height, 0, 0, lV.width, lV.height), {
        cols: lV.width,
        rows: lV.height,
        pixels: fV.getImageData(0, 0, lV.width, lV.height).data
      }
    }
    var RV = FV(799),
      eV = FV(4661);
    const gV = 30,
      YV = 1e4;
    var wV = FV(41519),
      oV = FV(41639);
    const OV = !1,
      tV = (qV = {
        joinedAt: lV.H,
        playable: lV.I
      }, {
        minGapMs: () => {
          const VV = qV.joinedAt();
          return null !== VV && AV() - VV >= 1500 && !qV.playable() ? 1e3 : 250
        },
        now: AV = () => performance.now()
      });
    var qV, AV;
    const TV = fV.b * yV.f / yV.e;

    function cV(VV, GV, FV, yV) {
      const LV = iV.f.openCharacter(VV, "player");
      let wV = !1,
        oV = !1,
        OV = null,
        qV = {
          alpha: kV.e.player.yaw,
          beta: kV.e.player.pitch
        };
      let AV = null,
        cV = null;
      const pV = async () => {
        const VV = LV.dev.canvas(),
          GV = await (kV = () => VV.isConnected && function(VV) {
            const GV = jV((0, IV.c)(VV), XV);
            return null !== GV && (0, dV.d)(GV.pixels)
          }(VV), iV = lV.c, fV = () => !wV && LV.isReady(), KV = tV, new Promise((VV => {
            let GV = Number.NEGATIVE_INFINITY;
            const FV = () => {
              iV((() => {
                try {
                  if (!fV()) return void VV(!1);
                  const iV = KV.now(),
                    lV = "function" === typeof KV.minGapMs ? KV.minGapMs() : KV.minGapMs;
                  if (iV - GV >= lV && (GV = iV, kV())) return void VV(!0);
                  FV()
                } catch (iV) {
                  console.warn("[loading-character] couldn't read a figure's frame", iV), VV(!1)
                }
              }))
            };
            FV()
          })));
        var kV, iV, fV, KV;
        return !GV || wV || oV || (oV = !0, FV(!0)), GV
      };
      return LV.ready.then((() => !wV && function(VV, GV, FV) {
        for (const fV of RV.p) {
          var kV;
          VV.setCosmetic(fV, null !== (kV = GV.cosmetics[fV]) && void 0 !== kV ? kV : (0, eV.d)(fV))
        }
        const iV = Promise.all(RV.p.map((GV => VV.untilDrawn(GV)))).then((() => !0)),
          lV = new Promise((VV => {
            setTimeout((() => {
              FV((() => {
                VV(!1)
              }))
            }), YV)
          }));
        return Promise.race([iV, lV])
      }(LV, GV, lV.c))).then((async VV => {
        if (!wV && LV.isReady() && await pV() && VV) return (0, IV.d)(LV.dev.canvas(), (() => !wV && LV.isReady()), yV, gV)
      })).catch((VV => {
        console.warn("[loading-character] a figure couldn't draw", VV)
      })), {
        resize: (VV, GV) => {
          const kV = (0, fV.f)(VV, GV, window.devicePixelRatio, void 0, TV),
            iV = null !== OV && (OV[0] !== kV[0] || OV[1] !== kV[1]);
          OV = kV, LV.resize(VV, GV, TV), iV && oV && (oV = !1, FV(!1), pV())
        },
        turn: (VV, GV) => {
          !wV && LV.isReady() && ((VV, GV) => {
            qV = (0, KV.k)(qV, VV, GV), LV.setOrbit({
              yaw: qV.alpha,
              pitch: qV.beta
            })
          })(VV, GV)
        },
        readHitMask: () => {
          var VV;
          null === (VV = cV) || void 0 === VV || VV();
          const GV = VV => {
            cV = (0, lV.c)((() => {
              cV = null;
              const FV = LV.dev.canvas(),
                kV = !wV && LV.isReady() && FV.isConnected ? function(VV) {
                  const GV = jV({
                    canvas: VV,
                    x: 0,
                    width: VV.width
                  }, MV);
                  if (null === GV || !(0, dV.d)(GV.pixels)) return null;
                  const FV = new Uint8Array(GV.cols * GV.rows);
                  for (let kV = 0; kV < FV.length; kV++) FV[kV] = 0 !== GV.pixels[4 * kV + 3] ? 1 : 0;
                  return {
                    cols: GV.cols,
                    rows: GV.rows,
                    drawn: FV
                  }
                }(FV) : null;
              null !== kV ? AV = kV : VV > 1 && !wV && GV(VV - 1)
            }))
          };
          GV(gV)
        },
        hitMask: () => AV,
        close: () => {
          var VV;
          wV = !0, null === (VV = cV) || void 0 === VV || VV(), LV.close()
        }
      }
    }
  },
  41497: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      f: () => lV
    });
    const kV = 4e5,
      iV = 2;

    function lV(VV, GV, FV) {
      let [lV, fV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, GV], KV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV, yV = Math.min(Number.isFinite(FV) && FV > 0 ? FV : 1, iV);
      const IV = Math.max(0, lV, VV) * Math.max(0, fV, GV) * yV * yV;
      return IV > KV && (yV *= Math.sqrt(KV / IV)), [Math.max(1, Math.floor(Math.max(0, VV) * yV)), Math.max(1, Math.floor(Math.max(0, GV) * yV))]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);