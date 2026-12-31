export const id = 271;
export const ids = [271];
export const modules = {
  67444: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      closeLobbyPromoPopup: () => RU,
      openLobbyPromoPopup: () => lU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(2116),
      dU = aU(4990),
      HU = aU(4186),
      sU = aU(2038),
      hU = aU(5869),
      DU = aU(1609),
      vU = aU(1897),
      AU = aU(1932),
      nU = aU(5038),
      MU = aU(2018),
      KU = aU(1482),
      VU = aU(5908),
      bU = aU(4129),
      CU = aU(14433),
      rU = aU(4122),
      TU = aU(5902),
      fU = aU(1455);
    let WU = null;

    function qU(UU) {
      var pU, aU;
      let {
        pack: EU,
        close: vU
      } = UU;
      const {
        t: WU
      } = (0, DU.J)(), {
        userContext: qU
      } = (0, KU.d)(), lU = XU.b[EU], RU = null !== (pU = null === (aU = (0, dU.g)((0, dU.b)(EU))) || void 0 === aU ? void 0 : aU.price) && void 0 !== pU ? pU : null, FU = (0, HU.x)(EU, qU.getOwnedCosmeticPacks()), PU = (0, bU.j)(EU);
      return (0, fU.jsxs)("div", {
        className: cU()("LobbyPromo", `LobbyPromo-${lU.tier}`),
        children: [(0, fU.jsx)(MU.f, {
          className: "LobbyPromoExit",
          onClick: vU
        }), (0, fU.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, fU.jsx)("div", {
            className: "LobbyPromoGlow"
          }), PU && (0, fU.jsx)("img", {
            className: "LobbyPromoFigure",
            src: PU,
            alt: lU.displayName,
            draggable: !1
          })]
        }), (0, fU.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, fU.jsx)(TU.c, {
            tier: lU.tier,
            className: "LobbyPromoTier"
          }), (0, fU.jsx)("h2", {
            className: "LobbyPromoName",
            children: lU.displayName
          }), (0, fU.jsx)(VU.h, {
            pack: EU,
            className: "LobbyPromoPerks",
            withAura: !0
          }), FU ? (0, fU.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, fU.jsx)(AU.d, {
              name: "check"
            }), " ", WU("general:owned")]
          }) : null !== RU && (0, fU.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, fU.jsxs)(MU.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, sU.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: EU
                }), (0, CU.e)(vU, {
                  productId: (0, dU.b)(EU),
                  logIn: (UU, pU) => {
                    (0, rU.v)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: EU,
                      highlight: EU
                    }), (0, hU.g)(UU, pU)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${EU}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, fU.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [WU("general:buy"), " \xb7"]
              }), (0, fU.jsx)(nU.j, {
                amount: RU
              })]
            })
          })]
        })]
      })
    }

    function lU(UU) {
      if (null !== WU) return;
      (0, sU.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: UU
      });
      const pU = vU.NotificationProvider.showCustomPopup({
        body: pU => (0, fU.jsx)(qU, {
          pack: UU,
          close: pU
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      WU = pU, pU.getResult().finally((() => {
        WU === pU && (WU = null)
      }))
    }

    function RU() {
      var UU;
      null === (UU = WU) || void 0 === UU || UU.tearDownNotification()
    }
  },
  14433: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU
    });
    var EU = aU(2038),
      cU = aU(1705),
      XU = aU(1897),
      dU = aU(5559),
      HU = aU(5647),
      sU = aU(5863);
    let hU = !1;
    async function DU(UU) {
      let {
        productId: pU,
        logIn: aU,
        source: DU,
        doneValue: vU,
        pointerKey: AU,
        failedPointerKey: nU,
        onRefused: MU
      } = UU;
      hU = !0;
      try {
        const UU = await (0, HU.f)(pU, null, aU, DU);
        if (!UU) return;
        const cU = await dU.premiumCurrencyWalletStore.purchase(pU, null, UU, DU);
        if (null !== cU) return null === MU || void 0 === MU || MU(cU), void XU.NotificationProvider.showAlertPopup({
          title: cU,
          confirmText: "general:ok",
          unlockPointerKey: nU
        });
        (0, EU.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: vU
        }), (0, sU.b)(pU)
      } finally {
        hU = !1, (0, cU.w)(AU)
      }
    }

    function vU(UU, pU) {
      hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);