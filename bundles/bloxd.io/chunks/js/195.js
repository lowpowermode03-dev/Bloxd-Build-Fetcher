export const id = 195;
export const ids = [195];
export const modules = {
  10232: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => cF
    });
    var EF = yF(70),
      VF = yF(2014),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(430),
      uF = yF(7857),
      HF = yF(1824),
      NF = yF(2001),
      rF = yF(7029),
      AF = yF(1936),
      CF = yF(5245),
      JF = yF(7032),
      GF = yF(2289),
      eF = yF(7023),
      bF = yF(1374),
      vF = yF(1309),
      QF = yF(1984),
      MF = yF(1484),
      wF = yF(104),
      aF = yF(1469),
      RF = yF(1945),
      qF = yF(419),
      gF = yF(7848),
      fF = yF(10241),
      tF = yF(1546),
      XF = yF(1343);

    function kF(FF) {
      let {
        pack: LF,
        view: yF,
        favourite: EF,
        notice: VF
      } = FF;
      const {
        width: UF,
        height: pF
      } = uF.z.thumb, {
        live: rF
      } = LF;
      return (0, XF.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, XF.jsx)(tF.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, XF.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, XF.jsxs)(NF.LinkPreserveSearch, {
              to: (0, gF.db)(LF.packId),
              className: "ShaderPackCardLink",
              children: [rF && (0, XF.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, uF.D)(MF.clientSideServerUrls.s3Url, rF, yF, "thumb"),
                width: UF,
                height: pF,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), rF && (0, XF.jsx)(fF.b, {
                item: rF
              }), !rF && (0, XF.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, XF.jsx)(HF.b, {
                  name: "hourglass"
                })
              }), (0, XF.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [VF && (0, XF.jsx)("div", {
                  className: ZF()("ShaderPackCardNotice", {
                    Warning: "warning" === VF.tone
                  }),
                  children: VF.text
                }), (0, XF.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: LF.name
                })]
              })]
            }), rF && (0, XF.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, XF.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, XF.jsx)(HF.b, {
                  name: "download"
                }), (0, qF.C)(rF.downloads)]
              }), EF && (0, XF.jsx)(AF.q, {
                onClick: EF.onToggle,
                isLiked: !0 === EF.isFavourite,
                isLoading: null === EF.isFavourite
              })]
            })]
          })
        })
      })
    }
    var PF = yF(10245);

    function nF(FF) {
      let {
        results: LF,
        loading: yF,
        failed: EF,
        onRetry: VF,
        view: UF,
        previewView: pF
      } = FF;
      const {
        t: uF
      } = (0, aF.H)(), HF = (0, PF.f)(), NF = Date.now(), rF = null === LF ? 0 : "owned" === LF.kind ? LF.packs.length : LF.page.results.length;
      return (0, XF.jsxs)("div", {
        className: ZF()("ShaderPackBrowseResults", {
          Loading: yF && null !== LF
        }),
        children: [yF && null === LF && (0, XF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, XF.jsx)(RF.c, {})
        }), EF && (0, XF.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [uF("shaderPackListing:loadFailed"), (0, XF.jsx)(AF.d, {
            onClick: VF,
            children: uF("general:tryAgain")
          })]
        }), "listing" === (null === LF || void 0 === LF ? void 0 : LF.kind) && rF > 0 && (0, XF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: LF.page.results.map((FF => (0, XF.jsx)(kF, {
            pack: {
              packId: FF.packId,
              name: FF.name,
              live: FF
            },
            view: pF,
            favourite: {
              isFavourite: HF.isFavourite(FF.packId),
              onToggle: () => {
                HF.toggle(FF.packId)
              }
            }
          }, FF.packId)))
        }), "owned" === (null === LF || void 0 === LF ? void 0 : LF.kind) && rF > 0 && (0, XF.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: LF.packs.map((FF => {
            var LF;
            return (0, XF.jsx)(kF, {
              pack: FF,
              view: pF,
              notice: FF.owner ? (0, gF.$)(FF.owner, !(null === (LF = FF.live) || void 0 === LF || !LF.renderId), NF, uF)[0] : void 0
            }, FF.packId)
          }))
        }), null !== LF && 0 === rF && (0, XF.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: uF(IF(UF))
        })]
      })
    }

    function IF(FF) {
      return "mine" === FF.section ? "shaderPackListing:noOwnPacks" : (0, gF.x)(FF) ? "general:noResults" : "favourites" === FF.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var DF = yF(10259);
    const WF = 24,
      KF = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function cF() {
      var FF, LF, yF, UF;
      const {
        t: RF
      } = (0, aF.H)(), qF = (0, NF.useNavigatePreserveSearch)(), fF = (0, VF.l)(), {
        userContext: tF,
        isUserContextUpdating: kF
      } = (0, bF.e)(), [IF, cF] = (0, PF.e)(), [mF, hF] = (0, PF.d)(), zF = (0, EF.useRef)(!1), [BF, oF] = (0, rF.n)(), sF = (0, gF.J)(BF), [SF, lF] = (0, EF.useState)(null !== (FF = sF.searchQuery) && void 0 !== FF ? FF : ""), OF = (0, EF.useRef)(null), {
        searchQuery: jF
      } = sF;
      (0, EF.useEffect)((() => {
        lF(null !== jF && void 0 !== jF ? jF : ""), OF.current && (OF.current.value = null !== jF && void 0 !== jF ? jF : "")
      }), [jF]);
      const [YF, xF] = (0, EF.useState)(null), [TF, iF] = (0, EF.useState)(!1), [dF, FL] = (0, EF.useState)(!1), [LL, yL] = (0, EF.useState)(0), EL = (0, EF.useRef)(0), VL = JSON.stringify(sF), UL = (0, gF.p)();

      function ZL() {
        null !== UL ? (qF(UL.path), UL.onPauseMenu && vF.e.openEscMenu(), vF.e.openPage(pF.m.SETTINGS, {
          openSettingsCategory: "QC"
        })) : qF("/")
      }

      function pL(FF) {
        oF((LF => {
          (0, gF.ob)(LF, {
            ...sF,
            pageNumber: 1,
            ...FF
          })
        }))
      }

      function uL() {
        const FF = SF.trim() || null;
        pL({
          searchQuery: FF,
          ...null !== FF && !zF.current && (0, gF.s)(sF) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, eF.b)(ZL), (0, PF.b)(), (0, EF.useEffect)((() => {
        if (kF) return;
        const FF = ++EL.current,
          LF = JSON.parse(VL);
        iF(!0), FL(!1), async function(FF) {
          if ("mine" === FF.section) return {
            kind: "owned",
            packs: await QF.b.getOwnedShaderPacks(tF)
          };
          const LF = "favourites" === FF.section,
            yF = LF && (0, gF.s)(FF),
            EF = await QF.b.getShaderPacks(tF, {
              sort: LF ? gF.h : FF.sort,
              features: yF ? [] : FF.withFeatures,
              withoutFeatures: yF ? [] : FF.withoutFeatures,
              searchQuery: FF.searchQuery,
              pageNumber: FF.pageNumber,
              pageSize: WF,
              onlyFavourites: LF,
              banned: (0, gF.u)(tF) ? (0, gF.g)(FF.banned) : void 0
            });
          return {
            kind: "listing",
            page: EF
          }
        }(LF).then((LF => {
          EL.current === FF && xF(LF)
        })).catch((LF => {
          EL.current === FF && (console.error("Failed to get shader packs", LF), xF(null), FL(!0))
        })).finally((() => {
          EL.current === FF && iF(!1)
        }))
      }), [VL, tF, kF, LL]);
      const [HL, NL] = (0, EF.useState)(null), rL = null !== (yF = null === (UF = ("listing" === (null === YF || void 0 === YF ? void 0 : YF.kind) ? YF.page.results : (null !== (LF = null === YF || void 0 === YF ? void 0 : YF.packs) && void 0 !== LF ? LF : []).flatMap((FF => FF.live ? [FF.live] : [])))[0]) || void 0 === UF ? void 0 : UF.baselineVersion) && void 0 !== yF ? yF : null;
      (0, EF.useEffect)((() => {
        null !== rL && NL(rL)
      }), [rL]);
      const AL = "mine" === sF.section,
        CL = (0, gF.u)(tF),
        JL = FF => {
          "explore" !== sF.section && (FF.stopPropagation(), FF.preventDefault(), pL({
            section: "explore"
          }))
        };
      return (0, XF.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, XF.jsx)(AF.c, {
          onClick: ZL,
          children: RF(null === UL ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, XF.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, XF.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, XF.jsx)("h1", {
              className: "VisuallyHidden",
              children: RF("shaderPackListing:title")
            }), (0, XF.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, XF.jsx)("div", {
                className: ZF()("ShaderPackBrowseSort", {
                  Active: "explore" === sF.section
                }),
                onMouseDownCapture: JL,
                onTouchEndCapture: JL,
                children: (0, XF.jsx)(CF.b, {
                  options: uF.F.map((FF => ({
                    value: FF,
                    label: RF(gF.ib[FF])
                  }))),
                  value: sF.sort,
                  onChange: FF => {
                    pL({
                      section: "explore",
                      sort: FF.value
                    })
                  }
                })
              }), Object.keys(KF).map((FF => (0, XF.jsx)(AF.R, {
                active: sF.section === FF,
                onClick: () => {
                  pL({
                    section: FF
                  })
                },
                children: RF(KF[FF])
              }, FF)))]
            }), !AL && (0, XF.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !AL && (0, XF.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, XF.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, XF.jsx)(HF.b, {
                  name: "magnifying-glass"
                })
              }), (0, XF.jsx)(GF.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: RF("shaderPackListing:searchPlaceholder"),
                maxLength: uF.R,
                defaultValue: SF,
                domRef: OF,
                onValueChange: lF,
                onEnter: uL
              }), (0, XF.jsx)(AF.d, {
                onClick: uL,
                children: RF("general:search")
              })]
            }), !AL && (0, XF.jsxs)(AF.R, {
              className: ZF()("ShaderPackBrowseFilterToggle", {
                Open: mF
              }),
              pressed: mF,
              onClick: () => {
                hF(!mF)
              },
              children: [RF("shaderPackListing:filter"), " ", (0, XF.jsx)(HF.b, {
                name: mF ? "angle-up" : "angle-down"
              })]
            }), (0, XF.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), wF.featureFlags.settings.canUseShaderPacks && (0, XF.jsxs)(AF.i, {
              onClick: () => {
                qF(gF.gb)
              },
              children: [(0, XF.jsx)(HF.b, {
                name: "upload"
              }), " ", RF("shaderPackListing:publish")]
            })]
          }), !AL && mF && (0, XF.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [gF.E.map((FF => {
              const LF = (0, gF.l)(sF, FF),
                yF = RF(gF.Q[FF]);
              return (0, XF.jsx)(AF.R, {
                className: ZF()("ShaderPackBrowseFeature", {
                  Without: "without" === LF
                }),
                active: "with" === LF,
                pressed: null !== LF,
                onClick: () => {
                  zF.current = !0, pL((0, gF.lb)(sF, FF))
                },
                children: (0, XF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, XF.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, XF.jsx)(HF.b, {
                      name: "check"
                    }), " ", yF]
                  }), (0, XF.jsxs)("span", {
                    children: [null !== LF && (0, XF.jsx)(HF.b, {
                      name: "with" === LF ? "check" : "xmark"
                    }), " ", yF]
                  })]
                })
              }, FF)
            })), CL && (0, XF.jsx)(AF.R, {
              className: ZF()("ShaderPackBrowseFeature", {
                Without: "without" === sF.banned
              }),
              active: "with" === sF.banned,
              pressed: null !== sF.banned,
              onClick: () => {
                const FF = "without" === sF.banned && !zF.current && (0, gF.s)(sF);
                pL({
                  banned: (0, gF.I)(sF.banned),
                  ...FF && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, XF.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, XF.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, XF.jsx)(HF.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, XF.jsxs)("span", {
                  children: [null !== sF.banned && (0, XF.jsx)(HF.b, {
                    name: "with" === sF.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!AL || null !== HL) && (0, XF.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, XF.jsx)(DF.e, {
            selected: IF,
            onSelect: cF,
            imageUrl: FF => null === HL ? null : (0, uF.u)(MF.clientSideServerUrls.s3Url, HL, FF, "thumb")
          })
        }), (0, XF.jsx)(nF, {
          results: YF,
          loading: TF,
          failed: dF,
          onRetry: () => {
            yL((FF => FF + 1))
          },
          view: sF,
          previewView: IF
        }), "listing" === (null === YF || void 0 === YF ? void 0 : YF.kind) && (0, XF.jsx)(JF.c, {
          className: "ShaderPackBrowsePagination",
          page: YF.page.pageNumber,
          totalPages: YF.page.totalPages,
          onSetPage: FF => {
            oF((LF => {
              (0, rF.j)(LF, FF)
            }))
          },
          getPageHref: function(FF) {
            const LF = new URLSearchParams(BF);
            (0, rF.j)(LF, FF);
            const yF = LF.toString();
            return yF ? `${fF.pathname}?${yF}` : fF.pathname
          }
        })]
      })
    }
  },
  10241: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1343);

    function pF(FF) {
      let {
        item: LF,
        className: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)();
      return null === LF.renderId || LF.previewsOutdated ? (0, ZF.jsx)("div", {
        className: VF()("ShaderPackPreviewsNotice", yF),
        children: (0, ZF.jsx)("span", {
          children: EF(null === LF.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10259: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7857),
      ZF = yF(1469),
      pF = yF(7848),
      uF = yF(1343);

    function HF(FF) {
      let {
        selected: LF,
        onSelect: yF,
        imageUrl: EF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)();
      return (0, uF.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: UF.L.map((FF => {
          const UF = EF(FF);
          return (0, uF.jsxs)("button", {
            type: "button",
            "aria-pressed": FF === LF,
            className: VF()("ShaderPackViewOption", {
              Selected: FF === LF
            }),
            onClick: () => {
              yF(FF)
            },
            children: [null !== UF && (0, uF.jsx)("img", {
              src: UF,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, uF.jsx)("span", {
              className: "SmallTextBold",
              children: HF(pF.kb[FF])
            })]
          }, FF)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);