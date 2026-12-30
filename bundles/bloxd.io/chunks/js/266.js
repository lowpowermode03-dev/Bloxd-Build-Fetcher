export const id = 266;
export const ids = [266, 267];
export const modules = {
  14434: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      openRankBenefitPopup: () => dK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(400),
      VK = iK(2086),
      rK = iK(4894),
      QK = iK(5533),
      WK = iK(2004),
      UK = iK(2836),
      vK = iK(5733),
      sK = iK(1496),
      jK = iK(1854),
      tK = iK(1856),
      RK = iK(4942),
      cK = iK(1974),
      PK = iK(1397),
      uK = iK(6070),
      YK = iK(5977),
      qK = iK(2833),
      gK = iK(2938),
      IK = iK(4794),
      LK = iK(5721),
      HK = iK(14436),
      hK = iK(14438),
      NK = iK(2765),
      bK = iK(3886);
    let CK = null;
    var DK = iK(1368);
    let JK = null;
    const MK = 4;

    function OK(KK) {
      var wK, iK;
      let {
        popup: pK,
        placement: WK,
        closePopup: jK
      } = KK;
      const {
        t: hK
      } = (0, sK.C)(), {
        userContext: NK
      } = (0, PK.c)(), bK = (0, qK.f)(), CK = NK.getPlayerRanks().includes(XK.f.rank), JK = (0, AK.useRef)(CK), [OK, dK] = (0, AK.useState)(UK.subscriptionsSold), fK = bK && (0, UK.subscriptionsSold)() && OK, eK = null !== (wK = pK.noteKey) && void 0 !== wK ? wK : bK ? function(KK) {
        return "homes" !== KK.benefit ? null : "rankBenefit:homeLockedTitle" === KK.titleKey ? "rankBenefit:homeLockedHint" : KK.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(pK) : null, oK = bK && (0, VK.f)(XK.f.id, Date.now()), FK = (0, YK.f)(oK && fK), ZK = (0, YK.e)(bK), xK = function(KK, wK) {
        return null === wK ? `rankBenefitPopup:${KK}` : `rankBenefitPopup:${KK}:${wK}`
      }(pK.benefit, WK), yK = bK ? fK || !oK ? "cancel" : "content" : "confirm";

      function zK() {
        const KK = rK.k.id;
        (0, HK.b)(jK, {
          productId: KK,
          logIn: (KK, wK) => {
            (0, IK.v)(pK.benefit, xK), (0, vK.c)(KK, wK)
          },
          source: xK,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: wK => {
            wK === QK.d.rankTierNotSold && (0, LK.b)(KK)
          }
        })
      }
      return (0, AK.useEffect)((() => {
        CK && !JK.current && jK(), JK.current = CK
      }), [CK, jK]), (0, DK.jsxs)(tK.j, {
        className: "RankBenefitPopup",
        title: pK.titleKey,
        subtitle: bK ? pK.textKey : null !== (iK = pK.textKeyNoPurchase) && void 0 !== iK ? iK : pK.textKey,
        textOpts: {
          title: pK.params,
          subtitle: pK.params
        },
        confirm: bK ? void 0 : {
          text: "general:ok",
          onClick: jK
        },
        padStartsOn: yK,
        cancel: bK ? {
          text: "rankBenefit:notNow",
          onClick: jK
        } : void 0,
        footer: bK && (0, DK.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            jK(), (0, IK.v)(pK.benefit, xK)
          },
          children: hK("rankBenefit:seeAllBenefits")
        }),
        children: [(0, DK.jsx)(gK.c, {
          className: "RankBenefitPopupLogo"
        }), pK.details && (0, DK.jsx)("ul", {
          className: aK()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: pK.details.length > MK
          }),
          children: pK.details.map((KK => (0, DK.jsx)("li", {
            children: KK
          }, KK)))
        }), eK && (0, DK.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: hK(eK, pK.params)
        }), bK && (0, DK.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, DK.jsx)(uK.b, {
            onOfferedChange: dK,
            gold: !0,
            source: xK,
            inPopup: !0,
            lapsed: pK.lapsed,
            prefetch: !0
          }), FK && (0, DK.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, DK.jsx)(YK.d, {
              days: rK.k.product.days,
              price: rK.k.price,
              onClick: zK
            })
          }), oK && !FK && (0, DK.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, DK.jsxs)(cK.h, {
              className: aK()({
                GemSalientB: ZK
              }),
              padDefaultFocus: "content" === yK,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: zK,
              children: [(0, DK.jsx)("span", {
                className: "StoreCtaLabel",
                children: hK("store:buyDays", {
                  days: rK.k.product.days
                })
              }), (0, DK.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, DK.jsx)(RK.k, {
                  amount: rK.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function dK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iK = function(KK, wK, iK) {
        return null !== wK || KK.onlyWhereSold && !iK() ? void 0 !== KK.limitLine && wK !== KK.benefit ? {
          kind: "line",
          line: KK.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(KK, JK, qK.d);
      if ("open" !== iK.kind) return void("line" === iK.kind && function(KK) {
        var wK;
        bK.d.addMessage({
          content: [KK]
        });
        const iK = null !== (wK = NK.e.get("middleTextLower")) && void 0 !== wK ? wK : "";
        let pK = iK;
        null !== CK && (clearTimeout(CK.timer), iK === CK.line && (pK = CK.replaced)), NK.e.apply({
          middleTextLower: KK
        });
        const aK = setTimeout((() => {
          CK = null, NK.e.get("middleTextLower") === KK && NK.e.apply({
            middleTextLower: pK
          })
        }), hK.h);
        CK = {
          line: KK,
          replaced: pK,
          timer: aK
        }
      }(iK.line));
      JK = KK.benefit, (0, WK.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: KK.benefit
      });
      jK.NotificationProvider.showCustomPopup({
        body: iK => (0, DK.jsx)(OK, {
          popup: KK,
          placement: wK,
          closePopup: iK
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        JK = null
      }))
    }
  },
  14436: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK
    });
    var pK = iK(2004),
      aK = iK(1610),
      AK = iK(1854),
      XK = iK(5454),
      VK = iK(5535),
      rK = iK(5730);
    let QK = !1;

    function WK(KK, wK) {
      QK ? KK() : ((0, aK.w)(wK.pointerKey), KK(), async function(KK) {
        let {
          productId: wK,
          logIn: iK,
          source: WK,
          doneValue: UK,
          pointerKey: vK,
          failedPointerKey: sK,
          onRefused: jK
        } = KK;
        QK = !0;
        try {
          const KK = await (0, VK.f)(wK, null, iK, WK);
          if (!KK) return;
          const aK = await XK.premiumCurrencyWalletStore.purchase(wK, null, KK, WK);
          if (null !== aK) return null === jK || void 0 === jK || jK(aK), void AK.NotificationProvider.showAlertPopup({
            title: aK,
            confirmText: "general:ok",
            unlockPointerKey: sK
          });
          (0, pK.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: UK
          }), (0, rK.e)(wK)
        } finally {
          QK = !1, (0, aK.s)(vK)
        }
      }(wK))
    }
  },
  14438: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      h: () => XK,
      j: () => pK
    });
    const pK = "Plugin|RankBenefits|Popup",
      aK = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      AK = 32,
      XK = 4e3,
      VK = 200;

    function rK(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const {
        benefit: wK,
        titleKey: iK,
        textKey: pK,
        params: XK,
        lapsed: rK,
        textKeyNoPurchase: QK,
        details: WK,
        noteKey: UK,
        onlyWhereSold: vK,
        limitLine: sK
      } = KK;
      if (jK = wK, !aK.includes(jK) || "string" !== typeof iK || "string" !== typeof pK || "boolean" !== typeof rK) return null;
      var jK;
      const tK = {};
      if ("object" === typeof XK && null !== XK)
        for (const [aK, AK] of Object.entries(XK)) "string" !== typeof AK && "number" !== typeof AK || (tK[aK] = AK);
      const RK = Array.isArray(WK) ? WK.filter((KK => "string" === typeof KK)).slice(0, AK) : [];
      return {
        benefit: wK,
        titleKey: iK,
        textKey: pK,
        params: tK,
        lapsed: rK,
        ..."string" === typeof QK ? {
          textKeyNoPurchase: QK
        } : {},
        ...RK.length > 0 ? {
          details: RK
        } : {},
        ..."string" === typeof UK ? {
          noteKey: UK
        } : {},
        ...!0 === vK ? {
          onlyWhereSold: vK
        } : {},
        ..."string" === typeof sK && "" !== sK ? {
          limitLine: sK.slice(0, VK)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);