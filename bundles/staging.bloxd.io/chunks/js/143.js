export const id = 143;
export const ids = [143];
export const modules = {
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8752: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => FU
    });
    aU(8759);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(467),
      HU = aU(1398),
      sU = aU(768),
      hU = aU(1609),
      DU = aU(1482),
      vU = aU(2056),
      AU = aU(8768),
      nU = aU(2018),
      MU = aU(8772),
      KU = aU(2027),
      VU = aU(2071),
      bU = aU(3299),
      CU = aU(1932),
      rU = aU(1395),
      TU = aU(5347),
      fU = aU(8774),
      WU = aU(2097),
      qU = aU(1455);

    function lU() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, VU.useNavigatePreserveSearch)(), aU = (0, TU.k)(), cU = (0, EU.useMemo)((() => [...rU.e].sort(((pU, EU) => {
        var cU, XU;
        const dU = (null !== (cU = (0, TU.e)(EU, aU)) && void 0 !== cU ? cU : 0) - (null !== (XU = (0, TU.e)(pU, aU)) && void 0 !== XU ? XU : 0);
        return 0 !== dU ? dU : (0, WU.q)(pU, UU).localeCompare((0, WU.q)(EU, UU))
      }))), [aU, UU]);
      return (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:firstPartyGames")
          })
        }), (0, qU.jsx)(MU.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }],
          rows: cU,
          getRowKey: UU => UU,
          renderRow: EU => {
            var cU;
            return (0, qU.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                pU((0, WU.t)((0, HU.f)(EU, !0)))
              },
              children: [(0, qU.jsx)("td", {
                children: (0, qU.jsx)(fU.d, {
                  thumbnail: (0, qU.jsx)(fU.b, {
                    game: EU
                  }),
                  name: (0, WU.q)(EU, UU)
                })
              }), (0, qU.jsx)("td", {
                children: (0, sU.H)(null !== (cU = (0, TU.e)(EU, aU)) && void 0 !== cU ? cU : 0)
              })]
            })
          }
        })]
      })
    }

    function RU(UU) {
      return (0, WU.f)(UU.gamePublished, "takenDown" in UU && UU.takenDown)
    }

    function FU() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, VU.useNavigatePreserveSearch)(), {
        userContext: aU,
        isUserContextUpdating: cU
      } = (0, DU.d)(), {
        isCreating: rU,
        create: TU
      } = (0, bU.h)(), [FU, PU] = (0, EU.useState)(null), [IU, ZU] = (0, EU.useState)(null), [xU, zU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        cU || (zU(!1), vU.e.getPublishedGamePreviews(aU, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((UU => {
          PU({
            ...UU,
            results: (0, dU.xb)(UU.results)
          })
        })).catch((UU => {
          console.error("Failed to get owned published games", UU), zU(!0)
        })), vU.e.getOwnedUnpublishedGames(aU).then((UU => {
          ZU(UU)
        })).catch((UU => {
          console.error("Failed to get owned unpublished games", UU), zU(!0)
        })))
      }), [cU, aU]);
      const BU = null !== FU && null !== IU ? [...FU.results, ...IU] : [],
        uU = !xU && (null === FU || null === IU),
        YU = !uU && !xU && 0 === BU.length,
        NU = !cU && aU.playerHasRank("developer");
      return (0, qU.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, qU.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qU.jsx)("h1", {
            className: "StudioPageTitle",
            children: UU("studio:myGames")
          }), (0, qU.jsxs)(nU.j, {
            onClick: TU,
            loading: rU,
            children: [(0, qU.jsx)(CU.d, {
              name: "plus"
            }), " ", UU("homePage:createCustomGame")]
          })]
        }), uU && (0, qU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qU.jsx)(KU.c, {})
        }), xU && (0, qU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:failedToLoadGames")
        }), YU && (0, qU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("studio:noGamesYet")
        }), !uU && !xU && !YU && (0, qU.jsx)(MU.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: UU("general:game")
          }, {
            key: "status",
            header: UU("general:status")
          }, {
            key: "ccu",
            header: UU("studio:metricCcu")
          }, {
            key: "favourites",
            header: UU("general:favourites")
          }],
          rows: BU,
          getRowKey: UU => UU.schematicId,
          renderRow: aU => {
            const EU = RU(aU);
            return (0, qU.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var UU;
                UU = aU.schematicId, pU((0, WU.t)((0, HU.d)(UU)))
              },
              children: [(0, qU.jsx)("td", {
                children: (0, qU.jsx)(fU.d, {
                  thumbnail: (0, qU.jsx)(AU.c, {
                    game: aU
                  }),
                  name: aU.name
                })
              }), (0, qU.jsx)("td", {
                children: (0, qU.jsx)("span", {
                  className: XU()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === EU,
                    StudioGameListStatusChipTakenDown: "takenDown" === EU
                  }),
                  children: (0, WU.c)(UU, EU)
                })
              }), (0, qU.jsx)("td", {
                children: (0, sU.H)(aU.ccu)
              }), (0, qU.jsx)("td", {
                children: (0, sU.H)(aU.favourites)
              })]
            })
          }
        }), NU && (0, qU.jsx)(lU, {})]
      })
    }
  },
  8774: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      d: () => hU
    });
    var EU = aU(768),
      cU = aU(1609),
      XU = aU(1906),
      dU = aU(2097),
      HU = aU(1455);

    function sU(UU) {
      let {
        ccu: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), dU = aU("studio:liveCcu", {
        players: (0, EU.H)(pU)
      });
      return (0, HU.jsx)(XU.g, {
        tooltipInner: dU,
        hoverOnly: !0,
        children: (0, HU.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": dU,
          children: (0, EU.H)(pU)
        })
      })
    }

    function hU(UU) {
      let {
        thumbnail: pU,
        name: aU,
        ccu: EU = null
      } = UU;
      return (0, HU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, HU.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [pU, null !== EU && (0, HU.jsx)(sU, {
            ccu: EU
          })]
        }), (0, HU.jsx)("span", {
          className: "StudioTableGameName",
          children: aU
        })]
      })
    }

    function DU(UU) {
      let {
        game: pU
      } = UU;
      return (0, HU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dU.p)(pU),
        alt: ""
      })
    }
  },
  8772: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1455);

    function HU(UU) {
      let {
        columns: pU,
        rows: aU,
        getRowKey: cU,
        renderRow: HU,
        className: sU,
        style: hU
      } = UU;
      return (0, dU.jsxs)("table", {
        className: XU()("Table", sU),
        style: hU,
        children: [(0, dU.jsx)("thead", {
          children: (0, dU.jsx)("tr", {
            children: pU.map((UU => (0, dU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, dU.jsx)("tbody", {
          children: aU.map(((UU, pU) => (0, dU.jsx)(EU.Fragment, {
            children: HU(UU, pU)
          }, cU(UU))))
        })]
      })
    }
  },
  8759: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);