export const id = 372;
export const ids = [372];
export const modules = {
  55881: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      handleLobbyPromoMessage: () => eD
    });
    var cD = aD(1632),
      mD = aD(43265),
      kD = aD(925),
      TD = aD(2852),
      vD = aD(2772),
      nD = aD(1762),
      sD = aD(1819),
      ID = aD(5583),
      uD = aD(785);
    let yD = null;

    function SD() {
      var DD;
      null === (DD = yD) || void 0 === DD || DD(), yD = null
    }
    const CD = 6e5,
      FD = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function jD(DD) {
      if (null === (0, mD.n)(DD)) return;
      const ED = function() {
        SD();
        let DD = !1,
          ED = null;
        const {
          websocketUrl: aD,
          lobbyName: cD
        } = vD.gameBridge.latest("connectedGame"), mD = vD.gameBridge.subscribe("connectedGame", (DD => {
          DD.websocketUrl === aD && DD.lobbyName === cD || kD()
        }));

        function kD() {
          var aD;
          DD = !0, null === (aD = ED) || void 0 === aD || aD(), mD()
        }
        return yD = kD, () => {
          if (DD) return;
          (0, uD.g)("lobby_promo_v1"), (0, ID.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const aD = performance.now();
          ED = (0, sD.r)((DD => {
            let {
              fps: ED,
              startMs: cD
            } = DD;
            cD >= aD && (kD(), (0, ID.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", ED.toFixed(1)))
          }))
        }
      }();
      (0, nD.x)(cD.M, {
        maxAgeMs: CD
      }).catch((() => null)).then((DD => {
        if (null === DD) return;
        const aD = (0, kD.t)(),
          cD = null !== aD && FD.has(aD),
          mD = DD && (0, TD.purchasesAllowed)() && !cD;
        vD.gameBridge.send("setLobbyPromoShown", mD && "display" === uD.b.lobby_promo_v1), mD && ED()
      }))
    }
    let VD = !1;

    function eD(DD, ED) {
      DD === mD.d ? jD(ED) : DD === mD.g ? function(DD) {
        const ED = (0, mD.n)(DD);
        null !== ED && (VD = !0, aD.e(270).then((() => aD(67006))).then((DD => {
          let {
            openLobbyPromoPopup: aD
          } = DD;
          aD(ED.pack)
        })).catch((DD => {
          console.error("Lobby promo popup failed to load", DD)
        })))
      }(ED) : DD === mD.b && (SD(), VD && aD.e(270).then((() => aD(67006))).then((DD => {
        let {
          closeLobbyPromoPopup: ED
        } = DD;
        ED()
      })).catch((DD => {
        console.error("Lobby promo popup failed to load", DD)
      })))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);