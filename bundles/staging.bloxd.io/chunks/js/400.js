export const id = 400;
export const ids = [400];
export const modules = {
  66713: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      WorldCodeAiOutOfUsage: () => OC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1992),
      kC = zC(2955),
      GC = zC(1692),
      vC = zC(1470),
      pC = zC(1918),
      nC = zC(55658),
      MC = zC(55652),
      NC = zC(2052),
      iC = zC(1479),
      tC = zC(5539);

    function JC(CC) {
      return Math.max(MC.n, Math.min(100, null !== CC && void 0 !== CC ? CC : 100))
    }
    const fC = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(CC, FC) {
        const zC = await iC.userContextManager.getCurrentUserContext(),
          IC = this.unanswered.get(zC.whamm),
          wC = (null === IC || void 0 === IC ? void 0 : IC.gems) === CC && IC.usagePointsPerGem === FC ? IC : {
            purchaseId: crypto.randomUUID(),
            gems: CC,
            usagePointsPerGem: FC
          };
        let cC;
        this.unanswered.set(zC.whamm, wC);
        try {
          cC = await NC.d.makeSocialApiRequest("/social/super-bot-xd/top-up", zC, wC, {
            retries: 2
          })
        } catch (gC) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", gC), cC = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== cC.outcome && "unreachable" !== cC.outcome && this.unanswered.get(zC.whamm) === wC && this.unanswered.delete(zC.whamm), cC.outcome) {
          case "toppedUp": {
            tC.premiumCurrencyWalletStore.refresh();
            const CC = await nC.W.refresh({
              fresh: !0
            });
            return {
              ...cC,
              usageLeft: null === CC ? null : (0, nC.V)(CC)
            }
          }
          case "notEnoughGems":
            await tC.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await nC.W.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            tC.premiumCurrencyWalletStore.refresh(), nC.W.refresh()
        }
        return cC
      }
    };
    var UC = zC(55680),
      SC = zC(2346),
      PC = zC(5043),
      WC = zC(1449);
    const VC = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function aC(CC) {
      return /^\d+$/.test(CC.trim()) ? Number(CC.trim()) : 0
    }

    function HC(CC) {
      let {
        title: FC,
        typedGems: zC,
        usagePointsPerGem: wC,
        topUp: kC,
        extraButtons: GC,
        onToppedUp: vC,
        onNotEnoughGems: pC
      } = CC;
      const {
        t: nC
      } = (0, gC.D)(), NC = (0, tC.usePremiumCurrencyBalance)(!0), iC = (0, IC.useRef)(null), [fC, UC] = (0, IC.useState)(null === zC ? null : String(zC)), HC = null !== fC && void 0 !== fC ? fC : String(JC(NC));
      (0, IC.useEffect)((() => {
        null === fC && null !== NC && null !== iC.current && (iC.current.value = HC, UC(HC))
      }), [fC, NC, HC]);
      const [RC, OC] = (0, IC.useState)(!1), [bC, xC] = (0, IC.useState)(null), ZC = aC(HC), EC = ZC < MC.n, QC = async () => {
        if (EC || null === wC || RC) return;
        OC(!0), xC(null), UC(HC);
        const CC = await kC.buy(ZC, wC);
        switch (OC(!1), CC.outcome) {
          case "toppedUp":
            return void vC(CC.usageLeft);
          case "notEnoughGems":
            return void pC(ZC);
          default:
            xC(CC.outcome)
        }
      };
      return (0, WC.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, WC.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, WC.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: FC
          }), (0, WC.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [nC("superBotXdTopUp:youHave"), " ", (0, WC.jsx)(PC.g, {
              className: "WorldCodeAiGemAmount",
              amount: NC
            })]
          })]
        }), (0, WC.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, WC.jsx)(PC.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, WC.jsx)(SC.e, {
            domRef: iC,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: HC,
            ariaLabel: nC("superBotXdTopUp:gemsToSpend"),
            onValueChange: CC => {
              UC(CC), xC(null)
            },
            onEnter: () => {
              QC()
            }
          }), null !== wC && (0, WC.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: nC("superBotXdTopUp:usagePreview", {
              usage: (DC = ZC * wC, (Math.round(100 * DC) / 100).toLocaleString())
            })
          })]
        }), (0, WC.jsx)("div", {
          className: cC()("WorldCodeAiTopUpRule", EC && "WorldCodeAiTopUpRule-warning"),
          children: nC("superBotXdTopUp:rule", {
            min: MC.n
          })
        }), null === wC && (0, WC.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: nC("superBotXdTopUp:notSold")
        }), null !== bC && null !== wC && (0, WC.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: nC(VC[bC])
        }), (0, WC.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [GC, (0, WC.jsx)(yC.q, {
            className: "WorldCodeAiTopUpBuy",
            disabled: EC || null === wC,
            loading: RC,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              QC()
            },
            children: (0, WC.jsxs)("span", {
              className: cC()("WorldCodeAiTopUpBuyLabel", RC && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [nC("superBotXdTopUp:topUp"), (0, WC.jsx)("span", {
                children: "\xb7"
              }), (0, WC.jsx)(PC.g, {
                amount: ZC
              })]
            })
          })]
        })]
      });
      var DC
    }
    var RC = zC(55703);
    zC(66719);

    function OC(CC) {
      var FC, zC;
      let {
        kind: wC,
        typedGems: MC,
        onGetHyperRank: NC,
        onNotEnoughGems: iC,
        onUseBotXd: tC,
        onAskChatGpt: JC,
        onAsk: SC
      } = CC;
      const {
        t: PC
      } = (0, gC.D)(), VC = (0, nC.Z)(), {
        status: aC,
        canBuySuperRank: OC
      } = VC, bC = null !== (FC = null === (zC = (0, UC.t)()) || void 0 === zC ? void 0 : zC.availability) && void 0 !== FC ? FC : "unavailable", xC = "ok" === bC, ZC = null !== JC && RC.j[bC], EC = (0, vC.B)(), [QC, DC] = (0, IC.useState)(null);
      if (null !== QC) return (0, WC.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, WC.jsx)(GC.c, {
          children: PC("superBotXdTopUp:topUpTitle")
        }), (0, WC.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, WC.jsx)(pC.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, WC.jsx)("span", {
            children: null === QC.usageLeft ? PC("superBotXdTopUp:doneNoCount") : PC("superBotXdTopUp:done", {
              left: QC.usageLeft
            })
          })]
        }), (0, WC.jsx)(yC.q, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: SC,
          children: PC("superBotXdTopUp:ask")
        })]
      });
      const uC = (0, nC.S)(aC, VC),
        qC = (CC, FC) => (0, WC.jsx)(HC, {
          title: CC,
          typedGems: MC,
          usagePointsPerGem: uC ? aC.usagePointsPerGem : null,
          topUp: fC,
          onToppedUp: CC => {
            DC({
              usageLeft: CC
            })
          },
          onNotEnoughGems: iC,
          extraButtons: FC && dC
        }),
        dC = (xC || ZC) && (0, WC.jsxs)(WC.Fragment, {
          children: [xC && (0, WC.jsx)(yC.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: tC,
            children: PC("superBotXdTopUp:useBotXd")
          }), ZC && (0, WC.jsx)(yC.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: JC,
            children: PC("superBotXdTopUp:askChatGpt")
          })]
        }),
        hC = (0, WC.jsxs)(yC.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: NC,
          children: [(0, WC.jsx)(kC.c, {}), " ", PC("homePage:getHyperRank")]
        }),
        TC = "outOfUsage" === wC && !1 === (null === aC || void 0 === aC ? void 0 : aC.isSuper) && !0 === OC,
        BC = TC && uC,
        XC = null !== aC && void 0 !== aC && aC.isSuper ? (0, nC.R)(aC.resetsAt, Date.now()) : null;
      return (0, WC.jsxs)("div", {
        className: cC()("WorldCodeAiOutOfUsage", BC && !EC && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, WC.jsx)(GC.c, {
          children: PC("topUp" === wC ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), TC && (0, WC.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: PC("noUsageLeft" === aC.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), TC && EC && (0, WC.jsxs)(WC.Fragment, {
          children: [(0, WC.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [hC, (0, WC.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: PC("superBotXdTopUp:hyperRankPitch")
            })]
          }), BC && (0, WC.jsxs)(WC.Fragment, {
            children: [(0, WC.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: PC("superBotXdTopUp:or")
            }), qC(PC("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), TC && !EC && (0, WC.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, WC.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, WC.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, WC.jsx)(kC.c, {}), " ", PC("homePage:hyperRank")]
            }), (0, WC.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: PC("superBotXdTopUp:hyperRankPitch")
            }), (0, WC.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: hC
            })]
          }), BC && (0, WC.jsxs)(WC.Fragment, {
            children: [(0, WC.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: PC("superBotXdTopUp:or")
            }), (0, WC.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: qC(PC("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), TC && dC && (0, WC.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: dC
        }), "topUp" === wC && qC(PC("superBotXdTopUp:superGems"), !1), !TC && "outOfUsage" === wC && (0, WC.jsxs)(WC.Fragment, {
          children: [(0, WC.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, WC.jsx)(pC.d, {
              name: "hourglass"
            }), (0, WC.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, WC.jsx)("b", {
                children: PC(null !== aC && void 0 !== aC && aC.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== XC && (0, WC.jsx)("span", {
                children: XC
              })]
            })]
          }), qC(PC("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66719: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);