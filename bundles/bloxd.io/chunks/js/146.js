export const id = 146;
export const ids = [146];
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
  8233: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => gi
    });
    Ui(8242);
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(476),
      li = Ui(1294),
      Gi = Ui(764),
      Ii = Ui(1470),
      vi = Ui(1397),
      Si = Ui(1996),
      Pi = Ui(8251),
      Di = Ui(1939),
      Zi = Ui(8257),
      Xi = Ui(1956),
      Qi = Ui(2013),
      zi = Ui(3092),
      Yi = Ui(1845),
      di = Ui(1292),
      si = Ui(4753),
      Oi = Ui(8259),
      ti = Ui(2038),
      Ti = Ui(1366);

    function qi() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, Qi.useNavigatePreserveSearch)(), Ui = (0, si.j)(), Ri = (0, ei.useMemo)((() => [...di.e].sort(((ui, ei) => {
        var Ri, Wi;
        const mi = (null !== (Ri = (0, si.c)(ei, Ui)) && void 0 !== Ri ? Ri : 0) - (null !== (Wi = (0, si.c)(ui, Ui)) && void 0 !== Wi ? Wi : 0);
        return 0 !== mi ? mi : (0, ti.s)(ui, ii).localeCompare((0, ti.s)(ei, ii))
      }))), [Ui, ii]);
      return (0, Ti.jsxs)(Ti.Fragment, {
        children: [(0, Ti.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ti.jsx)("h1", {
            className: "StudioPageTitle",
            children: ii("studio:firstPartyGames")
          })
        }), (0, Ti.jsx)(Zi.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ii("general:game")
          }, {
            key: "ccu",
            header: ii("studio:metricCcu")
          }],
          rows: Ri,
          getRowKey: ii => ii,
          renderRow: ei => {
            var Ri;
            return (0, Ti.jsxs)("tr", {
              onClick: () => {
                ui((0, ti.w)((0, li.e)(ei, !0)))
              },
              children: [(0, Ti.jsx)("td", {
                children: (0, Ti.jsx)(Oi.f, {
                  thumbnail: (0, Ti.jsx)(Oi.d, {
                    game: ei
                  }),
                  name: (0, ti.s)(ei, ii)
                })
              }), (0, Ti.jsx)("td", {
                children: (0, Gi.Q)(null !== (Ri = (0, si.c)(ei, Ui)) && void 0 !== Ri ? Ri : 0)
              })]
            })
          }
        })]
      })
    }

    function gi() {
      const {
        t: ii
      } = (0, Ii.H)(), ui = (0, Qi.useNavigatePreserveSearch)(), {
        userContext: Ui,
        isUserContextUpdating: Ri
      } = (0, vi.d)(), {
        isCreating: di,
        create: si
      } = (0, zi.j)(), [gi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), [ni, Vi] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        Ri || (Vi(!1), Si.d.getPublishedGamePreviews(Ui, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ii => {
          ri({
            ...ii,
            results: (0, mi.zb)(ii.results)
          })
        })).catch((ii => {
          console.error("Failed to get owned published games", ii), Vi(!0)
        })), Si.d.getOwnedUnpublishedGames(Ui).then((ii => {
          ji(ii)
        })).catch((ii => {
          console.error("Failed to get owned unpublished games", ii), Vi(!0)
        })))
      }), [Ri, Ui]);
      const Hi = null !== gi && null !== ki ? [...gi.results, ...ki] : [],
        Ei = !ni && (null === gi || null === ki),
        fi = !Ei && !ni && 0 === Hi.length,
        Ni = !Ri && Ui.playerHasRank("developer");
      return (0, Ti.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Ti.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ti.jsx)("h1", {
            className: "StudioPageTitle",
            children: ii("studio:myGames")
          }), (0, Ti.jsxs)(Di.j, {
            onClick: si,
            loading: di,
            children: [(0, Ti.jsx)(Yi.e, {
              name: "plus"
            }), " ", ii("homePage:createCustomGame")]
          })]
        }), Ei && (0, Ti.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ti.jsx)(Xi.e, {})
        }), ni && (0, Ti.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ii("studio:failedToLoadGames")
        }), fi && (0, Ti.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ii("studio:noGamesYet")
        }), !Ei && !ni && !fi && (0, Ti.jsx)(Zi.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ii("general:game")
          }, {
            key: "status",
            header: ii("general:status")
          }, {
            key: "ccu",
            header: ii("studio:metricCcu")
          }, {
            key: "favourites",
            header: ii("general:favourites")
          }],
          rows: Hi,
          getRowKey: ii => ii.schematicId,
          renderRow: Ui => {
            const ei = function(ii) {
              return (0, ti.i)(ii.gamePublished, "takenDown" in ii && ii.takenDown)
            }(Ui);
            return (0, Ti.jsxs)("tr", {
              onClick: () => {
                var ii;
                ii = Ui.schematicId, ui((0, ti.w)((0, li.b)(ii)))
              },
              children: [(0, Ti.jsx)("td", {
                children: (0, Ti.jsx)(Oi.f, {
                  thumbnail: (0, Ti.jsx)(Pi.b, {
                    game: Ui
                  }),
                  name: Ui.name
                })
              }), (0, Ti.jsx)("td", {
                children: (0, Ti.jsx)("span", {
                  className: Wi()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === ei,
                    StudioGameListStatusChipTakenDown: "takenDown" === ei
                  }),
                  children: (0, ti.e)(ii, ei)
                })
              }), (0, Ti.jsx)("td", {
                children: (0, Gi.Q)(Ui.ccu)
              }), (0, Ti.jsx)("td", {
                children: (0, Gi.Q)(Ui.favourites)
              })]
            })
          }
        }), Ni && (0, Ti.jsx)(qi, {})]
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
  8242: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);