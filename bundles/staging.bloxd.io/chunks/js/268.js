export const id = 268;
export const ids = [268, 269];
export const modules = {
  14299: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      openRankBenefitPopup: () => JD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(398),
      vD = aD(2138),
      nD = aD(4849),
      sD = aD(5510),
      ID = aD(2040),
      uD = aD(2852),
      yD = aD(5756),
      SD = aD(1522),
      CD = aD(1870),
      FD = aD(1877),
      jD = aD(4904),
      VD = aD(2012),
      eD = aD(1454),
      bD = aD(6124),
      WD = aD(6043),
      wD = aD(2849),
      MD = aD(2935),
      AD = aD(4737),
      PD = aD(5741),
      ND = aD(14303),
      GD = aD(14312),
      tD = aD(2797),
      KD = aD(3933);
    let HD = null;
    var QD = aD(1435);
    let rD = null;
    const qD = 4;

    function BD(DD) {
      var ED, aD;
      let {
        popup: cD,
        placement: ID,
        closePopup: CD
      } = DD;
      const {
        t: GD
      } = (0, SD.H)(), {
        userContext: tD
      } = (0, eD.d)(), KD = (0, wD.i)(), HD = tD.getPlayerRanks().includes(TD.f.rank), rD = (0, kD.useRef)(HD), [BD, JD] = (0, kD.useState)(uD.subscriptionsSold), RD = KD && (0, uD.subscriptionsSold)() && BD, XD = null !== (ED = cD.noteKey) && void 0 !== ED ? ED : KD ? function(DD) {
        return "homes" !== DD.benefit ? null : "rankBenefit:homeLockedTitle" === DD.titleKey ? "rankBenefit:homeLockedHint" : DD.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(cD) : null, oD = KD && (0, vD.d)(TD.f.id, Date.now()), LD = (0, WD.l)(oD && RD), xD = (0, WD.i)(KD), iD = function(DD, ED) {
        return null === ED ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${ED}`
      }(cD.benefit, ID), zD = KD ? RD || !oD ? "cancel" : "content" : "confirm";

      function fD() {
        const DD = nD.k.id;
        (0, ND.e)(CD, {
          productId: DD,
          logIn: (DD, ED) => {
            (0, AD.t)(cD.benefit, iD), (0, yD.h)(DD, ED)
          },
          source: iD,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: ED => {
            ED === sD.h.rankTierNotSold && (0, PD.c)(DD)
          }
        })
      }
      return (0, kD.useEffect)((() => {
        HD && !rD.current && CD(), rD.current = HD
      }), [HD, CD]), (0, QD.jsxs)(FD.k, {
        className: "RankBenefitPopup",
        title: cD.titleKey,
        subtitle: KD ? cD.textKey : null !== (aD = cD.textKeyNoPurchase) && void 0 !== aD ? aD : cD.textKey,
        textOpts: {
          title: cD.params,
          subtitle: cD.params
        },
        confirm: KD ? void 0 : {
          text: "general:ok",
          onClick: CD
        },
        padStartsOn: zD,
        cancel: KD ? {
          text: "rankBenefit:notNow",
          onClick: CD
        } : void 0,
        footer: KD && (0, QD.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            CD(), (0, AD.t)(cD.benefit, iD)
          },
          children: GD("rankBenefit:seeAllBenefits")
        }),
        children: [(0, QD.jsx)(MD.e, {
          className: "RankBenefitPopupLogo"
        }), cD.details && (0, QD.jsx)("ul", {
          className: mD()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: cD.details.length > qD
          }),
          children: cD.details.map((DD => (0, QD.jsx)("li", {
            children: DD
          }, DD)))
        }), XD && (0, QD.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: GD(XD, cD.params)
        }), KD && (0, QD.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, QD.jsx)(bD.b, {
            onOfferedChange: JD,
            gold: !0,
            source: iD,
            inPopup: !0,
            lapsed: cD.lapsed,
            prefetch: !0
          }), LD && (0, QD.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, QD.jsx)(WD.e, {
              days: nD.k.product.days,
              price: nD.k.price,
              onClick: fD
            })
          }), oD && !LD && (0, QD.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, QD.jsxs)(VD.i, {
              className: mD()({
                GemSalientB: xD
              }),
              padDefaultFocus: "content" === zD,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: fD,
              children: [(0, QD.jsx)("span", {
                className: "StoreCtaLabel",
                children: GD("store:buyDays", {
                  days: nD.k.product.days
                })
              }), (0, QD.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, QD.jsx)(jD.f, {
                  amount: nD.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function JD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aD = function(DD, ED, aD) {
        return null !== ED || DD.onlyWhereSold && !aD() ? void 0 !== DD.limitLine && ED !== DD.benefit ? {
          kind: "line",
          line: DD.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(DD, rD, wD.e);
      if ("open" !== aD.kind) return void("line" === aD.kind && function(DD) {
        var ED;
        KD.d.addMessage({
          content: [DD]
        });
        const aD = null !== (ED = tD.e.get("middleTextLower")) && void 0 !== ED ? ED : "";
        let cD = aD;
        null !== HD && (clearTimeout(HD.timer), aD === HD.line && (cD = HD.replaced)), tD.e.apply({
          middleTextLower: DD
        });
        const mD = setTimeout((() => {
          HD = null, tD.e.get("middleTextLower") === DD && tD.e.apply({
            middleTextLower: cD
          })
        }), GD.d);
        HD = {
          line: DD,
          replaced: cD,
          timer: mD
        }
      }(aD.line));
      rD = DD.benefit, (0, ID.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: DD.benefit
      });
      CD.NotificationProvider.showCustomPopup({
        body: aD => (0, QD.jsx)(BD, {
          popup: DD,
          placement: ED,
          closePopup: aD
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        rD = null
      }))
    }
  },
  14303: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID
    });
    var cD = aD(2040),
      mD = aD(1645),
      kD = aD(1870),
      TD = aD(5435),
      vD = aD(5518),
      nD = aD(5748);
    let sD = !1;

    function ID(DD, ED) {
      sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
        let {
          productId: ED,
          logIn: aD,
          source: ID,
          doneValue: uD,
          pointerKey: yD,
          failedPointerKey: SD,
          onRefused: CD
        } = DD;
        sD = !0;
        try {
          const DD = await (0, vD.g)(ED, null, aD, ID);
          if (!DD) return;
          const mD = await TD.premiumCurrencyWalletStore.purchase(ED, null, DD, ID);
          if (null !== mD) return null === CD || void 0 === CD || CD(mD), void kD.NotificationProvider.showAlertPopup({
            title: mD,
            confirmText: "general:ok",
            unlockPointerKey: SD
          });
          (0, cD.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: uD
          }), (0, nD.e)(ED)
        } finally {
          sD = !1, (0, mD.s)(yD)
        }
      }(ED))
    }
  },
  14312: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      d: () => TD,
      f: () => cD
    });
    const cD = "Plugin|RankBenefits|Popup",
      mD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      kD = 32,
      TD = 4e3,
      vD = 200;

    function nD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const {
        benefit: ED,
        titleKey: aD,
        textKey: cD,
        params: TD,
        lapsed: nD,
        textKeyNoPurchase: sD,
        details: ID,
        noteKey: uD,
        onlyWhereSold: yD,
        limitLine: SD
      } = DD;
      if (CD = ED, !mD.includes(CD) || "string" !== typeof aD || "string" !== typeof cD || "boolean" !== typeof nD) return null;
      var CD;
      const FD = {};
      if ("object" === typeof TD && null !== TD)
        for (const [mD, kD] of Object.entries(TD)) "string" !== typeof kD && "number" !== typeof kD || (FD[mD] = kD);
      const jD = Array.isArray(ID) ? ID.filter((DD => "string" === typeof DD)).slice(0, kD) : [];
      return {
        benefit: ED,
        titleKey: aD,
        textKey: cD,
        params: FD,
        lapsed: nD,
        ..."string" === typeof sD ? {
          textKeyNoPurchase: sD
        } : {},
        ...jD.length > 0 ? {
          details: jD
        } : {},
        ..."string" === typeof uD ? {
          noteKey: uD
        } : {},
        ...!0 === yD ? {
          onlyWhereSold: yD
        } : {},
        ..."string" === typeof SD && "" !== SD ? {
          limitLine: SD.slice(0, vD)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);