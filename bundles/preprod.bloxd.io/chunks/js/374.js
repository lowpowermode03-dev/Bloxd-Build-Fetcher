export const id = 374;
export const ids = [374];
export const modules = {
  56127: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      handleLobbyPromoMessage: () => TU
    });
    var EU = aU(1690),
      cU = aU(43509),
      XU = aU(996),
      dU = aU(2865),
      HU = aU(2760),
      sU = aU(1566),
      hU = aU(1849),
      DU = aU(5715),
      vU = aU(851);
    let AU = null;

    function nU() {
      MU();
      let UU = !1,
        pU = null;
      const {
        websocketUrl: aU,
        lobbyName: EU
      } = HU.gameBridge.latest("connectedGame"), cU = HU.gameBridge.subscribe("connectedGame", (UU => {
        UU.websocketUrl === aU && UU.lobbyName === EU || XU()
      }));

      function XU() {
        var aU;
        UU = !0, null === (aU = pU) || void 0 === aU || aU(), cU()
      }
      return AU = XU, () => {
        if (UU) return;
        (0, vU.k)("lobby_promo_v1"), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
        const aU = performance.now();
        pU = (0, hU.n)((UU => {
          let {
            fps: pU,
            startMs: EU
          } = UU;
          EU >= aU && (XU(), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", pU.toFixed(1)))
        }))
      }
    }

    function MU() {
      var UU;
      null === (UU = AU) || void 0 === UU || UU(), AU = null
    }
    const KU = 6e5,
      VU = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function bU(UU) {
      if (null === (0, cU.m)(UU)) return;
      const pU = nU();
      (0, sU.E)(EU.W, {
        maxAgeMs: KU
      }).catch((() => null)).then((UU => {
        if (null === UU) return;
        const aU = (0, XU.x)(),
          EU = null !== aU && VU.has(aU),
          cU = UU && (0, dU.purchasesAllowed)() && !EU;
        HU.gameBridge.send("setLobbyPromoShown", cU && "display" === vU.b.lobby_promo_v1), cU && pU()
      }))
    }
    let CU = !1;

    function rU(UU) {
      const pU = (0, cU.m)(UU);
      null !== pU && (CU = !0, aU.e(271).then((() => aU(67444))).then((UU => {
        let {
          openLobbyPromoPopup: aU
        } = UU;
        aU(pU.pack)
      })).catch((UU => {
        console.error("Lobby promo popup failed to load", UU)
      })))
    }

    function TU(UU, pU) {
      UU === cU.g ? bU(pU) : UU === cU.h ? rU(pU) : UU === cU.d && (MU(), CU && aU.e(271).then((() => aU(67444))).then((UU => {
        let {
          closeLobbyPromoPopup: pU
        } = UU;
        pU()
      })).catch((UU => {
        console.error("Lobby promo popup failed to load", UU)
      })))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);