export const id = 142;
export const ids = [142];
export const modules = {
  7909: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1922),
      Hk = Gk(5240),
      Jk = Gk(822),
      dk = Gk(5189),
      Zk = Gk(6507),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        game: mk
      } = kk;
      const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Qk = (0, dk.c)(mk, Gk),
        Mk = (0, Hk.e)(Qk),
        nk = void 0 !== Mk.blurhash;
      return (0, jk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
          loaderType: "Secondary"
        }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
          className: hk()("SchematicImage", Zk.f, {
            SchematicImageFadeIn: Mk.fadeIn && !nk
          }),
          style: (0, Zk.d)(Mk),
          children: (0, jk.jsx)(Zk.b, {
            image: Mk
          })
        }), Mk.failed && (0, jk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jk.jsx)(ck.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9668: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => tk
    });
    Gk(7901);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(439),
      Hk = Gk(9661),
      Jk = Gk(1266),
      dk = Gk(434),
      Zk = Gk(1263),
      jk = Gk(1424),
      Mk = Gk(1958),
      nk = Gk(6523),
      ek = Gk(1355),
      Xk = Gk(7909),
      Uk = Gk(4925),
      gk = Gk(4931),
      lk = Gk(1913),
      pk = Gk(6999),
      qk = Gk(7918),
      Ck = Gk(1922),
      Rk = Gk(1976),
      Pk = Gk(6992),
      Lk = Gk(4475),
      ik = Gk(9672),
      Ik = Gk(7921),
      Tk = Gk(9485),
      vk = Gk(2005),
      Sk = Gk(1322);
    const uk = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Dk = 25,
      ak = "scope",
      wk = "category",
      Ek = "customGames";
    const Yk = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function Ok(kk) {
      let {
        position: mk
      } = kk;
      const Gk = Tk.d[mk];
      return (0, Sk.jsxs)("td", {
        className: ck()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Gk,
          [`StudioLeaderboardTopPosition${mk}`]: void 0 !== Gk
        }),
        children: [void 0 !== Gk && (0, Sk.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Gk,
          alt: ""
        }), mk]
      })
    }

    function Kk(kk) {
      let {
        discoverability: mk
      } = kk;
      const {
        playsPerDay: Gk,
        avgPlaytimeMinutes: hk,
        retention: ck
      } = null === mk ? Yk : (0, nk.m)(mk);
      return (0, Sk.jsxs)(Qk.Fragment, {
        children: [(0, Sk.jsx)("td", {
          children: null !== Gk ? (0, nk.e)(Gk) : "-"
        }), (0, Sk.jsx)("td", {
          children: null !== hk ? (0, nk.i)(hk) : "-"
        }), (0, Sk.jsx)("td", {
          children: null !== ck ? (0, nk.k)(ck) : "-"
        })]
      })
    }

    function bk(kk) {
      let {
        discoverability: mk
      } = kk;
      return (0, Sk.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === mk || void 0 === mk ? void 0 : mk.engagementScore) ? (0, dk.x)(Math.round(mk.engagementScore)) : "-"
      })
    }

    function tk() {
      var kk, mk;
      const {
        t: Gk
      } = (0, jk.F)(), hk = (0, Rk.useNavigatePreserveSearch)(), {
        userContext: ck,
        isUserContextUpdating: Tk
      } = (0, ek.b)(), Yk = (0, Lk.q)(), [tk, Bk] = (0, Pk.m)(), Nk = (Wk = tk.get(ak), uk.some((kk => kk.scope === Wk)) ? Wk : Ek);
      var Wk;
      const Vk = function(kk) {
          return xk.fb.includes(kk) ? kk : null
        }(tk.get(wk)),
        zk = (0, Pk.c)(tk.get(Pk.b)),
        [Ak, yk] = (0, Qk.useState)(null),
        [Fk, fk] = (0, Qk.useState)(!1);

      function rk(kk) {
        Bk((mk => {
          (0, Pk.f)(mk, ak, kk.scope === Ek ? null : kk.scope), (0, Pk.f)(mk, wk, kk.category), (0, Pk.j)(mk, kk.page)
        }))
      }
      const sk = !Tk && ck.playerHasRank("developer"),
        km = sk && "allGames" === Nk,
        mm = sk && "dormantGames" === Nk;
      (0, Qk.useEffect)((() => {
        if (Tk) return;
        let kk = !1;
        return yk(null), fk(!1), Mk.b.getPublishedGamePreviews(ck, {
          searchQuery: null,
          pageNumber: zk,
          pageSize: Dk,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Vk ? [Vk] : [],
          upAndComing: !1,
          dormantGames: mm,
          sortByEngagementScore: !0,
          firstPartyGameNames: km ? Zk.d : void 0,
          includeOwners: !0
        }).then((mk => {
          kk || yk(mk)
        })).catch((mk => {
          console.error("Failed to load the studio leaderboard", mk), kk || fk(!0)
        })), () => {
          kk = !0
        }
      }), [Tk, km, mm, Vk, zk, ck]);
      const Gm = null !== (kk = null === Ak || void 0 === Ak ? void 0 : Ak.results) && void 0 !== kk ? kk : null,
        Qm = function(kk, mk, Gk) {
          const [hk, ck] = (0, Qk.useState)({}), xk = Gk ? (null !== kk && void 0 !== kk ? kk : []).flatMap((kk => "firstPartyGame" === kk.type ? [(0, Jk.f)(kk.gameNameWithVariation, !0)] : [])).join(",") : "", Hk = (0, Qk.useMemo)((() => "" === xk ? [] : xk.split(",")), [xk]);
          return (0, Qk.useEffect)((() => {
            if (0 === Hk.length) return void ck({});
            let kk = !1;
            return Mk.b.getGamesByAnalyticsIds(mk, Hk).then((mk => {
              kk || ck(mk)
            })).catch((kk => {
              console.error("Failed to load first party discoverability for the studio leaderboard", kk)
            })), () => {
              kk = !0
            }
          }), [Hk, mk]), hk
        }(Gm, ck, sk),
        hm = null !== Gm ? function(kk, mk, Gk, Qk, hk) {
          return kk.map(((kk, ck) => {
            var xk;
            const dk = Qk + ck + 1;
            if ("customGame" === kk.type) {
              const mk = kk.preview,
                Gk = (0, nk.q)(mk) ? mk : null;
              return {
                key: mk.schematicId,
                position: dk,
                thumbnail: (0, Sk.jsx)(Xk.d, {
                  game: mk
                }),
                name: mk.name,
                owner: kk.owner,
                category: mk.gameCategory,
                ccu: mk.ccu,
                favourites: mk.favourites,
                discoverability: Gk,
                earnings: null !== Gk ? (0, Hk.d)(Gk) : null,
                url: (0, vk.p)((0, Jk.e)(mk.schematicId))
              }
            }
            const Zk = kk.gameNameWithVariation,
              jk = (0, Jk.f)(Zk, !0);
            return {
              key: Zk,
              position: dk,
              thumbnail: (0, Sk.jsx)(Ik.b, {
                game: Zk
              }),
              name: (0, vk.n)(Zk, hk),
              owner: null,
              category: (0, vk.g)(Zk),
              ccu: (0, Lk.c)(Zk, mk),
              favourites: null,
              discoverability: null !== (xk = Gk[jk]) && void 0 !== xk ? xk : null,
              earnings: null,
              url: (0, vk.p)(jk)
            }
          }))
        }(Gm, Yk, Qm, (zk - 1) * Dk, Gk) : [],
        cm = !Fk && null === Ak,
        xm = !cm && !Fk && 0 === hm.length,
        Hm = null !== (mk = null === Ak || void 0 === Ak ? void 0 : Ak.totalPages) && void 0 !== mk ? mk : 1;
      return (0, Sk.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Sk.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Sk.jsx)("h1", {
            className: "StudioPageTitle",
            children: Gk("studio:leaderboard")
          })
        }), (0, Sk.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!mm && (0, Sk.jsx)("div", {
            children: Gk("studio:leaderboardBanner")
          }), mm && (0, Sk.jsx)("div", {
            children: Gk("studio:leaderboardDormantBanner")
          }), (0, Sk.jsx)("div", {
            children: Gk("studio:leaderboardMetricsBanner", {
              days: xk.nb
            })
          })]
        }), sk && (0, Sk.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: uk.map((kk => (0, Sk.jsx)(lk.ab, {
            active: Nk === kk.scope,
            onClick: () => {
              rk({
                scope: kk.scope,
                category: Vk,
                page: 1
              })
            },
            children: Gk(kk.title)
          }, kk.scope)))
        }), (0, Sk.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Sk.jsx)(lk.ab, {
            active: null === Vk,
            onClick: () => {
              rk({
                scope: Nk,
                category: null,
                page: 1
              })
            },
            children: Gk("studio:leaderboardAllCategories")
          }), xk.fb.map((kk => (0, Sk.jsx)(lk.ab, {
            active: Vk === kk,
            onClick: () => {
              rk({
                scope: Nk,
                category: kk,
                page: 1
              })
            },
            children: (0, xk.xb)(kk)
          }, kk)))]
        }), cm && (0, Sk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Sk.jsx)(Ck.b, {})
        }), Fk && (0, Sk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Gk("studio:failedToLoadLeaderboard")
        }), xm && (0, Sk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Gk("studio:leaderboardEmpty")
        }), !cm && !Fk && !xm && (0, Sk.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Sk.jsx)(qk.c, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Gk("general:game")
            }, {
              key: "owner",
              header: Gk("general:owner")
            }, ...null === Vk ? [{
              key: "category",
              header: Gk("general:category")
            }] : [], ...sk ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Gk("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Gk("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Gk("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Gk("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Gk("general:favourites")
            }],
            rows: hm,
            getRowKey: kk => kk.key,
            renderRow: kk => (0, Sk.jsxs)("tr", {
              onClick: mk => {
                null === mk.target.closest(`[${gk.d}]`) && hk(kk.url)
              },
              children: [(0, Sk.jsx)(Ok, {
                position: kk.position
              }), (0, Sk.jsx)("td", {
                children: (0, Sk.jsx)(Ik.e, {
                  thumbnail: kk.thumbnail,
                  name: kk.name,
                  ccu: mm ? null : kk.ccu
                })
              }), (0, Sk.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === kk.owner && "-", null !== kk.owner && (0, Sk.jsx)(Uk.f, {
                  playerSocialPreview: kk.owner,
                  showLocation: !1
                })]
              }), null === Vk && (0, Sk.jsx)("td", {
                children: (0, xk.xb)(kk.category)
              }), sk && (0, Sk.jsx)(bk, {
                discoverability: kk.discoverability
              }), (0, Sk.jsx)(Kk, {
                discoverability: kk.discoverability
              }), (0, Sk.jsx)(ik.d, {
                earnings: kk.earnings
              }), (0, Sk.jsx)("td", {
                children: null !== kk.favourites ? (0, dk.x)(kk.favourites) : "-"
              })]
            })
          })
        }), !Fk && (0, Sk.jsx)(pk.e, {
          className: "AnimFadeIn",
          page: zk,
          totalPages: Hm,
          onSetPage: kk => {
            rk({
              scope: Nk,
              category: Vk,
              page: kk
            })
          }
        })]
      })
    }
  },
  7921: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => dk
    });
    var Qk = Gk(434),
      hk = Gk(1424),
      ck = Gk(1770),
      xk = Gk(2005),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        ccu: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)(), xk = Gk("studio:liveCcu", {
        players: (0, Qk.x)(mk)
      });
      return (0, Hk.jsx)(ck.h, {
        tooltipInner: xk,
        hoverOnly: !0,
        children: (0, Hk.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": xk,
          children: (0, Qk.x)(mk)
        })
      })
    }

    function dk(kk) {
      let {
        thumbnail: mk,
        name: Gk,
        ccu: Qk = null
      } = kk;
      return (0, Hk.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, Hk.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [mk, null !== Qk && (0, Hk.jsx)(Jk, {
            ccu: Qk
          })]
        }), (0, Hk.jsx)("span", {
          className: "StudioTableGameName",
          children: Gk
        })]
      })
    }

    function Zk(kk) {
      let {
        game: mk
      } = kk;
      return (0, Hk.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, xk.k)(mk),
        alt: ""
      })
    }
  },
  9672: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => jk,
      f: () => Zk,
      g: () => dk
    });
    var Qk = Gk(9661),
      hk = Gk(434),
      ck = Gk(1424),
      xk = Gk(4204),
      Hk = Gk(1770),
      Jk = Gk(1322);

    function dk(kk) {
      const mk = (0, Qk.b)(kk);
      return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
        minimumFractionDigits: mk,
        maximumFractionDigits: mk
      })
    }
    const Zk = [{
      id: "superGems",
      icon: (0, Jk.jsx)(xk.g, {})
    }, {
      id: "memberCores",
      icon: (0, Jk.jsx)(xk.e, {})
    }];

    function jk(kk) {
      let {
        earnings: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)();
      return null === mk ? (0, Jk.jsx)("td", {
        children: "-"
      }) : (0, Jk.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Jk.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: dk(mk.total)
        }), (0, Jk.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: Zk.map((kk => {
            let {
              id: Qk,
              icon: hk
            } = kk;
            const ck = Gk(`creatorMonetise:earningsPerPlayer_${Qk}`),
              xk = dk(mk[Qk]);
            return (0, Jk.jsx)(Hk.h, {
              tooltipInner: ck,
              hoverOnly: !0,
              children: (0, Jk.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${ck}: ${xk}`,
                children: [hk, xk]
              })
            }, Qk)
          }))
        })]
      })
    }
  },
  9485: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = {
      1: Gk(9488),
      2: Gk(9490),
      3: Gk(9499)
    }
  },
  7918: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        columns: mk,
        rows: Gk,
        getRowKey: hk,
        renderRow: Hk,
        className: Jk,
        style: dk
      } = kk;
      return (0, xk.jsxs)("table", {
        className: ck()("Table", Jk),
        style: dk,
        children: [(0, xk.jsx)("thead", {
          children: (0, xk.jsx)("tr", {
            children: mk.map((kk => (0, xk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, xk.jsx)("tbody", {
          children: Gk.map(((kk, mk) => (0, xk.jsx)(Qk.Fragment, {
            children: Hk(kk, mk)
          }, hk(kk))))
        })]
      })
    }
  },
  9661: (kk, mk, Gk) => {
    function Qk(kk) {
      return Math.round(10 * kk) >= 1e3 ? 0 : Math.round(100 * kk) < 100 ? 2 : 1
    }

    function hk(kk) {
      const {
        earningsPerPlayer_total: mk,
        earningsPerPlayer_superGems: Gk,
        earningsPerPlayer_memberCores: Qk
      } = kk;
      return void 0 === mk || void 0 === Gk || void 0 === Qk ? null : {
        total: mk,
        superGems: Gk,
        memberCores: Qk
      }
    }
    Gk.d(mk, {
      b: () => Qk,
      d: () => hk
    })
  },
  7901: () => {},
  9488: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  9490: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  9499: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);