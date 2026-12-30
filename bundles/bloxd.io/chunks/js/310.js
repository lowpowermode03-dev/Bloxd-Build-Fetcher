export const id = 310;
export const ids = [310];
export const modules = {
  42146: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      rasterNametag: () => vw
    });
    var sw = xw(42149),
      Kw = xw(42158),
      ow = xw(42249);
    async function vw(ww) {
      var dw;
      await ow.j.load();
      const xw = {
          name: ww.name,
          info: null,
          colour: null !== (dw = ww.nameColour) && void 0 !== dw ? dw : "default",
          ranks: ww.ranks,
          effects: [],
          health: null,
          OW: null,
          hideNameSeed: null,
          player: !ww.isYou && void 0 === ww.relation
        },
        vw = document.createElement("canvas");
      vw.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ow, Ww] = (0, Kw.b)((0, Kw.f)(sw.e.Nametag, xw), vw, !0);
      return 0 === Ow || 0 === Ww ? null : {
        src: vw.toDataURL("image/png"),
        width: Ow,
        height: Ww
      }
    }
  },
  42119: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      holdPreviewsLow: () => ow.f,
      openLiveFigure: () => Jw,
      pageRenderBackend: () => Iw.P,
      rasterNametag: () => Vw.rasterNametag,
      yoursOnly: () => Nw
    });
    var sw = xw(3805),
      Kw = xw(39971),
      ow = xw(42121),
      vw = xw(42123),
      Ow = xw(6257),
      Ww = xw(7057);
    var Sw = xw(42130),
      Cw = xw(42136);
    const Hw = 16,
      bw = 40;
    let mw = null;

    function Dw(ww, dw) {
      let {
        canvas: xw,
        x: sw,
        width: Kw
      } = ww;
      if (0 === Kw || 0 === xw.height) return null;
      if (mw ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === mw) return null;
      const ow = mw.canvas;
      ow.height = Math.min(xw.height, dw), ow.width = Math.max(1, Math.round(Kw * ow.height / xw.height));
      const vw = mw;
      return vw.imageSmoothingQuality = "high", vw.drawImage(xw, sw, 0, Kw, xw.height, 0, 0, ow.width, ow.height), {
        cols: ow.width,
        rows: ow.height,
        pixels: vw.getImageData(0, 0, ow.width, ow.height).data
      }
    }
    var Yw = xw(821),
      tw = xw(5363);
    const Mw = 30,
      nw = 1e4;
    var Vw = xw(42146),
      Iw = xw(42291);
    const Nw = !1,
      Pw = (yw = {
        joinedAt: ow.B,
        playable: ow.E
      }, {
        minGapMs: () => {
          const ww = yw.joinedAt();
          return null !== ww && Ew() - ww >= 1500 && !yw.playable() ? 1e3 : 250
        },
        now: Ew = () => performance.now()
      });
    var yw, Ew;
    const fw = vw.e * Ww.e / Ww.b;

    function Jw(ww, dw, xw, Ww) {
      const mw = Kw.l.openCharacter(ww, "player");
      let Vw = !1,
        Iw = !1,
        Nw = null,
        yw = {
          alpha: sw.c.player.yaw,
          beta: sw.c.player.pitch
        };
      let Ew = null,
        Jw = null,
        pw = !1;
      const Tw = ww => dw => {
          const xw = () => {
            (0, ow.d)((() => {
              const sw = mw.lastShown();
              Vw || !pw || "whole" === sw || ww && "capped" === sw ? dw() : xw()
            }))
          };
          xw()
        },
        Uw = async () => {
          const ww = mw.dev.canvas(),
            dw = await (sw = () => ww.isConnected && function(ww) {
              const dw = Dw((0, Sw.c)(ww), Hw);
              return null !== dw && (0, Cw.b)(dw.pixels)
            }(ww), Kw = Tw(!0), ow = () => !Vw && mw.isReady(), vw = Pw, new Promise((ww => {
              let dw = Number.NEGATIVE_INFINITY;
              const xw = () => {
                Kw((() => {
                  try {
                    if (!ow()) return void ww(!1);
                    const Kw = vw.now(),
                      Ow = "function" === typeof vw.minGapMs ? vw.minGapMs() : vw.minGapMs;
                    if (Kw - dw >= Ow && (dw = Kw, sw())) return void ww(!0);
                    xw()
                  } catch (Kw) {
                    console.warn("[loading-character] couldn't read a figure's frame", Kw), ww(!1)
                  }
                }))
              };
              xw()
            })));
          var sw, Kw, ow, vw;
          return !dw || Vw || Iw || (Iw = !0, xw(!0)), dw
        };
      return mw.ready.then((() => !Vw && function(ww, dw, xw) {
        for (const vw of Yw.y) {
          var sw;
          ww.setCosmetic(vw, null !== (sw = dw.cosmetics[vw]) && void 0 !== sw ? sw : (0, tw.d)(vw))
        }
        const Kw = Promise.all(Yw.y.map((dw => ww.untilDrawn(dw)))).then((() => {
            var dw;
            return null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww)
          })).then((() => !0)),
          ow = new Promise((ww => {
            setTimeout((() => {
              xw((() => {
                ww(!1)
              }))
            }), nw)
          }));
        return Promise.race([Kw, ow])
      }(mw, dw, ow.d))).then((async ww => {
        if (!Vw && mw.isReady() && (pw = ww, await Uw() && ww)) return (0, Sw.e)(mw.dev.canvas(), (() => !Vw && mw.isReady()), Ww, Mw, Tw(!1))
      })).catch((ww => {
        console.warn("[loading-character] a figure couldn't draw", ww)
      })), {
        resize: (ww, dw) => {
          const sw = (0, vw.j)(ww, dw, window.devicePixelRatio, void 0, fw),
            Kw = null !== Nw && (Nw[0] !== sw[0] || Nw[1] !== sw[1]);
          Nw = sw, mw.resize(ww, dw, fw), Kw && Iw && (Iw = !1, xw(!1), Uw())
        },
        turn: (ww, dw) => {
          !Vw && mw.isReady() && ((ww, dw) => {
            yw = (0, Ow.h)(yw, ww, dw), mw.setOrbit({
              yaw: yw.alpha,
              pitch: yw.beta
            })
          })(ww, dw)
        },
        readHitMask: () => {
          var ww;
          null === (ww = Jw) || void 0 === ww || ww();
          const dw = ww => {
            Jw = (0, ow.d)((() => {
              Jw = null;
              const xw = mw.dev.canvas(),
                sw = !Vw && mw.isReady() && xw.isConnected ? function(ww) {
                  const dw = Dw({
                    canvas: ww,
                    x: 0,
                    width: ww.width
                  }, bw);
                  if (null === dw || !(0, Cw.b)(dw.pixels)) return null;
                  const xw = new Uint8Array(dw.cols * dw.rows);
                  for (let sw = 0; sw < xw.length; sw++) xw[sw] = 0 !== dw.pixels[4 * sw + 3] ? 1 : 0;
                  return {
                    cols: dw.cols,
                    rows: dw.rows,
                    drawn: xw
                  }
                }(xw) : null;
              null !== sw ? Ew = sw : ww > 1 && !Vw && dw(ww - 1)
            }))
          };
          dw(Mw)
        },
        hitMask: () => Ew,
        close: () => {
          var ww;
          Vw = !0, null === (ww = Jw) || void 0 === ww || ww(), mw.close()
        }
      }
    }
  },
  42123: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Kw,
      j: () => vw
    });
    const sw = 4e5,
      Kw = 16e5,
      ow = 2;

    function vw(ww, dw, xw) {
      let [Kw, vw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, dw], Ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw, Ww = Math.min(Number.isFinite(xw) && xw > 0 ? xw : 1, ow);
      const Sw = Math.max(0, Kw, ww) * Math.max(0, vw, dw) * Ww * Ww;
      return Sw > Ow && (Ww *= Math.sqrt(Ow / Sw)), [Math.max(1, Math.floor(Math.max(0, ww) * Ww)), Math.max(1, Math.floor(Math.max(0, dw) * Ww))]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);