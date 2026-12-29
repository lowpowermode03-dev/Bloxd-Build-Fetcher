export const id = 142;
export const ids = [142];
export const modules = {
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8480: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Qh
    });
    Bh(8482);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(429),
      vh = Bh(1305),
      Zh = Bh(734),
      Rh = Bh(1467),
      nh = Bh(1388),
      oh = Bh(1965),
      Wh = Bh(8484),
      Th = Bh(1924),
      Hh = Bh(8489),
      th = Bh(1937),
      fh = Bh(1974),
      Xh = Bh(3125),
      Kh = Bh(1835),
      mh = Bh(1296),
      wh = Bh(5084),
      lh = Bh(8498),
      Ch = Bh(2007),
      ih = Bh(1364);

    function Yh() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), Bh = (0, wh.o)(), Vh = (0, xh.useMemo)((() => [...mh.e].sort(((bh, xh) => {
        var Vh, kh;
        const Oh = (null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0) - (null !== (kh = (0, wh.e)(bh, Bh)) && void 0 !== kh ? kh : 0);
        return 0 !== Oh ? Oh : (0, Ch.k)(bh, hh).localeCompare((0, Ch.k)(xh, hh))
      }))), [Bh, hh]);
      return (0, ih.jsxs)(ih.Fragment, {
        children: [(0, ih.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ih.jsx)("h1", {
            className: "StudioPageTitle",
            children: hh("studio:firstPartyGames")
          })
        }), (0, ih.jsx)(Hh.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: hh("general:game")
          }, {
            key: "ccu",
            header: hh("studio:metricCcu")
          }],
          rows: Vh,
          getRowKey: hh => hh,
          renderRow: xh => {
            var Vh;
            return (0, ih.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                bh((0, Ch.l)((0, vh.i)(xh, !0)))
              },
              children: [(0, ih.jsx)("td", {
                children: (0, ih.jsx)(lh.g, {
                  thumbnail: (0, ih.jsx)(lh.e, {
                    game: xh
                  }),
                  name: (0, Ch.k)(xh, hh)
                })
              }), (0, ih.jsx)("td", {
                children: (0, Zh.B)(null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0)
              })]
            })
          }
        })]
      })
    }

    function Qh() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), {
        userContext: Bh,
        isUserContextUpdating: Vh
      } = (0, nh.e)(), {
        isCreating: mh,
        create: wh
      } = (0, Xh.f)(), [Qh, Lh] = (0, xh.useState)(null), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        Vh || (Jh(!1), oh.c.getPublishedGamePreviews(Bh, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((hh => {
          Lh({
            ...hh,
            results: (0, Oh.xb)(hh.results)
          })
        })).catch((hh => {
          console.error("Failed to get owned published games", hh), Jh(!0)
        })), oh.c.getOwnedUnpublishedGames(Bh).then((hh => {
          dh(hh)
        })).catch((hh => {
          console.error("Failed to get owned unpublished games", hh), Jh(!0)
        })))
      }), [Vh, Bh]);
      const Sh = null !== Qh && null !== ph ? [...Qh.results, ...ph] : [],
        ah = !Ih && (null === Qh || null === ph),
        Nh = !ah && !Ih && 0 === Sh.length,
        gh = !Vh && Bh.playerHasRank("developer");
      return (0, ih.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, ih.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, ih.jsx)("h1", {
            className: "StudioPageTitle",
            children: hh("studio:myGames")
          }), (0, ih.jsxs)(Th.l, {
            onClick: wh,
            loading: mh,
            children: [(0, ih.jsx)(Kh.b, {
              name: "plus"
            }), " ", hh("homePage:createCustomGame")]
          })]
        }), ah && (0, ih.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ih.jsx)(th.c, {})
        }), Ih && (0, ih.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: hh("studio:failedToLoadGames")
        }), Nh && (0, ih.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: hh("studio:noGamesYet")
        }), !ah && !Ih && !Nh && (0, ih.jsx)(Hh.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: hh("general:game")
          }, {
            key: "status",
            header: hh("general:status")
          }, {
            key: "ccu",
            header: hh("studio:metricCcu")
          }, {
            key: "favourites",
            header: hh("general:favourites")
          }],
          rows: Sh,
          getRowKey: hh => hh.schematicId,
          renderRow: Bh => {
            const xh = function(hh) {
              return (0, Ch.d)(hh.gamePublished, "takenDown" in hh && hh.takenDown)
            }(Bh);
            return (0, ih.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var hh;
                hh = Bh.schematicId, bh((0, Ch.l)((0, vh.e)(hh)))
              },
              children: [(0, ih.jsx)("td", {
                children: (0, ih.jsx)(lh.g, {
                  thumbnail: (0, ih.jsx)(Wh.c, {
                    game: Bh
                  }),
                  name: Bh.name
                })
              }), (0, ih.jsx)("td", {
                children: (0, ih.jsx)("span", {
                  className: kh()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === xh,
                    StudioGameListStatusChipTakenDown: "takenDown" === xh
                  }),
                  children: (0, Ch.c)(hh, xh)
                })
              }), (0, ih.jsx)("td", {
                children: (0, Zh.B)(Bh.ccu)
              }), (0, ih.jsx)("td", {
                children: (0, Zh.B)(Bh.favourites)
              })]
            })
          }
        }), gh && (0, ih.jsx)(Yh, {})]
      })
    }
  },
  8498: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Rh
    });
    var xh = Bh(734),
      Vh = Bh(1467),
      kh = Bh(1815),
      Oh = Bh(2007),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        ccu: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
        players: (0, xh.B)(bh)
      });
      return (0, vh.jsx)(kh.f, {
        tooltipInner: Oh,
        hoverOnly: !0,
        children: (0, vh.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": Oh,
          children: (0, xh.B)(bh)
        })
      })
    }

    function Rh(hh) {
      let {
        thumbnail: bh,
        name: Bh,
        ccu: xh = null
      } = hh;
      return (0, vh.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, vh.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [bh, null !== xh && (0, vh.jsx)(Zh, {
            ccu: xh
          })]
        }), (0, vh.jsx)("span", {
          className: "StudioTableGameName",
          children: Bh
        })]
      })
    }

    function nh(hh) {
      let {
        game: bh
      } = hh;
      return (0, vh.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Oh.h)(bh),
        alt: ""
      })
    }
  },
  8489: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        columns: bh,
        rows: Bh,
        getRowKey: Vh,
        renderRow: vh,
        className: Zh,
        style: Rh
      } = hh;
      return (0, Oh.jsxs)("table", {
        className: kh()("Table", Zh),
        style: Rh,
        children: [(0, Oh.jsx)("thead", {
          children: (0, Oh.jsx)("tr", {
            children: bh.map((hh => (0, Oh.jsx)("th", {
              children: hh.header
            }, hh.key)))
          })
        }), (0, Oh.jsx)("tbody", {
          children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
            children: vh(hh, bh)
          }, Vh(hh))))
        })]
      })
    }
  },
  8482: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);