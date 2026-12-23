export const id = 263;
export const ids = [263];
export const modules = {
  65983: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      closeLobbyPromoPopup: () => TV,
      openLobbyPromoPopup: () => AV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(2091),
      fV = FV(4198),
      KV = FV(3309),
      yV = FV(1996),
      IV = FV(4964),
      dV = FV(1565),
      XV = FV(1863),
      MV = FV(1897),
      LV = FV(4260),
      jV = FV(1979),
      RV = FV(1472),
      eV = FV(5023),
      gV = FV(3258),
      YV = FV(13522),
      wV = FV(3249),
      oV = FV(5020),
      OV = FV(1444);
    let tV = null;

    function qV(VV) {
      var GV, FV;
      let {
        pack: kV,
        close: XV
      } = VV;
      const {
        t: tV
      } = (0, dV.D)(), {
        userContext: qV
      } = (0, RV.e)(), AV = lV.b[kV], TV = null !== (GV = null === (FV = (0, fV.k)((0, fV.e)(kV))) || void 0 === FV ? void 0 : FV.price) && void 0 !== GV ? GV : null, cV = (0, KV.B)(kV, qV.getOwnedCosmeticPacks()), pV = (0, gV.j)(kV);
      return (0, OV.jsxs)("div", {
        className: iV()("LobbyPromo", `LobbyPromo-${AV.tier}`),
        children: [(0, OV.jsx)(jV.g, {
          className: "LobbyPromoExit",
          onClick: XV
        }), (0, OV.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, OV.jsx)("div", {
            className: "LobbyPromoGlow"
          }), pV && (0, OV.jsx)("img", {
            className: "LobbyPromoFigure",
            src: pV,
            alt: AV.displayName,
            draggable: !1
          })]
        }), (0, OV.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, OV.jsx)(oV.c, {
            tier: AV.tier,
            className: "LobbyPromoTier"
          }), (0, OV.jsx)("h2", {
            className: "LobbyPromoName",
            children: AV.displayName
          }), (0, OV.jsx)(eV.e, {
            pack: kV,
            className: "LobbyPromoPerks",
            withAura: !0
          }), cV ? (0, OV.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, OV.jsx)(MV.e, {
              name: "check"
            }), " ", tV("general:owned")]
          }) : null !== TV && (0, OV.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, OV.jsxs)(jV.h, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, yV.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: kV
                }), (0, YV.c)(XV, {
                  productId: (0, fV.e)(kV),
                  logIn: (VV, GV) => {
                    (0, wV.p)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: kV,
                      highlight: kV
                    }), (0, IV.f)(VV, GV)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${kV}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, OV.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [tV("general:buy"), " \xb7"]
              }), (0, OV.jsx)(LV.j, {
                amount: TV
              })]
            })
          })]
        })]
      })
    }

    function AV(VV) {
      if (null !== tV) return;
      (0, yV.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: VV
      });
      const GV = XV.NotificationProvider.showCustomPopup({
        body: GV => (0, OV.jsx)(qV, {
          pack: VV,
          close: GV
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      tV = GV, GV.getResult().finally((() => {
        tV === GV && (tV = null)
      }))
    }

    function TV() {
      var VV;
      null === (VV = tV) || void 0 === VV || VV.tearDownNotification()
    }
  },
  13522: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV
    });
    var kV = FV(1996),
      iV = FV(1690),
      lV = FV(1863),
      fV = FV(4713),
      KV = FV(4784),
      yV = FV(4962);
    let IV = !1;

    function dV(VV, GV) {
      IV ? VV() : ((0, iV.w)(GV.pointerKey), VV(), async function(VV) {
        let {
          productId: GV,
          logIn: FV,
          source: dV,
          doneValue: XV,
          pointerKey: MV,
          failedPointerKey: LV,
          onRefused: jV
        } = VV;
        IV = !0;
        try {
          const VV = await (0, KV.g)(GV, null, FV, dV);
          if (!VV) return;
          const iV = await fV.premiumCurrencyWalletStore.purchase(GV, null, VV, dV);
          if (null !== iV) return null === jV || void 0 === jV || jV(iV), void lV.NotificationProvider.showAlertPopup({
            title: iV,
            confirmText: "general:ok",
            unlockPointerKey: LV
          });
          (0, kV.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: XV
          }), (0, yV.b)(GV)
        } finally {
          IV = !1, (0, iV.u)(MV)
        }
      }(GV))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);