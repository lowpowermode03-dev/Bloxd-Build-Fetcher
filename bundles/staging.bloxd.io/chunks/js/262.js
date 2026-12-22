export const id = 262;
export const ids = [262];
export const modules = {
  66062: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      closeLobbyPromoPopup: () => gF,
      openLobbyPromoPopup: () => qF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(2055),
      ZF = yF(4106),
      pF = yF(3298),
      uF = yF(1965),
      HF = yF(4877),
      NF = yF(1469),
      rF = yF(1789),
      AF = yF(1824),
      CF = yF(4183),
      JF = yF(1936),
      GF = yF(1374),
      eF = yF(4951),
      bF = yF(3239),
      vF = yF(13472),
      QF = yF(3234),
      MF = yF(4942),
      wF = yF(1343);
    let aF = null;

    function RF(FF) {
      var LF, yF;
      let {
        pack: EF,
        close: rF
      } = FF;
      const {
        t: aF
      } = (0, NF.H)(), {
        userContext: RF
      } = (0, GF.e)(), qF = UF.b[EF], gF = null !== (LF = null === (yF = (0, ZF.j)((0, ZF.c)(EF))) || void 0 === yF ? void 0 : yF.price) && void 0 !== LF ? LF : null, fF = (0, pF.A)(EF, RF.getOwnedCosmeticPacks()), tF = (0, bF.j)(EF);
      return (0, wF.jsxs)("div", {
        className: VF()("LobbyPromo", `LobbyPromo-${qF.tier}`),
        children: [(0, wF.jsx)(JF.h, {
          className: "LobbyPromoExit",
          onClick: rF
        }), (0, wF.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, wF.jsx)("div", {
            className: "LobbyPromoGlow"
          }), tF && (0, wF.jsx)("img", {
            className: "LobbyPromoFigure",
            src: tF,
            alt: qF.displayName,
            draggable: !1
          })]
        }), (0, wF.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, wF.jsx)(MF.b, {
            tier: qF.tier,
            className: "LobbyPromoTier"
          }), (0, wF.jsx)("h2", {
            className: "LobbyPromoName",
            children: qF.displayName
          }), (0, wF.jsx)(eF.h, {
            pack: EF,
            className: "LobbyPromoPerks",
            withAura: !0
          }), fF ? (0, wF.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, wF.jsx)(AF.b, {
              name: "check"
            }), " ", aF("general:owned")]
          }) : null !== gF && (0, wF.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, wF.jsxs)(JF.i, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, uF.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: EF
                }), (0, vF.d)(rF, {
                  productId: (0, ZF.c)(EF),
                  logIn: (FF, LF) => {
                    (0, QF.p)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: EF,
                      highlight: EF
                    }), (0, HF.i)(FF, LF)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${EF}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, wF.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [aF("general:buy"), " \xb7"]
              }), (0, wF.jsx)(CF.j, {
                amount: gF
              })]
            })
          })]
        })]
      })
    }

    function qF(FF) {
      if (null !== aF) return;
      (0, uF.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: FF
      });
      const LF = rF.NotificationProvider.showCustomPopup({
        body: LF => (0, wF.jsx)(RF, {
          pack: FF,
          close: LF
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      aF = LF, LF.getResult().finally((() => {
        aF === LF && (aF = null)
      }))
    }

    function gF() {
      var FF;
      null === (FF = aF) || void 0 === FF || FF.tearDownNotification()
    }
  },
  13472: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF
    });
    var EF = yF(1965),
      VF = yF(1591),
      UF = yF(1789),
      ZF = yF(4648),
      pF = yF(4706),
      uF = yF(4870);
    let HF = !1;

    function NF(FF, LF) {
      HF ? FF() : ((0, VF.x)(LF.pointerKey), FF(), async function(FF) {
        let {
          productId: LF,
          logIn: yF,
          source: NF,
          doneValue: rF,
          pointerKey: AF,
          failedPointerKey: CF,
          onRefused: JF
        } = FF;
        HF = !0;
        try {
          const FF = await (0, pF.i)(LF, null, yF, NF);
          if (!FF) return;
          const VF = await ZF.premiumCurrencyWalletStore.purchase(LF, null, FF, NF);
          if (null !== VF) return null === JF || void 0 === JF || JF(VF), void UF.NotificationProvider.showAlertPopup({
            title: VF,
            confirmText: "general:ok",
            unlockPointerKey: CF
          });
          (0, EF.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: rF
          }), (0, uF.d)(LF)
        } finally {
          HF = !1, (0, VF.v)(AF)
        }
      }(LF))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);