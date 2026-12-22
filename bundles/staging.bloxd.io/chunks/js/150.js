export const id = 150;
export const ids = [150];
export const modules = {
  9467: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => DL
    });
    eI(7778);
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(7766),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1864),
      GI = eI(1853),
      uI = eI(1360),
      yI = eI(1367),
      TI = eI(1114),
      HI = eI(9473),
      vI = eI(9478),
      cI = eI(7758),
      JI = eI(9494),
      BI = (eI(9485), eI(9505)),
      hI = eI(1921),
      pI = eI(1533),
      zI = eI(1950),
      dI = eI(9510),
      CI = eI(9500),
      wI = eI(9687),
      mI = eI(9694),
      UI = eI(1336);
    const sI = BI.j - 5;

    function WI(II) {
      let {
        canEdit: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)();
      return (0, UI.jsxs)(pI.b, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, UI.jsx)(SI.d, {
          name: "gamepad"
        }), (0, UI.jsx)("p", {
          children: eI(LI ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), LI && (0, UI.jsxs)(hI.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: zI.x.myGames,
          children: [eI("creatorMonetise:noGamesLink"), (0, UI.jsx)(SI.d, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function FI(II) {
      let {
        game: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), AI = LI.products.filter((II => "membership" === II.kind)).length, XI = LI.products.filter(BI.d).length, aI = LI.products.filter(wI.x).length;
      return (0, UI.jsx)("li", {
        children: (0, UI.jsxs)(hI.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, mI.f)(LI.schematicId),
          children: [(0, UI.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, UI.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: LI.published ? LI.name : eI("creatorMonetise:gameDraft", {
                name: LI.name
              })
            }), (0, UI.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [eI("creatorMonetise:gameCounts", {
                products: LI.products.length - AI,
                memberships: AI
              }), aI > 0 && (0, UI.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: eI("creatorMonetise:gameRejected", {
                  count: aI
                })
              }), XI > 0 && (0, UI.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: eI("creatorMonetise:gameInReview", {
                  count: XI
                })
              })]
            })]
          }), (0, UI.jsx)(SI.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function lI(II) {
      let {
        owner: LI,
        justAccepted: eI,
        state: AI
      } = II;
      const {
        t: XI
      } = (0, KI.C)(), aI = null === LI, GI = "loaded" === AI.status ? AI.data : null, uI = null === GI ? 0 : (0, CI.c)(GI);
      return (0, UI.jsxs)(UI.Fragment, {
        children: [eI && (0, UI.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, UI.jsx)(SI.d, {
            name: "circle-check"
          }), XI("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === LI || void 0 === LI ? void 0 : LI.tab) && (0, UI.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, UI.jsx)(SI.d, {
            name: "ban"
          }), XI("creatorMonetise:offForCreator")]
        }), "loading" === AI.status && (0, UI.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, UI.jsx)(fI.e, {})
        }), "error" === AI.status && (0, UI.jsx)("div", {
          className: "StudioPageMessage",
          children: XI("creatorMonetise:productsFailed")
        }), null !== GI && 0 === GI.length && (0, UI.jsx)(WI, {
          canEdit: aI
        }), null !== GI && GI.length > 0 && (0, UI.jsxs)(pI.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, UI.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, UI.jsx)(SI.d, {
              name: "gamepad"
            }), XI(aI ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), aI && uI >= sI && (0, UI.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, UI.jsx)(SI.d, {
              name: "hourglass"
            }), XI("creatorMonetise:reviewCap", {
              ...dI.g,
              count: uI
            })]
          }), (0, UI.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: GI.map((II => (0, UI.jsx)(FI, {
              game: II
            }, II.schematicId)))
          })]
        })]
      })
    }
    var nI = eI(1309),
      DI = eI.n(nI),
      OI = eI(1315),
      MI = eI(2882),
      NI = eI(4089),
      ZI = eI(3143);
    const jI = [{
      id: "Products",
      icon: (0, UI.jsx)("img", {
        src: ZI.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, UI.jsx)(NI.g, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function QI() {
      const {
        t: II
      } = (0, KI.C)(), {
        userContext: LI
      } = (0, yI.d)(), eI = LI.isLoggedIn();
      return (0, UI.jsx)(GI.W, {
        className: "StudioMonetiseFix",
        onClick: () => {
          eI ? OI.h.openAccountSettings() : (0, MI.g)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: II(eI ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function iI(II) {
      let {
        status: LI,
        isOwn: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)();
      return (0, UI.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: cI.h.map((II => {
          const XI = LI.requirements[II];
          return (0, UI.jsxs)(pI.b, {
            level: 2,
            surface: "card",
            as: "li",
            className: DI()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: XI
            }),
            children: [(0, UI.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, UI.jsx)(SI.d, {
                name: XI ? "check" : "xmark"
              })
            }), (0, UI.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, UI.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: AI(`creatorMonetise:${II}`)
              }), !XI && (0, UI.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: AI(`creatorMonetise:${II}How`)
              })]
            }), !XI && eI && "accountLogin" === II && (0, UI.jsx)(QI, {})]
          }, II)
        }))
      })
    }

    function VI(II) {
      let {
        status: LI,
        isOwn: eI,
        onAccepted: XI
      } = II;
      const {
        t: fI
      } = (0, KI.C)(), [uI, TI] = (0, AI.useState)(!1), [vI, JI] = (0, AI.useState)(!1), [BI, hI] = (0, AI.useState)(!1), zI = null !== LI.agreement, {
        unmetCount: dI,
        canAccept: CI
      } = (0, cI.w)(LI, eI), wI = function(II) {
        return 0 === II ? null : 1 === II ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(dI), {
        userContext: mI
      } = (0, yI.d)();
      return (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsxs)(pI.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, UI.jsx)(GI.J, {}), (0, UI.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, UI.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, UI.jsx)(SI.d, {
                name: "sparkle"
              })
            }), (0, UI.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: eI ? fI("creatorMonetise:onboardingTitle") : (0, cI.o)(fI, LI)
            })]
          }), (0, UI.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: jI.map((II => {
              let {
                id: LI,
                icon: eI,
                titleKey: AI,
                bodyKey: XI
              } = II;
              return (0, UI.jsxs)(pI.b, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, UI.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: eI
                }), (0, UI.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: fI(AI)
                }), (0, UI.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: fI(XI)
                })]
              }, LI)
            }))
          }), eI && zI && (0, UI.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: fI("creatorMonetise:reacceptLine")
          }), !zI && (dI > 0 || !eI) && (0, UI.jsx)(iI, {
            status: LI,
            isOwn: eI
          }), eI && (0, UI.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, UI.jsxs)(GI.k, {
              className: "StudioMonetiseAccept",
              disabled: !CI,
              loading: vI,
              onClick: () => {
                aI.b ? TI(!0) : (JI(!0), hI(!1), (0, cI.c)(mI, void 0).then((II => {
                  "accepted" === II.outcome && XI(), hI("accepted" !== II.outcome), JI(!1), "failed" !== II.outcome && cI.k.answered(mI, II.status)
                })).catch((II => {
                  console.error("Failed to enable creator monetisation", II), hI(!0), JI(!1)
                })))
              },
              children: [(0, UI.jsx)(SI.d, {
                name: CI ? cI.s.icon : "lock"
              }), fI(null !== wI && void 0 !== wI ? wI : cI.s.labelKey)]
            }), BI && (0, UI.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: fI("creatorMonetise:enableFailed")
            })]
          })]
        }), uI && (0, UI.jsx)(HI.d, {
          close: () => {
            TI(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: XI
          }
        })]
      })
    }
    var EI = eI(1743),
      xI = eI(7851);
    const YI = [{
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

    function rI() {
      const {
        t: II
      } = (0, KI.C)(), [LI, eI] = (0, AI.useState)(!1), XI = () => {
        eI(!1)
      };
      return (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": II("creatorPayout:help"),
          onClick: () => {
            eI(!0)
          },
          children: (0, UI.jsx)(SI.d, {
            name: "circle-question"
          })
        }), LI && (0, UI.jsx)(EI.j, {
          close: XI,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: XI
          },
          children: (0, UI.jsxs)(xI.c, {
            className: "CreatorPayoutHelpBody",
            children: [(0, UI.jsx)("p", {
              children: II("creatorPayout:helpIntro")
            }), (0, UI.jsx)("ul", {
              children: YI.map((LI => {
                let {
                  icon: eI,
                  key: AI
                } = LI;
                return (0, UI.jsxs)("li", {
                  children: [(0, UI.jsx)(SI.d, {
                    name: eI
                  }), II(AI)]
                }, AI)
              }))
            }), (0, UI.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: II("creatorPayout:helpYours")
            }), (0, UI.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: II("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var RI = eI(7032);
    const qI = 110.01100110011001,
      tI = qI / .23,
      gI = 5.99;
    const PI = [50, 100, 150, 250, 500, 750, 1e3],
      bI = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function kI(II) {
      const LI = PI.find((LI => LI > II));
      if (void 0 !== LI) return LI;
      const {
        fromUsd: eI,
        stepUsd: AI
      } = bI.reduce(((LI, eI) => eI.fromUsd <= II ? eI : LI));
      return eI + (Math.floor((II - eI) / AI) + 1) * AI
    }

    function oI(II) {
      return Math.round(II * tI)
    }

    function IL(II) {
      const LI = [];
      for (let eI = kI(0);; eI = kI(eI)) {
        const AI = oI(eI),
          XI = II >= AI;
        if (LI.push({
            payoutUsd: eI,
            barSuperGems: AI,
            reached: XI
          }), !XI) return LI
      }
    }
    var LL = eI(2487),
      eL = eI(9698);
    const AL = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: IL(0),
      transactions: []
    };

    function XL(II, LI) {
      let {
        visible: eI,
        fading: AI
      } = LI;
      const {
        milestones: XI,
        rolledOver: aI,
        barPosition: KI
      } = II, SI = XI.length - 1, fI = Math.max(0, SI - (eI - 1)), GI = 0 === fI ? 0 : XI[fI - 1].payoutUsd, uI = 0 === fI ? 0 : XI[fI - 1].barSuperGems, yI = eI + AI, TI = [];
      for (let wI = fI, mI = GI; TI.length < yI; wI++) {
        var HI, vI;
        const II = wI < XI.length ? XI[wI] : null;
        mI = null !== (HI = null === II || void 0 === II ? void 0 : II.payoutUsd) && void 0 !== HI ? HI : kI(mI);
        const LI = wI < SI ? "reached" : wI === SI ? "next" : "ahead",
          AI = Math.max(0, TI.length + 1 - eI);
        TI.push({
          usd: mI,
          barSuperGems: null !== (vI = null === II || void 0 === II ? void 0 : II.barSuperGems) && void 0 !== vI ? vI : oI(mI),
          state: LI,
          distance: AI
        })
      }
      const cI = II => {
          let LI = uI;
          for (const [eI, AI] of TI.entries()) {
            if (II < AI.barSuperGems) return (0, LL.b)((eI + (II - LI) / (AI.barSuperGems - LI)) / yI, 0, 1);
            LI = AI.barSuperGems
          }
          return 1
        },
        JI = cI(KI),
        BI = Math.min(JI, cI(aI)),
        hI = Math.max(0, II.superGems),
        pI = (zI = II.memberCoreDays, Math.round(zI * gI * qI / 7));
      var zI;
      const dI = hI + pI === 0 ? 0 : pI / (hI + pI),
        CI = JI - BI;
      return {
        startUsd: GI,
        milestones: TI,
        fadeFrom: eI / yI,
        filled: JI,
        fill: {
          rolledOver: BI,
          superGems: CI * (1 - dI),
          memberCores: CI * dI
        },
        unlockedUsd: 0 === SI ? 0 : XI[SI - 1].payoutUsd,
        nextUsd: XI[SI].payoutUsd
      }
    }

    function aL(II) {
      return II < 1e4 ? II.toLocaleString() : (0, eL.e)(II)
    }

    function KL(II) {
      let {
        line: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), AI = function(II) {
        return null !== II.priceSuperGems && II.barSuperGems < II.priceSuperGems ? II.priceSuperGems : null
      }(LI);
      return (0, UI.jsxs)("span", {
        className: DI()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== AI && LI.barSuperGems <= 0
        }),
        children: [(0, UI.jsx)(NI.l, {}), null !== AI && (0, UI.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: AI.toLocaleString()
        }), LI.barSuperGems.toLocaleString(), null !== LI.reason && (0, UI.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: eI(`creatorPayout:reason_${LI.reason}`)
        })]
      })
    }

    function SL(II, LI) {
      var eI;
      switch (LI.kind) {
        case "adjustment":
          return II("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (eI = LI.productName) && void 0 !== eI ? eI : LI.sku
      }
    }
    const fL = (0, AI.memo)((function(II) {
        let {
          line: LI
        } = II;
        const {
          t: eI,
          selectedLanguage: AI
        } = (0, KI.C)(), XI = new Date(LI.at).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric", aI = (0, KI.c)(AI.code, "creatorPayout:salesTitle", LI.at, {
          day: "numeric",
          month: "short",
          year: XI
        });
        return (0, UI.jsxs)(pI.b, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, UI.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, UI.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: SL(eI, LI)
            }), (0, UI.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [null !== LI.gameName && (0, UI.jsx)("span", {
                className: "CreatorPayoutLineGame",
                children: LI.gameName
              }), (0, UI.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: aI
              })]
            })]
          }), (0, UI.jsx)(KL, {
            line: LI
          })]
        })
      })),
      GL = 5,
      uL = 10;

    function yL(II) {
      let {
        children: LI
      } = II;
      return (0, UI.jsx)(UI.Fragment, {
        children: (0, RI.c)() && LI
      })
    }

    function TL(II, LI) {
      return (0, UI.jsx)(fL, {
        line: II
      }, LI)
    }

    function HL(II) {
      let {
        progress: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), [XI, aI] = (0, AI.useState)(!1), {
        transactions: fI
      } = LI, GI = fI.slice(0, XI ? uL : GL);
      return (0, UI.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, UI.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: eI(null === LI.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === fI.length && (0, UI.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: eI("creatorPayout:salesNone")
        }), fI.length > 0 && (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [GI.map(TL), XI && (0, UI.jsx)(yL, {
              children: fI.slice(uL).map(((II, LI) => TL(II, uL + LI)))
            })]
          }), !XI && GI.length < fI.length && (0, UI.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, UI.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                aI(!0)
              },
              children: [eI("creatorPayout:showMore", {
                count: fI.length - GI.length
              }), (0, UI.jsx)(SI.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const vL = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function cL(II) {
      let {
        part: LI
      } = II;
      return (0, UI.jsx)("span", {
        className: vL[LI]
      })
    }
    var JL = eI(1871);
    const BL = 4,
      hL = {
        visible: 7,
        fading: 2
      },
      pL = {
        visible: 3,
        fading: 1
      };
    const zL = (0, AI.memo)((function(II) {
      let {
        usd: LI,
        barSuperGems: eI,
        state: XI,
        leftPercent: aI,
        distance: fI
      } = II;
      const {
        t: GI
      } = (0, KI.C)(), uI = (0, AI.useRef)(null), yI = "next" === XI;
      return (0, JL.e)(uI, yI), (0, UI.jsxs)("li", {
        ref: uI,
        className: DI()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${XI}`, fI > 0 && `CreatorPayoutTrackMilestone_far${fI}`),
        style: {
          left: `${aI}%`
        },
        children: [yI && (0, UI.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, UI.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: GI("creatorPayout:usd", {
            amount: aL(LI)
          })
        }), (0, UI.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === XI && (0, UI.jsx)(SI.d, {
            name: "check"
          })
        }), (0, UI.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, UI.jsx)(NI.l, {}), (0, eL.e)(eI)]
        })]
      })
    }));

    function dL(II) {
      let {
        track: LI
      } = II;
      const {
        t: eI
      } = (0, KI.C)(), {
        milestones: AI,
        fill: XI,
        filled: aI,
        startUsd: fI,
        fadeFrom: GI,
        nextUsd: uI
      } = LI, yI = AI.length, TI = {
        transform: `translateX(${0===aI?"-100%":`max(${100*(aI-1)}%, -100% + ${BL}px)`})`
      };
      return (0, UI.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, UI.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [aI > 0 && (0, UI.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*aI}%, ${BL}px)`
            }
          }), (0, UI.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": eI("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * aI),
            "aria-valuetext": eI("creatorPayout:progressNext", {
              amount: uI.toLocaleString()
            }),
            children: (0, UI.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: TI,
              children: [XI.rolledOver > 0 && (0, UI.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * XI.rolledOver + "%"
                }
              }), XI.memberCores > 0 && (0, UI.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * XI.memberCores + "%"
                }
              }), XI.superGems > 0 && (0, UI.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * XI.superGems + "%"
                }
              })]
            })
          }), (0, UI.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: TI,
            children: (0, UI.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, UI.jsx)(SI.d, {
                name: "person-running"
              })
            })
          }), (0, UI.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, UI.jsx)("li", {
              className: DI()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: fI > 0
              }),
              children: (0, UI.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: eI("creatorPayout:usd", {
                  amount: aL(fI)
                })
              })
            }), AI.map(((II, LI) => {
              let {
                usd: eI,
                barSuperGems: AI,
                state: XI,
                distance: aI
              } = II;
              return (0, UI.jsx)(zL, {
                usd: eI,
                barSuperGems: AI,
                state: XI,
                distance: aI,
                leftPercent: (LI + 1) / yI * 100
              }, eI)
            }))]
          }), (0, UI.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * GI + "%"
            }
          })]
        })
      })
    }

    function CL(II) {
      let {
        progress: LI,
        joined: eI
      } = II;
      const {
        t: AI
      } = (0, KI.C)(), XI = XL(LI, (0, TI.m)(uI.m) ? pL : hL), {
        fill: aI,
        unlockedUsd: fI
      } = XI;
      return (0, UI.jsxs)(UI.Fragment, {
        children: [(0, UI.jsx)(dL, {
          track: XI
        }), eI && (0, UI.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, UI.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [aI.rolledOver > 0 && (0, UI.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, UI.jsx)(cL, {
                part: "rolledOver"
              }), AI("creatorPayout:legendRolledOver")]
            }), (0, UI.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, UI.jsx)(cL, {
                part: "gems"
              }), AI(1 === LI.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: LI.superGems.toLocaleString()
              })]
            }), (0, UI.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, UI.jsx)(cL, {
                part: "cores"
              }), AI(1 === LI.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: LI.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, UI.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, UI.jsxs)(GI.k, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, UI.jsx)(SI.d, {
                name: "lock"
              }), fI > 0 ? AI("creatorPayout:withdrawAmount", {
                amount: fI.toLocaleString()
              }) : AI("creatorPayout:withdraw")]
            }), (0, UI.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, UI.jsx)(SI.d, {
                name: "calendar"
              }), AI("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function wL(II) {
      let {
        isOwn: LI,
        joined: eI,
        state: AI
      } = II;
      const {
        t: XI
      } = (0, KI.C)();
      let aI = AL;
      return eI && (aI = "loaded" === AI.status ? AI.data : null), (0, UI.jsxs)(pI.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, UI.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, UI.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, UI.jsx)(SI.d, {
              name: "coins"
            }), XI(LI ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, UI.jsx)(rI, {})]
        }), (0, UI.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: XI(eI ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), eI && "loading" === AI.status && (0, UI.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, UI.jsx)(fI.e, {})
        }), eI && "error" === AI.status && (0, UI.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: XI("creatorPayout:failedToLoad")
        }), null !== aI && (0, UI.jsxs)(UI.Fragment, {
          children: [(0, UI.jsx)(CL, {
            progress: aI,
            joined: eI
          }), eI && (0, UI.jsx)(HL, {
            progress: aI
          })]
        })]
      })
    }
    var mL = eI(1736),
      UL = eI(7695),
      sL = eI(9307),
      WL = eI(9705);

    function FL(II, LI) {
      const eI = new Set(II);
      for (const AI of LI) eI.add(AI.product.schematicId);
      return [...eI]
    }

    function lL(II) {
      let {
        game: {
          schematicId: LI,
          items: eI
        },
        assets: AI,
        onProduct: XI,
        onDeleted: aI
      } = II;
      const {
        t: fI
      } = (0, KI.C)(), [{
        product: GI,
        gameName: uI,
        ownerName: yI
      }] = eI;
      return (0, UI.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, UI.jsxs)(hI.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, mI.f)(LI),
          children: [fI("creatorMonetise:queueOpen", {
            game: null !== uI && void 0 !== uI ? uI : LI,
            creator: null !== yI && void 0 !== yI ? yI : GI.ownerDbId
          }), (0, UI.jsx)(SI.d, {
            name: "arrow-right"
          })]
        }), (0, UI.jsx)("ul", {
          className: "CreatorProductRows",
          children: eI.map((II => (0, UI.jsx)(WL.c, {
            product: II.product,
            count: null,
            assets: AI,
            isDeveloper: !0,
            onProduct: XI,
            onDeleted: aI,
            inReviewQueue: !0
          }, II.product.sku)))
        })]
      })
    }

    function nL(II) {
      let {
        load: {
          state: LI,
          loadingMore: eI,
          loadMore: XI,
          onProduct: aI,
          onDeleted: uI
        }
      } = II;
      const {
        t: yI
      } = (0, KI.C)(), TI = (0, UL.b)(), HI = "loaded" === LI.status ? LI.data : null, vI = (0, AI.useMemo)((() => null === HI ? [] : function(II) {
        let {
          items: LI,
          games: eI
        } = II;
        return eI.flatMap((II => {
          const eI = LI.filter((LI => LI.product.schematicId === II));
          return 0 === eI.length ? [] : [{
            schematicId: II,
            items: eI
          }]
        }))
      }(HI)), [HI]);
      return (0, UI.jsxs)(pI.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, UI.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, UI.jsx)(SI.d, {
            name: "shield-halved"
          }), yI("creatorMonetise:queueTitle")]
        }), "loading" === LI.status && (0, UI.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, UI.jsx)(fI.e, {})
        }), "error" === LI.status && (0, UI.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: yI("creatorMonetise:queueFailed")
        }), null !== HI && 0 === vI.length && (0, UI.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: yI("creatorMonetise:queueEmpty")
        }), vI.length > 0 && (0, UI.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: vI.map((II => (0, UI.jsx)(lL, {
            game: II,
            assets: TI,
            onProduct: aI,
            onDeleted: uI
          }, II.schematicId)))
        }), null !== HI && null !== HI.cursor && (0, UI.jsx)(GI.f, {
          loading: eI,
          onClick: () => {
            null !== HI.cursor && XI(HI.cursor)
          },
          children: yI("creatorMonetise:queueMore")
        })]
      })
    }

    function DL() {
      const {
        t: II
      } = (0, KI.C)(), {
        dbId: LI
      } = (0, XI.z)(), {
        userContext: eI
      } = (0, yI.d)(), hI = (0, cI.x)(LI, {
        refresh: !0
      }), [pI, zI] = (0, AI.useState)(!1), [dI, CI] = (0, AI.useState)(!1), wI = (0, AI.useRef)(null), mI = () => {
        wI.current ??= cI.g.prefetch(eI)
      };
      (0, AI.useEffect)((() => () => {
        var II;
        null === (II = wI.current) || void 0 === II || II.call(wI)
      }), []);
      const sI = void 0 === LI,
        WI = "loaded" === hI.kind ? hI.status.tab : null,
        FI = "loaded" === hI.kind && "monetiseOnboarding" === WI && null !== hI.status.agreement,
        nI = "monetiseManage" === WI || "monetiseRevoked" === WI || FI,
        DI = "monetiseManage" === WI || "monetiseRevoked" === WI && !sI,
        OI = (0, JI.q)(LI, DI),
        MI = (0, JI.u)(LI, nI),
        [NI, ZI] = (0, AI.useState)(null);
      null === NI && "loading" !== MI.status && ZI("loaded" === MI.status && MI.data.transactions.length > 0);
      const jI = (0, TI.m)(uI.m),
        QI = jI && !1 === NI,
        iI = jI && DI && null === NI,
        EI = sI && eI.playerHasRank("developer"),
        xI = function(II, LI) {
          const {
            userContext: eI,
            isUserContextUpdating: XI
          } = (0, yI.d)(), [aI, KI] = (0, sL.j)((async () => {
            const II = await (0, JI.f)(eI, null);
            return {
              ...II,
              games: FL([], II.items)
            }
          }), [eI], II && !XI, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [SI, fI] = (0, AI.useState)(!1);
          return {
            state: aI,
            loadingMore: SI,
            loadMore: II => {
              fI(!0), (0, JI.f)(eI, II).then((II => {
                KI((LI => ({
                  items: [...LI.items, ...II.items],
                  cursor: II.cursor,
                  games: FL(LI.games, II.items)
                })))
              })).catch((II => {
                console.error("Failed to load more of the creator product review queue", II), mL.NotificationProvider.showAlertPopup({
                  title: "creatorMonetise:queueFailed"
                })
              })).finally((() => {
                fI(!1)
              }))
            },
            onProduct: (0, AI.useCallback)((II => {
              KI((LI => {
                const eI = LI.items.flatMap((LI => LI.product.schematicId !== II.schematicId || LI.product.sku !== II.sku ? [LI] : (0, BI.d)(II) ? [{
                  ...LI,
                  product: II
                }] : []));
                return {
                  ...LI,
                  items: eI
                }
              })), LI(II)
            }), [KI, LI]),
            onDeleted: (0, AI.useCallback)((II => {
              KI((LI => {
                const eI = LI.items.filter((LI => LI.product.schematicId !== II.schematicId || LI.product.sku !== II.sku));
                return {
                  ...LI,
                  items: eI
                }
              }))
            }), [KI])
          }
        }(EI, OI.onProduct),
        [YI, rI] = (0, AI.useState)(!1);
      if (!YI && "loaded" === xI.state.status && xI.state.data.games.length > 0 && rI(!0), "loading" === hI.kind || EI && "loading" === xI.state.status || iI) return (0, UI.jsx)("div", {
        className: "StudioPage",
        children: (0, UI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, UI.jsx)(fI.e, {})
        })
      });
      if ("error" === hI.kind) return (0, UI.jsx)("div", {
        className: "StudioPage",
        children: (0, UI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: RI
      } = hI, qI = sI && aI.b && "monetiseManage" === RI.tab ? RI.agreement : null, tI = (0, UI.jsx)(nL, {
        load: xI
      }), gI = DI && (0, UI.jsx)(lI, {
        owner: sI ? null : RI,
        justAccepted: sI && pI,
        state: OI.state
      });
      return (0, UI.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [DI && (0, UI.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, UI.jsx)("h1", {
            className: "StudioPageTitle",
            children: sI ? II("creatorMonetise:tab") : (0, cI.o)(II, RI)
          }), qI && (0, UI.jsxs)(GI.g, {
            onPointerEnter: mI,
            onPointerDown: mI,
            onClick: () => {
              mI(), wI.current = null, CI(!0)
            },
            children: [(0, UI.jsx)(SI.d, {
              name: "file-lines"
            }), II("creatorMonetise:agreementTitle")]
          })]
        }), EI && YI && tI, "monetiseOnboarding" === RI.tab && (0, UI.jsx)(VI, {
          status: RI,
          isOwn: sI,
          onAccepted: () => {
            zI(!0)
          }
        }), "monetiseRevoked" === RI.tab && sI && (0, UI.jsx)(vI.c, {
          status: RI
        }), QI && gI, (nI || "monetiseOnboarding" === RI.tab && sI) && (0, UI.jsx)(wL, {
          isOwn: sI,
          joined: nI,
          state: MI
        }), !QI && gI, null === RI.tab && !EI && (0, UI.jsx)("div", {
          className: "StudioPageMessage",
          children: II("creatorMonetise:notOpenYet")
        }), EI && !YI && tI, dI && qI && (0, UI.jsx)(HI.d, {
          close: () => {
            CI(!1)
          },
          mode: {
            kind: "read",
            accepted: qI
          }
        })]
      })
    }
  },
  7851: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(6877),
      SI = eI(1336);

    function fI(II) {
      let {
        children: LI,
        className: eI,
        padDefaultFocus: XI = !1,
        onScrolledToEnd: fI
      } = II;
      const GI = (0, AI.useRef)(null),
        {
          after: uI
        } = (0, KI.g)(GI, "y");
      return (0, AI.useEffect)((() => {
        uI || null === fI || void 0 === fI || fI()
      }), [uI, fI]), (0, SI.jsx)("div", {
        ref: GI,
        className: aI()("ScrollToEndText", eI, {
          ScrollToEndTextMoreBelow: uI
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": XI || void 0,
        children: LI
      })
    }
  },
  9698: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      i: () => KI
    });
    const AI = [{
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

    function XI(II) {
      let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof II) {
        if (!Number.isFinite(II)) return "0";
        if (Math.abs(II) < 100) {
          const LI = II < 0 ? "-" : "",
            eI = Math.abs(II);
          return eI >= 10 ? `${LI}${eI.toFixed(1).replace(/\.0$/,"")}` : `${LI}${eI.toFixed(2).replace(/\.?0+$/,"")}`
        }
        LI = BigInt(Math.floor(II))
      } else LI = II;
      const XI = LI < 0n ? -LI : LI,
        aI = LI < 0n ? "-" : "",
        KI = XI.toString();
      if (KI.length <= eI) return `${aI}${KI}`;
      const SI = 3 * Math.floor((KI.length - 1) / 3);
      if (SI < 3) return `${aI}${KI}`;
      if (SI > 3 * AI.length) {
        const II = KI[0],
          LI = KI.slice(1, 3).replace(/0+$/, "");
        return `${aI}${LI?`${II}.${LI}`:II}e${KI.length-1}`
      }
      const {
        threshold: fI,
        suffix: GI
      } = AI[AI.length - SI / 3], uI = XI / fI, yI = Number(1000n * (XI % fI) / fI), TI = Number(uI) + yI / 1e3;
      let HI;
      return HI = TI >= 100 ? Math.floor(TI).toString() : TI >= 10 ? TI.toFixed(1).replace(/\.0$/, "") : TI.toFixed(2).replace(/\.?0+$/, ""), `${aI}${HI}${GI}`
    }
    const aI = AI.map((II => {
      let {
        threshold: LI,
        suffix: eI
      } = II;
      return {
        threshold: Number(LI),
        suffix: eI
      }
    })).filter((II => {
      let {
        threshold: LI
      } = II;
      return Number.isFinite(LI)
    }));

    function KI(II) {
      const LI = Math.abs(II),
        eI = II < 0 ? "-" : "";
      for (const {
          threshold: AI,
          suffix: XI
        }
        of aI)
        if (LI >= AI) {
          const II = LI / AI;
          if (II >= 1e3) return `${eI}${LI.toExponential(2).replace("e+","e")}`;
          let aI;
          return aI = II >= 100 ? Math.floor(II).toString() : II >= 10 ? II.toFixed(1).replace(/\.0$/, "") : II.toFixed(2).replace(/\.?0+$/, ""), `${eI}${aI}${XI}`
        } return `${eI}${LI}`
    }
  },
  9331: (II, LI, eI) => {
    eI.d(LI, {
      A: () => JI,
      D: () => pI,
      H: () => dI,
      K: () => hI,
      L: () => yI,
      M: () => GI,
      P: () => HI,
      b: () => vI,
      f: () => SI,
      g: () => KI,
      j: () => cI,
      l: () => TI,
      o: () => uI,
      r: () => aI,
      t: () => XI,
      u: () => zI,
      x: () => CI
    });
    var AI = eI(7742);
    const XI = 2e3,
      aI = 2e4;

    function KI(II) {
      return II.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function SI(II) {
      return II.replace(/\$/g, "\\$")
    }
    const fI = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function GI(II, LI) {
      fI.lastIndex = LI;
      const eI = fI.exec(II);
      return eI.index + eI[0].length
    }

    function uI(II) {
      return (0, AI.y)(II, /\s+/g, (0, AI.r)(".!?")).flatMap((II => II.split("\n")))
    }

    function yI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
      const AI = [...II.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((II => II.index)),
        XI = AI.filter((II => II < LI)),
        aI = AI.find((II => II >= eI));
      return [0 === XI.length ? 0 : XI.at(-1) + 1, void 0 === aI ? II.length : aI + 1]
    }

    function TI(II, LI) {
      const eI = II.charCodeAt(LI - 1);
      return II.slice(0, LI > 0 && LI < II.length && eI >= 55296 && eI <= 56319 ? LI - 1 : LI)
    }

    function HI(II, LI) {
      return `${LI}${II.replace(/\\/g,"\\\\").split(LI).join(`\\${LI}`)}${LI}`
    }

    function vI(II) {
      return II.charAt(0).toUpperCase() + II.slice(1)
    }

    function cI(II) {
      return Math.round(II).toLocaleString("en-US")
    }

    function JI(II) {
      return II.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((II => "" !== II))
    }
    const BI = 3;

    function hI(II, LI) {
      return JI(II).filter((II => II.length >= BI && !/\d/.test(II))).map((II => `${II} ${LI}`))
    }

    function pI(II) {
      return II.split(/[\s:_]+/).filter((II => "" !== II)).map(KI).join("[`:_\\s]+")
    }

    function zI(II) {
      return JI(II.split(".").pop())
    }

    function dI(II) {
      return II.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function CI(II) {
      let LI = null;
      return () => {
        const eI = LI ??= II();
        return eI.catch((() => {
          LI === eI && (LI = null)
        })), eI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);