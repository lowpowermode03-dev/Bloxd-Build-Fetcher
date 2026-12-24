export const id = 139;
export const ids = [139];
export const modules = {
  9918: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => bu
    });
    Ui(8242);
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(1470),
      mi = Ui(1845),
      li = Ui(1956),
      Gi = Ui(1939),
      Ii = Ui(1390),
      vi = Ui(1397),
      Si = Ui(1148),
      Pi = Ui(9925),
      Di = Ui(9929),
      Zi = Ui(8225),
      Xi = Ui(9941),
      Qi = (Ui(9931), Ui(9952)),
      zi = Ui(2013),
      Yi = Ui(1557),
      di = Ui(2038),
      si = Ui(9960),
      Oi = Ui(9944),
      ti = Ui(10176),
      Ti = Ui(10185),
      qi = Ui(1366);
    const gi = Qi.g - 5;

    function ri(ii) {
      let {
        canEdit: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return (0, qi.jsxs)(Yi.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, qi.jsx)(mi.e, {
          name: "gamepad"
        }), (0, qi.jsx)("p", {
          children: Ui(ui ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), ui && (0, qi.jsxs)(zi.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: di.A.myGames,
          children: [Ui("creatorMonetise:noGamesLink"), (0, qi.jsx)(mi.e, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function ki(ii) {
      let {
        game: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)(), ei = ui.products.filter((ii => "membership" === ii.kind)).length, Ri = ui.products.filter(Qi.d).length, li = ui.products.filter(ti.v).length;
      return (0, qi.jsx)("li", {
        children: (0, qi.jsxs)(zi.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Ti.g)(ui.schematicId),
          children: [(0, qi.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, qi.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: ui.published ? ui.name : Ui("creatorMonetise:gameDraft", {
                name: ui.name
              })
            }), (0, qi.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Ui("creatorMonetise:gameCounts", {
                products: ui.products.length - ei,
                memberships: ei
              }), li > 0 && (0, qi.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Ui("creatorMonetise:gameRejected", {
                  count: li
                })
              }), Ri > 0 && (0, qi.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Ui("creatorMonetise:gameInReview", {
                  count: Ri
                })
              })]
            })]
          }), (0, qi.jsx)(mi.e, {
            name: "arrow-right"
          })]
        })
      })
    }

    function ji(ii) {
      let {
        owner: ui,
        justAccepted: Ui,
        state: ei
      } = ii;
      const {
        t: Ri
      } = (0, Wi.H)(), Gi = null === ui, Ii = "loaded" === ei.status ? ei.data : null, vi = null === Ii ? 0 : (0, Oi.d)(Ii);
      return (0, qi.jsxs)(qi.Fragment, {
        children: [Ui && (0, qi.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, qi.jsx)(mi.e, {
            name: "circle-check"
          }), Ri("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === ui || void 0 === ui ? void 0 : ui.tab) && (0, qi.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, qi.jsx)(mi.e, {
            name: "ban"
          }), Ri("creatorMonetise:offForCreator")]
        }), "loading" === ei.status && (0, qi.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qi.jsx)(li.e, {})
        }), "error" === ei.status && (0, qi.jsx)("div", {
          className: "StudioPageMessage",
          children: Ri("creatorMonetise:productsFailed")
        }), null !== Ii && 0 === Ii.length && (0, qi.jsx)(ri, {
          canEdit: Gi
        }), null !== Ii && Ii.length > 0 && (0, qi.jsxs)(Yi.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, qi.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, qi.jsx)(mi.e, {
              name: "gamepad"
            }), Ri(Gi ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Gi && vi >= gi && (0, qi.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, qi.jsx)(mi.e, {
              name: "hourglass"
            }), Ri("creatorMonetise:reviewCap", {
              ...si.d,
              count: vi
            })]
          }), (0, qi.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Ii.map((ii => (0, qi.jsx)(ki, {
              game: ii
            }, ii.schematicId)))
          })]
        })]
      })
    }
    var ni = Ui(8144),
      Vi = Ui(9757);

    function Hi(ii, ui) {
      const Ui = new Set(ii);
      for (const ei of ui) Ui.add(ei.product.schematicId);
      return [...Ui]
    }

    function Ei(ii) {
      let {
        items: ui,
        games: Ui
      } = ii;
      return Ui.flatMap((ii => {
        const Ui = ui.filter((ui => ui.product.schematicId === ii));
        return 0 === Ui.length ? [] : [{
          schematicId: ii,
          items: Ui
        }]
      }))
    }

    function fi(ii) {
      var ui;
      let {
        schematicId: Ui,
        items: ei
      } = ii;
      return null !== (ui = ei[0].gameName) && void 0 !== ui ? ui : Ui
    }

    function Ni(ii) {
      let {
        items: ui,
        gamesWithMore: Ui,
        cursor: ei
      } = ii;
      return {
        games: Ei({
          items: ui,
          games: Hi([], ui)
        }).map((ii => ({
          ...ii,
          more: Ui.includes(ii.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: ei
      }
    }
    var yi = Ui(10188);

    function Ki() {}
    const ci = (0, ei.memo)((function(ii) {
      let {
        game: ui,
        assets: Ui,
        review: ei,
        footer: Ri
      } = ii;
      const {
        t: li
      } = (0, Wi.H)(), {
        schematicId: Gi,
        items: Ii
      } = ui, [{
        product: vi,
        ownerName: Si
      }] = Ii, Pi = void 0 !== ei;
      return (0, qi.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, qi.jsxs)(zi.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, Ti.g)(Gi),
          children: [li("creatorMonetise:queueOpen", {
            game: fi(ui),
            creator: null !== Si && void 0 !== Si ? Si : vi.ownerDbId
          }), (0, qi.jsx)(mi.e, {
            name: "arrow-right"
          })]
        }), (0, qi.jsx)("ul", {
          className: "CreatorProductRows",
          children: Ii.map((ii => {
            var ui, Ri;
            return (0, qi.jsx)(yi.b, {
              product: ii.product,
              count: null,
              assets: Ui,
              isDeveloper: Pi,
              onProduct: null !== (ui = null === ei || void 0 === ei ? void 0 : ei.onProduct) && void 0 !== ui ? ui : Ki,
              onDeleted: null !== (Ri = null === ei || void 0 === ei ? void 0 : ei.onDeleted) && void 0 !== Ri ? Ri : Ki,
              inReviewQueue: Pi
            }, ii.product.sku)
          }))
        }), Ri]
      })
    }));

    function oi(ii) {
      let {
        icon: ui,
        title: Ui,
        failed: ei,
        empty: Ri,
        more: Wi,
        status: Ii,
        hasGames: vi,
        loadingMore: Si,
        onMore: Pi,
        children: Di
      } = ii;
      return (0, qi.jsxs)(Yi.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, qi.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, qi.jsx)(mi.e, {
            name: ui
          }), Ui]
        }), "loading" === Ii && (0, qi.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qi.jsx)(li.e, {})
        }), "error" === Ii && (0, qi.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: ei
        }), "loaded" === Ii && !vi && null === Pi && (0, qi.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Ri
        }), vi && (0, qi.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: Di
        }), null !== Pi && (0, qi.jsx)(Gi.e, {
          className: "StudioMonetiseProductsMore",
          loading: Si,
          onClick: Pi,
          children: Wi
        })]
      })
    }
    var Fi = Ui(1803);

    function xi(ii) {
      const [ui, Ui] = (0, ei.useState)(!1);
      return [ui, (0, ei.useCallback)((ui => {
        Ui(!0), ui.catch((ui => {
          console.error(`Failed to load more: ${ii}`, ui), Fi.NotificationProvider.showAlertPopup({
            title: ii
          })
        })).finally((() => {
          Ui(!1)
        }))
      }), [ii])]
    }
    const ai = 1500;

    function Ai(ii) {
      const {
        userContext: ui,
        isUserContextUpdating: Ui
      } = (0, vi.d)(), [Ri, Wi] = (0, ei.useState)(0), [mi, li] = (0, ei.useState)(0);
      (0, ei.useEffect)((() => {
        const ii = setTimeout((() => {
          li(Ri)
        }), ai);
        return () => {
          clearTimeout(ii)
        }
      }), [Ri]);
      const [Gi, Ii] = (0, Vi.h)((async () => Ni(await (0, Xi.j)(ui, null))), [ui, mi], ii && !Ui, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), Si = (0, ei.useCallback)((async ii => {
        const Ui = await (0, Xi.j)(ui, ii);
        Ii((ui => function(ii, ui, Ui) {
          if (ii.cursor !== ui) return ii;
          const {
            games: ei,
            cursor: Ri
          } = Ni(Ui);
          return {
            games: [...ii.games, ...ei],
            cursor: Ri
          }
        }(ui, ii, Ui)))
      }), [ui, Ii]), Pi = (0, ei.useCallback)((async (ii, Ui) => {
        const ei = await (0, Xi.j)(ui, Ui, ii);
        Ii((ui => function(ii, ui, Ui, ei) {
          const Ri = ii.games.flatMap((ii => {
            var Ri;
            if (ii.schematicId !== ui || (null === (Ri = ii.more) || void 0 === Ri ? void 0 : Ri.from) !== Ui) return [ii];
            const Wi = null === Ui ? ei.items : [...ii.items, ...ei.items];
            return 0 === Wi.length ? [] : [{
              schematicId: ui,
              items: Wi,
              more: null === ei.cursor ? null : {
                from: ei.cursor
              }
            }]
          }));
          return {
            ...ii,
            games: Ri
          }
        }(ui, ii, Ui, ei)))
      }), [ui, Ii]), Di = (0, ei.useCallback)((() => {
        Wi((ii => ii + 1))
      }), []);
      return (0, ei.useMemo)((() => ({
        state: Gi,
        loadMoreGames: Si,
        loadMoreOfGame: Pi,
        onReviewed: Di
      })), [Gi, Si, Pi, Di])
    }
    const Mi = (0, ei.memo)((function(ii) {
        let {
          game: ui,
          assets: Ui,
          loadMoreOfGame: ei
        } = ii;
        const {
          t: Ri
        } = (0, Wi.H)(), [mi, li] = xi("creatorMonetise:onSaleFailed"), {
          schematicId: Ii,
          more: vi
        } = ui;
        return (0, qi.jsx)(ci, {
          game: ui,
          assets: Ui,
          footer: null !== vi && (0, qi.jsx)(Gi.e, {
            className: "StudioMonetiseProductsMore",
            loading: mi,
            onClick: () => {
              li(ei(Ii, vi.from))
            },
            children: Ri("creatorMonetise:onSaleMoreOfGame", {
              game: fi(ui)
            })
          })
        })
      })),
      bi = (0, ei.memo)((function(ii) {
        let {
          load: {
            state: ui,
            loadMoreGames: Ui,
            loadMoreOfGame: ei
          }
        } = ii;
        const {
          t: Ri
        } = (0, Wi.H)(), mi = (0, ni.d)(), [li, Gi] = xi("creatorMonetise:onSaleFailed"), Ii = "loaded" === ui.status ? ui.data.games : [], vi = "loaded" === ui.status ? ui.data.cursor : null;
        return (0, qi.jsx)(oi, {
          icon: "store",
          title: Ri("creatorMonetise:onSaleTitle"),
          failed: Ri("creatorMonetise:onSaleFailed"),
          empty: Ri("creatorMonetise:onSaleEmpty"),
          more: Ri("creatorMonetise:onSaleMoreGames"),
          status: ui.status,
          hasGames: Ii.length > 0,
          loadingMore: li,
          onMore: null === vi ? null : () => {
            Gi(Ui(vi))
          },
          children: Ii.map((ii => (0, qi.jsx)(Mi, {
            game: ii,
            assets: mi,
            loadMoreOfGame: ei
          }, ii.schematicId)))
        })
      }));
    var Ji = Ui(1320),
      wi = Ui.n(Ji),
      Bi = Ui(1329),
      Li = Ui(2958),
      Ci = Ui(4469),
      iu = Ui(3240);
    const uu = [{
      id: "Products",
      icon: (0, qi.jsx)("img", {
        src: iu.d[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, qi.jsx)(Ci.d, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function Uu() {
      const {
        t: ii
      } = (0, Wi.H)(), {
        userContext: ui
      } = (0, vi.d)(), Ui = ui.isLoggedIn();
      return (0, qi.jsx)(Gi.U, {
        className: "StudioMonetiseFix",
        onClick: () => {
          Ui ? Bi.h.openAccountSettings() : (0, Li.d)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: ii(Ui ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function eu() {
      const {
        t: ii
      } = (0, Wi.H)();
      return (0, qi.jsx)(Gi.U, {
        className: "StudioMonetiseFix",
        href: di.A.myGames,
        onClick: () => {
          (0, zi.navigatePreserveSearch)(di.A.myGames)
        },
        children: ii("studio:myGames")
      })
    }

    function Ru(ii) {
      let {
        status: ui,
        isOwn: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return (0, qi.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Zi.i.map((ii => {
          const Ri = ui.requirements[ii];
          return (0, qi.jsxs)(Yi.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: wi()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Ri
            }),
            children: [(0, qi.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, qi.jsx)(mi.e, {
                name: Ri ? "check" : "xmark"
              })
            }), (0, qi.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, qi.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: ei(`creatorMonetise:${ii}`)
              }), !Ri && (0, qi.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: ei(`creatorMonetise:${ii}How`)
              })]
            }), !Ri && Ui && "accountLogin" === ii && (0, qi.jsx)(Uu, {}), !Ri && Ui && "creatorRank" === ii && (0, qi.jsx)(eu, {})]
          }, ii)
        }))
      })
    }

    function Wu(ii) {
      let {
        status: ui,
        isOwn: Ui,
        onAccepted: Ri
      } = ii;
      const {
        t: li
      } = (0, Wi.H)(), [Ii, vi] = (0, ei.useState)(!1), Si = null !== ui.agreement, {
        unmetCount: Di,
        canAccept: Xi
      } = (0, Zi.p)(ui, Ui), Qi = function(ii) {
        return 0 === ii ? null : 1 === ii ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Di);
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsxs)(Yi.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, qi.jsx)(Gi.I, {}), (0, qi.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, qi.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, qi.jsx)(mi.e, {
                name: "sparkle"
              })
            }), (0, qi.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Ui ? li("creatorMonetise:onboardingTitle") : (0, Zi.l)(li, ui)
            })]
          }), (0, qi.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: uu.map((ii => {
              let {
                id: ui,
                icon: Ui,
                titleKey: ei,
                bodyKey: Ri
              } = ii;
              return (0, qi.jsxs)(Yi.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, qi.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Ui
                }), (0, qi.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: li(ei)
                }), (0, qi.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: li(Ri)
                })]
              }, ui)
            }))
          }), Ui && Si && (0, qi.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: li("creatorMonetise:reacceptLine")
          }), !Si && (Di > 0 || !Ui) && (0, qi.jsx)(Ru, {
            status: ui,
            isOwn: Ui
          }), Ui && (0, qi.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, qi.jsxs)(Gi.j, {
              className: "StudioMonetiseAccept",
              disabled: !Xi,
              onClick: () => {
                vi(!0)
              },
              children: [(0, qi.jsx)(mi.e, {
                name: Xi ? Zi.n.icon : "lock"
              }), li(null !== Qi && void 0 !== Qi ? Qi : Zi.n.labelKey)]
            })
          })]
        }), Ii && (0, qi.jsx)(Pi.c, {
          close: () => {
            vi(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: Ri
          }
        })]
      })
    }
    var mu = Ui(1807),
      lu = Ui(8311);
    const Gu = [{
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

    function Iu() {
      const {
        t: ii
      } = (0, Wi.H)(), [ui, Ui] = (0, ei.useState)(!1), Ri = () => {
        Ui(!1)
      };
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": ii("creatorPayout:help"),
          onClick: () => {
            Ui(!0)
          },
          children: (0, qi.jsx)(mi.e, {
            name: "circle-question"
          })
        }), ui && (0, qi.jsx)(mu.h, {
          close: Ri,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: Ri
          },
          children: (0, qi.jsxs)(lu.e, {
            className: "CreatorPayoutHelpBody",
            children: [(0, qi.jsx)("p", {
              children: ii("creatorPayout:helpIntro")
            }), (0, qi.jsx)("ul", {
              children: Gu.map((ui => {
                let {
                  icon: Ui,
                  key: ei
                } = ui;
                return (0, qi.jsxs)("li", {
                  children: [(0, qi.jsx)(mi.e, {
                    name: Ui
                  }), ii(ei)]
                }, ei)
              }))
            }), (0, qi.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: ii("creatorPayout:helpYours")
            }), (0, qi.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: ii("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var vu = Ui(7470);
    const Su = 110.01100110011001,
      Pu = Su / .23,
      Du = 5.99;
    const Zu = [50, 100, 150, 250, 500, 750, 1e3],
      Xu = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function Qu(ii) {
      const ui = Zu.find((ui => ui > ii));
      if (void 0 !== ui) return ui;
      const {
        fromUsd: Ui,
        stepUsd: ei
      } = Xu.reduce(((ui, Ui) => Ui.fromUsd <= ii ? Ui : ui));
      return Ui + (Math.floor((ii - Ui) / ei) + 1) * ei
    }

    function zu(ii) {
      return Math.round(ii * Pu)
    }

    function Yu(ii) {
      const ui = [];
      for (let Ui = Qu(0);; Ui = Qu(Ui)) {
        const ei = zu(Ui),
          Ri = ii >= ei;
        if (ui.push({
            payoutUsd: Ui,
            barSuperGems: ei,
            reached: Ri
          }), !Ri) return ui
      }
    }
    var du = Ui(2573),
      su = Ui(10232);
    const Ou = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: Yu(0),
      transactions: []
    };

    function tu(ii, ui) {
      let {
        visible: Ui,
        fading: ei
      } = ui;
      const {
        milestones: Ri,
        rolledOver: Wi,
        barPosition: mi
      } = ii, li = Ri.length - 1, Gi = Math.max(0, li - (Ui - 1)), Ii = 0 === Gi ? 0 : Ri[Gi - 1].payoutUsd, vi = 0 === Gi ? 0 : Ri[Gi - 1].barSuperGems, Si = Ui + ei, Pi = [];
      for (let Ti = Gi, qi = Ii; Pi.length < Si; Ti++) {
        var Di, Zi;
        const ii = Ti < Ri.length ? Ri[Ti] : null;
        qi = null !== (Di = null === ii || void 0 === ii ? void 0 : ii.payoutUsd) && void 0 !== Di ? Di : Qu(qi);
        const ui = Ti < li ? "reached" : Ti === li ? "next" : "ahead",
          ei = Math.max(0, Pi.length + 1 - Ui);
        Pi.push({
          usd: qi,
          barSuperGems: null !== (Zi = null === ii || void 0 === ii ? void 0 : ii.barSuperGems) && void 0 !== Zi ? Zi : zu(qi),
          state: ui,
          distance: ei
        })
      }
      const Xi = ii => {
          let ui = vi;
          for (const [Ui, ei] of Pi.entries()) {
            if (ii < ei.barSuperGems) return (0, du.d)((Ui + (ii - ui) / (ei.barSuperGems - ui)) / Si, 0, 1);
            ui = ei.barSuperGems
          }
          return 1
        },
        Qi = Xi(mi),
        zi = Math.min(Qi, Xi(Wi)),
        Yi = Math.max(0, ii.superGems),
        di = (si = ii.memberCoreDays, Math.round(si * Du * Su / 7));
      var si;
      const Oi = Yi + di === 0 ? 0 : di / (Yi + di),
        ti = Qi - zi;
      return {
        startUsd: Ii,
        milestones: Pi,
        fadeFrom: Ui / Si,
        filled: Qi,
        fill: {
          rolledOver: zi,
          superGems: ti * (1 - Oi),
          memberCores: ti * Oi
        },
        unlockedUsd: 0 === li ? 0 : Ri[li - 1].payoutUsd,
        nextUsd: Ri[li].payoutUsd
      }
    }

    function Tu(ii) {
      return ii < 1e4 ? ii.toLocaleString() : (0, su.b)(ii)
    }
    var qu = Ui(10220),
      hu = Ui(10198);

    function gu(ii) {
      let {
        line: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)(), ei = function(ii) {
        return null !== ii.priceSuperGems && ii.barSuperGems < ii.priceSuperGems ? ii.priceSuperGems : null
      }(ui);
      return (0, qi.jsxs)("span", {
        className: wi()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== ei && ui.barSuperGems <= 0
        }),
        children: [(0, qi.jsx)(Ci.k, {}), null !== ei && (0, qi.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: ei.toLocaleString()
        }), ui.barSuperGems.toLocaleString(), null !== ui.reason && (0, qi.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Ui(`creatorPayout:reason_${ui.reason}`)
        })]
      })
    }

    function ru(ii, ui) {
      var Ui, ei;
      switch (ui.kind) {
        case "adjustment":
          return null !== (Ui = ui.note) && void 0 !== Ui ? Ui : ii("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (ei = ui.productName) && void 0 !== ei ? ei : ui.sku
      }
    }
    const ku = (0, ei.memo)((function(ii) {
        var ui, Ui;
        let {
          line: ei,
          isOwn: Ri
        } = ii;
        const {
          t: mi,
          selectedLanguage: li
        } = (0, Wi.H)(), Gi = (0, qu.b)(li.code, null !== (ui = null === (Ui = ei.purchase) || void 0 === Ui ? void 0 : Ui.at) && void 0 !== ui ? ui : ei.at);
        return (0, qi.jsxs)(Yi.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, qi.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, qi.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: ru(mi, ei)
            }), (0, qi.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== ei.gameName || null !== ei.purchase) && (0, qi.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== ei.gameName && (0, qi.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: ei.gameName
                }), null !== ei.purchase && (0, qi.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, hu.d)(mi, ei.purchase.buyerName, ei.purchase.byCreator, Ri)
                })]
              }), (0, qi.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Gi
              })]
            })]
          }), (0, qi.jsx)(gu, {
            line: ei
          })]
        })
      })),
      ju = 5,
      nu = 10;

    function Vu(ii) {
      let {
        children: ui
      } = ii;
      return (0, qi.jsx)(qi.Fragment, {
        children: (0, vu.b)() && ui
      })
    }

    function Hu(ii, ui, Ui) {
      return (0, qi.jsx)(ku, {
        line: ii,
        isOwn: Ui
      }, ui)
    }

    function Eu(ii) {
      let {
        progress: ui,
        isOwn: Ui
      } = ii;
      const {
        t: Ri
      } = (0, Wi.H)(), [li, Gi] = (0, ei.useState)(!1), {
        transactions: Ii
      } = ui, vi = Ii.slice(0, li ? nu : ju);
      return (0, qi.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, qi.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Ri(null === ui.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Ii.length && (0, qi.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Ri("creatorPayout:salesNone")
        }), Ii.length > 0 && (0, qi.jsxs)(qi.Fragment, {
          children: [(0, qi.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [vi.map(((ii, ui) => Hu(ii, ui, Ui))), li && (0, qi.jsx)(Vu, {
              children: Ii.slice(nu).map(((ii, ui) => Hu(ii, nu + ui, Ui)))
            })]
          }), !li && vi.length < Ii.length && (0, qi.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, qi.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Gi(!0)
              },
              children: [Ri("creatorPayout:showMore", {
                count: Ii.length - vi.length
              }), (0, qi.jsx)(mi.e, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const fu = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function Nu(ii) {
      let {
        part: ui
      } = ii;
      return (0, qi.jsx)("span", {
        className: fu[ui]
      })
    }
    var yu = Ui(1960);
    const Ku = 4,
      cu = {
        visible: 7,
        fading: 2
      },
      ou = {
        visible: 3,
        fading: 1
      };
    const Fu = (0, ei.memo)((function(ii) {
      let {
        usd: ui,
        barSuperGems: Ui,
        state: Ri,
        leftPercent: li,
        distance: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)(), vi = (0, ei.useRef)(null), Si = "next" === Ri;
      return (0, yu.e)(vi, Si), (0, qi.jsxs)("li", {
        ref: vi,
        className: wi()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Ri}`, Gi > 0 && `CreatorPayoutTrackMilestone_far${Gi}`),
        style: {
          left: `${li}%`
        },
        children: [Si && (0, qi.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, qi.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Ii("creatorPayout:usd", {
            amount: Tu(ui)
          })
        }), (0, qi.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === Ri && (0, qi.jsx)(mi.e, {
            name: "check"
          })
        }), (0, qi.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, qi.jsx)(Ci.k, {}), (0, su.b)(Ui)]
        })]
      })
    }));

    function xu(ii) {
      let {
        track: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)(), {
        milestones: ei,
        fill: Ri,
        filled: li,
        startUsd: Gi,
        fadeFrom: Ii,
        nextUsd: vi
      } = ui, Si = ei.length, Pi = {
        transform: `translateX(${0===li?"-100%":`max(${100*(li-1)}%, -100% + ${Ku}px)`})`
      };
      return (0, qi.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, qi.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [li > 0 && (0, qi.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*li}%, ${Ku}px)`
            }
          }), (0, qi.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Ui("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * li),
            "aria-valuetext": Ui("creatorPayout:progressNext", {
              amount: vi.toLocaleString()
            }),
            children: (0, qi.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: Pi,
              children: [Ri.rolledOver > 0 && (0, qi.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * Ri.rolledOver + "%"
                }
              }), Ri.memberCores > 0 && (0, qi.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * Ri.memberCores + "%"
                }
              }), Ri.superGems > 0 && (0, qi.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * Ri.superGems + "%"
                }
              })]
            })
          }), (0, qi.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: Pi,
            children: (0, qi.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, qi.jsx)(mi.e, {
                name: "person-running"
              })
            })
          }), (0, qi.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, qi.jsx)("li", {
              className: wi()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Gi > 0
              }),
              children: (0, qi.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Ui("creatorPayout:usd", {
                  amount: Tu(Gi)
                })
              })
            }), ei.map(((ii, ui) => {
              let {
                usd: Ui,
                barSuperGems: ei,
                state: Ri,
                distance: Wi
              } = ii;
              return (0, qi.jsx)(Fu, {
                usd: Ui,
                barSuperGems: ei,
                state: Ri,
                distance: Wi,
                leftPercent: (ui + 1) / Si * 100
              }, Ui)
            }))]
          }), (0, qi.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Ii + "%"
            }
          })]
        })
      })
    }

    function au(ii) {
      let {
        progress: ui,
        joined: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)(), Ri = tu(ui, (0, Si.n)(Ii.s) ? ou : cu), {
        fill: li,
        unlockedUsd: vi
      } = Ri;
      return (0, qi.jsxs)(qi.Fragment, {
        children: [(0, qi.jsx)(xu, {
          track: Ri
        }), Ui && (0, qi.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, qi.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [li.rolledOver > 0 && (0, qi.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qi.jsx)(Nu, {
                part: "rolledOver"
              }), ei("creatorPayout:legendRolledOver")]
            }), (0, qi.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qi.jsx)(Nu, {
                part: "gems"
              }), ei(1 === ui.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: ui.superGems.toLocaleString()
              })]
            }), (0, qi.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, qi.jsx)(Nu, {
                part: "cores"
              }), ei(1 === ui.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: ui.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, qi.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, qi.jsxs)(Gi.j, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, qi.jsx)(mi.e, {
                name: "lock"
              }), vi > 0 ? ei("creatorPayout:withdrawAmount", {
                amount: vi.toLocaleString()
              }) : ei("creatorPayout:withdraw")]
            }), (0, qi.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, qi.jsx)(mi.e, {
                name: "calendar"
              }), ei("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function Au(ii) {
      let {
        isOwn: ui,
        joined: Ui,
        state: ei
      } = ii;
      const {
        t: Ri
      } = (0, Wi.H)();
      let Gi = Ou;
      return Ui && (Gi = "loaded" === ei.status ? ei.data : null), (0, qi.jsxs)(Yi.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, qi.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, qi.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, qi.jsx)(mi.e, {
              name: "coins"
            }), Ri(ui ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, qi.jsx)(Iu, {})]
        }), (0, qi.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: Ri(Ui ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Ui && "loading" === ei.status && (0, qi.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, qi.jsx)(li.e, {})
        }), Ui && "error" === ei.status && (0, qi.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: Ri("creatorPayout:failedToLoad")
        }), null !== Gi && (0, qi.jsxs)(qi.Fragment, {
          children: [(0, qi.jsx)(au, {
            progress: Gi,
            joined: Ui
          }), Ui && (0, qi.jsx)(Eu, {
            progress: Gi,
            isOwn: ui
          })]
        })]
      })
    }

    function Mu(ii) {
      var ui;
      let {
        load: {
          state: Ui,
          loadingMore: Ri,
          loadMore: mi,
          onProduct: li,
          onDeleted: Gi
        }
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)(), vi = (0, ni.d)(), Si = "loaded" === Ui.status ? Ui.data : null, Pi = (0, ei.useMemo)((() => null === Si ? [] : Ei(Si)), [Si]), Di = (0, ei.useMemo)((() => ({
        onProduct: li,
        onDeleted: Gi
      })), [li, Gi]), Zi = null !== (ui = null === Si || void 0 === Si ? void 0 : Si.cursor) && void 0 !== ui ? ui : null;
      return (0, qi.jsx)(oi, {
        icon: "shield-halved",
        title: Ii("creatorMonetise:queueTitle"),
        failed: Ii("creatorMonetise:queueFailed"),
        empty: Ii("creatorMonetise:queueEmpty"),
        more: Ii("creatorMonetise:queueMore"),
        status: Ui.status,
        hasGames: Pi.length > 0,
        loadingMore: Ri,
        onMore: null === Zi ? null : () => {
          mi(Zi)
        },
        children: Pi.map((ii => (0, qi.jsx)(ci, {
          game: ii,
          assets: vi,
          review: Di
        }, ii.schematicId)))
      })
    }

    function bu() {
      const {
        t: ii
      } = (0, Wi.H)(), {
        dbId: ui
      } = (0, Ri.C)(), {
        userContext: Ui
      } = (0, vi.d)(), zi = (0, Zi.t)(ui, {
        refresh: !0
      }), [Yi, di] = (0, ei.useState)(!1), [si, Oi] = (0, ei.useState)(!1), ti = (0, ei.useRef)(null), Ti = () => {
        ti.current ??= Zi.f.prefetch(Ui)
      };
      (0, ei.useEffect)((() => () => {
        var ii;
        null === (ii = ti.current) || void 0 === ii || ii.call(ti)
      }), []);
      const gi = void 0 === ui,
        ri = "loaded" === zi.kind ? zi.status.tab : null,
        ki = "loaded" === zi.kind && "monetiseOnboarding" === ri && null !== zi.status.agreement,
        ni = "monetiseManage" === ri || "monetiseRevoked" === ri || ki,
        Ei = "monetiseManage" === ri || "monetiseRevoked" === ri && !gi,
        fi = (0, Xi.A)(ui, Ei),
        Ni = (0, Xi.D)(ui, ni),
        [yi, Ki] = (0, ei.useState)(null);
      null === yi && "loading" !== Ni.status && Ki("loaded" === Ni.status && Ni.data.transactions.length > 0);
      const ci = (0, Si.n)(Ii.s),
        oi = ci && !1 === yi,
        Fi = ci && Ei && null === yi,
        ai = gi && Ui.playerHasRank("developer"),
        Mi = Ai(ai),
        {
          onProduct: Ji
        } = fi,
        {
          onReviewed: wi
        } = Mi,
        Bi = function(ii, ui) {
          const {
            userContext: Ui,
            isUserContextUpdating: Ri
          } = (0, vi.d)(), [Wi, mi] = (0, Vi.h)((async () => {
            const ii = await (0, Xi.i)(Ui, null);
            return {
              ...ii,
              games: Hi([], ii.items)
            }
          }), [Ui], ii && !Ri, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [li, Gi] = xi("creatorMonetise:queueFailed");
          return {
            state: Wi,
            loadingMore: li,
            loadMore: ii => {
              Gi((0, Xi.i)(Ui, ii).then((ii => {
                mi((ui => ({
                  items: [...ui.items, ...ii.items],
                  cursor: ii.cursor,
                  games: Hi(ui.games, ii.items)
                })))
              })))
            },
            onProduct: (0, ei.useCallback)((ii => {
              mi((ui => {
                const Ui = ui.items.flatMap((ui => ui.product.schematicId !== ii.schematicId || ui.product.sku !== ii.sku ? [ui] : (0, Qi.d)(ii) ? [{
                  ...ui,
                  product: ii
                }] : []));
                return {
                  ...ui,
                  items: Ui
                }
              })), ui(ii)
            }), [mi, ui]),
            onDeleted: (0, ei.useCallback)((ii => {
              mi((ui => {
                const Ui = ui.items.filter((ui => ui.product.schematicId !== ii.schematicId || ui.product.sku !== ii.sku));
                return {
                  ...ui,
                  items: Ui
                }
              }))
            }), [mi])
          }
        }(ai, (0, ei.useCallback)((ii => {
          Ji(ii), wi()
        }), [Ji, wi])),
        [Li, Ci] = (0, ei.useState)(!1);
      if (!Li && "loaded" === Bi.state.status && Bi.state.data.games.length > 0 && Ci(!0), "loading" === zi.kind || ai && "loading" === Bi.state.status || Fi) return (0, qi.jsx)("div", {
        className: "StudioPage",
        children: (0, qi.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qi.jsx)(li.e, {})
        })
      });
      if ("error" === zi.kind) return (0, qi.jsx)("div", {
        className: "StudioPage",
        children: (0, qi.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ii("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: iu
      } = zi, uu = gi && "monetiseManage" === iu.tab ? iu.agreement : null, Uu = (0, qi.jsx)(Mu, {
        load: Bi
      }), eu = Ei && (0, qi.jsx)(ji, {
        owner: gi ? null : iu,
        justAccepted: gi && Yi,
        state: fi.state
      });
      return (0, qi.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Ei && (0, qi.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qi.jsx)("h1", {
            className: "StudioPageTitle",
            children: gi ? ii("creatorMonetise:tab") : (0, Zi.l)(ii, iu)
          }), uu && (0, qi.jsxs)(Gi.f, {
            onPointerEnter: Ti,
            onPointerDown: Ti,
            onClick: () => {
              Ti(), ti.current = null, Oi(!0)
            },
            children: [(0, qi.jsx)(mi.e, {
              name: "file-lines"
            }), ii("creatorMonetise:agreementTitle")]
          })]
        }), ai && Li && Uu, "monetiseOnboarding" === iu.tab && (0, qi.jsx)(Wu, {
          status: iu,
          isOwn: gi,
          onAccepted: () => {
            di(!0)
          }
        }), "monetiseRevoked" === iu.tab && gi && (0, qi.jsx)(Di.e, {
          status: iu
        }), oi && eu, (ni || "monetiseOnboarding" === iu.tab && gi) && (0, qi.jsx)(Au, {
          isOwn: gi,
          joined: ni,
          state: Ni
        }), !oi && eu, ai && !Li && Uu, ai && (0, qi.jsx)(bi, {
          load: Mi
        }), si && uu && (0, qi.jsx)(Pi.c, {
          close: () => {
            Oi(!1)
          },
          mode: {
            kind: "read",
            accepted: uu
          }
        })]
      })
    }
  },
  9757: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      g: () => Wi,
      h: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii, ui, Ui, Ri) {
      let {
        keepOnReload: Wi,
        keepOnFailedReload: mi = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [li, Gi] = (0, ei.useState)({
        status: "loading"
      });
      (0, ei.useEffect)((() => {
        if (!Ui) return;
        let ui = !1;
        return Gi((ii => "loaded" === ii.status && !0 === (null === Wi || void 0 === Wi ? void 0 : Wi(ii.data)) ? ii : {
          status: "loading"
        })), ii().then((ii => {
          ui || Gi({
            status: "loaded",
            data: ii
          })
        })).catch((ii => {
          console.error(Ri, ii), ui || Gi((ii => mi && "loaded" === ii.status ? ii : {
            status: "error"
          }))
        })), () => {
          ui = !0
        }
      }), [Ui, ...ui]);
      return [li, (0, ei.useCallback)((ii => {
        Gi((ui => "loaded" === ui.status ? {
          status: "loaded",
          data: ii(ui.data)
        } : ui))
      }), [])]
    }

    function Wi(ii, ui, Ui, ei) {
      return Ri(ii, ui, Ui, ei)[0]
    }

    function mi() {
      for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
      return ui.some((ii => "error" === ii.status)) ? "error" : ui.some((ii => "loading" === ii.status)) ? "loading" : "ready"
    }
  },
  8311: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(7335),
      li = Ui(1366);

    function Gi(ii) {
      let {
        children: ui,
        className: Ui,
        padDefaultFocus: Ri = !1,
        onScrolledToEnd: Gi
      } = ii;
      const Ii = (0, ei.useRef)(null),
        {
          after: vi
        } = (0, mi.e)(Ii, "y");
      return (0, ei.useEffect)((() => {
        vi || null === Gi || void 0 === Gi || Gi()
      }), [vi, Gi]), (0, li.jsx)("div", {
        ref: Ii,
        className: Wi()("ScrollToEndText", Ui, {
          ScrollToEndTextMoreBelow: vi
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": Ri || void 0,
        children: ui
      })
    }
  },
  10232: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      e: () => mi
    });
    const ei = [{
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

    function Ri(ii) {
      let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ii) {
        if (!Number.isFinite(ii)) return "0";
        if (Math.abs(ii) < 100) {
          const ui = ii < 0 ? "-" : "",
            Ui = Math.abs(ii);
          return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ui = BigInt(Math.floor(ii))
      } else ui = ii;
      const Ri = ui < 0n ? -ui : ui,
        Wi = ui < 0n ? "-" : "",
        mi = Ri.toString();
      if (mi.length <= Ui) return `${Wi}${mi}`;
      const li = 3 * Math.floor((mi.length - 1) / 3);
      if (li < 3) return `${Wi}${mi}`;
      if (li > 3 * ei.length) {
        const ii = mi[0],
          ui = mi.slice(1, 3).replace(/0+$/, "");
        return `${Wi}${ui?`${ii}.${ui}`:ii}e${mi.length-1}`
      }
      const {
        threshold: Gi,
        suffix: Ii
      } = ei[ei.length - li / 3], vi = Ri / Gi, Si = Number(1000n * (Ri % Gi) / Gi), Pi = Number(vi) + Si / 1e3;
      let Di;
      return Di = Pi >= 100 ? Math.floor(Pi).toString() : Pi >= 10 ? Pi.toFixed(1).replace(/\.0$/, "") : Pi.toFixed(2).replace(/\.?0+$/, ""), `${Wi}${Di}${Ii}`
    }
    const Wi = ei.map((ii => {
      let {
        threshold: ui,
        suffix: Ui
      } = ii;
      return {
        threshold: Number(ui),
        suffix: Ui
      }
    })).filter((ii => {
      let {
        threshold: ui
      } = ii;
      return Number.isFinite(ui)
    }));

    function mi(ii) {
      const ui = Math.abs(ii),
        Ui = ii < 0 ? "-" : "";
      for (const {
          threshold: ei,
          suffix: Ri
        }
        of Wi)
        if (ui >= ei) {
          const ii = ui / ei;
          if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
          let Wi;
          return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
        } return `${Ui}${ui}`
    }
  },
  8201: (ii, ui, Ui) => {
    function ei(ii) {
      return {
        notAfter: ii
      }
    }
    Ui.d(ui, {
      c: () => Gi,
      d: () => Ii,
      h: () => li,
      j: () => ei,
      l: () => Ri,
      p: () => Wi,
      r: () => mi,
      u: () => vi,
      y: () => Si
    });
    const Ri = ei("\\w$."),
      Wi = ei("\\w.,");

    function mi(ii) {
      return ui => Gi(ui, ii)
    }

    function li(ii) {
      return ui => !ii.test(ui.input.slice(0, ui.index))
    }

    function Gi(ii, ui) {
      return ii.index > 0 && new RegExp(`[${ui}]`).test(ii.input[ii.index - 1])
    }

    function Ii(ii, ui, Ui) {
      return function(ii) {
        return void 0 !== ii && "function" !== typeof ii
      }(Ui) ? function(ii, ui, Ui) {
        const ei = ui.flags.replace(/[gy]/g, ""),
          Ri = new RegExp(`[^${Ui}](?:${ui.source})`, `${ei}g`),
          Wi = [],
          mi = Ui => {
            const ei = Ui.index + Ui[0].length;
            return ("" === Ui[0] ? Pi(ii, ui, ei) : ei) - 1
          },
          li = new RegExp(`(?:${ui.source})`, `${ei}y`).exec(ii);
        if (li) {
          if (Wi.push(li), !ui.global) return Wi;
          Ri.lastIndex = mi(li)
        }
        for (let Gi = Ri.exec(ii); Gi; Gi = Ri.exec(ii)) {
          const Ui = Pi(ii, ui, Gi.index) - Gi.index;
          if (Gi[0] = Gi[0].slice(Ui), Gi.index += Ui, Wi.push(Gi), !ui.global) break;
          Ri.lastIndex = mi(Gi)
        }
        return Wi
      }(ii, ui, Ui.notAfter) : function(ii, ui, Ui) {
        const ei = new RegExp(ui.source, `${ui.flags.replace(/[gy]/g,"")}g`),
          Ri = [];
        for (let Wi = ei.exec(ii); Wi; Wi = ei.exec(ii))
          if (!Ui || Ui(Wi)) {
            if (Ri.push(Wi), !ui.global) break;
            "" === Wi[0] && (ei.lastIndex = Pi(ii, ui, ei.lastIndex))
          } else ei.lastIndex = Pi(ii, ui, Wi.index);
        return Ri
      }(ii, ui, Ui)
    }

    function vi(ii, ui, Ui, ei) {
      let Ri = "",
        Wi = 0;
      for (const mi of Ii(ii, ui, Ui)) Ri += ii.slice(Wi, mi.index) + ei(mi), Wi = mi.index + mi[0].length;
      return Ri + ii.slice(Wi)
    }

    function Si(ii, ui, Ui) {
      const ei = [];
      let Ri = 0;
      for (const Wi of Ii(ii, ui, Ui)) ei.push(ii.slice(Ri, Wi.index)), Ri = Wi.index + Wi[0].length;
      return [...ei, ii.slice(Ri)]
    }

    function Pi(ii, ui, Ui) {
      var ei;
      return Ui + (ui.unicode && (null !== (ei = ii.codePointAt(Ui)) && void 0 !== ei ? ei : 0) > 65535 ? 2 : 1)
    }
  },
  9833: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => li,
      k: () => Wi,
      l: () => Ri
    });
    var ei = Ui(9777);

    function Ri(ii) {
      return ii.split(" / ").pop()
    }

    function Wi(ii, ui) {
      return /^-?\d+$/.test(ui) ? `${ii} ${ui}` : ui
    }

    function mi(ii, ui) {
      for (const [Ui, Ri] of Object.entries(ii))
        if (Ui !== ei.b)
          for (const [ii, ei] of Object.entries(Ri)) ui(Ui, ii, ei)
    }

    function li(ii, ui) {
      mi(ii, ((ii, Ui, ei) => {
        for (const [Ri, Wi] of Object.entries(ei)) ui(ii, Ui, Ri, Wi)
      }))
    }
  },
  9836: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      c: () => Ii,
      d: () => Gi,
      f: () => li,
      j: () => Si
    });
    var ei = Ui(9783),
      Ri = Ui(9833);
    const Wi = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      mi = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function li(ii) {
      return (0, ei.E)(ii).some((ii => Wi.test(ii)))
    }

    function Gi(ii, ui, Ui) {
      const ei = new Map(ii.map((ii => [ii.name, ii]))),
        Wi = ei.get((0, Ri.l)(ui)),
        mi = ei.get((0, Ri.l)(Ui)),
        Gi = new Map,
        Ii = ii.filter((ii => {
          const ui = Gi.get(ii.type),
            Ui = null !== ui && void 0 !== ui ? ui : li(ii.type);
          return Gi.set(ii.type, Ui), Ui
        })).sort(((ii, ui) => {
          var Ui, ei;
          return (null !== (Ui = ui.players) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.players) && void 0 !== ei ? ei : -1) || ii.timeMs - ui.timeMs || ii.name.localeCompare(ui.name)
        }));
      if (void 0 === Wi || void 0 === mi || Wi.timeMs > mi.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const vi = ii => {
          var ui;
          return (null !== (ui = ii.categories) && void 0 !== ui ? ui : [{
            ...ii,
            name: null
          }]).some((ii => {
            let {
              name: ui,
              timeMs: Ui
            } = ii;
            const [ei, Ri] = (ii => {
              var ui, Ui;
              const ei = null === (ui = Wi.categories) || void 0 === ui ? void 0 : ui.find((ui => {
                  let {
                    name: Ui
                  } = ui;
                  return Ui === ii
                })),
                Ri = null === (Ui = mi.categories) || void 0 === Ui ? void 0 : Ui.find((ui => {
                  let {
                    name: Ui
                  } = ui;
                  return Ui === ii
                }));
              return void 0 !== ei && void 0 !== Ri && ei.timeMs <= Ri.timeMs ? [ei.timeMs, Ri.timeMs] : [Wi.timeMs, mi.timeMs]
            })(ui);
            return Ui >= ei && Ui <= Ri
          }))
        },
        Si = Ii.filter((ii => !vi(ii)));
      return {
        window: {
          from: Wi,
          to: mi
        },
        atStep: Ii.filter(vi),
        elsewhere: Si
      }
    }

    function Ii(ii) {
      var ui, Ui;
      const [ei] = ii.atStep, [Ri] = ii.elsewhere;
      return void 0 === ei ? null : void 0 === Ri || (null !== (ui = ei.players) && void 0 !== ui ? ui : -1) >= (null !== (Ui = Ri.players) && void 0 !== Ui ? Ui : -1) ? ei : null
    }

    function vi(ii) {
      const ui = ii => {
          const ui = ii.name.length > ii.type.length ? (0, ei.E)(ii.name.slice(ii.type.length)).slice(0, 1) : [];
          return (ui.length > 0 ? ui : (0, ei.E)(ii.type)).filter((ii => !Wi.test(ii) && !mi.test(ii) && !/^\d+$/.test(ii))).map(Si)
        },
        Ui = new Set(ii.atStep.flatMap(ui));
      return new Set(ii.elsewhere.flatMap(ui).filter((ii => !Ui.has(ii))))
    }

    function Si(ii) {
      return ii.length > 3 && ii.endsWith("s") && !ii.endsWith("ss") ? ii.slice(0, -1) : ii
    }
  },
  9783: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => ti,
      E: () => Qi,
      I: () => di,
      M: () => Oi,
      Q: () => Yi,
      T: () => Si,
      V: () => Ii,
      W: () => Di,
      d: () => Zi,
      e: () => li,
      f: () => mi,
      j: () => Xi,
      l: () => Pi,
      o: () => vi,
      q: () => Wi,
      u: () => Ri,
      y: () => si
    });
    var ei = Ui(8201);
    const Ri = 2e3,
      Wi = 2e4;

    function mi(ii) {
      return ii.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function li(ii) {
      return ii.replace(/\$/g, "\\$")
    }
    const Gi = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Ii(ii, ui) {
      Gi.lastIndex = ui;
      const Ui = Gi.exec(ii);
      return Ui.index + Ui[0].length
    }

    function vi(ii) {
      return (0, ei.y)(ii, /\s+/g, (0, ei.r)(".!?")).flatMap((ii => ii.split("\n")))
    }

    function Si(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
      const ei = [...ii.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ii => ii.index)),
        Ri = ei.filter((ii => ii < ui)),
        Wi = ei.find((ii => ii >= Ui));
      return [0 === Ri.length ? 0 : Ri.at(-1) + 1, void 0 === Wi ? ii.length : Wi + 1]
    }

    function Pi(ii, ui) {
      const Ui = ii.charCodeAt(ui - 1);
      return ii.slice(0, ui > 0 && ui < ii.length && Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
    }

    function Di(ii, ui) {
      return `${ui}${ii.replace(/\\/g,"\\\\").split(ui).join(`\\${ui}`)}${ui}`
    }

    function Zi(ii) {
      return ii.charAt(0).toUpperCase() + ii.slice(1)
    }

    function Xi(ii) {
      return Math.round(ii).toLocaleString("en-US")
    }

    function Qi(ii) {
      return ii.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ii => "" !== ii))
    }
    const zi = 3;

    function Yi(ii, ui) {
      return Qi(ii).filter((ii => ii.length >= zi && !/\d/.test(ii))).map((ii => `${ii} ${ui}`))
    }

    function di(ii) {
      return ii.split(/[\s:_]+/).filter((ii => "" !== ii)).map(mi).join("[`:_\\s]+")
    }

    function si(ii) {
      return Qi(ii.split(".").pop())
    }

    function Oi(ii) {
      return ii.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function ti(ii) {
      let ui = null;
      return () => {
        const Ui = ui ??= ii();
        return Ui.catch((() => {
          ui === Ui && (ui = null)
        })), Ui
      }
    }
  },
  9777: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei,
      e: () => Wi,
      i: () => mi,
      l: () => Ri,
      o: () => li,
      p: () => vi,
      r: () => Gi
    });
    const ei = "All Game Categories",
      Ri = 120,
      Wi = 200,
      mi = 500;

    function li(ii) {
      return JSON.stringify([ii.game_category_id, ii.event_type, ii.event_value])
    }

    function Gi(ii, ui) {
      const Ui = new Map,
        ei = new Map;
      ii.forEach((ii => {
        Ui.set(ii, 0), ei.set(ii, [])
      })), ui.forEach((ii => {
        var ui, Ri;
        Ui.set(ii.toKey, (null !== (ui = Ui.get(ii.toKey)) && void 0 !== ui ? ui : 0) + 1), null === (Ri = ei.get(ii.fromKey)) || void 0 === Ri || Ri.push(ii.toKey)
      }));
      const Ri = ii.filter((ii => 0 === Ui.get(ii))),
        Wi = [];
      for (let li = 0; li < Ri.length; li++) {
        var mi;
        const ii = Ri[li];
        Wi.push(ii), null === (mi = ei.get(ii)) || void 0 === mi || mi.forEach((ii => {
          const ui = Ui.get(ii) - 1;
          Ui.set(ii, ui), 0 === ui && Ri.push(ii)
        }))
      }
      return Wi.length === Ui.size ? Wi : null
    }

    function Ii(ii) {
      let ui = 3735928559,
        Ui = 1103547991;
      for (let ei = 0; ei < ii.length; ei++) {
        const Ri = ii.charCodeAt(ei);
        ui = Math.imul(ui ^ Ri, 2654435761), Ui = Math.imul(Ui ^ Ri, 1597334677)
      }
      return ui = Math.imul(ui ^ ui >>> 16, 2246822507) ^ Math.imul(Ui ^ Ui >>> 13, 3266489909), Ui = Math.imul(Ui ^ Ui >>> 16, 2246822507) ^ Math.imul(ui ^ ui >>> 13, 3266489909), (4294967296 * (2097151 & Ui) + (ui >>> 0)).toString(36)
    }

    function vi(ii, ui) {
      const Ui = new Map;
      ii.forEach((ii => {
        Ui.set(ii, [])
      })), ui.forEach((ii => {
        var ui;
        null === (ui = Ui.get(ii.toKey)) || void 0 === ui || ui.push(ii.fromKey)
      }));
      const ei = new Map;
      for (const mi of null !== (Ri = Gi(ii, ui)) && void 0 !== Ri ? Ri : []) {
        var Ri, Wi;
        const ii = (null !== (Wi = Ui.get(mi)) && void 0 !== Wi ? Wi : []).map((ii => ei.get(ii))).sort();
        ei.set(mi, Ii(JSON.stringify([mi, ii])))
      }
      return ei
    }
  },
  8242: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);