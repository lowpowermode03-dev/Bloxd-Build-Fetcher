export const id = 269;
export const ids = [269, 270];
export const modules = {
  14424: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      openRankBenefitPopup: () => SU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(419),
      HU = aU(2132),
      sU = aU(4990),
      hU = aU(5641),
      DU = aU(2038),
      vU = aU(2865),
      AU = aU(5869),
      nU = aU(1609),
      MU = aU(1897),
      KU = aU(1901),
      VU = aU(5038),
      bU = aU(2018),
      CU = aU(1482),
      rU = aU(6227),
      TU = aU(6125),
      fU = aU(2857),
      WU = aU(2955),
      qU = aU(4876),
      lU = aU(5854),
      RU = aU(14433),
      FU = aU(14436),
      PU = aU(2791),
      IU = aU(3921);
    let ZU = null;

    function xU(UU, pU, aU) {
      return null !== pU || UU.onlyWhereSold && !aU() ? void 0 !== UU.limitLine && pU !== UU.benefit ? {
        kind: "line",
        line: UU.limitLine
      } : {
        kind: "drop"
      } : {
        kind: "open"
      }
    }

    function zU(UU) {
      var pU;
      IU.b.addMessage({
        content: [UU]
      });
      const aU = null !== (pU = PU.e.get("middleTextLower")) && void 0 !== pU ? pU : "";
      let EU = aU;
      null !== ZU && (clearTimeout(ZU.timer), aU === ZU.line && (EU = ZU.replaced)), PU.e.apply({
        middleTextLower: UU
      });
      const cU = setTimeout((() => {
        ZU = null, PU.e.get("middleTextLower") === UU && PU.e.apply({
          middleTextLower: EU
        })
      }), FU.f);
      ZU = {
        line: UU,
        replaced: EU,
        timer: cU
      }
    }

    function BU(UU, pU) {
      return null === pU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${pU}`
    }
    var uU = aU(1455);
    let YU = null;
    const NU = 4;

    function LU(UU) {
      return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
    }

    function GU(UU) {
      var pU, aU;
      let {
        popup: EU,
        placement: DU,
        closePopup: MU
      } = UU;
      const {
        t: FU
      } = (0, nU.J)(), {
        userContext: PU
      } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : null, iU = IU && (0, HU.i)(dU.e.id, Date.now()), jU = (0, TU.h)(iU && GU), eU = (0, TU.g)(IU), QU = BU(EU.benefit, DU), tU = IU ? GU || !iU ? "cancel" : "content" : "confirm";

      function JU() {
        const UU = sU.k.id;
        (0, RU.e)(MU, {
          productId: UU,
          logIn: (UU, pU) => {
            (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
          },
          source: QU,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: pU => {
            pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
          }
        })
      }
      return (0, XU.useEffect)((() => {
        ZU && !xU.current && MU(), xU.current = ZU
      }), [ZU, MU]), (0, uU.jsxs)(KU.i, {
        className: "RankBenefitPopup",
        title: EU.titleKey,
        subtitle: IU ? EU.textKey : null !== (aU = EU.textKeyNoPurchase) && void 0 !== aU ? aU : EU.textKey,
        textOpts: {
          title: EU.params,
          subtitle: EU.params
        },
        confirm: IU ? void 0 : {
          text: "general:ok",
          onClick: MU
        },
        padStartsOn: tU,
        cancel: IU ? {
          text: "rankBenefit:notNow",
          onClick: MU
        } : void 0,
        footer: IU && (0, uU.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            MU(), (0, qU.o)(EU.benefit, QU)
          },
          children: FU("rankBenefit:seeAllBenefits")
        }),
        children: [(0, uU.jsx)(WU.e, {
          className: "RankBenefitPopupLogo"
        }), EU.details && (0, uU.jsx)("ul", {
          className: cU()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: EU.details.length > NU
          }),
          children: EU.details.map((UU => (0, uU.jsx)("li", {
            children: UU
          }, UU)))
        }), SU && (0, uU.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: FU(SU, EU.params)
        }), IU && (0, uU.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, uU.jsx)(rU.e, {
            onOfferedChange: YU,
            gold: !0,
            source: QU,
            inPopup: !0,
            lapsed: EU.lapsed,
            prefetch: !0
          }), jU && (0, uU.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, uU.jsx)(TU.c, {
              days: sU.k.product.days,
              price: sU.k.price,
              inPopup: !0,
              onClick: JU
            })
          }), iU && !jU && (0, uU.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, uU.jsxs)(bU.e, {
              className: cU()({
                GemSalientB: eU
              }),
              padDefaultFocus: "content" === tU,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: JU,
              children: [(0, uU.jsx)("span", {
                className: "StoreCtaLabel",
                children: FU("store:buyDays", {
                  days: sU.k.product.days
                })
              }), (0, uU.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, uU.jsx)(VU.j, {
                  amount: sU.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function SU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aU = xU(UU, YU, fU.e);
      if ("open" !== aU.kind) return void("line" === aU.kind && zU(aU.line));
      YU = UU.benefit, (0, DU.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: UU.benefit
      });
      MU.NotificationProvider.showCustomPopup({
        body: aU => (0, uU.jsx)(GU, {
          popup: UU,
          placement: pU,
          closePopup: aU
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        YU = null
      }))
    }
  },
  14433: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU
    });
    var EU = aU(2038),
      cU = aU(1705),
      XU = aU(1897),
      dU = aU(5559),
      HU = aU(5647),
      sU = aU(5863);
    let hU = !1;
    async function DU(UU) {
      let {
        productId: pU,
        logIn: aU,
        source: DU,
        doneValue: vU,
        pointerKey: AU,
        failedPointerKey: nU,
        onRefused: MU
      } = UU;
      hU = !0;
      try {
        const UU = await (0, HU.f)(pU, null, aU, DU);
        if (!UU) return;
        const cU = await dU.premiumCurrencyWalletStore.purchase(pU, null, UU, DU);
        if (null !== cU) return null === MU || void 0 === MU || MU(cU), void XU.NotificationProvider.showAlertPopup({
          title: cU,
          confirmText: "general:ok",
          unlockPointerKey: nU
        });
        (0, EU.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: vU
        }), (0, sU.b)(pU)
      } finally {
        hU = !1, (0, cU.w)(AU)
      }
    }

    function vU(UU, pU) {
      hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
    }
  },
  14436: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      f: () => dU,
      j: () => EU
    });
    const EU = "Plugin|RankBenefits|Popup",
      cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      XU = 32,
      dU = 4e3,
      HU = 200;

    function sU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: pU,
        titleKey: aU,
        textKey: EU,
        params: dU,
        lapsed: sU,
        textKeyNoPurchase: hU,
        details: DU,
        noteKey: vU,
        onlyWhereSold: AU,
        limitLine: nU
      } = UU;
      if (MU = pU, !cU.includes(MU) || "string" !== typeof aU || "string" !== typeof EU || "boolean" !== typeof sU) return null;
      var MU;
      const KU = {};
      if ("object" === typeof dU && null !== dU)
        for (const [cU, XU] of Object.entries(dU)) "string" !== typeof XU && "number" !== typeof XU || (KU[cU] = XU);
      const VU = Array.isArray(DU) ? DU.filter((UU => "string" === typeof UU)).slice(0, XU) : [];
      return {
        benefit: pU,
        titleKey: aU,
        textKey: EU,
        params: KU,
        lapsed: sU,
        ..."string" === typeof hU ? {
          textKeyNoPurchase: hU
        } : {},
        ...VU.length > 0 ? {
          details: VU
        } : {},
        ..."string" === typeof vU ? {
          noteKey: vU
        } : {},
        ...!0 === AU ? {
          onlyWhereSold: AU
        } : {},
        ..."string" === typeof nU && "" !== nU ? {
          limitLine: nU.slice(0, HU)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);