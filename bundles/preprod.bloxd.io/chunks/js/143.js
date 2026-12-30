export const id = 143;
export const ids = [143];
export const modules = {
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8616: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Sm
    });
    Qm(8625);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(454),
      gm = Qm(1319),
      Ym = Qm(715),
      cm = Qm(1469),
      Km = Qm(1394),
      ym = Qm(1994),
      em = Qm(8632),
      Fm = Qm(1934),
      bm = Qm(8636),
      Vm = Qm(1949),
      Dm = Qm(2007),
      um = Qm(3213),
      Pm = Qm(1835),
      tm = Qm(1312),
      Jm = Qm(5298),
      Am = Qm(8645),
      Zm = Qm(2033),
      km = Qm(1375);

    function om() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), Qm = (0, Jm.k)(), Xm = (0, am.useMemo)((() => [...tm.d].sort(((xm, am) => {
        var Xm, Om;
        const nm = (null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0) - (null !== (Om = (0, Jm.b)(xm, Qm)) && void 0 !== Om ? Om : 0);
        return 0 !== nm ? nm : (0, Zm.q)(xm, mm).localeCompare((0, Zm.q)(am, mm))
      }))), [Qm, mm]);
      return (0, km.jsxs)(km.Fragment, {
        children: [(0, km.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, km.jsx)("h1", {
            className: "StudioPageTitle",
            children: mm("studio:firstPartyGames")
          })
        }), (0, km.jsx)(bm.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: mm("general:game")
          }, {
            key: "ccu",
            header: mm("studio:metricCcu")
          }],
          rows: Xm,
          getRowKey: mm => mm,
          renderRow: am => {
            var Xm;
            return (0, km.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                xm((0, Zm.s)((0, gm.h)(am, !0)))
              },
              children: [(0, km.jsx)("td", {
                children: (0, km.jsx)(Am.f, {
                  thumbnail: (0, km.jsx)(Am.c, {
                    game: am
                  }),
                  name: (0, Zm.q)(am, mm)
                })
              }), (0, km.jsx)("td", {
                children: (0, Ym.E)(null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0)
              })]
            })
          }
        })]
      })
    }

    function Sm() {
      const {
        t: mm
      } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), {
        userContext: Qm,
        isUserContextUpdating: Xm
      } = (0, Km.d)(), {
        isCreating: tm,
        create: Jm
      } = (0, um.h)(), [Sm, Tm] = (0, am.useState)(null), [rm, dm] = (0, am.useState)(null), [sm, Gm] = (0, am.useState)(!1);
      (0, am.useEffect)((() => {
        Xm || (Gm(!1), ym.b.getPublishedGamePreviews(Qm, {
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
          Tm({
            ...mm,
            results: (0, nm.ub)(mm.results)
          })
        })).catch((mm => {
          console.error("Failed to get owned published games", mm), Gm(!0)
        })), ym.b.getOwnedUnpublishedGames(Qm).then((mm => {
          dm(mm)
        })).catch((mm => {
          console.error("Failed to get owned unpublished games", mm), Gm(!0)
        })))
      }), [Xm, Qm]);
      const fm = null !== Sm && null !== rm ? [...Sm.results, ...rm] : [],
        hm = !sm && (null === Sm || null === rm),
        Um = !hm && !sm && 0 === fm.length,
        Nm = !Xm && Qm.playerHasRank("developer");
      return (0, km.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, km.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, km.jsx)("h1", {
            className: "StudioPageTitle",
            children: mm("studio:myGames")
          }), (0, km.jsxs)(Fm.l, {
            onClick: Jm,
            loading: tm,
            children: [(0, km.jsx)(Pm.d, {
              name: "plus"
            }), " ", mm("homePage:createCustomGame")]
          })]
        }), hm && (0, km.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, km.jsx)(Vm.c, {})
        }), sm && (0, km.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: mm("studio:failedToLoadGames")
        }), Um && (0, km.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: mm("studio:noGamesYet")
        }), !hm && !sm && !Um && (0, km.jsx)(bm.c, {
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
          rows: fm,
          getRowKey: mm => mm.schematicId,
          renderRow: Qm => {
            const am = function(mm) {
              return (0, Zm.g)(mm.gamePublished, "takenDown" in mm && mm.takenDown)
            }(Qm);
            return (0, km.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var mm;
                mm = Qm.schematicId, xm((0, Zm.s)((0, gm.e)(mm)))
              },
              children: [(0, km.jsx)("td", {
                children: (0, km.jsx)(Am.f, {
                  thumbnail: (0, km.jsx)(em.c, {
                    game: Qm
                  }),
                  name: Qm.name
                })
              }), (0, km.jsx)("td", {
                children: (0, km.jsx)("span", {
                  className: Om()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === am,
                    StudioGameListStatusChipTakenDown: "takenDown" === am
                  }),
                  children: (0, Zm.c)(mm, am)
                })
              }), (0, km.jsx)("td", {
                children: (0, Ym.E)(Qm.ccu)
              }), (0, km.jsx)("td", {
                children: (0, Ym.E)(Qm.favourites)
              })]
            })
          }
        }), Nm && (0, km.jsx)(om, {})]
      })
    }
  },
  8645: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => cm
    });
    var am = Qm(715),
      Xm = Qm(1469),
      Om = Qm(1809),
      nm = Qm(2033),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        ccu: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
        players: (0, am.E)(xm)
      });
      return (0, gm.jsx)(Om.g, {
        tooltipInner: nm,
        hoverOnly: !0,
        children: (0, gm.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": nm,
          children: (0, am.E)(xm)
        })
      })
    }

    function cm(mm) {
      let {
        thumbnail: xm,
        name: Qm,
        ccu: am = null
      } = mm;
      return (0, gm.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, gm.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [xm, null !== am && (0, gm.jsx)(Ym, {
            ccu: am
          })]
        }), (0, gm.jsx)("span", {
          className: "StudioTableGameName",
          children: Qm
        })]
      })
    }

    function Km(mm) {
      let {
        game: xm
      } = mm;
      return (0, gm.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, nm.o)(xm),
        alt: ""
      })
    }
  },
  8636: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1375);

    function gm(mm) {
      let {
        columns: xm,
        rows: Qm,
        getRowKey: Xm,
        renderRow: gm,
        className: Ym,
        style: cm
      } = mm;
      return (0, nm.jsxs)("table", {
        className: Om()("Table", Ym),
        style: cm,
        children: [(0, nm.jsx)("thead", {
          children: (0, nm.jsx)("tr", {
            children: xm.map((mm => (0, nm.jsx)("th", {
              children: mm.header
            }, mm.key)))
          })
        }), (0, nm.jsx)("tbody", {
          children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
            children: gm(mm, xm)
          }, Xm(mm))))
        })]
      })
    }
  },
  8625: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);