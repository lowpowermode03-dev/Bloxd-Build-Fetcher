export const id = 305;
export const ids = [305];
export const modules = {
  41484: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      rasterNametag: () => xk
    });
    var Qk = Gk(41488),
      hk = Gk(41495),
      ck = Gk(41578);
    async function xk(kk) {
      var mk;
      await ck.l.load();
      const Gk = {
          name: kk.name,
          info: null,
          colour: null !== (mk = kk.nameColour) && void 0 !== mk ? mk : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          Jj: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        xk = document.createElement("canvas");
      xk.getContext("2d", {
        willReadFrequently: !0
      });
      const [Hk, Jk] = (0, hk.b)((0, hk.d)(Qk.e.Nametag, Gk), xk, !0);
      return 0 === Hk || 0 === Jk ? null : {
        src: xk.toDataURL("image/png"),
        width: Hk,
        height: Jk
      }
    }
  },
  41444: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      holdPreviewsLow: () => ck.h,
      openLiveFigure: () => Ik,
      pageRenderBackend: () => qk.G,
      rasterNametag: () => pk.rasterNametag,
      yoursOnly: () => Ck
    });
    var Qk = Gk(4504),
      hk = Gk(39215),
      ck = Gk(41450),
      xk = Gk(41458),
      Hk = Gk(5708),
      Jk = Gk(6444);
    var dk = Gk(41465),
      Zk = Gk(41471);
    const jk = 16,
      Mk = 40;
    let nk = null;

    function ek(kk, mk) {
      let {
        canvas: Gk,
        x: Qk,
        width: hk
      } = kk;
      if (0 === hk || 0 === Gk.height) return null;
      if (nk ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === nk) return null;
      const ck = nk.canvas;
      ck.height = Math.min(Gk.height, mk), ck.width = Math.max(1, Math.round(hk * ck.height / Gk.height));
      const xk = nk;
      return xk.imageSmoothingQuality = "high", xk.drawImage(Gk, Qk, 0, hk, Gk.height, 0, 0, ck.width, ck.height), {
        cols: ck.width,
        rows: ck.height,
        pixels: xk.getImageData(0, 0, ck.width, ck.height).data
      }
    }
    var Xk = Gk(767),
      Uk = Gk(4606);
    const gk = 30,
      lk = 1e4;
    var pk = Gk(41484),
      qk = Gk(41623);
    const Ck = !1,
      Rk = (Pk = {
        joinedAt: ck.G,
        playable: ck.I
      }, {
        minGapMs: () => {
          const kk = Pk.joinedAt();
          return null !== kk && Lk() - kk >= 1500 && !Pk.playable() ? 1e3 : 250
        },
        now: Lk = () => performance.now()
      });
    var Pk, Lk;
    const ik = xk.c * Jk.f / Jk.b;

    function Ik(kk, mk, Gk, Jk) {
      const nk = hk.g.openCharacter(kk, "player");
      let pk = !1,
        qk = !1,
        Ck = null,
        Pk = {
          alpha: Qk.e.player.yaw,
          beta: Qk.e.player.pitch
        };
      let Lk = null,
        Ik = null;
      const Tk = async () => {
        const kk = nk.dev.canvas(),
          mk = await (Qk = () => kk.isConnected && function(kk) {
            const mk = ek((0, dk.b)(kk), jk);
            return null !== mk && (0, Zk.d)(mk.pixels)
          }(kk), hk = ck.d, xk = () => !pk && nk.isReady(), Hk = Rk, new Promise((kk => {
            let mk = Number.NEGATIVE_INFINITY;
            const Gk = () => {
              hk((() => {
                try {
                  if (!xk()) return void kk(!1);
                  const hk = Hk.now(),
                    ck = "function" === typeof Hk.minGapMs ? Hk.minGapMs() : Hk.minGapMs;
                  if (hk - mk >= ck && (mk = hk, Qk())) return void kk(!0);
                  Gk()
                } catch (hk) {
                  console.warn("[loading-character] couldn't read a figure's frame", hk), kk(!1)
                }
              }))
            };
            Gk()
          })));
        var Qk, hk, xk, Hk;
        return !mk || pk || qk || (qk = !0, Gk(!0)), mk
      };
      return nk.ready.then((() => !pk && function(kk, mk, Gk) {
        for (const xk of Xk.s) {
          var Qk;
          kk.setCosmetic(xk, null !== (Qk = mk.cosmetics[xk]) && void 0 !== Qk ? Qk : (0, Uk.c)(xk))
        }
        const hk = Promise.all(Xk.s.map((mk => kk.untilDrawn(mk)))).then((() => !0)),
          ck = new Promise((kk => {
            setTimeout((() => {
              Gk((() => {
                kk(!1)
              }))
            }), lk)
          }));
        return Promise.race([hk, ck])
      }(nk, mk, ck.d))).then((async kk => {
        if (!pk && nk.isReady() && await Tk() && kk) return (0, dk.e)(nk.dev.canvas(), (() => !pk && nk.isReady()), Jk, gk)
      })).catch((kk => {
        console.warn("[loading-character] a figure couldn't draw", kk)
      })), {
        resize: (kk, mk) => {
          const Qk = (0, xk.g)(kk, mk, window.devicePixelRatio, void 0, ik),
            hk = null !== Ck && (Ck[0] !== Qk[0] || Ck[1] !== Qk[1]);
          Ck = Qk, nk.resize(kk, mk, ik), hk && qk && (qk = !1, Gk(!1), Tk())
        },
        turn: (kk, mk) => {
          !pk && nk.isReady() && ((kk, mk) => {
            Pk = (0, Hk.h)(Pk, kk, mk), nk.setOrbit({
              yaw: Pk.alpha,
              pitch: Pk.beta
            })
          })(kk, mk)
        },
        readHitMask: () => {
          var kk;
          null === (kk = Ik) || void 0 === kk || kk();
          const mk = kk => {
            Ik = (0, ck.d)((() => {
              Ik = null;
              const Gk = nk.dev.canvas(),
                Qk = !pk && nk.isReady() && Gk.isConnected ? function(kk) {
                  const mk = ek({
                    canvas: kk,
                    x: 0,
                    width: kk.width
                  }, Mk);
                  if (null === mk || !(0, Zk.d)(mk.pixels)) return null;
                  const Gk = new Uint8Array(mk.cols * mk.rows);
                  for (let Qk = 0; Qk < Gk.length; Qk++) Gk[Qk] = 0 !== mk.pixels[4 * Qk + 3] ? 1 : 0;
                  return {
                    cols: mk.cols,
                    rows: mk.rows,
                    drawn: Gk
                  }
                }(Gk) : null;
              null !== Qk ? Lk = Qk : kk > 1 && !pk && mk(kk - 1)
            }))
          };
          mk(gk)
        },
        hitMask: () => Lk,
        close: () => {
          var kk;
          pk = !0, null === (kk = Ik) || void 0 === kk || kk(), nk.close()
        }
      }
    }
  },
  41458: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      g: () => ck
    });
    const Qk = 4e5,
      hk = 2;

    function ck(kk, mk, Gk) {
      let [ck, xk] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [kk, mk], Hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qk, Jk = Math.min(Number.isFinite(Gk) && Gk > 0 ? Gk : 1, hk);
      const dk = Math.max(0, ck, kk) * Math.max(0, xk, mk) * Jk * Jk;
      return dk > Hk && (Jk *= Math.sqrt(Hk / dk)), [Math.max(1, Math.floor(Math.max(0, kk) * Jk)), Math.max(1, Math.floor(Math.max(0, mk) * Jk))]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);