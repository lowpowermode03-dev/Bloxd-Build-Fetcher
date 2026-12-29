export const id = 310;
export const ids = [310];
export const modules = {
  42061: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      rasterNametag: () => Oh
    });
    var xh = Bh(42065),
      Vh = Bh(42067),
      kh = Bh(42162);
    async function Oh(hh) {
      var bh;
      await kh.k.load();
      const Bh = {
          name: hh.name,
          info: null,
          colour: null !== (bh = hh.nameColour) && void 0 !== bh ? bh : "default",
          ranks: hh.ranks,
          effects: [],
          health: null,
          cv: null,
          hideNameSeed: null,
          player: !hh.isYou && void 0 === hh.relation
        },
        Oh = document.createElement("canvas");
      Oh.getContext("2d", {
        willReadFrequently: !0
      });
      const [vh, Zh] = (0, Vh.c)((0, Vh.f)(xh.c.Nametag, Bh), Oh, !0);
      return 0 === vh || 0 === Zh ? null : {
        src: Oh.toDataURL("image/png"),
        width: vh,
        height: Zh
      }
    }
  },
  42022: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      holdPreviewsLow: () => kh.g,
      openLiveFigure: () => Lh,
      pageRenderBackend: () => wh.K,
      rasterNametag: () => mh.rasterNametag,
      yoursOnly: () => lh
    });
    var xh = Bh(3675),
      Vh = Bh(39863),
      kh = Bh(42027),
      Oh = Bh(42033),
      vh = Bh(6147),
      Zh = Bh(6950);
    var Rh = Bh(42041),
      nh = Bh(42048);
    const oh = 16,
      Wh = 40;
    let Th = null;

    function Hh(hh, bh) {
      let {
        canvas: Bh,
        x: xh,
        width: Vh
      } = hh;
      if (0 === Vh || 0 === Bh.height) return null;
      if (Th ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Th) return null;
      const kh = Th.canvas;
      kh.height = Math.min(Bh.height, bh), kh.width = Math.max(1, Math.round(Vh * kh.height / Bh.height));
      const Oh = Th;
      return Oh.imageSmoothingQuality = "high", Oh.drawImage(Bh, xh, 0, Vh, Bh.height, 0, 0, kh.width, kh.height), {
        cols: kh.width,
        rows: kh.height,
        pixels: Oh.getImageData(0, 0, kh.width, kh.height).data
      }
    }
    var th = Bh(747),
      fh = Bh(5248);
    const Xh = 30,
      Kh = 1e4;
    var mh = Bh(42061),
      wh = Bh(42200);
    const lh = !1,
      Ch = (ih = {
        joinedAt: kh.B,
        playable: kh.F
      }, {
        minGapMs: () => {
          const hh = ih.joinedAt();
          return null !== hh && Yh() - hh >= 1500 && !ih.playable() ? 1e3 : 250
        },
        now: Yh = () => performance.now()
      });
    var ih, Yh;
    const Qh = Oh.d * Zh.e / Zh.c;

    function Lh(hh, bh, Bh, Zh) {
      const Th = Vh.i.openCharacter(hh, "player");
      let mh = !1,
        wh = !1,
        lh = null,
        ih = {
          alpha: xh.e.player.yaw,
          beta: xh.e.player.pitch
        };
      let Yh = null,
        Lh = null,
        ph = !1;
      const dh = hh => bh => {
          const Bh = () => {
            (0, kh.c)((() => {
              const xh = Th.lastShown();
              mh || !ph || "whole" === xh || hh && "capped" === xh ? bh() : Bh()
            }))
          };
          Bh()
        },
        Ih = async () => {
          const hh = Th.dev.canvas(),
            bh = await (xh = () => hh.isConnected && function(hh) {
              const bh = Hh((0, Rh.b)(hh), oh);
              return null !== bh && (0, nh.e)(bh.pixels)
            }(hh), Vh = dh(!0), kh = () => !mh && Th.isReady(), Oh = Ch, new Promise((hh => {
              let bh = Number.NEGATIVE_INFINITY;
              const Bh = () => {
                Vh((() => {
                  try {
                    if (!kh()) return void hh(!1);
                    const Vh = Oh.now(),
                      vh = "function" === typeof Oh.minGapMs ? Oh.minGapMs() : Oh.minGapMs;
                    if (Vh - bh >= vh && (bh = Vh, xh())) return void hh(!0);
                    Bh()
                  } catch (Vh) {
                    console.warn("[loading-character] couldn't read a figure's frame", Vh), hh(!1)
                  }
                }))
              };
              Bh()
            })));
          var xh, Vh, kh, Oh;
          return !bh || mh || wh || (wh = !0, Bh(!0)), bh
        };
      return Th.ready.then((() => !mh && function(hh, bh, Bh) {
        for (const Oh of th.y) {
          var xh;
          hh.setCosmetic(Oh, null !== (xh = bh.cosmetics[Oh]) && void 0 !== xh ? xh : (0, fh.c)(Oh))
        }
        const Vh = Promise.all(th.y.map((bh => hh.untilDrawn(bh)))).then((() => {
            var bh;
            return null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh)
          })).then((() => !0)),
          kh = new Promise((hh => {
            setTimeout((() => {
              Bh((() => {
                hh(!1)
              }))
            }), Kh)
          }));
        return Promise.race([Vh, kh])
      }(Th, bh, kh.c))).then((async hh => {
        if (!mh && Th.isReady() && (ph = hh, await Ih() && hh)) return (0, Rh.f)(Th.dev.canvas(), (() => !mh && Th.isReady()), Zh, Xh, dh(!1))
      })).catch((hh => {
        console.warn("[loading-character] a figure couldn't draw", hh)
      })), {
        resize: (hh, bh) => {
          const xh = (0, Oh.g)(hh, bh, window.devicePixelRatio, void 0, Qh),
            Vh = null !== lh && (lh[0] !== xh[0] || lh[1] !== xh[1]);
          lh = xh, Th.resize(hh, bh, Qh), Vh && wh && (wh = !1, Bh(!1), Ih())
        },
        turn: (hh, bh) => {
          !mh && Th.isReady() && ((hh, bh) => {
            ih = (0, vh.k)(ih, hh, bh), Th.setOrbit({
              yaw: ih.alpha,
              pitch: ih.beta
            })
          })(hh, bh)
        },
        readHitMask: () => {
          var hh;
          null === (hh = Lh) || void 0 === hh || hh();
          const bh = hh => {
            Lh = (0, kh.c)((() => {
              Lh = null;
              const Bh = Th.dev.canvas(),
                xh = !mh && Th.isReady() && Bh.isConnected ? function(hh) {
                  const bh = Hh({
                    canvas: hh,
                    x: 0,
                    width: hh.width
                  }, Wh);
                  if (null === bh || !(0, nh.e)(bh.pixels)) return null;
                  const Bh = new Uint8Array(bh.cols * bh.rows);
                  for (let xh = 0; xh < Bh.length; xh++) Bh[xh] = 0 !== bh.pixels[4 * xh + 3] ? 1 : 0;
                  return {
                    cols: bh.cols,
                    rows: bh.rows,
                    drawn: Bh
                  }
                }(Bh) : null;
              null !== xh ? Yh = xh : hh > 1 && !mh && bh(hh - 1)
            }))
          };
          bh(Xh)
        },
        hitMask: () => Yh,
        close: () => {
          var hh;
          mh = !0, null === (hh = Lh) || void 0 === hh || hh(), Th.close()
        }
      }
    }
  },
  42033: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      e: () => Vh,
      g: () => Oh
    });
    const xh = 4e5,
      Vh = 16e5,
      kh = 2;

    function Oh(hh, bh, Bh) {
      let [Vh, Oh] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [hh, bh], vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh, Zh = Math.min(Number.isFinite(Bh) && Bh > 0 ? Bh : 1, kh);
      const Rh = Math.max(0, Vh, hh) * Math.max(0, Oh, bh) * Zh * Zh;
      return Rh > vh && (Zh *= Math.sqrt(vh / Rh)), [Math.max(1, Math.floor(Math.max(0, hh) * Zh)), Math.max(1, Math.floor(Math.max(0, bh) * Zh))]
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);