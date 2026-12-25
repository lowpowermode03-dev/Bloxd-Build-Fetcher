export const id = 147;
export const ids = [147];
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
  9917: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => At
    });
    Bt(8197);
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(471),
      Lt = Bt(9915),
      Yt = Bt(1289),
      Dt = Bt(778),
      dt = Bt(1286),
      xt = Bt(1452),
      nt = Bt(1960),
      Ut = Bt(6654),
      Mt = Bt(1366),
      it = Bt(8199),
      Wt = Bt(5068),
      ft = Bt(5077),
      Kt = Bt(1902),
      Zt = Bt(7186),
      Xt = Bt(8204),
      Qt = Bt(1912),
      wt = Bt(1977),
      ht = Bt(7181),
      Ot = Bt(4637),
      jt = Bt(9921),
      Pt = Bt(8206),
      ct = Bt(9717),
      bt = Bt(2002),
      mt = Bt(1338);
    const yt = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Ft = 25,
      pt = "scope",
      st = "category",
      Ct = "customGames";
    const Vt = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function Tt(tt) {
      let {
        position: rt
      } = tt;
      const Bt = ct.e[rt];
      return (0, mt.jsxs)("td", {
        className: Nt()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Bt,
          [`StudioLeaderboardTopPosition${rt}`]: void 0 !== Bt
        }),
        children: [void 0 !== Bt && (0, mt.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Bt,
          alt: ""
        }), rt]
      })
    }

    function ut(tt) {
      let {
        discoverability: rt
      } = tt;
      const {
        playsPerDay: Bt,
        avgPlaytimeMinutes: St,
        retention: Nt
      } = null === rt ? Vt : (0, Ut.n)(rt);
      return (0, mt.jsxs)(kt.Fragment, {
        children: [(0, mt.jsx)("td", {
          children: null !== Bt ? (0, Ut.e)(Bt) : "-"
        }), (0, mt.jsx)("td", {
          children: null !== St ? (0, Ut.h)(St) : "-"
        }), (0, mt.jsx)("td", {
          children: null !== Nt ? (0, Ut.l)(Nt) : "-"
        })]
      })
    }

    function Jt(tt) {
      let {
        discoverability: rt
      } = tt;
      return (0, mt.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === rt || void 0 === rt ? void 0 : rt.engagementScore) ? (0, Dt.J)(Math.round(rt.engagementScore)) : "-"
      })
    }

    function At() {
      var tt, rt;
      const {
        t: Bt
      } = (0, xt.B)(), St = (0, wt.useNavigatePreserveSearch)(), {
        userContext: Nt,
        isUserContextUpdating: ct
      } = (0, Mt.e)(), Vt = (0, Ot.l)(), [At, qt] = (0, ht.o)(), zt = (lt = At.get(pt), yt.some((tt => tt.scope === lt)) ? lt : Ct);
      var lt;
      const ot = function(tt) {
          return gt.gb.includes(tt) ? tt : null
        }(At.get(st)),
        et = (0, ht.i)(At.get(ht.e)),
        [Ht, vt] = (0, kt.useState)(null),
        [It, Gt] = (0, kt.useState)(!1);

      function Rt(tt) {
        qt((rt => {
          (0, ht.j)(rt, pt, tt.scope === Ct ? null : tt.scope), (0, ht.j)(rt, st, tt.category), (0, ht.m)(rt, tt.page)
        }))
      }
      const Et = !ct && Nt.playerHasRank("developer"),
        tr = Et && "allGames" === zt,
        rr = Et && "dormantGames" === zt;
      (0, kt.useEffect)((() => {
        if (ct) return;
        let tt = !1;
        return vt(null), Gt(!1), nt.e.getPublishedGamePreviews(Nt, {
          searchQuery: null,
          pageNumber: et,
          pageSize: Ft,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== ot ? [ot] : [],
          upAndComing: !1,
          dormantGames: rr,
          sortByEngagementScore: !0,
          firstPartyGameNames: tr ? dt.e : void 0,
          includeOwners: !0
        }).then((rt => {
          tt || vt(rt)
        })).catch((rt => {
          console.error("Failed to load the studio leaderboard", rt), tt || Gt(!0)
        })), () => {
          tt = !0
        }
      }), [ct, tr, rr, ot, et, Nt]);
      const Br = null !== (tt = null === Ht || void 0 === Ht ? void 0 : Ht.results) && void 0 !== tt ? tt : null,
        kr = function(tt, rt, Bt) {
          const [St, Nt] = (0, kt.useState)({}), gt = Bt ? (null !== tt && void 0 !== tt ? tt : []).flatMap((tt => "firstPartyGame" === tt.type ? [(0, Yt.g)(tt.gameNameWithVariation, !0)] : [])).join(",") : "", Lt = (0, kt.useMemo)((() => "" === gt ? [] : gt.split(",")), [gt]);
          return (0, kt.useEffect)((() => {
            if (0 === Lt.length) return void Nt({});
            let tt = !1;
            return nt.e.getGamesByAnalyticsIds(rt, Lt).then((rt => {
              tt || Nt(rt)
            })).catch((tt => {
              console.error("Failed to load first party discoverability for the studio leaderboard", tt)
            })), () => {
              tt = !0
            }
          }), [Lt, rt]), St
        }(Br, Nt, Et),
        Sr = null !== Br ? function(tt, rt, Bt, kt, St) {
          return tt.map(((tt, Nt) => {
            var gt;
            const Dt = kt + Nt + 1;
            if ("customGame" === tt.type) {
              const rt = tt.preview,
                Bt = (0, Ut.q)(rt) ? rt : null;
              return {
                key: rt.schematicId,
                position: Dt,
                thumbnail: (0, mt.jsx)(it.d, {
                  game: rt
                }),
                name: rt.name,
                owner: tt.owner,
                category: rt.gameCategory,
                ccu: rt.ccu,
                favourites: rt.favourites,
                discoverability: Bt,
                earnings: null !== Bt ? (0, Lt.d)(Bt) : null,
                url: (0, bt.p)((0, Yt.e)(rt.schematicId))
              }
            }
            const dt = tt.gameNameWithVariation,
              xt = (0, Yt.g)(dt, !0);
            return {
              key: dt,
              position: Dt,
              thumbnail: (0, mt.jsx)(Pt.e, {
                game: dt
              }),
              name: (0, bt.n)(dt, St),
              owner: null,
              category: (0, bt.j)(dt),
              ccu: (0, Ot.d)(dt, rt),
              favourites: null,
              discoverability: null !== (gt = Bt[xt]) && void 0 !== gt ? gt : null,
              earnings: null,
              url: (0, bt.p)(xt)
            }
          }))
        }(Br, Vt, kr, (et - 1) * Ft, Bt) : [],
        Nr = !It && null === Ht,
        gr = !Nr && !It && 0 === Sr.length,
        Lr = null !== (rt = null === Ht || void 0 === Ht ? void 0 : Ht.totalPages) && void 0 !== rt ? rt : 1;
      return (0, mt.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, mt.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, mt.jsx)("h1", {
            className: "StudioPageTitle",
            children: Bt("studio:leaderboard")
          })
        }), (0, mt.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!rr && (0, mt.jsx)("div", {
            children: Bt("studio:leaderboardBanner")
          }), rr && (0, mt.jsx)("div", {
            children: Bt("studio:leaderboardDormantBanner")
          }), (0, mt.jsx)("div", {
            children: Bt("studio:leaderboardMetricsBanner", {
              days: gt.mb
            })
          })]
        }), Et && (0, mt.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: yt.map((tt => (0, mt.jsx)(Kt.X, {
            active: zt === tt.scope,
            onClick: () => {
              Rt({
                scope: tt.scope,
                category: ot,
                page: 1
              })
            },
            children: Bt(tt.title)
          }, tt.scope)))
        }), (0, mt.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, mt.jsx)(Kt.X, {
            active: null === ot,
            onClick: () => {
              Rt({
                scope: zt,
                category: null,
                page: 1
              })
            },
            children: Bt("studio:leaderboardAllCategories")
          }), gt.gb.map((tt => (0, mt.jsx)(Kt.X, {
            active: ot === tt,
            onClick: () => {
              Rt({
                scope: zt,
                category: tt,
                page: 1
              })
            },
            children: (0, gt.vb)(tt)
          }, tt)))]
        }), Nr && (0, mt.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, mt.jsx)(Qt.c, {})
        }), It && (0, mt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Bt("studio:failedToLoadLeaderboard")
        }), gr && (0, mt.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Bt("studio:leaderboardEmpty")
        }), !Nr && !It && !gr && (0, mt.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, mt.jsx)(Xt.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Bt("general:game")
            }, {
              key: "owner",
              header: Bt("general:owner")
            }, ...null === ot ? [{
              key: "category",
              header: Bt("general:category")
            }] : [], ...Et ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Bt("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Bt("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Bt("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Bt("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Bt("general:favourites")
            }],
            rows: Sr,
            getRowKey: tt => tt.key,
            renderRow: tt => (0, mt.jsxs)("tr", {
              onClick: rt => {
                null === rt.target.closest(`[${ft.e}]`) && St(tt.url)
              },
              children: [(0, mt.jsx)(Tt, {
                position: tt.position
              }), (0, mt.jsx)("td", {
                children: (0, mt.jsx)(Pt.i, {
                  thumbnail: tt.thumbnail,
                  name: tt.name,
                  ccu: rr ? null : tt.ccu
                })
              }), (0, mt.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === tt.owner && "-", null !== tt.owner && (0, mt.jsx)(Wt.i, {
                  playerSocialPreview: tt.owner,
                  showLocation: !1
                })]
              }), null === ot && (0, mt.jsx)("td", {
                children: (0, gt.vb)(tt.category)
              }), Et && (0, mt.jsx)(Jt, {
                discoverability: tt.discoverability
              }), (0, mt.jsx)(ut, {
                discoverability: tt.discoverability
              }), (0, mt.jsx)(jt.e, {
                earnings: tt.earnings
              }), (0, mt.jsx)("td", {
                children: null !== tt.favourites ? (0, Dt.J)(tt.favourites) : "-"
              })]
            })
          })
        }), !It && (0, mt.jsx)(Zt.b, {
          className: "AnimFadeIn",
          page: et,
          totalPages: Lr,
          onSetPage: tt => {
            Rt({
              scope: zt,
              category: ot,
              page: tt
            })
          }
        })]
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
  9921: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => xt,
      i: () => dt,
      l: () => Dt
    });
    var kt = Bt(9915),
      St = Bt(778),
      Nt = Bt(1452),
      gt = Bt(4354),
      Lt = Bt(1787),
      Yt = Bt(1338);

    function Dt(tt) {
      const rt = (0, kt.b)(tt);
      return 0 === rt ? (0, St.J)(Math.round(tt)) : tt.toLocaleString(void 0, {
        minimumFractionDigits: rt,
        maximumFractionDigits: rt
      })
    }
    const dt = [{
      id: "superGems",
      icon: (0, Yt.jsx)(gt.i, {})
    }, {
      id: "memberCores",
      icon: (0, Yt.jsx)(gt.f, {})
    }];

    function xt(tt) {
      let {
        earnings: rt
      } = tt;
      const {
        t: Bt
      } = (0, Nt.B)();
      return null === rt ? (0, Yt.jsx)("td", {
        children: "-"
      }) : (0, Yt.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Yt.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Dt(rt.total)
        }), (0, Yt.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: dt.map((tt => {
            let {
              id: kt,
              icon: St
            } = tt;
            const Nt = Bt(`creatorMonetise:earningsPerPlayer_${kt}`),
              gt = Dt(rt[kt]);
            return (0, Yt.jsx)(Lt.h, {
              tooltipInner: Nt,
              hoverOnly: !0,
              children: (0, Yt.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Nt}: ${gt}`,
                children: [St, gt]
              })
            }, kt)
          }))
        })]
      })
    }
  },
  9717: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    const kt = {
      1: Bt(9726),
      2: Bt(9731),
      3: Bt(9737)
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
  9915: (tt, rt, Bt) => {
    function kt(tt) {
      return Math.round(10 * tt) >= 1e3 ? 0 : Math.round(100 * tt) < 100 ? 2 : 1
    }

    function St(tt) {
      const {
        earningsPerPlayer_total: rt,
        earningsPerPlayer_superGems: Bt,
        earningsPerPlayer_memberCores: kt
      } = tt;
      return void 0 === rt || void 0 === Bt || void 0 === kt ? null : {
        total: rt,
        superGems: Bt,
        memberCores: kt
      }
    }
    Bt.d(rt, {
      b: () => kt,
      d: () => St
    })
  },
  8197: () => {},
  9726: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9731: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9737: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);