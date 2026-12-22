export const id = 256;
export const ids = [256];
export const modules = {
  13329: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Tk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(1991),
      Hk = Gk(1279),
      Jk = Gk(131),
      dk = Gk(1424),
      Zk = Gk(2598),
      jk = Gk(1913),
      Mk = Gk(1976),
      nk = Gk(6527),
      ek = Gk(1807),
      Xk = Gk(6471),
      Uk = Gk(1322);
    const gk = 2;

    function lk(kk) {
      return "firstPartyGame" === kk.type ? {
        type: "game",
        gameNameWithVariation: kk.gameNameWithVariation
      } : {
        type: "preview",
        preview: kk.preview
      }
    }

    function pk(kk) {
      let {
        game: mk,
        showPlaceholder: Gk
      } = kk;
      return null !== mk ? (0, Uk.jsx)(Xk.c, {
        source: lk(mk),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Gk ? (0, Uk.jsx)(Xk.b, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function qk(kk) {
      var mk;
      let {
        category: Gk,
        title: Qk,
        tintColour: hk,
        layout: ck,
        gameCount: xk,
        games: Hk,
        landscape: Jk = !1
      } = kk;
      const dk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.slice(0, xk)) && void 0 !== mk ? mk : [],
        Zk = {
          "--custom-game-place-tint": hk
        },
        jk = ck.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        nk = ck.bigTiles ? 1 : gk;
      return (0, Uk.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: Zk,
        children: [(0, Uk.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Uk.jsxs)(Mk.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Gk)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Uk.jsx)("span", {
              children: Qk
            }), (0, Uk.jsx)(ek.c, {
              name: "arrow-up"
            })]
          })
        }), (0, Uk.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Jk?ck.columnCount:nk}, ${Jk?jk:"minmax(0, 1fr)"})`,
            rowGap: Jk && ck.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: xk
          }, ((kk, mk) => {
            var Gk;
            return (0, Uk.jsx)(pk, {
              game: null !== (Gk = dk[mk]) && void 0 !== Gk ? Gk : null,
              showPlaceholder: !Hk
            }, mk)
          }))
        })]
      })
    }
    const Ck = {
      parkourPlace: kk => (0, Uk.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Uk.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Uk.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Uk.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [kk(0), kk(2)]
            }), kk(1)]
          }), kk(4)]
        }), (0, Uk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(3), kk(5)]
        })]
      }),
      holidayPlace: kk => (0, Uk.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Uk.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [kk(0), kk(1)]
        })
      })
    };

    function Rk(kk) {
      let {
        place: mk,
        categories: Gk
      } = kk;
      return Ck[mk]((kk => {
        const mk = Gk[kk];
        return (0, Uk.jsx)(qk, {
          ...mk,
          landscape: !0
        }, mk.id)
      }))
    }
    const Pk = {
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
    var Lk = Gk(1347),
      ik = Gk(13320);
    const Ik = !1;

    function Tk() {
      var kk;
      const {
        t: mk
      } = (0, dk.F)(), Gk = (0, xk.v)(), Qk = (0, Lk.t)(), ek = (0, nk.e)({
        refresh: !0
      }), Xk = function(kk) {
        const [mk, Gk] = (0, ck.useState)((() => Date.now())), Qk = (0, Hk.p)(kk) ? (0, Hk.j)(kk, mk) : null;
        return (0, ck.useEffect)((() => {
          if (null === Qk) return;
          const kk = setTimeout((() => {
            Gk(Date.now())
          }), Math.min(Qk, Zk.c));
          return () => {
            clearTimeout(kk)
          }
        }), [Qk]), Ik && (0, Hk.p)(kk) ? (0, Hk.o)(kk, mk) : null
      }(Gk.customGamePlace), gk = Gk.customGamePlace;
      if (!(0, Hk.p)(gk)) return (0, Uk.jsx)(Mk.NavigatePreserveSearch, {
        to: "/"
      });
      const lk = Jk.e[gk],
        pk = Hk.c[gk],
        Ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek[gk]) && void 0 !== kk ? kk : null,
        Tk = Pk[gk],
        vk = pk.map(((kk, Gk) => {
          var Qk;
          return {
            id: kk.id,
            category: kk.category,
            title: mk(kk.displayTranslationKey),
            tintColour: kk.tintColour,
            layout: Tk[Gk],
            gameCount: kk.maxGames,
            games: null !== (Qk = null === Ck || void 0 === Ck ? void 0 : Ck[kk.id]) && void 0 !== Qk ? Qk : null
          }
        }));
      return (0, Uk.jsxs)("div", {
        className: hk()("CustomGamePlaceContainer", "AnimFadeIn", {
          HolidayPlace: "holidayPlace" === gk
        }),
        children: [(0, Uk.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${gk}/${lk.largePicture}.png)`
          }
        }), (0, Uk.jsx)("h1", {
          className: "VisuallyHidden",
          children: mk(lk.title)
        }), (0, Uk.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Uk.jsx)(jk.b, {
            onClick: () => (0, Mk.navigatePreserveSearch)("/"),
            children: mk("homePage:backToGames")
          })
        }), !Qk && (0, Uk.jsx)(Rk, {
          place: gk,
          categories: vk
        }), Qk && (0, Uk.jsx)("div", {
          className: hk()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: vk.map((kk => (0, Uk.jsx)(qk, {
            ...kk
          }, kk.id)))
        }), null !== Xk && (0, Uk.jsx)(ik.d, {
          eventName: Xk,
          inPlace: !0
        })]
      })
    }
  },
  13320: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => qk
    });
    var Qk = Gk(1500),
      hk = Gk(1288),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(68),
      Jk = Gk(1958),
      dk = Gk(4999),
      Zk = Gk(1424),
      jk = Gk(4002),
      Mk = Gk(1922),
      nk = Gk(4925),
      ek = Gk(4639),
      Xk = Gk(5066),
      Uk = Gk(1355),
      gk = Gk(1322);
    const lk = 15e3,
      pk = 2500;

    function qk(kk) {
      var mk;
      let {
        eventName: Gk,
        inPlace: ck = !1,
        children: qk
      } = kk;
      const {
        t: Rk
      } = (0, Zk.F)(), Pk = hk.h[Gk], [Lk, ik] = (0, Hk.useState)((() => Date.now() >= Pk.endsAt.getTime())), [Ik, Tk] = (0, Hk.useState)("overall"), vk = function(kk, mk) {
        const {
          userContext: Gk,
          isUserContextUpdating: Qk
        } = (0, Uk.b)(), hk = `${kk}:${mk}`, [ck, xk] = (0, Hk.useState)({
          requestKey: hk,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, Hk.useEffect)((() => {
          if (Qk) return;
          let ck, Hk = !1;
          const dk = async () => {
            if ("visible" === document.visibilityState) try {
              const Qk = await Jk.b.getGameEventLeaderboard(Gk, {
                event: kk,
                scope: mk
              });
              Hk || xk({
                requestKey: hk,
                leaderboard: {
                  status: "loaded",
                  leaderboard: Qk
                }
              })
            } catch {
              Hk || xk((kk => kk.requestKey === hk && "loaded" === kk.leaderboard.status ? kk : {
                requestKey: hk,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            Hk || (ck = setTimeout(dk, lk))
          };
          return dk(), () => {
            Hk = !0, clearTimeout(ck)
          }
        }), [kk, mk, hk, Gk, Qk]), ck.requestKey === hk ? ck.leaderboard : {
          status: "loading"
        }
      }(Gk, Ik), Sk = function(kk) {
        const mk = (0, Hk.useRef)(null),
          Gk = (0, Hk.useRef)(0),
          Qk = (0, Hk.useRef)(),
          [hk, ck] = (0, Hk.useState)({});
        return (0, Hk.useEffect)((() => {
          const hk = null === kk || void 0 === kk ? void 0 : kk.entries;
          if (!hk) return;
          const xk = new Map(hk.map((kk => [kk.player.name, kk.value]))),
            Hk = mk.current;
          if (mk.current = xk, null === Hk) return;
          const Jk = {};
          for (const [kk, mk] of xk) {
            const Qk = Hk.get(kk);
            void 0 !== Qk && mk > Qk && (Jk[kk] = {
              amount: mk - Qk,
              key: Gk.current++
            })
          }
          0 !== Object.keys(Jk).length && (ck(Jk), clearTimeout(Qk.current), Qk.current = setTimeout((() => {
            ck({})
          }), pk))
        }), [kk]), (0, Hk.useEffect)((() => () => {
          clearTimeout(Qk.current)
        }), []), hk
      }("loaded" === vk.status ? vk.leaderboard : null), uk = function(kk) {
        const [mk, Gk] = (0, Hk.useState)(null), Qk = "loaded" === kk.status ? kk.leaderboard.goalProgress : void 0;
        return (0, Hk.useEffect)((() => {
          Qk && Gk(Qk)
        }), [Qk]), mk
      }(vk), Dk = jk.g[`profileEffect_${Pk.prizePack}`], ak = Dk ? null : (0, dk.b)(Pk.prizePack);
      if (Lk) return null;
      const wk = "loaded" === vk.status ? vk.leaderboard : null,
        Ek = null !== (mk = null === wk || void 0 === wk ? void 0 : wk.entries) && void 0 !== mk ? mk : null,
        Yk = null !== wk && void 0 !== wk && wk.own && null !== Ek && !Ek.some((kk => kk.isOwn)) ? wk.own : null;
      return (0, gk.jsx)("section", {
        className: xk()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: ck
        }),
        children: (0, gk.jsxs)(Qk.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, gk.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, gk.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, gk.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, gk.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Rk("gameEvents:live")]
              }), (0, gk.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Rk("gameEvents:endsIn"), (0, gk.jsx)(ek.c, {
                  toTime: Pk.endsAt,
                  onReachEndOfCountdown: () => {
                    ik(!0)
                  }
                })]
              })]
            }), (0, gk.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Rk(Pk.titleKey)
            }), Pk.descriptionKey && (0, gk.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Rk(Pk.descriptionKey)
            }), (0, gk.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, gk.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Dk || ak) && (0, gk.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Dk && (0, gk.jsx)(Dk, {}), ak && (0, gk.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: ak,
                    alt: ""
                  })]
                }), (0, gk.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, gk.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Rk("gameEvents:prize")
                  }), (0, gk.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Rk(Pk.prizeNameKey)
                  })]
                })]
              }), (0, gk.jsx)(Ck, {
                event: Pk,
                progress: uk
              })]
            })]
          }), (0, gk.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, gk.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, gk.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Rk(Pk.leaderboard.titleKey)
              }), (0, gk.jsx)(Xk.d, {
                ariaLabel: Rk("gameEvents:leaderboardScope"),
                options: hk.e.map((kk => ({
                  value: kk,
                  label: Rk(`gameEvents:${kk}Scope`)
                }))),
                value: Ik,
                onChange: Tk
              })]
            }), "loading" === vk.status && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, gk.jsx)(Mk.b, {})
            }), ("unavailable" === vk.status || "loaded" === vk.status && null === Ek) && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("gameEvents:leaderboardUnavailable")
            }), null !== Ek && 0 === Ek.length && (0, gk.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Rk("friends" === Ik ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== Ek && Ek.length > 0 && (0, gk.jsx)("ol", {
              className: "GameEventPanelRows",
              children: Ek.map((kk => {
                const mk = Sk[kk.player.name];
                return (0, gk.jsxs)("li", {
                  className: xk()("GameEventPanelRow", {
                    GameEventPanelRowOwn: kk.isOwn,
                    GameEventPanelRowTop: kk.rank <= 3
                  }),
                  children: [(0, gk.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", kk.rank]
                  }), (0, gk.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, gk.jsx)(nk.f, {
                      playerSocialPreview: {
                        ...kk.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== mk && (0, gk.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", mk.amount.toLocaleString()]
                  }, mk.key), (0, gk.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: kk.value.toLocaleString()
                  })]
                }, kk.player.name)
              }))
            }), Yk && (0, gk.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, gk.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Yk.rank.toLocaleString()]
              }), (0, gk.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Rk("gameEvents:yourPlace")
              }), (0, gk.jsx)("span", {
                className: "GameEventPanelScore",
                children: Yk.value.toLocaleString()
              })]
            })]
          }), qk]
        })
      })
    }

    function Ck(kk) {
      let {
        event: mk,
        progress: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Zk.F)(), hk = null !== Gk && mk.prizeGoals.some(((kk, mk) => Gk[mk] >= kk.target));
      let ck = 1 === mk.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return hk && (ck = "gameEvents:prizeEarned"), (0, gk.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, gk.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: Qk(ck)
        }), (0, gk.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: mk.prizeGoals.map(((kk, mk) => {
            const hk = null === Gk ? null : Math.min(Gk[mk], kk.target);
            return (0, gk.jsxs)(Hk.Fragment, {
              children: [mk > 0 && (0, gk.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: Qk("gameEvents:goalsOr")
              }), (0, gk.jsxs)("div", {
                className: xk()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: hk === kk.target
                }),
                children: [(0, gk.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: Qk(kk.labelKey)
                }), (0, gk.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, gk.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== hk && void 0 !== hk ? hk : 0) / kk.target * 100 + "%"
                    }
                  }), null !== hk && (0, gk.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [hk.toLocaleString(), " / ", kk.target.toLocaleString()]
                  })]
                })]
              })]
            }, kk.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);