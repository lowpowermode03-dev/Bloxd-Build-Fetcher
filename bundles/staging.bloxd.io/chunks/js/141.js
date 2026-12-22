export const id = 141;
export const ids = [141];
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
  7773: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => UI
    });
    eI(7778);
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(435),
      SI = eI(1285),
      fI = eI(424),
      GI = eI(1438),
      uI = eI(1367),
      yI = eI(1905),
      TI = eI(7784),
      HI = eI(1853),
      vI = eI(7793),
      cI = eI(1864),
      JI = eI(1921),
      BI = eI(3012),
      hI = eI(1771),
      pI = eI(1276),
      zI = eI(4348),
      dI = eI(7799),
      CI = eI(1950),
      wI = eI(1336);

    function mI() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, JI.useNavigatePreserveSearch)(), eI = (0, zI.p)(), XI = (0, AI.useMemo)((() => [...pI.e].sort(((LI, AI) => {
        var XI, aI;
        const KI = (null !== (XI = (0, zI.b)(AI, eI)) && void 0 !== XI ? XI : 0) - (null !== (aI = (0, zI.b)(LI, eI)) && void 0 !== aI ? aI : 0);
        return 0 !== KI ? KI : (0, CI.q)(LI, II).localeCompare((0, CI.q)(AI, II))
      }))), [eI, II]);
      return (0, wI.jsxs)(wI.Fragment, {
        children: [(0, wI.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, wI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:firstPartyGames")
          })
        }), (0, wI.jsx)(vI.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: II("general:game")
          }, {
            key: "ccu",
            header: II("studio:metricCcu")
          }],
          rows: XI,
          getRowKey: II => II,
          renderRow: AI => {
            var XI;
            return (0, wI.jsxs)("tr", {
              onClick: () => {
                LI((0, CI.u)((0, SI.f)(AI, !0)))
              },
              children: [(0, wI.jsx)("td", {
                children: (0, wI.jsx)(dI.g, {
                  thumbnail: (0, wI.jsx)(dI.d, {
                    game: AI
                  }),
                  name: (0, CI.q)(AI, II)
                })
              }), (0, wI.jsx)("td", {
                children: (0, fI.D)(null !== (XI = (0, zI.b)(AI, eI)) && void 0 !== XI ? XI : 0)
              })]
            })
          }
        })]
      })
    }

    function UI() {
      const {
        t: II
      } = (0, GI.C)(), LI = (0, JI.useNavigatePreserveSearch)(), {
        userContext: eI,
        isUserContextUpdating: XI
      } = (0, uI.d)(), {
        isCreating: pI,
        create: zI
      } = (0, BI.i)(), [UI, sI] = (0, AI.useState)(null), [WI, FI] = (0, AI.useState)(null), [lI, nI] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        XI || (nI(!1), yI.b.getPublishedGamePreviews(eI, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((II => {
          sI({
            ...II,
            results: (0, KI.ub)(II.results)
          })
        })).catch((II => {
          console.error("Failed to get owned published games", II), nI(!0)
        })), yI.b.getOwnedUnpublishedGames(eI).then((II => {
          FI(II)
        })).catch((II => {
          console.error("Failed to get owned unpublished games", II), nI(!0)
        })))
      }), [XI, eI]);
      const DI = null !== UI && null !== WI ? [...UI.results, ...WI] : [],
        OI = !lI && (null === UI || null === WI),
        MI = !OI && !lI && 0 === DI.length,
        NI = !XI && eI.playerHasRank("developer");
      return (0, wI.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, wI.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, wI.jsx)("h1", {
            className: "StudioPageTitle",
            children: II("studio:myGames")
          }), (0, wI.jsxs)(HI.k, {
            onClick: zI,
            loading: pI,
            children: [(0, wI.jsx)(hI.d, {
              name: "plus"
            }), " ", II("homePage:createCustomGame")]
          })]
        }), OI && (0, wI.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, wI.jsx)(cI.e, {})
        }), lI && (0, wI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:failedToLoadGames")
        }), MI && (0, wI.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: II("studio:noGamesYet")
        }), !OI && !lI && !MI && (0, wI.jsx)(vI.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: II("general:game")
          }, {
            key: "status",
            header: II("general:status")
          }, {
            key: "ccu",
            header: II("studio:metricCcu")
          }, {
            key: "favourites",
            header: II("general:favourites")
          }],
          rows: DI,
          getRowKey: II => II.schematicId,
          renderRow: eI => {
            const AI = function(II) {
              return (0, CI.g)(II.gamePublished, "takenDown" in II && II.takenDown)
            }(eI);
            return (0, wI.jsxs)("tr", {
              onClick: () => {
                var II;
                II = eI.schematicId, LI((0, CI.u)((0, SI.e)(II)))
              },
              children: [(0, wI.jsx)("td", {
                children: (0, wI.jsx)(dI.g, {
                  thumbnail: (0, wI.jsx)(TI.d, {
                    game: eI
                  }),
                  name: eI.name
                })
              }), (0, wI.jsx)("td", {
                children: (0, wI.jsx)("span", {
                  className: aI()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === AI,
                    StudioGameListStatusChipTakenDown: "takenDown" === AI
                  }),
                  children: (0, CI.c)(II, AI)
                })
              }), (0, wI.jsx)("td", {
                children: (0, fI.D)(eI.ccu)
              }), (0, wI.jsx)("td", {
                children: (0, fI.D)(eI.favourites)
              })]
            })
          }
        }), NI && (0, wI.jsx)(mI, {})]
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
  7778: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);