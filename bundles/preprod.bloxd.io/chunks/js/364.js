export const id = 364;
export const ids = [364];
export const modules = {
  54799: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      handleLobbyPromoMessage: () => eV
    });
    var kV = FV(1828),
      iV = FV(42499),
      lV = FV(2727),
      fV = FV(2645),
      KV = FV(1795),
      yV = FV(1841),
      IV = FV(3340),
      dV = FV(838);
    let XV = null;

    function MV() {
      var VV;
      null === (VV = XV) || void 0 === VV || VV(), XV = null
    }
    const LV = 6e5;

    function jV(VV) {
      if (null === (0, iV.q)(VV)) return;
      const GV = function() {
        MV();
        let VV = !1,
          GV = null;
        const {
          websocketUrl: FV,
          lobbyName: kV
        } = fV.gameBridge.latest("connectedGame"), iV = fV.gameBridge.subscribe("connectedGame", (VV => {
          VV.websocketUrl === FV && VV.lobbyName === kV || lV()
        }));

        function lV() {
          var FV;
          VV = !0, null === (FV = GV) || void 0 === FV || FV(), iV()
        }
        return XV = lV, () => {
          if (VV) return;
          (0, dV.m)("lobby_promo_v1"), (0, IV.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const FV = performance.now();
          GV = (0, yV.o)((VV => {
            let {
              fps: GV,
              startMs: kV
            } = VV;
            kV >= FV && (lV(), (0, IV.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", GV.toFixed(1)))
          }))
        }
      }();
      (0, KV.y)(kV.K, {
        maxAgeMs: LV
      }).catch((() => null)).then((VV => {
        if (null === VV) return;
        const FV = VV && (0, lV.purchasesAllowed)();
        fV.gameBridge.send("setLobbyPromoShown", FV && "display" === dV.e.lobby_promo_v1), FV && GV()
      }))
    }
    let RV = !1;

    function eV(VV, GV) {
      VV === iV.h ? jV(GV) : VV === iV.l ? function(VV) {
        const GV = (0, iV.q)(VV);
        null !== GV && (RV = !0, FV.e(263).then((() => FV(65983))).then((VV => {
          let {
            openLobbyPromoPopup: FV
          } = VV;
          FV(GV.pack)
        })).catch((VV => {
          console.error("Lobby promo popup failed to load", VV)
        })))
      }(GV) : VV === iV.e && (MV(), RV && FV.e(263).then((() => FV(65983))).then((VV => {
        let {
          closeLobbyPromoPopup: GV
        } = VV;
        GV()
      })).catch((VV => {
        console.error("Lobby promo popup failed to load", VV)
      })))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);