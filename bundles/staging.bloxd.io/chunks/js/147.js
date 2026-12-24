export const id = 147;
export const ids = [147];
export const modules = {
  8251: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1956),
      li = Ui(5526),
      Gi = Ui(829),
      Ii = Ui(5444),
      vi = Ui(6831),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        game: ui
      } = ii;
      const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ei = (0, Ii.c)(ui, Ui),
        Pi = (0, li.f)(ei),
        Di = void 0 !== Pi.blurhash;
      return (0, Si.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
          loaderType: "Secondary"
        }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
          className: Ri()("SchematicImage", vi.j, {
            SchematicImageFadeIn: Pi.fadeIn && !Di
          }),
          style: (0, vi.g)(Pi),
          children: (0, Si.jsx)(vi.d, {
            image: Pi
          })
        }), Pi.failed && (0, Si.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Si.jsx)(Wi.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9907: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Fi
    });
    Ui(8242);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(476),
      li = Ui(9905),
      Gi = Ui(1294),
      Ii = Ui(764),
      vi = Ui(1292),
      Si = Ui(1470),
      Pi = Ui(1996),
      Di = Ui(6855),
      Zi = Ui(1397),
      Xi = Ui(8251),
      Qi = Ui(5191),
      zi = Ui(5197),
      Yi = Ui(1939),
      di = Ui(7322),
      si = Ui(8257),
      Oi = Ui(1956),
      ti = Ui(2013),
      Ti = Ui(7320),
      qi = Ui(4753),
      gi = Ui(9910),
      ri = Ui(8259),
      ki = Ui(9739),
      ji = Ui(2038),
      ni = Ui(1366);
    const Vi = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Hi = 25,
      Ei = "scope",
      fi = "category",
      Ni = "customGames";
    const yi = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function Ki(ii) {
      let {
        position: ui
      } = ii;
      const Ui = ki.e[ui];
      return (0, ni.jsxs)("td", {
        className: Wi()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Ui,
          [`StudioLeaderboardTopPosition${ui}`]: void 0 !== Ui
        }),
        children: [void 0 !== Ui && (0, ni.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Ui,
          alt: ""
        }), ui]
      })
    }

    function ci(ii) {
      let {
        discoverability: ui
      } = ii;
      const {
        playsPerDay: Ui,
        avgPlaytimeMinutes: Ri,
        retention: Wi
      } = null === ui ? yi : (0, Di.h)(ui);
      return (0, ni.jsxs)(ei.Fragment, {
        children: [(0, ni.jsx)("td", {
          children: null !== Ui ? (0, Di.e)(Ui) : "-"
        }), (0, ni.jsx)("td", {
          children: null !== Ri ? (0, Di.f)(Ri) : "-"
        }), (0, ni.jsx)("td", {
          children: null !== Wi ? (0, Di.g)(Wi) : "-"
        })]
      })
    }

    function oi(ii) {
      let {
        discoverability: ui
      } = ii;
      return (0, ni.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ui || void 0 === ui ? void 0 : ui.engagementScore) ? (0, Ii.Q)(Math.round(ui.engagementScore)) : "-"
      })
    }

    function Fi() {
      var ii, ui;
      const {
        t: Ui
      } = (0, Si.H)(), Ri = (0, ti.useNavigatePreserveSearch)(), {
        userContext: Wi,
        isUserContextUpdating: ki
      } = (0, Zi.d)(), yi = (0, qi.j)(), [Fi, xi] = (0, Ti.m)(), ai = (Ai = Fi.get(Ei), Vi.some((ii => ii.scope === Ai)) ? Ai : Ni);
      var Ai;
      const Mi = function(ii) {
          return mi.nb.includes(ii) ? ii : null
        }(Fi.get(fi)),
        bi = (0, Ti.e)(Fi.get(Ti.d)),
        [Ji, wi] = (0, ei.useState)(null),
        [Bi, Li] = (0, ei.useState)(!1);

      function Ci(ii) {
        xi((ui => {
          (0, Ti.f)(ui, Ei, ii.scope === Ni ? null : ii.scope), (0, Ti.f)(ui, fi, ii.category), (0, Ti.i)(ui, ii.page)
        }))
      }
      const iu = !ki && Wi.playerHasRank("developer"),
        uu = iu && "allGames" === ai,
        Uu = iu && "dormantGames" === ai;
      (0, ei.useEffect)((() => {
        if (ki) return;
        let ii = !1;
        return wi(null), Li(!1), Pi.d.getPublishedGamePreviews(Wi, {
          searchQuery: null,
          pageNumber: bi,
          pageSize: Hi,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Mi ? [Mi] : [],
          upAndComing: !1,
          dormantGames: Uu,
          sortByEngagementScore: !0,
          firstPartyGameNames: uu ? vi.e : void 0,
          includeOwners: !0
        }).then((ui => {
          ii || wi(ui)
        })).catch((ui => {
          console.error("Failed to load the studio leaderboard", ui), ii || Li(!0)
        })), () => {
          ii = !0
        }
      }), [ki, uu, Uu, Mi, bi, Wi]);
      const eu = null !== (ii = null === Ji || void 0 === Ji ? void 0 : Ji.results) && void 0 !== ii ? ii : null,
        Ru = function(ii, ui, Ui) {
          const [Ri, Wi] = (0, ei.useState)({}), mi = Ui ? (null !== ii && void 0 !== ii ? ii : []).flatMap((ii => "firstPartyGame" === ii.type ? [(0, Gi.e)(ii.gameNameWithVariation, !0)] : [])).join(",") : "", li = (0, ei.useMemo)((() => "" === mi ? [] : mi.split(",")), [mi]);
          return (0, ei.useEffect)((() => {
            if (0 === li.length) return void Wi({});
            let ii = !1;
            return Pi.d.getGamesByAnalyticsIds(ui, li).then((ui => {
              ii || Wi(ui)
            })).catch((ii => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ii)
            })), () => {
              ii = !0
            }
          }), [li, ui]), Ri
        }(eu, Wi, iu),
        Wu = null !== eu ? function(ii, ui, Ui, ei, Ri) {
          return ii.map(((ii, Wi) => {
            var mi;
            const Ii = ei + Wi + 1;
            if ("customGame" === ii.type) {
              const ui = ii.preview,
                Ui = (0, Di.j)(ui) ? ui : null;
              return {
                key: ui.schematicId,
                position: Ii,
                thumbnail: (0, ni.jsx)(Xi.b, {
                  game: ui
                }),
                name: ui.name,
                owner: ii.owner,
                category: ui.gameCategory,
                ccu: ui.ccu,
                favourites: ui.favourites,
                discoverability: Ui,
                earnings: null !== Ui ? (0, li.g)(Ui) : null,
                url: (0, ji.w)((0, Gi.b)(ui.schematicId))
              }
            }
            const vi = ii.gameNameWithVariation,
              Si = (0, Gi.e)(vi, !0);
            return {
              key: vi,
              position: Ii,
              thumbnail: (0, ni.jsx)(ri.d, {
                game: vi
              }),
              name: (0, ji.s)(vi, Ri),
              owner: null,
              category: (0, ji.j)(vi),
              ccu: (0, qi.c)(vi, ui),
              favourites: null,
              discoverability: null !== (mi = Ui[Si]) && void 0 !== mi ? mi : null,
              earnings: null,
              url: (0, ji.w)(Si)
            }
          }))
        }(eu, yi, Ru, (bi - 1) * Hi, Ui) : [],
        mu = !Bi && null === Ji,
        lu = !mu && !Bi && 0 === Wu.length,
        Gu = null !== (ui = null === Ji || void 0 === Ji ? void 0 : Ji.totalPages) && void 0 !== ui ? ui : 1;
      return (0, ni.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ni.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ni.jsx)("h1", {
            className: "StudioPageTitle",
            children: Ui("studio:leaderboard")
          })
        }), (0, ni.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Uu && (0, ni.jsx)("div", {
            children: Ui("studio:leaderboardBanner")
          }), Uu && (0, ni.jsx)("div", {
            children: Ui("studio:leaderboardDormantBanner")
          }), (0, ni.jsx)("div", {
            children: Ui("studio:leaderboardMetricsBanner", {
              days: mi.tb
            })
          })]
        }), iu && (0, ni.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Vi.map((ii => (0, ni.jsx)(Yi.U, {
            active: ai === ii.scope,
            onClick: () => {
              Ci({
                scope: ii.scope,
                category: Mi,
                page: 1
              })
            },
            children: Ui(ii.title)
          }, ii.scope)))
        }), (0, ni.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ni.jsx)(Yi.U, {
            active: null === Mi,
            onClick: () => {
              Ci({
                scope: ai,
                category: null,
                page: 1
              })
            },
            children: Ui("studio:leaderboardAllCategories")
          }), mi.nb.map((ii => (0, ni.jsx)(Yi.U, {
            active: Mi === ii,
            onClick: () => {
              Ci({
                scope: ai,
                category: ii,
                page: 1
              })
            },
            children: (0, mi.Db)(ii)
          }, ii)))]
        }), mu && (0, ni.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ni.jsx)(Oi.e, {})
        }), Bi && (0, ni.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ui("studio:failedToLoadLeaderboard")
        }), lu && (0, ni.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Ui("studio:leaderboardEmpty")
        }), !mu && !Bi && !lu && (0, ni.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ni.jsx)(si.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Ui("general:game")
            }, {
              key: "owner",
              header: Ui("general:owner")
            }, ...null === Mi ? [{
              key: "category",
              header: Ui("general:category")
            }] : [], ...iu ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Ui("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Ui("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Ui("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Ui("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Ui("general:favourites")
            }],
            rows: Wu,
            getRowKey: ii => ii.key,
            renderRow: ii => (0, ni.jsxs)("tr", {
              onClick: ui => {
                null === ui.target.closest(`[${zi.g}]`) && Ri(ii.url)
              },
              children: [(0, ni.jsx)(Ki, {
                position: ii.position
              }), (0, ni.jsx)("td", {
                children: (0, ni.jsx)(ri.f, {
                  thumbnail: ii.thumbnail,
                  name: ii.name,
                  ccu: Uu ? null : ii.ccu
                })
              }), (0, ni.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ii.owner && "-", null !== ii.owner && (0, ni.jsx)(Qi.h, {
                  playerSocialPreview: ii.owner,
                  showLocation: !1
                })]
              }), null === Mi && (0, ni.jsx)("td", {
                children: (0, mi.Db)(ii.category)
              }), iu && (0, ni.jsx)(oi, {
                discoverability: ii.discoverability
              }), (0, ni.jsx)(ci, {
                discoverability: ii.discoverability
              }), (0, ni.jsx)(gi.d, {
                earnings: ii.earnings
              }), (0, ni.jsx)("td", {
                children: null !== ii.favourites ? (0, Ii.Q)(ii.favourites) : "-"
              })]
            })
          })
        }), !Bi && (0, ni.jsx)(di.b, {
          className: "AnimFadeIn",
          page: bi,
          totalPages: Gu,
          onSetPage: ii => {
            Ci({
              scope: ai,
              category: Mi,
              page: ii
            })
          }
        })]
      })
    }
  },
  8259: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Ii
    });
    var ei = Ui(764),
      Ri = Ui(1470),
      Wi = Ui(1815),
      mi = Ui(2038),
      li = Ui(1366);

    function Gi(ii) {
      let {
        ccu: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)(), mi = Ui("studio:liveCcu", {
        players: (0, ei.Q)(ui)
      });
      return (0, li.jsx)(Wi.i, {
        tooltipInner: mi,
        hoverOnly: !0,
        children: (0, li.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": mi,
          children: (0, ei.Q)(ui)
        })
      })
    }

    function Ii(ii) {
      let {
        thumbnail: ui,
        name: Ui,
        ccu: ei = null
      } = ii;
      return (0, li.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, li.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [ui, null !== ei && (0, li.jsx)(Gi, {
            ccu: ei
          })]
        }), (0, li.jsx)("span", {
          className: "StudioTableGameName",
          children: Ui
        })]
      })
    }

    function vi(ii) {
      let {
        game: ui
      } = ii;
      return (0, li.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, mi.o)(ui),
        alt: ""
      })
    }
  },
  9910: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Si,
      e: () => vi,
      g: () => Ii
    });
    var ei = Ui(9905),
      Ri = Ui(764),
      Wi = Ui(1470),
      mi = Ui(4469),
      li = Ui(1815),
      Gi = Ui(1366);

    function Ii(ii) {
      const ui = (0, ei.e)(ii);
      return 0 === ui ? (0, Ri.Q)(Math.round(ii)) : ii.toLocaleString(void 0, {
        minimumFractionDigits: ui,
        maximumFractionDigits: ui
      })
    }
    const vi = [{
      id: "superGems",
      icon: (0, Gi.jsx)(mi.k, {})
    }, {
      id: "memberCores",
      icon: (0, Gi.jsx)(mi.d, {})
    }];

    function Si(ii) {
      let {
        earnings: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)();
      return null === ui ? (0, Gi.jsx)("td", {
        children: "-"
      }) : (0, Gi.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Gi.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Ii(ui.total)
        }), (0, Gi.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: vi.map((ii => {
            let {
              id: ei,
              icon: Ri
            } = ii;
            const Wi = Ui(`creatorMonetise:earningsPerPlayer_${ei}`),
              mi = Ii(ui[ei]);
            return (0, Gi.jsx)(li.i, {
              tooltipInner: Wi,
              hoverOnly: !0,
              children: (0, Gi.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Wi}: ${mi}`,
                children: [Ri, mi]
              })
            }, ei)
          }))
        })]
      })
    }
  },
  9739: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = {
      1: Ui(9742),
      2: Ui(9748),
      3: Ui(9755)
    }
  },
  8257: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1366);

    function li(ii) {
      let {
        columns: ui,
        rows: Ui,
        getRowKey: Ri,
        renderRow: li,
        className: Gi,
        style: Ii
      } = ii;
      return (0, mi.jsxs)("table", {
        className: Wi()("Table", Gi),
        style: Ii,
        children: [(0, mi.jsx)("thead", {
          children: (0, mi.jsx)("tr", {
            children: ui.map((ii => (0, mi.jsx)("th", {
              children: ii.header
            }, ii.key)))
          })
        }), (0, mi.jsx)("tbody", {
          children: Ui.map(((ii, ui) => (0, mi.jsx)(ei.Fragment, {
            children: li(ii, ui)
          }, Ri(ii))))
        })]
      })
    }
  },
  9905: (ii, ui, Ui) => {
    function ei(ii) {
      return Math.round(10 * ii) >= 1e3 ? 0 : Math.round(100 * ii) < 100 ? 2 : 1
    }

    function Ri(ii) {
      const {
        earningsPerPlayer_total: ui,
        earningsPerPlayer_superGems: Ui,
        earningsPerPlayer_memberCores: ei
      } = ii;
      return void 0 === ui || void 0 === Ui || void 0 === ei ? null : {
        total: ui,
        superGems: Ui,
        memberCores: ei
      }
    }
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    })
  },
  8242: () => {},
  9742: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9748: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9755: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);