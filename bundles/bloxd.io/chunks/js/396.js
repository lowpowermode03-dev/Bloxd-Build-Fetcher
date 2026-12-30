export const id = 396;
export const ids = [396];
export const modules = {
  66768: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      WorldCodeAiOutOfUsage: () => cm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1946),
      Pm = Um(2923),
      Lm = Um(1585),
      Fm = Um(1373),
      hm = Um(1844),
      bm = Um(55678),
      am = Um(55676),
      km = Um(1988),
      Rm = Um(1385),
      lm = Um(5352);
    const Im = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(mm, Hm) {
        const Um = await Rm.userContextManager.getCurrentUserContext(),
          dm = this.unanswered.get(Um.whamm),
          xm = (null === dm || void 0 === dm ? void 0 : dm.gems) === mm && dm.usagePointsPerGem === Hm ? dm : {
            purchaseId: crypto.randomUUID(),
            gems: mm,
            usagePointsPerGem: Hm
          };
        let Am;
        this.unanswered.set(Um.whamm, xm);
        try {
          Am = await km.d.makeSocialApiRequest("/social/super-bot-xd/top-up", Um, xm, {
            retries: 2
          })
        } catch (Dm) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Dm), Am = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Am.outcome && "unreachable" !== Am.outcome && this.unanswered.get(Um.whamm) === xm && this.unanswered.delete(Um.whamm), Am.outcome) {
          case "toppedUp": {
            lm.premiumCurrencyWalletStore.refresh();
            const mm = await bm.bb.refresh({
              fresh: !0
            });
            return {
              ...Am,
              usageLeft: null === mm ? null : (0, bm.Z)(mm)
            }
          }
          case "notEnoughGems":
            await lm.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await bm.bb.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            lm.premiumCurrencyWalletStore.refresh(), bm.bb.refresh()
        }
        return Am
      }
    };
    var Nm = Um(55703),
      sm = Um(2317),
      pm = Um(4911),
      Mm = Um(1361);
    const Km = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Qm(mm) {
      let {
        title: Hm,
        typedGems: Um,
        usagePointsPerGem: xm,
        topUp: Pm,
        extraButtons: Lm,
        onToppedUp: Fm,
        onNotEnoughGems: hm
      } = mm;
      const {
        t: bm
      } = (0, Dm.I)(), km = (0, lm.usePremiumCurrencyBalance)(!0), Rm = (0, dm.useRef)(null), [Im, Nm] = (0, dm.useState)(null === Um ? null : String(Um)), Qm = null !== Im && void 0 !== Im ? Im : String(function(mm) {
        return Math.max(am.l, Math.min(100, null !== mm && void 0 !== mm ? mm : 100))
      }(km));
      (0, dm.useEffect)((() => {
        null === Im && null !== km && null !== Rm.current && (Rm.current.value = Qm, Nm(Qm))
      }), [Im, km, Qm]);
      const [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(null), jm = function(mm) {
        return /^\d+$/.test(mm.trim()) ? Number(mm.trim()) : 0
      }(Qm), Zm = jm < am.l, Cm = async () => {
        if (Zm || null === xm || qm) return;
        cm(!0), tm(null), Nm(Qm);
        const mm = await Pm.buy(jm, xm);
        switch (cm(!1), mm.outcome) {
          case "toppedUp":
            return void Fm(mm.usageLeft);
          case "notEnoughGems":
            return void hm(jm);
          default:
            tm(mm.outcome)
        }
      };
      return (0, Mm.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Mm.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Mm.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Hm
          }), (0, Mm.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [bm("superBotXdTopUp:youHave"), " ", (0, Mm.jsx)(pm.d, {
              className: "WorldCodeAiGemAmount",
              amount: km
            })]
          })]
        }), (0, Mm.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Mm.jsx)(pm.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Mm.jsx)(sm.b, {
            domRef: Rm,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Qm,
            ariaLabel: bm("superBotXdTopUp:gemsToSpend"),
            onValueChange: mm => {
              Nm(mm), tm(null)
            },
            onEnter: () => {
              Cm()
            }
          }), null !== xm && (0, Mm.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: bm("superBotXdTopUp:usagePreview", {
              usage: (nm = jm * xm, (Math.round(100 * nm) / 100).toLocaleString())
            })
          })]
        }), (0, Mm.jsx)("div", {
          className: Am()("WorldCodeAiTopUpRule", Zm && "WorldCodeAiTopUpRule-warning"),
          children: bm("superBotXdTopUp:rule", {
            min: am.l
          })
        }), null === xm && (0, Mm.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bm("superBotXdTopUp:notSold")
        }), null !== Xm && null !== xm && (0, Mm.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bm(Km[Xm])
        }), (0, Mm.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Lm, (0, Mm.jsx)(Bm.h, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Zm || null === xm,
            loading: qm,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Cm()
            },
            children: (0, Mm.jsxs)("span", {
              className: Am()("WorldCodeAiTopUpBuyLabel", qm && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [bm("superBotXdTopUp:topUp"), (0, Mm.jsx)("span", {
                children: "\xb7"
              }), (0, Mm.jsx)(pm.d, {
                amount: jm
              })]
            })
          })]
        })]
      });
      var nm
    }
    var qm = Um(55725);
    Um(66774);

    function cm(mm) {
      var Hm, Um;
      let {
        kind: xm,
        typedGems: am,
        onGetHyperRank: km,
        onNotEnoughGems: Rm,
        onUseBotXd: lm,
        onAskChatGpt: sm,
        onAsk: pm
      } = mm;
      const {
        t: Km
      } = (0, Dm.I)(), cm = (0, bm.db)(), {
        status: Xm,
        canBuySuperRank: tm
      } = cm, jm = null !== (Hm = null === (Um = (0, Nm.p)()) || void 0 === Um ? void 0 : Um.availability) && void 0 !== Hm ? Hm : "unavailable", Zm = "ok" === jm, Cm = null !== sm && qm.k[jm], nm = (0, Fm.x)(), [om, zm] = (0, dm.useState)(null);
      if (null !== om) return (0, Mm.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Mm.jsx)(Lm.b, {
          children: Km("superBotXdTopUp:topUpTitle")
        }), (0, Mm.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Mm.jsx)(hm.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Mm.jsx)("span", {
            children: null === om.usageLeft ? Km("superBotXdTopUp:doneNoCount") : Km("superBotXdTopUp:done", {
              left: om.usageLeft
            })
          })]
        }), (0, Mm.jsx)(Bm.h, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: pm,
          children: Km("superBotXdTopUp:ask")
        })]
      });
      const Jm = (0, bm.X)(Xm, cm),
        um = (mm, Hm) => (0, Mm.jsx)(Qm, {
          title: mm,
          typedGems: am,
          usagePointsPerGem: Jm ? Xm.usagePointsPerGem : null,
          topUp: Im,
          onToppedUp: mm => {
            zm({
              usageLeft: mm
            })
          },
          onNotEnoughGems: Rm,
          extraButtons: Hm && Tm
        }),
        Tm = (Zm || Cm) && (0, Mm.jsxs)(Mm.Fragment, {
          children: [Zm && (0, Mm.jsx)(Bm.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: lm,
            children: Km("superBotXdTopUp:useBotXd")
          }), Cm && (0, Mm.jsx)(Bm.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: sm,
            children: Km("superBotXdTopUp:askChatGpt")
          })]
        }),
        em = (0, Mm.jsxs)(Bm.o, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: km,
          children: [(0, Mm.jsx)(Pm.b, {}), " ", Km("homePage:getHyperRank")]
        }),
        Sm = "outOfUsage" === xm && !1 === (null === Xm || void 0 === Xm ? void 0 : Xm.isSuper) && !0 === tm,
        rm = Sm && Jm,
        gm = null !== Xm && void 0 !== Xm && Xm.isSuper ? (0, bm.T)(Xm.resetsAt, Date.now()) : null;
      return (0, Mm.jsxs)("div", {
        className: Am()("WorldCodeAiOutOfUsage", rm && !nm && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Mm.jsx)(Lm.b, {
          children: Km("topUp" === xm ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Sm && (0, Mm.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Km("noUsageLeft" === Xm.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Sm && nm && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [em, (0, Mm.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Km("superBotXdTopUp:hyperRankPitch")
            })]
          }), rm && (0, Mm.jsxs)(Mm.Fragment, {
            children: [(0, Mm.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Km("superBotXdTopUp:or")
            }), um(Km("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Sm && !nm && (0, Mm.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Mm.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Mm.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Mm.jsx)(Pm.b, {}), " ", Km("homePage:hyperRank")]
            }), (0, Mm.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Km("superBotXdTopUp:hyperRankPitch")
            }), (0, Mm.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: em
            })]
          }), rm && (0, Mm.jsxs)(Mm.Fragment, {
            children: [(0, Mm.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Km("superBotXdTopUp:or")
            }), (0, Mm.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: um(Km("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Sm && Tm && (0, Mm.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Tm
        }), "topUp" === xm && um(Km("superBotXdTopUp:superGems"), !1), !Sm && "outOfUsage" === xm && (0, Mm.jsxs)(Mm.Fragment, {
          children: [(0, Mm.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Mm.jsx)(hm.d, {
              name: "hourglass"
            }), (0, Mm.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Mm.jsx)("b", {
                children: Km(null !== Xm && void 0 !== Xm && Xm.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== gm && (0, Mm.jsx)("span", {
                children: gm
              })]
            })]
          }), um(Km("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66774: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);