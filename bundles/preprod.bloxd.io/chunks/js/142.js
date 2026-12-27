export const id = 142;
export const ids = [142];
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
  10182: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => VZ
    });
    QZ(8472);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(481),
      yZ = QZ(10180),
      rZ = QZ(1331),
      NZ = QZ(746),
      gZ = QZ(1323),
      IZ = QZ(1509),
      CZ = QZ(1957),
      KZ = QZ(6969),
      vZ = QZ(1422),
      uZ = QZ(8475),
      qZ = QZ(5331),
      zZ = QZ(5333),
      hZ = QZ(1909),
      oZ = QZ(7498),
      nZ = QZ(8482),
      JZ = QZ(1923),
      cZ = QZ(1970),
      bZ = QZ(7489),
      AZ = QZ(4793),
      WZ = QZ(10191),
      SZ = QZ(8490),
      LZ = QZ(9988),
      eZ = QZ(1994),
      MZ = QZ(1395);
    const XZ = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      dZ = 25,
      EZ = "scope",
      tZ = "category",
      iZ = "customGames";
    const HZ = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function PZ(ZZ) {
      let {
        position: fZ
      } = ZZ;
      const QZ = LZ.e[fZ];
      return (0, MZ.jsxs)("td", {
        className: GZ()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== QZ,
          [`StudioLeaderboardTopPosition${fZ}`]: void 0 !== QZ
        }),
        children: [void 0 !== QZ && (0, MZ.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: QZ,
          alt: ""
        }), fZ]
      })
    }

    function UZ(ZZ) {
      let {
        discoverability: fZ
      } = ZZ;
      const {
        playsPerDay: QZ,
        avgPlaytimeMinutes: sZ,
        retention: GZ
      } = null === fZ ? HZ : (0, KZ.h)(fZ);
      return (0, MZ.jsxs)(aZ.Fragment, {
        children: [(0, MZ.jsx)("td", {
          children: null !== QZ ? (0, KZ.c)(QZ) : "-"
        }), (0, MZ.jsx)("td", {
          children: null !== sZ ? (0, KZ.e)(sZ) : "-"
        }), (0, MZ.jsx)("td", {
          children: null !== GZ ? (0, KZ.f)(GZ) : "-"
        })]
      })
    }

    function kZ(ZZ) {
      let {
        discoverability: fZ
      } = ZZ;
      return (0, MZ.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === fZ || void 0 === fZ ? void 0 : fZ.engagementScore) ? (0, NZ.M)(Math.round(fZ.engagementScore)) : "-"
      })
    }

    function VZ() {
      var ZZ, fZ;
      const {
        t: QZ
      } = (0, IZ.J)(), sZ = (0, cZ.useNavigatePreserveSearch)(), {
        userContext: GZ,
        isUserContextUpdating: LZ
      } = (0, vZ.d)(), HZ = (0, AZ.n)(), [VZ, DZ] = (0, bZ.m)(), YZ = (OZ = VZ.get(EZ), XZ.some((ZZ => ZZ.scope === OZ)) ? OZ : iZ);
      var OZ;
      const FZ = function(ZZ) {
          return pZ.fb.includes(ZZ) ? ZZ : null
        }(VZ.get(tZ)),
        TZ = (0, bZ.h)(VZ.get(bZ.e)),
        [RZ, mZ] = (0, aZ.useState)(null),
        [lZ, xZ] = (0, aZ.useState)(!1);

      function wZ(ZZ) {
        DZ((fZ => {
          (0, bZ.i)(fZ, EZ, ZZ.scope === iZ ? null : ZZ.scope), (0, bZ.i)(fZ, tZ, ZZ.category), (0, bZ.l)(fZ, ZZ.page)
        }))
      }
      const jZ = !LZ && GZ.playerHasRank("developer"),
        BZ = jZ && "allGames" === YZ,
        Zf = jZ && "dormantGames" === YZ;
      (0, aZ.useEffect)((() => {
        if (LZ) return;
        let ZZ = !1;
        return mZ(null), xZ(!1), CZ.c.getPublishedGamePreviews(GZ, {
          searchQuery: null,
          pageNumber: TZ,
          pageSize: dZ,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== FZ ? [FZ] : [],
          upAndComing: !1,
          dormantGames: Zf,
          sortByEngagementScore: !0,
          firstPartyGameNames: BZ ? gZ.c : void 0,
          includeOwners: !0
        }).then((fZ => {
          ZZ || mZ(fZ)
        })).catch((fZ => {
          console.error("Failed to load the studio leaderboard", fZ), ZZ || xZ(!0)
        })), () => {
          ZZ = !0
        }
      }), [LZ, BZ, Zf, FZ, TZ, GZ]);
      const ff = null !== (ZZ = null === RZ || void 0 === RZ ? void 0 : RZ.results) && void 0 !== ZZ ? ZZ : null,
        Qf = function(ZZ, fZ, QZ) {
          const [sZ, GZ] = (0, aZ.useState)({}), pZ = QZ ? (null !== ZZ && void 0 !== ZZ ? ZZ : []).flatMap((ZZ => "firstPartyGame" === ZZ.type ? [(0, rZ.g)(ZZ.gameNameWithVariation, !0)] : [])).join(",") : "", yZ = (0, aZ.useMemo)((() => "" === pZ ? [] : pZ.split(",")), [pZ]);
          return (0, aZ.useEffect)((() => {
            if (0 === yZ.length) return void GZ({});
            let ZZ = !1;
            return CZ.c.getGamesByAnalyticsIds(fZ, yZ).then((fZ => {
              ZZ || GZ(fZ)
            })).catch((ZZ => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ZZ)
            })), () => {
              ZZ = !0
            }
          }), [yZ, fZ]), sZ
        }(ff, GZ, jZ),
        af = null !== ff ? function(ZZ, fZ, QZ, aZ, sZ) {
          return ZZ.map(((ZZ, GZ) => {
            var pZ;
            const NZ = aZ + GZ + 1;
            if ("customGame" === ZZ.type) {
              const fZ = ZZ.preview,
                QZ = (0, KZ.k)(fZ) ? fZ : null;
              return {
                key: fZ.schematicId,
                position: NZ,
                thumbnail: (0, MZ.jsx)(uZ.e, {
                  game: fZ
                }),
                name: fZ.name,
                owner: ZZ.owner,
                category: fZ.gameCategory,
                ccu: fZ.ccu,
                favourites: fZ.favourites,
                discoverability: QZ,
                earnings: null !== QZ ? (0, yZ.e)(QZ) : null,
                url: (0, eZ.v)((0, rZ.c)(fZ.schematicId))
              }
            }
            const gZ = ZZ.gameNameWithVariation,
              IZ = (0, rZ.g)(gZ, !0);
            return {
              key: gZ,
              position: NZ,
              thumbnail: (0, MZ.jsx)(SZ.b, {
                game: gZ
              }),
              name: (0, eZ.s)(gZ, sZ),
              owner: null,
              category: (0, eZ.m)(gZ),
              ccu: (0, AZ.d)(gZ, fZ),
              favourites: null,
              discoverability: null !== (pZ = QZ[IZ]) && void 0 !== pZ ? pZ : null,
              earnings: null,
              url: (0, eZ.v)(IZ)
            }
          }))
        }(ff, HZ, Qf, (TZ - 1) * dZ, QZ) : [],
        sf = !lZ && null === RZ,
        Gf = !sf && !lZ && 0 === af.length,
        pf = null !== (fZ = null === RZ || void 0 === RZ ? void 0 : RZ.totalPages) && void 0 !== fZ ? fZ : 1;
      return (0, MZ.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, MZ.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, MZ.jsx)("h1", {
            className: "StudioPageTitle",
            children: QZ("studio:leaderboard")
          })
        }), (0, MZ.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Zf && (0, MZ.jsx)("div", {
            children: QZ("studio:leaderboardBanner")
          }), Zf && (0, MZ.jsx)("div", {
            children: QZ("studio:leaderboardDormantBanner")
          }), (0, MZ.jsx)("div", {
            children: QZ("studio:leaderboardMetricsBanner", {
              days: pZ.lb
            })
          })]
        }), jZ && (0, MZ.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: XZ.map((ZZ => (0, MZ.jsx)(hZ.U, {
            active: YZ === ZZ.scope,
            onClick: () => {
              wZ({
                scope: ZZ.scope,
                category: FZ,
                page: 1
              })
            },
            children: QZ(ZZ.title)
          }, ZZ.scope)))
        }), (0, MZ.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, MZ.jsx)(hZ.U, {
            active: null === FZ,
            onClick: () => {
              wZ({
                scope: YZ,
                category: null,
                page: 1
              })
            },
            children: QZ("studio:leaderboardAllCategories")
          }), pZ.fb.map((ZZ => (0, MZ.jsx)(hZ.U, {
            active: FZ === ZZ,
            onClick: () => {
              wZ({
                scope: YZ,
                category: ZZ,
                page: 1
              })
            },
            children: (0, pZ.vb)(ZZ)
          }, ZZ)))]
        }), sf && (0, MZ.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, MZ.jsx)(JZ.d, {})
        }), lZ && (0, MZ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: QZ("studio:failedToLoadLeaderboard")
        }), Gf && (0, MZ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: QZ("studio:leaderboardEmpty")
        }), !sf && !lZ && !Gf && (0, MZ.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, MZ.jsx)(nZ.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: QZ("general:game")
            }, {
              key: "owner",
              header: QZ("general:owner")
            }, ...null === FZ ? [{
              key: "category",
              header: QZ("general:category")
            }] : [], ...jZ ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: QZ("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: QZ("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: QZ("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: QZ("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: QZ("general:favourites")
            }],
            rows: af,
            getRowKey: ZZ => ZZ.key,
            renderRow: ZZ => (0, MZ.jsxs)("tr", {
              onClick: fZ => {
                null === fZ.target.closest(`[${zZ.f}]`) && sZ(ZZ.url)
              },
              children: [(0, MZ.jsx)(PZ, {
                position: ZZ.position
              }), (0, MZ.jsx)("td", {
                children: (0, MZ.jsx)(SZ.d, {
                  thumbnail: ZZ.thumbnail,
                  name: ZZ.name,
                  ccu: Zf ? null : ZZ.ccu
                })
              }), (0, MZ.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ZZ.owner && "-", null !== ZZ.owner && (0, MZ.jsx)(qZ.h, {
                  playerSocialPreview: ZZ.owner,
                  showLocation: !1
                })]
              }), null === FZ && (0, MZ.jsx)("td", {
                children: (0, pZ.vb)(ZZ.category)
              }), jZ && (0, MZ.jsx)(kZ, {
                discoverability: ZZ.discoverability
              }), (0, MZ.jsx)(UZ, {
                discoverability: ZZ.discoverability
              }), (0, MZ.jsx)(WZ.b, {
                earnings: ZZ.earnings
              }), (0, MZ.jsx)("td", {
                children: null !== ZZ.favourites ? (0, NZ.M)(ZZ.favourites) : "-"
              })]
            })
          })
        }), !lZ && (0, MZ.jsx)(oZ.c, {
          className: "AnimFadeIn",
          page: TZ,
          totalPages: pf,
          onSetPage: ZZ => {
            wZ({
              scope: YZ,
              category: FZ,
              page: ZZ
            })
          }
        })]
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
  10191: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      d: () => gZ,
      h: () => NZ
    });
    var aZ = QZ(10180),
      sZ = QZ(746),
      GZ = QZ(1509),
      pZ = QZ(4513),
      yZ = QZ(1794),
      rZ = QZ(1395);

    function NZ(ZZ) {
      const fZ = (0, aZ.d)(ZZ);
      return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
        minimumFractionDigits: fZ,
        maximumFractionDigits: fZ
      })
    }
    const gZ = [{
      id: "superGems",
      icon: (0, rZ.jsx)(pZ.g, {})
    }, {
      id: "memberCores",
      icon: (0, rZ.jsx)(pZ.e, {})
    }];

    function IZ(ZZ) {
      let {
        earnings: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)();
      return null === fZ ? (0, rZ.jsx)("td", {
        children: "-"
      }) : (0, rZ.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, rZ.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: NZ(fZ.total)
        }), (0, rZ.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: gZ.map((ZZ => {
            let {
              id: aZ,
              icon: sZ
            } = ZZ;
            const GZ = QZ(`creatorMonetise:earningsPerPlayer_${aZ}`),
              pZ = NZ(fZ[aZ]);
            return (0, rZ.jsx)(yZ.h, {
              tooltipInner: GZ,
              hoverOnly: !0,
              children: (0, rZ.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${GZ}: ${pZ}`,
                children: [sZ, pZ]
              })
            }, aZ)
          }))
        })]
      })
    }
  },
  9988: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ
    });
    const aZ = {
      1: QZ(9991),
      2: QZ(1e4),
      3: QZ(10006)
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
  10180: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return Math.round(10 * ZZ) >= 1e3 ? 0 : Math.round(100 * ZZ) < 100 ? 2 : 1
    }

    function sZ(ZZ) {
      const {
        earningsPerPlayer_total: fZ,
        earningsPerPlayer_superGems: QZ,
        earningsPerPlayer_memberCores: aZ
      } = ZZ;
      return void 0 === fZ || void 0 === QZ || void 0 === aZ ? null : {
        total: fZ,
        superGems: QZ,
        memberCores: aZ
      }
    }
    QZ.d(fZ, {
      d: () => aZ,
      e: () => sZ
    })
  },
  8472: () => {},
  9991: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  1e4: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10006: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);