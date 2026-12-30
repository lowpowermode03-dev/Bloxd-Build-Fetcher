export const id = 143;
export const ids = [143];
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
  10499: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => ZK
    });
    iK(8724);
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(438),
      VK = iK(10494),
      rK = iK(1309),
      QK = iK(710),
      WK = iK(1303),
      UK = iK(1496),
      vK = iK(2018),
      sK = iK(7199),
      jK = iK(1397),
      tK = iK(8732),
      RK = iK(3406),
      cK = iK(3765),
      PK = iK(1974),
      uK = iK(7743),
      YK = iK(8734),
      qK = iK(1988),
      gK = iK(2029),
      IK = iK(7734),
      LK = iK(5237),
      HK = iK(10508),
      hK = iK(8741),
      NK = iK(10269),
      bK = iK(2060),
      CK = iK(1368);
    const DK = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      JK = 25,
      MK = "scope",
      OK = "category",
      dK = "customGames";
    const fK = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function eK(KK) {
      let {
        position: wK
      } = KK;
      const iK = NK.d[wK];
      return (0, CK.jsxs)("td", {
        className: AK()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== iK,
          [`StudioLeaderboardTopPosition${wK}`]: void 0 !== iK
        }),
        children: [void 0 !== iK && (0, CK.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: iK,
          alt: ""
        }), wK]
      })
    }

    function oK(KK) {
      let {
        discoverability: wK
      } = KK;
      const {
        playsPerDay: iK,
        avgPlaytimeMinutes: aK,
        retention: AK
      } = null === wK ? fK : (0, sK.n)(wK);
      return (0, CK.jsxs)(pK.Fragment, {
        children: [(0, CK.jsx)("td", {
          children: null !== iK ? (0, sK.d)(iK) : "-"
        }), (0, CK.jsx)("td", {
          children: null !== aK ? (0, sK.h)(aK) : "-"
        }), (0, CK.jsx)("td", {
          children: null !== AK ? (0, sK.l)(AK) : "-"
        })]
      })
    }

    function FK(KK) {
      let {
        discoverability: wK
      } = KK;
      return (0, CK.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === wK || void 0 === wK ? void 0 : wK.engagementScore) ? (0, QK.I)(Math.round(wK.engagementScore)) : "-"
      })
    }

    function ZK() {
      var KK, wK;
      const {
        t: iK
      } = (0, UK.C)(), aK = (0, gK.useNavigatePreserveSearch)(), {
        userContext: AK,
        isUserContextUpdating: NK
      } = (0, jK.c)(), fK = (0, LK.t)(), [ZK, xK] = (0, IK.o)(), yK = (zK = ZK.get(MK), DK.some((KK => KK.scope === zK)) ? zK : dK);
      var zK;
      const SK = function(KK) {
          return XK.pb.includes(KK) ? KK : null
        }(ZK.get(OK)),
        mK = (0, IK.g)(ZK.get(IK.c)),
        [TK, GK] = (0, pK.useState)(null),
        [EK, kK] = (0, pK.useState)(!1);

      function lK(KK) {
        xK((wK => {
          (0, IK.k)(wK, MK, KK.scope === dK ? null : KK.scope), (0, IK.k)(wK, OK, KK.category), (0, IK.l)(wK, KK.page)
        }))
      }
      const nK = !NK && AK.playerHasRank("developer"),
        BK = nK && "allGames" === yK,
        Kw = nK && "dormantGames" === yK;
      (0, pK.useEffect)((() => {
        if (NK) return;
        let KK = !1;
        return GK(null), kK(!1), vK.e.getPublishedGamePreviews(AK, {
          searchQuery: null,
          pageNumber: mK,
          pageSize: JK,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== SK ? [SK] : [],
          upAndComing: !1,
          dormantGames: Kw,
          sortByEngagementScore: !0,
          firstPartyGameNames: BK ? WK.b : void 0,
          includeOwners: !0
        }).then((wK => {
          KK || GK(wK)
        })).catch((wK => {
          console.error("Failed to load the studio leaderboard", wK), KK || kK(!0)
        })), () => {
          KK = !0
        }
      }), [NK, BK, Kw, SK, mK, AK]);
      const ww = null !== (KK = null === TK || void 0 === TK ? void 0 : TK.results) && void 0 !== KK ? KK : null,
        iw = function(KK, wK, iK) {
          const [aK, AK] = (0, pK.useState)({}), XK = iK ? (null !== KK && void 0 !== KK ? KK : []).flatMap((KK => "firstPartyGame" === KK.type ? [(0, rK.d)(KK.gameNameWithVariation, !0)] : [])).join(",") : "", VK = (0, pK.useMemo)((() => "" === XK ? [] : XK.split(",")), [XK]);
          return (0, pK.useEffect)((() => {
            if (0 === VK.length) return void AK({});
            let KK = !1;
            return vK.e.getGamesByAnalyticsIds(wK, VK).then((wK => {
              KK || AK(wK)
            })).catch((KK => {
              console.error("Failed to load first party discoverability for the studio leaderboard", KK)
            })), () => {
              KK = !0
            }
          }), [VK, wK]), aK
        }(ww, AK, nK),
        pw = null !== ww ? function(KK, wK, iK, pK, aK) {
          return KK.map(((KK, AK) => {
            var XK;
            const QK = pK + AK + 1;
            if ("customGame" === KK.type) {
              const wK = KK.preview,
                iK = (0, sK.s)(wK) ? wK : null;
              return {
                key: wK.schematicId,
                position: QK,
                thumbnail: (0, CK.jsx)(tK.d, {
                  game: wK
                }),
                name: wK.name,
                owner: KK.owner,
                category: wK.gameCategory,
                ccu: wK.ccu,
                favourites: wK.favourites,
                discoverability: iK,
                earnings: null !== iK ? (0, VK.e)(iK) : null,
                url: (0, bK.u)((0, rK.c)(wK.schematicId))
              }
            }
            const WK = KK.gameNameWithVariation,
              UK = (0, rK.d)(WK, !0);
            return {
              key: WK,
              position: QK,
              thumbnail: (0, CK.jsx)(hK.c, {
                game: WK
              }),
              name: (0, bK.r)(WK, aK),
              owner: null,
              category: (0, bK.j)(WK),
              ccu: (0, LK.e)(WK, wK),
              favourites: null,
              discoverability: null !== (XK = iK[UK]) && void 0 !== XK ? XK : null,
              earnings: null,
              url: (0, bK.u)(UK)
            }
          }))
        }(ww, fK, iw, (mK - 1) * JK, iK) : [],
        aw = !EK && null === TK,
        Aw = !aw && !EK && 0 === pw.length,
        Xw = null !== (wK = null === TK || void 0 === TK ? void 0 : TK.totalPages) && void 0 !== wK ? wK : 1;
      return (0, CK.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, CK.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, CK.jsx)("h1", {
            className: "StudioPageTitle",
            children: iK("studio:leaderboard")
          })
        }), (0, CK.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!Kw && (0, CK.jsx)("div", {
            children: iK("studio:leaderboardBanner")
          }), Kw && (0, CK.jsx)("div", {
            children: iK("studio:leaderboardDormantBanner")
          }), (0, CK.jsx)("div", {
            children: iK("studio:leaderboardMetricsBanner", {
              days: XK.zb
            })
          })]
        }), nK && (0, CK.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: DK.map((KK => (0, CK.jsx)(PK._, {
            active: yK === KK.scope,
            onClick: () => {
              lK({
                scope: KK.scope,
                category: SK,
                page: 1
              })
            },
            children: iK(KK.title)
          }, KK.scope)))
        }), (0, CK.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, CK.jsx)(PK._, {
            active: null === SK,
            onClick: () => {
              lK({
                scope: yK,
                category: null,
                page: 1
              })
            },
            children: iK("studio:leaderboardAllCategories")
          }), XK.pb.map((KK => (0, CK.jsx)(PK._, {
            active: SK === KK,
            onClick: () => {
              lK({
                scope: yK,
                category: KK,
                page: 1
              })
            },
            children: (0, XK.Hb)(KK)
          }, KK)))]
        }), aw && (0, CK.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, CK.jsx)(qK.e, {})
        }), EK && (0, CK.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: iK("studio:failedToLoadLeaderboard")
        }), Aw && (0, CK.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: iK("studio:leaderboardEmpty")
        }), !aw && !EK && !Aw && (0, CK.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, CK.jsx)(YK.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: iK("general:game")
            }, {
              key: "owner",
              header: iK("general:owner")
            }, ...null === SK ? [{
              key: "category",
              header: iK("general:category")
            }] : [], ...nK ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: iK("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: iK("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: iK("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: iK("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: iK("general:favourites")
            }],
            rows: pw,
            getRowKey: KK => KK.key,
            renderRow: KK => (0, CK.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: wK => {
                null === wK.target.closest(`[${cK.e}]`) && aK(KK.url)
              },
              children: [(0, CK.jsx)(eK, {
                position: KK.position
              }), (0, CK.jsx)("td", {
                children: (0, CK.jsx)(hK.e, {
                  thumbnail: KK.thumbnail,
                  name: KK.name,
                  ccu: Kw ? null : KK.ccu
                })
              }), (0, CK.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === KK.owner && "-", null !== KK.owner && (0, CK.jsx)(RK.c, {
                  playerSocialPreview: KK.owner,
                  showLocation: !1
                })]
              }), null === SK && (0, CK.jsx)("td", {
                children: (0, XK.Hb)(KK.category)
              }), nK && (0, CK.jsx)(FK, {
                discoverability: KK.discoverability
              }), (0, CK.jsx)(oK, {
                discoverability: KK.discoverability
              }), (0, CK.jsx)(HK.e, {
                earnings: KK.earnings
              }), (0, CK.jsx)("td", {
                children: null !== KK.favourites ? (0, QK.I)(KK.favourites) : "-"
              })]
            })
          })
        }), !EK && (0, CK.jsx)(uK.e, {
          className: "AnimFadeIn",
          page: mK,
          totalPages: Xw,
          onSetPage: KK => {
            lK({
              scope: yK,
              category: SK,
              page: KK
            })
          }
        })]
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
  10508: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK,
      i: () => WK,
      m: () => QK
    });
    var pK = iK(10494),
      aK = iK(710),
      AK = iK(1496),
      XK = iK(4942),
      VK = iK(1862),
      rK = iK(1368);

    function QK(KK) {
      const wK = (0, pK.b)(KK);
      return 0 === wK ? (0, aK.I)(Math.round(KK)) : KK.toLocaleString(void 0, {
        minimumFractionDigits: wK,
        maximumFractionDigits: wK
      })
    }
    const WK = [{
      id: "superGems",
      icon: (0, rK.jsx)(XK.n, {})
    }, {
      id: "memberCores",
      icon: (0, rK.jsx)(XK.g, {})
    }];

    function UK(KK) {
      let {
        earnings: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)();
      return null === wK ? (0, rK.jsx)("td", {
        children: "-"
      }) : (0, rK.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, rK.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: QK(wK.total)
        }), (0, rK.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: WK.map((KK => {
            let {
              id: pK,
              icon: aK
            } = KK;
            const AK = iK(`creatorMonetise:earningsPerPlayer_${pK}`),
              XK = QK(wK[pK]);
            return (0, rK.jsx)(VK.d, {
              tooltipInner: AK,
              hoverOnly: !0,
              children: (0, rK.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${AK}: ${XK}`,
                children: [aK, XK]
              })
            }, pK)
          }))
        })]
      })
    }
  },
  10269: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    const pK = {
      1: iK(10278),
      2: iK(10282),
      3: iK(10286)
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
  10494: (KK, wK, iK) => {
    function pK(KK) {
      return Math.round(10 * KK) >= 1e3 ? 0 : Math.round(100 * KK) < 100 ? 2 : 1
    }

    function aK(KK) {
      const {
        earningsPerPlayer_total: wK,
        earningsPerPlayer_superGems: iK,
        earningsPerPlayer_memberCores: pK
      } = KK;
      return void 0 === wK || void 0 === iK || void 0 === pK ? null : {
        total: wK,
        superGems: iK,
        memberCores: pK
      }
    }
    iK.d(wK, {
      b: () => pK,
      e: () => aK
    })
  },
  8724: () => {},
  10278: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10282: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10286: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);