export const id = 143;
export const ids = [143];
export const modules = {
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10214: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => ch
    });
    Bh(8482);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(429),
      vh = Bh(10209),
      Zh = Bh(1305),
      Rh = Bh(734),
      nh = Bh(1296),
      oh = Bh(1467),
      Wh = Bh(1965),
      Th = Bh(7038),
      Hh = Bh(1388),
      th = Bh(8484),
      fh = Bh(3306),
      Xh = Bh(3651),
      Kh = Bh(1924),
      mh = Bh(7543),
      wh = Bh(8489),
      lh = Bh(1937),
      Ch = Bh(1974),
      ih = Bh(7534),
      Yh = Bh(5084),
      Qh = Bh(10216),
      Lh = Bh(8498),
      ph = Bh(10029),
      dh = Bh(2007),
      Ih = Bh(1364);
    const Jh = [{
        scope: "customGames",
        title: "studio:leaderboardCustomGames"
      }, {
        scope: "allGames",
        title: "studio:leaderboardAllGames"
      }, {
        scope: "dormantGames",
        title: "studio:leaderboardDormantGames"
      }],
      Sh = 25,
      ah = "scope",
      Nh = "category",
      gh = "customGames";
    const Fh = {
      playsPerDay: null,
      avgPlaytimeMinutes: null,
      retention: null
    };

    function sh(hh) {
      let {
        position: bh
      } = hh;
      const Bh = ph.e[bh];
      return (0, Ih.jsxs)("td", {
        className: kh()("StudioLeaderboardPosition", {
          StudioLeaderboardTopPosition: void 0 !== Bh,
          [`StudioLeaderboardTopPosition${bh}`]: void 0 !== Bh
        }),
        children: [void 0 !== Bh && (0, Ih.jsx)("img", {
          className: "StudioLeaderboardPositionItem",
          src: Bh,
          alt: ""
        }), bh]
      })
    }

    function qh(hh) {
      let {
        discoverability: bh
      } = hh;
      const {
        playsPerDay: Bh,
        avgPlaytimeMinutes: Vh,
        retention: kh
      } = null === bh ? Fh : (0, Th.k)(bh);
      return (0, Ih.jsxs)(xh.Fragment, {
        children: [(0, Ih.jsx)("td", {
          children: null !== Bh ? (0, Th.e)(Bh) : "-"
        }), (0, Ih.jsx)("td", {
          children: null !== Vh ? (0, Th.g)(Vh) : "-"
        }), (0, Ih.jsx)("td", {
          children: null !== kh ? (0, Th.j)(kh) : "-"
        })]
      })
    }

    function zh(hh) {
      let {
        discoverability: bh
      } = hh;
      return (0, Ih.jsx)("td", {
        className: "StudioLeaderboardEngagementScore",
        children: void 0 !== (null === bh || void 0 === bh ? void 0 : bh.engagementScore) ? (0, Rh.B)(Math.round(bh.engagementScore)) : "-"
      })
    }

    function ch() {
      var hh, bh;
      const {
        t: Bh
      } = (0, oh.D)(), Vh = (0, Ch.useNavigatePreserveSearch)(), {
        userContext: kh,
        isUserContextUpdating: ph
      } = (0, Hh.e)(), Fh = (0, Yh.o)(), [ch, Dh] = (0, ih.l)(), jh = (eh = ch.get(ah), Jh.some((hh => hh.scope === eh)) ? eh : gh);
      var eh;
      const Gh = function(hh) {
          return Oh.nb.includes(hh) ? hh : null
        }(ch.get(Nh)),
        yh = (0, ih.f)(ch.get(ih.d)),
        [Ph, rh] = (0, xh.useState)(null),
        [Uh, Ah] = (0, xh.useState)(!1);

      function Mh(hh) {
        Dh((bh => {
          (0, ih.j)(bh, ah, hh.scope === gh ? null : hh.scope), (0, ih.j)(bh, Nh, hh.category), (0, ih.k)(bh, hh.page)
        }))
      }
      const Eh = !ph && kh.playerHasRank("developer"),
        uh = Eh && "allGames" === jh,
        hb = Eh && "dormantGames" === jh;
      (0, xh.useEffect)((() => {
        if (ph) return;
        let hh = !1;
        return rh(null), Ah(!1), Wh.c.getPublishedGamePreviews(kh, {
          searchQuery: null,
          pageNumber: yh,
          pageSize: Sh,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !1,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: null !== Gh ? [Gh] : [],
          upAndComing: !1,
          dormantGames: hb,
          sortByEngagementScore: !0,
          firstPartyGameNames: uh ? nh.e : void 0,
          includeOwners: !0
        }).then((bh => {
          hh || rh(bh)
        })).catch((bh => {
          console.error("Failed to load the studio leaderboard", bh), hh || Ah(!0)
        })), () => {
          hh = !0
        }
      }), [ph, uh, hb, Gh, yh, kh]);
      const bb = null !== (hh = null === Ph || void 0 === Ph ? void 0 : Ph.results) && void 0 !== hh ? hh : null,
        Bb = function(hh, bh, Bh) {
          const [Vh, kh] = (0, xh.useState)({}), Oh = Bh ? (null !== hh && void 0 !== hh ? hh : []).flatMap((hh => "firstPartyGame" === hh.type ? [(0, Zh.i)(hh.gameNameWithVariation, !0)] : [])).join(",") : "", vh = (0, xh.useMemo)((() => "" === Oh ? [] : Oh.split(",")), [Oh]);
          return (0, xh.useEffect)((() => {
            if (0 === vh.length) return void kh({});
            let hh = !1;
            return Wh.c.getGamesByAnalyticsIds(bh, vh).then((bh => {
              hh || kh(bh)
            })).catch((hh => {
              console.error("Failed to load first party discoverability for the studio leaderboard", hh)
            })), () => {
              hh = !0
            }
          }), [vh, bh]), Vh
        }(bb, kh, Eh),
        xb = null !== bb ? function(hh, bh, Bh, xh, Vh) {
          return hh.map(((hh, kh) => {
            var Oh;
            const Rh = xh + kh + 1;
            if ("customGame" === hh.type) {
              const bh = hh.preview,
                Bh = (0, Th.r)(bh) ? bh : null;
              return {
                key: bh.schematicId,
                position: Rh,
                thumbnail: (0, Ih.jsx)(th.c, {
                  game: bh
                }),
                name: bh.name,
                owner: hh.owner,
                category: bh.gameCategory,
                ccu: bh.ccu,
                favourites: bh.favourites,
                discoverability: Bh,
                earnings: null !== Bh ? (0, vh.e)(Bh) : null,
                url: (0, dh.l)((0, Zh.e)(bh.schematicId))
              }
            }
            const nh = hh.gameNameWithVariation,
              oh = (0, Zh.i)(nh, !0);
            return {
              key: nh,
              position: Rh,
              thumbnail: (0, Ih.jsx)(Lh.e, {
                game: nh
              }),
              name: (0, dh.k)(nh, Vh),
              owner: null,
              category: (0, dh.e)(nh),
              ccu: (0, Yh.e)(nh, bh),
              favourites: null,
              discoverability: null !== (Oh = Bh[oh]) && void 0 !== Oh ? Oh : null,
              earnings: null,
              url: (0, dh.l)(oh)
            }
          }))
        }(bb, Fh, Bb, (yh - 1) * Sh, Bh) : [],
        Vb = !Uh && null === Ph,
        kb = !Vb && !Uh && 0 === xb.length,
        Ob = null !== (bh = null === Ph || void 0 === Ph ? void 0 : Ph.totalPages) && void 0 !== bh ? bh : 1;
      return (0, Ih.jsxs)("div", {
        className: "StudioPage StudioLeaderboard",
        children: [(0, Ih.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ih.jsx)("h1", {
            className: "StudioPageTitle",
            children: Bh("studio:leaderboard")
          })
        }), (0, Ih.jsxs)("div", {
          className: "StudioLeaderboardBanner",
          children: [!hb && (0, Ih.jsx)("div", {
            children: Bh("studio:leaderboardBanner")
          }), hb && (0, Ih.jsx)("div", {
            children: Bh("studio:leaderboardDormantBanner")
          }), (0, Ih.jsx)("div", {
            children: Bh("studio:leaderboardMetricsBanner", {
              days: Oh.vb
            })
          })]
        }), Eh && (0, Ih.jsx)("div", {
          className: "StudioLeaderboardScopes",
          children: Jh.map((hh => (0, Ih.jsx)(Kh._, {
            active: jh === hh.scope,
            onClick: () => {
              Mh({
                scope: hh.scope,
                category: Gh,
                page: 1
              })
            },
            children: Bh(hh.title)
          }, hh.scope)))
        }), (0, Ih.jsxs)("div", {
          className: "StudioLeaderboardCategories",
          children: [(0, Ih.jsx)(Kh._, {
            active: null === Gh,
            onClick: () => {
              Mh({
                scope: jh,
                category: null,
                page: 1
              })
            },
            children: Bh("studio:leaderboardAllCategories")
          }), Oh.nb.map((hh => (0, Ih.jsx)(Kh._, {
            active: Gh === hh,
            onClick: () => {
              Mh({
                scope: jh,
                category: hh,
                page: 1
              })
            },
            children: (0, Oh.Eb)(hh)
          }, hh)))]
        }), Vb && (0, Ih.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ih.jsx)(lh.c, {})
        }), Uh && (0, Ih.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Bh("studio:failedToLoadLeaderboard")
        }), kb && (0, Ih.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Bh("studio:leaderboardEmpty")
        }), !Vb && !Uh && !kb && (0, Ih.jsx)("div", {
          className: "StudioLeaderboardTableScroll AnimFadeIn",
          children: (0, Ih.jsx)(wh.b, {
            className: "StudioTable",
            columns: [{
              key: "position",
              header: "#"
            }, {
              key: "game",
              header: Bh("general:game")
            }, {
              key: "owner",
              header: Bh("general:owner")
            }, ...null === Gh ? [{
              key: "category",
              header: Bh("general:category")
            }] : [], ...Eh ? [{
              key: "engagementScore",
              header: "engagementScore"
            }] : [], {
              key: "playsPerDay",
              header: Bh("studio:leaderboardPlaysPerDay")
            }, {
              key: "sessionLength",
              header: Bh("studio:leaderboardSessionLength")
            }, {
              key: "retention",
              header: Bh("studio:leaderboardSessionsPerPlayer")
            }, {
              key: "earnings",
              header: Bh("creatorMonetise:earningsPerPlayer_total")
            }, {
              key: "favourites",
              header: Bh("general:favourites")
            }],
            rows: xb,
            getRowKey: hh => hh.key,
            renderRow: hh => (0, Ih.jsxs)("tr", {
              "data-click-sound": "on",
              onClick: bh => {
                null === bh.target.closest(`[${Xh.f}]`) && Vh(hh.url)
              },
              children: [(0, Ih.jsx)(sh, {
                position: hh.position
              }), (0, Ih.jsx)("td", {
                children: (0, Ih.jsx)(Lh.g, {
                  thumbnail: hh.thumbnail,
                  name: hh.name,
                  ccu: hb ? null : hh.ccu
                })
              }), (0, Ih.jsxs)("td", {
                className: "StudioLeaderboardOwner",
                children: [null === hh.owner && "-", null !== hh.owner && (0, Ih.jsx)(fh.f, {
                  playerSocialPreview: hh.owner,
                  showLocation: !1
                })]
              }), null === Gh && (0, Ih.jsx)("td", {
                children: (0, Oh.Eb)(hh.category)
              }), Eh && (0, Ih.jsx)(zh, {
                discoverability: hh.discoverability
              }), (0, Ih.jsx)(qh, {
                discoverability: hh.discoverability
              }), (0, Ih.jsx)(Qh.c, {
                earnings: hh.earnings
              }), (0, Ih.jsx)("td", {
                children: null !== hh.favourites ? (0, Rh.B)(hh.favourites) : "-"
              })]
            })
          })
        }), !Uh && (0, Ih.jsx)(mh.e, {
          className: "AnimFadeIn",
          page: yh,
          totalPages: Ob,
          onSetPage: hh => {
            Mh({
              scope: jh,
              category: Gh,
              page: hh
            })
          }
        })]
      })
    }
  },
  8498: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      g: () => Rh
    });
    var xh = Bh(734),
      Vh = Bh(1467),
      kh = Bh(1815),
      Oh = Bh(2007),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        ccu: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
        players: (0, xh.B)(bh)
      });
      return (0, vh.jsx)(kh.f, {
        tooltipInner: Oh,
        hoverOnly: !0,
        children: (0, vh.jsx)("span", {
          className: "StudioTableThumbnailCcu SmallTextBold",
          role: "img",
          "aria-label": Oh,
          children: (0, xh.B)(bh)
        })
      })
    }

    function Rh(hh) {
      let {
        thumbnail: bh,
        name: Bh,
        ccu: xh = null
      } = hh;
      return (0, vh.jsxs)("div", {
        className: "StudioTableGameCell",
        children: [(0, vh.jsxs)("div", {
          className: "StudioTableThumbnail",
          children: [bh, null !== xh && (0, vh.jsx)(Zh, {
            ccu: xh
          })]
        }), (0, vh.jsx)("span", {
          className: "StudioTableGameName",
          children: Bh
        })]
      })
    }

    function nh(hh) {
      let {
        game: bh
      } = hh;
      return (0, vh.jsx)("img", {
        className: "StudioTableThumbnailImage",
        src: (0, Oh.h)(bh),
        alt: ""
      })
    }
  },
  10216: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      f: () => nh,
      h: () => Rh
    });
    var xh = Bh(10209),
      Vh = Bh(734),
      kh = Bh(1467),
      Oh = Bh(4803),
      vh = Bh(1815),
      Zh = Bh(1364);

    function Rh(hh) {
      const bh = (0, xh.b)(hh);
      return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
        minimumFractionDigits: bh,
        maximumFractionDigits: bh
      })
    }
    const nh = [{
      id: "superGems",
      icon: (0, Zh.jsx)(Oh.n, {})
    }, {
      id: "memberCores",
      icon: (0, Zh.jsx)(Oh.f, {})
    }];

    function oh(hh) {
      let {
        earnings: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)();
      return null === bh ? (0, Zh.jsx)("td", {
        children: "-"
      }) : (0, Zh.jsxs)("td", {
        className: "StudioLeaderboardEarnings",
        children: [(0, Zh.jsx)("div", {
          className: "StudioLeaderboardEarningsTotal",
          children: Rh(bh.total)
        }), (0, Zh.jsx)("div", {
          className: "StudioLeaderboardEarningsParts",
          children: nh.map((hh => {
            let {
              id: xh,
              icon: Vh
            } = hh;
            const kh = Bh(`creatorMonetise:earningsPerPlayer_${xh}`),
              Oh = Rh(bh[xh]);
            return (0, Zh.jsx)(vh.f, {
              tooltipInner: kh,
              hoverOnly: !0,
              children: (0, Zh.jsxs)("span", {
                className: "StudioLeaderboardEarningsPart",
                role: "img",
                "aria-label": `${kh}: ${Oh}`,
                children: [Vh, Oh]
              })
            }, xh)
          }))
        })]
      })
    }
  },
  10029: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = {
      1: Bh(10038),
      2: Bh(10042),
      3: Bh(10045)
    }
  },
  8489: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1364);

    function vh(hh) {
      let {
        columns: bh,
        rows: Bh,
        getRowKey: Vh,
        renderRow: vh,
        className: Zh,
        style: Rh
      } = hh;
      return (0, Oh.jsxs)("table", {
        className: kh()("Table", Zh),
        style: Rh,
        children: [(0, Oh.jsx)("thead", {
          children: (0, Oh.jsx)("tr", {
            children: bh.map((hh => (0, Oh.jsx)("th", {
              children: hh.header
            }, hh.key)))
          })
        }), (0, Oh.jsx)("tbody", {
          children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
            children: vh(hh, bh)
          }, Vh(hh))))
        })]
      })
    }
  },
  10209: (hh, bh, Bh) => {
    function xh(hh) {
      return Math.round(10 * hh) >= 1e3 ? 0 : Math.round(100 * hh) < 100 ? 2 : 1
    }

    function Vh(hh) {
      const {
        earningsPerPlayer_total: bh,
        earningsPerPlayer_superGems: Bh,
        earningsPerPlayer_memberCores: xh
      } = hh;
      return void 0 === bh || void 0 === Bh || void 0 === xh ? null : {
        total: bh,
        superGems: Bh,
        memberCores: xh
      }
    }
    Bh.d(bh, {
      b: () => xh,
      e: () => Vh
    })
  },
  8482: () => {},
  10038: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
  },
  10042: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2WhxMjIwMDAcufYdRZz2OSXET4CBgYGBYc2mDyjpEpeL0AHVXTgCAQAJXjDPnoKDuAAAAABJRU5ErkJggg=="
  },
  10045: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15vFxoe3fCKAwEgD8ZF/C7S5PIGw4EQP56uxXWfkoUBgCczpfSuzSJqrEu7GA+v28v0x7vVwcAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);