export const id = 155;
export const ids = [155];
export const modules = {
  10438: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => Sa
    });
    aD(8675);
    var cD = aD(70),
      mD = aD(2092),
      kD = aD(1522),
      TD = aD(1911),
      vD = aD(2025),
      nD = aD(2012),
      sD = aD(1450),
      ID = aD(1454),
      uD = aD(1170),
      yD = aD(10441),
      SD = aD(10447),
      CD = aD(7997),
      FD = aD(10459),
      jD = aD(10404),
      VD = aD(10413),
      eD = (aD(10411), aD(442)),
      bD = aD(1574),
      WD = aD(715),
      wD = aD(2062),
      MD = aD(7748),
      AD = aD(2079),
      PD = aD(8683),
      ND = aD(1583),
      GD = aD(2361),
      tD = aD(6395),
      KD = aD(3166),
      HD = aD(1435);
    const QD = 8,
      rD = "q";
    async function qD(DD, ED) {
      const aD = await wD.b.getPublishedGamePreviews(DD, {
        searchQuery: ED,
        pageNumber: 1,
        pageSize: QD,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, eD.pb)(aD.results)
    }

    function BD(DD) {
      var ED, aD;
      let {
        game: cD,
        opening: mD,
        dimmed: nD,
        failed: sD,
        onOpen: ID
      } = DD;
      const {
        t: uD
      } = (0, kD.H)();
      return (0, HD.jsxs)("li", {
        children: [(0, HD.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": mD || nD,
          "aria-busy": mD,
          onClick: ID,
          children: [(0, HD.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, HD.jsx)(PD.d, {
              game: cD
            })
          }), (0, HD.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, HD.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: cD.name
            }), (0, HD.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, HD.jsx)("span", {
                children: uD("studio:liveCcu", {
                  players: (0, WD.I)(null !== (ED = cD.ccu) && void 0 !== ED ? ED : 0)
                })
              }), (0, HD.jsxs)("span", {
                title: uD("general:favourites"),
                children: [(0, HD.jsx)(TD.e, {
                  name: "heart"
                }), " ", (0, WD.I)(null !== (aD = cD.favourites) && void 0 !== aD ? aD : 0)]
              })]
            })]
          }), mD ? (0, HD.jsx)(vD.c, {
            loaderType: "Secondary"
          }) : (0, HD.jsx)(TD.e, {
            name: "arrow-right"
          })]
        }), (0, HD.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: sD && uD("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function JD(DD) {
      let {
        games: ED
      } = DD;
      const {
        userContext: aD
      } = (0, ID.d)(), mD = (0, AD.useNavigatePreserveSearch)(), [kD, TD] = (0, cD.useState)(null), [vD, nD] = (0, cD.useState)(null), sD = (0, KD.e)();
      return (0, HD.jsx)(HD.Fragment, {
        children: ED.map((DD => (0, HD.jsx)(BD, {
          game: DD,
          opening: kD === DD.schematicId,
          dimmed: null !== kD && kD !== DD.schematicId,
          failed: vD === DD.schematicId,
          onOpen: () => {
            (async DD => {
              if (null === kD) {
                TD(DD), nD(null);
                try {
                  const {
                    ownerDbId: ED
                  } = await (0, FD.g)(aD, DD);
                  sD.current && mD((0, VD.e)(ED, !0))
                } catch (ED) {
                  console.error("Failed to open a game's creator", ED), sD.current && (TD(null), nD(DD))
                }
              }
            })(DD.schematicId)
          }
        }, DD.schematicId)))
      })
    }
    const RD = (0, cD.memo)((function(DD) {
      var ED;
      let {
        player: aD,
        games: cD
      } = DD;
      const {
        t: mD
      } = (0, kD.H)(), vD = "fulfilled" === aD.status ? aD.value : null, nD = "fulfilled" === cD.status ? cD.value : [], sD = null === vD && 0 === nD.length, ID = "rejected" === aD.status && "rejected" === cD.status, uD = [sD && !ID ? (yD = "rejected" === aD.status, SD = "rejected" === cD.status, yD ? "creatorMonetise:findNoGames" : SD ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === aD.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === cD.status ? "creatorMonetise:findGamesFailed" : null];
      var yD, SD;
      return (0, HD.jsxs)(HD.Fragment, {
        children: [!sD && (0, HD.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== vD && (0, HD.jsx)("li", {
            children: (0, HD.jsxs)(AD.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, VD.e)(vD.dbId, !0),
              children: [(0, HD.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, HD.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (ED = vD.name) && void 0 !== ED ? ED : vD.dbId
                }), (0, HD.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: mD("creatorMonetise:findPlayer")
                })]
              }), (0, HD.jsx)(TD.e, {
                name: "arrow-right"
              })]
            })
          }), (0, HD.jsx)(JD, {
            games: nD
          })]
        }), uD.map((DD => null !== DD && (0, HD.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: mD(DD)
        }, DD)))]
      })
    }));

    function XD() {
      var DD, ED;
      const {
        t: aD
      } = (0, kD.H)(), {
        userContext: mD
      } = (0, ID.d)(), [vD, sD] = (0, MD.m)(), uD = null !== (DD = null === (ED = vD.get(rD)) || void 0 === ED ? void 0 : ED.trim()) && void 0 !== DD ? DD : "", [yD, SD] = (0, cD.useState)(uD), [FD, jD] = (0, cD.useState)(!1), [VD, eD] = (0, cD.useState)(null), WD = (0, cD.useRef)(0), wD = (0, cD.useRef)(null), AD = (0, cD.useRef)(null), PD = DD => {
        const ED = ++WD.current;
        jD(!0), async function(DD, ED) {
          const [aD, cD] = await Promise.allSettled([ED.length > bD.j ? null : (0, CD.o)(DD, ED), qD(DD, ED)]);
          for (const mD of [aD, cD]) "rejected" === mD.status && console.error("Failed to search for a creator", mD.reason);
          return {
            player: aD,
            games: cD
          }
        }(mD, DD).then((DD => {
          ED === WD.current && (eD({
            ...DD,
            search: ED
          }), jD(!1))
        }))
      }, KD = () => {
        const DD = yD.trim();
        DD !== uD ? sD((ED => {
          (0, MD.i)(ED, rD, "" === DD ? null : DD)
        })) : "" === DD || FD || PD(DD)
      };
      return (0, cD.useEffect)((() => {
        SD(uD), null !== wD.current && (wD.current.value = uD), "" === uD ? (WD.current++, eD(null), jD(!1)) : PD(uD)
      }), [uD]), (0, tD.c)(AD, FD), (0, HD.jsxs)(ND.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, HD.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, HD.jsx)(TD.e, {
            name: "magnifying-glass"
          }), aD("creatorMonetise:findTitle")]
        }), (0, HD.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, HD.jsx)(GD.c, {
            domRef: wD,
            defaultValue: uD,
            placeholderText: aD("creatorMonetise:findPlaceholder"),
            ariaLabel: aD("creatorMonetise:findPlaceholder"),
            onValueChange: SD,
            onEnter: KD,
            enterKeyHint: "search"
          }), (0, HD.jsx)(nD.h, {
            disabled: "" === yD.trim() && "" === uD,
            loading: FD,
            onClick: KD,
            children: aD("general:search")
          })]
        }), null !== VD && (0, HD.jsx)("div", {
          ref: AD,
          className: "StudioMonetiseFound",
          children: (0, HD.jsx)(RD, {
            player: VD.player,
            games: VD.games
          }, `${VD.search}|${FD}`)
        })]
      })
    }
    var oD = aD(10471),
      LD = aD(2108),
      xD = aD(10480),
      iD = aD(10465),
      zD = aD(10660);
    const fD = oD.n - 5;

    function lD(DD) {
      let {
        canEdit: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), cD = (0, jD.j)(), mD = (0, HD.jsxs)(HD.Fragment, {
        children: [aD("creatorMonetise:noGamesLink"), (0, HD.jsx)(TD.e, {
          name: "arrow-right"
        })]
      });
      return (0, HD.jsxs)(ND.c, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, HD.jsx)(TD.e, {
          name: "gamepad"
        }), (0, HD.jsx)("p", {
          children: aD(ED ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), ED && cD && (0, HD.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: mD
        }), ED && !cD && (0, HD.jsx)(AD.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: LD.u.myGames,
          children: mD
        })]
      })
    }

    function hD(DD) {
      let {
        game: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), cD = (0, jD.j)(), mD = ED.products.filter((DD => "membership" === DD.kind)).length, vD = ED.products.filter(oD.h).length, nD = ED.products.filter(zD.z).length;
      return (0, HD.jsx)("li", {
        children: (0, HD.jsxs)(AD.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, VD.i)(ED.schematicId, cD),
          children: [(0, HD.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, HD.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: ED.published ? ED.name : aD("creatorMonetise:gameDraft", {
                name: ED.name
              })
            }), (0, HD.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [aD("creatorMonetise:gameCounts", {
                products: ED.products.length - mD,
                memberships: mD
              }), nD > 0 && (0, HD.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: aD("creatorMonetise:gameRejected", {
                  count: nD
                })
              }), vD > 0 && (0, HD.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: aD("creatorMonetise:gameInReview", {
                  count: vD
                })
              })]
            })]
          }), (0, HD.jsx)(TD.e, {
            name: "arrow-right"
          })]
        })
      })
    }

    function YD(DD) {
      let {
        owner: ED,
        justAccepted: aD,
        state: cD
      } = DD;
      const {
        t: mD
      } = (0, kD.H)(), nD = null === ED, sD = "loaded" === cD.status ? cD.data : null, ID = null === sD ? 0 : (0, iD.c)(sD);
      return (0, HD.jsxs)(HD.Fragment, {
        children: [aD && (0, HD.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, HD.jsx)(TD.e, {
            name: "circle-check"
          }), mD("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === ED || void 0 === ED ? void 0 : ED.tab) && (0, HD.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, HD.jsx)(TD.e, {
            name: "ban"
          }), mD("creatorMonetise:offForCreator")]
        }), "loading" === cD.status && (0, HD.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, HD.jsx)(vD.c, {})
        }), "error" === cD.status && (0, HD.jsx)("div", {
          className: "StudioPageMessage",
          children: mD("creatorMonetise:productsFailed")
        }), null !== sD && 0 === sD.length && (0, HD.jsx)(lD, {
          canEdit: nD
        }), null !== sD && sD.length > 0 && (0, HD.jsxs)(ND.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, HD.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, HD.jsx)(TD.e, {
              name: "gamepad"
            }), mD(nD ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), nD && ID >= fD && (0, HD.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, HD.jsx)(TD.e, {
              name: "hourglass"
            }), mD("creatorMonetise:reviewCap", {
              ...xD.e,
              count: ID
            })]
          }), (0, HD.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: sD.map((DD => (0, HD.jsx)(hD, {
              game: DD
            }, DD.schematicId)))
          })]
        })]
      })
    }
    var UD = aD(8598),
      pD = aD(10254),
      gD = aD(10667);

    function ZD(DD, ED) {
      const aD = new Set(DD);
      for (const cD of ED) aD.add(cD.product.schematicId);
      return [...aD]
    }

    function OD(DD) {
      let {
        items: ED,
        games: aD
      } = DD;
      return aD.flatMap((DD => {
        const aD = ED.filter((ED => ED.product.schematicId === DD));
        return 0 === aD.length ? [] : [{
          schematicId: DD,
          items: aD
        }]
      }))
    }

    function dD(DD) {
      var ED;
      let {
        schematicId: aD,
        items: cD
      } = DD;
      return null !== (ED = cD[0].gameName) && void 0 !== ED ? ED : aD
    }

    function DE(DD) {
      let {
        items: ED,
        gamesWithMore: aD,
        cursor: cD
      } = DD;
      return {
        games: OD({
          items: ED,
          games: ZD([], ED)
        }).map((DD => ({
          ...DD,
          more: aD.includes(DD.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: cD
      }
    }
    var EE = aD(10372),
      aE = aD(10673),
      cE = aD(10713);

    function mE() {}
    const kE = (0, cD.memo)((function(DD) {
      var ED, aD;
      let {
        game: cD,
        counts: mD,
        players: vD,
        assets: nD,
        review: sD,
        footer: ID
      } = DD;
      const {
        t: uD
      } = (0, kD.H)(), {
        schematicId: yD,
        items: SD
      } = cD, [{
        product: CD,
        ownerName: FD
      }] = SD, jD = void 0 !== sD, eD = (null !== (ED = null === mD || void 0 === mD ? void 0 : mD.sold) && void 0 !== ED ? ED : 0) > 0 || SD.some((DD => "product" === DD.product.kind && null !== DD.product.live));
      return (0, HD.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, HD.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, HD.jsxs)(AD.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, VD.i)(yD),
            children: [uD("creatorMonetise:queueOpen", {
              game: dD(cD),
              creator: null !== FD && void 0 !== FD ? FD : CD.ownerDbId
            }), (0, HD.jsx)(TD.e, {
              name: "arrow-right"
            })]
          }), (0, HD.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== vD && (0, HD.jsx)(EE.c, {
              ccu: vD
            }), eD && (0, HD.jsx)(cE.d, {
              schematicId: yD,
              name: dD(cD),
              count: null !== (aD = null === mD || void 0 === mD ? void 0 : mD.sold) && void 0 !== aD ? aD : null
            })]
          })]
        }), (0, HD.jsx)("ul", {
          className: "CreatorProductRows",
          children: SD.map((DD => {
            var ED, aD, cD;
            const kD = null === mD || void 0 === mD ? void 0 : mD.bySku.find((ED => {
              let {
                sku: aD
              } = ED;
              return aD === DD.product.sku
            }));
            return (0, HD.jsx)(aE.c, {
              product: DD.product,
              count: null === mD ? null : null !== (ED = null === kD || void 0 === kD ? void 0 : kD.count) && void 0 !== ED ? ED : 0,
              assets: nD,
              isDeveloper: jD,
              onProduct: null !== (aD = null === sD || void 0 === sD ? void 0 : sD.onProduct) && void 0 !== aD ? aD : mE,
              onDeleted: null !== (cD = null === sD || void 0 === sD ? void 0 : sD.onDeleted) && void 0 !== cD ? cD : mE,
              inReviewQueue: jD
            }, DD.product.sku)
          }))
        }), ID]
      })
    }));

    function TE(DD) {
      let {
        icon: ED,
        title: aD,
        failed: cD,
        empty: mD,
        more: kD,
        status: sD,
        hasGames: ID,
        loadingMore: uD,
        onMore: yD,
        children: SD
      } = DD;
      return (0, HD.jsxs)(ND.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, HD.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, HD.jsx)(TD.e, {
            name: ED
          }), aD]
        }), "loading" === sD && (0, HD.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, HD.jsx)(vD.c, {})
        }), "error" === sD && (0, HD.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: cD
        }), "loaded" === sD && !ID && null === yD && (0, HD.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: mD
        }), ID && (0, HD.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: SD
        }), null !== yD && (0, HD.jsx)(nD.h, {
          className: "StudioMonetiseProductsMore",
          loading: uD,
          onClick: yD,
          children: kD
        })]
      })
    }
    var vE = aD(1870);

    function nE(DD) {
      const [ED, aD] = (0, cD.useState)(!1);
      return [ED, (0, cD.useCallback)((ED => {
        aD(!0), ED.catch((ED => {
          console.error(`Failed to load more: ${DD}`, ED), vE.NotificationProvider.showAlertPopup({
            title: DD
          })
        })).finally((() => {
          aD(!1)
        }))
      }), [DD])]
    }
    const sE = 1500;

    function IE(DD) {
      const {
        userContext: ED,
        isUserContextUpdating: aD
      } = (0, ID.d)(), [mD, kD] = (0, cD.useState)(0), [TD, vD] = (0, cD.useState)(0);
      (0, cD.useEffect)((() => {
        const DD = setTimeout((() => {
          vD(mD)
        }), sE);
        return () => {
          clearTimeout(DD)
        }
      }), [mD]);
      const [nD, sD] = (0, pD.f)((async () => DE(await (0, FD.z)(ED, null))), [ED, TD], DD && !aD, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), uD = (0, cD.useCallback)((async DD => {
        const aD = await (0, FD.z)(ED, DD);
        sD((ED => function(DD, ED, aD) {
          if (DD.cursor !== ED) return DD;
          const {
            games: cD,
            cursor: mD
          } = DE(aD);
          return {
            games: [...DD.games, ...cD],
            cursor: mD
          }
        }(ED, DD, aD)))
      }), [ED, sD]), yD = (0, cD.useCallback)((async (DD, aD) => {
        const cD = await (0, FD.z)(ED, aD, DD);
        sD((ED => function(DD, ED, aD, cD) {
          const mD = DD.games.flatMap((DD => {
            var mD;
            if (DD.schematicId !== ED || (null === (mD = DD.more) || void 0 === mD ? void 0 : mD.from) !== aD) return [DD];
            const kD = null === aD ? cD.items : [...DD.items, ...cD.items];
            return 0 === kD.length ? [] : [{
              schematicId: ED,
              items: kD,
              more: null === cD.cursor ? null : {
                from: cD.cursor
              }
            }]
          }));
          return {
            ...DD,
            games: mD
          }
        }(ED, DD, aD, cD)))
      }), [ED, sD]), SD = (0, cD.useCallback)((() => {
        kD((DD => DD + 1))
      }), []);
      return (0, cD.useMemo)((() => ({
        state: nD,
        loadMoreGames: uD,
        loadMoreOfGame: yD,
        onReviewed: SD
      })), [nD, uD, yD, SD])
    }
    const uE = (0, cD.memo)((function(DD) {
        let {
          game: ED,
          counts: aD,
          players: cD,
          assets: mD,
          loadMoreOfGame: TD
        } = DD;
        const {
          t: vD
        } = (0, kD.H)(), [sD, ID] = nE("creatorMonetise:onSaleFailed"), {
          schematicId: uD,
          more: yD
        } = ED;
        return (0, HD.jsx)(kE, {
          game: ED,
          counts: aD,
          players: cD,
          assets: mD,
          footer: null !== yD && (0, HD.jsx)(nD.h, {
            className: "StudioMonetiseProductsMore",
            loading: sD,
            onClick: () => {
              ID(TD(uD, yD.from))
            },
            children: vD("creatorMonetise:onSaleMoreOfGame", {
              game: dD(ED)
            })
          })
        })
      })),
      yE = (0, cD.memo)((function(DD) {
        let {
          load: {
            state: ED,
            loadMoreGames: aD,
            loadMoreOfGame: cD
          }
        } = DD;
        const {
          t: mD
        } = (0, kD.H)(), TD = (0, UD.e)(), [vD, nD] = nE("creatorMonetise:onSaleFailed"), sD = "loaded" === ED.status ? ED.data.games : [], ID = "loaded" === ED.status ? ED.data.cursor : null, uD = (0, gD.i)(sD);
        return (0, HD.jsx)(TE, {
          icon: "store",
          title: mD("creatorMonetise:onSaleTitle"),
          failed: mD("creatorMonetise:onSaleFailed"),
          empty: mD("creatorMonetise:onSaleEmpty"),
          more: mD("creatorMonetise:onSaleMoreGames"),
          status: ED.status,
          hasGames: sD.length > 0,
          loadingMore: vD,
          onMore: null === ID ? null : () => {
            nD(aD(ID))
          },
          children: sD.map((DD => (0, HD.jsx)(uE, {
            game: DD,
            ...uD(DD.schematicId),
            assets: TD,
            loadMoreOfGame: cD
          }, DD.schematicId)))
        })
      }));
    var SE = aD(1399),
      CE = aD.n(SE),
      FE = aD(1407),
      jE = aD(3104),
      VE = aD(4904),
      eE = aD(4072);
    const bE = [{
      id: "Products",
      icon: (0, HD.jsx)("img", {
        src: eE.c[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, HD.jsx)(VE.e, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function WE() {
      const {
        t: DD
      } = (0, kD.H)(), {
        userContext: ED
      } = (0, ID.d)(), aD = (0, jD.j)(), cD = ED.isLoggedIn();
      return (0, HD.jsx)(nD.Y, {
        className: "StudioMonetiseFix",
        disabled: aD,
        onClick: aD ? void 0 : () => {
          cD ? FE.f.openAccountSettings() : (0, jE.f)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: DD(cD ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function wE() {
      const {
        t: DD
      } = (0, kD.H)(), ED = (0, jD.j)();
      return (0, HD.jsx)(nD.Y, {
        className: "StudioMonetiseFix",
        disabled: ED,
        href: LD.u.myGames,
        onClick: () => {
          (0, AD.navigatePreserveSearch)(LD.u.myGames)
        },
        children: DD("studio:myGames")
      })
    }

    function ME(DD) {
      let {
        status: ED,
        isOwn: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)();
      return (0, HD.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: CD.k.map((DD => {
          const mD = ED.requirements[DD];
          return (0, HD.jsxs)(ND.c, {
            level: 2,
            surface: "card",
            as: "li",
            className: CE()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: mD
            }),
            children: [(0, HD.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, HD.jsx)(TD.e, {
                name: mD ? "check" : "xmark"
              })
            }), (0, HD.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, HD.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: cD(`creatorMonetise:${DD}`)
              }), !mD && (0, HD.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: cD(`creatorMonetise:${DD}How`)
              })]
            }), !mD && aD && "accountLogin" === DD && (0, HD.jsx)(WE, {}), !mD && aD && "creatorRank" === DD && (0, HD.jsx)(wE, {})]
          }, DD)
        }))
      })
    }

    function AE(DD) {
      let {
        status: ED,
        isOwn: aD,
        onAccepted: mD
      } = DD;
      const {
        t: vD
      } = (0, kD.H)(), [sD, ID] = (0, cD.useState)(!1), uD = null !== ED.agreement, SD = (0, jD.j)(), {
        unmetCount: FD,
        canAccept: VD
      } = (0, CD.w)(ED, aD && !SD), eD = function(DD) {
        return 0 === DD ? null : 1 === DD ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(FD);
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsxs)(ND.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, HD.jsx)(nD.M, {}), (0, HD.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, HD.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, HD.jsx)(TD.e, {
                name: "sparkle"
              })
            }), (0, HD.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: aD ? vD("creatorMonetise:onboardingTitle") : (0, CD.s)(vD, ED)
            })]
          }), (0, HD.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: bE.map((DD => {
              let {
                id: ED,
                icon: aD,
                titleKey: cD,
                bodyKey: mD
              } = DD;
              return (0, HD.jsxs)(ND.c, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, HD.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: aD
                }), (0, HD.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: vD(cD)
                }), (0, HD.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: vD(mD)
                })]
              }, ED)
            }))
          }), aD && uD && (0, HD.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: vD("creatorMonetise:reacceptLine")
          }), !uD && (FD > 0 || !aD) && (0, HD.jsx)(ME, {
            status: ED,
            isOwn: aD
          }), aD && (0, HD.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, HD.jsxs)(nD.m, {
              className: "StudioMonetiseAccept",
              disabled: !VD,
              onClick: SD ? void 0 : () => {
                ID(!0)
              },
              children: [(0, HD.jsx)(TD.e, {
                name: 0 === FD ? CD.t.icon : "lock"
              }), vD(null !== eD && void 0 !== eD ? eD : CD.t.labelKey)]
            })
          })]
        }), sD && (0, HD.jsx)(yD.c, {
          close: () => {
            ID(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: mD
          }
        })]
      })
    }
    var PE = aD(1877),
      NE = aD(8743);
    const GE = [{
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

    function tE() {
      const {
        t: DD
      } = (0, kD.H)(), [ED, aD] = (0, cD.useState)(!1), mD = () => {
        aD(!1)
      };
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": DD("creatorPayout:help"),
          onClick: () => {
            aD(!0)
          },
          children: (0, HD.jsx)(TD.e, {
            name: "circle-question"
          })
        }), ED && (0, HD.jsx)(PE.h, {
          close: mD,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: mD
          },
          children: (0, HD.jsxs)(NE.b, {
            className: "CreatorPayoutHelpBody",
            children: [(0, HD.jsx)("p", {
              children: DD("creatorPayout:helpIntro")
            }), (0, HD.jsx)("ul", {
              children: GE.map((ED => {
                let {
                  icon: aD,
                  key: cD
                } = ED;
                return (0, HD.jsxs)("li", {
                  children: [(0, HD.jsx)(TD.e, {
                    name: aD
                  }), DD(cD)]
                }, cD)
              }))
            }), (0, HD.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: DD("creatorPayout:helpYours")
            }), (0, HD.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: DD("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var KE = aD(7871);
    const HE = 110.01100110011001,
      QE = HE / .23,
      rE = 5.99;
    const qE = [50, 100, 150, 250, 500, 750, 1e3],
      BE = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function JE(DD) {
      const ED = qE.find((ED => ED > DD));
      if (void 0 !== ED) return ED;
      const {
        fromUsd: aD,
        stepUsd: cD
      } = BE.reduce(((ED, aD) => aD.fromUsd <= DD ? aD : ED));
      return aD + (Math.floor((DD - aD) / cD) + 1) * cD
    }

    function RE(DD) {
      return Math.round(DD * QE)
    }

    function XE(DD) {
      const ED = [];
      for (let aD = JE(0);; aD = JE(aD)) {
        const cD = RE(aD),
          mD = DD >= cD;
        if (ED.push({
            payoutUsd: aD,
            barSuperGems: cD,
            reached: mD
          }), !mD) return ED
      }
    }
    var oE = aD(2722),
      LE = aD(10724);
    const xE = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: XE(0),
      transactions: []
    };

    function iE(DD, ED) {
      let {
        visible: aD,
        fading: cD
      } = ED;
      const {
        milestones: mD,
        rolledOver: kD,
        barPosition: TD
      } = DD, vD = mD.length - 1, nD = Math.max(0, vD - (aD - 1)), sD = 0 === nD ? 0 : mD[nD - 1].payoutUsd, ID = 0 === nD ? 0 : mD[nD - 1].barSuperGems, uD = aD + cD, yD = [];
      for (let AD = nD, PD = sD; yD.length < uD; AD++) {
        var SD, CD;
        const DD = AD < mD.length ? mD[AD] : null;
        PD = null !== (SD = null === DD || void 0 === DD ? void 0 : DD.payoutUsd) && void 0 !== SD ? SD : JE(PD);
        const ED = AD < vD ? "reached" : AD === vD ? "next" : "ahead",
          cD = Math.max(0, yD.length + 1 - aD);
        yD.push({
          usd: PD,
          barSuperGems: null !== (CD = null === DD || void 0 === DD ? void 0 : DD.barSuperGems) && void 0 !== CD ? CD : RE(PD),
          state: ED,
          distance: cD
        })
      }
      const FD = DD => {
          let ED = ID;
          for (const [aD, cD] of yD.entries()) {
            if (DD < cD.barSuperGems) return (0, oE.e)((aD + (DD - ED) / (cD.barSuperGems - ED)) / uD, 0, 1);
            ED = cD.barSuperGems
          }
          return 1
        },
        jD = FD(TD),
        VD = Math.min(jD, FD(kD)),
        eD = Math.max(0, DD.superGems),
        bD = (WD = DD.memberCoreDays, Math.round(WD * rE * HE / 7));
      var WD;
      const wD = eD + bD === 0 ? 0 : bD / (eD + bD),
        MD = jD - VD;
      return {
        startUsd: sD,
        milestones: yD,
        fadeFrom: aD / uD,
        filled: jD,
        fill: {
          rolledOver: VD,
          superGems: MD * (1 - wD),
          memberCores: MD * wD
        },
        unlockedUsd: 0 === vD ? 0 : mD[vD - 1].payoutUsd,
        nextUsd: mD[vD].payoutUsd
      }
    }

    function zE(DD) {
      return DD < 1e4 ? DD.toLocaleString() : (0, LE.b)(DD)
    }
    var fE = aD(10719),
      lE = aD(10686);

    function hE(DD) {
      let {
        line: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), cD = function(DD) {
        return null !== DD.priceSuperGems && DD.barSuperGems < DD.priceSuperGems ? DD.priceSuperGems : null
      }(ED);
      return (0, HD.jsxs)("span", {
        className: CE()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== cD && ED.barSuperGems <= 0
        }),
        children: [(0, HD.jsx)(VE.g, {}), null !== cD && (0, HD.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: cD.toLocaleString()
        }), ED.barSuperGems.toLocaleString(), null !== ED.reason && (0, HD.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: aD(`creatorPayout:reason_${ED.reason}`)
        })]
      })
    }

    function YE(DD, ED) {
      var aD, cD;
      switch (ED.kind) {
        case "adjustment":
          return null !== (aD = ED.note) && void 0 !== aD ? aD : DD("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (cD = ED.productName) && void 0 !== cD ? cD : ED.sku
      }
    }
    const UE = (0, cD.memo)((function(DD) {
        var ED, aD;
        let {
          line: cD,
          isOwn: mD
        } = DD;
        const {
          t: TD,
          selectedLanguage: vD
        } = (0, kD.H)(), nD = (0, fE.d)(vD.code, null !== (ED = null === (aD = cD.purchase) || void 0 === aD ? void 0 : aD.at) && void 0 !== ED ? ED : cD.at);
        return (0, HD.jsxs)(ND.c, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, HD.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, HD.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: YE(TD, cD)
            }), (0, HD.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== cD.gameName || null !== cD.purchase) && (0, HD.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== cD.gameName && (0, HD.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: cD.gameName
                }), null !== cD.purchase && (0, HD.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, lE.b)(TD, cD.purchase.buyerName, cD.purchase.byCreator, mD)
                })]
              }), (0, HD.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: nD
              })]
            })]
          }), (0, HD.jsx)(hE, {
            line: cD
          })]
        })
      })),
      pE = 5,
      gE = 10;

    function ZE(DD) {
      let {
        children: ED
      } = DD;
      return (0, HD.jsx)(HD.Fragment, {
        children: (0, KE.d)() && ED
      })
    }

    function OE(DD, ED, aD) {
      return (0, HD.jsx)(UE, {
        line: DD,
        isOwn: aD
      }, ED)
    }

    function dE(DD) {
      let {
        progress: ED,
        isOwn: aD
      } = DD;
      const {
        t: mD
      } = (0, kD.H)(), [vD, nD] = (0, cD.useState)(!1), {
        transactions: sD
      } = ED, ID = sD.slice(0, vD ? gE : pE);
      return (0, HD.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, HD.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: mD(null === ED.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === sD.length && (0, HD.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: mD("creatorPayout:salesNone")
        }), sD.length > 0 && (0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [ID.map(((DD, ED) => OE(DD, ED, aD))), vD && (0, HD.jsx)(ZE, {
              children: sD.slice(gE).map(((DD, ED) => OE(DD, gE + ED, aD)))
            })]
          }), !vD && ID.length < sD.length && (0, HD.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, HD.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                nD(!0)
              },
              children: [mD("creatorPayout:showMore", {
                count: sD.length - ID.length
              }), (0, HD.jsx)(TD.e, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const Da = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function Ea(DD) {
      let {
        part: ED
      } = DD;
      return (0, HD.jsx)("span", {
        className: Da[ED]
      })
    }
    var aa = aD(2032);
    const ca = 4,
      ma = {
        visible: 7,
        fading: 2
      },
      ka = {
        visible: 3,
        fading: 1
      },
      Ta = 992;

    function va(DD, ED) {
      return (0, sD.h)(DD, ED) || (0, sD.f)(DD, ED) && DD < Ta
    }
    const na = (0, cD.memo)((function(DD) {
      let {
        usd: ED,
        barSuperGems: aD,
        state: mD,
        leftPercent: vD,
        distance: nD
      } = DD;
      const {
        t: sD
      } = (0, kD.H)(), ID = (0, cD.useRef)(null), uD = "next" === mD;
      return (0, aa.b)(ID, uD), (0, HD.jsxs)("li", {
        ref: ID,
        className: CE()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${mD}`, nD > 0 && `CreatorPayoutTrackMilestone_far${nD}`),
        style: {
          left: `${vD}%`
        },
        children: [uD && (0, HD.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, HD.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: sD("creatorPayout:usd", {
            amount: zE(ED)
          })
        }), (0, HD.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === mD && (0, HD.jsx)(TD.e, {
            name: "check"
          })
        }), (0, HD.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, HD.jsx)(VE.g, {}), (0, LE.b)(aD)]
        })]
      })
    }));

    function sa(DD) {
      let {
        track: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), {
        milestones: cD,
        fill: mD,
        filled: vD,
        startUsd: nD,
        fadeFrom: sD,
        nextUsd: ID
      } = ED, uD = cD.length, yD = {
        transform: `translateX(${0===vD?"-100%":`max(${100*(vD-1)}%, -100% + ${ca}px)`})`
      };
      return (0, HD.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, HD.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [vD > 0 && (0, HD.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*vD}%, ${ca}px)`
            }
          }), (0, HD.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": aD("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * vD),
            "aria-valuetext": aD("creatorPayout:progressNext", {
              amount: ID.toLocaleString()
            }),
            children: (0, HD.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: yD,
              children: [mD.rolledOver > 0 && (0, HD.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * mD.rolledOver + "%"
                }
              }), mD.memberCores > 0 && (0, HD.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * mD.memberCores + "%"
                }
              }), mD.superGems > 0 && (0, HD.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * mD.superGems + "%"
                }
              })]
            })
          }), (0, HD.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: yD,
            children: (0, HD.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, HD.jsx)(TD.e, {
                name: "person-running"
              })
            })
          }), (0, HD.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, HD.jsx)("li", {
              className: CE()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: nD > 0
              }),
              children: (0, HD.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: aD("creatorPayout:usd", {
                  amount: zE(nD)
                })
              })
            }), cD.map(((DD, ED) => {
              let {
                usd: aD,
                barSuperGems: cD,
                state: mD,
                distance: kD
              } = DD;
              return (0, HD.jsx)(na, {
                usd: aD,
                barSuperGems: cD,
                state: mD,
                distance: kD,
                leftPercent: (ED + 1) / uD * 100
              }, aD)
            }))]
          }), (0, HD.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * sD + "%"
            }
          })]
        })
      })
    }

    function Ia(DD) {
      let {
        progress: ED,
        joined: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)(), mD = iE(ED, (0, uD.k)(va) ? ka : ma), {
        fill: vD,
        unlockedUsd: sD
      } = mD;
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(sa, {
          track: mD
        }), aD && (0, HD.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, HD.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [vD.rolledOver > 0 && (0, HD.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, HD.jsx)(Ea, {
                part: "rolledOver"
              }), cD("creatorPayout:legendRolledOver")]
            }), (0, HD.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, HD.jsx)(Ea, {
                part: "gems"
              }), cD(1 === ED.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: ED.superGems.toLocaleString()
              })]
            }), (0, HD.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, HD.jsx)(Ea, {
                part: "cores"
              }), cD(1 === ED.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: ED.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, HD.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, HD.jsxs)(nD.m, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, HD.jsx)(TD.e, {
                name: "lock"
              }), sD > 0 ? cD("creatorPayout:withdrawAmount", {
                amount: sD.toLocaleString()
              }) : cD("creatorPayout:withdraw")]
            }), (0, HD.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, HD.jsx)(TD.e, {
                name: "calendar"
              }), cD("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function ua(DD) {
      let {
        isOwn: ED,
        joined: aD,
        state: cD
      } = DD;
      const {
        t: mD
      } = (0, kD.H)();
      let nD = xE;
      return aD && (nD = "loaded" === cD.status ? cD.data : null), (0, HD.jsxs)(ND.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, HD.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, HD.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, HD.jsx)(TD.e, {
              name: "coins"
            }), mD(ED ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, HD.jsx)(tE, {})]
        }), (0, HD.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: mD(aD ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), aD && "loading" === cD.status && (0, HD.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, HD.jsx)(vD.c, {})
        }), aD && "error" === cD.status && (0, HD.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: mD("creatorPayout:failedToLoad")
        }), null !== nD && (0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsx)(Ia, {
            progress: nD,
            joined: aD
          }), aD && (0, HD.jsx)(dE, {
            progress: nD,
            isOwn: ED
          })]
        })]
      })
    }

    function ya(DD) {
      var ED;
      let {
        load: {
          state: aD,
          loadingMore: mD,
          loadMore: TD,
          onProduct: vD,
          onDeleted: nD
        }
      } = DD;
      const {
        t: sD
      } = (0, kD.H)(), ID = (0, UD.e)(), uD = "loaded" === aD.status ? aD.data : null, yD = (0, cD.useMemo)((() => null === uD ? [] : OD(uD)), [uD]), SD = (0, gD.i)(yD), CD = (0, cD.useMemo)((() => ({
        onProduct: vD,
        onDeleted: nD
      })), [vD, nD]), FD = null !== (ED = null === uD || void 0 === uD ? void 0 : uD.cursor) && void 0 !== ED ? ED : null;
      return (0, HD.jsx)(TE, {
        icon: "shield-halved",
        title: sD("creatorMonetise:queueTitle"),
        failed: sD("creatorMonetise:queueFailed"),
        empty: sD("creatorMonetise:queueEmpty"),
        more: sD("creatorMonetise:queueMore"),
        status: aD.status,
        hasGames: yD.length > 0,
        loadingMore: mD,
        onMore: null === FD ? null : () => {
          TD(FD)
        },
        children: yD.map((DD => (0, HD.jsx)(kE, {
          game: DD,
          ...SD(DD.schematicId),
          assets: ID,
          review: CD
        }, DD.schematicId)))
      })
    }

    function Sa() {
      const {
        dbId: DD
      } = (0, mD.z)(), ED = (0, jD.f)() && void 0 !== DD;
      return (0, HD.jsx)(jD.d.Provider, {
        value: ED,
        children: (0, HD.jsx)(Ca, {
          dbId: DD
        }, `${ED}|${DD}`)
      })
    }

    function Ca(DD) {
      let {
        dbId: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), mD = (0, jD.j)(), {
        userContext: eD
      } = (0, ID.d)(), bD = (0, CD.y)(ED, {
        refresh: !0
      }), [WD, wD] = (0, cD.useState)(!1), [MD, AD] = (0, cD.useState)(!1), PD = (0, cD.useRef)(null), ND = () => {
        PD.current ??= CD.h.prefetch(eD)
      };
      (0, cD.useEffect)((() => () => {
        var DD;
        null === (DD = PD.current) || void 0 === DD || DD.call(PD)
      }), []);
      const GD = void 0 === ED,
        tD = GD || mD,
        KD = "loaded" === bD.kind ? bD.status.tab : null,
        QD = "loaded" === bD.kind && "monetiseOnboarding" === KD && null !== bD.status.agreement,
        rD = "monetiseManage" === KD || "monetiseRevoked" === KD || QD,
        qD = "monetiseManage" === KD || "monetiseRevoked" === KD && !tD,
        BD = (0, FD.L)(ED, qD),
        JD = (0, FD.O)(ED, rD),
        [RD, LD] = (0, cD.useState)(null);
      null === RD && "loading" !== JD.status && LD("loaded" === JD.status && JD.data.transactions.length > 0);
      const xD = (0, uD.k)(sD.k),
        iD = xD && !1 === RD,
        zD = xD && qD && null === RD,
        fD = eD.playerHasRank("developer"),
        lD = GD && fD,
        hD = IE(lD),
        {
          onProduct: UD
        } = BD,
        {
          onReviewed: gD
        } = hD,
        OD = function(DD, ED) {
          const {
            userContext: aD,
            isUserContextUpdating: mD
          } = (0, ID.d)(), [kD, TD] = (0, pD.f)((async () => {
            const DD = await (0, FD.w)(aD, null);
            return {
              ...DD,
              games: ZD([], DD.items)
            }
          }), [aD], DD && !mD, "Failed to load the creator product review queue", {
            keepOnReload: () => !0
          }), [vD, nD] = nE("creatorMonetise:queueFailed");
          return {
            state: kD,
            loadingMore: vD,
            loadMore: DD => {
              nD((0, FD.w)(aD, DD).then((DD => {
                TD((ED => ({
                  items: [...ED.items, ...DD.items],
                  cursor: DD.cursor,
                  games: ZD(ED.games, DD.items)
                })))
              })))
            },
            onProduct: (0, cD.useCallback)((DD => {
              TD((ED => {
                const aD = ED.items.flatMap((ED => ED.product.schematicId !== DD.schematicId || ED.product.sku !== DD.sku ? [ED] : (0, oD.h)(DD) ? [{
                  ...ED,
                  product: DD
                }] : []));
                return {
                  ...ED,
                  items: aD
                }
              })), ED(DD)
            }), [TD, ED]),
            onDeleted: (0, cD.useCallback)((DD => {
              TD((ED => {
                const aD = ED.items.filter((ED => ED.product.schematicId !== DD.schematicId || ED.product.sku !== DD.sku));
                return {
                  ...ED,
                  items: aD
                }
              }))
            }), [TD])
          }
        }(lD, (0, cD.useCallback)((DD => {
          UD(DD), gD()
        }), [UD, gD])),
        [dD, DE] = (0, cD.useState)(!1);
      !dD && "loaded" === OD.state.status && OD.state.data.games.length > 0 && DE(!0);
      const EE = (0, HD.jsxs)(HD.Fragment, {
        children: [mD && void 0 !== ED && (0, HD.jsx)(jD.b, {
          name: "loaded" === bD.kind ? bD.status.name : null,
          exitTo: (0, VD.e)(ED)
        }), !tD && fD && (0, HD.jsx)(jD.e, {
          to: (0, VD.e)(ED, !0)
        })]
      });
      if ("loading" === bD.kind || lD && "loading" === OD.state.status || zD) return (0, HD.jsxs)("div", {
        className: "StudioPage",
        children: [EE, (0, HD.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, HD.jsx)(vD.c, {})
        })]
      });
      if ("error" === bD.kind) return (0, HD.jsxs)("div", {
        className: "StudioPage",
        children: [EE, (0, HD.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: aD("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: aE
      } = bD, cE = tD && "monetiseManage" === aE.tab ? aE.agreement : null, mE = {
        onPointerEnter: ND,
        onPointerDown: ND,
        onClick: () => {
          ND(), PD.current = null, AD(!0)
        }
      }, kE = (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(TD.e, {
          name: "file-lines"
        }), aD("creatorMonetise:agreementTitle")]
      }), TE = (0, HD.jsx)(ya, {
        load: OD
      }), vE = qD && (0, HD.jsx)(YD, {
        owner: tD ? null : aE,
        justAccepted: GD && WD,
        state: BD.state
      });
      return (0, HD.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [EE, qD && (0, HD.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, HD.jsx)("h1", {
            className: "StudioPageTitle",
            children: tD ? aD("creatorMonetise:tab") : (0, CD.s)(aD, aE)
          }), cE && !mD && (0, HD.jsx)(nD.i, {
            ...mE,
            children: kE
          }), cE && mD && (0, HD.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, HD.jsx)(nD.i, {
              disabled: !0,
              children: kE
            }), (0, HD.jsx)("span", {
              className: "CreatorViewNote",
              children: aD("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), lD && (0, HD.jsx)(XD, {}), lD && dD && TE, "monetiseOnboarding" === aE.tab && (0, HD.jsx)(AE, {
          status: aE,
          isOwn: tD,
          onAccepted: () => {
            wD(!0)
          }
        }), "monetiseRevoked" === aE.tab && tD && (0, HD.jsx)(SD.d, {
          status: aE
        }), iD && vE, (rD || "monetiseOnboarding" === aE.tab && tD) && (0, HD.jsx)(ua, {
          isOwn: tD,
          joined: rD,
          state: JD
        }), !iD && vE, lD && !dD && TE, lD && (0, HD.jsx)(yE, {
          load: hD
        }), MD && cE && (0, HD.jsx)(yD.c, {
          close: () => {
            AD(!1)
          },
          mode: {
            kind: "read",
            accepted: cE
          }
        })]
      })
    }
  },
  8743: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2371),
      vD = aD(1435);

    function nD(DD) {
      let {
        children: ED,
        className: aD,
        padDefaultFocus: mD = !1,
        onScrolledToEnd: nD
      } = DD;
      const sD = (0, cD.useRef)(null),
        {
          after: ID
        } = (0, TD.j)(sD, "y");
      return (0, cD.useEffect)((() => {
        ID || null === nD || void 0 === nD || nD()
      }), [ID, nD]), (0, vD.jsx)("div", {
        ref: sD,
        className: kD()("ScrollToEndText", aD, {
          ScrollToEndTextMoreBelow: ID
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": mD || void 0,
        children: ED
      })
    }
  },
  10724: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => TD
    });
    const cD = [{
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

    function mD(DD) {
      let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof DD) {
        if (!Number.isFinite(DD)) return "0";
        if (Math.abs(DD) < 100) {
          const ED = DD < 0 ? "-" : "",
            aD = Math.abs(DD);
          return aD >= 10 ? `${ED}${aD.toFixed(1).replace(/\.0$/,"")}` : `${ED}${aD.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ED = BigInt(Math.floor(DD))
      } else ED = DD;
      const mD = ED < 0n ? -ED : ED,
        kD = ED < 0n ? "-" : "",
        TD = mD.toString();
      if (TD.length <= aD) return `${kD}${TD}`;
      const vD = 3 * Math.floor((TD.length - 1) / 3);
      if (vD < 3) return `${kD}${TD}`;
      if (vD > 3 * cD.length) {
        const DD = TD[0],
          ED = TD.slice(1, 3).replace(/0+$/, "");
        return `${kD}${ED?`${DD}.${ED}`:DD}e${TD.length-1}`
      }
      const {
        threshold: nD,
        suffix: sD
      } = cD[cD.length - vD / 3], ID = mD / nD, uD = Number(1000n * (mD % nD) / nD), yD = Number(ID) + uD / 1e3;
      let SD;
      return SD = yD >= 100 ? Math.floor(yD).toString() : yD >= 10 ? yD.toFixed(1).replace(/\.0$/, "") : yD.toFixed(2).replace(/\.?0+$/, ""), `${kD}${SD}${sD}`
    }
    const kD = cD.map((DD => {
      let {
        threshold: ED,
        suffix: aD
      } = DD;
      return {
        threshold: Number(ED),
        suffix: aD
      }
    })).filter((DD => {
      let {
        threshold: ED
      } = DD;
      return Number.isFinite(ED)
    }));

    function TD(DD) {
      const ED = Math.abs(DD),
        aD = DD < 0 ? "-" : "";
      for (const {
          threshold: cD,
          suffix: mD
        }
        of kD)
        if (ED >= cD) {
          const DD = ED / cD;
          if (DD >= 1e3) return `${aD}${ED.toExponential(2).replace("e+","e")}`;
          let kD;
          return kD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${aD}${kD}${mD}`
        } return `${aD}${ED}`
    }
  },
  10271: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => bD,
      C: () => wD,
      G: () => eD,
      H: () => uD,
      J: () => sD,
      N: () => SD,
      d: () => CD,
      e: () => vD,
      g: () => TD,
      j: () => FD,
      n: () => yD,
      p: () => ID,
      q: () => kD,
      r: () => mD,
      t: () => WD,
      u: () => MD,
      y: () => jD
    });
    var cD = aD(8662);
    const mD = 2e3,
      kD = 2e4;

    function TD(DD) {
      return DD.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function vD(DD) {
      return DD.replace(/\$/g, "\\$")
    }
    const nD = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function sD(DD, ED) {
      nD.lastIndex = ED;
      const aD = nD.exec(DD);
      return aD.index + aD[0].length
    }

    function ID(DD) {
      return (0, cD.z)(DD, /\s+/g, (0, cD.t)(".!?")).flatMap((DD => DD.split("\n")))
    }

    function uD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED;
      const cD = [...DD.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((DD => DD.index)),
        mD = cD.filter((DD => DD < ED)),
        kD = cD.find((DD => DD >= aD));
      return [0 === mD.length ? 0 : mD.at(-1) + 1, void 0 === kD ? DD.length : kD + 1]
    }

    function yD(DD, ED) {
      const aD = DD.charCodeAt(ED - 1);
      return DD.slice(0, ED > 0 && ED < DD.length && aD >= 55296 && aD <= 56319 ? ED - 1 : ED)
    }

    function SD(DD, ED) {
      return `${ED}${DD.replace(/\\/g,"\\\\").split(ED).join(`\\${ED}`)}${ED}`
    }

    function CD(DD) {
      return DD.charAt(0).toUpperCase() + DD.slice(1)
    }

    function FD(DD) {
      return Math.round(DD).toLocaleString("en-US")
    }

    function jD(DD) {
      return DD.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((DD => "" !== DD))
    }
    const VD = 3;

    function eD(DD, ED) {
      return jD(DD).filter((DD => DD.length >= VD && !/\d/.test(DD))).map((DD => `${DD} ${ED}`))
    }

    function bD(DD) {
      return DD.split(/[\s:_]+/).filter((DD => "" !== DD)).map(TD).join("[`:_\\s]+")
    }

    function WD(DD) {
      return jD(DD.split(".").pop())
    }

    function wD(DD) {
      return DD.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function MD(DD) {
      let ED = null;
      return () => {
        const aD = ED ??= DD();
        return aD.catch((() => {
          ED === aD && (ED = null)
        })), aD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);