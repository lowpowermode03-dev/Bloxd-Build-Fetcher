export const id = 398;
export const ids = [398];
export const modules = {
  66986: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      WorldCodeAiOutOfUsage: () => ND
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(2012),
      nD = aD(2935),
      sD = aD(1642),
      ID = aD(1450),
      uD = aD(1911),
      yD = aD(55819),
      SD = aD(55817),
      CD = aD(2062),
      FD = aD(1456),
      jD = aD(5435);
    const VD = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(DD, ED) {
        const aD = await FD.userContextManager.getCurrentUserContext(),
          cD = this.unanswered.get(aD.whamm),
          mD = (null === cD || void 0 === cD ? void 0 : cD.gems) === DD && cD.usagePointsPerGem === ED ? cD : {
            purchaseId: crypto.randomUUID(),
            gems: DD,
            usagePointsPerGem: ED
          };
        let kD;
        this.unanswered.set(aD.whamm, mD);
        try {
          kD = await CD.b.makeSocialApiRequest("/social/super-bot-xd/top-up", aD, mD, {
            retries: 2
          })
        } catch (TD) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", TD), kD = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== kD.outcome && "unreachable" !== kD.outcome && this.unanswered.get(aD.whamm) === mD && this.unanswered.delete(aD.whamm), kD.outcome) {
          case "toppedUp": {
            jD.premiumCurrencyWalletStore.refresh();
            const DD = await yD.Q.refresh({
              fresh: !0
            });
            return {
              ...kD,
              usageLeft: null === DD ? null : (0, yD.N)(DD)
            }
          }
          case "notEnoughGems":
            await jD.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await yD.Q.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            jD.premiumCurrencyWalletStore.refresh(), yD.Q.refresh()
        }
        return kD
      }
    };
    var eD = aD(55849),
      bD = aD(2361),
      WD = aD(4904),
      wD = aD(1435);
    const MD = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function AD(DD) {
      let {
        title: ED,
        typedGems: aD,
        usagePointsPerGem: mD,
        topUp: nD,
        extraButtons: sD,
        onToppedUp: ID,
        onNotEnoughGems: uD
      } = DD;
      const {
        t: yD
      } = (0, TD.H)(), CD = (0, jD.usePremiumCurrencyBalance)(!0), FD = (0, cD.useRef)(null), [VD, eD] = (0, cD.useState)(null === aD ? null : String(aD)), AD = null !== VD && void 0 !== VD ? VD : String(function(DD) {
        return Math.max(SD.k, Math.min(100, null !== DD && void 0 !== DD ? DD : 100))
      }(CD));
      (0, cD.useEffect)((() => {
        null === VD && null !== CD && null !== FD.current && (FD.current.value = AD, eD(AD))
      }), [VD, CD, AD]);
      const [PD, ND] = (0, cD.useState)(!1), [GD, tD] = (0, cD.useState)(null), KD = function(DD) {
        return /^\d+$/.test(DD.trim()) ? Number(DD.trim()) : 0
      }(AD), HD = KD < SD.k, QD = async () => {
        if (HD || null === mD || PD) return;
        ND(!0), tD(null), eD(AD);
        const DD = await nD.buy(KD, mD);
        switch (ND(!1), DD.outcome) {
          case "toppedUp":
            return void ID(DD.usageLeft);
          case "notEnoughGems":
            return void uD(KD);
          default:
            tD(DD.outcome)
        }
      };
      return (0, wD.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, wD.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, wD.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: ED
          }), (0, wD.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [yD("superBotXdTopUp:youHave"), " ", (0, wD.jsx)(WD.f, {
              className: "WorldCodeAiGemAmount",
              amount: CD
            })]
          })]
        }), (0, wD.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, wD.jsx)(WD.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, wD.jsx)(bD.c, {
            domRef: FD,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: AD,
            ariaLabel: yD("superBotXdTopUp:gemsToSpend"),
            onValueChange: DD => {
              eD(DD), tD(null)
            },
            onEnter: () => {
              QD()
            }
          }), null !== mD && (0, wD.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: yD("superBotXdTopUp:usagePreview", {
              usage: (rD = KD * mD, (Math.round(100 * rD) / 100).toLocaleString())
            })
          })]
        }), (0, wD.jsx)("div", {
          className: kD()("WorldCodeAiTopUpRule", HD && "WorldCodeAiTopUpRule-warning"),
          children: yD("superBotXdTopUp:rule", {
            min: SD.k
          })
        }), null === mD && (0, wD.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: yD("superBotXdTopUp:notSold")
        }), null !== GD && null !== mD && (0, wD.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: yD(MD[GD])
        }), (0, wD.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [sD, (0, wD.jsx)(vD.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: HD || null === mD,
            loading: PD,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              QD()
            },
            children: (0, wD.jsxs)("span", {
              className: kD()("WorldCodeAiTopUpBuyLabel", PD && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [yD("superBotXdTopUp:topUp"), (0, wD.jsx)("span", {
                children: "\xb7"
              }), (0, wD.jsx)(WD.f, {
                amount: KD
              })]
            })
          })]
        })]
      });
      var rD
    }
    var PD = aD(55879);
    aD(66991);

    function ND(DD) {
      var ED, aD;
      let {
        kind: mD,
        typedGems: SD,
        onGetHyperRank: CD,
        onNotEnoughGems: FD,
        onUseBotXd: jD,
        onAskChatGpt: bD,
        onAsk: WD
      } = DD;
      const {
        t: MD
      } = (0, TD.H)(), ND = (0, yD.R)(), {
        status: GD,
        canBuySuperRank: tD
      } = ND, KD = null !== (ED = null === (aD = (0, eD.r)()) || void 0 === aD ? void 0 : aD.availability) && void 0 !== ED ? ED : "unavailable", HD = "ok" === KD, QD = null !== bD && PD.l[KD], rD = (0, ID.r)(), [qD, BD] = (0, cD.useState)(null);
      if (null !== qD) return (0, wD.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, wD.jsx)(sD.e, {
          children: MD("superBotXdTopUp:topUpTitle")
        }), (0, wD.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, wD.jsx)(uD.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, wD.jsx)("span", {
            children: null === qD.usageLeft ? MD("superBotXdTopUp:doneNoCount") : MD("superBotXdTopUp:done", {
              left: qD.usageLeft
            })
          })]
        }), (0, wD.jsx)(vD.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: WD,
          children: MD("superBotXdTopUp:ask")
        })]
      });
      const JD = (0, yD.K)(GD, ND),
        RD = (DD, ED) => (0, wD.jsx)(AD, {
          title: DD,
          typedGems: SD,
          usagePointsPerGem: JD ? GD.usagePointsPerGem : null,
          topUp: VD,
          onToppedUp: DD => {
            BD({
              usageLeft: DD
            })
          },
          onNotEnoughGems: FD,
          extraButtons: ED && XD
        }),
        XD = (HD || QD) && (0, wD.jsxs)(wD.Fragment, {
          children: [HD && (0, wD.jsx)(vD.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: jD,
            children: MD("superBotXdTopUp:useBotXd")
          }), QD && (0, wD.jsx)(vD.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: bD,
            children: MD("superBotXdTopUp:askChatGpt")
          })]
        }),
        oD = (0, wD.jsxs)(vD.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: CD,
          children: [(0, wD.jsx)(nD.e, {}), " ", MD("homePage:getHyperRank")]
        }),
        LD = "outOfUsage" === mD && !1 === (null === GD || void 0 === GD ? void 0 : GD.isSuper) && !0 === tD,
        xD = LD && JD,
        iD = null !== GD && void 0 !== GD && GD.isSuper ? (0, yD.G)(GD.resetsAt, Date.now()) : null;
      return (0, wD.jsxs)("div", {
        className: kD()("WorldCodeAiOutOfUsage", xD && !rD && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, wD.jsx)(sD.e, {
          children: MD("topUp" === mD ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), LD && (0, wD.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: MD("noUsageLeft" === GD.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), LD && rD && (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [oD, (0, wD.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: MD("superBotXdTopUp:hyperRankPitch")
            })]
          }), xD && (0, wD.jsxs)(wD.Fragment, {
            children: [(0, wD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: MD("superBotXdTopUp:or")
            }), RD(MD("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), LD && !rD && (0, wD.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, wD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, wD.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, wD.jsx)(nD.e, {}), " ", MD("homePage:hyperRank")]
            }), (0, wD.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: MD("superBotXdTopUp:hyperRankPitch")
            }), (0, wD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: oD
            })]
          }), xD && (0, wD.jsxs)(wD.Fragment, {
            children: [(0, wD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: MD("superBotXdTopUp:or")
            }), (0, wD.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: RD(MD("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), LD && XD && (0, wD.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: XD
        }), "topUp" === mD && RD(MD("superBotXdTopUp:superGems"), !1), !LD && "outOfUsage" === mD && (0, wD.jsxs)(wD.Fragment, {
          children: [(0, wD.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, wD.jsx)(uD.e, {
              name: "hourglass"
            }), (0, wD.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, wD.jsx)("b", {
                children: MD(null !== GD && void 0 !== GD && GD.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== iD && (0, wD.jsx)("span", {
                children: iD
              })]
            })]
          }), RD(MD("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66991: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);