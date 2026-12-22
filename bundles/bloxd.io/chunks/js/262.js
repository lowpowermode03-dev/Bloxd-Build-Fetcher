export const id = 262;
export const ids = [262];
export const modules = {
  66189: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      closeLobbyPromoPopup: () => UI,
      openLobbyPromoPopup: () => mI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1968),
      KI = eI(4036),
      SI = eI(3197),
      fI = eI(1887),
      GI = eI(4802),
      uI = eI(1438),
      yI = eI(1736),
      TI = eI(1771),
      HI = eI(4089),
      vI = eI(1853),
      cI = eI(1367),
      JI = eI(4880),
      BI = eI(3143),
      hI = eI(13293),
      pI = eI(3137),
      zI = eI(4871),
      dI = eI(1336);
    let CI = null;

    function wI(II) {
      var LI, eI;
      let {
        pack: AI,
        close: yI
      } = II;
      const {
        t: CI
      } = (0, uI.C)(), {
        userContext: wI
      } = (0, cI.d)(), mI = aI.e[AI], UI = null !== (LI = null === (eI = (0, KI.g)((0, KI.b)(AI))) || void 0 === eI ? void 0 : eI.price) && void 0 !== LI ? LI : null, sI = (0, SI.B)(AI, wI.getOwnedCosmeticPacks()), WI = (0, BI.k)(AI);
      return (0, dI.jsxs)("div", {
        className: XI()("LobbyPromo", `LobbyPromo-${mI.tier}`),
        children: [(0, dI.jsx)(vI.i, {
          className: "LobbyPromoExit",
          onClick: yI
        }), (0, dI.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, dI.jsx)("div", {
            className: "LobbyPromoGlow"
          }), WI && (0, dI.jsx)("img", {
            className: "LobbyPromoFigure",
            src: WI,
            alt: mI.displayName,
            draggable: !1
          })]
        }), (0, dI.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, dI.jsx)(zI.e, {
            tier: mI.tier,
            className: "LobbyPromoTier"
          }), (0, dI.jsx)("h2", {
            className: "LobbyPromoName",
            children: mI.displayName
          }), (0, dI.jsx)(JI.g, {
            pack: AI,
            className: "LobbyPromoPerks",
            withAura: !0
          }), sI ? (0, dI.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, dI.jsx)(TI.d, {
              name: "check"
            }), " ", CI("general:owned")]
          }) : null !== UI && (0, dI.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, dI.jsxs)(vI.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, fI.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: AI
                }), (0, hI.b)(yI, {
                  productId: (0, KI.b)(AI),
                  logIn: (II, LI) => {
                    (0, pI.r)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: AI,
                      highlight: AI
                    }), (0, GI.h)(II, LI)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${AI}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, dI.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [CI("general:buy"), " \xb7"]
              }), (0, dI.jsx)(HI.k, {
                amount: UI
              })]
            })
          })]
        })]
      })
    }

    function mI(II) {
      if (null !== CI) return;
      (0, fI.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: II
      });
      const LI = yI.NotificationProvider.showCustomPopup({
        body: LI => (0, dI.jsx)(wI, {
          pack: II,
          close: LI
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      CI = LI, LI.getResult().finally((() => {
        CI === LI && (CI = null)
      }))
    }

    function UI() {
      var II;
      null === (II = CI) || void 0 === II || II.tearDownNotification()
    }
  },
  13293: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI
    });
    var AI = eI(1887),
      XI = eI(1565),
      aI = eI(1736),
      KI = eI(4558),
      SI = eI(4622),
      fI = eI(4800);
    let GI = !1;

    function uI(II, LI) {
      GI ? II() : ((0, XI.x)(LI.pointerKey), II(), async function(II) {
        let {
          productId: LI,
          logIn: eI,
          source: uI,
          doneValue: yI,
          pointerKey: TI,
          failedPointerKey: HI,
          onRefused: vI
        } = II;
        GI = !0;
        try {
          const II = await (0, SI.f)(LI, null, eI, uI);
          if (!II) return;
          const XI = await KI.premiumCurrencyWalletStore.purchase(LI, null, II, uI);
          if (null !== XI) return null === vI || void 0 === vI || vI(XI), void aI.NotificationProvider.showAlertPopup({
            title: XI,
            confirmText: "general:ok",
            unlockPointerKey: HI
          });
          (0, AI.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: yI
          }), (0, fI.b)(LI)
        } finally {
          GI = !1, (0, XI.v)(TI)
        }
      }(LI))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);