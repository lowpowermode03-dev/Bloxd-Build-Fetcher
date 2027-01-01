export const id = 374;
export const ids = [374];
export const modules = {
  55710: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      handleLobbyPromoMessage: () => SC
    });
    var IC = zC(1684),
      wC = zC(43246),
      cC = zC(1031),
      gC = zC(2846),
      yC = zC(2744),
      kC = zC(1546),
      GC = zC(1821),
      vC = zC(5682),
      pC = zC(895);
    let nC = null;

    function MC() {
      NC();
      let CC = !1,
        FC = null;
      const {
        websocketUrl: zC,
        lobbyName: IC
      } = yC.gameBridge.latest("connectedGame"), wC = yC.gameBridge.subscribe("connectedGame", (CC => {
        CC.websocketUrl === zC && CC.lobbyName === IC || cC()
      }));

      function cC() {
        var zC;
        CC = !0, null === (zC = FC) || void 0 === zC || zC(), wC()
      }
      return nC = cC, () => {
        if (CC) return;
        (0, pC.g)("lobby_promo_v1"), (0, vC.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
        const zC = performance.now();
        FC = (0, GC.m)((CC => {
          let {
            fps: FC,
            startMs: IC
          } = CC;
          IC >= zC && (cC(), (0, vC.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", FC.toFixed(1)))
        }))
      }
    }

    function NC() {
      var CC;
      null === (CC = nC) || void 0 === CC || CC(), nC = null
    }
    const iC = 6e5,
      tC = new Set(["powervr_rogue", "mali_midgard", "mali_bifrost", "mali_valhall", "mali_5th_gen", "other_arm"]);

    function JC(CC) {
      if (null === (0, wC.j)(CC)) return;
      const FC = MC();
      (0, kC.y)(IC.W, {
        maxAgeMs: iC
      }).catch((() => null)).then((CC => {
        if (null === CC) return;
        const zC = (0, cC.w)(),
          IC = null !== zC && tC.has(zC),
          wC = CC && (0, gC.purchasesAllowed)() && !IC;
        yC.gameBridge.send("setLobbyPromoShown", wC && "display" === pC.d.lobby_promo_v1), wC && FC()
      }))
    }
    let fC = !1;

    function UC(CC) {
      const FC = (0, wC.j)(CC);
      null !== FC && (fC = !0, zC.e(271).then((() => zC(66729))).then((CC => {
        let {
          openLobbyPromoPopup: zC
        } = CC;
        zC(FC.pack)
      })).catch((CC => {
        console.error("Lobby promo popup failed to load", CC)
      })))
    }

    function SC(CC, FC) {
      CC === wC.c ? JC(FC) : CC === wC.e ? UC(FC) : CC === wC.b && (NC(), fC && zC.e(271).then((() => zC(66729))).then((CC => {
        let {
          closeLobbyPromoPopup: FC
        } = CC;
        FC()
      })).catch((CC => {
        console.error("Lobby promo popup failed to load", CC)
      })))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);