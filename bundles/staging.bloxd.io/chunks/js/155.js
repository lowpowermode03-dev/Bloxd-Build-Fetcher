export const id = 155;
export const ids = [155];
export const modules = {
  10602: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => Uz
    });
    zC(8806);
    var IC = zC(81),
      wC = zC(2081),
      cC = zC(1598),
      gC = zC(1918),
      yC = zC(2009),
      kC = zC(1992),
      GC = zC(1470),
      vC = zC(1473),
      pC = zC(1245),
      nC = zC(10611),
      MC = zC(10616),
      NC = zC(8151),
      iC = zC(10627),
      tC = zC(10559),
      JC = zC(10574),
      fC = (zC(10566), zC(481)),
      UC = zC(1631),
      SC = zC(810),
      PC = zC(2052),
      WC = zC(7874),
      VC = zC(2068),
      aC = zC(8811),
      HC = zC(1644),
      RC = zC(2346),
      OC = zC(6497),
      bC = zC(3209),
      xC = zC(1449);
    const ZC = 8,
      EC = "q";
    async function QC(CC, FC) {
      const zC = await PC.d.getPublishedGamePreviews(CC, {
        searchQuery: FC,
        pageNumber: 1,
        pageSize: ZC,
        onlyFavouriteGames: !1,
        onlyOwnedGames: !1,
        onlyApprovedGames: !1,
        schematicIdsToExclude: [],
        gameCategories: [],
        upAndComing: !1
      });
      return (0, fC.ob)(zC.results)
    }
    async function DC(CC, FC) {
      const [zC, IC] = await Promise.allSettled([FC.length > UC.g ? null : (0, NC.k)(CC, FC), QC(CC, FC)]);
      for (const wC of [zC, IC]) "rejected" === wC.status && console.error("Failed to search for a creator", wC.reason);
      return {
        player: zC,
        games: IC
      }
    }

    function uC(CC) {
      var FC, zC;
      let {
        game: IC,
        opening: wC,
        dimmed: kC,
        failed: GC,
        onOpen: vC
      } = CC;
      const {
        t: pC
      } = (0, cC.D)();
      return (0, xC.jsxs)("li", {
        children: [(0, xC.jsxs)("button", {
          type: "button",
          className: "StudioMonetiseGame",
          "aria-disabled": wC || kC,
          "aria-busy": wC,
          onClick: vC,
          children: [(0, xC.jsx)("span", {
            className: "StudioMonetiseFoundThumbnail",
            children: (0, xC.jsx)(aC.c, {
              game: IC
            })
          }), (0, xC.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, xC.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: IC.name
            }), (0, xC.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [(0, xC.jsx)("span", {
                children: pC("studio:liveCcu", {
                  players: (0, SC.J)(null !== (FC = IC.ccu) && void 0 !== FC ? FC : 0)
                })
              }), (0, xC.jsxs)("span", {
                title: pC("general:favourites"),
                children: [(0, xC.jsx)(gC.d, {
                  name: "heart"
                }), " ", (0, SC.J)(null !== (zC = IC.favourites) && void 0 !== zC ? zC : 0)]
              })]
            })]
          }), wC ? (0, xC.jsx)(yC.b, {
            loaderType: "Secondary"
          }) : (0, xC.jsx)(gC.d, {
            name: "arrow-right"
          })]
        }), (0, xC.jsx)("div", {
          className: "StudioMonetiseFoundFailed",
          role: "status",
          children: GC && pC("creatorMonetise:findOpenFailed")
        })]
      })
    }

    function qC(CC) {
      let {
        games: FC
      } = CC;
      const {
        userContext: zC
      } = (0, vC.d)(), wC = (0, VC.useNavigatePreserveSearch)(), [cC, gC] = (0, IC.useState)(null), [yC, kC] = (0, IC.useState)(null), GC = (0, bC.c)(), pC = async CC => {
        if (null === cC) {
          gC(CC), kC(null);
          try {
            const {
              ownerDbId: FC
            } = await (0, iC.d)(zC, CC);
            GC.current && wC((0, JC.b)(FC, !0))
          } catch (FC) {
            console.error("Failed to open a game's creator", FC), GC.current && (gC(null), kC(CC))
          }
        }
      };
      return (0, xC.jsx)(xC.Fragment, {
        children: FC.map((CC => (0, xC.jsx)(uC, {
          game: CC,
          opening: cC === CC.schematicId,
          dimmed: null !== cC && cC !== CC.schematicId,
          failed: yC === CC.schematicId,
          onOpen: () => {
            pC(CC.schematicId)
          }
        }, CC.schematicId)))
      })
    }
    const dC = (0, IC.memo)((function(CC) {
      var FC;
      let {
        player: zC,
        games: IC
      } = CC;
      const {
        t: wC
      } = (0, cC.D)(), yC = "fulfilled" === zC.status ? zC.value : null, kC = "fulfilled" === IC.status ? IC.value : [], GC = null === yC && 0 === kC.length, vC = "rejected" === zC.status && "rejected" === IC.status, pC = [GC && !vC ? (nC = "rejected" === zC.status, MC = "rejected" === IC.status, nC ? "creatorMonetise:findNoGames" : MC ? "creatorMonetise:findNoPlayer" : "creatorMonetise:findNothing") : null, "rejected" === zC.status ? "creatorMonetise:findPlayersFailed" : null, "rejected" === IC.status ? "creatorMonetise:findGamesFailed" : null];
      var nC, MC;
      return (0, xC.jsxs)(xC.Fragment, {
        children: [!GC && (0, xC.jsxs)("ul", {
          className: "StudioMonetiseGames",
          children: [null !== yC && (0, xC.jsx)("li", {
            children: (0, xC.jsxs)(VC.LinkPreserveSearch, {
              className: "StudioMonetiseGame",
              to: (0, JC.b)(yC.dbId, !0),
              children: [(0, xC.jsxs)("span", {
                className: "StudioMonetiseGameText",
                children: [(0, xC.jsx)("span", {
                  className: "StudioMonetiseGameTitle",
                  children: null !== (FC = yC.name) && void 0 !== FC ? FC : yC.dbId
                }), (0, xC.jsx)("span", {
                  className: "StudioMonetiseGameCounts",
                  children: wC("creatorMonetise:findPlayer")
                })]
              }), (0, xC.jsx)(gC.d, {
                name: "arrow-right"
              })]
            })
          }), (0, xC.jsx)(qC, {
            games: kC
          })]
        }), pC.map((CC => null !== CC && (0, xC.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: wC(CC)
        }, CC)))]
      })
    }));

    function hC() {
      var CC, FC;
      const {
        t: zC
      } = (0, cC.D)(), {
        userContext: wC
      } = (0, vC.d)(), [yC, GC] = (0, WC.k)(), pC = null !== (CC = null === (FC = yC.get(EC)) || void 0 === FC ? void 0 : FC.trim()) && void 0 !== CC ? CC : "", [nC, MC] = (0, IC.useState)(pC), [NC, iC] = (0, IC.useState)(!1), [tC, JC] = (0, IC.useState)(null), fC = (0, IC.useRef)(0), UC = (0, IC.useRef)(null), SC = (0, IC.useRef)(null), PC = CC => {
        const FC = ++fC.current;
        iC(!0), DC(wC, CC).then((CC => {
          FC === fC.current && (JC({
            ...CC,
            search: FC
          }), iC(!1))
        }))
      }, VC = () => {
        const CC = nC.trim();
        CC !== pC ? GC((FC => {
          (0, WC.f)(FC, EC, "" === CC ? null : CC)
        })) : "" === CC || NC || PC(CC)
      };
      return (0, IC.useEffect)((() => {
        MC(pC), null !== UC.current && (UC.current.value = pC), "" === pC ? (fC.current++, JC(null), iC(!1)) : PC(pC)
      }), [pC]), (0, OC.b)(SC, NC), (0, xC.jsxs)(HC.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
        children: [(0, xC.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, xC.jsx)(gC.d, {
            name: "magnifying-glass"
          }), zC("creatorMonetise:findTitle")]
        }), (0, xC.jsxs)("div", {
          className: "StudioMonetiseCreatorFinderSearch",
          children: [(0, xC.jsx)(RC.e, {
            domRef: UC,
            defaultValue: pC,
            placeholderText: zC("creatorMonetise:findPlaceholder"),
            ariaLabel: zC("creatorMonetise:findPlaceholder"),
            onValueChange: MC,
            onEnter: VC,
            enterKeyHint: "search"
          }), (0, xC.jsx)(kC.h, {
            disabled: "" === nC.trim() && "" === pC,
            loading: NC,
            onClick: VC,
            children: zC("general:search")
          })]
        }), null !== tC && (0, xC.jsx)("div", {
          ref: SC,
          className: "StudioMonetiseFound",
          children: (0, xC.jsx)(dC, {
            player: tC.player,
            games: tC.games
          }, `${tC.search}|${NC}`)
        })]
      })
    }
    var TC = zC(10637),
      BC = zC(2099),
      XC = zC(10642),
      mC = zC(10631),
      LC = zC(10862);
    const lC = TC.p - 5;

    function eC(CC) {
      let {
        canEdit: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), IC = (0, tC.m)(), wC = (0, xC.jsxs)(xC.Fragment, {
        children: [zC("creatorMonetise:noGamesLink"), (0, xC.jsx)(gC.d, {
          name: "arrow-right"
        })]
      });
      return (0, xC.jsxs)(HC.d, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, xC.jsx)(gC.d, {
          name: "gamepad"
        }), (0, xC.jsx)("p", {
          children: zC(FC ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), FC && IC && (0, xC.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
          children: wC
        }), FC && !IC && (0, xC.jsx)(VC.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: BC.u.myGames,
          children: wC
        })]
      })
    }

    function sC(CC) {
      let {
        game: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), IC = (0, tC.m)(), wC = FC.products.filter((CC => "membership" === CC.kind)).length, yC = FC.products.filter(TC.k).length, kC = FC.products.filter(LC.u).length;
      return (0, xC.jsx)("li", {
        children: (0, xC.jsxs)(VC.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, JC.f)(FC.schematicId, IC),
          children: [(0, xC.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, xC.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: FC.published ? FC.name : zC("creatorMonetise:gameDraft", {
                name: FC.name
              })
            }), (0, xC.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [zC("creatorMonetise:gameCounts", {
                products: FC.products.length - wC,
                memberships: wC
              }), kC > 0 && (0, xC.jsx)("span", {
                className: "StudioMonetiseGameRejected",
                children: zC("creatorMonetise:gameRejected", {
                  count: kC
                })
              }), yC > 0 && (0, xC.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: zC("creatorMonetise:gameInReview", {
                  count: yC
                })
              })]
            })]
          }), (0, xC.jsx)(gC.d, {
            name: "arrow-right"
          })]
        })
      })
    }

    function jC(CC) {
      let {
        owner: FC,
        justAccepted: zC,
        state: IC
      } = CC;
      const {
        t: wC
      } = (0, cC.D)(), kC = null === FC, GC = "loaded" === IC.status ? IC.data : null, vC = null === GC ? 0 : (0, mC.b)(GC);
      return (0, xC.jsxs)(xC.Fragment, {
        children: [zC && (0, xC.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, xC.jsx)(gC.d, {
            name: "circle-check"
          }), wC("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === FC || void 0 === FC ? void 0 : FC.tab) && (0, xC.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, xC.jsx)(gC.d, {
            name: "ban"
          }), wC("creatorMonetise:offForCreator")]
        }), "loading" === IC.status && (0, xC.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, xC.jsx)(yC.b, {})
        }), "error" === IC.status && (0, xC.jsx)("div", {
          className: "StudioPageMessage",
          children: wC("creatorMonetise:productsFailed")
        }), null !== GC && 0 === GC.length && (0, xC.jsx)(eC, {
          canEdit: kC
        }), null !== GC && GC.length > 0 && (0, xC.jsxs)(HC.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, xC.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, xC.jsx)(gC.d, {
              name: "gamepad"
            }), wC(kC ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), kC && vC >= lC && (0, xC.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, xC.jsx)(gC.d, {
              name: "hourglass"
            }), wC("creatorMonetise:reviewCap", {
              ...XC.c,
              count: vC
            })]
          }), (0, xC.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: GC.map((CC => (0, xC.jsx)(sC, {
              game: CC
            }, CC.schematicId)))
          })]
        })]
      })
    }
    var KC = zC(8731),
      YC = zC(10368),
      rC = zC(10865);

    function AC(CC, FC) {
      const zC = new Set(CC);
      for (const IC of FC) zC.add(IC.product.schematicId);
      return [...zC]
    }

    function oC(CC) {
      let {
        items: FC,
        games: zC
      } = CC;
      return zC.flatMap((CC => {
        const zC = FC.filter((FC => FC.product.schematicId === CC));
        return 0 === zC.length ? [] : [{
          schematicId: CC,
          items: zC
        }]
      }))
    }

    function CF(CC) {
      var FC;
      let {
        schematicId: zC,
        items: IC
      } = CC;
      return null !== (FC = IC[0].gameName) && void 0 !== FC ? FC : zC
    }

    function FF(CC) {
      let {
        items: FC,
        gamesWithMore: zC,
        cursor: IC
      } = CC;
      return {
        games: oC({
          items: FC,
          games: AC([], FC)
        }).map((CC => ({
          ...CC,
          more: zC.includes(CC.schematicId) ? {
            from: null
          } : null
        }))),
        cursor: IC
      }
    }

    function zF(CC, FC, zC) {
      if (CC.cursor !== FC) return CC;
      const {
        games: IC,
        cursor: wC
      } = FF(zC);
      return {
        games: [...CC.games, ...IC],
        cursor: wC
      }
    }

    function IF(CC, FC, zC, IC) {
      const wC = CC.games.flatMap((CC => {
        var wC;
        if (CC.schematicId !== FC || (null === (wC = CC.more) || void 0 === wC ? void 0 : wC.from) !== zC) return [CC];
        const cC = null === zC ? IC.items : [...CC.items, ...IC.items];
        return 0 === cC.length ? [] : [{
          schematicId: FC,
          items: cC,
          more: null === IC.cursor ? null : {
            from: IC.cursor
          }
        }]
      }));
      return {
        ...CC,
        games: wC
      }
    }
    var wF = zC(10529),
      cF = zC(10873),
      gF = zC(10908);

    function yF() {}
    const kF = (0, IC.memo)((function(CC) {
      var FC, zC;
      let {
        game: IC,
        counts: wC,
        players: yC,
        assets: kC,
        review: GC,
        footer: vC
      } = CC;
      const {
        t: pC
      } = (0, cC.D)(), {
        schematicId: nC,
        items: MC
      } = IC, [{
        product: NC,
        ownerName: iC
      }] = MC, tC = void 0 !== GC, fC = (null !== (FC = null === wC || void 0 === wC ? void 0 : wC.sold) && void 0 !== FC ? FC : 0) > 0 || MC.some((CC => "product" === CC.product.kind && null !== CC.product.live));
      return (0, xC.jsxs)("li", {
        className: "StudioMonetiseProductGame",
        children: [(0, xC.jsxs)("div", {
          className: "StudioMonetiseProductGameHead",
          children: [(0, xC.jsxs)(VC.LinkPreserveSearch, {
            className: "StudioMonetiseLink StudioMonetiseArrowLink",
            to: (0, JC.f)(nC),
            children: [pC("creatorMonetise:queueOpen", {
              game: CF(IC),
              creator: null !== iC && void 0 !== iC ? iC : NC.ownerDbId
            }), (0, xC.jsx)(gC.d, {
              name: "arrow-right"
            })]
          }), (0, xC.jsxs)("div", {
            className: "StudioMonetiseProductGameSide",
            children: [null !== yC && (0, xC.jsx)(wF.b, {
              ccu: yC
            }), fC && (0, xC.jsx)(gF.e, {
              schematicId: nC,
              name: CF(IC),
              count: null !== (zC = null === wC || void 0 === wC ? void 0 : wC.sold) && void 0 !== zC ? zC : null
            })]
          })]
        }), (0, xC.jsx)("ul", {
          className: "CreatorProductRows",
          children: MC.map((CC => {
            var FC, zC, IC;
            const cC = null === wC || void 0 === wC ? void 0 : wC.bySku.find((FC => {
              let {
                sku: zC
              } = FC;
              return zC === CC.product.sku
            }));
            return (0, xC.jsx)(cF.e, {
              product: CC.product,
              count: null === wC ? null : null !== (FC = null === cC || void 0 === cC ? void 0 : cC.count) && void 0 !== FC ? FC : 0,
              assets: kC,
              isDeveloper: tC,
              onProduct: null !== (zC = null === GC || void 0 === GC ? void 0 : GC.onProduct) && void 0 !== zC ? zC : yF,
              onDeleted: null !== (IC = null === GC || void 0 === GC ? void 0 : GC.onDeleted) && void 0 !== IC ? IC : yF,
              inReviewQueue: tC
            }, CC.product.sku)
          }))
        }), vC]
      })
    }));

    function GF(CC) {
      let {
        icon: FC,
        title: zC,
        failed: IC,
        empty: wC,
        more: cC,
        status: GC,
        hasGames: vC,
        loadingMore: pC,
        onMore: nC,
        children: MC
      } = CC;
      return (0, xC.jsxs)(HC.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseProductsByGame",
        children: [(0, xC.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, xC.jsx)(gC.d, {
            name: FC
          }), zC]
        }), "loading" === GC && (0, xC.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, xC.jsx)(yC.b, {})
        }), "error" === GC && (0, xC.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: IC
        }), "loaded" === GC && !vC && null === nC && (0, xC.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: wC
        }), vC && (0, xC.jsx)("ul", {
          className: "StudioMonetiseProductGames",
          children: MC
        }), null !== nC && (0, xC.jsx)(kC.h, {
          className: "StudioMonetiseProductsMore",
          loading: pC,
          onClick: nC,
          children: cC
        })]
      })
    }
    var vF = zC(1874);

    function pF(CC) {
      const [FC, zC] = (0, IC.useState)(!1);
      return [FC, (0, IC.useCallback)((FC => {
        zC(!0), FC.catch((FC => {
          console.error(`Failed to load more: ${CC}`, FC), vF.NotificationProvider.showAlertPopup({
            title: CC
          })
        })).finally((() => {
          zC(!1)
        }))
      }), [CC])]
    }
    const nF = 1500;

    function MF(CC) {
      const {
        userContext: FC,
        isUserContextUpdating: zC
      } = (0, vC.d)(), [wC, cC] = (0, IC.useState)(0), [gC, yC] = (0, IC.useState)(0);
      (0, IC.useEffect)((() => {
        const CC = setTimeout((() => {
          yC(wC)
        }), nF);
        return () => {
          clearTimeout(CC)
        }
      }), [wC]);
      const [kC, GC] = (0, YC.h)((async () => FF(await (0, iC.q)(FC, null))), [FC, gC], CC && !zC, "Failed to load creator products on sale", {
        keepOnReload: () => !0,
        keepOnFailedReload: !0
      }), pC = (0, IC.useCallback)((async CC => {
        const zC = await (0, iC.q)(FC, CC);
        GC((FC => zF(FC, CC, zC)))
      }), [FC, GC]), nC = (0, IC.useCallback)((async (CC, zC) => {
        const IC = await (0, iC.q)(FC, zC, CC);
        GC((FC => IF(FC, CC, zC, IC)))
      }), [FC, GC]), MC = (0, IC.useCallback)((() => {
        cC((CC => CC + 1))
      }), []);
      return (0, IC.useMemo)((() => ({
        state: kC,
        loadMoreGames: pC,
        loadMoreOfGame: nC,
        onReviewed: MC
      })), [kC, pC, nC, MC])
    }
    const NF = (0, IC.memo)((function(CC) {
        let {
          game: FC,
          counts: zC,
          players: IC,
          assets: wC,
          loadMoreOfGame: gC
        } = CC;
        const {
          t: yC
        } = (0, cC.D)(), [GC, vC] = pF("creatorMonetise:onSaleFailed"), {
          schematicId: pC,
          more: nC
        } = FC;
        return (0, xC.jsx)(kF, {
          game: FC,
          counts: zC,
          players: IC,
          assets: wC,
          footer: null !== nC && (0, xC.jsx)(kC.h, {
            className: "StudioMonetiseProductsMore",
            loading: GC,
            onClick: () => {
              vC(gC(pC, nC.from))
            },
            children: yC("creatorMonetise:onSaleMoreOfGame", {
              game: CF(FC)
            })
          })
        })
      })),
      iF = (0, IC.memo)((function(CC) {
        let {
          load: {
            state: FC,
            loadMoreGames: zC,
            loadMoreOfGame: IC
          }
        } = CC;
        const {
          t: wC
        } = (0, cC.D)(), gC = (0, KC.d)(), [yC, kC] = pF("creatorMonetise:onSaleFailed"), GC = "loaded" === FC.status ? FC.data.games : [], vC = "loaded" === FC.status ? FC.data.cursor : null, pC = (0, rC.h)(GC);
        return (0, xC.jsx)(GF, {
          icon: "store",
          title: wC("creatorMonetise:onSaleTitle"),
          failed: wC("creatorMonetise:onSaleFailed"),
          empty: wC("creatorMonetise:onSaleEmpty"),
          more: wC("creatorMonetise:onSaleMoreGames"),
          status: FC.status,
          hasGames: GC.length > 0,
          loadingMore: yC,
          onMore: null === vC ? null : () => {
            kC(zC(vC))
          },
          children: GC.map((CC => (0, xC.jsx)(NF, {
            game: CC,
            ...pC(CC.schematicId),
            assets: gC,
            loadMoreOfGame: IC
          }, CC.schematicId)))
        })
      }));
    var tF = zC(1420),
      JF = zC.n(tF),
      fF = zC(1426),
      UF = zC(3131),
      SF = zC(5043),
      PF = zC(4117);
    const WF = [{
      id: "Products",
      icon: (0, xC.jsx)("img", {
        src: PF.d[0],
        alt: "",
        draggable: !1
      }),
      titleKey: "creatorMonetise:productsTitle",
      bodyKey: "creatorMonetise:productsBody"
    }, {
      id: "Memberships",
      icon: (0, xC.jsx)(SF.e, {}),
      titleKey: "creatorMonetise:membershipsTitle",
      bodyKey: "creatorMonetise:membershipsBody"
    }];

    function VF() {
      const {
        t: CC
      } = (0, cC.D)(), {
        userContext: FC
      } = (0, vC.d)(), zC = (0, tC.m)(), IC = FC.isLoggedIn();
      return (0, xC.jsx)(kC.bb, {
        className: "StudioMonetiseFix",
        disabled: zC,
        onClick: zC ? void 0 : () => {
          IC ? fF.f.openAccountSettings() : (0, UF.h)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: CC(IC ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function aF() {
      const {
        t: CC
      } = (0, cC.D)(), FC = (0, tC.m)();
      return (0, xC.jsx)(kC.bb, {
        className: "StudioMonetiseFix",
        disabled: FC,
        href: BC.u.myGames,
        onClick: () => {
          (0, VC.navigatePreserveSearch)(BC.u.myGames)
        },
        children: CC("studio:myGames")
      })
    }

    function HF(CC) {
      let {
        status: FC,
        isOwn: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)();
      return (0, xC.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: NC.f.map((CC => {
          const wC = FC.requirements[CC];
          return (0, xC.jsxs)(HC.d, {
            level: 2,
            surface: "card",
            as: "li",
            className: JF()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: wC
            }),
            children: [(0, xC.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, xC.jsx)(gC.d, {
                name: wC ? "check" : "xmark"
              })
            }), (0, xC.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, xC.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: IC(`creatorMonetise:${CC}`)
              }), !wC && (0, xC.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: IC(`creatorMonetise:${CC}How`)
              })]
            }), !wC && zC && "accountLogin" === CC && (0, xC.jsx)(VF, {}), !wC && zC && "creatorRank" === CC && (0, xC.jsx)(aF, {})]
          }, CC)
        }))
      })
    }

    function RF(CC) {
      return 0 === CC ? null : 1 === CC ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
    }

    function OF(CC) {
      let {
        status: FC,
        isOwn: zC,
        onAccepted: wC
      } = CC;
      const {
        t: yC
      } = (0, cC.D)(), [GC, vC] = (0, IC.useState)(!1), pC = null !== FC.agreement, MC = (0, tC.m)(), {
        unmetCount: iC,
        canAccept: JC
      } = (0, NC.s)(FC, zC && !MC), fC = RF(iC);
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsxs)(HC.d, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, xC.jsx)(kC.R, {}), (0, xC.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, xC.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, xC.jsx)(gC.d, {
                name: "sparkle"
              })
            }), (0, xC.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: zC ? yC("creatorMonetise:onboardingTitle") : (0, NC.m)(yC, FC)
            })]
          }), (0, xC.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: WF.map((CC => {
              let {
                id: FC,
                icon: zC,
                titleKey: IC,
                bodyKey: wC
              } = CC;
              return (0, xC.jsxs)(HC.d, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, xC.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: zC
                }), (0, xC.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: yC(IC)
                }), (0, xC.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: yC(wC)
                })]
              }, FC)
            }))
          }), zC && pC && (0, xC.jsx)("p", {
            className: "StudioMonetiseReaccept",
            children: yC("creatorMonetise:reacceptLine")
          }), !pC && (iC > 0 || !zC) && (0, xC.jsx)(HF, {
            status: FC,
            isOwn: zC
          }), zC && (0, xC.jsx)("div", {
            className: "StudioMonetiseAcceptRow",
            children: (0, xC.jsxs)(kC.q, {
              className: "StudioMonetiseAccept",
              disabled: !JC,
              onClick: MC ? void 0 : () => {
                vC(!0)
              },
              children: [(0, xC.jsx)(gC.d, {
                name: 0 === iC ? NC.o.icon : "lock"
              }), yC(null !== fC && void 0 !== fC ? fC : NC.o.labelKey)]
            })
          })]
        }), GC && (0, xC.jsx)(nC.b, {
          close: () => {
            vC(!1)
          },
          mode: {
            kind: "accept",
            onAccepted: wC
          }
        })]
      })
    }
    var bF = zC(1880),
      xF = zC(8875);
    const ZF = [{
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

    function EF() {
      const {
        t: CC
      } = (0, cC.D)(), [FC, zC] = (0, IC.useState)(!1), wC = () => {
        zC(!1)
      };
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsx)("button", {
          type: "button",
          className: "CreatorPayoutHelpButton",
          "aria-label": CC("creatorPayout:help"),
          onClick: () => {
            zC(!0)
          },
          children: (0, xC.jsx)(gC.d, {
            name: "circle-question"
          })
        }), FC && (0, xC.jsx)(bF.f, {
          close: wC,
          exitButton: !0,
          tone: "neutral",
          title: "creatorPayout:helpTitle",
          className: "CreatorPayoutHelpPopup",
          confirm: {
            text: "creatorPayout:gotIt",
            onClick: wC
          },
          children: (0, xC.jsxs)(xF.c, {
            className: "CreatorPayoutHelpBody",
            children: [(0, xC.jsx)("p", {
              children: CC("creatorPayout:helpIntro")
            }), (0, xC.jsx)("ul", {
              children: ZF.map((FC => {
                let {
                  icon: zC,
                  key: IC
                } = FC;
                return (0, xC.jsxs)("li", {
                  children: [(0, xC.jsx)(gC.d, {
                    name: zC
                  }), CC(IC)]
                }, IC)
              }))
            }), (0, xC.jsx)("p", {
              className: "CreatorPayoutHelpYours",
              children: CC("creatorPayout:helpYours")
            }), (0, xC.jsx)("p", {
              className: "CreatorPayoutHelpSmall",
              children: CC("creatorPayout:helpDiscounts")
            })]
          })
        })]
      })
    }
    var QF = zC(8003);
    const DF = 110.01100110011001,
      uF = DF / .23,
      qF = 5.99;
    const dF = [50, 100, 150, 250, 500, 750, 1e3],
      hF = [{
        fromUsd: 1e3,
        stepUsd: 250
      }, {
        fromUsd: 1e4,
        stepUsd: 1e3
      }];

    function TF(CC) {
      const FC = dF.find((FC => FC > CC));
      if (void 0 !== FC) return FC;
      const {
        fromUsd: zC,
        stepUsd: IC
      } = hF.reduce(((FC, zC) => zC.fromUsd <= CC ? zC : FC));
      return zC + (Math.floor((CC - zC) / IC) + 1) * IC
    }

    function BF(CC) {
      return Math.round(CC * uF)
    }

    function XF(CC) {
      const FC = [];
      for (let zC = TF(0);; zC = TF(zC)) {
        const IC = BF(zC),
          wC = CC >= IC;
        if (FC.push({
            payoutUsd: zC,
            barSuperGems: IC,
            reached: wC
          }), !wC) return FC
      }
    }
    var mF = zC(2707),
      LF = zC(10923);
    const lF = {
      superGems: 0,
      memberCoreDays: 0,
      barPosition: 0,
      rolledOver: 0,
      periodStart: null,
      milestones: XF(0),
      transactions: []
    };

    function eF(CC, FC) {
      let {
        visible: zC,
        fading: IC
      } = FC;
      const {
        milestones: wC,
        rolledOver: cC,
        barPosition: gC
      } = CC, yC = wC.length - 1, kC = Math.max(0, yC - (zC - 1)), GC = 0 === kC ? 0 : wC[kC - 1].payoutUsd, vC = 0 === kC ? 0 : wC[kC - 1].barSuperGems, pC = zC + IC, nC = [];
      for (let VC = kC, aC = GC; nC.length < pC; VC++) {
        var MC, NC;
        const CC = VC < wC.length ? wC[VC] : null;
        aC = null !== (MC = null === CC || void 0 === CC ? void 0 : CC.payoutUsd) && void 0 !== MC ? MC : TF(aC);
        const FC = VC < yC ? "reached" : VC === yC ? "next" : "ahead",
          IC = Math.max(0, nC.length + 1 - zC);
        nC.push({
          usd: aC,
          barSuperGems: null !== (NC = null === CC || void 0 === CC ? void 0 : CC.barSuperGems) && void 0 !== NC ? NC : BF(aC),
          state: FC,
          distance: IC
        })
      }
      const iC = CC => {
          let FC = vC;
          for (const [zC, IC] of nC.entries()) {
            if (CC < IC.barSuperGems) return (0, mF.c)((zC + (CC - FC) / (IC.barSuperGems - FC)) / pC, 0, 1);
            FC = IC.barSuperGems
          }
          return 1
        },
        tC = iC(gC),
        JC = Math.min(tC, iC(cC)),
        fC = Math.max(0, CC.superGems),
        UC = (SC = CC.memberCoreDays, Math.round(SC * qF * DF / 7));
      var SC;
      const PC = fC + UC === 0 ? 0 : UC / (fC + UC),
        WC = tC - JC;
      return {
        startUsd: GC,
        milestones: nC,
        fadeFrom: zC / pC,
        filled: tC,
        fill: {
          rolledOver: JC,
          superGems: WC * (1 - PC),
          memberCores: WC * PC
        },
        unlockedUsd: 0 === yC ? 0 : wC[yC - 1].payoutUsd,
        nextUsd: wC[yC].payoutUsd
      }
    }

    function sF(CC) {
      return CC < 1e4 ? CC.toLocaleString() : (0, LF.b)(CC)
    }

    function jF(CC) {
      return null !== CC.priceSuperGems && CC.barSuperGems < CC.priceSuperGems ? CC.priceSuperGems : null
    }
    var KF = zC(10911),
      YF = zC(10884);

    function rF(CC) {
      let {
        line: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), IC = jF(FC);
      return (0, xC.jsxs)("span", {
        className: JF()("CreatorPayoutLineCount", {
          CreatorPayoutLineCountLost: null !== IC && FC.barSuperGems <= 0
        }),
        children: [(0, xC.jsx)(SF.h, {}), null !== IC && (0, xC.jsx)("s", {
          className: "CreatorPayoutLineStruck",
          children: IC.toLocaleString()
        }), FC.barSuperGems.toLocaleString(), null !== FC.reason && (0, xC.jsx)("span", {
          className: "CreatorPayoutLineReason",
          children: zC(`creatorPayout:reason_${FC.reason}`)
        })]
      })
    }

    function AF(CC, FC) {
      var zC, IC;
      switch (FC.kind) {
        case "adjustment":
          return null !== (zC = FC.note) && void 0 !== zC ? zC : CC("creatorPayout:lineAdjustment");
        case "superGemSale":
          return null !== (IC = FC.productName) && void 0 !== IC ? IC : FC.sku
      }
    }
    const oF = (0, IC.memo)((function(CC) {
        var FC, zC;
        let {
          line: IC,
          isOwn: wC
        } = CC;
        const {
          t: gC,
          selectedLanguage: yC
        } = (0, cC.D)(), kC = (0, KF.e)(yC.code, null !== (FC = null === (zC = IC.purchase) || void 0 === zC ? void 0 : zC.at) && void 0 !== FC ? FC : IC.at);
        return (0, xC.jsxs)(HC.d, {
          level: 2,
          surface: "card",
          as: "li",
          className: "CreatorPayoutLine",
          children: [(0, xC.jsxs)("span", {
            className: "CreatorPayoutLineText",
            children: [(0, xC.jsx)("span", {
              className: "CreatorPayoutLineTitle",
              children: AF(gC, IC)
            }), (0, xC.jsxs)("span", {
              className: "CreatorPayoutLineWhere",
              children: [(null !== IC.gameName || null !== IC.purchase) && (0, xC.jsxs)("span", {
                className: "CreatorPayoutLineWho",
                children: [null !== IC.gameName && (0, xC.jsx)("span", {
                  className: "CreatorPayoutLineGame",
                  children: IC.gameName
                }), null !== IC.purchase && (0, xC.jsx)("span", {
                  className: "CreatorPayoutLineBuyer",
                  children: (0, YF.e)(gC, IC.purchase.buyerName, IC.purchase.byCreator, wC)
                })]
              }), (0, xC.jsx)("span", {
                className: "CreatorPayoutLineWhen",
                children: kC
              })]
            })]
          }), (0, xC.jsx)(rF, {
            line: IC
          })]
        })
      })),
      Cz = 5,
      Fz = 10;

    function zz(CC) {
      let {
        children: FC
      } = CC;
      return (0, xC.jsx)(xC.Fragment, {
        children: (0, QF.c)() && FC
      })
    }

    function Iz(CC, FC, zC) {
      return (0, xC.jsx)(oF, {
        line: CC,
        isOwn: zC
      }, FC)
    }

    function wz(CC) {
      let {
        progress: FC,
        isOwn: zC
      } = CC;
      const {
        t: wC
      } = (0, cC.D)(), [yC, kC] = (0, IC.useState)(!1), {
        transactions: GC
      } = FC, vC = GC.slice(0, yC ? Fz : Cz);
      return (0, xC.jsxs)("div", {
        className: "CreatorPayoutSales",
        children: [(0, xC.jsx)("h3", {
          className: "CreatorPayoutSubTitle",
          children: wC(null === FC.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
        }), 0 === GC.length && (0, xC.jsx)("p", {
          className: "CreatorPayoutSalesNone",
          children: wC("creatorPayout:salesNone")
        }), GC.length > 0 && (0, xC.jsxs)(xC.Fragment, {
          children: [(0, xC.jsxs)("ul", {
            className: "CreatorPayoutLines",
            children: [vC.map(((CC, FC) => Iz(CC, FC, zC))), yC && (0, xC.jsx)(zz, {
              children: GC.slice(Fz).map(((CC, FC) => Iz(CC, Fz + FC, zC)))
            })]
          }), !yC && vC.length < GC.length && (0, xC.jsx)("div", {
            className: "CreatorPayoutSalesFoot",
            children: (0, xC.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              onClick: () => {
                kC(!0)
              },
              children: [wC("creatorPayout:showMore", {
                count: GC.length - vC.length
              }), (0, xC.jsx)(gC.d, {
                name: "angle-down"
              })]
            })
          })]
        })]
      })
    }
    const cz = {
      rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
      gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
      cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
    };

    function gz(CC) {
      let {
        part: FC
      } = CC;
      return (0, xC.jsx)("span", {
        className: cz[FC]
      })
    }
    var yz = zC(2014);
    const kz = 4,
      Gz = {
        visible: 7,
        fading: 2
      },
      vz = {
        visible: 3,
        fading: 1
      },
      pz = 992;

    function nz(CC, FC) {
      return (0, GC.k)(CC, FC) || (0, GC.i)(CC, FC) && CC < pz
    }
    const Mz = (0, IC.memo)((function(CC) {
      let {
        usd: FC,
        barSuperGems: zC,
        state: wC,
        leftPercent: yC,
        distance: kC
      } = CC;
      const {
        t: GC
      } = (0, cC.D)(), vC = (0, IC.useRef)(null), pC = "next" === wC;
      return (0, yz.e)(vC, pC), (0, xC.jsxs)("li", {
        ref: vC,
        className: JF()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${wC}`, kC > 0 && `CreatorPayoutTrackMilestone_far${kC}`),
        style: {
          left: `${yC}%`
        },
        children: [pC && (0, xC.jsx)("span", {
          className: "CreatorPayoutTrackRays"
        }), (0, xC.jsx)("span", {
          className: "CreatorPayoutTrackUsd",
          children: GC("creatorPayout:usd", {
            amount: sF(FC)
          })
        }), (0, xC.jsx)("span", {
          className: "CreatorPayoutTrackMarker",
          children: "reached" === wC && (0, xC.jsx)(gC.d, {
            name: "check"
          })
        }), (0, xC.jsxs)("span", {
          className: "CreatorPayoutTrackGems",
          children: [(0, xC.jsx)(SF.h, {}), (0, LF.b)(zC)]
        })]
      })
    }));

    function Nz(CC) {
      let {
        track: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), {
        milestones: IC,
        fill: wC,
        filled: yC,
        startUsd: kC,
        fadeFrom: GC,
        nextUsd: vC
      } = FC, pC = IC.length, nC = {
        transform: `translateX(${0===yC?"-100%":`max(${100*(yC-1)}%, -100% + ${kz}px)`})`
      };
      return (0, xC.jsx)("div", {
        className: "CreatorPayoutTrack",
        children: (0, xC.jsxs)("div", {
          className: "CreatorPayoutTrackRoad",
          children: [yC > 0 && (0, xC.jsx)("div", {
            className: "CreatorPayoutTrackGlow",
            style: {
              width: `max(${100*yC}%, ${kz}px)`
            }
          }), (0, xC.jsx)("div", {
            className: "CreatorPayoutTrackBar",
            role: "progressbar",
            "aria-label": zC("creatorPayout:title"),
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": Math.round(100 * yC),
            "aria-valuetext": zC("creatorPayout:progressNext", {
              amount: vC.toLocaleString()
            }),
            children: (0, xC.jsxs)("div", {
              className: "CreatorPayoutTrackFill",
              style: nC,
              children: [wC.rolledOver > 0 && (0, xC.jsx)("span", {
                className: "CreatorPayoutFillRolledOver",
                style: {
                  width: 100 * wC.rolledOver + "%"
                }
              }), wC.memberCores > 0 && (0, xC.jsx)("span", {
                className: "CreatorPayoutFillCores",
                style: {
                  width: 100 * wC.memberCores + "%"
                }
              }), wC.superGems > 0 && (0, xC.jsx)("span", {
                className: "CreatorPayoutFillGems",
                style: {
                  width: 100 * wC.superGems + "%"
                }
              })]
            })
          }), (0, xC.jsx)("div", {
            className: "CreatorPayoutTrackRunner",
            style: nC,
            children: (0, xC.jsx)("span", {
              className: "CreatorPayoutTrackTraveller",
              children: (0, xC.jsx)(gC.d, {
                name: "person-running"
              })
            })
          }), (0, xC.jsxs)("ol", {
            className: "CreatorPayoutTrackMilestones",
            children: [(0, xC.jsx)("li", {
              className: JF()("CreatorPayoutTrackMilestone CreatorPayoutTrackMilestone_start", {
                CreatorPayoutTrackMilestone_reached: kC > 0
              }),
              children: (0, xC.jsx)("span", {
                className: "CreatorPayoutTrackUsd",
                children: zC("creatorPayout:usd", {
                  amount: sF(kC)
                })
              })
            }), IC.map(((CC, FC) => {
              let {
                usd: zC,
                barSuperGems: IC,
                state: wC,
                distance: cC
              } = CC;
              return (0, xC.jsx)(Mz, {
                usd: zC,
                barSuperGems: IC,
                state: wC,
                distance: cC,
                leftPercent: (FC + 1) / pC * 100
              }, zC)
            }))]
          }), (0, xC.jsx)("div", {
            className: "CreatorPayoutTrackFade",
            style: {
              left: 100 * GC + "%"
            }
          })]
        })
      })
    }

    function iz(CC) {
      let {
        progress: FC,
        joined: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)(), wC = eF(FC, (0, pC.q)(nz) ? vz : Gz), {
        fill: yC,
        unlockedUsd: GC
      } = wC;
      return (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsx)(Nz, {
          track: wC
        }), zC && (0, xC.jsxs)("div", {
          className: "CreatorPayoutFoot",
          children: [(0, xC.jsxs)("span", {
            className: "CreatorPayoutLegend",
            children: [yC.rolledOver > 0 && (0, xC.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, xC.jsx)(gz, {
                part: "rolledOver"
              }), IC("creatorPayout:legendRolledOver")]
            }), (0, xC.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, xC.jsx)(gz, {
                part: "gems"
              }), IC(1 === FC.superGems ? "creatorPayout:legendGems_one" : "creatorPayout:legendGems_other", {
                amount: FC.superGems.toLocaleString()
              })]
            }), (0, xC.jsxs)("span", {
              className: "CreatorPayoutLegendItem",
              children: [(0, xC.jsx)(gz, {
                part: "cores"
              }), IC(1 === FC.memberCoreDays ? "creatorPayout:legendCores_one" : "creatorPayout:legendCores_other", {
                amount: FC.memberCoreDays.toLocaleString()
              })]
            })]
          }), (0, xC.jsxs)("div", {
            className: "CreatorPayoutWithdraw",
            children: [(0, xC.jsxs)(kC.q, {
              className: "CreatorPayoutWithdrawButton",
              disabled: !0,
              children: [(0, xC.jsx)(gC.d, {
                name: "lock"
              }), GC > 0 ? IC("creatorPayout:withdrawAmount", {
                amount: GC.toLocaleString()
              }) : IC("creatorPayout:withdraw")]
            }), (0, xC.jsxs)("span", {
              className: "CreatorPayoutWithdrawNote",
              children: [(0, xC.jsx)(gC.d, {
                name: "calendar"
              }), IC("creatorPayout:withdrawNote")]
            })]
          })]
        })]
      })
    }

    function tz(CC) {
      let {
        isOwn: FC,
        joined: zC,
        state: IC
      } = CC;
      const {
        t: wC
      } = (0, cC.D)();
      let kC = lF;
      return zC && (kC = "loaded" === IC.status ? IC.data : null), (0, xC.jsxs)(HC.d, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetisePayout",
        children: [(0, xC.jsxs)("div", {
          className: "CreatorPayoutTitleRow",
          children: [(0, xC.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, xC.jsx)(gC.d, {
              name: "coins"
            }), wC(FC ? "creatorPayout:title" : "creatorPayout:titleDev")]
          }), (0, xC.jsx)(EF, {})]
        }), (0, xC.jsx)("p", {
          className: "StudioMonetiseSectionIntro",
          children: wC(zC ? "creatorPayout:intro" : "creatorPayout:introNotYet")
        }), zC && "loading" === IC.status && (0, xC.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, xC.jsx)(yC.b, {})
        }), zC && "error" === IC.status && (0, xC.jsx)("p", {
          className: "StudioMonetiseSectionNone",
          children: wC("creatorPayout:failedToLoad")
        }), null !== kC && (0, xC.jsxs)(xC.Fragment, {
          children: [(0, xC.jsx)(iz, {
            progress: kC,
            joined: zC
          }), zC && (0, xC.jsx)(wz, {
            progress: kC,
            isOwn: FC
          })]
        })]
      })
    }

    function Jz(CC, FC) {
      const {
        userContext: zC,
        isUserContextUpdating: wC
      } = (0, vC.d)(), [cC, gC] = (0, YC.h)((async () => {
        const CC = await (0, iC.p)(zC, null);
        return {
          ...CC,
          games: AC([], CC.items)
        }
      }), [zC], CC && !wC, "Failed to load the creator product review queue", {
        keepOnReload: () => !0
      }), [yC, kC] = pF("creatorMonetise:queueFailed");
      return {
        state: cC,
        loadingMore: yC,
        loadMore: CC => {
          kC((0, iC.p)(zC, CC).then((CC => {
            gC((FC => ({
              items: [...FC.items, ...CC.items],
              cursor: CC.cursor,
              games: AC(FC.games, CC.items)
            })))
          })))
        },
        onProduct: (0, IC.useCallback)((CC => {
          gC((FC => {
            const zC = FC.items.flatMap((FC => FC.product.schematicId !== CC.schematicId || FC.product.sku !== CC.sku ? [FC] : (0, TC.k)(CC) ? [{
              ...FC,
              product: CC
            }] : []));
            return {
              ...FC,
              items: zC
            }
          })), FC(CC)
        }), [gC, FC]),
        onDeleted: (0, IC.useCallback)((CC => {
          gC((FC => {
            const zC = FC.items.filter((FC => FC.product.schematicId !== CC.schematicId || FC.product.sku !== CC.sku));
            return {
              ...FC,
              items: zC
            }
          }))
        }), [gC])
      }
    }

    function fz(CC) {
      var FC;
      let {
        load: {
          state: zC,
          loadingMore: wC,
          loadMore: gC,
          onProduct: yC,
          onDeleted: kC
        }
      } = CC;
      const {
        t: GC
      } = (0, cC.D)(), vC = (0, KC.d)(), pC = "loaded" === zC.status ? zC.data : null, nC = (0, IC.useMemo)((() => null === pC ? [] : oC(pC)), [pC]), MC = (0, rC.h)(nC), NC = (0, IC.useMemo)((() => ({
        onProduct: yC,
        onDeleted: kC
      })), [yC, kC]), iC = null !== (FC = null === pC || void 0 === pC ? void 0 : pC.cursor) && void 0 !== FC ? FC : null;
      return (0, xC.jsx)(GF, {
        icon: "shield-halved",
        title: GC("creatorMonetise:queueTitle"),
        failed: GC("creatorMonetise:queueFailed"),
        empty: GC("creatorMonetise:queueEmpty"),
        more: GC("creatorMonetise:queueMore"),
        status: zC.status,
        hasGames: nC.length > 0,
        loadingMore: wC,
        onMore: null === iC ? null : () => {
          gC(iC)
        },
        children: nC.map((CC => (0, xC.jsx)(kF, {
          game: CC,
          ...MC(CC.schematicId),
          assets: vC,
          review: NC
        }, CC.schematicId)))
      })
    }

    function Uz() {
      const {
        dbId: CC
      } = (0, wC.C)(), FC = (0, tC.k)() && void 0 !== CC;
      return (0, xC.jsx)(tC.f.Provider, {
        value: FC,
        children: (0, xC.jsx)(Sz, {
          dbId: CC
        }, `${FC}|${CC}`)
      })
    }

    function Sz(CC) {
      let {
        dbId: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), wC = (0, tC.m)(), {
        userContext: fC
      } = (0, vC.d)(), UC = (0, NC.w)(FC, {
        refresh: !0
      }), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(!1), aC = (0, IC.useRef)(null), HC = () => {
        aC.current ??= NC.e.prefetch(fC)
      };
      (0, IC.useEffect)((() => () => {
        var CC;
        null === (CC = aC.current) || void 0 === CC || CC.call(aC)
      }), []);
      const RC = void 0 === FC,
        OC = RC || wC,
        bC = "loaded" === UC.kind ? UC.status.tab : null,
        ZC = "loaded" === UC.kind && "monetiseOnboarding" === bC && null !== UC.status.agreement,
        EC = "monetiseManage" === bC || "monetiseRevoked" === bC || ZC,
        QC = "monetiseManage" === bC || "monetiseRevoked" === bC && !OC,
        DC = (0, iC.C)(FC, QC),
        uC = (0, iC.G)(FC, EC),
        [qC, dC] = (0, IC.useState)(null);
      null === qC && "loading" !== uC.status && dC("loaded" === uC.status && uC.data.transactions.length > 0);
      const TC = (0, pC.q)(GC.r),
        BC = TC && !1 === qC,
        XC = TC && QC && null === qC,
        mC = fC.playerHasRank("developer"),
        LC = RC && mC,
        lC = MF(LC),
        {
          onProduct: eC
        } = DC,
        {
          onReviewed: sC
        } = lC,
        KC = Jz(LC, (0, IC.useCallback)((CC => {
          eC(CC), sC()
        }), [eC, sC])),
        [YC, rC] = (0, IC.useState)(!1);
      !YC && "loaded" === KC.state.status && KC.state.data.games.length > 0 && rC(!0);
      const AC = (0, xC.jsxs)(xC.Fragment, {
        children: [wC && void 0 !== FC && (0, xC.jsx)(tC.d, {
          name: "loaded" === UC.kind ? UC.status.name : null,
          exitTo: (0, JC.b)(FC)
        }), !OC && mC && (0, xC.jsx)(tC.j, {
          to: (0, JC.b)(FC, !0)
        })]
      });
      if ("loading" === UC.kind || LC && "loading" === KC.state.status || XC) return (0, xC.jsxs)("div", {
        className: "StudioPage",
        children: [AC, (0, xC.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, xC.jsx)(yC.b, {})
        })]
      });
      if ("error" === UC.kind) return (0, xC.jsxs)("div", {
        className: "StudioPage",
        children: [AC, (0, xC.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: zC("creatorMonetise:failedToLoad")
        })]
      });
      const {
        status: oC
      } = UC, CF = OC && "monetiseManage" === oC.tab ? oC.agreement : null, FF = {
        onPointerEnter: HC,
        onPointerDown: HC,
        onClick: () => {
          HC(), aC.current = null, VC(!0)
        }
      }, zF = (0, xC.jsxs)(xC.Fragment, {
        children: [(0, xC.jsx)(gC.d, {
          name: "file-lines"
        }), zC("creatorMonetise:agreementTitle")]
      }), IF = (0, xC.jsx)(fz, {
        load: KC
      }), wF = QC && (0, xC.jsx)(jC, {
        owner: OC ? null : oC,
        justAccepted: RC && SC,
        state: DC.state
      });
      return (0, xC.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [AC, QC && (0, xC.jsxs)("div", {
          className: "StudioPageHeader",
          children: [(0, xC.jsx)("h1", {
            className: "StudioPageTitle",
            children: OC ? zC("creatorMonetise:tab") : (0, NC.m)(zC, oC)
          }), CF && !wC && (0, xC.jsx)(kC.k, {
            ...FF,
            children: zF
          }), CF && wC && (0, xC.jsxs)("div", {
            className: "CreatorViewAgreement",
            children: [(0, xC.jsx)(kC.k, {
              disabled: !0,
              children: zF
            }), (0, xC.jsx)("span", {
              className: "CreatorViewNote",
              children: zC("creatorMonetise:viewAgreementOff")
            })]
          })]
        }), LC && (0, xC.jsx)(hC, {}), LC && YC && IF, "monetiseOnboarding" === oC.tab && (0, xC.jsx)(OF, {
          status: oC,
          isOwn: OC,
          onAccepted: () => {
            PC(!0)
          }
        }), "monetiseRevoked" === oC.tab && OC && (0, xC.jsx)(MC.b, {
          status: oC
        }), BC && wF, (EC || "monetiseOnboarding" === oC.tab && OC) && (0, xC.jsx)(tz, {
          isOwn: OC,
          joined: EC,
          state: uC
        }), !BC && wF, LC && !YC && IF, LC && (0, xC.jsx)(iF, {
          load: lC
        }), WC && CF && (0, xC.jsx)(nC.b, {
          close: () => {
            VC(!1)
          },
          mode: {
            kind: "read",
            accepted: CF
          }
        })]
      })
    }
  },
  8875: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2365),
      yC = zC(1449);

    function kC(CC) {
      let {
        children: FC,
        className: zC,
        padDefaultFocus: wC = !1,
        onScrolledToEnd: kC
      } = CC;
      const GC = (0, IC.useRef)(null),
        {
          after: vC
        } = (0, gC.j)(GC, "y");
      return (0, IC.useEffect)((() => {
        vC || null === kC || void 0 === kC || kC()
      }), [vC, kC]), (0, yC.jsx)("div", {
        ref: GC,
        className: cC()("ScrollToEndText", zC, {
          ScrollToEndTextMoreBelow: vC
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": wC || void 0,
        children: FC
      })
    }
  },
  10923: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => gC
    });
    const IC = [{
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

    function wC(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof CC) {
        if (!Number.isFinite(CC)) return "0";
        if (Math.abs(CC) < 100) {
          const FC = CC < 0 ? "-" : "",
            zC = Math.abs(CC);
          return zC >= 10 ? `${FC}${zC.toFixed(1).replace(/\.0$/,"")}` : `${FC}${zC.toFixed(2).replace(/\.?0+$/,"")}`
        }
        FC = BigInt(Math.floor(CC))
      } else FC = CC;
      const wC = FC < 0n ? -FC : FC,
        cC = FC < 0n ? "-" : "",
        gC = wC.toString();
      if (gC.length <= zC) return `${cC}${gC}`;
      const yC = 3 * Math.floor((gC.length - 1) / 3);
      if (yC < 3) return `${cC}${gC}`;
      if (yC > 3 * IC.length) {
        const CC = gC[0],
          FC = gC.slice(1, 3).replace(/0+$/, "");
        return `${cC}${FC?`${CC}.${FC}`:CC}e${gC.length-1}`
      }
      const {
        threshold: kC,
        suffix: GC
      } = IC[IC.length - yC / 3], vC = wC / kC, pC = Number(1000n * (wC % kC) / kC), nC = Number(vC) + pC / 1e3;
      let MC;
      return MC = nC >= 100 ? Math.floor(nC).toString() : nC >= 10 ? nC.toFixed(1).replace(/\.0$/, "") : nC.toFixed(2).replace(/\.?0+$/, ""), `${cC}${MC}${GC}`
    }
    const cC = IC.map((CC => {
      let {
        threshold: FC,
        suffix: zC
      } = CC;
      return {
        threshold: Number(FC),
        suffix: zC
      }
    })).filter((CC => {
      let {
        threshold: FC
      } = CC;
      return Number.isFinite(FC)
    }));

    function gC(CC) {
      const FC = Math.abs(CC),
        zC = CC < 0 ? "-" : "";
      for (const {
          threshold: IC,
          suffix: wC
        }
        of cC)
        if (FC >= IC) {
          const CC = FC / IC;
          if (CC >= 1e3) return `${zC}${FC.toExponential(2).replace("e+","e")}`;
          let cC;
          return cC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${zC}${cC}${wC}`
        } return `${zC}${FC}`
    }
  },
  10394: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => tC,
      E: () => UC,
      G: () => PC,
      I: () => fC,
      M: () => pC,
      Q: () => GC,
      R: () => MC,
      e: () => NC,
      f: () => yC,
      i: () => gC,
      m: () => iC,
      n: () => nC,
      q: () => vC,
      t: () => cC,
      u: () => wC,
      x: () => SC,
      y: () => WC
    });
    var IC = zC(8795);
    const wC = 2e3,
      cC = 2e4;

    function gC(CC) {
      return CC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function yC(CC) {
      return CC.replace(/\$/g, "\\$")
    }
    const kC = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function GC(CC, FC) {
      kC.lastIndex = FC;
      const zC = kC.exec(CC);
      return zC.index + zC[0].length
    }

    function vC(CC) {
      return (0, IC.A)(CC, /\s+/g, (0, IC.s)(".!?")).flatMap((CC => CC.split("\n")))
    }

    function pC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC;
      const IC = [...CC.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((CC => CC.index)),
        wC = IC.filter((CC => CC < FC)),
        cC = IC.find((CC => CC >= zC));
      return [0 === wC.length ? 0 : wC.at(-1) + 1, void 0 === cC ? CC.length : cC + 1]
    }

    function nC(CC, FC) {
      const zC = CC.charCodeAt(FC - 1);
      return CC.slice(0, FC > 0 && FC < CC.length && zC >= 55296 && zC <= 56319 ? FC - 1 : FC)
    }

    function MC(CC, FC) {
      return `${FC}${CC.replace(/\\/g,"\\\\").split(FC).join(`\\${FC}`)}${FC}`
    }

    function NC(CC) {
      return CC.charAt(0).toUpperCase() + CC.slice(1)
    }

    function iC(CC) {
      return Math.round(CC).toLocaleString("en-US")
    }

    function tC(CC) {
      return CC.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((CC => "" !== CC))
    }
    const JC = 3;

    function fC(CC, FC) {
      return tC(CC).filter((CC => CC.length >= JC && !/\d/.test(CC))).map((CC => `${CC} ${FC}`))
    }

    function UC(CC) {
      return CC.split(/[\s:_]+/).filter((CC => "" !== CC)).map(gC).join("[`:_\\s]+")
    }

    function SC(CC) {
      return tC(CC.split(".").pop())
    }

    function PC(CC) {
      return CC.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function WC(CC) {
      let FC = null;
      return () => {
        const zC = FC ??= CC();
        return zC.catch((() => {
          FC === zC && (FC = null)
        })), zC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);