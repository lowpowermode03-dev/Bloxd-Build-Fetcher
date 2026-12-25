export const id = 305;
export const ids = [305];
export const modules = {
  41675: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      rasterNametag: () => gt
    });
    var kt = Bt(41681),
      St = Bt(41685),
      Nt = Bt(41770);
    async function gt(tt) {
      var rt;
      await Nt.l.load();
      const Bt = {
          name: tt.name,
          info: null,
          colour: null !== (rt = tt.nameColour) && void 0 !== rt ? rt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          ud: null,
          hideNameSeed: null,
          player: !tt.isYou && void 0 === tt.relation
        },
        gt = document.createElement("canvas");
      gt.getContext("2d", {
        willReadFrequently: !0
      });
      const [Lt, Yt] = (0, St.b)((0, St.f)(kt.e.Nametag, Bt), gt, !0);
      return 0 === Lt || 0 === Yt ? null : {
        src: gt.toDataURL("image/png"),
        width: Lt,
        height: Yt
      }
    }
  },
  41640: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      holdPreviewsLow: () => Nt.e,
      openLiveFigure: () => Pt,
      pageRenderBackend: () => Xt.M,
      rasterNametag: () => Zt.rasterNametag,
      yoursOnly: () => Qt
    });
    var kt = Bt(4675),
      St = Bt(39432),
      Nt = Bt(41648),
      gt = Bt(41654),
      Lt = Bt(5836),
      Yt = Bt(6592);
    var Dt = Bt(41661),
      dt = Bt(41664);
    const xt = 16,
      nt = 40;
    let Ut = null;

    function Mt(tt, rt) {
      let {
        canvas: Bt,
        x: kt,
        width: St
      } = tt;
      if (0 === St || 0 === Bt.height) return null;
      if (Ut ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Ut) return null;
      const Nt = Ut.canvas;
      Nt.height = Math.min(Bt.height, rt), Nt.width = Math.max(1, Math.round(St * Nt.height / Bt.height));
      const gt = Ut;
      return gt.imageSmoothingQuality = "high", gt.drawImage(Bt, kt, 0, St, Bt.height, 0, 0, Nt.width, Nt.height), {
        cols: Nt.width,
        rows: Nt.height,
        pixels: gt.getImageData(0, 0, Nt.width, Nt.height).data
      }
    }
    var it = Bt(799),
      Wt = Bt(4772);
    const ft = 30,
      Kt = 1e4;
    var Zt = Bt(41675),
      Xt = Bt(41806);
    const Qt = !1,
      wt = (ht = {
        joinedAt: Nt.E,
        playable: Nt.I
      }, {
        minGapMs: () => {
          const tt = ht.joinedAt();
          return null !== tt && Ot() - tt >= 1500 && !ht.playable() ? 1e3 : 250
        },
        now: Ot = () => performance.now()
      });
    var ht, Ot;
    const jt = gt.c * Yt.g / Yt.e;

    function Pt(tt, rt, Bt, Yt) {
      const Ut = St.h.openCharacter(tt, "player");
      let Zt = !1,
        Xt = !1,
        Qt = null,
        ht = {
          alpha: kt.d.player.yaw,
          beta: kt.d.player.pitch
        };
      let Ot = null,
        Pt = null;
      const ct = async () => {
        const tt = Ut.dev.canvas(),
          rt = await (kt = () => tt.isConnected && function(tt) {
            const rt = Mt((0, Dt.b)(tt), xt);
            return null !== rt && (0, dt.c)(rt.pixels)
          }(tt), St = Nt.c, gt = () => !Zt && Ut.isReady(), Lt = wt, new Promise((tt => {
            let rt = Number.NEGATIVE_INFINITY;
            const Bt = () => {
              St((() => {
                try {
                  if (!gt()) return void tt(!1);
                  const St = Lt.now(),
                    Nt = "function" === typeof Lt.minGapMs ? Lt.minGapMs() : Lt.minGapMs;
                  if (St - rt >= Nt && (rt = St, kt())) return void tt(!0);
                  Bt()
                } catch (St) {
                  console.warn("[loading-character] couldn't read a figure's frame", St), tt(!1)
                }
              }))
            };
            Bt()
          })));
        var kt, St, gt, Lt;
        return !rt || Zt || Xt || (Xt = !0, Bt(!0)), rt
      };
      return Ut.ready.then((() => !Zt && function(tt, rt, Bt) {
        for (const gt of it.s) {
          var kt;
          tt.setCosmetic(gt, null !== (kt = rt.cosmetics[gt]) && void 0 !== kt ? kt : (0, Wt.d)(gt))
        }
        const St = Promise.all(it.s.map((rt => tt.untilDrawn(rt)))).then((() => !0)),
          Nt = new Promise((tt => {
            setTimeout((() => {
              Bt((() => {
                tt(!1)
              }))
            }), Kt)
          }));
        return Promise.race([St, Nt])
      }(Ut, rt, Nt.c))).then((async tt => {
        if (!Zt && Ut.isReady() && await ct() && tt) return (0, Dt.c)(Ut.dev.canvas(), (() => !Zt && Ut.isReady()), Yt, ft)
      })).catch((tt => {
        console.warn("[loading-character] a figure couldn't draw", tt)
      })), {
        resize: (tt, rt) => {
          const kt = (0, gt.g)(tt, rt, window.devicePixelRatio, void 0, jt),
            St = null !== Qt && (Qt[0] !== kt[0] || Qt[1] !== kt[1]);
          Qt = kt, Ut.resize(tt, rt, jt), St && Xt && (Xt = !1, Bt(!1), ct())
        },
        turn: (tt, rt) => {
          !Zt && Ut.isReady() && ((tt, rt) => {
            ht = (0, Lt.j)(ht, tt, rt), Ut.setOrbit({
              yaw: ht.alpha,
              pitch: ht.beta
            })
          })(tt, rt)
        },
        readHitMask: () => {
          var tt;
          null === (tt = Pt) || void 0 === tt || tt();
          const rt = tt => {
            Pt = (0, Nt.c)((() => {
              Pt = null;
              const Bt = Ut.dev.canvas(),
                kt = !Zt && Ut.isReady() && Bt.isConnected ? function(tt) {
                  const rt = Mt({
                    canvas: tt,
                    x: 0,
                    width: tt.width
                  }, nt);
                  if (null === rt || !(0, dt.c)(rt.pixels)) return null;
                  const Bt = new Uint8Array(rt.cols * rt.rows);
                  for (let kt = 0; kt < Bt.length; kt++) Bt[kt] = 0 !== rt.pixels[4 * kt + 3] ? 1 : 0;
                  return {
                    cols: rt.cols,
                    rows: rt.rows,
                    drawn: Bt
                  }
                }(Bt) : null;
              null !== kt ? Ot = kt : tt > 1 && !Zt && rt(tt - 1)
            }))
          };
          rt(ft)
        },
        hitMask: () => Ot,
        close: () => {
          var tt;
          Zt = !0, null === (tt = Pt) || void 0 === tt || tt(), Ut.close()
        }
      }
    }
  },
  41654: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      g: () => Nt
    });
    const kt = 4e5,
      St = 2;

    function Nt(tt, rt, Bt) {
      let [Nt, gt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, rt], Lt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kt, Yt = Math.min(Number.isFinite(Bt) && Bt > 0 ? Bt : 1, St);
      const Dt = Math.max(0, Nt, tt) * Math.max(0, gt, rt) * Yt * Yt;
      return Dt > Lt && (Yt *= Math.sqrt(Lt / Dt)), [Math.max(1, Math.floor(Math.max(0, tt) * Yt)), Math.max(1, Math.floor(Math.max(0, rt) * Yt))]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);