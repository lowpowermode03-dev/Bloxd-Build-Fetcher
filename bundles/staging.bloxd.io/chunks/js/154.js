export const id = 154;
export const ids = [154];
export const modules = {
  10510: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => si
    });
    iK(8724);
    var pK = iK(59),
      aK = iK(2037),
      AK = iK(1496),
      XK = iK(1884),
      VK = iK(1988),
      rK = iK(1974),
      QK = iK(1388),
      WK = iK(1397),
      UK = iK(1135),
      vK = iK(10519),
      sK = iK(10525),
      jK = iK(8047),
      tK = iK(10537),
      RK = iK(10469),
      cK = iK(10478),
      PK = (iK(10476), iK(438)),
      uK = iK(1561),
      YK = iK(710),
      qK = iK(2018),
      gK = iK(7734),
      IK = iK(2029),
      LK = iK(8732),
      HK = iK(1574),
      hK = iK(2337),
      NK = iK(6367),
      bK = iK(3165),
      CK = iK(1368);
    const DK = 8,
      JK = "q";
    async function MK(KK, wK) {
      const iK = await qK.e.getPublishedGamePreviews(KK, {
        searchQuery: wK,
        pageNumber: 1,
        pageSize: DK,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, PK.Cb)(iK.results)
    }

    function OK(KK) {
      var wK, iK;
      let {
        game: pK,
        opening: aK,
        dimmed: rK,
        failed: QK,
        onOpen: WK
      } = KK;
      const {
        t: UK
      } = (0, AK.C)();
      return (0, CK.jsxs)("li", {
        children: [(0, CK.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": aK || rK,
          "aria-busy": aK,
          onClick: WK,
          children: [(0, CK.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, CK.jsx)(LK.d, {
              game: pK
            })
          }), (0, CK.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, CK.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: pK.name
            }), (0, CK.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, CK.jsx)("span", {
                children: UK("studio:liveCcu", {
                  players: (0, YK.I)(null !== (wK = pK.ccu) && void 0 !== wK ? wK : 0)
                })
              }), (0, CK.jsxs)("span", {
                title: UK("general:favourites"),
                children: [(0, CK.jsx)(XK.b, {
                  name: "heart"
                }), " ", (0, YK.I)(null !== (iK = pK.favourites) && void 0 !== iK ? iK : 0)]
              })]
            })]
          }), aK ? (0, CK.jsx)(VK.e, {
            loaderType: "Secondary"
          }) : (0, CK.jsx)(XK.b, {
            name: "arrow-right"
          })]
        }), (0, CK.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: QK && UK("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function dK(KK) {
      let {
        games: wK
      } = KK;
      const {
        userContext: iK
      } = (0, WK.c)(), aK = (0, IK.useNavigatePreserveSearch)(), [AK, XK] = (0, pK.useState)(null), [VK, rK] = (0, pK.useState)(null), QK = (0, bK.e)();
      return (0, CK.jsx)(CK.Fragment, {
        children: wK.map((KK => (0, CK.jsx)(OK, {
          game: KK,
          opening: AK === KK.schematicId,
          dimmed: null !== AK && AK !== KK.schematicId,
          failed: VK === KK.schematicId,
          onOpen: () => {
            (async KK => {
              if (null === AK) {
                XK(KK), rK(null);
                try {
                  const {
                    ownerDbId: wK
                  } = await (0, tK.e)(iK, KK);
                  QK.current && aK((0, cK.e)(wK, !0))
                } catch (wK) {
                  console.error("Failed to open a game's creator", wK), QK.current && (XK(null), rK(KK))
                }
              }
            })(KK.schematicId)
          }
        }, KK.schematicId)))
      })
    }
    const fK = (0, pK.memo)((function(KK) {
      var wK;
      let {
        player: iK,
        games: pK
      } = KK;
      const {
        t: aK
      } = (0, AK.C)(), VK = "fulfilled" === iK.status ? iK.value : null, rK = "fulfilled" === pK.status ? pK.value : [], QK = null === VK && 0 === rK.length, WK = "rejected" === iK.status && "rejected" === pK.status, UK = [QK && !WK ? (vK = "rejected" === iK.status, sK = "rejected" === pK.status, vK ? "creatorMonetise:findNoGames" : sK ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === iK.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === pK.status ? "creatorMonetise:findGamesFailed" : null];
      var vK, sK;
      return (0, CK.jsxs)(CK.Fragment, {
        children: [!QK && (0, CK.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== VK && (0, CK.jsx)("li", {
            children: (0, CK.jsxs)(IK.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, cK.e)(VK.dbId, !0),
              children: [(0, CK.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, CK.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (wK = VK.name) && void 0 !== wK ? wK : VK.dbId
                }), (0, CK.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: aK("creatorMonetise:findPlayer")
                })]
              }), (0, CK.jsx)(XK.b, {
                name: "arrow-right"
              })]
            })
          }), (0, CK.jsx)(dK, {
            games: rK
          })]
        }), UK.map((KK => null !== KK && (0, CK.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: aK(KK)
        }, KK)))]
      })
    }));

    function eK() {
      var KK, wK;
      const {
        t: iK
      } = (0, AK.C)(), {
        userContext: aK
      } = (0, WK.c)(), [VK, QK] = (0, gK.o)(), UK = null !== (KK = null === (wK = VK.get(JK)) || void 0 === wK ? void 0 : wK.trim()) && void 0 !== KK ? KK : "", [vK, sK] = (0, pK.useState)(UK), [tK, RK] = (0, pK.useState)(!1), [cK, PK] = (0, pK.useState)(null), YK = (0, pK.useRef)(0), qK = (0, pK.useRef)(null), IK = (0, pK.useRef)(null), LK = KK => {
        const wK = ++YK.current;
        RK(!0), async function(KK, wK) {
          const [iK, pK] = await Promise.allSettled([wK.length > uK.h ? null : (0, jK.l)(KK, wK), MK(KK, wK)]);
          for (const aK of [iK, pK]) "rejected" === aK.status && console.error("Failed to search for a creator", aK.reason);
          return {
            player: iK,
            games: pK
          }
        }(aK, KK).then((KK => {
          wK === YK.current && (PK({
            ...KK,
            search: wK
          }), RK(!1))
        }))
      }, bK = () => {
        const KK = vK.trim();
        KK !== UK ? QK((wK => {
          (0, gK.k)(wK, JK, "" === KK ? null : KK)
        })) : "" === KK || tK || LK(KK)
      };
      return (0, pK.useEffect)((() => {
        sK(UK), null !== qK.current && (qK.current.value = UK), "" === UK ? (YK.current++, PK(null), RK(!1)) : LK(UK)
      }), [UK]), (0, NK.c)(IK, tK), (0, CK.jsxs)(HK.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, CK.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, CK.jsx)(XK.b, {
            name: "magnifying-glass"
          }), iK("creatorMonetise:findTitle")]
        }), (0, CK.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, CK.jsx)(hK.d, {
            domRef: qK,
            defaultValue: UK,
            placeholderText: iK("creatorMonetise:findPlaceholder"),
            ariaLabel: iK("creatorMonetise:findPlaceholder"),
            onValueChange: sK,
            onEnter: bK,
            enterKeyHint: "search"
          }), (0, CK.jsx)(rK.f, {
            disabled: "" === vK.trim() && "" === UK,
            loading: tK,
            onClick: bK,
            children: iK("general:search")
          })]
        }), null !== cK && (0, CK.jsx)("div", {
          ref: IK,
          className: "StudioMonetiseFound",
          children: (0, CK.jsx)(fK, {
            player: cK.player,
            games: cK.games
          }, `${cK.search}|${tK}`)
        })]
      })
    }
    var oK = iK(10553),
      FK = iK(2060),
      ZK = iK(10557),
      xK = iK(10546),
      yK = iK(10763);
    const zK = oK.q - 5;

    function SK(KK) {
      let {
        canEdit: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), pK = (0, RK.p)(), aK = (0, CK.jsxs)(CK.Fragment, {
        children: [iK("creatorMonetise:noGamesLink"), (0, CK.jsx)(XK.b, {
          name: "arrow-right"
        })]
      });
      return (0, CK.jsxs)(HK.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, CK.jsx)(XK.b, {
          name: "gamepad"
        }), (0, CK.jsx)("p", {
          children: iK(wK ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), wK && pK && (0, CK.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: aK
        }), wK && !pK && (0, CK.jsx)(IK.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: FK.B.myGames,
          children: aK
        })]
      })
    }

    function mK(KK) {
      let {
        game: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), pK = (0, RK.p)(), aK = wK.products.filter((KK => "membership" === KK.kind)).length, VK = wK.products.filter(oK.l).length, rK = wK.products.filter(yK.t).length;
      return (0, CK.jsx)("li", {
        children: (0, CK.jsxs)(IK.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, cK.g)(wK.schematicId, pK),
          children: [(0, CK.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, CK.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: wK.published ? wK.name : iK("creatorMonetise:gameDraft", {
                name: wK.name
              })
            }), (0, CK.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [iK("creatorMonetise:gameCounts", {
                products: wK.products.length - aK,
                memberships: aK
              }), rK > 0 && (0, CK.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: iK("creatorMonetise:gameRejected", {
                  count: rK
                })
              }), VK > 0 && (0, CK.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: iK("creatorMonetise:gameInReview", {
                  count: VK
                })
              })]
            })]
          }), (0, CK.jsx)(XK.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function TK(KK) {
      let {
        owner: wK,
        justAccepted: iK,
        state: pK
      } = KK;
      const {
        t: aK
      } = (0, AK.C)(), rK = null === wK, QK = "loaded" === pK.status ? pK.data : null, WK = null === QK ? 0 : (0, xK.c)(QK);
      return (0, CK.jsxs)(CK.Fragment, {
        children: [iK && (0, CK.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, CK.jsx)(XK.b, {
            name: "circle-check"
          }), aK("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === wK || void 0 === wK ? void 0 : wK.tab) && (0, CK.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, CK.jsx)(XK.b, {
            name: "ban"
          }), aK("creatorMonetise:offForCreator")]
        }), "loading" === pK.status && (0, CK.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, CK.jsx)(VK.e, {})
        }), "error" === pK.status && (0, CK.jsx)("div", {
          className: "StudioPageMessage",
          children: aK("creatorMonetise:productsFailed")
        }), null !== QK && 0 === QK.length && (0, CK.jsx)(SK, {
          canEdit: rK
        }), null !== QK && QK.length > 0 && (0, CK.jsxs)(HK.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, CK.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, CK.jsx)(XK.b, {
              name: "gamepad"
            }), aK(rK ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), rK && WK >= zK && (0, CK.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, CK.jsx)(XK.b, {
              name: "hourglass"
            }), aK("creatorMonetise:reviewCap", {
              ...ZK.g,
              count: WK
            })]
          }), (0, CK.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: QK.map((KK => (0, CK.jsx)(mK, {
              game: KK
            }, KK.schematicId)))
          })]
        })]
      })
    }
    var GK = iK(8662),
      EK = iK(10290),
      kK = iK(10772);

    function lK(KK, wK) {
      const iK = new Set(KK);
      for (const pK of wK) iK.add(pK.product.schematicId);
      return [...iK]
    }

    function nK(KK) {
      let {
        items: wK,
        games: iK
      } = KK;
      return iK.flatMap((KK => {
        const iK = wK.filter((wK => wK.product.schematicId === KK));
        return 0 === iK.length ? [] : [{
          schematicId: KK,
          items: iK
        }]
      }))
    }

    function BK(KK) {
      var wK;
      let {
        schematicId: iK,
        items: pK
      } = KK;
      return null !== (wK = pK[0].gameName) && void 0 !== wK ? wK : iK
    }

    function Kw(KK) {
      let {
        items: wK,
        gamesWithMore: iK,
        cursor: pK
      } = KK;
      return {
        games: nK({
          items: wK,
          games: lK([], wK)
        }).map((KK => ({
          ...KK,
          more: iK.includes(KK.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: pK
      }
    }
    var ww = iK(10438),
      iw = iK(10774),
      pw = iK(10810);

    function aw() {}
    const Aw = (0, pK.memo)((function(KK) {
      var wK, iK;
      let {
        game: pK,
        counts: aK,
        players: VK,
        assets: rK,
        review: QK,
        footer: WK
      } = KK;
      const {
        t: UK
      } = (0, AK.C)(), {
        schematicId: vK,
        items: sK
      } = pK, [{
        product: jK,
        ownerName: tK
      }] = sK, RK = void 0 !== QK, PK = (null !== (wK = null === aK || void 0 === aK ? void 0 : aK.sold) && void 0 !== wK ? wK : 0) > 0 || sK.some((KK => "product" === KK.product.kind && null !== KK.product.live));
      return (0, CK.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, CK.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, CK.jsxs)(IK.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, cK.g)(vK),
            children: [UK("creatorMonetise:queueOpen", {
              game: BK(pK),
              creator: null !== tK && void 0 !== tK ? tK : jK.ownerDbId
            }), (0, CK.jsx)(XK.b, {
              name: "arrow-right"
            })]
          }), (0, CK.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== VK && (0, CK.jsx)(ww.c, {
              ccu: VK
            }), PK && (0, CK.jsx)(pw.c, {
              schematicId: vK,
              name: BK(pK),
              count: null !== (iK = null === aK || void 0 === aK ? void 0 : aK.sold) && void 0 !== iK ? iK : null
            })]
          })]
        }), (0, CK.jsx)("ul", {
          className: "CreatorProductRows",
          children: sK.map((KK => {
            var wK, iK, pK;
            const AK = null === aK || void 0 === aK ? void 0 : aK.bySku.find((wK => {
              let {
                sku: iK
              } = wK;
              return iK === KK.product.sku
            }));
            return (0, CK.jsx)(iw.b, {
              product: KK.product,
              count: null === aK ? null : null !== (wK = null === AK || void 0 === AK ? void 0 : AK.count) && void 0 !== wK ? wK : 0,
              assets: rK,
              isDeveloper: RK,
              onProduct: null !== (iK = null === QK || void 0 === QK ? void 0 : QK.onProduct) && void 0 !== iK ? iK : aw,
              onDeleted: null !== (pK = null === QK || void 0 === QK ? void 0 : QK.onDeleted) && void 0 !== pK ? pK : aw,
              inReviewQueue: RK
            }, KK.product.sku)
          }))
        }), WK]
      })
    }));

    function Xw(KK) {
      let {
        icon: wK,
        title: iK,
        failed: pK,
        empty: aK,
        more: AK,
        status: QK,
        hasGames: WK,
        loadingMore: UK,
        onMore: vK,
        children: sK
      } = KK;
      return (0, CK.jsxs)(HK.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, CK.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, CK.jsx)(XK.b, {
            name: wK
          }), iK]
        }), "loading" === QK && (0, CK.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, CK.jsx)(VK.e, {})
        }), "error" === QK && (0, CK.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: pK
        }), "loaded" === QK && !WK && null === vK && (0, CK.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: aK
        }), WK && (0, CK.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: sK
        }), null !== vK && (0, CK.jsx)(rK.f, {
          className: "StudioMonetiseProductsMore",
          loading: UK,
          onClick: vK,
          children: AK
        })]
      })
    }
    var Vw = iK(1854);

    function rw(KK) {
      const [wK, iK] = (0, pK.useState)(!1);
      return [wK, (0, pK.useCallback)((wK => {
        iK(!0), wK.catch((wK => {
          console.error(`Failed to load more: ${KK}`, wK), Vw.NotificationProvider.showAlertPopup({
            title: KK
          })
        })).finally((() => {
          iK(!1)
        }))
      }), [KK])]
    }
    const Qw = 1500;

    function Ww(KK) {
      const {
        userContext: wK,
        isUserContextUpdating: iK
      } = (0, WK.c)(), [aK, AK] = (0, pK.useState)(0), [XK, VK] = (0, pK.useState)(0);
      (0, pK.useEffect)((() => {
        const KK = setTimeout((() => {
          VK(aK)
        }), Qw);
        return () => {
          clearTimeout(KK)
        }
      }), [aK]);
      const [rK, QK] = (0, EK.k)((async () => Kw(await (0, tK.v)(wK, null))), [wK, XK], KK && !iK, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), UK = (0, pK.useCallback)((async KK => {
        const iK = await (0, tK.v)(wK, KK);
        QK((wK => function(KK, wK, iK) {
          if (KK.cursor !== wK) return KK;
          const {
            games: pK,
            cursor: aK
          } = Kw(iK);
          return {
            games: [...KK.games, ...pK],
            cursor: aK
          }
        }(wK, KK, iK)))
      }), [wK, QK]), vK = (0, pK.useCallback)((async (KK, iK) => {
        const pK = await (0, tK.v)(wK, iK, KK);
        QK((wK => function(KK, wK, iK, pK) {
          const aK = KK.games.flatMap((KK => {
            var aK;
            if (KK.schematicId !== wK || (null === (aK = KK.more) || void 0 === aK ? void 0 : aK.from) !== iK) return [KK];
            const AK = null === iK ? pK.items : [...KK.items, ...pK.items];
            return 0 === AK.length ? [] : [{
              schematicId: wK,
              items: AK,
              more: null === pK.cursor ? null : {
                from: pK.cursor
              }
            }]
          }));
          return {
            ...KK,
            games: aK
          }
        }(wK, KK, iK, pK)))
      }), [wK, QK]), sK = (0, pK.useCallback)((() => {
        AK((KK => KK + 1))
      }), []);
      return (0, pK.useMemo)((() => ({
        state: rK,
        loadMoreGames: UK,
        loadMoreOfGame: vK,
        onReviewed: sK
      })), [rK, UK, vK, sK])
    }
    const Uw = (0, pK.memo)((function(KK) {
        let {
          game: wK,
          counts: iK,
          players: pK,
          assets: aK,
          loadMoreOfGame: XK
        } = KK;
        const {
          t: VK
        } = (0, AK.C)(), [QK, WK] = rw("creatorMonetise:onSaleFailed"), {
          schematicId: UK,
          more: vK
        } = wK;
        return (0, CK.jsx)(Aw, {
          game: wK,
          counts: iK,
          players: pK,
          assets: aK,
          footer: null !== vK && (0, CK.jsx)(rK.f, {
            className: "StudioMonetiseProductsMore",
            loading: QK,
            onClick: () => {
              WK(XK(UK, vK.from))
            },
            children: VK("creatorMonetise:onSaleMoreOfGame", {
              game: BK(wK)
            })
          })
        })
      })),
      vw = (0, pK.memo)((function(KK) {
        let {
          load: {
            state: wK,
            loadMoreGames: iK,
            loadMoreOfGame: pK
          }
        } = KK;
        const {
          t: aK
        } = (0, AK.C)(), XK = (0, GK.b)(), [VK, rK] = rw("creatorMonetise:onSaleFailed"), QK = "loaded" === wK.status ? wK.data.games : [], WK = "loaded" === wK.status ? wK.data.cursor : null, UK = (0, kK.f)(QK);
        return (0, CK.jsx)(Xw, {
          icon: "store",
          title: aK("creatorMonetise:onSaleTitle"),
          failed: aK("creatorMonetise:onSaleFailed"),
          empty: aK("creatorMonetise:onSaleEmpty"),
          more: aK("creatorMonetise:onSaleMoreGames"),
          status: wK.status,
          hasGames: QK.length > 0,
          loadingMore: VK,
          onMore: null === WK ? null : () => {
            rK(iK(WK))
          },
          children: QK.map((KK => (0, CK.jsx)(Uw, {
            game: KK,
            ...UK(KK.schematicId),
            assets: XK,
            loadMoreOfGame: pK
          }, KK.schematicId)))
        })
      }));
    var sw = iK(1340),
      jw = iK.n(sw),
      tw = iK(1342),
      Rw = iK(3097),
      Pw = iK(4942),
      uw = iK(4031);
    const Yw = [{
      id: "Products",
      icon: (0, CK.jsx)("img", {
        src: uw.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, CK.jsx)(Pw.g, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function qw() {
      const {
        t: KK
      } = (0, AK.C)(), {
        userContext: wK
      } = (0, WK.c)(), iK = (0, RK.p)(), pK = wK.isLoggedIn();
      return (0, CK.jsx)(rK._, {
        className: "StudioMonetiseFix",
        disabled: iK,
        onClick: iK ? void 0 : () => {
          pK ? tw.h.openAccountSettings() : (0, Rw.f)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: KK(pK ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function gw() {
      const {
        t: KK
      } = (0, AK.C)(), wK = (0, RK.p)();
      return (0, CK.jsx)(rK._, {
        className: "StudioMonetiseFix",
        disabled: wK,
        href: FK.B.myGames,
        onClick: () => {
          (0, IK.navigatePreserveSearch)(FK.B.myGames)
        },
        children: KK("studio:myGames")
      })
    }

    function Iw(KK) {
      let {
        status: wK,
        isOwn: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)();
      return (0, CK.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: jK.f.map((KK => {
          const aK = wK.requirements[KK];
          return (0, CK.jsxs)(HK.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: jw()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: aK
            }),
            children: [(0, CK.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, CK.jsx)(XK.b, {
                name: aK ? "check" : "xmark"
              })
            }), (0, CK.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, CK.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: pK(`creatorMonetise:${KK}`)
              }), !aK && (0, CK.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: pK(`creatorMonetise:${KK}How`)
              })]
            }), !aK && iK && "accountLogin" === KK && (0, CK.jsx)(qw, {}), !aK && iK && "creatorRank" === KK && (0, CK.jsx)(gw, {})]
          }, KK)
        }))
      })
    }

    function Lw(KK) {
      let {
        status: wK,
        isOwn: iK,
        onAccepted: aK
      } = KK;
      const {
        t: VK
      } = (0, AK.C)(), [QK, WK] = (0, pK.useState)(!1), UK = null !== wK.agreement, sK = (0, RK.p)(), {
        unmetCount: tK,
        canAccept: cK
      } = (0, jK.s)(wK, iK && !sK), PK = function(KK) {
        return 0 === KK ? null : 1 === KK ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(tK);
      return (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsxs)(HK.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, CK.jsx)(rK.K, {}), (0, CK.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, CK.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, CK.jsx)(XK.b, {
                name: "sparkle"
              })
            }), (0, CK.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: iK ? VK("creatorMonetise:onboardingTitle") : (0, jK.n)(VK, wK)
            })]
          }), (0, CK.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Yw.map((KK => {
              let {
                id: wK,
                icon: iK,
                titleKey: pK,
                bodyKey: aK
              } = KK;
              return (0, CK.jsxs)(HK.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, CK.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: iK
                }), (0, CK.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: VK(pK)
                }), (0, CK.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: VK(aK)
                })]
              }, wK)
            }))
          }), iK && UK && (0, CK.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: VK("creatorMonetise:reacceptLine")
          }), !UK && (tK > 0 || !iK) && (0, CK.jsx)(Iw, {
            status: wK,
            isOwn: iK
          }), iK && (0, CK.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, CK.jsxs)(rK.k, {
              className: "StudioMonetiseAccept",
              disabled: !cK,
              onClick: sK ? void 0 : () => {
                WK(!0)
              },
              children: [(0, CK.jsx)(XK.b, {
                name: 0 === tK ? jK.o.icon : "lock"
              }), VK(null !== PK && void 0 !== PK ? PK : jK.o.labelKey)]
            })
          })]
        }), QK && (0, CK.jsx)(vK.e, {
          close: () => {
            WK(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: aK
          }
        })]
      })
    }
    var Hw = iK(1856),
      hw = iK(8796);
    const Nw = [{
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

    function bw() {
      const {
        t: KK
      } = (0, AK.C)(), [wK, iK] = (0, pK.useState)(!1), aK = () => {
        iK(!1)
      };
      return (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": KK("creatorPayout:help"),
          onClick: () => {
            iK(!0)
          },
          children: (0, CK.jsx)(XK.b, {
            name: "circle-question"
          })
        }), wK && (0, CK.jsx)(Hw.f, {
          close: aK,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: aK
          },
          children: (0, CK.jsxs)(hw.e, {
            className: "CreatorPayoutHelpBody",
            children: [(0, CK.jsx)("p", {
              children: KK("creatorPayout:helpIntro")
            }), (0, CK.jsx)("ul", {
              children: Nw.map((wK => {
                let {
                  icon: iK,
                  key: pK
                } = wK;
                return (0, CK.jsxs)("li", {
                  children: [(0, CK.jsx)(XK.b, {
                    name: iK
                  }), KK(pK)]
                }, pK)
              }))
            }), (0, CK.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: KK("creatorPayout:helpYours")
            }), (0, CK.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: KK("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var Cw = iK(7892);
    const Dw = 110.01100110011001,
      Jw = Dw / .23,
      Mw = 5.99;
    const Ow = [50, 100, 150, 250, 500, 750, 1e3],
      dw = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function fw(KK) {
      const wK = Ow.find((wK => wK > KK));
      if (void 0 !== wK) return wK;
      const {
        fromUsd: iK,
        stepUsd: pK
      } = dw.reduce(((wK, iK) => iK.fromUsd <= KK ? iK : wK));
      return iK + (Math.floor((KK - iK) / pK) + 1) * pK
    }

    function ew(KK) {
      return Math.round(KK * Jw)
    }

    function ow(KK) {
      const wK = [];
      for (let iK = fw(0);; iK = fw(iK)) {
        const pK = ew(iK),
          aK = KK >= pK;
        if (wK.push({
            payoutUsd: iK,
            barSuperGems: pK,
            reached: aK
          }), !aK) return wK
      }
    }
    var Fw = iK(2708),
      Zw = iK(10827);
    const xw = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: ow(0),
      transactions: []
    };

    function yw(KK, wK) {
      let {
        visible: iK,
        fading: pK
      } = wK;
      const {
        milestones: aK,
        rolledOver: AK,
        barPosition: XK
      } = KK, VK = aK.length - 1, rK = Math.max(0, VK - (iK - 1)), QK = 0 === rK ? 0 : aK[rK - 1].payoutUsd, WK = 0 === rK ? 0 : aK[rK - 1].barSuperGems, UK = iK + pK, vK = [];
      for (let IK = rK, LK = QK; vK.length < UK; IK++) {
        var sK, jK;
        const KK = IK < aK.length ? aK[IK] : null;
        LK = null !== (sK = null === KK || void 0 === KK ? void 0 : KK.payoutUsd) && void 0 !== sK ? sK : fw(LK);
        const wK = IK < VK ? "reached" : IK === VK ? "next" : "ahead",
          pK = Math.max(0, vK.length + 1 - iK);
        vK.push({
          usd: LK,
          barSuperGems: null !== (jK = null === KK || void 0 === KK ? void 0 : KK.barSuperGems) && void 0 !== jK ? jK : ew(LK),
          state: wK,
          distance: pK
        })
      }
      const tK = KK => {
          let wK = WK;
          for (const [iK, pK] of vK.entries()) {
            if (KK < pK.barSuperGems) return (0, Fw.d)((iK + (KK - wK) / (pK.barSuperGems - wK)) / UK, 0, 1);
            wK = pK.barSuperGems
          }
          return 1
        },
        RK = tK(XK),
        cK = Math.min(RK, tK(AK)),
        PK = Math.max(0, KK.superGems),
        uK = (YK = KK.memberCoreDays, Math.round(YK * Mw * Dw / 7));
      var YK;
      const qK = PK + uK === 0 ? 0 : uK / (PK + uK),
        gK = RK - cK;
      return {
        startUsd: QK,
        milestones: vK,
        fadeFrom: iK / UK,
        filled: RK,
        fill: {
          rolledOver: cK,
          superGems: gK * (1 - qK),
          memberCores: gK * qK
        },
        unlockedUsd: 0 === VK ? 0 : aK[VK - 1].payoutUsd,
        nextUsd: aK[VK].payoutUsd
      }
    }

    function zw(KK) {
      return KK < 1e4 ? KK.toLocaleString() : (0, Zw.c)(KK)
    }
    var Sw = iK(10816),
      mw = iK(10779);

    function Tw(KK) {
      let {
        line: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), pK = function(KK) {
        return null !== KK.priceSuperGems && KK.barSuperGems < KK.priceSuperGems ? KK.priceSuperGems : null
      }(wK);
      return (0, CK.jsxs)("span", {
        className: jw()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== pK && wK.barSuperGems <= 0
        }),
        children: [(0, CK.jsx)(Pw.n, {}), null !== pK && (0, CK.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: pK.toLocaleString()
        }), wK.barSuperGems.toLocaleString(), null !== wK.reason && (0, CK.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: iK(`creatorPayout:reason_${wK.reason}`)
        })]
      })
    }

    function Gw(KK, wK) {
      var iK, pK;
      switch (wK.kind) {
        case "adjustment":
          return null !== (iK = wK.note) && void 0 !== iK ? iK : KK("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (pK = wK.productName) && void 0 !== pK ? pK : wK.sku
      }
    }
    const Ew = (0, pK.memo)((function(KK) {
        var wK, iK;
        let {
          line: pK,
          isOwn: aK
        } = KK;
        const {
          t: XK,
          selectedLanguage: VK
        } = (0, AK.C)(), rK = (0, Sw.d)(VK.code, null !== (wK = null === (iK = pK.purchase) || void 0 === iK ? void 0 : iK.at) && void 0 !== wK ? wK : pK.at);
        return (0, CK.jsxs)(HK.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, CK.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, CK.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Gw(XK, pK)
            }), (0, CK.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== pK.gameName || null !== pK.purchase) && (0, CK.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== pK.gameName && (0, CK.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: pK.gameName
                }), null !== pK.purchase && (0, CK.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, mw.b)(XK, pK.purchase.buyerName, pK.purchase.byCreator, aK)
                })]
              }), (0, CK.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: rK
              })]
            })]
          }), (0, CK.jsx)(Tw, {
            line: pK
          })]
        })
      })),
      kw = 5,
      lw = 10;

    function nw(KK) {
      let {
        children: wK
      } = KK;
      return (0, CK.jsx)(CK.Fragment, {
        children: (0, Cw.e)() && wK
      })
    }

    function Bw(KK, wK, iK) {
      return (0, CK.jsx)(Ew, {
        line: KK,
        isOwn: iK
      }, wK)
    }

    function Ki(KK) {
      let {
        progress: wK,
        isOwn: iK
      } = KK;
      const {
        t: aK
      } = (0, AK.C)(), [VK, rK] = (0, pK.useState)(!1), {
        transactions: QK
      } = wK, WK = QK.slice(0, VK ? lw : kw);
      return (0, CK.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, CK.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: aK(null === wK.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === QK.length && (0, CK.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: aK("creatorPayout:salesNone")
        }), QK.length > 0 && (0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [WK.map(((KK, wK) => Bw(KK, wK, iK))), VK && (0, CK.jsx)(nw, {
              children: QK.slice(lw).map(((KK, wK) => Bw(KK, lw + wK, iK)))
            })]
          }), !VK && WK.length < QK.length && (0, CK.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, CK.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                rK(!0)
              },
              children: [aK("creatorPayout:showMore", {
                count: QK.length - WK.length
              }), (0, CK.jsx)(XK.b, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const wi = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function ii(KK) {
      let {
        part: wK
      } = KK;
      return (0, CK.jsx)("span", {
        className: wi[wK]
      })
    }
    var ai = iK(1995);
    const Ai = 4,
      Xi = {
        visible: 7,
        fading: 2
      },
      Vi = {
        visible: 3,
        fading: 1
      };
    const ri = (0, pK.memo)((function(KK) {
      let {
        usd: wK,
        barSuperGems: iK,
        state: aK,
        leftPercent: VK,
        distance: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)(), WK = (0, pK.useRef)(null), UK = "next" === aK;
      return (0, ai.b)(WK, UK), (0, CK.jsxs)("li", {
        ref: WK,
        className: jw()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${aK}`, rK > 0 && `CreatorPayoutTrackMilestone_far${rK}`),
        style: {
          left: `${VK}%`
        },
        children: [UK && (0, CK.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, CK.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: QK("creatorPayout:usd", {
            amount: zw(wK)
          })
        }), (0, CK.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === aK && (0, CK.jsx)(XK.b, {
            name: "check"
          })
        }), (0, CK.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, CK.jsx)(Pw.n, {}), (0, Zw.c)(iK)]
        })]
      })
    }));

    function Qi(KK) {
      let {
        track: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), {
        milestones: pK,
        fill: aK,
        filled: VK,
        startUsd: rK,
        fadeFrom: QK,
        nextUsd: WK
      } = wK, UK = pK.length, vK = {
        transform: `translateX(${0===VK?"-100%":`max(${100*(VK-1)}%, -100% + ${Ai}px)`})`
      };
      return (0, CK.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, CK.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [VK > 0 && (0, CK.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*VK}%, ${Ai}px)`
            }
          }), (0, CK.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": iK("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * VK),
            "aria-valuetext": iK("creatorPayout:progressNext", {
              amount: WK.toLocaleString()
            }),
            children: (0, CK.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: vK,
              children: [aK.rolledOver > 0 && (0, CK.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * aK.rolledOver + "%"
                }
              }), aK.memberCores > 0 && (0, CK.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * aK.memberCores + "%"
                }
              }), aK.superGems > 0 && (0, CK.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * aK.superGems + "%"
                }
              })]
            })
          }), (0, CK.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: vK,
            children: (0, CK.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, CK.jsx)(XK.b, {
                name: "person-running"
              })
            })
          }), (0, CK.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, CK.jsx)("li", {
              className: jw()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: rK > 0
              }),
              children: (0, CK.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: iK("creatorPayout:usd", {
                  amount: zw(rK)
                })
              })
            }), pK.map(((KK, wK) => {
              let {
                usd: iK,
                barSuperGems: pK,
                state: aK,
                distance: AK
              } = KK;
              return (0, CK.jsx)(ri, {
                usd: iK,
                barSuperGems: pK,
                state: aK,
                distance: AK,
                leftPercent: (wK + 1) / UK * 100
              }, iK)
            }))]
          }), (0, CK.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * QK + "%"
            }
          })]
        })
      })
    }

    function Wi(KK) {
      let {
        progress: wK,
        joined: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)(), aK = yw(wK, (0, UK.l)(QK.q) ? Vi : Xi), {
        fill: VK,
        unlockedUsd: WK
      } = aK;
      return (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(Qi, {
          track: aK
        }), iK && (0, CK.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, CK.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [VK.rolledOver > 0 && (0, CK.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, CK.jsx)(ii, {
                part: "rolledOver"
              }), pK("creatorPayout:legendRolledOver")]
            }), (0, CK.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, CK.jsx)(ii, {
                part: "gems"
              }), pK(1 === wK.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: wK.superGems.toLocaleString()
              })]
            }), (0, CK.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, CK.jsx)(ii, {
                part: "cores"
              }), pK(1 === wK.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: wK.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, CK.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, CK.jsxs)(rK.k, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, CK.jsx)(XK.b, {
                name: "lock"
              }), WK > 0 ? pK("creatorPayout:withdrawAmount", {
                amount: WK.toLocaleString()
              }) : pK("creatorPayout:withdraw")]
            }), (0, CK.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, CK.jsx)(XK.b, {
                name: "calendar"
              }), pK("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function Ui(KK) {
      let {
        isOwn: wK,
        joined: iK,
        state: pK
      } = KK;
      const {
        t: aK
      } = (0, AK.C)();
      let rK = xw;
      return iK && (rK = "loaded" === pK.status ? pK.data : null), (0, CK.jsxs)(HK.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, CK.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, CK.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, CK.jsx)(XK.b, {
              name: "coins"
            }), aK(wK ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, CK.jsx)(bw, {})]
        }), (0, CK.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: aK(iK ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), iK && "loading" === pK.status && (0, CK.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, CK.jsx)(VK.e, {})
        }), iK && "error" === pK.status && (0, CK.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: aK("creatorPayout:failedToLoad")
        }), null !== rK && (0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsx)(Wi, {
            progress: rK,
            joined: iK
          }), iK && (0, CK.jsx)(Ki, {
            progress: rK,
            isOwn: wK
          })]
        })]
      })
    }

    function vi(KK) {
      var wK;
      let {
        load: {
          state: iK,
          loadingMore: aK,
          loadMore: XK,
          onProduct: VK,
          onDeleted: rK
        }
      } = KK;
      const {
        t: QK
      } = (0, AK.C)(), WK = (0, GK.b)(), UK = "loaded" === iK.status ? iK.data : null, vK = (0, pK.useMemo)((() => null === UK ? [] : nK(UK)), [UK]), sK = (0, kK.f)(vK), jK = (0, pK.useMemo)((() => ({
        onProduct: VK,
        onDeleted: rK
      })), [VK, rK]), tK = null !== (wK = null === UK || void 0 === UK ? void 0 : UK.cursor) && void 0 !== wK ? wK : null;
      return (0, CK.jsx)(Xw, {
        icon: "shield-halved",
        title: QK("creatorMonetise:queueTitle"),
        failed: QK("creatorMonetise:queueFailed"),
        empty: QK("creatorMonetise:queueEmpty"),
        more: QK("creatorMonetise:queueMore"),
        status: iK.status,
        hasGames: vK.length > 0,
        loadingMore: aK,
        onMore: null === tK ? null : () => {
          XK(tK)
        },
        children: vK.map((KK => (0, CK.jsx)(Aw, {
          game: KK,
          ...sK(KK.schematicId),
          assets: WK,
          review: jK
        }, KK.schematicId)))
      })
    }

    function si() {
      const {
        dbId: KK
      } = (0, aK.z)(), wK = (0, RK.m)() && void 0 !== KK;
      return (0, CK.jsx)(RK.g.Provider, {
        value: wK,
        children: (0, CK.jsx)(ji, {
          dbId: KK
        }, `${wK}|${KK}`)
      })
    }

    function ji(KK) {
      let {
        dbId: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), aK = (0, RK.p)(), {
        userContext: PK
      } = (0, WK.c)(), uK = (0, jK.v)(wK, {
        refresh: !0
      }), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(!1), LK = (0, pK.useRef)(null), HK = () => {
        LK.current ??= jK.c.prefetch(PK)
      };
      (0, pK.useEffect)((() => () => {
        var KK;
        null === (KK = LK.current) || void 0 === KK || KK.call(LK)
      }), []);
      const hK = void 0 === wK,
        NK = hK || aK,
        bK = "loaded" === uK.kind ? uK.status.tab : null,
        DK = "loaded" === uK.kind && "monetiseOnboarding" === bK && null !== uK.status.agreement,
        JK = "monetiseManage" === bK || "monetiseRevoked" === bK || DK,
        MK = "monetiseManage" === bK || "monetiseRevoked" === bK && !NK,
        OK = (0, tK.I)(wK, MK),
        dK = (0, tK.M)(wK, JK),
        [fK, FK] = (0, pK.useState)(null);
      null === fK && "loading" !== dK.status && FK("loaded" === dK.status && dK.data.transactions.length > 0);
      const ZK = (0, UK.l)(QK.q),
        xK = ZK && !1 === fK,
        yK = ZK && MK && null === fK,
        zK = PK.playerHasRank("developer"),
        SK = hK && zK,
        mK = Ww(SK),
        {
          onProduct: GK
        } = OK,
        {
          onReviewed: kK
        } = mK,
        nK = function(KK, wK) {
          const {
            userContext: iK,
            isUserContextUpdating: aK
          } = (0, WK.c)(), [AK, XK] = (0, EK.k)((async () => {
            const KK = await (0, tK.u)(iK, null);
            return {
              ...KK,
              games: lK([], KK.items)
            }
          }), [iK], KK && !aK, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [VK, rK] = rw("creatorMonetise:queueFailed");
          return {
            state: AK,
            loadingMore: VK,
            loadMore: KK => {
              rK((0, tK.u)(iK, KK).then((KK => {
                XK((wK => ({
                  items: [...wK.items, ...KK.items],
                  cursor: KK.cursor,
                  games: lK(wK.games, KK.items)
                })))
              })))
            },
            onProduct: (0, pK.useCallback)((KK => {
              XK((wK => {
                const iK = wK.items.flatMap((wK => wK.product.schematicId !== KK.schematicId || wK.product.sku !== KK.sku ? [wK] : (0, oK.l)(KK) ? [{
                  ...wK,
                  product: KK
                }] : []));
                return {
                  ...wK,
                  items: iK
                }
              })), wK(KK)
            }), [XK, wK]),
            onDeleted: (0, pK.useCallback)((KK => {
              XK((wK => {
                const iK = wK.items.filter((wK => wK.product.schematicId !== KK.schematicId || wK.product.sku !== KK.sku));
                return {
                  ...wK,
                  items: iK
                }
              }))
            }), [XK])
          }
        }(SK, (0, pK.useCallback)((KK => {
          GK(KK), kK()
        }), [GK, kK])),
        [BK, Kw] = (0, pK.useState)(!1);
      !BK && "loaded" === nK.state.status && nK.state.data.games.length > 0 && Kw(!0);
      const ww = (0, CK.jsxs)(CK.Fragment, {
        children: [aK && void 0 !== wK && (0, CK.jsx)(RK.d, {
          name: "loaded" === uK.kind ? uK.status.name : null,
          exitTo: (0, cK.e)(wK)
        }), !NK && zK && (0, CK.jsx)(RK.i, {
          to: (0, cK.e)(wK, !0)
        })]
      });
      if ("loading" === uK.kind || SK && "loading" === nK.state.status || yK) return (0, CK.jsxs)("div", {
        className: "StudioPage",
        children: [ww, (0, CK.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, CK.jsx)(VK.e, {})
        })]
      });
      if ("error" === uK.kind) return (0, CK.jsxs)("div", {
        className: "StudioPage",
        children: [ww, (0, CK.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: iK("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: iw
      } = uK, pw = NK && "monetiseManage" === iw.tab ? iw.agreement : null, aw = {
        onPointerEnter: HK,
        onPointerDown: HK,
        onClick: () => {
          HK(), LK.current = null, IK(!0)
        }
      }, Aw = (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(XK.b, {
          name: "file-lines"
        }), iK("creatorMonetise:agreementTitle")]
      }), Xw = (0, CK.jsx)(vi, {
        load: nK
      }), Vw = MK && (0, CK.jsx)(TK, {
        owner: NK ? null : iw,
        justAccepted: hK && YK,
        state: OK.state
      });
      return (0, CK.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [ww, MK && (0, CK.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, CK.jsx)("h1", {
            className: "StudioPageTitle",
            children: NK ? iK("creatorMonetise:tab") : (0, jK.n)(iK, iw)
          }), pw && !aK && (0, CK.jsx)(rK.h, {
            ...aw,
            children: Aw
          }), pw && aK && (0, CK.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, CK.jsx)(rK.h, {
              disabled: !0,
              children: Aw
            }), (0, CK.jsx)("span", {
              className: "CreatorViewNote",
              children: iK("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), SK && (0, CK.jsx)(eK, {}), SK && BK && Xw, "monetiseOnboarding" === iw.tab && (0, CK.jsx)(Lw, {
          status: iw,
          isOwn: NK,
          onAccepted: () => {
            qK(!0)
          }
        }), "monetiseRevoked" === iw.tab && NK && (0, CK.jsx)(sK.d, {
          status: iw
        }), xK && Vw, (JK || "monetiseOnboarding" === iw.tab && NK) && (0, CK.jsx)(Ui, {
          isOwn: NK,
          joined: JK,
          state: dK
        }), !xK && Vw, SK && !BK && Xw, SK && (0, CK.jsx)(vw, {
          load: mK
        }), gK && pw && (0, CK.jsx)(vK.e, {
          close: () => {
            IK(!1)
          },
          mode: {
            kind: "read",
            accepted: pw
          }
        })]
      })
    }
  },
  8796: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2357),
      VK = iK(1368);

    function rK(KK) {
      let {
        children: wK,
        className: iK,
        padDefaultFocus: aK = !1,
        onScrolledToEnd: rK
      } = KK;
      const QK = (0, pK.useRef)(null),
        {
          after: WK
        } = (0, XK.f)(QK, "y");
      return (0, pK.useEffect)((() => {
        WK || null === rK || void 0 === rK || rK()
      }), [WK, rK]), (0, VK.jsx)("div", {
        ref: QK,
        className: AK()("ScrollToEndText", iK, {
          ScrollToEndTextMoreBelow: WK
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": aK || void 0,
        children: wK
      })
    }
  },
  10827: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => XK
    });
    const pK = [{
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

    function aK(KK) {
      let wK, iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof KK) {
        if (!Number.isFinite(KK)) return "0";
        if (Math.abs(KK) < 100) {
          const wK = KK < 0 ? "-" : "",
            iK = Math.abs(KK);
          return iK >= 10 ? `${wK}${iK.toFixed(1).replace(/\.0$/,"")}` : `${wK}${iK.toFixed(2).replace(/\.?0+$/,"")}`
        }
        wK = BigInt(Math.floor(KK))
      } else wK = KK;
      const aK = wK < 0n ? -wK : wK,
        AK = wK < 0n ? "-" : "",
        XK = aK.toString();
      if (XK.length <= iK) return `${AK}${XK}`;
      const VK = 3 * Math.floor((XK.length - 1) / 3);
      if (VK < 3) return `${AK}${XK}`;
      if (VK > 3 * pK.length) {
        const KK = XK[0],
          wK = XK.slice(1, 3).replace(/0+$/, "");
        return `${AK}${wK?`${KK}.${wK}`:KK}e${XK.length-1}`
      }
      const {
        threshold: rK,
        suffix: QK
      } = pK[pK.length - VK / 3], WK = aK / rK, UK = Number(1000n * (aK % rK) / rK), vK = Number(WK) + UK / 1e3;
      let sK;
      return sK = vK >= 100 ? Math.floor(vK).toString() : vK >= 10 ? vK.toFixed(1).replace(/\.0$/, "") : vK.toFixed(2).replace(/\.?0+$/, ""), `${AK}${sK}${QK}`
    }
    const AK = pK.map((KK => {
      let {
        threshold: wK,
        suffix: iK
      } = KK;
      return {
        threshold: Number(wK),
        suffix: iK
      }
    })).filter((KK => {
      let {
        threshold: wK
      } = KK;
      return Number.isFinite(wK)
    }));

    function XK(KK) {
      const wK = Math.abs(KK),
        iK = KK < 0 ? "-" : "";
      for (const {
          threshold: pK,
          suffix: aK
        }
        of AK)
        if (wK >= pK) {
          const KK = wK / pK;
          if (KK >= 1e3) return `${iK}${wK.toExponential(2).replace("e+","e")}`;
          let AK;
          return AK = KK >= 100 ? Math.floor(KK).toString() : KK >= 10 ? KK.toFixed(1).replace(/\.0$/, "") : KK.toFixed(2).replace(/\.?0+$/, ""), `${iK}${AK}${aK}`
        } return `${iK}${wK}`
    }
  },
  10318: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => qK,
      F: () => PK,
      H: () => UK,
      L: () => QK,
      P: () => sK,
      d: () => jK,
      g: () => VK,
      h: () => XK,
      i: () => tK,
      l: () => vK,
      o: () => WK,
      r: () => AK,
      t: () => aK,
      u: () => YK,
      w: () => gK,
      x: () => RK,
      y: () => uK
    });
    var pK = iK(8714);
    const aK = 2e3,
      AK = 2e4;

    function XK(KK) {
      return KK.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function VK(KK) {
      return KK.replace(/\$/g, "\\$")
    }
    const rK = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function QK(KK, wK) {
      rK.lastIndex = wK;
      const iK = rK.exec(KK);
      return iK.index + iK[0].length
    }

    function WK(KK) {
      return (0, pK.s)(KK, /\s+/g, (0, pK.p)(".!?")).flatMap((KK => KK.split("\n")))
    }

    function UK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
      const pK = [...KK.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((KK => KK.index)),
        aK = pK.filter((KK => KK < wK)),
        AK = pK.find((KK => KK >= iK));
      return [0 === aK.length ? 0 : aK.at(-1) + 1, void 0 === AK ? KK.length : AK + 1]
    }

    function vK(KK, wK) {
      const iK = KK.charCodeAt(wK - 1);
      return KK.slice(0, wK > 0 && wK < KK.length && iK >= 55296 && iK <= 56319 ? wK - 1 : wK)
    }

    function sK(KK, wK) {
      return `${wK}${KK.replace(/\\/g,"\\\\").split(wK).join(`\\${wK}`)}${wK}`
    }

    function jK(KK) {
      return KK.charAt(0).toUpperCase() + KK.slice(1)
    }

    function tK(KK) {
      return Math.round(KK).toLocaleString("en-US")
    }

    function RK(KK) {
      return KK.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((KK => "" !== KK))
    }
    const cK = 3;

    function PK(KK, wK) {
      return RK(KK).filter((KK => KK.length >= cK && !/\d/.test(KK))).map((KK => `${KK} ${wK}`))
    }

    function uK(KK) {
      return KK.split(/[\s:_]+/).filter((KK => "" !== KK)).map(XK).join("[`:_\\s]+")
    }

    function YK(KK) {
      return RK(KK.split(".").pop())
    }

    function qK(KK) {
      return KK.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function gK(KK) {
      let wK = null;
      return () => {
        const iK = wK ??= KK();
        return iK.catch((() => {
          wK === iK && (wK = null)
        })), iK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);