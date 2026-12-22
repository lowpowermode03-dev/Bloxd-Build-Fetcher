export const id = 391;
export const ids = [391];
export const modules = {
  66085: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      WorldCodeAiOutOfUsage: () => ik
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1913),
      Jk = Gk(2786),
      dk = Gk(1533),
      Zk = Gk(1347),
      jk = Gk(1807),
      Mk = Gk(54863),
      nk = Gk(54854),
      ek = Gk(1958),
      Xk = Gk(1362),
      Uk = Gk(4650);
    const gk = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(kk, mk) {
        const Gk = await Xk.userContextManager.getCurrentUserContext(),
          Qk = this.unanswered.get(Gk.whamm),
          hk = (null === Qk || void 0 === Qk ? void 0 : Qk.gems) === kk && Qk.usagePointsPerGem === mk ? Qk : {
            purchaseId: crypto.randomUUID(),
            gems: kk,
            usagePointsPerGem: mk
          };
        let ck;
        this.unanswered.set(Gk.whamm, hk);
        try {
          ck = await ek.b.makeSocialApiRequest("/social/super-bot-xd/top-up", Gk, hk, {
            retries: 2
          })
        } catch (xk) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", xk), ck = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== ck.outcome && "unreachable" !== ck.outcome && this.unanswered.get(Gk.whamm) === hk && this.unanswered.delete(Gk.whamm), ck.outcome) {
          case "toppedUp": {
            Uk.premiumCurrencyWalletStore.refresh();
            const kk = await Mk.N.refresh({
              fresh: !0
            });
            return {
              ...ck,
              usageLeft: null === kk ? null : (0, Mk.K)(kk)
            }
          }
          case "notEnoughGems":
            await Uk.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Mk.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Uk.premiumCurrencyWalletStore.refresh(), Mk.N.refresh()
        }
        return ck
      }
    };
    var lk = Gk(54886),
      pk = Gk(2214),
      qk = Gk(4204),
      Ck = Gk(1322);
    const Rk = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Pk(kk) {
      let {
        title: mk,
        typedGems: Gk,
        usagePointsPerGem: hk,
        topUp: Jk,
        extraButtons: dk,
        onToppedUp: Zk,
        onNotEnoughGems: jk
      } = kk;
      const {
        t: Mk
      } = (0, xk.F)(), ek = (0, Uk.usePremiumCurrencyBalance)(), Xk = (0, Qk.useRef)(null), [gk, lk] = (0, Qk.useState)(null === Gk ? null : String(Gk)), Pk = null !== gk && void 0 !== gk ? gk : String(function(kk) {
        return Math.max(nk.m, Math.min(100, null !== kk && void 0 !== kk ? kk : 100))
      }(ek));
      (0, Qk.useEffect)((() => {
        null === gk && null !== ek && null !== Xk.current && (Xk.current.value = Pk, lk(Pk))
      }), [gk, ek, Pk]);
      const [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(null), vk = function(kk) {
        return /^\d+$/.test(kk.trim()) ? Number(kk.trim()) : 0
      }(Pk), Sk = vk < nk.m, uk = async () => {
        if (Sk || null === hk || Lk) return;
        ik(!0), Tk(null), lk(Pk);
        const kk = await Jk.buy(vk, hk);
        switch (ik(!1), kk.outcome) {
          case "toppedUp":
            return void Zk(kk.usageLeft);
          case "notEnoughGems":
            return void jk(vk);
          default:
            Tk(kk.outcome)
        }
      };
      return (0, Ck.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Ck.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Ck.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: mk
          }), (0, Ck.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Mk("superBotXdTopUp:youHave"), " ", (0, Ck.jsx)(qk.f, {
              className: "WorldCodeAiGemAmount",
              amount: ek
            })]
          })]
        }), (0, Ck.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Ck.jsx)(qk.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Ck.jsx)(pk.d, {
            domRef: Xk,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Pk,
            ariaLabel: Mk("superBotXdTopUp:gemsToSpend"),
            onValueChange: kk => {
              lk(kk), Tk(null)
            },
            onEnter: () => {
              uk()
            }
          }), null !== hk && (0, Ck.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Mk("superBotXdTopUp:usagePreview", {
              usage: (Dk = vk * hk, (Math.round(100 * Dk) / 100).toLocaleString())
            })
          })]
        }), (0, Ck.jsx)("div", {
          className: ck()("WorldCodeAiTopUpRule", Sk && "WorldCodeAiTopUpRule-warning"),
          children: Mk("superBotXdTopUp:rule", {
            min: nk.m
          })
        }), null === hk && (0, Ck.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Mk("superBotXdTopUp:notSold")
        }), null !== Ik && null !== hk && (0, Ck.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Mk(Rk[Ik])
        }), (0, Ck.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [dk, (0, Ck.jsx)(Hk.k, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Sk || null === hk,
            loading: Lk,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              uk()
            },
            children: (0, Ck.jsxs)("span", {
              className: ck()("WorldCodeAiTopUpBuyLabel", Lk && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Mk("superBotXdTopUp:topUp"), (0, Ck.jsx)("span", {
                children: "\xb7"
              }), (0, Ck.jsx)(qk.f, {
                amount: vk
              })]
            })
          })]
        })]
      });
      var Dk
    }
    var Lk = Gk(54920);
    Gk(66091);

    function ik(kk) {
      var mk, Gk;
      let {
        kind: hk,
        typedGems: nk,
        onGetHyperRank: ek,
        onNotEnoughGems: Xk,
        onUseBotXd: Uk,
        onAskChatGpt: pk,
        onAsk: qk
      } = kk;
      const {
        t: Rk
      } = (0, xk.F)(), ik = (0, Mk.Q)(), {
        status: Ik,
        canBuySuperRank: Tk
      } = ik, vk = null !== (mk = null === (Gk = (0, lk.s)()) || void 0 === Gk ? void 0 : Gk.availability) && void 0 !== mk ? mk : "unavailable", Sk = "ok" === vk, uk = null !== pk && Lk.g[vk], Dk = (0, Zk.t)(), [ak, wk] = (0, Qk.useState)(null);
      if (null !== ak) return (0, Ck.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Ck.jsx)(dk.d, {
          children: Rk("superBotXdTopUp:topUpTitle")
        }), (0, Ck.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Ck.jsx)(jk.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Ck.jsx)("span", {
            children: null === ak.usageLeft ? Rk("superBotXdTopUp:doneNoCount") : Rk("superBotXdTopUp:done", {
              left: ak.usageLeft
            })
          })]
        }), (0, Ck.jsx)(Hk.k, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: qk,
          children: Rk("superBotXdTopUp:ask")
        })]
      });
      const Ek = (0, Mk.J)(Ik, ik),
        Yk = (kk, mk) => (0, Ck.jsx)(Pk, {
          title: kk,
          typedGems: nk,
          usagePointsPerGem: Ek ? Ik.usagePointsPerGem : null,
          topUp: gk,
          onToppedUp: kk => {
            wk({
              usageLeft: kk
            })
          },
          onNotEnoughGems: Xk,
          extraButtons: mk && Ok
        }),
        Ok = (Sk || uk) && (0, Ck.jsxs)(Ck.Fragment, {
          children: [Sk && (0, Ck.jsx)(Hk.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Uk,
            children: Rk("superBotXdTopUp:useBotXd")
          }), uk && (0, Ck.jsx)(Hk.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: pk,
            children: Rk("superBotXdTopUp:askChatGpt")
          })]
        }),
        Kk = (0, Ck.jsxs)(Hk.r, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: ek,
          children: [(0, Ck.jsx)(Jk.d, {}), " ", Rk("homePage:getHyperRank")]
        }),
        bk = "outOfUsage" === hk && !1 === (null === Ik || void 0 === Ik ? void 0 : Ik.isSuper) && !0 === Tk,
        tk = bk && Ek,
        Bk = null !== Ik && void 0 !== Ik && Ik.isSuper ? (0, Mk.I)(Ik.resetsAt, Date.now()) : null;
      return (0, Ck.jsxs)("div", {
        className: ck()("WorldCodeAiOutOfUsage", tk && !Dk && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Ck.jsx)(dk.d, {
          children: Rk("topUp" === hk ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), bk && (0, Ck.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Rk("noUsageLeft" === Ik.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), bk && Dk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Kk, (0, Ck.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rk("superBotXdTopUp:hyperRankPitch")
            })]
          }), tk && (0, Ck.jsxs)(Ck.Fragment, {
            children: [(0, Ck.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Rk("superBotXdTopUp:or")
            }), Yk(Rk("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), bk && !Dk && (0, Ck.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Ck.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Ck.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Ck.jsx)(Jk.d, {}), " ", Rk("homePage:hyperRank")]
            }), (0, Ck.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rk("superBotXdTopUp:hyperRankPitch")
            }), (0, Ck.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Kk
            })]
          }), tk && (0, Ck.jsxs)(Ck.Fragment, {
            children: [(0, Ck.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Rk("superBotXdTopUp:or")
            }), (0, Ck.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Yk(Rk("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), bk && Ok && (0, Ck.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Ok
        }), "topUp" === hk && Yk(Rk("superBotXdTopUp:superGems"), !1), !bk && "outOfUsage" === hk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Ck.jsx)(jk.c, {
              name: "hourglass"
            }), (0, Ck.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Ck.jsx)("b", {
                children: Rk(null !== Ik && void 0 !== Ik && Ik.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Bk && (0, Ck.jsx)("span", {
                children: Bk
              })]
            })]
          }), Yk(Rk("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66091: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);