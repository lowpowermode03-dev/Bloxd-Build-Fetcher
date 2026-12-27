export const id = 141;
export const ids = [141];
export const modules = {
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8465: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => WZ
    });
    QZ(8472);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(481),
      yZ = QZ(1331),
      rZ = QZ(746),
      NZ = QZ(1509),
      gZ = QZ(1422),
      IZ = QZ(1957),
      CZ = QZ(8475),
      KZ = QZ(1909),
      vZ = QZ(8482),
      uZ = QZ(1923),
      qZ = QZ(1970),
      zZ = QZ(3124),
      hZ = QZ(1829),
      oZ = QZ(1323),
      nZ = QZ(4793),
      JZ = QZ(8490),
      cZ = QZ(1994),
      bZ = QZ(1395);

    function AZ() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), QZ = (0, nZ.n)(), sZ = (0, aZ.useMemo)((() => [...oZ.c].sort(((fZ, aZ) => {
        var sZ, GZ;
        const pZ = (null !== (sZ = (0, nZ.d)(aZ, QZ)) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = (0, nZ.d)(fZ, QZ)) && void 0 !== GZ ? GZ : 0);
        return 0 !== pZ ? pZ : (0, cZ.s)(fZ, ZZ).localeCompare((0, cZ.s)(aZ, ZZ))
      }))), [QZ, ZZ]);
      return (0, bZ.jsxs)(bZ.Fragment, {
        children: [(0, bZ.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, bZ.jsx)("h1", {
            className: "StudioPageTitle",
            children: ZZ("studio:firstPartyGames")
          })
        }), (0, bZ.jsx)(vZ.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ZZ("general:game")
          }, {
            key: "ccu",
            header: ZZ("studio:metricCcu")
          }],
          rows: sZ,
          getRowKey: ZZ => ZZ,
          renderRow: aZ => {
            var sZ;
            return (0, bZ.jsxs)("tr", {
              onClick: () => {
                fZ((0, cZ.v)((0, yZ.g)(aZ, !0)))
              },
              children: [(0, bZ.jsx)("td", {
                children: (0, bZ.jsx)(JZ.d, {
                  thumbnail: (0, bZ.jsx)(JZ.b, {
                    game: aZ
                  }),
                  name: (0, cZ.s)(aZ, ZZ)
                })
              }), (0, bZ.jsx)("td", {
                children: (0, rZ.M)(null !== (sZ = (0, nZ.d)(aZ, QZ)) && void 0 !== sZ ? sZ : 0)
              })]
            })
          }
        })]
      })
    }

    function WZ() {
      const {
        t: ZZ
      } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), {
        userContext: QZ,
        isUserContextUpdating: sZ
      } = (0, gZ.d)(), {
        isCreating: oZ,
        create: nZ
      } = (0, zZ.g)(), [WZ, SZ] = (0, aZ.useState)(null), [LZ, eZ] = (0, aZ.useState)(null), [MZ, XZ] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        sZ || (XZ(!1), IZ.c.getPublishedGamePreviews(QZ, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((ZZ => {
          SZ({
            ...ZZ,
            results: (0, pZ.qb)(ZZ.results)
          })
        })).catch((ZZ => {
          console.error("Failed to get owned published games", ZZ), XZ(!0)
        })), IZ.c.getOwnedUnpublishedGames(QZ).then((ZZ => {
          eZ(ZZ)
        })).catch((ZZ => {
          console.error("Failed to get owned unpublished games", ZZ), XZ(!0)
        })))
      }), [sZ, QZ]);
      const dZ = null !== WZ && null !== LZ ? [...WZ.results, ...LZ] : [],
        EZ = !MZ && (null === WZ || null === LZ),
        tZ = !EZ && !MZ && 0 === dZ.length,
        iZ = !sZ && QZ.playerHasRank("developer");
      return (0, bZ.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, bZ.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, bZ.jsx)("h1", {
            className: "StudioPageTitle",
            children: ZZ("studio:myGames")
          }), (0, bZ.jsxs)(KZ.k, {
            onClick: nZ,
            loading: oZ,
            children: [(0, bZ.jsx)(hZ.d, {
              name: "plus"
            }), " ", ZZ("homePage:createCustomGame")]
          })]
        }), EZ && (0, bZ.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, bZ.jsx)(uZ.d, {})
        }), MZ && (0, bZ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ZZ("studio:failedToLoadGames")
        }), tZ && (0, bZ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ZZ("studio:noGamesYet")
        }), !EZ && !MZ && !tZ && (0, bZ.jsx)(vZ.b, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: ZZ("general:game")
          }, {
            key: "status",
            header: ZZ("general:status")
          }, {
            key: "ccu",
            header: ZZ("studio:metricCcu")
          }, {
            key: "favourites",
            header: ZZ("general:favourites")
          }],
          rows: dZ,
          getRowKey: ZZ => ZZ.schematicId,
          renderRow: QZ => {
            const aZ = function(ZZ) {
              return (0, cZ.i)(ZZ.gamePublished, "takenDown" in ZZ && ZZ.takenDown)
            }(QZ);
            return (0, bZ.jsxs)("tr", {
              onClick: () => {
                var ZZ;
                ZZ = QZ.schematicId, fZ((0, cZ.v)((0, yZ.c)(ZZ)))
              },
              children: [(0, bZ.jsx)("td", {
                children: (0, bZ.jsx)(JZ.d, {
                  thumbnail: (0, bZ.jsx)(CZ.e, {
                    game: QZ
                  }),
                  name: QZ.name
                })
              }), (0, bZ.jsx)("td", {
                children: (0, bZ.jsx)("span", {
                  className: GZ()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === aZ,
                    StudioGameListStatusChipTakenDown: "takenDown" === aZ
                  }),
                  children: (0, cZ.e)(ZZ, aZ)
                })
              }), (0, bZ.jsx)("td", {
                children: (0, rZ.M)(QZ.ccu)
              }), (0, bZ.jsx)("td", {
                children: (0, rZ.M)(QZ.favourites)
              })]
            })
          }
        }), iZ && (0, bZ.jsx)(AZ, {})]
      })
    }
  },
  8490: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ,
      d: () => NZ
    });
    var aZ = QZ(746),
      sZ = QZ(1509),
      GZ = QZ(1794),
      pZ = QZ(1994),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        ccu: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
        players: (0, aZ.M)(fZ)
      });
      return (0, yZ.jsx)(GZ.h, {
        tooltipInner: pZ,
        hoverOnly: !0,
        children: (0, yZ.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": pZ,
          children: (0, aZ.M)(fZ)
        })
      })
    }

    function NZ(ZZ) {
      let {
        thumbnail: fZ,
        name: QZ,
        ccu: aZ = null
      } = ZZ;
      return (0, yZ.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, yZ.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [fZ, null !== aZ && (0, yZ.jsx)(rZ, {
            ccu: aZ
          })]
        }), (0, yZ.jsx)("span", {
          className: "StudioTableGameName",
          children: QZ
        })]
      })
    }

    function gZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      return (0, yZ.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, pZ.r)(fZ),
        alt: ""
      })
    }
  },
  8482: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1395);

    function yZ(ZZ) {
      let {
        columns: fZ,
        rows: QZ,
        getRowKey: sZ,
        renderRow: yZ,
        className: rZ,
        style: NZ
      } = ZZ;
      return (0, pZ.jsxs)("table", {
        className: GZ()("Table", rZ),
        style: NZ,
        children: [(0, pZ.jsx)("thead", {
          children: (0, pZ.jsx)("tr", {
            children: fZ.map((ZZ => (0, pZ.jsx)("th", {
              children: ZZ.header
            }, ZZ.key)))
          })
        }), (0, pZ.jsx)("tbody", {
          children: QZ.map(((ZZ, fZ) => (0, pZ.jsx)(aZ.Fragment, {
            children: yZ(ZZ, fZ)
          }, sZ(ZZ))))
        })]
      })
    }
  },
  8472: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);