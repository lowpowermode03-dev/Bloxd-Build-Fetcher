export const id = 398;
export const ids = [398];
export const modules = {
  66526: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      WorldCodeAiOutOfUsage: () => Sm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1934),
      Ym = Qm(2895),
      cm = Qm(1577),
      Km = Qm(1391),
      ym = Qm(1835),
      em = Qm(55395),
      Fm = Qm(55391),
      bm = Qm(1994),
      Vm = Qm(1397),
      Dm = Qm(5522);
    const um = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(mm, xm) {
        const Qm = await Vm.userContextManager.getCurrentUserContext(),
          am = this.unanswered.get(Qm.whamm),
          Xm = (null === am || void 0 === am ? void 0 : am.gems) === mm && am.usagePointsPerGem === xm ? am : {
            purchaseId: crypto.randomUUID(),
            gems: mm,
            usagePointsPerGem: xm
          };
        let Om;
        this.unanswered.set(Qm.whamm, Xm);
        try {
          Om = await bm.b.makeSocialApiRequest("/social/super-bot-xd/top-up", Qm, Xm, {
            retries: 2
          })
        } catch (nm) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", nm), Om = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Om.outcome && "unreachable" !== Om.outcome && this.unanswered.get(Qm.whamm) === Xm && this.unanswered.delete(Qm.whamm), Om.outcome) {
          case "toppedUp": {
            Dm.premiumCurrencyWalletStore.refresh();
            const mm = await em.$.refresh({
              fresh: !0
            });
            return {
              ...Om,
              usageLeft: null === mm ? null : (0, em.X)(mm)
            }
          }
          case "notEnoughGems":
            await Dm.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await em.$.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Dm.premiumCurrencyWalletStore.refresh(), em.$.refresh()
        }
        return Om
      }
    };
    var Pm = Qm(55420),
      tm = Qm(2307),
      Jm = Qm(4998),
      Am = Qm(1375);
    const Zm = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function km(mm) {
      let {
        title: xm,
        typedGems: Qm,
        usagePointsPerGem: Xm,
        topUp: Ym,
        extraButtons: cm,
        onToppedUp: Km,
        onNotEnoughGems: ym
      } = mm;
      const {
        t: em
      } = (0, nm.A)(), bm = (0, Dm.usePremiumCurrencyBalance)(!0), Vm = (0, am.useRef)(null), [um, Pm] = (0, am.useState)(null === Qm ? null : String(Qm)), km = null !== um && void 0 !== um ? um : String(function(mm) {
        return Math.max(Fm.i, Math.min(100, null !== mm && void 0 !== mm ? mm : 100))
      }(bm));
      (0, am.useEffect)((() => {
        null === um && null !== bm && null !== Vm.current && (Vm.current.value = km, Pm(km))
      }), [um, bm, km]);
      const [om, Sm] = (0, am.useState)(!1), [Tm, rm] = (0, am.useState)(null), dm = function(mm) {
        return /^\d+$/.test(mm.trim()) ? Number(mm.trim()) : 0
      }(km), sm = dm < Fm.i, Gm = async () => {
        if (sm || null === Xm || om) return;
        Sm(!0), rm(null), Pm(km);
        const mm = await Ym.buy(dm, Xm);
        switch (Sm(!1), mm.outcome) {
          case "toppedUp":
            return void Km(mm.usageLeft);
          case "notEnoughGems":
            return void ym(dm);
          default:
            rm(mm.outcome)
        }
      };
      return (0, Am.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Am.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Am.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: xm
          }), (0, Am.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [em("superBotXdTopUp:youHave"), " ", (0, Am.jsx)(Jm.j, {
              className: "WorldCodeAiGemAmount",
              amount: bm
            })]
          })]
        }), (0, Am.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Am.jsx)(Jm.l, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Am.jsx)(tm.b, {
            domRef: Vm,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: km,
            ariaLabel: em("superBotXdTopUp:gemsToSpend"),
            onValueChange: mm => {
              Pm(mm), rm(null)
            },
            onEnter: () => {
              Gm()
            }
          }), null !== Xm && (0, Am.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: em("superBotXdTopUp:usagePreview", {
              usage: (fm = dm * Xm, (Math.round(100 * fm) / 100).toLocaleString())
            })
          })]
        }), (0, Am.jsx)("div", {
          className: Om()("WorldCodeAiTopUpRule", sm && "WorldCodeAiTopUpRule-warning"),
          children: em("superBotXdTopUp:rule", {
            min: Fm.i
          })
        }), null === Xm && (0, Am.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: em("superBotXdTopUp:notSold")
        }), null !== Tm && null !== Xm && (0, Am.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: em(Zm[Tm])
        }), (0, Am.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [cm, (0, Am.jsx)(gm.l, {
            className: "WorldCodeAiTopUpBuy",
            disabled: sm || null === Xm,
            loading: om,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Gm()
            },
            children: (0, Am.jsxs)("span", {
              className: Om()("WorldCodeAiTopUpBuyLabel", om && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [em("superBotXdTopUp:topUp"), (0, Am.jsx)("span", {
                children: "\xb7"
              }), (0, Am.jsx)(Jm.j, {
                amount: dm
              })]
            })
          })]
        })]
      });
      var fm
    }
    var om = Qm(55448);
    Qm(66534);

    function Sm(mm) {
      var xm, Qm;
      let {
        kind: Xm,
        typedGems: Fm,
        onGetHyperRank: bm,
        onNotEnoughGems: Vm,
        onUseBotXd: Dm,
        onAskChatGpt: tm,
        onAsk: Jm
      } = mm;
      const {
        t: Zm
      } = (0, nm.A)(), Sm = (0, em.bb)(), {
        status: Tm,
        canBuySuperRank: rm
      } = Sm, dm = null !== (xm = null === (Qm = (0, Pm.u)()) || void 0 === Qm ? void 0 : Qm.availability) && void 0 !== xm ? xm : "unavailable", sm = "ok" === dm, Gm = null !== tm && om.h[dm], fm = (0, Km.A)(), [hm, Um] = (0, am.useState)(null);
      if (null !== hm) return (0, Am.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Am.jsx)(cm.c, {
          children: Zm("superBotXdTopUp:topUpTitle")
        }), (0, Am.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Am.jsx)(ym.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Am.jsx)("span", {
            children: null === hm.usageLeft ? Zm("superBotXdTopUp:doneNoCount") : Zm("superBotXdTopUp:done", {
              left: hm.usageLeft
            })
          })]
        }), (0, Am.jsx)(gm.l, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Jm,
          children: Zm("superBotXdTopUp:ask")
        })]
      });
      const Nm = (0, em.T)(Tm, Sm),
        wm = (mm, xm) => (0, Am.jsx)(km, {
          title: mm,
          typedGems: Fm,
          usagePointsPerGem: Nm ? Tm.usagePointsPerGem : null,
          topUp: um,
          onToppedUp: mm => {
            Um({
              usageLeft: mm
            })
          },
          onNotEnoughGems: Vm,
          extraButtons: xm && Im
        }),
        Im = (sm || Gm) && (0, Am.jsxs)(Am.Fragment, {
          children: [sm && (0, Am.jsx)(gm.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Dm,
            children: Zm("superBotXdTopUp:useBotXd")
          }), Gm && (0, Am.jsx)(gm.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: tm,
            children: Zm("superBotXdTopUp:askChatGpt")
          })]
        }),
        Em = (0, Am.jsxs)(gm.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: bm,
          children: [(0, Am.jsx)(Ym.c, {}), " ", Zm("homePage:getHyperRank")]
        }),
        Bm = "outOfUsage" === Xm && !1 === (null === Tm || void 0 === Tm ? void 0 : Tm.isSuper) && !0 === rm,
        pm = Bm && Nm,
        lm = null !== Tm && void 0 !== Tm && Tm.isSuper ? (0, em.P)(Tm.resetsAt, Date.now()) : null;
      return (0, Am.jsxs)("div", {
        className: Om()("WorldCodeAiOutOfUsage", pm && !fm && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Am.jsx)(cm.c, {
          children: Zm("topUp" === Xm ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Bm && (0, Am.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Zm("noUsageLeft" === Tm.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Bm && fm && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Em, (0, Am.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Zm("superBotXdTopUp:hyperRankPitch")
            })]
          }), pm && (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Zm("superBotXdTopUp:or")
            }), wm(Zm("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Bm && !fm && (0, Am.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Am.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Am.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Am.jsx)(Ym.c, {}), " ", Zm("homePage:hyperRank")]
            }), (0, Am.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Zm("superBotXdTopUp:hyperRankPitch")
            }), (0, Am.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Em
            })]
          }), pm && (0, Am.jsxs)(Am.Fragment, {
            children: [(0, Am.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Zm("superBotXdTopUp:or")
            }), (0, Am.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: wm(Zm("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Bm && Im && (0, Am.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Im
        }), "topUp" === Xm && wm(Zm("superBotXdTopUp:superGems"), !1), !Bm && "outOfUsage" === Xm && (0, Am.jsxs)(Am.Fragment, {
          children: [(0, Am.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Am.jsx)(ym.d, {
              name: "hourglass"
            }), (0, Am.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Am.jsx)("b", {
                children: Zm(null !== Tm && void 0 !== Tm && Tm.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== lm && (0, Am.jsx)("span", {
                children: lm
              })]
            })]
          }), wm(Zm("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66534: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);