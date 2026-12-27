export const id = 266;
export const ids = [266];
export const modules = {
  66847: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      closeLobbyPromoPopup: () => WZ,
      openLobbyPromoPopup: () => AZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(2010),
      pZ = QZ(4440),
      yZ = QZ(3344),
      rZ = QZ(1937),
      NZ = QZ(5320),
      gZ = QZ(1509),
      IZ = QZ(1782),
      CZ = QZ(1829),
      KZ = QZ(4513),
      vZ = QZ(1909),
      uZ = QZ(1422),
      qZ = QZ(5381),
      zZ = QZ(3289),
      hZ = QZ(13999),
      oZ = QZ(3283),
      nZ = QZ(5378),
      JZ = QZ(1395);
    let cZ = null;

    function bZ(ZZ) {
      var fZ, QZ;
      let {
        pack: aZ,
        close: IZ
      } = ZZ;
      const {
        t: cZ
      } = (0, gZ.J)(), {
        userContext: bZ
      } = (0, uZ.d)(), AZ = GZ.e[aZ], WZ = null !== (fZ = null === (QZ = (0, pZ.h)((0, pZ.c)(aZ))) || void 0 === QZ ? void 0 : QZ.price) && void 0 !== fZ ? fZ : null, SZ = (0, yZ.s)(aZ, bZ.getOwnedCosmeticPacks()), LZ = (0, zZ.n)(aZ);
      return (0, JZ.jsxs)("div", {
        className: sZ()("LobbyPromo", `LobbyPromo-${AZ.tier}`),
        children: [(0, JZ.jsx)(vZ.h, {
          className: "LobbyPromoExit",
          onClick: IZ
        }), (0, JZ.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, JZ.jsx)("div", {
            className: "LobbyPromoGlow"
          }), LZ && (0, JZ.jsx)("img", {
            className: "LobbyPromoFigure",
            src: LZ,
            alt: AZ.displayName,
            draggable: !1
          })]
        }), (0, JZ.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, JZ.jsx)(nZ.c, {
            tier: AZ.tier,
            className: "LobbyPromoTier"
          }), (0, JZ.jsx)("h2", {
            className: "LobbyPromoName",
            children: AZ.displayName
          }), (0, JZ.jsx)(qZ.g, {
            pack: aZ,
            className: "LobbyPromoPerks",
            withAura: !0
          }), SZ ? (0, JZ.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, JZ.jsx)(CZ.d, {
              name: "check"
            }), " ", cZ("general:owned")]
          }) : null !== WZ && (0, JZ.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, JZ.jsxs)(vZ.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, rZ.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: aZ
                }), (0, hZ.e)(IZ, {
                  productId: (0, pZ.c)(aZ),
                  logIn: (ZZ, fZ) => {
                    (0, oZ.t)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: aZ,
                      highlight: aZ
                    }), (0, NZ.i)(ZZ, fZ)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${aZ}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, JZ.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [cZ("general:buy"), " \xb7"]
              }), (0, JZ.jsx)(KZ.f, {
                amount: WZ
              })]
            })
          })]
        })]
      })
    }

    function AZ(ZZ) {
      if (null !== cZ) return;
      (0, rZ.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: ZZ
      });
      const fZ = IZ.NotificationProvider.showCustomPopup({
        body: fZ => (0, JZ.jsx)(bZ, {
          pack: ZZ,
          close: fZ
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      cZ = fZ, fZ.getResult().finally((() => {
        cZ === fZ && (cZ = null)
      }))
    }

    function WZ() {
      var ZZ;
      null === (ZZ = cZ) || void 0 === ZZ || ZZ.tearDownNotification()
    }
  },
  13999: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ
    });
    var aZ = QZ(1937),
      sZ = QZ(1608),
      GZ = QZ(1782),
      pZ = QZ(4988),
      yZ = QZ(5125),
      rZ = QZ(5313);
    let NZ = !1;

    function gZ(ZZ, fZ) {
      NZ ? ZZ() : ((0, sZ.u)(fZ.pointerKey), ZZ(), async function(ZZ) {
        let {
          productId: fZ,
          logIn: QZ,
          source: gZ,
          doneValue: IZ,
          pointerKey: CZ,
          failedPointerKey: KZ,
          onRefused: vZ
        } = ZZ;
        NZ = !0;
        try {
          const ZZ = await (0, yZ.f)(fZ, null, QZ, gZ);
          if (!ZZ) return;
          const sZ = await pZ.premiumCurrencyWalletStore.purchase(fZ, null, ZZ, gZ);
          if (null !== sZ) return null === vZ || void 0 === vZ || vZ(sZ), void GZ.NotificationProvider.showAlertPopup({
            title: sZ,
            confirmText: "general:ok",
            unlockPointerKey: KZ
          });
          (0, aZ.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: IZ
          }), (0, rZ.e)(fZ)
        } finally {
          NZ = !1, (0, sZ.r)(CZ)
        }
      }(fZ))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);