export const id = 268;
export const ids = [268];
export const modules = {
  66827: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      closeLobbyPromoPopup: () => HK,
      openLobbyPromoPopup: () => LK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(2076),
      XK = iK(4894),
      VK = iK(4074),
      rK = iK(2004),
      QK = iK(5733),
      WK = iK(1496),
      UK = iK(1854),
      vK = iK(1884),
      sK = iK(4942),
      jK = iK(1974),
      tK = iK(1397),
      RK = iK(5758),
      cK = iK(4031),
      PK = iK(14436),
      uK = iK(4029),
      YK = iK(5755),
      qK = iK(1368);
    let gK = null;

    function IK(KK) {
      var wK, iK;
      let {
        pack: pK,
        close: UK
      } = KK;
      const {
        t: gK
      } = (0, WK.C)(), {
        userContext: IK
      } = (0, tK.c)(), LK = AK.c[pK], HK = null !== (wK = null === (iK = (0, XK.h)((0, XK.c)(pK))) || void 0 === iK ? void 0 : iK.price) && void 0 !== wK ? wK : null, hK = (0, VK.z)(pK, IK.getOwnedCosmeticPacks()), NK = (0, cK.o)(pK);
      return (0, qK.jsxs)("div", {
        className: aK()("LobbyPromo", `LobbyPromo-${LK.tier}`),
        children: [(0, qK.jsx)(jK.j, {
          className: "LobbyPromoExit",
          onClick: UK
        }), (0, qK.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, qK.jsx)("div", {
            className: "LobbyPromoGlow"
          }), NK && (0, qK.jsx)("img", {
            className: "LobbyPromoFigure",
            src: NK,
            alt: LK.displayName,
            draggable: !1
          })]
        }), (0, qK.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, qK.jsx)(YK.e, {
            tier: LK.tier,
            className: "LobbyPromoTier"
          }), (0, qK.jsx)("h2", {
            className: "LobbyPromoName",
            children: LK.displayName
          }), (0, qK.jsx)(RK.f, {
            pack: pK,
            className: "LobbyPromoPerks",
            withAura: !0
          }), hK ? (0, qK.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, qK.jsx)(vK.b, {
              name: "check"
            }), " ", gK("general:owned")]
          }) : null !== HK && (0, qK.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, qK.jsxs)(jK.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, rK.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: pK
                }), (0, PK.b)(UK, {
                  productId: (0, XK.c)(pK),
                  logIn: (KK, wK) => {
                    (0, uK.r)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: pK,
                      highlight: pK
                    }), (0, QK.c)(KK, wK)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${pK}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, qK.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [gK("general:buy"), " \xb7"]
              }), (0, qK.jsx)(sK.k, {
                amount: HK
              })]
            })
          })]
        })]
      })
    }

    function LK(KK) {
      if (null !== gK) return;
      (0, rK.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: KK
      });
      const wK = UK.NotificationProvider.showCustomPopup({
        body: wK => (0, qK.jsx)(IK, {
          pack: KK,
          close: wK
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      gK = wK, wK.getResult().finally((() => {
        gK === wK && (gK = null)
      }))
    }

    function HK() {
      var KK;
      null === (KK = gK) || void 0 === KK || KK.tearDownNotification()
    }
  },
  14436: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK
    });
    var pK = iK(2004),
      aK = iK(1610),
      AK = iK(1854),
      XK = iK(5454),
      VK = iK(5535),
      rK = iK(5730);
    let QK = !1;

    function WK(KK, wK) {
      QK ? KK() : ((0, aK.w)(wK.pointerKey), KK(), async function(KK) {
        let {
          productId: wK,
          logIn: iK,
          source: WK,
          doneValue: UK,
          pointerKey: vK,
          failedPointerKey: sK,
          onRefused: jK
        } = KK;
        QK = !0;
        try {
          const KK = await (0, VK.f)(wK, null, iK, WK);
          if (!KK) return;
          const aK = await XK.premiumCurrencyWalletStore.purchase(wK, null, KK, WK);
          if (null !== aK) return null === jK || void 0 === jK || jK(aK), void AK.NotificationProvider.showAlertPopup({
            title: aK,
            confirmText: "general:ok",
            unlockPointerKey: sK
          });
          (0, pK.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: UK
          }), (0, rK.e)(wK)
        } finally {
          QK = !1, (0, aK.s)(vK)
        }
      }(wK))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);