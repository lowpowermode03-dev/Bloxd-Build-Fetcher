export const id = 142;
export const ids = [142];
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
  9602: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => zF
    });
    yF(7883);
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(430),
      pF = yF(9597),
      uF = yF(1275),
      HF = yF(419),
      NF = yF(1272),
      rF = yF(1469),
      AF = yF(1984),
      CF = yF(6523),
      JF = yF(1374),
      GF = yF(7892),
      eF = yF(4887),
      bF = yF(4892),
      vF = yF(1936),
      QF = yF(7032),
      MF = yF(7897),
      wF = yF(1945),
      aF = yF(2001),
      RF = yF(7029),
      qF = yF(4442),
      gF = yF(9609),
      fF = yF(7899),
      tF = yF(9422),
      XF = yF(2038),
      kF = yF(1343);
    const PF = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      nF = 25,
      IF = "scope",
      DF = "category",
      WF = "customGames";
    const KF = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function cF(FF) {
      let {
        position: LF
      } = FF;
      const yF = tF.c[LF];
      return (0, kF.jsxs)("td", {
        className: UF()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== yF,
          [`StudioLeaderboardTopPosition${LF}`]: void 0 !== yF
        }),
        children: [void 0 !== yF && (0, kF.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: yF,
          alt: ""
        }), LF]
      })
    }

    function mF(FF) {
      let {
        discoverability: LF
      } = FF;
      const {
        playsPerDay: yF,
        avgPlaytimeMinutes: VF,
        retention: UF
      } = null === LF ? KF : (0, CF.j)(LF);
      return (0, kF.jsxs)(EF.Fragment, {
        children: [(0, kF.jsx)("td", {
          children: null !== yF ? (0, CF.e)(yF) : "-"
        }), (0, kF.jsx)("td", {
          children: null !== VF ? (0, CF.g)(VF) : "-"
        }), (0, kF.jsx)("td", {
          children: null !== UF ? (0, CF.i)(UF) : "-"
        })]
      })
    }

    function hF(FF) {
      let {
        discoverability: LF
      } = FF;
      return (0, kF.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === LF || void 0 === LF ? void 0 : LF.engagementScore) ? (0, HF.C)(Math.round(LF.engagementScore)) : "-"
      })
    }

    function zF() {
      var FF, LF;
      const {
        t: yF
      } = (0, rF.H)(), VF = (0, aF.useNavigatePreserveSearch)(), {
        userContext: UF,
        isUserContextUpdating: tF
      } = (0, JF.e)(), KF = (0, qF.n)(), [zF, BF] = (0, RF.n)(), oF = (sF = zF.get(IF), PF.some((FF => FF.scope === sF)) ? sF : WF);
      var sF;
      const SF = function(FF) {
          return ZF.$.includes(FF) ? FF : null
        }(zF.get(DF)),
        lF = (0, RF.f)(zF.get(RF.c)),
        [OF, jF] = (0, EF.useState)(null),
        [YF, xF] = (0, EF.useState)(!1);

      function TF(FF) {
        BF((LF => {
          (0, RF.g)(LF, IF, FF.scope === WF ? null : FF.scope), (0, RF.g)(LF, DF, FF.category), (0, RF.j)(LF, FF.page)
        }))
      }
      const iF = !tF && UF.playerHasRank("developer"),
        dF = iF && "allGames" === oF,
        FL = iF && "dormantGames" === oF;
      (0, EF.useEffect)((() => {
        if (tF) return;
        let FF = !1;
        return jF(null), xF(!1), AF.b.getPublishedGamePreviews(UF, {
          searchQuery: null,
          pageNumber: lF,
          pageSize: nF,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== SF ? [SF] : [],
          upAndComing: !1,
          dormantGames: FL,
          sortByEngagementScore: !0,
          firstPartyGameNames: dF ? NF.c : void 0,
          includeOwners: !0
        }).then((LF => {
          FF || jF(LF)
        })).catch((LF => {
          console.error("Failed to load the studio leaderboard", LF), FF || xF(!0)
        })), () => {
          FF = !0
        }
      }), [tF, dF, FL, SF, lF, UF]);
      const LL = null !== (FF = null === OF || void 0 === OF ? void 0 : OF.results) && void 0 !== FF ? FF : null,
        yL = function(FF, LF, yF) {
          const [VF, UF] = (0, EF.useState)({}), ZF = yF ? (null !== FF && void 0 !== FF ? FF : []).flatMap((FF => "firstPartyGame" === FF.type ? [(0, uF.i)(FF.gameNameWithVariation, !0)] : [])).join(",") : "", pF = (0, EF.useMemo)((() => "" === ZF ? [] : ZF.split(",")), [ZF]);
          return (0, EF.useEffect)((() => {
            if (0 === pF.length) return void UF({});
            let FF = !1;
            return AF.b.getGamesByAnalyticsIds(LF, pF).then((LF => {
              FF || UF(LF)
            })).catch((FF => {
              console.error("Failed to load first party discoverability for the studio leaderboard", FF)
            })), () => {
              FF = !0
            }
          }), [pF, LF]), VF
        }(LL, UF, iF),
        EL = null !== LL ? function(FF, LF, yF, EF, VF) {
          return FF.map(((FF, UF) => {
            var ZF;
            const HF = EF + UF + 1;
            if ("customGame" === FF.type) {
              const LF = FF.preview,
                yF = (0, CF.l)(LF) ? LF : null;
              return {
                key: LF.schematicId,
                position: HF,
                thumbnail: (0, kF.jsx)(GF.c, {
                  game: LF
                }),
                name: LF.name,
                owner: FF.owner,
                category: LF.gameCategory,
                ccu: LF.ccu,
                favourites: LF.favourites,
                discoverability: yF,
                earnings: null !== yF ? (0, pF.f)(yF) : null,
                url: (0, XF.p)((0, uF.e)(LF.schematicId))
              }
            }
            const NF = FF.gameNameWithVariation,
              rF = (0, uF.i)(NF, !0);
            return {
              key: NF,
              position: HF,
              thumbnail: (0, kF.jsx)(fF.d, {
                game: NF
              }),
              name: (0, XF.o)(NF, VF),
              owner: null,
              category: (0, XF.g)(NF),
              ccu: (0, qF.c)(NF, LF),
              favourites: null,
              discoverability: null !== (ZF = yF[rF]) && void 0 !== ZF ? ZF : null,
              earnings: null,
              url: (0, XF.p)(rF)
            }
          }))
        }(LL, KF, yL, (lF - 1) * nF, yF) : [],
        VL = !YF && null === OF,
        UL = !VL && !YF && 0 === EL.length,
        ZL = null !== (LF = null === OF || void 0 === OF ? void 0 : OF.totalPages) && void 0 !== LF ? LF : 1;
      return (0, kF.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, kF.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, kF.jsx)("h1", {
            className: "StudioPageTitle",
            children: yF("studio:leaderboard")
          })
        }), (0, kF.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!FL && (0, kF.jsx)("div", {
            children: yF("studio:leaderboardBanner")
          }), FL && (0, kF.jsx)("div", {
            children: yF("studio:leaderboardDormantBanner")
          }), (0, kF.jsx)("div", {
            children: yF("studio:leaderboardMetricsBanner", {
              days: ZF.jb
            })
          })]
        }), iF && (0, kF.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: PF.map((FF => (0, kF.jsx)(vF.R, {
            active: oF === FF.scope,
            onClick: () => {
              TF({
                scope: FF.scope,
                category: SF,
                page: 1
              })
            },
            children: yF(FF.title)
          }, FF.scope)))
        }), (0, kF.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, kF.jsx)(vF.R, {
            active: null === SF,
            onClick: () => {
              TF({
                scope: oF,
                category: null,
                page: 1
              })
            },
            children: yF("studio:leaderboardAllCategories")
          }), ZF.$.map((FF => (0, kF.jsx)(vF.R, {
            active: SF === FF,
            onClick: () => {
              TF({
                scope: oF,
                category: FF,
                page: 1
              })
            },
            children: (0, ZF.tb)(FF)
          }, FF)))]
        }), VL && (0, kF.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, kF.jsx)(wF.c, {})
        }), YF && (0, kF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: yF("studio:failedToLoadLeaderboard")
        }), UL && (0, kF.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: yF("studio:leaderboardEmpty")
        }), !VL && !YF && !UL && (0, kF.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, kF.jsx)(MF.d, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: yF("general:game")
            }, {
              key: "owner",
              header: yF("general:owner")
            }, ...null === SF ? [{
              key: "category",
              header: yF("general:category")
            }] : [], ...iF ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: yF("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: yF("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: yF("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: yF("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: yF("general:favourites")
            }],
            rows: EL,
            getRowKey: FF => FF.key,
            renderRow: FF => (0, kF.jsxs)("tr", {
              onClick: LF => {
                null === LF.target.closest(`[${bF.f}]`) && VF(FF.url)
              },
              children: [(0, kF.jsx)(cF, {
                position: FF.position
              }), (0, kF.jsx)("td", {
                children: (0, kF.jsx)(fF.e, {
                  thumbnail: FF.thumbnail,
                  name: FF.name,
                  ccu: FL ? null : FF.ccu
                })
              }), (0, kF.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === FF.owner && "-", null !== FF.owner && (0, kF.jsx)(eF.i, {
                  playerSocialPreview: FF.owner,
                  showLocation: !1
                })]
              }), null === SF && (0, kF.jsx)("td", {
                children: (0, ZF.tb)(FF.category)
              }), iF && (0, kF.jsx)(hF, {
                discoverability: FF.discoverability
              }), (0, kF.jsx)(mF, {
                discoverability: FF.discoverability
              }), (0, kF.jsx)(gF.d, {
                earnings: FF.earnings
              }), (0, kF.jsx)("td", {
                children: null !== FF.favourites ? (0, HF.C)(FF.favourites) : "-"
              })]
            })
          })
        }), !YF && (0, kF.jsx)(QF.c, {
          className: "AnimFadeIn",
          page: lF,
          totalPages: ZL,
          onSetPage: FF => {
            TF({
              scope: oF,
              category: SF,
              page: FF
            })
          }
        })]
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
  9609: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      g: () => NF,
      j: () => HF
    });
    var EF = yF(9597),
      VF = yF(419),
      UF = yF(1469),
      ZF = yF(4183),
      pF = yF(1803),
      uF = yF(1343);

    function HF(FF) {
      const LF = (0, EF.d)(FF);
      return 0 === LF ? (0, VF.C)(Math.round(FF)) : FF.toLocaleString(void 0, {
        minimumFractionDigits: LF,
        maximumFractionDigits: LF
      })
    }
    const NF = [{
      id: "superGems",
      icon: (0, uF.jsx)(ZF.n, {})
    }, {
      id: "memberCores",
      icon: (0, uF.jsx)(ZF.h, {})
    }];

    function rF(FF) {
      let {
        earnings: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)();
      return null === LF ? (0, uF.jsx)("td", {
        children: "-"
      }) : (0, uF.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, uF.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: HF(LF.total)
        }), (0, uF.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: NF.map((FF => {
            let {
              id: EF,
              icon: VF
            } = FF;
            const UF = yF(`creatorMonetise:earningsPerPlayer_${EF}`),
              ZF = HF(LF[EF]);
            return (0, uF.jsx)(pF.e, {
              tooltipInner: UF,
              hoverOnly: !0,
              children: (0, uF.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${UF}: ${ZF}`,
                children: [VF, ZF]
              })
            }, EF)
          }))
        })]
      })
    }
  },
  9422: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = {
      1: yF(9428),
      2: yF(9435),
      3: yF(9440)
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
  9597: (FF, LF, yF) => {
    function EF(FF) {
      return Math.round(10 * FF) >= 1e3 ? 0 : Math.round(100 * FF) < 100 ? 2 : 1
    }

    function VF(FF) {
      const {
        earningsPerPlayer_total: LF,
        earningsPerPlayer_superGems: yF,
        earningsPerPlayer_memberCores: EF
      } = FF;
      return void 0 === LF || void 0 === yF || void 0 === EF ? null : {
        total: LF,
        superGems: yF,
        memberCores: EF
      }
    }
    yF.d(LF, {
      d: () => EF,
      f: () => VF
    })
  },
  7883: () => {},
  9428: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9435: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9440: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);