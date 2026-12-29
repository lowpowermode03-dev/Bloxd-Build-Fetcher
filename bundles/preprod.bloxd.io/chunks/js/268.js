export const id = 268;
export const ids = [268];
export const modules = {
  66791: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      closeLobbyPromoPopup: () => Qh,
      openLobbyPromoPopup: () => Yh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(2017),
      Oh = Bh(4767),
      vh = Bh(3977),
      Zh = Bh(1950),
      Rh = Bh(5548),
      nh = Bh(1467),
      oh = Bh(1804),
      Wh = Bh(1835),
      Th = Bh(4803),
      Hh = Bh(1924),
      th = Bh(1388),
      fh = Bh(5582),
      Xh = Bh(3928),
      Kh = Bh(14196),
      mh = Bh(3920),
      wh = Bh(5575),
      lh = Bh(1364);
    let Ch = null;

    function ih(hh) {
      var bh, Bh;
      let {
        pack: xh,
        close: oh
      } = hh;
      const {
        t: Ch
      } = (0, nh.D)(), {
        userContext: ih
      } = (0, th.e)(), Yh = kh.c[xh], Qh = null !== (bh = null === (Bh = (0, Oh.h)((0, Oh.b)(xh))) || void 0 === Bh ? void 0 : Bh.price) && void 0 !== bh ? bh : null, Lh = (0, vh.x)(xh, ih.getOwnedCosmeticPacks()), ph = (0, Xh.k)(xh);
      return (0, lh.jsxs)("div", {
        className: Vh()("LobbyPromo", `LobbyPromo-${Yh.tier}`),
        children: [(0, lh.jsx)(Hh.j, {
          className: "LobbyPromoExit",
          onClick: oh
        }), (0, lh.jsxs)("div", {
          className: "LobbyPromoArt",
          children: [(0, lh.jsx)("div", {
            className: "LobbyPromoGlow"
          }), ph && (0, lh.jsx)("img", {
            className: "LobbyPromoFigure",
            src: ph,
            alt: Yh.displayName,
            draggable: !1
          })]
        }), (0, lh.jsxs)("div", {
          className: "LobbyPromoInfo",
          children: [(0, lh.jsx)(wh.b, {
            tier: Yh.tier,
            className: "LobbyPromoTier"
          }), (0, lh.jsx)("h2", {
            className: "LobbyPromoName",
            children: Yh.displayName
          }), (0, lh.jsx)(fh.f, {
            pack: xh,
            className: "LobbyPromoPerks",
            withAura: !0
          }), Lh ? (0, lh.jsxs)("div", {
            className: "LobbyPromoOwned",
            children: [(0, lh.jsx)(Wh.b, {
              name: "check"
            }), " ", Ch("general:owned")]
          }) : null !== Qh && (0, lh.jsx)("div", {
            className: "LobbyPromoBuy",
            children: (0, lh.jsxs)(Hh.l, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: function() {
                (0, Zh.reportAnalyticsClick)({
                  id: "lobby_promo.buy",
                  value: xh
                }), (0, Kh.b)(oh, {
                  productId: (0, Oh.b)(xh),
                  logIn: (hh, bh) => {
                    (0, mh.s)({
                      mode: "self",
                      source: "lobbyPromo",
                      openItem: xh,
                      highlight: xh
                    }), (0, Rh.d)(hh, bh)
                  },
                  source: "lobbyPromo",
                  doneValue: `self:${xh}`,
                  pointerKey: "lobbyPromoBuy",
                  failedPointerKey: "lobbyPromoBuyFailed"
                })
              },
              children: [(0, lh.jsxs)("span", {
                className: "LobbyPromoBuyLabel",
                children: [Ch("general:buy"), " \xb7"]
              }), (0, lh.jsx)(Th.j, {
                amount: Qh
              })]
            })
          })]
        })]
      })
    }

    function Yh(hh) {
      if (null !== Ch) return;
      (0, Zh.reportAnalyticsClick)({
        id: "lobby_promo.shown",
        value: hh
      });
      const bh = oh.NotificationProvider.showCustomPopup({
        body: bh => (0, lh.jsx)(ih, {
          pack: hh,
          close: bh
        }),
        middleScreenPopupClassName: "LobbyPromoPanel",
        disableExitButton: !0,
        unlockPointerKey: "lobbyPromo"
      });
      Ch = bh, bh.getResult().finally((() => {
        Ch === bh && (Ch = null)
      }))
    }

    function Qh() {
      var hh;
      null === (hh = Ch) || void 0 === hh || hh.tearDownNotification()
    }
  },
  14196: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh
    });
    var xh = Bh(1950),
      Vh = Bh(1578),
      kh = Bh(1804),
      Oh = Bh(5300),
      vh = Bh(5366),
      Zh = Bh(5541);
    let Rh = !1;

    function nh(hh, bh) {
      Rh ? hh() : ((0, Vh.C)(bh.pointerKey), hh(), async function(hh) {
        let {
          productId: bh,
          logIn: Bh,
          source: nh,
          doneValue: oh,
          pointerKey: Wh,
          failedPointerKey: Th,
          onRefused: Hh
        } = hh;
        Rh = !0;
        try {
          const hh = await (0, vh.i)(bh, null, Bh, nh);
          if (!hh) return;
          const Vh = await Oh.premiumCurrencyWalletStore.purchase(bh, null, hh, nh);
          if (null !== Vh) return null === Hh || void 0 === Hh || Hh(Vh), void kh.NotificationProvider.showAlertPopup({
            title: Vh,
            confirmText: "general:ok",
            unlockPointerKey: Th
          });
          (0, xh.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: oh
          }), (0, Zh.c)(bh)
        } finally {
          Rh = !1, (0, Vh.y)(Wh)
        }
      }(bh))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);