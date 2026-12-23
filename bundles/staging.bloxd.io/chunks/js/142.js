export const id = 142;
export const ids = [142];
export const modules = {
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7979: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => TV
    });
    FV(7981);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(481),
      KV = FV(1387),
      yV = FV(786),
      IV = FV(1565),
      dV = FV(1472),
      XV = FV(2019),
      MV = FV(7988),
      LV = FV(1979),
      jV = FV(7990),
      RV = FV(1988),
      eV = FV(2043),
      gV = FV(3101),
      YV = FV(1897),
      wV = FV(1378),
      oV = FV(4512),
      OV = FV(7996),
      tV = FV(2069),
      qV = FV(1444);

    function AV() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), FV = (0, oV.i)(), iV = (0, kV.useMemo)((() => [...wV.c].sort(((GV, kV) => {
        var iV, lV;
        const fV = (null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0) - (null !== (lV = (0, oV.d)(GV, FV)) && void 0 !== lV ? lV : 0);
        return 0 !== fV ? fV : (0, tV.n)(GV, VV).localeCompare((0, tV.n)(kV, VV))
      }))), [FV, VV]);
      return (0, qV.jsxs)(qV.Fragment, {
        children: [(0, qV.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, qV.jsx)("h1", {
            className: "StudioPageTitle",
            children: VV("studio:firstPartyGames")
          })
        }), (0, qV.jsx)(jV.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: VV("general:game")
          }, {
            key: "ccu",
            header: VV("studio:metricCcu")
          }],
          rows: iV,
          getRowKey: VV => VV,
          renderRow: kV => {
            var iV;
            return (0, qV.jsxs)("tr", {
              onClick: () => {
                GV((0, tV.q)((0, KV.f)(kV, !0)))
              },
              children: [(0, qV.jsx)("td", {
                children: (0, qV.jsx)(OV.c, {
                  thumbnail: (0, qV.jsx)(OV.b, {
                    game: kV
                  }),
                  name: (0, tV.n)(kV, VV)
                })
              }), (0, qV.jsx)("td", {
                children: (0, yV.I)(null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0)
              })]
            })
          }
        })]
      })
    }

    function TV() {
      const {
        t: VV
      } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), {
        userContext: FV,
        isUserContextUpdating: iV
      } = (0, dV.e)(), {
        isCreating: wV,
        create: oV
      } = (0, gV.j)(), [TV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), [BV, mV] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        iV || (mV(!1), XV.e.getPublishedGamePreviews(FV, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((VV => {
          cV({
            ...VV,
            results: (0, fV.ub)(VV.results)
          })
        })).catch((VV => {
          console.error("Failed to get owned published games", VV), mV(!0)
        })), XV.e.getOwnedUnpublishedGames(FV).then((VV => {
          aV(VV)
        })).catch((VV => {
          console.error("Failed to get owned unpublished games", VV), mV(!0)
        })))
      }), [iV, FV]);
      const DV = null !== TV && null !== pV ? [...TV.results, ...pV] : [],
        CV = !BV && (null === TV || null === pV),
        UV = !CV && !BV && 0 === DV.length,
        JV = !iV && FV.playerHasRank("developer");
      return (0, qV.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, qV.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, qV.jsx)("h1", {
            className: "StudioPageTitle",
            children: VV("studio:myGames")
          }), (0, qV.jsxs)(LV.h, {
            onClick: oV,
            loading: wV,
            children: [(0, qV.jsx)(YV.e, {
              name: "plus"
            }), " ", VV("homePage:createCustomGame")]
          })]
        }), CV && (0, qV.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, qV.jsx)(RV.c, {})
        }), BV && (0, qV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: VV("studio:failedToLoadGames")
        }), UV && (0, qV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: VV("studio:noGamesYet")
        }), !CV && !BV && !UV && (0, qV.jsx)(jV.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: VV("general:game")
          }, {
            key: "status",
            header: VV("general:status")
          }, {
            key: "ccu",
            header: VV("studio:metricCcu")
          }, {
            key: "favourites",
            header: VV("general:favourites")
          }],
          rows: DV,
          getRowKey: VV => VV.schematicId,
          renderRow: FV => {
            const kV = function(VV) {
              return (0, tV.d)(VV.gamePublished, "takenDown" in VV && VV.takenDown)
            }(FV);
            return (0, qV.jsxs)("tr", {
              onClick: () => {
                var VV;
                VV = FV.schematicId, GV((0, tV.q)((0, KV.c)(VV)))
              },
              children: [(0, qV.jsx)("td", {
                children: (0, qV.jsx)(OV.c, {
                  thumbnail: (0, qV.jsx)(MV.d, {
                    game: FV
                  }),
                  name: FV.name
                })
              }), (0, qV.jsx)("td", {
                children: (0, qV.jsx)("span", {
                  className: lV()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === kV,
                    StudioGameListStatusChipTakenDown: "takenDown" === kV
                  }),
                  children: (0, tV.b)(VV, kV)
                })
              }), (0, qV.jsx)("td", {
                children: (0, yV.I)(FV.ccu)
              }), (0, qV.jsx)("td", {
                children: (0, yV.I)(FV.favourites)
              })]
            })
          }
        }), JV && (0, qV.jsx)(AV, {})]
      })
    }
  },
  7996: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => IV
    });
    var kV = FV(786),
      iV = FV(1565),
      lV = FV(1878),
      fV = FV(2069),
      KV = FV(1444);

    function yV(VV) {
      let {
        ccu: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)(), fV = FV("studio:liveCcu", {
        players: (0, kV.I)(GV)
      });
      return (0, KV.jsx)(lV.i, {
        tooltipInner: fV,
        hoverOnly: !0,
        children: (0, KV.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": fV,
          children: (0, kV.I)(GV)
        })
      })
    }

    function IV(VV) {
      let {
        thumbnail: GV,
        name: FV,
        ccu: kV = null
      } = VV;
      return (0, KV.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, KV.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [GV, null !== kV && (0, KV.jsx)(yV, {
            ccu: kV
          })]
        }), (0, KV.jsx)("span", {
          className: "StudioTableGameName",
          children: FV
        })]
      })
    }

    function dV(VV) {
      let {
        game: GV
      } = VV;
      return (0, KV.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fV.j)(GV),
        alt: ""
      })
    }
  },
  7990: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1444);

    function KV(VV) {
      let {
        columns: GV,
        rows: FV,
        getRowKey: iV,
        renderRow: KV,
        className: yV,
        style: IV
      } = VV;
      return (0, fV.jsxs)("table", {
        className: lV()("Table", yV),
        style: IV,
        children: [(0, fV.jsx)("thead", {
          children: (0, fV.jsx)("tr", {
            children: GV.map((VV => (0, fV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, fV.jsx)("tbody", {
          children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
            children: KV(VV, GV)
          }, iV(VV))))
        })]
      })
    }
  },
  7981: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);