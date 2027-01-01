export const id = 143;
export const ids = [143];
export const modules = {
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8804: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => RC
    });
    zC(8806);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(481),
      yC = zC(1398),
      kC = zC(810),
      GC = zC(1598),
      vC = zC(1473),
      pC = zC(2052),
      nC = zC(8811),
      MC = zC(1992),
      NC = zC(8818),
      iC = zC(2009),
      tC = zC(2068),
      JC = zC(3300),
      fC = zC(1918),
      UC = zC(1395),
      SC = zC(5334),
      PC = zC(8821),
      WC = zC(2099),
      VC = zC(1449);

    function aC() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, tC.useNavigatePreserveSearch)(), zC = (0, SC.k)(), wC = (0, IC.useMemo)((() => [...UC.d].sort(((FC, IC) => {
        var wC, cC;
        const gC = (null !== (wC = (0, SC.c)(IC, zC)) && void 0 !== wC ? wC : 0) - (null !== (cC = (0, SC.c)(FC, zC)) && void 0 !== cC ? cC : 0);
        return 0 !== gC ? gC : (0, WC.m)(FC, CC).localeCompare((0, WC.m)(IC, CC))
      }))), [zC, CC]);
      return (0, VC.jsxs)(VC.Fragment, {
        children: [(0, VC.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, VC.jsx)("h1", {
            className: "StudioPageTitle",
            children: CC("studio:firstPartyGames")
          })
        }), (0, VC.jsx)(NC.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: CC("general:game")
          }, {
            key: "ccu",
            header: CC("studio:metricCcu")
          }],
          rows: wC,
          getRowKey: CC => CC,
          renderRow: IC => {
            var wC;
            return (0, VC.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                FC((0, WC.p)((0, yC.c)(IC, !0)))
              },
              children: [(0, VC.jsx)("td", {
                children: (0, VC.jsx)(PC.d, {
                  thumbnail: (0, VC.jsx)(PC.b, {
                    game: IC
                  }),
                  name: (0, WC.m)(IC, CC)
                })
              }), (0, VC.jsx)("td", {
                children: (0, kC.J)(null !== (wC = (0, SC.c)(IC, zC)) && void 0 !== wC ? wC : 0)
              })]
            })
          }
        })]
      })
    }

    function HC(CC) {
      return (0, WC.f)(CC.gamePublished, "takenDown" in CC && CC.takenDown)
    }

    function RC() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, tC.useNavigatePreserveSearch)(), {
        userContext: zC,
        isUserContextUpdating: wC
      } = (0, vC.d)(), {
        isCreating: UC,
        create: SC
      } = (0, JC.f)(), [RC, OC] = (0, IC.useState)(null), [bC, xC] = (0, IC.useState)(null), [ZC, EC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        wC || (EC(!1), pC.d.getPublishedGamePreviews(zC, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((CC => {
          OC({
            ...CC,
            results: (0, gC.ob)(CC.results)
          })
        })).catch((CC => {
          console.error("Failed to get owned published games", CC), EC(!0)
        })), pC.d.getOwnedUnpublishedGames(zC).then((CC => {
          xC(CC)
        })).catch((CC => {
          console.error("Failed to get owned unpublished games", CC), EC(!0)
        })))
      }), [wC, zC]);
      const QC = null !== RC && null !== bC ? [...RC.results, ...bC] : [],
        DC = !ZC && (null === RC || null === bC),
        uC = !DC && !ZC && 0 === QC.length,
        qC = !wC && zC.playerHasRank("developer");
      return (0, VC.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, VC.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, VC.jsx)("h1", {
            className: "StudioPageTitle",
            children: CC("studio:myGames")
          }), (0, VC.jsxs)(MC.q, {
            onClick: SC,
            loading: UC,
            children: [(0, VC.jsx)(fC.d, {
              name: "plus"
            }), " ", CC("homePage:createCustomGame")]
          })]
        }), DC && (0, VC.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, VC.jsx)(iC.b, {})
        }), ZC && (0, VC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CC("studio:failedToLoadGames")
        }), uC && (0, VC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: CC("studio:noGamesYet")
        }), !DC && !ZC && !uC && (0, VC.jsx)(NC.d, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: CC("general:game")
          }, {
            key: "status",
            header: CC("general:status")
          }, {
            key: "ccu",
            header: CC("studio:metricCcu")
          }, {
            key: "favourites",
            header: CC("general:favourites")
          }],
          rows: QC,
          getRowKey: CC => CC.schematicId,
          renderRow: zC => {
            const IC = HC(zC);
            return (0, VC.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: () => {
                var CC;
                CC = zC.schematicId, FC((0, WC.p)((0, yC.b)(CC)))
              },
              children: [(0, VC.jsx)("td", {
                children: (0, VC.jsx)(PC.d, {
                  thumbnail: (0, VC.jsx)(nC.c, {
                    game: zC
                  }),
                  name: zC.name
                })
              }), (0, VC.jsx)("td", {
                children: (0, VC.jsx)("span", {
                  className: cC()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === IC,
                    StudioGameListStatusChipTakenDown: "takenDown" === IC
                  }),
                  children: (0, WC.b)(CC, IC)
                })
              }), (0, VC.jsx)("td", {
                children: (0, kC.J)(zC.ccu)
              }), (0, VC.jsx)("td", {
                children: (0, kC.J)(zC.favourites)
              })]
            })
          }
        }), qC && (0, VC.jsx)(aC, {})]
      })
    }
  },
  8821: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => GC
    });
    var IC = zC(810),
      wC = zC(1598),
      cC = zC(1889),
      gC = zC(2099),
      yC = zC(1449);

    function kC(CC) {
      let {
        ccu: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)(), gC = zC("studio:liveCcu", {
        players: (0, IC.J)(FC)
      });
      return (0, yC.jsx)(cC.g, {
        tooltipInner: gC,
        hoverOnly: !0,
        children: (0, yC.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": gC,
          children: (0, IC.J)(FC)
        })
      })
    }

    function GC(CC) {
      let {
        thumbnail: FC,
        name: zC,
        ccu: IC = null
      } = CC;
      return (0, yC.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, yC.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [FC, null !== IC && (0, yC.jsx)(kC, {
            ccu: IC
          })]
        }), (0, yC.jsx)("span", {
          className: "StudioTableGameName",
          children: zC
        })]
      })
    }

    function vC(CC) {
      let {
        game: FC
      } = CC;
      return (0, yC.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, gC.l)(FC),
        alt: ""
      })
    }
  },
  8818: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1449);

    function yC(CC) {
      let {
        columns: FC,
        rows: zC,
        getRowKey: wC,
        renderRow: yC,
        className: kC,
        style: GC
      } = CC;
      return (0, gC.jsxs)("table", {
        className: cC()("Table", kC),
        style: GC,
        children: [(0, gC.jsx)("thead", {
          children: (0, gC.jsx)("tr", {
            children: FC.map((CC => (0, gC.jsx)("th", {
              children: CC.header
            }, CC.key)))
          })
        }), (0, gC.jsx)("tbody", {
          children: zC.map(((CC, FC) => (0, gC.jsx)(IC.Fragment, {
            children: yC(CC, FC)
          }, wC(CC))))
        })]
      })
    }
  },
  8806: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);