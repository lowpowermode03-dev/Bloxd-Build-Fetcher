export const id = 370;
export const ids = [370];
export const modules = {
  55733: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      handleLobbyPromoMessage: () => Nm
    });
    var dm = Um(1739),
      xm = Um(43289),
      Am = Um(936),
      Dm = Um(2803),
      Bm = Um(2704),
      Pm = Um(1712),
      Lm = Um(1764),
      Fm = Um(4125),
      hm = Um(825);
    let bm = null;

    function am() {
      var mm;
      null === (mm = bm) || void 0 === mm || mm(), bm = null
    }
    const km = 6e5,
      Rm = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function lm(mm) {
      if (null === (0, xm.k)(mm)) return;
      const Hm = function() {
        am();
        let mm = !1,
          Hm = null;
        const {
          websocketUrl: Um,
          lobbyName: dm
        } = Bm.gameBridge.latest("connectedGame"), xm = Bm.gameBridge.subscribe("connectedGame", (mm => {
          mm.websocketUrl === Um && mm.lobbyName === dm || Am()
        }));

        function Am() {
          var Um;
          mm = !0, null === (Um = Hm) || void 0 === Um || Um(), xm()
        }
        return bm = Am, () => {
          if (mm) return;
          (0, hm.m)("lobby_promo_v1"), (0, Fm.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const Um = performance.now();
          Hm = (0, Lm.p)((mm => {
            let {
              fps: Hm,
              startMs: dm
            } = mm;
            dm >= Um && (Am(), (0, Fm.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", Hm.toFixed(1)))
          }))
        }
      }();
      (0, Pm.C)(dm.H, {
        maxAgeMs: km
      }).catch((() => null)).then((mm => {
        if (null === mm) return;
        const Um = (0, Am.x)(),
          dm = null !== Um && Rm.has(Um),
          xm = mm && (0, Dm.purchasesAllowed)() && !dm;
        Bm.gameBridge.send("setLobbyPromoShown", xm && "display" === hm.d.lobby_promo_v1), xm && Hm()
      }))
    }
    let Im = !1;

    function Nm(mm, Hm) {
      mm === xm.f ? lm(Hm) : mm === xm.h ? function(mm) {
        const Hm = (0, xm.k)(mm);
        null !== Hm && (Im = !0, Um.e(268).then((() => Um(66781))).then((mm => {
          let {
            openLobbyPromoPopup: Um
          } = mm;
          Um(Hm.pack)
        })).catch((mm => {
          console.error("Lobby promo popup failed to load", mm)
        })))
      }(Hm) : mm === xm.d && (am(), Im && Um.e(268).then((() => Um(66781))).then((mm => {
        let {
          closeLobbyPromoPopup: Hm
        } = mm;
        Hm()
      })).catch((mm => {
        console.error("Lobby promo popup failed to load", mm)
      })))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);