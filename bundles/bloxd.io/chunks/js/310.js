export const id = 310;
export const ids = [310];
export const modules = {
  42384: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      rasterNametag: () => Dm
    });
    var dm = Um(42386),
      xm = Um(42394),
      Am = Um(42476);
    async function Dm(mm) {
      var Hm;
      await Am.l.load();
      const Um = {
          name: mm.name,
          info: null,
          colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
          ranks: mm.ranks,
          effects: [],
          health: null,
          EB: null,
          hideNameSeed: null,
          player: !mm.isYou && void 0 === mm.relation
        },
        Dm = document.createElement("canvas");
      Dm.getContext("2d", {
        willReadFrequently: !0
      });
      const [Bm, Pm] = (0, xm.b)((0, xm.f)(dm.c.Nametag, Um), Dm, !0);
      return 0 === Bm || 0 === Pm ? null : {
        src: Dm.toDataURL("image/png"),
        width: Bm,
        height: Pm
      }
    }
  },
  42350: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      holdPreviewsLow: () => Am.h,
      openLiveFigure: () => Xm,
      pageRenderBackend: () => pm.T,
      rasterNametag: () => sm.rasterNametag,
      yoursOnly: () => Mm
    });
    var dm = Um(3784),
      xm = Um(40125),
      Am = Um(42356),
      Dm = Um(42364),
      Bm = Um(6256),
      Pm = Um(7091);
    var Lm = Um(42369),
      Fm = Um(42375);
    const hm = 16,
      bm = 40;
    let am = null;

    function km(mm, Hm) {
      let {
        canvas: Um,
        x: dm,
        width: xm
      } = mm;
      if (0 === xm || 0 === Um.height) return null;
      if (am ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === am) return null;
      const Am = am.canvas;
      Am.height = Math.min(Um.height, Hm), Am.width = Math.max(1, Math.round(xm * Am.height / Um.height));
      const Dm = am;
      return Dm.imageSmoothingQuality = "high", Dm.drawImage(Um, dm, 0, xm, Um.height, 0, 0, Am.width, Am.height), {
        cols: Am.width,
        rows: Am.height,
        pixels: Dm.getImageData(0, 0, Am.width, Am.height).data
      }
    }
    var Rm = Um(793),
      lm = Um(5303);
    const Im = 30,
      Nm = 1e4;
    var sm = Um(42384),
      pm = Um(42521);
    const Mm = !1,
      Km = (Qm = {
        joinedAt: Am.L,
        playable: Am.M
      }, {
        minGapMs: () => {
          const mm = Qm.joinedAt();
          return null !== mm && qm() - mm >= 1500 && !Qm.playable() ? 1e3 : 250
        },
        now: qm = () => performance.now()
      });
    var Qm, qm;
    const cm = Dm.d * Pm.e / Pm.b;

    function Xm(mm, Hm, Um, Pm) {
      const am = xm.h.openCharacter(mm, "player");
      let sm = !1,
        pm = !1,
        Mm = null,
        Qm = {
          alpha: dm.c.player.yaw,
          beta: dm.c.player.pitch
        };
      let qm = null,
        Xm = null,
        tm = !1;
      const jm = mm => Hm => {
          const Um = () => {
            (0, Am.e)((() => {
              const dm = am.lastShown();
              sm || !tm || "whole" === dm || mm && "capped" === dm ? Hm() : Um()
            }))
          };
          Um()
        },
        Zm = async () => {
          const mm = am.dev.canvas(),
            Hm = await (dm = () => mm.isConnected && function(mm) {
              const Hm = km((0, Lm.c)(mm), hm);
              return null !== Hm && (0, Fm.d)(Hm.pixels)
            }(mm), xm = jm(!0), Am = () => !sm && am.isReady(), Dm = Km, new Promise((mm => {
              let Hm = Number.NEGATIVE_INFINITY;
              const Um = () => {
                xm((() => {
                  try {
                    if (!Am()) return void mm(!1);
                    const xm = Dm.now(),
                      Bm = "function" === typeof Dm.minGapMs ? Dm.minGapMs() : Dm.minGapMs;
                    if (xm - Hm >= Bm && (Hm = xm, dm())) return void mm(!0);
                    Um()
                  } catch (xm) {
                    console.warn("[loading-character] couldn't read a figure's frame", xm), mm(!1)
                  }
                }))
              };
              Um()
            })));
          var dm, xm, Am, Dm;
          return !Hm || sm || pm || (pm = !0, Um(!0)), Hm
        };
      return am.ready.then((() => !sm && function(mm, Hm, Um) {
        for (const Dm of Rm.q) {
          var dm;
          mm.setCosmetic(Dm, null !== (dm = Hm.cosmetics[Dm]) && void 0 !== dm ? dm : (0, lm.b)(Dm))
        }
        const xm = Promise.all(Rm.q.map((Hm => mm.untilDrawn(Hm)))).then((() => {
            var Hm;
            return null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm)
          })).then((() => !0)),
          Am = new Promise((mm => {
            setTimeout((() => {
              Um((() => {
                mm(!1)
              }))
            }), Nm)
          }));
        return Promise.race([xm, Am])
      }(am, Hm, Am.e))).then((async mm => {
        if (!sm && am.isReady() && (tm = mm, await Zm() && mm)) return (0, Lm.g)(am.dev.canvas(), (() => !sm && am.isReady()), Pm, Im, jm(!1))
      })).catch((mm => {
        console.warn("[loading-character] a figure couldn't draw", mm)
      })), {
        resize: (mm, Hm) => {
          const dm = (0, Dm.i)(mm, Hm, window.devicePixelRatio, void 0, cm),
            xm = null !== Mm && (Mm[0] !== dm[0] || Mm[1] !== dm[1]);
          Mm = dm, am.resize(mm, Hm, cm), xm && pm && (pm = !1, Um(!1), Zm())
        },
        turn: (mm, Hm) => {
          !sm && am.isReady() && ((mm, Hm) => {
            Qm = (0, Bm.k)(Qm, mm, Hm), am.setOrbit({
              yaw: Qm.alpha,
              pitch: Qm.beta
            })
          })(mm, Hm)
        },
        readHitMask: () => {
          var mm;
          null === (mm = Xm) || void 0 === mm || mm();
          const Hm = mm => {
            Xm = (0, Am.e)((() => {
              Xm = null;
              const Um = am.dev.canvas(),
                dm = !sm && am.isReady() && Um.isConnected ? function(mm) {
                  const Hm = km({
                    canvas: mm,
                    x: 0,
                    width: mm.width
                  }, bm);
                  if (null === Hm || !(0, Fm.d)(Hm.pixels)) return null;
                  const Um = new Uint8Array(Hm.cols * Hm.rows);
                  for (let dm = 0; dm < Um.length; dm++) Um[dm] = 0 !== Hm.pixels[4 * dm + 3] ? 1 : 0;
                  return {
                    cols: Hm.cols,
                    rows: Hm.rows,
                    drawn: Um
                  }
                }(Um) : null;
              null !== dm ? qm = dm : mm > 1 && !sm && Hm(mm - 1)
            }))
          };
          Hm(Im)
        },
        hitMask: () => qm,
        close: () => {
          var mm;
          sm = !0, null === (mm = Xm) || void 0 === mm || mm(), am.close()
        }
      }
    }
  },
  42364: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      e: () => xm,
      i: () => Dm
    });
    const dm = 4e5,
      xm = 16e5,
      Am = 2;

    function Dm(mm, Hm, Um) {
      let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
      const Lm = Math.max(0, xm, mm) * Math.max(0, Dm, Hm) * Pm * Pm;
      return Lm > Bm && (Pm *= Math.sqrt(Bm / Lm)), [Math.max(1, Math.floor(Math.max(0, mm) * Pm)), Math.max(1, Math.floor(Math.max(0, Hm) * Pm))]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);