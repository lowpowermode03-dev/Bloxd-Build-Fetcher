export const id = 263;
export const ids = [263, 264];
export const modules = {
  13809: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      openRankBenefitPopup: () => Ni
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(413),
      li = Ui(2076),
      Gi = Ui(4397),
      Ii = Ui(4990),
      vi = Ui(1970),
      Si = Ui(2696),
      Pi = Ui(5180),
      Di = Ui(1470),
      Zi = Ui(1803),
      Xi = Ui(1807),
      Qi = Ui(4469),
      zi = Ui(1939),
      Yi = Ui(1397),
      di = Ui(5624),
      si = Ui(5551),
      Oi = Ui(2691),
      ti = Ui(2801),
      Ti = Ui(4013),
      qi = Ui(5168),
      gi = Ui(13813),
      ri = Ui(13822),
      ki = Ui(2633),
      ji = Ui(5928);
    let ni = null;
    var Vi = Ui(1366);
    let Hi = null;
    const Ei = 4;

    function fi(ii) {
      var ui, Ui;
      let {
        popup: ei,
        placement: vi,
        closePopup: Zi
      } = ii;
      const {
        t: ri
      } = (0, Di.H)(), {
        userContext: ki
      } = (0, Yi.d)(), ji = (0, Oi.d)(), ni = ki.getPlayerRanks().includes(mi.f.rank), Hi = (0, Wi.useRef)(ni), [fi, Ni] = (0, Wi.useState)(Si.subscriptionsSold), yi = ji && (0, Si.subscriptionsSold)() && fi, Ki = null !== (ui = ei.noteKey) && void 0 !== ui ? ui : ji ? function(ii) {
        return "homes" !== ii.benefit ? null : "rankBenefit:homeLockedTitle" === ii.titleKey ? "rankBenefit:homeLockedHint" : ii.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(ei) : null, ci = ji && (0, li.g)(mi.f.id, Date.now()), oi = (0, si.d)(ci && yi), Fi = (0, si.c)(ji), xi = function(ii, ui) {
        return null === ui ? `rankBenefitPopup:${ii}` : `rankBenefitPopup:${ii}:${ui}`
      }(ei.benefit, vi), ai = ji ? yi || !ci ? "cancel" : "content" : "confirm";

      function Ai() {
        const ii = Gi.k.id;
        (0, gi.d)(Zi, {
          productId: ii,
          logIn: (ii, ui) => {
            (0, Ti.r)(ei.benefit, xi), (0, Pi.f)(ii, ui)
          },
          source: xi,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: ui => {
            ui === Ii.e.rankTierNotSold && (0, qi.e)(ii)
          }
        })
      }
      return (0, Wi.useEffect)((() => {
        ni && !Hi.current && Zi(), Hi.current = ni
      }), [ni, Zi]), (0, Vi.jsxs)(Xi.j, {
        className: "RankBenefitPopup",
        title: ei.titleKey,
        subtitle: ji ? ei.textKey : null !== (Ui = ei.textKeyNoPurchase) && void 0 !== Ui ? Ui : ei.textKey,
        textOpts: {
          title: ei.params,
          subtitle: ei.params
        },
        confirm: ji ? void 0 : {
          text: "general:ok",
          onClick: Zi
        },
        padStartsOn: ai,
        cancel: ji ? {
          text: "rankBenefit:notNow",
          onClick: Zi
        } : void 0,
        footer: ji && (0, Vi.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Zi(), (0, Ti.r)(ei.benefit, xi)
          },
          children: ri("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Vi.jsx)(ti.b, {
          className: "RankBenefitPopupLogo"
        }), ei.details && (0, Vi.jsx)("ul", {
          className: Ri()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: ei.details.length > Ei
          }),
          children: ei.details.map((ii => (0, Vi.jsx)("li", {
            children: ii
          }, ii)))
        }), Ki && (0, Vi.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: ri(Ki, ei.params)
        }), ji && (0, Vi.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Vi.jsx)(di.d, {
            onOfferedChange: Ni,
            gold: !0,
            source: xi,
            inPopup: !0,
            lapsed: ei.lapsed,
            prefetch: !0
          }), oi && (0, Vi.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Vi.jsx)(si.b, {
              days: Gi.k.product.days,
              price: Gi.k.price,
              onClick: Ai
            })
          }), ci && !oi && (0, Vi.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Vi.jsxs)(zi.f, {
              className: Ri()({
                GemSalientB: Fi
              }),
              padDefaultFocus: "content" === ai,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Ai,
              children: [(0, Vi.jsx)("span", {
                className: "StoreCtaLabel",
                children: ri("store:buyDays", {
                  days: Gi.k.product.days
                })
              }), (0, Vi.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Vi.jsx)(Qi.h, {
                  amount: Gi.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Ni(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ui = function(ii, ui, Ui) {
        return null !== ui || ii.onlyWhereSold && !Ui() ? void 0 !== ii.limitLine && ui !== ii.benefit ? {
          kind: "line",
          line: ii.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ii, Hi, Oi.c);
      if ("open" !== Ui.kind) return void("line" === Ui.kind && function(ii) {
        var ui;
        ji.c.addMessage({
          content: [ii]
        });
        const Ui = null !== (ui = ki.e.get("middleTextLower")) && void 0 !== ui ? ui : "";
        let ei = Ui;
        null !== ni && (clearTimeout(ni.timer), Ui === ni.line && (ei = ni.replaced)), ki.e.apply({
          middleTextLower: ii
        });
        const Ri = setTimeout((() => {
          ni = null, ki.e.get("middleTextLower") === ii && ki.e.apply({
            middleTextLower: ei
          })
        }), ri.g);
        ni = {
          line: ii,
          replaced: ei,
          timer: Ri
        }
      }(Ui.line));
      Hi = ii.benefit, (0, vi.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ii.benefit
      });
      Zi.NotificationProvider.showCustomPopup({
        body: Ui => (0, Vi.jsx)(fi, {
          popup: ii,
          placement: ui,
          closePopup: Ui
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Hi = null
      }))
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
  },
  13822: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      g: () => mi,
      i: () => ei
    });
    const ei = "Plugin|RankBenefits|Popup",
      Ri = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Wi = 32,
      mi = 4e3,
      li = 200;

    function Gi(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const {
        benefit: ui,
        titleKey: Ui,
        textKey: ei,
        params: mi,
        lapsed: Gi,
        textKeyNoPurchase: Ii,
        details: vi,
        noteKey: Si,
        onlyWhereSold: Pi,
        limitLine: Di
      } = ii;
      if (Zi = ui, !Ri.includes(Zi) || "string" !== typeof Ui || "string" !== typeof ei || "boolean" !== typeof Gi) return null;
      var Zi;
      const Xi = {};
      if ("object" === typeof mi && null !== mi)
        for (const [Ri, Wi] of Object.entries(mi)) "string" !== typeof Wi && "number" !== typeof Wi || (Xi[Ri] = Wi);
      const Qi = Array.isArray(vi) ? vi.filter((ii => "string" === typeof ii)).slice(0, Wi) : [];
      return {
        benefit: ui,
        titleKey: Ui,
        textKey: ei,
        params: Xi,
        lapsed: Gi,
        ..."string" === typeof Ii ? {
          textKeyNoPurchase: Ii
        } : {},
        ...Qi.length > 0 ? {
          details: Qi
        } : {},
        ..."string" === typeof Si ? {
          noteKey: Si
        } : {},
        ...!0 === Pi ? {
          onlyWhereSold: Pi
        } : {},
        ..."string" === typeof Di && "" !== Di ? {
          limitLine: Di.slice(0, li)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);