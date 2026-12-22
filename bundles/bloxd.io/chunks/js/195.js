export const id = 195;
export const ids = [195];
export const modules = {
  10049: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => jI
    });
    var AI = eI(73),
      XI = eI(1929),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(435),
      fI = eI(7750),
      GI = eI(1771),
      uI = eI(1921),
      yI = eI(6863),
      TI = eI(1853),
      HI = eI(5136),
      vI = eI(6867),
      cI = eI(2203),
      JI = eI(6855),
      BI = eI(1367),
      hI = eI(1315),
      pI = eI(1905),
      zI = eI(1451),
      dI = eI(121),
      CI = eI(1438),
      wI = eI(1864),
      mI = eI(424),
      UI = eI(7748),
      sI = eI(10051),
      WI = eI(1533),
      FI = eI(1336);

    function lI(II) {
      let {
        pack: LI,
        view: eI,
        favourite: AI,
        notice: XI
      } = II;
      const {
        width: aI,
        height: SI
      } = fI.z.thumb, {
        live: yI
      } = LI;
      return (0, FI.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, FI.jsx)(WI.b, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, FI.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, FI.jsxs)(uI.LinkPreserveSearch, {
              to: (0, UI._)(LI.packId),
              className: "ShaderPackCardLink",
              children: [yI && (0, FI.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, fI.D)(zI.clientSideServerUrls.s3Url, yI, eI, "thumb"),
                width: aI,
                height: SI,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), yI && (0, FI.jsx)(sI.e, {
                item: yI
              }), !yI && (0, FI.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, FI.jsx)(GI.d, {
                  name: "hourglass"
                })
              }), (0, FI.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [XI && (0, FI.jsx)("div", {
                  className: KI()("ShaderPackCardNotice", {
                    Warning: "warning" === XI.tone
                  }),
                  children: XI.text
                }), (0, FI.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: LI.name
                })]
              })]
            }), yI && (0, FI.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, FI.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, FI.jsx)(GI.d, {
                  name: "download"
                }), (0, mI.D)(yI.downloads)]
              }), AI && (0, FI.jsx)(TI.w, {
                onClick: AI.onToggle,
                isLiked: !0 === AI.isFavourite,
                isLoading: null === AI.isFavourite
              })]
            })]
          })
        })
      })
    }
    var nI = eI(10056);

    function DI(II) {
      let {
        results: LI,
        loading: eI,
        failed: AI,
        onRetry: XI,
        view: aI,
        previewView: SI
      } = II;
      const {
        t: fI
      } = (0, CI.C)(), GI = (0, nI.j)(), uI = Date.now(), yI = null === LI ? 0 : "owned" === LI.kind ? LI.packs.length : LI.page.results.length;
      return (0, FI.jsxs)("div", {
        className: KI()("ShaderPackBrowseResults", {
          Loading: eI && null !== LI
        }),
        children: [eI && null === LI && (0, FI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, FI.jsx)(wI.e, {})
        }), AI && (0, FI.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [fI("shaderPackListing:loadFailed"), (0, FI.jsx)(TI.f, {
            onClick: XI,
            children: fI("general:tryAgain")
          })]
        }), "listing" === (null === LI || void 0 === LI ? void 0 : LI.kind) && yI > 0 && (0, FI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: LI.page.results.map((II => (0, FI.jsx)(lI, {
            pack: {
              packId: II.packId,
              name: II.name,
              live: II
            },
            view: SI,
            favourite: {
              isFavourite: GI.isFavourite(II.packId),
              onToggle: () => {
                GI.toggle(II.packId)
              }
            }
          }, II.packId)))
        }), "owned" === (null === LI || void 0 === LI ? void 0 : LI.kind) && yI > 0 && (0, FI.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: LI.packs.map((II => {
            var LI;
            return (0, FI.jsx)(lI, {
              pack: II,
              view: SI,
              notice: II.owner ? (0, UI.Z)(II.owner, !(null === (LI = II.live) || void 0 === LI || !LI.renderId), uI, fI)[0] : void 0
            }, II.packId)
          }))
        }), null !== LI && 0 === yI && (0, FI.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: fI(OI(aI))
        })]
      })
    }

    function OI(II) {
      return "mine" === II.section ? "shaderPackListing:noOwnPacks" : (0, UI.t)(II) ? "general:noResults" : "favourites" === II.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var MI = eI(10071);
    const NI = 24,
      ZI = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function jI() {
      var II, LI, eI, aI;
      const {
        t: wI
      } = (0, CI.C)(), mI = (0, uI.useNavigatePreserveSearch)(), sI = (0, XI.r)(), {
        userContext: WI,
        isUserContextUpdating: lI
      } = (0, BI.d)(), [OI, jI] = (0, nI.i)(), [QI, iI] = (0, nI.e)(), VI = (0, AI.useRef)(!1), [EI, xI] = (0, yI.o)(), YI = (0, UI.E)(EI), [rI, RI] = (0, AI.useState)(null !== (II = YI.searchQuery) && void 0 !== II ? II : ""), qI = (0, AI.useRef)(null), {
        searchQuery: tI
      } = YI;
      (0, AI.useEffect)((() => {
        RI(null !== tI && void 0 !== tI ? tI : ""), qI.current && (qI.current.value = null !== tI && void 0 !== tI ? tI : "")
      }), [tI]);
      const [gI, PI] = (0, AI.useState)(null), [bI, kI] = (0, AI.useState)(!1), [oI, IL] = (0, AI.useState)(!1), [LL, eL] = (0, AI.useState)(0), AL = (0, AI.useRef)(0), XL = JSON.stringify(YI), aL = (0, UI.n)();

      function KL() {
        null !== aL ? (mI(aL.path), aL.onPauseMenu && hI.h.openEscMenu(), hI.h.openPage(SI.r.SETTINGS, {
          openSettingsCategory: "zH"
        })) : mI("/")
      }

      function SL(II) {
        xI((LI => {
          (0, UI.kb)(LI, {
            ...YI,
            pageNumber: 1,
            ...II
          })
        }))
      }

      function fL() {
        const II = rI.trim() || null;
        SL({
          searchQuery: II,
          ...null !== II && !VI.current && (0, UI.r)(YI) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, JI.e)(KL), (0, nI.b)(), (0, AI.useEffect)((() => {
        if (lI) return;
        const II = ++AL.current,
          LI = JSON.parse(XL);
        kI(!0), IL(!1), async function(II) {
          if ("mine" === II.section) return {
            kind: "owned",
            packs: await pI.b.getOwnedShaderPacks(WI)
          };
          const LI = "favourites" === II.section,
            eI = LI && (0, UI.r)(II),
            AI = await pI.b.getShaderPacks(WI, {
              sort: LI ? UI.h : II.sort,
              features: eI ? [] : II.withFeatures,
              withoutFeatures: eI ? [] : II.withoutFeatures,
              searchQuery: II.searchQuery,
              pageNumber: II.pageNumber,
              pageSize: NI,
              onlyFavourites: LI,
              banned: (0, UI.s)(WI) ? (0, UI.f)(II.banned) : void 0
            });
          return {
            kind: "listing",
            page: AI
          }
        }(LI).then((LI => {
          AL.current === II && PI(LI)
        })).catch((LI => {
          AL.current === II && (console.error("Failed to get shader packs", LI), PI(null), IL(!0))
        })).finally((() => {
          AL.current === II && kI(!1)
        }))
      }), [XL, WI, lI, LL]);
      const [GL, uL] = (0, AI.useState)(null), yL = null !== (eI = null === (aI = ("listing" === (null === gI || void 0 === gI ? void 0 : gI.kind) ? gI.page.results : (null !== (LI = null === gI || void 0 === gI ? void 0 : gI.packs) && void 0 !== LI ? LI : []).flatMap((II => II.live ? [II.live] : [])))[0]) || void 0 === aI ? void 0 : aI.baselineVersion) && void 0 !== eI ? eI : null;
      (0, AI.useEffect)((() => {
        null !== yL && uL(yL)
      }), [yL]);
      const TL = "mine" === YI.section,
        HL = (0, UI.s)(WI),
        vL = II => {
          "explore" !== YI.section && (II.stopPropagation(), II.preventDefault(), SL({
            section: "explore"
          }))
        };
      return (0, FI.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, FI.jsx)(TI.e, {
          onClick: KL,
          children: wI(null === aL ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, FI.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, FI.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, FI.jsx)("h1", {
              className: "VisuallyHidden",
              children: wI("shaderPackListing:title")
            }), (0, FI.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, FI.jsx)("div", {
                className: KI()("ShaderPackBrowseSort", {
                  Active: "explore" === YI.section
                }),
                onMouseDownCapture: vL,
                onTouchEndCapture: vL,
                children: (0, FI.jsx)(HI.c, {
                  options: fI.F.map((II => ({
                    value: II,
                    label: wI(UI.cb[II])
                  }))),
                  value: YI.sort,
                  onChange: II => {
                    SL({
                      section: "explore",
                      sort: II.value
                    })
                  }
                })
              }), Object.keys(ZI).map((II => (0, FI.jsx)(TI.W, {
                active: YI.section === II,
                onClick: () => {
                  SL({
                    section: II
                  })
                },
                children: wI(ZI[II])
              }, II)))]
            }), !TL && (0, FI.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !TL && (0, FI.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, FI.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, FI.jsx)(GI.d, {
                  name: "magnifying-glass"
                })
              }), (0, FI.jsx)(cI.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: wI("shaderPackListing:searchPlaceholder"),
                maxLength: fI.P,
                defaultValue: rI,
                domRef: qI,
                onValueChange: RI,
                onEnter: fL
              }), (0, FI.jsx)(TI.f, {
                onClick: fL,
                children: wI("general:search")
              })]
            }), !TL && (0, FI.jsxs)(TI.W, {
              className: KI()("ShaderPackBrowseFilterToggle", {
                Open: QI
              }),
              pressed: QI,
              onClick: () => {
                iI(!QI)
              },
              children: [wI("shaderPackListing:filter"), " ", (0, FI.jsx)(GI.d, {
                name: QI ? "angle-up" : "angle-down"
              })]
            }), (0, FI.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), dI.featureFlags.settings.canUseShaderPacks && (0, FI.jsxs)(TI.k, {
              onClick: () => {
                mI(UI.$)
              },
              children: [(0, FI.jsx)(GI.d, {
                name: "upload"
              }), " ", wI("shaderPackListing:publish")]
            })]
          }), !TL && QI && (0, FI.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [UI.y.map((II => {
              const LI = (0, UI.j)(YI, II),
                eI = wI(UI.N[II]);
              return (0, FI.jsx)(TI.W, {
                className: KI()("ShaderPackBrowseFeature", {
                  Without: "without" === LI
                }),
                active: "with" === LI,
                pressed: null !== LI,
                onClick: () => {
                  VI.current = !0, SL((0, UI.ib)(YI, II))
                },
                children: (0, FI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, FI.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, FI.jsx)(GI.d, {
                      name: "check"
                    }), " ", eI]
                  }), (0, FI.jsxs)("span", {
                    children: [null !== LI && (0, FI.jsx)(GI.d, {
                      name: "with" === LI ? "check" : "xmark"
                    }), " ", eI]
                  })]
                })
              }, II)
            })), HL && (0, FI.jsx)(TI.W, {
              className: KI()("ShaderPackBrowseFeature", {
                Without: "without" === YI.banned
              }),
              active: "with" === YI.banned,
              pressed: null !== YI.banned,
              onClick: () => {
                const II = "without" === YI.banned && !VI.current && (0, UI.r)(YI);
                SL({
                  banned: (0, UI.B)(YI.banned),
                  ...II && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, FI.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, FI.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, FI.jsx)(GI.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, FI.jsxs)("span", {
                  children: [null !== YI.banned && (0, FI.jsx)(GI.d, {
                    name: "with" === YI.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!TL || null !== GL) && (0, FI.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, FI.jsx)(MI.c, {
            selected: OI,
            onSelect: jI,
            imageUrl: II => null === GL ? null : (0, fI.s)(zI.clientSideServerUrls.s3Url, GL, II, "thumb")
          })
        }), (0, FI.jsx)(DI, {
          results: gI,
          loading: bI,
          failed: oI,
          onRetry: () => {
            eL((II => II + 1))
          },
          view: YI,
          previewView: OI
        }), "listing" === (null === gI || void 0 === gI ? void 0 : gI.kind) && (0, FI.jsx)(vI.b, {
          className: "ShaderPackBrowsePagination",
          page: gI.page.pageNumber,
          totalPages: gI.page.totalPages,
          onSetPage: II => {
            xI((LI => {
              (0, yI.n)(LI, II)
            }))
          },
          getPageHref: function(II) {
            const LI = new URLSearchParams(EI);
            (0, yI.n)(LI, II);
            const eI = LI.toString();
            return eI ? `${sI.pathname}?${eI}` : sI.pathname
          }
        })]
      })
    }
  },
  10051: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1336);

    function SI(II) {
      let {
        item: LI,
        className: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)();
      return null === LI.renderId || LI.previewsOutdated ? (0, KI.jsx)("div", {
        className: XI()("ShaderPackPreviewsNotice", eI),
        children: (0, KI.jsx)("span", {
          children: AI(null === LI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10071: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(7750),
      KI = eI(1438),
      SI = eI(7748),
      fI = eI(1336);

    function GI(II) {
      let {
        selected: LI,
        onSelect: eI,
        imageUrl: AI
      } = II;
      const {
        t: GI
      } = (0, KI.C)();
      return (0, fI.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: aI.M.map((II => {
          const aI = AI(II);
          return (0, fI.jsxs)("button", {
            type: "button",
            "aria-pressed": II === LI,
            className: XI()("ShaderPackViewOption", {
              Selected: II === LI
            }),
            onClick: () => {
              eI(II)
            },
            children: [null !== aI && (0, fI.jsx)("img", {
              src: aI,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, fI.jsx)("span", {
              className: "SmallTextBold",
              children: GI(SI.fb[II])
            })]
          }, II)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);