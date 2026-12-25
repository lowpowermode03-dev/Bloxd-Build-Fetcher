export const id = 263;
export const ids = [263, 264];
export const modules = {
  13677: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      openRankBenefitPopup: () => Ct
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(446),
      Lt = Bt(2020),
      Yt = Bt(4292),
      Dt = Bt(4891),
      dt = Bt(1938),
      xt = Bt(2662),
      nt = Bt(5057),
      Ut = Bt(1452),
      Mt = Bt(1781),
      it = Bt(1784),
      Wt = Bt(4354),
      ft = Bt(1902),
      Kt = Bt(1366),
      Zt = Bt(5498),
      Xt = Bt(5419),
      Qt = Bt(2654),
      wt = Bt(2779),
      ht = Bt(3873),
      Ot = Bt(5051),
      jt = Bt(13686),
      Pt = Bt(13688),
      ct = Bt(2600),
      bt = Bt(5798);
    let mt = null;
    var yt = Bt(1338);
    let Ft = null;
    const pt = 4;

    function st(tt) {
      var rt, Bt;
      let {
        popup: kt,
        placement: dt,
        closePopup: Mt
      } = tt;
      const {
        t: Pt
      } = (0, Ut.B)(), {
        userContext: ct
      } = (0, Kt.e)(), bt = (0, Qt.e)(), mt = ct.getPlayerRanks().includes(gt.c.rank), Ft = (0, Nt.useRef)(mt), [st, Ct] = (0, Nt.useState)(xt.subscriptionsSold), Vt = bt && (0, xt.subscriptionsSold)() && st, Tt = null !== (rt = kt.noteKey) && void 0 !== rt ? rt : bt ? function(tt) {
        return "homes" !== tt.benefit ? null : "rankBenefit:homeLockedTitle" === tt.titleKey ? "rankBenefit:homeLockedHint" : tt.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(kt) : null, ut = bt && (0, Lt.g)(gt.c.id, Date.now()), Jt = (0, Xt.j)(ut && Vt), At = (0, Xt.g)(bt), qt = function(tt, rt) {
        return null === rt ? `rankBenefitPopup:${tt}` : `rankBenefitPopup:${tt}:${rt}`
      }(kt.benefit, dt), zt = bt ? Vt || !ut ? "cancel" : "content" : "confirm";

      function lt() {
        const tt = Yt.g.id;
        (0, jt.e)(Mt, {
          productId: tt,
          logIn: (tt, rt) => {
            (0, ht.t)(kt.benefit, qt), (0, nt.e)(tt, rt)
          },
          source: qt,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: rt => {
            rt === Dt.h.rankTierNotSold && (0, Ot.c)(tt)
          }
        })
      }
      return (0, Nt.useEffect)((() => {
        mt && !Ft.current && Mt(), Ft.current = mt
      }), [mt, Mt]), (0, yt.jsxs)(it.k, {
        className: "RankBenefitPopup",
        title: kt.titleKey,
        subtitle: bt ? kt.textKey : null !== (Bt = kt.textKeyNoPurchase) && void 0 !== Bt ? Bt : kt.textKey,
        textOpts: {
          title: kt.params,
          subtitle: kt.params
        },
        confirm: bt ? void 0 : {
          text: "general:ok",
          onClick: Mt
        },
        padStartsOn: zt,
        cancel: bt ? {
          text: "rankBenefit:notNow",
          onClick: Mt
        } : void 0,
        footer: bt && (0, yt.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Mt(), (0, ht.t)(kt.benefit, qt)
          },
          children: Pt("rankBenefit:seeAllBenefits")
        }),
        children: [(0, yt.jsx)(wt.e, {
          className: "RankBenefitPopupLogo"
        }), kt.details && (0, yt.jsx)("ul", {
          className: St()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: kt.details.length > pt
          }),
          children: kt.details.map((tt => (0, yt.jsx)("li", {
            children: tt
          }, tt)))
        }), Tt && (0, yt.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Pt(Tt, kt.params)
        }), bt && (0, yt.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, yt.jsx)(Zt.c, {
            onOfferedChange: Ct,
            gold: !0,
            source: qt,
            inPopup: !0,
            lapsed: kt.lapsed,
            prefetch: !0
          }), Jt && (0, yt.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, yt.jsx)(Xt.c, {
              days: Yt.g.product.days,
              price: Yt.g.price,
              onClick: lt
            })
          }), ut && !Jt && (0, yt.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, yt.jsxs)(ft.j, {
              className: St()({
                GemSalientB: At
              }),
              padDefaultFocus: "content" === zt,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: lt,
              children: [(0, yt.jsx)("span", {
                className: "StoreCtaLabel",
                children: Pt("store:buyDays", {
                  days: Yt.g.product.days
                })
              }), (0, yt.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, yt.jsx)(Wt.h, {
                  amount: Yt.g.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Ct(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bt = function(tt, rt, Bt) {
        return null !== rt || tt.onlyWhereSold && !Bt() ? void 0 !== tt.limitLine && rt !== tt.benefit ? {
          kind: "line",
          line: tt.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(tt, Ft, Qt.d);
      if ("open" !== Bt.kind) return void("line" === Bt.kind && function(tt) {
        var rt;
        bt.e.addMessage({
          content: [tt]
        });
        const Bt = null !== (rt = ct.c.get("middleTextLower")) && void 0 !== rt ? rt : "";
        let kt = Bt;
        null !== mt && (clearTimeout(mt.timer), Bt === mt.line && (kt = mt.replaced)), ct.c.apply({
          middleTextLower: tt
        });
        const St = setTimeout((() => {
          mt = null, ct.c.get("middleTextLower") === tt && ct.c.apply({
            middleTextLower: kt
          })
        }), Pt.h);
        mt = {
          line: tt,
          replaced: kt,
          timer: St
        }
      }(Bt.line));
      Ft = tt.benefit, (0, dt.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: tt.benefit
      });
      Mt.NotificationProvider.showCustomPopup({
        body: Bt => (0, yt.jsx)(st, {
          popup: tt,
          placement: rt,
          closePopup: Bt
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Ft = null
      }))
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
  },
  13688: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      h: () => gt,
      k: () => kt
    });
    const kt = "Plugin|RankBenefits|Popup",
      St = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Nt = 32,
      gt = 4e3,
      Lt = 200;

    function Yt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const {
        benefit: rt,
        titleKey: Bt,
        textKey: kt,
        params: gt,
        lapsed: Yt,
        textKeyNoPurchase: Dt,
        details: dt,
        noteKey: xt,
        onlyWhereSold: nt,
        limitLine: Ut
      } = tt;
      if (Mt = rt, !St.includes(Mt) || "string" !== typeof Bt || "string" !== typeof kt || "boolean" !== typeof Yt) return null;
      var Mt;
      const it = {};
      if ("object" === typeof gt && null !== gt)
        for (const [St, Nt] of Object.entries(gt)) "string" !== typeof Nt && "number" !== typeof Nt || (it[St] = Nt);
      const Wt = Array.isArray(dt) ? dt.filter((tt => "string" === typeof tt)).slice(0, Nt) : [];
      return {
        benefit: rt,
        titleKey: Bt,
        textKey: kt,
        params: it,
        lapsed: Yt,
        ..."string" === typeof Dt ? {
          textKeyNoPurchase: Dt
        } : {},
        ...Wt.length > 0 ? {
          details: Wt
        } : {},
        ..."string" === typeof xt ? {
          noteKey: xt
        } : {},
        ...!0 === nt ? {
          onlyWhereSold: nt
        } : {},
        ..."string" === typeof Ut && "" !== Ut ? {
          limitLine: Ut.slice(0, Lt)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);