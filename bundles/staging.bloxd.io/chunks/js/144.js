export const id = 144;
export const ids = [144];
export const modules = {
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10424: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => xD
    });
    aD(8675);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(442),
      vD = aD(10419),
      nD = aD(1366),
      sD = aD(715),
      ID = aD(1357),
      uD = aD(1522),
      yD = aD(2062),
      SD = aD(7258),
      CD = aD(1454),
      FD = aD(8683),
      jD = aD(3401),
      VD = aD(3788),
      eD = aD(2012),
      bD = aD(7755),
      WD = aD(8689),
      wD = aD(2025),
      MD = aD(2079),
      AD = aD(7748),
      PD = aD(5210),
      ND = aD(10429),
      GD = aD(8691),
      tD = aD(10230),
      KD = aD(2108),
      HD = aD(1435);
    const QD = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      rD = 25,
      qD = "scope",
      BD = "category",
      JD = "customGames";
    const RD = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function XD(DD) {
      let {
        position: ED
      } = DD;
      const aD = tD.e[ED];
      return (0, HD.jsxs)("td", {
        className: kD()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== aD,
          [`StudioLeaderboardTopPosition${ED}`]: void 0 !== aD
        }),
        children: [void 0 !== aD && (0, HD.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: aD,
          alt: ""
        }), ED]
      })
    }

    function oD(DD) {
      let {
        discoverability: ED
      } = DD;
      const {
        playsPerDay: aD,
        avgPlaytimeMinutes: mD,
        retention: kD
      } = null === ED ? RD : (0, SD.j)(ED);
      return (0, HD.jsxs)(cD.Fragment, {
        children: [(0, HD.jsx)("td", {
          children: null !== aD ? (0, SD.c)(aD) : "-"
        }), (0, HD.jsx)("td", {
          children: null !== mD ? (0, SD.f)(mD) : "-"
        }), (0, HD.jsx)("td", {
          children: null !== kD ? (0, SD.i)(kD) : "-"
        })]
      })
    }

    function LD(DD) {
      let {
        discoverability: ED
      } = DD;
      return (0, HD.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === ED || void 0 === ED ? void 0 : ED.engagementScore) ? (0, sD.I)(Math.round(ED.engagementScore)) : "-"
      })
    }

    function xD() {
      var DD, ED;
      const {
        t: aD
      } = (0, uD.H)(), mD = (0, MD.useNavigatePreserveSearch)(), {
        userContext: kD,
        isUserContextUpdating: tD
      } = (0, CD.d)(), RD = (0, PD.o)(), [xD, iD] = (0, AD.m)(), zD = (fD = xD.get(qD), QD.some((DD => DD.scope === fD)) ? fD : JD);
      var fD;
      const lD = function(DD) {
          return TD.ab.includes(DD) ? DD : null
        }(xD.get(BD)),
        hD = (0, AD.h)(xD.get(AD.e)),
        [YD, UD] = (0, cD.useState)(null),
        [pD, gD] = (0, cD.useState)(!1);

      function ZD(DD) {
        iD((ED => {
          (0, AD.i)(ED, qD, DD.scope === JD ? null : DD.scope), (0, AD.i)(ED, BD, DD.category), (0, AD.k)(ED, DD.page)
        }))
      }
      const OD = !tD && kD.playerHasRank("developer"),
        dD = OD && "allGames" === zD,
        DE = OD && "dormantGames" === zD;
      (0, cD.useEffect)((() => {
        if (tD) return;
        let DD = !1;
        return UD(null), gD(!1), yD.b.getPublishedGamePreviews(kD, {
          searchQuery: null,
          pageNumber: hD,
          pageSize: rD,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== lD ? [lD] : [],
          upAndComing: !1,
          dormantGames: DE,
          sortByEngagementScore: !0,
          firstPartyGameNames: dD ? ID.b : void 0,
          includeOwners: !0
        }).then((ED => {
          DD || UD(ED)
        })).catch((ED => {
          console.error("Failed to load the studio leaderboard", ED), DD || gD(!0)
        })), () => {
          DD = !0
        }
      }), [tD, dD, DE, lD, hD, kD]);
      const EE = null !== (DD = null === YD || void 0 === YD ? void 0 : YD.results) && void 0 !== DD ? DD : null,
        aE = function(DD, ED, aD) {
          const [mD, kD] = (0, cD.useState)({}), TD = aD ? (null !== DD && void 0 !== DD ? DD : []).flatMap((DD => "firstPartyGame" === DD.type ? [(0, nD.f)(DD.gameNameWithVariation, !0)] : [])).join(",") : "", vD = (0, cD.useMemo)((() => "" === TD ? [] : TD.split(",")), [TD]);
          return (0, cD.useEffect)((() => {
            if (0 === vD.length) return void kD({});
            let DD = !1;
            return yD.b.getGamesByAnalyticsIds(ED, vD).then((ED => {
              DD || kD(ED)
            })).catch((DD => {
              console.error("Failed to load first party discoverability for the studio leaderboard", DD)
            })), () => {
              DD = !0
            }
          }), [vD, ED]), mD
        }(EE, kD, OD),
        cE = null !== EE ? function(DD, ED, aD, cD, mD) {
          return DD.map(((DD, kD) => {
            var TD;
            const sD = cD + kD + 1;
            if ("customGame" === DD.type) {
              const ED = DD.preview,
                aD = (0, SD.m)(ED) ? ED : null;
              return {
                key: ED.schematicId,
                position: sD,
                thumbnail: (0, HD.jsx)(FD.d, {
                  game: ED
                }),
                name: ED.name,
                owner: DD.owner,
                category: ED.gameCategory,
                ccu: ED.ccu,
                favourites: ED.favourites,
                discoverability: aD,
                earnings: null !== aD ? (0, vD.d)(aD) : null,
                url: (0, KD.r)((0, nD.d)(ED.schematicId))
              }
            }
            const ID = DD.gameNameWithVariation,
              uD = (0, nD.f)(ID, !0);
            return {
              key: ID,
              position: sD,
              thumbnail: (0, HD.jsx)(GD.e, {
                game: ID
              }),
              name: (0, KD.n)(ID, mD),
              owner: null,
              category: (0, KD.i)(ID),
              ccu: (0, PD.d)(ID, ED),
              favourites: null,
              discoverability: null !== (TD = aD[uD]) && void 0 !== TD ? TD : null,
              earnings: null,
              url: (0, KD.r)(uD)
            }
          }))
        }(EE, RD, aE, (hD - 1) * rD, aD) : [],
        mE = !pD && null === YD,
        kE = !mE && !pD && 0 === cE.length,
        TE = null !== (ED = null === YD || void 0 === YD ? void 0 : YD.totalPages) && void 0 !== ED ? ED : 1;
      return (0, HD.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, HD.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, HD.jsx)("h1", {
            className: "StudioPageTitle",
            children: aD("studio:leaderboard")
          })
        }), (0, HD.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!DE && (0, HD.jsx)("div", {
            children: aD("studio:leaderboardBanner")
          }), DE && (0, HD.jsx)("div", {
            children: aD("studio:leaderboardDormantBanner")
          }), (0, HD.jsx)("div", {
            children: aD("studio:leaderboardMetricsBanner", {
              days: TD.hb
            })
          })]
        }), OD && (0, HD.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: QD.map((DD => (0, HD.jsx)(eD.Y, {
            active: zD === DD.scope,
            onClick: () => {
              ZD({
                scope: DD.scope,
                category: lD,
                page: 1
              })
            },
            children: aD(DD.title)
          }, DD.scope)))
        }), (0, HD.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, HD.jsx)(eD.Y, {
            active: null === lD,
            onClick: () => {
              ZD({
                scope: zD,
                category: null,
                page: 1
              })
            },
            children: aD("studio:leaderboardAllCategories")
          }), TD.ab.map((DD => (0, HD.jsx)(eD.Y, {
            active: lD === DD,
            onClick: () => {
              ZD({
                scope: zD,
                category: DD,
                page: 1
              })
            },
            children: (0, TD.sb)(DD)
          }, DD)))]
        }), mE && (0, HD.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, HD.jsx)(wD.c, {})
        }), pD && (0, HD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aD("studio:failedToLoadLeaderboard")
        }), kE && (0, HD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aD("studio:leaderboardEmpty")
        }), !mE && !pD && !kE && (0, HD.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, HD.jsx)(WD.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: aD("general:game")
            }, {
              key: "owner",
              header: aD("general:owner")
            }, ...null === lD ? [{
              key: "category",
              header: aD("general:category")
            }] : [], ...OD ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: aD("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: aD("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: aD("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: aD("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: aD("general:favourites")
            }],
            rows: cE,
            getRowKey: DD => DD.key,
            renderRow: DD => (0, HD.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: ED => {
                null === ED.target.closest(`[${VD.f}]`) && mD(DD.url)
              },
              children: [(0, HD.jsx)(XD, {
                position: DD.position
              }), (0, HD.jsx)("td", {
                children: (0, HD.jsx)(GD.f, {
                  thumbnail: DD.thumbnail,
                  name: DD.name,
                  ccu: DE ? null : DD.ccu
                })
              }), (0, HD.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === DD.owner && "-", null !== DD.owner && (0, HD.jsx)(jD.c, {
                  playerSocialPreview: DD.owner,
                  showLocation: !1
                })]
              }), null === lD && (0, HD.jsx)("td", {
                children: (0, TD.sb)(DD.category)
              }), OD && (0, HD.jsx)(LD, {
                discoverability: DD.discoverability
              }), (0, HD.jsx)(oD, {
                discoverability: DD.discoverability
              }), (0, HD.jsx)(ND.d, {
                earnings: DD.earnings
              }), (0, HD.jsx)("td", {
                children: null !== DD.favourites ? (0, sD.I)(DD.favourites) : "-"
              })]
            })
          })
        }), !pD && (0, HD.jsx)(bD.e, {
          className: "AnimFadeIn",
          page: hD,
          totalPages: TE,
          onSetPage: DD => {
            ZD({
              scope: zD,
              category: lD,
              page: DD
            })
          }
        })]
      })
    }
  },
  8691: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      f: () => sD
    });
    var cD = aD(715),
      mD = aD(1522),
      kD = aD(1883),
      TD = aD(2108),
      vD = aD(1435);

    function nD(DD) {
      let {
        ccu: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)(), TD = aD("studio:liveCcu", {
        players: (0, cD.I)(ED)
      });
      return (0, vD.jsx)(kD.d, {
        tooltipInner: TD,
        hoverOnly: !0,
        children: (0, vD.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": TD,
          children: (0, cD.I)(ED)
        })
      })
    }

    function sD(DD) {
      let {
        thumbnail: ED,
        name: aD,
        ccu: cD = null
      } = DD;
      return (0, vD.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, vD.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [ED, null !== cD && (0, vD.jsx)(nD, {
            ccu: cD
          })]
        }), (0, vD.jsx)("span", {
          className: "StudioTableGameName",
          children: aD
        })]
      })
    }

    function ID(DD) {
      let {
        game: ED
      } = DD;
      return (0, vD.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, TD.m)(ED),
        alt: ""
      })
    }
  },
  10429: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => uD,
      f: () => ID,
      h: () => sD
    });
    var cD = aD(10419),
      mD = aD(715),
      kD = aD(1522),
      TD = aD(4904),
      vD = aD(1883),
      nD = aD(1435);

    function sD(DD) {
      const ED = (0, cD.c)(DD);
      return 0 === ED ? (0, mD.I)(Math.round(DD)) : DD.toLocaleString(void 0, {
        minimumFractionDigits: ED,
        maximumFractionDigits: ED
      })
    }
    const ID = [{
      id: "superGems",
      icon: (0, nD.jsx)(TD.g, {})
    }, {
      id: "memberCores",
      icon: (0, nD.jsx)(TD.e, {})
    }];

    function uD(DD) {
      let {
        earnings: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)();
      return null === ED ? (0, nD.jsx)("td", {
        children: "-"
      }) : (0, nD.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, nD.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: sD(ED.total)
        }), (0, nD.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: ID.map((DD => {
            let {
              id: cD,
              icon: mD
            } = DD;
            const kD = aD(`creatorMonetise:earningsPerPlayer_${cD}`),
              TD = sD(ED[cD]);
            return (0, nD.jsx)(vD.d, {
              tooltipInner: kD,
              hoverOnly: !0,
              children: (0, nD.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${kD}: ${TD}`,
                children: [mD, TD]
              })
            }, cD)
          }))
        })]
      })
    }
  },
  10230: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = {
      1: aD(10236),
      2: aD(10243),
      3: aD(10250)
    }
  },
  8689: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1435);

    function vD(DD) {
      let {
        columns: ED,
        rows: aD,
        getRowKey: mD,
        renderRow: vD,
        className: nD,
        style: sD
      } = DD;
      return (0, TD.jsxs)("table", {
        className: kD()("Table", nD),
        style: sD,
        children: [(0, TD.jsx)("thead", {
          children: (0, TD.jsx)("tr", {
            children: ED.map((DD => (0, TD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, TD.jsx)("tbody", {
          children: aD.map(((DD, ED) => (0, TD.jsx)(cD.Fragment, {
            children: vD(DD, ED)
          }, mD(DD))))
        })]
      })
    }
  },
  10419: (DD, ED, aD) => {
    function cD(DD) {
      return Math.round(10 * DD) >= 1e3 ? 0 : Math.round(100 * DD) < 100 ? 2 : 1
    }

    function mD(DD) {
      const {
        earningsPerPlayer_total: ED,
        earningsPerPlayer_superGems: aD,
        earningsPerPlayer_memberCores: cD
      } = DD;
      return void 0 === ED || void 0 === aD || void 0 === cD ? null : {
        total: ED,
        superGems: aD,
        memberCores: cD
      }
    }
    aD.d(ED, {
      c: () => cD,
      d: () => mD
    })
  },
  8675: () => {},
  10236: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10243: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10250: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);