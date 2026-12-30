export const id = 155;
export const ids = [155];
export const modules = {
  10355: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => FQ
    });
    Qm(8625);
    var am = Qm(54),
      Xm = Qm(2014),
      Om = Qm(1469),
      nm = Qm(1835),
      gm = Qm(1949),
      Ym = Qm(1934),
      cm = Qm(1391),
      Km = Qm(1394),
      ym = Qm(1136),
      em = Qm(10361),
      Fm = Qm(10365),
      bm = Qm(7984),
      Vm = Qm(10378),
      Dm = Qm(10316),
      um = Qm(10327),
      Pm = (Qm(10323), Qm(454)),
      tm = Qm(1518),
      Jm = Qm(715),
      Am = Qm(1994),
      Zm = Qm(7712),
      km = Qm(2007),
      om = Qm(8632),
      Sm = Qm(1523),
      Tm = Qm(2307),
      rm = Qm(6399),
      dm = Qm(3112),
      sm = Qm(1375);
    const Gm = 8,
      fm = "q";
    async function hm(mm, xm) {
      const Qm = await Am.b.getPublishedGamePreviews(mm, {
        searchQuery: xm,
        pageNumber: 1,
        pageSize: Gm,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, Pm.ub)(Qm.results)
    }

    function Um(mm) {
      var xm, Qm;
      let {
        game: am,
        opening: Xm,
        dimmed: Ym,
        failed: cm,
        onOpen: Km
      } = mm;
      const {
        t: ym
      } = (0, Om.A)();
      return (0, sm.jsxs)("li", {
        children: [(0, sm.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": Xm || Ym,
          "aria-busy": Xm,
          onClick: Km,
          children: [(0, sm.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, sm.jsx)(om.c, {
              game: am
            })
          }), (0, sm.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, sm.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: am.name
            }), (0, sm.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, sm.jsx)("span", {
                children: ym("studio:liveCcu", {
                  players: (0, Jm.E)(null !== (xm = am.ccu) && void 0 !== xm ? xm : 0)
                })
              }), (0, sm.jsxs)("span", {
                title: ym("general:favourites"),
                children: [(0, sm.jsx)(nm.d, {
                  name: "heart"
                }), " ", (0, Jm.E)(null !== (Qm = am.favourites) && void 0 !== Qm ? Qm : 0)]
              })]
            })]
          }), Xm ? (0, sm.jsx)(gm.c, {
            loaderType: "Secondary"
          }) : (0, sm.jsx)(nm.d, {
            name: "arrow-right"
          })]
        }), (0, sm.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: cm && ym("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function Nm(mm) {
      let {
        games: xm
      } = mm;
      const {
        userContext: Qm
      } = (0, Km.d)(), Xm = (0, km.useNavigatePreserveSearch)(), [Om, nm] = (0, am.useState)(null), [gm, Ym] = (0, am.useState)(null), cm = (0, dm.d)();
      return (0, sm.jsx)(sm.Fragment, {
        children: xm.map((mm => (0, sm.jsx)(Um, {
          game: mm,
          opening: Om === mm.schematicId,
          dimmed: null !== Om && Om !== mm.schematicId,
          failed: gm === mm.schematicId,
          onOpen: () => {
            (async mm => {
              if (null === Om) {
                nm(mm), Ym(null);
                try {
                  const {
                    ownerDbId: xm
                  } = await (0, Vm.g)(Qm, mm);
                  cm.current && Xm((0, um.c)(xm, !0))
                } catch (xm) {
                  console.error("Failed to open a game's creator", xm), cm.current && (nm(null), Ym(mm))
                }
              }
            })(mm.schematicId)
          }
        }, mm.schematicId)))
      })
    }
    const wm = (0, am.memo)((function(mm) {
      var xm;
      let {
        player: Qm,
        games: am
      } = mm;
      const {
        t: Xm
      } = (0, Om.A)(), gm = "fulfilled" === Qm.status ? Qm.value : null, Ym = "fulfilled" === am.status ? am.value : [], cm = null === gm && 0 === Ym.length, Km = "rejected" === Qm.status && "rejected" === am.status, ym = [cm && !Km ? (em = "rejected" === Qm.status, Fm = "rejected" === am.status, em ? "creatorMonetise:findNoGames" : Fm ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === Qm.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === am.status ? "creatorMonetise:findGamesFailed" : null];
      var em, Fm;
      return (0, sm.jsxs)(sm.Fragment, {
        children: [!cm && (0, sm.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== gm && (0, sm.jsx)("li", {
            children: (0, sm.jsxs)(km.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, um.c)(gm.dbId, !0),
              children: [(0, sm.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, sm.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (xm = gm.name) && void 0 !== xm ? xm : gm.dbId
                }), (0, sm.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: Xm("creatorMonetise:findPlayer")
                })]
              }), (0, sm.jsx)(nm.d, {
                name: "arrow-right"
              })]
            })
          }), (0, sm.jsx)(Nm, {
            games: Ym
          })]
        }), ym.map((mm => null !== mm && (0, sm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Xm(mm)
        }, mm)))]
      })
    }));

    function Im() {
      var mm, xm;
      const {
        t: Qm
      } = (0, Om.A)(), {
        userContext: Xm
      } = (0, Km.d)(), [gm, cm] = (0, Zm.p)(), ym = null !== (mm = null === (xm = gm.get(fm)) || void 0 === xm ? void 0 : xm.trim()) && void 0 !== mm ? mm : "", [em, Fm] = (0, am.useState)(ym), [Vm, Dm] = (0, am.useState)(!1), [um, Pm] = (0, am.useState)(null), Jm = (0, am.useRef)(0), Am = (0, am.useRef)(null), km = (0, am.useRef)(null), om = mm => {
        const xm = ++Jm.current;
        Dm(!0), async function(mm, xm) {
          const [Qm, am] = await Promise.allSettled([xm.length > tm.g ? null : (0, bm.l)(mm, xm), hm(mm, xm)]);
          for (const Xm of [Qm, am]) "rejected" === Xm.status && console.error("Failed to search for a creator", Xm.reason);
          return {
            player: Qm,
            games: am
          }
        }(Xm, mm).then((mm => {
          xm === Jm.current && (Pm({
            ...mm,
            search: xm
          }), Dm(!1))
        }))
      }, dm = () => {
        const mm = em.trim();
        mm !== ym ? cm((xm => {
          (0, Zm.j)(xm, fm, "" === mm ? null : mm)
        })) : "" === mm || Vm || om(mm)
      };
      return (0, am.useEffect)((() => {
        Fm(ym), null !== Am.current && (Am.current.value = ym), "" === ym ? (Jm.current++, Pm(null), Dm(!1)) : om(ym)
      }), [ym]), (0, rm.c)(km, Vm), (0, sm.jsxs)(Sm.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, sm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, sm.jsx)(nm.d, {
            name: "magnifying-glass"
          }), Qm("creatorMonetise:findTitle")]
        }), (0, sm.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, sm.jsx)(Tm.b, {
            domRef: Am,
            defaultValue: ym,
            placeholderText: Qm("creatorMonetise:findPlaceholder"),
            ariaLabel: Qm("creatorMonetise:findPlaceholder"),
            onValueChange: Fm,
            onEnter: dm,
            enterKeyHint: "search"
          }), (0, sm.jsx)(Ym.f, {
            disabled: "" === em.trim() && "" === ym,
            loading: Vm,
            onClick: dm,
            children: Qm("general:search")
          })]
        }), null !== um && (0, sm.jsx)("div", {
          ref: km,
          className: "StudioMonetiseFound",
          children: (0, sm.jsx)(wm, {
            player: um.player,
            games: um.games
          }, `${um.search}|${Vm}`)
        })]
      })
    }
    var Em = Qm(10392),
      Bm = Qm(2033),
      pm = Qm(10401),
      lm = Qm(10383),
      Mm = Qm(10607);
    const im = Em.m - 5;

    function Wm(mm) {
      let {
        canEdit: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), am = (0, Dm.p)(), Xm = (0, sm.jsxs)(sm.Fragment, {
        children: [Qm("creatorMonetise:noGamesLink"), (0, sm.jsx)(nm.d, {
          name: "arrow-right"
        })]
      });
      return (0, sm.jsxs)(Sm.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, sm.jsx)(nm.d, {
          name: "gamepad"
        }), (0, sm.jsx)("p", {
          children: Qm(xm ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), xm && am && (0, sm.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: Xm
        }), xm && !am && (0, sm.jsx)(km.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: Bm.z.myGames,
          children: Xm
        })]
      })
    }

    function jm(mm) {
      let {
        game: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), am = (0, Dm.p)(), Xm = xm.products.filter((mm => "membership" === mm.kind)).length, gm = xm.products.filter(Em.h).length, Ym = xm.products.filter(Mm.x).length;
      return (0, sm.jsx)("li", {
        children: (0, sm.jsxs)(km.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, um.f)(xm.schematicId, am),
          children: [(0, sm.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, sm.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: xm.published ? xm.name : Qm("creatorMonetise:gameDraft", {
                name: xm.name
              })
            }), (0, sm.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Qm("creatorMonetise:gameCounts", {
                products: xm.products.length - Xm,
                memberships: Xm
              }), Ym > 0 && (0, sm.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Qm("creatorMonetise:gameRejected", {
                  count: Ym
                })
              }), gm > 0 && (0, sm.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Qm("creatorMonetise:gameInReview", {
                  count: gm
                })
              })]
            })]
          }), (0, sm.jsx)(nm.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function qm(mm) {
      let {
        owner: xm,
        justAccepted: Qm,
        state: am
      } = mm;
      const {
        t: Xm
      } = (0, Om.A)(), Ym = null === xm, cm = "loaded" === am.status ? am.data : null, Km = null === cm ? 0 : (0, lm.b)(cm);
      return (0, sm.jsxs)(sm.Fragment, {
        children: [Qm && (0, sm.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, sm.jsx)(nm.d, {
            name: "circle-check"
          }), Xm("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === xm || void 0 === xm ? void 0 : xm.tab) && (0, sm.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, sm.jsx)(nm.d, {
            name: "ban"
          }), Xm("creatorMonetise:offForCreator")]
        }), "loading" === am.status && (0, sm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, sm.jsx)(gm.c, {})
        }), "error" === am.status && (0, sm.jsx)("div", {
          className: "StudioPageMessage",
          children: Xm("creatorMonetise:productsFailed")
        }), null !== cm && 0 === cm.length && (0, sm.jsx)(Wm, {
          canEdit: Ym
        }), null !== cm && cm.length > 0 && (0, sm.jsxs)(Sm.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, sm.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, sm.jsx)(nm.d, {
              name: "gamepad"
            }), Xm(Ym ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Ym && Km >= im && (0, sm.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, sm.jsx)(nm.d, {
              name: "hourglass"
            }), Xm("creatorMonetise:reviewCap", {
              ...pm.d,
              count: Km
            })]
          }), (0, sm.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: cm.map((mm => (0, sm.jsx)(jm, {
              game: mm
            }, mm.schematicId)))
          })]
        })]
      })
    }
    var zm = Qm(8555),
      Lm = Qm(10141),
      Cm = Qm(10612);

    function Rm(mm, xm) {
      const Qm = new Set(mm);
      for (const am of xm) Qm.add(am.product.schematicId);
      return [...Qm]
    }

    function Hm(mm) {
      let {
        items: xm,
        games: Qm
      } = mm;
      return Qm.flatMap((mm => {
        const Qm = xm.filter((xm => xm.product.schematicId === mm));
        return 0 === Qm.length ? [] : [{
          schematicId: mm,
          items: Qm
        }]
      }))
    }

    function mx(mm) {
      var xm;
      let {
        schematicId: Qm,
        items: am
      } = mm;
      return null !== (xm = am[0].gameName) && void 0 !== xm ? xm : Qm
    }

    function xx(mm) {
      let {
        items: xm,
        gamesWithMore: Qm,
        cursor: am
      } = mm;
      return {
        games: Hm({
          items: xm,
          games: Rm([], xm)
        }).map((mm => ({
          ...mm,
          more: Qm.includes(mm.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: am
      }
    }
    var Qx = Qm(10283),
      ax = Qm(10616),
      Xx = Qm(10648);

    function Ox() {}
    const nx = (0, am.memo)((function(mm) {
      var xm, Qm;
      let {
        game: am,
        counts: Xm,
        players: gm,
        assets: Ym,
        review: cm,
        footer: Km
      } = mm;
      const {
        t: ym
      } = (0, Om.A)(), {
        schematicId: em,
        items: Fm
      } = am, [{
        product: bm,
        ownerName: Vm
      }] = Fm, Dm = void 0 !== cm, Pm = (null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.sold) && void 0 !== xm ? xm : 0) > 0 || Fm.some((mm => "product" === mm.product.kind && null !== mm.product.live));
      return (0, sm.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, sm.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, sm.jsxs)(km.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, um.f)(em),
            children: [ym("creatorMonetise:queueOpen", {
              game: mx(am),
              creator: null !== Vm && void 0 !== Vm ? Vm : bm.ownerDbId
            }), (0, sm.jsx)(nm.d, {
              name: "arrow-right"
            })]
          }), (0, sm.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== gm && (0, sm.jsx)(Qx.e, {
              ccu: gm
            }), Pm && (0, sm.jsx)(Xx.c, {
              schematicId: em,
              name: mx(am),
              count: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.sold) && void 0 !== Qm ? Qm : null
            })]
          })]
        }), (0, sm.jsx)("ul", {
          className: "CreatorProductRows",
          children: Fm.map((mm => {
            var xm, Qm, am;
            const Om = null === Xm || void 0 === Xm ? void 0 : Xm.bySku.find((xm => {
              let {
                sku: Qm
              } = xm;
              return Qm === mm.product.sku
            }));
            return (0, sm.jsx)(ax.b, {
              product: mm.product,
              count: null === Xm ? null : null !== (xm = null === Om || void 0 === Om ? void 0 : Om.count) && void 0 !== xm ? xm : 0,
              assets: Ym,
              isDeveloper: Dm,
              onProduct: null !== (Qm = null === cm || void 0 === cm ? void 0 : cm.onProduct) && void 0 !== Qm ? Qm : Ox,
              onDeleted: null !== (am = null === cm || void 0 === cm ? void 0 : cm.onDeleted) && void 0 !== am ? am : Ox,
              inReviewQueue: Dm
            }, mm.product.sku)
          }))
        }), Km]
      })
    }));

    function gx(mm) {
      let {
        icon: xm,
        title: Qm,
        failed: am,
        empty: Xm,
        more: Om,
        status: cm,
        hasGames: Km,
        loadingMore: ym,
        onMore: em,
        children: Fm
      } = mm;
      return (0, sm.jsxs)(Sm.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, sm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, sm.jsx)(nm.d, {
            name: xm
          }), Qm]
        }), "loading" === cm && (0, sm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, sm.jsx)(gm.c, {})
        }), "error" === cm && (0, sm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: am
        }), "loaded" === cm && !Km && null === em && (0, sm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: Xm
        }), Km && (0, sm.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: Fm
        }), null !== em && (0, sm.jsx)(Ym.f, {
          className: "StudioMonetiseProductsMore",
          loading: ym,
          onClick: em,
          children: Om
        })]
      })
    }
    var Yx = Qm(1805);

    function vx(mm) {
      const [xm, Qm] = (0, am.useState)(!1);
      return [xm, (0, am.useCallback)((xm => {
        Qm(!0), xm.catch((xm => {
          console.error(`Failed to load more: ${mm}`, xm), Yx.NotificationProvider.showAlertPopup({
            title: mm
          })
        })).finally((() => {
          Qm(!1)
        }))
      }), [mm])]
    }
    const cx = 1500;

    function Kx(mm) {
      const {
        userContext: xm,
        isUserContextUpdating: Qm
      } = (0, Km.d)(), [Xm, Om] = (0, am.useState)(0), [nm, gm] = (0, am.useState)(0);
      (0, am.useEffect)((() => {
        const mm = setTimeout((() => {
          gm(Xm)
        }), cx);
        return () => {
          clearTimeout(mm)
        }
      }), [Xm]);
      const [Ym, cm] = (0, Lm.g)((async () => xx(await (0, Vm.w)(xm, null))), [xm, nm], mm && !Qm, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), ym = (0, am.useCallback)((async mm => {
        const Qm = await (0, Vm.w)(xm, mm);
        cm((xm => function(mm, xm, Qm) {
          if (mm.cursor !== xm) return mm;
          const {
            games: am,
            cursor: Xm
          } = xx(Qm);
          return {
            games: [...mm.games, ...am],
            cursor: Xm
          }
        }(xm, mm, Qm)))
      }), [xm, cm]), em = (0, am.useCallback)((async (mm, Qm) => {
        const am = await (0, Vm.w)(xm, Qm, mm);
        cm((xm => function(mm, xm, Qm, am) {
          const Xm = mm.games.flatMap((mm => {
            var Xm;
            if (mm.schematicId !== xm || (null === (Xm = mm.more) || void 0 === Xm ? void 0 : Xm.from) !== Qm) return [mm];
            const Om = null === Qm ? am.items : [...mm.items, ...am.items];
            return 0 === Om.length ? [] : [{
              schematicId: xm,
              items: Om,
              more: null === am.cursor ? null : {
                from: am.cursor
              }
            }]
          }));
          return {
            ...mm,
            games: Xm
          }
        }(xm, mm, Qm, am)))
      }), [xm, cm]), Fm = (0, am.useCallback)((() => {
        Om((mm => mm + 1))
      }), []);
      return (0, am.useMemo)((() => ({
        state: Ym,
        loadMoreGames: ym,
        loadMoreOfGame: em,
        onReviewed: Fm
      })), [Ym, ym, em, Fm])
    }
    const yx = (0, am.memo)((function(mm) {
        let {
          game: xm,
          counts: Qm,
          players: am,
          assets: Xm,
          loadMoreOfGame: nm
        } = mm;
        const {
          t: gm
        } = (0, Om.A)(), [cm, Km] = vx("creatorMonetise:onSaleFailed"), {
          schematicId: ym,
          more: em
        } = xm;
        return (0, sm.jsx)(nx, {
          game: xm,
          counts: Qm,
          players: am,
          assets: Xm,
          footer: null !== em && (0, sm.jsx)(Ym.f, {
            className: "StudioMonetiseProductsMore",
            loading: cm,
            onClick: () => {
              Km(nm(ym, em.from))
            },
            children: gm("creatorMonetise:onSaleMoreOfGame", {
              game: mx(xm)
            })
          })
        })
      })),
      ex = (0, am.memo)((function(mm) {
        let {
          load: {
            state: xm,
            loadMoreGames: Qm,
            loadMoreOfGame: am
          }
        } = mm;
        const {
          t: Xm
        } = (0, Om.A)(), nm = (0, zm.d)(), [gm, Ym] = vx("creatorMonetise:onSaleFailed"), cm = "loaded" === xm.status ? xm.data.games : [], Km = "loaded" === xm.status ? xm.data.cursor : null, ym = (0, Cm.g)(cm);
        return (0, sm.jsx)(gx, {
          icon: "store",
          title: Xm("creatorMonetise:onSaleTitle"),
          failed: Xm("creatorMonetise:onSaleFailed"),
          empty: Xm("creatorMonetise:onSaleEmpty"),
          more: Xm("creatorMonetise:onSaleMoreGames"),
          status: xm.status,
          hasGames: cm.length > 0,
          loadingMore: gm,
          onMore: null === Km ? null : () => {
            Ym(Qm(Km))
          },
          children: cm.map((mm => (0, sm.jsx)(yx, {
            game: mm,
            ...ym(mm.schematicId),
            assets: nm,
            loadMoreOfGame: am
          }, mm.schematicId)))
        })
      }));
    var Fx = Qm(1349),
      bx = Qm.n(Fx),
      Vx = Qm(1351),
      Dx = Qm(3032),
      ux = Qm(4998),
      Px = Qm(4073);
    const tx = [{
      id: "Products",
      icon: (0, sm.jsx)("img", {
        src: Px.b[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, sm.jsx)(ux.g, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function Jx() {
      const {
        t: mm
      } = (0, Om.A)(), {
        userContext: xm
      } = (0, Km.d)(), Qm = (0, Dm.p)(), am = xm.isLoggedIn();
      return (0, sm.jsx)(Ym._, {
        className: "StudioMonetiseFix",
        disabled: Qm,
        onClick: Qm ? void 0 : () => {
          am ? Vx.d.openAccountSettings() : (0, Dx.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: mm(am ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function Ax() {
      const {
        t: mm
      } = (0, Om.A)(), xm = (0, Dm.p)();
      return (0, sm.jsx)(Ym._, {
        className: "StudioMonetiseFix",
        disabled: xm,
        href: Bm.z.myGames,
        onClick: () => {
          (0, km.navigatePreserveSearch)(Bm.z.myGames)
        },
        children: mm("studio:myGames")
      })
    }

    function Zx(mm) {
      let {
        status: xm,
        isOwn: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)();
      return (0, sm.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: bm.g.map((mm => {
          const Xm = xm.requirements[mm];
          return (0, sm.jsxs)(Sm.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: bx()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Xm
            }),
            children: [(0, sm.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, sm.jsx)(nm.d, {
                name: Xm ? "check" : "xmark"
              })
            }), (0, sm.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, sm.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: am(`creatorMonetise:${mm}`)
              }), !Xm && (0, sm.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: am(`creatorMonetise:${mm}How`)
              })]
            }), !Xm && Qm && "accountLogin" === mm && (0, sm.jsx)(Jx, {}), !Xm && Qm && "creatorRank" === mm && (0, sm.jsx)(Ax, {})]
          }, mm)
        }))
      })
    }

    function kx(mm) {
      let {
        status: xm,
        isOwn: Qm,
        onAccepted: Xm
      } = mm;
      const {
        t: gm
      } = (0, Om.A)(), [cm, Km] = (0, am.useState)(!1), ym = null !== xm.agreement, Fm = (0, Dm.p)(), {
        unmetCount: Vm,
        canAccept: um
      } = (0, bm.q)(xm, Qm && !Fm), Pm = function(mm) {
        return 0 === mm ? null : 1 === mm ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Vm);
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsxs)(Sm.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, sm.jsx)(Ym.P, {}), (0, sm.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, sm.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, sm.jsx)(nm.d, {
                name: "sparkle"
              })
            }), (0, sm.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Qm ? gm("creatorMonetise:onboardingTitle") : (0, bm.n)(gm, xm)
            })]
          }), (0, sm.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: tx.map((mm => {
              let {
                id: xm,
                icon: Qm,
                titleKey: am,
                bodyKey: Xm
              } = mm;
              return (0, sm.jsxs)(Sm.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, sm.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Qm
                }), (0, sm.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: gm(am)
                }), (0, sm.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: gm(Xm)
                })]
              }, xm)
            }))
          }), Qm && ym && (0, sm.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: gm("creatorMonetise:reacceptLine")
          }), !ym && (Vm > 0 || !Qm) && (0, sm.jsx)(Zx, {
            status: xm,
            isOwn: Qm
          }), Qm && (0, sm.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, sm.jsxs)(Ym.l, {
              className: "StudioMonetiseAccept",
              disabled: !um,
              onClick: Fm ? void 0 : () => {
                Km(!0)
              },
              children: [(0, sm.jsx)(nm.d, {
                name: 0 === Vm ? bm.o.icon : "lock"
              }), gm(null !== Pm && void 0 !== Pm ? Pm : bm.o.labelKey)]
            })
          })]
        }), cm && (0, sm.jsx)(em.b, {
          close: () => {
            Km(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: Xm
          }
        })]
      })
    }
    var ox = Qm(1807),
      Sx = Qm(8695);
    const Tx = [{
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

    function rx() {
      const {
        t: mm
      } = (0, Om.A)(), [xm, Qm] = (0, am.useState)(!1), Xm = () => {
        Qm(!1)
      };
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": mm("creatorPayout:help"),
          onClick: () => {
            Qm(!0)
          },
          children: (0, sm.jsx)(nm.d, {
            name: "circle-question"
          })
        }), xm && (0, sm.jsx)(ox.i, {
          close: Xm,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: Xm
          },
          children: (0, sm.jsxs)(Sx.e, {
            className: "CreatorPayoutHelpBody",
            children: [(0, sm.jsx)("p", {
              children: mm("creatorPayout:helpIntro")
            }), (0, sm.jsx)("ul", {
              children: Tx.map((xm => {
                let {
                  icon: Qm,
                  key: am
                } = xm;
                return (0, sm.jsxs)("li", {
                  children: [(0, sm.jsx)(nm.d, {
                    name: Qm
                  }), mm(am)]
                }, am)
              }))
            }), (0, sm.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: mm("creatorPayout:helpYours")
            }), (0, sm.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: mm("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var dx = Qm(7848);
    const sx = 110.01100110011001,
      Gx = sx / .23,
      fx = 5.99;
    const hx = [50, 100, 150, 250, 500, 750, 1e3],
      Ux = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function Nx(mm) {
      const xm = hx.find((xm => xm > mm));
      if (void 0 !== xm) return xm;
      const {
        fromUsd: Qm,
        stepUsd: am
      } = Ux.reduce(((xm, Qm) => Qm.fromUsd <= mm ? Qm : xm));
      return Qm + (Math.floor((mm - Qm) / am) + 1) * am
    }

    function wx(mm) {
      return Math.round(mm * Gx)
    }

    function Ix(mm) {
      const xm = [];
      for (let Qm = Nx(0);; Qm = Nx(Qm)) {
        const am = wx(Qm),
          Xm = mm >= am;
        if (xm.push({
            payoutUsd: Qm,
            barSuperGems: am,
            reached: Xm
          }), !Xm) return xm
      }
    }
    var Ex = Qm(2651),
      Bx = Qm(10667);
    const px = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: Ix(0),
      transactions: []
    };

    function lx(mm, xm) {
      let {
        visible: Qm,
        fading: am
      } = xm;
      const {
        milestones: Xm,
        rolledOver: Om,
        barPosition: nm
      } = mm, gm = Xm.length - 1, Ym = Math.max(0, gm - (Qm - 1)), cm = 0 === Ym ? 0 : Xm[Ym - 1].payoutUsd, Km = 0 === Ym ? 0 : Xm[Ym - 1].barSuperGems, ym = Qm + am, em = [];
      for (let km = Ym, om = cm; em.length < ym; km++) {
        var Fm, bm;
        const mm = km < Xm.length ? Xm[km] : null;
        om = null !== (Fm = null === mm || void 0 === mm ? void 0 : mm.payoutUsd) && void 0 !== Fm ? Fm : Nx(om);
        const xm = km < gm ? "reached" : km === gm ? "next" : "ahead",
          am = Math.max(0, em.length + 1 - Qm);
        em.push({
          usd: om,
          barSuperGems: null !== (bm = null === mm || void 0 === mm ? void 0 : mm.barSuperGems) && void 0 !== bm ? bm : wx(om),
          state: xm,
          distance: am
        })
      }
      const Vm = mm => {
          let xm = Km;
          for (const [Qm, am] of em.entries()) {
            if (mm < am.barSuperGems) return (0, Ex.b)((Qm + (mm - xm) / (am.barSuperGems - xm)) / ym, 0, 1);
            xm = am.barSuperGems
          }
          return 1
        },
        Dm = Vm(nm),
        um = Math.min(Dm, Vm(Om)),
        Pm = Math.max(0, mm.superGems),
        tm = (Jm = mm.memberCoreDays, Math.round(Jm * fx * sx / 7));
      var Jm;
      const Am = Pm + tm === 0 ? 0 : tm / (Pm + tm),
        Zm = Dm - um;
      return {
        startUsd: cm,
        milestones: em,
        fadeFrom: Qm / ym,
        filled: Dm,
        fill: {
          rolledOver: um,
          superGems: Zm * (1 - Am),
          memberCores: Zm * Am
        },
        unlockedUsd: 0 === gm ? 0 : Xm[gm - 1].payoutUsd,
        nextUsd: Xm[gm].payoutUsd
      }
    }

    function Mx(mm) {
      return mm < 1e4 ? mm.toLocaleString() : (0, Bx.d)(mm)
    }
    var ix = Qm(10653),
      Wx = Qm(10626);

    function jx(mm) {
      let {
        line: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), am = function(mm) {
        return null !== mm.priceSuperGems && mm.barSuperGems < mm.priceSuperGems ? mm.priceSuperGems : null
      }(xm);
      return (0, sm.jsxs)("span", {
        className: bx()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== am && xm.barSuperGems <= 0
        }),
        children: [(0, sm.jsx)(ux.l, {}), null !== am && (0, sm.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: am.toLocaleString()
        }), xm.barSuperGems.toLocaleString(), null !== xm.reason && (0, sm.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Qm(`creatorPayout:reason_${xm.reason}`)
        })]
      })
    }

    function qx(mm, xm) {
      var Qm, am;
      switch (xm.kind) {
        case "adjustment":
          return null !== (Qm = xm.note) && void 0 !== Qm ? Qm : mm("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (am = xm.productName) && void 0 !== am ? am : xm.sku
      }
    }
    const zx = (0, am.memo)((function(mm) {
        var xm, Qm;
        let {
          line: am,
          isOwn: Xm
        } = mm;
        const {
          t: nm,
          selectedLanguage: gm
        } = (0, Om.A)(), Ym = (0, ix.b)(gm.code, null !== (xm = null === (Qm = am.purchase) || void 0 === Qm ? void 0 : Qm.at) && void 0 !== xm ? xm : am.at);
        return (0, sm.jsxs)(Sm.e, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, sm.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, sm.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: qx(nm, am)
            }), (0, sm.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== am.gameName || null !== am.purchase) && (0, sm.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== am.gameName && (0, sm.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: am.gameName
                }), null !== am.purchase && (0, sm.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, Wx.b)(nm, am.purchase.buyerName, am.purchase.byCreator, Xm)
                })]
              }), (0, sm.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Ym
              })]
            })]
          }), (0, sm.jsx)(jx, {
            line: am
          })]
        })
      })),
      Lx = 5,
      Cx = 10;

    function Rx(mm) {
      let {
        children: xm
      } = mm;
      return (0, sm.jsx)(sm.Fragment, {
        children: (0, dx.e)() && xm
      })
    }

    function Hx(mm, xm, Qm) {
      return (0, sm.jsx)(zx, {
        line: mm,
        isOwn: Qm
      }, xm)
    }

    function mQ(mm) {
      let {
        progress: xm,
        isOwn: Qm
      } = mm;
      const {
        t: Xm
      } = (0, Om.A)(), [gm, Ym] = (0, am.useState)(!1), {
        transactions: cm
      } = xm, Km = cm.slice(0, gm ? Cx : Lx);
      return (0, sm.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, sm.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: Xm(null === xm.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === cm.length && (0, sm.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: Xm("creatorPayout:salesNone")
        }), cm.length > 0 && (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [Km.map(((mm, xm) => Hx(mm, xm, Qm))), gm && (0, sm.jsx)(Rx, {
              children: cm.slice(Cx).map(((mm, xm) => Hx(mm, Cx + xm, Qm)))
            })]
          }), !gm && Km.length < cm.length && (0, sm.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, sm.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Ym(!0)
              },
              children: [Xm("creatorPayout:showMore", {
                count: cm.length - Km.length
              }), (0, sm.jsx)(nm.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const xQ = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function QQ(mm) {
      let {
        part: xm
      } = mm;
      return (0, sm.jsx)("span", {
        className: xQ[xm]
      })
    }
    var aQ = Qm(1955);
    const XQ = 4,
      OQ = {
        visible: 7,
        fading: 2
      },
      nQ = {
        visible: 3,
        fading: 1
      },
      gQ = 992;

    function YQ(mm, xm) {
      return (0, cm.o)(mm, xm) || (0, cm.k)(mm, xm) && mm < gQ
    }
    const vQ = (0, am.memo)((function(mm) {
      let {
        usd: xm,
        barSuperGems: Qm,
        state: Xm,
        leftPercent: gm,
        distance: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)(), Km = (0, am.useRef)(null), ym = "next" === Xm;
      return (0, aQ.c)(Km, ym), (0, sm.jsxs)("li", {
        ref: Km,
        className: bx()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Xm}`, Ym > 0 && `CreatorPayoutTrackMilestone_far${Ym}`),
        style: {
          left: `${gm}%`
        },
        children: [ym && (0, sm.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, sm.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: cm("creatorPayout:usd", {
            amount: Mx(xm)
          })
        }), (0, sm.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === Xm && (0, sm.jsx)(nm.d, {
            name: "check"
          })
        }), (0, sm.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, sm.jsx)(ux.l, {}), (0, Bx.d)(Qm)]
        })]
      })
    }));

    function cQ(mm) {
      let {
        track: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), {
        milestones: am,
        fill: Xm,
        filled: gm,
        startUsd: Ym,
        fadeFrom: cm,
        nextUsd: Km
      } = xm, ym = am.length, em = {
        transform: `translateX(${0===gm?"-100%":`max(${100*(gm-1)}%, -100% + ${XQ}px)`})`
      };
      return (0, sm.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, sm.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [gm > 0 && (0, sm.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*gm}%, ${XQ}px)`
            }
          }), (0, sm.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Qm("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * gm),
            "aria-valuetext": Qm("creatorPayout:progressNext", {
              amount: Km.toLocaleString()
            }),
            children: (0, sm.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: em,
              children: [Xm.rolledOver > 0 && (0, sm.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * Xm.rolledOver + "%"
                }
              }), Xm.memberCores > 0 && (0, sm.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * Xm.memberCores + "%"
                }
              }), Xm.superGems > 0 && (0, sm.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * Xm.superGems + "%"
                }
              })]
            })
          }), (0, sm.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: em,
            children: (0, sm.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, sm.jsx)(nm.d, {
                name: "person-running"
              })
            })
          }), (0, sm.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, sm.jsx)("li", {
              className: bx()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Ym > 0
              }),
              children: (0, sm.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Qm("creatorPayout:usd", {
                  amount: Mx(Ym)
                })
              })
            }), am.map(((mm, xm) => {
              let {
                usd: Qm,
                barSuperGems: am,
                state: Xm,
                distance: Om
              } = mm;
              return (0, sm.jsx)(vQ, {
                usd: Qm,
                barSuperGems: am,
                state: Xm,
                distance: Om,
                leftPercent: (xm + 1) / ym * 100
              }, Qm)
            }))]
          }), (0, sm.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * cm + "%"
            }
          })]
        })
      })
    }

    function KQ(mm) {
      let {
        progress: xm,
        joined: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)(), Xm = lx(xm, (0, ym.k)(YQ) ? nQ : OQ), {
        fill: gm,
        unlockedUsd: cm
      } = Xm;
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(cQ, {
          track: Xm
        }), Qm && (0, sm.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, sm.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [gm.rolledOver > 0 && (0, sm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, sm.jsx)(QQ, {
                part: "rolledOver"
              }), am("creatorPayout:legendRolledOver")]
            }), (0, sm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, sm.jsx)(QQ, {
                part: "gems"
              }), am(1 === xm.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: xm.superGems.toLocaleString()
              })]
            }), (0, sm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, sm.jsx)(QQ, {
                part: "cores"
              }), am(1 === xm.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: xm.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, sm.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, sm.jsxs)(Ym.l, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, sm.jsx)(nm.d, {
                name: "lock"
              }), cm > 0 ? am("creatorPayout:withdrawAmount", {
                amount: cm.toLocaleString()
              }) : am("creatorPayout:withdraw")]
            }), (0, sm.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, sm.jsx)(nm.d, {
                name: "calendar"
              }), am("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function yQ(mm) {
      let {
        isOwn: xm,
        joined: Qm,
        state: am
      } = mm;
      const {
        t: Xm
      } = (0, Om.A)();
      let Ym = px;
      return Qm && (Ym = "loaded" === am.status ? am.data : null), (0, sm.jsxs)(Sm.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, sm.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, sm.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, sm.jsx)(nm.d, {
              name: "coins"
            }), Xm(xm ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, sm.jsx)(rx, {})]
        }), (0, sm.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: Xm(Qm ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Qm && "loading" === am.status && (0, sm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, sm.jsx)(gm.c, {})
        }), Qm && "error" === am.status && (0, sm.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: Xm("creatorPayout:failedToLoad")
        }), null !== Ym && (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsx)(KQ, {
            progress: Ym,
            joined: Qm
          }), Qm && (0, sm.jsx)(mQ, {
            progress: Ym,
            isOwn: xm
          })]
        })]
      })
    }

    function eQ(mm) {
      var xm;
      let {
        load: {
          state: Qm,
          loadingMore: Xm,
          loadMore: nm,
          onProduct: gm,
          onDeleted: Ym
        }
      } = mm;
      const {
        t: cm
      } = (0, Om.A)(), Km = (0, zm.d)(), ym = "loaded" === Qm.status ? Qm.data : null, em = (0, am.useMemo)((() => null === ym ? [] : Hm(ym)), [ym]), Fm = (0, Cm.g)(em), bm = (0, am.useMemo)((() => ({
        onProduct: gm,
        onDeleted: Ym
      })), [gm, Ym]), Vm = null !== (xm = null === ym || void 0 === ym ? void 0 : ym.cursor) && void 0 !== xm ? xm : null;
      return (0, sm.jsx)(gx, {
        icon: "shield-halved",
        title: cm("creatorMonetise:queueTitle"),
        failed: cm("creatorMonetise:queueFailed"),
        empty: cm("creatorMonetise:queueEmpty"),
        more: cm("creatorMonetise:queueMore"),
        status: Qm.status,
        hasGames: em.length > 0,
        loadingMore: Xm,
        onMore: null === Vm ? null : () => {
          nm(Vm)
        },
        children: em.map((mm => (0, sm.jsx)(nx, {
          game: mm,
          ...Fm(mm.schematicId),
          assets: Km,
          review: bm
        }, mm.schematicId)))
      })
    }

    function FQ() {
      const {
        dbId: mm
      } = (0, Xm.C)(), xm = (0, Dm.l)() && void 0 !== mm;
      return (0, sm.jsx)(Dm.h.Provider, {
        value: xm,
        children: (0, sm.jsx)(bQ, {
          dbId: mm
        }, `${xm}|${mm}`)
      })
    }

    function bQ(mm) {
      let {
        dbId: xm
      } = mm;
      const {
        t: Qm
      } = (0, Om.A)(), Xm = (0, Dm.p)(), {
        userContext: Pm
      } = (0, Km.d)(), tm = (0, bm.s)(xm, {
        refresh: !0
      }), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), om = (0, am.useRef)(null), Sm = () => {
        om.current ??= bm.e.prefetch(Pm)
      };
      (0, am.useEffect)((() => () => {
        var mm;
        null === (mm = om.current) || void 0 === mm || mm.call(om)
      }), []);
      const Tm = void 0 === xm,
        rm = Tm || Xm,
        dm = "loaded" === tm.kind ? tm.status.tab : null,
        Gm = "loaded" === tm.kind && "monetiseOnboarding" === dm && null !== tm.status.agreement,
        fm = "monetiseManage" === dm || "monetiseRevoked" === dm || Gm,
        hm = "monetiseManage" === dm || "monetiseRevoked" === dm && !rm,
        Um = (0, Vm.J)(xm, hm),
        Nm = (0, Vm.K)(xm, fm),
        [wm, Bm] = (0, am.useState)(null);
      null === wm && "loading" !== Nm.status && Bm("loaded" === Nm.status && Nm.data.transactions.length > 0);
      const pm = (0, ym.k)(cm.u),
        lm = pm && !1 === wm,
        Mm = pm && hm && null === wm,
        im = Pm.playerHasRank("developer"),
        Wm = Tm && im,
        jm = Kx(Wm),
        {
          onProduct: zm
        } = Um,
        {
          onReviewed: Cm
        } = jm,
        Hm = function(mm, xm) {
          const {
            userContext: Qm,
            isUserContextUpdating: Xm
          } = (0, Km.d)(), [Om, nm] = (0, Lm.g)((async () => {
            const mm = await (0, Vm.t)(Qm, null);
            return {
              ...mm,
              games: Rm([], mm.items)
            }
          }), [Qm], mm && !Xm, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [gm, Ym] = vx("creatorMonetise:queueFailed");
          return {
            state: Om,
            loadingMore: gm,
            loadMore: mm => {
              Ym((0, Vm.t)(Qm, mm).then((mm => {
                nm((xm => ({
                  items: [...xm.items, ...mm.items],
                  cursor: mm.cursor,
                  games: Rm(xm.games, mm.items)
                })))
              })))
            },
            onProduct: (0, am.useCallback)((mm => {
              nm((xm => {
                const Qm = xm.items.flatMap((xm => xm.product.schematicId !== mm.schematicId || xm.product.sku !== mm.sku ? [xm] : (0, Em.h)(mm) ? [{
                  ...xm,
                  product: mm
                }] : []));
                return {
                  ...xm,
                  items: Qm
                }
              })), xm(mm)
            }), [nm, xm]),
            onDeleted: (0, am.useCallback)((mm => {
              nm((xm => {
                const Qm = xm.items.filter((xm => xm.product.schematicId !== mm.schematicId || xm.product.sku !== mm.sku));
                return {
                  ...xm,
                  items: Qm
                }
              }))
            }), [nm])
          }
        }(Wm, (0, am.useCallback)((mm => {
          zm(mm), Cm()
        }), [zm, Cm])),
        [mx, xx] = (0, am.useState)(!1);
      !mx && "loaded" === Hm.state.status && Hm.state.data.games.length > 0 && xx(!0);
      const Qx = (0, sm.jsxs)(sm.Fragment, {
        children: [Xm && void 0 !== xm && (0, sm.jsx)(Dm.d, {
          name: "loaded" === tm.kind ? tm.status.name : null,
          exitTo: (0, um.c)(xm)
        }), !rm && im && (0, sm.jsx)(Dm.j, {
          to: (0, um.c)(xm, !0)
        })]
      });
      if ("loading" === tm.kind || Wm && "loading" === Hm.state.status || Mm) return (0, sm.jsxs)("div", {
        className: "StudioPage",
        children: [Qx, (0, sm.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, sm.jsx)(gm.c, {})
        })]
      });
      if ("error" === tm.kind) return (0, sm.jsxs)("div", {
        className: "StudioPage",
        children: [Qx, (0, sm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Qm("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: ax
      } = tm, Xx = rm && "monetiseManage" === ax.tab ? ax.agreement : null, Ox = {
        onPointerEnter: Sm,
        onPointerDown: Sm,
        onClick: () => {
          Sm(), om.current = null, km(!0)
        }
      }, nx = (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(nm.d, {
          name: "file-lines"
        }), Qm("creatorMonetise:agreementTitle")]
      }), gx = (0, sm.jsx)(eQ, {
        load: Hm
      }), Yx = hm && (0, sm.jsx)(qm, {
        owner: rm ? null : ax,
        justAccepted: Tm && Jm,
        state: Um.state
      });
      return (0, sm.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Qx, hm && (0, sm.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, sm.jsx)("h1", {
            className: "StudioPageTitle",
            children: rm ? Qm("creatorMonetise:tab") : (0, bm.n)(Qm, ax)
          }), Xx && !Xm && (0, sm.jsx)(Ym.g, {
            ...Ox,
            children: nx
          }), Xx && Xm && (0, sm.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, sm.jsx)(Ym.g, {
              disabled: !0,
              children: nx
            }), (0, sm.jsx)("span", {
              className: "CreatorViewNote",
              children: Qm("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), Wm && (0, sm.jsx)(Im, {}), Wm && mx && gx, "monetiseOnboarding" === ax.tab && (0, sm.jsx)(kx, {
          status: ax,
          isOwn: rm,
          onAccepted: () => {
            Am(!0)
          }
        }), "monetiseRevoked" === ax.tab && rm && (0, sm.jsx)(Fm.d, {
          status: ax
        }), lm && Yx, (fm || "monetiseOnboarding" === ax.tab && rm) && (0, sm.jsx)(yQ, {
          isOwn: rm,
          joined: fm,
          state: Nm
        }), !lm && Yx, Wm && !mx && gx, Wm && (0, sm.jsx)(ex, {
          load: jm
        }), Zm && Xx && (0, sm.jsx)(em.b, {
          close: () => {
            km(!1)
          },
          mode: {
            kind: "read",
            accepted: Xx
          }
        })]
      })
    }
  },
  8695: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2325),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        children: xm,
        className: Qm,
        padDefaultFocus: Xm = !1,
        onScrolledToEnd: Ym
      } = mm;
      const cm = (0, am.useRef)(null),
        {
          after: Km
        } = (0, nm.i)(cm, "y");
      return (0, am.useEffect)((() => {
        Km || null === Ym || void 0 === Ym || Ym()
      }), [Km, Ym]), (0, gm.jsx)("div", {
        ref: cm,
        className: Om()("ScrollToEndText", Qm, {
          ScrollToEndTextMoreBelow: Km
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Xm || void 0,
        children: xm
      })
    }
  },
  10667: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      f: () => nm
    });
    const am = [{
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

    function Xm(mm) {
      let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const xm = mm < 0 ? "-" : "",
            Qm = Math.abs(mm);
          return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
        }
        xm = BigInt(Math.floor(mm))
      } else xm = mm;
      const Xm = xm < 0n ? -xm : xm,
        Om = xm < 0n ? "-" : "",
        nm = Xm.toString();
      if (nm.length <= Qm) return `${Om}${nm}`;
      const gm = 3 * Math.floor((nm.length - 1) / 3);
      if (gm < 3) return `${Om}${nm}`;
      if (gm > 3 * am.length) {
        const mm = nm[0],
          xm = nm.slice(1, 3).replace(/0+$/, "");
        return `${Om}${xm?`${mm}.${xm}`:mm}e${nm.length-1}`
      }
      const {
        threshold: Ym,
        suffix: cm
      } = am[am.length - gm / 3], Km = Xm / Ym, ym = Number(1000n * (Xm % Ym) / Ym), em = Number(Km) + ym / 1e3;
      let Fm;
      return Fm = em >= 100 ? Math.floor(em).toString() : em >= 10 ? em.toFixed(1).replace(/\.0$/, "") : em.toFixed(2).replace(/\.?0+$/, ""), `${Om}${Fm}${cm}`
    }
    const Om = am.map((mm => {
      let {
        threshold: xm,
        suffix: Qm
      } = mm;
      return {
        threshold: Number(xm),
        suffix: Qm
      }
    })).filter((mm => {
      let {
        threshold: xm
      } = mm;
      return Number.isFinite(xm)
    }));

    function nm(mm) {
      const xm = Math.abs(mm),
        Qm = mm < 0 ? "-" : "";
      for (const {
          threshold: am,
          suffix: Xm
        }
        of Om)
        if (xm >= am) {
          const mm = xm / am;
          if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
          let Om;
          return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
        } return `${Qm}${xm}`
    }
  },
  10163: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Zm,
      F: () => Dm,
      G: () => tm,
      J: () => Am,
      K: () => Pm,
      N: () => ym,
      P: () => cm,
      R: () => Fm,
      e: () => bm,
      f: () => gm,
      h: () => nm,
      j: () => Vm,
      n: () => em,
      p: () => Km,
      s: () => Om,
      w: () => Xm,
      x: () => Jm
    });
    var am = Qm(8612);
    const Xm = 2e3,
      Om = 2e4;

    function nm(mm) {
      return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function gm(mm) {
      return mm.replace(/\$/g, "\\$")
    }
    const Ym = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function cm(mm, xm) {
      Ym.lastIndex = xm;
      const Qm = Ym.exec(mm);
      return Qm.index + Qm[0].length
    }

    function Km(mm) {
      return (0, am.x)(mm, /\s+/g, (0, am.t)(".!?")).flatMap((mm => mm.split("\n")))
    }

    function ym(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
      const am = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
        Xm = am.filter((mm => mm < xm)),
        Om = am.find((mm => mm >= Qm));
      return [0 === Xm.length ? 0 : Xm.at(-1) + 1, void 0 === Om ? mm.length : Om + 1]
    }

    function em(mm, xm) {
      const Qm = mm.charCodeAt(xm - 1);
      return mm.slice(0, xm > 0 && xm < mm.length && Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
    }

    function Fm(mm, xm) {
      return `${xm}${mm.replace(/\\/g,"\\\\").split(xm).join(`\\${xm}`)}${xm}`
    }

    function bm(mm) {
      return mm.charAt(0).toUpperCase() + mm.slice(1)
    }

    function Vm(mm) {
      return Math.round(mm).toLocaleString("en-US")
    }

    function Dm(mm) {
      return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
    }
    const um = 3;

    function Pm(mm, xm) {
      return Dm(mm).filter((mm => mm.length >= um && !/\d/.test(mm))).map((mm => `${mm} ${xm}`))
    }

    function tm(mm) {
      return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(nm).join("[`:_\\s]+")
    }

    function Jm(mm) {
      return Dm(mm.split(".").pop())
    }

    function Am(mm) {
      return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Zm(mm) {
      let xm = null;
      return () => {
        const Qm = xm ??= mm();
        return Qm.catch((() => {
          xm === Qm && (xm = null)
        })), Qm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);