export const id = 154;
export const ids = [154];
export const modules = {
  10222: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => oB
    });
    Bh(8482);
    var xh = Bh(52),
      Vh = Bh(1986),
      kh = Bh(1467),
      Oh = Bh(1835),
      vh = Bh(1937),
      Zh = Bh(1924),
      Rh = Bh(1384),
      nh = Bh(1388),
      oh = Bh(1114),
      Wh = Bh(10226),
      Th = Bh(10229),
      Hh = Bh(7804),
      th = Bh(10240),
      fh = Bh(10183),
      Xh = Bh(10199),
      Kh = (Bh(10190), Bh(429)),
      mh = Bh(1535),
      wh = Bh(734),
      lh = Bh(1965),
      Ch = Bh(7534),
      ih = Bh(1974),
      Yh = Bh(8484),
      Qh = Bh(1546),
      Lh = Bh(2240),
      ph = Bh(6202),
      dh = Bh(3026),
      Ih = Bh(1364);
    const Jh = 8,
      Sh = "q";
    async function ah(hh, bh) {
      const Bh = await lh.c.getPublishedGamePreviews(hh, {
        searchQuery: bh,
        pageNumber: 1,
        pageSize: Jh,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, Kh.xb)(Bh.results)
    }

    function Nh(hh) {
      var bh, Bh;
      let {
        game: xh,
        opening: Vh,
        dimmed: Zh,
        failed: Rh,
        onOpen: nh
      } = hh;
      const {
        t: oh
      } = (0, kh.D)();
      return (0, Ih.jsxs)("li", {
        children: [(0, Ih.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": Vh || Zh,
          "aria-busy": Vh,
          onClick: nh,
          children: [(0, Ih.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, Ih.jsx)(Yh.c, {
              game: xh
            })
          }), (0, Ih.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Ih.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: xh.name
            }), (0, Ih.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, Ih.jsx)("span", {
                children: oh("studio:liveCcu", {
                  players: (0, wh.B)(null !== (bh = xh.ccu) && void 0 !== bh ? bh : 0)
                })
              }), (0, Ih.jsxs)("span", {
                title: oh("general:favourites"),
                children: [(0, Ih.jsx)(Oh.b, {
                  name: "heart"
                }), " ", (0, wh.B)(null !== (Bh = xh.favourites) && void 0 !== Bh ? Bh : 0)]
              })]
            })]
          }), Vh ? (0, Ih.jsx)(vh.c, {
            loaderType: "Secondary"
          }) : (0, Ih.jsx)(Oh.b, {
            name: "arrow-right"
          })]
        }), (0, Ih.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: Rh && oh("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function gh(hh) {
      let {
        games: bh
      } = hh;
      const {
        userContext: Bh
      } = (0, nh.e)(), Vh = (0, ih.useNavigatePreserveSearch)(), [kh, Oh] = (0, xh.useState)(null), [vh, Zh] = (0, xh.useState)(null), Rh = (0, dh.b)();
      return (0, Ih.jsx)(Ih.Fragment, {
        children: bh.map((hh => (0, Ih.jsx)(Nh, {
          game: hh,
          opening: kh === hh.schematicId,
          dimmed: null !== kh && kh !== hh.schematicId,
          failed: vh === hh.schematicId,
          onOpen: () => {
            (async hh => {
              if (null === kh) {
                Oh(hh), Zh(null);
                try {
                  const {
                    ownerDbId: bh
                  } = await (0, th.e)(Bh, hh);
                  Rh.current && Vh((0, Xh.c)(bh, !0))
                } catch (bh) {
                  console.error("Failed to open a game's creator", bh), Rh.current && (Oh(null), Zh(hh))
                }
              }
            })(hh.schematicId)
          }
        }, hh.schematicId)))
      })
    }
    const Fh = (0, xh.memo)((function(hh) {
      var bh;
      let {
        player: Bh,
        games: xh
      } = hh;
      const {
        t: Vh
      } = (0, kh.D)(), vh = "fulfilled" === Bh.status ? Bh.value : null, Zh = "fulfilled" === xh.status ? xh.value : [], Rh = null === vh && 0 === Zh.length, nh = "rejected" === Bh.status && "rejected" === xh.status, oh = [Rh && !nh ? (Wh = "rejected" === Bh.status, Th = "rejected" === xh.status, Wh ? "creatorMonetise:findNoGames" : Th ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === Bh.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === xh.status ? "creatorMonetise:findGamesFailed" : null];
      var Wh, Th;
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [!Rh && (0, Ih.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== vh && (0, Ih.jsx)("li", {
            children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, Xh.c)(vh.dbId, !0),
              children: [(0, Ih.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, Ih.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (bh = vh.name) && void 0 !== bh ? bh : vh.dbId
                }), (0, Ih.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: Vh("creatorMonetise:findPlayer")
                })]
              }), (0, Ih.jsx)(Oh.b, {
                name: "arrow-right"
              })]
            })
          }), (0, Ih.jsx)(gh, {
            games: Zh
          })]
        }), oh.map((hh => null !== hh && (0, Ih.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Vh(hh)
        }, hh)))]
      })
    }));

    function sh() {
      var hh, bh;
      const {
        t: Bh
      } = (0, kh.D)(), {
        userContext: Vh
      } = (0, nh.e)(), [vh, Rh] = (0, Ch.l)(), oh = null !== (hh = null === (bh = vh.get(Sh)) || void 0 === bh ? void 0 : bh.trim()) && void 0 !== hh ? hh : "", [Wh, Th] = (0, xh.useState)(oh), [th, fh] = (0, xh.useState)(!1), [Xh, Kh] = (0, xh.useState)(null), wh = (0, xh.useRef)(0), lh = (0, xh.useRef)(null), ih = (0, xh.useRef)(null), Yh = hh => {
        const bh = ++wh.current;
        fh(!0), async function(hh, bh) {
          const [Bh, xh] = await Promise.allSettled([bh.length > mh.h ? null : (0, Hh.n)(hh, bh), ah(hh, bh)]);
          for (const Vh of [Bh, xh]) "rejected" === Vh.status && console.error("Failed to search for a creator", Vh.reason);
          return {
            player: Bh,
            games: xh
          }
        }(Vh, hh).then((hh => {
          bh === wh.current && (Kh({
            ...hh,
            search: bh
          }), fh(!1))
        }))
      }, dh = () => {
        const hh = Wh.trim();
        hh !== oh ? Rh((bh => {
          (0, Ch.j)(bh, Sh, "" === hh ? null : hh)
        })) : "" === hh || th || Yh(hh)
      };
      return (0, xh.useEffect)((() => {
        Th(oh), null !== lh.current && (lh.current.value = oh), "" === oh ? (wh.current++, Kh(null), fh(!1)) : Yh(oh)
      }), [oh]), (0, ph.b)(ih, th), (0, Ih.jsxs)(Qh.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, Ih.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Ih.jsx)(Oh.b, {
            name: "magnifying-glass"
          }), Bh("creatorMonetise:findTitle")]
        }), (0, Ih.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, Ih.jsx)(Lh.b, {
            domRef: lh,
            defaultValue: oh,
            placeholderText: Bh("creatorMonetise:findPlaceholder"),
            ariaLabel: Bh("creatorMonetise:findPlaceholder"),
            onValueChange: Th,
            onEnter: dh,
            enterKeyHint: "search"
          }), (0, Ih.jsx)(Zh.c, {
            disabled: "" === Wh.trim() && "" === oh,
            loading: th,
            onClick: dh,
            children: Bh("general:search")
          })]
        }), null !== Xh && (0, Ih.jsx)("div", {
          ref: ih,
          className: "StudioMonetiseFound",
          children: (0, Ih.jsx)(Fh, {
            player: Xh.player,
            games: Xh.games
          }, `${Xh.search}|${th}`)
        })]
      })
    }
    var qh = Bh(10251),
      zh = Bh(2007),
      ch = Bh(10256),
      Dh = Bh(10245),
      jh = Bh(10453);
    const eh = qh.r - 5;

    function Gh(hh) {
      let {
        canEdit: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), xh = (0, fh.l)(), Vh = (0, Ih.jsxs)(Ih.Fragment, {
        children: [Bh("creatorMonetise:noGamesLink"), (0, Ih.jsx)(Oh.b, {
          name: "arrow-right"
        })]
      });
      return (0, Ih.jsxs)(Qh.c, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, Ih.jsx)(Oh.b, {
          name: "gamepad"
        }), (0, Ih.jsx)("p", {
          children: Bh(bh ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), bh && xh && (0, Ih.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: Vh
        }), bh && !xh && (0, Ih.jsx)(ih.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: zh.p.myGames,
          children: Vh
        })]
      })
    }

    function yh(hh) {
      let {
        game: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), xh = (0, fh.l)(), Vh = bh.products.filter((hh => "membership" === hh.kind)).length, vh = bh.products.filter(qh.m).length, Zh = bh.products.filter(jh.s).length;
      return (0, Ih.jsx)("li", {
        children: (0, Ih.jsxs)(ih.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Xh.g)(bh.schematicId, xh),
          children: [(0, Ih.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Ih.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: bh.published ? bh.name : Bh("creatorMonetise:gameDraft", {
                name: bh.name
              })
            }), (0, Ih.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Bh("creatorMonetise:gameCounts", {
                products: bh.products.length - Vh,
                memberships: Vh
              }), Zh > 0 && (0, Ih.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Bh("creatorMonetise:gameRejected", {
                  count: Zh
                })
              }), vh > 0 && (0, Ih.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Bh("creatorMonetise:gameInReview", {
                  count: vh
                })
              })]
            })]
          }), (0, Ih.jsx)(Oh.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function Ph(hh) {
      let {
        owner: bh,
        justAccepted: Bh,
        state: xh
      } = hh;
      const {
        t: Vh
      } = (0, kh.D)(), Zh = null === bh, Rh = "loaded" === xh.status ? xh.data : null, nh = null === Rh ? 0 : (0, Dh.c)(Rh);
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [Bh && (0, Ih.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, Ih.jsx)(Oh.b, {
            name: "circle-check"
          }), Vh("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === bh || void 0 === bh ? void 0 : bh.tab) && (0, Ih.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Ih.jsx)(Oh.b, {
            name: "ban"
          }), Vh("creatorMonetise:offForCreator")]
        }), "loading" === xh.status && (0, Ih.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ih.jsx)(vh.c, {})
        }), "error" === xh.status && (0, Ih.jsx)("div", {
          className: "StudioPageMessage",
          children: Vh("creatorMonetise:productsFailed")
        }), null !== Rh && 0 === Rh.length && (0, Ih.jsx)(Gh, {
          canEdit: Zh
        }), null !== Rh && Rh.length > 0 && (0, Ih.jsxs)(Qh.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, Ih.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Ih.jsx)(Oh.b, {
              name: "gamepad"
            }), Vh(Zh ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Zh && nh >= eh && (0, Ih.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, Ih.jsx)(Oh.b, {
              name: "hourglass"
            }), Vh("creatorMonetise:reviewCap", {
              ...ch.i,
              count: nh
            })]
          }), (0, Ih.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Rh.map((hh => (0, Ih.jsx)(yh, {
              game: hh
            }, hh.schematicId)))
          })]
        })]
      })
    }
    var rh = Bh(8411),
      Uh = Bh(10051),
      Ah = Bh(10456);

    function Mh(hh, bh) {
      const Bh = new Set(hh);
      for (const xh of bh) Bh.add(xh.product.schematicId);
      return [...Bh]
    }

    function Eh(hh) {
      let {
        items: bh,
        games: Bh
      } = hh;
      return Bh.flatMap((hh => {
        const Bh = bh.filter((bh => bh.product.schematicId === hh));
        return 0 === Bh.length ? [] : [{
          schematicId: hh,
          items: Bh
        }]
      }))
    }

    function uh(hh) {
      var bh;
      let {
        schematicId: Bh,
        items: xh
      } = hh;
      return null !== (bh = xh[0].gameName) && void 0 !== bh ? bh : Bh
    }

    function hb(hh) {
      let {
        items: bh,
        gamesWithMore: Bh,
        cursor: xh
      } = hh;
      return {
        games: Eh({
          items: bh,
          games: Mh([], bh)
        }).map((hh => ({
          ...hh,
          more: Bh.includes(hh.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: xh
      }
    }
    var bb = Bh(10166),
      Bb = Bh(10460),
      xb = Bh(10488);

    function Vb() {}
    const kb = (0, xh.memo)((function(hh) {
      var bh, Bh;
      let {
        game: xh,
        counts: Vh,
        players: vh,
        assets: Zh,
        review: Rh,
        footer: nh
      } = hh;
      const {
        t: oh
      } = (0, kh.D)(), {
        schematicId: Wh,
        items: Th
      } = xh, [{
        product: Hh,
        ownerName: th
      }] = Th, fh = void 0 !== Rh, Kh = (null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.sold) && void 0 !== bh ? bh : 0) > 0 || Th.some((hh => "product" === hh.product.kind && null !== hh.product.live));
      return (0, Ih.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, Ih.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, Ih.jsxs)(ih.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, Xh.g)(Wh),
            children: [oh("creatorMonetise:queueOpen", {
              game: uh(xh),
              creator: null !== th && void 0 !== th ? th : Hh.ownerDbId
            }), (0, Ih.jsx)(Oh.b, {
              name: "arrow-right"
            })]
          }), (0, Ih.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== vh && (0, Ih.jsx)(bb.e, {
              ccu: vh
            }), Kh && (0, Ih.jsx)(xb.e, {
              schematicId: Wh,
              name: uh(xh),
              count: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.sold) && void 0 !== Bh ? Bh : null
            })]
          })]
        }), (0, Ih.jsx)("ul", {
          className: "CreatorProductRows",
          children: Th.map((hh => {
            var bh, Bh, xh;
            const kh = null === Vh || void 0 === Vh ? void 0 : Vh.bySku.find((bh => {
              let {
                sku: Bh
              } = bh;
              return Bh === hh.product.sku
            }));
            return (0, Ih.jsx)(Bb.e, {
              product: hh.product,
              count: null === Vh ? null : null !== (bh = null === kh || void 0 === kh ? void 0 : kh.count) && void 0 !== bh ? bh : 0,
              assets: Zh,
              isDeveloper: fh,
              onProduct: null !== (Bh = null === Rh || void 0 === Rh ? void 0 : Rh.onProduct) && void 0 !== Bh ? Bh : Vb,
              onDeleted: null !== (xh = null === Rh || void 0 === Rh ? void 0 : Rh.onDeleted) && void 0 !== xh ? xh : Vb,
              inReviewQueue: fh
            }, hh.product.sku)
          }))
        }), nh]
      })
    }));

    function Ob(hh) {
      let {
        icon: bh,
        title: Bh,
        failed: xh,
        empty: Vh,
        more: kh,
        status: Rh,
        hasGames: nh,
        loadingMore: oh,
        onMore: Wh,
        children: Th
      } = hh;
      return (0, Ih.jsxs)(Qh.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, Ih.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Ih.jsx)(Oh.b, {
            name: bh
          }), Bh]
        }), "loading" === Rh && (0, Ih.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ih.jsx)(vh.c, {})
        }), "error" === Rh && (0, Ih.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: xh
        }), "loaded" === Rh && !nh && null === Wh && (0, Ih.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Vh
        }), nh && (0, Ih.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: Th
        }), null !== Wh && (0, Ih.jsx)(Zh.c, {
          className: "StudioMonetiseProductsMore",
          loading: oh,
          onClick: Wh,
          children: kh
        })]
      })
    }
    var vb = Bh(1804);

    function Zb(hh) {
      const [bh, Bh] = (0, xh.useState)(!1);
      return [bh, (0, xh.useCallback)((bh => {
        Bh(!0), bh.catch((bh => {
          console.error(`Failed to load more: ${hh}`, bh), vb.NotificationProvider.showAlertPopup({
            title: hh
          })
        })).finally((() => {
          Bh(!1)
        }))
      }), [hh])]
    }
    const Rb = 1500;

    function nb(hh) {
      const {
        userContext: bh,
        isUserContextUpdating: Bh
      } = (0, nh.e)(), [Vh, kh] = (0, xh.useState)(0), [Oh, vh] = (0, xh.useState)(0);
      (0, xh.useEffect)((() => {
        const hh = setTimeout((() => {
          vh(Vh)
        }), Rb);
        return () => {
          clearTimeout(hh)
        }
      }), [Vh]);
      const [Zh, Rh] = (0, Uh.g)((async () => hb(await (0, th.v)(bh, null))), [bh, Oh], hh && !Bh, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), oh = (0, xh.useCallback)((async hh => {
        const Bh = await (0, th.v)(bh, hh);
        Rh((bh => function(hh, bh, Bh) {
          if (hh.cursor !== bh) return hh;
          const {
            games: xh,
            cursor: Vh
          } = hb(Bh);
          return {
            games: [...hh.games, ...xh],
            cursor: Vh
          }
        }(bh, hh, Bh)))
      }), [bh, Rh]), Wh = (0, xh.useCallback)((async (hh, Bh) => {
        const xh = await (0, th.v)(bh, Bh, hh);
        Rh((bh => function(hh, bh, Bh, xh) {
          const Vh = hh.games.flatMap((hh => {
            var Vh;
            if (hh.schematicId !== bh || (null === (Vh = hh.more) || void 0 === Vh ? void 0 : Vh.from) !== Bh) return [hh];
            const kh = null === Bh ? xh.items : [...hh.items, ...xh.items];
            return 0 === kh.length ? [] : [{
              schematicId: bh,
              items: kh,
              more: null === xh.cursor ? null : {
                from: xh.cursor
              }
            }]
          }));
          return {
            ...hh,
            games: Vh
          }
        }(bh, hh, Bh, xh)))
      }), [bh, Rh]), Th = (0, xh.useCallback)((() => {
        kh((hh => hh + 1))
      }), []);
      return (0, xh.useMemo)((() => ({
        state: Zh,
        loadMoreGames: oh,
        loadMoreOfGame: Wh,
        onReviewed: Th
      })), [Zh, oh, Wh, Th])
    }
    const ob = (0, xh.memo)((function(hh) {
        let {
          game: bh,
          counts: Bh,
          players: xh,
          assets: Vh,
          loadMoreOfGame: Oh
        } = hh;
        const {
          t: vh
        } = (0, kh.D)(), [Rh, nh] = Zb("creatorMonetise:onSaleFailed"), {
          schematicId: oh,
          more: Wh
        } = bh;
        return (0, Ih.jsx)(kb, {
          game: bh,
          counts: Bh,
          players: xh,
          assets: Vh,
          footer: null !== Wh && (0, Ih.jsx)(Zh.c, {
            className: "StudioMonetiseProductsMore",
            loading: Rh,
            onClick: () => {
              nh(Oh(oh, Wh.from))
            },
            children: vh("creatorMonetise:onSaleMoreOfGame", {
              game: uh(bh)
            })
          })
        })
      })),
      Wb = (0, xh.memo)((function(hh) {
        let {
          load: {
            state: bh,
            loadMoreGames: Bh,
            loadMoreOfGame: xh
          }
        } = hh;
        const {
          t: Vh
        } = (0, kh.D)(), Oh = (0, rh.c)(), [vh, Zh] = Zb("creatorMonetise:onSaleFailed"), Rh = "loaded" === bh.status ? bh.data.games : [], nh = "loaded" === bh.status ? bh.data.cursor : null, oh = (0, Ah.e)(Rh);
        return (0, Ih.jsx)(Ob, {
          icon: "store",
          title: Vh("creatorMonetise:onSaleTitle"),
          failed: Vh("creatorMonetise:onSaleFailed"),
          empty: Vh("creatorMonetise:onSaleEmpty"),
          more: Vh("creatorMonetise:onSaleMoreGames"),
          status: bh.status,
          hasGames: Rh.length > 0,
          loadingMore: vh,
          onMore: null === nh ? null : () => {
            Zh(Bh(nh))
          },
          children: Rh.map((hh => (0, Ih.jsx)(ob, {
            game: hh,
            ...oh(hh.schematicId),
            assets: Oh,
            loadMoreOfGame: xh
          }, hh.schematicId)))
        })
      }));
    var Tb = Bh(1326),
      Hb = Bh.n(Tb),
      tb = Bh(1334),
      fb = Bh(2973),
      Xb = Bh(4803),
      Kb = Bh(3928);
    const mb = [{
      id: "Products",
      icon: (0, Ih.jsx)("img", {
        src: Kb.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, Ih.jsx)(Xb.f, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function wb() {
      const {
        t: hh
      } = (0, kh.D)(), {
        userContext: bh
      } = (0, nh.e)(), Bh = (0, fh.l)(), xh = bh.isLoggedIn();
      return (0, Ih.jsx)(Zh._, {
        className: "StudioMonetiseFix",
        disabled: Bh,
        onClick: Bh ? void 0 : () => {
          xh ? tb.f.openAccountSettings() : (0, fb.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: hh(xh ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function lb() {
      const {
        t: hh
      } = (0, kh.D)(), bh = (0, fh.l)();
      return (0, Ih.jsx)(Zh._, {
        className: "StudioMonetiseFix",
        disabled: bh,
        href: zh.p.myGames,
        onClick: () => {
          (0, ih.navigatePreserveSearch)(zh.p.myGames)
        },
        children: hh("studio:myGames")
      })
    }

    function Cb(hh) {
      let {
        status: bh,
        isOwn: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)();
      return (0, Ih.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Hh.h.map((hh => {
          const Vh = bh.requirements[hh];
          return (0, Ih.jsxs)(Qh.c, {
            level: 2,
            surface: "card",
            as: "li",
            className: Hb()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Vh
            }),
            children: [(0, Ih.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, Ih.jsx)(Oh.b, {
                name: Vh ? "check" : "xmark"
              })
            }), (0, Ih.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, Ih.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: xh(`creatorMonetise:${hh}`)
              }), !Vh && (0, Ih.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: xh(`creatorMonetise:${hh}How`)
              })]
            }), !Vh && Bh && "accountLogin" === hh && (0, Ih.jsx)(wb, {}), !Vh && Bh && "creatorRank" === hh && (0, Ih.jsx)(lb, {})]
          }, hh)
        }))
      })
    }

    function ib(hh) {
      let {
        status: bh,
        isOwn: Bh,
        onAccepted: Vh
      } = hh;
      const {
        t: vh
      } = (0, kh.D)(), [Rh, nh] = (0, xh.useState)(!1), oh = null !== bh.agreement, Th = (0, fh.l)(), {
        unmetCount: th,
        canAccept: Xh
      } = (0, Hh.v)(bh, Bh && !Th), Kh = function(hh) {
        return 0 === hh ? null : 1 === hh ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(th);
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsxs)(Qh.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, Ih.jsx)(Zh.K, {}), (0, Ih.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, Ih.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, Ih.jsx)(Oh.b, {
                name: "sparkle"
              })
            }), (0, Ih.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Bh ? vh("creatorMonetise:onboardingTitle") : (0, Hh.q)(vh, bh)
            })]
          }), (0, Ih.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: mb.map((hh => {
              let {
                id: bh,
                icon: Bh,
                titleKey: xh,
                bodyKey: Vh
              } = hh;
              return (0, Ih.jsxs)(Qh.c, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, Ih.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Bh
                }), (0, Ih.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: vh(xh)
                }), (0, Ih.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: vh(Vh)
                })]
              }, bh)
            }))
          }), Bh && oh && (0, Ih.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: vh("creatorMonetise:reacceptLine")
          }), !oh && (th > 0 || !Bh) && (0, Ih.jsx)(Cb, {
            status: bh,
            isOwn: Bh
          }), Bh && (0, Ih.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, Ih.jsxs)(Zh.l, {
              className: "StudioMonetiseAccept",
              disabled: !Xh,
              onClick: Th ? void 0 : () => {
                nh(!0)
              },
              children: [(0, Ih.jsx)(Oh.b, {
                name: 0 === th ? Hh.s.icon : "lock"
              }), vh(null !== Kh && void 0 !== Kh ? Kh : Hh.s.labelKey)]
            })
          })]
        }), Rh && (0, Ih.jsx)(Wh.b, {
          close: () => {
            nh(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: Vh
          }
        })]
      })
    }
    var Yb = Bh(1806),
      Qb = Bh(8547);
    const Lb = [{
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

    function pb() {
      const {
        t: hh
      } = (0, kh.D)(), [bh, Bh] = (0, xh.useState)(!1), Vh = () => {
        Bh(!1)
      };
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": hh("creatorPayout:help"),
          onClick: () => {
            Bh(!0)
          },
          children: (0, Ih.jsx)(Oh.b, {
            name: "circle-question"
          })
        }), bh && (0, Ih.jsx)(Yb.h, {
          close: Vh,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: Vh
          },
          children: (0, Ih.jsxs)(Qb.d, {
            className: "CreatorPayoutHelpBody",
            children: [(0, Ih.jsx)("p", {
              children: hh("creatorPayout:helpIntro")
            }), (0, Ih.jsx)("ul", {
              children: Lb.map((bh => {
                let {
                  icon: Bh,
                  key: xh
                } = bh;
                return (0, Ih.jsxs)("li", {
                  children: [(0, Ih.jsx)(Oh.b, {
                    name: Bh
                  }), hh(xh)]
                }, xh)
              }))
            }), (0, Ih.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: hh("creatorPayout:helpYours")
            }), (0, Ih.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: hh("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var db = Bh(7666);
    const Ib = 110.01100110011001,
      Jb = Ib / .23,
      Sb = 5.99;
    const ab = [50, 100, 150, 250, 500, 750, 1e3],
      Nb = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function gb(hh) {
      const bh = ab.find((bh => bh > hh));
      if (void 0 !== bh) return bh;
      const {
        fromUsd: Bh,
        stepUsd: xh
      } = Nb.reduce(((bh, Bh) => Bh.fromUsd <= hh ? Bh : bh));
      return Bh + (Math.floor((hh - Bh) / xh) + 1) * xh
    }

    function Fb(hh) {
      return Math.round(hh * Jb)
    }

    function sb(hh) {
      const bh = [];
      for (let Bh = gb(0);; Bh = gb(Bh)) {
        const xh = Fb(Bh),
          Vh = hh >= xh;
        if (bh.push({
            payoutUsd: Bh,
            barSuperGems: xh,
            reached: Vh
          }), !Vh) return bh
      }
    }
    var qb = Bh(2598),
      zb = Bh(10503);
    const cb = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: sb(0),
      transactions: []
    };

    function Db(hh, bh) {
      let {
        visible: Bh,
        fading: xh
      } = bh;
      const {
        milestones: Vh,
        rolledOver: kh,
        barPosition: Oh
      } = hh, vh = Vh.length - 1, Zh = Math.max(0, vh - (Bh - 1)), Rh = 0 === Zh ? 0 : Vh[Zh - 1].payoutUsd, nh = 0 === Zh ? 0 : Vh[Zh - 1].barSuperGems, oh = Bh + xh, Wh = [];
      for (let ih = Zh, Yh = Rh; Wh.length < oh; ih++) {
        var Th, Hh;
        const hh = ih < Vh.length ? Vh[ih] : null;
        Yh = null !== (Th = null === hh || void 0 === hh ? void 0 : hh.payoutUsd) && void 0 !== Th ? Th : gb(Yh);
        const bh = ih < vh ? "reached" : ih === vh ? "next" : "ahead",
          xh = Math.max(0, Wh.length + 1 - Bh);
        Wh.push({
          usd: Yh,
          barSuperGems: null !== (Hh = null === hh || void 0 === hh ? void 0 : hh.barSuperGems) && void 0 !== Hh ? Hh : Fb(Yh),
          state: bh,
          distance: xh
        })
      }
      const th = hh => {
          let bh = nh;
          for (const [Bh, xh] of Wh.entries()) {
            if (hh < xh.barSuperGems) return (0, qb.b)((Bh + (hh - bh) / (xh.barSuperGems - bh)) / oh, 0, 1);
            bh = xh.barSuperGems
          }
          return 1
        },
        fh = th(Oh),
        Xh = Math.min(fh, th(kh)),
        Kh = Math.max(0, hh.superGems),
        mh = (wh = hh.memberCoreDays, Math.round(wh * Sb * Ib / 7));
      var wh;
      const lh = Kh + mh === 0 ? 0 : mh / (Kh + mh),
        Ch = fh - Xh;
      return {
        startUsd: Rh,
        milestones: Wh,
        fadeFrom: Bh / oh,
        filled: fh,
        fill: {
          rolledOver: Xh,
          superGems: Ch * (1 - lh),
          memberCores: Ch * lh
        },
        unlockedUsd: 0 === vh ? 0 : Vh[vh - 1].payoutUsd,
        nextUsd: Vh[vh].payoutUsd
      }
    }

    function jb(hh) {
      return hh < 1e4 ? hh.toLocaleString() : (0, zb.d)(hh)
    }
    var eb = Bh(10493),
      Gb = Bh(10470);

    function yb(hh) {
      let {
        line: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), xh = function(hh) {
        return null !== hh.priceSuperGems && hh.barSuperGems < hh.priceSuperGems ? hh.priceSuperGems : null
      }(bh);
      return (0, Ih.jsxs)("span", {
        className: Hb()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== xh && bh.barSuperGems <= 0
        }),
        children: [(0, Ih.jsx)(Xb.n, {}), null !== xh && (0, Ih.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: xh.toLocaleString()
        }), bh.barSuperGems.toLocaleString(), null !== bh.reason && (0, Ih.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Bh(`creatorPayout:reason_${bh.reason}`)
        })]
      })
    }

    function Pb(hh, bh) {
      var Bh, xh;
      switch (bh.kind) {
        case "adjustment":
          return null !== (Bh = bh.note) && void 0 !== Bh ? Bh : hh("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (xh = bh.productName) && void 0 !== xh ? xh : bh.sku
      }
    }
    const rb = (0, xh.memo)((function(hh) {
        var bh, Bh;
        let {
          line: xh,
          isOwn: Vh
        } = hh;
        const {
          t: Oh,
          selectedLanguage: vh
        } = (0, kh.D)(), Zh = (0, eb.b)(vh.code, null !== (bh = null === (Bh = xh.purchase) || void 0 === Bh ? void 0 : Bh.at) && void 0 !== bh ? bh : xh.at);
        return (0, Ih.jsxs)(Qh.c, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, Ih.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, Ih.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Pb(Oh, xh)
            }), (0, Ih.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== xh.gameName || null !== xh.purchase) && (0, Ih.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== xh.gameName && (0, Ih.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: xh.gameName
                }), null !== xh.purchase && (0, Ih.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, Gb.e)(Oh, xh.purchase.buyerName, xh.purchase.byCreator, Vh)
                })]
              }), (0, Ih.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Zh
              })]
            })]
          }), (0, Ih.jsx)(yb, {
            line: xh
          })]
        })
      })),
      Ub = 5,
      Ab = 10;

    function Mb(hh) {
      let {
        children: bh
      } = hh;
      return (0, Ih.jsx)(Ih.Fragment, {
        children: (0, db.b)() && bh
      })
    }

    function Eb(hh, bh, Bh) {
      return (0, Ih.jsx)(rb, {
        line: hh,
        isOwn: Bh
      }, bh)
    }

    function ub(hh) {
      let {
        progress: bh,
        isOwn: Bh
      } = hh;
      const {
        t: Vh
      } = (0, kh.D)(), [vh, Zh] = (0, xh.useState)(!1), {
        transactions: Rh
      } = bh, nh = Rh.slice(0, vh ? Ab : Ub);
      return (0, Ih.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, Ih.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Vh(null === bh.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Rh.length && (0, Ih.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Vh("creatorPayout:salesNone")
        }), Rh.length > 0 && (0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [nh.map(((hh, bh) => Eb(hh, bh, Bh))), vh && (0, Ih.jsx)(Mb, {
              children: Rh.slice(Ab).map(((hh, bh) => Eb(hh, Ab + bh, Bh)))
            })]
          }), !vh && nh.length < Rh.length && (0, Ih.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, Ih.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Zh(!0)
              },
              children: [Vh("creatorPayout:showMore", {
                count: Rh.length - nh.length
              }), (0, Ih.jsx)(Oh.b, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const hB = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function bB(hh) {
      let {
        part: bh
      } = hh;
      return (0, Ih.jsx)("span", {
        className: hB[bh]
      })
    }
    var BB = Bh(1941);
    const xB = 4,
      VB = {
        visible: 7,
        fading: 2
      },
      kB = {
        visible: 3,
        fading: 1
      };
    const OB = (0, xh.memo)((function(hh) {
      let {
        usd: bh,
        barSuperGems: Bh,
        state: Vh,
        leftPercent: vh,
        distance: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)(), nh = (0, xh.useRef)(null), oh = "next" === Vh;
      return (0, BB.b)(nh, oh), (0, Ih.jsxs)("li", {
        ref: nh,
        className: Hb()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Vh}`, Zh > 0 && `CreatorPayoutTrackMilestone_far${Zh}`),
        style: {
          left: `${vh}%`
        },
        children: [oh && (0, Ih.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, Ih.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Rh("creatorPayout:usd", {
            amount: jb(bh)
          })
        }), (0, Ih.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === Vh && (0, Ih.jsx)(Oh.b, {
            name: "check"
          })
        }), (0, Ih.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, Ih.jsx)(Xb.n, {}), (0, zb.d)(Bh)]
        })]
      })
    }));

    function vB(hh) {
      let {
        track: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), {
        milestones: xh,
        fill: Vh,
        filled: vh,
        startUsd: Zh,
        fadeFrom: Rh,
        nextUsd: nh
      } = bh, oh = xh.length, Wh = {
        transform: `translateX(${0===vh?"-100%":`max(${100*(vh-1)}%, -100% + ${xB}px)`})`
      };
      return (0, Ih.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, Ih.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [vh > 0 && (0, Ih.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*vh}%, ${xB}px)`
            }
          }), (0, Ih.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Bh("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * vh),
            "aria-valuetext": Bh("creatorPayout:progressNext", {
              amount: nh.toLocaleString()
            }),
            children: (0, Ih.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: Wh,
              children: [Vh.rolledOver > 0 && (0, Ih.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * Vh.rolledOver + "%"
                }
              }), Vh.memberCores > 0 && (0, Ih.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * Vh.memberCores + "%"
                }
              }), Vh.superGems > 0 && (0, Ih.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * Vh.superGems + "%"
                }
              })]
            })
          }), (0, Ih.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: Wh,
            children: (0, Ih.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, Ih.jsx)(Oh.b, {
                name: "person-running"
              })
            })
          }), (0, Ih.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, Ih.jsx)("li", {
              className: Hb()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Zh > 0
              }),
              children: (0, Ih.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Bh("creatorPayout:usd", {
                  amount: jb(Zh)
                })
              })
            }), xh.map(((hh, bh) => {
              let {
                usd: Bh,
                barSuperGems: xh,
                state: Vh,
                distance: kh
              } = hh;
              return (0, Ih.jsx)(OB, {
                usd: Bh,
                barSuperGems: xh,
                state: Vh,
                distance: kh,
                leftPercent: (bh + 1) / oh * 100
              }, Bh)
            }))]
          }), (0, Ih.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Rh + "%"
            }
          })]
        })
      })
    }

    function ZB(hh) {
      let {
        progress: bh,
        joined: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)(), Vh = Db(bh, (0, oh.k)(Rh.p) ? kB : VB), {
        fill: vh,
        unlockedUsd: nh
      } = Vh;
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(vB, {
          track: Vh
        }), Bh && (0, Ih.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, Ih.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [vh.rolledOver > 0 && (0, Ih.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ih.jsx)(bB, {
                part: "rolledOver"
              }), xh("creatorPayout:legendRolledOver")]
            }), (0, Ih.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ih.jsx)(bB, {
                part: "gems"
              }), xh(1 === bh.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: bh.superGems.toLocaleString()
              })]
            }), (0, Ih.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Ih.jsx)(bB, {
                part: "cores"
              }), xh(1 === bh.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: bh.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, Ih.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, Ih.jsxs)(Zh.l, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, Ih.jsx)(Oh.b, {
                name: "lock"
              }), nh > 0 ? xh("creatorPayout:withdrawAmount", {
                amount: nh.toLocaleString()
              }) : xh("creatorPayout:withdraw")]
            }), (0, Ih.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, Ih.jsx)(Oh.b, {
                name: "calendar"
              }), xh("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function RB(hh) {
      let {
        isOwn: bh,
        joined: Bh,
        state: xh
      } = hh;
      const {
        t: Vh
      } = (0, kh.D)();
      let Zh = cb;
      return Bh && (Zh = "loaded" === xh.status ? xh.data : null), (0, Ih.jsxs)(Qh.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, Ih.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, Ih.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Ih.jsx)(Oh.b, {
              name: "coins"
            }), Vh(bh ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, Ih.jsx)(pb, {})]
        }), (0, Ih.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: Vh(Bh ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Bh && "loading" === xh.status && (0, Ih.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ih.jsx)(vh.c, {})
        }), Bh && "error" === xh.status && (0, Ih.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: Vh("creatorPayout:failedToLoad")
        }), null !== Zh && (0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsx)(ZB, {
            progress: Zh,
            joined: Bh
          }), Bh && (0, Ih.jsx)(ub, {
            progress: Zh,
            isOwn: bh
          })]
        })]
      })
    }

    function nB(hh) {
      var bh;
      let {
        load: {
          state: Bh,
          loadingMore: Vh,
          loadMore: Oh,
          onProduct: vh,
          onDeleted: Zh
        }
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)(), nh = (0, rh.c)(), oh = "loaded" === Bh.status ? Bh.data : null, Wh = (0, xh.useMemo)((() => null === oh ? [] : Eh(oh)), [oh]), Th = (0, Ah.e)(Wh), Hh = (0, xh.useMemo)((() => ({
        onProduct: vh,
        onDeleted: Zh
      })), [vh, Zh]), th = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.cursor) && void 0 !== bh ? bh : null;
      return (0, Ih.jsx)(Ob, {
        icon: "shield-halved",
        title: Rh("creatorMonetise:queueTitle"),
        failed: Rh("creatorMonetise:queueFailed"),
        empty: Rh("creatorMonetise:queueEmpty"),
        more: Rh("creatorMonetise:queueMore"),
        status: Bh.status,
        hasGames: Wh.length > 0,
        loadingMore: Vh,
        onMore: null === th ? null : () => {
          Oh(th)
        },
        children: Wh.map((hh => (0, Ih.jsx)(kb, {
          game: hh,
          ...Th(hh.schematicId),
          assets: nh,
          review: Hh
        }, hh.schematicId)))
      })
    }

    function oB() {
      const {
        dbId: hh
      } = (0, Vh.t)(), bh = (0, fh.j)() && void 0 !== hh;
      return (0, Ih.jsx)(fh.g.Provider, {
        value: bh,
        children: (0, Ih.jsx)(WB, {
          dbId: hh
        }, `${bh}|${hh}`)
      })
    }

    function WB(hh) {
      let {
        dbId: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), Vh = (0, fh.l)(), {
        userContext: Kh
      } = (0, nh.e)(), mh = (0, Hh.x)(bh, {
        refresh: !0
      }), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), Yh = (0, xh.useRef)(null), Qh = () => {
        Yh.current ??= Hh.f.prefetch(Kh)
      };
      (0, xh.useEffect)((() => () => {
        var hh;
        null === (hh = Yh.current) || void 0 === hh || hh.call(Yh)
      }), []);
      const Lh = void 0 === bh,
        ph = Lh || Vh,
        dh = "loaded" === mh.kind ? mh.status.tab : null,
        Jh = "loaded" === mh.kind && "monetiseOnboarding" === dh && null !== mh.status.agreement,
        Sh = "monetiseManage" === dh || "monetiseRevoked" === dh || Jh,
        ah = "monetiseManage" === dh || "monetiseRevoked" === dh && !ph,
        Nh = (0, th.K)(bh, ah),
        gh = (0, th.L)(bh, Sh),
        [Fh, zh] = (0, xh.useState)(null);
      null === Fh && "loading" !== gh.status && zh("loaded" === gh.status && gh.data.transactions.length > 0);
      const ch = (0, oh.k)(Rh.p),
        Dh = ch && !1 === Fh,
        jh = ch && ah && null === Fh,
        eh = Kh.playerHasRank("developer"),
        Gh = Lh && eh,
        yh = nb(Gh),
        {
          onProduct: rh
        } = Nh,
        {
          onReviewed: Ah
        } = yh,
        Eh = function(hh, bh) {
          const {
            userContext: Bh,
            isUserContextUpdating: Vh
          } = (0, nh.e)(), [kh, Oh] = (0, Uh.g)((async () => {
            const hh = await (0, th.u)(Bh, null);
            return {
              ...hh,
              games: Mh([], hh.items)
            }
          }), [Bh], hh && !Vh, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [vh, Zh] = Zb("creatorMonetise:queueFailed");
          return {
            state: kh,
            loadingMore: vh,
            loadMore: hh => {
              Zh((0, th.u)(Bh, hh).then((hh => {
                Oh((bh => ({
                  items: [...bh.items, ...hh.items],
                  cursor: hh.cursor,
                  games: Mh(bh.games, hh.items)
                })))
              })))
            },
            onProduct: (0, xh.useCallback)((hh => {
              Oh((bh => {
                const Bh = bh.items.flatMap((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku ? [bh] : (0, qh.m)(hh) ? [{
                  ...bh,
                  product: hh
                }] : []));
                return {
                  ...bh,
                  items: Bh
                }
              })), bh(hh)
            }), [Oh, bh]),
            onDeleted: (0, xh.useCallback)((hh => {
              Oh((bh => {
                const Bh = bh.items.filter((bh => bh.product.schematicId !== hh.schematicId || bh.product.sku !== hh.sku));
                return {
                  ...bh,
                  items: Bh
                }
              }))
            }), [Oh])
          }
        }(Gh, (0, xh.useCallback)((hh => {
          rh(hh), Ah()
        }), [rh, Ah])),
        [uh, hb] = (0, xh.useState)(!1);
      !uh && "loaded" === Eh.state.status && Eh.state.data.games.length > 0 && hb(!0);
      const bb = (0, Ih.jsxs)(Ih.Fragment, {
        children: [Vh && void 0 !== bh && (0, Ih.jsx)(fh.c, {
          name: "loaded" === mh.kind ? mh.status.name : null,
          exitTo: (0, Xh.c)(bh)
        }), !ph && eh && (0, Ih.jsx)(fh.h, {
          to: (0, Xh.c)(bh, !0)
        })]
      });
      if ("loading" === mh.kind || Gh && "loading" === Eh.state.status || jh) return (0, Ih.jsxs)("div", {
        className: "StudioPage",
        children: [bb, (0, Ih.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ih.jsx)(vh.c, {})
        })]
      });
      if ("error" === mh.kind) return (0, Ih.jsxs)("div", {
        className: "StudioPage",
        children: [bb, (0, Ih.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Bh("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: Bb
      } = mh, xb = ph && "monetiseManage" === Bb.tab ? Bb.agreement : null, Vb = {
        onPointerEnter: Qh,
        onPointerDown: Qh,
        onClick: () => {
          Qh(), Yh.current = null, ih(!0)
        }
      }, kb = (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(Oh.b, {
          name: "file-lines"
        }), Bh("creatorMonetise:agreementTitle")]
      }), Ob = (0, Ih.jsx)(nB, {
        load: Eh
      }), vb = ah && (0, Ih.jsx)(Ph, {
        owner: ph ? null : Bb,
        justAccepted: Lh && wh,
        state: Nh.state
      });
      return (0, Ih.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [bb, ah && (0, Ih.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Ih.jsx)("h1", {
            className: "StudioPageTitle",
            children: ph ? Bh("creatorMonetise:tab") : (0, Hh.q)(Bh, Bb)
          }), xb && !Vh && (0, Ih.jsx)(Zh.f, {
            ...Vb,
            children: kb
          }), xb && Vh && (0, Ih.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, Ih.jsx)(Zh.f, {
              disabled: !0,
              children: kb
            }), (0, Ih.jsx)("span", {
              className: "CreatorViewNote",
              children: Bh("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), Gh && (0, Ih.jsx)(sh, {}), Gh && uh && Ob, "monetiseOnboarding" === Bb.tab && (0, Ih.jsx)(ib, {
          status: Bb,
          isOwn: ph,
          onAccepted: () => {
            lh(!0)
          }
        }), "monetiseRevoked" === Bb.tab && ph && (0, Ih.jsx)(Th.c, {
          status: Bb
        }), Dh && vb, (Sh || "monetiseOnboarding" === Bb.tab && ph) && (0, Ih.jsx)(RB, {
          isOwn: ph,
          joined: Sh,
          state: gh
        }), !Dh && vb, Gh && !uh && Ob, Gh && (0, Ih.jsx)(Wb, {
          load: yh
        }), Ch && xb && (0, Ih.jsx)(Wh.b, {
          close: () => {
            ih(!1)
          },
          mode: {
            kind: "read",
            accepted: xb
          }
        })]
      })
    }
  },
  8547: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2260),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        children: bh,
        className: Bh,
        padDefaultFocus: Vh = !1,
        onScrolledToEnd: Zh
      } = hh;
      const Rh = (0, xh.useRef)(null),
        {
          after: nh
        } = (0, Oh.k)(Rh, "y");
      return (0, xh.useEffect)((() => {
        nh || null === Zh || void 0 === Zh || Zh()
      }), [nh, Zh]), (0, vh.jsx)("div", {
        ref: Rh,
        className: kh()("ScrollToEndText", Bh, {
          ScrollToEndTextMoreBelow: nh
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Vh || void 0,
        children: bh
      })
    }
  },
  10503: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      h: () => Oh
    });
    const xh = [{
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

    function Vh(hh) {
      let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof hh) {
        if (!Number.isFinite(hh)) return "0";
        if (Math.abs(hh) < 100) {
          const bh = hh < 0 ? "-" : "",
            Bh = Math.abs(hh);
          return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
        }
        bh = BigInt(Math.floor(hh))
      } else bh = hh;
      const Vh = bh < 0n ? -bh : bh,
        kh = bh < 0n ? "-" : "",
        Oh = Vh.toString();
      if (Oh.length <= Bh) return `${kh}${Oh}`;
      const vh = 3 * Math.floor((Oh.length - 1) / 3);
      if (vh < 3) return `${kh}${Oh}`;
      if (vh > 3 * xh.length) {
        const hh = Oh[0],
          bh = Oh.slice(1, 3).replace(/0+$/, "");
        return `${kh}${bh?`${hh}.${bh}`:hh}e${Oh.length-1}`
      }
      const {
        threshold: Zh,
        suffix: Rh
      } = xh[xh.length - vh / 3], nh = Vh / Zh, oh = Number(1000n * (Vh % Zh) / Zh), Wh = Number(nh) + oh / 1e3;
      let Th;
      return Th = Wh >= 100 ? Math.floor(Wh).toString() : Wh >= 10 ? Wh.toFixed(1).replace(/\.0$/, "") : Wh.toFixed(2).replace(/\.?0+$/, ""), `${kh}${Th}${Rh}`
    }
    const kh = xh.map((hh => {
      let {
        threshold: bh,
        suffix: Bh
      } = hh;
      return {
        threshold: Number(bh),
        suffix: Bh
      }
    })).filter((hh => {
      let {
        threshold: bh
      } = hh;
      return Number.isFinite(bh)
    }));

    function Oh(hh) {
      const bh = Math.abs(hh),
        Bh = hh < 0 ? "-" : "";
      for (const {
          threshold: xh,
          suffix: Vh
        }
        of kh)
        if (bh >= xh) {
          const hh = bh / xh;
          if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
          let kh;
          return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
        } return `${Bh}${bh}`
    }
  },
  10073: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => mh,
      D: () => lh,
      H: () => Kh,
      L: () => oh,
      P: () => Rh,
      Q: () => Th,
      d: () => Hh,
      e: () => vh,
      h: () => Oh,
      i: () => th,
      k: () => Wh,
      m: () => nh,
      q: () => kh,
      r: () => Vh,
      t: () => wh,
      v: () => Ch,
      w: () => fh
    });
    var xh = Bh(8471);
    const Vh = 2e3,
      kh = 2e4;

    function Oh(hh) {
      return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function vh(hh) {
      return hh.replace(/\$/g, "\\$")
    }
    const Zh = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Rh(hh, bh) {
      Zh.lastIndex = bh;
      const Bh = Zh.exec(hh);
      return Bh.index + Bh[0].length
    }

    function nh(hh) {
      return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
    }

    function oh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
      const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
        Vh = xh.filter((hh => hh < bh)),
        kh = xh.find((hh => hh >= Bh));
      return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
    }

    function Wh(hh, bh) {
      const Bh = hh.charCodeAt(bh - 1);
      return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
    }

    function Th(hh, bh) {
      return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
    }

    function Hh(hh) {
      return hh.charAt(0).toUpperCase() + hh.slice(1)
    }

    function th(hh) {
      return Math.round(hh).toLocaleString("en-US")
    }

    function fh(hh) {
      return hh.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((hh => "" !== hh))
    }
    const Xh = 3;

    function Kh(hh, bh) {
      return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
    }

    function mh(hh) {
      return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
    }

    function wh(hh) {
      return fh(hh.split(".").pop())
    }

    function lh(hh) {
      return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Ch(hh) {
      let bh = null;
      return () => {
        const Bh = bh ??= hh();
        return Bh.catch((() => {
          bh === Bh && (bh = null)
        })), Bh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);