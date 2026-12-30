export const id = 396;
export const ids = [396];
export const modules = {
  66812: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      WorldCodeAiOutOfUsage: () => HK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1974),
      rK = iK(2938),
      QK = iK(1606),
      WK = iK(1388),
      UK = iK(1884),
      vK = iK(55595),
      sK = iK(55593),
      jK = iK(2018),
      tK = iK(1403),
      RK = iK(5454);
    const cK = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(KK, wK) {
        const iK = await tK.userContextManager.getCurrentUserContext(),
          pK = this.unanswered.get(iK.whamm),
          aK = (null === pK || void 0 === pK ? void 0 : pK.gems) === KK && pK.usagePointsPerGem === wK ? pK : {
            purchaseId: crypto.randomUUID(),
            gems: KK,
            usagePointsPerGem: wK
          };
        let AK;
        this.unanswered.set(iK.whamm, aK);
        try {
          AK = await jK.e.makeSocialApiRequest("/social/super-bot-xd/top-up", iK, aK, {
            retries: 2
          })
        } catch (XK) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", XK), AK = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== AK.outcome && "unreachable" !== AK.outcome && this.unanswered.get(iK.whamm) === aK && this.unanswered.delete(iK.whamm), AK.outcome) {
          case "toppedUp": {
            RK.premiumCurrencyWalletStore.refresh();
            const KK = await vK.V.refresh({
              fresh: !0
            });
            return {
              ...AK,
              usageLeft: null === KK ? null : (0, vK.U)(KK)
            }
          }
          case "notEnoughGems":
            await RK.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await vK.V.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            RK.premiumCurrencyWalletStore.refresh(), vK.V.refresh()
        }
        return AK
      }
    };
    var PK = iK(55620),
      uK = iK(2337),
      YK = iK(4942),
      qK = iK(1368);
    const gK = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function IK(KK) {
      let {
        title: wK,
        typedGems: iK,
        usagePointsPerGem: aK,
        topUp: rK,
        extraButtons: QK,
        onToppedUp: WK,
        onNotEnoughGems: UK
      } = KK;
      const {
        t: vK
      } = (0, XK.C)(), jK = (0, RK.usePremiumCurrencyBalance)(!0), tK = (0, pK.useRef)(null), [cK, PK] = (0, pK.useState)(null === iK ? null : String(iK)), IK = null !== cK && void 0 !== cK ? cK : String(function(KK) {
        return Math.max(sK.g, Math.min(100, null !== KK && void 0 !== KK ? KK : 100))
      }(jK));
      (0, pK.useEffect)((() => {
        null === cK && null !== jK && null !== tK.current && (tK.current.value = IK, PK(IK))
      }), [cK, jK, IK]);
      const [LK, HK] = (0, pK.useState)(!1), [hK, NK] = (0, pK.useState)(null), bK = function(KK) {
        return /^\d+$/.test(KK.trim()) ? Number(KK.trim()) : 0
      }(IK), CK = bK < sK.g, DK = async () => {
        if (CK || null === aK || LK) return;
        HK(!0), NK(null), PK(IK);
        const KK = await rK.buy(bK, aK);
        switch (HK(!1), KK.outcome) {
          case "toppedUp":
            return void WK(KK.usageLeft);
          case "notEnoughGems":
            return void UK(bK);
          default:
            NK(KK.outcome)
        }
      };
      return (0, qK.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, qK.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, qK.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: wK
          }), (0, qK.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [vK("superBotXdTopUp:youHave"), " ", (0, qK.jsx)(YK.k, {
              className: "WorldCodeAiGemAmount",
              amount: jK
            })]
          })]
        }), (0, qK.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, qK.jsx)(YK.n, {
            className: "WorldCodeAiTopUpGem"
          }), (0, qK.jsx)(uK.d, {
            domRef: tK,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: IK,
            ariaLabel: vK("superBotXdTopUp:gemsToSpend"),
            onValueChange: KK => {
              PK(KK), NK(null)
            },
            onEnter: () => {
              DK()
            }
          }), null !== aK && (0, qK.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: vK("superBotXdTopUp:usagePreview", {
              usage: (JK = bK * aK, (Math.round(100 * JK) / 100).toLocaleString())
            })
          })]
        }), (0, qK.jsx)("div", {
          className: AK()("WorldCodeAiTopUpRule", CK && "WorldCodeAiTopUpRule-warning"),
          children: vK("superBotXdTopUp:rule", {
            min: sK.g
          })
        }), null === aK && (0, qK.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: vK("superBotXdTopUp:notSold")
        }), null !== hK && null !== aK && (0, qK.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: vK(gK[hK])
        }), (0, qK.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [QK, (0, qK.jsx)(VK.k, {
            className: "WorldCodeAiTopUpBuy",
            disabled: CK || null === aK,
            loading: LK,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              DK()
            },
            children: (0, qK.jsxs)("span", {
              className: AK()("WorldCodeAiTopUpBuyLabel", LK && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [vK("superBotXdTopUp:topUp"), (0, qK.jsx)("span", {
                children: "\xb7"
              }), (0, qK.jsx)(YK.k, {
                amount: bK
              })]
            })
          })]
        })]
      });
      var JK
    }
    var LK = iK(55645);
    iK(66816);

    function HK(KK) {
      var wK, iK;
      let {
        kind: aK,
        typedGems: sK,
        onGetHyperRank: jK,
        onNotEnoughGems: tK,
        onUseBotXd: RK,
        onAskChatGpt: uK,
        onAsk: YK
      } = KK;
      const {
        t: gK
      } = (0, XK.C)(), HK = (0, vK.Z)(), {
        status: hK,
        canBuySuperRank: NK
      } = HK, bK = null !== (wK = null === (iK = (0, PK.v)()) || void 0 === iK ? void 0 : iK.availability) && void 0 !== wK ? wK : "unavailable", CK = "ok" === bK, DK = null !== uK && LK.f[bK], JK = (0, WK.z)(), [MK, OK] = (0, pK.useState)(null);
      if (null !== MK) return (0, qK.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, qK.jsx)(QK.d, {
          children: gK("superBotXdTopUp:topUpTitle")
        }), (0, qK.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, qK.jsx)(UK.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, qK.jsx)("span", {
            children: null === MK.usageLeft ? gK("superBotXdTopUp:doneNoCount") : gK("superBotXdTopUp:done", {
              left: MK.usageLeft
            })
          })]
        }), (0, qK.jsx)(VK.k, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: YK,
          children: gK("superBotXdTopUp:ask")
        })]
      });
      const dK = (0, vK.R)(hK, HK),
        fK = (KK, wK) => (0, qK.jsx)(IK, {
          title: KK,
          typedGems: sK,
          usagePointsPerGem: dK ? hK.usagePointsPerGem : null,
          topUp: cK,
          onToppedUp: KK => {
            OK({
              usageLeft: KK
            })
          },
          onNotEnoughGems: tK,
          extraButtons: wK && eK
        }),
        eK = (CK || DK) && (0, qK.jsxs)(qK.Fragment, {
          children: [CK && (0, qK.jsx)(VK.h, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: RK,
            children: gK("superBotXdTopUp:useBotXd")
          }), DK && (0, qK.jsx)(VK.h, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: uK,
            children: gK("superBotXdTopUp:askChatGpt")
          })]
        }),
        oK = (0, qK.jsxs)(VK.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: jK,
          children: [(0, qK.jsx)(rK.c, {}), " ", gK("homePage:getHyperRank")]
        }),
        FK = "outOfUsage" === aK && !1 === (null === hK || void 0 === hK ? void 0 : hK.isSuper) && !0 === NK,
        ZK = FK && dK,
        xK = null !== hK && void 0 !== hK && hK.isSuper ? (0, vK.N)(hK.resetsAt, Date.now()) : null;
      return (0, qK.jsxs)("div", {
        className: AK()("WorldCodeAiOutOfUsage", ZK && !JK && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, qK.jsx)(QK.d, {
          children: gK("topUp" === aK ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), FK && (0, qK.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: gK("noUsageLeft" === hK.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), FK && JK && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [oK, (0, qK.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: gK("superBotXdTopUp:hyperRankPitch")
            })]
          }), ZK && (0, qK.jsxs)(qK.Fragment, {
            children: [(0, qK.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: gK("superBotXdTopUp:or")
            }), fK(gK("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), FK && !JK && (0, qK.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, qK.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, qK.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, qK.jsx)(rK.c, {}), " ", gK("homePage:hyperRank")]
            }), (0, qK.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: gK("superBotXdTopUp:hyperRankPitch")
            }), (0, qK.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: oK
            })]
          }), ZK && (0, qK.jsxs)(qK.Fragment, {
            children: [(0, qK.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: gK("superBotXdTopUp:or")
            }), (0, qK.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: fK(gK("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), FK && eK && (0, qK.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: eK
        }), "topUp" === aK && fK(gK("superBotXdTopUp:superGems"), !1), !FK && "outOfUsage" === aK && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, qK.jsx)(UK.b, {
              name: "hourglass"
            }), (0, qK.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, qK.jsx)("b", {
                children: gK(null !== hK && void 0 !== hK && hK.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== xK && (0, qK.jsx)("span", {
                children: xK
              })]
            })]
          }), fK(gK("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66816: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);