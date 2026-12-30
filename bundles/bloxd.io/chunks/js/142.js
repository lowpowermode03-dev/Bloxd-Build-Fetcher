export const id = 142;
export const ids = [142];
export const modules = {
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => fw
    });
    xw(8617);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(486),
      Ow = xw(1390),
      Ww = xw(801),
      Sw = xw(1567),
      Cw = xw(1473),
      Hw = xw(2100),
      bw = xw(8621),
      mw = xw(2053),
      Dw = xw(8630),
      Yw = xw(2059),
      tw = xw(2125),
      Mw = xw(3287),
      nw = xw(1943),
      Vw = xw(1382),
      Iw = xw(5207),
      Nw = xw(8633),
      Pw = xw(2164),
      yw = xw(1446);

    function Ew() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, tw.useNavigatePreserveSearch)(), xw = (0, Iw.j)(), Kw = (0, sw.useMemo)((() => [...Vw.d].sort(((dw, sw) => {
        var Kw, ow;
        const vw = (null !== (Kw = (0, Iw.d)(sw, xw)) && void 0 !== Kw ? Kw : 0) - (null !== (ow = (0, Iw.d)(dw, xw)) && void 0 !== ow ? ow : 0);
        return 0 !== vw ? vw : (0, Pw.q)(dw, ww).localeCompare((0, Pw.q)(sw, ww))
      }))), [xw, ww]);
      return (0, yw.jsxs)(yw.Fragment, {
        children: [(0, yw.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, yw.jsx)("h1", {
            className: "StudioPageTitle",
            children: ww("studio:firstPartyGames")
          })
        }), (0, yw.jsx)(Dw.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ww("general:game")
          }, {
            key: "ccu",
            header: ww("studio:metricCcu")
          }],
          rows: Kw,
          getRowKey: ww => ww,
          renderRow: sw => {
            var Kw;
            return (0, yw.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                dw((0, Pw.r)((0, Ow.g)(sw, !0)))
              },
              children: [(0, yw.jsx)("td", {
                children: (0, yw.jsx)(Nw.d, {
                  thumbnail: (0, yw.jsx)(Nw.b, {
                    game: sw
                  }),
                  name: (0, Pw.q)(sw, ww)
                })
              }), (0, yw.jsx)("td", {
                children: (0, Ww.J)(null !== (Kw = (0, Iw.d)(sw, xw)) && void 0 !== Kw ? Kw : 0)
              })]
            })
          }
        })]
      })
    }

    function fw() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, tw.useNavigatePreserveSearch)(), {
        userContext: xw,
        isUserContextUpdating: Kw
      } = (0, Cw.b)(), {
        isCreating: Vw,
        create: Iw
      } = (0, Mw.g)(), [fw, Jw] = (0, sw.useState)(null), [pw, Tw] = (0, sw.useState)(null), [Uw, iw] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        Kw || (iw(!1), Hw.d.getPublishedGamePreviews(xw, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ww => {
          Jw({
            ...ww,
            results: (0, vw.Cb)(ww.results)
          })
        })).catch((ww => {
          console.error("Failed to get owned published games", ww), iw(!0)
        })), Hw.d.getOwnedUnpublishedGames(xw).then((ww => {
          Tw(ww)
        })).catch((ww => {
          console.error("Failed to get owned unpublished games", ww), iw(!0)
        })))
      }), [Kw, xw]);
      const aw = null !== fw && null !== pw ? [...fw.results, ...pw] : [],
        Aw = !Uw && (null === fw || null === pw),
        jw = !Aw && !Uw && 0 === aw.length,
        hw = !Kw && xw.playerHasRank("developer");
      return (0, yw.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, yw.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, yw.jsx)("h1", {
            className: "StudioPageTitle",
            children: ww("studio:myGames")
          }), (0, yw.jsxs)(mw.m, {
            onClick: Iw,
            loading: Vw,
            children: [(0, yw.jsx)(nw.b, {
              name: "plus"
            }), " ", ww("homePage:createCustomGame")]
          })]
        }), Aw && (0, yw.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, yw.jsx)(Yw.b, {})
        }), Uw && (0, yw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ww("studio:failedToLoadGames")
        }), jw && (0, yw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ww("studio:noGamesYet")
        }), !Aw && !Uw && !jw && (0, yw.jsx)(Dw.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ww("general:game")
          }, {
            key: "status",
            header: ww("general:status")
          }, {
            key: "ccu",
            header: ww("studio:metricCcu")
          }, {
            key: "favourites",
            header: ww("general:favourites")
          }],
          rows: aw,
          getRowKey: ww => ww.schematicId,
          renderRow: xw => {
            const sw = function(ww) {
              return (0, Pw.e)(ww.gamePublished, "takenDown" in ww && ww.takenDown)
            }(xw);
            return (0, yw.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var ww;
                ww = xw.schematicId, dw((0, Pw.r)((0, Ow.c)(ww)))
              },
              children: [(0, yw.jsx)("td", {
                children: (0, yw.jsx)(Nw.d, {
                  thumbnail: (0, yw.jsx)(bw.c, {
                    game: xw
                  }),
                  name: xw.name
                })
              }), (0, yw.jsx)("td", {
                children: (0, yw.jsx)("span", {
                  className: ow()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === sw,
                    StudioGameListStatusChipTakenDown: "takenDown" === sw
                  }),
                  children: (0, Pw.b)(ww, sw)
                })
              }), (0, yw.jsx)("td", {
                children: (0, Ww.J)(xw.ccu)
              }), (0, yw.jsx)("td", {
                children: (0, Ww.J)(xw.favourites)
              })]
            })
          }
        }), hw && (0, yw.jsx)(Ew, {})]
      })
    }
  },
  8633: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      d: () => Sw
    });
    var sw = xw(801),
      Kw = xw(1567),
      ow = xw(1912),
      vw = xw(2164),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        ccu: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), vw = xw("studio:liveCcu", {
        players: (0, sw.J)(dw)
      });
      return (0, Ow.jsx)(ow.g, {
        tooltipInner: vw,
        hoverOnly: !0,
        children: (0, Ow.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": vw,
          children: (0, sw.J)(dw)
        })
      })
    }

    function Sw(ww) {
      let {
        thumbnail: dw,
        name: xw,
        ccu: sw = null
      } = ww;
      return (0, Ow.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Ow.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [dw, null !== sw && (0, Ow.jsx)(Ww, {
            ccu: sw
          })]
        }), (0, Ow.jsx)("span", {
          className: "StudioTableGameName",
          children: xw
        })]
      })
    }

    function Cw(ww) {
      let {
        game: dw
      } = ww;
      return (0, Ow.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, vw.o)(dw),
        alt: ""
      })
    }
  },
  8630: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1446);

    function Ow(ww) {
      let {
        columns: dw,
        rows: xw,
        getRowKey: Kw,
        renderRow: Ow,
        className: Ww,
        style: Sw
      } = ww;
      return (0, vw.jsxs)("table", {
        className: ow()("Table", Ww),
        style: Sw,
        children: [(0, vw.jsx)("thead", {
          children: (0, vw.jsx)("tr", {
            children: dw.map((ww => (0, vw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, vw.jsx)("tbody", {
          children: xw.map(((ww, dw) => (0, vw.jsx)(sw.Fragment, {
            children: Ow(ww, dw)
          }, Kw(ww))))
        })]
      })
    }
  },
  8617: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);