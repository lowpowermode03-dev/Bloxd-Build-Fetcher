export const id = 266;
export const ids = [266, 267];
export const modules = {
  14261: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      openRankBenefitPopup: () => Jm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(436),
      Bm = Um(2068),
      Pm = Um(4859),
      Lm = Um(5421),
      Fm = Um(1972),
      hm = Um(2803),
      bm = Um(5626),
      am = Um(1471),
      km = Um(1814),
      Rm = Um(1820),
      lm = Um(4911),
      Im = Um(1946),
      Nm = Um(1376),
      sm = Um(6010),
      pm = Um(5910),
      Mm = Um(2794),
      Km = Um(2923),
      Qm = Um(4771),
      qm = Um(5610),
      cm = Um(14263),
      Xm = Um(14267),
      tm = Um(2727),
      jm = Um(3892);
    let Zm = null;
    var Cm = Um(1361);
    let nm = null;
    const om = 4;

    function zm(mm) {
      var Hm, Um;
      let {
        popup: dm,
        placement: Fm,
        closePopup: km
      } = mm;
      const {
        t: Xm
      } = (0, am.I)(), {
        userContext: tm
      } = (0, Nm.e)(), jm = (0, Mm.f)(), Zm = tm.getPlayerRanks().includes(Dm.d.rank), nm = (0, Am.useRef)(Zm), [zm, Jm] = (0, Am.useState)(hm.subscriptionsSold), um = jm && (0, hm.subscriptionsSold)() && zm, Tm = null !== (Hm = dm.noteKey) && void 0 !== Hm ? Hm : jm ? function(mm) {
        return "homes" !== mm.benefit ? null : "rankBenefit:homeLockedTitle" === mm.titleKey ? "rankBenefit:homeLockedHint" : mm.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(dm) : null, em = jm && (0, Bm.h)(Dm.d.id, Date.now()), Sm = (0, pm.h)(em && um), rm = (0, pm.f)(jm), gm = function(mm, Hm) {
        return null === Hm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${Hm}`
      }(dm.benefit, Fm), ym = jm ? um || !em ? "cancel" : "content" : "confirm";

      function Em() {
        const mm = Pm.f.id;
        (0, cm.c)(km, {
          productId: mm,
          logIn: (mm, Hm) => {
            (0, Qm.s)(dm.benefit, gm), (0, bm.f)(mm, Hm)
          },
          source: gm,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: Hm => {
            Hm === Lm.d.rankTierNotSold && (0, qm.d)(mm)
          }
        })
      }
      return (0, Am.useEffect)((() => {
        Zm && !nm.current && km(), nm.current = Zm
      }), [Zm, km]), (0, Cm.jsxs)(Rm.m, {
        className: "RankBenefitPopup",
        title: dm.titleKey,
        subtitle: jm ? dm.textKey : null !== (Um = dm.textKeyNoPurchase) && void 0 !== Um ? Um : dm.textKey,
        textOpts: {
          title: dm.params,
          subtitle: dm.params
        },
        confirm: jm ? void 0 : {
          text: "general:ok",
          onClick: km
        },
        padStartsOn: ym,
        cancel: jm ? {
          text: "rankBenefit:notNow",
          onClick: km
        } : void 0,
        footer: jm && (0, Cm.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            km(), (0, Qm.s)(dm.benefit, gm)
          },
          children: Xm("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Cm.jsx)(Km.b, {
          className: "RankBenefitPopupLogo"
        }), dm.details && (0, Cm.jsx)("ul", {
          className: xm()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: dm.details.length > om
          }),
          children: dm.details.map((mm => (0, Cm.jsx)("li", {
            children: mm
          }, mm)))
        }), Tm && (0, Cm.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Xm(Tm, dm.params)
        }), jm && (0, Cm.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Cm.jsx)(sm.d, {
            onOfferedChange: Jm,
            gold: !0,
            source: gm,
            inPopup: !0,
            lapsed: dm.lapsed,
            prefetch: !0
          }), Sm && (0, Cm.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Cm.jsx)(pm.e, {
              days: Pm.f.product.days,
              price: Pm.f.price,
              onClick: Em
            })
          }), em && !Sm && (0, Cm.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Cm.jsxs)(Im.e, {
              className: xm()({
                GemSalientB: rm
              }),
              padDefaultFocus: "content" === ym,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Em,
              children: [(0, Cm.jsx)("span", {
                className: "StoreCtaLabel",
                children: Xm("store:buyDays", {
                  days: Pm.f.product.days
                })
              }), (0, Cm.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Cm.jsx)(lm.d, {
                  amount: Pm.f.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Jm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Um = function(mm, Hm, Um) {
        return null !== Hm || mm.onlyWhereSold && !Um() ? void 0 !== mm.limitLine && Hm !== mm.benefit ? {
          kind: "line",
          line: mm.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(mm, nm, Mm.c);
      if ("open" !== Um.kind) return void("line" === Um.kind && function(mm) {
        var Hm;
        jm.b.addMessage({
          content: [mm]
        });
        const Um = null !== (Hm = tm.c.get("middleTextLower")) && void 0 !== Hm ? Hm : "";
        let dm = Um;
        null !== Zm && (clearTimeout(Zm.timer), Um === Zm.line && (dm = Zm.replaced)), tm.c.apply({
          middleTextLower: mm
        });
        const xm = setTimeout((() => {
          Zm = null, tm.c.get("middleTextLower") === mm && tm.c.apply({
            middleTextLower: dm
          })
        }), Xm.f);
        Zm = {
          line: mm,
          replaced: dm,
          timer: xm
        }
      }(Um.line));
      nm = mm.benefit, (0, Fm.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: mm.benefit
      });
      km.NotificationProvider.showCustomPopup({
        body: Um => (0, Cm.jsx)(zm, {
          popup: mm,
          placement: Hm,
          closePopup: Um
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        nm = null
      }))
    }
  },
  14263: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm
    });
    var dm = Um(1972),
      xm = Um(1592),
      Am = Um(1814),
      Dm = Um(5352),
      Bm = Um(5423),
      Pm = Um(5619);
    let Lm = !1;

    function Fm(mm, Hm) {
      Lm ? mm() : ((0, xm.x)(Hm.pointerKey), mm(), async function(mm) {
        let {
          productId: Hm,
          logIn: Um,
          source: Fm,
          doneValue: hm,
          pointerKey: bm,
          failedPointerKey: am,
          onRefused: km
        } = mm;
        Lm = !0;
        try {
          const mm = await (0, Bm.g)(Hm, null, Um, Fm);
          if (!mm) return;
          const xm = await Dm.premiumCurrencyWalletStore.purchase(Hm, null, mm, Fm);
          if (null !== xm) return null === km || void 0 === km || km(xm), void Am.NotificationProvider.showAlertPopup({
            title: xm,
            confirmText: "general:ok",
            unlockPointerKey: am
          });
          (0, dm.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: hm
          }), (0, Pm.b)(Hm)
        } finally {
          Lm = !1, (0, xm.u)(bm)
        }
      }(Hm))
    }
  },
  14267: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Dm,
      g: () => dm
    });
    const dm = "Plugin|RankBenefits|Popup",
      xm = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Am = 32,
      Dm = 4e3,
      Bm = 200;

    function Pm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const {
        benefit: Hm,
        titleKey: Um,
        textKey: dm,
        params: Dm,
        lapsed: Pm,
        textKeyNoPurchase: Lm,
        details: Fm,
        noteKey: hm,
        onlyWhereSold: bm,
        limitLine: am
      } = mm;
      if (km = Hm, !xm.includes(km) || "string" !== typeof Um || "string" !== typeof dm || "boolean" !== typeof Pm) return null;
      var km;
      const Rm = {};
      if ("object" === typeof Dm && null !== Dm)
        for (const [xm, Am] of Object.entries(Dm)) "string" !== typeof Am && "number" !== typeof Am || (Rm[xm] = Am);
      const lm = Array.isArray(Fm) ? Fm.filter((mm => "string" === typeof mm)).slice(0, Am) : [];
      return {
        benefit: Hm,
        titleKey: Um,
        textKey: dm,
        params: Rm,
        lapsed: Pm,
        ..."string" === typeof Lm ? {
          textKeyNoPurchase: Lm
        } : {},
        ...lm.length > 0 ? {
          details: lm
        } : {},
        ..."string" === typeof hm ? {
          noteKey: hm
        } : {},
        ...!0 === bm ? {
          onlyWhereSold: bm
        } : {},
        ..."string" === typeof am && "" !== am ? {
          limitLine: am.slice(0, Bm)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);