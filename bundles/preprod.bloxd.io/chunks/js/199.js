export const id = 199;
export const ids = [199];
export const modules = {
  11140: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => LU
    });
    var EU = aU(8060),
      cU = aU(76),
      XU = aU(2082),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(11153),
      hU = aU(1932),
      DU = aU(2071),
      vU = aU(7848),
      AU = aU(2018),
      nU = aU(6170),
      MU = aU(7854),
      KU = aU(2370),
      VU = aU(7844),
      bU = aU(1482),
      CU = aU(2056),
      rU = aU(1577),
      TU = aU(106),
      fU = aU(1609),
      WU = aU(2027),
      qU = aU(768),
      lU = aU(11149),
      RU = aU(11156),
      FU = aU(1651),
      PU = aU(1455);

    function IU(UU) {
      let {
        pack: pU,
        view: aU,
        favourite: EU,
        notice: cU
      } = UU;
      const {
        width: XU,
        height: dU
      } = sU.A.thumb, {
        live: vU
      } = pU;
      return (0, PU.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, PU.jsx)(FU.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, PU.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, PU.jsxs)(DU.LinkPreserveSearch, {
              to: (0, lU.T)(pU.packId),
              className: "ShaderPackCardLink",
              children: [vU && (0, PU.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, sU.C)(rU.clientSideServerUrls.s3Url, vU, aU, "thumb"),
                width: XU,
                height: dU,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), vU && (0, PU.jsx)(RU.d, {
                item: vU
              }), !vU && (0, PU.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, PU.jsx)(hU.d, {
                  name: "hourglass"
                })
              }), (0, PU.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [cU && (0, PU.jsx)("div", {
                  className: HU()("ShaderPackCardNotice", {
                    Warning: "warning" === cU.tone
                  }),
                  children: cU.text
                }), (0, PU.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: pU.name
                })]
              })]
            }), vU && (0, PU.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, PU.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, PU.jsx)(hU.d, {
                  name: "download"
                }), (0, qU.H)(vU.downloads)]
              }), EU && (0, PU.jsx)(AU.u, {
                onClick: EU.onToggle,
                isLiked: !0 === EU.isFavourite,
                isLoading: null === EU.isFavourite
              })]
            })]
          })
        })
      })
    }
    var ZU = aU(11164);

    function xU(UU) {
      let {
        results: pU,
        loading: aU,
        failed: EU,
        onRetry: cU,
        view: XU,
        previewView: dU
      } = UU;
      const {
        t: sU
      } = (0, fU.J)(), hU = (0, ZU.m)(), DU = Date.now(), vU = null === pU ? 0 : "owned" === pU.kind ? pU.packs.length : pU.page.results.length;
      return (0, PU.jsxs)("div", {
        className: HU()("ShaderPackBrowseResults", {
          Loading: aU && null !== pU
        }),
        children: [aU && null === pU && (0, PU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, PU.jsx)(WU.c, {})
        }), EU && (0, PU.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [sU("shaderPackListing:loadFailed"), (0, PU.jsx)(AU.c, {
            onClick: cU,
            children: sU("general:tryAgain")
          })]
        }), "listing" === (null === pU || void 0 === pU ? void 0 : pU.kind) && vU > 0 && (0, PU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: pU.page.results.map((UU => (0, PU.jsx)(IU, {
            pack: {
              packId: UU.packId,
              name: UU.name,
              live: UU
            },
            view: dU,
            favourite: {
              isFavourite: hU.isFavourite(UU.packId),
              onToggle: () => {
                hU.toggle(UU.packId)
              }
            }
          }, UU.packId)))
        }), "owned" === (null === pU || void 0 === pU ? void 0 : pU.kind) && vU > 0 && (0, PU.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: pU.packs.map((UU => {
            var pU;
            return (0, PU.jsx)(IU, {
              pack: UU,
              view: dU,
              notice: UU.owner ? (0, lU.P)(UU.owner, !(null === (pU = UU.live) || void 0 === pU || !pU.renderId), DU, sU)[0] : void 0
            }, UU.packId)
          }))
        }), null !== pU && 0 === vU && (0, PU.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: sU(zU(XU))
        })]
      })
    }

    function zU(UU) {
      return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, lU.x)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var BU = aU(8115),
      uU = aU(11175);
    const YU = 24,
      NU = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function LU() {
      var UU, pU, aU, dU;
      const {
        t: WU
      } = (0, fU.J)(), qU = (0, DU.useNavigatePreserveSearch)(), RU = (0, XU.u)(), {
        userContext: FU,
        isUserContextUpdating: IU
      } = (0, bU.d)(), [zU, LU] = (0, ZU.i)(), [GU, SU] = (0, ZU.e)(), iU = (0, cU.useRef)(!1), [jU, eU] = (0, vU.l)(), QU = (0, lU.B)(jU), [tU, JU] = (0, cU.useState)(null !== (UU = QU.searchQuery) && void 0 !== UU ? UU : ""), yU = (0, cU.useRef)(null), {
        searchQuery: kU
      } = QU;
      (0, cU.useEffect)((() => {
        JU(null !== kU && void 0 !== kU ? kU : ""), yU.current && (yU.current.value = null !== kU && void 0 !== kU ? kU : "")
      }), [kU]);
      const [oU, gU] = (0, cU.useState)(null), [mU, wU] = (0, cU.useState)(!1), [OU, Up] = (0, cU.useState)(!1), [pp, ap] = (0, cU.useState)(0), Ep = (0, cU.useRef)(0), cp = JSON.stringify(QU), {
        label: Xp,
        goBack: dp
      } = (0, BU.l)();

      function Hp(UU) {
        eU((pU => {
          (0, lU.cb)(pU, {
            ...QU,
            pageNumber: 1,
            ...UU
          })
        }))
      }

      function sp() {
        const UU = tU.trim() || null;
        Hp({
          searchQuery: UU,
          ...null !== UU && !iU.current && (0, lU.r)(QU) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, VU.c)(dp), (0, cU.useEffect)((() => {
        if (IU) return;
        const UU = ++Ep.current,
          pU = JSON.parse(cp);
        wU(!0), Up(!1), async function(UU) {
          if ("mine" === UU.section) return {
            kind: "owned",
            packs: await CU.e.getOwnedShaderPacks(FU)
          };
          const pU = "favourites" === UU.section,
            aU = pU && (0, lU.r)(UU),
            EU = await CU.e.getShaderPacks(FU, {
              sort: pU ? lU.l : UU.sort,
              features: aU ? [] : UU.withFeatures,
              withoutFeatures: aU ? [] : UU.withoutFeatures,
              searchQuery: UU.searchQuery,
              pageNumber: UU.pageNumber,
              pageSize: YU,
              onlyFavourites: pU,
              banned: (0, lU.t)(FU) ? (0, lU.i)(UU.banned) : void 0
            });
          return {
            kind: "listing",
            page: EU
          }
        }(pU).then((pU => {
          Ep.current === UU && gU(pU)
        })).catch((pU => {
          Ep.current === UU && (console.error("Failed to get shader packs", pU), gU(null), Up(!0))
        })).finally((() => {
          Ep.current === UU && wU(!1)
        }))
      }), [cp, FU, IU, pp]);
      const [hp, Dp] = (0, cU.useState)(null), vp = null !== (aU = null === (dU = ("listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) ? oU.page.results : (null !== (pU = null === oU || void 0 === oU ? void 0 : oU.packs) && void 0 !== pU ? pU : []).flatMap((UU => UU.live ? [UU.live] : [])))[0]) || void 0 === dU ? void 0 : dU.baselineVersion) && void 0 !== aU ? aU : null;
      (0, cU.useEffect)((() => {
        null !== vp && Dp(vp)
      }), [vp]);
      const Ap = "mine" === QU.section,
        np = (0, lU.t)(FU),
        Mp = UU => {
          "explore" !== QU.section && (UU.stopPropagation(), UU.preventDefault(), Hp({
            section: "explore"
          }))
        };
      return (0, PU.jsxs)("div", {
        className: HU()("ShaderPackBrowse AnimFadeIn", (0, EU.k)()),
        children: [(0, PU.jsx)(AU.b, {
          padBack: !0,
          onClick: dp,
          children: Xp
        }), (0, PU.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, PU.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, PU.jsx)("h1", {
              className: "VisuallyHidden",
              children: WU("shaderPackListing:title")
            }), (0, PU.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, PU.jsx)("div", {
                className: HU()("ShaderPackBrowseSort", {
                  Active: "explore" === QU.section
                }),
                onMouseDownCapture: Mp,
                onTouchEndCapture: Mp,
                children: (0, PU.jsx)(nU.d, {
                  options: sU.E.map((UU => ({
                    value: UU,
                    label: WU(lU.W[UU])
                  }))),
                  value: QU.sort,
                  onChange: UU => {
                    Hp({
                      section: "explore",
                      sort: UU.value
                    })
                  }
                })
              }), Object.keys(NU).map((UU => (0, PU.jsx)(AU.V, {
                active: QU.section === UU,
                onClick: () => {
                  Hp({
                    section: UU
                  })
                },
                children: WU(NU[UU])
              }, UU)))]
            }), !Ap && (0, PU.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Ap && (0, PU.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, PU.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, PU.jsx)(hU.d, {
                  name: "magnifying-glass"
                })
              }), (0, PU.jsx)(KU.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: WU("shaderPackListing:searchPlaceholder"),
                maxLength: sU.P,
                defaultValue: tU,
                domRef: yU,
                onValueChange: JU,
                onEnter: sp
              }), (0, PU.jsx)(AU.c, {
                onClick: sp,
                children: WU("general:search")
              })]
            }), !Ap && (0, PU.jsxs)(AU.V, {
              className: HU()("ShaderPackBrowseFilterToggle", {
                Open: GU
              }),
              pressed: GU,
              onClick: () => {
                SU(!GU)
              },
              children: [WU("shaderPackListing:filter"), " ", (0, PU.jsx)(hU.d, {
                name: GU ? "angle-up" : "angle-down"
              })]
            }), (0, PU.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), TU.featureFlags.settings.canUseShaderPacks && (0, PU.jsxs)(AU.j, {
              onClick: () => {
                qU(lU.V)
              },
              children: [(0, PU.jsx)(hU.d, {
                name: "upload"
              }), " ", WU("shaderPackListing:publish")]
            })]
          }), !Ap && GU && (0, PU.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [lU.z.map((UU => {
              const pU = (0, lU.o)(QU, UU),
                aU = WU(lU.F[UU]);
              return (0, PU.jsx)(AU.V, {
                className: HU()("ShaderPackBrowseFeature", {
                  Without: "without" === pU
                }),
                active: "with" === pU,
                pressed: null !== pU,
                onClick: () => {
                  iU.current = !0, Hp((0, lU.$)(QU, UU))
                },
                children: (0, PU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, PU.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, PU.jsx)(hU.d, {
                      name: "check"
                    }), " ", aU]
                  }), (0, PU.jsxs)("span", {
                    children: [null !== pU && (0, PU.jsx)(hU.d, {
                      name: "with" === pU ? "check" : "xmark"
                    }), " ", aU]
                  })]
                })
              }, UU)
            })), np && (0, PU.jsx)(AU.V, {
              className: HU()("ShaderPackBrowseFeature", {
                Without: "without" === QU.banned
              }),
              active: "with" === QU.banned,
              pressed: null !== QU.banned,
              onClick: () => {
                const UU = "without" === QU.banned && !iU.current && (0, lU.r)(QU);
                Hp({
                  banned: (0, lU.A)(QU.banned),
                  ...UU && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, PU.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, PU.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, PU.jsx)(hU.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, PU.jsxs)("span", {
                  children: [null !== QU.banned && (0, PU.jsx)(hU.d, {
                    name: "with" === QU.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Ap || null !== hp) && (0, PU.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, PU.jsx)(uU.b, {
            selected: zU,
            onSelect: LU,
            imageUrl: UU => null === hp ? null : (0, sU.u)(rU.clientSideServerUrls.s3Url, hp, UU, "thumb")
          })
        }), (0, PU.jsx)(xU, {
          results: oU,
          loading: mU,
          failed: OU,
          onRetry: () => {
            ap((UU => UU + 1))
          },
          view: QU,
          previewView: zU
        }), "listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) && (0, PU.jsx)(MU.b, {
          className: "ShaderPackBrowsePagination",
          page: oU.page.pageNumber,
          totalPages: oU.page.totalPages,
          onSetPage: UU => {
            eU((pU => {
              (0, vU.i)(pU, UU)
            }))
          },
          getPageHref: function(UU) {
            const pU = new URLSearchParams(jU);
            (0, vU.i)(pU, UU);
            const aU = pU.toString();
            return aU ? `${RU.pathname}?${aU}` : RU.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);