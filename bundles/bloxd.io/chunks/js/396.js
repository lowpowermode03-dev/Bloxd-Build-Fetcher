export const id = 396;
export const ids = [396];
export const modules = {
  66359: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      WorldCodeAiOutOfUsage: () => fw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(2053),
      Ww = xw(3016),
      Sw = xw(1685),
      Cw = xw(1470),
      Hw = xw(1943),
      bw = xw(55456),
      mw = xw(55452),
      Dw = xw(2100),
      Yw = xw(1481),
      tw = xw(5410);
    const Mw = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ww, dw) {
        const xw = await Yw.userContextManager.getCurrentUserContext(),
          sw = this.unanswered.get(xw.whamm),
          Kw = (null === sw || void 0 === sw ? void 0 : sw.gems) === ww && sw.usagePointsPerGem === dw ? sw : {
            purchaseId: crypto.randomUUID(),
            gems: ww,
            usagePointsPerGem: dw
          };
        let ow;
        this.unanswered.set(xw.whamm, Kw);
        try {
          ow = await Dw.d.makeSocialApiRequest("/social/super-bot-xd/top-up", xw, Kw, {
            retries: 2
          })
        } catch (vw) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", vw), ow = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== ow.outcome && "unreachable" !== ow.outcome && this.unanswered.get(xw.whamm) === Kw && this.unanswered.delete(xw.whamm), ow.outcome) {
          case "toppedUp": {
            tw.premiumCurrencyWalletStore.refresh();
            const ww = await bw.O.refresh({
              fresh: !0
            });
            return {
              ...ow,
              usageLeft: null === ww ? null : (0, bw.N)(ww)
            }
          }
          case "notEnoughGems":
            await tw.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await bw.O.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            tw.premiumCurrencyWalletStore.refresh(), bw.O.refresh()
        }
        return ow
      }
    };
    var nw = xw(55485),
      Vw = xw(2456),
      Iw = xw(4943),
      Nw = xw(1446);
    const Pw = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function yw(ww) {
      let {
        title: dw,
        typedGems: xw,
        usagePointsPerGem: Kw,
        topUp: Ww,
        extraButtons: Sw,
        onToppedUp: Cw,
        onNotEnoughGems: Hw
      } = ww;
      const {
        t: bw
      } = (0, vw.I)(), Dw = (0, tw.usePremiumCurrencyBalance)(!0), Yw = (0, sw.useRef)(null), [Mw, nw] = (0, sw.useState)(null === xw ? null : String(xw)), yw = null !== Mw && void 0 !== Mw ? Mw : String(function(ww) {
        return Math.max(mw.m, Math.min(100, null !== ww && void 0 !== ww ? ww : 100))
      }(Dw));
      (0, sw.useEffect)((() => {
        null === Mw && null !== Dw && null !== Yw.current && (Yw.current.value = yw, nw(yw))
      }), [Mw, Dw, yw]);
      const [Ew, fw] = (0, sw.useState)(!1), [Jw, pw] = (0, sw.useState)(null), Tw = function(ww) {
        return /^\d+$/.test(ww.trim()) ? Number(ww.trim()) : 0
      }(yw), Uw = Tw < mw.m, iw = async () => {
        if (Uw || null === Kw || Ew) return;
        fw(!0), pw(null), nw(yw);
        const ww = await Ww.buy(Tw, Kw);
        switch (fw(!1), ww.outcome) {
          case "toppedUp":
            return void Cw(ww.usageLeft);
          case "notEnoughGems":
            return void Hw(Tw);
          default:
            pw(ww.outcome)
        }
      };
      return (0, Nw.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Nw.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Nw.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: dw
          }), (0, Nw.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [bw("superBotXdTopUp:youHave"), " ", (0, Nw.jsx)(Iw.i, {
              className: "WorldCodeAiGemAmount",
              amount: Dw
            })]
          })]
        }), (0, Nw.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Nw.jsx)(Iw.m, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Nw.jsx)(Vw.b, {
            domRef: Yw,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: yw,
            ariaLabel: bw("superBotXdTopUp:gemsToSpend"),
            onValueChange: ww => {
              nw(ww), pw(null)
            },
            onEnter: () => {
              iw()
            }
          }), null !== Kw && (0, Nw.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: bw("superBotXdTopUp:usagePreview", {
              usage: (aw = Tw * Kw, (Math.round(100 * aw) / 100).toLocaleString())
            })
          })]
        }), (0, Nw.jsx)("div", {
          className: ow()("WorldCodeAiTopUpRule", Uw && "WorldCodeAiTopUpRule-warning"),
          children: bw("superBotXdTopUp:rule", {
            min: mw.m
          })
        }), null === Kw && (0, Nw.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bw("superBotXdTopUp:notSold")
        }), null !== Jw && null !== Kw && (0, Nw.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bw(Pw[Jw])
        }), (0, Nw.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Sw, (0, Nw.jsx)(Ow.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Uw || null === Kw,
            loading: Ew,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              iw()
            },
            children: (0, Nw.jsxs)("span", {
              className: ow()("WorldCodeAiTopUpBuyLabel", Ew && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [bw("superBotXdTopUp:topUp"), (0, Nw.jsx)("span", {
                children: "\xb7"
              }), (0, Nw.jsx)(Iw.i, {
                amount: Tw
              })]
            })
          })]
        })]
      });
      var aw
    }
    var Ew = xw(55512);
    xw(66366);

    function fw(ww) {
      var dw, xw;
      let {
        kind: Kw,
        typedGems: mw,
        onGetHyperRank: Dw,
        onNotEnoughGems: Yw,
        onUseBotXd: tw,
        onAskChatGpt: Vw,
        onAsk: Iw
      } = ww;
      const {
        t: Pw
      } = (0, vw.I)(), fw = (0, bw.Q)(), {
        status: Jw,
        canBuySuperRank: pw
      } = fw, Tw = null !== (dw = null === (xw = (0, nw.r)()) || void 0 === xw ? void 0 : xw.availability) && void 0 !== dw ? dw : "unavailable", Uw = "ok" === Tw, iw = null !== Vw && Ew.j[Tw], aw = (0, Cw.r)(), [Aw, jw] = (0, sw.useState)(null);
      if (null !== Aw) return (0, Nw.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Nw.jsx)(Sw.d, {
          children: Pw("superBotXdTopUp:topUpTitle")
        }), (0, Nw.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Nw.jsx)(Hw.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Nw.jsx)("span", {
            children: null === Aw.usageLeft ? Pw("superBotXdTopUp:doneNoCount") : Pw("superBotXdTopUp:done", {
              left: Aw.usageLeft
            })
          })]
        }), (0, Nw.jsx)(Ow.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Iw,
          children: Pw("superBotXdTopUp:ask")
        })]
      });
      const hw = (0, bw.L)(Jw, fw),
        qw = (ww, dw) => (0, Nw.jsx)(yw, {
          title: ww,
          typedGems: mw,
          usagePointsPerGem: hw ? Jw.usagePointsPerGem : null,
          topUp: Mw,
          onToppedUp: ww => {
            jw({
              usageLeft: ww
            })
          },
          onNotEnoughGems: Yw,
          extraButtons: dw && uw
        }),
        uw = (Uw || iw) && (0, Nw.jsxs)(Nw.Fragment, {
          children: [Uw && (0, Nw.jsx)(Ow.h, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: tw,
            children: Pw("superBotXdTopUp:useBotXd")
          }), iw && (0, Nw.jsx)(Ow.h, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: Vw,
            children: Pw("superBotXdTopUp:askChatGpt")
          })]
        }),
        rw = (0, Nw.jsxs)(Ow.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Dw,
          children: [(0, Nw.jsx)(Ww.e, {}), " ", Pw("homePage:getHyperRank")]
        }),
        lw = "outOfUsage" === Kw && !1 === (null === Jw || void 0 === Jw ? void 0 : Jw.isSuper) && !0 === pw,
        kw = lw && hw,
        Qw = null !== Jw && void 0 !== Jw && Jw.isSuper ? (0, bw.I)(Jw.resetsAt, Date.now()) : null;
      return (0, Nw.jsxs)("div", {
        className: ow()("WorldCodeAiOutOfUsage", kw && !aw && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Nw.jsx)(Sw.d, {
          children: Pw("topUp" === Kw ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), lw && (0, Nw.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Pw("noUsageLeft" === Jw.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), lw && aw && (0, Nw.jsxs)(Nw.Fragment, {
          children: [(0, Nw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [rw, (0, Nw.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Pw("superBotXdTopUp:hyperRankPitch")
            })]
          }), kw && (0, Nw.jsxs)(Nw.Fragment, {
            children: [(0, Nw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Pw("superBotXdTopUp:or")
            }), qw(Pw("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), lw && !aw && (0, Nw.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Nw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Nw.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Nw.jsx)(Ww.e, {}), " ", Pw("homePage:hyperRank")]
            }), (0, Nw.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Pw("superBotXdTopUp:hyperRankPitch")
            }), (0, Nw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: rw
            })]
          }), kw && (0, Nw.jsxs)(Nw.Fragment, {
            children: [(0, Nw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Pw("superBotXdTopUp:or")
            }), (0, Nw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: qw(Pw("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), lw && uw && (0, Nw.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: uw
        }), "topUp" === Kw && qw(Pw("superBotXdTopUp:superGems"), !1), !lw && "outOfUsage" === Kw && (0, Nw.jsxs)(Nw.Fragment, {
          children: [(0, Nw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Nw.jsx)(Hw.b, {
              name: "hourglass"
            }), (0, Nw.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Nw.jsx)("b", {
                children: Pw(null !== Jw && void 0 !== Jw && Jw.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Qw && (0, Nw.jsx)("span", {
                children: Qw
              })]
            })]
          }), qw(Pw("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66366: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);