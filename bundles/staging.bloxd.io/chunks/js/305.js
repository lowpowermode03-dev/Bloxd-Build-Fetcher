export const id = 305;
export const ids = [305];
export const modules = {
  41627: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      rasterNametag: () => ZF
    });
    var EF = yF(41634),
      VF = yF(41636),
      UF = yF(41704);
    async function ZF(FF) {
      var LF;
      await UF.m.load();
      const yF = {
          name: FF.name,
          info: null,
          colour: null !== (LF = FF.nameColour) && void 0 !== LF ? LF : "default",
          ranks: FF.ranks,
          effects: [],
          health: null,
          sN: null,
          hideNameSeed: null,
          player: !FF.isYou && void 0 === FF.relation
        },
        ZF = document.createElement("canvas");
      ZF.getContext("2d", {
        willReadFrequently: !0
      });
      const [pF, uF] = (0, VF.c)((0, VF.g)(EF.b.Nametag, yF), ZF, !0);
      return 0 === pF || 0 === uF ? null : {
        src: ZF.toDataURL("image/png"),
        width: pF,
        height: uF
      }
    }
  },
  41584: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      holdPreviewsLow: () => UF.e,
      openLiveFigure: () => fF,
      pageRenderBackend: () => MF.N,
      rasterNametag: () => QF.rasterNametag,
      yoursOnly: () => wF
    });
    var EF = yF(4483),
      VF = yF(39377),
      UF = yF(41591),
      ZF = yF(41593),
      pF = yF(5673),
      uF = yF(6440);
    var HF = yF(41602),
      NF = yF(41611);
    const rF = 16,
      AF = 40;
    let CF = null;

    function JF(FF, LF) {
      let {
        canvas: yF,
        x: EF,
        width: VF
      } = FF;
      if (0 === VF || 0 === yF.height) return null;
      if (CF ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === CF) return null;
      const UF = CF.canvas;
      UF.height = Math.min(yF.height, LF), UF.width = Math.max(1, Math.round(VF * UF.height / yF.height));
      const ZF = CF;
      return ZF.imageSmoothingQuality = "high", ZF.drawImage(yF, EF, 0, VF, yF.height, 0, 0, UF.width, UF.height), {
        cols: UF.width,
        rows: UF.height,
        pixels: ZF.getImageData(0, 0, UF.width, UF.height).data
      }
    }
    var GF = yF(727),
      eF = yF(4598);
    const bF = 30,
      vF = 1e4;
    var QF = yF(41627),
      MF = yF(41740);
    const wF = !1,
      aF = (RF = {
        joinedAt: UF.x,
        playable: UF.z
      }, {
        minGapMs: () => {
          const FF = RF.joinedAt();
          return null !== FF && qF() - FF >= 1500 && !RF.playable() ? 1e3 : 250
        },
        now: qF = () => performance.now()
      });
    var RF, qF;
    const gF = ZF.d * uF.d / uF.b;

    function fF(FF, LF, yF, uF) {
      const CF = VF.g.openCharacter(FF, "player");
      let QF = !1,
        MF = !1,
        wF = null,
        RF = {
          alpha: EF.c.player.yaw,
          beta: EF.c.player.pitch
        };
      let qF = null,
        fF = null;
      const tF = async () => {
        const FF = CF.dev.canvas(),
          LF = await (EF = () => FF.isConnected && function(FF) {
            const LF = JF((0, HF.e)(FF), rF);
            return null !== LF && (0, NF.c)(LF.pixels)
          }(FF), VF = UF.b, ZF = () => !QF && CF.isReady(), pF = aF, new Promise((FF => {
            let LF = Number.NEGATIVE_INFINITY;
            const yF = () => {
              VF((() => {
                try {
                  if (!ZF()) return void FF(!1);
                  const VF = pF.now(),
                    UF = "function" === typeof pF.minGapMs ? pF.minGapMs() : pF.minGapMs;
                  if (VF - LF >= UF && (LF = VF, EF())) return void FF(!0);
                  yF()
                } catch (VF) {
                  console.warn("[loading-character] couldn't read a figure's frame", VF), FF(!1)
                }
              }))
            };
            yF()
          })));
        var EF, VF, ZF, pF;
        return !LF || QF || MF || (MF = !0, yF(!0)), LF
      };
      return CF.ready.then((() => !QF && function(FF, LF, yF) {
        for (const ZF of GF.r) {
          var EF;
          FF.setCosmetic(ZF, null !== (EF = LF.cosmetics[ZF]) && void 0 !== EF ? EF : (0, eF.c)(ZF))
        }
        const VF = Promise.all(GF.r.map((LF => FF.untilDrawn(LF)))).then((() => !0)),
          UF = new Promise((FF => {
            setTimeout((() => {
              yF((() => {
                FF(!1)
              }))
            }), vF)
          }));
        return Promise.race([VF, UF])
      }(CF, LF, UF.b))).then((async FF => {
        if (!QF && CF.isReady() && await tF() && FF) return (0, HF.h)(CF.dev.canvas(), (() => !QF && CF.isReady()), uF, bF)
      })).catch((FF => {
        console.warn("[loading-character] a figure couldn't draw", FF)
      })), {
        resize: (FF, LF) => {
          const EF = (0, ZF.g)(FF, LF, window.devicePixelRatio, void 0, gF),
            VF = null !== wF && (wF[0] !== EF[0] || wF[1] !== EF[1]);
          wF = EF, CF.resize(FF, LF, gF), VF && MF && (MF = !1, yF(!1), tF())
        },
        turn: (FF, LF) => {
          !QF && CF.isReady() && ((FF, LF) => {
            RF = (0, pF.l)(RF, FF, LF), CF.setOrbit({
              yaw: RF.alpha,
              pitch: RF.beta
            })
          })(FF, LF)
        },
        readHitMask: () => {
          var FF;
          null === (FF = fF) || void 0 === FF || FF();
          const LF = FF => {
            fF = (0, UF.b)((() => {
              fF = null;
              const yF = CF.dev.canvas(),
                EF = !QF && CF.isReady() && yF.isConnected ? function(FF) {
                  const LF = JF({
                    canvas: FF,
                    x: 0,
                    width: FF.width
                  }, AF);
                  if (null === LF || !(0, NF.c)(LF.pixels)) return null;
                  const yF = new Uint8Array(LF.cols * LF.rows);
                  for (let EF = 0; EF < yF.length; EF++) yF[EF] = 0 !== LF.pixels[4 * EF + 3] ? 1 : 0;
                  return {
                    cols: LF.cols,
                    rows: LF.rows,
                    drawn: yF
                  }
                }(yF) : null;
              null !== EF ? qF = EF : FF > 1 && !QF && LF(FF - 1)
            }))
          };
          LF(bF)
        },
        hitMask: () => qF,
        close: () => {
          var FF;
          QF = !0, null === (FF = fF) || void 0 === FF || FF(), CF.close()
        }
      }
    }
  },
  41593: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      g: () => UF
    });
    const EF = 4e5,
      VF = 2;

    function UF(FF, LF, yF) {
      let [UF, ZF] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [FF, LF], pF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EF, uF = Math.min(Number.isFinite(yF) && yF > 0 ? yF : 1, VF);
      const HF = Math.max(0, UF, FF) * Math.max(0, ZF, LF) * uF * uF;
      return HF > pF && (uF *= Math.sqrt(pF / HF)), [Math.max(1, Math.floor(Math.max(0, FF) * uF)), Math.max(1, Math.floor(Math.max(0, LF) * uF))]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);