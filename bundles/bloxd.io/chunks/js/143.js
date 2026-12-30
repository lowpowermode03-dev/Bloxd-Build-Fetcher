export const id = 143;
export const ids = [143];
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
  10382: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => rm
    });
    Um(8670);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(483),
      Bm = Um(10380),
      Pm = Um(1299),
      Lm = Um(780),
      Fm = Um(1291),
      hm = Um(1471),
      bm = Um(1988),
      am = Um(7164),
      km = Um(1376),
      Rm = Um(8672),
      lm = Um(3420),
      Im = Um(3757),
      Nm = Um(1946),
      sm = Um(7689),
      pm = Um(8679),
      Mm = Um(1957),
      Km = Um(1997),
      Qm = Um(7684),
      qm = Um(5161),
      cm = Um(10385),
      Xm = Um(8688),
      tm = Um(10193),
      jm = Um(2028),
      Zm = Um(1361);
    const Cm = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      nm = 25,
      om = "scope",
      zm = "category",
      Jm = "customGames";
    const um = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function Tm(mm) {
      let {
        position: Hm
      } = mm;
      const Um = tm.b[Hm];
      return (0, Zm.jsxs)("td", {
        className: Am()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Um,
          [`StudioLeaderboardTopPosition${Hm}`]: void 0 !== Um
        }),
        children: [void 0 !== Um && (0, Zm.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Um,
          alt: ""
        }), Hm]
      })
    }

    function em(mm) {
      let {
        discoverability: Hm
      } = mm;
      const {
        playsPerDay: Um,
        avgPlaytimeMinutes: xm,
        retention: Am
      } = null === Hm ? um : (0, am.l)(Hm);
      return (0, Zm.jsxs)(dm.Fragment, {
        children: [(0, Zm.jsx)("td", {
          children: null !== Um ? (0, am.e)(Um) : "-"
        }), (0, Zm.jsx)("td", {
          children: null !== xm ? (0, am.f)(xm) : "-"
        }), (0, Zm.jsx)("td", {
          children: null !== Am ? (0, am.i)(Am) : "-"
        })]
      })
    }

    function Sm(mm) {
      let {
        discoverability: Hm
      } = mm;
      return (0, Zm.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.engagementScore) ? (0, Lm.K)(Math.round(Hm.engagementScore)) : "-"
      })
    }

    function rm() {
      var mm, Hm;
      const {
        t: Um
      } = (0, hm.I)(), xm = (0, Km.useNavigatePreserveSearch)(), {
        userContext: Am,
        isUserContextUpdating: tm
      } = (0, km.e)(), um = (0, qm.j)(), [rm, gm] = (0, Qm.n)(), ym = (Em = rm.get(om), Cm.some((mm => mm.scope === Em)) ? Em : Jm);
      var Em;
      const Vm = function(mm) {
          return Dm.ib.includes(mm) ? mm : null
        }(rm.get(zm)),
        Wm = (0, Qm.f)(rm.get(Qm.e)),
        [Om, fm] = (0, dm.useState)(null),
        [Gm, wm] = (0, dm.useState)(!1);

      function Ym(mm) {
        gm((Hm => {
          (0, Qm.j)(Hm, om, mm.scope === Jm ? null : mm.scope), (0, Qm.j)(Hm, zm, mm.category), (0, Qm.l)(Hm, mm.page)
        }))
      }
      const im = !tm && Am.playerHasRank("developer"),
        mH = im && "allGames" === ym,
        HH = im && "dormantGames" === ym;
      (0, dm.useEffect)((() => {
        if (tm) return;
        let mm = !1;
        return fm(null), wm(!1), bm.d.getPublishedGamePreviews(Am, {
          searchQuery: null,
          pageNumber: Wm,
          pageSize: nm,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Vm ? [Vm] : [],
          upAndComing: !1,
          dormantGames: HH,
          sortByEngagementScore: !0,
          firstPartyGameNames: mH ? Fm.b : void 0,
          includeOwners: !0
        }).then((Hm => {
          mm || fm(Hm)
        })).catch((Hm => {
          console.error("Failed to load the studio leaderboard", Hm), mm || wm(!0)
        })), () => {
          mm = !0
        }
      }), [tm, mH, HH, Vm, Wm, Am]);
      const UH = null !== (mm = null === Om || void 0 === Om ? void 0 : Om.results) && void 0 !== mm ? mm : null,
        dH = function(mm, Hm, Um) {
          const [xm, Am] = (0, dm.useState)({}), Dm = Um ? (null !== mm && void 0 !== mm ? mm : []).flatMap((mm => "firstPartyGame" === mm.type ? [(0, Pm.i)(mm.gameNameWithVariation, !0)] : [])).join(",") : "", Bm = (0, dm.useMemo)((() => "" === Dm ? [] : Dm.split(",")), [Dm]);
          return (0, dm.useEffect)((() => {
            if (0 === Bm.length) return void Am({});
            let mm = !1;
            return bm.d.getGamesByAnalyticsIds(Hm, Bm).then((Hm => {
              mm || Am(Hm)
            })).catch((mm => {
              console.error("Failed to load first party discoverability for the studio leaderboard", mm)
            })), () => {
              mm = !0
            }
          }), [Bm, Hm]), xm
        }(UH, Am, im),
        xH = null !== UH ? function(mm, Hm, Um, dm, xm) {
          return mm.map(((mm, Am) => {
            var Dm;
            const Lm = dm + Am + 1;
            if ("customGame" === mm.type) {
              const Hm = mm.preview,
                Um = (0, am.r)(Hm) ? Hm : null;
              return {
                key: Hm.schematicId,
                position: Lm,
                thumbnail: (0, Zm.jsx)(Rm.c, {
                  game: Hm
                }),
                name: Hm.name,
                owner: mm.owner,
                category: Hm.gameCategory,
                ccu: Hm.ccu,
                favourites: Hm.favourites,
                discoverability: Um,
                earnings: null !== Um ? (0, Bm.e)(Um) : null,
                url: (0, jm.x)((0, Pm.e)(Hm.schematicId))
              }
            }
            const Fm = mm.gameNameWithVariation,
              hm = (0, Pm.i)(Fm, !0);
            return {
              key: Fm,
              position: Lm,
              thumbnail: (0, Zm.jsx)(Xm.e, {
                game: Fm
              }),
              name: (0, jm.v)(Fm, xm),
              owner: null,
              category: (0, jm.j)(Fm),
              ccu: (0, qm.b)(Fm, Hm),
              favourites: null,
              discoverability: null !== (Dm = Um[hm]) && void 0 !== Dm ? Dm : null,
              earnings: null,
              url: (0, jm.x)(hm)
            }
          }))
        }(UH, um, dH, (Wm - 1) * nm, Um) : [],
        AH = !Gm && null === Om,
        DH = !AH && !Gm && 0 === xH.length,
        BH = null !== (Hm = null === Om || void 0 === Om ? void 0 : Om.totalPages) && void 0 !== Hm ? Hm : 1;
      return (0, Zm.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Zm.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Zm.jsx)("h1", {
            className: "StudioPageTitle",
            children: Um("studio:leaderboard")
          })
        }), (0, Zm.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!HH && (0, Zm.jsx)("div", {
            children: Um("studio:leaderboardBanner")
          }), HH && (0, Zm.jsx)("div", {
            children: Um("studio:leaderboardDormantBanner")
          }), (0, Zm.jsx)("div", {
            children: Um("studio:leaderboardMetricsBanner", {
              days: Dm.pb
            })
          })]
        }), im && (0, Zm.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Cm.map((mm => (0, Zm.jsx)(Nm.X, {
            active: ym === mm.scope,
            onClick: () => {
              Ym({
                scope: mm.scope,
                category: Vm,
                page: 1
              })
            },
            children: Um(mm.title)
          }, mm.scope)))
        }), (0, Zm.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Zm.jsx)(Nm.X, {
            active: null === Vm,
            onClick: () => {
              Ym({
                scope: ym,
                category: null,
                page: 1
              })
            },
            children: Um("studio:leaderboardAllCategories")
          }), Dm.ib.map((mm => (0, Zm.jsx)(Nm.X, {
            active: Vm === mm,
            onClick: () => {
              Ym({
                scope: ym,
                category: mm,
                page: 1
              })
            },
            children: (0, Dm.yb)(mm)
          }, mm)))]
        }), AH && (0, Zm.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Zm.jsx)(Mm.e, {})
        }), Gm && (0, Zm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Um("studio:failedToLoadLeaderboard")
        }), DH && (0, Zm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Um("studio:leaderboardEmpty")
        }), !AH && !Gm && !DH && (0, Zm.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Zm.jsx)(pm.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Um("general:game")
            }, {
              key: "owner",
              header: Um("general:owner")
            }, ...null === Vm ? [{
              key: "category",
              header: Um("general:category")
            }] : [], ...im ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Um("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Um("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Um("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Um("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Um("general:favourites")
            }],
            rows: xH,
            getRowKey: mm => mm.key,
            renderRow: mm => (0, Zm.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: Hm => {
                null === Hm.target.closest(`[${Im.e}]`) && xm(mm.url)
              },
              children: [(0, Zm.jsx)(Tm, {
                position: mm.position
              }), (0, Zm.jsx)("td", {
                children: (0, Zm.jsx)(Xm.i, {
                  thumbnail: mm.thumbnail,
                  name: mm.name,
                  ccu: HH ? null : mm.ccu
                })
              }), (0, Zm.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === mm.owner && "-", null !== mm.owner && (0, Zm.jsx)(lm.e, {
                  playerSocialPreview: mm.owner,
                  showLocation: !1
                })]
              }), null === Vm && (0, Zm.jsx)("td", {
                children: (0, Dm.yb)(mm.category)
              }), im && (0, Zm.jsx)(Sm, {
                discoverability: mm.discoverability
              }), (0, Zm.jsx)(em, {
                discoverability: mm.discoverability
              }), (0, Zm.jsx)(cm.e, {
                earnings: mm.earnings
              }), (0, Zm.jsx)("td", {
                children: null !== mm.favourites ? (0, Lm.K)(mm.favourites) : "-"
              })]
            })
          })
        }), !Gm && (0, Zm.jsx)(sm.c, {
          className: "AnimFadeIn",
          page: Wm,
          totalPages: BH,
          onSetPage: mm => {
            Ym({
              scope: ym,
              category: Vm,
              page: mm
            })
          }
        })]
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
  10385: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => hm,
      f: () => Fm,
      h: () => Lm
    });
    var dm = Um(10380),
      xm = Um(780),
      Am = Um(1471),
      Dm = Um(4911),
      Bm = Um(1822),
      Pm = Um(1361);

    function Lm(mm) {
      const Hm = (0, dm.d)(mm);
      return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
        minimumFractionDigits: Hm,
        maximumFractionDigits: Hm
      })
    }
    const Fm = [{
      id: "superGems",
      icon: (0, Pm.jsx)(Dm.g, {})
    }, {
      id: "memberCores",
      icon: (0, Pm.jsx)(Dm.c, {})
    }];

    function hm(mm) {
      let {
        earnings: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)();
      return null === Hm ? (0, Pm.jsx)("td", {
        children: "-"
      }) : (0, Pm.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Pm.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Lm(Hm.total)
        }), (0, Pm.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Fm.map((mm => {
            let {
              id: dm,
              icon: xm
            } = mm;
            const Am = Um(`creatorMonetise:earningsPerPlayer_${dm}`),
              Dm = Lm(Hm[dm]);
            return (0, Pm.jsx)(Bm.d, {
              tooltipInner: Am,
              hoverOnly: !0,
              children: (0, Pm.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Am}: ${Dm}`,
                children: [xm, Dm]
              })
            }, dm)
          }))
        })]
      })
    }
  },
  10193: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
      1: Um(10200),
      2: Um(10202),
      3: Um(10209)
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
  10380: (mm, Hm, Um) => {
    function dm(mm) {
      return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
    }

    function xm(mm) {
      const {
        earningsPerPlayer_total: Hm,
        earningsPerPlayer_superGems: Um,
        earningsPerPlayer_memberCores: dm
      } = mm;
      return void 0 === Hm || void 0 === Um || void 0 === dm ? null : {
        total: Hm,
        superGems: Um,
        memberCores: dm
      }
    }
    Um.d(Hm, {
      d: () => dm,
      e: () => xm
    })
  },
  8670: () => {},
  10200: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10202: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10209: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);