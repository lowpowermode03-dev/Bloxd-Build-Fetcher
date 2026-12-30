export const id = 142;
export const ids = [142];
export const modules = {
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8720: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => HK
    });
    iK(8724);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(438),
      VK = iK(1309),
      rK = iK(710),
      QK = iK(1496),
      WK = iK(1397),
      UK = iK(2018),
      vK = iK(8732),
      sK = iK(1974),
      jK = iK(8734),
      tK = iK(1988),
      RK = iK(2029),
      cK = iK(3250),
      PK = iK(1884),
      uK = iK(1303),
      YK = iK(5237),
      qK = iK(8741),
      gK = iK(2060),
      IK = iK(1368);

    function LK() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, RK.useNavigatePreserveSearch)(), iK = (0, YK.t)(), aK = (0, pK.useMemo)((() => [...uK.b].sort(((wK, pK) => {
        var aK, AK;
        const XK = (null !== (aK = (0, YK.e)(pK, iK)) && void 0 !== aK ? aK : 0) - (null !== (AK = (0, YK.e)(wK, iK)) && void 0 !== AK ? AK : 0);
        return 0 !== XK ? XK : (0, gK.r)(wK, KK).localeCompare((0, gK.r)(pK, KK))
      }))), [iK, KK]);
      return (0, IK.jsxs)(IK.Fragment, {
        children: [(0, IK.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, IK.jsx)("h1", {
            className: "StudioPageTitle",
            children: KK("studio:firstPartyGames")
          })
        }), (0, IK.jsx)(jK.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: KK("general:game")
          }, {
            key: "ccu",
            header: KK("studio:metricCcu")
          }],
          rows: aK,
          getRowKey: KK => KK,
          renderRow: pK => {
            var aK;
            return (0, IK.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                wK((0, gK.u)((0, VK.d)(pK, !0)))
              },
              children: [(0, IK.jsx)("td", {
                children: (0, IK.jsx)(qK.e, {
                  thumbnail: (0, IK.jsx)(qK.c, {
                    game: pK
                  }),
                  name: (0, gK.r)(pK, KK)
                })
              }), (0, IK.jsx)("td", {
                children: (0, rK.I)(null !== (aK = (0, YK.e)(pK, iK)) && void 0 !== aK ? aK : 0)
              })]
            })
          }
        })]
      })
    }

    function HK() {
      const {
        t: KK
      } = (0, QK.C)(), wK = (0, RK.useNavigatePreserveSearch)(), {
        userContext: iK,
        isUserContextUpdating: aK
      } = (0, WK.c)(), {
        isCreating: uK,
        create: YK
      } = (0, cK.k)(), [HK, hK] = (0, pK.useState)(null), [NK, bK] = (0, pK.useState)(null), [CK, DK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        aK || (DK(!1), UK.e.getPublishedGamePreviews(iK, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((KK => {
          hK({
            ...KK,
            results: (0, XK.Cb)(KK.results)
          })
        })).catch((KK => {
          console.error("Failed to get owned published games", KK), DK(!0)
        })), UK.e.getOwnedUnpublishedGames(iK).then((KK => {
          bK(KK)
        })).catch((KK => {
          console.error("Failed to get owned unpublished games", KK), DK(!0)
        })))
      }), [aK, iK]);
      const JK = null !== HK && null !== NK ? [...HK.results, ...NK] : [],
        MK = !CK && (null === HK || null === NK),
        OK = !MK && !CK && 0 === JK.length,
        dK = !aK && iK.playerHasRank("developer");
      return (0, IK.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, IK.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, IK.jsx)("h1", {
            className: "StudioPageTitle",
            children: KK("studio:myGames")
          }), (0, IK.jsxs)(sK.k, {
            onClick: YK,
            loading: uK,
            children: [(0, IK.jsx)(PK.b, {
              name: "plus"
            }), " ", KK("homePage:createCustomGame")]
          })]
        }), MK && (0, IK.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, IK.jsx)(tK.e, {})
        }), CK && (0, IK.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: KK("studio:failedToLoadGames")
        }), OK && (0, IK.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: KK("studio:noGamesYet")
        }), !MK && !CK && !OK && (0, IK.jsx)(jK.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: KK("general:game")
          }, {
            key: "status",
            header: KK("general:status")
          }, {
            key: "ccu",
            header: KK("studio:metricCcu")
          }, {
            key: "favourites",
            header: KK("general:favourites")
          }],
          rows: JK,
          getRowKey: KK => KK.schematicId,
          renderRow: iK => {
            const pK = function(KK) {
              return (0, gK.g)(KK.gamePublished, "takenDown" in KK && KK.takenDown)
            }(iK);
            return (0, IK.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var KK;
                KK = iK.schematicId, wK((0, gK.u)((0, VK.c)(KK)))
              },
              children: [(0, IK.jsx)("td", {
                children: (0, IK.jsx)(qK.e, {
                  thumbnail: (0, IK.jsx)(vK.d, {
                    game: iK
                  }),
                  name: iK.name
                })
              }), (0, IK.jsx)("td", {
                children: (0, IK.jsx)("span", {
                  className: AK()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === pK,
                    StudioGameListStatusChipTakenDown: "takenDown" === pK
                  }),
                  children: (0, gK.c)(KK, pK)
                })
              }), (0, IK.jsx)("td", {
                children: (0, rK.I)(iK.ccu)
              }), (0, IK.jsx)("td", {
                children: (0, rK.I)(iK.favourites)
              })]
            })
          }
        }), dK && (0, IK.jsx)(LK, {})]
      })
    }
  },
  8741: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      e: () => QK
    });
    var pK = iK(710),
      aK = iK(1496),
      AK = iK(1862),
      XK = iK(2060),
      VK = iK(1368);

    function rK(KK) {
      let {
        ccu: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)(), XK = iK("studio:liveCcu", {
        players: (0, pK.I)(wK)
      });
      return (0, VK.jsx)(AK.d, {
        tooltipInner: XK,
        hoverOnly: !0,
        children: (0, VK.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": XK,
          children: (0, pK.I)(wK)
        })
      })
    }

    function QK(KK) {
      let {
        thumbnail: wK,
        name: iK,
        ccu: pK = null
      } = KK;
      return (0, VK.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, VK.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [wK, null !== pK && (0, VK.jsx)(rK, {
            ccu: pK
          })]
        }), (0, VK.jsx)("span", {
          className: "StudioTableGameName",
          children: iK
        })]
      })
    }

    function WK(KK) {
      let {
        game: wK
      } = KK;
      return (0, VK.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, XK.n)(wK),
        alt: ""
      })
    }
  },
  8734: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1368);

    function VK(KK) {
      let {
        columns: wK,
        rows: iK,
        getRowKey: aK,
        renderRow: VK,
        className: rK,
        style: QK
      } = KK;
      return (0, XK.jsxs)("table", {
        className: AK()("Table", rK),
        style: QK,
        children: [(0, XK.jsx)("thead", {
          children: (0, XK.jsx)("tr", {
            children: wK.map((KK => (0, XK.jsx)("th", {
              children: KK.header
            }, KK.key)))
          })
        }), (0, XK.jsx)("tbody", {
          children: iK.map(((KK, wK) => (0, XK.jsx)(pK.Fragment, {
            children: VK(KK, wK)
          }, aK(KK))))
        })]
      })
    }
  },
  8724: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);