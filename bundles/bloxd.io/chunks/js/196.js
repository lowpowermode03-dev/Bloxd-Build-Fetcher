export const id = 196;
export const ids = [196];
export const modules = {
  10318: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => uV
    });
    var kV = FV(76),
      iV = FV(2054),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(481),
      yV = FV(7961),
      IV = FV(1897),
      dV = FV(2043),
      XV = FV(7061),
      MV = FV(1979),
      LV = FV(5288),
      jV = FV(7064),
      RV = FV(2351),
      eV = FV(7053),
      gV = FV(1472),
      YV = FV(1422),
      wV = FV(2019),
      oV = FV(1572),
      OV = FV(116),
      tV = FV(1565),
      qV = FV(1988),
      AV = FV(786),
      TV = FV(7957),
      cV = FV(10326),
      pV = FV(1649),
      aV = FV(1444);

    function BV(VV) {
      let {
        pack: GV,
        view: FV,
        favourite: kV,
        notice: iV
      } = VV;
      const {
        width: lV,
        height: KV
      } = yV.A.thumb, {
        live: XV
      } = GV;
      return (0, aV.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, aV.jsx)(pV.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, aV.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, aV.jsxs)(dV.LinkPreserveSearch, {
              to: (0, TV.T)(GV.packId),
              className: "ShaderPackCardLink",
              children: [XV && (0, aV.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, yV.E)(oV.clientSideServerUrls.s3Url, XV, FV, "thumb"),
                width: lV,
                height: KV,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), XV && (0, aV.jsx)(cV.d, {
                item: XV
              }), !XV && (0, aV.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, aV.jsx)(IV.e, {
                  name: "hourglass"
                })
              }), (0, aV.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [iV && (0, aV.jsx)("div", {
                  className: fV()("ShaderPackCardNotice", {
                    Warning: "warning" === iV.tone
                  }),
                  children: iV.text
                }), (0, aV.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: GV.name
                })]
              })]
            }), XV && (0, aV.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, aV.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, aV.jsx)(IV.e, {
                  name: "download"
                }), (0, AV.I)(XV.downloads)]
              }), kV && (0, aV.jsx)(MV.r, {
                onClick: kV.onToggle,
                isLiked: !0 === kV.isFavourite,
                isLoading: null === kV.isFavourite
              })]
            })]
          })
        })
      })
    }
    var mV = FV(10331);

    function DV(VV) {
      let {
        results: GV,
        loading: FV,
        failed: kV,
        onRetry: iV,
        view: lV,
        previewView: KV
      } = VV;
      const {
        t: yV
      } = (0, tV.D)(), IV = (0, mV.m)(), dV = Date.now(), XV = null === GV ? 0 : "owned" === GV.kind ? GV.packs.length : GV.page.results.length;
      return (0, aV.jsxs)("div", {
        className: fV()("ShaderPackBrowseResults", {
          Loading: FV && null !== GV
        }),
        children: [FV && null === GV && (0, aV.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, aV.jsx)(qV.c, {})
        }), kV && (0, aV.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [yV("shaderPackListing:loadFailed"), (0, aV.jsx)(MV.d, {
            onClick: iV,
            children: yV("general:tryAgain")
          })]
        }), "listing" === (null === GV || void 0 === GV ? void 0 : GV.kind) && XV > 0 && (0, aV.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: GV.page.results.map((VV => (0, aV.jsx)(BV, {
            pack: {
              packId: VV.packId,
              name: VV.name,
              live: VV
            },
            view: KV,
            favourite: {
              isFavourite: IV.isFavourite(VV.packId),
              onToggle: () => {
                IV.toggle(VV.packId)
              }
            }
          }, VV.packId)))
        }), "owned" === (null === GV || void 0 === GV ? void 0 : GV.kind) && XV > 0 && (0, aV.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: GV.packs.map((VV => {
            var GV;
            return (0, aV.jsx)(BV, {
              pack: VV,
              view: KV,
              notice: VV.owner ? (0, TV.Q)(VV.owner, !(null === (GV = VV.live) || void 0 === GV || !GV.renderId), dV, yV)[0] : void 0
            }, VV.packId)
          }))
        }), null !== GV && 0 === XV && (0, aV.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: yV(CV(lV))
        })]
      })
    }

    function CV(VV) {
      return "mine" === VV.section ? "shaderPackListing:noOwnPacks" : (0, TV.q)(VV) ? "general:noResults" : "favourites" === VV.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var UV = FV(10343);
    const JV = 24,
      EV = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function uV() {
      var VV, GV, FV, lV;
      const {
        t: qV
      } = (0, tV.D)(), AV = (0, dV.useNavigatePreserveSearch)(), cV = (0, iV.o)(), {
        userContext: pV,
        isUserContextUpdating: BV
      } = (0, gV.e)(), [CV, uV] = (0, mV.i)(), [rV, ZV] = (0, mV.e)(), WV = (0, kV.useRef)(!1), [vV, SV] = (0, XV.n)(), PV = (0, TV.z)(vV), [HV, nV] = (0, kV.useState)(null !== (VV = PV.searchQuery) && void 0 !== VV ? VV : ""), xV = (0, kV.useRef)(null), {
        searchQuery: sV
      } = PV;
      (0, kV.useEffect)((() => {
        nV(null !== sV && void 0 !== sV ? sV : ""), xV.current && (xV.current.value = null !== sV && void 0 !== sV ? sV : "")
      }), [sV]);
      const [NV, zV] = (0, kV.useState)(null), [bV, hV] = (0, kV.useState)(!1), [QV, VG] = (0, kV.useState)(!1), [GG, FG] = (0, kV.useState)(0), kG = (0, kV.useRef)(0), iG = JSON.stringify(PV), lG = (0, TV.n)();

      function fG() {
        null !== lG ? (AV(lG.path), lG.onPauseMenu && YV.f.openEscMenu(), YV.f.openPage(KV.j.SETTINGS, {
          openSettingsCategory: "DL"
        })) : AV("/")
      }

      function KG(VV) {
        SV((GV => {
          (0, TV.$)(GV, {
            ...PV,
            pageNumber: 1,
            ...VV
          })
        }))
      }

      function yG() {
        const VV = HV.trim() || null;
        KG({
          searchQuery: VV,
          ...null !== VV && !WV.current && (0, TV.o)(PV) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, eV.e)(fG), (0, mV.b)(), (0, kV.useEffect)((() => {
        if (BV) return;
        const VV = ++kG.current,
          GV = JSON.parse(iG);
        hV(!0), VG(!1), async function(VV) {
          if ("mine" === VV.section) return {
            kind: "owned",
            packs: await wV.e.getOwnedShaderPacks(pV)
          };
          const GV = "favourites" === VV.section,
            FV = GV && (0, TV.o)(VV),
            kV = await wV.e.getShaderPacks(pV, {
              sort: GV ? TV.f : VV.sort,
              features: FV ? [] : VV.withFeatures,
              withoutFeatures: FV ? [] : VV.withoutFeatures,
              searchQuery: VV.searchQuery,
              pageNumber: VV.pageNumber,
              pageSize: JV,
              onlyFavourites: GV,
              banned: (0, TV.p)(pV) ? (0, TV.e)(VV.banned) : void 0
            });
          return {
            kind: "listing",
            page: kV
          }
        }(GV).then((GV => {
          kG.current === VV && zV(GV)
        })).catch((GV => {
          kG.current === VV && (console.error("Failed to get shader packs", GV), zV(null), VG(!0))
        })).finally((() => {
          kG.current === VV && hV(!1)
        }))
      }), [iG, pV, BV, GG]);
      const [IG, dG] = (0, kV.useState)(null), XG = null !== (FV = null === (lV = ("listing" === (null === NV || void 0 === NV ? void 0 : NV.kind) ? NV.page.results : (null !== (GV = null === NV || void 0 === NV ? void 0 : NV.packs) && void 0 !== GV ? GV : []).flatMap((VV => VV.live ? [VV.live] : [])))[0]) || void 0 === lV ? void 0 : lV.baselineVersion) && void 0 !== FV ? FV : null;
      (0, kV.useEffect)((() => {
        null !== XG && dG(XG)
      }), [XG]);
      const MG = "mine" === PV.section,
        LG = (0, TV.p)(pV),
        jG = VV => {
          "explore" !== PV.section && (VV.stopPropagation(), VV.preventDefault(), KG({
            section: "explore"
          }))
        };
      return (0, aV.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, aV.jsx)(MV.c, {
          onClick: fG,
          children: qV(null === lG ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, aV.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, aV.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, aV.jsx)("h1", {
              className: "VisuallyHidden",
              children: qV("shaderPackListing:title")
            }), (0, aV.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, aV.jsx)("div", {
                className: fV()("ShaderPackBrowseSort", {
                  Active: "explore" === PV.section
                }),
                onMouseDownCapture: jG,
                onTouchEndCapture: jG,
                children: (0, aV.jsx)(LV.b, {
                  options: yV.H.map((VV => ({
                    value: VV,
                    label: qV(TV.V[VV])
                  }))),
                  value: PV.sort,
                  onChange: VV => {
                    KG({
                      section: "explore",
                      sort: VV.value
                    })
                  }
                })
              }), Object.keys(EV).map((VV => (0, aV.jsx)(MV.W, {
                active: PV.section === VV,
                onClick: () => {
                  KG({
                    section: VV
                  })
                },
                children: qV(EV[VV])
              }, VV)))]
            }), !MG && (0, aV.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !MG && (0, aV.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, aV.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, aV.jsx)(IV.e, {
                  name: "magnifying-glass"
                })
              }), (0, aV.jsx)(RV.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: qV("shaderPackListing:searchPlaceholder"),
                maxLength: yV.T,
                defaultValue: HV,
                domRef: xV,
                onValueChange: nV,
                onEnter: yG
              }), (0, aV.jsx)(MV.d, {
                onClick: yG,
                children: qV("general:search")
              })]
            }), !MG && (0, aV.jsxs)(MV.W, {
              className: fV()("ShaderPackBrowseFilterToggle", {
                Open: rV
              }),
              pressed: rV,
              onClick: () => {
                ZV(!rV)
              },
              children: [qV("shaderPackListing:filter"), " ", (0, aV.jsx)(IV.e, {
                name: rV ? "angle-up" : "angle-down"
              })]
            }), (0, aV.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), OV.featureFlags.settings.canUseShaderPacks && (0, aV.jsxs)(MV.h, {
              onClick: () => {
                AV(TV.U)
              },
              children: [(0, aV.jsx)(IV.e, {
                name: "upload"
              }), " ", qV("shaderPackListing:publish")]
            })]
          }), !MG && rV && (0, aV.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [TV.v.map((VV => {
              const GV = (0, TV.j)(PV, VV),
                FV = qV(TV.H[VV]);
              return (0, aV.jsx)(MV.W, {
                className: fV()("ShaderPackBrowseFeature", {
                  Without: "without" === GV
                }),
                active: "with" === GV,
                pressed: null !== GV,
                onClick: () => {
                  WV.current = !0, KG((0, TV.Z)(PV, VV))
                },
                children: (0, aV.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, aV.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, aV.jsx)(IV.e, {
                      name: "check"
                    }), " ", FV]
                  }), (0, aV.jsxs)("span", {
                    children: [null !== GV && (0, aV.jsx)(IV.e, {
                      name: "with" === GV ? "check" : "xmark"
                    }), " ", FV]
                  })]
                })
              }, VV)
            })), LG && (0, aV.jsx)(MV.W, {
              className: fV()("ShaderPackBrowseFeature", {
                Without: "without" === PV.banned
              }),
              active: "with" === PV.banned,
              pressed: null !== PV.banned,
              onClick: () => {
                const VV = "without" === PV.banned && !WV.current && (0, TV.o)(PV);
                KG({
                  banned: (0, TV.y)(PV.banned),
                  ...VV && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, aV.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, aV.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, aV.jsx)(IV.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, aV.jsxs)("span", {
                  children: [null !== PV.banned && (0, aV.jsx)(IV.e, {
                    name: "with" === PV.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!MG || null !== IG) && (0, aV.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, aV.jsx)(UV.e, {
            selected: CV,
            onSelect: uV,
            imageUrl: VV => null === IG ? null : (0, yV.v)(oV.clientSideServerUrls.s3Url, IG, VV, "thumb")
          })
        }), (0, aV.jsx)(DV, {
          results: NV,
          loading: bV,
          failed: QV,
          onRetry: () => {
            FG((VV => VV + 1))
          },
          view: PV,
          previewView: CV
        }), "listing" === (null === NV || void 0 === NV ? void 0 : NV.kind) && (0, aV.jsx)(jV.d, {
          className: "ShaderPackBrowsePagination",
          page: NV.page.pageNumber,
          totalPages: NV.page.totalPages,
          onSetPage: VV => {
            SV((GV => {
              (0, XV.k)(GV, VV)
            }))
          },
          getPageHref: function(VV) {
            const GV = new URLSearchParams(vV);
            (0, XV.k)(GV, VV);
            const FV = GV.toString();
            return FV ? `${cV.pathname}?${FV}` : cV.pathname
          }
        })]
      })
    }
  },
  10326: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1444);

    function KV(VV) {
      let {
        item: GV,
        className: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)();
      return null === GV.renderId || GV.previewsOutdated ? (0, fV.jsx)("div", {
        className: iV()("ShaderPackPreviewsNotice", FV),
        children: (0, fV.jsx)("span", {
          children: kV(null === GV.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10343: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7961),
      fV = FV(1565),
      KV = FV(7957),
      yV = FV(1444);

    function IV(VV) {
      let {
        selected: GV,
        onSelect: FV,
        imageUrl: kV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)();
      return (0, yV.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: lV.O.map((VV => {
          const lV = kV(VV);
          return (0, yV.jsxs)("button", {
            type: "button",
            "aria-pressed": VV === GV,
            className: iV()("ShaderPackViewOption", {
              Selected: VV === GV
            }),
            onClick: () => {
              FV(VV)
            },
            children: [null !== lV && (0, yV.jsx)("img", {
              src: lV,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, yV.jsx)("span", {
              className: "SmallTextBold",
              children: IV(KV.W[VV])
            })]
          }, VV)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);