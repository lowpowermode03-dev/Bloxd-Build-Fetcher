export const id = 150;
export const ids = [150];
export const modules = {
  9616: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => nL
    });
    yF(7883);
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(7875),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1945),
      HF = yF(1936),
      NF = yF(1368),
      rF = yF(1374),
      AF = yF(1078),
      CF = yF(9623),
      JF = yF(9628),
      GF = yF(7869),
      eF = yF(9648),
      bF = (yF(9635), yF(9652)),
      vF = yF(2001),
      QF = yF(1546),
      MF = yF(2038),
      wF = yF(9657),
      aF = yF(9650),
      RF = yF(9851),
      qF = yF(9854),
      gF = yF(1343);
    const fF = bF.l - 5;

    function tF(FF) {
      let {
        canEdit: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)();
      return (0, gF.jsxs)(QF.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, gF.jsx)(pF.b, {
          name: "gamepad"
        }), (0, gF.jsx)("p", {
          children: yF(LF ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), LF && (0, gF.jsxs)(vF.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: MF.r.myGames,
          children: [yF("creatorMonetise:noGamesLink"), (0, gF.jsx)(pF.b, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function XF(FF) {
      let {
        game: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), EF = LF.products.filter((FF => "membership" === FF.kind)).length, VF = LF.products.filter(bF.h).length, UF = LF.products.filter(RF.t).length;
      return (0, gF.jsx)("li", {
        children: (0, gF.jsxs)(vF.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, qF.f)(LF.schematicId),
          children: [(0, gF.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, gF.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: LF.published ? LF.name : yF("creatorMonetise:gameDraft", {
                name: LF.name
              })
            }), (0, gF.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [yF("creatorMonetise:gameCounts", {
                products: LF.products.length - EF,
                memberships: EF
              }), UF > 0 && (0, gF.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: yF("creatorMonetise:gameRejected", {
                  count: UF
                })
              }), VF > 0 && (0, gF.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: yF("creatorMonetise:gameInReview", {
                  count: VF
                })
              })]
            })]
          }), (0, gF.jsx)(pF.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function kF(FF) {
      let {
        owner: LF,
        justAccepted: yF,
        state: EF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)(), UF = null === LF, HF = "loaded" === EF.status ? EF.data : null, NF = null === HF ? 0 : (0, aF.c)(HF);
      return (0, gF.jsxs)(gF.Fragment, {
        children: [yF && (0, gF.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, gF.jsx)(pF.b, {
            name: "circle-check"
          }), VF("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === LF || void 0 === LF ? void 0 : LF.tab) && (0, gF.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, gF.jsx)(pF.b, {
            name: "ban"
          }), VF("creatorMonetise:offForCreator")]
        }), "loading" === EF.status && (0, gF.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, gF.jsx)(uF.c, {})
        }), "error" === EF.status && (0, gF.jsx)("div", {
          className: "StudioPageMessage",
          children: VF("creatorMonetise:productsFailed")
        }), null !== HF && 0 === HF.length && (0, gF.jsx)(tF, {
          canEdit: UF
        }), null !== HF && HF.length > 0 && (0, gF.jsxs)(QF.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, gF.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, gF.jsx)(pF.b, {
              name: "gamepad"
            }), VF(UF ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), UF && NF >= fF && (0, gF.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, gF.jsx)(pF.b, {
              name: "hourglass"
            }), VF("creatorMonetise:reviewCap", {
              ...wF.e,
              count: NF
            })]
          }), (0, gF.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: HF.map((FF => (0, gF.jsx)(XF, {
              game: FF
            }, FF.schematicId)))
          })]
        })]
      })
    }
    var PF = yF(1302),
      nF = yF.n(PF),
      IF = yF(1309),
      DF = yF(2939),
      WF = yF(4183),
      KF = yF(3239);
    const cF = [{
      id: "Products",
      icon: (0, gF.jsx)("img", {
        src: KF.d[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, gF.jsx)(WF.h, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function mF() {
      const {
        t: FF
      } = (0, ZF.H)(), {
        userContext: LF
      } = (0, rF.e)(), yF = LF.isLoggedIn();
      return (0, gF.jsx)(HF.R, {
        className: "StudioMonetiseFix",
        onClick: () => {
          yF ? IF.e.openAccountSettings() : (0, DF.c)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: FF(yF ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function hF(FF) {
      let {
        status: LF,
        isOwn: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)();
      return (0, gF.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: GF.k.map((FF => {
          const VF = LF.requirements[FF];
          return (0, gF.jsxs)(QF.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: nF()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: VF
            }),
            children: [(0, gF.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, gF.jsx)(pF.b, {
                name: VF ? "check" : "xmark"
              })
            }), (0, gF.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, gF.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: EF(`creatorMonetise:${FF}`)
              }), !VF && (0, gF.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: EF(`creatorMonetise:${FF}How`)
              })]
            }), !VF && yF && "accountLogin" === FF && (0, gF.jsx)(mF, {})]
          }, FF)
        }))
      })
    }

    function zF(FF) {
      let {
        status: LF,
        isOwn: yF,
        onAccepted: VF
      } = FF;
      const {
        t: uF
      } = (0, ZF.H)(), [NF, AF] = (0, EF.useState)(!1), [JF, eF] = (0, EF.useState)(!1), [bF, vF] = (0, EF.useState)(!1), MF = null !== LF.agreement, {
        unmetCount: wF,
        canAccept: aF
      } = (0, GF.x)(LF, yF), RF = function(FF) {
        return 0 === FF ? null : 1 === FF ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(wF), {
        userContext: qF
      } = (0, rF.e)();
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsxs)(QF.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, gF.jsx)(HF.C, {}), (0, gF.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, gF.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, gF.jsx)(pF.b, {
                name: "sparkle"
              })
            }), (0, gF.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: yF ? uF("creatorMonetise:onboardingTitle") : (0, GF.r)(uF, LF)
            })]
          }), (0, gF.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: cF.map((FF => {
              let {
                id: LF,
                icon: yF,
                titleKey: EF,
                bodyKey: VF
              } = FF;
              return (0, gF.jsxs)(QF.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, gF.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: yF
                }), (0, gF.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: uF(EF)
                }), (0, gF.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: uF(VF)
                })]
              }, LF)
            }))
          }), yF && MF && (0, gF.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: uF("creatorMonetise:reacceptLine")
          }), !MF && (wF > 0 || !yF) && (0, gF.jsx)(hF, {
            status: LF,
            isOwn: yF
          }), yF && (0, gF.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, gF.jsxs)(HF.i, {
              className: "StudioMonetiseAccept",
              disabled: !aF,
              loading: JF,
              onClick: () => {
                UF.d ? AF(!0) : (eF(!0), vF(!1), (0, GF.e)(qF, void 0).then((FF => {
                  "accepted" === FF.outcome && VF(), vF("accepted" !== FF.outcome), eF(!1), "failed" !== FF.outcome && GF.o.answered(qF, FF.status)
                })).catch((FF => {
                  console.error("Failed to enable creator monetisation", FF), vF(!0), eF(!1)
                })))
              },
              children: [(0, gF.jsx)(pF.b, {
                name: aF ? GF.u.icon : "lock"
              }), uF(null !== RF && void 0 !== RF ? RF : GF.u.labelKey)]
            }), bF && (0, gF.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: uF("creatorMonetise:enableFailed")
            })]
          })]
        }), NF && (0, gF.jsx)(CF.b, {
          close: () => {
            AF(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: VF
          }
        })]
      })
    }
    var BF = yF(1798),
      oF = yF(7948);
    const sF = [{
      icon: "store",
      key: "creatorPayout:helpStores"
    }, {
      icon: "globe",
      key: "creatorPayout:helpServers"
    }, {
      icon: "rocket-launch",
      key: "creatorPayout:helpMarketing"
    }, {
      icon: "house",
      key: "creatorPayout:helpTeam"
    }];

    function SF() {
      const {
        t: FF
      } = (0, ZF.H)(), [LF, yF] = (0, EF.useState)(!1), VF = () => {
        yF(!1)
      };
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": FF("creatorPayout:help"),
          onClick: () => {
            yF(!0)
          },
          children: (0, gF.jsx)(pF.b, {
            name: "circle-question"
          })
        }), LF && (0, gF.jsx)(BF.h, {
          close: VF,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: VF
          },
          children: (0, gF.jsxs)(oF.d, {
            className: "CreatorPayoutHelpBody",
            children: [(0, gF.jsx)("p", {
              children: FF("creatorPayout:helpIntro")
            }), (0, gF.jsx)("ul", {
              children: sF.map((LF => {
                let {
                  icon: yF,
                  key: EF
                } = LF;
                return (0, gF.jsxs)("li", {
                  children: [(0, gF.jsx)(pF.b, {
                    name: yF
                  }), FF(EF)]
                }, EF)
              }))
            }), (0, gF.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: FF("creatorPayout:helpYours")
            }), (0, gF.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: FF("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var lF = yF(7178);
    const OF = 110.01100110011001,
      jF = OF / .23,
      YF = 5.99;
    const xF = [50, 100, 150, 250, 500, 750, 1e3],
      TF = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function iF(FF) {
      const LF = xF.find((LF => LF > FF));
      if (void 0 !== LF) return LF;
      const {
        fromUsd: yF,
        stepUsd: EF
      } = TF.reduce(((LF, yF) => yF.fromUsd <= FF ? yF : LF));
      return yF + (Math.floor((FF - yF) / EF) + 1) * EF
    }

    function dF(FF) {
      return Math.round(FF * jF)
    }

    function FL(FF) {
      const LF = [];
      for (let yF = iF(0);; yF = iF(yF)) {
        const EF = dF(yF),
          VF = FF >= EF;
        if (LF.push({
            payoutUsd: yF,
            barSuperGems: EF,
            reached: VF
          }), !VF) return LF
      }
    }
    var LL = yF(2589),
      yL = yF(9862);
    const EL = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: FL(0),
      transactions: []
    };

    function VL(FF, LF) {
      let {
        visible: yF,
        fading: EF
      } = LF;
      const {
        milestones: VF,
        rolledOver: UF,
        barPosition: ZF
      } = FF, pF = VF.length - 1, uF = Math.max(0, pF - (yF - 1)), HF = 0 === uF ? 0 : VF[uF - 1].payoutUsd, NF = 0 === uF ? 0 : VF[uF - 1].barSuperGems, rF = yF + EF, AF = [];
      for (let RF = uF, qF = HF; AF.length < rF; RF++) {
        var CF, JF;
        const FF = RF < VF.length ? VF[RF] : null;
        qF = null !== (CF = null === FF || void 0 === FF ? void 0 : FF.payoutUsd) && void 0 !== CF ? CF : iF(qF);
        const LF = RF < pF ? "reached" : RF === pF ? "next" : "ahead",
          EF = Math.max(0, AF.length + 1 - yF);
        AF.push({
          usd: qF,
          barSuperGems: null !== (JF = null === FF || void 0 === FF ? void 0 : FF.barSuperGems) && void 0 !== JF ? JF : dF(qF),
          state: LF,
          distance: EF
        })
      }
      const GF = FF => {
          let LF = NF;
          for (const [yF, EF] of AF.entries()) {
            if (FF < EF.barSuperGems) return (0, LL.e)((yF + (FF - LF) / (EF.barSuperGems - LF)) / rF, 0, 1);
            LF = EF.barSuperGems
          }
          return 1
        },
        eF = GF(ZF),
        bF = Math.min(eF, GF(UF)),
        vF = Math.max(0, FF.superGems),
        QF = (MF = FF.memberCoreDays, Math.round(MF * YF * OF / 7));
      var MF;
      const wF = vF + QF === 0 ? 0 : QF / (vF + QF),
        aF = eF - bF;
      return {
        startUsd: HF,
        milestones: AF,
        fadeFrom: yF / rF,
        filled: eF,
        fill: {
          rolledOver: bF,
          superGems: aF * (1 - wF),
          memberCores: aF * wF
        },
        unlockedUsd: 0 === pF ? 0 : VF[pF - 1].payoutUsd,
        nextUsd: VF[pF].payoutUsd
      }
    }

    function UL(FF) {
      return FF < 1e4 ? FF.toLocaleString() : (0, yL.b)(FF)
    }

    function ZL(FF) {
      let {
        line: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), EF = function(FF) {
        return null !== FF.priceSuperGems && FF.barSuperGems < FF.priceSuperGems ? FF.priceSuperGems : null
      }(LF);
      return (0, gF.jsxs)("span", {
        className: nF()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== EF && LF.barSuperGems <= 0
        }),
        children: [(0, gF.jsx)(WF.n, {}), null !== EF && (0, gF.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: EF.toLocaleString()
        }), LF.barSuperGems.toLocaleString(), null !== LF.reason && (0, gF.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: yF(`creatorPayout:reason_${LF.reason}`)
        })]
      })
    }

    function pL(FF, LF) {
      var yF;
      switch (LF.kind) {
        case "adjustment":
          return FF("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (yF = LF.productName) && void 0 !== yF ? yF : LF.sku
      }
    }
    const uL = (0, EF.memo)((function(FF) {
        let {
          line: LF
        } = FF;
        const {
          t: yF,
          selectedLanguage: EF
        } = (0, ZF.H)(), VF = new Date(LF.at).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric", UF = (0, ZF.f)(EF.code, "creatorPayout:salesTitle", LF.at, {
          day: "numeric",
          month: "short",
          year: VF
        });
        return (0, gF.jsxs)(QF.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, gF.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, gF.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: pL(yF, LF)
            }), (0, gF.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [null !== LF.gameName && (0, gF.jsx)("span", {
                className: "CreatorPayoutLineGame",
                children: LF.gameName
              }), (0, gF.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: UF
              })]
            })]
          }), (0, gF.jsx)(ZL, {
            line: LF
          })]
        })
      })),
      HL = 5,
      NL = 10;

    function rL(FF) {
      let {
        children: LF
      } = FF;
      return (0, gF.jsx)(gF.Fragment, {
        children: (0, lF.b)() && LF
      })
    }

    function AL(FF, LF) {
      return (0, gF.jsx)(uL, {
        line: FF
      }, LF)
    }

    function CL(FF) {
      let {
        progress: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), [VF, UF] = (0, EF.useState)(!1), {
        transactions: uF
      } = LF, HF = uF.slice(0, VF ? NL : HL);
      return (0, gF.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, gF.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: yF(null === LF.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === uF.length && (0, gF.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: yF("creatorPayout:salesNone")
        }), uF.length > 0 && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [HF.map(AL), VF && (0, gF.jsx)(rL, {
              children: uF.slice(NL).map(((FF, LF) => AL(FF, NL + LF)))
            })]
          }), !VF && HF.length < uF.length && (0, gF.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, gF.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                UF(!0)
              },
              children: [yF("creatorPayout:showMore", {
                count: uF.length - HF.length
              }), (0, gF.jsx)(pF.b, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const JL = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function GL(FF) {
      let {
        part: LF
      } = FF;
      return (0, gF.jsx)("span", {
        className: JL[LF]
      })
    }
    var eL = yF(1952);
    const bL = 4,
      vL = {
        visible: 7,
        fading: 2
      },
      QL = {
        visible: 3,
        fading: 1
      };
    const ML = (0, EF.memo)((function(FF) {
      let {
        usd: LF,
        barSuperGems: yF,
        state: VF,
        leftPercent: UF,
        distance: uF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)(), NF = (0, EF.useRef)(null), rF = "next" === VF;
      return (0, eL.e)(NF, rF), (0, gF.jsxs)("li", {
        ref: NF,
        className: nF()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${VF}`, uF > 0 && `CreatorPayoutTrackMilestone_far${uF}`),
        style: {
          left: `${UF}%`
        },
        children: [rF && (0, gF.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, gF.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: HF("creatorPayout:usd", {
            amount: UL(LF)
          })
        }), (0, gF.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === VF && (0, gF.jsx)(pF.b, {
            name: "check"
          })
        }), (0, gF.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, gF.jsx)(WF.n, {}), (0, yL.b)(yF)]
        })]
      })
    }));

    function wL(FF) {
      let {
        track: LF
      } = FF;
      const {
        t: yF
      } = (0, ZF.H)(), {
        milestones: EF,
        fill: VF,
        filled: UF,
        startUsd: uF,
        fadeFrom: HF,
        nextUsd: NF
      } = LF, rF = EF.length, AF = {
        transform: `translateX(${0===UF?"-100%":`max(${100*(UF-1)}%, -100% + ${bL}px)`})`
      };
      return (0, gF.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, gF.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [UF > 0 && (0, gF.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*UF}%, ${bL}px)`
            }
          }), (0, gF.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": yF("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * UF),
            "aria-valuetext": yF("creatorPayout:progressNext", {
              amount: NF.toLocaleString()
            }),
            children: (0, gF.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: AF,
              children: [VF.rolledOver > 0 && (0, gF.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * VF.rolledOver + "%"
                }
              }), VF.memberCores > 0 && (0, gF.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * VF.memberCores + "%"
                }
              }), VF.superGems > 0 && (0, gF.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * VF.superGems + "%"
                }
              })]
            })
          }), (0, gF.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: AF,
            children: (0, gF.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, gF.jsx)(pF.b, {
                name: "person-running"
              })
            })
          }), (0, gF.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, gF.jsx)("li", {
              className: nF()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: uF > 0
              }),
              children: (0, gF.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: yF("creatorPayout:usd", {
                  amount: UL(uF)
                })
              })
            }), EF.map(((FF, LF) => {
              let {
                usd: yF,
                barSuperGems: EF,
                state: VF,
                distance: UF
              } = FF;
              return (0, gF.jsx)(ML, {
                usd: yF,
                barSuperGems: EF,
                state: VF,
                distance: UF,
                leftPercent: (LF + 1) / rF * 100
              }, yF)
            }))]
          }), (0, gF.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * HF + "%"
            }
          })]
        })
      })
    }

    function aL(FF) {
      let {
        progress: LF,
        joined: yF
      } = FF;
      const {
        t: EF
      } = (0, ZF.H)(), VF = VL(LF, (0, AF.l)(NF.q) ? QL : vL), {
        fill: UF,
        unlockedUsd: uF
      } = VF;
      return (0, gF.jsxs)(gF.Fragment, {
        children: [(0, gF.jsx)(wL, {
          track: VF
        }), yF && (0, gF.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, gF.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [UF.rolledOver > 0 && (0, gF.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, gF.jsx)(GL, {
                part: "rolledOver"
              }), EF("creatorPayout:legendRolledOver")]
            }), (0, gF.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, gF.jsx)(GL, {
                part: "gems"
              }), EF(1 === LF.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: LF.superGems.toLocaleString()
              })]
            }), (0, gF.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, gF.jsx)(GL, {
                part: "cores"
              }), EF(1 === LF.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: LF.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, gF.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, gF.jsxs)(HF.i, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, gF.jsx)(pF.b, {
                name: "lock"
              }), uF > 0 ? EF("creatorPayout:withdrawAmount", {
                amount: uF.toLocaleString()
              }) : EF("creatorPayout:withdraw")]
            }), (0, gF.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, gF.jsx)(pF.b, {
                name: "calendar"
              }), EF("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function RL(FF) {
      let {
        isOwn: LF,
        joined: yF,
        state: EF
      } = FF;
      const {
        t: VF
      } = (0, ZF.H)();
      let UF = EL;
      return yF && (UF = "loaded" === EF.status ? EF.data : null), (0, gF.jsxs)(QF.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, gF.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, gF.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, gF.jsx)(pF.b, {
              name: "coins"
            }), VF(LF ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, gF.jsx)(SF, {})]
        }), (0, gF.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: VF(yF ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), yF && "loading" === EF.status && (0, gF.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, gF.jsx)(uF.c, {})
        }), yF && "error" === EF.status && (0, gF.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: VF("creatorPayout:failedToLoad")
        }), null !== UF && (0, gF.jsxs)(gF.Fragment, {
          children: [(0, gF.jsx)(aL, {
            progress: UF,
            joined: yF
          }), yF && (0, gF.jsx)(CL, {
            progress: UF
          })]
        })]
      })
    }
    var qL = yF(1789),
      gL = yF(7780),
      fL = yF(9448),
      tL = yF(9866);

    function XL(FF, LF) {
      const yF = new Set(FF);
      for (const EF of LF) yF.add(EF.product.schematicId);
      return [...yF]
    }

    function kL(FF) {
      let {
        game: {
          schematicId: LF,
          items: yF
        },
        assets: EF,
        onProduct: VF,
        onDeleted: UF
      } = FF;
      const {
        t: uF
      } = (0, ZF.H)(), [{
        product: HF,
        gameName: NF,
        ownerName: rF
      }] = yF;
      return (0, gF.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, gF.jsxs)(vF.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, qF.f)(LF),
          children: [uF("creatorMonetise:queueOpen", {
            game: null !== NF && void 0 !== NF ? NF : LF,
            creator: null !== rF && void 0 !== rF ? rF : HF.ownerDbId
          }), (0, gF.jsx)(pF.b, {
            name: "arrow-right"
          })]
        }), (0, gF.jsx)("ul", {
          className: "CreatorProductRows",
          children: yF.map((FF => (0, gF.jsx)(tL.e, {
            product: FF.product,
            count: null,
            assets: EF,
            isDeveloper: !0,
            onProduct: VF,
            onDeleted: UF,
            inReviewQueue: !0
          }, FF.product.sku)))
        })]
      })
    }

    function PL(FF) {
      let {
        load: {
          state: LF,
          loadingMore: yF,
          loadMore: VF,
          onProduct: UF,
          onDeleted: NF
        }
      } = FF;
      const {
        t: rF
      } = (0, ZF.H)(), AF = (0, gL.d)(), CF = "loaded" === LF.status ? LF.data : null, JF = (0, EF.useMemo)((() => null === CF ? [] : function(FF) {
        let {
          items: LF,
          games: yF
        } = FF;
        return yF.flatMap((FF => {
          const yF = LF.filter((LF => LF.product.schematicId === FF));
          return 0 === yF.length ? [] : [{
            schematicId: FF,
            items: yF
          }]
        }))
      }(CF)), [CF]);
      return (0, gF.jsxs)(QF.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, gF.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, gF.jsx)(pF.b, {
            name: "shield-halved"
          }), rF("creatorMonetise:queueTitle")]
        }), "loading" === LF.status && (0, gF.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, gF.jsx)(uF.c, {})
        }), "error" === LF.status && (0, gF.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: rF("creatorMonetise:queueFailed")
        }), null !== CF && 0 === JF.length && (0, gF.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: rF("creatorMonetise:queueEmpty")
        }), JF.length > 0 && (0, gF.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: JF.map((FF => (0, gF.jsx)(kL, {
            game: FF,
            assets: AF,
            onProduct: UF,
            onDeleted: NF
          }, FF.schematicId)))
        }), null !== CF && null !== CF.cursor && (0, gF.jsx)(HF.d, {
          loading: yF,
          onClick: () => {
            null !== CF.cursor && VF(CF.cursor)
          },
          children: rF("creatorMonetise:queueMore")
        })]
      })
    }

    function nL() {
      const {
        t: FF
      } = (0, ZF.H)(), {
        dbId: LF
      } = (0, VF.s)(), {
        userContext: yF
      } = (0, rF.e)(), vF = (0, GF.A)(LF, {
        refresh: !0
      }), [QF, MF] = (0, EF.useState)(!1), [wF, aF] = (0, EF.useState)(!1), RF = (0, EF.useRef)(null), qF = () => {
        RF.current ??= GF.g.prefetch(yF)
      };
      (0, EF.useEffect)((() => () => {
        var FF;
        null === (FF = RF.current) || void 0 === FF || FF.call(RF)
      }), []);
      const fF = void 0 === LF,
        tF = "loaded" === vF.kind ? vF.status.tab : null,
        XF = "loaded" === vF.kind && "monetiseOnboarding" === tF && null !== vF.status.agreement,
        PF = "monetiseManage" === tF || "monetiseRevoked" === tF || XF,
        nF = "monetiseManage" === tF || "monetiseRevoked" === tF && !fF,
        IF = (0, eF.r)(LF, nF),
        DF = (0, eF.v)(LF, PF),
        [WF, KF] = (0, EF.useState)(null);
      null === WF && "loading" !== DF.status && KF("loaded" === DF.status && DF.data.transactions.length > 0);
      const cF = (0, AF.l)(NF.q),
        mF = cF && !1 === WF,
        hF = cF && nF && null === WF,
        BF = fF && yF.playerHasRank("developer"),
        oF = function(FF, LF) {
          const {
            userContext: yF,
            isUserContextUpdating: VF
          } = (0, rF.e)(), [UF, ZF] = (0, fL.f)((async () => {
            const FF = await (0, eF.h)(yF, null);
            return {
              ...FF,
              games: XL([], FF.items)
            }
          }), [yF], FF && !VF, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [pF, uF] = (0, EF.useState)(!1);
          return {
            state: UF,
            loadingMore: pF,
            loadMore: FF => {
              uF(!0), (0, eF.h)(yF, FF).then((FF => {
                ZF((LF => ({
                  items: [...LF.items, ...FF.items],
                  cursor: FF.cursor,
                  games: XL(LF.games, FF.items)
                })))
              })).catch((FF => {
                console.error("Failed to load more of the creator product review queue", FF), qL.NotificationProvider.showAlertPopup({
                  title: "creatorMonetise:queueFailed"
                })
              })).finally((() => {
                uF(!1)
              }))
            },
            onProduct: (0, EF.useCallback)((FF => {
              ZF((LF => {
                const yF = LF.items.flatMap((LF => LF.product.schematicId !== FF.schematicId || LF.product.sku !== FF.sku ? [LF] : (0, bF.h)(FF) ? [{
                  ...LF,
                  product: FF
                }] : []));
                return {
                  ...LF,
                  items: yF
                }
              })), LF(FF)
            }), [ZF, LF]),
            onDeleted: (0, EF.useCallback)((FF => {
              ZF((LF => {
                const yF = LF.items.filter((LF => LF.product.schematicId !== FF.schematicId || LF.product.sku !== FF.sku));
                return {
                  ...LF,
                  items: yF
                }
              }))
            }), [ZF])
          }
        }(BF, IF.onProduct),
        [sF, SF] = (0, EF.useState)(!1);
      if (!sF && "loaded" === oF.state.status && oF.state.data.games.length > 0 && SF(!0), "loading" === vF.kind || BF && "loading" === oF.state.status || hF) return (0, gF.jsx)("div", {
        className: "StudioPage",
        children: (0, gF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, gF.jsx)(uF.c, {})
        })
      });
      if ("error" === vF.kind) return (0, gF.jsx)("div", {
        className: "StudioPage",
        children: (0, gF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: lF
      } = vF, OF = fF && UF.d && "monetiseManage" === lF.tab ? lF.agreement : null, jF = (0, gF.jsx)(PL, {
        load: oF
      }), YF = nF && (0, gF.jsx)(kF, {
        owner: fF ? null : lF,
        justAccepted: fF && QF,
        state: IF.state
      });
      return (0, gF.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [nF && (0, gF.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, gF.jsx)("h1", {
            className: "StudioPageTitle",
            children: fF ? FF("creatorMonetise:tab") : (0, GF.r)(FF, lF)
          }), OF && (0, gF.jsxs)(HF.e, {
            onPointerEnter: qF,
            onPointerDown: qF,
            onClick: () => {
              qF(), RF.current = null, aF(!0)
            },
            children: [(0, gF.jsx)(pF.b, {
              name: "file-lines"
            }), FF("creatorMonetise:agreementTitle")]
          })]
        }), BF && sF && jF, "monetiseOnboarding" === lF.tab && (0, gF.jsx)(zF, {
          status: lF,
          isOwn: fF,
          onAccepted: () => {
            MF(!0)
          }
        }), "monetiseRevoked" === lF.tab && fF && (0, gF.jsx)(JF.b, {
          status: lF
        }), mF && YF, (PF || "monetiseOnboarding" === lF.tab && fF) && (0, gF.jsx)(RL, {
          isOwn: fF,
          joined: PF,
          state: DF
        }), !mF && YF, null === lF.tab && !BF && (0, gF.jsx)("div", {
          className: "StudioPageMessage",
          children: FF("creatorMonetise:notOpenYet")
        }), BF && !sF && jF, wF && OF && (0, gF.jsx)(CF.b, {
          close: () => {
            aF(!1)
          },
          mode: {
            kind: "read",
            accepted: OF
          }
        })]
      })
    }
  },
  7948: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7046),
      pF = yF(1343);

    function uF(FF) {
      let {
        children: LF,
        className: yF,
        padDefaultFocus: VF = !1,
        onScrolledToEnd: uF
      } = FF;
      const HF = (0, EF.useRef)(null),
        {
          after: NF
        } = (0, ZF.d)(HF, "y");
      return (0, EF.useEffect)((() => {
        NF || null === uF || void 0 === uF || uF()
      }), [NF, uF]), (0, pF.jsx)("div", {
        ref: HF,
        className: UF()("ScrollToEndText", yF, {
          ScrollToEndTextMoreBelow: NF
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": VF || void 0,
        children: LF
      })
    }
  },
  9862: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      f: () => ZF
    });
    const EF = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function VF(FF) {
      let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof FF) {
        if (!Number.isFinite(FF)) return "0";
        if (Math.abs(FF) < 100) {
          const LF = FF < 0 ? "-" : "",
            yF = Math.abs(FF);
          return yF >= 10 ? `${LF}${yF.toFixed(1).replace(/\.0$/,"")}` : `${LF}${yF.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LF = BigInt(Math.floor(FF))
      } else LF = FF;
      const VF = LF < 0n ? -LF : LF,
        UF = LF < 0n ? "-" : "",
        ZF = VF.toString();
      if (ZF.length <= yF) return `${UF}${ZF}`;
      const pF = 3 * Math.floor((ZF.length - 1) / 3);
      if (pF < 3) return `${UF}${ZF}`;
      if (pF > 3 * EF.length) {
        const FF = ZF[0],
          LF = ZF.slice(1, 3).replace(/0+$/, "");
        return `${UF}${LF?`${FF}.${LF}`:FF}e${ZF.length-1}`
      }
      const {
        threshold: uF,
        suffix: HF
      } = EF[EF.length - pF / 3], NF = VF / uF, rF = Number(1000n * (VF % uF) / uF), AF = Number(NF) + rF / 1e3;
      let CF;
      return CF = AF >= 100 ? Math.floor(AF).toString() : AF >= 10 ? AF.toFixed(1).replace(/\.0$/, "") : AF.toFixed(2).replace(/\.?0+$/, ""), `${UF}${CF}${HF}`
    }
    const UF = EF.map((FF => {
      let {
        threshold: LF,
        suffix: yF
      } = FF;
      return {
        threshold: Number(LF),
        suffix: yF
      }
    })).filter((FF => {
      let {
        threshold: LF
      } = FF;
      return Number.isFinite(LF)
    }));

    function ZF(FF) {
      const LF = Math.abs(FF),
        yF = FF < 0 ? "-" : "";
      for (const {
          threshold: EF,
          suffix: VF
        }
        of UF)
        if (LF >= EF) {
          const FF = LF / EF;
          if (FF >= 1e3) return `${yF}${LF.toExponential(2).replace("e+","e")}`;
          let UF;
          return UF = FF >= 100 ? Math.floor(FF).toString() : FF >= 10 ? FF.toFixed(1).replace(/\.0$/, "") : FF.toFixed(2).replace(/\.?0+$/, ""), `${yF}${UF}${VF}`
        } return `${yF}${LF}`
    }
  },
  9469: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => aF,
      E: () => eF,
      F: () => QF,
      I: () => wF,
      J: () => vF,
      K: () => rF,
      N: () => HF,
      P: () => CF,
      d: () => JF,
      h: () => pF,
      k: () => ZF,
      m: () => GF,
      n: () => AF,
      q: () => NF,
      s: () => UF,
      w: () => VF,
      y: () => MF
    });
    var EF = yF(7844);
    const VF = 2e3,
      UF = 2e4;

    function ZF(FF) {
      return FF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function pF(FF) {
      return FF.replace(/\$/g, "\\$")
    }
    const uF = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function HF(FF, LF) {
      uF.lastIndex = LF;
      const yF = uF.exec(FF);
      return yF.index + yF[0].length
    }

    function NF(FF) {
      return (0, EF.B)(FF, /\s+/g, (0, EF.y)(".!?")).flatMap((FF => FF.split("\n")))
    }

    function rF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
      const EF = [...FF.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((FF => FF.index)),
        VF = EF.filter((FF => FF < LF)),
        UF = EF.find((FF => FF >= yF));
      return [0 === VF.length ? 0 : VF.at(-1) + 1, void 0 === UF ? FF.length : UF + 1]
    }

    function AF(FF, LF) {
      const yF = FF.charCodeAt(LF - 1);
      return FF.slice(0, LF > 0 && LF < FF.length && yF >= 55296 && yF <= 56319 ? LF - 1 : LF)
    }

    function CF(FF, LF) {
      return `${LF}${FF.replace(/\\/g,"\\\\").split(LF).join(`\\${LF}`)}${LF}`
    }

    function JF(FF) {
      return FF.charAt(0).toUpperCase() + FF.slice(1)
    }

    function GF(FF) {
      return Math.round(FF).toLocaleString("en-US")
    }

    function eF(FF) {
      return FF.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((FF => "" !== FF))
    }
    const bF = 3;

    function vF(FF, LF) {
      return eF(FF).filter((FF => FF.length >= bF && !/\d/.test(FF))).map((FF => `${FF} ${LF}`))
    }

    function QF(FF) {
      return FF.split(/[\s:_]+/).filter((FF => "" !== FF)).map(ZF).join("[`:_\\s]+")
    }

    function MF(FF) {
      return eF(FF.split(".").pop())
    }

    function wF(FF) {
      return FF.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function aF(FF) {
      let LF = null;
      return () => {
        const yF = LF ??= FF();
        return yF.catch((() => {
          LF === yF && (LF = null)
        })), yF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);