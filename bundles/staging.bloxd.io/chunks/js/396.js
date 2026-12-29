export const id = 396;
export const ids = [396];
export const modules = {
  66774: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      WorldCodeAiOutOfUsage: () => Qh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1924),
      Zh = Bh(2828),
      Rh = Bh(1569),
      nh = Bh(1384),
      oh = Bh(1835),
      Wh = Bh(55549),
      Th = Bh(55545),
      Hh = Bh(1965),
      th = Bh(1391),
      fh = Bh(5300);
    const Xh = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(hh, bh) {
        const Bh = await th.userContextManager.getCurrentUserContext(),
          xh = this.unanswered.get(Bh.whamm),
          Vh = (null === xh || void 0 === xh ? void 0 : xh.gems) === hh && xh.usagePointsPerGem === bh ? xh : {
            purchaseId: crypto.randomUUID(),
            gems: hh,
            usagePointsPerGem: bh
          };
        let kh;
        this.unanswered.set(Bh.whamm, Vh);
        try {
          kh = await Hh.c.makeSocialApiRequest("/social/super-bot-xd/top-up", Bh, Vh, {
            retries: 2
          })
        } catch (Oh) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Oh), kh = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== kh.outcome && "unreachable" !== kh.outcome && this.unanswered.get(Bh.whamm) === Vh && this.unanswered.delete(Bh.whamm), kh.outcome) {
          case "toppedUp": {
            fh.premiumCurrencyWalletStore.refresh();
            const hh = await Wh.V.refresh({
              fresh: !0
            });
            return {
              ...kh,
              usageLeft: null === hh ? null : (0, Wh.S)(hh)
            }
          }
          case "notEnoughGems":
            await fh.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Wh.V.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            fh.premiumCurrencyWalletStore.refresh(), Wh.V.refresh()
        }
        return kh
      }
    };
    var Kh = Bh(55581),
      mh = Bh(2240),
      wh = Bh(4803),
      lh = Bh(1364);
    const Ch = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function ih(hh) {
      let {
        title: bh,
        typedGems: Bh,
        usagePointsPerGem: Vh,
        topUp: Zh,
        extraButtons: Rh,
        onToppedUp: nh,
        onNotEnoughGems: oh
      } = hh;
      const {
        t: Wh
      } = (0, Oh.D)(), Hh = (0, fh.usePremiumCurrencyBalance)(!0), th = (0, xh.useRef)(null), [Xh, Kh] = (0, xh.useState)(null === Bh ? null : String(Bh)), ih = null !== Xh && void 0 !== Xh ? Xh : String(function(hh) {
        return Math.max(Th.o, Math.min(100, null !== hh && void 0 !== hh ? hh : 100))
      }(Hh));
      (0, xh.useEffect)((() => {
        null === Xh && null !== Hh && null !== th.current && (th.current.value = ih, Kh(ih))
      }), [Xh, Hh, ih]);
      const [Yh, Qh] = (0, xh.useState)(!1), [Lh, ph] = (0, xh.useState)(null), dh = function(hh) {
        return /^\d+$/.test(hh.trim()) ? Number(hh.trim()) : 0
      }(ih), Ih = dh < Th.o, Jh = async () => {
        if (Ih || null === Vh || Yh) return;
        Qh(!0), ph(null), Kh(ih);
        const hh = await Zh.buy(dh, Vh);
        switch (Qh(!1), hh.outcome) {
          case "toppedUp":
            return void nh(hh.usageLeft);
          case "notEnoughGems":
            return void oh(dh);
          default:
            ph(hh.outcome)
        }
      };
      return (0, lh.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, lh.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, lh.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: bh
          }), (0, lh.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Wh("superBotXdTopUp:youHave"), " ", (0, lh.jsx)(wh.j, {
              className: "WorldCodeAiGemAmount",
              amount: Hh
            })]
          })]
        }), (0, lh.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, lh.jsx)(wh.n, {
            className: "WorldCodeAiTopUpGem"
          }), (0, lh.jsx)(mh.b, {
            domRef: th,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: ih,
            ariaLabel: Wh("superBotXdTopUp:gemsToSpend"),
            onValueChange: hh => {
              Kh(hh), ph(null)
            },
            onEnter: () => {
              Jh()
            }
          }), null !== Vh && (0, lh.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Wh("superBotXdTopUp:usagePreview", {
              usage: (Sh = dh * Vh, (Math.round(100 * Sh) / 100).toLocaleString())
            })
          })]
        }), (0, lh.jsx)("div", {
          className: kh()("WorldCodeAiTopUpRule", Ih && "WorldCodeAiTopUpRule-warning"),
          children: Wh("superBotXdTopUp:rule", {
            min: Th.o
          })
        }), null === Vh && (0, lh.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Wh("superBotXdTopUp:notSold")
        }), null !== Lh && null !== Vh && (0, lh.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Wh(Ch[Lh])
        }), (0, lh.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Rh, (0, lh.jsx)(vh.l, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Ih || null === Vh,
            loading: Yh,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Jh()
            },
            children: (0, lh.jsxs)("span", {
              className: kh()("WorldCodeAiTopUpBuyLabel", Yh && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Wh("superBotXdTopUp:topUp"), (0, lh.jsx)("span", {
                children: "\xb7"
              }), (0, lh.jsx)(wh.j, {
                amount: dh
              })]
            })
          })]
        })]
      });
      var Sh
    }
    var Yh = Bh(55601);
    Bh(66776);

    function Qh(hh) {
      var bh, Bh;
      let {
        kind: Vh,
        typedGems: Th,
        onGetHyperRank: Hh,
        onNotEnoughGems: th,
        onUseBotXd: fh,
        onAskChatGpt: mh,
        onAsk: wh
      } = hh;
      const {
        t: Ch
      } = (0, Oh.D)(), Qh = (0, Wh.Z)(), {
        status: Lh,
        canBuySuperRank: ph
      } = Qh, dh = null !== (bh = null === (Bh = (0, Kh.t)()) || void 0 === Bh ? void 0 : Bh.availability) && void 0 !== bh ? bh : "unavailable", Ih = "ok" === dh, Jh = null !== mh && Yh.g[dh], Sh = (0, nh.v)(), [ah, Nh] = (0, xh.useState)(null);
      if (null !== ah) return (0, lh.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, lh.jsx)(Rh.e, {
          children: Ch("superBotXdTopUp:topUpTitle")
        }), (0, lh.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, lh.jsx)(oh.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, lh.jsx)("span", {
            children: null === ah.usageLeft ? Ch("superBotXdTopUp:doneNoCount") : Ch("superBotXdTopUp:done", {
              left: ah.usageLeft
            })
          })]
        }), (0, lh.jsx)(vh.l, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: wh,
          children: Ch("superBotXdTopUp:ask")
        })]
      });
      const gh = (0, Wh.P)(Lh, Qh),
        Fh = (hh, bh) => (0, lh.jsx)(ih, {
          title: hh,
          typedGems: Th,
          usagePointsPerGem: gh ? Lh.usagePointsPerGem : null,
          topUp: Xh,
          onToppedUp: hh => {
            Nh({
              usageLeft: hh
            })
          },
          onNotEnoughGems: th,
          extraButtons: bh && sh
        }),
        sh = (Ih || Jh) && (0, lh.jsxs)(lh.Fragment, {
          children: [Ih && (0, lh.jsx)(vh.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: fh,
            children: Ch("superBotXdTopUp:useBotXd")
          }), Jh && (0, lh.jsx)(vh.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: mh,
            children: Ch("superBotXdTopUp:askChatGpt")
          })]
        }),
        qh = (0, lh.jsxs)(vh.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Hh,
          children: [(0, lh.jsx)(Zh.e, {}), " ", Ch("homePage:getHyperRank")]
        }),
        zh = "outOfUsage" === Vh && !1 === (null === Lh || void 0 === Lh ? void 0 : Lh.isSuper) && !0 === ph,
        ch = zh && gh,
        Dh = null !== Lh && void 0 !== Lh && Lh.isSuper ? (0, Wh.L)(Lh.resetsAt, Date.now()) : null;
      return (0, lh.jsxs)("div", {
        className: kh()("WorldCodeAiOutOfUsage", ch && !Sh && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, lh.jsx)(Rh.e, {
          children: Ch("topUp" === Vh ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), zh && (0, lh.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Ch("noUsageLeft" === Lh.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), zh && Sh && (0, lh.jsxs)(lh.Fragment, {
          children: [(0, lh.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [qh, (0, lh.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Ch("superBotXdTopUp:hyperRankPitch")
            })]
          }), ch && (0, lh.jsxs)(lh.Fragment, {
            children: [(0, lh.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Ch("superBotXdTopUp:or")
            }), Fh(Ch("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), zh && !Sh && (0, lh.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, lh.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, lh.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, lh.jsx)(Zh.e, {}), " ", Ch("homePage:hyperRank")]
            }), (0, lh.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Ch("superBotXdTopUp:hyperRankPitch")
            }), (0, lh.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: qh
            })]
          }), ch && (0, lh.jsxs)(lh.Fragment, {
            children: [(0, lh.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Ch("superBotXdTopUp:or")
            }), (0, lh.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Fh(Ch("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), zh && sh && (0, lh.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: sh
        }), "topUp" === Vh && Fh(Ch("superBotXdTopUp:superGems"), !1), !zh && "outOfUsage" === Vh && (0, lh.jsxs)(lh.Fragment, {
          children: [(0, lh.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, lh.jsx)(oh.b, {
              name: "hourglass"
            }), (0, lh.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, lh.jsx)("b", {
                children: Ch(null !== Lh && void 0 !== Lh && Lh.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Dh && (0, lh.jsx)("span", {
                children: Dh
              })]
            })]
          }), Fh(Ch("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66776: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);