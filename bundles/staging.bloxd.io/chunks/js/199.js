export const id = 199;
export const ids = [199];
export const modules = {
  11275: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => dC
    });
    var IC = zC(8065),
      wC = zC(81),
      cC = zC(2081),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(11280),
      GC = zC(1918),
      vC = zC(2068),
      pC = zC(7874),
      nC = zC(1992),
      MC = zC(6171),
      NC = zC(7877),
      iC = zC(2346),
      tC = zC(7872),
      JC = zC(1473),
      fC = zC(2052),
      UC = zC(1558),
      SC = zC(119),
      PC = zC(1598),
      WC = zC(2009),
      VC = zC(810),
      aC = zC(11277),
      HC = zC(11289),
      RC = zC(1644),
      OC = zC(1449);

    function bC(CC) {
      let {
        pack: FC,
        view: zC,
        favourite: IC,
        notice: wC
      } = CC;
      const {
        width: cC,
        height: gC
      } = kC.y.thumb, {
        live: pC
      } = FC;
      return (0, OC.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, OC.jsx)(RC.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, OC.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, OC.jsxs)(vC.LinkPreserveSearch, {
              to: (0, aC.L)(FC.packId),
              className: "ShaderPackCardLink",
              children: [pC && (0, OC.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, kC.A)(UC.clientSideServerUrls.s3Url, pC, zC, "thumb"),
                width: cC,
                height: gC,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), pC && (0, OC.jsx)(HC.b, {
                item: pC
              }), !pC && (0, OC.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, OC.jsx)(GC.d, {
                  name: "hourglass"
                })
              }), (0, OC.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [wC && (0, OC.jsx)("div", {
                  className: yC()("ShaderPackCardNotice", {
                    Warning: "warning" === wC.tone
                  }),
                  children: wC.text
                }), (0, OC.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: FC.name
                })]
              })]
            }), pC && (0, OC.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, OC.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, OC.jsx)(GC.d, {
                  name: "download"
                }), (0, VC.J)(pC.downloads)]
              }), IC && (0, OC.jsx)(nC.G, {
                onClick: IC.onToggle,
                isLiked: !0 === IC.isFavourite,
                isLoading: null === IC.isFavourite
              })]
            })]
          })
        })
      })
    }
    var xC = zC(11297);

    function ZC(CC) {
      let {
        results: FC,
        loading: zC,
        failed: IC,
        onRetry: wC,
        view: cC,
        previewView: gC
      } = CC;
      const {
        t: kC
      } = (0, PC.D)(), GC = (0, xC.f)(), vC = Date.now(), pC = null === FC ? 0 : "owned" === FC.kind ? FC.packs.length : FC.page.results.length;
      return (0, OC.jsxs)("div", {
        className: yC()("ShaderPackBrowseResults", {
          Loading: zC && null !== FC
        }),
        children: [zC && null === FC && (0, OC.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, OC.jsx)(WC.b, {})
        }), IC && (0, OC.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [kC("shaderPackListing:loadFailed"), (0, OC.jsx)(nC.h, {
            onClick: wC,
            children: kC("general:tryAgain")
          })]
        }), "listing" === (null === FC || void 0 === FC ? void 0 : FC.kind) && pC > 0 && (0, OC.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: FC.page.results.map((CC => (0, OC.jsx)(bC, {
            pack: {
              packId: CC.packId,
              name: CC.name,
              live: CC
            },
            view: gC,
            favourite: {
              isFavourite: GC.isFavourite(CC.packId),
              onToggle: () => {
                GC.toggle(CC.packId)
              }
            }
          }, CC.packId)))
        }), "owned" === (null === FC || void 0 === FC ? void 0 : FC.kind) && pC > 0 && (0, OC.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: FC.packs.map((CC => {
            var FC;
            return (0, OC.jsx)(bC, {
              pack: CC,
              view: gC,
              notice: CC.owner ? (0, aC.H)(CC.owner, !(null === (FC = CC.live) || void 0 === FC || !FC.renderId), vC, kC)[0] : void 0
            }, CC.packId)
          }))
        }), null !== FC && 0 === pC && (0, OC.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: kC(EC(cC))
        })]
      })
    }

    function EC(CC) {
      return "mine" === CC.section ? "shaderPackListing:noOwnPacks" : (0, aC.l)(CC) ? "general:noResults" : "favourites" === CC.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var QC = zC(8124),
      DC = zC(11303);
    const uC = 24,
      qC = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function dC() {
      var CC, FC, zC, gC;
      const {
        t: WC
      } = (0, PC.D)(), VC = (0, vC.useNavigatePreserveSearch)(), HC = (0, cC.t)(), {
        userContext: RC,
        isUserContextUpdating: bC
      } = (0, JC.d)(), [EC, dC] = (0, xC.e)(), [hC, TC] = (0, xC.d)(), BC = (0, wC.useRef)(!1), [XC, mC] = (0, pC.k)(), LC = (0, aC.v)(XC), [lC, eC] = (0, wC.useState)(null !== (CC = LC.searchQuery) && void 0 !== CC ? CC : ""), sC = (0, wC.useRef)(null), {
        searchQuery: jC
      } = LC;
      (0, wC.useEffect)((() => {
        eC(null !== jC && void 0 !== jC ? jC : ""), sC.current && (sC.current.value = null !== jC && void 0 !== jC ? jC : "")
      }), [jC]);
      const [KC, YC] = (0, wC.useState)(null), [rC, AC] = (0, wC.useState)(!1), [oC, CF] = (0, wC.useState)(!1), [FF, zF] = (0, wC.useState)(0), IF = (0, wC.useRef)(0), wF = JSON.stringify(LC), {
        label: cF,
        goBack: gF
      } = (0, QC.k)();

      function yF(CC) {
        mC((FC => {
          (0, aC.X)(FC, {
            ...LC,
            pageNumber: 1,
            ...CC
          })
        }))
      }

      function kF() {
        const CC = lC.trim() || null;
        yF({
          searchQuery: CC,
          ...null !== CC && !BC.current && (0, aC.i)(LC) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, tC.d)(gF), (0, wC.useEffect)((() => {
        if (bC) return;
        const CC = ++IF.current,
          FC = JSON.parse(wF);
        AC(!0), CF(!1), async function(CC) {
          if ("mine" === CC.section) return {
            kind: "owned",
            packs: await fC.d.getOwnedShaderPacks(RC)
          };
          const FC = "favourites" === CC.section,
            zC = FC && (0, aC.i)(CC),
            IC = await fC.d.getShaderPacks(RC, {
              sort: FC ? aC.e : CC.sort,
              features: zC ? [] : CC.withFeatures,
              withoutFeatures: zC ? [] : CC.withoutFeatures,
              searchQuery: CC.searchQuery,
              pageNumber: CC.pageNumber,
              pageSize: uC,
              onlyFavourites: FC,
              banned: (0, aC.j)(RC) ? (0, aC.d)(CC.banned) : void 0
            });
          return {
            kind: "listing",
            page: IC
          }
        }(FC).then((FC => {
          IF.current === CC && YC(FC)
        })).catch((FC => {
          IF.current === CC && (console.error("Failed to get shader packs", FC), YC(null), CF(!0))
        })).finally((() => {
          IF.current === CC && AC(!1)
        }))
      }), [wF, RC, bC, FF]);
      const [GF, vF] = (0, wC.useState)(null), pF = null !== (zC = null === (gC = ("listing" === (null === KC || void 0 === KC ? void 0 : KC.kind) ? KC.page.results : (null !== (FC = null === KC || void 0 === KC ? void 0 : KC.packs) && void 0 !== FC ? FC : []).flatMap((CC => CC.live ? [CC.live] : [])))[0]) || void 0 === gC ? void 0 : gC.baselineVersion) && void 0 !== zC ? zC : null;
      (0, wC.useEffect)((() => {
        null !== pF && vF(pF)
      }), [pF]);
      const nF = "mine" === LC.section,
        MF = (0, aC.j)(RC),
        NF = CC => {
          "explore" !== LC.section && (CC.stopPropagation(), CC.preventDefault(), yF({
            section: "explore"
          }))
        };
      return (0, OC.jsxs)("div", {
        className: yC()("ShaderPackBrowse AnimFadeIn", (0, IC.l)()),
        children: [(0, OC.jsx)(nC.d, {
          padBack: !0,
          onClick: gF,
          children: cF
        }), (0, OC.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, OC.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, OC.jsx)("h1", {
              className: "VisuallyHidden",
              children: WC("shaderPackListing:title")
            }), (0, OC.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, OC.jsx)("div", {
                className: yC()("ShaderPackBrowseSort", {
                  Active: "explore" === LC.section
                }),
                onMouseDownCapture: NF,
                onTouchEndCapture: NF,
                children: (0, OC.jsx)(MC.d, {
                  options: kC.B.map((CC => ({
                    value: CC,
                    label: WC(aC.O[CC])
                  }))),
                  value: LC.sort,
                  onChange: CC => {
                    yF({
                      section: "explore",
                      sort: CC.value
                    })
                  }
                })
              }), Object.keys(qC).map((CC => (0, OC.jsx)(nC.bb, {
                active: LC.section === CC,
                onClick: () => {
                  yF({
                    section: CC
                  })
                },
                children: WC(qC[CC])
              }, CC)))]
            }), !nF && (0, OC.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !nF && (0, OC.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, OC.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, OC.jsx)(GC.d, {
                  name: "magnifying-glass"
                })
              }), (0, OC.jsx)(iC.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: WC("shaderPackListing:searchPlaceholder"),
                maxLength: kC.O,
                defaultValue: lC,
                domRef: sC,
                onValueChange: eC,
                onEnter: kF
              }), (0, OC.jsx)(nC.h, {
                onClick: kF,
                children: WC("general:search")
              })]
            }), !nF && (0, OC.jsxs)(nC.bb, {
              className: yC()("ShaderPackBrowseFilterToggle", {
                Open: hC
              }),
              pressed: hC,
              onClick: () => {
                TC(!hC)
              },
              children: [WC("shaderPackListing:filter"), " ", (0, OC.jsx)(GC.d, {
                name: hC ? "angle-up" : "angle-down"
              })]
            }), (0, OC.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), SC.featureFlags.settings.canUseShaderPacks && (0, OC.jsxs)(nC.q, {
              onClick: () => {
                VC(aC.M)
              },
              children: [(0, OC.jsx)(GC.d, {
                name: "upload"
              }), " ", WC("shaderPackListing:publish")]
            })]
          }), !nF && hC && (0, OC.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [aC.q.map((CC => {
              const FC = (0, aC.f)(LC, CC),
                zC = WC(aC.z[CC]);
              return (0, OC.jsx)(nC.bb, {
                className: yC()("ShaderPackBrowseFeature", {
                  Without: "without" === FC
                }),
                active: "with" === FC,
                pressed: null !== FC,
                onClick: () => {
                  BC.current = !0, yF((0, aC.T)(LC, CC))
                },
                children: (0, OC.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, OC.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, OC.jsx)(GC.d, {
                      name: "check"
                    }), " ", zC]
                  }), (0, OC.jsxs)("span", {
                    children: [null !== FC && (0, OC.jsx)(GC.d, {
                      name: "with" === FC ? "check" : "xmark"
                    }), " ", zC]
                  })]
                })
              }, CC)
            })), MF && (0, OC.jsx)(nC.bb, {
              className: yC()("ShaderPackBrowseFeature", {
                Without: "without" === LC.banned
              }),
              active: "with" === LC.banned,
              pressed: null !== LC.banned,
              onClick: () => {
                const CC = "without" === LC.banned && !BC.current && (0, aC.i)(LC);
                yF({
                  banned: (0, aC.s)(LC.banned),
                  ...CC && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, OC.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, OC.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, OC.jsx)(GC.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, OC.jsxs)("span", {
                  children: [null !== LC.banned && (0, OC.jsx)(GC.d, {
                    name: "with" === LC.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!nF || null !== GF) && (0, OC.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, OC.jsx)(DC.d, {
            selected: EC,
            onSelect: dC,
            imageUrl: CC => null === GF ? null : (0, kC.s)(UC.clientSideServerUrls.s3Url, GF, CC, "thumb")
          })
        }), (0, OC.jsx)(ZC, {
          results: KC,
          loading: rC,
          failed: oC,
          onRetry: () => {
            zF((CC => CC + 1))
          },
          view: LC,
          previewView: EC
        }), "listing" === (null === KC || void 0 === KC ? void 0 : KC.kind) && (0, OC.jsx)(NC.d, {
          className: "ShaderPackBrowsePagination",
          page: KC.page.pageNumber,
          totalPages: KC.page.totalPages,
          onSetPage: CC => {
            mC((FC => {
              (0, pC.i)(FC, CC)
            }))
          },
          getPageHref: function(CC) {
            const FC = new URLSearchParams(XC);
            (0, pC.i)(FC, CC);
            const zC = FC.toString();
            return zC ? `${HC.pathname}?${zC}` : HC.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);