export const id = 197;
export const ids = [197];
export const modules = {
  11145: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => eK
    });
    var pK = iK(7949),
      aK = iK(59),
      AK = iK(2037),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(11163),
      QK = iK(1884),
      WK = iK(2029),
      UK = iK(7734),
      vK = iK(1974),
      sK = iK(6021),
      jK = iK(7743),
      tK = iK(2337),
      RK = iK(7725),
      cK = iK(1397),
      PK = iK(2018),
      uK = iK(1505),
      YK = iK(96),
      qK = iK(1496),
      gK = iK(1988),
      IK = iK(710),
      LK = iK(11154),
      HK = iK(11165),
      hK = iK(1574),
      NK = iK(1368);

    function bK(KK) {
      let {
        pack: wK,
        view: iK,
        favourite: pK,
        notice: aK
      } = KK;
      const {
        width: AK,
        height: XK
      } = rK.t.thumb, {
        live: UK
      } = wK;
      return (0, NK.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, NK.jsx)(hK.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, NK.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, NK.jsxs)(WK.LinkPreserveSearch, {
              to: (0, LK.W)(wK.packId),
              className: "ShaderPackCardLink",
              children: [UK && (0, NK.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, rK.u)(uK.clientSideServerUrls.s3Url, UK, iK, "thumb"),
                width: AK,
                height: XK,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), UK && (0, NK.jsx)(HK.d, {
                item: UK
              }), !UK && (0, NK.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, NK.jsx)(QK.b, {
                  name: "hourglass"
                })
              }), (0, NK.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [aK && (0, NK.jsx)("div", {
                  className: VK()("ShaderPackCardNotice", {
                    Warning: "warning" === aK.tone
                  }),
                  children: aK.text
                }), (0, NK.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: wK.name
                })]
              })]
            }), UK && (0, NK.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, NK.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, NK.jsx)(QK.b, {
                  name: "download"
                }), (0, IK.I)(UK.downloads)]
              }), pK && (0, NK.jsx)(vK.x, {
                onClick: pK.onToggle,
                isLiked: !0 === pK.isFavourite,
                isLoading: null === pK.isFavourite
              })]
            })]
          })
        })
      })
    }
    var CK = iK(11171);

    function DK(KK) {
      let {
        results: wK,
        loading: iK,
        failed: pK,
        onRetry: aK,
        view: AK,
        previewView: XK
      } = KK;
      const {
        t: rK
      } = (0, qK.C)(), QK = (0, CK.g)(), WK = Date.now(), UK = null === wK ? 0 : "owned" === wK.kind ? wK.packs.length : wK.page.results.length;
      return (0, NK.jsxs)("div", {
        className: VK()("ShaderPackBrowseResults", {
          Loading: iK && null !== wK
        }),
        children: [iK && null === wK && (0, NK.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, NK.jsx)(gK.e, {})
        }), pK && (0, NK.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [rK("shaderPackListing:loadFailed"), (0, NK.jsx)(vK.f, {
            onClick: aK,
            children: rK("general:tryAgain")
          })]
        }), "listing" === (null === wK || void 0 === wK ? void 0 : wK.kind) && UK > 0 && (0, NK.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: wK.page.results.map((KK => (0, NK.jsx)(bK, {
            pack: {
              packId: KK.packId,
              name: KK.name,
              live: KK
            },
            view: XK,
            favourite: {
              isFavourite: QK.isFavourite(KK.packId),
              onToggle: () => {
                QK.toggle(KK.packId)
              }
            }
          }, KK.packId)))
        }), "owned" === (null === wK || void 0 === wK ? void 0 : wK.kind) && UK > 0 && (0, NK.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: wK.packs.map((KK => {
            var wK;
            return (0, NK.jsx)(bK, {
              pack: KK,
              view: XK,
              notice: KK.owner ? (0, LK.U)(KK.owner, !(null === (wK = KK.live) || void 0 === wK || !wK.renderId), WK, rK)[0] : void 0
            }, KK.packId)
          }))
        }), null !== wK && 0 === UK && (0, NK.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: rK(JK(AK))
        })]
      })
    }

    function JK(KK) {
      return "mine" === KK.section ? "shaderPackListing:noOwnPacks" : (0, LK.s)(KK) ? "general:noResults" : "favourites" === KK.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var MK = iK(8014),
      OK = iK(11182);
    const dK = 24,
      fK = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function eK() {
      var KK, wK, iK, XK;
      const {
        t: gK
      } = (0, qK.C)(), IK = (0, WK.useNavigatePreserveSearch)(), HK = (0, AK.r)(), {
        userContext: hK,
        isUserContextUpdating: bK
      } = (0, cK.c)(), [JK, eK] = (0, CK.c)(), [oK, FK] = (0, CK.b)(), ZK = (0, aK.useRef)(!1), [xK, yK] = (0, UK.o)(), zK = (0, LK.F)(xK), [SK, mK] = (0, aK.useState)(null !== (KK = zK.searchQuery) && void 0 !== KK ? KK : ""), TK = (0, aK.useRef)(null), {
        searchQuery: GK
      } = zK;
      (0, aK.useEffect)((() => {
        mK(null !== GK && void 0 !== GK ? GK : ""), TK.current && (TK.current.value = null !== GK && void 0 !== GK ? GK : "")
      }), [GK]);
      const [EK, kK] = (0, aK.useState)(null), [lK, nK] = (0, aK.useState)(!1), [BK, Kw] = (0, aK.useState)(!1), [ww, iw] = (0, aK.useState)(0), pw = (0, aK.useRef)(0), aw = JSON.stringify(zK), {
        label: Aw,
        goBack: Xw
      } = (0, MK.k)();

      function Vw(KK) {
        yK((wK => {
          (0, LK.hb)(wK, {
            ...zK,
            pageNumber: 1,
            ...KK
          })
        }))
      }

      function rw() {
        const KK = SK.trim() || null;
        Vw({
          searchQuery: KK,
          ...null !== KK && !ZK.current && (0, LK.l)(zK) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, RK.c)(Xw), (0, aK.useEffect)((() => {
        if (bK) return;
        const KK = ++pw.current,
          wK = JSON.parse(aw);
        nK(!0), Kw(!1), async function(KK) {
          if ("mine" === KK.section) return {
            kind: "owned",
            packs: await PK.e.getOwnedShaderPacks(hK)
          };
          const wK = "favourites" === KK.section,
            iK = wK && (0, LK.l)(KK),
            pK = await PK.e.getShaderPacks(hK, {
              sort: wK ? LK.i : KK.sort,
              features: iK ? [] : KK.withFeatures,
              withoutFeatures: iK ? [] : KK.withoutFeatures,
              searchQuery: KK.searchQuery,
              pageNumber: KK.pageNumber,
              pageSize: dK,
              onlyFavourites: wK,
              banned: (0, LK.o)(hK) ? (0, LK.f)(KK.banned) : void 0
            });
          return {
            kind: "listing",
            page: pK
          }
        }(wK).then((wK => {
          pw.current === KK && kK(wK)
        })).catch((wK => {
          pw.current === KK && (console.error("Failed to get shader packs", wK), kK(null), Kw(!0))
        })).finally((() => {
          pw.current === KK && nK(!1)
        }))
      }), [aw, hK, bK, ww]);
      const [Qw, Ww] = (0, aK.useState)(null), Uw = null !== (iK = null === (XK = ("listing" === (null === EK || void 0 === EK ? void 0 : EK.kind) ? EK.page.results : (null !== (wK = null === EK || void 0 === EK ? void 0 : EK.packs) && void 0 !== wK ? wK : []).flatMap((KK => KK.live ? [KK.live] : [])))[0]) || void 0 === XK ? void 0 : XK.baselineVersion) && void 0 !== iK ? iK : null;
      (0, aK.useEffect)((() => {
        null !== Uw && Ww(Uw)
      }), [Uw]);
      const vw = "mine" === zK.section,
        sw = (0, LK.o)(hK),
        jw = KK => {
          "explore" !== zK.section && (KK.stopPropagation(), KK.preventDefault(), Vw({
            section: "explore"
          }))
        };
      return (0, NK.jsxs)("div", {
        className: VK()("ShaderPackBrowse AnimFadeIn", (0, pK.o)()),
        children: [(0, NK.jsx)(vK.b, {
          onClick: Xw,
          children: Aw
        }), (0, NK.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, NK.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, NK.jsx)("h1", {
              className: "VisuallyHidden",
              children: gK("shaderPackListing:title")
            }), (0, NK.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, NK.jsx)("div", {
                className: VK()("ShaderPackBrowseSort", {
                  Active: "explore" === zK.section
                }),
                onMouseDownCapture: jw,
                onTouchEndCapture: jw,
                children: (0, NK.jsx)(sK.d, {
                  options: rK.y.map((KK => ({
                    value: KK,
                    label: gK(LK._[KK])
                  }))),
                  value: zK.sort,
                  onChange: KK => {
                    Vw({
                      section: "explore",
                      sort: KK.value
                    })
                  }
                })
              }), Object.keys(fK).map((KK => (0, NK.jsx)(vK._, {
                active: zK.section === KK,
                onClick: () => {
                  Vw({
                    section: KK
                  })
                },
                children: gK(fK[KK])
              }, KK)))]
            }), !vw && (0, NK.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !vw && (0, NK.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, NK.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, NK.jsx)(QK.b, {
                  name: "magnifying-glass"
                })
              }), (0, NK.jsx)(tK.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: gK("shaderPackListing:searchPlaceholder"),
                maxLength: rK.M,
                defaultValue: SK,
                domRef: TK,
                onValueChange: mK,
                onEnter: rw
              }), (0, NK.jsx)(vK.f, {
                onClick: rw,
                children: gK("general:search")
              })]
            }), !vw && (0, NK.jsxs)(vK._, {
              className: VK()("ShaderPackBrowseFilterToggle", {
                Open: oK
              }),
              pressed: oK,
              onClick: () => {
                FK(!oK)
              },
              children: [gK("shaderPackListing:filter"), " ", (0, NK.jsx)(QK.b, {
                name: oK ? "angle-up" : "angle-down"
              })]
            }), (0, NK.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), YK.featureFlags.settings.canUseShaderPacks && (0, NK.jsxs)(vK.k, {
              onClick: () => {
                IK(LK.Z)
              },
              children: [(0, NK.jsx)(QK.b, {
                name: "upload"
              }), " ", gK("shaderPackListing:publish")]
            })]
          }), !vw && oK && (0, NK.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [LK.y.map((KK => {
              const wK = (0, LK.k)(zK, KK),
                iK = gK(LK.M[KK]);
              return (0, NK.jsx)(vK._, {
                className: VK()("ShaderPackBrowseFeature", {
                  Without: "without" === wK
                }),
                active: "with" === wK,
                pressed: null !== wK,
                onClick: () => {
                  ZK.current = !0, Vw((0, LK.eb)(zK, KK))
                },
                children: (0, NK.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, NK.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, NK.jsx)(QK.b, {
                      name: "check"
                    }), " ", iK]
                  }), (0, NK.jsxs)("span", {
                    children: [null !== wK && (0, NK.jsx)(QK.b, {
                      name: "with" === wK ? "check" : "xmark"
                    }), " ", iK]
                  })]
                })
              }, KK)
            })), sw && (0, NK.jsx)(vK._, {
              className: VK()("ShaderPackBrowseFeature", {
                Without: "without" === zK.banned
              }),
              active: "with" === zK.banned,
              pressed: null !== zK.banned,
              onClick: () => {
                const KK = "without" === zK.banned && !ZK.current && (0, LK.l)(zK);
                Vw({
                  banned: (0, LK.B)(zK.banned),
                  ...KK && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, NK.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, NK.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, NK.jsx)(QK.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, NK.jsxs)("span", {
                  children: [null !== zK.banned && (0, NK.jsx)(QK.b, {
                    name: "with" === zK.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!vw || null !== Qw) && (0, NK.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, NK.jsx)(OK.e, {
            selected: JK,
            onSelect: eK,
            imageUrl: KK => null === Qw ? null : (0, rK.q)(uK.clientSideServerUrls.s3Url, Qw, KK, "thumb")
          })
        }), (0, NK.jsx)(DK, {
          results: EK,
          loading: lK,
          failed: BK,
          onRetry: () => {
            iw((KK => KK + 1))
          },
          view: zK,
          previewView: JK
        }), "listing" === (null === EK || void 0 === EK ? void 0 : EK.kind) && (0, NK.jsx)(jK.e, {
          className: "ShaderPackBrowsePagination",
          page: EK.page.pageNumber,
          totalPages: EK.page.totalPages,
          onSetPage: KK => {
            yK((wK => {
              (0, UK.l)(wK, KK)
            }))
          },
          getPageHref: function(KK) {
            const wK = new URLSearchParams(xK);
            (0, UK.l)(wK, KK);
            const iK = wK.toString();
            return iK ? `${HK.pathname}?${iK}` : HK.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);