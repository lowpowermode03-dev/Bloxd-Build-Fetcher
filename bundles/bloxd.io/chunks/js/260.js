export const id = 260;
export const ids = [260, 261];
export const modules = {
  13487: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      openRankBenefitPopup: () => Ek
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(711),
      Hk = Gk(2031),
      Jk = Gk(4143),
      dk = Gk(4719),
      Zk = Gk(1935),
      jk = Gk(2672),
      Mk = Gk(4915),
      nk = Gk(1424),
      ek = Gk(1757),
      Xk = Gk(1762),
      Uk = Gk(4204),
      gk = Gk(1913),
      lk = Gk(1355),
      pk = Gk(5334),
      qk = Gk(5267),
      Ck = Gk(2664),
      Rk = Gk(2786),
      Pk = Gk(3942),
      Lk = Gk(4904),
      ik = Gk(13496),
      Ik = Gk(13502),
      Tk = Gk(2600),
      vk = Gk(5647);
    let Sk = null;
    var uk = Gk(1322);
    let Dk = null;
    const ak = 4;

    function wk(kk) {
      var mk, Gk;
      let {
        popup: Qk,
        placement: Zk,
        closePopup: ek
      } = kk;
      const {
        t: Ik
      } = (0, nk.F)(), {
        userContext: Tk
      } = (0, lk.b)(), vk = (0, Ck.e)(), Sk = Tk.getPlayerRanks().includes(xk.f.rank), Dk = (0, ck.useRef)(Sk), [wk, Ek] = (0, ck.useState)(jk.subscriptionsSold), Yk = vk && (0, jk.subscriptionsSold)() && wk, Ok = null !== (mk = Qk.noteKey) && void 0 !== mk ? mk : vk ? function(kk) {
        return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Qk) : null, Kk = vk && (0, Hk.h)(xk.f.id, Date.now()), bk = (0, qk.g)(Kk && Yk), tk = (0, qk.f)(vk), Bk = function(kk, mk) {
        return null === mk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${mk}`
      }(Qk.benefit, Zk), Nk = vk ? Yk || !Kk ? "cancel" : "content" : "confirm";

      function Wk() {
        const kk = Jk.g.id;
        (0, ik.c)(ek, {
          productId: kk,
          logIn: (kk, mk) => {
            (0, Pk.u)(Qk.benefit, Bk), (0, Mk.f)(kk, mk)
          },
          source: Bk,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: mk => {
            mk === dk.g.rankTierNotSold && (0, Lk.d)(kk)
          }
        })
      }
      return (0, ck.useEffect)((() => {
        Sk && !Dk.current && ek(), Dk.current = Sk
      }), [Sk, ek]), (0, uk.jsxs)(Xk.k, {
        className: "RankBenefitPopup",
        title: Qk.titleKey,
        subtitle: vk ? Qk.textKey : null !== (Gk = Qk.textKeyNoPurchase) && void 0 !== Gk ? Gk : Qk.textKey,
        textOpts: {
          title: Qk.params,
          subtitle: Qk.params
        },
        confirm: vk ? void 0 : {
          text: "general:ok",
          onClick: ek
        },
        padStartsOn: Nk,
        cancel: vk ? {
          text: "rankBenefit:notNow",
          onClick: ek
        } : void 0,
        footer: vk && (0, uk.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            ek(), (0, Pk.u)(Qk.benefit, Bk)
          },
          children: Ik("rankBenefit:seeAllBenefits")
        }),
        children: [(0, uk.jsx)(Rk.d, {
          className: "RankBenefitPopupLogo"
        }), Qk.details && (0, uk.jsx)("ul", {
          className: hk()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Qk.details.length > ak
          }),
          children: Qk.details.map((kk => (0, uk.jsx)("li", {
            children: kk
          }, kk)))
        }), Ok && (0, uk.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Ik(Ok, Qk.params)
        }), vk && (0, uk.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, uk.jsx)(pk.b, {
            onOfferedChange: Ek,
            gold: !0,
            source: Bk,
            inPopup: !0,
            lapsed: Qk.lapsed,
            prefetch: !0
          }), bk && (0, uk.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, uk.jsx)(qk.c, {
              days: Jk.g.product.days,
              price: Jk.g.price,
              onClick: Wk
            })
          }), Kk && !bk && (0, uk.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, uk.jsxs)(gk.f, {
              className: hk()({
                GemSalientB: tk
              }),
              padDefaultFocus: "content" === Nk,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Wk,
              children: [(0, uk.jsx)("span", {
                className: "StoreCtaLabel",
                children: Ik("store:buyDays", {
                  days: Jk.g.product.days
                })
              }), (0, uk.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, uk.jsx)(Uk.f, {
                  amount: Jk.g.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Ek(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Gk = function(kk, mk, Gk) {
        return null !== mk || kk.onlyWhereSold && !Gk() ? void 0 !== kk.limitLine && mk !== kk.benefit ? {
          kind: "line",
          line: kk.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(kk, Dk, Ck.c);
      if ("open" !== Gk.kind) return void("line" === Gk.kind && function(kk) {
        var mk;
        vk.d.addMessage({
          content: [kk]
        });
        const Gk = null !== (mk = Tk.c.get("middleTextLower")) && void 0 !== mk ? mk : "";
        let Qk = Gk;
        null !== Sk && (clearTimeout(Sk.timer), Gk === Sk.line && (Qk = Sk.replaced)), Tk.c.apply({
          middleTextLower: kk
        });
        const hk = setTimeout((() => {
          Sk = null, Tk.c.get("middleTextLower") === kk && Tk.c.apply({
            middleTextLower: Qk
          })
        }), Ik.e);
        Sk = {
          line: kk,
          replaced: Qk,
          timer: hk
        }
      }(Gk.line));
      Dk = kk.benefit, (0, Zk.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: kk.benefit
      });
      ek.NotificationProvider.showCustomPopup({
        body: Gk => (0, uk.jsx)(wk, {
          popup: kk,
          placement: mk,
          closePopup: Gk
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Dk = null
      }))
    }
  },
  13496: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk
    });
    var Qk = Gk(1935),
      hk = Gk(1542),
      ck = Gk(1757),
      xk = Gk(4650),
      Hk = Gk(4726),
      Jk = Gk(4910);
    let dk = !1;

    function Zk(kk, mk) {
      dk ? kk() : ((0, hk.C)(mk.pointerKey), kk(), async function(kk) {
        let {
          productId: mk,
          logIn: Gk,
          source: Zk,
          doneValue: jk,
          pointerKey: Mk,
          failedPointerKey: nk,
          onRefused: ek
        } = kk;
        dk = !0;
        try {
          const kk = await (0, Hk.f)(mk, null, Gk, Zk);
          if (!kk) return;
          const hk = await xk.premiumCurrencyWalletStore.purchase(mk, null, kk, Zk);
          if (null !== hk) return null === ek || void 0 === ek || ek(hk), void ck.NotificationProvider.showAlertPopup({
            title: hk,
            confirmText: "general:ok",
            unlockPointerKey: nk
          });
          (0, Qk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: jk
          }), (0, Jk.d)(mk)
        } finally {
          dk = !1, (0, hk.y)(Mk)
        }
      }(mk))
    }
  },
  13502: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      e: () => xk,
      f: () => Qk
    });
    const Qk = "Plugin|RankBenefits|Popup",
      hk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ck = 32,
      xk = 4e3,
      Hk = 200;

    function Jk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: mk,
        titleKey: Gk,
        textKey: Qk,
        params: xk,
        lapsed: Jk,
        textKeyNoPurchase: dk,
        details: Zk,
        noteKey: jk,
        onlyWhereSold: Mk,
        limitLine: nk
      } = kk;
      if (ek = mk, !hk.includes(ek) || "string" !== typeof Gk || "string" !== typeof Qk || "boolean" !== typeof Jk) return null;
      var ek;
      const Xk = {};
      if ("object" === typeof xk && null !== xk)
        for (const [hk, ck] of Object.entries(xk)) "string" !== typeof ck && "number" !== typeof ck || (Xk[hk] = ck);
      const Uk = Array.isArray(Zk) ? Zk.filter((kk => "string" === typeof kk)).slice(0, ck) : [];
      return {
        benefit: mk,
        titleKey: Gk,
        textKey: Qk,
        params: Xk,
        lapsed: Jk,
        ..."string" === typeof dk ? {
          textKeyNoPurchase: dk
        } : {},
        ...Uk.length > 0 ? {
          details: Uk
        } : {},
        ..."string" === typeof jk ? {
          noteKey: jk
        } : {},
        ...!0 === Mk ? {
          onlyWhereSold: Mk
        } : {},
        ..."string" === typeof nk && "" !== nk ? {
          limitLine: nk.slice(0, Hk)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);