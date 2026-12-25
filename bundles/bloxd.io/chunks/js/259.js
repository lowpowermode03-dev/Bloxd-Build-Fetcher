export const id = 259;
export const ids = [259];
export const modules = {
  13547: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => ct
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(1989),
      Lt = Bt(1304),
      Yt = Bt(136),
      Dt = Bt(1452),
      dt = Bt(2591),
      xt = Bt(1902),
      nt = Bt(1977),
      Ut = Bt(6663),
      Mt = Bt(1815),
      it = Bt(6609),
      Wt = Bt(1338);
    const ft = 2;

    function Kt(tt) {
      return "firstPartyGame" === tt.type ? {
        type: "game",
        gameNameWithVariation: tt.gameNameWithVariation
      } : {
        type: "preview",
        preview: tt.preview
      }
    }

    function Zt(tt) {
      let {
        game: rt,
        showPlaceholder: Bt
      } = tt;
      return null !== rt ? (0, Wt.jsx)(it.i, {
        source: Kt(rt),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Bt ? (0, Wt.jsx)(it.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function Xt(tt) {
      var rt;
      let {
        category: Bt,
        title: kt,
        tintColour: St,
        layout: Nt,
        gameCount: gt,
        games: Lt,
        landscape: Yt = !1
      } = tt;
      const Dt = null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.slice(0, gt)) && void 0 !== rt ? rt : [],
        dt = {
          "--custom-game-place-tint": St
        },
        xt = Nt.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Ut = Nt.bigTiles ? 1 : ft;
      return (0, Wt.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: dt,
        children: [(0, Wt.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Wt.jsxs)(nt.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Bt)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Wt.jsx)("span", {
              children: kt
            }), (0, Wt.jsx)(Mt.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Wt.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Yt?Nt.columnCount:Ut}, ${Yt?xt:"minmax(0, 1fr)"})`,
            rowGap: Yt && Nt.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: gt
          }, ((tt, rt) => {
            var Bt;
            return (0, Wt.jsx)(Zt, {
              game: null !== (Bt = Dt[rt]) && void 0 !== Bt ? Bt : null,
              showPlaceholder: !Lt
            }, rt)
          }))
        })]
      })
    }
    const Qt = {
      parkourPlace: tt => (0, Wt.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Wt.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Wt.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Wt.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [tt(0), tt(2)]
            }), tt(1)]
          }), tt(4)]
        }), (0, Wt.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [tt(3), tt(5)]
        })]
      }),
      holidayPlace: tt => (0, Wt.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Wt.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [tt(0), tt(1)]
        })
      })
    };

    function wt(tt) {
      let {
        place: rt,
        categories: Bt
      } = tt;
      return Qt[rt]((tt => {
        const rt = Bt[tt];
        return (0, Wt.jsx)(Xt, {
          ...rt,
          landscape: !0
        }, rt.id)
      }))
    }
    const ht = {
      parkourPlace: [{
        columnCount: 2
      }, {
        columnCount: 6
      }, {
        columnCount: 4
      }, {
        columnCount: 3
      }, {
        columnCount: 1
      }, {
        columnCount: 4
      }],
      holidayPlace: [{
        columnCount: 1,
        bigTiles: !0
      }, {
        columnCount: 5
      }]
    };
    var Ot = Bt(1357),
      jt = Bt(13514);
    const Pt = !1;

    function ct() {
      var tt;
      const {
        t: rt
      } = (0, Dt.B)(), Bt = (0, gt.x)(), kt = (0, Ot.y)(), Mt = (0, Ut.c)({
        refresh: !0
      }), it = function(tt) {
        const [rt, Bt] = (0, Nt.useState)((() => Date.now())), kt = (0, Lt.p)(tt) ? (0, Lt.j)(tt, rt) : null;
        return (0, Nt.useEffect)((() => {
          if (null === kt) return;
          const tt = setTimeout((() => {
            Bt(Date.now())
          }), Math.min(kt, dt.e));
          return () => {
            clearTimeout(tt)
          }
        }), [kt]), Pt && (0, Lt.p)(tt) ? (0, Lt.o)(tt, rt) : null
      }(Bt.customGamePlace), ft = Bt.customGamePlace;
      if (!(0, Lt.p)(ft)) return (0, Wt.jsx)(nt.NavigatePreserveSearch, {
        to: "/"
      });
      const Kt = Yt.d[ft],
        Zt = Lt.e[ft],
        Qt = null !== (tt = null === Mt || void 0 === Mt ? void 0 : Mt[ft]) && void 0 !== tt ? tt : null,
        ct = ht[ft],
        bt = Zt.map(((tt, Bt) => {
          var kt;
          return {
            id: tt.id,
            category: tt.category,
            title: rt(tt.displayTranslationKey),
            tintColour: tt.tintColour,
            layout: ct[Bt],
            gameCount: tt.maxGames,
            games: null !== (kt = null === Qt || void 0 === Qt ? void 0 : Qt[tt.id]) && void 0 !== kt ? kt : null
          }
        }));
      return (0, Wt.jsxs)("div", {
        className: St()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === ft
        }),
        children: [(0, Wt.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${ft}/${Kt.largePicture}.png)`
          }
        }), (0, Wt.jsx)("h1", {
          className: "VisuallyHidden",
          children: rt(Kt.title)
        }), (0, Wt.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Wt.jsx)(xt.e, {
            onClick: () => (0, nt.navigatePreserveSearch)("/"),
            children: rt("homePage:backToGames")
          })
        }), !kt && (0, Wt.jsx)(wt, {
          place: ft,
          categories: bt
        }), kt && (0, Wt.jsx)("div", {
          className: St()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: bt.map((tt => (0, Wt.jsx)(Xt, {
            ...tt
          }, tt.id)))
        }), null !== it && (0, Wt.jsx)(jt.c, {
          eventName: it,
          inPlace: !0
        })]
      })
    }
  },
  13514: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Xt
    });
    var kt = Bt(1540),
      St = Bt(1307),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(69),
      Yt = Bt(1960),
      Dt = Bt(5139),
      dt = Bt(1452),
      xt = Bt(3932),
      nt = Bt(1912),
      Ut = Bt(5068),
      Mt = Bt(4815),
      it = Bt(5200),
      Wt = Bt(1366),
      ft = Bt(1338);
    const Kt = 15e3,
      Zt = 2500;

    function Xt(tt) {
      var rt;
      let {
        eventName: Bt,
        inPlace: Nt = !1,
        children: Xt
      } = tt;
      const {
        t: wt
      } = (0, dt.B)(), ht = St.e[Bt], [Ot, jt] = (0, Lt.useState)((() => Date.now() >= ht.endsAt.getTime())), [Pt, ct] = (0, Lt.useState)("overall"), bt = function(tt, rt) {
        const {
          userContext: Bt,
          isUserContextUpdating: kt
        } = (0, Wt.e)(), St = `${tt}:${rt}`, [Nt, gt] = (0, Lt.useState)({
          requestKey: St,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Lt.useEffect)((() => {
          if (kt) return;
          let Nt, Lt = !1;
          const Dt = async () => {
            if ("visible" === document.visibilityState) try {
              const kt = await Yt.e.getGameEventLeaderboard(Bt, {
                event: tt,
                scope: rt
              });
              Lt || gt({
                requestKey: St,
                leaderboard: {
                  status: "loaded",
                  leaderboard: kt
                }
              })
            } catch {
              Lt || gt((tt => tt.requestKey === St && "loaded" === tt.leaderboard.status ? tt : {
                requestKey: St,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Lt || (Nt = setTimeout(Dt, Kt))
          };
          return Dt(), () => {
            Lt = !0, clearTimeout(Nt)
          }
        }), [tt, rt, St, Bt, kt]), Nt.requestKey === St ? Nt.leaderboard : {
          status: "loading"
        }
      }(Bt, Pt), mt = function(tt) {
        const rt = (0, Lt.useRef)(null),
          Bt = (0, Lt.useRef)(0),
          kt = (0, Lt.useRef)(),
          [St, Nt] = (0, Lt.useState)({});
        return (0, Lt.useEffect)((() => {
          const St = null === tt || void 0 === tt ? void 0 : tt.entries;
          if (!St) return;
          const gt = new Map(St.map((tt => [tt.player.name, tt.value]))),
            Lt = rt.current;
          if (rt.current = gt, null === Lt) return;
          const Yt = {};
          for (const [tt, rt] of gt) {
            const kt = Lt.get(tt);
            void 0 !== kt && rt > kt && (Yt[tt] = {
              amount: rt - kt,
              key: Bt.current++
            })
          }
          0 !== Object.keys(Yt).length && (Nt(Yt), clearTimeout(kt.current), kt.current = setTimeout((() => {
            Nt({})
          }), Zt))
        }), [tt]), (0, Lt.useEffect)((() => () => {
          clearTimeout(kt.current)
        }), []), St
      }("loaded" === bt.status ? bt.leaderboard : null), yt = function(tt) {
        const [rt, Bt] = (0, Lt.useState)(null), kt = "loaded" === tt.status ? tt.leaderboard.goalProgress : void 0;
        return (0, Lt.useEffect)((() => {
          kt && Bt(kt)
        }), [kt]), rt
      }(bt), Ft = xt.c[`profileEffect_${ht.prizePack}`], pt = Ft ? null : (0, Dt.b)(ht.prizePack);
      if (Ot) return null;
      const st = "loaded" === bt.status ? bt.leaderboard : null,
        Ct = null !== (rt = null === st || void 0 === st ? void 0 : st.entries) && void 0 !== rt ? rt : null,
        Vt = null !== st && void 0 !== st && st.own && null !== Ct && !Ct.some((tt => tt.isOwn)) ? st.own : null;
      return (0, ft.jsx)("section", {
        className: gt()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: Nt
        }),
        children: (0, ft.jsxs)(kt.d, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, ft.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, ft.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, ft.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, ft.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), wt("gameEvents:live")]
              }), (0, ft.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [wt("gameEvents:endsIn"), (0, ft.jsx)(Mt.b, {
                  toTime: ht.endsAt,
                  onReachEndOfCountdown: () => {
                    jt(!0)
                  }
                })]
              })]
            }), (0, ft.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: wt(ht.titleKey)
            }), ht.descriptionKey && (0, ft.jsx)("p", {
              className: "GameEventPanelDescription",
              children: wt(ht.descriptionKey)
            }), (0, ft.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, ft.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Ft || pt) && (0, ft.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Ft && (0, ft.jsx)(Ft, {}), pt && (0, ft.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: pt,
                    alt: ""
                  })]
                }), (0, ft.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, ft.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: wt("gameEvents:prize")
                  }), (0, ft.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: wt(ht.prizeNameKey)
                  })]
                })]
              }), (0, ft.jsx)(Qt, {
                event: ht,
                progress: yt
              })]
            })]
          }), (0, ft.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, ft.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, ft.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: wt(ht.leaderboard.titleKey)
              }), (0, ft.jsx)(it.c, {
                ariaLabel: wt("gameEvents:leaderboardScope"),
                options: St.d.map((tt => ({
                  value: tt,
                  label: wt(`gameEvents:${tt}Scope`)
                }))),
                value: Pt,
                onChange: ct
              })]
            }), "loading" === bt.status && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, ft.jsx)(nt.c, {})
            }), ("unavailable" === bt.status || "loaded" === bt.status && null === Ct) && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: wt("gameEvents:leaderboardUnavailable")
            }), null !== Ct && 0 === Ct.length && (0, ft.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: wt("friends" === Pt ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ct && Ct.length > 0 && (0, ft.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ct.map((tt => {
                const rt = mt[tt.player.name];
                return (0, ft.jsxs)("li", {
                  className: gt()("GameEventPanelRow", {
                    GameEventPanelRowOwn: tt.isOwn,
                    GameEventPanelRowTop: tt.rank <= 3
                  }),
                  children: [(0, ft.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", tt.rank]
                  }), (0, ft.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, ft.jsx)(Ut.i, {
                      playerSocialPreview: {
                        ...tt.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== rt && (0, ft.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", rt.amount.toLocaleString()]
                  }, rt.key), (0, ft.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: tt.value.toLocaleString()
                  })]
                }, tt.player.name)
              }))
            }), Vt && (0, ft.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, ft.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Vt.rank.toLocaleString()]
              }), (0, ft.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: wt("gameEvents:yourPlace")
              }), (0, ft.jsx)("span", {
                className: "GameEventPanelScore",
                children: Vt.value.toLocaleString()
              })]
            })]
          }), Xt]
        })
      })
    }

    function Qt(tt) {
      let {
        event: rt,
        progress: Bt
      } = tt;
      const {
        t: kt
      } = (0, dt.B)(), St = null !== Bt && rt.prizeGoals.some(((tt, rt) => Bt[rt] >= tt.target));
      let Nt = 1 === rt.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return St && (Nt = "gameEvents:prizeEarned"), (0, ft.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, ft.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: kt(Nt)
        }), (0, ft.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: rt.prizeGoals.map(((tt, rt) => {
            const St = null === Bt ? null : Math.min(Bt[rt], tt.target);
            return (0, ft.jsxs)(Lt.Fragment, {
              children: [rt > 0 && (0, ft.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: kt("gameEvents:goalsOr")
              }), (0, ft.jsxs)("div", {
                className: gt()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: St === tt.target
                }),
                children: [(0, ft.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: kt(tt.labelKey)
                }), (0, ft.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, ft.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== St && void 0 !== St ? St : 0) / tt.target * 100 + "%"
                    }
                  }), null !== St && (0, ft.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [St.toLocaleString(), " / ", tt.target.toLocaleString()]
                  })]
                })]
              })]
            }, tt.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);