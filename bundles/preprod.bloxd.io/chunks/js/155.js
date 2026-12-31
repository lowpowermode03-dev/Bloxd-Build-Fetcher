export const id = 155;
export const ids = [155];
export const modules = {
  10523: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Ta
    });
    aU(8759);
    var EU = aU(76),
      cU = aU(2082),
      XU = aU(1609),
      dU = aU(1932),
      HU = aU(2027),
      sU = aU(2018),
      hU = aU(1473),
      DU = aU(1482),
      vU = aU(1199),
      AU = aU(10531),
      nU = aU(10536),
      MU = aU(8126),
      KU = aU(10546),
      VU = aU(10484),
      bU = aU(10498),
      CU = (aU(10490), aU(467)),
      rU = aU(1641),
      TU = aU(768),
      fU = aU(2056),
      WU = aU(7848),
      qU = aU(2071),
      lU = aU(8768),
      RU = aU(1651),
      FU = aU(2370),
      PU = aU(6514),
      IU = aU(3212),
      ZU = aU(1455);
    const xU = 8,
      zU = "q";
    async function BU(UU, pU) {
      const aU = await fU.e.getPublishedGamePreviews(UU, {
        searchQuery: pU,
        pageNumber: 1,
        pageSize: xU,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, CU.xb)(aU.results)
    }
    async function uU(UU, pU) {
      const [aU, EU] = await Promise.allSettled([pU.length > rU.g ? null : (0, MU.n)(UU, pU), BU(UU, pU)]);
      for (const cU of [aU, EU]) "rejected" === cU.status && console.error("Failed to search for a creator", cU.reason);
      return {
        player: aU,
        games: EU
      }
    }

    function YU(UU) {
      var pU, aU;
      let {
        game: EU,
        opening: cU,
        dimmed: sU,
        failed: hU,
        onOpen: DU
      } = UU;
      const {
        t: vU
      } = (0, XU.J)();
      return (0, ZU.jsxs)("li", {
        children: [(0, ZU.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": cU || sU,
          "aria-busy": cU,
          onClick: DU,
          children: [(0, ZU.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, ZU.jsx)(lU.c, {
              game: EU
            })
          }), (0, ZU.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, ZU.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: EU.name
            }), (0, ZU.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, ZU.jsx)("span", {
                children: vU("studio:liveCcu", {
                  players: (0, TU.H)(null !== (pU = EU.ccu) && void 0 !== pU ? pU : 0)
                })
              }), (0, ZU.jsxs)("span", {
                title: vU("general:favourites"),
                children: [(0, ZU.jsx)(dU.d, {
                  name: "heart"
                }), " ", (0, TU.H)(null !== (aU = EU.favourites) && void 0 !== aU ? aU : 0)]
              })]
            })]
          }), cU ? (0, ZU.jsx)(HU.c, {
            loaderType: "Secondary"
          }) : (0, ZU.jsx)(dU.d, {
            name: "arrow-right"
          })]
        }), (0, ZU.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: hU && vU("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function NU(UU) {
      let {
        games: pU
      } = UU;
      const {
        userContext: aU
      } = (0, DU.d)(), cU = (0, qU.useNavigatePreserveSearch)(), [XU, dU] = (0, EU.useState)(null), [HU, sU] = (0, EU.useState)(null), hU = (0, IU.b)(), vU = async UU => {
        if (null === XU) {
          dU(UU), sU(null);
          try {
            const {
              ownerDbId: pU
            } = await (0, KU.f)(aU, UU);
            hU.current && cU((0, bU.d)(pU, !0))
          } catch (pU) {
            console.error("Failed to open a game's creator", pU), hU.current && (dU(null), sU(UU))
          }
        }
      };
      return (0, ZU.jsx)(ZU.Fragment, {
        children: pU.map((UU => (0, ZU.jsx)(YU, {
          game: UU,
          opening: XU === UU.schematicId,
          dimmed: null !== XU && XU !== UU.schematicId,
          failed: HU === UU.schematicId,
          onOpen: () => {
            vU(UU.schematicId)
          }
        }, UU.schematicId)))
      })
    }
    const LU = (0, EU.memo)((function(UU) {
      var pU;
      let {
        player: aU,
        games: EU
      } = UU;
      const {
        t: cU
      } = (0, XU.J)(), HU = "fulfilled" === aU.status ? aU.value : null, sU = "fulfilled" === EU.status ? EU.value : [], hU = null === HU && 0 === sU.length, DU = "rejected" === aU.status && "rejected" === EU.status, vU = [hU && !DU ? (AU = "rejected" === aU.status, nU = "rejected" === EU.status, AU ? "creatorMonetise:findNoGames" : nU ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === aU.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === EU.status ? "creatorMonetise:findGamesFailed" : null];
      var AU, nU;
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [!hU && (0, ZU.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== HU && (0, ZU.jsx)("li", {
            children: (0, ZU.jsxs)(qU.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, bU.d)(HU.dbId, !0),
              children: [(0, ZU.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, ZU.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (pU = HU.name) && void 0 !== pU ? pU : HU.dbId
                }), (0, ZU.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: cU("creatorMonetise:findPlayer")
                })]
              }), (0, ZU.jsx)(dU.d, {
                name: "arrow-right"
              })]
            })
          }), (0, ZU.jsx)(NU, {
            games: sU
          })]
        }), vU.map((UU => null !== UU && (0, ZU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: cU(UU)
        }, UU)))]
      })
    }));

    function GU() {
      var UU, pU;
      const {
        t: aU
      } = (0, XU.J)(), {
        userContext: cU
      } = (0, DU.d)(), [HU, hU] = (0, WU.l)(), vU = null !== (UU = null === (pU = HU.get(zU)) || void 0 === pU ? void 0 : pU.trim()) && void 0 !== UU ? UU : "", [AU, nU] = (0, EU.useState)(vU), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(null), CU = (0, EU.useRef)(0), rU = (0, EU.useRef)(null), TU = (0, EU.useRef)(null), fU = UU => {
        const pU = ++CU.current;
        KU(!0), uU(cU, UU).then((UU => {
          pU === CU.current && (bU({
            ...UU,
            search: pU
          }), KU(!1))
        }))
      }, qU = () => {
        const UU = AU.trim();
        UU !== vU ? hU((pU => {
          (0, WU.h)(pU, zU, "" === UU ? null : UU)
        })) : "" === UU || MU || fU(UU)
      };
      return (0, EU.useEffect)((() => {
        nU(vU), null !== rU.current && (rU.current.value = vU), "" === vU ? (CU.current++, bU(null), KU(!1)) : fU(vU)
      }), [vU]), (0, PU.d)(TU, MU), (0, ZU.jsxs)(RU.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, ZU.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ZU.jsx)(dU.d, {
            name: "magnifying-glass"
          }), aU("creatorMonetise:findTitle")]
        }), (0, ZU.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, ZU.jsx)(FU.e, {
            domRef: rU,
            defaultValue: vU,
            placeholderText: aU("creatorMonetise:findPlaceholder"),
            ariaLabel: aU("creatorMonetise:findPlaceholder"),
            onValueChange: nU,
            onEnter: qU,
            enterKeyHint: "search"
          }), (0, ZU.jsx)(sU.c, {
            disabled: "" === AU.trim() && "" === vU,
            loading: MU,
            onClick: qU,
            children: aU("general:search")
          })]
        }), null !== VU && (0, ZU.jsx)("div", {
          ref: TU,
          className: "StudioMonetiseFound",
          children: (0, ZU.jsx)(LU, {
            player: VU.player,
            games: VU.games
          }, `${VU.search}|${MU}`)
        })]
      })
    }
    var SU = aU(10562),
      iU = aU(2097),
      jU = aU(10568),
      eU = aU(10553),
      QU = aU(10785);
    const tU = SU.l - 5;

    function JU(UU) {
      let {
        canEdit: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), EU = (0, VU.p)(), cU = (0, ZU.jsxs)(ZU.Fragment, {
        children: [aU("creatorMonetise:noGamesLink"), (0, ZU.jsx)(dU.d, {
          name: "arrow-right"
        })]
      });
      return (0, ZU.jsxs)(RU.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, ZU.jsx)(dU.d, {
          name: "gamepad"
        }), (0, ZU.jsx)("p", {
          children: aU(pU ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), pU && EU && (0, ZU.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: cU
        }), pU && !EU && (0, ZU.jsx)(qU.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: iU.A.myGames,
          children: cU
        })]
      })
    }

    function yU(UU) {
      let {
        game: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), EU = (0, VU.p)(), cU = pU.products.filter((UU => "membership" === UU.kind)).length, HU = pU.products.filter(SU.f).length, sU = pU.products.filter(QU.t).length;
      return (0, ZU.jsx)("li", {
        children: (0, ZU.jsxs)(qU.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, bU.f)(pU.schematicId, EU),
          children: [(0, ZU.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, ZU.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: pU.published ? pU.name : aU("creatorMonetise:gameDraft", {
                name: pU.name
              })
            }), (0, ZU.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [aU("creatorMonetise:gameCounts", {
                products: pU.products.length - cU,
                memberships: cU
              }), sU > 0 && (0, ZU.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: aU("creatorMonetise:gameRejected", {
                  count: sU
                })
              }), HU > 0 && (0, ZU.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: aU("creatorMonetise:gameInReview", {
                  count: HU
                })
              })]
            })]
          }), (0, ZU.jsx)(dU.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function kU(UU) {
      let {
        owner: pU,
        justAccepted: aU,
        state: EU
      } = UU;
      const {
        t: cU
      } = (0, XU.J)(), sU = null === pU, hU = "loaded" === EU.status ? EU.data : null, DU = null === hU ? 0 : (0, eU.c)(hU);
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [aU && (0, ZU.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, ZU.jsx)(dU.d, {
            name: "circle-check"
          }), cU("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === pU || void 0 === pU ? void 0 : pU.tab) && (0, ZU.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, ZU.jsx)(dU.d, {
            name: "ban"
          }), cU("creatorMonetise:offForCreator")]
        }), "loading" === EU.status && (0, ZU.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ZU.jsx)(HU.c, {})
        }), "error" === EU.status && (0, ZU.jsx)("div", {
          className: "StudioPageMessage",
          children: cU("creatorMonetise:productsFailed")
        }), null !== hU && 0 === hU.length && (0, ZU.jsx)(JU, {
          canEdit: sU
        }), null !== hU && hU.length > 0 && (0, ZU.jsxs)(RU.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, ZU.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, ZU.jsx)(dU.d, {
              name: "gamepad"
            }), cU(sU ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), sU && DU >= tU && (0, ZU.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, ZU.jsx)(dU.d, {
              name: "hourglass"
            }), cU("creatorMonetise:reviewCap", {
              ...jU.h,
              count: DU
            })]
          }), (0, ZU.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: hU.map((UU => (0, ZU.jsx)(yU, {
              game: UU
            }, UU.schematicId)))
          })]
        })]
      })
    }
    var oU = aU(8689),
      gU = aU(10333),
      mU = aU(10792);

    function wU(UU, pU) {
      const aU = new Set(UU);
      for (const EU of pU) aU.add(EU.product.schematicId);
      return [...aU]
    }

    function OU(UU) {
      let {
        items: pU,
        games: aU
      } = UU;
      return aU.flatMap((UU => {
        const aU = pU.filter((pU => pU.product.schematicId === UU));
        return 0 === aU.length ? [] : [{
          schematicId: UU,
          items: aU
        }]
      }))
    }

    function Up(UU) {
      var pU;
      let {
        schematicId: aU,
        items: EU
      } = UU;
      return null !== (pU = EU[0].gameName) && void 0 !== pU ? pU : aU
    }

    function pp(UU) {
      let {
        items: pU,
        gamesWithMore: aU,
        cursor: EU
      } = UU;
      return {
        games: OU({
          items: pU,
          games: wU([], pU)
        }).map((UU => ({
          ...UU,
          more: aU.includes(UU.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: EU
      }
    }

    function ap(UU, pU, aU) {
      if (UU.cursor !== pU) return UU;
      const {
        games: EU,
        cursor: cU
      } = pp(aU);
      return {
        games: [...UU.games, ...EU],
        cursor: cU
      }
    }

    function Ep(UU, pU, aU, EU) {
      const cU = UU.games.flatMap((UU => {
        var cU;
        if (UU.schematicId !== pU || (null === (cU = UU.more) || void 0 === cU ? void 0 : cU.from) !== aU) return [UU];
        const XU = null === aU ? EU.items : [...UU.items, ...EU.items];
        return 0 === XU.length ? [] : [{
          schematicId: pU,
          items: XU,
          more: null === EU.cursor ? null : {
            from: EU.cursor
          }
        }]
      }));
      return {
        ...UU,
        games: cU
      }
    }
    var cp = aU(10457),
      Xp = aU(10801),
      dp = aU(10828);

    function Hp() {}
    const sp = (0, EU.memo)((function(UU) {
      var pU, aU;
      let {
        game: EU,
        counts: cU,
        players: HU,
        assets: sU,
        review: hU,
        footer: DU
      } = UU;
      const {
        t: vU
      } = (0, XU.J)(), {
        schematicId: AU,
        items: nU
      } = EU, [{
        product: MU,
        ownerName: KU
      }] = nU, VU = void 0 !== hU, CU = (null !== (pU = null === cU || void 0 === cU ? void 0 : cU.sold) && void 0 !== pU ? pU : 0) > 0 || nU.some((UU => "product" === UU.product.kind && null !== UU.product.live));
      return (0, ZU.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, ZU.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, ZU.jsxs)(qU.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, bU.f)(AU),
            children: [vU("creatorMonetise:queueOpen", {
              game: Up(EU),
              creator: null !== KU && void 0 !== KU ? KU : MU.ownerDbId
            }), (0, ZU.jsx)(dU.d, {
              name: "arrow-right"
            })]
          }), (0, ZU.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== HU && (0, ZU.jsx)(cp.d, {
              ccu: HU
            }), CU && (0, ZU.jsx)(dp.c, {
              schematicId: AU,
              name: Up(EU),
              count: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.sold) && void 0 !== aU ? aU : null
            })]
          })]
        }), (0, ZU.jsx)("ul", {
          className: "CreatorProductRows",
          children: nU.map((UU => {
            var pU, aU, EU;
            const XU = null === cU || void 0 === cU ? void 0 : cU.bySku.find((pU => {
              let {
                sku: aU
              } = pU;
              return aU === UU.product.sku
            }));
            return (0, ZU.jsx)(Xp.b, {
              product: UU.product,
              count: null === cU ? null : null !== (pU = null === XU || void 0 === XU ? void 0 : XU.count) && void 0 !== pU ? pU : 0,
              assets: sU,
              isDeveloper: VU,
              onProduct: null !== (aU = null === hU || void 0 === hU ? void 0 : hU.onProduct) && void 0 !== aU ? aU : Hp,
              onDeleted: null !== (EU = null === hU || void 0 === hU ? void 0 : hU.onDeleted) && void 0 !== EU ? EU : Hp,
              inReviewQueue: VU
            }, UU.product.sku)
          }))
        }), DU]
      })
    }));

    function hp(UU) {
      let {
        icon: pU,
        title: aU,
        failed: EU,
        empty: cU,
        more: XU,
        status: hU,
        hasGames: DU,
        loadingMore: vU,
        onMore: AU,
        children: nU
      } = UU;
      return (0, ZU.jsxs)(RU.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, ZU.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, ZU.jsx)(dU.d, {
            name: pU
          }), aU]
        }), "loading" === hU && (0, ZU.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ZU.jsx)(HU.c, {})
        }), "error" === hU && (0, ZU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: EU
        }), "loaded" === hU && !DU && null === AU && (0, ZU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: cU
        }), DU && (0, ZU.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: nU
        }), null !== AU && (0, ZU.jsx)(sU.c, {
          className: "StudioMonetiseProductsMore",
          loading: vU,
          onClick: AU,
          children: XU
        })]
      })
    }
    var Dp = aU(1897);

    function vp(UU) {
      const [pU, aU] = (0, EU.useState)(!1);
      return [pU, (0, EU.useCallback)((pU => {
        aU(!0), pU.catch((pU => {
          console.error(`Failed to load more: ${UU}`, pU), Dp.NotificationProvider.showAlertPopup({
            title: UU
          })
        })).finally((() => {
          aU(!1)
        }))
      }), [UU])]
    }
    const Ap = 1500;

    function np(UU) {
      const {
        userContext: pU,
        isUserContextUpdating: aU
      } = (0, DU.d)(), [cU, XU] = (0, EU.useState)(0), [dU, HU] = (0, EU.useState)(0);
      (0, EU.useEffect)((() => {
        const UU = setTimeout((() => {
          HU(cU)
        }), Ap);
        return () => {
          clearTimeout(UU)
        }
      }), [cU]);
      const [sU, hU] = (0, gU.h)((async () => pp(await (0, KU.u)(pU, null))), [pU, dU], UU && !aU, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), vU = (0, EU.useCallback)((async UU => {
        const aU = await (0, KU.u)(pU, UU);
        hU((pU => ap(pU, UU, aU)))
      }), [pU, hU]), AU = (0, EU.useCallback)((async (UU, aU) => {
        const EU = await (0, KU.u)(pU, aU, UU);
        hU((pU => Ep(pU, UU, aU, EU)))
      }), [pU, hU]), nU = (0, EU.useCallback)((() => {
        XU((UU => UU + 1))
      }), []);
      return (0, EU.useMemo)((() => ({
        state: sU,
        loadMoreGames: vU,
        loadMoreOfGame: AU,
        onReviewed: nU
      })), [sU, vU, AU, nU])
    }
    const Mp = (0, EU.memo)((function(UU) {
        let {
          game: pU,
          counts: aU,
          players: EU,
          assets: cU,
          loadMoreOfGame: dU
        } = UU;
        const {
          t: HU
        } = (0, XU.J)(), [hU, DU] = vp("creatorMonetise:onSaleFailed"), {
          schematicId: vU,
          more: AU
        } = pU;
        return (0, ZU.jsx)(sp, {
          game: pU,
          counts: aU,
          players: EU,
          assets: cU,
          footer: null !== AU && (0, ZU.jsx)(sU.c, {
            className: "StudioMonetiseProductsMore",
            loading: hU,
            onClick: () => {
              DU(dU(vU, AU.from))
            },
            children: HU("creatorMonetise:onSaleMoreOfGame", {
              game: Up(pU)
            })
          })
        })
      })),
      Kp = (0, EU.memo)((function(UU) {
        let {
          load: {
            state: pU,
            loadMoreGames: aU,
            loadMoreOfGame: EU
          }
        } = UU;
        const {
          t: cU
        } = (0, XU.J)(), dU = (0, oU.c)(), [HU, sU] = vp("creatorMonetise:onSaleFailed"), hU = "loaded" === pU.status ? pU.data.games : [], DU = "loaded" === pU.status ? pU.data.cursor : null, vU = (0, mU.f)(hU);
        return (0, ZU.jsx)(hp, {
          icon: "store",
          title: cU("creatorMonetise:onSaleTitle"),
          failed: cU("creatorMonetise:onSaleFailed"),
          empty: cU("creatorMonetise:onSaleEmpty"),
          more: cU("creatorMonetise:onSaleMoreGames"),
          status: pU.status,
          hasGames: hU.length > 0,
          loadingMore: HU,
          onMore: null === DU ? null : () => {
            sU(aU(DU))
          },
          children: hU.map((UU => (0, ZU.jsx)(Mp, {
            game: UU,
            ...vU(UU.schematicId),
            assets: dU,
            loadMoreOfGame: EU
          }, UU.schematicId)))
        })
      }));
    var Vp = aU(1423),
      bp = aU.n(Vp),
      Cp = aU(1428),
      rp = aU(3125),
      Tp = aU(5038),
      fp = aU(4129);
    const Wp = [{
      id: "Products",
      icon: (0, ZU.jsx)("img", {
        src: fp.d[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, ZU.jsx)(Tp.f, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function qp() {
      const {
        t: UU
      } = (0, XU.J)(), {
        userContext: pU
      } = (0, DU.d)(), aU = (0, VU.p)(), EU = pU.isLoggedIn();
      return (0, ZU.jsx)(sU.V, {
        className: "StudioMonetiseFix",
        disabled: aU,
        onClick: aU ? void 0 : () => {
          EU ? Cp.d.openAccountSettings() : (0, rp.d)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: UU(EU ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function lp() {
      const {
        t: UU
      } = (0, XU.J)(), pU = (0, VU.p)();
      return (0, ZU.jsx)(sU.V, {
        className: "StudioMonetiseFix",
        disabled: pU,
        href: iU.A.myGames,
        onClick: () => {
          (0, qU.navigatePreserveSearch)(iU.A.myGames)
        },
        children: UU("studio:myGames")
      })
    }

    function Rp(UU) {
      let {
        status: pU,
        isOwn: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)();
      return (0, ZU.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: MU.i.map((UU => {
          const cU = pU.requirements[UU];
          return (0, ZU.jsxs)(RU.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: bp()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: cU
            }),
            children: [(0, ZU.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, ZU.jsx)(dU.d, {
                name: cU ? "check" : "xmark"
              })
            }), (0, ZU.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, ZU.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: EU(`creatorMonetise:${UU}`)
              }), !cU && (0, ZU.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: EU(`creatorMonetise:${UU}How`)
              })]
            }), !cU && aU && "accountLogin" === UU && (0, ZU.jsx)(qp, {}), !cU && aU && "creatorRank" === UU && (0, ZU.jsx)(lp, {})]
          }, UU)
        }))
      })
    }

    function Fp(UU) {
      return 0 === UU ? null : 1 === UU ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
    }

    function Pp(UU) {
      let {
        status: pU,
        isOwn: aU,
        onAccepted: cU
      } = UU;
      const {
        t: HU
      } = (0, XU.J)(), [hU, DU] = (0, EU.useState)(!1), vU = null !== pU.agreement, nU = (0, VU.p)(), {
        unmetCount: KU,
        canAccept: bU
      } = (0, MU.u)(pU, aU && !nU), CU = Fp(KU);
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsxs)(RU.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, ZU.jsx)(sU.G, {}), (0, ZU.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, ZU.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, ZU.jsx)(dU.d, {
                name: "sparkle"
              })
            }), (0, ZU.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: aU ? HU("creatorMonetise:onboardingTitle") : (0, MU.q)(HU, pU)
            })]
          }), (0, ZU.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Wp.map((UU => {
              let {
                id: pU,
                icon: aU,
                titleKey: EU,
                bodyKey: cU
              } = UU;
              return (0, ZU.jsxs)(RU.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, ZU.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: aU
                }), (0, ZU.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: HU(EU)
                }), (0, ZU.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: HU(cU)
                })]
              }, pU)
            }))
          }), aU && vU && (0, ZU.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: HU("creatorMonetise:reacceptLine")
          }), !vU && (KU > 0 || !aU) && (0, ZU.jsx)(Rp, {
            status: pU,
            isOwn: aU
          }), aU && (0, ZU.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, ZU.jsxs)(sU.j, {
              className: "StudioMonetiseAccept",
              disabled: !bU,
              onClick: nU ? void 0 : () => {
                DU(!0)
              },
              children: [(0, ZU.jsx)(dU.d, {
                name: 0 === KU ? MU.r.icon : "lock"
              }), HU(null !== CU && void 0 !== CU ? CU : MU.r.labelKey)]
            })
          })]
        }), hU && (0, ZU.jsx)(AU.b, {
          close: () => {
            DU(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: cU
          }
        })]
      })
    }
    var Ip = aU(1901),
      Zp = aU(8824);
    const xp = [{
      icon: "store",
      key: "creatorPayout:helpStores"
    }, {
      icon: "globe",
      key: "creatorPayout:helpServers"
    }, {
      icon: "rocket-launch",
      key: "creatorPayout:helpMarketing"
    }, {
      icon: "house",
      key: "creatorPayout:helpTeam"
    }];

    function zp() {
      const {
        t: UU
      } = (0, XU.J)(), [pU, aU] = (0, EU.useState)(!1), cU = () => {
        aU(!1)
      };
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": UU("creatorPayout:help"),
          onClick: () => {
            aU(!0)
          },
          children: (0, ZU.jsx)(dU.d, {
            name: "circle-question"
          })
        }), pU && (0, ZU.jsx)(Ip.g, {
          close: cU,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: cU
          },
          children: (0, ZU.jsxs)(Zp.d, {
            className: "CreatorPayoutHelpBody",
            children: [(0, ZU.jsx)("p", {
              children: UU("creatorPayout:helpIntro")
            }), (0, ZU.jsx)("ul", {
              children: xp.map((pU => {
                let {
                  icon: aU,
                  key: EU
                } = pU;
                return (0, ZU.jsxs)("li", {
                  children: [(0, ZU.jsx)(dU.d, {
                    name: aU
                  }), UU(EU)]
                }, EU)
              }))
            }), (0, ZU.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: UU("creatorPayout:helpYours")
            }), (0, ZU.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: UU("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var Bp = aU(7997);
    const Yp = 110.01100110011001,
      Np = Yp / .23,
      Lp = 5.99;
    const Gp = [50, 100, 150, 250, 500, 750, 1e3],
      Sp = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function ip(UU) {
      const pU = Gp.find((pU => pU > UU));
      if (void 0 !== pU) return pU;
      const {
        fromUsd: aU,
        stepUsd: EU
      } = Sp.reduce(((pU, aU) => aU.fromUsd <= UU ? aU : pU));
      return aU + (Math.floor((UU - aU) / EU) + 1) * EU
    }

    function jp(UU) {
      return Math.round(UU * Np)
    }

    function ep(UU) {
      const pU = [];
      for (let aU = ip(0);; aU = ip(aU)) {
        const EU = jp(aU),
          cU = UU >= EU;
        if (pU.push({
            payoutUsd: aU,
            barSuperGems: EU,
            reached: cU
          }), !cU) return pU
      }
    }
    var Qp = aU(2708),
      tp = aU(10837);
    const Jp = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: ep(0),
      transactions: []
    };

    function yp(UU, pU) {
      let {
        visible: aU,
        fading: EU
      } = pU;
      const {
        milestones: cU,
        rolledOver: XU,
        barPosition: dU
      } = UU, HU = cU.length - 1, sU = Math.max(0, HU - (aU - 1)), hU = 0 === sU ? 0 : cU[sU - 1].payoutUsd, DU = 0 === sU ? 0 : cU[sU - 1].barSuperGems, vU = aU + EU, AU = [];
      for (let qU = sU, lU = hU; AU.length < vU; qU++) {
        var nU, MU;
        const UU = qU < cU.length ? cU[qU] : null;
        lU = null !== (nU = null === UU || void 0 === UU ? void 0 : UU.payoutUsd) && void 0 !== nU ? nU : ip(lU);
        const pU = qU < HU ? "reached" : qU === HU ? "next" : "ahead",
          EU = Math.max(0, AU.length + 1 - aU);
        AU.push({
          usd: lU,
          barSuperGems: null !== (MU = null === UU || void 0 === UU ? void 0 : UU.barSuperGems) && void 0 !== MU ? MU : jp(lU),
          state: pU,
          distance: EU
        })
      }
      const KU = UU => {
          let pU = DU;
          for (const [aU, EU] of AU.entries()) {
            if (UU < EU.barSuperGems) return (0, Qp.e)((aU + (UU - pU) / (EU.barSuperGems - pU)) / vU, 0, 1);
            pU = EU.barSuperGems
          }
          return 1
        },
        VU = KU(dU),
        bU = Math.min(VU, KU(XU)),
        CU = Math.max(0, UU.superGems),
        rU = (TU = UU.memberCoreDays, Math.round(TU * Lp * Yp / 7));
      var TU;
      const fU = CU + rU === 0 ? 0 : rU / (CU + rU),
        WU = VU - bU;
      return {
        startUsd: hU,
        milestones: AU,
        fadeFrom: aU / vU,
        filled: VU,
        fill: {
          rolledOver: bU,
          superGems: WU * (1 - fU),
          memberCores: WU * fU
        },
        unlockedUsd: 0 === HU ? 0 : cU[HU - 1].payoutUsd,
        nextUsd: cU[HU].payoutUsd
      }
    }

    function kp(UU) {
      return UU < 1e4 ? UU.toLocaleString() : (0, tp.e)(UU)
    }

    function op(UU) {
      return null !== UU.priceSuperGems && UU.barSuperGems < UU.priceSuperGems ? UU.priceSuperGems : null
    }
    var gp = aU(10831),
      mp = aU(10807);

    function wp(UU) {
      let {
        line: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), EU = op(pU);
      return (0, ZU.jsxs)("span", {
        className: bp()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== EU && pU.barSuperGems <= 0
        }),
        children: [(0, ZU.jsx)(Tp.n, {}), null !== EU && (0, ZU.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: EU.toLocaleString()
        }), pU.barSuperGems.toLocaleString(), null !== pU.reason && (0, ZU.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: aU(`creatorPayout:reason_${pU.reason}`)
        })]
      })
    }

    function Op(UU, pU) {
      var aU, EU;
      switch (pU.kind) {
        case "adjustment":
          return null !== (aU = pU.note) && void 0 !== aU ? aU : UU("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (EU = pU.productName) && void 0 !== EU ? EU : pU.sku
      }
    }
    const Ua = (0, EU.memo)((function(UU) {
        var pU, aU;
        let {
          line: EU,
          isOwn: cU
        } = UU;
        const {
          t: dU,
          selectedLanguage: HU
        } = (0, XU.J)(), sU = (0, gp.d)(HU.code, null !== (pU = null === (aU = EU.purchase) || void 0 === aU ? void 0 : aU.at) && void 0 !== pU ? pU : EU.at);
        return (0, ZU.jsxs)(RU.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, ZU.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, ZU.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Op(dU, EU)
            }), (0, ZU.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== EU.gameName || null !== EU.purchase) && (0, ZU.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== EU.gameName && (0, ZU.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: EU.gameName
                }), null !== EU.purchase && (0, ZU.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, mp.e)(dU, EU.purchase.buyerName, EU.purchase.byCreator, cU)
                })]
              }), (0, ZU.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: sU
              })]
            })]
          }), (0, ZU.jsx)(wp, {
            line: EU
          })]
        })
      })),
      pa = 5,
      aa = 10;

    function Ea(UU) {
      let {
        children: pU
      } = UU;
      return (0, ZU.jsx)(ZU.Fragment, {
        children: (0, Bp.e)() && pU
      })
    }

    function ca(UU, pU, aU) {
      return (0, ZU.jsx)(Ua, {
        line: UU,
        isOwn: aU
      }, pU)
    }

    function Xa(UU) {
      let {
        progress: pU,
        isOwn: aU
      } = UU;
      const {
        t: cU
      } = (0, XU.J)(), [HU, sU] = (0, EU.useState)(!1), {
        transactions: hU
      } = pU, DU = hU.slice(0, HU ? aa : pa);
      return (0, ZU.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, ZU.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: cU(null === pU.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === hU.length && (0, ZU.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: cU("creatorPayout:salesNone")
        }), hU.length > 0 && (0, ZU.jsxs)(ZU.Fragment, {
          children: [(0, ZU.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [DU.map(((UU, pU) => ca(UU, pU, aU))), HU && (0, ZU.jsx)(Ea, {
              children: hU.slice(aa).map(((UU, pU) => ca(UU, aa + pU, aU)))
            })]
          }), !HU && DU.length < hU.length && (0, ZU.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, ZU.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                sU(!0)
              },
              children: [cU("creatorPayout:showMore", {
                count: hU.length - DU.length
              }), (0, ZU.jsx)(dU.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const da = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function Ha(UU) {
      let {
        part: pU
      } = UU;
      return (0, ZU.jsx)("span", {
        className: da[pU]
      })
    }
    var sa = aU(2032);
    const ha = 4,
      Da = {
        visible: 7,
        fading: 2
      },
      va = {
        visible: 3,
        fading: 1
      },
      Aa = 992;

    function na(UU, pU) {
      return (0, hU.k)(UU, pU) || (0, hU.h)(UU, pU) && UU < Aa
    }
    const Ma = (0, EU.memo)((function(UU) {
      let {
        usd: pU,
        barSuperGems: aU,
        state: cU,
        leftPercent: HU,
        distance: sU
      } = UU;
      const {
        t: hU
      } = (0, XU.J)(), DU = (0, EU.useRef)(null), vU = "next" === cU;
      return (0, sa.c)(DU, vU), (0, ZU.jsxs)("li", {
        ref: DU,
        className: bp()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${cU}`, sU > 0 && `CreatorPayoutTrackMilestone_far${sU}`),
        style: {
          left: `${HU}%`
        },
        children: [vU && (0, ZU.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, ZU.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: hU("creatorPayout:usd", {
            amount: kp(pU)
          })
        }), (0, ZU.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === cU && (0, ZU.jsx)(dU.d, {
            name: "check"
          })
        }), (0, ZU.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, ZU.jsx)(Tp.n, {}), (0, tp.e)(aU)]
        })]
      })
    }));

    function Ka(UU) {
      let {
        track: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), {
        milestones: EU,
        fill: cU,
        filled: HU,
        startUsd: sU,
        fadeFrom: hU,
        nextUsd: DU
      } = pU, vU = EU.length, AU = {
        transform: `translateX(${0===HU?"-100%":`max(${100*(HU-1)}%, -100% + ${ha}px)`})`
      };
      return (0, ZU.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, ZU.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [HU > 0 && (0, ZU.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*HU}%, ${ha}px)`
            }
          }), (0, ZU.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": aU("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * HU),
            "aria-valuetext": aU("creatorPayout:progressNext", {
              amount: DU.toLocaleString()
            }),
            children: (0, ZU.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: AU,
              children: [cU.rolledOver > 0 && (0, ZU.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * cU.rolledOver + "%"
                }
              }), cU.memberCores > 0 && (0, ZU.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * cU.memberCores + "%"
                }
              }), cU.superGems > 0 && (0, ZU.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * cU.superGems + "%"
                }
              })]
            })
          }), (0, ZU.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: AU,
            children: (0, ZU.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, ZU.jsx)(dU.d, {
                name: "person-running"
              })
            })
          }), (0, ZU.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, ZU.jsx)("li", {
              className: bp()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: sU > 0
              }),
              children: (0, ZU.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: aU("creatorPayout:usd", {
                  amount: kp(sU)
                })
              })
            }), EU.map(((UU, pU) => {
              let {
                usd: aU,
                barSuperGems: EU,
                state: cU,
                distance: XU
              } = UU;
              return (0, ZU.jsx)(Ma, {
                usd: aU,
                barSuperGems: EU,
                state: cU,
                distance: XU,
                leftPercent: (pU + 1) / vU * 100
              }, aU)
            }))]
          }), (0, ZU.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * hU + "%"
            }
          })]
        })
      })
    }

    function Va(UU) {
      let {
        progress: pU,
        joined: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)(), cU = yp(pU, (0, vU.m)(na) ? va : Da), {
        fill: HU,
        unlockedUsd: hU
      } = cU;
      return (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(Ka, {
          track: cU
        }), aU && (0, ZU.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, ZU.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [HU.rolledOver > 0 && (0, ZU.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ZU.jsx)(Ha, {
                part: "rolledOver"
              }), EU("creatorPayout:legendRolledOver")]
            }), (0, ZU.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ZU.jsx)(Ha, {
                part: "gems"
              }), EU(1 === pU.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: pU.superGems.toLocaleString()
              })]
            }), (0, ZU.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, ZU.jsx)(Ha, {
                part: "cores"
              }), EU(1 === pU.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: pU.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, ZU.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, ZU.jsxs)(sU.j, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, ZU.jsx)(dU.d, {
                name: "lock"
              }), hU > 0 ? EU("creatorPayout:withdrawAmount", {
                amount: hU.toLocaleString()
              }) : EU("creatorPayout:withdraw")]
            }), (0, ZU.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, ZU.jsx)(dU.d, {
                name: "calendar"
              }), EU("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function ba(UU) {
      let {
        isOwn: pU,
        joined: aU,
        state: EU
      } = UU;
      const {
        t: cU
      } = (0, XU.J)();
      let sU = Jp;
      return aU && (sU = "loaded" === EU.status ? EU.data : null), (0, ZU.jsxs)(RU.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, ZU.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, ZU.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, ZU.jsx)(dU.d, {
              name: "coins"
            }), cU(pU ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, ZU.jsx)(zp, {})]
        }), (0, ZU.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: cU(aU ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), aU && "loading" === EU.status && (0, ZU.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, ZU.jsx)(HU.c, {})
        }), aU && "error" === EU.status && (0, ZU.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: cU("creatorPayout:failedToLoad")
        }), null !== sU && (0, ZU.jsxs)(ZU.Fragment, {
          children: [(0, ZU.jsx)(Va, {
            progress: sU,
            joined: aU
          }), aU && (0, ZU.jsx)(Xa, {
            progress: sU,
            isOwn: pU
          })]
        })]
      })
    }

    function Ca(UU, pU) {
      const {
        userContext: aU,
        isUserContextUpdating: cU
      } = (0, DU.d)(), [XU, dU] = (0, gU.h)((async () => {
        const UU = await (0, KU.s)(aU, null);
        return {
          ...UU,
          games: wU([], UU.items)
        }
      }), [aU], UU && !cU, "Failed to load the creator product review queue", {
        keepOnReload: () => !0
      }), [HU, sU] = vp("creatorMonetise:queueFailed");
      return {
        state: XU,
        loadingMore: HU,
        loadMore: UU => {
          sU((0, KU.s)(aU, UU).then((UU => {
            dU((pU => ({
              items: [...pU.items, ...UU.items],
              cursor: UU.cursor,
              games: wU(pU.games, UU.items)
            })))
          })))
        },
        onProduct: (0, EU.useCallback)((UU => {
          dU((pU => {
            const aU = pU.items.flatMap((pU => pU.product.schematicId !== UU.schematicId || pU.product.sku !== UU.sku ? [pU] : (0, SU.f)(UU) ? [{
              ...pU,
              product: UU
            }] : []));
            return {
              ...pU,
              items: aU
            }
          })), pU(UU)
        }), [dU, pU]),
        onDeleted: (0, EU.useCallback)((UU => {
          dU((pU => {
            const aU = pU.items.filter((pU => pU.product.schematicId !== UU.schematicId || pU.product.sku !== UU.sku));
            return {
              ...pU,
              items: aU
            }
          }))
        }), [dU])
      }
    }

    function ra(UU) {
      var pU;
      let {
        load: {
          state: aU,
          loadingMore: cU,
          loadMore: dU,
          onProduct: HU,
          onDeleted: sU
        }
      } = UU;
      const {
        t: hU
      } = (0, XU.J)(), DU = (0, oU.c)(), vU = "loaded" === aU.status ? aU.data : null, AU = (0, EU.useMemo)((() => null === vU ? [] : OU(vU)), [vU]), nU = (0, mU.f)(AU), MU = (0, EU.useMemo)((() => ({
        onProduct: HU,
        onDeleted: sU
      })), [HU, sU]), KU = null !== (pU = null === vU || void 0 === vU ? void 0 : vU.cursor) && void 0 !== pU ? pU : null;
      return (0, ZU.jsx)(hp, {
        icon: "shield-halved",
        title: hU("creatorMonetise:queueTitle"),
        failed: hU("creatorMonetise:queueFailed"),
        empty: hU("creatorMonetise:queueEmpty"),
        more: hU("creatorMonetise:queueMore"),
        status: aU.status,
        hasGames: AU.length > 0,
        loadingMore: cU,
        onMore: null === KU ? null : () => {
          dU(KU)
        },
        children: AU.map((UU => (0, ZU.jsx)(sp, {
          game: UU,
          ...nU(UU.schematicId),
          assets: DU,
          review: MU
        }, UU.schematicId)))
      })
    }

    function Ta() {
      const {
        dbId: UU
      } = (0, cU.B)(), pU = (0, VU.l)() && void 0 !== UU;
      return (0, ZU.jsx)(VU.g.Provider, {
        value: pU,
        children: (0, ZU.jsx)(fa, {
          dbId: UU
        }, `${pU}|${UU}`)
      })
    }

    function fa(UU) {
      let {
        dbId: pU
      } = UU;
      const {
        t: aU
      } = (0, XU.J)(), cU = (0, VU.p)(), {
        userContext: CU
      } = (0, DU.d)(), rU = (0, MU.w)(pU, {
        refresh: !0
      }), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(!1), lU = (0, EU.useRef)(null), RU = () => {
        lU.current ??= MU.g.prefetch(CU)
      };
      (0, EU.useEffect)((() => () => {
        var UU;
        null === (UU = lU.current) || void 0 === UU || UU.call(lU)
      }), []);
      const FU = void 0 === pU,
        PU = FU || cU,
        IU = "loaded" === rU.kind ? rU.status.tab : null,
        xU = "loaded" === rU.kind && "monetiseOnboarding" === IU && null !== rU.status.agreement,
        zU = "monetiseManage" === IU || "monetiseRevoked" === IU || xU,
        BU = "monetiseManage" === IU || "monetiseRevoked" === IU && !PU,
        uU = (0, KU.K)(pU, BU),
        YU = (0, KU.N)(pU, zU),
        [NU, LU] = (0, EU.useState)(null);
      null === NU && "loading" !== YU.status && LU("loaded" === YU.status && YU.data.transactions.length > 0);
      const SU = (0, vU.m)(hU.o),
        iU = SU && !1 === NU,
        jU = SU && BU && null === NU,
        eU = CU.playerHasRank("developer"),
        QU = FU && eU,
        tU = np(QU),
        {
          onProduct: JU
        } = uU,
        {
          onReviewed: yU
        } = tU,
        oU = Ca(QU, (0, EU.useCallback)((UU => {
          JU(UU), yU()
        }), [JU, yU])),
        [gU, mU] = (0, EU.useState)(!1);
      !gU && "loaded" === oU.state.status && oU.state.data.games.length > 0 && mU(!0);
      const wU = (0, ZU.jsxs)(ZU.Fragment, {
        children: [cU && void 0 !== pU && (0, ZU.jsx)(VU.e, {
          name: "loaded" === rU.kind ? rU.status.name : null,
          exitTo: (0, bU.d)(pU)
        }), !PU && eU && (0, ZU.jsx)(VU.h, {
          to: (0, bU.d)(pU, !0)
        })]
      });
      if ("loading" === rU.kind || QU && "loading" === oU.state.status || jU) return (0, ZU.jsxs)("div", {
        className: "StudioPage",
        children: [wU, (0, ZU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, ZU.jsx)(HU.c, {})
        })]
      });
      if ("error" === rU.kind) return (0, ZU.jsxs)("div", {
        className: "StudioPage",
        children: [wU, (0, ZU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aU("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: OU
      } = rU, Up = PU && "monetiseManage" === OU.tab ? OU.agreement : null, pp = {
        onPointerEnter: RU,
        onPointerDown: RU,
        onClick: () => {
          RU(), lU.current = null, qU(!0)
        }
      }, ap = (0, ZU.jsxs)(ZU.Fragment, {
        children: [(0, ZU.jsx)(dU.d, {
          name: "file-lines"
        }), aU("creatorMonetise:agreementTitle")]
      }), Ep = (0, ZU.jsx)(ra, {
        load: oU
      }), cp = BU && (0, ZU.jsx)(kU, {
        owner: PU ? null : OU,
        justAccepted: FU && TU,
        state: uU.state
      });
      return (0, ZU.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [wU, BU && (0, ZU.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, ZU.jsx)("h1", {
            className: "StudioPageTitle",
            children: PU ? aU("creatorMonetise:tab") : (0, MU.q)(aU, OU)
          }), Up && !cU && (0, ZU.jsx)(sU.e, {
            ...pp,
            children: ap
          }), Up && cU && (0, ZU.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, ZU.jsx)(sU.e, {
              disabled: !0,
              children: ap
            }), (0, ZU.jsx)("span", {
              className: "CreatorViewNote",
              children: aU("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), QU && (0, ZU.jsx)(GU, {}), QU && gU && Ep, "monetiseOnboarding" === OU.tab && (0, ZU.jsx)(Pp, {
          status: OU,
          isOwn: PU,
          onAccepted: () => {
            fU(!0)
          }
        }), "monetiseRevoked" === OU.tab && PU && (0, ZU.jsx)(nU.d, {
          status: OU
        }), iU && cp, (zU || "monetiseOnboarding" === OU.tab && PU) && (0, ZU.jsx)(ba, {
          isOwn: PU,
          joined: zU,
          state: YU
        }), !iU && cp, QU && !gU && Ep, QU && (0, ZU.jsx)(Kp, {
          load: tU
        }), WU && Up && (0, ZU.jsx)(AU.b, {
          close: () => {
            qU(!1)
          },
          mode: {
            kind: "read",
            accepted: Up
          }
        })]
      })
    }
  },
  8824: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2378),
      HU = aU(1455);

    function sU(UU) {
      let {
        children: pU,
        className: aU,
        padDefaultFocus: cU = !1,
        onScrolledToEnd: sU
      } = UU;
      const hU = (0, EU.useRef)(null),
        {
          after: DU
        } = (0, dU.i)(hU, "y");
      return (0, EU.useEffect)((() => {
        DU || null === sU || void 0 === sU || sU()
      }), [DU, sU]), (0, HU.jsx)("div", {
        ref: hU,
        className: XU()("ScrollToEndText", aU, {
          ScrollToEndTextMoreBelow: DU
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": cU || void 0,
        children: pU
      })
    }
  },
  10837: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => dU
    });
    const EU = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function cU(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const pU = UU < 0 ? "-" : "",
            aU = Math.abs(UU);
          return aU >= 10 ? `${pU}${aU.toFixed(1).replace(/\.0$/,"")}` : `${pU}${aU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        pU = BigInt(Math.floor(UU))
      } else pU = UU;
      const cU = pU < 0n ? -pU : pU,
        XU = pU < 0n ? "-" : "",
        dU = cU.toString();
      if (dU.length <= aU) return `${XU}${dU}`;
      const HU = 3 * Math.floor((dU.length - 1) / 3);
      if (HU < 3) return `${XU}${dU}`;
      if (HU > 3 * EU.length) {
        const UU = dU[0],
          pU = dU.slice(1, 3).replace(/0+$/, "");
        return `${XU}${pU?`${UU}.${pU}`:UU}e${dU.length-1}`
      }
      const {
        threshold: sU,
        suffix: hU
      } = EU[EU.length - HU / 3], DU = cU / sU, vU = Number(1000n * (cU % sU) / sU), AU = Number(DU) + vU / 1e3;
      let nU;
      return nU = AU >= 100 ? Math.floor(AU).toString() : AU >= 10 ? AU.toFixed(1).replace(/\.0$/, "") : AU.toFixed(2).replace(/\.?0+$/, ""), `${XU}${nU}${hU}`
    }
    const XU = EU.map((UU => {
      let {
        threshold: pU,
        suffix: aU
      } = UU;
      return {
        threshold: Number(pU),
        suffix: aU
      }
    })).filter((UU => {
      let {
        threshold: pU
      } = UU;
      return Number.isFinite(pU)
    }));

    function dU(UU) {
      const pU = Math.abs(UU),
        aU = UU < 0 ? "-" : "";
      for (const {
          threshold: EU,
          suffix: cU
        }
        of XU)
        if (pU >= EU) {
          const UU = pU / EU;
          if (UU >= 1e3) return `${aU}${pU.toExponential(2).replace("e+","e")}`;
          let XU;
          return XU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${aU}${XU}${cU}`
        } return `${aU}${pU}`
    }
  },
  10346: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => WU,
      D: () => VU,
      E: () => rU,
      I: () => fU,
      J: () => CU,
      K: () => vU,
      N: () => hU,
      P: () => nU,
      e: () => MU,
      g: () => HU,
      j: () => dU,
      n: () => KU,
      o: () => AU,
      r: () => DU,
      v: () => XU,
      x: () => cU,
      z: () => TU
    });
    var EU = aU(8745);
    const cU = 2e3,
      XU = 2e4;

    function dU(UU) {
      return UU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function HU(UU) {
      return UU.replace(/\$/g, "\\$")
    }
    const sU = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function hU(UU, pU) {
      sU.lastIndex = pU;
      const aU = sU.exec(UU);
      return aU.index + aU[0].length
    }

    function DU(UU) {
      return (0, EU.z)(UU, /\s+/g, (0, EU.v)(".!?")).flatMap((UU => UU.split("\n")))
    }

    function vU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
      const EU = [...UU.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((UU => UU.index)),
        cU = EU.filter((UU => UU < pU)),
        XU = EU.find((UU => UU >= aU));
      return [0 === cU.length ? 0 : cU.at(-1) + 1, void 0 === XU ? UU.length : XU + 1]
    }

    function AU(UU, pU) {
      const aU = UU.charCodeAt(pU - 1);
      return UU.slice(0, pU > 0 && pU < UU.length && aU >= 55296 && aU <= 56319 ? pU - 1 : pU)
    }

    function nU(UU, pU) {
      return `${pU}${UU.replace(/\\/g,"\\\\").split(pU).join(`\\${pU}`)}${pU}`
    }

    function MU(UU) {
      return UU.charAt(0).toUpperCase() + UU.slice(1)
    }

    function KU(UU) {
      return Math.round(UU).toLocaleString("en-US")
    }

    function VU(UU) {
      return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
    }
    const bU = 3;

    function CU(UU, pU) {
      return VU(UU).filter((UU => UU.length >= bU && !/\d/.test(UU))).map((UU => `${UU} ${pU}`))
    }

    function rU(UU) {
      return UU.split(/[\s:_]+/).filter((UU => "" !== UU)).map(dU).join("[`:_\\s]+")
    }

    function TU(UU) {
      return VU(UU.split(".").pop())
    }

    function fU(UU) {
      return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function WU(UU) {
      let pU = null;
      return () => {
        const aU = pU ??= UU();
        return aU.catch((() => {
          pU === aU && (pU = null)
        })), aU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);