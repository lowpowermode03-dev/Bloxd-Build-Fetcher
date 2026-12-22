export const id = 142;
export const ids = [142];
export const modules = {
  7784: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1864),
      SI = eI(5083),
      fI = eI(813),
      GI = eI(5043),
      uI = eI(6367),
      yI = eI(1336);

    function TI(II) {
      let {
        game: LI
      } = II;
      const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AI = (0, GI.e)(LI, eI),
        TI = (0, SI.c)(AI),
        HI = void 0 !== TI.blurhash;
      return (0, yI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
          loaderType: "Secondary"
        }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
          className: XI()("SchematicImage", uI.j, {
            SchematicImageFadeIn: TI.fadeIn && !HI
          }),
          style: (0, uI.h)(TI),
          children: (0, yI.jsx)(uI.d, {
            image: TI
          })
        }), TI.failed && (0, yI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, yI.jsx)(aI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9458: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => VI
    });
    eI(7778);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(435),
      SI = eI(9451),
      fI = eI(1285),
      GI = eI(424),
      uI = eI(1276),
      yI = eI(1438),
      TI = eI(1905),
      HI = eI(6391),
      vI = eI(1367),
      cI = eI(7784),
      JI = eI(4810),
      BI = eI(4812),
      hI = eI(1853),
      pI = eI(6867),
      zI = eI(7793),
      dI = eI(1864),
      CI = eI(1921),
      wI = eI(6863),
      mI = eI(4348),
      UI = eI(9464),
      sI = eI(7799),
      WI = eI(9282),
      FI = eI(1950),
      lI = eI(1336);
    const nI = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      DI = 25,
      OI = "scope",
      MI = "category",
      NI = "customGames";
    const ZI = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function jI(II) {
      let {
        position: LI
      } = II;
      const eI = WI.d[LI];
      return (0, lI.jsxs)("td", {
        className: aI()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== eI,
          [`StudioLeaderboardTopPosition${LI}`]: void 0 !== eI
        }),
        children: [void 0 !== eI && (0, lI.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: eI,
          alt: ""
        }), LI]
      })
    }

    function QI(II) {
      let {
        discoverability: LI
      } = II;
      const {
        playsPerDay: eI,
        avgPlaytimeMinutes: XI,
        retention: aI
      } = null === LI ? ZI : (0, HI.n)(LI);
      return (0, lI.jsxs)(AI.Fragment, {
        children: [(0, lI.jsx)("td", {
          children: null !== eI ? (0, HI.e)(eI) : "-"
        }), (0, lI.jsx)("td", {
          children: null !== XI ? (0, HI.h)(XI) : "-"
        }), (0, lI.jsx)("td", {
          children: null !== aI ? (0, HI.l)(aI) : "-"
        })]
      })
    }

    function iI(II) {
      let {
        discoverability: LI
      } = II;
      return (0, lI.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === LI || void 0 === LI ? void 0 : LI.engagementScore) ? (0, GI.D)(Math.round(LI.engagementScore)) : "-"
      })
    }

    function VI() {
      var II, LI;
      const {
        t: eI
      } = (0, yI.C)(), XI = (0, CI.useNavigatePreserveSearch)(), {
        userContext: aI,
        isUserContextUpdating: WI
      } = (0, vI.d)(), ZI = (0, mI.p)(), [VI, EI] = (0, wI.o)(), xI = (YI = VI.get(OI), nI.some((II => II.scope === YI)) ? YI : NI);
      var YI;
      const rI = function(II) {
          return KI.eb.includes(II) ? II : null
        }(VI.get(MI)),
        RI = (0, wI.i)(VI.get(wI.e)),
        [qI, tI] = (0, AI.useState)(null),
        [gI, PI] = (0, AI.useState)(!1);

      function bI(II) {
        EI((LI => {
          (0, wI.j)(LI, OI, II.scope === NI ? null : II.scope), (0, wI.j)(LI, MI, II.category), (0, wI.n)(LI, II.page)
        }))
      }
      const kI = !WI && aI.playerHasRank("developer"),
        oI = kI && "allGames" === xI,
        IL = kI && "dormantGames" === xI;
      (0, AI.useEffect)((() => {
        if (WI) return;
        let II = !1;
        return tI(null), PI(!1), TI.b.getPublishedGamePreviews(aI, {
          searchQuery: null,
          pageNumber: RI,
          pageSize: DI,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== rI ? [rI] : [],
          upAndComing: !1,
          dormantGames: IL,
          sortByEngagementScore: !0,
          firstPartyGameNames: oI ? uI.e : void 0,
          includeOwners: !0
        }).then((LI => {
          II || tI(LI)
        })).catch((LI => {
          console.error("Failed to load the studio leaderboard", LI), II || PI(!0)
        })), () => {
          II = !0
        }
      }), [WI, oI, IL, rI, RI, aI]);
      const LL = null !== (II = null === qI || void 0 === qI ? void 0 : qI.results) && void 0 !== II ? II : null,
        eL = function(II, LI, eI) {
          const [XI, aI] = (0, AI.useState)({}), KI = eI ? (null !== II && void 0 !== II ? II : []).flatMap((II => "firstPartyGame" === II.type ? [(0, fI.f)(II.gameNameWithVariation, !0)] : [])).join(",") : "", SI = (0, AI.useMemo)((() => "" === KI ? [] : KI.split(",")), [KI]);
          return (0, AI.useEffect)((() => {
            if (0 === SI.length) return void aI({});
            let II = !1;
            return TI.b.getGamesByAnalyticsIds(LI, SI).then((LI => {
              II || aI(LI)
            })).catch((II => {
              console.error("Failed to load first party discoverability for the studio leaderboard", II)
            })), () => {
              II = !0
            }
          }), [SI, LI]), XI
        }(LL, aI, kI),
        AL = null !== LL ? function(II, LI, eI, AI, XI) {
          return II.map(((II, aI) => {
            var KI;
            const GI = AI + aI + 1;
            if ("customGame" === II.type) {
              const LI = II.preview,
                eI = (0, HI.q)(LI) ? LI : null;
              return {
                key: LI.schematicId,
                position: GI,
                thumbnail: (0, lI.jsx)(cI.d, {
                  game: LI
                }),
                name: LI.name,
                owner: II.owner,
                category: LI.gameCategory,
                ccu: LI.ccu,
                favourites: LI.favourites,
                discoverability: eI,
                earnings: null !== eI ? (0, SI.d)(eI) : null,
                url: (0, FI.u)((0, fI.e)(LI.schematicId))
              }
            }
            const uI = II.gameNameWithVariation,
              yI = (0, fI.f)(uI, !0);
            return {
              key: uI,
              position: GI,
              thumbnail: (0, lI.jsx)(sI.d, {
                game: uI
              }),
              name: (0, FI.q)(uI, XI),
              owner: null,
              category: (0, FI.h)(uI),
              ccu: (0, mI.b)(uI, LI),
              favourites: null,
              discoverability: null !== (KI = eI[yI]) && void 0 !== KI ? KI : null,
              earnings: null,
              url: (0, FI.u)(yI)
            }
          }))
        }(LL, ZI, eL, (RI - 1) * DI, eI) : [],
        XL = !gI && null === qI,
        aL = !XL && !gI && 0 === AL.length,
        KL = null !== (LI = null === qI || void 0 === qI ? void 0 : qI.totalPages) && void 0 !== LI ? LI : 1;
      return (0, lI.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, lI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, lI.jsx)("h1", {
            className: "StudioPageTitle",
            children: eI("studio:leaderboard")
          })
        }), (0, lI.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!IL && (0, lI.jsx)("div", {
            children: eI("studio:leaderboardBanner")
          }), IL && (0, lI.jsx)("div", {
            children: eI("studio:leaderboardDormantBanner")
          }), (0, lI.jsx)("div", {
            children: eI("studio:leaderboardMetricsBanner", {
              days: KI.nb
            })
          })]
        }), kI && (0, lI.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: nI.map((II => (0, lI.jsx)(hI.W, {
            active: xI === II.scope,
            onClick: () => {
              bI({
                scope: II.scope,
                category: rI,
                page: 1
              })
            },
            children: eI(II.title)
          }, II.scope)))
        }), (0, lI.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, lI.jsx)(hI.W, {
            active: null === rI,
            onClick: () => {
              bI({
                scope: xI,
                category: null,
                page: 1
              })
            },
            children: eI("studio:leaderboardAllCategories")
          }), KI.eb.map((II => (0, lI.jsx)(hI.W, {
            active: rI === II,
            onClick: () => {
              bI({
                scope: xI,
                category: II,
                page: 1
              })
            },
            children: (0, KI.yb)(II)
          }, II)))]
        }), XL && (0, lI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, lI.jsx)(dI.e, {})
        }), gI && (0, lI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eI("studio:failedToLoadLeaderboard")
        }), aL && (0, lI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: eI("studio:leaderboardEmpty")
        }), !XL && !gI && !aL && (0, lI.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, lI.jsx)(zI.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: eI("general:game")
            }, {
              key: "owner",
              header: eI("general:owner")
            }, ...null === rI ? [{
              key: "category",
              header: eI("general:category")
            }] : [], ...kI ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: eI("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: eI("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: eI("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: eI("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: eI("general:favourites")
            }],
            rows: AL,
            getRowKey: II => II.key,
            renderRow: II => (0, lI.jsxs)("tr", {
              onClick: LI => {
                null === LI.target.closest(`[${BI.e}]`) && XI(II.url)
              },
              children: [(0, lI.jsx)(jI, {
                position: II.position
              }), (0, lI.jsx)("td", {
                children: (0, lI.jsx)(sI.g, {
                  thumbnail: II.thumbnail,
                  name: II.name,
                  ccu: IL ? null : II.ccu
                })
              }), (0, lI.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === II.owner && "-", null !== II.owner && (0, lI.jsx)(JI.h, {
                  playerSocialPreview: II.owner,
                  showLocation: !1
                })]
              }), null === rI && (0, lI.jsx)("td", {
                children: (0, KI.yb)(II.category)
              }), kI && (0, lI.jsx)(iI, {
                discoverability: II.discoverability
              }), (0, lI.jsx)(QI, {
                discoverability: II.discoverability
              }), (0, lI.jsx)(UI.c, {
                earnings: II.earnings
              }), (0, lI.jsx)("td", {
                children: null !== II.favourites ? (0, GI.D)(II.favourites) : "-"
              })]
            })
          })
        }), !gI && (0, lI.jsx)(pI.b, {
          className: "AnimFadeIn",
          page: RI,
          totalPages: KL,
          onSetPage: II => {
            bI({
              scope: xI,
              category: rI,
              page: II
            })
          }
        })]
      })
    }
  },
  7799: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      g: () => GI
    });
    var AI = eI(424),
      XI = eI(1438),
      aI = eI(1745),
      KI = eI(1950),
      SI = eI(1336);

    function fI(II) {
      let {
        ccu: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)(), KI = eI("studio:liveCcu", {
        players: (0, AI.D)(LI)
      });
      return (0, SI.jsx)(aI.c, {
        tooltipInner: KI,
        hoverOnly: !0,
        children: (0, SI.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": KI,
          children: (0, AI.D)(LI)
        })
      })
    }

    function GI(II) {
      let {
        thumbnail: LI,
        name: eI,
        ccu: AI = null
      } = II;
      return (0, SI.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, SI.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [LI, null !== AI && (0, SI.jsx)(fI, {
            ccu: AI
          })]
        }), (0, SI.jsx)("span", {
          className: "StudioTableGameName",
          children: eI
        })]
      })
    }

    function uI(II) {
      let {
        game: LI
      } = II;
      return (0, SI.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, KI.n)(LI),
        alt: ""
      })
    }
  },
  9464: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI,
      f: () => uI,
      i: () => GI
    });
    var AI = eI(9451),
      XI = eI(424),
      aI = eI(1438),
      KI = eI(4089),
      SI = eI(1745),
      fI = eI(1336);

    function GI(II) {
      const LI = (0, AI.c)(II);
      return 0 === LI ? (0, XI.D)(Math.round(II)) : II.toLocaleString(void 0, {
        minimumFractionDigits: LI,
        maximumFractionDigits: LI
      })
    }
    const uI = [{
      id: "superGems",
      icon: (0, fI.jsx)(KI.l, {})
    }, {
      id: "memberCores",
      icon: (0, fI.jsx)(KI.g, {})
    }];

    function yI(II) {
      let {
        earnings: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)();
      return null === LI ? (0, fI.jsx)("td", {
        children: "-"
      }) : (0, fI.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, fI.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: GI(LI.total)
        }), (0, fI.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: uI.map((II => {
            let {
              id: AI,
              icon: XI
            } = II;
            const aI = eI(`creatorMonetise:earningsPerPlayer_${AI}`),
              KI = GI(LI[AI]);
            return (0, fI.jsx)(SI.c, {
              tooltipInner: aI,
              hoverOnly: !0,
              children: (0, fI.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${aI}: ${KI}`,
                children: [XI, KI]
              })
            }, AI)
          }))
        })]
      })
    }
  },
  9282: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = {
      1: eI(9289),
      2: eI(9293),
      3: eI(9298)
    }
  },
  7793: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1336);

    function SI(II) {
      let {
        columns: LI,
        rows: eI,
        getRowKey: XI,
        renderRow: SI,
        className: fI,
        style: GI
      } = II;
      return (0, KI.jsxs)("table", {
        className: aI()("Table", fI),
        style: GI,
        children: [(0, KI.jsx)("thead", {
          children: (0, KI.jsx)("tr", {
            children: LI.map((II => (0, KI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, KI.jsx)("tbody", {
          children: eI.map(((II, LI) => (0, KI.jsx)(AI.Fragment, {
            children: SI(II, LI)
          }, XI(II))))
        })]
      })
    }
  },
  9451: (II, LI, eI) => {
    function AI(II) {
      return Math.round(10 * II) >= 1e3 ? 0 : Math.round(100 * II) < 100 ? 2 : 1
    }

    function XI(II) {
      const {
        earningsPerPlayer_total: LI,
        earningsPerPlayer_superGems: eI,
        earningsPerPlayer_memberCores: AI
      } = II;
      return void 0 === LI || void 0 === eI || void 0 === AI ? null : {
        total: LI,
        superGems: eI,
        memberCores: AI
      }
    }
    eI.d(LI, {
      c: () => AI,
      d: () => XI
    })
  },
  7778: () => {},
  9289: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9293: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9298: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);