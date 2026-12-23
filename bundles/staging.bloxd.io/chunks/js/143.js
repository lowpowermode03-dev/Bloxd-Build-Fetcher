export const id = 143;
export const ids = [143];
export const modules = {
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9711: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => WV
    });
    FV(7981);
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(481),
      KV = FV(9704),
      yV = FV(1387),
      IV = FV(786),
      dV = FV(1378),
      XV = FV(1565),
      MV = FV(2019),
      LV = FV(6581),
      jV = FV(1472),
      RV = FV(7988),
      eV = FV(4969),
      gV = FV(4973),
      YV = FV(1979),
      wV = FV(7064),
      oV = FV(7990),
      OV = FV(1988),
      tV = FV(2043),
      qV = FV(7061),
      AV = FV(4512),
      TV = FV(9716),
      cV = FV(7996),
      pV = FV(9531),
      aV = FV(2069),
      BV = FV(1444);
    const mV = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      DV = 25,
      CV = "scope",
      UV = "category",
      JV = "customGames";
    const EV = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function uV(VV) {
      let {
        position: GV
      } = VV;
      const FV = pV.e[GV];
      return (0, BV.jsxs)("td", {
        className: lV()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== FV,
          [`StudioLeaderboardTopPosition${GV}`]: void 0 !== FV
        }),
        children: [void 0 !== FV && (0, BV.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: FV,
          alt: ""
        }), GV]
      })
    }

    function rV(VV) {
      let {
        discoverability: GV
      } = VV;
      const {
        playsPerDay: FV,
        avgPlaytimeMinutes: iV,
        retention: lV
      } = null === GV ? EV : (0, LV.j)(GV);
      return (0, BV.jsxs)(kV.Fragment, {
        children: [(0, BV.jsx)("td", {
          children: null !== FV ? (0, LV.c)(FV) : "-"
        }), (0, BV.jsx)("td", {
          children: null !== iV ? (0, LV.e)(iV) : "-"
        }), (0, BV.jsx)("td", {
          children: null !== lV ? (0, LV.g)(lV) : "-"
        })]
      })
    }

    function ZV(VV) {
      let {
        discoverability: GV
      } = VV;
      return (0, BV.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === GV || void 0 === GV ? void 0 : GV.engagementScore) ? (0, IV.I)(Math.round(GV.engagementScore)) : "-"
      })
    }

    function WV() {
      var VV, GV;
      const {
        t: FV
      } = (0, XV.D)(), iV = (0, tV.useNavigatePreserveSearch)(), {
        userContext: lV,
        isUserContextUpdating: pV
      } = (0, jV.e)(), EV = (0, AV.i)(), [WV, vV] = (0, qV.n)(), SV = (PV = WV.get(CV), mV.some((VV => VV.scope === PV)) ? PV : JV);
      var PV;
      const HV = function(VV) {
          return fV.fb.includes(VV) ? VV : null
        }(WV.get(UV)),
        nV = (0, qV.e)(WV.get(qV.d)),
        [xV, sV] = (0, kV.useState)(null),
        [NV, zV] = (0, kV.useState)(!1);

      function bV(VV) {
        vV((GV => {
          (0, qV.h)(GV, CV, VV.scope === JV ? null : VV.scope), (0, qV.h)(GV, UV, VV.category), (0, qV.k)(GV, VV.page)
        }))
      }
      const hV = !pV && lV.playerHasRank("developer"),
        QV = hV && "allGames" === SV,
        VG = hV && "dormantGames" === SV;
      (0, kV.useEffect)((() => {
        if (pV) return;
        let VV = !1;
        return sV(null), zV(!1), MV.e.getPublishedGamePreviews(lV, {
          searchQuery: null,
          pageNumber: nV,
          pageSize: DV,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== HV ? [HV] : [],
          upAndComing: !1,
          dormantGames: VG,
          sortByEngagementScore: !0,
          firstPartyGameNames: QV ? dV.c : void 0,
          includeOwners: !0
        }).then((GV => {
          VV || sV(GV)
        })).catch((GV => {
          console.error("Failed to load the studio leaderboard", GV), VV || zV(!0)
        })), () => {
          VV = !0
        }
      }), [pV, QV, VG, HV, nV, lV]);
      const GG = null !== (VV = null === xV || void 0 === xV ? void 0 : xV.results) && void 0 !== VV ? VV : null,
        FG = function(VV, GV, FV) {
          const [iV, lV] = (0, kV.useState)({}), fV = FV ? (null !== VV && void 0 !== VV ? VV : []).flatMap((VV => "firstPartyGame" === VV.type ? [(0, yV.f)(VV.gameNameWithVariation, !0)] : [])).join(",") : "", KV = (0, kV.useMemo)((() => "" === fV ? [] : fV.split(",")), [fV]);
          return (0, kV.useEffect)((() => {
            if (0 === KV.length) return void lV({});
            let VV = !1;
            return MV.e.getGamesByAnalyticsIds(GV, KV).then((GV => {
              VV || lV(GV)
            })).catch((VV => {
              console.error("Failed to load first party discoverability for the studio leaderboard", VV)
            })), () => {
              VV = !0
            }
          }), [KV, GV]), iV
        }(GG, lV, hV),
        kG = null !== GG ? function(VV, GV, FV, kV, iV) {
          return VV.map(((VV, lV) => {
            var fV;
            const IV = kV + lV + 1;
            if ("customGame" === VV.type) {
              const GV = VV.preview,
                FV = (0, LV.m)(GV) ? GV : null;
              return {
                key: GV.schematicId,
                position: IV,
                thumbnail: (0, BV.jsx)(RV.d, {
                  game: GV
                }),
                name: GV.name,
                owner: VV.owner,
                category: GV.gameCategory,
                ccu: GV.ccu,
                favourites: GV.favourites,
                discoverability: FV,
                earnings: null !== FV ? (0, KV.c)(FV) : null,
                url: (0, aV.q)((0, yV.c)(GV.schematicId))
              }
            }
            const dV = VV.gameNameWithVariation,
              XV = (0, yV.f)(dV, !0);
            return {
              key: dV,
              position: IV,
              thumbnail: (0, BV.jsx)(cV.b, {
                game: dV
              }),
              name: (0, aV.n)(dV, iV),
              owner: null,
              category: (0, aV.g)(dV),
              ccu: (0, AV.d)(dV, GV),
              favourites: null,
              discoverability: null !== (fV = FV[XV]) && void 0 !== fV ? fV : null,
              earnings: null,
              url: (0, aV.q)(XV)
            }
          }))
        }(GG, EV, FG, (nV - 1) * DV, FV) : [],
        iG = !NV && null === xV,
        lG = !iG && !NV && 0 === kG.length,
        fG = null !== (GV = null === xV || void 0 === xV ? void 0 : xV.totalPages) && void 0 !== GV ? GV : 1;
      return (0, BV.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, BV.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, BV.jsx)("h1", {
            className: "StudioPageTitle",
            children: FV("studio:leaderboard")
          })
        }), (0, BV.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!VG && (0, BV.jsx)("div", {
            children: FV("studio:leaderboardBanner")
          }), VG && (0, BV.jsx)("div", {
            children: FV("studio:leaderboardDormantBanner")
          }), (0, BV.jsx)("div", {
            children: FV("studio:leaderboardMetricsBanner", {
              days: fV.ob
            })
          })]
        }), hV && (0, BV.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: mV.map((VV => (0, BV.jsx)(YV.W, {
            active: SV === VV.scope,
            onClick: () => {
              bV({
                scope: VV.scope,
                category: HV,
                page: 1
              })
            },
            children: FV(VV.title)
          }, VV.scope)))
        }), (0, BV.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, BV.jsx)(YV.W, {
            active: null === HV,
            onClick: () => {
              bV({
                scope: SV,
                category: null,
                page: 1
              })
            },
            children: FV("studio:leaderboardAllCategories")
          }), fV.fb.map((VV => (0, BV.jsx)(YV.W, {
            active: HV === VV,
            onClick: () => {
              bV({
                scope: SV,
                category: VV,
                page: 1
              })
            },
            children: (0, fV.zb)(VV)
          }, VV)))]
        }), iG && (0, BV.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, BV.jsx)(OV.c, {})
        }), NV && (0, BV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FV("studio:failedToLoadLeaderboard")
        }), lG && (0, BV.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FV("studio:leaderboardEmpty")
        }), !iG && !NV && !lG && (0, BV.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, BV.jsx)(oV.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: FV("general:game")
            }, {
              key: "owner",
              header: FV("general:owner")
            }, ...null === HV ? [{
              key: "category",
              header: FV("general:category")
            }] : [], ...hV ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: FV("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: FV("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: FV("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: FV("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: FV("general:favourites")
            }],
            rows: kG,
            getRowKey: VV => VV.key,
            renderRow: VV => (0, BV.jsxs)("tr", {
              onClick: GV => {
                null === GV.target.closest(`[${gV.f}]`) && iV(VV.url)
              },
              children: [(0, BV.jsx)(uV, {
                position: VV.position
              }), (0, BV.jsx)("td", {
                children: (0, BV.jsx)(cV.c, {
                  thumbnail: VV.thumbnail,
                  name: VV.name,
                  ccu: VG ? null : VV.ccu
                })
              }), (0, BV.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === VV.owner && "-", null !== VV.owner && (0, BV.jsx)(eV.f, {
                  playerSocialPreview: VV.owner,
                  showLocation: !1
                })]
              }), null === HV && (0, BV.jsx)("td", {
                children: (0, fV.zb)(VV.category)
              }), hV && (0, BV.jsx)(ZV, {
                discoverability: VV.discoverability
              }), (0, BV.jsx)(rV, {
                discoverability: VV.discoverability
              }), (0, BV.jsx)(TV.d, {
                earnings: VV.earnings
              }), (0, BV.jsx)("td", {
                children: null !== VV.favourites ? (0, IV.I)(VV.favourites) : "-"
              })]
            })
          })
        }), !NV && (0, BV.jsx)(wV.d, {
          className: "AnimFadeIn",
          page: nV,
          totalPages: fG,
          onSetPage: VV => {
            bV({
              scope: SV,
              category: HV,
              page: VV
            })
          }
        })]
      })
    }
  },
  7996: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => IV
    });
    var kV = FV(786),
      iV = FV(1565),
      lV = FV(1878),
      fV = FV(2069),
      KV = FV(1444);

    function yV(VV) {
      let {
        ccu: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)(), fV = FV("studio:liveCcu", {
        players: (0, kV.I)(GV)
      });
      return (0, KV.jsx)(lV.i, {
        tooltipInner: fV,
        hoverOnly: !0,
        children: (0, KV.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": fV,
          children: (0, kV.I)(GV)
        })
      })
    }

    function IV(VV) {
      let {
        thumbnail: GV,
        name: FV,
        ccu: kV = null
      } = VV;
      return (0, KV.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, KV.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [GV, null !== kV && (0, KV.jsx)(yV, {
            ccu: kV
          })]
        }), (0, KV.jsx)("span", {
          className: "StudioTableGameName",
          children: FV
        })]
      })
    }

    function dV(VV) {
      let {
        game: GV
      } = VV;
      return (0, KV.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, fV.j)(GV),
        alt: ""
      })
    }
  },
  9716: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV,
      f: () => dV,
      j: () => IV
    });
    var kV = FV(9704),
      iV = FV(786),
      lV = FV(1565),
      fV = FV(4260),
      KV = FV(1878),
      yV = FV(1444);

    function IV(VV) {
      const GV = (0, kV.b)(VV);
      return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
        minimumFractionDigits: GV,
        maximumFractionDigits: GV
      })
    }
    const dV = [{
      id: "superGems",
      icon: (0, yV.jsx)(fV.l, {})
    }, {
      id: "memberCores",
      icon: (0, yV.jsx)(fV.i, {})
    }];

    function XV(VV) {
      let {
        earnings: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)();
      return null === GV ? (0, yV.jsx)("td", {
        children: "-"
      }) : (0, yV.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, yV.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: IV(GV.total)
        }), (0, yV.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: dV.map((VV => {
            let {
              id: kV,
              icon: iV
            } = VV;
            const lV = FV(`creatorMonetise:earningsPerPlayer_${kV}`),
              fV = IV(GV[kV]);
            return (0, yV.jsx)(KV.i, {
              tooltipInner: lV,
              hoverOnly: !0,
              children: (0, yV.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${lV}: ${fV}`,
                children: [iV, fV]
              })
            }, kV)
          }))
        })]
      })
    }
  },
  9531: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = {
      1: FV(9538),
      2: FV(9547),
      3: FV(9550)
    }
  },
  7990: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1444);

    function KV(VV) {
      let {
        columns: GV,
        rows: FV,
        getRowKey: iV,
        renderRow: KV,
        className: yV,
        style: IV
      } = VV;
      return (0, fV.jsxs)("table", {
        className: lV()("Table", yV),
        style: IV,
        children: [(0, fV.jsx)("thead", {
          children: (0, fV.jsx)("tr", {
            children: GV.map((VV => (0, fV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, fV.jsx)("tbody", {
          children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
            children: KV(VV, GV)
          }, iV(VV))))
        })]
      })
    }
  },
  9704: (VV, GV, FV) => {
    function kV(VV) {
      return Math.round(10 * VV) >= 1e3 ? 0 : Math.round(100 * VV) < 100 ? 2 : 1
    }

    function iV(VV) {
      const {
        earningsPerPlayer_total: GV,
        earningsPerPlayer_superGems: FV,
        earningsPerPlayer_memberCores: kV
      } = VV;
      return void 0 === GV || void 0 === FV || void 0 === kV ? null : {
        total: GV,
        superGems: FV,
        memberCores: kV
      }
    }
    FV.d(GV, {
      b: () => kV,
      c: () => iV
    })
  },
  7981: () => {},
  9538: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9547: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9550: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);