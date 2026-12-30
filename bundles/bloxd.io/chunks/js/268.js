export const id = 268;
export const ids = [268, 269];
export const modules = {
  14153: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      openRankBenefitPopup: () => Nm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(414),
      gm = Qm(2062),
      Ym = Qm(4953),
      cm = Qm(5591),
      Km = Qm(1969),
      ym = Qm(2798),
      em = Qm(5811),
      Fm = Qm(1469),
      bm = Qm(1805),
      Vm = Qm(1807),
      Dm = Qm(4998),
      um = Qm(1934),
      Pm = Qm(1394),
      tm = Qm(6151),
      Jm = Qm(6077),
      Am = Qm(2791),
      Zm = Qm(2895),
      km = Qm(4841),
      om = Qm(5799),
      Sm = Qm(14155),
      Tm = Qm(14159),
      rm = Qm(2724),
      dm = Qm(3898);
    let sm = null;
    var Gm = Qm(1375);
    let fm = null;
    const hm = 4;

    function Um(mm) {
      var xm, Qm;
      let {
        popup: am,
        placement: Km,
        closePopup: bm
      } = mm;
      const {
        t: Tm
      } = (0, Fm.A)(), {
        userContext: rm
      } = (0, Pm.d)(), dm = (0, Am.f)(), sm = rm.getPlayerRanks().includes(nm.g.rank), fm = (0, Om.useRef)(sm), [Um, Nm] = (0, Om.useState)(ym.subscriptionsSold), wm = dm && (0, ym.subscriptionsSold)() && Um, Im = null !== (xm = am.noteKey) && void 0 !== xm ? xm : dm ? function(mm) {
        return "homes" !== mm.benefit ? null : "rankBenefit:homeLockedTitle" === mm.titleKey ? "rankBenefit:homeLockedHint" : mm.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(am) : null, Em = dm && (0, gm.d)(nm.g.id, Date.now()), Bm = (0, Jm.j)(Em && wm), pm = (0, Jm.f)(dm), lm = function(mm, xm) {
        return null === xm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${xm}`
      }(am.benefit, Km), Mm = dm ? wm || !Em ? "cancel" : "content" : "confirm";

      function im() {
        const mm = Ym.i.id;
        (0, Sm.d)(bm, {
          productId: mm,
          logIn: (mm, xm) => {
            (0, km.v)(am.benefit, lm), (0, em.e)(mm, xm)
          },
          source: lm,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: xm => {
            xm === cm.h.rankTierNotSold && (0, om.e)(mm)
          }
        })
      }
      return (0, Om.useEffect)((() => {
        sm && !fm.current && bm(), fm.current = sm
      }), [sm, bm]), (0, Gm.jsxs)(Vm.j, {
        className: "RankBenefitPopup",
        title: am.titleKey,
        subtitle: dm ? am.textKey : null !== (Qm = am.textKeyNoPurchase) && void 0 !== Qm ? Qm : am.textKey,
        textOpts: {
          title: am.params,
          subtitle: am.params
        },
        confirm: dm ? void 0 : {
          text: "general:ok",
          onClick: bm
        },
        padStartsOn: Mm,
        cancel: dm ? {
          text: "rankBenefit:notNow",
          onClick: bm
        } : void 0,
        footer: dm && (0, Gm.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            bm(), (0, km.v)(am.benefit, lm)
          },
          children: Tm("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Gm.jsx)(Zm.c, {
          className: "RankBenefitPopupLogo"
        }), am.details && (0, Gm.jsx)("ul", {
          className: Xm()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: am.details.length > hm
          }),
          children: am.details.map((mm => (0, Gm.jsx)("li", {
            children: mm
          }, mm)))
        }), Im && (0, Gm.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Tm(Im, am.params)
        }), dm && (0, Gm.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Gm.jsx)(tm.b, {
            onOfferedChange: Nm,
            gold: !0,
            source: lm,
            inPopup: !0,
            lapsed: am.lapsed,
            prefetch: !0
          }), Bm && (0, Gm.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Gm.jsx)(Jm.b, {
              days: Ym.i.product.days,
              price: Ym.i.price,
              onClick: im
            })
          }), Em && !Bm && (0, Gm.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Gm.jsxs)(um.g, {
              className: Xm()({
                GemSalientB: pm
              }),
              padDefaultFocus: "content" === Mm,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: im,
              children: [(0, Gm.jsx)("span", {
                className: "StoreCtaLabel",
                children: Tm("store:buyDays", {
                  days: Ym.i.product.days
                })
              }), (0, Gm.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Gm.jsx)(Dm.j, {
                  amount: Ym.i.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Nm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Qm = function(mm, xm, Qm) {
        return null !== xm || mm.onlyWhereSold && !Qm() ? void 0 !== mm.limitLine && xm !== mm.benefit ? {
          kind: "line",
          line: mm.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(mm, fm, Am.b);
      if ("open" !== Qm.kind) return void("line" === Qm.kind && function(mm) {
        var xm;
        dm.b.addMessage({
          content: [mm]
        });
        const Qm = null !== (xm = rm.d.get("middleTextLower")) && void 0 !== xm ? xm : "";
        let am = Qm;
        null !== sm && (clearTimeout(sm.timer), Qm === sm.line && (am = sm.replaced)), rm.d.apply({
          middleTextLower: mm
        });
        const Xm = setTimeout((() => {
          sm = null, rm.d.get("middleTextLower") === mm && rm.d.apply({
            middleTextLower: am
          })
        }), Tm.d);
        sm = {
          line: mm,
          replaced: am,
          timer: Xm
        }
      }(Qm.line));
      fm = mm.benefit, (0, Km.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: mm.benefit
      });
      bm.NotificationProvider.showCustomPopup({
        body: Qm => (0, Gm.jsx)(Um, {
          popup: mm,
          placement: xm,
          closePopup: Qm
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        fm = null
      }))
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
  },
  14159: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      d: () => nm,
      g: () => am
    });
    const am = "Plugin|RankBenefits|Popup",
      Xm = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Om = 32,
      nm = 4e3,
      gm = 200;

    function Ym(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const {
        benefit: xm,
        titleKey: Qm,
        textKey: am,
        params: nm,
        lapsed: Ym,
        textKeyNoPurchase: cm,
        details: Km,
        noteKey: ym,
        onlyWhereSold: em,
        limitLine: Fm
      } = mm;
      if (bm = xm, !Xm.includes(bm) || "string" !== typeof Qm || "string" !== typeof am || "boolean" !== typeof Ym) return null;
      var bm;
      const Vm = {};
      if ("object" === typeof nm && null !== nm)
        for (const [Xm, Om] of Object.entries(nm)) "string" !== typeof Om && "number" !== typeof Om || (Vm[Xm] = Om);
      const Dm = Array.isArray(Km) ? Km.filter((mm => "string" === typeof mm)).slice(0, Om) : [];
      return {
        benefit: xm,
        titleKey: Qm,
        textKey: am,
        params: Vm,
        lapsed: Ym,
        ..."string" === typeof cm ? {
          textKeyNoPurchase: cm
        } : {},
        ...Dm.length > 0 ? {
          details: Dm
        } : {},
        ..."string" === typeof ym ? {
          noteKey: ym
        } : {},
        ...!0 === em ? {
          onlyWhereSold: em
        } : {},
        ..."string" === typeof Fm && "" !== Fm ? {
          limitLine: Fm.slice(0, gm)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);