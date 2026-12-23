export const id = 152;
export const ids = [152];
export const modules = {
  9721: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => UG
    });
    FV(7981);
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(7972),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1988),
      IV = FV(1979),
      dV = FV(1463),
      XV = FV(1472),
      MV = FV(1186),
      LV = FV(9727),
      jV = FV(9733),
      RV = FV(7969),
      eV = FV(9741),
      gV = (FV(9736), FV(9755)),
      YV = FV(2043),
      wV = FV(1649),
      oV = FV(2069),
      OV = FV(9758),
      tV = FV(9750),
      qV = FV(9964),
      AV = FV(9969),
      TV = FV(1444);
    const cV = gV.h - 5;

    function pV(VV) {
      let {
        canEdit: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)();
      return (0, TV.jsxs)(wV.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, TV.jsx)(KV.e, {
          name: "gamepad"
        }), (0, TV.jsx)("p", {
          children: FV(GV ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), GV && (0, TV.jsxs)(YV.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: oV.u.myGames,
          children: [FV("creatorMonetise:noGamesLink"), (0, TV.jsx)(KV.e, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function aV(VV) {
      let {
        game: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), kV = GV.products.filter((VV => "membership" === VV.kind)).length, iV = GV.products.filter(gV.f).length, lV = GV.products.filter(qV.v).length;
      return (0, TV.jsx)("li", {
        children: (0, TV.jsxs)(YV.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, AV.d)(GV.schematicId),
          children: [(0, TV.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, TV.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: GV.published ? GV.name : FV("creatorMonetise:gameDraft", {
                name: GV.name
              })
            }), (0, TV.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [FV("creatorMonetise:gameCounts", {
                products: GV.products.length - kV,
                memberships: kV
              }), lV > 0 && (0, TV.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: FV("creatorMonetise:gameRejected", {
                  count: lV
                })
              }), iV > 0 && (0, TV.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: FV("creatorMonetise:gameInReview", {
                  count: iV
                })
              })]
            })]
          }), (0, TV.jsx)(KV.e, {
            name: "arrow-right"
          })]
        })
      })
    }

    function BV(VV) {
      let {
        owner: GV,
        justAccepted: FV,
        state: kV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), lV = null === GV, IV = "loaded" === kV.status ? kV.data : null, dV = null === IV ? 0 : (0, tV.c)(IV);
      return (0, TV.jsxs)(TV.Fragment, {
        children: [FV && (0, TV.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, TV.jsx)(KV.e, {
            name: "circle-check"
          }), iV("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === GV || void 0 === GV ? void 0 : GV.tab) && (0, TV.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, TV.jsx)(KV.e, {
            name: "ban"
          }), iV("creatorMonetise:offForCreator")]
        }), "loading" === kV.status && (0, TV.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, TV.jsx)(yV.c, {})
        }), "error" === kV.status && (0, TV.jsx)("div", {
          className: "StudioPageMessage",
          children: iV("creatorMonetise:productsFailed")
        }), null !== IV && 0 === IV.length && (0, TV.jsx)(pV, {
          canEdit: lV
        }), null !== IV && IV.length > 0 && (0, TV.jsxs)(wV.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, TV.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, TV.jsx)(KV.e, {
              name: "gamepad"
            }), iV(lV ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), lV && dV >= cV && (0, TV.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, TV.jsx)(KV.e, {
              name: "hourglass"
            }), iV("creatorMonetise:reviewCap", {
              ...OV.g,
              count: dV
            })]
          }), (0, TV.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: IV.map((VV => (0, TV.jsx)(aV, {
              game: VV
            }, VV.schematicId)))
          })]
        })]
      })
    }
    var mV = FV(1414),
      DV = FV.n(mV),
      CV = FV(1422),
      UV = FV(2972),
      JV = FV(4260),
      EV = FV(3258);
    const uV = [{
      id: "Products",
      icon: (0, TV.jsx)("img", {
        src: EV.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, TV.jsx)(JV.i, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function rV() {
      const {
        t: VV
      } = (0, fV.D)(), {
        userContext: GV
      } = (0, XV.e)(), FV = GV.isLoggedIn();
      return (0, TV.jsx)(IV.W, {
        className: "StudioMonetiseFix",
        onClick: () => {
          FV ? CV.f.openAccountSettings() : (0, UV.d)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: VV(FV ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function ZV(VV) {
      let {
        status: GV,
        isOwn: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)();
      return (0, TV.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: RV.f.map((VV => {
          const iV = GV.requirements[VV];
          return (0, TV.jsxs)(wV.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: DV()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: iV
            }),
            children: [(0, TV.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, TV.jsx)(KV.e, {
                name: iV ? "check" : "xmark"
              })
            }), (0, TV.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, TV.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: kV(`creatorMonetise:${VV}`)
              }), !iV && (0, TV.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: kV(`creatorMonetise:${VV}How`)
              })]
            }), !iV && FV && "accountLogin" === VV && (0, TV.jsx)(rV, {})]
          }, VV)
        }))
      })
    }

    function WV(VV) {
      let {
        status: GV,
        isOwn: FV,
        onAccepted: iV
      } = VV;
      const {
        t: yV
      } = (0, fV.D)(), [dV, MV] = (0, kV.useState)(!1), [jV, eV] = (0, kV.useState)(!1), [gV, YV] = (0, kV.useState)(!1), oV = null !== GV.agreement, {
        unmetCount: OV,
        canAccept: tV
      } = (0, RV.r)(GV, FV), qV = function(VV) {
        return 0 === VV ? null : 1 === VV ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(OV), {
        userContext: AV
      } = (0, XV.e)();
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsxs)(wV.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, TV.jsx)(IV.I, {}), (0, TV.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, TV.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, TV.jsx)(KV.e, {
                name: "sparkle"
              })
            }), (0, TV.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: FV ? yV("creatorMonetise:onboardingTitle") : (0, RV.l)(yV, GV)
            })]
          }), (0, TV.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: uV.map((VV => {
              let {
                id: GV,
                icon: FV,
                titleKey: kV,
                bodyKey: iV
              } = VV;
              return (0, TV.jsxs)(wV.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, TV.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: FV
                }), (0, TV.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: yV(kV)
                }), (0, TV.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: yV(iV)
                })]
              }, GV)
            }))
          }), FV && oV && (0, TV.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: yV("creatorMonetise:reacceptLine")
          }), !oV && (OV > 0 || !FV) && (0, TV.jsx)(ZV, {
            status: GV,
            isOwn: FV
          }), FV && (0, TV.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, TV.jsxs)(IV.h, {
              className: "StudioMonetiseAccept",
              disabled: !tV,
              loading: jV,
              onClick: () => {
                lV.e ? MV(!0) : (eV(!0), YV(!1), (0, RV.b)(AV, void 0).then((VV => {
                  "accepted" === VV.outcome && iV(), YV("accepted" !== VV.outcome), eV(!1), "failed" !== VV.outcome && RV.h.answered(AV, VV.status)
                })).catch((VV => {
                  console.error("Failed to enable creator monetisation", VV), YV(!0), eV(!1)
                })))
              },
              children: [(0, TV.jsx)(KV.e, {
                name: tV ? RV.o.icon : "lock"
              }), yV(null !== qV && void 0 !== qV ? qV : RV.o.labelKey)]
            }), gV && (0, TV.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: yV("creatorMonetise:enableFailed")
            })]
          })]
        }), dV && (0, TV.jsx)(LV.b, {
          close: () => {
            MV(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: iV
          }
        })]
      })
    }
    var vV = FV(1870),
      SV = FV(8051);
    const PV = [{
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

    function HV() {
      const {
        t: VV
      } = (0, fV.D)(), [GV, FV] = (0, kV.useState)(!1), iV = () => {
        FV(!1)
      };
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": VV("creatorPayout:help"),
          onClick: () => {
            FV(!0)
          },
          children: (0, TV.jsx)(KV.e, {
            name: "circle-question"
          })
        }), GV && (0, TV.jsx)(vV.i, {
          close: iV,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: iV
          },
          children: (0, TV.jsxs)(SV.b, {
            className: "CreatorPayoutHelpBody",
            children: [(0, TV.jsx)("p", {
              children: VV("creatorPayout:helpIntro")
            }), (0, TV.jsx)("ul", {
              children: PV.map((GV => {
                let {
                  icon: FV,
                  key: kV
                } = GV;
                return (0, TV.jsxs)("li", {
                  children: [(0, TV.jsx)(KV.e, {
                    name: FV
                  }), VV(kV)]
                }, kV)
              }))
            }), (0, TV.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: VV("creatorPayout:helpYours")
            }), (0, TV.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: VV("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var nV = FV(7231);
    const xV = 110.01100110011001,
      sV = xV / .23,
      NV = 5.99;
    const zV = [50, 100, 150, 250, 500, 750, 1e3],
      bV = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function hV(VV) {
      const GV = zV.find((GV => GV > VV));
      if (void 0 !== GV) return GV;
      const {
        fromUsd: FV,
        stepUsd: kV
      } = bV.reduce(((GV, FV) => FV.fromUsd <= VV ? FV : GV));
      return FV + (Math.floor((VV - FV) / kV) + 1) * kV
    }

    function QV(VV) {
      return Math.round(VV * sV)
    }

    function VG(VV) {
      const GV = [];
      for (let FV = hV(0);; FV = hV(FV)) {
        const kV = QV(FV),
          iV = VV >= kV;
        if (GV.push({
            payoutUsd: FV,
            barSuperGems: kV,
            reached: iV
          }), !iV) return GV
      }
    }
    var GG = FV(2603),
      FG = FV(9974);
    const kG = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: VG(0),
      transactions: []
    };

    function iG(VV, GV) {
      let {
        visible: FV,
        fading: kV
      } = GV;
      const {
        milestones: iV,
        rolledOver: lV,
        barPosition: fV
      } = VV, KV = iV.length - 1, yV = Math.max(0, KV - (FV - 1)), IV = 0 === yV ? 0 : iV[yV - 1].payoutUsd, dV = 0 === yV ? 0 : iV[yV - 1].barSuperGems, XV = FV + kV, MV = [];
      for (let qV = yV, AV = IV; MV.length < XV; qV++) {
        var LV, jV;
        const VV = qV < iV.length ? iV[qV] : null;
        AV = null !== (LV = null === VV || void 0 === VV ? void 0 : VV.payoutUsd) && void 0 !== LV ? LV : hV(AV);
        const GV = qV < KV ? "reached" : qV === KV ? "next" : "ahead",
          kV = Math.max(0, MV.length + 1 - FV);
        MV.push({
          usd: AV,
          barSuperGems: null !== (jV = null === VV || void 0 === VV ? void 0 : VV.barSuperGems) && void 0 !== jV ? jV : QV(AV),
          state: GV,
          distance: kV
        })
      }
      const RV = VV => {
          let GV = dV;
          for (const [FV, kV] of MV.entries()) {
            if (VV < kV.barSuperGems) return (0, GG.d)((FV + (VV - GV) / (kV.barSuperGems - GV)) / XV, 0, 1);
            GV = kV.barSuperGems
          }
          return 1
        },
        eV = RV(fV),
        gV = Math.min(eV, RV(lV)),
        YV = Math.max(0, VV.superGems),
        wV = (oV = VV.memberCoreDays, Math.round(oV * NV * xV / 7));
      var oV;
      const OV = YV + wV === 0 ? 0 : wV / (YV + wV),
        tV = eV - gV;
      return {
        startUsd: IV,
        milestones: MV,
        fadeFrom: FV / XV,
        filled: eV,
        fill: {
          rolledOver: gV,
          superGems: tV * (1 - OV),
          memberCores: tV * OV
        },
        unlockedUsd: 0 === KV ? 0 : iV[KV - 1].payoutUsd,
        nextUsd: iV[KV].payoutUsd
      }
    }

    function lG(VV) {
      return VV < 1e4 ? VV.toLocaleString() : (0, FG.b)(VV)
    }
    var fG = FV(9981),
      KG = FV(9986);

    function yG(VV) {
      let {
        line: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), kV = function(VV) {
        return null !== VV.priceSuperGems && VV.barSuperGems < VV.priceSuperGems ? VV.priceSuperGems : null
      }(GV);
      return (0, TV.jsxs)("span", {
        className: DV()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== kV && GV.barSuperGems <= 0
        }),
        children: [(0, TV.jsx)(JV.l, {}), null !== kV && (0, TV.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: kV.toLocaleString()
        }), GV.barSuperGems.toLocaleString(), null !== GV.reason && (0, TV.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: FV(`creatorPayout:reason_${GV.reason}`)
        })]
      })
    }

    function IG(VV, GV) {
      var FV, kV;
      switch (GV.kind) {
        case "adjustment":
          return null !== (FV = GV.note) && void 0 !== FV ? FV : VV("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (kV = GV.productName) && void 0 !== kV ? kV : GV.sku
      }
    }
    const dG = (0, kV.memo)((function(VV) {
        var GV, FV;
        let {
          line: kV,
          isOwn: iV
        } = VV;
        const {
          t: lV,
          selectedLanguage: KV
        } = (0, fV.D)(), yV = (0, fG.b)(KV.code, null !== (GV = null === (FV = kV.purchase) || void 0 === FV ? void 0 : FV.at) && void 0 !== GV ? GV : kV.at);
        return (0, TV.jsxs)(wV.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, TV.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, TV.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: IG(lV, kV)
            }), (0, TV.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== kV.gameName || null !== kV.purchase) && (0, TV.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== kV.gameName && (0, TV.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: kV.gameName
                }), null !== kV.purchase && (0, TV.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, KG.b)(lV, kV.purchase.buyerName, kV.purchase.byCreator, iV)
                })]
              }), (0, TV.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: yV
              })]
            })]
          }), (0, TV.jsx)(yG, {
            line: kV
          })]
        })
      })),
      XG = 5,
      MG = 10;

    function LG(VV) {
      let {
        children: GV
      } = VV;
      return (0, TV.jsx)(TV.Fragment, {
        children: (0, nV.b)() && GV
      })
    }

    function jG(VV, GV, FV) {
      return (0, TV.jsx)(dG, {
        line: VV,
        isOwn: FV
      }, GV)
    }

    function RG(VV) {
      let {
        progress: GV,
        isOwn: FV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)(), [lV, yV] = (0, kV.useState)(!1), {
        transactions: IV
      } = GV, dV = IV.slice(0, lV ? MG : XG);
      return (0, TV.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, TV.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: iV(null === GV.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === IV.length && (0, TV.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: iV("creatorPayout:salesNone")
        }), IV.length > 0 && (0, TV.jsxs)(TV.Fragment, {
          children: [(0, TV.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [dV.map(((VV, GV) => jG(VV, GV, FV))), lV && (0, TV.jsx)(LG, {
              children: IV.slice(MG).map(((VV, GV) => jG(VV, MG + GV, FV)))
            })]
          }), !lV && dV.length < IV.length && (0, TV.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, TV.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                yV(!0)
              },
              children: [iV("creatorPayout:showMore", {
                count: IV.length - dV.length
              }), (0, TV.jsx)(KV.e, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const eG = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function gG(VV) {
      let {
        part: GV
      } = VV;
      return (0, TV.jsx)("span", {
        className: eG[GV]
      })
    }
    var YG = FV(1990);
    const wG = 4,
      oG = {
        visible: 7,
        fading: 2
      },
      OG = {
        visible: 3,
        fading: 1
      };
    const tG = (0, kV.memo)((function(VV) {
      let {
        usd: GV,
        barSuperGems: FV,
        state: iV,
        leftPercent: lV,
        distance: yV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)(), dV = (0, kV.useRef)(null), XV = "next" === iV;
      return (0, YG.d)(dV, XV), (0, TV.jsxs)("li", {
        ref: dV,
        className: DV()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${iV}`, yV > 0 && `CreatorPayoutTrackMilestone_far${yV}`),
        style: {
          left: `${lV}%`
        },
        children: [XV && (0, TV.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, TV.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: IV("creatorPayout:usd", {
            amount: lG(GV)
          })
        }), (0, TV.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === iV && (0, TV.jsx)(KV.e, {
            name: "check"
          })
        }), (0, TV.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, TV.jsx)(JV.l, {}), (0, FG.b)(FV)]
        })]
      })
    }));

    function qG(VV) {
      let {
        track: GV
      } = VV;
      const {
        t: FV
      } = (0, fV.D)(), {
        milestones: kV,
        fill: iV,
        filled: lV,
        startUsd: yV,
        fadeFrom: IV,
        nextUsd: dV
      } = GV, XV = kV.length, MV = {
        transform: `translateX(${0===lV?"-100%":`max(${100*(lV-1)}%, -100% + ${wG}px)`})`
      };
      return (0, TV.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, TV.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [lV > 0 && (0, TV.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*lV}%, ${wG}px)`
            }
          }), (0, TV.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": FV("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * lV),
            "aria-valuetext": FV("creatorPayout:progressNext", {
              amount: dV.toLocaleString()
            }),
            children: (0, TV.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: MV,
              children: [iV.rolledOver > 0 && (0, TV.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * iV.rolledOver + "%"
                }
              }), iV.memberCores > 0 && (0, TV.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * iV.memberCores + "%"
                }
              }), iV.superGems > 0 && (0, TV.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * iV.superGems + "%"
                }
              })]
            })
          }), (0, TV.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: MV,
            children: (0, TV.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, TV.jsx)(KV.e, {
                name: "person-running"
              })
            })
          }), (0, TV.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, TV.jsx)("li", {
              className: DV()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: yV > 0
              }),
              children: (0, TV.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: FV("creatorPayout:usd", {
                  amount: lG(yV)
                })
              })
            }), kV.map(((VV, GV) => {
              let {
                usd: FV,
                barSuperGems: kV,
                state: iV,
                distance: lV
              } = VV;
              return (0, TV.jsx)(tG, {
                usd: FV,
                barSuperGems: kV,
                state: iV,
                distance: lV,
                leftPercent: (GV + 1) / XV * 100
              }, FV)
            }))]
          }), (0, TV.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * IV + "%"
            }
          })]
        })
      })
    }

    function AG(VV) {
      let {
        progress: GV,
        joined: FV
      } = VV;
      const {
        t: kV
      } = (0, fV.D)(), iV = iG(GV, (0, MV.g)(dV.s) ? OG : oG), {
        fill: lV,
        unlockedUsd: yV
      } = iV;
      return (0, TV.jsxs)(TV.Fragment, {
        children: [(0, TV.jsx)(qG, {
          track: iV
        }), FV && (0, TV.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, TV.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [lV.rolledOver > 0 && (0, TV.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, TV.jsx)(gG, {
                part: "rolledOver"
              }), kV("creatorPayout:legendRolledOver")]
            }), (0, TV.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, TV.jsx)(gG, {
                part: "gems"
              }), kV(1 === GV.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: GV.superGems.toLocaleString()
              })]
            }), (0, TV.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, TV.jsx)(gG, {
                part: "cores"
              }), kV(1 === GV.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: GV.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, TV.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, TV.jsxs)(IV.h, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, TV.jsx)(KV.e, {
                name: "lock"
              }), yV > 0 ? kV("creatorPayout:withdrawAmount", {
                amount: yV.toLocaleString()
              }) : kV("creatorPayout:withdraw")]
            }), (0, TV.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, TV.jsx)(KV.e, {
                name: "calendar"
              }), kV("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function TG(VV) {
      let {
        isOwn: GV,
        joined: FV,
        state: kV
      } = VV;
      const {
        t: iV
      } = (0, fV.D)();
      let lV = kG;
      return FV && (lV = "loaded" === kV.status ? kV.data : null), (0, TV.jsxs)(wV.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, TV.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, TV.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, TV.jsx)(KV.e, {
              name: "coins"
            }), iV(GV ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, TV.jsx)(HV, {})]
        }), (0, TV.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: iV(FV ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), FV && "loading" === kV.status && (0, TV.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, TV.jsx)(yV.c, {})
        }), FV && "error" === kV.status && (0, TV.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: iV("creatorPayout:failedToLoad")
        }), null !== lV && (0, TV.jsxs)(TV.Fragment, {
          children: [(0, TV.jsx)(AG, {
            progress: lV,
            joined: FV
          }), FV && (0, TV.jsx)(RG, {
            progress: lV,
            isOwn: GV
          })]
        })]
      })
    }
    var cG = FV(1863),
      pG = FV(7890),
      aG = FV(9556),
      BG = FV(9994);

    function mG(VV, GV) {
      const FV = new Set(VV);
      for (const kV of GV) FV.add(kV.product.schematicId);
      return [...FV]
    }

    function DG(VV) {
      let {
        game: {
          schematicId: GV,
          items: FV
        },
        assets: kV,
        onProduct: iV,
        onDeleted: lV
      } = VV;
      const {
        t: yV
      } = (0, fV.D)(), [{
        product: IV,
        gameName: dV,
        ownerName: XV
      }] = FV;
      return (0, TV.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, TV.jsxs)(YV.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, AV.d)(GV),
          children: [yV("creatorMonetise:queueOpen", {
            game: null !== dV && void 0 !== dV ? dV : GV,
            creator: null !== XV && void 0 !== XV ? XV : IV.ownerDbId
          }), (0, TV.jsx)(KV.e, {
            name: "arrow-right"
          })]
        }), (0, TV.jsx)("ul", {
          className: "CreatorProductRows",
          children: FV.map((VV => (0, TV.jsx)(BG.e, {
            product: VV.product,
            count: null,
            assets: kV,
            isDeveloper: !0,
            onProduct: iV,
            onDeleted: lV,
            inReviewQueue: !0
          }, VV.product.sku)))
        })]
      })
    }

    function CG(VV) {
      let {
        load: {
          state: GV,
          loadingMore: FV,
          loadMore: iV,
          onProduct: lV,
          onDeleted: dV
        }
      } = VV;
      const {
        t: XV
      } = (0, fV.D)(), MV = (0, pG.c)(), LV = "loaded" === GV.status ? GV.data : null, jV = (0, kV.useMemo)((() => null === LV ? [] : function(VV) {
        let {
          items: GV,
          games: FV
        } = VV;
        return FV.flatMap((VV => {
          const FV = GV.filter((GV => GV.product.schematicId === VV));
          return 0 === FV.length ? [] : [{
            schematicId: VV,
            items: FV
          }]
        }))
      }(LV)), [LV]);
      return (0, TV.jsxs)(wV.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, TV.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, TV.jsx)(KV.e, {
            name: "shield-halved"
          }), XV("creatorMonetise:queueTitle")]
        }), "loading" === GV.status && (0, TV.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, TV.jsx)(yV.c, {})
        }), "error" === GV.status && (0, TV.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: XV("creatorMonetise:queueFailed")
        }), null !== LV && 0 === jV.length && (0, TV.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: XV("creatorMonetise:queueEmpty")
        }), jV.length > 0 && (0, TV.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: jV.map((VV => (0, TV.jsx)(DG, {
            game: VV,
            assets: MV,
            onProduct: lV,
            onDeleted: dV
          }, VV.schematicId)))
        }), null !== LV && null !== LV.cursor && (0, TV.jsx)(IV.d, {
          loading: FV,
          onClick: () => {
            null !== LV.cursor && iV(LV.cursor)
          },
          children: XV("creatorMonetise:queueMore")
        })]
      })
    }

    function UG() {
      const {
        t: VV
      } = (0, fV.D)(), {
        dbId: GV
      } = (0, iV.r)(), {
        userContext: FV
      } = (0, XV.e)(), YV = (0, RV.v)(GV, {
        refresh: !0
      }), [wV, oV] = (0, kV.useState)(!1), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = () => {
        qV.current ??= RV.d.prefetch(FV)
      };
      (0, kV.useEffect)((() => () => {
        var VV;
        null === (VV = qV.current) || void 0 === VV || VV.call(qV)
      }), []);
      const cV = void 0 === GV,
        pV = "loaded" === YV.kind ? YV.status.tab : null,
        aV = "loaded" === YV.kind && "monetiseOnboarding" === pV && null !== YV.status.agreement,
        mV = "monetiseManage" === pV || "monetiseRevoked" === pV || aV,
        DV = "monetiseManage" === pV || "monetiseRevoked" === pV && !cV,
        CV = (0, eV.E)(GV, DV),
        UV = (0, eV.I)(GV, mV),
        [JV, EV] = (0, kV.useState)(null);
      null === JV && "loading" !== UV.status && EV("loaded" === UV.status && UV.data.transactions.length > 0);
      const uV = (0, MV.g)(dV.s),
        rV = uV && !1 === JV,
        ZV = uV && DV && null === JV,
        vV = cV && FV.playerHasRank("developer"),
        SV = function(VV, GV) {
          const {
            userContext: FV,
            isUserContextUpdating: iV
          } = (0, XV.e)(), [lV, fV] = (0, aG.i)((async () => {
            const VV = await (0, eV.j)(FV, null);
            return {
              ...VV,
              games: mG([], VV.items)
            }
          }), [FV], VV && !iV, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [KV, yV] = (0, kV.useState)(!1);
          return {
            state: lV,
            loadingMore: KV,
            loadMore: VV => {
              yV(!0), (0, eV.j)(FV, VV).then((VV => {
                fV((GV => ({
                  items: [...GV.items, ...VV.items],
                  cursor: VV.cursor,
                  games: mG(GV.games, VV.items)
                })))
              })).catch((VV => {
                console.error("Failed to load more of the creator product review queue", VV), cG.NotificationProvider.showAlertPopup({
                  title: "creatorMonetise:queueFailed"
                })
              })).finally((() => {
                yV(!1)
              }))
            },
            onProduct: (0, kV.useCallback)((VV => {
              fV((GV => {
                const FV = GV.items.flatMap((GV => GV.product.schematicId !== VV.schematicId || GV.product.sku !== VV.sku ? [GV] : (0, gV.f)(VV) ? [{
                  ...GV,
                  product: VV
                }] : []));
                return {
                  ...GV,
                  items: FV
                }
              })), GV(VV)
            }), [fV, GV]),
            onDeleted: (0, kV.useCallback)((VV => {
              fV((GV => {
                const FV = GV.items.filter((GV => GV.product.schematicId !== VV.schematicId || GV.product.sku !== VV.sku));
                return {
                  ...GV,
                  items: FV
                }
              }))
            }), [fV])
          }
        }(vV, CV.onProduct),
        [PV, HV] = (0, kV.useState)(!1);
      if (!PV && "loaded" === SV.state.status && SV.state.data.games.length > 0 && HV(!0), "loading" === YV.kind || vV && "loading" === SV.state.status || ZV) return (0, TV.jsx)("div", {
        className: "StudioPage",
        children: (0, TV.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, TV.jsx)(yV.c, {})
        })
      });
      if ("error" === YV.kind) return (0, TV.jsx)("div", {
        className: "StudioPage",
        children: (0, TV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: VV("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: nV
      } = YV, xV = cV && lV.e && "monetiseManage" === nV.tab ? nV.agreement : null, sV = (0, TV.jsx)(CG, {
        load: SV
      }), NV = DV && (0, TV.jsx)(BV, {
        owner: cV ? null : nV,
        justAccepted: cV && wV,
        state: CV.state
      });
      return (0, TV.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [DV && (0, TV.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, TV.jsx)("h1", {
            className: "StudioPageTitle",
            children: cV ? VV("creatorMonetise:tab") : (0, RV.l)(VV, nV)
          }), xV && (0, TV.jsxs)(IV.e, {
            onPointerEnter: AV,
            onPointerDown: AV,
            onClick: () => {
              AV(), qV.current = null, tV(!0)
            },
            children: [(0, TV.jsx)(KV.e, {
              name: "file-lines"
            }), VV("creatorMonetise:agreementTitle")]
          })]
        }), vV && PV && sV, "monetiseOnboarding" === nV.tab && (0, TV.jsx)(WV, {
          status: nV,
          isOwn: cV,
          onAccepted: () => {
            oV(!0)
          }
        }), "monetiseRevoked" === nV.tab && cV && (0, TV.jsx)(jV.c, {
          status: nV
        }), rV && NV, (mV || "monetiseOnboarding" === nV.tab && cV) && (0, TV.jsx)(TG, {
          isOwn: cV,
          joined: mV,
          state: UV
        }), !rV && NV, null === nV.tab && !vV && (0, TV.jsx)("div", {
          className: "StudioPageMessage",
          children: VV("creatorMonetise:notOpenYet")
        }), vV && !PV && sV, OV && xV && (0, TV.jsx)(LV.b, {
          close: () => {
            tV(!1)
          },
          mode: {
            kind: "read",
            accepted: xV
          }
        })]
      })
    }
  },
  8051: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(7080),
      KV = FV(1444);

    function yV(VV) {
      let {
        children: GV,
        className: FV,
        padDefaultFocus: iV = !1,
        onScrolledToEnd: yV
      } = VV;
      const IV = (0, kV.useRef)(null),
        {
          after: dV
        } = (0, fV.g)(IV, "y");
      return (0, kV.useEffect)((() => {
        dV || null === yV || void 0 === yV || yV()
      }), [dV, yV]), (0, KV.jsx)("div", {
        ref: IV,
        className: lV()("ScrollToEndText", FV, {
          ScrollToEndTextMoreBelow: dV
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": iV || void 0,
        children: GV
      })
    }
  },
  9974: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      f: () => fV
    });
    const kV = [{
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

    function iV(VV) {
      let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof VV) {
        if (!Number.isFinite(VV)) return "0";
        if (Math.abs(VV) < 100) {
          const GV = VV < 0 ? "-" : "",
            FV = Math.abs(VV);
          return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
        }
        GV = BigInt(Math.floor(VV))
      } else GV = VV;
      const iV = GV < 0n ? -GV : GV,
        lV = GV < 0n ? "-" : "",
        fV = iV.toString();
      if (fV.length <= FV) return `${lV}${fV}`;
      const KV = 3 * Math.floor((fV.length - 1) / 3);
      if (KV < 3) return `${lV}${fV}`;
      if (KV > 3 * kV.length) {
        const VV = fV[0],
          GV = fV.slice(1, 3).replace(/0+$/, "");
        return `${lV}${GV?`${VV}.${GV}`:VV}e${fV.length-1}`
      }
      const {
        threshold: yV,
        suffix: IV
      } = kV[kV.length - KV / 3], dV = iV / yV, XV = Number(1000n * (iV % yV) / yV), MV = Number(dV) + XV / 1e3;
      let LV;
      return LV = MV >= 100 ? Math.floor(MV).toString() : MV >= 10 ? MV.toFixed(1).replace(/\.0$/, "") : MV.toFixed(2).replace(/\.?0+$/, ""), `${lV}${LV}${IV}`
    }
    const lV = kV.map((VV => {
      let {
        threshold: GV,
        suffix: FV
      } = VV;
      return {
        threshold: Number(GV),
        suffix: FV
      }
    })).filter((VV => {
      let {
        threshold: GV
      } = VV;
      return Number.isFinite(GV)
    }));

    function fV(VV) {
      const GV = Math.abs(VV),
        FV = VV < 0 ? "-" : "";
      for (const {
          threshold: kV,
          suffix: iV
        }
        of lV)
        if (GV >= kV) {
          const VV = GV / kV;
          if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
          let lV;
          return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
        } return `${FV}${GV}`
    }
  },
  9577: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => wV,
      F: () => OV,
      J: () => YV,
      K: () => XV,
      O: () => IV,
      S: () => LV,
      b: () => jV,
      d: () => KV,
      f: () => fV,
      h: () => RV,
      k: () => MV,
      o: () => dV,
      p: () => lV,
      r: () => iV,
      u: () => oV,
      y: () => tV,
      z: () => eV
    });
    var kV = FV(7954);
    const iV = 2e3,
      lV = 2e4;

    function fV(VV) {
      return VV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function KV(VV) {
      return VV.replace(/\$/g, "\\$")
    }
    const yV = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function IV(VV, GV) {
      yV.lastIndex = GV;
      const FV = yV.exec(VV);
      return FV.index + FV[0].length
    }

    function dV(VV) {
      return (0, kV.s)(VV, /\s+/g, (0, kV.q)(".!?")).flatMap((VV => VV.split("\n")))
    }

    function XV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
      const kV = [...VV.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((VV => VV.index)),
        iV = kV.filter((VV => VV < GV)),
        lV = kV.find((VV => VV >= FV));
      return [0 === iV.length ? 0 : iV.at(-1) + 1, void 0 === lV ? VV.length : lV + 1]
    }

    function MV(VV, GV) {
      const FV = VV.charCodeAt(GV - 1);
      return VV.slice(0, GV > 0 && GV < VV.length && FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
    }

    function LV(VV, GV) {
      return `${GV}${VV.replace(/\\/g,"\\\\").split(GV).join(`\\${GV}`)}${GV}`
    }

    function jV(VV) {
      return VV.charAt(0).toUpperCase() + VV.slice(1)
    }

    function RV(VV) {
      return Math.round(VV).toLocaleString("en-US")
    }

    function eV(VV) {
      return VV.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((VV => "" !== VV))
    }
    const gV = 3;

    function YV(VV, GV) {
      return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
    }

    function wV(VV) {
      return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
    }

    function oV(VV) {
      return eV(VV.split(".").pop())
    }

    function OV(VV) {
      return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function tV(VV) {
      let GV = null;
      return () => {
        const FV = GV ??= VV();
        return FV.catch((() => {
          GV === FV && (GV = null)
        })), FV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);