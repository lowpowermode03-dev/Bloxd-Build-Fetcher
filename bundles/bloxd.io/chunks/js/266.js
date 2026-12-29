export const id = 266;
export const ids = [266, 267];
export const modules = {
  14192: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      openRankBenefitPopup: () => gh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(379),
      vh = Bh(2030),
      Zh = Bh(4767),
      Rh = Bh(5363),
      nh = Bh(1950),
      oh = Bh(2748),
      Wh = Bh(5548),
      Th = Bh(1467),
      Hh = Bh(1804),
      th = Bh(1806),
      fh = Bh(4803),
      Xh = Bh(1924),
      Kh = Bh(1388),
      mh = Bh(5904),
      wh = Bh(5811),
      lh = Bh(2742),
      Ch = Bh(2828),
      ih = Bh(4659),
      Yh = Bh(5537),
      Qh = Bh(14196),
      Lh = Bh(14198),
      ph = Bh(2678),
      dh = Bh(3770);
    let Ih = null;
    var Jh = Bh(1364);
    let Sh = null;
    const ah = 4;

    function Nh(hh) {
      var bh, Bh;
      let {
        popup: xh,
        placement: nh,
        closePopup: Hh
      } = hh;
      const {
        t: Lh
      } = (0, Th.D)(), {
        userContext: ph
      } = (0, Kh.e)(), dh = (0, lh.f)(), Ih = ph.getPlayerRanks().includes(Oh.g.rank), Sh = (0, kh.useRef)(Ih), [Nh, gh] = (0, kh.useState)(oh.subscriptionsSold), Fh = dh && (0, oh.subscriptionsSold)() && Nh, sh = null !== (bh = xh.noteKey) && void 0 !== bh ? bh : dh ? function(hh) {
        return "homes" !== hh.benefit ? null : "rankBenefit:homeLockedTitle" === hh.titleKey ? "rankBenefit:homeLockedHint" : hh.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(xh) : null, qh = dh && (0, vh.g)(Oh.g.id, Date.now()), zh = (0, wh.i)(qh && Fh), ch = (0, wh.h)(dh), Dh = function(hh, bh) {
        return null === bh ? `rankBenefitPopup:${hh}` : `rankBenefitPopup:${hh}:${bh}`
      }(xh.benefit, nh), jh = dh ? Fh || !qh ? "cancel" : "content" : "confirm";

      function eh() {
        const hh = Zh.i.id;
        (0, Qh.b)(Hh, {
          productId: hh,
          logIn: (hh, bh) => {
            (0, ih.r)(xh.benefit, Dh), (0, Wh.d)(hh, bh)
          },
          source: Dh,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: bh => {
            bh === Rh.f.rankTierNotSold && (0, Yh.d)(hh)
          }
        })
      }
      return (0, kh.useEffect)((() => {
        Ih && !Sh.current && Hh(), Sh.current = Ih
      }), [Ih, Hh]), (0, Jh.jsxs)(th.l, {
        className: "RankBenefitPopup",
        title: xh.titleKey,
        subtitle: dh ? xh.textKey : null !== (Bh = xh.textKeyNoPurchase) && void 0 !== Bh ? Bh : xh.textKey,
        textOpts: {
          title: xh.params,
          subtitle: xh.params
        },
        confirm: dh ? void 0 : {
          text: "general:ok",
          onClick: Hh
        },
        padStartsOn: jh,
        cancel: dh ? {
          text: "rankBenefit:notNow",
          onClick: Hh
        } : void 0,
        footer: dh && (0, Jh.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Hh(), (0, ih.r)(xh.benefit, Dh)
          },
          children: Lh("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Jh.jsx)(Ch.e, {
          className: "RankBenefitPopupLogo"
        }), xh.details && (0, Jh.jsx)("ul", {
          className: Vh()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: xh.details.length > ah
          }),
          children: xh.details.map((hh => (0, Jh.jsx)("li", {
            children: hh
          }, hh)))
        }), sh && (0, Jh.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Lh(sh, xh.params)
        }), dh && (0, Jh.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Jh.jsx)(mh.b, {
            onOfferedChange: gh,
            gold: !0,
            source: Dh,
            inPopup: !0,
            lapsed: xh.lapsed,
            prefetch: !0
          }), zh && (0, Jh.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Jh.jsx)(wh.e, {
              days: Zh.i.product.days,
              price: Zh.i.price,
              onClick: eh
            })
          }), qh && !zh && (0, Jh.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Jh.jsxs)(Xh.f, {
              className: Vh()({
                GemSalientB: ch
              }),
              padDefaultFocus: "content" === jh,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: eh,
              children: [(0, Jh.jsx)("span", {
                className: "StoreCtaLabel",
                children: Lh("store:buyDays", {
                  days: Zh.i.product.days
                })
              }), (0, Jh.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Jh.jsx)(fh.j, {
                  amount: Zh.i.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function gh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bh = function(hh, bh, Bh) {
        return null !== bh || hh.onlyWhereSold && !Bh() ? void 0 !== hh.limitLine && bh !== hh.benefit ? {
          kind: "line",
          line: hh.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(hh, Sh, lh.c);
      if ("open" !== Bh.kind) return void("line" === Bh.kind && function(hh) {
        var bh;
        dh.b.addMessage({
          content: [hh]
        });
        const Bh = null !== (bh = ph.c.get("middleTextLower")) && void 0 !== bh ? bh : "";
        let xh = Bh;
        null !== Ih && (clearTimeout(Ih.timer), Bh === Ih.line && (xh = Ih.replaced)), ph.c.apply({
          middleTextLower: hh
        });
        const Vh = setTimeout((() => {
          Ih = null, ph.c.get("middleTextLower") === hh && ph.c.apply({
            middleTextLower: xh
          })
        }), Lh.h);
        Ih = {
          line: hh,
          replaced: xh,
          timer: Vh
        }
      }(Bh.line));
      Sh = hh.benefit, (0, nh.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: hh.benefit
      });
      Hh.NotificationProvider.showCustomPopup({
        body: Bh => (0, Jh.jsx)(Nh, {
          popup: hh,
          placement: bh,
          closePopup: Bh
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Sh = null
      }))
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
  },
  14198: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      h: () => Oh,
      i: () => xh
    });
    const xh = "Plugin|RankBenefits|Popup",
      Vh = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      kh = 32,
      Oh = 4e3,
      vh = 200;

    function Zh(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const {
        benefit: bh,
        titleKey: Bh,
        textKey: xh,
        params: Oh,
        lapsed: Zh,
        textKeyNoPurchase: Rh,
        details: nh,
        noteKey: oh,
        onlyWhereSold: Wh,
        limitLine: Th
      } = hh;
      if (Hh = bh, !Vh.includes(Hh) || "string" !== typeof Bh || "string" !== typeof xh || "boolean" !== typeof Zh) return null;
      var Hh;
      const th = {};
      if ("object" === typeof Oh && null !== Oh)
        for (const [Vh, kh] of Object.entries(Oh)) "string" !== typeof kh && "number" !== typeof kh || (th[Vh] = kh);
      const fh = Array.isArray(nh) ? nh.filter((hh => "string" === typeof hh)).slice(0, kh) : [];
      return {
        benefit: bh,
        titleKey: Bh,
        textKey: xh,
        params: th,
        lapsed: Zh,
        ..."string" === typeof Rh ? {
          textKeyNoPurchase: Rh
        } : {},
        ...fh.length > 0 ? {
          details: fh
        } : {},
        ..."string" === typeof oh ? {
          noteKey: oh
        } : {},
        ...!0 === Wh ? {
          onlyWhereSold: Wh
        } : {},
        ..."string" === typeof Th && "" !== Th ? {
          limitLine: Th.slice(0, vh)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);