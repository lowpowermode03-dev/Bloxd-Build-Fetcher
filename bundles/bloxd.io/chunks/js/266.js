export const id = 266;
export const ids = [266, 267];
export const modules = {
  14157: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      openRankBenefitPopup: () => hw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(435),
      Ow = xw(2194),
      Ww = xw(4898),
      Sw = xw(5461),
      Cw = xw(2073),
      Hw = xw(2911),
      bw = xw(5655),
      mw = xw(1567),
      Dw = xw(1897),
      Yw = xw(1904),
      tw = xw(4943),
      Mw = xw(2053),
      nw = xw(1473),
      Vw = xw(6027),
      Iw = xw(5930),
      Nw = xw(2905),
      Pw = xw(3016),
      yw = xw(4803),
      Ew = xw(5644),
      fw = xw(14163),
      Jw = xw(14165),
      pw = xw(2849),
      Tw = xw(3911);
    let Uw = null;
    var iw = xw(1446);
    let aw = null;
    const Aw = 4;

    function jw(ww) {
      var dw, xw;
      let {
        popup: sw,
        placement: Cw,
        closePopup: Dw
      } = ww;
      const {
        t: Jw
      } = (0, mw.I)(), {
        userContext: pw
      } = (0, nw.b)(), Tw = (0, Nw.h)(), Uw = pw.getPlayerRanks().includes(vw.g.rank), aw = (0, ow.useRef)(Uw), [jw, hw] = (0, ow.useState)(Hw.subscriptionsSold), qw = Tw && (0, Hw.subscriptionsSold)() && jw, uw = null !== (dw = sw.noteKey) && void 0 !== dw ? dw : Tw ? function(ww) {
        return "homes" !== ww.benefit ? null : "rankBenefit:homeLockedTitle" === ww.titleKey ? "rankBenefit:homeLockedHint" : ww.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(sw) : null, rw = Tw && (0, Ow.g)(vw.g.id, Date.now()), lw = (0, Iw.j)(rw && qw), kw = (0, Iw.i)(Tw), Qw = function(ww, dw) {
        return null === dw ? `rankBenefitPopup:${ww}` : `rankBenefitPopup:${ww}:${dw}`
      }(sw.benefit, Cw), Rw = Tw ? qw || !rw ? "cancel" : "content" : "confirm";

      function zw() {
        const ww = Ww.m.id;
        (0, fw.b)(Dw, {
          productId: ww,
          logIn: (ww, dw) => {
            (0, yw.o)(sw.benefit, Qw), (0, bw.c)(ww, dw)
          },
          source: Qw,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: dw => {
            dw === Sw.d.rankTierNotSold && (0, Ew.c)(ww)
          }
        })
      }
      return (0, ow.useEffect)((() => {
        Uw && !aw.current && Dw(), aw.current = Uw
      }), [Uw, Dw]), (0, iw.jsxs)(Yw.j, {
        className: "RankBenefitPopup",
        title: sw.titleKey,
        subtitle: Tw ? sw.textKey : null !== (xw = sw.textKeyNoPurchase) && void 0 !== xw ? xw : sw.textKey,
        textOpts: {
          title: sw.params,
          subtitle: sw.params
        },
        confirm: Tw ? void 0 : {
          text: "general:ok",
          onClick: Dw
        },
        padStartsOn: Rw,
        cancel: Tw ? {
          text: "rankBenefit:notNow",
          onClick: Dw
        } : void 0,
        footer: Tw && (0, iw.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Dw(), (0, yw.o)(sw.benefit, Qw)
          },
          children: Jw("rankBenefit:seeAllBenefits")
        }),
        children: [(0, iw.jsx)(Pw.e, {
          className: "RankBenefitPopupLogo"
        }), sw.details && (0, iw.jsx)("ul", {
          className: Kw()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: sw.details.length > Aw
          }),
          children: sw.details.map((ww => (0, iw.jsx)("li", {
            children: ww
          }, ww)))
        }), uw && (0, iw.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Jw(uw, sw.params)
        }), Tw && (0, iw.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, iw.jsx)(Vw.b, {
            onOfferedChange: hw,
            gold: !0,
            source: Qw,
            inPopup: !0,
            lapsed: sw.lapsed,
            prefetch: !0
          }), lw && (0, iw.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, iw.jsx)(Iw.e, {
              days: Ww.m.product.days,
              price: Ww.m.price,
              onClick: zw
            })
          }), rw && !lw && (0, iw.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, iw.jsxs)(Mw.h, {
              className: Kw()({
                GemSalientB: kw
              }),
              padDefaultFocus: "content" === Rw,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: zw,
              children: [(0, iw.jsx)("span", {
                className: "StoreCtaLabel",
                children: Jw("store:buyDays", {
                  days: Ww.m.product.days
                })
              }), (0, iw.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, iw.jsx)(tw.i, {
                  amount: Ww.m.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function hw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const xw = function(ww, dw, xw) {
        return null !== dw || ww.onlyWhereSold && !xw() ? void 0 !== ww.limitLine && dw !== ww.benefit ? {
          kind: "line",
          line: ww.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ww, aw, Nw.d);
      if ("open" !== xw.kind) return void("line" === xw.kind && function(ww) {
        var dw;
        Tw.c.addMessage({
          content: [ww]
        });
        const xw = null !== (dw = pw.c.get("middleTextLower")) && void 0 !== dw ? dw : "";
        let sw = xw;
        null !== Uw && (clearTimeout(Uw.timer), xw === Uw.line && (sw = Uw.replaced)), pw.c.apply({
          middleTextLower: ww
        });
        const Kw = setTimeout((() => {
          Uw = null, pw.c.get("middleTextLower") === ww && pw.c.apply({
            middleTextLower: sw
          })
        }), Jw.d);
        Uw = {
          line: ww,
          replaced: sw,
          timer: Kw
        }
      }(xw.line));
      aw = ww.benefit, (0, Cw.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ww.benefit
      });
      Dw.NotificationProvider.showCustomPopup({
        body: xw => (0, iw.jsx)(jw, {
          popup: ww,
          placement: dw,
          closePopup: xw
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        aw = null
      }))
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
  },
  14165: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => vw,
      h: () => sw
    });
    const sw = "Plugin|RankBenefits|Popup",
      Kw = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ow = 32,
      vw = 4e3,
      Ow = 200;

    function Ww(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const {
        benefit: dw,
        titleKey: xw,
        textKey: sw,
        params: vw,
        lapsed: Ww,
        textKeyNoPurchase: Sw,
        details: Cw,
        noteKey: Hw,
        onlyWhereSold: bw,
        limitLine: mw
      } = ww;
      if (Dw = dw, !Kw.includes(Dw) || "string" !== typeof xw || "string" !== typeof sw || "boolean" !== typeof Ww) return null;
      var Dw;
      const Yw = {};
      if ("object" === typeof vw && null !== vw)
        for (const [Kw, ow] of Object.entries(vw)) "string" !== typeof ow && "number" !== typeof ow || (Yw[Kw] = ow);
      const tw = Array.isArray(Cw) ? Cw.filter((ww => "string" === typeof ww)).slice(0, ow) : [];
      return {
        benefit: dw,
        titleKey: xw,
        textKey: sw,
        params: Yw,
        lapsed: Ww,
        ..."string" === typeof Sw ? {
          textKeyNoPurchase: Sw
        } : {},
        ...tw.length > 0 ? {
          details: tw
        } : {},
        ..."string" === typeof Hw ? {
          noteKey: Hw
        } : {},
        ...!0 === bw ? {
          onlyWhereSold: bw
        } : {},
        ..."string" === typeof mw && "" !== mw ? {
          limitLine: mw.slice(0, Ow)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);