export const id = 142;
export const ids = [142];
export const modules = {
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8666: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => cm
    });
    Um(8670);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(483),
      Bm = Um(1299),
      Pm = Um(780),
      Lm = Um(1471),
      Fm = Um(1376),
      hm = Um(1988),
      bm = Um(8672),
      am = Um(1946),
      km = Um(8679),
      Rm = Um(1957),
      lm = Um(1997),
      Im = Um(3238),
      Nm = Um(1844),
      sm = Um(1291),
      pm = Um(5161),
      Mm = Um(8688),
      Km = Um(2028),
      Qm = Um(1361);

    function qm() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), Um = (0, pm.j)(), xm = (0, dm.useMemo)((() => [...sm.b].sort(((Hm, dm) => {
        var xm, Am;
        const Dm = (null !== (xm = (0, pm.b)(dm, Um)) && void 0 !== xm ? xm : 0) - (null !== (Am = (0, pm.b)(Hm, Um)) && void 0 !== Am ? Am : 0);
        return 0 !== Dm ? Dm : (0, Km.v)(Hm, mm).localeCompare((0, Km.v)(dm, mm))
      }))), [Um, mm]);
      return (0, Qm.jsxs)(Qm.Fragment, {
        children: [(0, Qm.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Qm.jsx)("h1", {
            className: "StudioPageTitle",
            children: mm("studio:firstPartyGames")
          })
        }), (0, Qm.jsx)(km.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: mm("general:game")
          }, {
            key: "ccu",
            header: mm("studio:metricCcu")
          }],
          rows: xm,
          getRowKey: mm => mm,
          renderRow: dm => {
            var xm;
            return (0, Qm.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                Hm((0, Km.x)((0, Bm.i)(dm, !0)))
              },
              children: [(0, Qm.jsx)("td", {
                children: (0, Qm.jsx)(Mm.i, {
                  thumbnail: (0, Qm.jsx)(Mm.e, {
                    game: dm
                  }),
                  name: (0, Km.v)(dm, mm)
                })
              }), (0, Qm.jsx)("td", {
                children: (0, Pm.K)(null !== (xm = (0, pm.b)(dm, Um)) && void 0 !== xm ? xm : 0)
              })]
            })
          }
        })]
      })
    }

    function cm() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), {
        userContext: Um,
        isUserContextUpdating: xm
      } = (0, Fm.e)(), {
        isCreating: sm,
        create: pm
      } = (0, Im.g)(), [cm, Xm] = (0, dm.useState)(null), [tm, jm] = (0, dm.useState)(null), [Zm, Cm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        xm || (Cm(!1), hm.d.getPublishedGamePreviews(Um, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((mm => {
          Xm({
            ...mm,
            results: (0, Dm.tb)(mm.results)
          })
        })).catch((mm => {
          console.error("Failed to get owned published games", mm), Cm(!0)
        })), hm.d.getOwnedUnpublishedGames(Um).then((mm => {
          jm(mm)
        })).catch((mm => {
          console.error("Failed to get owned unpublished games", mm), Cm(!0)
        })))
      }), [xm, Um]);
      const nm = null !== cm && null !== tm ? [...cm.results, ...tm] : [],
        om = !Zm && (null === cm || null === tm),
        zm = !om && !Zm && 0 === nm.length,
        Jm = !xm && Um.playerHasRank("developer");
      return (0, Qm.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Qm.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Qm.jsx)("h1", {
            className: "StudioPageTitle",
            children: mm("studio:myGames")
          }), (0, Qm.jsxs)(am.h, {
            onClick: pm,
            loading: sm,
            children: [(0, Qm.jsx)(Nm.d, {
              name: "plus"
            }), " ", mm("homePage:createCustomGame")]
          })]
        }), om && (0, Qm.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Qm.jsx)(Rm.e, {})
        }), Zm && (0, Qm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: mm("studio:failedToLoadGames")
        }), zm && (0, Qm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: mm("studio:noGamesYet")
        }), !om && !Zm && !zm && (0, Qm.jsx)(km.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: mm("general:game")
          }, {
            key: "status",
            header: mm("general:status")
          }, {
            key: "ccu",
            header: mm("studio:metricCcu")
          }, {
            key: "favourites",
            header: mm("general:favourites")
          }],
          rows: nm,
          getRowKey: mm => mm.schematicId,
          renderRow: Um => {
            const dm = function(mm) {
              return (0, Km.g)(mm.gamePublished, "takenDown" in mm && mm.takenDown)
            }(Um);
            return (0, Qm.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var mm;
                mm = Um.schematicId, Hm((0, Km.x)((0, Bm.e)(mm)))
              },
              children: [(0, Qm.jsx)("td", {
                children: (0, Qm.jsx)(Mm.i, {
                  thumbnail: (0, Qm.jsx)(bm.c, {
                    game: Um
                  }),
                  name: Um.name
                })
              }), (0, Qm.jsx)("td", {
                children: (0, Qm.jsx)("span", {
                  className: Am()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === dm,
                    StudioGameListStatusChipTakenDown: "takenDown" === dm
                  }),
                  children: (0, Km.e)(mm, dm)
                })
              }), (0, Qm.jsx)("td", {
                children: (0, Pm.K)(Um.ccu)
              }), (0, Qm.jsx)("td", {
                children: (0, Pm.K)(Um.favourites)
              })]
            })
          }
        }), Jm && (0, Qm.jsx)(qm, {})]
      })
    }
  },
  8688: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      i: () => Lm
    });
    var dm = Um(780),
      xm = Um(1471),
      Am = Um(1822),
      Dm = Um(2028),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        ccu: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)(), Dm = Um("studio:liveCcu", {
        players: (0, dm.K)(Hm)
      });
      return (0, Bm.jsx)(Am.d, {
        tooltipInner: Dm,
        hoverOnly: !0,
        children: (0, Bm.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": Dm,
          children: (0, dm.K)(Hm)
        })
      })
    }

    function Lm(mm) {
      let {
        thumbnail: Hm,
        name: Um,
        ccu: dm = null
      } = mm;
      return (0, Bm.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Bm.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [Hm, null !== dm && (0, Bm.jsx)(Pm, {
            ccu: dm
          })]
        }), (0, Bm.jsx)("span", {
          className: "StudioTableGameName",
          children: Um
        })]
      })
    }

    function Fm(mm) {
      let {
        game: Hm
      } = mm;
      return (0, Bm.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Dm.r)(Hm),
        alt: ""
      })
    }
  },
  8679: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1361);

    function Bm(mm) {
      let {
        columns: Hm,
        rows: Um,
        getRowKey: xm,
        renderRow: Bm,
        className: Pm,
        style: Lm
      } = mm;
      return (0, Dm.jsxs)("table", {
        className: Am()("Table", Pm),
        style: Lm,
        children: [(0, Dm.jsx)("thead", {
          children: (0, Dm.jsx)("tr", {
            children: Hm.map((mm => (0, Dm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, Dm.jsx)("tbody", {
          children: Um.map(((mm, Hm) => (0, Dm.jsx)(dm.Fragment, {
            children: Bm(mm, Hm)
          }, xm(mm))))
        })]
      })
    }
  },
  8670: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);