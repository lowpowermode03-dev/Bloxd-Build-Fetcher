export const id = 271;
export const ids = [271];
export const modules = {
  66729: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      closeLobbyPromoPopup: () => HC,
      openLobbyPromoPopup: () => aC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(2121),
      gC = zC(4996),
      yC = zC(4177),
      kC = zC(2028),
      GC = zC(5845),
      vC = zC(1598),
      pC = zC(1874),
      nC = zC(1918),
      MC = zC(5043),
      NC = zC(1992),
      iC = zC(1473),
      tC = zC(5878),
      JC = zC(4117),
      fC = zC(14518),
      UC = zC(4113),
      SC = zC(5872),
      PC = zC(1449);
    let WC = null;

    function VC(CC) {
      var FC, zC;
      let {
        pack: IC,
        close: pC
      } = CC;
      const {
        t: WC
      } = (0, vC.D)(), {
        userContext: VC
      } = (0, iC.d)(), aC = cC.b[IC], HC = null !== (FC = null === (zC = (0, gC.m)((0, gC.e)(IC))) || void 0 === zC ? void 0 : zC.price) && void 0 !== FC ? FC : null, RC = (0, yC.C)(IC, VC.getOwnedCosmeticPacks()), OC = (0, JC.l)(IC);
      return (0, PC.jsxs)("div", {
        className: wC()("LobbyPromo", `LobbyPromo-${aC.tier}`),
        children: [(0, PC.jsx)(NC.m, {
          className: "LobbyPromoExit",
          onClick: pC
        }), (0, PC.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, PC.jsx)("div", {
            className: "LobbyPromoGlow"
          }), OC && (0, PC.jsx)("img", {
            className: "LobbyPromoFigure",
            src: OC,
            alt: aC.displayName,
            draggable: !1
          })]
        }), (0, PC.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, PC.jsx)(SC.b, {
            tier: aC.tier,
            className: "LobbyPromoTier"
          }), (0, PC.jsx)("h2", {
            className: "LobbyPromoName",
            children: aC.displayName
          }), (0, PC.jsx)(tC.h, {
            pack: IC,
            className: "LobbyPromoPerks",
            withAura: !0
          }), RC ? (0, PC.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, PC.jsx)(nC.d, {
              name: "check"
            }), " ", WC("general:owned")]
          }) : null !== HC && (0, PC.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, PC.jsxs)(NC.q, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, kC.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: IC
                }), (0, fC.d)(pC, {
                  productId: (0, gC.e)(IC),
                  logIn: (CC, FC) => {
                    (0, UC.o)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: IC,
                      highlight: IC
                    }), (0, GC.e)(CC, FC)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${IC}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, PC.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [WC("general:buy"), " \xb7"]
              }), (0, PC.jsx)(MC.g, {
                amount: HC
              })]
            })
          })]
        })]
      })
    }

    function aC(CC) {
      if (null !== WC) return;
      (0, kC.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: CC
      });
      const FC = pC.NotificationProvider.showCustomPopup({
        body: FC => (0, PC.jsx)(VC, {
          pack: CC,
          close: FC
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      WC = FC, FC.getResult().finally((() => {
        WC === FC && (WC = null)
      }))
    }

    function HC() {
      var CC;
      null === (CC = WC) || void 0 === CC || CC.tearDownNotification()
    }
  },
  14518: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(2028),
      wC = zC(1694),
      cC = zC(1874),
      gC = zC(5539),
      yC = zC(5633),
      kC = zC(5837);
    let GC = !1;
    async function vC(CC) {
      let {
        productId: FC,
        logIn: zC,
        source: vC,
        doneValue: pC,
        pointerKey: nC,
        failedPointerKey: MC,
        onRefused: NC
      } = CC;
      GC = !0;
      try {
        const CC = await (0, yC.g)(FC, null, zC, vC);
        if (!CC) return;
        const wC = await gC.premiumCurrencyWalletStore.purchase(FC, null, CC, vC);
        if (null !== wC) return null === NC || void 0 === NC || NC(wC), void cC.NotificationProvider.showAlertPopup({
          title: wC,
          confirmText: "general:ok",
          unlockPointerKey: MC
        });
        (0, IC.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: pC
        }), (0, kC.b)(FC)
      } finally {
        GC = !1, (0, wC.t)(nC)
      }
    }

    function pC(CC, FC) {
      GC ? CC() : ((0, wC.v)(FC.pointerKey), CC(), vC(FC))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);