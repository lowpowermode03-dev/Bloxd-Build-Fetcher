export const id = 139;
export const ids = [139];
export const modules = {
  9927: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => or
    });
    Bt(8197);
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(1452),
      gt = Bt(1815),
      Lt = Bt(1912),
      Yt = Bt(1902),
      Dt = Bt(1357),
      dt = Bt(1366),
      xt = Bt(1117),
      nt = Bt(9931),
      Ut = Bt(9938),
      Mt = Bt(8193),
      it = Bt(9957),
      Wt = (Bt(9944), Bt(9968)),
      ft = Bt(1977),
      Kt = Bt(1540),
      Zt = Bt(2002),
      Xt = Bt(9974),
      Qt = Bt(9959),
      wt = Bt(10148),
      ht = Bt(10157),
      Ot = Bt(1338);
    const jt = Wt.j - 5;

    function Pt(tt) {
      let {
        canEdit: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return (0, Ot.jsxs)(Kt.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, Ot.jsx)(gt.b, {
          name: "gamepad"
        }), (0, Ot.jsx)("p", {
          children: Bt(rt ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), rt && (0, Ot.jsxs)(ft.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: Zt.s.myGames,
          children: [Bt("creatorMonetise:noGamesLink"), (0, Ot.jsx)(gt.b, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function ct(tt) {
      let {
        game: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)(), kt = rt.products.filter((tt => "membership" === tt.kind)).length, St = rt.products.filter(Wt.c).length, Lt = rt.products.filter(wt.t).length;
      return (0, Ot.jsx)("li", {
        children: (0, Ot.jsxs)(ft.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, ht.f)(rt.schematicId),
          children: [(0, Ot.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Ot.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: rt.published ? rt.name : Bt("creatorMonetise:gameDraft", {
                name: rt.name
              })
            }), (0, Ot.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Bt("creatorMonetise:gameCounts", {
                products: rt.products.length - kt,
                memberships: kt
              }), Lt > 0 && (0, Ot.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Bt("creatorMonetise:gameRejected", {
                  count: Lt
                })
              }), St > 0 && (0, Ot.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Bt("creatorMonetise:gameInReview", {
                  count: St
                })
              })]
            })]
          }), (0, Ot.jsx)(gt.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function bt(tt) {
      let {
        owner: rt,
        justAccepted: Bt,
        state: kt
      } = tt;
      const {
        t: St
      } = (0, Nt.B)(), Yt = null === rt, Dt = "loaded" === kt.status ? kt.data : null, dt = null === Dt ? 0 : (0, Qt.c)(Dt);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [Bt && (0, Ot.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, Ot.jsx)(gt.b, {
            name: "circle-check"
          }), St("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === rt || void 0 === rt ? void 0 : rt.tab) && (0, Ot.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Ot.jsx)(gt.b, {
            name: "ban"
          }), St("creatorMonetise:offForCreator")]
        }), "loading" === kt.status && (0, Ot.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ot.jsx)(Lt.c, {})
        }), "error" === kt.status && (0, Ot.jsx)("div", {
          className: "StudioPageMessage",
          children: St("creatorMonetise:productsFailed")
        }), null !== Dt && 0 === Dt.length && (0, Ot.jsx)(Pt, {
          canEdit: Yt
        }), null !== Dt && Dt.length > 0 && (0, Ot.jsxs)(Kt.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, Ot.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Ot.jsx)(gt.b, {
              name: "gamepad"
            }), St(Yt ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Yt && dt >= jt && (0, Ot.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, Ot.jsx)(gt.b, {
              name: "hourglass"
            }), St("creatorMonetise:reviewCap", {
              ...Xt.h,
              count: dt
            })]
          }), (0, Ot.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Dt.map((tt => (0, Ot.jsx)(ct, {
              game: tt
            }, tt.schematicId)))
          })]
        })]
      })
    }
    var mt = Bt(8113),
      yt = Bt(9746);

    function Ft(tt, rt) {
      const Bt = new Set(tt);
      for (const kt of rt) Bt.add(kt.product.schematicId);
      return [...Bt]
    }

    function pt(tt) {
      let {
        items: rt,
        games: Bt
      } = tt;
      return Bt.flatMap((tt => {
        const Bt = rt.filter((rt => rt.product.schematicId === tt));
        return 0 === Bt.length ? [] : [{
          schematicId: tt,
          items: Bt
        }]
      }))
    }

    function st(tt) {
      var rt;
      let {
        schematicId: Bt,
        items: kt
      } = tt;
      return null !== (rt = kt[0].gameName) && void 0 !== rt ? rt : Bt
    }

    function Ct(tt) {
      let {
        items: rt,
        gamesWithMore: Bt,
        cursor: kt
      } = tt;
      return {
        games: pt({
          items: rt,
          games: Ft([], rt)
        }).map((tt => ({
          ...tt,
          more: Bt.includes(tt.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: kt
      }
    }
    var Vt = Bt(10166);

    function Tt() {}
    const ut = (0, kt.memo)((function(tt) {
      let {
        game: rt,
        assets: Bt,
        review: kt,
        footer: St
      } = tt;
      const {
        t: Lt
      } = (0, Nt.B)(), {
        schematicId: Yt,
        items: Dt
      } = rt, [{
        product: dt,
        ownerName: xt
      }] = Dt, nt = void 0 !== kt;
      return (0, Ot.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, Ot.jsxs)(ft.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, ht.f)(Yt),
          children: [Lt("creatorMonetise:queueOpen", {
            game: st(rt),
            creator: null !== xt && void 0 !== xt ? xt : dt.ownerDbId
          }), (0, Ot.jsx)(gt.b, {
            name: "arrow-right"
          })]
        }), (0, Ot.jsx)("ul", {
          className: "CreatorProductRows",
          children: Dt.map((tt => {
            var rt, St;
            return (0, Ot.jsx)(Vt.e, {
              product: tt.product,
              count: null,
              assets: Bt,
              isDeveloper: nt,
              onProduct: null !== (rt = null === kt || void 0 === kt ? void 0 : kt.onProduct) && void 0 !== rt ? rt : Tt,
              onDeleted: null !== (St = null === kt || void 0 === kt ? void 0 : kt.onDeleted) && void 0 !== St ? St : Tt,
              inReviewQueue: nt
            }, tt.product.sku)
          }))
        }), St]
      })
    }));

    function Jt(tt) {
      let {
        icon: rt,
        title: Bt,
        failed: kt,
        empty: St,
        more: Nt,
        status: Dt,
        hasGames: dt,
        loadingMore: xt,
        onMore: nt,
        children: Ut
      } = tt;
      return (0, Ot.jsxs)(Kt.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, Ot.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Ot.jsx)(gt.b, {
            name: rt
          }), Bt]
        }), "loading" === Dt && (0, Ot.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ot.jsx)(Lt.c, {})
        }), "error" === Dt && (0, Ot.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: kt
        }), "loaded" === Dt && !dt && null === nt && (0, Ot.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: St
        }), dt && (0, Ot.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: Ut
        }), null !== nt && (0, Ot.jsx)(Yt.g, {
          className: "StudioMonetiseProductsMore",
          loading: xt,
          onClick: nt,
          children: Nt
        })]
      })
    }
    var At = Bt(1781);

    function qt(tt) {
      const [rt, Bt] = (0, kt.useState)(!1);
      return [rt, (0, kt.useCallback)((rt => {
        Bt(!0), rt.catch((rt => {
          console.error(`Failed to load more: ${tt}`, rt), At.NotificationProvider.showAlertPopup({
            title: tt
          })
        })).finally((() => {
          Bt(!1)
        }))
      }), [tt])]
    }
    const zt = 1500;

    function lt(tt) {
      const {
        userContext: rt,
        isUserContextUpdating: Bt
      } = (0, dt.e)(), [St, Nt] = (0, kt.useState)(0), [gt, Lt] = (0, kt.useState)(0);
      (0, kt.useEffect)((() => {
        const tt = setTimeout((() => {
          Lt(St)
        }), zt);
        return () => {
          clearTimeout(tt)
        }
      }), [St]);
      const [Yt, Dt] = (0, yt.e)((async () => Ct(await (0, it.l)(rt, null))), [rt, gt], tt && !Bt, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), xt = (0, kt.useCallback)((async tt => {
        const Bt = await (0, it.l)(rt, tt);
        Dt((rt => function(tt, rt, Bt) {
          if (tt.cursor !== rt) return tt;
          const {
            games: kt,
            cursor: St
          } = Ct(Bt);
          return {
            games: [...tt.games, ...kt],
            cursor: St
          }
        }(rt, tt, Bt)))
      }), [rt, Dt]), nt = (0, kt.useCallback)((async (tt, Bt) => {
        const kt = await (0, it.l)(rt, Bt, tt);
        Dt((rt => function(tt, rt, Bt, kt) {
          const St = tt.games.flatMap((tt => {
            var St;
            if (tt.schematicId !== rt || (null === (St = tt.more) || void 0 === St ? void 0 : St.from) !== Bt) return [tt];
            const Nt = null === Bt ? kt.items : [...tt.items, ...kt.items];
            return 0 === Nt.length ? [] : [{
              schematicId: rt,
              items: Nt,
              more: null === kt.cursor ? null : {
                from: kt.cursor
              }
            }]
          }));
          return {
            ...tt,
            games: St
          }
        }(rt, tt, Bt, kt)))
      }), [rt, Dt]), Ut = (0, kt.useCallback)((() => {
        Nt((tt => tt + 1))
      }), []);
      return (0, kt.useMemo)((() => ({
        state: Yt,
        loadMoreGames: xt,
        loadMoreOfGame: nt,
        onReviewed: Ut
      })), [Yt, xt, nt, Ut])
    }
    const ot = (0, kt.memo)((function(tt) {
        let {
          game: rt,
          assets: Bt,
          loadMoreOfGame: kt
        } = tt;
        const {
          t: St
        } = (0, Nt.B)(), [gt, Lt] = qt("creatorMonetise:onSaleFailed"), {
          schematicId: Dt,
          more: dt
        } = rt;
        return (0, Ot.jsx)(ut, {
          game: rt,
          assets: Bt,
          footer: null !== dt && (0, Ot.jsx)(Yt.g, {
            className: "StudioMonetiseProductsMore",
            loading: gt,
            onClick: () => {
              Lt(kt(Dt, dt.from))
            },
            children: St("creatorMonetise:onSaleMoreOfGame", {
              game: st(rt)
            })
          })
        })
      })),
      et = (0, kt.memo)((function(tt) {
        let {
          load: {
            state: rt,
            loadMoreGames: Bt,
            loadMoreOfGame: kt
          }
        } = tt;
        const {
          t: St
        } = (0, Nt.B)(), gt = (0, mt.d)(), [Lt, Yt] = qt("creatorMonetise:onSaleFailed"), Dt = "loaded" === rt.status ? rt.data.games : [], dt = "loaded" === rt.status ? rt.data.cursor : null;
        return (0, Ot.jsx)(Jt, {
          icon: "store",
          title: St("creatorMonetise:onSaleTitle"),
          failed: St("creatorMonetise:onSaleFailed"),
          empty: St("creatorMonetise:onSaleEmpty"),
          more: St("creatorMonetise:onSaleMoreGames"),
          status: rt.status,
          hasGames: Dt.length > 0,
          loadingMore: Lt,
          onMore: null === dt ? null : () => {
            Yt(Bt(dt))
          },
          children: Dt.map((tt => (0, Ot.jsx)(ot, {
            game: tt,
            assets: gt,
            loadMoreOfGame: kt
          }, tt.schematicId)))
        })
      }));
    var Ht = Bt(1313),
      vt = Bt.n(Ht),
      It = Bt(1316),
      Gt = Bt(2915),
      Rt = Bt(4354),
      Et = Bt(3188);
    const tr = [{
      id: "Products",
      icon: (0, Ot.jsx)("img", {
        src: Et.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, Ot.jsx)(Rt.f, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function rr() {
      const {
        t: tt
      } = (0, Nt.B)(), {
        userContext: rt
      } = (0, dt.e)(), Bt = rt.isLoggedIn();
      return (0, Ot.jsx)(Yt.X, {
        className: "StudioMonetiseFix",
        onClick: () => {
          Bt ? It.g.openAccountSettings() : (0, Gt.g)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: tt(Bt ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function Br() {
      const {
        t: tt
      } = (0, Nt.B)();
      return (0, Ot.jsx)(Yt.X, {
        className: "StudioMonetiseFix",
        href: Zt.s.myGames,
        onClick: () => {
          (0, ft.navigatePreserveSearch)(Zt.s.myGames)
        },
        children: tt("studio:myGames")
      })
    }

    function kr(tt) {
      let {
        status: rt,
        isOwn: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return (0, Ot.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Mt.f.map((tt => {
          const St = rt.requirements[tt];
          return (0, Ot.jsxs)(Kt.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: vt()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: St
            }),
            children: [(0, Ot.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, Ot.jsx)(gt.b, {
                name: St ? "check" : "xmark"
              })
            }), (0, Ot.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, Ot.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: kt(`creatorMonetise:${tt}`)
              }), !St && (0, Ot.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: kt(`creatorMonetise:${tt}How`)
              })]
            }), !St && Bt && "accountLogin" === tt && (0, Ot.jsx)(rr, {}), !St && Bt && "creatorRank" === tt && (0, Ot.jsx)(Br, {})]
          }, tt)
        }))
      })
    }

    function Sr(tt) {
      let {
        status: rt,
        isOwn: Bt,
        onAccepted: St
      } = tt;
      const {
        t: Lt
      } = (0, Nt.B)(), [Dt, dt] = (0, kt.useState)(!1), xt = null !== rt.agreement, {
        unmetCount: Ut,
        canAccept: it
      } = (0, Mt.r)(rt, Bt), Wt = function(tt) {
        return 0 === tt ? null : 1 === tt ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Ut);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsxs)(Kt.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, Ot.jsx)(Yt.L, {}), (0, Ot.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, Ot.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, Ot.jsx)(gt.b, {
                name: "sparkle"
              })
            }), (0, Ot.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Bt ? Lt("creatorMonetise:onboardingTitle") : (0, Mt.n)(Lt, rt)
            })]
          }), (0, Ot.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: tr.map((tt => {
              let {
                id: rt,
                icon: Bt,
                titleKey: kt,
                bodyKey: St
              } = tt;
              return (0, Ot.jsxs)(Kt.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, Ot.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Bt
                }), (0, Ot.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: Lt(kt)
                }), (0, Ot.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: Lt(St)
                })]
              }, rt)
            }))
          }), Bt && xt && (0, Ot.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: Lt("creatorMonetise:reacceptLine")
          }), !xt && (Ut > 0 || !Bt) && (0, Ot.jsx)(kr, {
            status: rt,
            isOwn: Bt
          }), Bt && (0, Ot.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, Ot.jsxs)(Yt.l, {
              className: "StudioMonetiseAccept",
              disabled: !it,
              onClick: () => {
                dt(!0)
              },
              children: [(0, Ot.jsx)(gt.b, {
                name: it ? Mt.o.icon : "lock"
              }), Lt(null !== Wt && void 0 !== Wt ? Wt : Mt.o.labelKey)]
            })
          })]
        }), Dt && (0, Ot.jsx)(nt.d, {
          close: () => {
            dt(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: St
          }
        })]
      })
    }
    var Nr = Bt(1784),
      gr = Bt(8256);
    const Lr = [{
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

    function Yr() {
      const {
        t: tt
      } = (0, Nt.B)(), [rt, Bt] = (0, kt.useState)(!1), St = () => {
        Bt(!1)
      };
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": tt("creatorPayout:help"),
          onClick: () => {
            Bt(!0)
          },
          children: (0, Ot.jsx)(gt.b, {
            name: "circle-question"
          })
        }), rt && (0, Ot.jsx)(Nr.g, {
          close: St,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: St
          },
          children: (0, Ot.jsxs)(gr.c, {
            className: "CreatorPayoutHelpBody",
            children: [(0, Ot.jsx)("p", {
              children: tt("creatorPayout:helpIntro")
            }), (0, Ot.jsx)("ul", {
              children: Lr.map((rt => {
                let {
                  icon: Bt,
                  key: kt
                } = rt;
                return (0, Ot.jsxs)("li", {
                  children: [(0, Ot.jsx)(gt.b, {
                    name: Bt
                  }), tt(kt)]
                }, kt)
              }))
            }), (0, Ot.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: tt("creatorPayout:helpYours")
            }), (0, Ot.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: tt("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var Dr = Bt(7350);
    const dr = 110.01100110011001,
      xr = dr / .23,
      nr = 5.99;
    const Ur = [50, 100, 150, 250, 500, 750, 1e3],
      Mr = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function ir(tt) {
      const rt = Ur.find((rt => rt > tt));
      if (void 0 !== rt) return rt;
      const {
        fromUsd: Bt,
        stepUsd: kt
      } = Mr.reduce(((rt, Bt) => Bt.fromUsd <= tt ? Bt : rt));
      return Bt + (Math.floor((tt - Bt) / kt) + 1) * kt
    }

    function Wr(tt) {
      return Math.round(tt * xr)
    }

    function fr(tt) {
      const rt = [];
      for (let Bt = ir(0);; Bt = ir(Bt)) {
        const kt = Wr(Bt),
          St = tt >= kt;
        if (rt.push({
            payoutUsd: Bt,
            barSuperGems: kt,
            reached: St
          }), !St) return rt
      }
    }
    var Kr = Bt(2525),
      Zr = Bt(10212);
    const Xr = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: fr(0),
      transactions: []
    };

    function Qr(tt, rt) {
      let {
        visible: Bt,
        fading: kt
      } = rt;
      const {
        milestones: St,
        rolledOver: Nt,
        barPosition: gt
      } = tt, Lt = St.length - 1, Yt = Math.max(0, Lt - (Bt - 1)), Dt = 0 === Yt ? 0 : St[Yt - 1].payoutUsd, dt = 0 === Yt ? 0 : St[Yt - 1].barSuperGems, xt = Bt + kt, nt = [];
      for (let ht = Yt, Ot = Dt; nt.length < xt; ht++) {
        var Ut, Mt;
        const tt = ht < St.length ? St[ht] : null;
        Ot = null !== (Ut = null === tt || void 0 === tt ? void 0 : tt.payoutUsd) && void 0 !== Ut ? Ut : ir(Ot);
        const rt = ht < Lt ? "reached" : ht === Lt ? "next" : "ahead",
          kt = Math.max(0, nt.length + 1 - Bt);
        nt.push({
          usd: Ot,
          barSuperGems: null !== (Mt = null === tt || void 0 === tt ? void 0 : tt.barSuperGems) && void 0 !== Mt ? Mt : Wr(Ot),
          state: rt,
          distance: kt
        })
      }
      const it = tt => {
          let rt = dt;
          for (const [Bt, kt] of nt.entries()) {
            if (tt < kt.barSuperGems) return (0, Kr.e)((Bt + (tt - rt) / (kt.barSuperGems - rt)) / xt, 0, 1);
            rt = kt.barSuperGems
          }
          return 1
        },
        Wt = it(gt),
        ft = Math.min(Wt, it(Nt)),
        Kt = Math.max(0, tt.superGems),
        Zt = (Xt = tt.memberCoreDays, Math.round(Xt * nr * dr / 7));
      var Xt;
      const Qt = Kt + Zt === 0 ? 0 : Zt / (Kt + Zt),
        wt = Wt - ft;
      return {
        startUsd: Dt,
        milestones: nt,
        fadeFrom: Bt / xt,
        filled: Wt,
        fill: {
          rolledOver: ft,
          superGems: wt * (1 - Qt),
          memberCores: wt * Qt
        },
        unlockedUsd: 0 === Lt ? 0 : St[Lt - 1].payoutUsd,
        nextUsd: St[Lt].payoutUsd
      }
    }

    function wr(tt) {
      return tt < 1e4 ? tt.toLocaleString() : (0, Zr.c)(tt)
    }
    var hr = Bt(10198),
      Or = Bt(10179);

    function jr(tt) {
      let {
        line: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)(), kt = function(tt) {
        return null !== tt.priceSuperGems && tt.barSuperGems < tt.priceSuperGems ? tt.priceSuperGems : null
      }(rt);
      return (0, Ot.jsxs)("span", {
        className: vt()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== kt && rt.barSuperGems <= 0
        }),
        children: [(0, Ot.jsx)(Rt.i, {}), null !== kt && (0, Ot.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: kt.toLocaleString()
        }), rt.barSuperGems.toLocaleString(), null !== rt.reason && (0, Ot.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Bt(`creatorPayout:reason_${rt.reason}`)
        })]
      })
    }

    function Pr(tt, rt) {
      var Bt, kt;
      switch (rt.kind) {
        case "adjustment":
          return null !== (Bt = rt.note) && void 0 !== Bt ? Bt : tt("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (kt = rt.productName) && void 0 !== kt ? kt : rt.sku
      }
    }
    const cr = (0, kt.memo)((function(tt) {
        var rt, Bt;
        let {
          line: kt,
          isOwn: St
        } = tt;
        const {
          t: gt,
          selectedLanguage: Lt
        } = (0, Nt.B)(), Yt = (0, hr.c)(Lt.code, null !== (rt = null === (Bt = kt.purchase) || void 0 === Bt ? void 0 : Bt.at) && void 0 !== rt ? rt : kt.at);
        return (0, Ot.jsxs)(Kt.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, Ot.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, Ot.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Pr(gt, kt)
            }), (0, Ot.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== kt.gameName || null !== kt.purchase) && (0, Ot.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== kt.gameName && (0, Ot.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: kt.gameName
                }), null !== kt.purchase && (0, Ot.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, Or.c)(gt, kt.purchase.buyerName, kt.purchase.byCreator, St)
                })]
              }), (0, Ot.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Yt
              })]
            })]
          }), (0, Ot.jsx)(jr, {
            line: kt
          })]
        })
      })),
      br = 5,
      mr = 10;

    function yr(tt) {
      let {
        children: rt
      } = tt;
      return (0, Ot.jsx)(Ot.Fragment, {
        children: (0, Dr.b)() && rt
      })
    }

    function Fr(tt, rt, Bt) {
      return (0, Ot.jsx)(cr, {
        line: tt,
        isOwn: Bt
      }, rt)
    }

    function pr(tt) {
      let {
        progress: rt,
        isOwn: Bt
      } = tt;
      const {
        t: St
      } = (0, Nt.B)(), [Lt, Yt] = (0, kt.useState)(!1), {
        transactions: Dt
      } = rt, dt = Dt.slice(0, Lt ? mr : br);
      return (0, Ot.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, Ot.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: St(null === rt.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Dt.length && (0, Ot.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: St("creatorPayout:salesNone")
        }), Dt.length > 0 && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [dt.map(((tt, rt) => Fr(tt, rt, Bt))), Lt && (0, Ot.jsx)(yr, {
              children: Dt.slice(mr).map(((tt, rt) => Fr(tt, mr + rt, Bt)))
            })]
          }), !Lt && dt.length < Dt.length && (0, Ot.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, Ot.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Yt(!0)
              },
              children: [St("creatorPayout:showMore", {
                count: Dt.length - dt.length
              }), (0, Ot.jsx)(gt.b, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const ar = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function sr(tt) {
      let {
        part: rt
      } = tt;
      return (0, Ot.jsx)("span", {
        className: ar[rt]
      })
    }
    var Cr = Bt(1921);
    const Vr = 4,
      Tr = {
        visible: 7,
        fading: 2
      },
      ur = {
        visible: 3,
        fading: 1
      };
    const Jr = (0, kt.memo)((function(tt) {
      let {
        usd: rt,
        barSuperGems: Bt,
        state: St,
        leftPercent: Lt,
        distance: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)(), dt = (0, kt.useRef)(null), xt = "next" === St;
      return (0, Cr.e)(dt, xt), (0, Ot.jsxs)("li", {
        ref: dt,
        className: vt()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${St}`, Yt > 0 && `CreatorPayoutTrackMilestone_far${Yt}`),
        style: {
          left: `${Lt}%`
        },
        children: [xt && (0, Ot.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, Ot.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Dt("creatorPayout:usd", {
            amount: wr(rt)
          })
        }), (0, Ot.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === St && (0, Ot.jsx)(gt.b, {
            name: "check"
          })
        }), (0, Ot.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, Ot.jsx)(Rt.i, {}), (0, Zr.c)(Bt)]
        })]
      })
    }));

    function Ar(tt) {
      let {
        track: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)(), {
        milestones: kt,
        fill: St,
        filled: Lt,
        startUsd: Yt,
        fadeFrom: Dt,
        nextUsd: dt
      } = rt, xt = kt.length, nt = {
        transform: `translateX(${0===Lt?"-100%":`max(${100*(Lt-1)}%, -100% + ${Vr}px)`})`
      };
      return (0, Ot.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, Ot.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [Lt > 0 && (0, Ot.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*Lt}%, ${Vr}px)`
            }
          }), (0, Ot.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Bt("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * Lt),
            "aria-valuetext": Bt("creatorPayout:progressNext", {
              amount: dt.toLocaleString()
            }),
            children: (0, Ot.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: nt,
              children: [St.rolledOver > 0 && (0, Ot.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * St.rolledOver + "%"
                }
              }), St.memberCores > 0 && (0, Ot.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * St.memberCores + "%"
                }
              }), St.superGems > 0 && (0, Ot.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * St.superGems + "%"
                }
              })]
            })
          }), (0, Ot.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: nt,
            children: (0, Ot.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, Ot.jsx)(gt.b, {
                name: "person-running"
              })
            })
          }), (0, Ot.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, Ot.jsx)("li", {
              className: vt()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Yt > 0
              }),
              children: (0, Ot.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Bt("creatorPayout:usd", {
                  amount: wr(Yt)
                })
              })
            }), kt.map(((tt, rt) => {
              let {
                usd: Bt,
                barSuperGems: kt,
                state: St,
                distance: Nt
              } = tt;
              return (0, Ot.jsx)(Jr, {
                usd: Bt,
                barSuperGems: kt,
                state: St,
                distance: Nt,
                leftPercent: (rt + 1) / xt * 100
              }, Bt)
            }))]
          }), (0, Ot.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Dt + "%"
            }
          })]
        })
      })
    }

    function qr(tt) {
      let {
        progress: rt,
        joined: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)(), St = Qr(rt, (0, xt.n)(Dt.u) ? ur : Tr), {
        fill: Lt,
        unlockedUsd: dt
      } = St;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)(Ar, {
          track: St
        }), Bt && (0, Ot.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, Ot.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [Lt.rolledOver > 0 && (0, Ot.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ot.jsx)(sr, {
                part: "rolledOver"
              }), kt("creatorPayout:legendRolledOver")]
            }), (0, Ot.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ot.jsx)(sr, {
                part: "gems"
              }), kt(1 === rt.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: rt.superGems.toLocaleString()
              })]
            }), (0, Ot.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ot.jsx)(sr, {
                part: "cores"
              }), kt(1 === rt.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: rt.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, Ot.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, Ot.jsxs)(Yt.l, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, Ot.jsx)(gt.b, {
                name: "lock"
              }), dt > 0 ? kt("creatorPayout:withdrawAmount", {
                amount: dt.toLocaleString()
              }) : kt("creatorPayout:withdraw")]
            }), (0, Ot.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, Ot.jsx)(gt.b, {
                name: "calendar"
              }), kt("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function zr(tt) {
      let {
        isOwn: rt,
        joined: Bt,
        state: kt
      } = tt;
      const {
        t: St
      } = (0, Nt.B)();
      let Yt = Xr;
      return Bt && (Yt = "loaded" === kt.status ? kt.data : null), (0, Ot.jsxs)(Kt.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, Ot.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, Ot.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Ot.jsx)(gt.b, {
              name: "coins"
            }), St(rt ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, Ot.jsx)(Yr, {})]
        }), (0, Ot.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: St(Bt ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Bt && "loading" === kt.status && (0, Ot.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ot.jsx)(Lt.c, {})
        }), Bt && "error" === kt.status && (0, Ot.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: St("creatorPayout:failedToLoad")
        }), null !== Yt && (0, Ot.jsxs)(Ot.Fragment, {
          children: [(0, Ot.jsx)(qr, {
            progress: Yt,
            joined: Bt
          }), Bt && (0, Ot.jsx)(pr, {
            progress: Yt,
            isOwn: rt
          })]
        })]
      })
    }

    function lr(tt) {
      var rt;
      let {
        load: {
          state: Bt,
          loadingMore: St,
          loadMore: gt,
          onProduct: Lt,
          onDeleted: Yt
        }
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)(), dt = (0, mt.d)(), xt = "loaded" === Bt.status ? Bt.data : null, nt = (0, kt.useMemo)((() => null === xt ? [] : pt(xt)), [xt]), Ut = (0, kt.useMemo)((() => ({
        onProduct: Lt,
        onDeleted: Yt
      })), [Lt, Yt]), Mt = null !== (rt = null === xt || void 0 === xt ? void 0 : xt.cursor) && void 0 !== rt ? rt : null;
      return (0, Ot.jsx)(Jt, {
        icon: "shield-halved",
        title: Dt("creatorMonetise:queueTitle"),
        failed: Dt("creatorMonetise:queueFailed"),
        empty: Dt("creatorMonetise:queueEmpty"),
        more: Dt("creatorMonetise:queueMore"),
        status: Bt.status,
        hasGames: nt.length > 0,
        loadingMore: St,
        onMore: null === Mt ? null : () => {
          gt(Mt)
        },
        children: nt.map((tt => (0, Ot.jsx)(ut, {
          game: tt,
          assets: dt,
          review: Ut
        }, tt.schematicId)))
      })
    }

    function or() {
      const {
        t: tt
      } = (0, Nt.B)(), {
        dbId: rt
      } = (0, St.x)(), {
        userContext: Bt
      } = (0, dt.e)(), ft = (0, Mt.u)(rt, {
        refresh: !0
      }), [Kt, Zt] = (0, kt.useState)(!1), [Xt, Qt] = (0, kt.useState)(!1), wt = (0, kt.useRef)(null), ht = () => {
        wt.current ??= Mt.e.prefetch(Bt)
      };
      (0, kt.useEffect)((() => () => {
        var tt;
        null === (tt = wt.current) || void 0 === tt || tt.call(wt)
      }), []);
      const jt = void 0 === rt,
        Pt = "loaded" === ft.kind ? ft.status.tab : null,
        ct = "loaded" === ft.kind && "monetiseOnboarding" === Pt && null !== ft.status.agreement,
        mt = "monetiseManage" === Pt || "monetiseRevoked" === Pt || ct,
        pt = "monetiseManage" === Pt || "monetiseRevoked" === Pt && !jt,
        st = (0, it.D)(rt, pt),
        Ct = (0, it.E)(rt, mt),
        [Vt, Tt] = (0, kt.useState)(null);
      null === Vt && "loading" !== Ct.status && Tt("loaded" === Ct.status && Ct.data.transactions.length > 0);
      const ut = (0, xt.n)(Dt.u),
        Jt = ut && !1 === Vt,
        At = ut && pt && null === Vt,
        zt = jt && Bt.playerHasRank("developer"),
        ot = lt(zt),
        {
          onProduct: Ht
        } = st,
        {
          onReviewed: vt
        } = ot,
        It = function(tt, rt) {
          const {
            userContext: Bt,
            isUserContextUpdating: St
          } = (0, dt.e)(), [Nt, gt] = (0, yt.e)((async () => {
            const tt = await (0, it.i)(Bt, null);
            return {
              ...tt,
              games: Ft([], tt.items)
            }
          }), [Bt], tt && !St, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [Lt, Yt] = qt("creatorMonetise:queueFailed");
          return {
            state: Nt,
            loadingMore: Lt,
            loadMore: tt => {
              Yt((0, it.i)(Bt, tt).then((tt => {
                gt((rt => ({
                  items: [...rt.items, ...tt.items],
                  cursor: tt.cursor,
                  games: Ft(rt.games, tt.items)
                })))
              })))
            },
            onProduct: (0, kt.useCallback)((tt => {
              gt((rt => {
                const Bt = rt.items.flatMap((rt => rt.product.schematicId !== tt.schematicId || rt.product.sku !== tt.sku ? [rt] : (0, Wt.c)(tt) ? [{
                  ...rt,
                  product: tt
                }] : []));
                return {
                  ...rt,
                  items: Bt
                }
              })), rt(tt)
            }), [gt, rt]),
            onDeleted: (0, kt.useCallback)((tt => {
              gt((rt => {
                const Bt = rt.items.filter((rt => rt.product.schematicId !== tt.schematicId || rt.product.sku !== tt.sku));
                return {
                  ...rt,
                  items: Bt
                }
              }))
            }), [gt])
          }
        }(zt, (0, kt.useCallback)((tt => {
          Ht(tt), vt()
        }), [Ht, vt])),
        [Gt, Rt] = (0, kt.useState)(!1);
      if (!Gt && "loaded" === It.state.status && It.state.data.games.length > 0 && Rt(!0), "loading" === ft.kind || zt && "loading" === It.state.status || At) return (0, Ot.jsx)("div", {
        className: "StudioPage",
        children: (0, Ot.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ot.jsx)(Lt.c, {})
        })
      });
      if ("error" === ft.kind) return (0, Ot.jsx)("div", {
        className: "StudioPage",
        children: (0, Ot.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: Et
      } = ft, tr = jt && "monetiseManage" === Et.tab ? Et.agreement : null, rr = (0, Ot.jsx)(lr, {
        load: It
      }), Br = pt && (0, Ot.jsx)(bt, {
        owner: jt ? null : Et,
        justAccepted: jt && Kt,
        state: st.state
      });
      return (0, Ot.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [pt && (0, Ot.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ot.jsx)("h1", {
            className: "StudioPageTitle",
            children: jt ? tt("creatorMonetise:tab") : (0, Mt.n)(tt, Et)
          }), tr && (0, Ot.jsxs)(Yt.j, {
            onPointerEnter: ht,
            onPointerDown: ht,
            onClick: () => {
              ht(), wt.current = null, Qt(!0)
            },
            children: [(0, Ot.jsx)(gt.b, {
              name: "file-lines"
            }), tt("creatorMonetise:agreementTitle")]
          })]
        }), zt && Gt && rr, "monetiseOnboarding" === Et.tab && (0, Ot.jsx)(Sr, {
          status: Et,
          isOwn: jt,
          onAccepted: () => {
            Zt(!0)
          }
        }), "monetiseRevoked" === Et.tab && jt && (0, Ot.jsx)(Ut.d, {
          status: Et
        }), Jt && Br, (mt || "monetiseOnboarding" === Et.tab && jt) && (0, Ot.jsx)(zr, {
          isOwn: jt,
          joined: mt,
          state: Ct
        }), !Jt && Br, zt && !Gt && rr, zt && (0, Ot.jsx)(et, {
          load: ot
        }), Xt && tr && (0, Ot.jsx)(nt.d, {
          close: () => {
            Qt(!1)
          },
          mode: {
            kind: "read",
            accepted: tr
          }
        })]
      })
    }
  },
  9746: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      c: () => Nt,
      e: () => St
    });
    var kt = Bt(69);

    function St(tt, rt, Bt, St) {
      let {
        keepOnReload: Nt,
        keepOnFailedReload: gt = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [Lt, Yt] = (0, kt.useState)({
        status: "loading"
      });
      (0, kt.useEffect)((() => {
        if (!Bt) return;
        let rt = !1;
        return Yt((tt => "loaded" === tt.status && !0 === (null === Nt || void 0 === Nt ? void 0 : Nt(tt.data)) ? tt : {
          status: "loading"
        })), tt().then((tt => {
          rt || Yt({
            status: "loaded",
            data: tt
          })
        })).catch((tt => {
          console.error(St, tt), rt || Yt((tt => gt && "loaded" === tt.status ? tt : {
            status: "error"
          }))
        })), () => {
          rt = !0
        }
      }), [Bt, ...rt]);
      return [Lt, (0, kt.useCallback)((tt => {
        Yt((rt => "loaded" === rt.status ? {
          status: "loaded",
          data: tt(rt.data)
        } : rt))
      }), [])]
    }

    function Nt(tt, rt, Bt, kt) {
      return St(tt, rt, Bt, kt)[0]
    }

    function gt() {
      for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
      return rt.some((tt => "error" === tt.status)) ? "error" : rt.some((tt => "loading" === tt.status)) ? "loading" : "ready"
    }
  },
  8256: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(7197),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        children: rt,
        className: Bt,
        padDefaultFocus: St = !1,
        onScrolledToEnd: Yt
      } = tt;
      const Dt = (0, kt.useRef)(null),
        {
          after: dt
        } = (0, gt.g)(Dt, "y");
      return (0, kt.useEffect)((() => {
        dt || null === Yt || void 0 === Yt || Yt()
      }), [dt, Yt]), (0, Lt.jsx)("div", {
        ref: Dt,
        className: Nt()("ScrollToEndText", Bt, {
          ScrollToEndTextMoreBelow: dt
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": St || void 0,
        children: rt
      })
    }
  },
  10212: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      f: () => gt
    });
    const kt = [{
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

    function St(tt) {
      let rt, Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof tt) {
        if (!Number.isFinite(tt)) return "0";
        if (Math.abs(tt) < 100) {
          const rt = tt < 0 ? "-" : "",
            Bt = Math.abs(tt);
          return Bt >= 10 ? `${rt}${Bt.toFixed(1).replace(/\.0$/,"")}` : `${rt}${Bt.toFixed(2).replace(/\.?0+$/,"")}`
        }
        rt = BigInt(Math.floor(tt))
      } else rt = tt;
      const St = rt < 0n ? -rt : rt,
        Nt = rt < 0n ? "-" : "",
        gt = St.toString();
      if (gt.length <= Bt) return `${Nt}${gt}`;
      const Lt = 3 * Math.floor((gt.length - 1) / 3);
      if (Lt < 3) return `${Nt}${gt}`;
      if (Lt > 3 * kt.length) {
        const tt = gt[0],
          rt = gt.slice(1, 3).replace(/0+$/, "");
        return `${Nt}${rt?`${tt}.${rt}`:tt}e${gt.length-1}`
      }
      const {
        threshold: Yt,
        suffix: Dt
      } = kt[kt.length - Lt / 3], dt = St / Yt, xt = Number(1000n * (St % Yt) / Yt), nt = Number(dt) + xt / 1e3;
      let Ut;
      return Ut = nt >= 100 ? Math.floor(nt).toString() : nt >= 10 ? nt.toFixed(1).replace(/\.0$/, "") : nt.toFixed(2).replace(/\.?0+$/, ""), `${Nt}${Ut}${Dt}`
    }
    const Nt = kt.map((tt => {
      let {
        threshold: rt,
        suffix: Bt
      } = tt;
      return {
        threshold: Number(rt),
        suffix: Bt
      }
    })).filter((tt => {
      let {
        threshold: rt
      } = tt;
      return Number.isFinite(rt)
    }));

    function gt(tt) {
      const rt = Math.abs(tt),
        Bt = tt < 0 ? "-" : "";
      for (const {
          threshold: kt,
          suffix: St
        }
        of Nt)
        if (rt >= kt) {
          const tt = rt / kt;
          if (tt >= 1e3) return `${Bt}${rt.toExponential(2).replace("e+","e")}`;
          let Nt;
          return Nt = tt >= 100 ? Math.floor(tt).toString() : tt >= 10 ? tt.toFixed(1).replace(/\.0$/, "") : tt.toFixed(2).replace(/\.?0+$/, ""), `${Bt}${Nt}${St}`
        } return `${Bt}${rt}`
    }
  },
  8172: (tt, rt, Bt) => {
    function kt(tt) {
      return {
        notAfter: tt
      }
    }
    Bt.d(rt, {
      b: () => Yt,
      d: () => Dt,
      h: () => Lt,
      l: () => kt,
      m: () => St,
      n: () => Nt,
      p: () => gt,
      q: () => dt,
      r: () => xt
    });
    const St = kt("\\w$."),
      Nt = kt("\\w.,");

    function gt(tt) {
      return rt => Yt(rt, tt)
    }

    function Lt(tt) {
      return rt => !tt.test(rt.input.slice(0, rt.index))
    }

    function Yt(tt, rt) {
      return tt.index > 0 && new RegExp(`[${rt}]`).test(tt.input[tt.index - 1])
    }

    function Dt(tt, rt, Bt) {
      return function(tt) {
        return void 0 !== tt && "function" !== typeof tt
      }(Bt) ? function(tt, rt, Bt) {
        const kt = rt.flags.replace(/[gy]/g, ""),
          St = new RegExp(`[^${Bt}](?:${rt.source})`, `${kt}g`),
          Nt = [],
          gt = Bt => {
            const kt = Bt.index + Bt[0].length;
            return ("" === Bt[0] ? nt(tt, rt, kt) : kt) - 1
          },
          Lt = new RegExp(`(?:${rt.source})`, `${kt}y`).exec(tt);
        if (Lt) {
          if (Nt.push(Lt), !rt.global) return Nt;
          St.lastIndex = gt(Lt)
        }
        for (let Yt = St.exec(tt); Yt; Yt = St.exec(tt)) {
          const Bt = nt(tt, rt, Yt.index) - Yt.index;
          if (Yt[0] = Yt[0].slice(Bt), Yt.index += Bt, Nt.push(Yt), !rt.global) break;
          St.lastIndex = gt(Yt)
        }
        return Nt
      }(tt, rt, Bt.notAfter) : function(tt, rt, Bt) {
        const kt = new RegExp(rt.source, `${rt.flags.replace(/[gy]/g,"")}g`),
          St = [];
        for (let Nt = kt.exec(tt); Nt; Nt = kt.exec(tt))
          if (!Bt || Bt(Nt)) {
            if (St.push(Nt), !rt.global) break;
            "" === Nt[0] && (kt.lastIndex = nt(tt, rt, kt.lastIndex))
          } else kt.lastIndex = nt(tt, rt, Nt.index);
        return St
      }(tt, rt, Bt)
    }

    function dt(tt, rt, Bt, kt) {
      let St = "",
        Nt = 0;
      for (const gt of Dt(tt, rt, Bt)) St += tt.slice(Nt, gt.index) + kt(gt), Nt = gt.index + gt[0].length;
      return St + tt.slice(Nt)
    }

    function xt(tt, rt, Bt) {
      const kt = [];
      let St = 0;
      for (const Nt of Dt(tt, rt, Bt)) kt.push(tt.slice(St, Nt.index)), St = Nt.index + Nt[0].length;
      return [...kt, tt.slice(St)]
    }

    function nt(tt, rt, Bt) {
      var kt;
      return Bt + (rt.unicode && (null !== (kt = tt.codePointAt(Bt)) && void 0 !== kt ? kt : 0) > 65535 ? 2 : 1)
    }
  },
  9832: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      i: () => Lt,
      j: () => Nt,
      n: () => St
    });
    var kt = Bt(9766);

    function St(tt) {
      return tt.split(" / ").pop()
    }

    function Nt(tt, rt) {
      return /^-?\d+$/.test(rt) ? `${tt} ${rt}` : rt
    }

    function gt(tt, rt) {
      for (const [Bt, St] of Object.entries(tt))
        if (Bt !== kt.c)
          for (const [tt, kt] of Object.entries(St)) rt(Bt, tt, kt)
    }

    function Lt(tt, rt) {
      gt(tt, ((tt, Bt, kt) => {
        for (const [St, Nt] of Object.entries(kt)) rt(tt, Bt, St, Nt)
      }))
    }
  },
  9835: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      i: () => Dt,
      j: () => Yt,
      k: () => Lt,
      o: () => xt
    });
    var kt = Bt(9772),
      St = Bt(9832);
    const Nt = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      gt = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function Lt(tt) {
      return (0, kt.E)(tt).some((tt => Nt.test(tt)))
    }

    function Yt(tt, rt, Bt) {
      const kt = new Map(tt.map((tt => [tt.name, tt]))),
        Nt = kt.get((0, St.n)(rt)),
        gt = kt.get((0, St.n)(Bt)),
        Yt = new Map,
        Dt = tt.filter((tt => {
          const rt = Yt.get(tt.type),
            Bt = null !== rt && void 0 !== rt ? rt : Lt(tt.type);
          return Yt.set(tt.type, Bt), Bt
        })).sort(((tt, rt) => {
          var Bt, kt;
          return (null !== (Bt = rt.players) && void 0 !== Bt ? Bt : -1) - (null !== (kt = tt.players) && void 0 !== kt ? kt : -1) || tt.timeMs - rt.timeMs || tt.name.localeCompare(rt.name)
        }));
      if (void 0 === Nt || void 0 === gt || Nt.timeMs > gt.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const dt = tt => {
          var rt;
          return (null !== (rt = tt.categories) && void 0 !== rt ? rt : [{
            ...tt,
            name: null
          }]).some((tt => {
            let {
              name: rt,
              timeMs: Bt
            } = tt;
            const [kt, St] = (tt => {
              var rt, Bt;
              const kt = null === (rt = Nt.categories) || void 0 === rt ? void 0 : rt.find((rt => {
                  let {
                    name: Bt
                  } = rt;
                  return Bt === tt
                })),
                St = null === (Bt = gt.categories) || void 0 === Bt ? void 0 : Bt.find((rt => {
                  let {
                    name: Bt
                  } = rt;
                  return Bt === tt
                }));
              return void 0 !== kt && void 0 !== St && kt.timeMs <= St.timeMs ? [kt.timeMs, St.timeMs] : [Nt.timeMs, gt.timeMs]
            })(rt);
            return Bt >= kt && Bt <= St
          }))
        },
        xt = Dt.filter((tt => !dt(tt)));
      return {
        window: {
          from: Nt,
          to: gt
        },
        atStep: Dt.filter(dt),
        elsewhere: xt
      }
    }

    function Dt(tt) {
      var rt, Bt;
      const [kt] = tt.atStep, [St] = tt.elsewhere;
      return void 0 === kt ? null : void 0 === St || (null !== (rt = kt.players) && void 0 !== rt ? rt : -1) >= (null !== (Bt = St.players) && void 0 !== Bt ? Bt : -1) ? kt : null
    }

    function dt(tt) {
      const rt = tt => {
          const rt = tt.name.length > tt.type.length ? (0, kt.E)(tt.name.slice(tt.type.length)).slice(0, 1) : [];
          return (rt.length > 0 ? rt : (0, kt.E)(tt.type)).filter((tt => !Nt.test(tt) && !gt.test(tt) && !/^\d+$/.test(tt))).map(xt)
        },
        Bt = new Set(tt.atStep.flatMap(rt));
      return new Set(tt.elsewhere.flatMap(rt).filter((tt => !Bt.has(tt))))
    }

    function xt(tt) {
      return tt.length > 3 && tt.endsWith("s") && !tt.endsWith("ss") ? tt.slice(0, -1) : tt
    }
  },
  9772: (tt, rt, Bt) => {
    Bt.d(rt, {
      D: () => wt,
      E: () => Wt,
      G: () => Zt,
      J: () => Qt,
      N: () => Kt,
      Q: () => xt,
      U: () => Dt,
      W: () => Ut,
      e: () => Mt,
      f: () => Lt,
      i: () => gt,
      m: () => it,
      n: () => nt,
      p: () => dt,
      t: () => Nt,
      w: () => St,
      z: () => Xt
    });
    var kt = Bt(8172);
    const St = 2e3,
      Nt = 2e4;

    function gt(tt) {
      return tt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Lt(tt) {
      return tt.replace(/\$/g, "\\$")
    }
    const Yt = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Dt(tt, rt) {
      Yt.lastIndex = rt;
      const Bt = Yt.exec(tt);
      return Bt.index + Bt[0].length
    }

    function dt(tt) {
      return (0, kt.r)(tt, /\s+/g, (0, kt.p)(".!?")).flatMap((tt => tt.split("\n")))
    }

    function xt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt;
      const kt = [...tt.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((tt => tt.index)),
        St = kt.filter((tt => tt < rt)),
        Nt = kt.find((tt => tt >= Bt));
      return [0 === St.length ? 0 : St.at(-1) + 1, void 0 === Nt ? tt.length : Nt + 1]
    }

    function nt(tt, rt) {
      const Bt = tt.charCodeAt(rt - 1);
      return tt.slice(0, rt > 0 && rt < tt.length && Bt >= 55296 && Bt <= 56319 ? rt - 1 : rt)
    }

    function Ut(tt, rt) {
      return `${rt}${tt.replace(/\\/g,"\\\\").split(rt).join(`\\${rt}`)}${rt}`
    }

    function Mt(tt) {
      return tt.charAt(0).toUpperCase() + tt.slice(1)
    }

    function it(tt) {
      return Math.round(tt).toLocaleString("en-US")
    }

    function Wt(tt) {
      return tt.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((tt => "" !== tt))
    }
    const ft = 3;

    function Kt(tt, rt) {
      return Wt(tt).filter((tt => tt.length >= ft && !/\d/.test(tt))).map((tt => `${tt} ${rt}`))
    }

    function Zt(tt) {
      return tt.split(/[\s:_]+/).filter((tt => "" !== tt)).map(gt).join("[`:_\\s]+")
    }

    function Xt(tt) {
      return Wt(tt.split(".").pop())
    }

    function Qt(tt) {
      return tt.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function wt(tt) {
      let rt = null;
      return () => {
        const Bt = rt ??= tt();
        return Bt.catch((() => {
          rt === Bt && (rt = null)
        })), Bt
      }
    }
  },
  9766: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      f: () => Nt,
      g: () => gt,
      k: () => St,
      m: () => Lt,
      o: () => dt,
      q: () => Yt
    });
    const kt = "All Game Categories",
      St = 120,
      Nt = 200,
      gt = 500;

    function Lt(tt) {
      return JSON.stringify([tt.game_category_id, tt.event_type, tt.event_value])
    }

    function Yt(tt, rt) {
      const Bt = new Map,
        kt = new Map;
      tt.forEach((tt => {
        Bt.set(tt, 0), kt.set(tt, [])
      })), rt.forEach((tt => {
        var rt, St;
        Bt.set(tt.toKey, (null !== (rt = Bt.get(tt.toKey)) && void 0 !== rt ? rt : 0) + 1), null === (St = kt.get(tt.fromKey)) || void 0 === St || St.push(tt.toKey)
      }));
      const St = tt.filter((tt => 0 === Bt.get(tt))),
        Nt = [];
      for (let Lt = 0; Lt < St.length; Lt++) {
        var gt;
        const tt = St[Lt];
        Nt.push(tt), null === (gt = kt.get(tt)) || void 0 === gt || gt.forEach((tt => {
          const rt = Bt.get(tt) - 1;
          Bt.set(tt, rt), 0 === rt && St.push(tt)
        }))
      }
      return Nt.length === Bt.size ? Nt : null
    }

    function Dt(tt) {
      let rt = 3735928559,
        Bt = 1103547991;
      for (let kt = 0; kt < tt.length; kt++) {
        const St = tt.charCodeAt(kt);
        rt = Math.imul(rt ^ St, 2654435761), Bt = Math.imul(Bt ^ St, 1597334677)
      }
      return rt = Math.imul(rt ^ rt >>> 16, 2246822507) ^ Math.imul(Bt ^ Bt >>> 13, 3266489909), Bt = Math.imul(Bt ^ Bt >>> 16, 2246822507) ^ Math.imul(rt ^ rt >>> 13, 3266489909), (4294967296 * (2097151 & Bt) + (rt >>> 0)).toString(36)
    }

    function dt(tt, rt) {
      const Bt = new Map;
      tt.forEach((tt => {
        Bt.set(tt, [])
      })), rt.forEach((tt => {
        var rt;
        null === (rt = Bt.get(tt.toKey)) || void 0 === rt || rt.push(tt.fromKey)
      }));
      const kt = new Map;
      for (const gt of null !== (St = Yt(tt, rt)) && void 0 !== St ? St : []) {
        var St, Nt;
        const tt = (null !== (Nt = Bt.get(gt)) && void 0 !== Nt ? Nt : []).map((tt => kt.get(tt))).sort();
        kt.set(gt, Dt(JSON.stringify([gt, tt])))
      }
      return kt
    }
  },
  8197: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);