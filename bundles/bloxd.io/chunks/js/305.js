export const id = 305;
export const ids = [305];
export const modules = {
  41618: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      rasterNametag: () => mi
    });
    var ei = Ui(41621),
      Ri = Ui(41629),
      Wi = Ui(41715);
    async function mi(ii) {
      var ui;
      await Wi.g.load();
      const Ui = {
          name: ii.name,
          info: null,
          colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
          ranks: ii.ranks,
          effects: [],
          health: null,
          jv: null,
          hideNameSeed: null,
          player: !ii.isYou && void 0 === ii.relation
        },
        mi = document.createElement("canvas");
      mi.getContext("2d", {
        willReadFrequently: !0
      });
      const [li, Gi] = (0, Ri.e)((0, Ri.i)(ei.b.Nametag, Ui), mi, !0);
      return 0 === li || 0 === Gi ? null : {
        src: mi.toDataURL("image/png"),
        width: li,
        height: Gi
      }
    }
  },
  41586: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      holdPreviewsLow: () => Wi.g,
      openLiveFigure: () => ri,
      pageRenderBackend: () => si.E,
      rasterNametag: () => di.rasterNametag,
      yoursOnly: () => Oi
    });
    var ei = Ui(4785),
      Ri = Ui(39387),
      Wi = Ui(41589),
      mi = Ui(41593),
      li = Ui(5975),
      Gi = Ui(6763);
    var Ii = Ui(41600),
      vi = Ui(41607);
    const Si = 16,
      Pi = 40;
    let Di = null;

    function Zi(ii, ui) {
      let {
        canvas: Ui,
        x: ei,
        width: Ri
      } = ii;
      if (0 === Ri || 0 === Ui.height) return null;
      if (Di ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Di) return null;
      const Wi = Di.canvas;
      Wi.height = Math.min(Ui.height, ui), Wi.width = Math.max(1, Math.round(Ri * Wi.height / Ui.height));
      const mi = Di;
      return mi.imageSmoothingQuality = "high", mi.drawImage(Ui, ei, 0, Ri, Ui.height, 0, 0, Wi.width, Wi.height), {
        cols: Wi.width,
        rows: Wi.height,
        pixels: mi.getImageData(0, 0, Wi.width, Wi.height).data
      }
    }
    var Xi = Ui(780),
      Qi = Ui(4893);
    const zi = 30,
      Yi = 1e4;
    var di = Ui(41618),
      si = Ui(41756);
    const Oi = !1,
      ti = (Ti = {
        joinedAt: Wi.A,
        playable: Wi.E
      }, {
        minGapMs: () => {
          const ii = Ti.joinedAt();
          return null !== ii && qi() - ii >= 1500 && !Ti.playable() ? 1e3 : 250
        },
        now: qi = () => performance.now()
      });
    var Ti, qi;
    const gi = mi.e * Gi.f / Gi.d;

    function ri(ii, ui, Ui, Gi) {
      const Di = Ri.i.openCharacter(ii, "player");
      let di = !1,
        si = !1,
        Oi = null,
        Ti = {
          alpha: ei.e.player.yaw,
          beta: ei.e.player.pitch
        };
      let qi = null,
        ri = null;
      const ki = async () => {
        const ii = Di.dev.canvas(),
          ui = await (ei = () => ii.isConnected && function(ii) {
            const ui = Zi((0, Ii.d)(ii), Si);
            return null !== ui && (0, vi.b)(ui.pixels)
          }(ii), Ri = Wi.e, mi = () => !di && Di.isReady(), li = ti, new Promise((ii => {
            let ui = Number.NEGATIVE_INFINITY;
            const Ui = () => {
              Ri((() => {
                try {
                  if (!mi()) return void ii(!1);
                  const Ri = li.now(),
                    Wi = "function" === typeof li.minGapMs ? li.minGapMs() : li.minGapMs;
                  if (Ri - ui >= Wi && (ui = Ri, ei())) return void ii(!0);
                  Ui()
                } catch (Ri) {
                  console.warn("[loading-character] couldn't read a figure's frame", Ri), ii(!1)
                }
              }))
            };
            Ui()
          })));
        var ei, Ri, mi, li;
        return !ui || di || si || (si = !0, Ui(!0)), ui
      };
      return Di.ready.then((() => !di && function(ii, ui, Ui) {
        for (const mi of Xi.x) {
          var ei;
          ii.setCosmetic(mi, null !== (ei = ui.cosmetics[mi]) && void 0 !== ei ? ei : (0, Qi.e)(mi))
        }
        const Ri = Promise.all(Xi.x.map((ui => ii.untilDrawn(ui)))).then((() => !0)),
          Wi = new Promise((ii => {
            setTimeout((() => {
              Ui((() => {
                ii(!1)
              }))
            }), Yi)
          }));
        return Promise.race([Ri, Wi])
      }(Di, ui, Wi.e))).then((async ii => {
        if (!di && Di.isReady() && await ki() && ii) return (0, Ii.g)(Di.dev.canvas(), (() => !di && Di.isReady()), Gi, zi)
      })).catch((ii => {
        console.warn("[loading-character] a figure couldn't draw", ii)
      })), {
        resize: (ii, ui) => {
          const ei = (0, mi.f)(ii, ui, window.devicePixelRatio, void 0, gi),
            Ri = null !== Oi && (Oi[0] !== ei[0] || Oi[1] !== ei[1]);
          Oi = ei, Di.resize(ii, ui, gi), Ri && si && (si = !1, Ui(!1), ki())
        },
        turn: (ii, ui) => {
          !di && Di.isReady() && ((ii, ui) => {
            Ti = (0, li.p)(Ti, ii, ui), Di.setOrbit({
              yaw: Ti.alpha,
              pitch: Ti.beta
            })
          })(ii, ui)
        },
        readHitMask: () => {
          var ii;
          null === (ii = ri) || void 0 === ii || ii();
          const ui = ii => {
            ri = (0, Wi.e)((() => {
              ri = null;
              const Ui = Di.dev.canvas(),
                ei = !di && Di.isReady() && Ui.isConnected ? function(ii) {
                  const ui = Zi({
                    canvas: ii,
                    x: 0,
                    width: ii.width
                  }, Pi);
                  if (null === ui || !(0, vi.b)(ui.pixels)) return null;
                  const Ui = new Uint8Array(ui.cols * ui.rows);
                  for (let ei = 0; ei < Ui.length; ei++) Ui[ei] = 0 !== ui.pixels[4 * ei + 3] ? 1 : 0;
                  return {
                    cols: ui.cols,
                    rows: ui.rows,
                    drawn: Ui
                  }
                }(Ui) : null;
              null !== ei ? qi = ei : ii > 1 && !di && ui(ii - 1)
            }))
          };
          ui(zi)
        },
        hitMask: () => qi,
        close: () => {
          var ii;
          di = !0, null === (ii = ri) || void 0 === ii || ii(), Di.close()
        }
      }
    }
  },
  41593: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      f: () => Wi
    });
    const ei = 4e5,
      Ri = 2;

    function Wi(ii, ui, Ui) {
      let [Wi, mi] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ii, ui], li = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ei, Gi = Math.min(Number.isFinite(Ui) && Ui > 0 ? Ui : 1, Ri);
      const Ii = Math.max(0, Wi, ii) * Math.max(0, mi, ui) * Gi * Gi;
      return Ii > li && (Gi *= Math.sqrt(li / Ii)), [Math.max(1, Math.floor(Math.max(0, ii) * Gi)), Math.max(1, Math.floor(Math.max(0, ui) * Gi))]
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);