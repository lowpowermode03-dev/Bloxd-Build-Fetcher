export const id = 260;
export const ids = [260, 261];
export const modules = {
  13470: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      openRankBenefitPopup: () => WF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(669),
      pF = yF(2069),
      uF = yF(4106),
      HF = yF(4699),
      NF = yF(1965),
      rF = yF(2718),
      AF = yF(4877),
      CF = yF(1469),
      JF = yF(1789),
      GF = yF(1798),
      eF = yF(4183),
      bF = yF(1936),
      vF = yF(1374),
      QF = yF(5295),
      MF = yF(5202),
      wF = yF(2713),
      aF = yF(2811),
      RF = yF(3909),
      qF = yF(4865),
      gF = yF(13472),
      fF = yF(13477),
      tF = yF(2669),
      XF = yF(5620);
    let kF = null;
    var PF = yF(1343);
    let nF = null;
    const IF = 4;

    function DF(FF) {
      var LF, yF;
      let {
        popup: EF,
        placement: NF,
        closePopup: JF
      } = FF;
      const {
        t: fF
      } = (0, CF.H)(), {
        userContext: tF
      } = (0, vF.e)(), XF = (0, wF.h)(), kF = tF.getPlayerRanks().includes(ZF.f.rank), nF = (0, UF.useRef)(kF), [DF, WF] = (0, UF.useState)(rF.subscriptionsSold), KF = XF && (0, rF.subscriptionsSold)() && DF, cF = null !== (LF = EF.noteKey) && void 0 !== LF ? LF : XF ? function(FF) {
        return "homes" !== FF.benefit ? null : "rankBenefit:homeLockedTitle" === FF.titleKey ? "rankBenefit:homeLockedHint" : FF.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(EF) : null, mF = XF && (0, pF.e)(ZF.f.id, Date.now()), hF = (0, MF.i)(mF && KF), zF = (0, MF.g)(XF), BF = function(FF, LF) {
        return null === LF ? `rankBenefitPopup:${FF}` : `rankBenefitPopup:${FF}:${LF}`
      }(EF.benefit, NF), oF = XF ? KF || !mF ? "cancel" : "content" : "confirm";

      function sF() {
        const FF = uF.l.id;
        (0, gF.d)(JF, {
          productId: FF,
          logIn: (FF, LF) => {
            (0, RF.s)(EF.benefit, BF), (0, AF.i)(FF, LF)
          },
          source: BF,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: LF => {
            LF === HF.i.rankTierNotSold && (0, qF.c)(FF)
          }
        })
      }
      return (0, UF.useEffect)((() => {
        kF && !nF.current && JF(), nF.current = kF
      }), [kF, JF]), (0, PF.jsxs)(GF.l, {
        className: "RankBenefitPopup",
        title: EF.titleKey,
        subtitle: XF ? EF.textKey : null !== (yF = EF.textKeyNoPurchase) && void 0 !== yF ? yF : EF.textKey,
        textOpts: {
          title: EF.params,
          subtitle: EF.params
        },
        confirm: XF ? void 0 : {
          text: "general:ok",
          onClick: JF
        },
        padStartsOn: oF,
        cancel: XF ? {
          text: "rankBenefit:notNow",
          onClick: JF
        } : void 0,
        footer: XF && (0, PF.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            JF(), (0, RF.s)(EF.benefit, BF)
          },
          children: fF("rankBenefit:seeAllBenefits")
        }),
        children: [(0, PF.jsx)(aF.e, {
          className: "RankBenefitPopupLogo"
        }), EF.details && (0, PF.jsx)("ul", {
          className: VF()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: EF.details.length > IF
          }),
          children: EF.details.map((FF => (0, PF.jsx)("li", {
            children: FF
          }, FF)))
        }), cF && (0, PF.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: fF(cF, EF.params)
        }), XF && (0, PF.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, PF.jsx)(QF.d, {
            onOfferedChange: WF,
            gold: !0,
            source: BF,
            inPopup: !0,
            lapsed: EF.lapsed,
            prefetch: !0
          }), hF && (0, PF.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, PF.jsx)(MF.d, {
              days: uF.l.product.days,
              price: uF.l.price,
              onClick: sF
            })
          }), mF && !hF && (0, PF.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, PF.jsxs)(bF.e, {
              className: VF()({
                GemSalientB: zF
              }),
              padDefaultFocus: "content" === oF,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: sF,
              children: [(0, PF.jsx)("span", {
                className: "StoreCtaLabel",
                children: fF("store:buyDays", {
                  days: uF.l.product.days
                })
              }), (0, PF.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, PF.jsx)(eF.j, {
                  amount: uF.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function WF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const yF = function(FF, LF, yF) {
        return null !== LF || FF.onlyWhereSold && !yF() ? void 0 !== FF.limitLine && LF !== FF.benefit ? {
          kind: "line",
          line: FF.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(FF, nF, wF.d);
      if ("open" !== yF.kind) return void("line" === yF.kind && function(FF) {
        var LF;
        XF.d.addMessage({
          content: [FF]
        });
        const yF = null !== (LF = tF.c.get("middleTextLower")) && void 0 !== LF ? LF : "";
        let EF = yF;
        null !== kF && (clearTimeout(kF.timer), yF === kF.line && (EF = kF.replaced)), tF.c.apply({
          middleTextLower: FF
        });
        const VF = setTimeout((() => {
          kF = null, tF.c.get("middleTextLower") === FF && tF.c.apply({
            middleTextLower: EF
          })
        }), fF.d);
        kF = {
          line: FF,
          replaced: EF,
          timer: VF
        }
      }(yF.line));
      nF = FF.benefit, (0, NF.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: FF.benefit
      });
      JF.NotificationProvider.showCustomPopup({
        body: yF => (0, PF.jsx)(DF, {
          popup: FF,
          placement: LF,
          closePopup: yF
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        nF = null
      }))
    }
  },
  13472: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF
    });
    var EF = yF(1965),
      VF = yF(1591),
      UF = yF(1789),
      ZF = yF(4648),
      pF = yF(4706),
      uF = yF(4870);
    let HF = !1;

    function NF(FF, LF) {
      HF ? FF() : ((0, VF.x)(LF.pointerKey), FF(), async function(FF) {
        let {
          productId: LF,
          logIn: yF,
          source: NF,
          doneValue: rF,
          pointerKey: AF,
          failedPointerKey: CF,
          onRefused: JF
        } = FF;
        HF = !0;
        try {
          const FF = await (0, pF.i)(LF, null, yF, NF);
          if (!FF) return;
          const VF = await ZF.premiumCurrencyWalletStore.purchase(LF, null, FF, NF);
          if (null !== VF) return null === JF || void 0 === JF || JF(VF), void UF.NotificationProvider.showAlertPopup({
            title: VF,
            confirmText: "general:ok",
            unlockPointerKey: CF
          });
          (0, EF.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: rF
          }), (0, uF.d)(LF)
        } finally {
          HF = !1, (0, VF.v)(AF)
        }
      }(LF))
    }
  },
  13477: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      d: () => ZF,
      g: () => EF
    });
    const EF = "Plugin|RankBenefits|Popup",
      VF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      UF = 32,
      ZF = 4e3,
      pF = 200;

    function uF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const {
        benefit: LF,
        titleKey: yF,
        textKey: EF,
        params: ZF,
        lapsed: uF,
        textKeyNoPurchase: HF,
        details: NF,
        noteKey: rF,
        onlyWhereSold: AF,
        limitLine: CF
      } = FF;
      if (JF = LF, !VF.includes(JF) || "string" !== typeof yF || "string" !== typeof EF || "boolean" !== typeof uF) return null;
      var JF;
      const GF = {};
      if ("object" === typeof ZF && null !== ZF)
        for (const [VF, UF] of Object.entries(ZF)) "string" !== typeof UF && "number" !== typeof UF || (GF[VF] = UF);
      const eF = Array.isArray(NF) ? NF.filter((FF => "string" === typeof FF)).slice(0, UF) : [];
      return {
        benefit: LF,
        titleKey: yF,
        textKey: EF,
        params: GF,
        lapsed: uF,
        ..."string" === typeof HF ? {
          textKeyNoPurchase: HF
        } : {},
        ...eF.length > 0 ? {
          details: eF
        } : {},
        ..."string" === typeof rF ? {
          noteKey: rF
        } : {},
        ...!0 === AF ? {
          onlyWhereSold: AF
        } : {},
        ..."string" === typeof CF && "" !== CF ? {
          limitLine: CF.slice(0, pF)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);