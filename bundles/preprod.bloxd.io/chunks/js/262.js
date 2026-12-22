export const id = 262;
export const ids = [262];
export const modules = {
  66103: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      closeLobbyPromoPopup: () => ik,
      openLobbyPromoPopup: () => Lk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(2019),
      xk = Gk(4143),
      Hk = Gk(3300),
      Jk = Gk(1935),
      dk = Gk(4915),
      Zk = Gk(1424),
      jk = Gk(1757),
      Mk = Gk(1807),
      nk = Gk(4204),
      ek = Gk(1913),
      Xk = Gk(1355),
      Uk = Gk(4984),
      gk = Gk(3240),
      lk = Gk(13496),
      pk = Gk(3231),
      qk = Gk(4980),
      Ck = Gk(1322);
    let Rk = null;

    function Pk(kk) {
      var mk, Gk;
      let {
        pack: Qk,
        close: jk
      } = kk;
      const {
        t: Rk
      } = (0, Zk.F)(), {
        userContext: Pk
      } = (0, Xk.b)(), Lk = ck.b[Qk], ik = null !== (mk = null === (Gk = (0, xk.f)((0, xk.b)(Qk))) || void 0 === Gk ? void 0 : Gk.price) && void 0 !== mk ? mk : null, Ik = (0, Hk.v)(Qk, Pk.getOwnedCosmeticPacks()), Tk = (0, gk.l)(Qk);
      return (0, Ck.jsxs)("div", {
        className: hk()("LobbyPromo", `LobbyPromo-${Lk.tier}`),
        children: [(0, Ck.jsx)(ek.g, {
          className: "LobbyPromoExit",
          onClick: jk
        }), (0, Ck.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Ck.jsx)("div", {
            className: "LobbyPromoGlow"
          }), Tk && (0, Ck.jsx)("img", {
            className: "LobbyPromoFigure",
            src: Tk,
            alt: Lk.displayName,
            draggable: !1
          })]
        }), (0, Ck.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Ck.jsx)(qk.e, {
            tier: Lk.tier,
            className: "LobbyPromoTier"
          }), (0, Ck.jsx)("h2", {
            className: "LobbyPromoName",
            children: Lk.displayName
          }), (0, Ck.jsx)(Uk.e, {
            pack: Qk,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Ik ? (0, Ck.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Ck.jsx)(Mk.c, {
              name: "check"
            }), " ", Rk("general:owned")]
          }) : null !== ik && (0, Ck.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Ck.jsxs)(ek.k, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Jk.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: Qk
                }), (0, lk.c)(jk, {
                  productId: (0, xk.b)(Qk),
                  logIn: (kk, mk) => {
                    (0, pk.p)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: Qk,
                      highlight: Qk
                    }), (0, dk.f)(kk, mk)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${Qk}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Ck.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Rk("general:buy"), " \xb7"]
              }), (0, Ck.jsx)(nk.f, {
                amount: ik
              })]
            })
          })]
        })]
      })
    }

    function Lk(kk) {
      if (null !== Rk) return;
      (0, Jk.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: kk
      });
      const mk = jk.NotificationProvider.showCustomPopup({
        body: mk => (0, Ck.jsx)(Pk, {
          pack: kk,
          close: mk
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Rk = mk, mk.getResult().finally((() => {
        Rk === mk && (Rk = null)
      }))
    }

    function ik() {
      var kk;
      null === (kk = Rk) || void 0 === kk || kk.tearDownNotification()
    }
  },
  13496: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk
    });
    var Qk = Gk(1935),
      hk = Gk(1542),
      ck = Gk(1757),
      xk = Gk(4650),
      Hk = Gk(4726),
      Jk = Gk(4910);
    let dk = !1;

    function Zk(kk, mk) {
      dk ? kk() : ((0, hk.C)(mk.pointerKey), kk(), async function(kk) {
        let {
          productId: mk,
          logIn: Gk,
          source: Zk,
          doneValue: jk,
          pointerKey: Mk,
          failedPointerKey: nk,
          onRefused: ek
        } = kk;
        dk = !0;
        try {
          const kk = await (0, Hk.f)(mk, null, Gk, Zk);
          if (!kk) return;
          const hk = await xk.premiumCurrencyWalletStore.purchase(mk, null, kk, Zk);
          if (null !== hk) return null === ek || void 0 === ek || ek(hk), void ck.NotificationProvider.showAlertPopup({
            title: hk,
            confirmText: "general:ok",
            unlockPointerKey: nk
          });
          (0, Qk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: jk
          }), (0, Jk.d)(mk)
        } finally {
          dk = !1, (0, hk.y)(Mk)
        }
      }(mk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);