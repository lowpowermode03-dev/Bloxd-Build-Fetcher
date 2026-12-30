export const id = 268;
export const ids = [268];
export const modules = {
  66380: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      closeLobbyPromoPopup: () => fw,
      openLobbyPromoPopup: () => Ew
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(2179),
      vw = xw(4898),
      Ow = xw(4119),
      Ww = xw(2073),
      Sw = xw(5655),
      Cw = xw(1567),
      Hw = xw(1897),
      bw = xw(1943),
      mw = xw(4943),
      Dw = xw(2053),
      Yw = xw(1473),
      tw = xw(5687),
      Mw = xw(4069),
      nw = xw(14163),
      Vw = xw(4065),
      Iw = xw(5681),
      Nw = xw(1446);
    let Pw = null;

    function yw(ww) {
      var dw, xw;
      let {
        pack: sw,
        close: Hw
      } = ww;
      const {
        t: Pw
      } = (0, Cw.I)(), {
        userContext: yw
      } = (0, Yw.b)(), Ew = ow.b[sw], fw = null !== (dw = null === (xw = (0, vw.i)((0, vw.c)(sw))) || void 0 === xw ? void 0 : xw.price) && void 0 !== dw ? dw : null, Jw = (0, Ow.v)(sw, yw.getOwnedCosmeticPacks()), pw = (0, Mw.h)(sw);
      return (0, Nw.jsxs)("div", {
        className: Kw()("LobbyPromo", `LobbyPromo-${Ew.tier}`),
        children: [(0, Nw.jsx)(Dw.i, {
          className: "LobbyPromoExit",
          onClick: Hw
        }), (0, Nw.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Nw.jsx)("div", {
            className: "LobbyPromoGlow"
          }), pw && (0, Nw.jsx)("img", {
            className: "LobbyPromoFigure",
            src: pw,
            alt: Ew.displayName,
            draggable: !1
          })]
        }), (0, Nw.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Nw.jsx)(Iw.d, {
            tier: Ew.tier,
            className: "LobbyPromoTier"
          }), (0, Nw.jsx)("h2", {
            className: "LobbyPromoName",
            children: Ew.displayName
          }), (0, Nw.jsx)(tw.e, {
            pack: sw,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Jw ? (0, Nw.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Nw.jsx)(bw.b, {
              name: "check"
            }), " ", Pw("general:owned")]
          }) : null !== fw && (0, Nw.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Nw.jsxs)(Dw.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Ww.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: sw
                }), (0, nw.b)(Hw, {
                  productId: (0, vw.c)(sw),
                  logIn: (ww, dw) => {
                    (0, Vw.t)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: sw,
                      highlight: sw
                    }), (0, Sw.c)(ww, dw)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${sw}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Nw.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Pw("general:buy"), " \xb7"]
              }), (0, Nw.jsx)(mw.i, {
                amount: fw
              })]
            })
          })]
        })]
      })
    }

    function Ew(ww) {
      if (null !== Pw) return;
      (0, Ww.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: ww
      });
      const dw = Hw.NotificationProvider.showCustomPopup({
        body: dw => (0, Nw.jsx)(yw, {
          pack: ww,
          close: dw
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Pw = dw, dw.getResult().finally((() => {
        Pw === dw && (Pw = null)
      }))
    }

    function fw() {
      var ww;
      null === (ww = Pw) || void 0 === ww || ww.tearDownNotification()
    }
  },
  14163: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw
    });
    var sw = xw(2073),
      Kw = xw(1688),
      ow = xw(1897),
      vw = xw(5410),
      Ow = xw(5468),
      Ww = xw(5649);
    let Sw = !1;

    function Cw(ww, dw) {
      Sw ? ww() : ((0, Kw.B)(dw.pointerKey), ww(), async function(ww) {
        let {
          productId: dw,
          logIn: xw,
          source: Cw,
          doneValue: Hw,
          pointerKey: bw,
          failedPointerKey: mw,
          onRefused: Dw
        } = ww;
        Sw = !0;
        try {
          const ww = await (0, Ow.j)(dw, null, xw, Cw);
          if (!ww) return;
          const Kw = await vw.premiumCurrencyWalletStore.purchase(dw, null, ww, Cw);
          if (null !== Kw) return null === Dw || void 0 === Dw || Dw(Kw), void ow.NotificationProvider.showAlertPopup({
            title: Kw,
            confirmText: "general:ok",
            unlockPointerKey: mw
          });
          (0, sw.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: Hw
          }), (0, Ww.e)(dw)
        } finally {
          Sw = !1, (0, Kw.z)(bw)
        }
      }(dw))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);