export const id = 400;
export const ids = [400];
export const modules = {
  67424: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      WorldCodeAiOutOfUsage: () => PU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(2018),
      sU = aU(2955),
      hU = aU(1702),
      DU = aU(1473),
      vU = aU(1932),
      AU = aU(56061),
      nU = aU(56057),
      MU = aU(2056),
      KU = aU(1484),
      VU = aU(5559);

    function bU(UU) {
      return Math.max(nU.j, Math.min(100, null !== UU && void 0 !== UU ? UU : 100))
    }
    const CU = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(UU, pU) {
        const aU = await KU.userContextManager.getCurrentUserContext(),
          EU = this.unanswered.get(aU.whamm),
          cU = (null === EU || void 0 === EU ? void 0 : EU.gems) === UU && EU.usagePointsPerGem === pU ? EU : {
            purchaseId: crypto.randomUUID(),
            gems: UU,
            usagePointsPerGem: pU
          };
        let XU;
        this.unanswered.set(aU.whamm, cU);
        try {
          XU = await MU.e.makeSocialApiRequest("/social/super-bot-xd/top-up", aU, cU, {
            retries: 2
          })
        } catch (dU) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", dU), XU = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== XU.outcome && "unreachable" !== XU.outcome && this.unanswered.get(aU.whamm) === cU && this.unanswered.delete(aU.whamm), XU.outcome) {
          case "toppedUp": {
            VU.premiumCurrencyWalletStore.refresh();
            const UU = await AU.V.refresh({
              fresh: !0
            });
            return {
              ...XU,
              usageLeft: null === UU ? null : (0, AU.U)(UU)
            }
          }
          case "notEnoughGems":
            await VU.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await AU.V.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            VU.premiumCurrencyWalletStore.refresh(), AU.V.refresh()
        }
        return XU
      }
    };
    var rU = aU(56091),
      TU = aU(2370),
      fU = aU(5038),
      WU = aU(1455);
    const qU = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function lU(UU) {
      return /^\d+$/.test(UU.trim()) ? Number(UU.trim()) : 0
    }

    function RU(UU) {
      let {
        title: pU,
        typedGems: aU,
        usagePointsPerGem: cU,
        topUp: sU,
        extraButtons: hU,
        onToppedUp: DU,
        onNotEnoughGems: vU
      } = UU;
      const {
        t: AU
      } = (0, dU.J)(), MU = (0, VU.usePremiumCurrencyBalance)(!0), KU = (0, EU.useRef)(null), [CU, rU] = (0, EU.useState)(null === aU ? null : String(aU)), RU = null !== CU && void 0 !== CU ? CU : String(bU(MU));
      (0, EU.useEffect)((() => {
        null === CU && null !== MU && null !== KU.current && (KU.current.value = RU, rU(RU))
      }), [CU, MU, RU]);
      const [FU, PU] = (0, EU.useState)(!1), [IU, ZU] = (0, EU.useState)(null), xU = lU(RU), zU = xU < nU.j, BU = async () => {
        if (zU || null === cU || FU) return;
        PU(!0), ZU(null), rU(RU);
        const UU = await sU.buy(xU, cU);
        switch (PU(!1), UU.outcome) {
          case "toppedUp":
            return void DU(UU.usageLeft);
          case "notEnoughGems":
            return void vU(xU);
          default:
            ZU(UU.outcome)
        }
      };
      return (0, WU.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, WU.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, WU.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: pU
          }), (0, WU.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [AU("superBotXdTopUp:youHave"), " ", (0, WU.jsx)(fU.j, {
              className: "WorldCodeAiGemAmount",
              amount: MU
            })]
          })]
        }), (0, WU.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, WU.jsx)(fU.n, {
            className: "WorldCodeAiTopUpGem"
          }), (0, WU.jsx)(TU.e, {
            domRef: KU,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: RU,
            ariaLabel: AU("superBotXdTopUp:gemsToSpend"),
            onValueChange: UU => {
              rU(UU), ZU(null)
            },
            onEnter: () => {
              BU()
            }
          }), null !== cU && (0, WU.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: AU("superBotXdTopUp:usagePreview", {
              usage: (uU = xU * cU, (Math.round(100 * uU) / 100).toLocaleString())
            })
          })]
        }), (0, WU.jsx)("div", {
          className: XU()("WorldCodeAiTopUpRule", zU && "WorldCodeAiTopUpRule-warning"),
          children: AU("superBotXdTopUp:rule", {
            min: nU.j
          })
        }), null === cU && (0, WU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AU("superBotXdTopUp:notSold")
        }), null !== IU && null !== cU && (0, WU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AU(qU[IU])
        }), (0, WU.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [hU, (0, WU.jsx)(HU.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: zU || null === cU,
            loading: FU,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              BU()
            },
            children: (0, WU.jsxs)("span", {
              className: XU()("WorldCodeAiTopUpBuyLabel", FU && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [AU("superBotXdTopUp:topUp"), (0, WU.jsx)("span", {
                children: "\xb7"
              }), (0, WU.jsx)(fU.j, {
                amount: xU
              })]
            })
          })]
        })]
      });
      var uU
    }
    var FU = aU(56119);
    aU(67429);

    function PU(UU) {
      var pU, aU;
      let {
        kind: cU,
        typedGems: nU,
        onGetHyperRank: MU,
        onNotEnoughGems: KU,
        onUseBotXd: VU,
        onAskChatGpt: bU,
        onAsk: TU
      } = UU;
      const {
        t: fU
      } = (0, dU.J)(), qU = (0, AU.Z)(), {
        status: lU,
        canBuySuperRank: PU
      } = qU, IU = null !== (pU = null === (aU = (0, rU.r)()) || void 0 === aU ? void 0 : aU.availability) && void 0 !== pU ? pU : "unavailable", ZU = "ok" === IU, xU = null !== bU && FU.f[IU], zU = (0, DU.B)(), [BU, uU] = (0, EU.useState)(null);
      if (null !== BU) return (0, WU.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, WU.jsx)(hU.c, {
          children: fU("superBotXdTopUp:topUpTitle")
        }), (0, WU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, WU.jsx)(vU.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, WU.jsx)("span", {
            children: null === BU.usageLeft ? fU("superBotXdTopUp:doneNoCount") : fU("superBotXdTopUp:done", {
              left: BU.usageLeft
            })
          })]
        }), (0, WU.jsx)(HU.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: TU,
          children: fU("superBotXdTopUp:ask")
        })]
      });
      const YU = (0, AU.T)(lU, qU),
        NU = (UU, pU) => (0, WU.jsx)(RU, {
          title: UU,
          typedGems: nU,
          usagePointsPerGem: YU ? lU.usagePointsPerGem : null,
          topUp: CU,
          onToppedUp: UU => {
            uU({
              usageLeft: UU
            })
          },
          onNotEnoughGems: KU,
          extraButtons: pU && LU
        }),
        LU = (ZU || xU) && (0, WU.jsxs)(WU.Fragment, {
          children: [ZU && (0, WU.jsx)(HU.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: VU,
            children: fU("superBotXdTopUp:useBotXd")
          }), xU && (0, WU.jsx)(HU.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: bU,
            children: fU("superBotXdTopUp:askChatGpt")
          })]
        }),
        GU = (0, WU.jsxs)(HU.o, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: MU,
          children: [(0, WU.jsx)(sU.e, {}), " ", fU("homePage:getHyperRank")]
        }),
        SU = "outOfUsage" === cU && !1 === (null === lU || void 0 === lU ? void 0 : lU.isSuper) && !0 === PU,
        iU = SU && YU,
        jU = null !== lU && void 0 !== lU && lU.isSuper ? (0, AU.Q)(lU.resetsAt, Date.now()) : null;
      return (0, WU.jsxs)("div", {
        className: XU()("WorldCodeAiOutOfUsage", iU && !zU && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, WU.jsx)(hU.c, {
          children: fU("topUp" === cU ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), SU && (0, WU.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: fU("noUsageLeft" === lU.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), SU && zU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [GU, (0, WU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: fU("superBotXdTopUp:hyperRankPitch")
            })]
          }), iU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: fU("superBotXdTopUp:or")
            }), NU(fU("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), SU && !zU && (0, WU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, WU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, WU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, WU.jsx)(sU.e, {}), " ", fU("homePage:hyperRank")]
            }), (0, WU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: fU("superBotXdTopUp:hyperRankPitch")
            }), (0, WU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: GU
            })]
          }), iU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: fU("superBotXdTopUp:or")
            }), (0, WU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: NU(fU("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), SU && LU && (0, WU.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: LU
        }), "topUp" === cU && NU(fU("superBotXdTopUp:superGems"), !1), !SU && "outOfUsage" === cU && (0, WU.jsxs)(WU.Fragment, {
          children: [(0, WU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, WU.jsx)(vU.d, {
              name: "hourglass"
            }), (0, WU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, WU.jsx)("b", {
                children: fU(null !== lU && void 0 !== lU && lU.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== jU && (0, WU.jsx)("span", {
                children: jU
              })]
            })]
          }), NU(fU("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67429: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);