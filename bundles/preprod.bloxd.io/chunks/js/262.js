export const id = 262;
export const ids = [262];
export const modules = {
  13981: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => dh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(1986),
      vh = Bh(1317),
      Zh = Bh(104),
      Rh = Bh(1467),
      nh = Bh(2669),
      oh = Bh(1924),
      Wh = Bh(7724),
      Th = Bh(1974),
      Hh = Bh(7040),
      th = Bh(1835),
      fh = Bh(6975),
      Xh = Bh(1364);
    const Kh = 2;

    function mh(hh) {
      return "firstPartyGame" === hh.type ? {
        type: "game",
        gameNameWithVariation: hh.gameNameWithVariation
      } : {
        type: "preview",
        preview: hh.preview
      }
    }

    function wh(hh) {
      let {
        game: bh,
        showPlaceholder: Bh
      } = hh;
      return null !== bh ? (0, Xh.jsx)(fh.g, {
        source: mh(bh),
        gameWidth: "100%",
        useLongRatio: !0,
        entrySource: "customGamePlace"
      }) : Bh ? (0, Xh.jsx)(fh.e, {
        gameWidth: "100%",
        useLongRatio: !0
      }) : null
    }

    function lh(hh) {
      var bh;
      let {
        category: Bh,
        title: xh,
        tintColour: Vh,
        layout: kh,
        gameCount: Oh,
        games: vh,
        landscape: Zh = !1
      } = hh;
      const Rh = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.slice(0, Oh)) && void 0 !== bh ? bh : [],
        nh = {
          "--custom-game-place-tint": Vh
        },
        oh = kh.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
        Wh = kh.bigTiles ? 1 : Kh;
      return (0, Xh.jsxs)("div", {
        className: "CustomGamePlacePanel AnimFadeIn",
        style: nh,
        children: [(0, Xh.jsx)("h2", {
          className: "CustomGamePlacePanelHeading",
          children: (0, Xh.jsxs)(Th.LinkPreserveSearch, {
            to: `/custom-games/${encodeURIComponent(Bh)}`,
            className: "CustomGamePlacePanelTitle SmallTextBold",
            children: [(0, Xh.jsx)("span", {
              children: xh
            }), (0, Xh.jsx)(th.b, {
              name: "arrow-up"
            })]
          })
        }), (0, Xh.jsx)("div", {
          className: "CustomGamePlacePanelGames",
          style: {
            gridTemplateColumns: `repeat(${Zh?kh.columnCount:Wh}, ${Zh?oh:"minmax(0, 1fr)"})`,
            rowGap: Zh && kh.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
          },
          children: Array.from({
            length: Oh
          }, ((hh, bh) => {
            var Bh;
            return (0, Xh.jsx)(wh, {
              game: null !== (Bh = Rh[bh]) && void 0 !== Bh ? Bh : null,
              showPlaceholder: !vh
            }, bh)
          }))
        })]
      })
    }
    const Ch = {
      parkourPlace: hh => (0, Xh.jsxs)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
        children: [(0, Xh.jsxs)("div", {
          className: "CustomGamePlaceUpper",
          children: [(0, Xh.jsxs)("div", {
            className: "CustomGamePlaceMain",
            children: [(0, Xh.jsxs)("div", {
              className: "CustomGamePlaceRow",
              children: [hh(0), hh(2)]
            }), hh(1)]
          }), hh(4)]
        }), (0, Xh.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [hh(3), hh(5)]
        })]
      }),
      holidayPlace: hh => (0, Xh.jsx)("div", {
        className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
        children: (0, Xh.jsxs)("div", {
          className: "CustomGamePlaceRow",
          children: [hh(0), hh(1)]
        })
      })
    };

    function ih(hh) {
      let {
        place: bh,
        categories: Bh
      } = hh;
      return Ch[bh]((hh => {
        const bh = Bh[hh];
        return (0, Xh.jsx)(lh, {
          ...bh,
          landscape: !0
        }, bh.id)
      }))
    }
    const Yh = {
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
    var Qh = Bh(1384),
      Lh = Bh(13924);
    const ph = !1;

    function dh() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = (0, Oh.t)(), xh = (0, Qh.v)(), th = (0, Wh.o)(), fh = (0, Hh.d)({
        refresh: !0
      }), Kh = function(hh) {
        const [bh, Bh] = (0, kh.useState)((() => Date.now())), xh = (0, vh.o)(hh) ? (0, vh.g)(hh, bh) : null;
        return (0, kh.useEffect)((() => {
          if (null === xh) return;
          const hh = setTimeout((() => {
            Bh(Date.now())
          }), Math.min(xh, nh.c));
          return () => {
            clearTimeout(hh)
          }
        }), [xh]), ph && (0, vh.o)(hh) ? (0, vh.n)(hh, bh) : null
      }(Bh.customGamePlace), mh = Bh.customGamePlace;
      if (!(0, vh.o)(mh)) return (0, Xh.jsx)(Th.NavigatePreserveSearch, {
        to: "/"
      });
      const wh = Zh.e[mh],
        Ch = vh.c[mh],
        dh = null !== (hh = null === fh || void 0 === fh ? void 0 : fh[mh]) && void 0 !== hh ? hh : null,
        Ih = Yh[mh],
        Jh = Ch.map(((hh, Bh) => {
          var xh;
          return {
            id: hh.id,
            category: hh.category,
            title: bh(hh.displayTranslationKey),
            tintColour: hh.tintColour,
            layout: Ih[Bh],
            gameCount: hh.maxGames,
            games: null !== (xh = null === dh || void 0 === dh ? void 0 : dh[hh.id]) && void 0 !== xh ? xh : null
          }
        }));
      return (0, Xh.jsxs)("div", {
        className: Vh()("CustomGamePlaceContainer", "AnimFadeIn", th, {
          HolidayPlace: "holidayPlace" === mh
        }),
        children: [(0, Xh.jsx)("div", {
          className: "BackgroundImage",
          style: {
            backgroundImage: `url(/textures/games/${mh}/${wh.largePicture}.png)`
          }
        }), (0, Xh.jsx)("h1", {
          className: "VisuallyHidden",
          children: bh(wh.title)
        }), (0, Xh.jsx)("div", {
          className: "CustomGamePlaceHeaderContainer",
          children: (0, Xh.jsx)(oh.b, {
            onClick: () => (0, Th.navigatePreserveSearch)("/"),
            children: bh("homePage:backToGames")
          })
        }), !xh && (0, Xh.jsx)(ih, {
          place: mh,
          categories: Jh
        }), xh && (0, Xh.jsx)("div", {
          className: Vh()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
          children: Jh.map((hh => (0, Xh.jsx)(lh, {
            ...hh
          }, hh.id)))
        }), null !== Kh && (0, Xh.jsx)(Lh.d, {
          eventName: Kh,
          inPlace: !0
        })]
      })
    }
  },
  13924: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => wh
    });
    var xh = Bh(1546),
      Vh = Bh(1320),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(52),
      Zh = Bh(1965),
      Rh = Bh(5596),
      nh = Bh(1467),
      oh = Bh(3319),
      Wh = Bh(1937),
      Th = Bh(3306),
      Hh = Bh(5287),
      th = Bh(5662),
      fh = Bh(1388),
      Xh = Bh(1364);
    const Kh = 15e3,
      mh = 2500;

    function wh(hh) {
      var bh;
      let {
        eventName: Bh,
        inPlace: kh = !1,
        children: wh
      } = hh;
      const {
        t: Ch
      } = (0, nh.D)(), ih = Vh.g[Bh], [Yh, Qh] = (0, vh.useState)((() => Date.now() >= ih.endsAt.getTime())), [Lh, ph] = (0, vh.useState)("overall"), dh = function(hh, bh) {
        const {
          userContext: Bh,
          isUserContextUpdating: xh
        } = (0, fh.e)(), Vh = `${hh}:${bh}`, [kh, Oh] = (0, vh.useState)({
          requestKey: Vh,
          leaderboard: {
            status: "loading"
          }
        });
        return (0, vh.useEffect)((() => {
          if (xh) return;
          let kh, vh = !1;
          const Rh = async () => {
            if ("visible" === document.visibilityState) try {
              const xh = await Zh.c.getGameEventLeaderboard(Bh, {
                event: hh,
                scope: bh
              });
              vh || Oh({
                requestKey: Vh,
                leaderboard: {
                  status: "loaded",
                  leaderboard: xh
                }
              })
            } catch {
              vh || Oh((hh => hh.requestKey === Vh && "loaded" === hh.leaderboard.status ? hh : {
                requestKey: Vh,
                leaderboard: {
                  status: "unavailable"
                }
              }))
            }
            vh || (kh = setTimeout(Rh, Kh))
          };
          return Rh(), () => {
            vh = !0, clearTimeout(kh)
          }
        }), [hh, bh, Vh, Bh, xh]), kh.requestKey === Vh ? kh.leaderboard : {
          status: "loading"
        }
      }(Bh, Lh), Ih = function(hh) {
        const bh = (0, vh.useRef)(null),
          Bh = (0, vh.useRef)(0),
          xh = (0, vh.useRef)(),
          [Vh, kh] = (0, vh.useState)({});
        return (0, vh.useEffect)((() => {
          const Vh = null === hh || void 0 === hh ? void 0 : hh.entries;
          if (!Vh) return;
          const Oh = new Map(Vh.map((hh => [hh.player.name, hh.value]))),
            vh = bh.current;
          if (bh.current = Oh, null === vh) return;
          const Zh = {};
          for (const [hh, bh] of Oh) {
            const xh = vh.get(hh);
            void 0 !== xh && bh > xh && (Zh[hh] = {
              amount: bh - xh,
              key: Bh.current++
            })
          }
          0 !== Object.keys(Zh).length && (kh(Zh), clearTimeout(xh.current), xh.current = setTimeout((() => {
            kh({})
          }), mh))
        }), [hh]), (0, vh.useEffect)((() => () => {
          clearTimeout(xh.current)
        }), []), Vh
      }("loaded" === dh.status ? dh.leaderboard : null), Jh = function(hh) {
        const [bh, Bh] = (0, vh.useState)(null), xh = "loaded" === hh.status ? hh.leaderboard.goalProgress : void 0;
        return (0, vh.useEffect)((() => {
          xh && Bh(xh)
        }), [xh]), bh
      }(dh), Sh = oh.d[`profileEffect_${ih.prizePack}`], ah = Sh ? null : (0, Rh.c)(ih.prizePack);
      if (Yh) return null;
      const Nh = "loaded" === dh.status ? dh.leaderboard : null,
        gh = null !== (bh = null === Nh || void 0 === Nh ? void 0 : Nh.entries) && void 0 !== bh ? bh : null,
        Fh = null !== Nh && void 0 !== Nh && Nh.own && null !== gh && !gh.some((hh => hh.isOwn)) ? Nh.own : null;
      return (0, Xh.jsx)("section", {
        className: Oh()("GameEventPanel", "AnimFadeIn", {
          GameEventPanelInPlace: kh
        }),
        children: (0, Xh.jsxs)(xh.c, {
          level: 3,
          size: "medium",
          className: "GameEventPanelCard",
          children: [(0, Xh.jsxs)("div", {
            className: "GameEventPanelInfo",
            children: [(0, Xh.jsxs)("div", {
              className: "GameEventPanelStatus",
              children: [(0, Xh.jsxs)("span", {
                className: "GameEventPanelLive",
                children: [(0, Xh.jsx)("span", {
                  className: "GameEventPanelLiveDot"
                }), Ch("gameEvents:live")]
              }), (0, Xh.jsxs)("span", {
                className: "GameEventPanelEndsIn",
                children: [Ch("gameEvents:endsIn"), (0, Xh.jsx)(Hh.b, {
                  toTime: ih.endsAt,
                  onReachEndOfCountdown: () => {
                    Qh(!0)
                  }
                })]
              })]
            }), (0, Xh.jsx)("h2", {
              className: "GameEventPanelTitle",
              children: Ch(ih.titleKey)
            }), ih.descriptionKey && (0, Xh.jsx)("p", {
              className: "GameEventPanelDescription",
              children: Ch(ih.descriptionKey)
            }), (0, Xh.jsxs)("div", {
              className: "GameEventPanelPrize",
              children: [(0, Xh.jsxs)("div", {
                className: "GameEventPanelPrizeSummary",
                children: [(Sh || ah) && (0, Xh.jsxs)("div", {
                  className: "GameEventPanelPrizePreview",
                  children: [Sh && (0, Xh.jsx)(Sh, {}), ah && (0, Xh.jsx)("img", {
                    className: "GameEventPanelPrizeImage",
                    src: ah,
                    alt: ""
                  })]
                }), (0, Xh.jsxs)("div", {
                  className: "GameEventPanelPrizeText",
                  children: [(0, Xh.jsx)("div", {
                    className: "GameEventPanelPrizeLabel",
                    children: Ch("gameEvents:prize")
                  }), (0, Xh.jsx)("div", {
                    className: "GameEventPanelPrizeName",
                    children: Ch(ih.prizeNameKey)
                  })]
                })]
              }), (0, Xh.jsx)(lh, {
                event: ih,
                progress: Jh
              })]
            })]
          }), (0, Xh.jsxs)("div", {
            className: "GameEventPanelLeaderboard",
            children: [(0, Xh.jsxs)("div", {
              className: "GameEventPanelLeaderboardHeader",
              children: [(0, Xh.jsx)("h3", {
                className: "GameEventPanelLeaderboardTitle",
                children: Ch(ih.leaderboard.titleKey)
              }), (0, Xh.jsx)(th.d, {
                ariaLabel: Ch("gameEvents:leaderboardScope"),
                options: Vh.c.map((hh => ({
                  value: hh,
                  label: Ch(`gameEvents:${hh}Scope`)
                }))),
                value: Lh,
                onChange: ph
              })]
            }), "loading" === dh.status && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardLoader AnimFadeIn",
              children: (0, Xh.jsx)(Wh.c, {})
            }), ("unavailable" === dh.status || "loaded" === dh.status && null === gh) && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ch("gameEvents:leaderboardUnavailable")
            }), null !== gh && 0 === gh.length && (0, Xh.jsx)("div", {
              className: "GameEventPanelLeaderboardMessage",
              children: Ch("friends" === Lh ? "gameEvents:friendsLeaderboardEmpty" : "gameEvents:leaderboardEmpty")
            }), null !== gh && gh.length > 0 && (0, Xh.jsx)("ol", {
              className: "GameEventPanelRows",
              children: gh.map((hh => {
                const bh = Ih[hh.player.name];
                return (0, Xh.jsxs)("li", {
                  className: Oh()("GameEventPanelRow", {
                    GameEventPanelRowOwn: hh.isOwn,
                    GameEventPanelRowTop: hh.rank <= 3
                  }),
                  children: [(0, Xh.jsxs)("span", {
                    className: "GameEventPanelRank",
                    children: ["#", hh.rank]
                  }), (0, Xh.jsx)("div", {
                    className: "GameEventPanelPlayer",
                    children: (0, Xh.jsx)(Th.f, {
                      playerSocialPreview: {
                        ...hh.player,
                        location: {
                          status: "offline"
                        }
                      },
                      showLocation: !1
                    })
                  }), void 0 !== bh && (0, Xh.jsxs)("span", {
                    className: "GameEventPanelGain",
                    children: ["+", bh.amount.toLocaleString()]
                  }, bh.key), (0, Xh.jsx)("span", {
                    className: "GameEventPanelScore",
                    children: hh.value.toLocaleString()
                  })]
                }, hh.player.name)
              }))
            }), Fh && (0, Xh.jsxs)("div", {
              className: "GameEventPanelRow GameEventPanelRowOwn GameEventPanelOwnRow",
              children: [(0, Xh.jsxs)("span", {
                className: "GameEventPanelRank",
                children: ["#", Fh.rank.toLocaleString()]
              }), (0, Xh.jsx)("span", {
                className: "GameEventPanelPlayer",
                children: Ch("gameEvents:yourPlace")
              }), (0, Xh.jsx)("span", {
                className: "GameEventPanelScore",
                children: Fh.value.toLocaleString()
              })]
            })]
          }), wh]
        })
      })
    }

    function lh(hh) {
      let {
        event: bh,
        progress: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
      let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
      return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
        className: "GameEventPanelGoals",
        children: [(0, Xh.jsx)("div", {
          className: "GameEventPanelGoalsHeading",
          children: xh(kh)
        }), (0, Xh.jsx)("div", {
          className: "GameEventPanelGoalRow",
          children: bh.prizeGoals.map(((hh, bh) => {
            const Vh = null === Bh ? null : Math.min(Bh[bh], hh.target);
            return (0, Xh.jsxs)(vh.Fragment, {
              children: [bh > 0 && (0, Xh.jsx)("div", {
                className: "GameEventPanelGoalsOr",
                children: xh("gameEvents:goalsOr")
              }), (0, Xh.jsxs)("div", {
                className: Oh()("GameEventPanelGoal", {
                  GameEventPanelGoalDone: Vh === hh.target
                }),
                children: [(0, Xh.jsx)("span", {
                  className: "GameEventPanelGoalLabel",
                  children: xh(hh.labelKey)
                }), (0, Xh.jsxs)("div", {
                  className: "GameEventPanelGoalBar",
                  children: [(0, Xh.jsx)("div", {
                    className: "GameEventPanelGoalBarFill",
                    style: {
                      width: (null !== Vh && void 0 !== Vh ? Vh : 0) / hh.target * 100 + "%"
                    }
                  }), null !== Vh && (0, Xh.jsxs)("span", {
                    className: "GameEventPanelGoalCount",
                    children: [Vh.toLocaleString(), " / ", hh.target.toLocaleString()]
                  })]
                })]
              })]
            }, hh.board)
          }))
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);