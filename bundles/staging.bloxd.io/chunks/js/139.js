export const id = 139;
export const ids = [139];
export const modules = {
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7948: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => jE
    });
    XE(7955);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(452),
      UE = XE(1362),
      DE = XE(441),
      qE = XE(1530),
      CE = XE(1441),
      IE = XE(2032),
      cE = XE(7961),
      LE = XE(1991),
      ME = XE(7970),
      eE = XE(2001),
      AE = XE(2050),
      PE = XE(3063),
      oE = XE(1897),
      JE = XE(1353),
      TE = XE(4456),
      yE = XE(7977),
      bE = XE(2071),
      HE = XE(1412);

    function hE() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), XE = (0, TE.r)(), OE = (0, uE.useMemo)((() => [...JE.c].sort(((mE, uE) => {
        var OE, pE;
        const lE = (null !== (OE = (0, TE.c)(uE, XE)) && void 0 !== OE ? OE : 0) - (null !== (pE = (0, TE.c)(mE, XE)) && void 0 !== pE ? pE : 0);
        return 0 !== lE ? lE : (0, bE.p)(mE, EE).localeCompare((0, bE.p)(uE, EE))
      }))), [XE, EE]);
      return (0, HE.jsxs)(HE.Fragment, {
        children: [(0, HE.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, HE.jsx)("h1", {
            className: "StudioPageTitle",
            children: EE("studio:firstPartyGames")
          })
        }), (0, HE.jsx)(ME.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: EE("general:game")
          }, {
            key: "ccu",
            header: EE("studio:metricCcu")
          }],
          rows: OE,
          getRowKey: EE => EE,
          renderRow: uE => {
            var OE;
            return (0, HE.jsxs)("tr", {
              onClick: () => {
                mE((0, bE.r)((0, UE.g)(uE, !0)))
              },
              children: [(0, HE.jsx)("td", {
                children: (0, HE.jsx)(yE.e, {
                  thumbnail: (0, HE.jsx)(yE.b, {
                    game: uE
                  }),
                  name: (0, bE.p)(uE, EE)
                })
              }), (0, HE.jsx)("td", {
                children: (0, DE.F)(null !== (OE = (0, TE.c)(uE, XE)) && void 0 !== OE ? OE : 0)
              })]
            })
          }
        })]
      })
    }

    function jE() {
      const {
        t: EE
      } = (0, qE.F)(), mE = (0, AE.useNavigatePreserveSearch)(), {
        userContext: XE,
        isUserContextUpdating: OE
      } = (0, CE.d)(), {
        isCreating: JE,
        create: TE
      } = (0, PE.i)(), [jE, zE] = (0, uE.useState)(null), [QE, SE] = (0, uE.useState)(null), [iE, sE] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        OE || (sE(!1), IE.b.getPublishedGamePreviews(XE, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((EE => {
          zE({
            ...EE,
            results: (0, lE.wb)(EE.results)
          })
        })).catch((EE => {
          console.error("Failed to get owned published games", EE), sE(!0)
        })), IE.b.getOwnedUnpublishedGames(XE).then((EE => {
          SE(EE)
        })).catch((EE => {
          console.error("Failed to get owned unpublished games", EE), sE(!0)
        })))
      }), [OE, XE]);
      const RE = null !== jE && null !== QE ? [...jE.results, ...QE] : [],
        BE = !iE && (null === jE || null === QE),
        fE = !BE && !iE && 0 === RE.length,
        KE = !OE && XE.playerHasRank("developer");
      return (0, HE.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, HE.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, HE.jsx)("h1", {
            className: "StudioPageTitle",
            children: EE("studio:myGames")
          }), (0, HE.jsxs)(LE.o, {
            onClick: TE,
            loading: JE,
            children: [(0, HE.jsx)(oE.d, {
              name: "plus"
            }), " ", EE("homePage:createCustomGame")]
          })]
        }), BE && (0, HE.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, HE.jsx)(eE.b, {})
        }), iE && (0, HE.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: EE("studio:failedToLoadGames")
        }), fE && (0, HE.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: EE("studio:noGamesYet")
        }), !BE && !iE && !fE && (0, HE.jsx)(ME.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: EE("general:game")
          }, {
            key: "status",
            header: EE("general:status")
          }, {
            key: "ccu",
            header: EE("studio:metricCcu")
          }, {
            key: "favourites",
            header: EE("general:favourites")
          }],
          rows: RE,
          getRowKey: EE => EE.schematicId,
          renderRow: XE => {
            const uE = function(EE) {
              return (0, bE.d)(EE.gamePublished, "takenDown" in EE && EE.takenDown)
            }(XE);
            return (0, HE.jsxs)("tr", {
              onClick: () => {
                var EE;
                EE = XE.schematicId, mE((0, bE.r)((0, UE.d)(EE)))
              },
              children: [(0, HE.jsx)("td", {
                children: (0, HE.jsx)(yE.e, {
                  thumbnail: (0, HE.jsx)(cE.c, {
                    game: XE
                  }),
                  name: XE.name
                })
              }), (0, HE.jsx)("td", {
                children: (0, HE.jsx)("span", {
                  className: pE()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === uE,
                    StudioGameListStatusChipTakenDown: "takenDown" === uE
                  }),
                  children: (0, bE.c)(EE, uE)
                })
              }), (0, HE.jsx)("td", {
                children: (0, DE.F)(XE.ccu)
              }), (0, HE.jsx)("td", {
                children: (0, DE.F)(XE.favourites)
              })]
            })
          }
        }), KE && (0, HE.jsx)(hE, {})]
      })
    }
  },
  7977: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      e: () => pE
    });
    var uE = XE(2071),
      OE = XE(1412);

    function pE(EE) {
      let {
        thumbnail: mE,
        name: XE
      } = EE;
      return (0, OE.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, OE.jsx)("div", {
          className: "StudioTableThumbnail",
          children: mE
        }), (0, OE.jsx)("span", {
          className: "StudioTableGameName",
          children: XE
        })]
      })
    }

    function lE(EE) {
      let {
        game: mE
      } = EE;
      return (0, OE.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, uE.o)(mE),
        alt: ""
      })
    }
  },
  7970: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1412);

    function UE(EE) {
      let {
        columns: mE,
        rows: XE,
        getRowKey: OE,
        renderRow: UE,
        className: DE
      } = EE;
      return (0, lE.jsxs)("table", {
        className: pE()("Table", DE),
        children: [(0, lE.jsx)("thead", {
          children: (0, lE.jsx)("tr", {
            children: mE.map((EE => (0, lE.jsx)("th", {
              children: EE.header
            }, EE.key)))
          })
        }), (0, lE.jsx)("tbody", {
          children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
            children: UE(EE, mE)
          }, OE(EE))))
        })]
      })
    }
  },
  7955: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);