export const id = 144;
export const ids = [144];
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
  10592: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => LC
    });
    zC(8806);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(481),
      yC = zC(10589),
      kC = zC(1398),
      GC = zC(810),
      vC = zC(1395),
      pC = zC(1598),
      nC = zC(2052),
      MC = zC(7361),
      NC = zC(1473),
      iC = zC(8811),
      tC = zC(3487),
      JC = zC(3831),
      fC = zC(1992),
      UC = zC(7877),
      SC = zC(8818),
      PC = zC(2009),
      WC = zC(2068),
      VC = zC(7874),
      aC = zC(5334),
      HC = zC(10599),
      RC = zC(8821),
      OC = zC(10352),
      bC = zC(2099),
      xC = zC(1449);
    const ZC = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      EC = 25,
      QC = "scope",
      DC = "category",
      uC = "customGames";

    function qC(CC) {
      return gC.eb.includes(CC) ? CC : null
    }
    const dC = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function hC(CC, FC, zC, IC, wC) {
      return CC.map(((CC, cC) => {
        var gC;
        const GC = IC + cC + 1;
        if ("customGame" === CC.type) {
          const FC = CC.preview,
            zC = (0, MC.s)(FC) ? FC : null;
          return {
            key: FC.schematicId,
            position: GC,
            thumbnail: (0, xC.jsx)(iC.c, {
              game: FC
            }),
            name: FC.name,
            owner: CC.owner,
            category: FC.gameCategory,
            ccu: FC.ccu,
            favourites: FC.favourites,
            discoverability: zC,
            earnings: null !== zC ? (0, yC.g)(zC) : null,
            url: (0, bC.p)((0, kC.b)(FC.schematicId))
          }
        }
        const vC = CC.gameNameWithVariation,
          pC = (0, kC.c)(vC, !0);
        return {
          key: vC,
          position: GC,
          thumbnail: (0, xC.jsx)(RC.b, {
            game: vC
          }),
          name: (0, bC.m)(vC, wC),
          owner: null,
          category: (0, bC.i)(vC),
          ccu: (0, aC.c)(vC, FC),
          favourites: null,
          discoverability: null !== (gC = zC[pC]) && void 0 !== gC ? gC : null,
          earnings: null,
          url: (0, bC.p)(pC)
        }
      }))
    }

    function TC(CC, FC, zC) {
      const [wC, cC] = (0, IC.useState)({}), gC = zC ? (null !== CC && void 0 !== CC ? CC : []).flatMap((CC => "firstPartyGame" === CC.type ? [(0, kC.c)(CC.gameNameWithVariation, !0)] : [])).join(",") : "", yC = (0, IC.useMemo)((() => "" === gC ? [] : gC.split(",")), [gC]);
      return (0, IC.useEffect)((() => {
        if (0 === yC.length) return void cC({});
        let CC = !1;
        return nC.d.getGamesByAnalyticsIds(FC, yC).then((FC => {
          CC || cC(FC)
        })).catch((CC => {
          console.error("Failed to load first party discoverability for the studio leaderboard", CC)
        })), () => {
          CC = !0
        }
      }), [yC, FC]), wC
    }

    function BC(CC) {
      let {
        position: FC
      } = CC;
      const zC = OC.b[FC];
      return (0, xC.jsxs)("td", {
        className: cC()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== zC,
          [`StudioLeaderboardTopPosition${FC}`]: void 0 !== zC
        }),
        children: [void 0 !== zC && (0, xC.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: zC,
          alt: ""
        }), FC]
      })
    }

    function XC(CC) {
      let {
        discoverability: FC
      } = CC;
      const {
        playsPerDay: zC,
        avgPlaytimeMinutes: wC,
        retention: cC
      } = null === FC ? dC : (0, MC.n)(FC);
      return (0, xC.jsxs)(IC.Fragment, {
        children: [(0, xC.jsx)("td", {
          children: null !== zC ? (0, MC.e)(zC) : "-"
        }), (0, xC.jsx)("td", {
          children: null !== wC ? (0, MC.f)(wC) : "-"
        }), (0, xC.jsx)("td", {
          children: null !== cC ? (0, MC.j)(cC) : "-"
        })]
      })
    }

    function mC(CC) {
      let {
        discoverability: FC
      } = CC;
      return (0, xC.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === FC || void 0 === FC ? void 0 : FC.engagementScore) ? (0, GC.J)(Math.round(FC.engagementScore)) : "-"
      })
    }

    function LC() {
      var CC, FC;
      const {
        t: zC
      } = (0, pC.D)(), wC = (0, WC.useNavigatePreserveSearch)(), {
        userContext: cC,
        isUserContextUpdating: yC
      } = (0, NC.d)(), kC = (0, aC.k)(), [MC, iC] = (0, VC.k)(), OC = (bC = MC.get(QC), ZC.some((CC => CC.scope === bC)) ? bC : uC);
      var bC;
      const dC = qC(MC.get(DC)),
        LC = (0, VC.c)(MC.get(VC.b)),
        [lC, eC] = (0, IC.useState)(null),
        [sC, jC] = (0, IC.useState)(!1);

      function KC(CC) {
        iC((FC => {
          (0, VC.f)(FC, QC, CC.scope === uC ? null : CC.scope), (0, VC.f)(FC, DC, CC.category), (0, VC.i)(FC, CC.page)
        }))
      }
      const YC = !yC && cC.playerHasRank("developer"),
        rC = YC && "allGames" === OC,
        AC = YC && "dormantGames" === OC;
      (0, IC.useEffect)((() => {
        if (yC) return;
        let CC = !1;
        return eC(null), jC(!1), nC.d.getPublishedGamePreviews(cC, {
          searchQuery: null,
          pageNumber: LC,
          pageSize: EC,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== dC ? [dC] : [],
          upAndComing: !1,
          dormantGames: AC,
          sortByEngagementScore: !0,
          firstPartyGameNames: rC ? vC.d : void 0,
          includeOwners: !0
        }).then((FC => {
          CC || eC(FC)
        })).catch((FC => {
          console.error("Failed to load the studio leaderboard", FC), CC || jC(!0)
        })), () => {
          CC = !0
        }
      }), [yC, rC, AC, dC, LC, cC]);
      const oC = null !== (CC = null === lC || void 0 === lC ? void 0 : lC.results) && void 0 !== CC ? CC : null,
        CF = TC(oC, cC, YC),
        FF = null !== oC ? hC(oC, kC, CF, (LC - 1) * EC, zC) : [],
        zF = !sC && null === lC,
        IF = !zF && !sC && 0 === FF.length,
        wF = null !== (FC = null === lC || void 0 === lC ? void 0 : lC.totalPages) && void 0 !== FC ? FC : 1;
      return (0, xC.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, xC.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, xC.jsx)("h1", {
            className: "StudioPageTitle",
            children: zC("studio:leaderboard")
          })
        }), (0, xC.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!AC && (0, xC.jsx)("div", {
            children: zC("studio:leaderboardBanner")
          }), AC && (0, xC.jsx)("div", {
            children: zC("studio:leaderboardDormantBanner")
          }), (0, xC.jsx)("div", {
            children: zC("studio:leaderboardMetricsBanner", {
              days: gC.lb
            })
          })]
        }), YC && (0, xC.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: ZC.map((CC => (0, xC.jsx)(fC.bb, {
            active: OC === CC.scope,
            onClick: () => {
              KC({
                scope: CC.scope,
                category: dC,
                page: 1
              })
            },
            children: zC(CC.title)
          }, CC.scope)))
        }), (0, xC.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, xC.jsx)(fC.bb, {
            active: null === dC,
            onClick: () => {
              KC({
                scope: OC,
                category: null,
                page: 1
              })
            },
            children: zC("studio:leaderboardAllCategories")
          }), gC.eb.map((CC => (0, xC.jsx)(fC.bb, {
            active: dC === CC,
            onClick: () => {
              KC({
                scope: OC,
                category: CC,
                page: 1
              })
            },
            children: (0, gC.qb)(CC)
          }, CC)))]
        }), zF && (0, xC.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, xC.jsx)(PC.b, {})
        }), sC && (0, xC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: zC("studio:failedToLoadLeaderboard")
        }), IF && (0, xC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: zC("studio:leaderboardEmpty")
        }), !zF && !sC && !IF && (0, xC.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, xC.jsx)(SC.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: zC("general:game")
            }, {
              key: "owner",
              header: zC("general:owner")
            }, ...null === dC ? [{
              key: "category",
              header: zC("general:category")
            }] : [], ...YC ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: zC("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: zC("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: zC("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: zC("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: zC("general:favourites")
            }],
            rows: FF,
            getRowKey: CC => CC.key,
            renderRow: CC => (0, xC.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: FC => {
                null === FC.target.closest(`[${JC.g}]`) && wC(CC.url)
              },
              children: [(0, xC.jsx)(BC, {
                position: CC.position
              }), (0, xC.jsx)("td", {
                children: (0, xC.jsx)(RC.d, {
                  thumbnail: CC.thumbnail,
                  name: CC.name,
                  ccu: AC ? null : CC.ccu
                })
              }), (0, xC.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === CC.owner && "-", null !== CC.owner && (0, xC.jsx)(tC.g, {
                  playerSocialPreview: CC.owner,
                  showLocation: !1
                })]
              }), null === dC && (0, xC.jsx)("td", {
                children: (0, gC.qb)(CC.category)
              }), YC && (0, xC.jsx)(mC, {
                discoverability: CC.discoverability
              }), (0, xC.jsx)(XC, {
                discoverability: CC.discoverability
              }), (0, xC.jsx)(HC.e, {
                earnings: CC.earnings
              }), (0, xC.jsx)("td", {
                children: null !== CC.favourites ? (0, GC.J)(CC.favourites) : "-"
              })]
            })
          })
        }), !sC && (0, xC.jsx)(UC.d, {
          className: "AnimFadeIn",
          page: LC,
          totalPages: wF,
          onSetPage: CC => {
            KC({
              scope: OC,
              category: dC,
              page: CC
            })
          }
        })]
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
  10599: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      i: () => vC,
      k: () => GC
    });
    var IC = zC(10589),
      wC = zC(810),
      cC = zC(1598),
      gC = zC(5043),
      yC = zC(1889),
      kC = zC(1449);

    function GC(CC) {
      const FC = (0, IC.d)(CC);
      return 0 === FC ? (0, wC.J)(Math.round(CC)) : CC.toLocaleString(void 0, {
        minimumFractionDigits: FC,
        maximumFractionDigits: FC
      })
    }
    const vC = [{
      id: "superGems",
      icon: (0, kC.jsx)(gC.h, {})
    }, {
      id: "memberCores",
      icon: (0, kC.jsx)(gC.e, {})
    }];

    function pC(CC) {
      let {
        earnings: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)();
      return null === FC ? (0, kC.jsx)("td", {
        children: "-"
      }) : (0, kC.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, kC.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: GC(FC.total)
        }), (0, kC.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: vC.map((CC => {
            let {
              id: IC,
              icon: wC
            } = CC;
            const cC = zC(`creatorMonetise:earningsPerPlayer_${IC}`),
              gC = GC(FC[IC]);
            return (0, kC.jsx)(yC.g, {
              tooltipInner: cC,
              hoverOnly: !0,
              children: (0, kC.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${cC}: ${gC}`,
                children: [wC, gC]
              })
            }, IC)
          }))
        })]
      })
    }
  },
  10352: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
      1: zC(10354),
      2: zC(10356),
      3: zC(10365)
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
  10589: (CC, FC, zC) => {
    function IC(CC) {
      return Math.round(10 * CC) >= 1e3 ? 0 : Math.round(100 * CC) < 100 ? 2 : 1
    }

    function wC(CC) {
      const {
        earningsPerPlayer_total: FC,
        earningsPerPlayer_superGems: zC,
        earningsPerPlayer_memberCores: IC
      } = CC;
      return void 0 === FC || void 0 === zC || void 0 === IC ? null : {
        total: FC,
        superGems: zC,
        memberCores: IC
      }
    }
    zC.d(FC, {
      d: () => IC,
      g: () => wC
    })
  },
  8806: () => {},
  10354: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10356: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10365: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);