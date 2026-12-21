export const id = 384;
export const ids = [384];
export const modules = {
  65183: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      WorldCodeAiOutOfUsage: () => jE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1991),
      DE = XE(2804),
      qE = XE(1640),
      CE = XE(1433),
      IE = XE(1897),
      cE = XE(54309),
      LE = XE(54302),
      ME = XE(2032),
      eE = XE(1448),
      AE = XE(4636);
    const PE = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(EE, mE) {
        const XE = await eE.userContextManager.getCurrentUserContext(),
          uE = this.unanswered.get(XE.whamm),
          OE = (null === uE || void 0 === uE ? void 0 : uE.gems) === EE && uE.usagePointsPerGem === mE ? uE : {
            purchaseId: crypto.randomUUID(),
            gems: EE,
            usagePointsPerGem: mE
          };
        let pE;
        this.unanswered.set(XE.whamm, OE);
        try {
          pE = await ME.b.makeSocialApiRequest("/social/super-bot-xd/top-up", XE, OE, {
            retries: 2
          })
        } catch (lE) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", lE), pE = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== pE.outcome && "unreachable" !== pE.outcome && this.unanswered.get(XE.whamm) === OE && this.unanswered.delete(XE.whamm), pE.outcome) {
          case "toppedUp": {
            AE.premiumCurrencyWalletStore.refresh();
            const EE = await cE.N.refresh({
              fresh: !0
            });
            return {
              ...pE,
              usageLeft: null === EE ? null : (0, cE.L)(EE)
            }
          }
          case "notEnoughGems":
            await AE.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await cE.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            AE.premiumCurrencyWalletStore.refresh(), cE.N.refresh()
        }
        return pE
      }
    };
    var oE = XE(54337),
      JE = XE(2306),
      TE = XE(4216),
      yE = XE(1412);
    const bE = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function HE(EE) {
      let {
        title: mE,
        typedGems: XE,
        usagePointsPerGem: OE,
        topUp: DE,
        extraButtons: qE,
        onToppedUp: CE,
        onNotEnoughGems: IE
      } = EE;
      const {
        t: cE
      } = (0, lE.F)(), ME = (0, AE.usePremiumCurrencyBalance)(), eE = (0, uE.useRef)(null), [PE, oE] = (0, uE.useState)(null === XE ? null : String(XE)), HE = null !== PE && void 0 !== PE ? PE : String(function(EE) {
        return Math.max(LE.l, Math.min(100, null !== EE && void 0 !== EE ? EE : 100))
      }(ME));
      (0, uE.useEffect)((() => {
        null === PE && null !== ME && null !== eE.current && (eE.current.value = HE, oE(HE))
      }), [PE, ME, HE]);
      const [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(null), SE = function(EE) {
        return /^\d+$/.test(EE.trim()) ? Number(EE.trim()) : 0
      }(HE), iE = SE < LE.l, sE = async () => {
        if (iE || null === OE || hE) return;
        jE(!0), QE(null), oE(HE);
        const EE = await DE.buy(SE, OE);
        switch (jE(!1), EE.outcome) {
          case "toppedUp":
            return void CE(EE.usageLeft);
          case "notEnoughGems":
            return void IE(SE);
          default:
            QE(EE.outcome)
        }
      };
      return (0, yE.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, yE.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, yE.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: mE
          }), (0, yE.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [cE("superBotXdTopUp:youHave"), " ", (0, yE.jsx)(TE.f, {
              className: "WorldCodeAiGemAmount",
              amount: ME
            })]
          })]
        }), (0, yE.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, yE.jsx)(TE.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, yE.jsx)(JE.e, {
            domRef: eE,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: HE,
            ariaLabel: cE("superBotXdTopUp:gemsToSpend"),
            onValueChange: EE => {
              oE(EE), QE(null)
            },
            onEnter: () => {
              sE()
            }
          }), null !== OE && (0, yE.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: cE("superBotXdTopUp:usagePreview", {
              usage: (RE = SE * OE, (Math.round(100 * RE) / 100).toLocaleString())
            })
          })]
        }), (0, yE.jsx)("div", {
          className: pE()("WorldCodeAiTopUpRule", iE && "WorldCodeAiTopUpRule-warning"),
          children: cE("superBotXdTopUp:rule", {
            min: LE.l
          })
        }), null === OE && (0, yE.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: cE("superBotXdTopUp:notSold")
        }), null !== zE && null !== OE && (0, yE.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: cE(bE[zE])
        }), (0, yE.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [qE, (0, yE.jsx)(UE.o, {
            className: "WorldCodeAiTopUpBuy",
            disabled: iE || null === OE,
            loading: hE,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              sE()
            },
            children: (0, yE.jsxs)("span", {
              className: pE()("WorldCodeAiTopUpBuyLabel", hE && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [cE("superBotXdTopUp:topUp"), (0, yE.jsx)("span", {
                children: "\xb7"
              }), (0, yE.jsx)(TE.f, {
                amount: SE
              })]
            })
          })]
        })]
      });
      var RE
    }
    var hE = XE(54364);
    XE(65189);

    function jE(EE) {
      var mE, XE;
      let {
        kind: OE,
        typedGems: LE,
        onGetHyperRank: ME,
        onNotEnoughGems: eE,
        onUseBotXd: AE,
        onAskChatGpt: JE,
        onAsk: TE
      } = EE;
      const {
        t: bE
      } = (0, lE.F)(), jE = (0, cE.O)(), {
        status: zE,
        canBuySuperRank: QE
      } = jE, SE = null !== (mE = null === (XE = (0, oE.z)()) || void 0 === XE ? void 0 : XE.availability) && void 0 !== mE ? mE : "unavailable", iE = "ok" === SE, sE = null !== JE && hE.i[SE], RE = (0, CE.s)(), [BE, fE] = (0, uE.useState)(null);
      if (null !== BE) return (0, yE.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, yE.jsx)(qE.b, {
          children: bE("superBotXdTopUp:topUpTitle")
        }), (0, yE.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, yE.jsx)(IE.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, yE.jsx)("span", {
            children: null === BE.usageLeft ? bE("superBotXdTopUp:doneNoCount") : bE("superBotXdTopUp:done", {
              left: BE.usageLeft
            })
          })]
        }), (0, yE.jsx)(UE.o, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: TE,
          children: bE("superBotXdTopUp:ask")
        })]
      });
      const KE = (0, cE.I)(zE, jE),
        gE = (EE, mE) => (0, yE.jsx)(HE, {
          title: EE,
          typedGems: LE,
          usagePointsPerGem: KE ? zE.usagePointsPerGem : null,
          topUp: PE,
          onToppedUp: EE => {
            fE({
              usageLeft: EE
            })
          },
          onNotEnoughGems: eE,
          extraButtons: mE && WE
        }),
        WE = (iE || sE) && (0, yE.jsxs)(yE.Fragment, {
          children: [iE && (0, yE.jsx)(UE.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: AE,
            children: bE("superBotXdTopUp:useBotXd")
          }), sE && (0, yE.jsx)(UE.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: JE,
            children: bE("superBotXdTopUp:askChatGpt")
          })]
        }),
        xE = (0, yE.jsxs)(UE.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: ME,
          children: [(0, yE.jsx)(DE.e, {}), " ", bE("homePage:getHyperRank")]
        }),
        NE = "outOfUsage" === OE && !1 === (null === zE || void 0 === zE ? void 0 : zE.isSuper) && !0 === QE,
        FE = NE && KE,
        wE = null !== zE && void 0 !== zE && zE.isSuper ? (0, cE.H)(zE.resetsAt, Date.now()) : null;
      return (0, yE.jsxs)("div", {
        className: pE()("WorldCodeAiOutOfUsage", FE && !RE && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, yE.jsx)(qE.b, {
          children: bE("topUp" === OE ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), NE && (0, yE.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: bE("noUsageLeft" === zE.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), NE && RE && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [xE, (0, yE.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: bE("superBotXdTopUp:hyperRankPitch")
            })]
          }), FE && (0, yE.jsxs)(yE.Fragment, {
            children: [(0, yE.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: bE("superBotXdTopUp:or")
            }), gE(bE("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), NE && !RE && (0, yE.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, yE.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, yE.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, yE.jsx)(DE.e, {}), " ", bE("homePage:hyperRank")]
            }), (0, yE.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: bE("superBotXdTopUp:hyperRankPitch")
            }), (0, yE.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: xE
            })]
          }), FE && (0, yE.jsxs)(yE.Fragment, {
            children: [(0, yE.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: bE("superBotXdTopUp:or")
            }), (0, yE.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: gE(bE("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), NE && WE && (0, yE.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: WE
        }), "topUp" === OE && gE(bE("superBotXdTopUp:superGems"), !1), !NE && "outOfUsage" === OE && (0, yE.jsxs)(yE.Fragment, {
          children: [(0, yE.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, yE.jsx)(IE.d, {
              name: "hourglass"
            }), (0, yE.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, yE.jsx)("b", {
                children: bE(null !== zE && void 0 !== zE && zE.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== wE && (0, yE.jsx)("span", {
                children: wE
              })]
            })]
          }), gE(bE("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  65189: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);