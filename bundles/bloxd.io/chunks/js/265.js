export const id = 265;
export const ids = [265];
export const modules = {
  65938: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      closeLobbyPromoPopup: () => jt,
      openLobbyPromoPopup: () => Ot
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(2016),
      gt = Bt(4292),
      Lt = Bt(3236),
      Yt = Bt(1938),
      Dt = Bt(5057),
      dt = Bt(1452),
      xt = Bt(1781),
      nt = Bt(1815),
      Ut = Bt(4354),
      Mt = Bt(1902),
      it = Bt(1366),
      Wt = Bt(5130),
      ft = Bt(3188),
      Kt = Bt(13686),
      Zt = Bt(3180),
      Xt = Bt(5128),
      Qt = Bt(1338);
    let wt = null;

    function ht(tt) {
      var rt, Bt;
      let {
        pack: kt,
        close: xt
      } = tt;
      const {
        t: wt
      } = (0, dt.B)(), {
        userContext: ht
      } = (0, it.e)(), Ot = Nt.c[kt], jt = null !== (rt = null === (Bt = (0, gt.f)((0, gt.b)(kt))) || void 0 === Bt ? void 0 : Bt.price) && void 0 !== rt ? rt : null, Pt = (0, Lt.C)(kt, ht.getOwnedCosmeticPacks()), ct = (0, ft.h)(kt);
      return (0, Qt.jsxs)("div", {
        className: St()("LobbyPromo", `LobbyPromo-${Ot.tier}`),
        children: [(0, Qt.jsx)(Mt.k, {
          className: "LobbyPromoExit",
          onClick: xt
        }), (0, Qt.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Qt.jsx)("div", {
            className: "LobbyPromoGlow"
          }), ct && (0, Qt.jsx)("img", {
            className: "LobbyPromoFigure",
            src: ct,
            alt: Ot.displayName,
            draggable: !1
          })]
        }), (0, Qt.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Qt.jsx)(Xt.e, {
            tier: Ot.tier,
            className: "LobbyPromoTier"
          }), (0, Qt.jsx)("h2", {
            className: "LobbyPromoName",
            children: Ot.displayName
          }), (0, Qt.jsx)(Wt.f, {
            pack: kt,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Pt ? (0, Qt.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Qt.jsx)(nt.b, {
              name: "check"
            }), " ", wt("general:owned")]
          }) : null !== jt && (0, Qt.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Qt.jsxs)(Mt.l, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Yt.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: kt
                }), (0, Kt.e)(xt, {
                  productId: (0, gt.b)(kt),
                  logIn: (tt, rt) => {
                    (0, Zt.m)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: kt,
                      highlight: kt
                    }), (0, Dt.e)(tt, rt)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${kt}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Qt.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [wt("general:buy"), " \xb7"]
              }), (0, Qt.jsx)(Ut.h, {
                amount: jt
              })]
            })
          })]
        })]
      })
    }

    function Ot(tt) {
      if (null !== wt) return;
      (0, Yt.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: tt
      });
      const rt = xt.NotificationProvider.showCustomPopup({
        body: rt => (0, Qt.jsx)(ht, {
          pack: tt,
          close: rt
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      wt = rt, rt.getResult().finally((() => {
        wt === rt && (wt = null)
      }))
    }

    function jt() {
      var tt;
      null === (tt = wt) || void 0 === tt || tt.tearDownNotification()
    }
  },
  13686: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt
    });
    var kt = Bt(1938),
      St = Bt(1582),
      Nt = Bt(1781),
      gt = Bt(4825),
      Lt = Bt(4893),
      Yt = Bt(5055);
    let Dt = !1;

    function dt(tt, rt) {
      Dt ? tt() : ((0, St.A)(rt.pointerKey), tt(), async function(tt) {
        let {
          productId: rt,
          logIn: Bt,
          source: dt,
          doneValue: xt,
          pointerKey: nt,
          failedPointerKey: Ut,
          onRefused: Mt
        } = tt;
        Dt = !0;
        try {
          const tt = await (0, Lt.l)(rt, null, Bt, dt);
          if (!tt) return;
          const St = await gt.premiumCurrencyWalletStore.purchase(rt, null, tt, dt);
          if (null !== St) return null === Mt || void 0 === Mt || Mt(St), void Nt.NotificationProvider.showAlertPopup({
            title: St,
            confirmText: "general:ok",
            unlockPointerKey: Ut
          });
          (0, kt.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: xt
          }), (0, Yt.b)(rt)
        } finally {
          Dt = !1, (0, St.z)(nt)
        }
      }(rt))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);