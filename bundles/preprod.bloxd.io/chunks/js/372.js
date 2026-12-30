export const id = 372;
export const ids = [372];
export const modules = {
  55457: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      handleLobbyPromoMessage: () => Pm
    });
    var am = Qm(1567),
      Xm = Qm(42914),
      Om = Qm(941),
      nm = Qm(2798),
      gm = Qm(2695),
      Ym = Qm(1700),
      cm = Qm(1753),
      Km = Qm(5653),
      ym = Qm(798);
    let em = null;

    function Fm() {
      var mm;
      null === (mm = em) || void 0 === mm || mm(), em = null
    }
    const bm = 6e5,
      Vm = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function Dm(mm) {
      if (null === (0, Xm.i)(mm)) return;
      const xm = function() {
        Fm();
        let mm = !1,
          xm = null;
        const {
          websocketUrl: Qm,
          lobbyName: am
        } = gm.gameBridge.latest("connectedGame"), Xm = gm.gameBridge.subscribe("connectedGame", (mm => {
          mm.websocketUrl === Qm && mm.lobbyName === am || Om()
        }));

        function Om() {
          var Qm;
          mm = !0, null === (Qm = xm) || void 0 === Qm || Qm(), Xm()
        }
        return em = Om, () => {
          if (mm) return;
          (0, ym.n)("lobby_promo_v1"), (0, Km.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Qm = performance.now();
          xm = (0, cm.t)((mm => {
            let {
              fps: xm,
              startMs: am
            } = mm;
            am >= Qm && (Om(), (0, Km.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", xm.toFixed(1)))
          }))
        }
      }();
      (0, Ym.t)(am.T, {
        maxAgeMs: bm
      }).catch((() => null)).then((mm => {
        if (null === mm) return;
        const Qm = (0, Om.y)(),
          am = null !== Qm && Vm.has(Qm),
          Xm = mm && (0, nm.purchasesAllowed)() && !am;
        gm.gameBridge.send("setLobbyPromoShown", Xm && "display" === ym.e.lobby_promo_v1), Xm && xm()
      }))
    }
    let um = !1;

    function Pm(mm, xm) {
      mm === Xm.d ? Dm(xm) : mm === Xm.g ? function(mm) {
        const xm = (0, Xm.i)(mm);
        null !== xm && (um = !0, Qm.e(270).then((() => Qm(66542))).then((mm => {
          let {
            openLobbyPromoPopup: Qm
          } = mm;
          Qm(xm.pack)
        })).catch((mm => {
          console.error("Lobby promo popup failed to load", mm)
        })))
      }(xm) : mm === Xm.c && (Fm(), um && Qm.e(270).then((() => Qm(66542))).then((mm => {
        let {
          closeLobbyPromoPopup: xm
        } = mm;
        xm()
      })).catch((mm => {
        console.error("Lobby promo popup failed to load", mm)
      })))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);