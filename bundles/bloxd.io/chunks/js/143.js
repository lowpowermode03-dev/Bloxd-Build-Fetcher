export const id = 143;
export const ids = [143];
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
  8668: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => ND
    });
    aD(8675);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(442),
      vD = aD(1366),
      nD = aD(715),
      sD = aD(1522),
      ID = aD(1454),
      uD = aD(2062),
      yD = aD(8683),
      SD = aD(2012),
      CD = aD(8689),
      FD = aD(2025),
      jD = aD(2079),
      VD = aD(3251),
      eD = aD(1911),
      bD = aD(1357),
      WD = aD(5210),
      wD = aD(8691),
      MD = aD(2108),
      AD = aD(1435);

    function PD() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, jD.useNavigatePreserveSearch)(), aD = (0, WD.o)(), mD = (0, cD.useMemo)((() => [...bD.b].sort(((ED, cD) => {
        var mD, kD;
        const TD = (null !== (mD = (0, WD.d)(cD, aD)) && void 0 !== mD ? mD : 0) - (null !== (kD = (0, WD.d)(ED, aD)) && void 0 !== kD ? kD : 0);
        return 0 !== TD ? TD : (0, MD.n)(ED, DD).localeCompare((0, MD.n)(cD, DD))
      }))), [aD, DD]);
      return (0, AD.jsxs)(AD.Fragment, {
        children: [(0, AD.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, AD.jsx)("h1", {
            className: "StudioPageTitle",
            children: DD("studio:firstPartyGames")
          })
        }), (0, AD.jsx)(CD.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: DD("general:game")
          }, {
            key: "ccu",
            header: DD("studio:metricCcu")
          }],
          rows: mD,
          getRowKey: DD => DD,
          renderRow: cD => {
            var mD;
            return (0, AD.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                ED((0, MD.r)((0, vD.f)(cD, !0)))
              },
              children: [(0, AD.jsx)("td", {
                children: (0, AD.jsx)(wD.f, {
                  thumbnail: (0, AD.jsx)(wD.e, {
                    game: cD
                  }),
                  name: (0, MD.n)(cD, DD)
                })
              }), (0, AD.jsx)("td", {
                children: (0, nD.I)(null !== (mD = (0, WD.d)(cD, aD)) && void 0 !== mD ? mD : 0)
              })]
            })
          }
        })]
      })
    }

    function ND() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, jD.useNavigatePreserveSearch)(), {
        userContext: aD,
        isUserContextUpdating: mD
      } = (0, ID.d)(), {
        isCreating: bD,
        create: WD
      } = (0, VD.i)(), [ND, GD] = (0, cD.useState)(null), [tD, KD] = (0, cD.useState)(null), [HD, QD] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        mD || (QD(!1), uD.b.getPublishedGamePreviews(aD, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((DD => {
          GD({
            ...DD,
            results: (0, TD.pb)(DD.results)
          })
        })).catch((DD => {
          console.error("Failed to get owned published games", DD), QD(!0)
        })), uD.b.getOwnedUnpublishedGames(aD).then((DD => {
          KD(DD)
        })).catch((DD => {
          console.error("Failed to get owned unpublished games", DD), QD(!0)
        })))
      }), [mD, aD]);
      const rD = null !== ND && null !== tD ? [...ND.results, ...tD] : [],
        qD = !HD && (null === ND || null === tD),
        BD = !qD && !HD && 0 === rD.length,
        JD = !mD && aD.playerHasRank("developer");
      return (0, AD.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, AD.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, AD.jsx)("h1", {
            className: "StudioPageTitle",
            children: DD("studio:myGames")
          }), (0, AD.jsxs)(SD.m, {
            onClick: WD,
            loading: bD,
            children: [(0, AD.jsx)(eD.e, {
              name: "plus"
            }), " ", DD("homePage:createCustomGame")]
          })]
        }), qD && (0, AD.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, AD.jsx)(FD.c, {})
        }), HD && (0, AD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: DD("studio:failedToLoadGames")
        }), BD && (0, AD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: DD("studio:noGamesYet")
        }), !qD && !HD && !BD && (0, AD.jsx)(CD.e, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: DD("general:game")
          }, {
            key: "status",
            header: DD("general:status")
          }, {
            key: "ccu",
            header: DD("studio:metricCcu")
          }, {
            key: "favourites",
            header: DD("general:favourites")
          }],
          rows: rD,
          getRowKey: DD => DD.schematicId,
          renderRow: aD => {
            const cD = function(DD) {
              return (0, MD.h)(DD.gamePublished, "takenDown" in DD && DD.takenDown)
            }(aD);
            return (0, AD.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var DD;
                DD = aD.schematicId, ED((0, MD.r)((0, vD.d)(DD)))
              },
              children: [(0, AD.jsx)("td", {
                children: (0, AD.jsx)(wD.f, {
                  thumbnail: (0, AD.jsx)(yD.d, {
                    game: aD
                  }),
                  name: aD.name
                })
              }), (0, AD.jsx)("td", {
                children: (0, AD.jsx)("span", {
                  className: kD()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === cD,
                    StudioGameListStatusChipTakenDown: "takenDown" === cD
                  }),
                  children: (0, MD.d)(DD, cD)
                })
              }), (0, AD.jsx)("td", {
                children: (0, nD.I)(aD.ccu)
              }), (0, AD.jsx)("td", {
                children: (0, nD.I)(aD.favourites)
              })]
            })
          }
        }), JD && (0, AD.jsx)(PD, {})]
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
  8675: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);