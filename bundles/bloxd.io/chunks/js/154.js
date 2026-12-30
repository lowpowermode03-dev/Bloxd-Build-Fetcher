export const id = 154;
export const ids = [154];
export const modules = {
  10392: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => bU
    });
    Um(8670);
    var dm = Um(50),
      xm = Um(2008),
      Am = Um(1471),
      Dm = Um(1844),
      Bm = Um(1957),
      Pm = Um(1946),
      Lm = Um(1373),
      Fm = Um(1376),
      hm = Um(1140),
      bm = Um(10395),
      am = Um(10400),
      km = Um(7965),
      Rm = Um(10412),
      lm = Um(10360),
      Im = Um(10369),
      Nm = (Um(10367), Um(483)),
      sm = Um(1533),
      pm = Um(780),
      Mm = Um(1988),
      Km = Um(7684),
      Qm = Um(1997),
      qm = Um(8672),
      cm = Um(1544),
      Xm = Um(2317),
      tm = Um(6311),
      jm = Um(3135),
      Zm = Um(1361);
    const Cm = 8,
      nm = "q";
    async function om(mm, Hm) {
      const Um = await Mm.d.getPublishedGamePreviews(mm, {
        searchQuery: Hm,
        pageNumber: 1,
        pageSize: Cm,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, Nm.tb)(Um.results)
    }

    function zm(mm) {
      var Hm, Um;
      let {
        game: dm,
        opening: xm,
        dimmed: Pm,
        failed: Lm,
        onOpen: Fm
      } = mm;
      const {
        t: hm
      } = (0, Am.I)();
      return (0, Zm.jsxs)("li", {
        children: [(0, Zm.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": xm || Pm,
          "aria-busy": xm,
          onClick: Fm,
          children: [(0, Zm.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, Zm.jsx)(qm.c, {
              game: dm
            })
          }), (0, Zm.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Zm.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: dm.name
            }), (0, Zm.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, Zm.jsx)("span", {
                children: hm("studio:liveCcu", {
                  players: (0, pm.K)(null !== (Hm = dm.ccu) && void 0 !== Hm ? Hm : 0)
                })
              }), (0, Zm.jsxs)("span", {
                title: hm("general:favourites"),
                children: [(0, Zm.jsx)(Dm.d, {
                  name: "heart"
                }), " ", (0, pm.K)(null !== (Um = dm.favourites) && void 0 !== Um ? Um : 0)]
              })]
            })]
          }), xm ? (0, Zm.jsx)(Bm.e, {
            loaderType: "Secondary"
          }) : (0, Zm.jsx)(Dm.d, {
            name: "arrow-right"
          })]
        }), (0, Zm.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: Lm && hm("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function Jm(mm) {
      let {
        games: Hm
      } = mm;
      const {
        userContext: Um
      } = (0, Fm.e)(), xm = (0, Qm.useNavigatePreserveSearch)(), [Am, Dm] = (0, dm.useState)(null), [Bm, Pm] = (0, dm.useState)(null), Lm = (0, jm.b)();
      return (0, Zm.jsx)(Zm.Fragment, {
        children: Hm.map((mm => (0, Zm.jsx)(zm, {
          game: mm,
          opening: Am === mm.schematicId,
          dimmed: null !== Am && Am !== mm.schematicId,
          failed: Bm === mm.schematicId,
          onOpen: () => {
            (async mm => {
              if (null === Am) {
                Dm(mm), Pm(null);
                try {
                  const {
                    ownerDbId: Hm
                  } = await (0, Rm.i)(Um, mm);
                  Lm.current && xm((0, Im.e)(Hm, !0))
                } catch (Hm) {
                  console.error("Failed to open a game's creator", Hm), Lm.current && (Dm(null), Pm(mm))
                }
              }
            })(mm.schematicId)
          }
        }, mm.schematicId)))
      })
    }
    const um = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        player: Um,
        games: dm
      } = mm;
      const {
        t: xm
      } = (0, Am.I)(), Bm = "fulfilled" === Um.status ? Um.value : null, Pm = "fulfilled" === dm.status ? dm.value : [], Lm = null === Bm && 0 === Pm.length, Fm = "rejected" === Um.status && "rejected" === dm.status, hm = [Lm && !Fm ? (bm = "rejected" === Um.status, am = "rejected" === dm.status, bm ? "creatorMonetise:findNoGames" : am ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === Um.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === dm.status ? "creatorMonetise:findGamesFailed" : null];
      var bm, am;
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [!Lm && (0, Zm.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== Bm && (0, Zm.jsx)("li", {
            children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, Im.e)(Bm.dbId, !0),
              children: [(0, Zm.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, Zm.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (Hm = Bm.name) && void 0 !== Hm ? Hm : Bm.dbId
                }), (0, Zm.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: xm("creatorMonetise:findPlayer")
                })]
              }), (0, Zm.jsx)(Dm.d, {
                name: "arrow-right"
              })]
            })
          }), (0, Zm.jsx)(Jm, {
            games: Pm
          })]
        }), hm.map((mm => null !== mm && (0, Zm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: xm(mm)
        }, mm)))]
      })
    }));

    function Tm() {
      var mm, Hm;
      const {
        t: Um
      } = (0, Am.I)(), {
        userContext: xm
      } = (0, Fm.e)(), [Bm, Lm] = (0, Km.n)(), hm = null !== (mm = null === (Hm = Bm.get(nm)) || void 0 === Hm ? void 0 : Hm.trim()) && void 0 !== mm ? mm : "", [bm, am] = (0, dm.useState)(hm), [Rm, lm] = (0, dm.useState)(!1), [Im, Nm] = (0, dm.useState)(null), pm = (0, dm.useRef)(0), Mm = (0, dm.useRef)(null), Qm = (0, dm.useRef)(null), qm = mm => {
        const Hm = ++pm.current;
        lm(!0), async function(mm, Hm) {
          const [Um, dm] = await Promise.allSettled([Hm.length > sm.h ? null : (0, km.n)(mm, Hm), om(mm, Hm)]);
          for (const xm of [Um, dm]) "rejected" === xm.status && console.error("Failed to search for a creator", xm.reason);
          return {
            player: Um,
            games: dm
          }
        }(xm, mm).then((mm => {
          Hm === pm.current && (Nm({
            ...mm,
            search: Hm
          }), lm(!1))
        }))
      }, jm = () => {
        const mm = bm.trim();
        mm !== hm ? Lm((Hm => {
          (0, Km.j)(Hm, nm, "" === mm ? null : mm)
        })) : "" === mm || Rm || qm(mm)
      };
      return (0, dm.useEffect)((() => {
        am(hm), null !== Mm.current && (Mm.current.value = hm), "" === hm ? (pm.current++, Nm(null), lm(!1)) : qm(hm)
      }), [hm]), (0, tm.e)(Qm, Rm), (0, Zm.jsxs)(cm.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, Zm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Zm.jsx)(Dm.d, {
            name: "magnifying-glass"
          }), Um("creatorMonetise:findTitle")]
        }), (0, Zm.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, Zm.jsx)(Xm.b, {
            domRef: Mm,
            defaultValue: hm,
            placeholderText: Um("creatorMonetise:findPlaceholder"),
            ariaLabel: Um("creatorMonetise:findPlaceholder"),
            onValueChange: am,
            onEnter: jm,
            enterKeyHint: "search"
          }), (0, Zm.jsx)(Pm.d, {
            disabled: "" === bm.trim() && "" === hm,
            loading: Rm,
            onClick: jm,
            children: Um("general:search")
          })]
        }), null !== Im && (0, Zm.jsx)("div", {
          ref: Qm,
          className: "StudioMonetiseFound",
          children: (0, Zm.jsx)(um, {
            player: Im.player,
            games: Im.games
          }, `${Im.search}|${Rm}`)
        })]
      })
    }
    var em = Um(10429),
      Sm = Um(2028),
      rm = Um(10436),
      gm = Um(10420),
      ym = Um(10622);
    const Em = em.i - 5;

    function Vm(mm) {
      let {
        canEdit: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), dm = (0, lm.k)(), xm = (0, Zm.jsxs)(Zm.Fragment, {
        children: [Um("creatorMonetise:noGamesLink"), (0, Zm.jsx)(Dm.d, {
          name: "arrow-right"
        })]
      });
      return (0, Zm.jsxs)(cm.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, Zm.jsx)(Dm.d, {
          name: "gamepad"
        }), (0, Zm.jsx)("p", {
          children: Um(Hm ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), Hm && dm && (0, Zm.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: xm
        }), Hm && !dm && (0, Zm.jsx)(Qm.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: Sm.A.myGames,
          children: xm
        })]
      })
    }

    function Wm(mm) {
      let {
        game: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), dm = (0, lm.k)(), xm = Hm.products.filter((mm => "membership" === mm.kind)).length, Bm = Hm.products.filter(em.g).length, Pm = Hm.products.filter(ym.r).length;
      return (0, Zm.jsx)("li", {
        children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Im.g)(Hm.schematicId, dm),
          children: [(0, Zm.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Zm.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: Hm.published ? Hm.name : Um("creatorMonetise:gameDraft", {
                name: Hm.name
              })
            }), (0, Zm.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Um("creatorMonetise:gameCounts", {
                products: Hm.products.length - xm,
                memberships: xm
              }), Pm > 0 && (0, Zm.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: Um("creatorMonetise:gameRejected", {
                  count: Pm
                })
              }), Bm > 0 && (0, Zm.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Um("creatorMonetise:gameInReview", {
                  count: Bm
                })
              })]
            })]
          }), (0, Zm.jsx)(Dm.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function Om(mm) {
      let {
        owner: Hm,
        justAccepted: Um,
        state: dm
      } = mm;
      const {
        t: xm
      } = (0, Am.I)(), Pm = null === Hm, Lm = "loaded" === dm.status ? dm.data : null, Fm = null === Lm ? 0 : (0, gm.b)(Lm);
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [Um && (0, Zm.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, Zm.jsx)(Dm.d, {
            name: "circle-check"
          }), xm("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === Hm || void 0 === Hm ? void 0 : Hm.tab) && (0, Zm.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Zm.jsx)(Dm.d, {
            name: "ban"
          }), xm("creatorMonetise:offForCreator")]
        }), "loading" === dm.status && (0, Zm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Zm.jsx)(Bm.e, {})
        }), "error" === dm.status && (0, Zm.jsx)("div", {
          className: "StudioPageMessage",
          children: xm("creatorMonetise:productsFailed")
        }), null !== Lm && 0 === Lm.length && (0, Zm.jsx)(Vm, {
          canEdit: Pm
        }), null !== Lm && Lm.length > 0 && (0, Zm.jsxs)(cm.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, Zm.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Zm.jsx)(Dm.d, {
              name: "gamepad"
            }), xm(Pm ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Pm && Fm >= Em && (0, Zm.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, Zm.jsx)(Dm.d, {
              name: "hourglass"
            }), xm("creatorMonetise:reviewCap", {
              ...rm.h,
              count: Fm
            })]
          }), (0, Zm.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: Lm.map((mm => (0, Zm.jsx)(Wm, {
              game: mm
            }, mm.schematicId)))
          })]
        })]
      })
    }
    var fm = Um(8595),
      Gm = Um(10218),
      wm = Um(10626);

    function Ym(mm, Hm) {
      const Um = new Set(mm);
      for (const dm of Hm) Um.add(dm.product.schematicId);
      return [...Um]
    }

    function im(mm) {
      let {
        items: Hm,
        games: Um
      } = mm;
      return Um.flatMap((mm => {
        const Um = Hm.filter((Hm => Hm.product.schematicId === mm));
        return 0 === Um.length ? [] : [{
          schematicId: mm,
          items: Um
        }]
      }))
    }

    function mH(mm) {
      var Hm;
      let {
        schematicId: Um,
        items: dm
      } = mm;
      return null !== (Hm = dm[0].gameName) && void 0 !== Hm ? Hm : Um
    }

    function HH(mm) {
      let {
        items: Hm,
        gamesWithMore: Um,
        cursor: dm
      } = mm;
      return {
        games: im({
          items: Hm,
          games: Ym([], Hm)
        }).map((mm => ({
          ...mm,
          more: Um.includes(mm.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: dm
      }
    }
    var UH = Um(10325),
      dH = Um(10630),
      xH = Um(10672);

    function AH() {}
    const DH = (0, dm.memo)((function(mm) {
      var Hm, Um;
      let {
        game: dm,
        counts: xm,
        players: Bm,
        assets: Pm,
        review: Lm,
        footer: Fm
      } = mm;
      const {
        t: hm
      } = (0, Am.I)(), {
        schematicId: bm,
        items: am
      } = dm, [{
        product: km,
        ownerName: Rm
      }] = am, lm = void 0 !== Lm, Nm = (null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.sold) && void 0 !== Hm ? Hm : 0) > 0 || am.some((mm => "product" === mm.product.kind && null !== mm.product.live));
      return (0, Zm.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, Zm.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, Zm.jsxs)(Qm.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, Im.g)(bm),
            children: [hm("creatorMonetise:queueOpen", {
              game: mH(dm),
              creator: null !== Rm && void 0 !== Rm ? Rm : km.ownerDbId
            }), (0, Zm.jsx)(Dm.d, {
              name: "arrow-right"
            })]
          }), (0, Zm.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== Bm && (0, Zm.jsx)(UH.d, {
              ccu: Bm
            }), Nm && (0, Zm.jsx)(xH.e, {
              schematicId: bm,
              name: mH(dm),
              count: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.sold) && void 0 !== Um ? Um : null
            })]
          })]
        }), (0, Zm.jsx)("ul", {
          className: "CreatorProductRows",
          children: am.map((mm => {
            var Hm, Um, dm;
            const Am = null === xm || void 0 === xm ? void 0 : xm.bySku.find((Hm => {
              let {
                sku: Um
              } = Hm;
              return Um === mm.product.sku
            }));
            return (0, Zm.jsx)(dH.d, {
              product: mm.product,
              count: null === xm ? null : null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.count) && void 0 !== Hm ? Hm : 0,
              assets: Pm,
              isDeveloper: lm,
              onProduct: null !== (Um = null === Lm || void 0 === Lm ? void 0 : Lm.onProduct) && void 0 !== Um ? Um : AH,
              onDeleted: null !== (dm = null === Lm || void 0 === Lm ? void 0 : Lm.onDeleted) && void 0 !== dm ? dm : AH,
              inReviewQueue: lm
            }, mm.product.sku)
          }))
        }), Fm]
      })
    }));

    function BH(mm) {
      let {
        icon: Hm,
        title: Um,
        failed: dm,
        empty: xm,
        more: Am,
        status: Lm,
        hasGames: Fm,
        loadingMore: hm,
        onMore: bm,
        children: am
      } = mm;
      return (0, Zm.jsxs)(cm.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, Zm.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Zm.jsx)(Dm.d, {
            name: Hm
          }), Um]
        }), "loading" === Lm && (0, Zm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Zm.jsx)(Bm.e, {})
        }), "error" === Lm && (0, Zm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: dm
        }), "loaded" === Lm && !Fm && null === bm && (0, Zm.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: xm
        }), Fm && (0, Zm.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: am
        }), null !== bm && (0, Zm.jsx)(Pm.d, {
          className: "StudioMonetiseProductsMore",
          loading: hm,
          onClick: bm,
          children: Am
        })]
      })
    }
    var PH = Um(1814);

    function LH(mm) {
      const [Hm, Um] = (0, dm.useState)(!1);
      return [Hm, (0, dm.useCallback)((Hm => {
        Um(!0), Hm.catch((Hm => {
          console.error(`Failed to load more: ${mm}`, Hm), PH.NotificationProvider.showAlertPopup({
            title: mm
          })
        })).finally((() => {
          Um(!1)
        }))
      }), [mm])]
    }
    const FH = 1500;

    function hH(mm) {
      const {
        userContext: Hm,
        isUserContextUpdating: Um
      } = (0, Fm.e)(), [xm, Am] = (0, dm.useState)(0), [Dm, Bm] = (0, dm.useState)(0);
      (0, dm.useEffect)((() => {
        const mm = setTimeout((() => {
          Bm(xm)
        }), FH);
        return () => {
          clearTimeout(mm)
        }
      }), [xm]);
      const [Pm, Lm] = (0, Gm.j)((async () => HH(await (0, Rm.u)(Hm, null))), [Hm, Dm], mm && !Um, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), hm = (0, dm.useCallback)((async mm => {
        const Um = await (0, Rm.u)(Hm, mm);
        Lm((Hm => function(mm, Hm, Um) {
          if (mm.cursor !== Hm) return mm;
          const {
            games: dm,
            cursor: xm
          } = HH(Um);
          return {
            games: [...mm.games, ...dm],
            cursor: xm
          }
        }(Hm, mm, Um)))
      }), [Hm, Lm]), bm = (0, dm.useCallback)((async (mm, Um) => {
        const dm = await (0, Rm.u)(Hm, Um, mm);
        Lm((Hm => function(mm, Hm, Um, dm) {
          const xm = mm.games.flatMap((mm => {
            var xm;
            if (mm.schematicId !== Hm || (null === (xm = mm.more) || void 0 === xm ? void 0 : xm.from) !== Um) return [mm];
            const Am = null === Um ? dm.items : [...mm.items, ...dm.items];
            return 0 === Am.length ? [] : [{
              schematicId: Hm,
              items: Am,
              more: null === dm.cursor ? null : {
                from: dm.cursor
              }
            }]
          }));
          return {
            ...mm,
            games: xm
          }
        }(Hm, mm, Um, dm)))
      }), [Hm, Lm]), am = (0, dm.useCallback)((() => {
        Am((mm => mm + 1))
      }), []);
      return (0, dm.useMemo)((() => ({
        state: Pm,
        loadMoreGames: hm,
        loadMoreOfGame: bm,
        onReviewed: am
      })), [Pm, hm, bm, am])
    }
    const bH = (0, dm.memo)((function(mm) {
        let {
          game: Hm,
          counts: Um,
          players: dm,
          assets: xm,
          loadMoreOfGame: Dm
        } = mm;
        const {
          t: Bm
        } = (0, Am.I)(), [Lm, Fm] = LH("creatorMonetise:onSaleFailed"), {
          schematicId: hm,
          more: bm
        } = Hm;
        return (0, Zm.jsx)(DH, {
          game: Hm,
          counts: Um,
          players: dm,
          assets: xm,
          footer: null !== bm && (0, Zm.jsx)(Pm.d, {
            className: "StudioMonetiseProductsMore",
            loading: Lm,
            onClick: () => {
              Fm(Dm(hm, bm.from))
            },
            children: Bm("creatorMonetise:onSaleMoreOfGame", {
              game: mH(Hm)
            })
          })
        })
      })),
      aH = (0, dm.memo)((function(mm) {
        let {
          load: {
            state: Hm,
            loadMoreGames: Um,
            loadMoreOfGame: dm
          }
        } = mm;
        const {
          t: xm
        } = (0, Am.I)(), Dm = (0, fm.d)(), [Bm, Pm] = LH("creatorMonetise:onSaleFailed"), Lm = "loaded" === Hm.status ? Hm.data.games : [], Fm = "loaded" === Hm.status ? Hm.data.cursor : null, hm = (0, wm.g)(Lm);
        return (0, Zm.jsx)(BH, {
          icon: "store",
          title: xm("creatorMonetise:onSaleTitle"),
          failed: xm("creatorMonetise:onSaleFailed"),
          empty: xm("creatorMonetise:onSaleEmpty"),
          more: xm("creatorMonetise:onSaleMoreGames"),
          status: Hm.status,
          hasGames: Lm.length > 0,
          loadingMore: Bm,
          onMore: null === Fm ? null : () => {
            Pm(Um(Fm))
          },
          children: Lm.map((mm => (0, Zm.jsx)(bH, {
            game: mm,
            ...hm(mm.schematicId),
            assets: Dm,
            loadMoreOfGame: dm
          }, mm.schematicId)))
        })
      }));
    var kH = Um(1319),
      RH = Um.n(kH),
      lH = Um(1321),
      IH = Um(3067),
      NH = Um(4911),
      sH = Um(4058);
    const pH = [{
      id: "Products",
      icon: (0, Zm.jsx)("img", {
        src: sH.d[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, Zm.jsx)(NH.c, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function MH() {
      const {
        t: mm
      } = (0, Am.I)(), {
        userContext: Hm
      } = (0, Fm.e)(), Um = (0, lm.k)(), dm = Hm.isLoggedIn();
      return (0, Zm.jsx)(Pm.X, {
        className: "StudioMonetiseFix",
        disabled: Um,
        onClick: Um ? void 0 : () => {
          dm ? lH.d.openAccountSettings() : (0, IH.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: mm(dm ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function KH() {
      const {
        t: mm
      } = (0, Am.I)(), Hm = (0, lm.k)();
      return (0, Zm.jsx)(Pm.X, {
        className: "StudioMonetiseFix",
        disabled: Hm,
        href: Sm.A.myGames,
        onClick: () => {
          (0, Qm.navigatePreserveSearch)(Sm.A.myGames)
        },
        children: mm("studio:myGames")
      })
    }

    function QH(mm) {
      let {
        status: Hm,
        isOwn: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)();
      return (0, Zm.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: km.h.map((mm => {
          const xm = Hm.requirements[mm];
          return (0, Zm.jsxs)(cm.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: RH()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: xm
            }),
            children: [(0, Zm.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, Zm.jsx)(Dm.d, {
                name: xm ? "check" : "xmark"
              })
            }), (0, Zm.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, Zm.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: dm(`creatorMonetise:${mm}`)
              }), !xm && (0, Zm.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: dm(`creatorMonetise:${mm}How`)
              })]
            }), !xm && Um && "accountLogin" === mm && (0, Zm.jsx)(MH, {}), !xm && Um && "creatorRank" === mm && (0, Zm.jsx)(KH, {})]
          }, mm)
        }))
      })
    }

    function qH(mm) {
      let {
        status: Hm,
        isOwn: Um,
        onAccepted: xm
      } = mm;
      const {
        t: Bm
      } = (0, Am.I)(), [Lm, Fm] = (0, dm.useState)(!1), hm = null !== Hm.agreement, am = (0, lm.k)(), {
        unmetCount: Rm,
        canAccept: Im
      } = (0, km.w)(Hm, Um && !am), Nm = function(mm) {
        return 0 === mm ? null : 1 === mm ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(Rm);
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsxs)(cm.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, Zm.jsx)(Pm.G, {}), (0, Zm.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, Zm.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, Zm.jsx)(Dm.d, {
                name: "sparkle"
              })
            }), (0, Zm.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Um ? Bm("creatorMonetise:onboardingTitle") : (0, km.q)(Bm, Hm)
            })]
          }), (0, Zm.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: pH.map((mm => {
              let {
                id: Hm,
                icon: Um,
                titleKey: dm,
                bodyKey: xm
              } = mm;
              return (0, Zm.jsxs)(cm.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, Zm.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Um
                }), (0, Zm.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: Bm(dm)
                }), (0, Zm.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: Bm(xm)
                })]
              }, Hm)
            }))
          }), Um && hm && (0, Zm.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: Bm("creatorMonetise:reacceptLine")
          }), !hm && (Rm > 0 || !Um) && (0, Zm.jsx)(QH, {
            status: Hm,
            isOwn: Um
          }), Um && (0, Zm.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, Zm.jsxs)(Pm.h, {
              className: "StudioMonetiseAccept",
              disabled: !Im,
              onClick: am ? void 0 : () => {
                Fm(!0)
              },
              children: [(0, Zm.jsx)(Dm.d, {
                name: 0 === Rm ? km.t.icon : "lock"
              }), Bm(null !== Nm && void 0 !== Nm ? Nm : km.t.labelKey)]
            })
          })]
        }), Lm && (0, Zm.jsx)(bm.b, {
          close: () => {
            Fm(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: xm
          }
        })]
      })
    }
    var cH = Um(1820),
      vH = Um(8749);
    const XH = [{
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

    function tH() {
      const {
        t: mm
      } = (0, Am.I)(), [Hm, Um] = (0, dm.useState)(!1), xm = () => {
        Um(!1)
      };
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": mm("creatorPayout:help"),
          onClick: () => {
            Um(!0)
          },
          children: (0, Zm.jsx)(Dm.d, {
            name: "circle-question"
          })
        }), Hm && (0, Zm.jsx)(cH.k, {
          close: xm,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: xm
          },
          children: (0, Zm.jsxs)(vH.b, {
            className: "CreatorPayoutHelpBody",
            children: [(0, Zm.jsx)("p", {
              children: mm("creatorPayout:helpIntro")
            }), (0, Zm.jsx)("ul", {
              children: XH.map((Hm => {
                let {
                  icon: Um,
                  key: dm
                } = Hm;
                return (0, Zm.jsxs)("li", {
                  children: [(0, Zm.jsx)(Dm.d, {
                    name: Um
                  }), mm(dm)]
                }, dm)
              }))
            }), (0, Zm.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: mm("creatorPayout:helpYours")
            }), (0, Zm.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: mm("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var jH = Um(7834);
    const ZH = 110.01100110011001,
      CH = ZH / .23,
      nH = 5.99;
    const oH = [50, 100, 150, 250, 500, 750, 1e3],
      zH = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function JH(mm) {
      const Hm = oH.find((Hm => Hm > mm));
      if (void 0 !== Hm) return Hm;
      const {
        fromUsd: Um,
        stepUsd: dm
      } = zH.reduce(((Hm, Um) => Um.fromUsd <= mm ? Um : Hm));
      return Um + (Math.floor((mm - Um) / dm) + 1) * dm
    }

    function uH(mm) {
      return Math.round(mm * CH)
    }

    function TH(mm) {
      const Hm = [];
      for (let Um = JH(0);; Um = JH(Um)) {
        const dm = uH(Um),
          xm = mm >= dm;
        if (Hm.push({
            payoutUsd: Um,
            barSuperGems: dm,
            reached: xm
          }), !xm) return Hm
      }
    }
    var eH = Um(2658),
      SH = Um(10687);
    const rH = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: TH(0),
      transactions: []
    };

    function gH(mm, Hm) {
      let {
        visible: Um,
        fading: dm
      } = Hm;
      const {
        milestones: xm,
        rolledOver: Am,
        barPosition: Dm
      } = mm, Bm = xm.length - 1, Pm = Math.max(0, Bm - (Um - 1)), Lm = 0 === Pm ? 0 : xm[Pm - 1].payoutUsd, Fm = 0 === Pm ? 0 : xm[Pm - 1].barSuperGems, hm = Um + dm, bm = [];
      for (let Qm = Pm, qm = Lm; bm.length < hm; Qm++) {
        var am, km;
        const mm = Qm < xm.length ? xm[Qm] : null;
        qm = null !== (am = null === mm || void 0 === mm ? void 0 : mm.payoutUsd) && void 0 !== am ? am : JH(qm);
        const Hm = Qm < Bm ? "reached" : Qm === Bm ? "next" : "ahead",
          dm = Math.max(0, bm.length + 1 - Um);
        bm.push({
          usd: qm,
          barSuperGems: null !== (km = null === mm || void 0 === mm ? void 0 : mm.barSuperGems) && void 0 !== km ? km : uH(qm),
          state: Hm,
          distance: dm
        })
      }
      const Rm = mm => {
          let Hm = Fm;
          for (const [Um, dm] of bm.entries()) {
            if (mm < dm.barSuperGems) return (0, eH.c)((Um + (mm - Hm) / (dm.barSuperGems - Hm)) / hm, 0, 1);
            Hm = dm.barSuperGems
          }
          return 1
        },
        lm = Rm(Dm),
        Im = Math.min(lm, Rm(Am)),
        Nm = Math.max(0, mm.superGems),
        sm = (pm = mm.memberCoreDays, Math.round(pm * nH * ZH / 7));
      var pm;
      const Mm = Nm + sm === 0 ? 0 : sm / (Nm + sm),
        Km = lm - Im;
      return {
        startUsd: Lm,
        milestones: bm,
        fadeFrom: Um / hm,
        filled: lm,
        fill: {
          rolledOver: Im,
          superGems: Km * (1 - Mm),
          memberCores: Km * Mm
        },
        unlockedUsd: 0 === Bm ? 0 : xm[Bm - 1].payoutUsd,
        nextUsd: xm[Bm].payoutUsd
      }
    }

    function yH(mm) {
      return mm < 1e4 ? mm.toLocaleString() : (0, SH.c)(mm)
    }
    var EH = Um(10678),
      VH = Um(10646);

    function WH(mm) {
      let {
        line: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), dm = function(mm) {
        return null !== mm.priceSuperGems && mm.barSuperGems < mm.priceSuperGems ? mm.priceSuperGems : null
      }(Hm);
      return (0, Zm.jsxs)("span", {
        className: RH()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== dm && Hm.barSuperGems <= 0
        }),
        children: [(0, Zm.jsx)(NH.g, {}), null !== dm && (0, Zm.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: dm.toLocaleString()
        }), Hm.barSuperGems.toLocaleString(), null !== Hm.reason && (0, Zm.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: Um(`creatorPayout:reason_${Hm.reason}`)
        })]
      })
    }

    function OH(mm, Hm) {
      var Um, dm;
      switch (Hm.kind) {
        case "adjustment":
          return null !== (Um = Hm.note) && void 0 !== Um ? Um : mm("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (dm = Hm.productName) && void 0 !== dm ? dm : Hm.sku
      }
    }
    const fH = (0, dm.memo)((function(mm) {
        var Hm, Um;
        let {
          line: dm,
          isOwn: xm
        } = mm;
        const {
          t: Dm,
          selectedLanguage: Bm
        } = (0, Am.I)(), Pm = (0, EH.c)(Bm.code, null !== (Hm = null === (Um = dm.purchase) || void 0 === Um ? void 0 : Um.at) && void 0 !== Hm ? Hm : dm.at);
        return (0, Zm.jsxs)(cm.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, Zm.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, Zm.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: OH(Dm, dm)
            }), (0, Zm.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== dm.gameName || null !== dm.purchase) && (0, Zm.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== dm.gameName && (0, Zm.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: dm.gameName
                }), null !== dm.purchase && (0, Zm.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, VH.d)(Dm, dm.purchase.buyerName, dm.purchase.byCreator, xm)
                })]
              }), (0, Zm.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: Pm
              })]
            })]
          }), (0, Zm.jsx)(WH, {
            line: dm
          })]
        })
      })),
      GH = 5,
      wH = 10;

    function YH(mm) {
      let {
        children: Hm
      } = mm;
      return (0, Zm.jsx)(Zm.Fragment, {
        children: (0, jH.e)() && Hm
      })
    }

    function iH(mm, Hm, Um) {
      return (0, Zm.jsx)(fH, {
        line: mm,
        isOwn: Um
      }, Hm)
    }

    function mU(mm) {
      let {
        progress: Hm,
        isOwn: Um
      } = mm;
      const {
        t: xm
      } = (0, Am.I)(), [Bm, Pm] = (0, dm.useState)(!1), {
        transactions: Lm
      } = Hm, Fm = Lm.slice(0, Bm ? wH : GH);
      return (0, Zm.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, Zm.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: xm(null === Hm.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === Lm.length && (0, Zm.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: xm("creatorPayout:salesNone")
        }), Lm.length > 0 && (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [Fm.map(((mm, Hm) => iH(mm, Hm, Um))), Bm && (0, Zm.jsx)(YH, {
              children: Lm.slice(wH).map(((mm, Hm) => iH(mm, wH + Hm, Um)))
            })]
          }), !Bm && Fm.length < Lm.length && (0, Zm.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, Zm.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                Pm(!0)
              },
              children: [xm("creatorPayout:showMore", {
                count: Lm.length - Fm.length
              }), (0, Zm.jsx)(Dm.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const HU = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function UU(mm) {
      let {
        part: Hm
      } = mm;
      return (0, Zm.jsx)("span", {
        className: HU[Hm]
      })
    }
    var dU = Um(1965);
    const xU = 4,
      AU = {
        visible: 7,
        fading: 2
      },
      DU = {
        visible: 3,
        fading: 1
      };
    const BU = (0, dm.memo)((function(mm) {
      let {
        usd: Hm,
        barSuperGems: Um,
        state: xm,
        leftPercent: Bm,
        distance: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)(), Fm = (0, dm.useRef)(null), hm = "next" === xm;
      return (0, dU.e)(Fm, hm), (0, Zm.jsxs)("li", {
        ref: Fm,
        className: RH()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${xm}`, Pm > 0 && `CreatorPayoutTrackMilestone_far${Pm}`),
        style: {
          left: `${Bm}%`
        },
        children: [hm && (0, Zm.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, Zm.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: Lm("creatorPayout:usd", {
            amount: yH(Hm)
          })
        }), (0, Zm.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === xm && (0, Zm.jsx)(Dm.d, {
            name: "check"
          })
        }), (0, Zm.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, Zm.jsx)(NH.g, {}), (0, SH.c)(Um)]
        })]
      })
    }));

    function PU(mm) {
      let {
        track: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), {
        milestones: dm,
        fill: xm,
        filled: Bm,
        startUsd: Pm,
        fadeFrom: Lm,
        nextUsd: Fm
      } = Hm, hm = dm.length, bm = {
        transform: `translateX(${0===Bm?"-100%":`max(${100*(Bm-1)}%, -100% + ${xU}px)`})`
      };
      return (0, Zm.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, Zm.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [Bm > 0 && (0, Zm.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*Bm}%, ${xU}px)`
            }
          }), (0, Zm.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": Um("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * Bm),
            "aria-valuetext": Um("creatorPayout:progressNext", {
              amount: Fm.toLocaleString()
            }),
            children: (0, Zm.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: bm,
              children: [xm.rolledOver > 0 && (0, Zm.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * xm.rolledOver + "%"
                }
              }), xm.memberCores > 0 && (0, Zm.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * xm.memberCores + "%"
                }
              }), xm.superGems > 0 && (0, Zm.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * xm.superGems + "%"
                }
              })]
            })
          }), (0, Zm.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: bm,
            children: (0, Zm.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, Zm.jsx)(Dm.d, {
                name: "person-running"
              })
            })
          }), (0, Zm.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, Zm.jsx)("li", {
              className: RH()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: Pm > 0
              }),
              children: (0, Zm.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: Um("creatorPayout:usd", {
                  amount: yH(Pm)
                })
              })
            }), dm.map(((mm, Hm) => {
              let {
                usd: Um,
                barSuperGems: dm,
                state: xm,
                distance: Am
              } = mm;
              return (0, Zm.jsx)(BU, {
                usd: Um,
                barSuperGems: dm,
                state: xm,
                distance: Am,
                leftPercent: (Hm + 1) / hm * 100
              }, Um)
            }))]
          }), (0, Zm.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * Lm + "%"
            }
          })]
        })
      })
    }

    function LU(mm) {
      let {
        progress: Hm,
        joined: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)(), xm = gH(Hm, (0, hm.l)(Lm.p) ? DU : AU), {
        fill: Bm,
        unlockedUsd: Fm
      } = xm;
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(PU, {
          track: xm
        }), Um && (0, Zm.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, Zm.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [Bm.rolledOver > 0 && (0, Zm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Zm.jsx)(UU, {
                part: "rolledOver"
              }), dm("creatorPayout:legendRolledOver")]
            }), (0, Zm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Zm.jsx)(UU, {
                part: "gems"
              }), dm(1 === Hm.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: Hm.superGems.toLocaleString()
              })]
            }), (0, Zm.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, Zm.jsx)(UU, {
                part: "cores"
              }), dm(1 === Hm.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: Hm.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, Zm.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, Zm.jsxs)(Pm.h, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, Zm.jsx)(Dm.d, {
                name: "lock"
              }), Fm > 0 ? dm("creatorPayout:withdrawAmount", {
                amount: Fm.toLocaleString()
              }) : dm("creatorPayout:withdraw")]
            }), (0, Zm.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, Zm.jsx)(Dm.d, {
                name: "calendar"
              }), dm("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function FU(mm) {
      let {
        isOwn: Hm,
        joined: Um,
        state: dm
      } = mm;
      const {
        t: xm
      } = (0, Am.I)();
      let Pm = rH;
      return Um && (Pm = "loaded" === dm.status ? dm.data : null), (0, Zm.jsxs)(cm.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, Zm.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, Zm.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Zm.jsx)(Dm.d, {
              name: "coins"
            }), xm(Hm ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, Zm.jsx)(tH, {})]
        }), (0, Zm.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: xm(Um ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), Um && "loading" === dm.status && (0, Zm.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Zm.jsx)(Bm.e, {})
        }), Um && "error" === dm.status && (0, Zm.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: xm("creatorPayout:failedToLoad")
        }), null !== Pm && (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(LU, {
            progress: Pm,
            joined: Um
          }), Um && (0, Zm.jsx)(mU, {
            progress: Pm,
            isOwn: Hm
          })]
        })]
      })
    }

    function hU(mm) {
      var Hm;
      let {
        load: {
          state: Um,
          loadingMore: xm,
          loadMore: Dm,
          onProduct: Bm,
          onDeleted: Pm
        }
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)(), Fm = (0, fm.d)(), hm = "loaded" === Um.status ? Um.data : null, bm = (0, dm.useMemo)((() => null === hm ? [] : im(hm)), [hm]), am = (0, wm.g)(bm), km = (0, dm.useMemo)((() => ({
        onProduct: Bm,
        onDeleted: Pm
      })), [Bm, Pm]), Rm = null !== (Hm = null === hm || void 0 === hm ? void 0 : hm.cursor) && void 0 !== Hm ? Hm : null;
      return (0, Zm.jsx)(BH, {
        icon: "shield-halved",
        title: Lm("creatorMonetise:queueTitle"),
        failed: Lm("creatorMonetise:queueFailed"),
        empty: Lm("creatorMonetise:queueEmpty"),
        more: Lm("creatorMonetise:queueMore"),
        status: Um.status,
        hasGames: bm.length > 0,
        loadingMore: xm,
        onMore: null === Rm ? null : () => {
          Dm(Rm)
        },
        children: bm.map((mm => (0, Zm.jsx)(DH, {
          game: mm,
          ...am(mm.schematicId),
          assets: Fm,
          review: km
        }, mm.schematicId)))
      })
    }

    function bU() {
      const {
        dbId: mm
      } = (0, xm.A)(), Hm = (0, lm.i)() && void 0 !== mm;
      return (0, Zm.jsx)(lm.f.Provider, {
        value: Hm,
        children: (0, Zm.jsx)(aU, {
          dbId: mm
        }, `${Hm}|${mm}`)
      })
    }

    function aU(mm) {
      let {
        dbId: Hm
      } = mm;
      const {
        t: Um
      } = (0, Am.I)(), xm = (0, lm.k)(), {
        userContext: Nm
      } = (0, Fm.e)(), sm = (0, km.y)(Hm, {
        refresh: !0
      }), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), qm = (0, dm.useRef)(null), cm = () => {
        qm.current ??= km.f.prefetch(Nm)
      };
      (0, dm.useEffect)((() => () => {
        var mm;
        null === (mm = qm.current) || void 0 === mm || mm.call(qm)
      }), []);
      const Xm = void 0 === Hm,
        tm = Xm || xm,
        jm = "loaded" === sm.kind ? sm.status.tab : null,
        Cm = "loaded" === sm.kind && "monetiseOnboarding" === jm && null !== sm.status.agreement,
        nm = "monetiseManage" === jm || "monetiseRevoked" === jm || Cm,
        om = "monetiseManage" === jm || "monetiseRevoked" === jm && !tm,
        zm = (0, Rm.I)(Hm, om),
        Jm = (0, Rm.M)(Hm, nm),
        [um, Sm] = (0, dm.useState)(null);
      null === um && "loading" !== Jm.status && Sm("loaded" === Jm.status && Jm.data.transactions.length > 0);
      const rm = (0, hm.l)(Lm.p),
        gm = rm && !1 === um,
        ym = rm && om && null === um,
        Em = Nm.playerHasRank("developer"),
        Vm = Xm && Em,
        Wm = hH(Vm),
        {
          onProduct: fm
        } = zm,
        {
          onReviewed: wm
        } = Wm,
        im = function(mm, Hm) {
          const {
            userContext: Um,
            isUserContextUpdating: xm
          } = (0, Fm.e)(), [Am, Dm] = (0, Gm.j)((async () => {
            const mm = await (0, Rm.s)(Um, null);
            return {
              ...mm,
              games: Ym([], mm.items)
            }
          }), [Um], mm && !xm, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [Bm, Pm] = LH("creatorMonetise:queueFailed");
          return {
            state: Am,
            loadingMore: Bm,
            loadMore: mm => {
              Pm((0, Rm.s)(Um, mm).then((mm => {
                Dm((Hm => ({
                  items: [...Hm.items, ...mm.items],
                  cursor: mm.cursor,
                  games: Ym(Hm.games, mm.items)
                })))
              })))
            },
            onProduct: (0, dm.useCallback)((mm => {
              Dm((Hm => {
                const Um = Hm.items.flatMap((Hm => Hm.product.schematicId !== mm.schematicId || Hm.product.sku !== mm.sku ? [Hm] : (0, em.g)(mm) ? [{
                  ...Hm,
                  product: mm
                }] : []));
                return {
                  ...Hm,
                  items: Um
                }
              })), Hm(mm)
            }), [Dm, Hm]),
            onDeleted: (0, dm.useCallback)((mm => {
              Dm((Hm => {
                const Um = Hm.items.filter((Hm => Hm.product.schematicId !== mm.schematicId || Hm.product.sku !== mm.sku));
                return {
                  ...Hm,
                  items: Um
                }
              }))
            }), [Dm])
          }
        }(Vm, (0, dm.useCallback)((mm => {
          fm(mm), wm()
        }), [fm, wm])),
        [mH, HH] = (0, dm.useState)(!1);
      !mH && "loaded" === im.state.status && im.state.data.games.length > 0 && HH(!0);
      const UH = (0, Zm.jsxs)(Zm.Fragment, {
        children: [xm && void 0 !== Hm && (0, Zm.jsx)(lm.e, {
          name: "loaded" === sm.kind ? sm.status.name : null,
          exitTo: (0, Im.e)(Hm)
        }), !tm && Em && (0, Zm.jsx)(lm.g, {
          to: (0, Im.e)(Hm, !0)
        })]
      });
      if ("loading" === sm.kind || Vm && "loading" === im.state.status || ym) return (0, Zm.jsxs)("div", {
        className: "StudioPage",
        children: [UH, (0, Zm.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Zm.jsx)(Bm.e, {})
        })]
      });
      if ("error" === sm.kind) return (0, Zm.jsxs)("div", {
        className: "StudioPage",
        children: [UH, (0, Zm.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: Um("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: dH
      } = sm, xH = tm && "monetiseManage" === dH.tab ? dH.agreement : null, AH = {
        onPointerEnter: cm,
        onPointerDown: cm,
        onClick: () => {
          cm(), qm.current = null, Qm(!0)
        }
      }, DH = (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(Dm.d, {
          name: "file-lines"
        }), Um("creatorMonetise:agreementTitle")]
      }), BH = (0, Zm.jsx)(hU, {
        load: im
      }), PH = om && (0, Zm.jsx)(Om, {
        owner: tm ? null : dH,
        justAccepted: Xm && pm,
        state: zm.state
      });
      return (0, Zm.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [UH, om && (0, Zm.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, Zm.jsx)("h1", {
            className: "StudioPageTitle",
            children: tm ? Um("creatorMonetise:tab") : (0, km.q)(Um, dH)
          }), xH && !xm && (0, Zm.jsx)(Pm.e, {
            ...AH,
            children: DH
          }), xH && xm && (0, Zm.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, Zm.jsx)(Pm.e, {
              disabled: !0,
              children: DH
            }), (0, Zm.jsx)("span", {
              className: "CreatorViewNote",
              children: Um("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), Vm && (0, Zm.jsx)(Tm, {}), Vm && mH && BH, "monetiseOnboarding" === dH.tab && (0, Zm.jsx)(qH, {
          status: dH,
          isOwn: tm,
          onAccepted: () => {
            Mm(!0)
          }
        }), "monetiseRevoked" === dH.tab && tm && (0, Zm.jsx)(am.c, {
          status: dH
        }), gm && PH, (nm || "monetiseOnboarding" === dH.tab && tm) && (0, Zm.jsx)(FU, {
          isOwn: tm,
          joined: nm,
          state: Jm
        }), !gm && PH, Vm && !mH && BH, Vm && (0, Zm.jsx)(aH, {
          load: Wm
        }), Km && xH && (0, Zm.jsx)(bm.b, {
          close: () => {
            Qm(!1)
          },
          mode: {
            kind: "read",
            accepted: xH
          }
        })]
      })
    }
  },
  8749: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2333),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        children: Hm,
        className: Um,
        padDefaultFocus: xm = !1,
        onScrolledToEnd: Pm
      } = mm;
      const Lm = (0, dm.useRef)(null),
        {
          after: Fm
        } = (0, Dm.l)(Lm, "y");
      return (0, dm.useEffect)((() => {
        Fm || null === Pm || void 0 === Pm || Pm()
      }), [Fm, Pm]), (0, Bm.jsx)("div", {
        ref: Lm,
        className: Am()("ScrollToEndText", Um, {
          ScrollToEndTextMoreBelow: Fm
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": xm || void 0,
        children: Hm
      })
    }
  },
  10687: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Dm
    });
    const dm = [{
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

    function xm(mm) {
      let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const Hm = mm < 0 ? "-" : "",
            Um = Math.abs(mm);
          return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Hm = BigInt(Math.floor(mm))
      } else Hm = mm;
      const xm = Hm < 0n ? -Hm : Hm,
        Am = Hm < 0n ? "-" : "",
        Dm = xm.toString();
      if (Dm.length <= Um) return `${Am}${Dm}`;
      const Bm = 3 * Math.floor((Dm.length - 1) / 3);
      if (Bm < 3) return `${Am}${Dm}`;
      if (Bm > 3 * dm.length) {
        const mm = Dm[0],
          Hm = Dm.slice(1, 3).replace(/0+$/, "");
        return `${Am}${Hm?`${mm}.${Hm}`:mm}e${Dm.length-1}`
      }
      const {
        threshold: Pm,
        suffix: Lm
      } = dm[dm.length - Bm / 3], Fm = xm / Pm, hm = Number(1000n * (xm % Pm) / Pm), bm = Number(Fm) + hm / 1e3;
      let am;
      return am = bm >= 100 ? Math.floor(bm).toString() : bm >= 10 ? bm.toFixed(1).replace(/\.0$/, "") : bm.toFixed(2).replace(/\.?0+$/, ""), `${Am}${am}${Lm}`
    }
    const Am = dm.map((mm => {
      let {
        threshold: Hm,
        suffix: Um
      } = mm;
      return {
        threshold: Number(Hm),
        suffix: Um
      }
    })).filter((mm => {
      let {
        threshold: Hm
      } = mm;
      return Number.isFinite(Hm)
    }));

    function Dm(mm) {
      const Hm = Math.abs(mm),
        Um = mm < 0 ? "-" : "";
      for (const {
          threshold: dm,
          suffix: xm
        }
        of Am)
        if (Hm >= dm) {
          const mm = Hm / dm;
          if (mm >= 1e3) return `${Um}${Hm.toExponential(2).replace("e+","e")}`;
          let Am;
          return Am = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Um}${Am}${xm}`
        } return `${Um}${Hm}`
    }
  },
  10237: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => pm,
      G: () => Km,
      J: () => lm,
      K: () => sm,
      M: () => Mm,
      Q: () => Nm,
      T: () => hm,
      W: () => Lm,
      _: () => am,
      c: () => km,
      f: () => Bm,
      j: () => Dm,
      m: () => Rm,
      q: () => bm,
      u: () => Fm,
      y: () => Am,
      z: () => xm
    });
    var dm = Um(8660);
    const xm = 2e3,
      Am = 2e4;

    function Dm(mm) {
      return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Bm(mm) {
      return mm.replace(/\$/g, "\\$")
    }
    const Pm = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Lm(mm, Hm) {
      Pm.lastIndex = Hm;
      const Um = Pm.exec(mm);
      return Um.index + Um[0].length
    }

    function Fm(mm) {
      return (0, dm.x)(mm, /\s+/g, (0, dm.r)(".!?")).flatMap((mm => mm.split("\n")))
    }

    function hm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
      const dm = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
        xm = dm.filter((mm => mm < Hm)),
        Am = dm.find((mm => mm >= Um));
      return [0 === xm.length ? 0 : xm.at(-1) + 1, void 0 === Am ? mm.length : Am + 1]
    }

    function bm(mm, Hm) {
      const Um = mm.charCodeAt(Hm - 1);
      return mm.slice(0, Hm > 0 && Hm < mm.length && Um >= 55296 && Um <= 56319 ? Hm - 1 : Hm)
    }

    function am(mm, Hm) {
      return `${Hm}${mm.replace(/\\/g,"\\\\").split(Hm).join(`\\${Hm}`)}${Hm}`
    }

    function km(mm) {
      return mm.charAt(0).toUpperCase() + mm.slice(1)
    }

    function Rm(mm) {
      return Math.round(mm).toLocaleString("en-US")
    }

    function lm(mm) {
      return mm.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm))
    }
    const Im = 3;

    function Nm(mm, Hm) {
      return lm(mm).filter((mm => mm.length >= Im && !/\d/.test(mm))).map((mm => `${mm} ${Hm}`))
    }

    function sm(mm) {
      return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(Dm).join("[`:_\\s]+")
    }

    function pm(mm) {
      return lm(mm.split(".").pop())
    }

    function Mm(mm) {
      return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Km(mm) {
      let Hm = null;
      return () => {
        const Um = Hm ??= mm();
        return Um.catch((() => {
          Hm === Um && (Hm = null)
        })), Um
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);