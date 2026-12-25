export const id = 392;
export const ids = [392];
export const modules = {
  65923: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      WorldCodeAiOutOfUsage: () => jt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1902),
      Yt = Bt(2779),
      Dt = Bt(1577),
      dt = Bt(1357),
      xt = Bt(1815),
      nt = Bt(54923),
      Ut = Bt(54915),
      Mt = Bt(1960),
      it = Bt(1375),
      Wt = Bt(4825);
    const ft = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(tt, rt) {
        const Bt = await it.userContextManager.getCurrentUserContext(),
          kt = this.unanswered.get(Bt.whamm),
          St = (null === kt || void 0 === kt ? void 0 : kt.gems) === tt && kt.usagePointsPerGem === rt ? kt : {
            purchaseId: crypto.randomUUID(),
            gems: tt,
            usagePointsPerGem: rt
          };
        let Nt;
        this.unanswered.set(Bt.whamm, St);
        try {
          Nt = await Mt.e.makeSocialApiRequest("/social/super-bot-xd/top-up", Bt, St, {
            retries: 2
          })
        } catch (gt) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", gt), Nt = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Nt.outcome && "unreachable" !== Nt.outcome && this.unanswered.get(Bt.whamm) === St && this.unanswered.delete(Bt.whamm), Nt.outcome) {
          case "toppedUp": {
            Wt.premiumCurrencyWalletStore.refresh();
            const tt = await nt.P.refresh({
              fresh: !0
            });
            return {
              ...Nt,
              usageLeft: null === tt ? null : (0, nt.O)(tt)
            }
          }
          case "notEnoughGems":
            await Wt.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await nt.P.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Wt.premiumCurrencyWalletStore.refresh(), nt.P.refresh()
        }
        return Nt
      }
    };
    var Kt = Bt(54944),
      Zt = Bt(2241),
      Xt = Bt(4354),
      Qt = Bt(1338);
    const wt = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function ht(tt) {
      let {
        title: rt,
        typedGems: Bt,
        usagePointsPerGem: St,
        topUp: Yt,
        extraButtons: Dt,
        onToppedUp: dt,
        onNotEnoughGems: xt
      } = tt;
      const {
        t: nt
      } = (0, gt.B)(), Mt = (0, Wt.usePremiumCurrencyBalance)(), it = (0, kt.useRef)(null), [ft, Kt] = (0, kt.useState)(null === Bt ? null : String(Bt)), ht = null !== ft && void 0 !== ft ? ft : String(function(tt) {
        return Math.max(Ut.m, Math.min(100, null !== tt && void 0 !== tt ? tt : 100))
      }(Mt));
      (0, kt.useEffect)((() => {
        null === ft && null !== Mt && null !== it.current && (it.current.value = ht, Kt(ht))
      }), [ft, Mt, ht]);
      const [Ot, jt] = (0, kt.useState)(!1), [Pt, ct] = (0, kt.useState)(null), bt = function(tt) {
        return /^\d+$/.test(tt.trim()) ? Number(tt.trim()) : 0
      }(ht), mt = bt < Ut.m, yt = async () => {
        if (mt || null === St || Ot) return;
        jt(!0), ct(null), Kt(ht);
        const tt = await Yt.buy(bt, St);
        switch (jt(!1), tt.outcome) {
          case "toppedUp":
            return void dt(tt.usageLeft);
          case "notEnoughGems":
            return void xt(bt);
          default:
            ct(tt.outcome)
        }
      };
      return (0, Qt.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Qt.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Qt.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: rt
          }), (0, Qt.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [nt("superBotXdTopUp:youHave"), " ", (0, Qt.jsx)(Xt.h, {
              className: "WorldCodeAiGemAmount",
              amount: Mt
            })]
          })]
        }), (0, Qt.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Qt.jsx)(Xt.i, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Qt.jsx)(Zt.e, {
            domRef: it,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: ht,
            ariaLabel: nt("superBotXdTopUp:gemsToSpend"),
            onValueChange: tt => {
              Kt(tt), ct(null)
            },
            onEnter: () => {
              yt()
            }
          }), null !== St && (0, Qt.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: nt("superBotXdTopUp:usagePreview", {
              usage: (Ft = bt * St, (Math.round(100 * Ft) / 100).toLocaleString())
            })
          })]
        }), (0, Qt.jsx)("div", {
          className: Nt()("WorldCodeAiTopUpRule", mt && "WorldCodeAiTopUpRule-warning"),
          children: nt("superBotXdTopUp:rule", {
            min: Ut.m
          })
        }), null === St && (0, Qt.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: nt("superBotXdTopUp:notSold")
        }), null !== Pt && null !== St && (0, Qt.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: nt(wt[Pt])
        }), (0, Qt.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Dt, (0, Qt.jsx)(Lt.l, {
            className: "WorldCodeAiTopUpBuy",
            disabled: mt || null === St,
            loading: Ot,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              yt()
            },
            children: (0, Qt.jsxs)("span", {
              className: Nt()("WorldCodeAiTopUpBuyLabel", Ot && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [nt("superBotXdTopUp:topUp"), (0, Qt.jsx)("span", {
                children: "\xb7"
              }), (0, Qt.jsx)(Xt.h, {
                amount: bt
              })]
            })
          })]
        })]
      });
      var Ft
    }
    var Ot = Bt(54970);
    Bt(65929);

    function jt(tt) {
      var rt, Bt;
      let {
        kind: St,
        typedGems: Ut,
        onGetHyperRank: Mt,
        onNotEnoughGems: it,
        onUseBotXd: Wt,
        onAskChatGpt: Zt,
        onAsk: Xt
      } = tt;
      const {
        t: wt
      } = (0, gt.B)(), jt = (0, nt.R)(), {
        status: Pt,
        canBuySuperRank: ct
      } = jt, bt = null !== (rt = null === (Bt = (0, Kt.p)()) || void 0 === Bt ? void 0 : Bt.availability) && void 0 !== rt ? rt : "unavailable", mt = "ok" === bt, yt = null !== Zt && Ot.j[bt], Ft = (0, dt.y)(), [pt, st] = (0, kt.useState)(null);
      if (null !== pt) return (0, Qt.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Qt.jsx)(Dt.e, {
          children: wt("superBotXdTopUp:topUpTitle")
        }), (0, Qt.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Qt.jsx)(xt.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Qt.jsx)("span", {
            children: null === pt.usageLeft ? wt("superBotXdTopUp:doneNoCount") : wt("superBotXdTopUp:done", {
              left: pt.usageLeft
            })
          })]
        }), (0, Qt.jsx)(Lt.l, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Xt,
          children: wt("superBotXdTopUp:ask")
        })]
      });
      const Ct = (0, nt.N)(Pt, jt),
        Vt = (tt, rt) => (0, Qt.jsx)(ht, {
          title: tt,
          typedGems: Ut,
          usagePointsPerGem: Ct ? Pt.usagePointsPerGem : null,
          topUp: ft,
          onToppedUp: tt => {
            st({
              usageLeft: tt
            })
          },
          onNotEnoughGems: it,
          extraButtons: rt && Tt
        }),
        Tt = (mt || yt) && (0, Qt.jsxs)(Qt.Fragment, {
          children: [mt && (0, Qt.jsx)(Lt.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Wt,
            children: wt("superBotXdTopUp:useBotXd")
          }), yt && (0, Qt.jsx)(Lt.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: Zt,
            children: wt("superBotXdTopUp:askChatGpt")
          })]
        }),
        ut = (0, Qt.jsxs)(Lt.q, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Mt,
          children: [(0, Qt.jsx)(Yt.e, {}), " ", wt("homePage:getHyperRank")]
        }),
        Jt = "outOfUsage" === St && !1 === (null === Pt || void 0 === Pt ? void 0 : Pt.isSuper) && !0 === ct,
        At = Jt && Ct,
        qt = null !== Pt && void 0 !== Pt && Pt.isSuper ? (0, nt.M)(Pt.resetsAt, Date.now()) : null;
      return (0, Qt.jsxs)("div", {
        className: Nt()("WorldCodeAiOutOfUsage", At && !Ft && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Qt.jsx)(Dt.e, {
          children: wt("topUp" === St ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Jt && (0, Qt.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: wt("noUsageLeft" === Pt.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Jt && Ft && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [ut, (0, Qt.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: wt("superBotXdTopUp:hyperRankPitch")
            })]
          }), At && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: wt("superBotXdTopUp:or")
            }), Vt(wt("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Jt && !Ft && (0, Qt.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Qt.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Qt.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Qt.jsx)(Yt.e, {}), " ", wt("homePage:hyperRank")]
            }), (0, Qt.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: wt("superBotXdTopUp:hyperRankPitch")
            }), (0, Qt.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: ut
            })]
          }), At && (0, Qt.jsxs)(Qt.Fragment, {
            children: [(0, Qt.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: wt("superBotXdTopUp:or")
            }), (0, Qt.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Vt(wt("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Jt && Tt && (0, Qt.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Tt
        }), "topUp" === St && Vt(wt("superBotXdTopUp:superGems"), !1), !Jt && "outOfUsage" === St && (0, Qt.jsxs)(Qt.Fragment, {
          children: [(0, Qt.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Qt.jsx)(xt.b, {
              name: "hourglass"
            }), (0, Qt.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Qt.jsx)("b", {
                children: wt(null !== Pt && void 0 !== Pt && Pt.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== qt && (0, Qt.jsx)("span", {
                children: qt
              })]
            })]
          }), Vt(wt("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  65929: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);