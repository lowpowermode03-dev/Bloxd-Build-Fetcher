export const id = 366;
export const ids = [366];
export const modules = {
  55113: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      handleLobbyPromoMessage: () => Qi
    });
    var ei = Ui(1746),
      Ri = Ui(42478),
      Wi = Ui(2696),
      mi = Ui(2616),
      li = Ui(1708),
      Gi = Ui(1774),
      Ii = Ui(3339),
      vi = Ui(812);
    let Si = null;

    function Pi() {
      var ii;
      null === (ii = Si) || void 0 === ii || ii(), Si = null
    }
    const Di = 6e5;

    function Zi(ii) {
      if (null === (0, Ri.m)(ii)) return;
      const ui = function() {
        Pi();
        let ii = !1,
          ui = null;
        const {
          websocketUrl: Ui,
          lobbyName: ei
        } = mi.gameBridge.latest("connectedGame"), Ri = mi.gameBridge.subscribe("connectedGame", (ii => {
          ii.websocketUrl === Ui && ii.lobbyName === ei || Wi()
        }));

        function Wi() {
          var Ui;
          ii = !0, null === (Ui = ui) || void 0 === Ui || Ui(), Ri()
        }
        return Si = Wi, () => {
          if (ii) return;
          (0, vi.g)("lobby_promo_v1"), (0, Ii.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Ui = performance.now();
          ui = (0, Gi.s)((ii => {
            let {
              fps: ui,
              startMs: ei
            } = ii;
            ei >= Ui && (Wi(), (0, Ii.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", ui.toFixed(1)))
          }))
        }
      }();
      (0, li.s)(ei.I, {
        maxAgeMs: Di
      }).catch((() => null)).then((ii => {
        if (null === ii) return;
        const Ui = ii && (0, Wi.purchasesAllowed)();
        mi.gameBridge.send("setLobbyPromoShown", Ui && "display" === vi.c.lobby_promo_v1), Ui && ui()
      }))
    }
    let Xi = !1;

    function Qi(ii, ui) {
      ii === Ri.f ? Zi(ui) : ii === Ri.g ? function(ii) {
        const ui = (0, Ri.m)(ii);
        null !== ui && (Xi = !0, Ui.e(265).then((() => Ui(66103))).then((ii => {
          let {
            openLobbyPromoPopup: Ui
          } = ii;
          Ui(ui.pack)
        })).catch((ii => {
          console.error("Lobby promo popup failed to load", ii)
        })))
      }(ui) : ii === Ri.c && (Pi(), Xi && Ui.e(265).then((() => Ui(66103))).then((ii => {
        let {
          closeLobbyPromoPopup: ui
        } = ii;
        ui()
      })).catch((ii => {
        console.error("Lobby promo popup failed to load", ii)
      })))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);