export const id = 141;
export const ids = [141];
export const modules = {
  7892: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1945),
      pF = yF(5181),
      uF = yF(784),
      HF = yF(5126),
      NF = yF(6500),
      rF = yF(1343);

    function AF(FF) {
      let {
        game: LF
      } = FF;
      const yF = (0, uF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        EF = (0, HF.e)(LF, yF),
        AF = (0, pF.e)(EF),
        CF = void 0 !== AF.blurhash;
      return (0, rF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AF.isLoading && !CF && (0, rF.jsx)(ZF.c, {
          loaderType: "Secondary"
        }), !AF.failed && (null !== AF.src || CF) && (0, rF.jsx)("div", {
          className: VF()("SchematicImage", NF.g, {
            SchematicImageFadeIn: AF.fadeIn && !CF
          }),
          style: (0, NF.e)(AF),
          children: (0, rF.jsx)(NF.d, {
            image: AF
          })
        }), AF.failed && (0, rF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rF.jsx)(UF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7880: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => gF
    });
    yF(7883);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(430),
      pF = yF(1275),
      uF = yF(419),
      HF = yF(1469),
      NF = yF(1374),
      rF = yF(1984),
      AF = yF(7892),
      CF = yF(1936),
      JF = yF(7897),
      GF = yF(1945),
      eF = yF(2001),
      bF = yF(3079),
      vF = yF(1824),
      QF = yF(1272),
      MF = yF(4442),
      wF = yF(7899),
      aF = yF(2038),
      RF = yF(1343);

    function qF() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, eF.useNavigatePreserveSearch)(), yF = (0, MF.n)(), VF = (0, EF.useMemo)((() => [...QF.c].sort(((LF, EF) => {
        var VF, UF;
        const ZF = (null !== (VF = (0, MF.c)(EF, yF)) && void 0 !== VF ? VF : 0) - (null !== (UF = (0, MF.c)(LF, yF)) && void 0 !== UF ? UF : 0);
        return 0 !== ZF ? ZF : (0, aF.o)(LF, FF).localeCompare((0, aF.o)(EF, FF))
      }))), [yF, FF]);
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, RF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:firstPartyGames")
          })
        }), (0, RF.jsx)(JF.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: FF("general:game")
          }, {
            key: "ccu",
            header: FF("studio:metricCcu")
          }],
          rows: VF,
          getRowKey: FF => FF,
          renderRow: EF => {
            var VF;
            return (0, RF.jsxs)("tr", {
              onClick: () => {
                LF((0, aF.p)((0, pF.i)(EF, !0)))
              },
              children: [(0, RF.jsx)("td", {
                children: (0, RF.jsx)(wF.e, {
                  thumbnail: (0, RF.jsx)(wF.d, {
                    game: EF
                  }),
                  name: (0, aF.o)(EF, FF)
                })
              }), (0, RF.jsx)("td", {
                children: (0, uF.C)(null !== (VF = (0, MF.c)(EF, yF)) && void 0 !== VF ? VF : 0)
              })]
            })
          }
        })]
      })
    }

    function gF() {
      const {
        t: FF
      } = (0, HF.H)(), LF = (0, eF.useNavigatePreserveSearch)(), {
        userContext: yF,
        isUserContextUpdating: VF
      } = (0, NF.e)(), {
        isCreating: QF,
        create: MF
      } = (0, bF.l)(), [gF, fF] = (0, EF.useState)(null), [tF, XF] = (0, EF.useState)(null), [kF, PF] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        VF || (PF(!1), rF.b.getPublishedGamePreviews(yF, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((FF => {
          fF({
            ...FF,
            results: (0, ZF.pb)(FF.results)
          })
        })).catch((FF => {
          console.error("Failed to get owned published games", FF), PF(!0)
        })), rF.b.getOwnedUnpublishedGames(yF).then((FF => {
          XF(FF)
        })).catch((FF => {
          console.error("Failed to get owned unpublished games", FF), PF(!0)
        })))
      }), [VF, yF]);
      const nF = null !== gF && null !== tF ? [...gF.results, ...tF] : [],
        IF = !kF && (null === gF || null === tF),
        DF = !IF && !kF && 0 === nF.length,
        WF = !VF && yF.playerHasRank("developer");
      return (0, RF.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, RF.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, RF.jsx)("h1", {
            className: "StudioPageTitle",
            children: FF("studio:myGames")
          }), (0, RF.jsxs)(CF.i, {
            onClick: MF,
            loading: QF,
            children: [(0, RF.jsx)(vF.b, {
              name: "plus"
            }), " ", FF("homePage:createCustomGame")]
          })]
        }), IF && (0, RF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, RF.jsx)(GF.c, {})
        }), kF && (0, RF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:failedToLoadGames")
        }), DF && (0, RF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: FF("studio:noGamesYet")
        }), !IF && !kF && !DF && (0, RF.jsx)(JF.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: FF("general:game")
          }, {
            key: "status",
            header: FF("general:status")
          }, {
            key: "ccu",
            header: FF("studio:metricCcu")
          }, {
            key: "favourites",
            header: FF("general:favourites")
          }],
          rows: nF,
          getRowKey: FF => FF.schematicId,
          renderRow: yF => {
            const EF = function(FF) {
              return (0, aF.e)(FF.gamePublished, "takenDown" in FF && FF.takenDown)
            }(yF);
            return (0, RF.jsxs)("tr", {
              onClick: () => {
                var FF;
                FF = yF.schematicId, LF((0, aF.p)((0, pF.e)(FF)))
              },
              children: [(0, RF.jsx)("td", {
                children: (0, RF.jsx)(wF.e, {
                  thumbnail: (0, RF.jsx)(AF.c, {
                    game: yF
                  }),
                  name: yF.name
                })
              }), (0, RF.jsx)("td", {
                children: (0, RF.jsx)("span", {
                  className: UF()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === EF,
                    StudioGameListStatusChipTakenDown: "takenDown" === EF
                  }),
                  children: (0, aF.d)(FF, EF)
                })
              }), (0, RF.jsx)("td", {
                children: (0, uF.C)(yF.ccu)
              }), (0, RF.jsx)("td", {
                children: (0, uF.C)(yF.favourites)
              })]
            })
          }
        }), WF && (0, RF.jsx)(qF, {})]
      })
    }
  },
  7899: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => NF,
      e: () => HF
    });
    var EF = yF(419),
      VF = yF(1469),
      UF = yF(1803),
      ZF = yF(2038),
      pF = yF(1343);

    function uF(FF) {
      let {
        ccu: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)(), ZF = yF("studio:liveCcu", {
        players: (0, EF.C)(LF)
      });
      return (0, pF.jsx)(UF.e, {
        tooltipInner: ZF,
        hoverOnly: !0,
        children: (0, pF.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": ZF,
          children: (0, EF.C)(LF)
        })
      })
    }

    function HF(FF) {
      let {
        thumbnail: LF,
        name: yF,
        ccu: EF = null
      } = FF;
      return (0, pF.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, pF.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [LF, null !== EF && (0, pF.jsx)(uF, {
            ccu: EF
          })]
        }), (0, pF.jsx)("span", {
          className: "StudioTableGameName",
          children: yF
        })]
      })
    }

    function NF(FF) {
      let {
        game: LF
      } = FF;
      return (0, pF.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, ZF.n)(LF),
        alt: ""
      })
    }
  },
  7897: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1343);

    function pF(FF) {
      let {
        columns: LF,
        rows: yF,
        getRowKey: VF,
        renderRow: pF,
        className: uF,
        style: HF
      } = FF;
      return (0, ZF.jsxs)("table", {
        className: UF()("Table", uF),
        style: HF,
        children: [(0, ZF.jsx)("thead", {
          children: (0, ZF.jsx)("tr", {
            children: LF.map((FF => (0, ZF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, ZF.jsx)("tbody", {
          children: yF.map(((FF, LF) => (0, ZF.jsx)(EF.Fragment, {
            children: pF(FF, LF)
          }, VF(FF))))
        })]
      })
    }
  },
  7883: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);