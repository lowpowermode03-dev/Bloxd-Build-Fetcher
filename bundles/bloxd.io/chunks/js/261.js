export const id = 261;
export const ids = [261, 262];
export const modules = {
  13515: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      openRankBenefitPopup: () => JV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(430),
      KV = FV(2102),
      yV = FV(4198),
      IV = FV(4776),
      dV = FV(1996),
      XV = FV(2727),
      MV = FV(4964),
      LV = FV(1565),
      jV = FV(1863),
      RV = FV(1870),
      eV = FV(4260),
      gV = FV(1979),
      YV = FV(1472),
      wV = FV(5329),
      oV = FV(5259),
      OV = FV(2718),
      tV = FV(2841),
      qV = FV(3993),
      AV = FV(4955),
      TV = FV(13522),
      cV = FV(13524),
      pV = FV(2674),
      aV = FV(5653);
    let BV = null;
    var mV = FV(1444);
    let DV = null;
    const CV = 4;

    function UV(VV) {
      var GV, FV;
      let {
        popup: kV,
        placement: dV,
        closePopup: jV
      } = VV;
      const {
        t: cV
      } = (0, LV.D)(), {
        userContext: pV
      } = (0, YV.e)(), aV = (0, OV.f)(), BV = pV.getPlayerRanks().includes(fV.e.rank), DV = (0, lV.useRef)(BV), [UV, JV] = (0, lV.useState)(XV.subscriptionsSold), EV = aV && (0, XV.subscriptionsSold)() && UV, uV = null !== (GV = kV.noteKey) && void 0 !== GV ? GV : aV ? function(VV) {
        return "homes" !== VV.benefit ? null : "rankBenefit:homeLockedTitle" === VV.titleKey ? "rankBenefit:homeLockedHint" : VV.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(kV) : null, rV = aV && (0, KV.f)(fV.e.id, Date.now()), ZV = (0, oV.h)(rV && EV), WV = (0, oV.f)(aV), vV = function(VV, GV) {
        return null === GV ? `rankBenefitPopup:${VV}` : `rankBenefitPopup:${VV}:${GV}`
      }(kV.benefit, dV), SV = aV ? EV || !rV ? "cancel" : "content" : "confirm";

      function PV() {
        const VV = yV.o.id;
        (0, TV.c)(jV, {
          productId: VV,
          logIn: (VV, GV) => {
            (0, qV.t)(kV.benefit, vV), (0, MV.f)(VV, GV)
          },
          source: vV,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: GV => {
            GV === IV.d.rankTierNotSold && (0, AV.b)(VV)
          }
        })
      }
      return (0, lV.useEffect)((() => {
        BV && !DV.current && jV(), DV.current = BV
      }), [BV, jV]), (0, mV.jsxs)(RV.k, {
        className: "RankBenefitPopup",
        title: kV.titleKey,
        subtitle: aV ? kV.textKey : null !== (FV = kV.textKeyNoPurchase) && void 0 !== FV ? FV : kV.textKey,
        textOpts: {
          title: kV.params,
          subtitle: kV.params
        },
        confirm: aV ? void 0 : {
          text: "general:ok",
          onClick: jV
        },
        padStartsOn: SV,
        cancel: aV ? {
          text: "rankBenefit:notNow",
          onClick: jV
        } : void 0,
        footer: aV && (0, mV.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            jV(), (0, qV.t)(kV.benefit, vV)
          },
          children: cV("rankBenefit:seeAllBenefits")
        }),
        children: [(0, mV.jsx)(tV.c, {
          className: "RankBenefitPopupLogo"
        }), kV.details && (0, mV.jsx)("ul", {
          className: iV()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: kV.details.length > CV
          }),
          children: kV.details.map((VV => (0, mV.jsx)("li", {
            children: VV
          }, VV)))
        }), uV && (0, mV.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: cV(uV, kV.params)
        }), aV && (0, mV.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, mV.jsx)(wV.e, {
            onOfferedChange: JV,
            gold: !0,
            source: vV,
            inPopup: !0,
            lapsed: kV.lapsed,
            prefetch: !0
          }), ZV && (0, mV.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, mV.jsx)(oV.c, {
              days: yV.o.product.days,
              price: yV.o.price,
              onClick: PV
            })
          }), rV && !ZV && (0, mV.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, mV.jsxs)(gV.e, {
              className: iV()({
                GemSalientB: WV
              }),
              padDefaultFocus: "content" === SV,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: PV,
              children: [(0, mV.jsx)("span", {
                className: "StoreCtaLabel",
                children: cV("store:buyDays", {
                  days: yV.o.product.days
                })
              }), (0, mV.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, mV.jsx)(eV.j, {
                  amount: yV.o.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function JV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FV = function(VV, GV, FV) {
        return null !== GV || VV.onlyWhereSold && !FV() ? void 0 !== VV.limitLine && GV !== VV.benefit ? {
          kind: "line",
          line: VV.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(VV, DV, OV.e);
      if ("open" !== FV.kind) return void("line" === FV.kind && function(VV) {
        var GV;
        aV.e.addMessage({
          content: [VV]
        });
        const FV = null !== (GV = pV.b.get("middleTextLower")) && void 0 !== GV ? GV : "";
        let kV = FV;
        null !== BV && (clearTimeout(BV.timer), FV === BV.line && (kV = BV.replaced)), pV.b.apply({
          middleTextLower: VV
        });
        const iV = setTimeout((() => {
          BV = null, pV.b.get("middleTextLower") === VV && pV.b.apply({
            middleTextLower: kV
          })
        }), cV.g);
        BV = {
          line: VV,
          replaced: kV,
          timer: iV
        }
      }(FV.line));
      DV = VV.benefit, (0, dV.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: VV.benefit
      });
      jV.NotificationProvider.showCustomPopup({
        body: FV => (0, mV.jsx)(UV, {
          popup: VV,
          placement: GV,
          closePopup: FV
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        DV = null
      }))
    }
  },
  13522: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV
    });
    var kV = FV(1996),
      iV = FV(1690),
      lV = FV(1863),
      fV = FV(4713),
      KV = FV(4784),
      yV = FV(4962);
    let IV = !1;

    function dV(VV, GV) {
      IV ? VV() : ((0, iV.w)(GV.pointerKey), VV(), async function(VV) {
        let {
          productId: GV,
          logIn: FV,
          source: dV,
          doneValue: XV,
          pointerKey: MV,
          failedPointerKey: LV,
          onRefused: jV
        } = VV;
        IV = !0;
        try {
          const VV = await (0, KV.g)(GV, null, FV, dV);
          if (!VV) return;
          const iV = await fV.premiumCurrencyWalletStore.purchase(GV, null, VV, dV);
          if (null !== iV) return null === jV || void 0 === jV || jV(iV), void lV.NotificationProvider.showAlertPopup({
            title: iV,
            confirmText: "general:ok",
            unlockPointerKey: LV
          });
          (0, kV.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: XV
          }), (0, yV.b)(GV)
        } finally {
          IV = !1, (0, iV.u)(MV)
        }
      }(GV))
    }
  },
  13524: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      g: () => fV,
      j: () => kV
    });
    const kV = "Plugin|RankBenefits|Popup",
      iV = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      lV = 32,
      fV = 4e3,
      KV = 200;

    function yV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const {
        benefit: GV,
        titleKey: FV,
        textKey: kV,
        params: fV,
        lapsed: yV,
        textKeyNoPurchase: IV,
        details: dV,
        noteKey: XV,
        onlyWhereSold: MV,
        limitLine: LV
      } = VV;
      if (jV = GV, !iV.includes(jV) || "string" !== typeof FV || "string" !== typeof kV || "boolean" !== typeof yV) return null;
      var jV;
      const RV = {};
      if ("object" === typeof fV && null !== fV)
        for (const [iV, lV] of Object.entries(fV)) "string" !== typeof lV && "number" !== typeof lV || (RV[iV] = lV);
      const eV = Array.isArray(dV) ? dV.filter((VV => "string" === typeof VV)).slice(0, lV) : [];
      return {
        benefit: GV,
        titleKey: FV,
        textKey: kV,
        params: RV,
        lapsed: yV,
        ..."string" === typeof IV ? {
          textKeyNoPurchase: IV
        } : {},
        ...eV.length > 0 ? {
          details: eV
        } : {},
        ..."string" === typeof XV ? {
          noteKey: XV
        } : {},
        ...!0 === MV ? {
          onlyWhereSold: MV
        } : {},
        ..."string" === typeof LV && "" !== LV ? {
          limitLine: LV.slice(0, KV)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);