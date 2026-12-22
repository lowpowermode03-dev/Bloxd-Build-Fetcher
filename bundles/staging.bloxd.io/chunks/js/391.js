export const id = 391;
export const ids = [391];
export const modules = {
  66166: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      WorldCodeAiOutOfUsage: () => UI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1853),
      fI = eI(2734),
      GI = eI(1559),
      uI = eI(1360),
      yI = eI(1771),
      TI = eI(54990),
      HI = eI(54981),
      vI = eI(1905),
      cI = eI(1374),
      JI = eI(4558);
    const BI = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(II, LI) {
        const eI = await cI.userContextManager.getCurrentUserContext(),
          AI = this.unanswered.get(eI.whamm),
          XI = (null === AI || void 0 === AI ? void 0 : AI.gems) === II && AI.usagePointsPerGem === LI ? AI : {
            purchaseId: crypto.randomUUID(),
            gems: II,
            usagePointsPerGem: LI
          };
        let aI;
        this.unanswered.set(eI.whamm, XI);
        try {
          aI = await vI.b.makeSocialApiRequest("/social/super-bot-xd/top-up", eI, XI, {
            retries: 2
          })
        } catch (KI) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", KI), aI = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== aI.outcome && "unreachable" !== aI.outcome && this.unanswered.get(eI.whamm) === XI && this.unanswered.delete(eI.whamm), aI.outcome) {
          case "toppedUp": {
            JI.premiumCurrencyWalletStore.refresh();
            const II = await TI.N.refresh({
              fresh: !0
            });
            return {
              ...aI,
              usageLeft: null === II ? null : (0, TI.M)(II)
            }
          }
          case "notEnoughGems":
            await JI.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await TI.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            JI.premiumCurrencyWalletStore.refresh(), TI.N.refresh()
        }
        return aI
      }
    };
    var hI = eI(55011),
      pI = eI(2203),
      zI = eI(4089),
      dI = eI(1336);
    const CI = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function wI(II) {
      let {
        title: LI,
        typedGems: eI,
        usagePointsPerGem: XI,
        topUp: fI,
        extraButtons: GI,
        onToppedUp: uI,
        onNotEnoughGems: yI
      } = II;
      const {
        t: TI
      } = (0, KI.C)(), vI = (0, JI.usePremiumCurrencyBalance)(), cI = (0, AI.useRef)(null), [BI, hI] = (0, AI.useState)(null === eI ? null : String(eI)), wI = null !== BI && void 0 !== BI ? BI : String(function(II) {
        return Math.max(HI.h, Math.min(100, null !== II && void 0 !== II ? II : 100))
      }(vI));
      (0, AI.useEffect)((() => {
        null === BI && null !== vI && null !== cI.current && (cI.current.value = wI, hI(wI))
      }), [BI, vI, wI]);
      const [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(null), FI = function(II) {
        return /^\d+$/.test(II.trim()) ? Number(II.trim()) : 0
      }(wI), lI = FI < HI.h, nI = async () => {
        if (lI || null === XI || mI) return;
        UI(!0), WI(null), hI(wI);
        const II = await fI.buy(FI, XI);
        switch (UI(!1), II.outcome) {
          case "toppedUp":
            return void uI(II.usageLeft);
          case "notEnoughGems":
            return void yI(FI);
          default:
            WI(II.outcome)
        }
      };
      return (0, dI.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, dI.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, dI.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: LI
          }), (0, dI.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [TI("superBotXdTopUp:youHave"), " ", (0, dI.jsx)(zI.k, {
              className: "WorldCodeAiGemAmount",
              amount: vI
            })]
          })]
        }), (0, dI.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, dI.jsx)(zI.l, {
            className: "WorldCodeAiTopUpGem"
          }), (0, dI.jsx)(pI.c, {
            domRef: cI,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: wI,
            ariaLabel: TI("superBotXdTopUp:gemsToSpend"),
            onValueChange: II => {
              hI(II), WI(null)
            },
            onEnter: () => {
              nI()
            }
          }), null !== XI && (0, dI.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: TI("superBotXdTopUp:usagePreview", {
              usage: (DI = FI * XI, (Math.round(100 * DI) / 100).toLocaleString())
            })
          })]
        }), (0, dI.jsx)("div", {
          className: aI()("WorldCodeAiTopUpRule", lI && "WorldCodeAiTopUpRule-warning"),
          children: TI("superBotXdTopUp:rule", {
            min: HI.h
          })
        }), null === XI && (0, dI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: TI("superBotXdTopUp:notSold")
        }), null !== sI && null !== XI && (0, dI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: TI(CI[sI])
        }), (0, dI.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [GI, (0, dI.jsx)(SI.k, {
            className: "WorldCodeAiTopUpBuy",
            disabled: lI || null === XI,
            loading: mI,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              nI()
            },
            children: (0, dI.jsxs)("span", {
              className: aI()("WorldCodeAiTopUpBuyLabel", mI && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [TI("superBotXdTopUp:topUp"), (0, dI.jsx)("span", {
                children: "\xb7"
              }), (0, dI.jsx)(zI.k, {
                amount: FI
              })]
            })
          })]
        })]
      });
      var DI
    }
    var mI = eI(55041);
    eI(66173);

    function UI(II) {
      var LI, eI;
      let {
        kind: XI,
        typedGems: HI,
        onGetHyperRank: vI,
        onNotEnoughGems: cI,
        onUseBotXd: JI,
        onAskChatGpt: pI,
        onAsk: zI
      } = II;
      const {
        t: CI
      } = (0, KI.C)(), UI = (0, TI.P)(), {
        status: sI,
        canBuySuperRank: WI
      } = UI, FI = null !== (LI = null === (eI = (0, hI.r)()) || void 0 === eI ? void 0 : eI.availability) && void 0 !== LI ? LI : "unavailable", lI = "ok" === FI, nI = null !== pI && mI.f[FI], DI = (0, uI.u)(), [OI, MI] = (0, AI.useState)(null);
      if (null !== OI) return (0, dI.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, dI.jsx)(GI.c, {
          children: CI("superBotXdTopUp:topUpTitle")
        }), (0, dI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, dI.jsx)(yI.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, dI.jsx)("span", {
            children: null === OI.usageLeft ? CI("superBotXdTopUp:doneNoCount") : CI("superBotXdTopUp:done", {
              left: OI.usageLeft
            })
          })]
        }), (0, dI.jsx)(SI.k, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: zI,
          children: CI("superBotXdTopUp:ask")
        })]
      });
      const NI = (0, TI.I)(sI, UI),
        ZI = (II, LI) => (0, dI.jsx)(wI, {
          title: II,
          typedGems: HI,
          usagePointsPerGem: NI ? sI.usagePointsPerGem : null,
          topUp: BI,
          onToppedUp: II => {
            MI({
              usageLeft: II
            })
          },
          onNotEnoughGems: cI,
          extraButtons: LI && jI
        }),
        jI = (lI || nI) && (0, dI.jsxs)(dI.Fragment, {
          children: [lI && (0, dI.jsx)(SI.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: JI,
            children: CI("superBotXdTopUp:useBotXd")
          }), nI && (0, dI.jsx)(SI.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: pI,
            children: CI("superBotXdTopUp:askChatGpt")
          })]
        }),
        QI = (0, dI.jsxs)(SI.q, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: vI,
          children: [(0, dI.jsx)(fI.b, {}), " ", CI("homePage:getHyperRank")]
        }),
        iI = "outOfUsage" === XI && !1 === (null === sI || void 0 === sI ? void 0 : sI.isSuper) && !0 === WI,
        VI = iI && NI,
        EI = null !== sI && void 0 !== sI && sI.isSuper ? (0, TI.H)(sI.resetsAt, Date.now()) : null;
      return (0, dI.jsxs)("div", {
        className: aI()("WorldCodeAiOutOfUsage", VI && !DI && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, dI.jsx)(GI.c, {
          children: CI("topUp" === XI ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), iI && (0, dI.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: CI("noUsageLeft" === sI.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), iI && DI && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [QI, (0, dI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: CI("superBotXdTopUp:hyperRankPitch")
            })]
          }), VI && (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: CI("superBotXdTopUp:or")
            }), ZI(CI("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), iI && !DI && (0, dI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, dI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, dI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, dI.jsx)(fI.b, {}), " ", CI("homePage:hyperRank")]
            }), (0, dI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: CI("superBotXdTopUp:hyperRankPitch")
            }), (0, dI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: QI
            })]
          }), VI && (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: CI("superBotXdTopUp:or")
            }), (0, dI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: ZI(CI("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), iI && jI && (0, dI.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: jI
        }), "topUp" === XI && ZI(CI("superBotXdTopUp:superGems"), !1), !iI && "outOfUsage" === XI && (0, dI.jsxs)(dI.Fragment, {
          children: [(0, dI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, dI.jsx)(yI.d, {
              name: "hourglass"
            }), (0, dI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, dI.jsx)("b", {
                children: CI(null !== sI && void 0 !== sI && sI.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== EI && (0, dI.jsx)("span", {
                children: EI
              })]
            })]
          }), ZI(CI("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66173: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);