export const id = 270;
export const ids = [270];
export const modules = {
  66542: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      closeLobbyPromoPopup: () => Sm,
      openLobbyPromoPopup: () => om
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(2052),
      nm = Qm(4953),
      gm = Qm(4121),
      Ym = Qm(1969),
      cm = Qm(5811),
      Km = Qm(1469),
      ym = Qm(1805),
      em = Qm(1835),
      Fm = Qm(4998),
      bm = Qm(1934),
      Vm = Qm(1394),
      Dm = Qm(5851),
      um = Qm(4073),
      Pm = Qm(14155),
      tm = Qm(4068),
      Jm = Qm(5842),
      Am = Qm(1375);
    let Zm = null;

    function km(mm) {
      var xm, Qm;
      let {
        pack: am,
        close: ym
      } = mm;
      const {
        t: Zm
      } = (0, Km.A)(), {
        userContext: km
      } = (0, Vm.d)(), om = Om.e[am], Sm = null !== (xm = null === (Qm = (0, nm.g)((0, nm.d)(am))) || void 0 === Qm ? void 0 : Qm.price) && void 0 !== xm ? xm : null, Tm = (0, gm.r)(am, km.getOwnedCosmeticPacks()), rm = (0, um.i)(am);
      return (0, Am.jsxs)("div", {
        className: Xm()("LobbyPromo", `LobbyPromo-${om.tier}`),
        children: [(0, Am.jsx)(bm.h, {
          className: "LobbyPromoExit",
          onClick: ym
        }), (0, Am.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, Am.jsx)("div", {
            className: "LobbyPromoGlow"
          }), rm && (0, Am.jsx)("img", {
            className: "LobbyPromoFigure",
            src: rm,
            alt: om.displayName,
            draggable: !1
          })]
        }), (0, Am.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, Am.jsx)(Jm.c, {
            tier: om.tier,
            className: "LobbyPromoTier"
          }), (0, Am.jsx)("h2", {
            className: "LobbyPromoName",
            children: om.displayName
          }), (0, Am.jsx)(Dm.h, {
            pack: am,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Tm ? (0, Am.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, Am.jsx)(em.d, {
              name: "check"
            }), " ", Zm("general:owned")]
          }) : null !== Sm && (0, Am.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, Am.jsxs)(bm.l, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Ym.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: am
                }), (0, Pm.d)(ym, {
                  productId: (0, nm.d)(am),
                  logIn: (mm, xm) => {
                    (0, tm.t)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: am,
                      highlight: am
                    }), (0, cm.e)(mm, xm)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${am}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, Am.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Zm("general:buy"), " \xb7"]
              }), (0, Am.jsx)(Fm.j, {
                amount: Sm
              })]
            })
          })]
        })]
      })
    }

    function om(mm) {
      if (null !== Zm) return;
      (0, Ym.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: mm
      });
      const xm = ym.NotificationProvider.showCustomPopup({
        body: xm => (0, Am.jsx)(km, {
          pack: mm,
          close: xm
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Zm = xm, xm.getResult().finally((() => {
        Zm === xm && (Zm = null)
      }))
    }

    function Sm() {
      var mm;
      null === (mm = Zm) || void 0 === mm || mm.tearDownNotification()
    }
  },
  14155: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Km
    });
    var am = Qm(1969),
      Xm = Qm(1582),
      Om = Qm(1805),
      nm = Qm(5522),
      gm = Qm(5597),
      Ym = Qm(5803);
    let cm = !1;

    function Km(mm, xm) {
      cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
        let {
          productId: xm,
          logIn: Qm,
          source: Km,
          doneValue: ym,
          pointerKey: em,
          failedPointerKey: Fm,
          onRefused: bm
        } = mm;
        cm = !0;
        try {
          const mm = await (0, gm.l)(xm, null, Qm, Km);
          if (!mm) return;
          const Xm = await nm.premiumCurrencyWalletStore.purchase(xm, null, mm, Km);
          if (null !== Xm) return null === bm || void 0 === bm || bm(Xm), void Om.NotificationProvider.showAlertPopup({
            title: Xm,
            confirmText: "general:ok",
            unlockPointerKey: Fm
          });
          (0, am.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: ym
          }), (0, Ym.c)(xm)
        } finally {
          cm = !1, (0, Xm.B)(em)
        }
      }(xm))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);