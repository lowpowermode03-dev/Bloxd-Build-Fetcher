export const id = 146;
export const ids = [146];
export const modules = {
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8195: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => jt
    });
    Bt(8197);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(471),
      Lt = Bt(1289),
      Yt = Bt(778),
      Dt = Bt(1452),
      dt = Bt(1366),
      xt = Bt(1960),
      nt = Bt(8199),
      Ut = Bt(1902),
      Mt = Bt(8204),
      it = Bt(1912),
      Wt = Bt(1977),
      ft = Bt(3061),
      Kt = Bt(1815),
      Zt = Bt(1286),
      Xt = Bt(4637),
      Qt = Bt(8206),
      wt = Bt(2002),
      ht = Bt(1338);

    function Ot() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Wt.useNavigatePreserveSearch)(), Bt = (0, Xt.l)(), St = (0, kt.useMemo)((() => [...Zt.e].sort(((rt, kt) => {
        var St, Nt;
        const gt = (null !== (St = (0, Xt.d)(kt, Bt)) && void 0 !== St ? St : 0) - (null !== (Nt = (0, Xt.d)(rt, Bt)) && void 0 !== Nt ? Nt : 0);
        return 0 !== gt ? gt : (0, wt.n)(rt, tt).localeCompare((0, wt.n)(kt, tt))
      }))), [Bt, tt]);
      return (0, ht.jsxs)(ht.Fragment, {
        children: [(0, ht.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ht.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:firstPartyGames")
          })
        }), (0, ht.jsx)(Mt.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: tt("general:game")
          }, {
            key: "ccu",
            header: tt("studio:metricCcu")
          }],
          rows: St,
          getRowKey: tt => tt,
          renderRow: kt => {
            var St;
            return (0, ht.jsxs)("tr", {
              onClick: () => {
                rt((0, wt.p)((0, Lt.g)(kt, !0)))
              },
              children: [(0, ht.jsx)("td", {
                children: (0, ht.jsx)(Qt.i, {
                  thumbnail: (0, ht.jsx)(Qt.e, {
                    game: kt
                  }),
                  name: (0, wt.n)(kt, tt)
                })
              }), (0, ht.jsx)("td", {
                children: (0, Yt.J)(null !== (St = (0, Xt.d)(kt, Bt)) && void 0 !== St ? St : 0)
              })]
            })
          }
        })]
      })
    }

    function jt() {
      const {
        t: tt
      } = (0, Dt.B)(), rt = (0, Wt.useNavigatePreserveSearch)(), {
        userContext: Bt,
        isUserContextUpdating: St
      } = (0, dt.e)(), {
        isCreating: Zt,
        create: Xt
      } = (0, ft.g)(), [jt, Pt] = (0, kt.useState)(null), [ct, bt] = (0, kt.useState)(null), [mt, yt] = (0, kt.useState)(!1);
      (0, kt.useEffect)((() => {
        St || (yt(!1), xt.e.getPublishedGamePreviews(Bt, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((tt => {
          Pt({
            ...tt,
            results: (0, gt.sb)(tt.results)
          })
        })).catch((tt => {
          console.error("Failed to get owned published games", tt), yt(!0)
        })), xt.e.getOwnedUnpublishedGames(Bt).then((tt => {
          bt(tt)
        })).catch((tt => {
          console.error("Failed to get owned unpublished games", tt), yt(!0)
        })))
      }), [St, Bt]);
      const Ft = null !== jt && null !== ct ? [...jt.results, ...ct] : [],
        pt = !mt && (null === jt || null === ct),
        st = !pt && !mt && 0 === Ft.length,
        Ct = !St && Bt.playerHasRank("developer");
      return (0, ht.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, ht.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, ht.jsx)("h1", {
            className: "StudioPageTitle",
            children: tt("studio:myGames")
          }), (0, ht.jsxs)(Ut.l, {
            onClick: Xt,
            loading: Zt,
            children: [(0, ht.jsx)(Kt.b, {
              name: "plus"
            }), " ", tt("homePage:createCustomGame")]
          })]
        }), pt && (0, ht.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ht.jsx)(it.c, {})
        }), mt && (0, ht.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:failedToLoadGames")
        }), st && (0, ht.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: tt("studio:noGamesYet")
        }), !pt && !mt && !st && (0, ht.jsx)(Mt.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: tt("general:game")
          }, {
            key: "status",
            header: tt("general:status")
          }, {
            key: "ccu",
            header: tt("studio:metricCcu")
          }, {
            key: "favourites",
            header: tt("general:favourites")
          }],
          rows: Ft,
          getRowKey: tt => tt.schematicId,
          renderRow: Bt => {
            const kt = function(tt) {
              return (0, wt.h)(tt.gamePublished, "takenDown" in tt && tt.takenDown)
            }(Bt);
            return (0, ht.jsxs)("tr", {
              onClick: () => {
                var tt;
                tt = Bt.schematicId, rt((0, wt.p)((0, Lt.e)(tt)))
              },
              children: [(0, ht.jsx)("td", {
                children: (0, ht.jsx)(Qt.i, {
                  thumbnail: (0, ht.jsx)(nt.d, {
                    game: Bt
                  }),
                  name: Bt.name
                })
              }), (0, ht.jsx)("td", {
                children: (0, ht.jsx)("span", {
                  className: Nt()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === kt,
                    StudioGameListStatusChipTakenDown: "takenDown" === kt
                  }),
                  children: (0, wt.d)(tt, kt)
                })
              }), (0, ht.jsx)("td", {
                children: (0, Yt.J)(Bt.ccu)
              }), (0, ht.jsx)("td", {
                children: (0, Yt.J)(Bt.favourites)
              })]
            })
          }
        }), Ct && (0, ht.jsx)(Ot, {})]
      })
    }
  },
  8206: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      i: () => Dt
    });
    var kt = Bt(778),
      St = Bt(1452),
      Nt = Bt(1787),
      gt = Bt(2002),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        ccu: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)(), gt = Bt("studio:liveCcu", {
        players: (0, kt.J)(rt)
      });
      return (0, Lt.jsx)(Nt.h, {
        tooltipInner: gt,
        hoverOnly: !0,
        children: (0, Lt.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": gt,
          children: (0, kt.J)(rt)
        })
      })
    }

    function Dt(tt) {
      let {
        thumbnail: rt,
        name: Bt,
        ccu: kt = null
      } = tt;
      return (0, Lt.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Lt.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [rt, null !== kt && (0, Lt.jsx)(Yt, {
            ccu: kt
          })]
        }), (0, Lt.jsx)("span", {
          className: "StudioTableGameName",
          children: Bt
        })]
      })
    }

    function dt(tt) {
      let {
        game: rt
      } = tt;
      return (0, Lt.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, gt.m)(rt),
        alt: ""
      })
    }
  },
  8204: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        columns: rt,
        rows: Bt,
        getRowKey: St,
        renderRow: Lt,
        className: Yt,
        style: Dt
      } = tt;
      return (0, gt.jsxs)("table", {
        className: Nt()("Table", Yt),
        style: Dt,
        children: [(0, gt.jsx)("thead", {
          children: (0, gt.jsx)("tr", {
            children: rt.map((tt => (0, gt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, gt.jsx)("tbody", {
          children: Bt.map(((tt, rt) => (0, gt.jsx)(kt.Fragment, {
            children: Lt(tt, rt)
          }, St(tt))))
        })]
      })
    }
  },
  8197: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);