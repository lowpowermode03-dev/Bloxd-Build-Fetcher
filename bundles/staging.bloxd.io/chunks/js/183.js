export const id = 183;
export const ids = [183];
export const modules = {
  10049: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => WE
    });
    var uE = XE(86),
      OE = XE(2059),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(452),
      DE = XE(7934),
      qE = XE(1897),
      CE = XE(2050),
      IE = XE(7054),
      cE = XE(1991),
      LE = XE(5262),
      ME = XE(7062),
      eE = XE(2306),
      AE = XE(7050),
      PE = XE(1441),
      oE = XE(1394),
      JE = XE(2032),
      TE = XE(1547),
      yE = XE(129),
      bE = XE(1530),
      HE = XE(2001),
      hE = XE(441),
      jE = XE(7930),
      zE = XE(10052),
      QE = XE(1607),
      SE = XE(1412);

    function iE(EE) {
      let {
        pack: mE,
        view: XE,
        favourite: uE,
        notice: OE
      } = EE;
      const {
        width: pE,
        height: UE
      } = DE.r.thumb, {
        live: IE
      } = mE;
      return (0, SE.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, SE.jsx)(QE.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, SE.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, SE.jsxs)(CE.LinkPreserveSearch, {
              to: (0, jE.ab)(mE.packId),
              className: "ShaderPackCardLink",
              children: [IE && (0, SE.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, DE.u)(TE.clientSideServerUrls.s3Url, IE, XE, "thumb"),
                width: pE,
                height: UE,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), IE && (0, SE.jsx)(zE.c, {
                item: IE
              }), !IE && (0, SE.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, SE.jsx)(qE.d, {
                  name: "hourglass"
                })
              }), (0, SE.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [OE && (0, SE.jsx)("div", {
                  className: lE()("ShaderPackCardNotice", {
                    Warning: "warning" === OE.tone
                  }),
                  children: OE.text
                }), (0, SE.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: mE.name
                })]
              })]
            }), IE && (0, SE.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, SE.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, SE.jsx)(qE.d, {
                  name: "download"
                }), (0, hE.F)(IE.downloads)]
              }), uE && (0, SE.jsx)(cE.A, {
                onClick: uE.onToggle,
                isLiked: !0 === uE.isFavourite,
                isLoading: null === uE.isFavourite
              })]
            })]
          })
        })
      })
    }
    var sE = XE(10056);

    function RE(EE) {
      let {
        results: mE,
        loading: XE,
        failed: uE,
        onRetry: OE,
        view: pE,
        previewView: UE
      } = EE;
      const {
        t: DE
      } = (0, bE.F)(), qE = (0, sE.m)(), CE = Date.now(), IE = null === mE ? 0 : "owned" === mE.kind ? mE.packs.length : mE.page.results.length;
      return (0, SE.jsxs)("div", {
        className: lE()("ShaderPackBrowseResults", {
          Loading: XE && null !== mE
        }),
        children: [XE && null === mE && (0, SE.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, SE.jsx)(HE.b, {})
        }), uE && (0, SE.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [DE("shaderPackListing:loadFailed"), (0, SE.jsx)(cE.f, {
            onClick: OE,
            children: DE("general:tryAgain")
          })]
        }), "listing" === (null === mE || void 0 === mE ? void 0 : mE.kind) && IE > 0 && (0, SE.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: mE.page.results.map((EE => (0, SE.jsx)(iE, {
            pack: {
              packId: EE.packId,
              name: EE.name,
              live: EE
            },
            view: UE,
            favourite: {
              isFavourite: qE.isFavourite(EE.packId),
              onToggle: () => {
                qE.toggle(EE.packId)
              }
            }
          }, EE.packId)))
        }), "owned" === (null === mE || void 0 === mE ? void 0 : mE.kind) && IE > 0 && (0, SE.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: mE.packs.map((EE => {
            var mE;
            return (0, SE.jsx)(iE, {
              pack: EE,
              view: UE,
              notice: EE.owner ? (0, jE.$)(EE.owner, !(null === (mE = EE.live) || void 0 === mE || !mE.renderId), CE, DE)[0] : void 0
            }, EE.packId)
          }))
        }), null !== mE && 0 === IE && (0, SE.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: DE(BE(pE))
        })]
      })
    }

    function BE(EE) {
      return "mine" === EE.section ? "shaderPackListing:noOwnPacks" : (0, jE.x)(EE) ? "general:noResults" : "favourites" === EE.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var fE = XE(10072);
    const KE = 24,
      gE = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function WE() {
      var EE, mE, XE, pE;
      const {
        t: HE
      } = (0, bE.F)(), hE = (0, CE.useNavigatePreserveSearch)(), zE = (0, OE.w)(), {
        userContext: QE,
        isUserContextUpdating: iE
      } = (0, PE.d)(), [BE, WE] = (0, sE.j)(), [xE, NE] = (0, sE.h)(), FE = (0, uE.useRef)(!1), [wE, GE] = (0, IE.l)(), vE = (0, jE.K)(wE), [nE, VE] = (0, uE.useState)(null !== (EE = vE.searchQuery) && void 0 !== EE ? EE : ""), YE = (0, uE.useRef)(null), {
        searchQuery: kE
      } = vE;
      (0, uE.useEffect)((() => {
        VE(null !== kE && void 0 !== kE ? kE : ""), YE.current && (YE.current.value = null !== kE && void 0 !== kE ? kE : "")
      }), [kE]);
      const [rE, ZE] = (0, uE.useState)(null), [dE, aE] = (0, uE.useState)(!1), [tE, Em] = (0, uE.useState)(!1), [mm, Xm] = (0, uE.useState)(0), um = (0, uE.useRef)(0), Om = JSON.stringify(vE), pm = (0, jE.r)();

      function lm() {
        null !== pm ? (hE(pm.path), pm.onPauseMenu && oE.f.openEscMenu(), oE.f.openPage(UE.o.SETTINGS, {
          openSettingsCategory: "rc"
        })) : hE("/")
      }

      function Um(EE) {
        GE((mE => {
          (0, jE.gb)(mE, {
            ...vE,
            pageNumber: 1,
            ...EE
          })
        }))
      }

      function Dm() {
        const EE = nE.trim() || null;
        Um({
          searchQuery: EE,
          ...null !== EE && !FE.current && (0, jE.s)(vE) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, AE.d)(lm), (0, sE.e)(), (0, uE.useEffect)((() => {
        if (iE) return;
        const EE = ++um.current,
          mE = JSON.parse(Om);
        aE(!0), Em(!1), async function(EE) {
          if ("mine" === EE.section) return {
            kind: "owned",
            packs: await JE.b.getOwnedShaderPacks(QE)
          };
          const mE = "favourites" === EE.section,
            XE = mE && (0, jE.s)(EE),
            uE = await JE.b.getShaderPacks(QE, {
              sort: mE ? jE.j : EE.sort,
              features: XE ? [] : EE.withFeatures,
              withoutFeatures: XE ? [] : EE.withoutFeatures,
              searchQuery: EE.searchQuery,
              pageNumber: EE.pageNumber,
              pageSize: KE,
              onlyFavourites: mE,
              banned: (0, jE.v)(QE) ? (0, jE.g)(EE.banned) : void 0
            });
          return {
            kind: "listing",
            page: uE
          }
        }(mE).then((mE => {
          um.current === EE && ZE(mE)
        })).catch((mE => {
          um.current === EE && (console.error("Failed to get shader packs", mE), ZE(null), Em(!0))
        })).finally((() => {
          um.current === EE && aE(!1)
        }))
      }), [Om, QE, iE, mm]);
      const [qm, Cm] = (0, uE.useState)(null), Im = null !== (XE = null === (pE = ("listing" === (null === rE || void 0 === rE ? void 0 : rE.kind) ? rE.page.results : (null !== (mE = null === rE || void 0 === rE ? void 0 : rE.packs) && void 0 !== mE ? mE : []).flatMap((EE => EE.live ? [EE.live] : [])))[0]) || void 0 === pE ? void 0 : pE.baselineVersion) && void 0 !== XE ? XE : null;
      (0, uE.useEffect)((() => {
        null !== Im && Cm(Im)
      }), [Im]);
      const cm = "mine" === vE.section,
        Lm = (0, jE.v)(QE),
        Mm = EE => {
          "explore" !== vE.section && (EE.stopPropagation(), EE.preventDefault(), Um({
            section: "explore"
          }))
        };
      return (0, SE.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, SE.jsx)(cE.d, {
          onClick: lm,
          children: HE(null === pm ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, SE.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, SE.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, SE.jsx)("h1", {
              className: "VisuallyHidden",
              children: HE("shaderPackListing:title")
            }), (0, SE.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, SE.jsx)("div", {
                className: lE()("ShaderPackBrowseSort", {
                  Active: "explore" === vE.section
                }),
                onMouseDownCapture: Mm,
                onTouchEndCapture: Mm,
                children: (0, SE.jsx)(LE.e, {
                  options: DE.w.map((EE => ({
                    value: EE,
                    label: HE(jE.db[EE])
                  }))),
                  value: vE.sort,
                  onChange: EE => {
                    Um({
                      section: "explore",
                      sort: EE.value
                    })
                  }
                })
              }), Object.keys(gE).map((EE => (0, SE.jsx)(cE.V, {
                active: vE.section === EE,
                onClick: () => {
                  Um({
                    section: EE
                  })
                },
                children: HE(gE[EE])
              }, EE)))]
            }), !cm && (0, SE.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !cm && (0, SE.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, SE.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, SE.jsx)(qE.d, {
                  name: "magnifying-glass"
                })
              }), (0, SE.jsx)(eE.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: HE("shaderPackListing:searchPlaceholder"),
                maxLength: DE.J,
                defaultValue: nE,
                domRef: YE,
                onValueChange: VE,
                onEnter: Dm
              }), (0, SE.jsx)(cE.f, {
                onClick: Dm,
                children: HE("general:search")
              })]
            }), !cm && (0, SE.jsxs)(cE.V, {
              className: lE()("ShaderPackBrowseFilterToggle", {
                Open: xE
              }),
              pressed: xE,
              onClick: () => {
                NE(!xE)
              },
              children: [HE("shaderPackListing:filter"), " ", (0, SE.jsx)(qE.d, {
                name: xE ? "angle-up" : "angle-down"
              })]
            }), (0, SE.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), yE.featureFlags.settings.canUseShaderPacks && (0, SE.jsxs)(cE.o, {
              onClick: () => {
                hE(jE.cb)
              },
              children: [(0, SE.jsx)(qE.d, {
                name: "upload"
              }), " ", HE("shaderPackListing:publish")]
            })]
          }), !cm && xE && (0, SE.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [jE.F.map((EE => {
              const mE = (0, jE.l)(vE, EE),
                XE = HE(jE.T[EE]);
              return (0, SE.jsx)(cE.V, {
                className: lE()("ShaderPackBrowseFeature", {
                  Without: "without" === mE
                }),
                active: "with" === mE,
                pressed: null !== mE,
                onClick: () => {
                  FE.current = !0, Um((0, jE.fb)(vE, EE))
                },
                children: (0, SE.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, SE.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, SE.jsx)(qE.d, {
                      name: "check"
                    }), " ", XE]
                  }), (0, SE.jsxs)("span", {
                    children: [null !== mE && (0, SE.jsx)(qE.d, {
                      name: "with" === mE ? "check" : "xmark"
                    }), " ", XE]
                  })]
                })
              }, EE)
            })), Lm && (0, SE.jsx)(cE.V, {
              className: lE()("ShaderPackBrowseFeature", {
                Without: "without" === vE.banned
              }),
              active: "with" === vE.banned,
              pressed: null !== vE.banned,
              onClick: () => {
                const EE = "without" === vE.banned && !FE.current && (0, jE.s)(vE);
                Um({
                  banned: (0, jE.G)(vE.banned),
                  ...EE && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, SE.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, SE.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, SE.jsx)(qE.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, SE.jsxs)("span", {
                  children: [null !== vE.banned && (0, SE.jsx)(qE.d, {
                    name: "with" === vE.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!cm || null !== qm) && (0, SE.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, SE.jsx)(fE.e, {
            selected: BE,
            onSelect: WE,
            imageUrl: EE => null === qm ? null : (0, DE.l)(TE.clientSideServerUrls.s3Url, qm, EE, "thumb")
          })
        }), (0, SE.jsx)(RE, {
          results: rE,
          loading: dE,
          failed: tE,
          onRetry: () => {
            Xm((EE => EE + 1))
          },
          view: vE,
          previewView: BE
        }), "listing" === (null === rE || void 0 === rE ? void 0 : rE.kind) && (0, SE.jsx)(ME.b, {
          className: "ShaderPackBrowsePagination",
          page: rE.page.pageNumber,
          totalPages: rE.page.totalPages,
          onSetPage: EE => {
            GE((mE => {
              (0, IE.i)(mE, EE)
            }))
          },
          getPageHref: function(EE) {
            const mE = new URLSearchParams(wE);
            (0, IE.i)(mE, EE);
            const XE = mE.toString();
            return XE ? `${zE.pathname}?${XE}` : zE.pathname
          }
        })]
      })
    }
  },
  10052: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1412);

    function UE(EE) {
      let {
        item: mE,
        className: XE
      } = EE;
      const {
        t: uE
      } = (0, pE.F)();
      return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
        className: OE()("ShaderPackPreviewsNotice", XE),
        children: (0, lE.jsx)("span", {
          children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10072: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7934),
      lE = XE(1530),
      UE = XE(7930),
      DE = XE(1412);

    function qE(EE) {
      let {
        selected: mE,
        onSelect: XE,
        imageUrl: uE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)();
      return (0, DE.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: pE.E.map((EE => {
          const pE = uE(EE);
          return (0, DE.jsxs)("button", {
            type: "button",
            "aria-pressed": EE === mE,
            className: OE()("ShaderPackViewOption", {
              Selected: EE === mE
            }),
            onClick: () => {
              XE(EE)
            },
            children: [null !== pE && (0, DE.jsx)("img", {
              src: pE,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, DE.jsx)("span", {
              className: "SmallTextBold",
              children: qE(UE.eb[EE])
            })]
          }, EE)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);