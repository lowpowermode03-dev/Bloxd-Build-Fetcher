export const id = 366;
export const ids = [366];
export const modules = {
  55478: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      handleLobbyPromoMessage: () => zZ
    });
    var aZ = QZ(1736),
      sZ = QZ(43037),
      GZ = QZ(965),
      pZ = QZ(2737),
      yZ = QZ(2637),
      rZ = QZ(1698),
      NZ = QZ(1762),
      gZ = QZ(3373),
      IZ = QZ(806);
    let CZ = null;

    function KZ() {
      var ZZ;
      null === (ZZ = CZ) || void 0 === ZZ || ZZ(), CZ = null
    }
    const vZ = 6e5;

    function uZ(ZZ) {
      if (null === (0, sZ.l)(ZZ)) return;
      const fZ = function() {
        KZ();
        let ZZ = !1,
          fZ = null;
        const {
          websocketUrl: QZ,
          lobbyName: aZ
        } = yZ.gameBridge.latest("connectedGame"), sZ = yZ.gameBridge.subscribe("connectedGame", (ZZ => {
          ZZ.websocketUrl === QZ && ZZ.lobbyName === aZ || GZ()
        }));

        function GZ() {
          var QZ;
          ZZ = !0, null === (QZ = fZ) || void 0 === QZ || QZ(), sZ()
        }
        return CZ = GZ, () => {
          if (ZZ) return;
          (0, IZ.k)("lobby_promo_v1"), (0, gZ.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
          const QZ = performance.now();
          fZ = (0, NZ.r)((ZZ => {
            let {
              fps: fZ,
              startMs: aZ
            } = ZZ;
            aZ >= QZ && (GZ(), (0, gZ.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", fZ.toFixed(1)))
          }))
        }
      }();
      (0, rZ.v)(aZ.L, {
        maxAgeMs: vZ
      }).catch((() => null)).then((ZZ => {
        if (null === ZZ) return;
        const QZ = ZZ && (0, pZ.purchasesAllowed)() && "powervr_rogue" !== (0, GZ.x)();
        yZ.gameBridge.send("setLobbyPromoShown", QZ && "display" === IZ.c.lobby_promo_v1), QZ && fZ()
      }))
    }
    let qZ = !1;

    function zZ(ZZ, fZ) {
      ZZ === sZ.f ? uZ(fZ) : ZZ === sZ.g ? function(ZZ) {
        const fZ = (0, sZ.l)(ZZ);
        null !== fZ && (qZ = !0, QZ.e(266).then((() => QZ(66847))).then((ZZ => {
          let {
            openLobbyPromoPopup: QZ
          } = ZZ;
          QZ(fZ.pack)
        })).catch((ZZ => {
          console.error("Lobby promo popup failed to load", ZZ)
        })))
      }(fZ) : ZZ === sZ.e && (KZ(), qZ && QZ.e(266).then((() => QZ(66847))).then((ZZ => {
        let {
          closeLobbyPromoPopup: fZ
        } = ZZ;
        fZ()
      })).catch((ZZ => {
        console.error("Lobby promo popup failed to load", ZZ)
      })))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);