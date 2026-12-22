export const id = 260;
export const ids = [260, 261];
export const modules = {
  13288: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      openRankBenefitPopup: () => NI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(692),
      SI = eI(1985),
      fI = eI(4036),
      GI = eI(4616),
      uI = eI(1887),
      yI = eI(2629),
      TI = eI(4802),
      HI = eI(1438),
      vI = eI(1736),
      cI = eI(1743),
      JI = eI(4089),
      BI = eI(1853),
      hI = eI(1367),
      pI = eI(5170),
      zI = eI(5108),
      dI = eI(2620),
      CI = eI(2734),
      wI = eI(3853),
      mI = eI(4793),
      UI = eI(13293),
      sI = eI(13297),
      WI = eI(2562),
      FI = eI(5497);
    let lI = null;
    var nI = eI(1336);
    let DI = null;
    const OI = 4;

    function MI(II) {
      var LI, eI;
      let {
        popup: AI,
        placement: uI,
        closePopup: vI
      } = II;
      const {
        t: sI
      } = (0, HI.C)(), {
        userContext: WI
      } = (0, hI.d)(), FI = (0, dI.d)(), lI = WI.getPlayerRanks().includes(KI.e.rank), DI = (0, aI.useRef)(lI), [MI, NI] = (0, aI.useState)(yI.subscriptionsSold), ZI = FI && (0, yI.subscriptionsSold)() && MI, jI = null !== (LI = AI.noteKey) && void 0 !== LI ? LI : FI ? function(II) {
        return "homes" !== II.benefit ? null : "rankBenefit:homeLockedTitle" === II.titleKey ? "rankBenefit:homeLockedHint" : II.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(AI) : null, QI = FI && (0, SI.f)(KI.e.id, Date.now()), iI = (0, zI.i)(QI && ZI), VI = (0, zI.f)(FI), EI = function(II, LI) {
        return null === LI ? `rankBenefitPopup:${II}` : `rankBenefitPopup:${II}:${LI}`
      }(AI.benefit, uI), xI = FI ? ZI || !QI ? "cancel" : "content" : "confirm";

      function YI() {
        const II = fI.j.id;
        (0, UI.b)(vI, {
          productId: II,
          logIn: (II, LI) => {
            (0, wI.p)(AI.benefit, EI), (0, TI.h)(II, LI)
          },
          source: EI,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: LI => {
            LI === GI.f.rankTierNotSold && (0, mI.c)(II)
          }
        })
      }
      return (0, aI.useEffect)((() => {
        lI && !DI.current && vI(), DI.current = lI
      }), [lI, vI]), (0, nI.jsxs)(cI.m, {
        className: "RankBenefitPopup",
        title: AI.titleKey,
        subtitle: FI ? AI.textKey : null !== (eI = AI.textKeyNoPurchase) && void 0 !== eI ? eI : AI.textKey,
        textOpts: {
          title: AI.params,
          subtitle: AI.params
        },
        confirm: FI ? void 0 : {
          text: "general:ok",
          onClick: vI
        },
        padStartsOn: xI,
        cancel: FI ? {
          text: "rankBenefit:notNow",
          onClick: vI
        } : void 0,
        footer: FI && (0, nI.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            vI(), (0, wI.p)(AI.benefit, EI)
          },
          children: sI("rankBenefit:seeAllBenefits")
        }),
        children: [(0, nI.jsx)(CI.b, {
          className: "RankBenefitPopupLogo"
        }), AI.details && (0, nI.jsx)("ul", {
          className: XI()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: AI.details.length > OI
          }),
          children: AI.details.map((II => (0, nI.jsx)("li", {
            children: II
          }, II)))
        }), jI && (0, nI.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: sI(jI, AI.params)
        }), FI && (0, nI.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, nI.jsx)(pI.c, {
            onOfferedChange: NI,
            gold: !0,
            source: EI,
            inPopup: !0,
            lapsed: AI.lapsed,
            prefetch: !0
          }), iI && (0, nI.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, nI.jsx)(zI.c, {
              days: fI.j.product.days,
              price: fI.j.price,
              onClick: YI
            })
          }), QI && !iI && (0, nI.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, nI.jsxs)(BI.g, {
              className: XI()({
                GemSalientB: VI
              }),
              padDefaultFocus: "content" === xI,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: YI,
              children: [(0, nI.jsx)("span", {
                className: "StoreCtaLabel",
                children: sI("store:buyDays", {
                  days: fI.j.product.days
                })
              }), (0, nI.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, nI.jsx)(JI.k, {
                  amount: fI.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function NI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eI = function(II, LI, eI) {
        return null !== LI || II.onlyWhereSold && !eI() ? void 0 !== II.limitLine && LI !== II.benefit ? {
          kind: "line",
          line: II.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(II, DI, dI.c);
      if ("open" !== eI.kind) return void("line" === eI.kind && function(II) {
        var LI;
        FI.c.addMessage({
          content: [II]
        });
        const eI = null !== (LI = WI.c.get("middleTextLower")) && void 0 !== LI ? LI : "";
        let AI = eI;
        null !== lI && (clearTimeout(lI.timer), eI === lI.line && (AI = lI.replaced)), WI.c.apply({
          middleTextLower: II
        });
        const XI = setTimeout((() => {
          lI = null, WI.c.get("middleTextLower") === II && WI.c.apply({
            middleTextLower: AI
          })
        }), sI.g);
        lI = {
          line: II,
          replaced: AI,
          timer: XI
        }
      }(eI.line));
      DI = II.benefit, (0, uI.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: II.benefit
      });
      vI.NotificationProvider.showCustomPopup({
        body: eI => (0, nI.jsx)(MI, {
          popup: II,
          placement: LI,
          closePopup: eI
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        DI = null
      }))
    }
  },
  13293: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI
    });
    var AI = eI(1887),
      XI = eI(1565),
      aI = eI(1736),
      KI = eI(4558),
      SI = eI(4622),
      fI = eI(4800);
    let GI = !1;

    function uI(II, LI) {
      GI ? II() : ((0, XI.x)(LI.pointerKey), II(), async function(II) {
        let {
          productId: LI,
          logIn: eI,
          source: uI,
          doneValue: yI,
          pointerKey: TI,
          failedPointerKey: HI,
          onRefused: vI
        } = II;
        GI = !0;
        try {
          const II = await (0, SI.f)(LI, null, eI, uI);
          if (!II) return;
          const XI = await KI.premiumCurrencyWalletStore.purchase(LI, null, II, uI);
          if (null !== XI) return null === vI || void 0 === vI || vI(XI), void aI.NotificationProvider.showAlertPopup({
            title: XI,
            confirmText: "general:ok",
            unlockPointerKey: HI
          });
          (0, AI.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: yI
          }), (0, fI.b)(LI)
        } finally {
          GI = !1, (0, XI.v)(TI)
        }
      }(LI))
    }
  },
  13297: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => KI,
      h: () => AI
    });
    const AI = "Plugin|RankBenefits|Popup",
      XI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      aI = 32,
      KI = 4e3,
      SI = 200;

    function fI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: LI,
        titleKey: eI,
        textKey: AI,
        params: KI,
        lapsed: fI,
        textKeyNoPurchase: GI,
        details: uI,
        noteKey: yI,
        onlyWhereSold: TI,
        limitLine: HI
      } = II;
      if (vI = LI, !XI.includes(vI) || "string" !== typeof eI || "string" !== typeof AI || "boolean" !== typeof fI) return null;
      var vI;
      const cI = {};
      if ("object" === typeof KI && null !== KI)
        for (const [XI, aI] of Object.entries(KI)) "string" !== typeof aI && "number" !== typeof aI || (cI[XI] = aI);
      const JI = Array.isArray(uI) ? uI.filter((II => "string" === typeof II)).slice(0, aI) : [];
      return {
        benefit: LI,
        titleKey: eI,
        textKey: AI,
        params: cI,
        lapsed: fI,
        ..."string" === typeof GI ? {
          textKeyNoPurchase: GI
        } : {},
        ...JI.length > 0 ? {
          details: JI
        } : {},
        ..."string" === typeof yI ? {
          noteKey: yI
        } : {},
        ...!0 === TI ? {
          onlyWhereSold: TI
        } : {},
        ..."string" === typeof HI && "" !== HI ? {
          limitLine: HI.slice(0, SI)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);