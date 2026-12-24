export const id = 392;
export const ids = [392];
export const modules = {
  66081: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      WorldCodeAiOutOfUsage: () => gi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1939),
      Gi = Ui(2801),
      Ii = Ui(1590),
      vi = Ui(1390),
      Si = Ui(1845),
      Pi = Ui(55068),
      Di = Ui(55061),
      Zi = Ui(1996),
      Xi = Ui(1399),
      Qi = Ui(4941);
    const zi = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ii, ui) {
        const Ui = await Xi.userContextManager.getCurrentUserContext(),
          ei = this.unanswered.get(Ui.whamm),
          Ri = (null === ei || void 0 === ei ? void 0 : ei.gems) === ii && ei.usagePointsPerGem === ui ? ei : {
            purchaseId: crypto.randomUUID(),
            gems: ii,
            usagePointsPerGem: ui
          };
        let Wi;
        this.unanswered.set(Ui.whamm, Ri);
        try {
          Wi = await Zi.d.makeSocialApiRequest("/social/super-bot-xd/top-up", Ui, Ri, {
            retries: 2
          })
        } catch (mi) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", mi), Wi = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Wi.outcome && "unreachable" !== Wi.outcome && this.unanswered.get(Ui.whamm) === Ri && this.unanswered.delete(Ui.whamm), Wi.outcome) {
          case "toppedUp": {
            Qi.premiumCurrencyWalletStore.refresh();
            const ii = await Pi.R.refresh({
              fresh: !0
            });
            return {
              ...Wi,
              usageLeft: null === ii ? null : (0, Pi.P)(ii)
            }
          }
          case "notEnoughGems":
            await Qi.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Pi.R.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Qi.premiumCurrencyWalletStore.refresh(), Pi.R.refresh()
        }
        return Wi
      }
    };
    var Yi = Ui(55089),
      di = Ui(2304),
      si = Ui(4469),
      Oi = Ui(1366);
    const ti = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Ti(ii) {
      let {
        title: ui,
        typedGems: Ui,
        usagePointsPerGem: Ri,
        topUp: Gi,
        extraButtons: Ii,
        onToppedUp: vi,
        onNotEnoughGems: Si
      } = ii;
      const {
        t: Pi
      } = (0, mi.H)(), Zi = (0, Qi.usePremiumCurrencyBalance)(), Xi = (0, ei.useRef)(null), [zi, Yi] = (0, ei.useState)(null === Ui ? null : String(Ui)), Ti = null !== zi && void 0 !== zi ? zi : String(function(ii) {
        return Math.max(Di.f, Math.min(100, null !== ii && void 0 !== ii ? ii : 100))
      }(Zi));
      (0, ei.useEffect)((() => {
        null === zi && null !== Zi && null !== Xi.current && (Xi.current.value = Ti, Yi(Ti))
      }), [zi, Zi, Ti]);
      const [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(null), ji = function(ii) {
        return /^\d+$/.test(ii.trim()) ? Number(ii.trim()) : 0
      }(Ti), ni = ji < Di.f, Vi = async () => {
        if (ni || null === Ri || qi) return;
        gi(!0), ki(null), Yi(Ti);
        const ii = await Gi.buy(ji, Ri);
        switch (gi(!1), ii.outcome) {
          case "toppedUp":
            return void vi(ii.usageLeft);
          case "notEnoughGems":
            return void Si(ji);
          default:
            ki(ii.outcome)
        }
      };
      return (0, Oi.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Oi.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Oi.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: ui
          }), (0, Oi.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Pi("superBotXdTopUp:youHave"), " ", (0, Oi.jsx)(si.h, {
              className: "WorldCodeAiGemAmount",
              amount: Zi
            })]
          })]
        }), (0, Oi.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Oi.jsx)(si.k, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Oi.jsx)(di.c, {
            domRef: Xi,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Ti,
            ariaLabel: Pi("superBotXdTopUp:gemsToSpend"),
            onValueChange: ii => {
              Yi(ii), ki(null)
            },
            onEnter: () => {
              Vi()
            }
          }), null !== Ri && (0, Oi.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Pi("superBotXdTopUp:usagePreview", {
              usage: (Hi = ji * Ri, (Math.round(100 * Hi) / 100).toLocaleString())
            })
          })]
        }), (0, Oi.jsx)("div", {
          className: Wi()("WorldCodeAiTopUpRule", ni && "WorldCodeAiTopUpRule-warning"),
          children: Pi("superBotXdTopUp:rule", {
            min: Di.f
          })
        }), null === Ri && (0, Oi.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Pi("superBotXdTopUp:notSold")
        }), null !== ri && null !== Ri && (0, Oi.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Pi(ti[ri])
        }), (0, Oi.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Ii, (0, Oi.jsx)(li.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: ni || null === Ri,
            loading: qi,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Vi()
            },
            children: (0, Oi.jsxs)("span", {
              className: Wi()("WorldCodeAiTopUpBuyLabel", qi && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Pi("superBotXdTopUp:topUp"), (0, Oi.jsx)("span", {
                children: "\xb7"
              }), (0, Oi.jsx)(si.h, {
                amount: ji
              })]
            })
          })]
        })]
      });
      var Hi
    }
    var qi = Ui(55107);
    Ui(66087);

    function gi(ii) {
      var ui, Ui;
      let {
        kind: Ri,
        typedGems: Di,
        onGetHyperRank: Zi,
        onNotEnoughGems: Xi,
        onUseBotXd: Qi,
        onAskChatGpt: di,
        onAsk: si
      } = ii;
      const {
        t: ti
      } = (0, mi.H)(), gi = (0, Pi.S)(), {
        status: ri,
        canBuySuperRank: ki
      } = gi, ji = null !== (ui = null === (Ui = (0, Yi.t)()) || void 0 === Ui ? void 0 : Ui.availability) && void 0 !== ui ? ui : "unavailable", ni = "ok" === ji, Vi = null !== di && qi.f[ji], Hi = (0, vi.y)(), [Ei, fi] = (0, ei.useState)(null);
      if (null !== Ei) return (0, Oi.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Oi.jsx)(Ii.c, {
          children: ti("superBotXdTopUp:topUpTitle")
        }), (0, Oi.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Oi.jsx)(Si.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Oi.jsx)("span", {
            children: null === Ei.usageLeft ? ti("superBotXdTopUp:doneNoCount") : ti("superBotXdTopUp:done", {
              left: Ei.usageLeft
            })
          })]
        }), (0, Oi.jsx)(li.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: si,
          children: ti("superBotXdTopUp:ask")
        })]
      });
      const Ni = (0, Pi.N)(ri, gi),
        yi = (ii, ui) => (0, Oi.jsx)(Ti, {
          title: ii,
          typedGems: Di,
          usagePointsPerGem: Ni ? ri.usagePointsPerGem : null,
          topUp: zi,
          onToppedUp: ii => {
            fi({
              usageLeft: ii
            })
          },
          onNotEnoughGems: Xi,
          extraButtons: ui && Ki
        }),
        Ki = (ni || Vi) && (0, Oi.jsxs)(Oi.Fragment, {
          children: [ni && (0, Oi.jsx)(li.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Qi,
            children: ti("superBotXdTopUp:useBotXd")
          }), Vi && (0, Oi.jsx)(li.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: di,
            children: ti("superBotXdTopUp:askChatGpt")
          })]
        }),
        ci = (0, Oi.jsxs)(li.r, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Zi,
          children: [(0, Oi.jsx)(Gi.b, {}), " ", ti("homePage:getHyperRank")]
        }),
        oi = "outOfUsage" === Ri && !1 === (null === ri || void 0 === ri ? void 0 : ri.isSuper) && !0 === ki,
        Fi = oi && Ni,
        xi = null !== ri && void 0 !== ri && ri.isSuper ? (0, Pi.L)(ri.resetsAt, Date.now()) : null;
      return (0, Oi.jsxs)("div", {
        className: Wi()("WorldCodeAiOutOfUsage", Fi && !Hi && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Oi.jsx)(Ii.c, {
          children: ti("topUp" === Ri ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), oi && (0, Oi.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: ti("noUsageLeft" === ri.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), oi && Hi && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [ci, (0, Oi.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ti("superBotXdTopUp:hyperRankPitch")
            })]
          }), Fi && (0, Oi.jsxs)(Oi.Fragment, {
            children: [(0, Oi.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: ti("superBotXdTopUp:or")
            }), yi(ti("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), oi && !Hi && (0, Oi.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Oi.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Oi.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Oi.jsx)(Gi.b, {}), " ", ti("homePage:hyperRank")]
            }), (0, Oi.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ti("superBotXdTopUp:hyperRankPitch")
            }), (0, Oi.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: ci
            })]
          }), Fi && (0, Oi.jsxs)(Oi.Fragment, {
            children: [(0, Oi.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: ti("superBotXdTopUp:or")
            }), (0, Oi.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: yi(ti("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), oi && Ki && (0, Oi.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Ki
        }), "topUp" === Ri && yi(ti("superBotXdTopUp:superGems"), !1), !oi && "outOfUsage" === Ri && (0, Oi.jsxs)(Oi.Fragment, {
          children: [(0, Oi.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Oi.jsx)(Si.e, {
              name: "hourglass"
            }), (0, Oi.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Oi.jsx)("b", {
                children: ti(null !== ri && void 0 !== ri && ri.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== xi && (0, Oi.jsx)("span", {
                children: xi
              })]
            })]
          }), yi(ti("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66087: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);