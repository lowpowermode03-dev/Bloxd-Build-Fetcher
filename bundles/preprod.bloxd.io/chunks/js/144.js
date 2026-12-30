export const id = 144;
export const ids = [144];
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
  10343: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => pm
    });
    Qm(8625);
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(454),
      gm = Qm(10335),
      Ym = Qm(1319),
      cm = Qm(715),
      Km = Qm(1312),
      ym = Qm(1469),
      em = Qm(1994),
      Fm = Qm(7186),
      bm = Qm(1394),
      Vm = Qm(8632),
      Dm = Qm(3392),
      um = Qm(3780),
      Pm = Qm(1934),
      tm = Qm(7715),
      Jm = Qm(8636),
      Am = Qm(1949),
      Zm = Qm(2007),
      km = Qm(7712),
      om = Qm(5298),
      Sm = Qm(10351),
      Tm = Qm(8645),
      rm = Qm(10123),
      dm = Qm(2033),
      sm = Qm(1375);
    const Gm = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      fm = 25,
      hm = "scope",
      Um = "category",
      Nm = "customGames";
    const wm = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function Im(mm) {
      let {
        position: xm
      } = mm;
      const Qm = rm.b[xm];
      return (0, sm.jsxs)("td", {
        className: Om()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Qm,
          [`StudioLeaderboardTopPosition${xm}`]: void 0 !== Qm
        }),
        children: [void 0 !== Qm && (0, sm.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Qm,
          alt: ""
        }), xm]
      })
    }

    function Em(mm) {
      let {
        discoverability: xm
      } = mm;
      const {
        playsPerDay: Qm,
        avgPlaytimeMinutes: Xm,
        retention: Om
      } = null === xm ? wm : (0, Fm.m)(xm);
      return (0, sm.jsxs)(am.Fragment, {
        children: [(0, sm.jsx)("td", {
          children: null !== Qm ? (0, Fm.d)(Qm) : "-"
        }), (0, sm.jsx)("td", {
          children: null !== Xm ? (0, Fm.f)(Xm) : "-"
        }), (0, sm.jsx)("td", {
          children: null !== Om ? (0, Fm.j)(Om) : "-"
        })]
      })
    }

    function Bm(mm) {
      let {
        discoverability: xm
      } = mm;
      return (0, sm.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === xm || void 0 === xm ? void 0 : xm.engagementScore) ? (0, cm.E)(Math.round(xm.engagementScore)) : "-"
      })
    }

    function pm() {
      var mm, xm;
      const {
        t: Qm
      } = (0, ym.A)(), Xm = (0, Zm.useNavigatePreserveSearch)(), {
        userContext: Om,
        isUserContextUpdating: rm
      } = (0, bm.d)(), wm = (0, om.k)(), [pm, lm] = (0, km.p)(), Mm = (im = pm.get(hm), Gm.some((mm => mm.scope === im)) ? im : Nm);
      var im;
      const Wm = function(mm) {
          return nm.hb.includes(mm) ? mm : null
        }(pm.get(Um)),
        jm = (0, km.h)(pm.get(km.e)),
        [qm, zm] = (0, am.useState)(null),
        [Lm, Cm] = (0, am.useState)(!1);

      function Rm(mm) {
        lm((xm => {
          (0, km.j)(xm, hm, mm.scope === Nm ? null : mm.scope), (0, km.j)(xm, Um, mm.category), (0, km.m)(xm, mm.page)
        }))
      }
      const Hm = !rm && Om.playerHasRank("developer"),
        mx = Hm && "allGames" === Mm,
        xx = Hm && "dormantGames" === Mm;
      (0, am.useEffect)((() => {
        if (rm) return;
        let mm = !1;
        return zm(null), Cm(!1), em.b.getPublishedGamePreviews(Om, {
          searchQuery: null,
          pageNumber: jm,
          pageSize: fm,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Wm ? [Wm] : [],
          upAndComing: !1,
          dormantGames: xx,
          sortByEngagementScore: !0,
          firstPartyGameNames: mx ? Km.d : void 0,
          includeOwners: !0
        }).then((xm => {
          mm || zm(xm)
        })).catch((xm => {
          console.error("Failed to load the studio leaderboard", xm), mm || Cm(!0)
        })), () => {
          mm = !0
        }
      }), [rm, mx, xx, Wm, jm, Om]);
      const Qx = null !== (mm = null === qm || void 0 === qm ? void 0 : qm.results) && void 0 !== mm ? mm : null,
        ax = function(mm, xm, Qm) {
          const [Xm, Om] = (0, am.useState)({}), nm = Qm ? (null !== mm && void 0 !== mm ? mm : []).flatMap((mm => "firstPartyGame" === mm.type ? [(0, Ym.h)(mm.gameNameWithVariation, !0)] : [])).join(",") : "", gm = (0, am.useMemo)((() => "" === nm ? [] : nm.split(",")), [nm]);
          return (0, am.useEffect)((() => {
            if (0 === gm.length) return void Om({});
            let mm = !1;
            return em.b.getGamesByAnalyticsIds(xm, gm).then((xm => {
              mm || Om(xm)
            })).catch((mm => {
              console.error("Failed to load first party discoverability for the studio leaderboard", mm)
            })), () => {
              mm = !0
            }
          }), [gm, xm]), Xm
        }(Qx, Om, Hm),
        Xx = null !== Qx ? function(mm, xm, Qm, am, Xm) {
          return mm.map(((mm, Om) => {
            var nm;
            const cm = am + Om + 1;
            if ("customGame" === mm.type) {
              const xm = mm.preview,
                Qm = (0, Fm.r)(xm) ? xm : null;
              return {
                key: xm.schematicId,
                position: cm,
                thumbnail: (0, sm.jsx)(Vm.c, {
                  game: xm
                }),
                name: xm.name,
                owner: mm.owner,
                category: xm.gameCategory,
                ccu: xm.ccu,
                favourites: xm.favourites,
                discoverability: Qm,
                earnings: null !== Qm ? (0, gm.h)(Qm) : null,
                url: (0, dm.s)((0, Ym.e)(xm.schematicId))
              }
            }
            const Km = mm.gameNameWithVariation,
              ym = (0, Ym.h)(Km, !0);
            return {
              key: Km,
              position: cm,
              thumbnail: (0, sm.jsx)(Tm.c, {
                game: Km
              }),
              name: (0, dm.q)(Km, Xm),
              owner: null,
              category: (0, dm.h)(Km),
              ccu: (0, om.b)(Km, xm),
              favourites: null,
              discoverability: null !== (nm = Qm[ym]) && void 0 !== nm ? nm : null,
              earnings: null,
              url: (0, dm.s)(ym)
            }
          }))
        }(Qx, wm, ax, (jm - 1) * fm, Qm) : [],
        Ox = !Lm && null === qm,
        nx = !Ox && !Lm && 0 === Xx.length,
        gx = null !== (xm = null === qm || void 0 === qm ? void 0 : qm.totalPages) && void 0 !== xm ? xm : 1;
      return (0, sm.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, sm.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, sm.jsx)("h1", {
            className: "StudioPageTitle",
            children: Qm("studio:leaderboard")
          })
        }), (0, sm.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!xx && (0, sm.jsx)("div", {
            children: Qm("studio:leaderboardBanner")
          }), xx && (0, sm.jsx)("div", {
            children: Qm("studio:leaderboardDormantBanner")
          }), (0, sm.jsx)("div", {
            children: Qm("studio:leaderboardMetricsBanner", {
              days: nm.qb
            })
          })]
        }), Hm && (0, sm.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Gm.map((mm => (0, sm.jsx)(Pm._, {
            active: Mm === mm.scope,
            onClick: () => {
              Rm({
                scope: mm.scope,
                category: Wm,
                page: 1
              })
            },
            children: Qm(mm.title)
          }, mm.scope)))
        }), (0, sm.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, sm.jsx)(Pm._, {
            active: null === Wm,
            onClick: () => {
              Rm({
                scope: Mm,
                category: null,
                page: 1
              })
            },
            children: Qm("studio:leaderboardAllCategories")
          }), nm.hb.map((mm => (0, sm.jsx)(Pm._, {
            active: Wm === mm,
            onClick: () => {
              Rm({
                scope: Mm,
                category: mm,
                page: 1
              })
            },
            children: (0, nm.yb)(mm)
          }, mm)))]
        }), Ox && (0, sm.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, sm.jsx)(Am.c, {})
        }), Lm && (0, sm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Qm("studio:failedToLoadLeaderboard")
        }), nx && (0, sm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Qm("studio:leaderboardEmpty")
        }), !Ox && !Lm && !nx && (0, sm.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, sm.jsx)(Jm.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Qm("general:game")
            }, {
              key: "owner",
              header: Qm("general:owner")
            }, ...null === Wm ? [{
              key: "category",
              header: Qm("general:category")
            }] : [], ...Hm ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Qm("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Qm("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Qm("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Qm("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Qm("general:favourites")
            }],
            rows: Xx,
            getRowKey: mm => mm.key,
            renderRow: mm => (0, sm.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: xm => {
                null === xm.target.closest(`[${um.f}]`) && Xm(mm.url)
              },
              children: [(0, sm.jsx)(Im, {
                position: mm.position
              }), (0, sm.jsx)("td", {
                children: (0, sm.jsx)(Tm.f, {
                  thumbnail: mm.thumbnail,
                  name: mm.name,
                  ccu: xx ? null : mm.ccu
                })
              }), (0, sm.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === mm.owner && "-", null !== mm.owner && (0, sm.jsx)(Dm.f, {
                  playerSocialPreview: mm.owner,
                  showLocation: !1
                })]
              }), null === Wm && (0, sm.jsx)("td", {
                children: (0, nm.yb)(mm.category)
              }), Hm && (0, sm.jsx)(Bm, {
                discoverability: mm.discoverability
              }), (0, sm.jsx)(Em, {
                discoverability: mm.discoverability
              }), (0, sm.jsx)(Sm.c, {
                earnings: mm.earnings
              }), (0, sm.jsx)("td", {
                children: null !== mm.favourites ? (0, cm.E)(mm.favourites) : "-"
              })]
            })
          })
        }), !Lm && (0, sm.jsx)(tm.d, {
          className: "AnimFadeIn",
          page: jm,
          totalPages: gx,
          onSetPage: mm => {
            Rm({
              scope: Mm,
              category: Wm,
              page: mm
            })
          }
        })]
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
  10351: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      g: () => Km,
      i: () => cm
    });
    var am = Qm(10335),
      Xm = Qm(715),
      Om = Qm(1469),
      nm = Qm(4998),
      gm = Qm(1809),
      Ym = Qm(1375);

    function cm(mm) {
      const xm = (0, am.e)(mm);
      return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
        minimumFractionDigits: xm,
        maximumFractionDigits: xm
      })
    }
    const Km = [{
      id: "superGems",
      icon: (0, Ym.jsx)(nm.l, {})
    }, {
      id: "memberCores",
      icon: (0, Ym.jsx)(nm.g, {})
    }];

    function ym(mm) {
      let {
        earnings: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)();
      return null === xm ? (0, Ym.jsx)("td", {
        children: "-"
      }) : (0, Ym.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Ym.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: cm(xm.total)
        }), (0, Ym.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Km.map((mm => {
            let {
              id: am,
              icon: Xm
            } = mm;
            const Om = Qm(`creatorMonetise:earningsPerPlayer_${am}`),
              nm = cm(xm[am]);
            return (0, Ym.jsx)(gm.g, {
              tooltipInner: Om,
              hoverOnly: !0,
              children: (0, Ym.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${Om}: ${nm}`,
                children: [Xm, nm]
              })
            }, am)
          }))
        })]
      })
    }
  },
  10123: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = {
      1: Qm(10127),
      2: Qm(10129),
      3: Qm(10137)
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
  10335: (mm, xm, Qm) => {
    function am(mm) {
      return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
    }

    function Xm(mm) {
      const {
        earningsPerPlayer_total: xm,
        earningsPerPlayer_superGems: Qm,
        earningsPerPlayer_memberCores: am
      } = mm;
      return void 0 === xm || void 0 === Qm || void 0 === am ? null : {
        total: xm,
        superGems: Qm,
        memberCores: am
      }
    }
    Qm.d(xm, {
      e: () => am,
      h: () => Xm
    })
  },
  8625: () => {},
  10127: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10129: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10137: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);