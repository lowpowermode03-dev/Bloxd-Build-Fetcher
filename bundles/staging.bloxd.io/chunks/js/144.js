export const id = 144;
export const ids = [144];
export const modules = {
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10510: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => QU
    });
    aU(8759);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(467),
      HU = aU(10506),
      sU = aU(1398),
      hU = aU(768),
      DU = aU(1395),
      vU = aU(1609),
      AU = aU(2056),
      nU = aU(7346),
      MU = aU(1482),
      KU = aU(8768),
      VU = aU(3450),
      bU = aU(3802),
      CU = aU(2018),
      rU = aU(7854),
      TU = aU(8772),
      fU = aU(2027),
      WU = aU(2071),
      qU = aU(7848),
      lU = aU(5347),
      RU = aU(10514),
      FU = aU(8774),
      PU = aU(10313),
      IU = aU(2097),
      ZU = aU(1455);
    const xU = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      zU = 25,
      BU = "scope",
      uU = "category",
      YU = "customGames";

    function NU(UU) {
      return dU.ib.includes(UU) ? UU : null
    }
    const LU = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function GU(UU, pU, aU, EU, cU) {
      return UU.map(((UU, XU) => {
        var dU;
        const hU = EU + XU + 1;
        if ("customGame" === UU.type) {
          const pU = UU.preview,
            aU = (0, nU.q)(pU) ? pU : null;
          return {
            key: pU.schematicId,
            position: hU,
            thumbnail: (0, ZU.jsx)(KU.c, {
              game: pU
            }),
            name: pU.name,
            owner: UU.owner,
            category: pU.gameCategory,
            ccu: pU.ccu,
            favourites: pU.favourites,
            discoverability: aU,
            earnings: null !== aU ? (0, HU.g)(aU) : null,
            url: (0, IU.t)((0, sU.d)(pU.schematicId))
          }
        }
        const DU = UU.gameNameWithVariation,
          vU = (0, sU.f)(DU, !0);
        return {
          key: DU,
          position: hU,
          thumbnail: (0, ZU.jsx)(FU.b, {
            game: DU
          }),
          name: (0, IU.q)(DU, cU),
          owner: null,
          category: (0, IU.i)(DU),
          ccu: (0, lU.e)(DU, pU),
          favourites: null,
          discoverability: null !== (dU = aU[vU]) && void 0 !== dU ? dU : null,
          earnings: null,
          url: (0, IU.t)(vU)
        }
      }))
    }

    function SU(UU, pU, aU) {
      const [cU, XU] = (0, EU.useState)({}), dU = aU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, sU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", HU = (0, EU.useMemo)((() => "" === dU ? [] : dU.split(",")), [dU]);
      return (0, EU.useEffect)((() => {
        if (0 === HU.length) return void XU({});
        let UU = !1;
        return AU.e.getGamesByAnalyticsIds(pU, HU).then((pU => {
          UU || XU(pU)
        })).catch((UU => {
          console.error("Failed to load first party discoverability for the studio leaderboard", UU)
        })), () => {
          UU = !0
        }
      }), [HU, pU]), cU
    }

    function iU(UU) {
      let {
        position: pU
      } = UU;
      const aU = PU.c[pU];
      return (0, ZU.jsxs)("td", {
        className: XU()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== aU,
          [`StudioLeaderboardTopPosition${pU}`]: void 0 !== aU
        }),
        children: [void 0 !== aU && (0, ZU.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: aU,
          alt: ""
        }), pU]
      })
    }

    function jU(UU) {
      let {
        discoverability: pU
      } = UU;
      const {
        playsPerDay: aU,
        avgPlaytimeMinutes: cU,
        retention: XU
      } = null === pU ? LU : (0, nU.i)(pU);
      return (0, ZU.jsxs)(EU.Fragment, {
        children: [(0, ZU.jsx)("td", {
          children: null !== aU ? (0, nU.c)(aU) : "-"
        }), (0, ZU.jsx)("td", {
          children: null !== cU ? (0, nU.d)(cU) : "-"
        }), (0, ZU.jsx)("td", {
          children: null !== XU ? (0, nU.h)(XU) : "-"
        })]
      })
    }

    function eU(UU) {
      let {
        discoverability: pU
      } = UU;
      return (0, ZU.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === pU || void 0 === pU ? void 0 : pU.engagementScore) ? (0, hU.H)(Math.round(pU.engagementScore)) : "-"
      })
    }

    function QU() {
      var UU, pU;
      const {
        t: aU
      } = (0, vU.J)(), cU = (0, WU.useNavigatePreserveSearch)(), {
        userContext: XU,
        isUserContextUpdating: HU
      } = (0, MU.d)(), sU = (0, lU.k)(), [nU, KU] = (0, qU.l)(), PU = (IU = nU.get(BU), xU.some((UU => UU.scope === IU)) ? IU : YU);
      var IU;
      const LU = NU(nU.get(uU)),
        QU = (0, qU.f)(nU.get(qU.e)),
        [tU, JU] = (0, EU.useState)(null),
        [yU, kU] = (0, EU.useState)(!1);

      function oU(UU) {
        KU((pU => {
          (0, qU.h)(pU, BU, UU.scope === YU ? null : UU.scope), (0, qU.h)(pU, uU, UU.category), (0, qU.i)(pU, UU.page)
        }))
      }
      const gU = !HU && XU.playerHasRank("developer"),
        mU = gU && "allGames" === PU,
        wU = gU && "dormantGames" === PU;
      (0, EU.useEffect)((() => {
        if (HU) return;
        let UU = !1;
        return JU(null), kU(!1), AU.e.getPublishedGamePreviews(XU, {
          searchQuery: null,
          pageNumber: QU,
          pageSize: zU,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== LU ? [LU] : [],
          upAndComing: !1,
          dormantGames: wU,
          sortByEngagementScore: !0,
          firstPartyGameNames: mU ? DU.e : void 0,
          includeOwners: !0
        }).then((pU => {
          UU || JU(pU)
        })).catch((pU => {
          console.error("Failed to load the studio leaderboard", pU), UU || kU(!0)
        })), () => {
          UU = !0
        }
      }), [HU, mU, wU, LU, QU, XU]);
      const OU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.results) && void 0 !== UU ? UU : null,
        Up = SU(OU, XU, gU),
        pp = null !== OU ? GU(OU, sU, Up, (QU - 1) * zU, aU) : [],
        ap = !yU && null === tU,
        Ep = !ap && !yU && 0 === pp.length,
        cp = null !== (pU = null === tU || void 0 === tU ? void 0 : tU.totalPages) && void 0 !== pU ? pU : 1;
      return (0, ZU.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, ZU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, ZU.jsx)("h1", {
            className: "StudioPageTitle",
            children: aU("studio:leaderboard")
          })
        }), (0, ZU.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!wU && (0, ZU.jsx)("div", {
            children: aU("studio:leaderboardBanner")
          }), wU && (0, ZU.jsx)("div", {
            children: aU("studio:leaderboardDormantBanner")
          }), (0, ZU.jsx)("div", {
            children: aU("studio:leaderboardMetricsBanner", {
              days: dU.sb
            })
          })]
        }), gU && (0, ZU.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: xU.map((UU => (0, ZU.jsx)(CU.V, {
            active: PU === UU.scope,
            onClick: () => {
              oU({
                scope: UU.scope,
                category: LU,
                page: 1
              })
            },
            children: aU(UU.title)
          }, UU.scope)))
        }), (0, ZU.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, ZU.jsx)(CU.V, {
            active: null === LU,
            onClick: () => {
              oU({
                scope: PU,
                category: null,
                page: 1
              })
            },
            children: aU("studio:leaderboardAllCategories")
          }), dU.ib.map((UU => (0, ZU.jsx)(CU.V, {
            active: LU === UU,
            onClick: () => {
              oU({
                scope: PU,
                category: UU,
                page: 1
              })
            },
            children: (0, dU.Cb)(UU)
          }, UU)))]
        }), ap && (0, ZU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ZU.jsx)(fU.c, {})
        }), yU && (0, ZU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aU("studio:failedToLoadLeaderboard")
        }), Ep && (0, ZU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aU("studio:leaderboardEmpty")
        }), !ap && !yU && !Ep && (0, ZU.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, ZU.jsx)(TU.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: aU("general:game")
            }, {
              key: "owner",
              header: aU("general:owner")
            }, ...null === LU ? [{
              key: "category",
              header: aU("general:category")
            }] : [], ...gU ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: aU("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: aU("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: aU("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: aU("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: aU("general:favourites")
            }],
            rows: pp,
            getRowKey: UU => UU.key,
            renderRow: UU => (0, ZU.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: pU => {
                null === pU.target.closest(`[${bU.h}]`) && cU(UU.url)
              },
              children: [(0, ZU.jsx)(iU, {
                position: UU.position
              }), (0, ZU.jsx)("td", {
                children: (0, ZU.jsx)(FU.d, {
                  thumbnail: UU.thumbnail,
                  name: UU.name,
                  ccu: wU ? null : UU.ccu
                })
              }), (0, ZU.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === UU.owner && "-", null !== UU.owner && (0, ZU.jsx)(VU.g, {
                  playerSocialPreview: UU.owner,
                  showLocation: !1
                })]
              }), null === LU && (0, ZU.jsx)("td", {
                children: (0, dU.Cb)(UU.category)
              }), gU && (0, ZU.jsx)(eU, {
                discoverability: UU.discoverability
              }), (0, ZU.jsx)(jU, {
                discoverability: UU.discoverability
              }), (0, ZU.jsx)(RU.e, {
                earnings: UU.earnings
              }), (0, ZU.jsx)("td", {
                children: null !== UU.favourites ? (0, hU.H)(UU.favourites) : "-"
              })]
            })
          })
        }), !yU && (0, ZU.jsx)(rU.b, {
          className: "AnimFadeIn",
          page: QU,
          totalPages: cp,
          onSetPage: UU => {
            oU({
              scope: PU,
              category: LU,
              page: UU
            })
          }
        })]
      })
    }
  },
  8774: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      d: () => hU
    });
    var EU = aU(768),
      cU = aU(1609),
      XU = aU(1906),
      dU = aU(2097),
      HU = aU(1455);

    function sU(UU) {
      let {
        ccu: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)(), dU = aU("studio:liveCcu", {
        players: (0, EU.H)(pU)
      });
      return (0, HU.jsx)(XU.g, {
        tooltipInner: dU,
        hoverOnly: !0,
        children: (0, HU.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": dU,
          children: (0, EU.H)(pU)
        })
      })
    }

    function hU(UU) {
      let {
        thumbnail: pU,
        name: aU,
        ccu: EU = null
      } = UU;
      return (0, HU.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, HU.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [pU, null !== EU && (0, HU.jsx)(sU, {
            ccu: EU
          })]
        }), (0, HU.jsx)("span", {
          className: "StudioTableGameName",
          children: aU
        })]
      })
    }

    function DU(UU) {
      let {
        game: pU
      } = UU;
      return (0, HU.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, dU.p)(pU),
        alt: ""
      })
    }
  },
  10514: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      g: () => DU,
      k: () => hU
    });
    var EU = aU(10506),
      cU = aU(768),
      XU = aU(1609),
      dU = aU(5038),
      HU = aU(1906),
      sU = aU(1455);

    function hU(UU) {
      const pU = (0, EU.c)(UU);
      return 0 === pU ? (0, cU.H)(Math.round(UU)) : UU.toLocaleString(void 0, {
        minimumFractionDigits: pU,
        maximumFractionDigits: pU
      })
    }
    const DU = [{
      id: "superGems",
      icon: (0, sU.jsx)(dU.n, {})
    }, {
      id: "memberCores",
      icon: (0, sU.jsx)(dU.f, {})
    }];

    function vU(UU) {
      let {
        earnings: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)();
      return null === pU ? (0, sU.jsx)("td", {
        children: "-"
      }) : (0, sU.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, sU.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: hU(pU.total)
        }), (0, sU.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: DU.map((UU => {
            let {
              id: EU,
              icon: cU
            } = UU;
            const XU = aU(`creatorMonetise:earningsPerPlayer_${EU}`),
              dU = hU(pU[EU]);
            return (0, sU.jsx)(HU.g, {
              tooltipInner: XU,
              hoverOnly: !0,
              children: (0, sU.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${XU}: ${dU}`,
                children: [cU, dU]
              })
            }, EU)
          }))
        })]
      })
    }
  },
  10313: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = {
      1: aU(10318),
      2: aU(10325),
      3: aU(10330)
    }
  },
  8772: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1455);

    function HU(UU) {
      let {
        columns: pU,
        rows: aU,
        getRowKey: cU,
        renderRow: HU,
        className: sU,
        style: hU
      } = UU;
      return (0, dU.jsxs)("table", {
        className: XU()("Table", sU),
        style: hU,
        children: [(0, dU.jsx)("thead", {
          children: (0, dU.jsx)("tr", {
            children: pU.map((UU => (0, dU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, dU.jsx)("tbody", {
          children: aU.map(((UU, pU) => (0, dU.jsx)(EU.Fragment, {
            children: HU(UU, pU)
          }, cU(UU))))
        })]
      })
    }
  },
  10506: (UU, pU, aU) => {
    function EU(UU) {
      return Math.round(10 * UU) >= 1e3 ? 0 : Math.round(100 * UU) < 100 ? 2 : 1
    }

    function cU(UU) {
      const {
        earningsPerPlayer_total: pU,
        earningsPerPlayer_superGems: aU,
        earningsPerPlayer_memberCores: EU
      } = UU;
      return void 0 === pU || void 0 === aU || void 0 === EU ? null : {
        total: pU,
        superGems: aU,
        memberCores: EU
      }
    }
    aU.d(pU, {
      c: () => EU,
      g: () => cU
    })
  },
  8759: () => {},
  10318: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10325: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10330: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);