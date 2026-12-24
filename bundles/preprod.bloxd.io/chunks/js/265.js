export const id = 265;
export const ids = [265];
export const modules = {
  66103: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      closeLobbyPromoPopup: () => gi,
      openLobbyPromoPopup: () => qi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(2059),
      mi = Ui(4397),
      li = Ui(3302),
      Gi = Ui(1970),
      Ii = Ui(5180),
      vi = Ui(1470),
      Si = Ui(1803),
      Pi = Ui(1845),
      Di = Ui(4469),
      Zi = Ui(1939),
      Xi = Ui(1397),
      Qi = Ui(5247),
      zi = Ui(3240),
      Yi = Ui(13813),
      di = Ui(3235),
      si = Ui(5243),
      Oi = Ui(1366);
    let ti = null;

    function Ti(ii) {
      var ui, Ui;
      let {
        pack: ei,
        close: Si
      } = ii;
      const {
        t: ti
      } = (0, vi.H)(), {
        userContext: Ti
      } = (0, Xi.d)(), qi = Wi.d[ei], gi = null !== (ui = null === (Ui = (0, mi.h)((0, mi.b)(ei))) || void 0 === Ui ? void 0 : Ui.price) && void 0 !== ui ? ui : null, ri = (0, li.u)(ei, Ti.getOwnedCosmeticPacks()), ki = (0, zi.g)(ei);
      return (0, Oi.jsxs)("div", {
        className: Ri()("LobbyPromo", `LobbyPromo-${qi.tier}`),
        children: [(0, Oi.jsx)(Zi.h, {
          className: "LobbyPromoExit",
          onClick: Si
        }), (0, Oi.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Oi.jsx)("div", {
            className: "LobbyPromoGlow"
          }), ki && (0, Oi.jsx)("img", {
            className: "LobbyPromoFigure",
            src: ki,
            alt: qi.displayName,
            draggable: !1
          })]
        }), (0, Oi.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Oi.jsx)(si.b, {
            tier: qi.tier,
            className: "LobbyPromoTier"
          }), (0, Oi.jsx)("h2", {
            className: "LobbyPromoName",
            children: qi.displayName
          }), (0, Oi.jsx)(Qi.c, {
            pack: ei,
            className: "LobbyPromoPerks",
            withAura: !0
          }), ri ? (0, Oi.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Oi.jsx)(Pi.e, {
              name: "check"
            }), " ", ti("general:owned")]
          }) : null !== gi && (0, Oi.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Oi.jsxs)(Zi.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Gi.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: ei
                }), (0, Yi.d)(Si, {
                  productId: (0, mi.b)(ei),
                  logIn: (ii, ui) => {
                    (0, di.s)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: ei,
                      highlight: ei
                    }), (0, Ii.f)(ii, ui)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${ei}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Oi.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [ti("general:buy"), " \xb7"]
              }), (0, Oi.jsx)(Di.h, {
                amount: gi
              })]
            })
          })]
        })]
      })
    }

    function qi(ii) {
      if (null !== ti) return;
      (0, Gi.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: ii
      });
      const ui = Si.NotificationProvider.showCustomPopup({
        body: ui => (0, Oi.jsx)(Ti, {
          pack: ii,
          close: ui
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      ti = ui, ui.getResult().finally((() => {
        ti === ui && (ti = null)
      }))
    }

    function gi() {
      var ii;
      null === (ii = ti) || void 0 === ii || ii.tearDownNotification()
    }
  },
  13813: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi
    });
    var ei = Ui(1970),
      Ri = Ui(1598),
      Wi = Ui(1803),
      mi = Ui(4941),
      li = Ui(4993),
      Gi = Ui(5172);
    let Ii = !1;

    function vi(ii, ui) {
      Ii ? ii() : ((0, Ri.C)(ui.pointerKey), ii(), async function(ii) {
        let {
          productId: ui,
          logIn: Ui,
          source: vi,
          doneValue: Si,
          pointerKey: Pi,
          failedPointerKey: Di,
          onRefused: Zi
        } = ii;
        Ii = !0;
        try {
          const ii = await (0, li.j)(ui, null, Ui, vi);
          if (!ii) return;
          const Ri = await mi.premiumCurrencyWalletStore.purchase(ui, null, ii, vi);
          if (null !== Ri) return null === Zi || void 0 === Zi || Zi(Ri), void Wi.NotificationProvider.showAlertPopup({
            title: Ri,
            confirmText: "general:ok",
            unlockPointerKey: Di
          });
          (0, ei.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: Si
          }), (0, Gi.c)(ui)
        } finally {
          Ii = !1, (0, Ri.y)(Pi)
        }
      }(ui))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);