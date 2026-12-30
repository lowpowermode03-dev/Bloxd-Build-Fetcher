export const id = 143;
export const ids = [143];
export const modules = {
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10307: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => kw
    });
    xw(8617);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(486),
      Ow = xw(10300),
      Ww = xw(1390),
      Sw = xw(801),
      Cw = xw(1382),
      Hw = xw(1567),
      bw = xw(2100),
      mw = xw(7152),
      Dw = xw(1473),
      Yw = xw(8621),
      tw = xw(3440),
      Mw = xw(3783),
      nw = xw(2053),
      Vw = xw(7667),
      Iw = xw(8630),
      Nw = xw(2059),
      Pw = xw(2125),
      yw = xw(7659),
      Ew = xw(5207),
      fw = xw(10310),
      Jw = xw(8633),
      pw = xw(10093),
      Tw = xw(2164),
      Uw = xw(1446);
    const iw = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      aw = 25,
      Aw = "scope",
      jw = "category",
      hw = "customGames";
    const qw = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function uw(ww) {
      let {
        position: dw
      } = ww;
      const xw = pw.b[dw];
      return (0, Uw.jsxs)("td", {
        className: ow()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== xw,
          [`StudioLeaderboardTopPosition${dw}`]: void 0 !== xw
        }),
        children: [void 0 !== xw && (0, Uw.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: xw,
          alt: ""
        }), dw]
      })
    }

    function rw(ww) {
      let {
        discoverability: dw
      } = ww;
      const {
        playsPerDay: xw,
        avgPlaytimeMinutes: Kw,
        retention: ow
      } = null === dw ? qw : (0, mw.k)(dw);
      return (0, Uw.jsxs)(sw.Fragment, {
        children: [(0, Uw.jsx)("td", {
          children: null !== xw ? (0, mw.b)(xw) : "-"
        }), (0, Uw.jsx)("td", {
          children: null !== Kw ? (0, mw.f)(Kw) : "-"
        }), (0, Uw.jsx)("td", {
          children: null !== ow ? (0, mw.g)(ow) : "-"
        })]
      })
    }

    function lw(ww) {
      let {
        discoverability: dw
      } = ww;
      return (0, Uw.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === dw || void 0 === dw ? void 0 : dw.engagementScore) ? (0, Sw.J)(Math.round(dw.engagementScore)) : "-"
      })
    }

    function kw() {
      var ww, dw;
      const {
        t: xw
      } = (0, Hw.I)(), Kw = (0, Pw.useNavigatePreserveSearch)(), {
        userContext: ow,
        isUserContextUpdating: pw
      } = (0, Dw.b)(), qw = (0, Ew.j)(), [kw, Qw] = (0, yw.o)(), Rw = (zw = kw.get(Aw), iw.some((ww => ww.scope === zw)) ? zw : hw);
      var zw;
      const ew = function(ww) {
          return vw.pb.includes(ww) ? ww : null
        }(kw.get(jw)),
        Gw = (0, yw.g)(kw.get(yw.d)),
        [Fw, Zw] = (0, sw.useState)(null),
        [Xw, Bw] = (0, sw.useState)(!1);

      function Lw(ww) {
        Qw((dw => {
          (0, yw.k)(dw, Aw, ww.scope === hw ? null : ww.scope), (0, yw.k)(dw, jw, ww.category), (0, yw.l)(dw, ww.page)
        }))
      }
      const gw = !pw && ow.playerHasRank("developer"),
        wd = gw && "allGames" === Rw,
        dd = gw && "dormantGames" === Rw;
      (0, sw.useEffect)((() => {
        if (pw) return;
        let ww = !1;
        return Zw(null), Bw(!1), bw.d.getPublishedGamePreviews(ow, {
          searchQuery: null,
          pageNumber: Gw,
          pageSize: aw,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== ew ? [ew] : [],
          upAndComing: !1,
          dormantGames: dd,
          sortByEngagementScore: !0,
          firstPartyGameNames: wd ? Cw.d : void 0,
          includeOwners: !0
        }).then((dw => {
          ww || Zw(dw)
        })).catch((dw => {
          console.error("Failed to load the studio leaderboard", dw), ww || Bw(!0)
        })), () => {
          ww = !0
        }
      }), [pw, wd, dd, ew, Gw, ow]);
      const xd = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.results) && void 0 !== ww ? ww : null,
        sd = function(ww, dw, xw) {
          const [Kw, ow] = (0, sw.useState)({}), vw = xw ? (null !== ww && void 0 !== ww ? ww : []).flatMap((ww => "firstPartyGame" === ww.type ? [(0, Ww.g)(ww.gameNameWithVariation, !0)] : [])).join(",") : "", Ow = (0, sw.useMemo)((() => "" === vw ? [] : vw.split(",")), [vw]);
          return (0, sw.useEffect)((() => {
            if (0 === Ow.length) return void ow({});
            let ww = !1;
            return bw.d.getGamesByAnalyticsIds(dw, Ow).then((dw => {
              ww || ow(dw)
            })).catch((ww => {
              console.error("Failed to load first party discoverability for the studio leaderboard", ww)
            })), () => {
              ww = !0
            }
          }), [Ow, dw]), Kw
        }(xd, ow, gw),
        Kd = null !== xd ? function(ww, dw, xw, sw, Kw) {
          return ww.map(((ww, ow) => {
            var vw;
            const Sw = sw + ow + 1;
            if ("customGame" === ww.type) {
              const dw = ww.preview,
                xw = (0, mw.r)(dw) ? dw : null;
              return {
                key: dw.schematicId,
                position: Sw,
                thumbnail: (0, Uw.jsx)(Yw.c, {
                  game: dw
                }),
                name: dw.name,
                owner: ww.owner,
                category: dw.gameCategory,
                ccu: dw.ccu,
                favourites: dw.favourites,
                discoverability: xw,
                earnings: null !== xw ? (0, Ow.f)(xw) : null,
                url: (0, Tw.r)((0, Ww.c)(dw.schematicId))
              }
            }
            const Cw = ww.gameNameWithVariation,
              Hw = (0, Ww.g)(Cw, !0);
            return {
              key: Cw,
              position: Sw,
              thumbnail: (0, Uw.jsx)(Jw.b, {
                game: Cw
              }),
              name: (0, Tw.q)(Cw, Kw),
              owner: null,
              category: (0, Tw.h)(Cw),
              ccu: (0, Ew.d)(Cw, dw),
              favourites: null,
              discoverability: null !== (vw = xw[Hw]) && void 0 !== vw ? vw : null,
              earnings: null,
              url: (0, Tw.r)(Hw)
            }
          }))
        }(xd, qw, sd, (Gw - 1) * aw, xw) : [],
        od = !Xw && null === Fw,
        vd = !od && !Xw && 0 === Kd.length,
        Od = null !== (dw = null === Fw || void 0 === Fw ? void 0 : Fw.totalPages) && void 0 !== dw ? dw : 1;
      return (0, Uw.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Uw.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Uw.jsx)("h1", {
            className: "StudioPageTitle",
            children: xw("studio:leaderboard")
          })
        }), (0, Uw.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!dd && (0, Uw.jsx)("div", {
            children: xw("studio:leaderboardBanner")
          }), dd && (0, Uw.jsx)("div", {
            children: xw("studio:leaderboardDormantBanner")
          }), (0, Uw.jsx)("div", {
            children: xw("studio:leaderboardMetricsBanner", {
              days: vw.zb
            })
          })]
        }), gw && (0, Uw.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: iw.map((ww => (0, Uw.jsx)(nw.Y, {
            active: Rw === ww.scope,
            onClick: () => {
              Lw({
                scope: ww.scope,
                category: ew,
                page: 1
              })
            },
            children: xw(ww.title)
          }, ww.scope)))
        }), (0, Uw.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Uw.jsx)(nw.Y, {
            active: null === ew,
            onClick: () => {
              Lw({
                scope: Rw,
                category: null,
                page: 1
              })
            },
            children: xw("studio:leaderboardAllCategories")
          }), vw.pb.map((ww => (0, Uw.jsx)(nw.Y, {
            active: ew === ww,
            onClick: () => {
              Lw({
                scope: Rw,
                category: ww,
                page: 1
              })
            },
            children: (0, vw.Jb)(ww)
          }, ww)))]
        }), od && (0, Uw.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Uw.jsx)(Nw.b, {})
        }), Xw && (0, Uw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xw("studio:failedToLoadLeaderboard")
        }), vd && (0, Uw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xw("studio:leaderboardEmpty")
        }), !od && !Xw && !vd && (0, Uw.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Uw.jsx)(Iw.e, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: xw("general:game")
            }, {
              key: "owner",
              header: xw("general:owner")
            }, ...null === ew ? [{
              key: "category",
              header: xw("general:category")
            }] : [], ...gw ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: xw("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: xw("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: xw("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: xw("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: xw("general:favourites")
            }],
            rows: Kd,
            getRowKey: ww => ww.key,
            renderRow: ww => (0, Uw.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: dw => {
                null === dw.target.closest(`[${Mw.f}]`) && Kw(ww.url)
              },
              children: [(0, Uw.jsx)(uw, {
                position: ww.position
              }), (0, Uw.jsx)("td", {
                children: (0, Uw.jsx)(Jw.d, {
                  thumbnail: ww.thumbnail,
                  name: ww.name,
                  ccu: dd ? null : ww.ccu
                })
              }), (0, Uw.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === ww.owner && "-", null !== ww.owner && (0, Uw.jsx)(tw.d, {
                  playerSocialPreview: ww.owner,
                  showLocation: !1
                })]
              }), null === ew && (0, Uw.jsx)("td", {
                children: (0, vw.Jb)(ww.category)
              }), gw && (0, Uw.jsx)(lw, {
                discoverability: ww.discoverability
              }), (0, Uw.jsx)(rw, {
                discoverability: ww.discoverability
              }), (0, Uw.jsx)(fw.d, {
                earnings: ww.earnings
              }), (0, Uw.jsx)("td", {
                children: null !== ww.favourites ? (0, Sw.J)(ww.favourites) : "-"
              })]
            })
          })
        }), !Xw && (0, Uw.jsx)(Vw.c, {
          className: "AnimFadeIn",
          page: Gw,
          totalPages: Od,
          onSetPage: ww => {
            Lw({
              scope: Rw,
              category: ew,
              page: ww
            })
          }
        })]
      })
    }
  },
  8633: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      d: () => Sw
    });
    var sw = xw(801),
      Kw = xw(1567),
      ow = xw(1912),
      vw = xw(2164),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        ccu: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)(), vw = xw("studio:liveCcu", {
        players: (0, sw.J)(dw)
      });
      return (0, Ow.jsx)(ow.g, {
        tooltipInner: vw,
        hoverOnly: !0,
        children: (0, Ow.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": vw,
          children: (0, sw.J)(dw)
        })
      })
    }

    function Sw(ww) {
      let {
        thumbnail: dw,
        name: xw,
        ccu: sw = null
      } = ww;
      return (0, Ow.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Ow.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [dw, null !== sw && (0, Ow.jsx)(Ww, {
            ccu: sw
          })]
        }), (0, Ow.jsx)("span", {
          className: "StudioTableGameName",
          children: xw
        })]
      })
    }

    function Cw(ww) {
      let {
        game: dw
      } = ww;
      return (0, Ow.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, vw.o)(dw),
        alt: ""
      })
    }
  },
  10310: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw,
      f: () => Cw,
      i: () => Sw
    });
    var sw = xw(10300),
      Kw = xw(801),
      ow = xw(1567),
      vw = xw(4943),
      Ow = xw(1912),
      Ww = xw(1446);

    function Sw(ww) {
      const dw = (0, sw.e)(ww);
      return 0 === dw ? (0, Kw.J)(Math.round(ww)) : ww.toLocaleString(void 0, {
        minimumFractionDigits: dw,
        maximumFractionDigits: dw
      })
    }
    const Cw = [{
      id: "superGems",
      icon: (0, Ww.jsx)(vw.m, {})
    }, {
      id: "memberCores",
      icon: (0, Ww.jsx)(vw.g, {})
    }];

    function Hw(ww) {
      let {
        earnings: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)();
      return null === dw ? (0, Ww.jsx)("td", {
        children: "-"
      }) : (0, Ww.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Ww.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Sw(dw.total)
        }), (0, Ww.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Cw.map((ww => {
            let {
              id: sw,
              icon: Kw
            } = ww;
            const ow = xw(`creatorMonetise:earningsPerPlayer_${sw}`),
              vw = Sw(dw[sw]);
            return (0, Ww.jsx)(Ow.g, {
              tooltipInner: ow,
              hoverOnly: !0,
              children: (0, Ww.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${ow}: ${vw}`,
                children: [Kw, vw]
              })
            }, sw)
          }))
        })]
      })
    }
  },
  10093: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = {
      1: xw(10100),
      2: xw(10108),
      3: xw(10115)
    }
  },
  8630: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1446);

    function Ow(ww) {
      let {
        columns: dw,
        rows: xw,
        getRowKey: Kw,
        renderRow: Ow,
        className: Ww,
        style: Sw
      } = ww;
      return (0, vw.jsxs)("table", {
        className: ow()("Table", Ww),
        style: Sw,
        children: [(0, vw.jsx)("thead", {
          children: (0, vw.jsx)("tr", {
            children: dw.map((ww => (0, vw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, vw.jsx)("tbody", {
          children: xw.map(((ww, dw) => (0, vw.jsx)(sw.Fragment, {
            children: Ow(ww, dw)
          }, Kw(ww))))
        })]
      })
    }
  },
  10300: (ww, dw, xw) => {
    function sw(ww) {
      return Math.round(10 * ww) >= 1e3 ? 0 : Math.round(100 * ww) < 100 ? 2 : 1
    }

    function Kw(ww) {
      const {
        earningsPerPlayer_total: dw,
        earningsPerPlayer_superGems: xw,
        earningsPerPlayer_memberCores: sw
      } = ww;
      return void 0 === dw || void 0 === xw || void 0 === sw ? null : {
        total: dw,
        superGems: xw,
        memberCores: sw
      }
    }
    xw.d(dw, {
      e: () => sw,
      f: () => Kw
    })
  },
  8617: () => {},
  10100: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10108: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10115: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);