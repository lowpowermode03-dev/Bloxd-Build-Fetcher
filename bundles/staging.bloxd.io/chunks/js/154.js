export const id = 154;
export const ids = [154];
export const modules = {
  10313: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Dx
    });
    xw(8617);
    var sw = xw(66),
      Kw = xw(2138),
      ow = xw(1567),
      vw = xw(1943),
      Ow = xw(2059),
      Ww = xw(2053),
      Sw = xw(1470),
      Cw = xw(1473),
      Hw = xw(1189),
      bw = xw(10321),
      mw = xw(10324),
      Dw = xw(7955),
      Yw = xw(10336),
      tw = xw(10279),
      Mw = xw(10288),
      nw = (xw(10286), xw(486)),
      Vw = xw(1635),
      Iw = xw(801),
      Nw = xw(2100),
      Pw = xw(7659),
      yw = xw(2125),
      Ew = xw(8621),
      fw = xw(1649),
      Jw = xw(2456),
      pw = xw(6313),
      Tw = xw(3215),
      Uw = xw(1446);
    const iw = 8,
      aw = "q";
    async function Aw(ww, dw) {
      const xw = await Nw.d.getPublishedGamePreviews(ww, {
        searchQuery: dw,
        pageNumber: 1,
        pageSize: iw,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, nw.Cb)(xw.results)
    }

    function jw(ww) {
      var dw, xw;
      let {
        game: sw,
        opening: Kw,
        dimmed: Ww,
        failed: Sw,
        onOpen: Cw
      } = ww;
      const {
        t: Hw
      } = (0, ow.I)();
      return (0, Uw.jsxs)("li", {
        children: [(0, Uw.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": Kw || Ww,
          "aria-busy": Kw,
          onClick: Cw,
          children: [(0, Uw.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, Uw.jsx)(Ew.c, {
              game: sw
            })
          }), (0, Uw.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Uw.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: sw.name
            }), (0, Uw.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, Uw.jsx)("span", {
                children: Hw("studio:liveCcu", {
                  players: (0, Iw.J)(null !== (dw = sw.ccu) && void 0 !== dw ? dw : 0)
                })
              }), (0, Uw.jsxs)("span", {
                title: Hw("general:favourites"),
                children: [(0, Uw.jsx)(vw.b, {
                  name: "heart"
                }), " ", (0, Iw.J)(null !== (xw = sw.favourites) && void 0 !== xw ? xw : 0)]
              })]
            })]
          }), Kw ? (0, Uw.jsx)(Ow.b, {
            loaderType: "Secondary"
          }) : (0, Uw.jsx)(vw.b, {
            name: "arrow-right"
          })]
        }), (0, Uw.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: Sw && Hw("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function hw(ww) {
      let {
        games: dw
      } = ww;
      const {
        userContext: xw
      } = (0, Cw.b)(), Kw = (0, yw.useNavigatePreserveSearch)(), [ow, vw] = (0, sw.useState)(null), [Ow, Ww] = (0, sw.useState)(null), Sw = (0, Tw.e)();
      return (0, Uw.jsx)(Uw.Fragment, {
        children: dw.map((ww => (0, Uw.jsx)(jw, {
          game: ww,
          opening: ow === ww.schematicId,
          dimmed: null !== ow && ow !== ww.schematicId,
          failed: Ow === ww.schematicId,
          onOpen: () => {
            (async ww => {
              if (null === ow) {
                vw(ww), Ww(null);
                try {
                  const {
                    ownerDbId: dw
                  } = await (0, Yw.g)(xw, ww);
                  Sw.current && Kw((0, Mw.c)(dw, !0))
                } catch (dw) {
                  console.error("Failed to open a game's creator", dw), Sw.current && (vw(null), Ww(ww))
                }
              }
            })(ww.schematicId)
          }
        }, ww.schematicId)))
      })
    }
    const qw = (0, sw.memo)((function(ww) {
      var dw;
      let {
        player: xw,
        games: sw
      } = ww;
      const {
        t: Kw
      } = (0, ow.I)(), Ow = "fulfilled" === xw.status ? xw.value : null, Ww = "fulfilled" === sw.status ? sw.value : [], Sw = null === Ow && 0 === Ww.length, Cw = "rejected" === xw.status && "rejected" === sw.status, Hw = [Sw && !Cw ? (bw = "rejected" === xw.status, mw = "rejected" === sw.status, bw ? "creatorMonetise:findNoGames" : mw ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === xw.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === sw.status ? "creatorMonetise:findGamesFailed" : null];
      var bw, mw;
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [!Sw && (0, Uw.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== Ow && (0, Uw.jsx)("li", {
            children: (0, Uw.jsxs)(yw.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, Mw.c)(Ow.dbId, !0),
              children: [(0, Uw.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, Uw.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (dw = Ow.name) && void 0 !== dw ? dw : Ow.dbId
                }), (0, Uw.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: Kw("creatorMonetise:findPlayer")
                })]
              }), (0, Uw.jsx)(vw.b, {
                name: "arrow-right"
              })]
            })
          }), (0, Uw.jsx)(hw, {
            games: Ww
          })]
        }), Hw.map((ww => null !== ww && (0, Uw.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Kw(ww)
        }, ww)))]
      })
    }));

    function uw() {
      var ww, dw;
      const {
        t: xw
      } = (0, ow.I)(), {
        userContext: Kw
      } = (0, Cw.b)(), [Ow, Sw] = (0, Pw.o)(), Hw = null !== (ww = null === (dw = Ow.get(aw)) || void 0 === dw ? void 0 : dw.trim()) && void 0 !== ww ? ww : "", [bw, mw] = (0, sw.useState)(Hw), [Yw, tw] = (0, sw.useState)(!1), [Mw, nw] = (0, sw.useState)(null), Iw = (0, sw.useRef)(0), Nw = (0, sw.useRef)(null), yw = (0, sw.useRef)(null), Ew = ww => {
        const dw = ++Iw.current;
        tw(!0), async function(ww, dw) {
          const [xw, sw] = await Promise.allSettled([dw.length > Vw.j ? null : (0, Dw.o)(ww, dw), Aw(ww, dw)]);
          for (const Kw of [xw, sw]) "rejected" === Kw.status && console.error("Failed to search for a creator", Kw.reason);
          return {
            player: xw,
            games: sw
          }
        }(Kw, ww).then((ww => {
          dw === Iw.current && (nw({
            ...ww,
            search: dw
          }), tw(!1))
        }))
      }, Tw = () => {
        const ww = bw.trim();
        ww !== Hw ? Sw((dw => {
          (0, Pw.k)(dw, aw, "" === ww ? null : ww)
        })) : "" === ww || Yw || Ew(ww)
      };
      return (0, sw.useEffect)((() => {
        mw(Hw), null !== Nw.current && (Nw.current.value = Hw), "" === Hw ? (Iw.current++, nw(null), tw(!1)) : Ew(Hw)
      }), [Hw]), (0, pw.d)(yw, Yw), (0, Uw.jsxs)(fw.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, Uw.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Uw.jsx)(vw.b, {
            name: "magnifying-glass"
          }), xw("creatorMonetise:findTitle")]
        }), (0, Uw.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, Uw.jsx)(Jw.b, {
            domRef: Nw,
            defaultValue: Hw,
            placeholderText: xw("creatorMonetise:findPlaceholder"),
            ariaLabel: xw("creatorMonetise:findPlaceholder"),
            onValueChange: mw,
            onEnter: Tw,
            enterKeyHint: "search"
          }), (0, Uw.jsx)(Ww.f, {
            disabled: "" === bw.trim() && "" === Hw,
            loading: Yw,
            onClick: Tw,
            children: xw("general:search")
          })]
        }), null !== Mw && (0, Uw.jsx)("div", {
          ref: yw,
          className: "StudioMonetiseFound",
          children: (0, Uw.jsx)(qw, {
            player: Mw.player,
            games: Mw.games
          }, `${Mw.search}|${Yw}`)
        })]
      })
    }
    var rw = xw(10352),
      lw = xw(2164),
      kw = xw(10361),
      Qw = xw(10344),
      Rw = xw(10544);
    const zw = rw.o - 5;

    function ew(ww) {
      let {
        canEdit: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), sw = (0, tw.o)(), Kw = (0, Uw.jsxs)(Uw.Fragment, {
        children: [xw("creatorMonetise:noGamesLink"), (0, Uw.jsx)(vw.b, {
          name: "arrow-right"
        })]
      });
      return (0, Uw.jsxs)(fw.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, Uw.jsx)(vw.b, {
          name: "gamepad"
        }), (0, Uw.jsx)("p", {
          children: xw(dw ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), dw && sw && (0, Uw.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: Kw
        }), dw && !sw && (0, Uw.jsx)(yw.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: lw.v.myGames,
          children: Kw
        })]
      })
    }

    function Gw(ww) {
      let {
        game: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), sw = (0, tw.o)(), Kw = dw.products.filter((ww => "membership" === ww.kind)).length, Ow = dw.products.filter(rw.j).length, Ww = dw.products.filter(Rw.x).length;
      return (0, Uw.jsx)("li", {
        children: (0, Uw.jsxs)(yw.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Mw.f)(dw.schematicId, sw),
          children: [(0, Uw.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Uw.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: dw.published ? dw.name : xw("creatorMonetise:gameDraft", {
                name: dw.name
              })
            }), (0, Uw.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [xw("creatorMonetise:gameCounts", {
                products: dw.products.length - Kw,
                memberships: Kw
              }), Ww > 0 && (0, Uw.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: xw("creatorMonetise:gameRejected", {
                  count: Ww
                })
              }), Ow > 0 && (0, Uw.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: xw("creatorMonetise:gameInReview", {
                  count: Ow
                })
              })]
            })]
          }), (0, Uw.jsx)(vw.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function Fw(ww) {
      let {
        owner: dw,
        justAccepted: xw,
        state: sw
      } = ww;
      const {
        t: Kw
      } = (0, ow.I)(), Ww = null === dw, Sw = "loaded" === sw.status ? sw.data : null, Cw = null === Sw ? 0 : (0, Qw.d)(Sw);
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [xw && (0, Uw.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, Uw.jsx)(vw.b, {
            name: "circle-check"
          }), Kw("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === dw || void 0 === dw ? void 0 : dw.tab) && (0, Uw.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Uw.jsx)(vw.b, {
            name: "ban"
          }), Kw("creatorMonetise:offForCreator")]
        }), "loading" === sw.status && (0, Uw.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Uw.jsx)(Ow.b, {})
        }), "error" === sw.status && (0, Uw.jsx)("div", {
          className: "StudioPageMessage",
          children: Kw("creatorMonetise:productsFailed")
        }), null !== Sw && 0 === Sw.length && (0, Uw.jsx)(ew, {
          canEdit: Ww
        }), null !== Sw && Sw.length > 0 && (0, Uw.jsxs)(fw.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, Uw.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Uw.jsx)(vw.b, {
              name: "gamepad"
            }), Kw(Ww ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Ww && Cw >= zw && (0, Uw.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, Uw.jsx)(vw.b, {
              name: "hourglass"
            }), Kw("creatorMonetise:reviewCap", {
              ...kw.c,
              count: Cw
            })]
          }), (0, Uw.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Sw.map((ww => (0, Uw.jsx)(Gw, {
              game: ww
            }, ww.schematicId)))
          })]
        })]
      })
    }
    var Zw = xw(8539),
      Xw = xw(10121),
      Bw = xw(10547);

    function Lw(ww, dw) {
      const xw = new Set(ww);
      for (const sw of dw) xw.add(sw.product.schematicId);
      return [...xw]
    }

    function gw(ww) {
      let {
        items: dw,
        games: xw
      } = ww;
      return xw.flatMap((ww => {
        const xw = dw.filter((dw => dw.product.schematicId === ww));
        return 0 === xw.length ? [] : [{
          schematicId: ww,
          items: xw
        }]
      }))
    }

    function wd(ww) {
      var dw;
      let {
        schematicId: xw,
        items: sw
      } = ww;
      return null !== (dw = sw[0].gameName) && void 0 !== dw ? dw : xw
    }

    function dd(ww) {
      let {
        items: dw,
        gamesWithMore: xw,
        cursor: sw
      } = ww;
      return {
        games: gw({
          items: dw,
          games: Lw([], dw)
        }).map((ww => ({
          ...ww,
          more: xw.includes(ww.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: sw
      }
    }
    var xd = xw(10251),
      sd = xw(10552),
      Kd = xw(10587);

    function od() {}
    const vd = (0, sw.memo)((function(ww) {
      var dw, xw;
      let {
        game: sw,
        counts: Kw,
        players: Ow,
        assets: Ww,
        review: Sw,
        footer: Cw
      } = ww;
      const {
        t: Hw
      } = (0, ow.I)(), {
        schematicId: bw,
        items: mw
      } = sw, [{
        product: Dw,
        ownerName: Yw
      }] = mw, tw = void 0 !== Sw, nw = (null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.sold) && void 0 !== dw ? dw : 0) > 0 || mw.some((ww => "product" === ww.product.kind && null !== ww.product.live));
      return (0, Uw.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, Uw.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, Uw.jsxs)(yw.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, Mw.f)(bw),
            children: [Hw("creatorMonetise:queueOpen", {
              game: wd(sw),
              creator: null !== Yw && void 0 !== Yw ? Yw : Dw.ownerDbId
            }), (0, Uw.jsx)(vw.b, {
              name: "arrow-right"
            })]
          }), (0, Uw.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== Ow && (0, Uw.jsx)(xd.e, {
              ccu: Ow
            }), nw && (0, Uw.jsx)(Kd.e, {
              schematicId: bw,
              name: wd(sw),
              count: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw.sold) && void 0 !== xw ? xw : null
            })]
          })]
        }), (0, Uw.jsx)("ul", {
          className: "CreatorProductRows",
          children: mw.map((ww => {
            var dw, xw, sw;
            const ow = null === Kw || void 0 === Kw ? void 0 : Kw.bySku.find((dw => {
              let {
                sku: xw
              } = dw;
              return xw === ww.product.sku
            }));
            return (0, Uw.jsx)(sd.d, {
              product: ww.product,
              count: null === Kw ? null : null !== (dw = null === ow || void 0 === ow ? void 0 : ow.count) && void 0 !== dw ? dw : 0,
              assets: Ww,
              isDeveloper: tw,
              onProduct: null !== (xw = null === Sw || void 0 === Sw ? void 0 : Sw.onProduct) && void 0 !== xw ? xw : od,
              onDeleted: null !== (sw = null === Sw || void 0 === Sw ? void 0 : Sw.onDeleted) && void 0 !== sw ? sw : od,
              inReviewQueue: tw
            }, ww.product.sku)
          }))
        }), Cw]
      })
    }));

    function Od(ww) {
      let {
        icon: dw,
        title: xw,
        failed: sw,
        empty: Kw,
        more: ow,
        status: Sw,
        hasGames: Cw,
        loadingMore: Hw,
        onMore: bw,
        children: mw
      } = ww;
      return (0, Uw.jsxs)(fw.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, Uw.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Uw.jsx)(vw.b, {
            name: dw
          }), xw]
        }), "loading" === Sw && (0, Uw.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Uw.jsx)(Ow.b, {})
        }), "error" === Sw && (0, Uw.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: sw
        }), "loaded" === Sw && !Cw && null === bw && (0, Uw.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Kw
        }), Cw && (0, Uw.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: mw
        }), null !== bw && (0, Uw.jsx)(Ww.f, {
          className: "StudioMonetiseProductsMore",
          loading: Hw,
          onClick: bw,
          children: ow
        })]
      })
    }
    var Wd = xw(1897);

    function Sd(ww) {
      const [dw, xw] = (0, sw.useState)(!1);
      return [dw, (0, sw.useCallback)((dw => {
        xw(!0), dw.catch((dw => {
          console.error(`Failed to load more: ${ww}`, dw), Wd.NotificationProvider.showAlertPopup({
            title: ww
          })
        })).finally((() => {
          xw(!1)
        }))
      }), [ww])]
    }
    const Cd = 1500;

    function Hd(ww) {
      const {
        userContext: dw,
        isUserContextUpdating: xw
      } = (0, Cw.b)(), [Kw, ow] = (0, sw.useState)(0), [vw, Ow] = (0, sw.useState)(0);
      (0, sw.useEffect)((() => {
        const ww = setTimeout((() => {
          Ow(Kw)
        }), Cd);
        return () => {
          clearTimeout(ww)
        }
      }), [Kw]);
      const [Ww, Sw] = (0, Xw.i)((async () => dd(await (0, Yw.z)(dw, null))), [dw, vw], ww && !xw, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), Hw = (0, sw.useCallback)((async ww => {
        const xw = await (0, Yw.z)(dw, ww);
        Sw((dw => function(ww, dw, xw) {
          if (ww.cursor !== dw) return ww;
          const {
            games: sw,
            cursor: Kw
          } = dd(xw);
          return {
            games: [...ww.games, ...sw],
            cursor: Kw
          }
        }(dw, ww, xw)))
      }), [dw, Sw]), bw = (0, sw.useCallback)((async (ww, xw) => {
        const sw = await (0, Yw.z)(dw, xw, ww);
        Sw((dw => function(ww, dw, xw, sw) {
          const Kw = ww.games.flatMap((ww => {
            var Kw;
            if (ww.schematicId !== dw || (null === (Kw = ww.more) || void 0 === Kw ? void 0 : Kw.from) !== xw) return [ww];
            const ow = null === xw ? sw.items : [...ww.items, ...sw.items];
            return 0 === ow.length ? [] : [{
              schematicId: dw,
              items: ow,
              more: null === sw.cursor ? null : {
                from: sw.cursor
              }
            }]
          }));
          return {
            ...ww,
            games: Kw
          }
        }(dw, ww, xw, sw)))
      }), [dw, Sw]), mw = (0, sw.useCallback)((() => {
        ow((ww => ww + 1))
      }), []);
      return (0, sw.useMemo)((() => ({
        state: Ww,
        loadMoreGames: Hw,
        loadMoreOfGame: bw,
        onReviewed: mw
      })), [Ww, Hw, bw, mw])
    }
    const bd = (0, sw.memo)((function(ww) {
        let {
          game: dw,
          counts: xw,
          players: sw,
          assets: Kw,
          loadMoreOfGame: vw
        } = ww;
        const {
          t: Ow
        } = (0, ow.I)(), [Sw, Cw] = Sd("creatorMonetise:onSaleFailed"), {
          schematicId: Hw,
          more: bw
        } = dw;
        return (0, Uw.jsx)(vd, {
          game: dw,
          counts: xw,
          players: sw,
          assets: Kw,
          footer: null !== bw && (0, Uw.jsx)(Ww.f, {
            className: "StudioMonetiseProductsMore",
            loading: Sw,
            onClick: () => {
              Cw(vw(Hw, bw.from))
            },
            children: Ow("creatorMonetise:onSaleMoreOfGame", {
              game: wd(dw)
            })
          })
        })
      })),
      md = (0, sw.memo)((function(ww) {
        let {
          load: {
            state: dw,
            loadMoreGames: xw,
            loadMoreOfGame: sw
          }
        } = ww;
        const {
          t: Kw
        } = (0, ow.I)(), vw = (0, Zw.c)(), [Ow, Ww] = Sd("creatorMonetise:onSaleFailed"), Sw = "loaded" === dw.status ? dw.data.games : [], Cw = "loaded" === dw.status ? dw.data.cursor : null, Hw = (0, Bw.g)(Sw);
        return (0, Uw.jsx)(Od, {
          icon: "store",
          title: Kw("creatorMonetise:onSaleTitle"),
          failed: Kw("creatorMonetise:onSaleFailed"),
          empty: Kw("creatorMonetise:onSaleEmpty"),
          more: Kw("creatorMonetise:onSaleMoreGames"),
          status: dw.status,
          hasGames: Sw.length > 0,
          loadingMore: Ow,
          onMore: null === Cw ? null : () => {
            Ww(xw(Cw))
          },
          children: Sw.map((ww => (0, Uw.jsx)(bd, {
            game: ww,
            ...Hw(ww.schematicId),
            assets: vw,
            loadMoreOfGame: sw
          }, ww.schematicId)))
        })
      }));
    var Dd = xw(1412),
      Yd = xw.n(Dd),
      td = xw(1417),
      cd = xw(3159),
      Md = xw(4943),
      nd = xw(4069);
    const Vd = [{
      id: "Products",
      icon: (0, Uw.jsx)("img", {
        src: nd.b[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, Uw.jsx)(Md.g, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function Id() {
      const {
        t: ww
      } = (0, ow.I)(), {
        userContext: dw
      } = (0, Cw.b)(), xw = (0, tw.o)(), sw = dw.isLoggedIn();
      return (0, Uw.jsx)(Ww.Y, {
        className: "StudioMonetiseFix",
        disabled: xw,
        onClick: xw ? void 0 : () => {
          sw ? td.f.openAccountSettings() : (0, cd.h)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: ww(sw ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function Nd() {
      const {
        t: ww
      } = (0, ow.I)(), dw = (0, tw.o)();
      return (0, Uw.jsx)(Ww.Y, {
        className: "StudioMonetiseFix",
        disabled: dw,
        href: lw.v.myGames,
        onClick: () => {
          (0, yw.navigatePreserveSearch)(lw.v.myGames)
        },
        children: ww("studio:myGames")
      })
    }

    function Pd(ww) {
      let {
        status: dw,
        isOwn: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)();
      return (0, Uw.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Dw.j.map((ww => {
          const Kw = dw.requirements[ww];
          return (0, Uw.jsxs)(fw.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: Yd()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Kw
            }),
            children: [(0, Uw.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, Uw.jsx)(vw.b, {
                name: Kw ? "check" : "xmark"
              })
            }), (0, Uw.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, Uw.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: sw(`creatorMonetise:${ww}`)
              }), !Kw && (0, Uw.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: sw(`creatorMonetise:${ww}How`)
              })]
            }), !Kw && xw && "accountLogin" === ww && (0, Uw.jsx)(Id, {}), !Kw && xw && "creatorRank" === ww && (0, Uw.jsx)(Nd, {})]
          }, ww)
        }))
      })
    }

    function yd(ww) {
      let {
        status: dw,
        isOwn: xw,
        onAccepted: Kw
      } = ww;
      const {
        t: Ow
      } = (0, ow.I)(), [Sw, Cw] = (0, sw.useState)(!1), Hw = null !== dw.agreement, mw = (0, tw.o)(), {
        unmetCount: Yw,
        canAccept: Mw
      } = (0, Dw.x)(dw, xw && !mw), nw = function(ww) {
        return 0 === ww ? null : 1 === ww ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Yw);
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsxs)(fw.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, Uw.jsx)(Ww.K, {}), (0, Uw.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, Uw.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, Uw.jsx)(vw.b, {
                name: "sparkle"
              })
            }), (0, Uw.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: xw ? Ow("creatorMonetise:onboardingTitle") : (0, Dw.s)(Ow, dw)
            })]
          }), (0, Uw.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Vd.map((ww => {
              let {
                id: dw,
                icon: xw,
                titleKey: sw,
                bodyKey: Kw
              } = ww;
              return (0, Uw.jsxs)(fw.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, Uw.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: xw
                }), (0, Uw.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: Ow(sw)
                }), (0, Uw.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: Ow(Kw)
                })]
              }, dw)
            }))
          }), xw && Hw && (0, Uw.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: Ow("creatorMonetise:reacceptLine")
          }), !Hw && (Yw > 0 || !xw) && (0, Uw.jsx)(Pd, {
            status: dw,
            isOwn: xw
          }), xw && (0, Uw.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, Uw.jsxs)(Ww.m, {
              className: "StudioMonetiseAccept",
              disabled: !Mw,
              onClick: mw ? void 0 : () => {
                Cw(!0)
              },
              children: [(0, Uw.jsx)(vw.b, {
                name: 0 === Yw ? Dw.u.icon : "lock"
              }), Ow(null !== nw && void 0 !== nw ? nw : Dw.u.labelKey)]
            })
          })]
        }), Sw && (0, Uw.jsx)(bw.b, {
          close: () => {
            Cw(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: Kw
          }
        })]
      })
    }
    var Ed = xw(1904),
      fd = xw(8686);
    const Jd = [{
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

    function pd() {
      const {
        t: ww
      } = (0, ow.I)(), [dw, xw] = (0, sw.useState)(!1), Kw = () => {
        xw(!1)
      };
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": ww("creatorPayout:help"),
          onClick: () => {
            xw(!0)
          },
          children: (0, Uw.jsx)(vw.b, {
            name: "circle-question"
          })
        }), dw && (0, Uw.jsx)(Ed.f, {
          close: Kw,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: Kw
          },
          children: (0, Uw.jsxs)(fd.d, {
            className: "CreatorPayoutHelpBody",
            children: [(0, Uw.jsx)("p", {
              children: ww("creatorPayout:helpIntro")
            }), (0, Uw.jsx)("ul", {
              children: Jd.map((dw => {
                let {
                  icon: xw,
                  key: sw
                } = dw;
                return (0, Uw.jsxs)("li", {
                  children: [(0, Uw.jsx)(vw.b, {
                    name: xw
                  }), ww(sw)]
                }, sw)
              }))
            }), (0, Uw.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: ww("creatorPayout:helpYours")
            }), (0, Uw.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: ww("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var Td = xw(7812);
    const Ud = 110.01100110011001,
      Ad = Ud / .23,
      jd = 5.99;
    const hd = [50, 100, 150, 250, 500, 750, 1e3],
      qd = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function ud(ww) {
      const dw = hd.find((dw => dw > ww));
      if (void 0 !== dw) return dw;
      const {
        fromUsd: xw,
        stepUsd: sw
      } = qd.reduce(((dw, xw) => xw.fromUsd <= ww ? xw : dw));
      return xw + (Math.floor((ww - xw) / sw) + 1) * sw
    }

    function rd(ww) {
      return Math.round(ww * Ad)
    }

    function ld(ww) {
      const dw = [];
      for (let xw = ud(0);; xw = ud(xw)) {
        const sw = rd(xw),
          Kw = ww >= sw;
        if (dw.push({
            payoutUsd: xw,
            barSuperGems: sw,
            reached: Kw
          }), !Kw) return dw
      }
    }
    var kd = xw(2792),
      Qd = xw(10608);
    const Rd = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: ld(0),
      transactions: []
    };

    function zd(ww, dw) {
      let {
        visible: xw,
        fading: sw
      } = dw;
      const {
        milestones: Kw,
        rolledOver: ow,
        barPosition: vw
      } = ww, Ow = Kw.length - 1, Ww = Math.max(0, Ow - (xw - 1)), Sw = 0 === Ww ? 0 : Kw[Ww - 1].payoutUsd, Cw = 0 === Ww ? 0 : Kw[Ww - 1].barSuperGems, Hw = xw + sw, bw = [];
      for (let yw = Ww, Ew = Sw; bw.length < Hw; yw++) {
        var mw, Dw;
        const ww = yw < Kw.length ? Kw[yw] : null;
        Ew = null !== (mw = null === ww || void 0 === ww ? void 0 : ww.payoutUsd) && void 0 !== mw ? mw : ud(Ew);
        const dw = yw < Ow ? "reached" : yw === Ow ? "next" : "ahead",
          sw = Math.max(0, bw.length + 1 - xw);
        bw.push({
          usd: Ew,
          barSuperGems: null !== (Dw = null === ww || void 0 === ww ? void 0 : ww.barSuperGems) && void 0 !== Dw ? Dw : rd(Ew),
          state: dw,
          distance: sw
        })
      }
      const Yw = ww => {
          let dw = Cw;
          for (const [xw, sw] of bw.entries()) {
            if (ww < sw.barSuperGems) return (0, kd.e)((xw + (ww - dw) / (sw.barSuperGems - dw)) / Hw, 0, 1);
            dw = sw.barSuperGems
          }
          return 1
        },
        tw = Yw(vw),
        Mw = Math.min(tw, Yw(ow)),
        nw = Math.max(0, ww.superGems),
        Vw = (Iw = ww.memberCoreDays, Math.round(Iw * jd * Ud / 7));
      var Iw;
      const Nw = nw + Vw === 0 ? 0 : Vw / (nw + Vw),
        Pw = tw - Mw;
      return {
        startUsd: Sw,
        milestones: bw,
        fadeFrom: xw / Hw,
        filled: tw,
        fill: {
          rolledOver: Mw,
          superGems: Pw * (1 - Nw),
          memberCores: Pw * Nw
        },
        unlockedUsd: 0 === Ow ? 0 : Kw[Ow - 1].payoutUsd,
        nextUsd: Kw[Ow].payoutUsd
      }
    }

    function ed(ww) {
      return ww < 1e4 ? ww.toLocaleString() : (0, Qd.b)(ww)
    }
    var Gd = xw(10594),
      Fd = xw(10563);

    function Zd(ww) {
      let {
        line: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), sw = function(ww) {
        return null !== ww.priceSuperGems && ww.barSuperGems < ww.priceSuperGems ? ww.priceSuperGems : null
      }(dw);
      return (0, Uw.jsxs)("span", {
        className: Yd()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== sw && dw.barSuperGems <= 0
        }),
        children: [(0, Uw.jsx)(Md.m, {}), null !== sw && (0, Uw.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: sw.toLocaleString()
        }), dw.barSuperGems.toLocaleString(), null !== dw.reason && (0, Uw.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: xw(`creatorPayout:reason_${dw.reason}`)
        })]
      })
    }

    function Xd(ww, dw) {
      var xw, sw;
      switch (dw.kind) {
        case "adjustment":
          return null !== (xw = dw.note) && void 0 !== xw ? xw : ww("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (sw = dw.productName) && void 0 !== sw ? sw : dw.sku
      }
    }
    const Bd = (0, sw.memo)((function(ww) {
        var dw, xw;
        let {
          line: sw,
          isOwn: Kw
        } = ww;
        const {
          t: vw,
          selectedLanguage: Ow
        } = (0, ow.I)(), Ww = (0, Gd.e)(Ow.code, null !== (dw = null === (xw = sw.purchase) || void 0 === xw ? void 0 : xw.at) && void 0 !== dw ? dw : sw.at);
        return (0, Uw.jsxs)(fw.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, Uw.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, Uw.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Xd(vw, sw)
            }), (0, Uw.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== sw.gameName || null !== sw.purchase) && (0, Uw.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== sw.gameName && (0, Uw.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: sw.gameName
                }), null !== sw.purchase && (0, Uw.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, Fd.e)(vw, sw.purchase.buyerName, sw.purchase.byCreator, Kw)
                })]
              }), (0, Uw.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Ww
              })]
            })]
          }), (0, Uw.jsx)(Zd, {
            line: sw
          })]
        })
      })),
      Ld = 5,
      gd = 10;

    function wx(ww) {
      let {
        children: dw
      } = ww;
      return (0, Uw.jsx)(Uw.Fragment, {
        children: (0, Td.b)() && dw
      })
    }

    function dx(ww, dw, xw) {
      return (0, Uw.jsx)(Bd, {
        line: ww,
        isOwn: xw
      }, dw)
    }

    function xx(ww) {
      let {
        progress: dw,
        isOwn: xw
      } = ww;
      const {
        t: Kw
      } = (0, ow.I)(), [Ow, Ww] = (0, sw.useState)(!1), {
        transactions: Sw
      } = dw, Cw = Sw.slice(0, Ow ? gd : Ld);
      return (0, Uw.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, Uw.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Kw(null === dw.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Sw.length && (0, Uw.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Kw("creatorPayout:salesNone")
        }), Sw.length > 0 && (0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [Cw.map(((ww, dw) => dx(ww, dw, xw))), Ow && (0, Uw.jsx)(wx, {
              children: Sw.slice(gd).map(((ww, dw) => dx(ww, gd + dw, xw)))
            })]
          }), !Ow && Cw.length < Sw.length && (0, Uw.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, Uw.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Ww(!0)
              },
              children: [Kw("creatorPayout:showMore", {
                count: Sw.length - Cw.length
              }), (0, Uw.jsx)(vw.b, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const sx = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function Kx(ww) {
      let {
        part: dw
      } = ww;
      return (0, Uw.jsx)("span", {
        className: sx[dw]
      })
    }
    var ox = xw(2063);
    const vx = 4,
      Ox = {
        visible: 7,
        fading: 2
      },
      Wx = {
        visible: 3,
        fading: 1
      };
    const Sx = (0, sw.memo)((function(ww) {
      let {
        usd: dw,
        barSuperGems: xw,
        state: Kw,
        leftPercent: Ow,
        distance: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)(), Cw = (0, sw.useRef)(null), Hw = "next" === Kw;
      return (0, ox.e)(Cw, Hw), (0, Uw.jsxs)("li", {
        ref: Cw,
        className: Yd()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Kw}`, Ww > 0 && `CreatorPayoutTrackMilestone_far${Ww}`),
        style: {
          left: `${Ow}%`
        },
        children: [Hw && (0, Uw.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, Uw.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Sw("creatorPayout:usd", {
            amount: ed(dw)
          })
        }), (0, Uw.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === Kw && (0, Uw.jsx)(vw.b, {
            name: "check"
          })
        }), (0, Uw.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, Uw.jsx)(Md.m, {}), (0, Qd.b)(xw)]
        })]
      })
    }));

    function Cx(ww) {
      let {
        track: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), {
        milestones: sw,
        fill: Kw,
        filled: Ow,
        startUsd: Ww,
        fadeFrom: Sw,
        nextUsd: Cw
      } = dw, Hw = sw.length, bw = {
        transform: `translateX(${0===Ow?"-100%":`max(${100*(Ow-1)}%, -100% + ${vx}px)`})`
      };
      return (0, Uw.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, Uw.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [Ow > 0 && (0, Uw.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*Ow}%, ${vx}px)`
            }
          }), (0, Uw.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": xw("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * Ow),
            "aria-valuetext": xw("creatorPayout:progressNext", {
              amount: Cw.toLocaleString()
            }),
            children: (0, Uw.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: bw,
              children: [Kw.rolledOver > 0 && (0, Uw.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * Kw.rolledOver + "%"
                }
              }), Kw.memberCores > 0 && (0, Uw.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * Kw.memberCores + "%"
                }
              }), Kw.superGems > 0 && (0, Uw.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * Kw.superGems + "%"
                }
              })]
            })
          }), (0, Uw.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: bw,
            children: (0, Uw.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, Uw.jsx)(vw.b, {
                name: "person-running"
              })
            })
          }), (0, Uw.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, Uw.jsx)("li", {
              className: Yd()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Ww > 0
              }),
              children: (0, Uw.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: xw("creatorPayout:usd", {
                  amount: ed(Ww)
                })
              })
            }), sw.map(((ww, dw) => {
              let {
                usd: xw,
                barSuperGems: sw,
                state: Kw,
                distance: ow
              } = ww;
              return (0, Uw.jsx)(Sx, {
                usd: xw,
                barSuperGems: sw,
                state: Kw,
                distance: ow,
                leftPercent: (dw + 1) / Hw * 100
              }, xw)
            }))]
          }), (0, Uw.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Sw + "%"
            }
          })]
        })
      })
    }

    function Hx(ww) {
      let {
        progress: dw,
        joined: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)(), Kw = zd(dw, (0, Hw.j)(Sw.h) ? Wx : Ox), {
        fill: Ow,
        unlockedUsd: Cw
      } = Kw;
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(Cx, {
          track: Kw
        }), xw && (0, Uw.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, Uw.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [Ow.rolledOver > 0 && (0, Uw.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Uw.jsx)(Kx, {
                part: "rolledOver"
              }), sw("creatorPayout:legendRolledOver")]
            }), (0, Uw.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Uw.jsx)(Kx, {
                part: "gems"
              }), sw(1 === dw.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: dw.superGems.toLocaleString()
              })]
            }), (0, Uw.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Uw.jsx)(Kx, {
                part: "cores"
              }), sw(1 === dw.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: dw.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, Uw.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, Uw.jsxs)(Ww.m, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, Uw.jsx)(vw.b, {
                name: "lock"
              }), Cw > 0 ? sw("creatorPayout:withdrawAmount", {
                amount: Cw.toLocaleString()
              }) : sw("creatorPayout:withdraw")]
            }), (0, Uw.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, Uw.jsx)(vw.b, {
                name: "calendar"
              }), sw("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function bx(ww) {
      let {
        isOwn: dw,
        joined: xw,
        state: sw
      } = ww;
      const {
        t: Kw
      } = (0, ow.I)();
      let Ww = Rd;
      return xw && (Ww = "loaded" === sw.status ? sw.data : null), (0, Uw.jsxs)(fw.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, Uw.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, Uw.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Uw.jsx)(vw.b, {
              name: "coins"
            }), Kw(dw ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, Uw.jsx)(pd, {})]
        }), (0, Uw.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: Kw(xw ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), xw && "loading" === sw.status && (0, Uw.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Uw.jsx)(Ow.b, {})
        }), xw && "error" === sw.status && (0, Uw.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: Kw("creatorPayout:failedToLoad")
        }), null !== Ww && (0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsx)(Hx, {
            progress: Ww,
            joined: xw
          }), xw && (0, Uw.jsx)(xx, {
            progress: Ww,
            isOwn: dw
          })]
        })]
      })
    }

    function mx(ww) {
      var dw;
      let {
        load: {
          state: xw,
          loadingMore: Kw,
          loadMore: vw,
          onProduct: Ow,
          onDeleted: Ww
        }
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)(), Cw = (0, Zw.c)(), Hw = "loaded" === xw.status ? xw.data : null, bw = (0, sw.useMemo)((() => null === Hw ? [] : gw(Hw)), [Hw]), mw = (0, Bw.g)(bw), Dw = (0, sw.useMemo)((() => ({
        onProduct: Ow,
        onDeleted: Ww
      })), [Ow, Ww]), Yw = null !== (dw = null === Hw || void 0 === Hw ? void 0 : Hw.cursor) && void 0 !== dw ? dw : null;
      return (0, Uw.jsx)(Od, {
        icon: "shield-halved",
        title: Sw("creatorMonetise:queueTitle"),
        failed: Sw("creatorMonetise:queueFailed"),
        empty: Sw("creatorMonetise:queueEmpty"),
        more: Sw("creatorMonetise:queueMore"),
        status: xw.status,
        hasGames: bw.length > 0,
        loadingMore: Kw,
        onMore: null === Yw ? null : () => {
          vw(Yw)
        },
        children: bw.map((ww => (0, Uw.jsx)(vd, {
          game: ww,
          ...mw(ww.schematicId),
          assets: Cw,
          review: Dw
        }, ww.schematicId)))
      })
    }

    function Dx() {
      const {
        dbId: ww
      } = (0, Kw.C)(), dw = (0, tw.k)() && void 0 !== ww;
      return (0, Uw.jsx)(tw.g.Provider, {
        value: dw,
        children: (0, Uw.jsx)(Yx, {
          dbId: ww
        }, `${dw}|${ww}`)
      })
    }

    function Yx(ww) {
      let {
        dbId: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), Kw = (0, tw.o)(), {
        userContext: nw
      } = (0, Cw.b)(), Vw = (0, Dw.z)(dw, {
        refresh: !0
      }), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(!1), Ew = (0, sw.useRef)(null), fw = () => {
        Ew.current ??= Dw.f.prefetch(nw)
      };
      (0, sw.useEffect)((() => () => {
        var ww;
        null === (ww = Ew.current) || void 0 === ww || ww.call(Ew)
      }), []);
      const Jw = void 0 === dw,
        pw = Jw || Kw,
        Tw = "loaded" === Vw.kind ? Vw.status.tab : null,
        iw = "loaded" === Vw.kind && "monetiseOnboarding" === Tw && null !== Vw.status.agreement,
        aw = "monetiseManage" === Tw || "monetiseRevoked" === Tw || iw,
        Aw = "monetiseManage" === Tw || "monetiseRevoked" === Tw && !pw,
        jw = (0, Yw.N)(dw, Aw),
        hw = (0, Yw.P)(dw, aw),
        [qw, lw] = (0, sw.useState)(null);
      null === qw && "loading" !== hw.status && lw("loaded" === hw.status && hw.data.transactions.length > 0);
      const kw = (0, Hw.j)(Sw.h),
        Qw = kw && !1 === qw,
        Rw = kw && Aw && null === qw,
        zw = nw.playerHasRank("developer"),
        ew = Jw && zw,
        Gw = Hd(ew),
        {
          onProduct: Zw
        } = jw,
        {
          onReviewed: Bw
        } = Gw,
        gw = function(ww, dw) {
          const {
            userContext: xw,
            isUserContextUpdating: Kw
          } = (0, Cw.b)(), [ow, vw] = (0, Xw.i)((async () => {
            const ww = await (0, Yw.v)(xw, null);
            return {
              ...ww,
              games: Lw([], ww.items)
            }
          }), [xw], ww && !Kw, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [Ow, Ww] = Sd("creatorMonetise:queueFailed");
          return {
            state: ow,
            loadingMore: Ow,
            loadMore: ww => {
              Ww((0, Yw.v)(xw, ww).then((ww => {
                vw((dw => ({
                  items: [...dw.items, ...ww.items],
                  cursor: ww.cursor,
                  games: Lw(dw.games, ww.items)
                })))
              })))
            },
            onProduct: (0, sw.useCallback)((ww => {
              vw((dw => {
                const xw = dw.items.flatMap((dw => dw.product.schematicId !== ww.schematicId || dw.product.sku !== ww.sku ? [dw] : (0, rw.j)(ww) ? [{
                  ...dw,
                  product: ww
                }] : []));
                return {
                  ...dw,
                  items: xw
                }
              })), dw(ww)
            }), [vw, dw]),
            onDeleted: (0, sw.useCallback)((ww => {
              vw((dw => {
                const xw = dw.items.filter((dw => dw.product.schematicId !== ww.schematicId || dw.product.sku !== ww.sku));
                return {
                  ...dw,
                  items: xw
                }
              }))
            }), [vw])
          }
        }(ew, (0, sw.useCallback)((ww => {
          Zw(ww), Bw()
        }), [Zw, Bw])),
        [wd, dd] = (0, sw.useState)(!1);
      !wd && "loaded" === gw.state.status && gw.state.data.games.length > 0 && dd(!0);
      const xd = (0, Uw.jsxs)(Uw.Fragment, {
        children: [Kw && void 0 !== dw && (0, Uw.jsx)(tw.d, {
          name: "loaded" === Vw.kind ? Vw.status.name : null,
          exitTo: (0, Mw.c)(dw)
        }), !pw && zw && (0, Uw.jsx)(tw.j, {
          to: (0, Mw.c)(dw, !0)
        })]
      });
      if ("loading" === Vw.kind || ew && "loading" === gw.state.status || Rw) return (0, Uw.jsxs)("div", {
        className: "StudioPage",
        children: [xd, (0, Uw.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Uw.jsx)(Ow.b, {})
        })]
      });
      if ("error" === Vw.kind) return (0, Uw.jsxs)("div", {
        className: "StudioPage",
        children: [xd, (0, Uw.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: xw("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: sd
      } = Vw, Kd = pw && "monetiseManage" === sd.tab ? sd.agreement : null, od = {
        onPointerEnter: fw,
        onPointerDown: fw,
        onClick: () => {
          fw(), Ew.current = null, yw(!0)
        }
      }, vd = (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(vw.b, {
          name: "file-lines"
        }), xw("creatorMonetise:agreementTitle")]
      }), Od = (0, Uw.jsx)(mx, {
        load: gw
      }), Wd = Aw && (0, Uw.jsx)(Fw, {
        owner: pw ? null : sd,
        justAccepted: Jw && Iw,
        state: jw.state
      });
      return (0, Uw.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [xd, Aw && (0, Uw.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Uw.jsx)("h1", {
            className: "StudioPageTitle",
            children: pw ? xw("creatorMonetise:tab") : (0, Dw.s)(xw, sd)
          }), Kd && !Kw && (0, Uw.jsx)(Ww.h, {
            ...od,
            children: vd
          }), Kd && Kw && (0, Uw.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, Uw.jsx)(Ww.h, {
              disabled: !0,
              children: vd
            }), (0, Uw.jsx)("span", {
              className: "CreatorViewNote",
              children: xw("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), ew && (0, Uw.jsx)(uw, {}), ew && wd && Od, "monetiseOnboarding" === sd.tab && (0, Uw.jsx)(yd, {
          status: sd,
          isOwn: pw,
          onAccepted: () => {
            Nw(!0)
          }
        }), "monetiseRevoked" === sd.tab && pw && (0, Uw.jsx)(mw.e, {
          status: sd
        }), Qw && Wd, (aw || "monetiseOnboarding" === sd.tab && pw) && (0, Uw.jsx)(bx, {
          isOwn: pw,
          joined: aw,
          state: hw
        }), !Qw && Wd, ew && !wd && Od, ew && (0, Uw.jsx)(md, {
          load: Gw
        }), Pw && Kd && (0, Uw.jsx)(bw.b, {
          close: () => {
            yw(!1)
          },
          mode: {
            kind: "read",
            accepted: Kd
          }
        })]
      })
    }
  },
  8686: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2470),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        children: dw,
        className: xw,
        padDefaultFocus: Kw = !1,
        onScrolledToEnd: Ww
      } = ww;
      const Sw = (0, sw.useRef)(null),
        {
          after: Cw
        } = (0, vw.e)(Sw, "y");
      return (0, sw.useEffect)((() => {
        Cw || null === Ww || void 0 === Ww || Ww()
      }), [Cw, Ww]), (0, Ow.jsx)("div", {
        ref: Sw,
        className: ow()("ScrollToEndText", xw, {
          ScrollToEndTextMoreBelow: Cw
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Kw || void 0,
        children: dw
      })
    }
  },
  10608: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      c: () => vw
    });
    const sw = [{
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

    function Kw(ww) {
      let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ww) {
        if (!Number.isFinite(ww)) return "0";
        if (Math.abs(ww) < 100) {
          const dw = ww < 0 ? "-" : "",
            xw = Math.abs(ww);
          return xw >= 10 ? `${dw}${xw.toFixed(1).replace(/\.0$/,"")}` : `${dw}${xw.toFixed(2).replace(/\.?0+$/,"")}`
        }
        dw = BigInt(Math.floor(ww))
      } else dw = ww;
      const Kw = dw < 0n ? -dw : dw,
        ow = dw < 0n ? "-" : "",
        vw = Kw.toString();
      if (vw.length <= xw) return `${ow}${vw}`;
      const Ow = 3 * Math.floor((vw.length - 1) / 3);
      if (Ow < 3) return `${ow}${vw}`;
      if (Ow > 3 * sw.length) {
        const ww = vw[0],
          dw = vw.slice(1, 3).replace(/0+$/, "");
        return `${ow}${dw?`${ww}.${dw}`:ww}e${vw.length-1}`
      }
      const {
        threshold: Ww,
        suffix: Sw
      } = sw[sw.length - Ow / 3], Cw = Kw / Ww, Hw = Number(1000n * (Kw % Ww) / Ww), bw = Number(Cw) + Hw / 1e3;
      let mw;
      return mw = bw >= 100 ? Math.floor(bw).toString() : bw >= 10 ? bw.toFixed(1).replace(/\.0$/, "") : bw.toFixed(2).replace(/\.?0+$/, ""), `${ow}${mw}${Sw}`
    }
    const ow = sw.map((ww => {
      let {
        threshold: dw,
        suffix: xw
      } = ww;
      return {
        threshold: Number(dw),
        suffix: xw
      }
    })).filter((ww => {
      let {
        threshold: dw
      } = ww;
      return Number.isFinite(dw)
    }));

    function vw(ww) {
      const dw = Math.abs(ww),
        xw = ww < 0 ? "-" : "";
      for (const {
          threshold: sw,
          suffix: Kw
        }
        of ow)
        if (dw >= sw) {
          const ww = dw / sw;
          if (ww >= 1e3) return `${xw}${dw.toExponential(2).replace("e+","e")}`;
          let ow;
          return ow = ww >= 100 ? Math.floor(ww).toString() : ww >= 10 ? ww.toFixed(1).replace(/\.0$/, "") : ww.toFixed(2).replace(/\.?0+$/, ""), `${xw}${ow}${Kw}`
        } return `${xw}${dw}`
    }
  },
  10151: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => tw,
      D: () => Vw,
      E: () => Nw,
      I: () => nw,
      L: () => Hw,
      P: () => Sw,
      S: () => mw,
      b: () => Dw,
      e: () => Ow,
      h: () => vw,
      j: () => Yw,
      l: () => bw,
      n: () => Cw,
      q: () => ow,
      t: () => Kw,
      u: () => Iw,
      y: () => Pw
    });
    var sw = xw(8600);
    const Kw = 2e3,
      ow = 2e4;

    function vw(ww) {
      return ww.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Ow(ww) {
      return ww.replace(/\$/g, "\\$")
    }
    const Ww = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Sw(ww, dw) {
      Ww.lastIndex = dw;
      const xw = Ww.exec(ww);
      return xw.index + xw[0].length
    }

    function Cw(ww) {
      return (0, sw.F)(ww, /\s+/g, (0, sw.z)(".!?")).flatMap((ww => ww.split("\n")))
    }

    function Hw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw;
      const sw = [...ww.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ww => ww.index)),
        Kw = sw.filter((ww => ww < dw)),
        ow = sw.find((ww => ww >= xw));
      return [0 === Kw.length ? 0 : Kw.at(-1) + 1, void 0 === ow ? ww.length : ow + 1]
    }

    function bw(ww, dw) {
      const xw = ww.charCodeAt(dw - 1);
      return ww.slice(0, dw > 0 && dw < ww.length && xw >= 55296 && xw <= 56319 ? dw - 1 : dw)
    }

    function mw(ww, dw) {
      return `${dw}${ww.replace(/\\/g,"\\\\").split(dw).join(`\\${dw}`)}${dw}`
    }

    function Dw(ww) {
      return ww.charAt(0).toUpperCase() + ww.slice(1)
    }

    function Yw(ww) {
      return Math.round(ww).toLocaleString("en-US")
    }

    function tw(ww) {
      return ww.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ww => "" !== ww))
    }
    const Mw = 3;

    function nw(ww, dw) {
      return tw(ww).filter((ww => ww.length >= Mw && !/\d/.test(ww))).map((ww => `${ww} ${dw}`))
    }

    function Vw(ww) {
      return ww.split(/[\s:_]+/).filter((ww => "" !== ww)).map(vw).join("[`:_\\s]+")
    }

    function Iw(ww) {
      return tw(ww.split(".").pop())
    }

    function Nw(ww) {
      return ww.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Pw(ww) {
      let dw = null;
      return () => {
        const xw = dw ??= ww();
        return xw.catch((() => {
          dw === xw && (dw = null)
        })), xw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);