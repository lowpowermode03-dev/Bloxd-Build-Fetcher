export const id = 270;
export const ids = [270];
export const modules = {
  67006: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      closeLobbyPromoPopup: () => ND,
      openLobbyPromoPopup: () => PD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(2132),
      TD = aD(4849),
      vD = aD(4111),
      nD = aD(2040),
      sD = aD(5756),
      ID = aD(1522),
      uD = aD(1870),
      yD = aD(1911),
      SD = aD(4904),
      CD = aD(2012),
      FD = aD(1454),
      jD = aD(5793),
      VD = aD(4072),
      eD = aD(14303),
      bD = aD(4070),
      WD = aD(5785),
      wD = aD(1435);
    let MD = null;

    function AD(DD) {
      var ED, aD;
      let {
        pack: cD,
        close: uD
      } = DD;
      const {
        t: MD
      } = (0, ID.H)(), {
        userContext: AD
      } = (0, FD.d)(), PD = kD.b[cD], ND = null !== (ED = null === (aD = (0, TD.i)((0, TD.c)(cD))) || void 0 === aD ? void 0 : aD.price) && void 0 !== ED ? ED : null, GD = (0, vD.w)(cD, AD.getOwnedCosmeticPacks()), tD = (0, VD.k)(cD);
      return (0, wD.jsxs)("div", {
        className: mD()("LobbyPromo", `LobbyPromo-${PD.tier}`),
        children: [(0, wD.jsx)(CD.l, {
          className: "LobbyPromoExit",
          onClick: uD
        }), (0, wD.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, wD.jsx)("div", {
            className: "LobbyPromoGlow"
          }), tD && (0, wD.jsx)("img", {
            className: "LobbyPromoFigure",
            src: tD,
            alt: PD.displayName,
            draggable: !1
          })]
        }), (0, wD.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, wD.jsx)(WD.e, {
            tier: PD.tier,
            className: "LobbyPromoTier"
          }), (0, wD.jsx)("h2", {
            className: "LobbyPromoName",
            children: PD.displayName
          }), (0, wD.jsx)(jD.e, {
            pack: cD,
            className: "LobbyPromoPerks",
            withAura: !0
          }), GD ? (0, wD.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, wD.jsx)(yD.e, {
              name: "check"
            }), " ", MD("general:owned")]
          }) : null !== ND && (0, wD.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, wD.jsxs)(CD.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, nD.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: cD
                }), (0, eD.e)(uD, {
                  productId: (0, TD.c)(cD),
                  logIn: (DD, ED) => {
                    (0, bD.s)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: cD,
                      highlight: cD
                    }), (0, sD.h)(DD, ED)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${cD}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, wD.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [MD("general:buy"), " \xb7"]
              }), (0, wD.jsx)(SD.f, {
                amount: ND
              })]
            })
          })]
        })]
      })
    }

    function PD(DD) {
      if (null !== MD) return;
      (0, nD.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: DD
      });
      const ED = uD.NotificationProvider.showCustomPopup({
        body: ED => (0, wD.jsx)(AD, {
          pack: DD,
          close: ED
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      MD = ED, ED.getResult().finally((() => {
        MD === ED && (MD = null)
      }))
    }

    function ND() {
      var DD;
      null === (DD = MD) || void 0 === DD || DD.tearDownNotification()
    }
  },
  14303: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID
    });
    var cD = aD(2040),
      mD = aD(1645),
      kD = aD(1870),
      TD = aD(5435),
      vD = aD(5518),
      nD = aD(5748);
    let sD = !1;

    function ID(DD, ED) {
      sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
        let {
          productId: ED,
          logIn: aD,
          source: ID,
          doneValue: uD,
          pointerKey: yD,
          failedPointerKey: SD,
          onRefused: CD
        } = DD;
        sD = !0;
        try {
          const DD = await (0, vD.g)(ED, null, aD, ID);
          if (!DD) return;
          const mD = await TD.premiumCurrencyWalletStore.purchase(ED, null, DD, ID);
          if (null !== mD) return null === CD || void 0 === CD || CD(mD), void kD.NotificationProvider.showAlertPopup({
            title: mD,
            confirmText: "general:ok",
            unlockPointerKey: SD
          });
          (0, cD.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: uD
          }), (0, nD.e)(ED)
        } finally {
          sD = !1, (0, mD.s)(yD)
        }
      }(ED))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);