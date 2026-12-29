export const id = 370;
export const ids = [370];
export const modules = {
  55607: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      handleLobbyPromoMessage: () => Kh
    });
    var xh = Bh(1736),
      Vh = Bh(42960),
      kh = Bh(933),
      Oh = Bh(2748),
      vh = Bh(2639),
      Zh = Bh(1710),
      Rh = Bh(1757),
      nh = Bh(4009),
      oh = Bh(790);
    let Wh = null;

    function Th() {
      var hh;
      null === (hh = Wh) || void 0 === hh || hh(), Wh = null
    }
    const Hh = 6e5,
      th = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function fh(hh) {
      if (null === (0, Vh.i)(hh)) return;
      const bh = function() {
        Th();
        let hh = !1,
          bh = null;
        const {
          websocketUrl: Bh,
          lobbyName: xh
        } = vh.gameBridge.latest("connectedGame"), Vh = vh.gameBridge.subscribe("connectedGame", (hh => {
          hh.websocketUrl === Bh && hh.lobbyName === xh || kh()
        }));

        function kh() {
          var Bh;
          hh = !0, null === (Bh = bh) || void 0 === Bh || Bh(), Vh()
        }
        return Wh = kh, () => {
          if (hh) return;
          (0, oh.h)("lobby_promo_v1"), (0, nh.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Bh = performance.now();
          bh = (0, Rh.u)((hh => {
            let {
              fps: bh,
              startMs: xh
            } = hh;
            xh >= Bh && (kh(), (0, nh.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", bh.toFixed(1)))
          }))
        }
      }();
      (0, Zh.A)(xh.M, {
        maxAgeMs: Hh
      }).catch((() => null)).then((hh => {
        if (null === hh) return;
        const Bh = (0, kh.x)(),
          xh = null !== Bh && th.has(Bh),
          Vh = hh && (0, Oh.purchasesAllowed)() && !xh;
        vh.gameBridge.send("setLobbyPromoShown", Vh && "display" === oh.d.lobby_promo_v1), Vh && bh()
      }))
    }
    let Xh = !1;

    function Kh(hh, bh) {
      hh === Vh.d ? fh(bh) : hh === Vh.e ? function(hh) {
        const bh = (0, Vh.i)(hh);
        null !== bh && (Xh = !0, Bh.e(268).then((() => Bh(66791))).then((hh => {
          let {
            openLobbyPromoPopup: Bh
          } = hh;
          Bh(bh.pack)
        })).catch((hh => {
          console.error("Lobby promo popup failed to load", hh)
        })))
      }(bh) : hh === Vh.b && (Th(), Xh && Bh.e(268).then((() => Bh(66791))).then((hh => {
        let {
          closeLobbyPromoPopup: bh
        } = hh;
        bh()
      })).catch((hh => {
        console.error("Lobby promo popup failed to load", hh)
      })))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);