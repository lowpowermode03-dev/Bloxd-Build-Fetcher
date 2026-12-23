export const id = 390;
export const ids = [390];
export const modules = {
  65961: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      WorldCodeAiOutOfUsage: () => TV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1979),
      yV = FV(2841),
      IV = FV(1683),
      dV = FV(1463),
      XV = FV(1897),
      MV = FV(54752),
      LV = FV(54750),
      jV = FV(2019),
      RV = FV(1475),
      eV = FV(4713);
    const gV = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(VV, GV) {
        const FV = await RV.userContextManager.getCurrentUserContext(),
          kV = this.unanswered.get(FV.whamm),
          iV = (null === kV || void 0 === kV ? void 0 : kV.gems) === VV && kV.usagePointsPerGem === GV ? kV : {
            purchaseId: crypto.randomUUID(),
            gems: VV,
            usagePointsPerGem: GV
          };
        let lV;
        this.unanswered.set(FV.whamm, iV);
        try {
          lV = await jV.e.makeSocialApiRequest("/social/super-bot-xd/top-up", FV, iV, {
            retries: 2
          })
        } catch (fV) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", fV), lV = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== lV.outcome && "unreachable" !== lV.outcome && this.unanswered.get(FV.whamm) === iV && this.unanswered.delete(FV.whamm), lV.outcome) {
          case "toppedUp": {
            eV.premiumCurrencyWalletStore.refresh();
            const VV = await MV.H.refresh({
              fresh: !0
            });
            return {
              ...lV,
              usageLeft: null === VV ? null : (0, MV.F)(VV)
            }
          }
          case "notEnoughGems":
            await eV.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await MV.H.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            eV.premiumCurrencyWalletStore.refresh(), MV.H.refresh()
        }
        return lV
      }
    };
    var YV = FV(54771),
      wV = FV(2351),
      oV = FV(4260),
      OV = FV(1444);
    const tV = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function qV(VV) {
      let {
        title: GV,
        typedGems: FV,
        usagePointsPerGem: iV,
        topUp: yV,
        extraButtons: IV,
        onToppedUp: dV,
        onNotEnoughGems: XV
      } = VV;
      const {
        t: MV
      } = (0, fV.D)(), jV = (0, eV.usePremiumCurrencyBalance)(), RV = (0, kV.useRef)(null), [gV, YV] = (0, kV.useState)(null === FV ? null : String(FV)), qV = null !== gV && void 0 !== gV ? gV : String(function(VV) {
        return Math.max(LV.j, Math.min(100, null !== VV && void 0 !== VV ? VV : 100))
      }(jV));
      (0, kV.useEffect)((() => {
        null === gV && null !== jV && null !== RV.current && (RV.current.value = qV, YV(qV))
      }), [gV, jV, qV]);
      const [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(null), aV = function(VV) {
        return /^\d+$/.test(VV.trim()) ? Number(VV.trim()) : 0
      }(qV), BV = aV < LV.j, mV = async () => {
        if (BV || null === iV || AV) return;
        TV(!0), pV(null), YV(qV);
        const VV = await yV.buy(aV, iV);
        switch (TV(!1), VV.outcome) {
          case "toppedUp":
            return void dV(VV.usageLeft);
          case "notEnoughGems":
            return void XV(aV);
          default:
            pV(VV.outcome)
        }
      };
      return (0, OV.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, OV.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, OV.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: GV
          }), (0, OV.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [MV("superBotXdTopUp:youHave"), " ", (0, OV.jsx)(oV.j, {
              className: "WorldCodeAiGemAmount",
              amount: jV
            })]
          })]
        }), (0, OV.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, OV.jsx)(oV.l, {
            className: "WorldCodeAiTopUpGem"
          }), (0, OV.jsx)(wV.c, {
            domRef: RV,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: qV,
            ariaLabel: MV("superBotXdTopUp:gemsToSpend"),
            onValueChange: VV => {
              YV(VV), pV(null)
            },
            onEnter: () => {
              mV()
            }
          }), null !== iV && (0, OV.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: MV("superBotXdTopUp:usagePreview", {
              usage: (DV = aV * iV, (Math.round(100 * DV) / 100).toLocaleString())
            })
          })]
        }), (0, OV.jsx)("div", {
          className: lV()("WorldCodeAiTopUpRule", BV && "WorldCodeAiTopUpRule-warning"),
          children: MV("superBotXdTopUp:rule", {
            min: LV.j
          })
        }), null === iV && (0, OV.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: MV("superBotXdTopUp:notSold")
        }), null !== cV && null !== iV && (0, OV.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: MV(tV[cV])
        }), (0, OV.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [IV, (0, OV.jsx)(KV.h, {
            className: "WorldCodeAiTopUpBuy",
            disabled: BV || null === iV,
            loading: AV,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              mV()
            },
            children: (0, OV.jsxs)("span", {
              className: lV()("WorldCodeAiTopUpBuyLabel", AV && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [MV("superBotXdTopUp:topUp"), (0, OV.jsx)("span", {
                children: "\xb7"
              }), (0, OV.jsx)(oV.j, {
                amount: aV
              })]
            })
          })]
        })]
      });
      var DV
    }
    var AV = FV(54792);
    FV(65969);

    function TV(VV) {
      var GV, FV;
      let {
        kind: iV,
        typedGems: LV,
        onGetHyperRank: jV,
        onNotEnoughGems: RV,
        onUseBotXd: eV,
        onAskChatGpt: wV,
        onAsk: oV
      } = VV;
      const {
        t: tV
      } = (0, fV.D)(), TV = (0, MV.I)(), {
        status: cV,
        canBuySuperRank: pV
      } = TV, aV = null !== (GV = null === (FV = (0, YV.o)()) || void 0 === FV ? void 0 : FV.availability) && void 0 !== GV ? GV : "unavailable", BV = "ok" === aV, mV = null !== wV && AV.h[aV], DV = (0, dV.y)(), [CV, UV] = (0, kV.useState)(null);
      if (null !== CV) return (0, OV.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, OV.jsx)(IV.d, {
          children: tV("superBotXdTopUp:topUpTitle")
        }), (0, OV.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, OV.jsx)(XV.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, OV.jsx)("span", {
            children: null === CV.usageLeft ? tV("superBotXdTopUp:doneNoCount") : tV("superBotXdTopUp:done", {
              left: CV.usageLeft
            })
          })]
        }), (0, OV.jsx)(KV.h, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: oV,
          children: tV("superBotXdTopUp:ask")
        })]
      });
      const JV = (0, MV.C)(cV, TV),
        EV = (VV, GV) => (0, OV.jsx)(qV, {
          title: VV,
          typedGems: LV,
          usagePointsPerGem: JV ? cV.usagePointsPerGem : null,
          topUp: gV,
          onToppedUp: VV => {
            UV({
              usageLeft: VV
            })
          },
          onNotEnoughGems: RV,
          extraButtons: GV && uV
        }),
        uV = (BV || mV) && (0, OV.jsxs)(OV.Fragment, {
          children: [BV && (0, OV.jsx)(KV.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: eV,
            children: tV("superBotXdTopUp:useBotXd")
          }), mV && (0, OV.jsx)(KV.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: wV,
            children: tV("superBotXdTopUp:askChatGpt")
          })]
        }),
        rV = (0, OV.jsxs)(KV.m, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: jV,
          children: [(0, OV.jsx)(yV.c, {}), " ", tV("homePage:getHyperRank")]
        }),
        ZV = "outOfUsage" === iV && !1 === (null === cV || void 0 === cV ? void 0 : cV.isSuper) && !0 === pV,
        WV = ZV && JV,
        vV = null !== cV && void 0 !== cV && cV.isSuper ? (0, MV.B)(cV.resetsAt, Date.now()) : null;
      return (0, OV.jsxs)("div", {
        className: lV()("WorldCodeAiOutOfUsage", WV && !DV && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, OV.jsx)(IV.d, {
          children: tV("topUp" === iV ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), ZV && (0, OV.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: tV("noUsageLeft" === cV.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), ZV && DV && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [rV, (0, OV.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: tV("superBotXdTopUp:hyperRankPitch")
            })]
          }), WV && (0, OV.jsxs)(OV.Fragment, {
            children: [(0, OV.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: tV("superBotXdTopUp:or")
            }), EV(tV("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), ZV && !DV && (0, OV.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, OV.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, OV.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, OV.jsx)(yV.c, {}), " ", tV("homePage:hyperRank")]
            }), (0, OV.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: tV("superBotXdTopUp:hyperRankPitch")
            }), (0, OV.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: rV
            })]
          }), WV && (0, OV.jsxs)(OV.Fragment, {
            children: [(0, OV.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: tV("superBotXdTopUp:or")
            }), (0, OV.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: EV(tV("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), ZV && uV && (0, OV.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: uV
        }), "topUp" === iV && EV(tV("superBotXdTopUp:superGems"), !1), !ZV && "outOfUsage" === iV && (0, OV.jsxs)(OV.Fragment, {
          children: [(0, OV.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, OV.jsx)(XV.e, {
              name: "hourglass"
            }), (0, OV.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, OV.jsx)("b", {
                children: tV(null !== cV && void 0 !== cV && cV.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== vV && (0, OV.jsx)("span", {
                children: vV
              })]
            })]
          }), EV(tV("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  65969: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);