export const id = 312;
export const ids = [312];
export const modules = {
  41988: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      rasterNametag: () => nm
    });
    var am = Qm(41993),
      Xm = Qm(41997),
      Om = Qm(42078);
    async function nm(mm) {
      var xm;
      await Om.l.load();
      const Qm = {
          name: mm.name,
          info: null,
          colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
          ranks: mm.ranks,
          effects: [],
          health: null,
          Ig: null,
          hideNameSeed: null,
          player: !mm.isYou && void 0 === mm.relation
        },
        nm = document.createElement("canvas");
      nm.getContext("2d", {
        willReadFrequently: !0
      });
      const [gm, Ym] = (0, Xm.b)((0, Xm.d)(am.e.Nametag, Qm), nm, !0);
      return 0 === gm || 0 === Ym ? null : {
        src: nm.toDataURL("image/png"),
        width: gm,
        height: Ym
      }
    }
  },
  41954: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      holdPreviewsLow: () => Om.g,
      openLiveFigure: () => Tm,
      pageRenderBackend: () => Jm.F,
      rasterNametag: () => tm.rasterNametag,
      yoursOnly: () => Am
    });
    var am = Qm(3804),
      Xm = Qm(39832),
      Om = Qm(41957),
      nm = Qm(41964),
      gm = Qm(6352),
      Ym = Qm(7114);
    var cm = Qm(41972),
      Km = Qm(41980);
    const ym = 16,
      em = 40;
    let Fm = null;

    function bm(mm, xm) {
      let {
        canvas: Qm,
        x: am,
        width: Xm
      } = mm;
      if (0 === Xm || 0 === Qm.height) return null;
      if (Fm ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Fm) return null;
      const Om = Fm.canvas;
      Om.height = Math.min(Qm.height, xm), Om.width = Math.max(1, Math.round(Xm * Om.height / Qm.height));
      const nm = Fm;
      return nm.imageSmoothingQuality = "high", nm.drawImage(Qm, am, 0, Xm, Qm.height, 0, 0, Om.width, Om.height), {
        cols: Om.width,
        rows: Om.height,
        pixels: nm.getImageData(0, 0, Om.width, Om.height).data
      }
    }
    var Vm = Qm(729),
      Dm = Qm(5470);
    const um = 30,
      Pm = 1e4;
    var tm = Qm(41988),
      Jm = Qm(42129);
    const Am = !1,
      Zm = (km = {
        joinedAt: Om.E,
        playable: Om.G
      }, {
        minGapMs: () => {
          const mm = km.joinedAt();
          return null !== mm && om() - mm >= 1500 && !km.playable() ? 1e3 : 250
        },
        now: om = () => performance.now()
      });
    var km, om;
    const Sm = nm.c * Ym.c / Ym.b;

    function Tm(mm, xm, Qm, Ym) {
      const Fm = Xm.f.openCharacter(mm, "player");
      let tm = !1,
        Jm = !1,
        Am = null,
        km = {
          alpha: am.c.player.yaw,
          beta: am.c.player.pitch
        };
      let om = null,
        Tm = null,
        rm = !1;
      const dm = mm => xm => {
          const Qm = () => {
            (0, Om.c)((() => {
              const am = Fm.lastShown();
              tm || !rm || "whole" === am || mm && "capped" === am ? xm() : Qm()
            }))
          };
          Qm()
        },
        sm = async () => {
          const mm = Fm.dev.canvas(),
            xm = await (am = () => mm.isConnected && function(mm) {
              const xm = bm((0, cm.e)(mm), ym);
              return null !== xm && (0, Km.c)(xm.pixels)
            }(mm), Xm = dm(!0), Om = () => !tm && Fm.isReady(), nm = Zm, new Promise((mm => {
              let xm = Number.NEGATIVE_INFINITY;
              const Qm = () => {
                Xm((() => {
                  try {
                    if (!Om()) return void mm(!1);
                    const Xm = nm.now(),
                      gm = "function" === typeof nm.minGapMs ? nm.minGapMs() : nm.minGapMs;
                    if (Xm - xm >= gm && (xm = Xm, am())) return void mm(!0);
                    Qm()
                  } catch (Xm) {
                    console.warn("[loading-character] couldn't read a figure's frame", Xm), mm(!1)
                  }
                }))
              };
              Qm()
            })));
          var am, Xm, Om, nm;
          return !xm || tm || Jm || (Jm = !0, Qm(!0)), xm
        };
      return Fm.ready.then((() => !tm && function(mm, xm, Qm) {
        for (const nm of Vm.n) {
          var am;
          mm.setCosmetic(nm, null !== (am = xm.cosmetics[nm]) && void 0 !== am ? am : (0, Dm.b)(nm))
        }
        const Xm = Promise.all(Vm.n.map((xm => mm.untilDrawn(xm)))).then((() => {
            var xm;
            return null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm)
          })).then((() => !0)),
          Om = new Promise((mm => {
            setTimeout((() => {
              Qm((() => {
                mm(!1)
              }))
            }), Pm)
          }));
        return Promise.race([Xm, Om])
      }(Fm, xm, Om.c))).then((async mm => {
        if (!tm && Fm.isReady() && (rm = mm, await sm() && mm)) return (0, cm.g)(Fm.dev.canvas(), (() => !tm && Fm.isReady()), Ym, um, dm(!1))
      })).catch((mm => {
        console.warn("[loading-character] a figure couldn't draw", mm)
      })), {
        resize: (mm, xm) => {
          const am = (0, nm.i)(mm, xm, window.devicePixelRatio, void 0, Sm),
            Xm = null !== Am && (Am[0] !== am[0] || Am[1] !== am[1]);
          Am = am, Fm.resize(mm, xm, Sm), Xm && Jm && (Jm = !1, Qm(!1), sm())
        },
        turn: (mm, xm) => {
          !tm && Fm.isReady() && ((mm, xm) => {
            km = (0, gm.k)(km, mm, xm), Fm.setOrbit({
              yaw: km.alpha,
              pitch: km.beta
            })
          })(mm, xm)
        },
        readHitMask: () => {
          var mm;
          null === (mm = Tm) || void 0 === mm || mm();
          const xm = mm => {
            Tm = (0, Om.c)((() => {
              Tm = null;
              const Qm = Fm.dev.canvas(),
                am = !tm && Fm.isReady() && Qm.isConnected ? function(mm) {
                  const xm = bm({
                    canvas: mm,
                    x: 0,
                    width: mm.width
                  }, em);
                  if (null === xm || !(0, Km.c)(xm.pixels)) return null;
                  const Qm = new Uint8Array(xm.cols * xm.rows);
                  for (let am = 0; am < Qm.length; am++) Qm[am] = 0 !== xm.pixels[4 * am + 3] ? 1 : 0;
                  return {
                    cols: xm.cols,
                    rows: xm.rows,
                    drawn: Qm
                  }
                }(Qm) : null;
              null !== am ? om = am : mm > 1 && !tm && xm(mm - 1)
            }))
          };
          xm(um)
        },
        hitMask: () => om,
        close: () => {
          var mm;
          tm = !0, null === (mm = Tm) || void 0 === mm || mm(), Fm.close()
        }
      }
    }
  },
  41964: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => Xm,
      i: () => nm
    });
    const am = 4e5,
      Xm = 16e5,
      Om = 2;

    function nm(mm, xm, Qm) {
      let [Xm, nm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, xm], gm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : am, Ym = Math.min(Number.isFinite(Qm) && Qm > 0 ? Qm : 1, Om);
      const cm = Math.max(0, Xm, mm) * Math.max(0, nm, xm) * Ym * Ym;
      return cm > gm && (Ym *= Math.sqrt(gm / cm)), [Math.max(1, Math.floor(Math.max(0, mm) * Ym)), Math.max(1, Math.floor(Math.max(0, xm) * Ym))]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);