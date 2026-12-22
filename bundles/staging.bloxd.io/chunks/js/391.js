export const id = 391;
export const ids = [391];
export const modules = {
  66052: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      WorldCodeAiOutOfUsage: () => gF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1936),
      uF = yF(2811),
      HF = yF(1583),
      NF = yF(1368),
      rF = yF(1824),
      AF = yF(54900),
      CF = yF(54891),
      JF = yF(1984),
      GF = yF(1379),
      eF = yF(4648);
    const bF = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(FF, LF) {
        const yF = await GF.userContextManager.getCurrentUserContext(),
          EF = this.unanswered.get(yF.whamm),
          VF = (null === EF || void 0 === EF ? void 0 : EF.gems) === FF && EF.usagePointsPerGem === LF ? EF : {
            purchaseId: crypto.randomUUID(),
            gems: FF,
            usagePointsPerGem: LF
          };
        let UF;
        this.unanswered.set(yF.whamm, VF);
        try {
          UF = await JF.b.makeSocialApiRequest("/social/super-bot-xd/top-up", yF, VF, {
            retries: 2
          })
        } catch (ZF) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", ZF), UF = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== UF.outcome && "unreachable" !== UF.outcome && this.unanswered.get(yF.whamm) === VF && this.unanswered.delete(yF.whamm), UF.outcome) {
          case "toppedUp": {
            eF.premiumCurrencyWalletStore.refresh();
            const FF = await AF.N.refresh({
              fresh: !0
            });
            return {
              ...UF,
              usageLeft: null === FF ? null : (0, AF.M)(FF)
            }
          }
          case "notEnoughGems":
            await eF.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await AF.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            eF.premiumCurrencyWalletStore.refresh(), AF.N.refresh()
        }
        return UF
      }
    };
    var vF = yF(54927),
      QF = yF(2289),
      MF = yF(4183),
      wF = yF(1343);
    const aF = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function RF(FF) {
      let {
        title: LF,
        typedGems: yF,
        usagePointsPerGem: VF,
        topUp: uF,
        extraButtons: HF,
        onToppedUp: NF,
        onNotEnoughGems: rF
      } = FF;
      const {
        t: AF
      } = (0, ZF.H)(), JF = (0, eF.usePremiumCurrencyBalance)(), GF = (0, EF.useRef)(null), [bF, vF] = (0, EF.useState)(null === yF ? null : String(yF)), RF = null !== bF && void 0 !== bF ? bF : String(function(FF) {
        return Math.max(CF.h, Math.min(100, null !== FF && void 0 !== FF ? FF : 100))
      }(JF));
      (0, EF.useEffect)((() => {
        null === bF && null !== JF && null !== GF.current && (GF.current.value = RF, vF(RF))
      }), [bF, JF, RF]);
      const [qF, gF] = (0, EF.useState)(!1), [fF, tF] = (0, EF.useState)(null), XF = function(FF) {
        return /^\d+$/.test(FF.trim()) ? Number(FF.trim()) : 0
      }(RF), kF = XF < CF.h, PF = async () => {
        if (kF || null === VF || qF) return;
        gF(!0), tF(null), vF(RF);
        const FF = await uF.buy(XF, VF);
        switch (gF(!1), FF.outcome) {
          case "toppedUp":
            return void NF(FF.usageLeft);
          case "notEnoughGems":
            return void rF(XF);
          default:
            tF(FF.outcome)
        }
      };
      return (0, wF.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, wF.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, wF.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: LF
          }), (0, wF.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [AF("superBotXdTopUp:youHave"), " ", (0, wF.jsx)(MF.j, {
              className: "WorldCodeAiGemAmount",
              amount: JF
            })]
          })]
        }), (0, wF.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, wF.jsx)(MF.n, {
            className: "WorldCodeAiTopUpGem"
          }), (0, wF.jsx)(QF.e, {
            domRef: GF,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: RF,
            ariaLabel: AF("superBotXdTopUp:gemsToSpend"),
            onValueChange: FF => {
              vF(FF), tF(null)
            },
            onEnter: () => {
              PF()
            }
          }), null !== VF && (0, wF.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: AF("superBotXdTopUp:usagePreview", {
              usage: (nF = XF * VF, (Math.round(100 * nF) / 100).toLocaleString())
            })
          })]
        }), (0, wF.jsx)("div", {
          className: UF()("WorldCodeAiTopUpRule", kF && "WorldCodeAiTopUpRule-warning"),
          children: AF("superBotXdTopUp:rule", {
            min: CF.h
          })
        }), null === VF && (0, wF.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AF("superBotXdTopUp:notSold")
        }), null !== fF && null !== VF && (0, wF.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AF(aF[fF])
        }), (0, wF.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [HF, (0, wF.jsx)(pF.i, {
            className: "WorldCodeAiTopUpBuy",
            disabled: kF || null === VF,
            loading: qF,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              PF()
            },
            children: (0, wF.jsxs)("span", {
              className: UF()("WorldCodeAiTopUpBuyLabel", qF && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [AF("superBotXdTopUp:topUp"), (0, wF.jsx)("span", {
                children: "\xb7"
              }), (0, wF.jsx)(MF.j, {
                amount: XF
              })]
            })
          })]
        })]
      });
      var nF
    }
    var qF = yF(54948);
    yF(66056);

    function gF(FF) {
      var LF, yF;
      let {
        kind: VF,
        typedGems: CF,
        onGetHyperRank: JF,
        onNotEnoughGems: GF,
        onUseBotXd: eF,
        onAskChatGpt: QF,
        onAsk: MF
      } = FF;
      const {
        t: aF
      } = (0, ZF.H)(), gF = (0, AF.P)(), {
        status: fF,
        canBuySuperRank: tF
      } = gF, XF = null !== (LF = null === (yF = (0, vF.r)()) || void 0 === yF ? void 0 : yF.availability) && void 0 !== LF ? LF : "unavailable", kF = "ok" === XF, PF = null !== QF && qF.j[XF], nF = (0, NF.w)(), [IF, DF] = (0, EF.useState)(null);
      if (null !== IF) return (0, wF.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, wF.jsx)(HF.e, {
          children: aF("superBotXdTopUp:topUpTitle")
        }), (0, wF.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, wF.jsx)(rF.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, wF.jsx)("span", {
            children: null === IF.usageLeft ? aF("superBotXdTopUp:doneNoCount") : aF("superBotXdTopUp:done", {
              left: IF.usageLeft
            })
          })]
        }), (0, wF.jsx)(pF.i, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: MF,
          children: aF("superBotXdTopUp:ask")
        })]
      });
      const WF = (0, AF.I)(fF, gF),
        KF = (FF, LF) => (0, wF.jsx)(RF, {
          title: FF,
          typedGems: CF,
          usagePointsPerGem: WF ? fF.usagePointsPerGem : null,
          topUp: bF,
          onToppedUp: FF => {
            DF({
              usageLeft: FF
            })
          },
          onNotEnoughGems: GF,
          extraButtons: LF && cF
        }),
        cF = (kF || PF) && (0, wF.jsxs)(wF.Fragment, {
          children: [kF && (0, wF.jsx)(pF.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: eF,
            children: aF("superBotXdTopUp:useBotXd")
          }), PF && (0, wF.jsx)(pF.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: QF,
            children: aF("superBotXdTopUp:askChatGpt")
          })]
        }),
        mF = (0, wF.jsxs)(pF.o, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: JF,
          children: [(0, wF.jsx)(uF.e, {}), " ", aF("homePage:getHyperRank")]
        }),
        hF = "outOfUsage" === VF && !1 === (null === fF || void 0 === fF ? void 0 : fF.isSuper) && !0 === tF,
        zF = hF && WF,
        BF = null !== fF && void 0 !== fF && fF.isSuper ? (0, AF.H)(fF.resetsAt, Date.now()) : null;
      return (0, wF.jsxs)("div", {
        className: UF()("WorldCodeAiOutOfUsage", zF && !nF && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, wF.jsx)(HF.e, {
          children: aF("topUp" === VF ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), hF && (0, wF.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: aF("noUsageLeft" === fF.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), hF && nF && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [mF, (0, wF.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: aF("superBotXdTopUp:hyperRankPitch")
            })]
          }), zF && (0, wF.jsxs)(wF.Fragment, {
            children: [(0, wF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: aF("superBotXdTopUp:or")
            }), KF(aF("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), hF && !nF && (0, wF.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, wF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, wF.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, wF.jsx)(uF.e, {}), " ", aF("homePage:hyperRank")]
            }), (0, wF.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: aF("superBotXdTopUp:hyperRankPitch")
            }), (0, wF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: mF
            })]
          }), zF && (0, wF.jsxs)(wF.Fragment, {
            children: [(0, wF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: aF("superBotXdTopUp:or")
            }), (0, wF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: KF(aF("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), hF && cF && (0, wF.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: cF
        }), "topUp" === VF && KF(aF("superBotXdTopUp:superGems"), !1), !hF && "outOfUsage" === VF && (0, wF.jsxs)(wF.Fragment, {
          children: [(0, wF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, wF.jsx)(rF.b, {
              name: "hourglass"
            }), (0, wF.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, wF.jsx)("b", {
                children: aF(null !== fF && void 0 !== fF && fF.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== BF && (0, wF.jsx)("span", {
                children: BF
              })]
            })]
          }), KF(aF("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66056: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);