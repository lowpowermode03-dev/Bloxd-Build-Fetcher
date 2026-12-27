export const id = 153;
export const ids = [153];
export const modules = {
  10199: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => gQ
    });
    QZ(8472);
    var aZ = QZ(74),
      sZ = QZ(1979),
      GZ = QZ(1509),
      pZ = QZ(1829),
      yZ = QZ(1923),
      rZ = QZ(1909),
      NZ = QZ(1415),
      gZ = QZ(1422),
      IZ = QZ(1167),
      CZ = QZ(10207),
      KZ = QZ(10212),
      vZ = QZ(7784),
      uZ = QZ(10220),
      qZ = QZ(10165),
      zZ = QZ(10172),
      hZ = (QZ(10169), QZ(481)),
      oZ = QZ(1573),
      nZ = QZ(746),
      JZ = QZ(1957),
      cZ = QZ(7489),
      bZ = QZ(1970),
      AZ = QZ(8475),
      WZ = QZ(1581),
      SZ = QZ(2253),
      LZ = QZ(6143),
      eZ = QZ(3040),
      MZ = QZ(1395);
    const XZ = 8,
      dZ = "q";
    async function EZ(ZZ, fZ) {
      const QZ = await JZ.c.getPublishedGamePreviews(ZZ, {
        searchQuery: fZ,
        pageNumber: 1,
        pageSize: XZ,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, hZ.qb)(QZ.results)
    }

    function tZ(ZZ) {
      var fZ, QZ;
      let {
        game: aZ,
        opening: sZ,
        dimmed: rZ,
        failed: NZ,
        onOpen: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, GZ.J)();
      return (0, MZ.jsxs)("li", {
        children: [(0, MZ.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": sZ || rZ,
          "aria-busy": sZ,
          onClick: gZ,
          children: [(0, MZ.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, MZ.jsx)(AZ.e, {
              game: aZ
            })
          }), (0, MZ.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, MZ.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: aZ.name
            }), (0, MZ.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, MZ.jsx)("span", {
                children: IZ("studio:liveCcu", {
                  players: (0, nZ.M)(null !== (fZ = aZ.ccu) && void 0 !== fZ ? fZ : 0)
                })
              }), (0, MZ.jsxs)("span", {
                title: IZ("general:favourites"),
                children: [(0, MZ.jsx)(pZ.d, {
                  name: "heart"
                }), " ", (0, nZ.M)(null !== (QZ = aZ.favourites) && void 0 !== QZ ? QZ : 0)]
              })]
            })]
          }), sZ ? (0, MZ.jsx)(yZ.d, {
            loaderType: "Secondary"
          }) : (0, MZ.jsx)(pZ.d, {
            name: "arrow-right"
          })]
        }), (0, MZ.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: NZ && IZ("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function iZ(ZZ) {
      let {
        games: fZ
      } = ZZ;
      const {
        userContext: QZ
      } = (0, gZ.d)(), sZ = (0, bZ.useNavigatePreserveSearch)(), [GZ, pZ] = (0, aZ.useState)(null), [yZ, rZ] = (0, aZ.useState)(null), NZ = (0, eZ.b)();
      return (0, MZ.jsx)(MZ.Fragment, {
        children: fZ.map((ZZ => (0, MZ.jsx)(tZ, {
          game: ZZ,
          opening: GZ === ZZ.schematicId,
          dimmed: null !== GZ && GZ !== ZZ.schematicId,
          failed: yZ === ZZ.schematicId,
          onOpen: () => {
            (async ZZ => {
              if (null === GZ) {
                pZ(ZZ), rZ(null);
                try {
                  const {
                    ownerDbId: fZ
                  } = await (0, uZ.e)(QZ, ZZ);
                  NZ.current && sZ((0, zZ.e)(fZ, !0))
                } catch (fZ) {
                  console.error("Failed to open a game's creator", fZ), NZ.current && (pZ(null), rZ(ZZ))
                }
              }
            })(ZZ.schematicId)
          }
        }, ZZ.schematicId)))
      })
    }
    const HZ = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        player: QZ,
        games: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, GZ.J)(), yZ = "fulfilled" === QZ.status ? QZ.value : null, rZ = "fulfilled" === aZ.status ? aZ.value : [], NZ = null === yZ && 0 === rZ.length, gZ = "rejected" === QZ.status && "rejected" === aZ.status, IZ = [NZ && !gZ ? (CZ = "rejected" === QZ.status, KZ = "rejected" === aZ.status, CZ ? "creatorMonetise:findNoGames" : KZ ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === QZ.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === aZ.status ? "creatorMonetise:findGamesFailed" : null];
      var CZ, KZ;
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [!NZ && (0, MZ.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== yZ && (0, MZ.jsx)("li", {
            children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, zZ.e)(yZ.dbId, !0),
              children: [(0, MZ.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, MZ.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (fZ = yZ.name) && void 0 !== fZ ? fZ : yZ.dbId
                }), (0, MZ.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: sZ("creatorMonetise:findPlayer")
                })]
              }), (0, MZ.jsx)(pZ.d, {
                name: "arrow-right"
              })]
            })
          }), (0, MZ.jsx)(iZ, {
            games: rZ
          })]
        }), IZ.map((ZZ => null !== ZZ && (0, MZ.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: sZ(ZZ)
        }, ZZ)))]
      })
    }));

    function PZ() {
      var ZZ, fZ;
      const {
        t: QZ
      } = (0, GZ.J)(), {
        userContext: sZ
      } = (0, gZ.d)(), [yZ, NZ] = (0, cZ.m)(), IZ = null !== (ZZ = null === (fZ = yZ.get(dZ)) || void 0 === fZ ? void 0 : fZ.trim()) && void 0 !== ZZ ? ZZ : "", [CZ, KZ] = (0, aZ.useState)(IZ), [uZ, qZ] = (0, aZ.useState)(!1), [zZ, hZ] = (0, aZ.useState)(null), nZ = (0, aZ.useRef)(0), JZ = (0, aZ.useRef)(null), bZ = (0, aZ.useRef)(null), AZ = ZZ => {
        const fZ = ++nZ.current;
        qZ(!0), async function(ZZ, fZ) {
          const [QZ, aZ] = await Promise.allSettled([fZ.length > oZ.k ? null : (0, vZ.q)(ZZ, fZ), EZ(ZZ, fZ)]);
          for (const sZ of [QZ, aZ]) "rejected" === sZ.status && console.error("Failed to search for a creator", sZ.reason);
          return {
            player: QZ,
            games: aZ
          }
        }(sZ, ZZ).then((ZZ => {
          fZ === nZ.current && (hZ({
            ...ZZ,
            search: fZ
          }), qZ(!1))
        }))
      }, eZ = () => {
        const ZZ = CZ.trim();
        ZZ !== IZ ? NZ((fZ => {
          (0, cZ.i)(fZ, dZ, "" === ZZ ? null : ZZ)
        })) : "" === ZZ || uZ || AZ(ZZ)
      };
      return (0, aZ.useEffect)((() => {
        KZ(IZ), null !== JZ.current && (JZ.current.value = IZ), "" === IZ ? (nZ.current++, hZ(null), qZ(!1)) : AZ(IZ)
      }), [IZ]), (0, LZ.b)(bZ, uZ), (0, MZ.jsxs)(WZ.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, MZ.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, MZ.jsx)(pZ.d, {
            name: "magnifying-glass"
          }), QZ("creatorMonetise:findTitle")]
        }), (0, MZ.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, MZ.jsx)(SZ.e, {
            domRef: JZ,
            defaultValue: IZ,
            placeholderText: QZ("creatorMonetise:findPlaceholder"),
            ariaLabel: QZ("creatorMonetise:findPlaceholder"),
            onValueChange: KZ,
            onEnter: eZ,
            enterKeyHint: "search"
          }), (0, MZ.jsx)(rZ.d, {
            disabled: "" === CZ.trim() && "" === IZ,
            loading: uZ,
            onClick: eZ,
            children: QZ("general:search")
          })]
        }), null !== zZ && (0, MZ.jsx)("div", {
          ref: bZ,
          className: "StudioMonetiseFound",
          children: (0, MZ.jsx)(HZ, {
            player: zZ.player,
            games: zZ.games
          }, `${zZ.search}|${uZ}`)
        })]
      })
    }
    var UZ = QZ(10230),
      kZ = QZ(1994),
      VZ = QZ(10236),
      DZ = QZ(10223),
      YZ = QZ(10409);
    const OZ = UZ.j - 5;

    function FZ(ZZ) {
      let {
        canEdit: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = (0, MZ.jsxs)(MZ.Fragment, {
        children: [QZ("creatorMonetise:noGamesLink"), (0, MZ.jsx)(pZ.d, {
          name: "arrow-right"
        })]
      });
      return (0, MZ.jsxs)(WZ.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, MZ.jsx)(pZ.d, {
          name: "gamepad"
        }), (0, MZ.jsx)("p", {
          children: QZ(fZ ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), fZ && aZ && (0, MZ.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: sZ
        }), fZ && !aZ && (0, MZ.jsx)(bZ.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: kZ.A.myGames,
          children: sZ
        })]
      })
    }

    function TZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = fZ.products.filter((ZZ => "membership" === ZZ.kind)).length, yZ = fZ.products.filter(UZ.e).length, rZ = fZ.products.filter(YZ.w).length;
      return (0, MZ.jsx)("li", {
        children: (0, MZ.jsxs)(bZ.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, zZ.g)(fZ.schematicId, aZ),
          children: [(0, MZ.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, MZ.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: fZ.published ? fZ.name : QZ("creatorMonetise:gameDraft", {
                name: fZ.name
              })
            }), (0, MZ.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [QZ("creatorMonetise:gameCounts", {
                products: fZ.products.length - sZ,
                memberships: sZ
              }), rZ > 0 && (0, MZ.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: QZ("creatorMonetise:gameRejected", {
                  count: rZ
                })
              }), yZ > 0 && (0, MZ.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: QZ("creatorMonetise:gameInReview", {
                  count: yZ
                })
              })]
            })]
          }), (0, MZ.jsx)(pZ.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function RZ(ZZ) {
      let {
        owner: fZ,
        justAccepted: QZ,
        state: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, GZ.J)(), rZ = null === fZ, NZ = "loaded" === aZ.status ? aZ.data : null, gZ = null === NZ ? 0 : (0, DZ.d)(NZ);
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [QZ && (0, MZ.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, MZ.jsx)(pZ.d, {
            name: "circle-check"
          }), sZ("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === fZ || void 0 === fZ ? void 0 : fZ.tab) && (0, MZ.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, MZ.jsx)(pZ.d, {
            name: "ban"
          }), sZ("creatorMonetise:offForCreator")]
        }), "loading" === aZ.status && (0, MZ.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, MZ.jsx)(yZ.d, {})
        }), "error" === aZ.status && (0, MZ.jsx)("div", {
          className: "StudioPageMessage",
          children: sZ("creatorMonetise:productsFailed")
        }), null !== NZ && 0 === NZ.length && (0, MZ.jsx)(FZ, {
          canEdit: rZ
        }), null !== NZ && NZ.length > 0 && (0, MZ.jsxs)(WZ.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, MZ.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, MZ.jsx)(pZ.d, {
              name: "gamepad"
            }), sZ(rZ ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), rZ && gZ >= OZ && (0, MZ.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, MZ.jsx)(pZ.d, {
              name: "hourglass"
            }), sZ("creatorMonetise:reviewCap", {
              ...VZ.i,
              count: gZ
            })]
          }), (0, MZ.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: NZ.map((ZZ => (0, MZ.jsx)(TZ, {
              game: ZZ
            }, ZZ.schematicId)))
          })]
        })]
      })
    }
    var mZ = QZ(8399),
      lZ = QZ(10009);

    function xZ(ZZ, fZ) {
      const QZ = new Set(ZZ);
      for (const aZ of fZ) QZ.add(aZ.product.schematicId);
      return [...QZ]
    }

    function wZ(ZZ) {
      let {
        items: fZ,
        games: QZ
      } = ZZ;
      return QZ.flatMap((ZZ => {
        const QZ = fZ.filter((fZ => fZ.product.schematicId === ZZ));
        return 0 === QZ.length ? [] : [{
          schematicId: ZZ,
          items: QZ
        }]
      }))
    }

    function jZ(ZZ) {
      var fZ;
      let {
        schematicId: QZ,
        items: aZ
      } = ZZ;
      return null !== (fZ = aZ[0].gameName) && void 0 !== fZ ? fZ : QZ
    }

    function BZ(ZZ) {
      let {
        items: fZ,
        gamesWithMore: QZ,
        cursor: aZ
      } = ZZ;
      return {
        games: wZ({
          items: fZ,
          games: xZ([], fZ)
        }).map((ZZ => ({
          ...ZZ,
          more: QZ.includes(ZZ.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: aZ
      }
    }
    var Zf = QZ(10411);

    function ff() {}
    const Qf = (0, aZ.memo)((function(ZZ) {
      let {
        game: fZ,
        assets: QZ,
        review: aZ,
        footer: sZ
      } = ZZ;
      const {
        t: yZ
      } = (0, GZ.J)(), {
        schematicId: rZ,
        items: NZ
      } = fZ, [{
        product: gZ,
        ownerName: IZ
      }] = NZ, CZ = void 0 !== aZ;
      return (0, MZ.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, MZ.jsxs)(bZ.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, zZ.g)(rZ),
          children: [yZ("creatorMonetise:queueOpen", {
            game: jZ(fZ),
            creator: null !== IZ && void 0 !== IZ ? IZ : gZ.ownerDbId
          }), (0, MZ.jsx)(pZ.d, {
            name: "arrow-right"
          })]
        }), (0, MZ.jsx)("ul", {
          className: "CreatorProductRows",
          children: NZ.map((ZZ => {
            var fZ, sZ;
            return (0, MZ.jsx)(Zf.c, {
              product: ZZ.product,
              count: null,
              assets: QZ,
              isDeveloper: CZ,
              onProduct: null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.onProduct) && void 0 !== fZ ? fZ : ff,
              onDeleted: null !== (sZ = null === aZ || void 0 === aZ ? void 0 : aZ.onDeleted) && void 0 !== sZ ? sZ : ff,
              inReviewQueue: CZ
            }, ZZ.product.sku)
          }))
        }), sZ]
      })
    }));

    function af(ZZ) {
      let {
        icon: fZ,
        title: QZ,
        failed: aZ,
        empty: sZ,
        more: GZ,
        status: NZ,
        hasGames: gZ,
        loadingMore: IZ,
        onMore: CZ,
        children: KZ
      } = ZZ;
      return (0, MZ.jsxs)(WZ.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, MZ.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, MZ.jsx)(pZ.d, {
            name: fZ
          }), QZ]
        }), "loading" === NZ && (0, MZ.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, MZ.jsx)(yZ.d, {})
        }), "error" === NZ && (0, MZ.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: aZ
        }), "loaded" === NZ && !gZ && null === CZ && (0, MZ.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: sZ
        }), gZ && (0, MZ.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: KZ
        }), null !== CZ && (0, MZ.jsx)(rZ.d, {
          className: "StudioMonetiseProductsMore",
          loading: IZ,
          onClick: CZ,
          children: GZ
        })]
      })
    }
    var sf = QZ(1782);

    function Gf(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(!1);
      return [fZ, (0, aZ.useCallback)((fZ => {
        QZ(!0), fZ.catch((fZ => {
          console.error(`Failed to load more: ${ZZ}`, fZ), sf.NotificationProvider.showAlertPopup({
            title: ZZ
          })
        })).finally((() => {
          QZ(!1)
        }))
      }), [ZZ])]
    }
    const pf = 1500;

    function yf(ZZ) {
      const {
        userContext: fZ,
        isUserContextUpdating: QZ
      } = (0, gZ.d)(), [sZ, GZ] = (0, aZ.useState)(0), [pZ, yZ] = (0, aZ.useState)(0);
      (0, aZ.useEffect)((() => {
        const ZZ = setTimeout((() => {
          yZ(sZ)
        }), pf);
        return () => {
          clearTimeout(ZZ)
        }
      }), [sZ]);
      const [rZ, NZ] = (0, lZ.k)((async () => BZ(await (0, uZ.j)(fZ, null))), [fZ, pZ], ZZ && !QZ, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), IZ = (0, aZ.useCallback)((async ZZ => {
        const QZ = await (0, uZ.j)(fZ, ZZ);
        NZ((fZ => function(ZZ, fZ, QZ) {
          if (ZZ.cursor !== fZ) return ZZ;
          const {
            games: aZ,
            cursor: sZ
          } = BZ(QZ);
          return {
            games: [...ZZ.games, ...aZ],
            cursor: sZ
          }
        }(fZ, ZZ, QZ)))
      }), [fZ, NZ]), CZ = (0, aZ.useCallback)((async (ZZ, QZ) => {
        const aZ = await (0, uZ.j)(fZ, QZ, ZZ);
        NZ((fZ => function(ZZ, fZ, QZ, aZ) {
          const sZ = ZZ.games.flatMap((ZZ => {
            var sZ;
            if (ZZ.schematicId !== fZ || (null === (sZ = ZZ.more) || void 0 === sZ ? void 0 : sZ.from) !== QZ) return [ZZ];
            const GZ = null === QZ ? aZ.items : [...ZZ.items, ...aZ.items];
            return 0 === GZ.length ? [] : [{
              schematicId: fZ,
              items: GZ,
              more: null === aZ.cursor ? null : {
                from: aZ.cursor
              }
            }]
          }));
          return {
            ...ZZ,
            games: sZ
          }
        }(fZ, ZZ, QZ, aZ)))
      }), [fZ, NZ]), KZ = (0, aZ.useCallback)((() => {
        GZ((ZZ => ZZ + 1))
      }), []);
      return (0, aZ.useMemo)((() => ({
        state: rZ,
        loadMoreGames: IZ,
        loadMoreOfGame: CZ,
        onReviewed: KZ
      })), [rZ, IZ, CZ, KZ])
    }
    const rf = (0, aZ.memo)((function(ZZ) {
        let {
          game: fZ,
          assets: QZ,
          loadMoreOfGame: aZ
        } = ZZ;
        const {
          t: sZ
        } = (0, GZ.J)(), [pZ, yZ] = Gf("creatorMonetise:onSaleFailed"), {
          schematicId: NZ,
          more: gZ
        } = fZ;
        return (0, MZ.jsx)(Qf, {
          game: fZ,
          assets: QZ,
          footer: null !== gZ && (0, MZ.jsx)(rZ.d, {
            className: "StudioMonetiseProductsMore",
            loading: pZ,
            onClick: () => {
              yZ(aZ(NZ, gZ.from))
            },
            children: sZ("creatorMonetise:onSaleMoreOfGame", {
              game: jZ(fZ)
            })
          })
        })
      })),
      Nf = (0, aZ.memo)((function(ZZ) {
        let {
          load: {
            state: fZ,
            loadMoreGames: QZ,
            loadMoreOfGame: aZ
          }
        } = ZZ;
        const {
          t: sZ
        } = (0, GZ.J)(), pZ = (0, mZ.d)(), [yZ, rZ] = Gf("creatorMonetise:onSaleFailed"), NZ = "loaded" === fZ.status ? fZ.data.games : [], gZ = "loaded" === fZ.status ? fZ.data.cursor : null;
        return (0, MZ.jsx)(af, {
          icon: "store",
          title: sZ("creatorMonetise:onSaleTitle"),
          failed: sZ("creatorMonetise:onSaleFailed"),
          empty: sZ("creatorMonetise:onSaleEmpty"),
          more: sZ("creatorMonetise:onSaleMoreGames"),
          status: fZ.status,
          hasGames: NZ.length > 0,
          loadingMore: yZ,
          onMore: null === gZ ? null : () => {
            rZ(QZ(gZ))
          },
          children: NZ.map((ZZ => (0, MZ.jsx)(rf, {
            game: ZZ,
            assets: pZ,
            loadMoreOfGame: aZ
          }, ZZ.schematicId)))
        })
      }));
    var gf = QZ(1360),
      If = QZ.n(gf),
      Cf = QZ(1364),
      Kf = QZ(2987),
      vf = QZ(4513),
      uf = QZ(3289);
    const qf = [{
      id: "Products",
      icon: (0, MZ.jsx)("img", {
        src: uf.e[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, MZ.jsx)(vf.e, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function zf() {
      const {
        t: ZZ
      } = (0, GZ.J)(), {
        userContext: fZ
      } = (0, gZ.d)(), QZ = (0, qZ.k)(), aZ = fZ.isLoggedIn();
      return (0, MZ.jsx)(rZ.U, {
        className: "StudioMonetiseFix",
        disabled: QZ,
        onClick: QZ ? void 0 : () => {
          aZ ? Cf.f.openAccountSettings() : (0, Kf.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: ZZ(aZ ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function hf() {
      const {
        t: ZZ
      } = (0, GZ.J)(), fZ = (0, qZ.k)();
      return (0, MZ.jsx)(rZ.U, {
        className: "StudioMonetiseFix",
        disabled: fZ,
        href: kZ.A.myGames,
        onClick: () => {
          (0, bZ.navigatePreserveSearch)(kZ.A.myGames)
        },
        children: ZZ("studio:myGames")
      })
    }

    function of(ZZ) {
      let {
        status: fZ,
        isOwn: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)();
      return (0, MZ.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: vZ.j.map((ZZ => {
          const sZ = fZ.requirements[ZZ];
          return (0, MZ.jsxs)(WZ.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: If()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: sZ
            }),
            children: [(0, MZ.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, MZ.jsx)(pZ.d, {
                name: sZ ? "check" : "xmark"
              })
            }), (0, MZ.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, MZ.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: aZ(`creatorMonetise:${ZZ}`)
              }), !sZ && (0, MZ.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: aZ(`creatorMonetise:${ZZ}How`)
              })]
            }), !sZ && QZ && "accountLogin" === ZZ && (0, MZ.jsx)(zf, {}), !sZ && QZ && "creatorRank" === ZZ && (0, MZ.jsx)(hf, {})]
          }, ZZ)
        }))
      })
    }

    function nf(ZZ) {
      let {
        status: fZ,
        isOwn: QZ,
        onAccepted: sZ
      } = ZZ;
      const {
        t: yZ
      } = (0, GZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), IZ = null !== fZ.agreement, KZ = (0, qZ.k)(), {
        unmetCount: uZ,
        canAccept: zZ
      } = (0, vZ.x)(fZ, QZ && !KZ), hZ = function(ZZ) {
        return 0 === ZZ ? null : 1 === ZZ ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(uZ);
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsxs)(WZ.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, MZ.jsx)(rZ.H, {}), (0, MZ.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, MZ.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, MZ.jsx)(pZ.d, {
                name: "sparkle"
              })
            }), (0, MZ.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: QZ ? yZ("creatorMonetise:onboardingTitle") : (0, vZ.r)(yZ, fZ)
            })]
          }), (0, MZ.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: qf.map((ZZ => {
              let {
                id: fZ,
                icon: QZ,
                titleKey: aZ,
                bodyKey: sZ
              } = ZZ;
              return (0, MZ.jsxs)(WZ.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, MZ.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: QZ
                }), (0, MZ.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: yZ(aZ)
                }), (0, MZ.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: yZ(sZ)
                })]
              }, fZ)
            }))
          }), QZ && IZ && (0, MZ.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: yZ("creatorMonetise:reacceptLine")
          }), !IZ && (uZ > 0 || !QZ) && (0, MZ.jsx)(of, {
            status: fZ,
            isOwn: QZ
          }), QZ && (0, MZ.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, MZ.jsxs)(rZ.k, {
              className: "StudioMonetiseAccept",
              disabled: !zZ,
              onClick: KZ ? void 0 : () => {
                gZ(!0)
              },
              children: [(0, MZ.jsx)(pZ.d, {
                name: 0 === uZ ? vZ.u.icon : "lock"
              }), yZ(null !== hZ && void 0 !== hZ ? hZ : vZ.u.labelKey)]
            })
          })]
        }), NZ && (0, MZ.jsx)(CZ.d, {
          close: () => {
            gZ(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: sZ
          }
        })]
      })
    }
    var Jf = QZ(1791),
      bf = QZ(8533);
    const Af = [{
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

    function Wf() {
      const {
        t: ZZ
      } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1), sZ = () => {
        QZ(!1)
      };
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": ZZ("creatorPayout:help"),
          onClick: () => {
            QZ(!0)
          },
          children: (0, MZ.jsx)(pZ.d, {
            name: "circle-question"
          })
        }), fZ && (0, MZ.jsx)(Jf.f, {
          close: sZ,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: sZ
          },
          children: (0, MZ.jsxs)(bf.d, {
            className: "CreatorPayoutHelpBody",
            children: [(0, MZ.jsx)("p", {
              children: ZZ("creatorPayout:helpIntro")
            }), (0, MZ.jsx)("ul", {
              children: Af.map((fZ => {
                let {
                  icon: QZ,
                  key: aZ
                } = fZ;
                return (0, MZ.jsxs)("li", {
                  children: [(0, MZ.jsx)(pZ.d, {
                    name: QZ
                  }), ZZ(aZ)]
                }, aZ)
              }))
            }), (0, MZ.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: ZZ("creatorPayout:helpYours")
            }), (0, MZ.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: ZZ("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var Sf = QZ(7620);
    const Lf = 110.01100110011001,
      ef = Lf / .23,
      Mf = 5.99;
    const Xf = [50, 100, 150, 250, 500, 750, 1e3],
      df = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function Ef(ZZ) {
      const fZ = Xf.find((fZ => fZ > ZZ));
      if (void 0 !== fZ) return fZ;
      const {
        fromUsd: QZ,
        stepUsd: aZ
      } = df.reduce(((fZ, QZ) => QZ.fromUsd <= ZZ ? QZ : fZ));
      return QZ + (Math.floor((ZZ - QZ) / aZ) + 1) * aZ
    }

    function tf(ZZ) {
      return Math.round(ZZ * ef)
    }

    function Hf(ZZ) {
      const fZ = [];
      for (let QZ = Ef(0);; QZ = Ef(QZ)) {
        const aZ = tf(QZ),
          sZ = ZZ >= aZ;
        if (fZ.push({
            payoutUsd: QZ,
            barSuperGems: aZ,
            reached: sZ
          }), !sZ) return fZ
      }
    }
    var Pf = QZ(2586),
      Uf = QZ(10445);
    const kf = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: Hf(0),
      transactions: []
    };

    function Vf(ZZ, fZ) {
      let {
        visible: QZ,
        fading: aZ
      } = fZ;
      const {
        milestones: sZ,
        rolledOver: GZ,
        barPosition: pZ
      } = ZZ, yZ = sZ.length - 1, rZ = Math.max(0, yZ - (QZ - 1)), NZ = 0 === rZ ? 0 : sZ[rZ - 1].payoutUsd, gZ = 0 === rZ ? 0 : sZ[rZ - 1].barSuperGems, IZ = QZ + aZ, CZ = [];
      for (let bZ = rZ, AZ = NZ; CZ.length < IZ; bZ++) {
        var KZ, vZ;
        const ZZ = bZ < sZ.length ? sZ[bZ] : null;
        AZ = null !== (KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.payoutUsd) && void 0 !== KZ ? KZ : Ef(AZ);
        const fZ = bZ < yZ ? "reached" : bZ === yZ ? "next" : "ahead",
          aZ = Math.max(0, CZ.length + 1 - QZ);
        CZ.push({
          usd: AZ,
          barSuperGems: null !== (vZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.barSuperGems) && void 0 !== vZ ? vZ : tf(AZ),
          state: fZ,
          distance: aZ
        })
      }
      const uZ = ZZ => {
          let fZ = gZ;
          for (const [QZ, aZ] of CZ.entries()) {
            if (ZZ < aZ.barSuperGems) return (0, Pf.e)((QZ + (ZZ - fZ) / (aZ.barSuperGems - fZ)) / IZ, 0, 1);
            fZ = aZ.barSuperGems
          }
          return 1
        },
        qZ = uZ(pZ),
        zZ = Math.min(qZ, uZ(GZ)),
        hZ = Math.max(0, ZZ.superGems),
        oZ = (nZ = ZZ.memberCoreDays, Math.round(nZ * Mf * Lf / 7));
      var nZ;
      const JZ = hZ + oZ === 0 ? 0 : oZ / (hZ + oZ),
        cZ = qZ - zZ;
      return {
        startUsd: NZ,
        milestones: CZ,
        fadeFrom: QZ / IZ,
        filled: qZ,
        fill: {
          rolledOver: zZ,
          superGems: cZ * (1 - JZ),
          memberCores: cZ * JZ
        },
        unlockedUsd: 0 === yZ ? 0 : sZ[yZ - 1].payoutUsd,
        nextUsd: sZ[yZ].payoutUsd
      }
    }

    function Df(ZZ) {
      return ZZ < 1e4 ? ZZ.toLocaleString() : (0, Uf.d)(ZZ)
    }
    var Yf = QZ(10436),
      Of = QZ(10421);

    function Ff(ZZ) {
      let {
        line: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), aZ = function(ZZ) {
        return null !== ZZ.priceSuperGems && ZZ.barSuperGems < ZZ.priceSuperGems ? ZZ.priceSuperGems : null
      }(fZ);
      return (0, MZ.jsxs)("span", {
        className: If()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== aZ && fZ.barSuperGems <= 0
        }),
        children: [(0, MZ.jsx)(vf.g, {}), null !== aZ && (0, MZ.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: aZ.toLocaleString()
        }), fZ.barSuperGems.toLocaleString(), null !== fZ.reason && (0, MZ.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: QZ(`creatorPayout:reason_${fZ.reason}`)
        })]
      })
    }

    function Tf(ZZ, fZ) {
      var QZ, aZ;
      switch (fZ.kind) {
        case "adjustment":
          return null !== (QZ = fZ.note) && void 0 !== QZ ? QZ : ZZ("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (aZ = fZ.productName) && void 0 !== aZ ? aZ : fZ.sku
      }
    }
    const Rf = (0, aZ.memo)((function(ZZ) {
        var fZ, QZ;
        let {
          line: aZ,
          isOwn: sZ
        } = ZZ;
        const {
          t: pZ,
          selectedLanguage: yZ
        } = (0, GZ.J)(), rZ = (0, Yf.d)(yZ.code, null !== (fZ = null === (QZ = aZ.purchase) || void 0 === QZ ? void 0 : QZ.at) && void 0 !== fZ ? fZ : aZ.at);
        return (0, MZ.jsxs)(WZ.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, MZ.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, MZ.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: Tf(pZ, aZ)
            }), (0, MZ.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== aZ.gameName || null !== aZ.purchase) && (0, MZ.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== aZ.gameName && (0, MZ.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: aZ.gameName
                }), null !== aZ.purchase && (0, MZ.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, Of.b)(pZ, aZ.purchase.buyerName, aZ.purchase.byCreator, sZ)
                })]
              }), (0, MZ.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: rZ
              })]
            })]
          }), (0, MZ.jsx)(Ff, {
            line: aZ
          })]
        })
      })),
      mf = 5,
      lf = 10;

    function xf(ZZ) {
      let {
        children: fZ
      } = ZZ;
      return (0, MZ.jsx)(MZ.Fragment, {
        children: (0, Sf.c)() && fZ
      })
    }

    function wf(ZZ, fZ, QZ) {
      return (0, MZ.jsx)(Rf, {
        line: ZZ,
        isOwn: QZ
      }, fZ)
    }

    function jf(ZZ) {
      let {
        progress: fZ,
        isOwn: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, GZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), {
        transactions: NZ
      } = fZ, gZ = NZ.slice(0, yZ ? lf : mf);
      return (0, MZ.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, MZ.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: sZ(null === fZ.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === NZ.length && (0, MZ.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: sZ("creatorPayout:salesNone")
        }), NZ.length > 0 && (0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [gZ.map(((ZZ, fZ) => wf(ZZ, fZ, QZ))), yZ && (0, MZ.jsx)(xf, {
              children: NZ.slice(lf).map(((ZZ, fZ) => wf(ZZ, lf + fZ, QZ)))
            })]
          }), !yZ && gZ.length < NZ.length && (0, MZ.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, MZ.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                rZ(!0)
              },
              children: [sZ("creatorPayout:showMore", {
                count: NZ.length - gZ.length
              }), (0, MZ.jsx)(pZ.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const Bf = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function ZQ(ZZ) {
      let {
        part: fZ
      } = ZZ;
      return (0, MZ.jsx)("span", {
        className: Bf[fZ]
      })
    }
    var fQ = QZ(1932);
    const QQ = 4,
      aQ = {
        visible: 7,
        fading: 2
      },
      sQ = {
        visible: 3,
        fading: 1
      };
    const GQ = (0, aZ.memo)((function(ZZ) {
      let {
        usd: fZ,
        barSuperGems: QZ,
        state: sZ,
        leftPercent: yZ,
        distance: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)(), gZ = (0, aZ.useRef)(null), IZ = "next" === sZ;
      return (0, fQ.e)(gZ, IZ), (0, MZ.jsxs)("li", {
        ref: gZ,
        className: If()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${sZ}`, rZ > 0 && `CreatorPayoutTrackMilestone_far${rZ}`),
        style: {
          left: `${yZ}%`
        },
        children: [IZ && (0, MZ.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, MZ.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: NZ("creatorPayout:usd", {
            amount: Df(fZ)
          })
        }), (0, MZ.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === sZ && (0, MZ.jsx)(pZ.d, {
            name: "check"
          })
        }), (0, MZ.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, MZ.jsx)(vf.g, {}), (0, Uf.d)(QZ)]
        })]
      })
    }));

    function pQ(ZZ) {
      let {
        track: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), {
        milestones: aZ,
        fill: sZ,
        filled: yZ,
        startUsd: rZ,
        fadeFrom: NZ,
        nextUsd: gZ
      } = fZ, IZ = aZ.length, CZ = {
        transform: `translateX(${0===yZ?"-100%":`max(${100*(yZ-1)}%, -100% + ${QQ}px)`})`
      };
      return (0, MZ.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, MZ.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [yZ > 0 && (0, MZ.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*yZ}%, ${QQ}px)`
            }
          }), (0, MZ.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": QZ("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * yZ),
            "aria-valuetext": QZ("creatorPayout:progressNext", {
              amount: gZ.toLocaleString()
            }),
            children: (0, MZ.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: CZ,
              children: [sZ.rolledOver > 0 && (0, MZ.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * sZ.rolledOver + "%"
                }
              }), sZ.memberCores > 0 && (0, MZ.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * sZ.memberCores + "%"
                }
              }), sZ.superGems > 0 && (0, MZ.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * sZ.superGems + "%"
                }
              })]
            })
          }), (0, MZ.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: CZ,
            children: (0, MZ.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, MZ.jsx)(pZ.d, {
                name: "person-running"
              })
            })
          }), (0, MZ.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, MZ.jsx)("li", {
              className: If()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: rZ > 0
              }),
              children: (0, MZ.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: QZ("creatorPayout:usd", {
                  amount: Df(rZ)
                })
              })
            }), aZ.map(((ZZ, fZ) => {
              let {
                usd: QZ,
                barSuperGems: aZ,
                state: sZ,
                distance: GZ
              } = ZZ;
              return (0, MZ.jsx)(GQ, {
                usd: QZ,
                barSuperGems: aZ,
                state: sZ,
                distance: GZ,
                leftPercent: (fZ + 1) / IZ * 100
              }, QZ)
            }))]
          }), (0, MZ.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * NZ + "%"
            }
          })]
        })
      })
    }

    function yQ(ZZ) {
      let {
        progress: fZ,
        joined: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)(), sZ = Vf(fZ, (0, IZ.o)(NZ.p) ? sQ : aQ), {
        fill: yZ,
        unlockedUsd: gZ
      } = sZ;
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(pQ, {
          track: sZ
        }), QZ && (0, MZ.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, MZ.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [yZ.rolledOver > 0 && (0, MZ.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, MZ.jsx)(ZQ, {
                part: "rolledOver"
              }), aZ("creatorPayout:legendRolledOver")]
            }), (0, MZ.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, MZ.jsx)(ZQ, {
                part: "gems"
              }), aZ(1 === fZ.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: fZ.superGems.toLocaleString()
              })]
            }), (0, MZ.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, MZ.jsx)(ZQ, {
                part: "cores"
              }), aZ(1 === fZ.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: fZ.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, MZ.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, MZ.jsxs)(rZ.k, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, MZ.jsx)(pZ.d, {
                name: "lock"
              }), gZ > 0 ? aZ("creatorPayout:withdrawAmount", {
                amount: gZ.toLocaleString()
              }) : aZ("creatorPayout:withdraw")]
            }), (0, MZ.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, MZ.jsx)(pZ.d, {
                name: "calendar"
              }), aZ("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function rQ(ZZ) {
      let {
        isOwn: fZ,
        joined: QZ,
        state: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, GZ.J)();
      let rZ = kf;
      return QZ && (rZ = "loaded" === aZ.status ? aZ.data : null), (0, MZ.jsxs)(WZ.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, MZ.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, MZ.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, MZ.jsx)(pZ.d, {
              name: "coins"
            }), sZ(fZ ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, MZ.jsx)(Wf, {})]
        }), (0, MZ.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: sZ(QZ ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), QZ && "loading" === aZ.status && (0, MZ.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, MZ.jsx)(yZ.d, {})
        }), QZ && "error" === aZ.status && (0, MZ.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: sZ("creatorPayout:failedToLoad")
        }), null !== rZ && (0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsx)(yQ, {
            progress: rZ,
            joined: QZ
          }), QZ && (0, MZ.jsx)(jf, {
            progress: rZ,
            isOwn: fZ
          })]
        })]
      })
    }

    function NQ(ZZ) {
      var fZ;
      let {
        load: {
          state: QZ,
          loadingMore: sZ,
          loadMore: pZ,
          onProduct: yZ,
          onDeleted: rZ
        }
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)(), gZ = (0, mZ.d)(), IZ = "loaded" === QZ.status ? QZ.data : null, CZ = (0, aZ.useMemo)((() => null === IZ ? [] : wZ(IZ)), [IZ]), KZ = (0, aZ.useMemo)((() => ({
        onProduct: yZ,
        onDeleted: rZ
      })), [yZ, rZ]), vZ = null !== (fZ = null === IZ || void 0 === IZ ? void 0 : IZ.cursor) && void 0 !== fZ ? fZ : null;
      return (0, MZ.jsx)(af, {
        icon: "shield-halved",
        title: NZ("creatorMonetise:queueTitle"),
        failed: NZ("creatorMonetise:queueFailed"),
        empty: NZ("creatorMonetise:queueEmpty"),
        more: NZ("creatorMonetise:queueMore"),
        status: QZ.status,
        hasGames: CZ.length > 0,
        loadingMore: sZ,
        onMore: null === vZ ? null : () => {
          pZ(vZ)
        },
        children: CZ.map((ZZ => (0, MZ.jsx)(Qf, {
          game: ZZ,
          assets: gZ,
          review: KZ
        }, ZZ.schematicId)))
      })
    }

    function gQ() {
      const {
        dbId: ZZ
      } = (0, sZ.H)(), fZ = (0, qZ.h)() && void 0 !== ZZ;
      return (0, MZ.jsx)(qZ.d.Provider, {
        value: fZ,
        children: (0, MZ.jsx)(IQ, {
          dbId: ZZ
        }, `${fZ}|${ZZ}`)
      })
    }

    function IQ(ZZ) {
      let {
        dbId: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, GZ.J)(), sZ = (0, qZ.k)(), {
        userContext: hZ
      } = (0, gZ.d)(), oZ = (0, vZ.A)(fZ, {
        refresh: !0
      }), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), AZ = (0, aZ.useRef)(null), WZ = () => {
        AZ.current ??= vZ.h.prefetch(hZ)
      };
      (0, aZ.useEffect)((() => () => {
        var ZZ;
        null === (ZZ = AZ.current) || void 0 === ZZ || ZZ.call(AZ)
      }), []);
      const SZ = void 0 === fZ,
        LZ = SZ || sZ,
        eZ = "loaded" === oZ.kind ? oZ.status.tab : null,
        XZ = "loaded" === oZ.kind && "monetiseOnboarding" === eZ && null !== oZ.status.agreement,
        dZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ || XZ,
        EZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ && !LZ,
        tZ = (0, uZ.u)(fZ, EZ),
        iZ = (0, uZ.x)(fZ, dZ),
        [HZ, kZ] = (0, aZ.useState)(null);
      null === HZ && "loading" !== iZ.status && kZ("loaded" === iZ.status && iZ.data.transactions.length > 0);
      const VZ = (0, IZ.o)(NZ.p),
        DZ = VZ && !1 === HZ,
        YZ = VZ && EZ && null === HZ,
        OZ = hZ.playerHasRank("developer"),
        FZ = SZ && OZ,
        TZ = yf(FZ),
        {
          onProduct: mZ
        } = tZ,
        {
          onReviewed: wZ
        } = TZ,
        jZ = function(ZZ, fZ) {
          const {
            userContext: QZ,
            isUserContextUpdating: sZ
          } = (0, gZ.d)(), [GZ, pZ] = (0, lZ.k)((async () => {
            const ZZ = await (0, uZ.h)(QZ, null);
            return {
              ...ZZ,
              games: xZ([], ZZ.items)
            }
          }), [QZ], ZZ && !sZ, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [yZ, rZ] = Gf("creatorMonetise:queueFailed");
          return {
            state: GZ,
            loadingMore: yZ,
            loadMore: ZZ => {
              rZ((0, uZ.h)(QZ, ZZ).then((ZZ => {
                pZ((fZ => ({
                  items: [...fZ.items, ...ZZ.items],
                  cursor: ZZ.cursor,
                  games: xZ(fZ.games, ZZ.items)
                })))
              })))
            },
            onProduct: (0, aZ.useCallback)((ZZ => {
              pZ((fZ => {
                const QZ = fZ.items.flatMap((fZ => fZ.product.schematicId !== ZZ.schematicId || fZ.product.sku !== ZZ.sku ? [fZ] : (0, UZ.e)(ZZ) ? [{
                  ...fZ,
                  product: ZZ
                }] : []));
                return {
                  ...fZ,
                  items: QZ
                }
              })), fZ(ZZ)
            }), [pZ, fZ]),
            onDeleted: (0, aZ.useCallback)((ZZ => {
              pZ((fZ => {
                const QZ = fZ.items.filter((fZ => fZ.product.schematicId !== ZZ.schematicId || fZ.product.sku !== ZZ.sku));
                return {
                  ...fZ,
                  items: QZ
                }
              }))
            }), [pZ])
          }
        }(FZ, (0, aZ.useCallback)((ZZ => {
          mZ(ZZ), wZ()
        }), [mZ, wZ])),
        [BZ, Zf] = (0, aZ.useState)(!1);
      !BZ && "loaded" === jZ.state.status && jZ.state.data.games.length > 0 && Zf(!0);
      const ff = (0, MZ.jsxs)(MZ.Fragment, {
        children: [sZ && void 0 !== fZ && (0, MZ.jsx)(qZ.c, {
          name: "loaded" === oZ.kind ? oZ.status.name : null,
          exitTo: (0, zZ.e)(fZ)
        }), !LZ && OZ && (0, MZ.jsx)(qZ.f, {
          to: (0, zZ.e)(fZ, !0)
        })]
      });
      if ("loading" === oZ.kind || FZ && "loading" === jZ.state.status || YZ) return (0, MZ.jsxs)("div", {
        className: "StudioPage",
        children: [ff, (0, MZ.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, MZ.jsx)(yZ.d, {})
        })]
      });
      if ("error" === oZ.kind) return (0, MZ.jsxs)("div", {
        className: "StudioPage",
        children: [ff, (0, MZ.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: QZ("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: Qf
      } = oZ, af = LZ && "monetiseManage" === Qf.tab ? Qf.agreement : null, sf = {
        onPointerEnter: WZ,
        onPointerDown: WZ,
        onClick: () => {
          WZ(), AZ.current = null, bZ(!0)
        }
      }, pf = (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(pZ.d, {
          name: "file-lines"
        }), QZ("creatorMonetise:agreementTitle")]
      }), rf = (0, MZ.jsx)(NQ, {
        load: jZ
      }), gf = EZ && (0, MZ.jsx)(RZ, {
        owner: LZ ? null : Qf,
        justAccepted: SZ && nZ,
        state: tZ.state
      });
      return (0, MZ.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [ff, EZ && (0, MZ.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, MZ.jsx)("h1", {
            className: "StudioPageTitle",
            children: LZ ? QZ("creatorMonetise:tab") : (0, vZ.r)(QZ, Qf)
          }), af && !sZ && (0, MZ.jsx)(rZ.g, {
            ...sf,
            children: pf
          }), af && sZ && (0, MZ.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, MZ.jsx)(rZ.g, {
              disabled: !0,
              children: pf
            }), (0, MZ.jsx)("span", {
              className: "CreatorViewNote",
              children: QZ("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), FZ && (0, MZ.jsx)(PZ, {}), FZ && BZ && rf, "monetiseOnboarding" === Qf.tab && (0, MZ.jsx)(nf, {
          status: Qf,
          isOwn: LZ,
          onAccepted: () => {
            JZ(!0)
          }
        }), "monetiseRevoked" === Qf.tab && LZ && (0, MZ.jsx)(KZ.d, {
          status: Qf
        }), DZ && gf, (dZ || "monetiseOnboarding" === Qf.tab && LZ) && (0, MZ.jsx)(rQ, {
          isOwn: LZ,
          joined: dZ,
          state: iZ
        }), !DZ && gf, FZ && !BZ && rf, FZ && (0, MZ.jsx)(Nf, {
          load: TZ
        }), cZ && af && (0, MZ.jsx)(CZ.d, {
          close: () => {
            bZ(!1)
          },
          mode: {
            kind: "read",
            accepted: af
          }
        })]
      })
    }
  },
  8533: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2269),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        children: fZ,
        className: QZ,
        padDefaultFocus: sZ = !1,
        onScrolledToEnd: rZ
      } = ZZ;
      const NZ = (0, aZ.useRef)(null),
        {
          after: gZ
        } = (0, pZ.k)(NZ, "y");
      return (0, aZ.useEffect)((() => {
        gZ || null === rZ || void 0 === rZ || rZ()
      }), [gZ, rZ]), (0, yZ.jsx)("div", {
        ref: NZ,
        className: GZ()("ScrollToEndText", QZ, {
          ScrollToEndTextMoreBelow: gZ
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": sZ || void 0,
        children: fZ
      })
    }
  },
  10445: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => pZ
    });
    const aZ = [{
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

    function sZ(ZZ) {
      let fZ, QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ZZ) {
        if (!Number.isFinite(ZZ)) return "0";
        if (Math.abs(ZZ) < 100) {
          const fZ = ZZ < 0 ? "-" : "",
            QZ = Math.abs(ZZ);
          return QZ >= 10 ? `${fZ}${QZ.toFixed(1).replace(/\.0$/,"")}` : `${fZ}${QZ.toFixed(2).replace(/\.?0+$/,"")}`
        }
        fZ = BigInt(Math.floor(ZZ))
      } else fZ = ZZ;
      const sZ = fZ < 0n ? -fZ : fZ,
        GZ = fZ < 0n ? "-" : "",
        pZ = sZ.toString();
      if (pZ.length <= QZ) return `${GZ}${pZ}`;
      const yZ = 3 * Math.floor((pZ.length - 1) / 3);
      if (yZ < 3) return `${GZ}${pZ}`;
      if (yZ > 3 * aZ.length) {
        const ZZ = pZ[0],
          fZ = pZ.slice(1, 3).replace(/0+$/, "");
        return `${GZ}${fZ?`${ZZ}.${fZ}`:ZZ}e${pZ.length-1}`
      }
      const {
        threshold: rZ,
        suffix: NZ
      } = aZ[aZ.length - yZ / 3], gZ = sZ / rZ, IZ = Number(1000n * (sZ % rZ) / rZ), CZ = Number(gZ) + IZ / 1e3;
      let KZ;
      return KZ = CZ >= 100 ? Math.floor(CZ).toString() : CZ >= 10 ? CZ.toFixed(1).replace(/\.0$/, "") : CZ.toFixed(2).replace(/\.?0+$/, ""), `${GZ}${KZ}${NZ}`
    }
    const GZ = aZ.map((ZZ => {
      let {
        threshold: fZ,
        suffix: QZ
      } = ZZ;
      return {
        threshold: Number(fZ),
        suffix: QZ
      }
    })).filter((ZZ => {
      let {
        threshold: fZ
      } = ZZ;
      return Number.isFinite(fZ)
    }));

    function pZ(ZZ) {
      const fZ = Math.abs(ZZ),
        QZ = ZZ < 0 ? "-" : "";
      for (const {
          threshold: aZ,
          suffix: sZ
        }
        of GZ)
        if (fZ >= aZ) {
          const ZZ = fZ / aZ;
          if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
          let GZ;
          return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
        } return `${QZ}${fZ}`
    }
  },
  10036: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => cZ,
      B: () => qZ,
      E: () => oZ,
      G: () => JZ,
      H: () => hZ,
      K: () => IZ,
      N: () => NZ,
      Q: () => KZ,
      b: () => vZ,
      d: () => yZ,
      e: () => pZ,
      g: () => uZ,
      i: () => CZ,
      m: () => gZ,
      p: () => GZ,
      t: () => sZ,
      w: () => nZ
    });
    var aZ = QZ(8460);
    const sZ = 2e3,
      GZ = 2e4;

    function pZ(ZZ) {
      return ZZ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function yZ(ZZ) {
      return ZZ.replace(/\$/g, "\\$")
    }
    const rZ = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function NZ(ZZ, fZ) {
      rZ.lastIndex = fZ;
      const QZ = rZ.exec(ZZ);
      return QZ.index + QZ[0].length
    }

    function gZ(ZZ) {
      return (0, aZ.t)(ZZ, /\s+/g, (0, aZ.q)(".!?")).flatMap((ZZ => ZZ.split("\n")))
    }

    function IZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
      const aZ = [...ZZ.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ZZ => ZZ.index)),
        sZ = aZ.filter((ZZ => ZZ < fZ)),
        GZ = aZ.find((ZZ => ZZ >= QZ));
      return [0 === sZ.length ? 0 : sZ.at(-1) + 1, void 0 === GZ ? ZZ.length : GZ + 1]
    }

    function CZ(ZZ, fZ) {
      const QZ = ZZ.charCodeAt(fZ - 1);
      return ZZ.slice(0, fZ > 0 && fZ < ZZ.length && QZ >= 55296 && QZ <= 56319 ? fZ - 1 : fZ)
    }

    function KZ(ZZ, fZ) {
      return `${fZ}${ZZ.replace(/\\/g,"\\\\").split(fZ).join(`\\${fZ}`)}${fZ}`
    }

    function vZ(ZZ) {
      return ZZ.charAt(0).toUpperCase() + ZZ.slice(1)
    }

    function uZ(ZZ) {
      return Math.round(ZZ).toLocaleString("en-US")
    }

    function qZ(ZZ) {
      return ZZ.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ZZ => "" !== ZZ))
    }
    const zZ = 3;

    function hZ(ZZ, fZ) {
      return qZ(ZZ).filter((ZZ => ZZ.length >= zZ && !/\d/.test(ZZ))).map((ZZ => `${ZZ} ${fZ}`))
    }

    function oZ(ZZ) {
      return ZZ.split(/[\s:_]+/).filter((ZZ => "" !== ZZ)).map(pZ).join("[`:_\\s]+")
    }

    function nZ(ZZ) {
      return qZ(ZZ.split(".").pop())
    }

    function JZ(ZZ) {
      return ZZ.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function cZ(ZZ) {
      let fZ = null;
      return () => {
        const QZ = fZ ??= ZZ();
        return QZ.catch((() => {
          fZ === QZ && (fZ = null)
        })), QZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);