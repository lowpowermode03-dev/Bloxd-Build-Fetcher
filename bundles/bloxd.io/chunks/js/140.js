export const id = 140;
export const ids = [140];
export const modules = {
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9645: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => xE
    });
    XE(7955);
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(452),
      UE = XE(1362),
      DE = XE(441),
      qE = XE(1353),
      CE = XE(1530),
      IE = XE(2032),
      cE = XE(6577),
      LE = XE(1441),
      ME = XE(7961),
      eE = XE(4915),
      AE = XE(1991),
      PE = XE(7062),
      oE = XE(7970),
      JE = XE(2001),
      TE = XE(2050),
      yE = XE(7054),
      bE = XE(4456),
      HE = XE(7977),
      hE = XE(9493),
      jE = XE(2071),
      zE = XE(1412);
    const QE = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      SE = 25,
      iE = "scope",
      sE = "category",
      RE = "customGames";
    const BE = 7,
      fE = {
        playsPerDay: null,
        avgPlaytimeMinutes: null,
        retention: null
      };

    function KE(EE) {
      let {
        position: mE
      } = EE;
      const XE = hE.c[mE];
      return (0, zE.jsxs)("td", {
        className: pE()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== XE,
          [`StudioLeaderboardTopPosition${mE}`]: void 0 !== XE
        }),
        children: [void 0 !== XE && (0, zE.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: XE,
          alt: ""
        }), mE]
      })
    }

    function gE(EE) {
      let {
        discoverability: mE
      } = EE;
      const {
        playsPerDay: XE,
        avgPlaytimeMinutes: OE,
        retention: pE
      } = null === mE ? fE : (0, cE.h)(mE);
      return (0, zE.jsxs)(uE.Fragment, {
        children: [(0, zE.jsx)("td", {
          children: null !== XE ? (0, cE.b)(XE) : "-"
        }), (0, zE.jsx)("td", {
          children: null !== OE ? (0, cE.e)(OE) : "-"
        }), (0, zE.jsx)("td", {
          children: null !== pE ? (0, cE.f)(pE) : "-"
        })]
      })
    }

    function WE(EE) {
      let {
        discoverability: mE
      } = EE;
      return (0, zE.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === mE || void 0 === mE ? void 0 : mE.engagementScore) ? (0, DE.F)(Math.round(mE.engagementScore)) : "-"
      })
    }

    function xE() {
      var EE, mE;
      const {
        t: XE
      } = (0, CE.F)(), OE = (0, TE.useNavigatePreserveSearch)(), {
        userContext: pE,
        isUserContextUpdating: hE
      } = (0, LE.d)(), fE = (0, bE.r)(), [xE, NE] = (0, yE.l)(), FE = (wE = xE.get(iE), QE.some((EE => EE.scope === wE)) ? wE : RE);
      var wE;
      const GE = function(EE) {
          return lE.kb.includes(EE) ? EE : null
        }(xE.get(sE)),
        vE = (0, yE.e)(xE.get(yE.b)),
        [nE, VE] = (0, uE.useState)(null),
        [YE, kE] = (0, uE.useState)(!1);

      function rE(EE) {
        NE((mE => {
          (0, yE.f)(mE, iE, EE.scope === RE ? null : EE.scope), (0, yE.f)(mE, sE, EE.category), (0, yE.i)(mE, EE.page)
        }))
      }
      const ZE = !hE && pE.playerHasRank("developer"),
        dE = ZE && "allGames" === FE,
        aE = ZE && "dormantGames" === FE;
      (0, uE.useEffect)((() => {
        if (hE) return;
        let EE = !1;
        return VE(null), kE(!1), IE.b.getPublishedGamePreviews(pE, {
          searchQuery: null,
          pageNumber: vE,
          pageSize: SE,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== GE ? [GE] : [],
          upAndComing: !1,
          dormantGames: aE,
          sortByEngagementScore: !0,
          firstPartyGameNames: dE ? qE.c : void 0,
          includeOwners: !0
        }).then((mE => {
          EE || VE(mE)
        })).catch((mE => {
          console.error("Failed to load the studio leaderboard", mE), EE || kE(!0)
        })), () => {
          EE = !0
        }
      }), [hE, dE, aE, GE, vE, pE]);
      const tE = null !== (EE = null === nE || void 0 === nE ? void 0 : nE.results) && void 0 !== EE ? EE : null,
        Em = function(EE, mE, XE) {
          const [OE, pE] = (0, uE.useState)({}), lE = XE ? (null !== EE && void 0 !== EE ? EE : []).flatMap((EE => "firstPartyGame" === EE.type ? [(0, UE.g)(EE.gameNameWithVariation, !0)] : [])).join(",") : "", DE = (0, uE.useMemo)((() => "" === lE ? [] : lE.split(",")), [lE]);
          return (0, uE.useEffect)((() => {
            if (0 === DE.length) return void pE({});
            let EE = !1;
            return IE.b.getGamesByAnalyticsIds(mE, DE).then((mE => {
              EE || pE(mE)
            })).catch((EE => {
              console.error("Failed to load first party discoverability for the studio leaderboard", EE)
            })), () => {
              EE = !0
            }
          }), [DE, mE]), OE
        }(tE, pE, ZE),
        mm = null !== tE ? function(EE, mE, XE, uE, OE) {
          return EE.map(((EE, pE) => {
            var lE;
            const DE = uE + pE + 1;
            if ("customGame" === EE.type) {
              const mE = EE.preview;
              return {
                key: mE.schematicId,
                position: DE,
                thumbnail: (0, zE.jsx)(ME.c, {
                  game: mE
                }),
                name: mE.name,
                owner: EE.owner,
                category: mE.gameCategory,
                ccu: mE.ccu,
                favourites: mE.favourites,
                discoverability: (0, cE.j)(mE) ? mE : null,
                url: (0, jE.r)((0, UE.d)(mE.schematicId))
              }
            }
            const qE = EE.gameNameWithVariation,
              CE = (0, UE.g)(qE, !0);
            return {
              key: qE,
              position: DE,
              thumbnail: (0, zE.jsx)(HE.b, {
                game: qE
              }),
              name: (0, jE.p)(qE, OE),
              owner: null,
              category: (0, jE.h)(qE),
              ccu: (0, bE.c)(qE, mE),
              favourites: null,
              discoverability: null !== (lE = XE[CE]) && void 0 !== lE ? lE : null,
              url: (0, jE.r)(CE)
            }
          }))
        }(tE, fE, Em, (vE - 1) * SE, XE) : [],
        Xm = !YE && null === nE,
        um = !Xm && !YE && 0 === mm.length,
        Om = null !== (mE = null === nE || void 0 === nE ? void 0 : nE.totalPages) && void 0 !== mE ? mE : 1;
      return (0, zE.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, zE.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, zE.jsx)("h1", {
            className: "StudioPageTitle",
            children: XE("studio:leaderboard")
          })
        }), (0, zE.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!aE && (0, zE.jsx)("div", {
            children: XE("studio:leaderboardBanner")
          }), aE && (0, zE.jsx)("div", {
            children: XE("studio:leaderboardDormantBanner")
          }), (0, zE.jsx)("div", {
            children: XE("studio:leaderboardMetricsBanner", {
              days: BE
            })
          })]
        }), ZE && (0, zE.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: QE.map((EE => (0, zE.jsx)(AE.V, {
            active: FE === EE.scope,
            onClick: () => {
              rE({
                scope: EE.scope,
                category: GE,
                page: 1
              })
            },
            children: XE(EE.title)
          }, EE.scope)))
        }), (0, zE.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, zE.jsx)(AE.V, {
            active: null === GE,
            onClick: () => {
              rE({
                scope: FE,
                category: null,
                page: 1
              })
            },
            children: XE("studio:leaderboardAllCategories")
          }), lE.kb.map((EE => (0, zE.jsx)(AE.V, {
            active: GE === EE,
            onClick: () => {
              rE({
                scope: FE,
                category: EE,
                page: 1
              })
            },
            children: (0, lE.Bb)(EE)
          }, EE)))]
        }), Xm && (0, zE.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, zE.jsx)(JE.b, {})
        }), YE && (0, zE.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: XE("studio:failedToLoadLeaderboard")
        }), um && (0, zE.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: XE("studio:leaderboardEmpty")
        }), !Xm && !YE && !um && (0, zE.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, zE.jsx)(oE.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: XE("general:game")
            }, {
              key: "owner",
              header: XE("general:owner")
            }, ...null === GE ? [{
              key: "category",
              header: XE("general:category")
            }] : [], ...ZE ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: XE("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: XE("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: XE("studio:leaderboardSessionsPerPlayer")
            }, ...aE ? [] : [{
              key: "ccu",
              header: XE("studio:metricCcu")
            }], {
              key: "favourites",
              header: XE("general:favourites")
            }],
            rows: mm,
            getRowKey: EE => EE.key,
            renderRow: EE => (0, zE.jsxs)("tr", {
              onClick: () => {
                OE(EE.url)
              },
              children: [(0, zE.jsx)(KE, {
                position: EE.position
              }), (0, zE.jsx)("td", {
                children: (0, zE.jsx)(HE.e, {
                  thumbnail: EE.thumbnail,
                  name: EE.name
                })
              }), (0, zE.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === EE.owner && "-", null !== EE.owner && (0, zE.jsx)(eE.h, {
                  playerSocialPreview: EE.owner,
                  showLocation: !1,
                  opensProfileCard: !1
                })]
              }), null === GE && (0, zE.jsx)("td", {
                children: (0, lE.Bb)(EE.category)
              }), ZE && (0, zE.jsx)(WE, {
                discoverability: EE.discoverability
              }), (0, zE.jsx)(gE, {
                discoverability: EE.discoverability
              }), !aE && (0, zE.jsx)("td", {
                children: null !== EE.ccu ? (0, DE.F)(EE.ccu) : "-"
              }), (0, zE.jsx)("td", {
                children: null !== EE.favourites ? (0, DE.F)(EE.favourites) : "-"
              })]
            })
          })
        }), !YE && (0, zE.jsx)(PE.b, {
          className: "AnimFadeIn",
          page: vE,
          totalPages: Om,
          onSetPage: EE => {
            rE({
              scope: FE,
              category: GE,
              page: EE
            })
          }
        })]
      })
    }
  },
  7977: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      e: () => pE
    });
    var uE = XE(2071),
      OE = XE(1412);

    function pE(EE) {
      let {
        thumbnail: mE,
        name: XE
      } = EE;
      return (0, OE.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, OE.jsx)("div", {
          className: "StudioTableThumbnail",
          children: mE
        }), (0, OE.jsx)("span", {
          className: "StudioTableGameName",
          children: XE
        })]
      })
    }

    function lE(EE) {
      let {
        game: mE
      } = EE;
      return (0, OE.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, uE.o)(mE),
        alt: ""
      })
    }
  },
  9493: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
      1: XE(9496),
      2: XE(9499),
      3: XE(9503)
    }
  },
  7970: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1412);

    function UE(EE) {
      let {
        columns: mE,
        rows: XE,
        getRowKey: OE,
        renderRow: UE,
        className: DE
      } = EE;
      return (0, lE.jsxs)("table", {
        className: pE()("Table", DE),
        children: [(0, lE.jsx)("thead", {
          children: (0, lE.jsx)("tr", {
            children: mE.map((EE => (0, lE.jsx)("th", {
              children: EE.header
            }, EE.key)))
          })
        }), (0, lE.jsx)("tbody", {
          children: XE.map(((EE, mE) => (0, lE.jsx)(uE.Fragment, {
            children: UE(EE, mE)
          }, OE(EE))))
        })]
      })
    }
  },
  7955: () => {},
  9496: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9499: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9503: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);