export const id = 141;
export const ids = [141];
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
  7895: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => ik
    });
    Gk(7901);
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(439),
      Hk = Gk(1266),
      Jk = Gk(434),
      dk = Gk(1424),
      Zk = Gk(1355),
      jk = Gk(1958),
      Mk = Gk(7909),
      nk = Gk(1913),
      ek = Gk(7918),
      Xk = Gk(1922),
      Uk = Gk(1976),
      gk = Gk(3064),
      lk = Gk(1807),
      pk = Gk(1263),
      qk = Gk(4475),
      Ck = Gk(7921),
      Rk = Gk(2005),
      Pk = Gk(1322);

    function Lk() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), Gk = (0, qk.q)(), hk = (0, Qk.useMemo)((() => [...pk.d].sort(((mk, Qk) => {
        var hk, ck;
        const xk = (null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0) - (null !== (ck = (0, qk.c)(mk, Gk)) && void 0 !== ck ? ck : 0);
        return 0 !== xk ? xk : (0, Rk.n)(mk, kk).localeCompare((0, Rk.n)(Qk, kk))
      }))), [Gk, kk]);
      return (0, Pk.jsxs)(Pk.Fragment, {
        children: [(0, Pk.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Pk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:firstPartyGames")
          })
        }), (0, Pk.jsx)(ek.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: kk("general:game")
          }, {
            key: "ccu",
            header: kk("studio:metricCcu")
          }],
          rows: hk,
          getRowKey: kk => kk,
          renderRow: Qk => {
            var hk;
            return (0, Pk.jsxs)("tr", {
              onClick: () => {
                mk((0, Rk.p)((0, Hk.f)(Qk, !0)))
              },
              children: [(0, Pk.jsx)("td", {
                children: (0, Pk.jsx)(Ck.e, {
                  thumbnail: (0, Pk.jsx)(Ck.b, {
                    game: Qk
                  }),
                  name: (0, Rk.n)(Qk, kk)
                })
              }), (0, Pk.jsx)("td", {
                children: (0, Jk.x)(null !== (hk = (0, qk.c)(Qk, Gk)) && void 0 !== hk ? hk : 0)
              })]
            })
          }
        })]
      })
    }

    function ik() {
      const {
        t: kk
      } = (0, dk.F)(), mk = (0, Uk.useNavigatePreserveSearch)(), {
        userContext: Gk,
        isUserContextUpdating: hk
      } = (0, Zk.b)(), {
        isCreating: pk,
        create: qk
      } = (0, gk.i)(), [ik, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), [Sk, uk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        hk || (uk(!1), jk.b.getPublishedGamePreviews(Gk, {
          searchQuery: null,
          pageNumber: 1,
          pageSize: 50,
          onlyFavouriteGames: !1,
          onlyOwnedGames: !0,
          onlyApprovedGames: !1,
          schematicIdsToExclude: [],
          gameCategories: [],
          upAndComing: !1
        }).then((kk => {
          Ik({
            ...kk,
            results: (0, xk.sb)(kk.results)
          })
        })).catch((kk => {
          console.error("Failed to get owned published games", kk), uk(!0)
        })), jk.b.getOwnedUnpublishedGames(Gk).then((kk => {
          vk(kk)
        })).catch((kk => {
          console.error("Failed to get owned unpublished games", kk), uk(!0)
        })))
      }), [hk, Gk]);
      const Dk = null !== ik && null !== Tk ? [...ik.results, ...Tk] : [],
        ak = !Sk && (null === ik || null === Tk),
        wk = !ak && !Sk && 0 === Dk.length,
        Ek = !hk && Gk.playerHasRank("developer");
      return (0, Pk.jsxs)("div", {
        className: "StudioPage StudioGameList",
        children: [(0, Pk.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Pk.jsx)("h1", {
            className: "StudioPageTitle",
            children: kk("studio:myGames")
          }), (0, Pk.jsxs)(nk.k, {
            onClick: qk,
            loading: pk,
            children: [(0, Pk.jsx)(lk.c, {
              name: "plus"
            }), " ", kk("homePage:createCustomGame")]
          })]
        }), ak && (0, Pk.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Pk.jsx)(Xk.b, {})
        }), Sk && (0, Pk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:failedToLoadGames")
        }), wk && (0, Pk.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("studio:noGamesYet")
        }), !ak && !Sk && !wk && (0, Pk.jsx)(ek.c, {
          className: "StudioTable AnimFadeIn",
          columns: [{
            key: "game",
            header: kk("general:game")
          }, {
            key: "status",
            header: kk("general:status")
          }, {
            key: "ccu",
            header: kk("studio:metricCcu")
          }, {
            key: "favourites",
            header: kk("general:favourites")
          }],
          rows: Dk,
          getRowKey: kk => kk.schematicId,
          renderRow: Gk => {
            const Qk = function(kk) {
              return (0, Rk.d)(kk.gamePublished, "takenDown" in kk && kk.takenDown)
            }(Gk);
            return (0, Pk.jsxs)("tr", {
              onClick: () => {
                var kk;
                kk = Gk.schematicId, mk((0, Rk.p)((0, Hk.e)(kk)))
              },
              children: [(0, Pk.jsx)("td", {
                children: (0, Pk.jsx)(Ck.e, {
                  thumbnail: (0, Pk.jsx)(Mk.d, {
                    game: Gk
                  }),
                  name: Gk.name
                })
              }), (0, Pk.jsx)("td", {
                children: (0, Pk.jsx)("span", {
                  className: ck()("StudioGameListStatusChip", {
                    StudioGameListStatusChipPublished: "published" === Qk,
                    StudioGameListStatusChipTakenDown: "takenDown" === Qk
                  }),
                  children: (0, Rk.b)(kk, Qk)
                })
              }), (0, Pk.jsx)("td", {
                children: (0, Jk.x)(Gk.ccu)
              }), (0, Pk.jsx)("td", {
                children: (0, Jk.x)(Gk.favourites)
              })]
            })
          }
        }), Ek && (0, Pk.jsx)(Lk, {})]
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
  7901: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);