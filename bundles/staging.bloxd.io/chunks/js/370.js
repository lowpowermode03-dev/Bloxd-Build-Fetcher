export const id = 370;
export const ids = [370];
export const modules = {
  55654: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      handleLobbyPromoMessage: () => PK
    });
    var pK = iK(1774),
      aK = iK(42947),
      AK = iK(905),
      XK = iK(2836),
      VK = iK(2742),
      rK = iK(1736),
      QK = iK(1794),
      WK = iK(4101),
      UK = iK(755);
    let vK = null;

    function sK() {
      var KK;
      null === (KK = vK) || void 0 === KK || KK(), vK = null
    }
    const jK = 6e5,
      tK = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function RK(KK) {
      if (null === (0, aK.k)(KK)) return;
      const wK = function() {
        sK();
        let KK = !1,
          wK = null;
        const {
          websocketUrl: iK,
          lobbyName: pK
        } = VK.gameBridge.latest("connectedGame"), aK = VK.gameBridge.subscribe("connectedGame", (KK => {
          KK.websocketUrl === iK && KK.lobbyName === pK || AK()
        }));

        function AK() {
          var iK;
          KK = !0, null === (iK = wK) || void 0 === iK || iK(), aK()
        }
        return vK = AK, () => {
          if (KK) return;
          (0, UK.h)("lobby_promo_v1"), (0, WK.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const iK = performance.now();
          wK = (0, QK.x)((KK => {
            let {
              fps: wK,
              startMs: pK
            } = KK;
            pK >= iK && (AK(), (0, WK.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", wK.toFixed(1)))
          }))
        }
      }();
      (0, rK.z)(pK.N, {
        maxAgeMs: jK
      }).catch((() => null)).then((KK => {
        if (null === KK) return;
        const iK = (0, AK.t)(),
          pK = null !== iK && tK.has(iK),
          aK = KK && (0, XK.purchasesAllowed)() && !pK;
        VK.gameBridge.send("setLobbyPromoShown", aK && "display" === UK.c.lobby_promo_v1), aK && wK()
      }))
    }
    let cK = !1;

    function PK(KK, wK) {
      KK === aK.c ? RK(wK) : KK === aK.f ? function(KK) {
        const wK = (0, aK.k)(KK);
        null !== wK && (cK = !0, iK.e(268).then((() => iK(66827))).then((KK => {
          let {
            openLobbyPromoPopup: iK
          } = KK;
          iK(wK.pack)
        })).catch((KK => {
          console.error("Lobby promo popup failed to load", KK)
        })))
      }(wK) : KK === aK.b && (sK(), cK && iK.e(268).then((() => iK(66827))).then((KK => {
        let {
          closeLobbyPromoPopup: wK
        } = KK;
        wK()
      })).catch((KK => {
        console.error("Lobby promo popup failed to load", KK)
      })))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);