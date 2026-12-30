export const id = 268;
export const ids = [268];
export const modules = {
  66781: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      closeLobbyPromoPopup: () => cm,
      openLobbyPromoPopup: () => qm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(2052),
      Dm = Um(4859),
      Bm = Um(4105),
      Pm = Um(1972),
      Lm = Um(5626),
      Fm = Um(1471),
      hm = Um(1814),
      bm = Um(1844),
      am = Um(4911),
      km = Um(1946),
      Rm = Um(1376),
      lm = Um(5669),
      Im = Um(4058),
      Nm = Um(14263),
      sm = Um(4052),
      pm = Um(5667),
      Mm = Um(1361);
    let Km = null;

    function Qm(mm) {
      var Hm, Um;
      let {
        pack: dm,
        close: hm
      } = mm;
      const {
        t: Km
      } = (0, Fm.I)(), {
        userContext: Qm
      } = (0, Rm.e)(), qm = Am.c[dm], cm = null !== (Hm = null === (Um = (0, Dm.e)((0, Dm.c)(dm))) || void 0 === Um ? void 0 : Um.price) && void 0 !== Hm ? Hm : null, Xm = (0, Bm.w)(dm, Qm.getOwnedCosmeticPacks()), tm = (0, Im.l)(dm);
      return (0, Mm.jsxs)("div", {
        className: xm()("LobbyPromo", `LobbyPromo-${qm.tier}`),
        children: [(0, Mm.jsx)(km.f, {
          className: "LobbyPromoExit",
          onClick: hm
        }), (0, Mm.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Mm.jsx)("div", {
            className: "LobbyPromoGlow"
          }), tm && (0, Mm.jsx)("img", {
            className: "LobbyPromoFigure",
            src: tm,
            alt: qm.displayName,
            draggable: !1
          })]
        }), (0, Mm.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Mm.jsx)(pm.e, {
            tier: qm.tier,
            className: "LobbyPromoTier"
          }), (0, Mm.jsx)("h2", {
            className: "LobbyPromoName",
            children: qm.displayName
          }), (0, Mm.jsx)(lm.e, {
            pack: dm,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Xm ? (0, Mm.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Mm.jsx)(bm.d, {
              name: "check"
            }), " ", Km("general:owned")]
          }) : null !== cm && (0, Mm.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Mm.jsxs)(km.h, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Pm.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: dm
                }), (0, Nm.c)(hm, {
                  productId: (0, Dm.c)(dm),
                  logIn: (mm, Hm) => {
                    (0, sm.r)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: dm,
                      highlight: dm
                    }), (0, Lm.f)(mm, Hm)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${dm}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Mm.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Km("general:buy"), " \xb7"]
              }), (0, Mm.jsx)(am.d, {
                amount: cm
              })]
            })
          })]
        })]
      })
    }

    function qm(mm) {
      if (null !== Km) return;
      (0, Pm.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: mm
      });
      const Hm = hm.NotificationProvider.showCustomPopup({
        body: Hm => (0, Mm.jsx)(Qm, {
          pack: mm,
          close: Hm
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Km = Hm, Hm.getResult().finally((() => {
        Km === Hm && (Km = null)
      }))
    }

    function cm() {
      var mm;
      null === (mm = Km) || void 0 === mm || mm.tearDownNotification()
    }
  },
  14263: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm
    });
    var dm = Um(1972),
      xm = Um(1592),
      Am = Um(1814),
      Dm = Um(5352),
      Bm = Um(5423),
      Pm = Um(5619);
    let Lm = !1;

    function Fm(mm, Hm) {
      Lm ? mm() : ((0, xm.x)(Hm.pointerKey), mm(), async function(mm) {
        let {
          productId: Hm,
          logIn: Um,
          source: Fm,
          doneValue: hm,
          pointerKey: bm,
          failedPointerKey: am,
          onRefused: km
        } = mm;
        Lm = !0;
        try {
          const mm = await (0, Bm.g)(Hm, null, Um, Fm);
          if (!mm) return;
          const xm = await Dm.premiumCurrencyWalletStore.purchase(Hm, null, mm, Fm);
          if (null !== xm) return null === km || void 0 === km || km(xm), void Am.NotificationProvider.showAlertPopup({
            title: xm,
            confirmText: "general:ok",
            unlockPointerKey: am
          });
          (0, dm.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: hm
          }), (0, Pm.b)(Hm)
        } finally {
          Lm = !1, (0, xm.u)(bm)
        }
      }(Hm))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);