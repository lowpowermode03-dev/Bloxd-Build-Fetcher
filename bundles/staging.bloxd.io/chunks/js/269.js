export const id = 269;
export const ids = [269, 270];
export const modules = {
  14509: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      openRankBenefitPopup: () => TC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(433),
      yC = zC(2132),
      kC = zC(4996),
      GC = zC(5628),
      vC = zC(2028),
      pC = zC(2846),
      nC = zC(5845),
      MC = zC(1598),
      NC = zC(1874),
      iC = zC(1880),
      tC = zC(5043),
      JC = zC(1992),
      fC = zC(1473),
      UC = zC(6214),
      SC = zC(6127),
      PC = zC(2844),
      WC = zC(2955),
      VC = zC(4891),
      aC = zC(5828),
      HC = zC(14518),
      RC = zC(14520),
      OC = zC(2778),
      bC = zC(3944);
    let xC = null;

    function ZC(CC, FC, zC) {
      return null !== FC || CC.onlyWhereSold && !zC() ? void 0 !== CC.limitLine && FC !== CC.benefit ? {
        kind: "line",
        line: CC.limitLine
      } : {
        kind: "drop"
      } : {
        kind: "open"
      }
    }

    function EC(CC) {
      var FC;
      bC.b.addMessage({
        content: [CC]
      });
      const zC = null !== (FC = OC.d.get("middleTextLower")) && void 0 !== FC ? FC : "";
      let IC = zC;
      null !== xC && (clearTimeout(xC.timer), zC === xC.line && (IC = xC.replaced)), OC.d.apply({
        middleTextLower: CC
      });
      const wC = setTimeout((() => {
        xC = null, OC.d.get("middleTextLower") === CC && OC.d.apply({
          middleTextLower: IC
        })
      }), RC.g);
      xC = {
        line: CC,
        replaced: IC,
        timer: wC
      }
    }

    function QC(CC, FC) {
      return null === FC ? `rankBenefitPopup:${CC}` : `rankBenefitPopup:${CC}:${FC}`
    }
    var DC = zC(1449);
    let uC = null;
    const qC = 4;

    function dC(CC) {
      return "homes" !== CC.benefit ? null : "rankBenefit:homeLockedTitle" === CC.titleKey ? "rankBenefit:homeLockedHint" : CC.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
    }

    function hC(CC) {
      var FC, zC;
      let {
        popup: IC,
        placement: vC,
        closePopup: NC
      } = CC;
      const {
        t: RC
      } = (0, MC.D)(), {
        userContext: OC
      } = (0, fC.d)(), bC = (0, PC.c)(), xC = OC.getPlayerRanks().includes(gC.f.rank), ZC = (0, cC.useRef)(xC), [EC, uC] = (0, cC.useState)(pC.subscriptionsSold), hC = bC && (0, pC.subscriptionsSold)() && EC, TC = null !== (FC = IC.noteKey) && void 0 !== FC ? FC : bC ? dC(IC) : null, BC = bC && (0, yC.i)(gC.f.id, Date.now()), XC = (0, SC.h)(BC && hC), mC = (0, SC.d)(bC), LC = QC(IC.benefit, vC), lC = bC ? hC || !BC ? "cancel" : "content" : "confirm";

      function eC() {
        const CC = kC.q.id;
        (0, HC.d)(NC, {
          productId: CC,
          logIn: (CC, FC) => {
            (0, VC.u)(IC.benefit, LC), (0, nC.e)(CC, FC)
          },
          source: LC,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: FC => {
            FC === GC.c.rankTierNotSold && (0, aC.e)(CC)
          }
        })
      }
      return (0, cC.useEffect)((() => {
        xC && !ZC.current && NC(), ZC.current = xC
      }), [xC, NC]), (0, DC.jsxs)(iC.g, {
        className: "RankBenefitPopup",
        title: IC.titleKey,
        subtitle: bC ? IC.textKey : null !== (zC = IC.textKeyNoPurchase) && void 0 !== zC ? zC : IC.textKey,
        textOpts: {
          title: IC.params,
          subtitle: IC.params
        },
        confirm: bC ? void 0 : {
          text: "general:ok",
          onClick: NC
        },
        padStartsOn: lC,
        cancel: bC ? {
          text: "rankBenefit:notNow",
          onClick: NC
        } : void 0,
        footer: bC && (0, DC.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            NC(), (0, VC.u)(IC.benefit, LC)
          },
          children: RC("rankBenefit:seeAllBenefits")
        }),
        children: [(0, DC.jsx)(WC.c, {
          className: "RankBenefitPopupLogo"
        }), IC.details && (0, DC.jsx)("ul", {
          className: wC()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: IC.details.length > qC
          }),
          children: IC.details.map((CC => (0, DC.jsx)("li", {
            children: CC
          }, CC)))
        }), TC && (0, DC.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: RC(TC, IC.params)
        }), bC && (0, DC.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, DC.jsx)(UC.e, {
            onOfferedChange: uC,
            gold: !0,
            source: LC,
            inPopup: !0,
            lapsed: IC.lapsed,
            prefetch: !0
          }), XC && (0, DC.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, DC.jsx)(SC.b, {
              days: kC.q.product.days,
              price: kC.q.price,
              inPopup: !0,
              onClick: eC
            })
          }), BC && !XC && (0, DC.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, DC.jsxs)(JC.k, {
              className: wC()({
                GemSalientB: mC
              }),
              padDefaultFocus: "content" === lC,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: eC,
              children: [(0, DC.jsx)("span", {
                className: "StoreCtaLabel",
                children: RC("store:buyDays", {
                  days: kC.q.product.days
                })
              }), (0, DC.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, DC.jsx)(tC.g, {
                  amount: kC.q.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function TC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const zC = ZC(CC, uC, PC.b);
      if ("open" !== zC.kind) return void("line" === zC.kind && EC(zC.line));
      uC = CC.benefit, (0, vC.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: CC.benefit
      });
      NC.NotificationProvider.showCustomPopup({
        body: zC => (0, DC.jsx)(hC, {
          popup: CC,
          placement: FC,
          closePopup: zC
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        uC = null
      }))
    }
  },
  14518: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(2028),
      wC = zC(1694),
      cC = zC(1874),
      gC = zC(5539),
      yC = zC(5633),
      kC = zC(5837);
    let GC = !1;
    async function vC(CC) {
      let {
        productId: FC,
        logIn: zC,
        source: vC,
        doneValue: pC,
        pointerKey: nC,
        failedPointerKey: MC,
        onRefused: NC
      } = CC;
      GC = !0;
      try {
        const CC = await (0, yC.g)(FC, null, zC, vC);
        if (!CC) return;
        const wC = await gC.premiumCurrencyWalletStore.purchase(FC, null, CC, vC);
        if (null !== wC) return null === NC || void 0 === NC || NC(wC), void cC.NotificationProvider.showAlertPopup({
          title: wC,
          confirmText: "general:ok",
          unlockPointerKey: MC
        });
        (0, IC.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: pC
        }), (0, kC.b)(FC)
      } finally {
        GC = !1, (0, wC.t)(nC)
      }
    }

    function pC(CC, FC) {
      GC ? CC() : ((0, wC.v)(FC.pointerKey), CC(), vC(FC))
    }
  },
  14520: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => gC,
      i: () => IC
    });
    const IC = "Plugin|RankBenefits|Popup",
      wC = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      cC = 32,
      gC = 4e3,
      yC = 200;

    function kC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        benefit: FC,
        titleKey: zC,
        textKey: IC,
        params: gC,
        lapsed: kC,
        textKeyNoPurchase: GC,
        details: vC,
        noteKey: pC,
        onlyWhereSold: nC,
        limitLine: MC
      } = CC;
      if (NC = FC, !wC.includes(NC) || "string" !== typeof zC || "string" !== typeof IC || "boolean" !== typeof kC) return null;
      var NC;
      const iC = {};
      if ("object" === typeof gC && null !== gC)
        for (const [wC, cC] of Object.entries(gC)) "string" !== typeof cC && "number" !== typeof cC || (iC[wC] = cC);
      const tC = Array.isArray(vC) ? vC.filter((CC => "string" === typeof CC)).slice(0, cC) : [];
      return {
        benefit: FC,
        titleKey: zC,
        textKey: IC,
        params: iC,
        lapsed: kC,
        ..."string" === typeof GC ? {
          textKeyNoPurchase: GC
        } : {},
        ...tC.length > 0 ? {
          details: tC
        } : {},
        ..."string" === typeof pC ? {
          noteKey: pC
        } : {},
        ...!0 === nC ? {
          onlyWhereSold: nC
        } : {},
        ..."string" === typeof MC && "" !== MC ? {
          limitLine: MC.slice(0, yC)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);