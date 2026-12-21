export const id = 250;
export const ids = [250, 251];
export const modules = {
  13262: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      openRankBenefitPopup: () => KE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(728),
      UE = XE(2101),
      DE = XE(4157),
      qE = XE(4711),
      CE = XE(2018),
      IE = XE(2714),
      cE = XE(4904),
      LE = XE(1530),
      ME = XE(1850),
      eE = XE(1859),
      AE = XE(4216),
      PE = XE(1991),
      oE = XE(1441),
      JE = XE(5282),
      TE = XE(5223),
      yE = XE(2709),
      bE = XE(2804),
      HE = XE(3960),
      hE = XE(4890),
      jE = XE(13269),
      zE = XE(13274),
      QE = XE(2656),
      SE = XE(5582);
    let iE = null;
    var sE = XE(1412);
    let RE = null;
    const BE = 4;

    function fE(EE) {
      var mE, XE;
      let {
        popup: uE,
        placement: CE,
        closePopup: ME
      } = EE;
      const {
        t: zE
      } = (0, LE.F)(), {
        userContext: QE
      } = (0, oE.d)(), SE = (0, yE.i)(), iE = QE.getPlayerRanks().includes(lE.f.rank), RE = (0, pE.useRef)(iE), [fE, KE] = (0, pE.useState)(IE.subscriptionsSold), gE = SE && (0, IE.subscriptionsSold)() && fE, WE = null !== (mE = uE.noteKey) && void 0 !== mE ? mE : SE ? function(EE) {
        return "homes" !== EE.benefit ? null : "rankBenefit:homeLockedTitle" === EE.titleKey ? "rankBenefit:homeLockedHint" : EE.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(uE) : null, xE = SE && (0, UE.f)(lE.f.id, Date.now()), NE = (0, TE.j)(xE && gE), FE = (0, TE.h)(SE), wE = function(EE, mE) {
        return null === mE ? `rankBenefitPopup:${EE}` : `rankBenefitPopup:${EE}:${mE}`
      }(uE.benefit, CE), GE = SE ? gE || !xE ? "cancel" : "content" : "confirm";

      function vE() {
        const EE = DE.j.id;
        (0, jE.b)(ME, {
          productId: EE,
          logIn: (EE, mE) => {
            (0, HE.q)(uE.benefit, wE), (0, cE.c)(EE, mE)
          },
          source: wE,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: mE => {
            mE === qE.f.rankTierNotSold && (0, hE.c)(EE)
          }
        })
      }
      return (0, pE.useEffect)((() => {
        iE && !RE.current && ME(), RE.current = iE
      }), [iE, ME]), (0, sE.jsxs)(eE.k, {
        className: "RankBenefitPopup",
        title: uE.titleKey,
        subtitle: SE ? uE.textKey : null !== (XE = uE.textKeyNoPurchase) && void 0 !== XE ? XE : uE.textKey,
        textOpts: {
          title: uE.params,
          subtitle: uE.params
        },
        confirm: SE ? void 0 : {
          text: "general:ok",
          onClick: ME
        },
        padStartsOn: GE,
        cancel: SE ? {
          text: "rankBenefit:notNow",
          onClick: ME
        } : void 0,
        footer: SE && (0, sE.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            ME(), (0, HE.q)(uE.benefit, wE)
          },
          children: zE("rankBenefit:seeAllBenefits")
        }),
        children: [(0, sE.jsx)(bE.e, {
          className: "RankBenefitPopupLogo"
        }), uE.details && (0, sE.jsx)("ul", {
          className: OE()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: uE.details.length > BE
          }),
          children: uE.details.map((EE => (0, sE.jsx)("li", {
            children: EE
          }, EE)))
        }), WE && (0, sE.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: zE(WE, uE.params)
        }), SE && (0, sE.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, sE.jsx)(JE.d, {
            onOfferedChange: KE,
            gold: !0,
            source: wE,
            inPopup: !0,
            lapsed: uE.lapsed,
            prefetch: !0
          }), NE && (0, sE.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, sE.jsx)(TE.e, {
              days: DE.j.product.days,
              price: DE.j.price,
              onClick: vE
            })
          }), xE && !NE && (0, sE.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, sE.jsxs)(PE.j, {
              className: OE()({
                GemSalientB: FE
              }),
              padDefaultFocus: "content" === GE,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: vE,
              children: [(0, sE.jsx)("span", {
                className: "StoreCtaLabel",
                children: zE("store:buyDays", {
                  days: DE.j.product.days
                })
              }), (0, sE.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, sE.jsx)(AE.f, {
                  amount: DE.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function KE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const XE = function(EE, mE, XE) {
        return null !== mE || EE.onlyWhereSold && !XE() ? void 0 !== EE.limitLine && mE !== EE.benefit ? {
          kind: "line",
          line: EE.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(EE, RE, yE.e);
      if ("open" !== XE.kind) return void("line" === XE.kind && function(EE) {
        var mE;
        SE.b.addMessage({
          content: [EE]
        });
        const XE = null !== (mE = QE.d.get("middleTextLower")) && void 0 !== mE ? mE : "";
        let uE = XE;
        null !== iE && (clearTimeout(iE.timer), XE === iE.line && (uE = iE.replaced)), QE.d.apply({
          middleTextLower: EE
        });
        const OE = setTimeout((() => {
          iE = null, QE.d.get("middleTextLower") === EE && QE.d.apply({
            middleTextLower: uE
          })
        }), zE.f);
        iE = {
          line: EE,
          replaced: uE,
          timer: OE
        }
      }(XE.line));
      RE = EE.benefit, (0, CE.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: EE.benefit
      });
      ME.NotificationProvider.showCustomPopup({
        body: XE => (0, sE.jsx)(fE, {
          popup: EE,
          placement: mE,
          closePopup: XE
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        RE = null
      }))
    }
  },
  13269: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(2018),
      OE = XE(1649),
      pE = XE(1850),
      lE = XE(4636),
      UE = XE(4714),
      DE = XE(4895);
    let qE = !1;

    function CE(EE, mE) {
      qE ? EE() : ((0, OE.t)(mE.pointerKey), EE(), async function(EE) {
        let {
          productId: mE,
          logIn: XE,
          source: CE,
          doneValue: IE,
          pointerKey: cE,
          failedPointerKey: LE,
          onRefused: ME
        } = EE;
        qE = !0;
        try {
          const EE = await (0, UE.h)(mE, null, XE, CE);
          if (!EE) return;
          const OE = await lE.premiumCurrencyWalletStore.purchase(mE, null, EE, CE);
          if (null !== OE) return null === ME || void 0 === ME || ME(OE), void pE.NotificationProvider.showAlertPopup({
            title: OE,
            confirmText: "general:ok",
            unlockPointerKey: LE
          });
          (0, uE.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: IE
          }), (0, DE.c)(mE)
        } finally {
          qE = !1, (0, OE.p)(cE)
        }
      }(mE))
    }
  },
  13274: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      f: () => lE,
      j: () => uE
    });
    const uE = "Plugin|RankBenefits|Popup",
      OE = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      pE = 32,
      lE = 4e3,
      UE = 200;

    function DE(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const {
        benefit: mE,
        titleKey: XE,
        textKey: uE,
        params: lE,
        lapsed: DE,
        textKeyNoPurchase: qE,
        details: CE,
        noteKey: IE,
        onlyWhereSold: cE,
        limitLine: LE
      } = EE;
      if (ME = mE, !OE.includes(ME) || "string" !== typeof XE || "string" !== typeof uE || "boolean" !== typeof DE) return null;
      var ME;
      const eE = {};
      if ("object" === typeof lE && null !== lE)
        for (const [OE, pE] of Object.entries(lE)) "string" !== typeof pE && "number" !== typeof pE || (eE[OE] = pE);
      const AE = Array.isArray(CE) ? CE.filter((EE => "string" === typeof EE)).slice(0, pE) : [];
      return {
        benefit: mE,
        titleKey: XE,
        textKey: uE,
        params: eE,
        lapsed: DE,
        ..."string" === typeof qE ? {
          textKeyNoPurchase: qE
        } : {},
        ...AE.length > 0 ? {
          details: AE
        } : {},
        ..."string" === typeof IE ? {
          noteKey: IE
        } : {},
        ...!0 === cE ? {
          onlyWhereSold: cE
        } : {},
        ..."string" === typeof LE && "" !== LE ? {
          limitLine: LE.slice(0, UE)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);