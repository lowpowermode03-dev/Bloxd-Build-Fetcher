export const id = 252;
export const ids = [252];
export const modules = {
  65196: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      closeLobbyPromoPopup: () => jE,
      openLobbyPromoPopup: () => hE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(2091),
      lE = XE(4157),
      UE = XE(3283),
      DE = XE(2018),
      qE = XE(4904),
      CE = XE(1530),
      IE = XE(1850),
      cE = XE(1897),
      LE = XE(4216),
      ME = XE(1991),
      eE = XE(1441),
      AE = XE(4964),
      PE = XE(3229),
      oE = XE(13269),
      JE = XE(3223),
      TE = XE(4960),
      yE = XE(1412);
    let bE = null;

    function HE(EE) {
      var mE, XE;
      let {
        pack: uE,
        close: IE
      } = EE;
      const {
        t: bE
      } = (0, CE.F)(), {
        userContext: HE
      } = (0, eE.d)(), hE = pE.d[uE], jE = null !== (mE = null === (XE = (0, lE.i)((0, lE.e)(uE))) || void 0 === XE ? void 0 : XE.price) && void 0 !== mE ? mE : null, zE = (0, UE.v)(uE, HE.getOwnedCosmeticPacks()), QE = (0, PE.l)(uE);
      return (0, yE.jsxs)("div", {
        className: OE()("LobbyPromo", `LobbyPromo-${hE.tier}`),
        children: [(0, yE.jsx)(ME.l, {
          className: "LobbyPromoExit",
          onClick: IE
        }), (0, yE.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, yE.jsx)("div", {
            className: "LobbyPromoGlow"
          }), QE && (0, yE.jsx)("img", {
            className: "LobbyPromoFigure",
            src: QE,
            alt: hE.displayName,
            draggable: !1
          })]
        }), (0, yE.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, yE.jsx)(TE.b, {
            tier: hE.tier,
            className: "LobbyPromoTier"
          }), (0, yE.jsx)("h2", {
            className: "LobbyPromoName",
            children: hE.displayName
          }), (0, yE.jsx)(AE.e, {
            pack: uE,
            className: "LobbyPromoPerks",
            withAura: !0
          }), zE ? (0, yE.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, yE.jsx)(cE.d, {
              name: "check"
            }), " ", bE("general:owned")]
          }) : null !== jE && (0, yE.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, yE.jsxs)(ME.o, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, DE.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: uE
                }), (0, oE.b)(IE, {
                  productId: (0, lE.e)(uE),
                  logIn: (EE, mE) => {
                    (0, JE.i)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: uE,
                      highlight: uE
                    }), (0, qE.c)(EE, mE)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${uE}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, yE.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [bE("general:buy"), " \xb7"]
              }), (0, yE.jsx)(LE.f, {
                amount: jE
              })]
            })
          })]
        })]
      })
    }

    function hE(EE) {
      if (null !== bE) return;
      (0, DE.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: EE
      });
      const mE = IE.NotificationProvider.showCustomPopup({
        body: mE => (0, yE.jsx)(HE, {
          pack: EE,
          close: mE
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      bE = mE, mE.getResult().finally((() => {
        bE === mE && (bE = null)
      }))
    }

    function jE() {
      var EE;
      null === (EE = bE) || void 0 === EE || EE.tearDownNotification()
    }
  },
  13269: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(2018),
      OE = XE(1649),
      pE = XE(1850),
      lE = XE(4636),
      UE = XE(4714),
      DE = XE(4895);
    let qE = !1;

    function CE(EE, mE) {
      qE ? EE() : ((0, OE.t)(mE.pointerKey), EE(), async function(EE) {
        let {
          productId: mE,
          logIn: XE,
          source: CE,
          doneValue: IE,
          pointerKey: cE,
          failedPointerKey: LE,
          onRefused: ME
        } = EE;
        qE = !0;
        try {
          const EE = await (0, UE.h)(mE, null, XE, CE);
          if (!EE) return;
          const OE = await lE.premiumCurrencyWalletStore.purchase(mE, null, EE, CE);
          if (null !== OE) return null === ME || void 0 === ME || ME(OE), void pE.NotificationProvider.showAlertPopup({
            title: OE,
            confirmText: "general:ok",
            unlockPointerKey: LE
          });
          (0, uE.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: IE
          }), (0, DE.c)(mE)
        } finally {
          qE = !1, (0, OE.p)(cE)
        }
      }(mE))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);