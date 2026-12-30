export const id = 197;
export const ids = [197];
export const modules = {
  11005: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Tm
    });
    var dm = Um(7897),
      xm = Um(50),
      Am = Um(2008),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(11013),
      Lm = Um(1844),
      Fm = Um(1997),
      hm = Um(7684),
      bm = Um(1946),
      am = Um(5958),
      km = Um(7689),
      Rm = Um(2317),
      lm = Um(7679),
      Im = Um(1376),
      Nm = Um(1988),
      sm = Um(1478),
      pm = Um(92),
      Mm = Um(1471),
      Km = Um(1957),
      Qm = Um(780),
      qm = Um(11010),
      cm = Um(11015),
      Xm = Um(1544),
      tm = Um(1361);

    function jm(mm) {
      let {
        pack: Hm,
        view: Um,
        favourite: dm,
        notice: xm
      } = mm;
      const {
        width: Am,
        height: Dm
      } = Pm.B.thumb, {
        live: hm
      } = Hm;
      return (0, tm.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, tm.jsx)(Xm.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, tm.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, tm.jsxs)(Fm.LinkPreserveSearch, {
              to: (0, qm.P)(Hm.packId),
              className: "ShaderPackCardLink",
              children: [hm && (0, tm.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Pm.C)(sm.clientSideServerUrls.s3Url, hm, Um, "thumb"),
                width: Am,
                height: Dm,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), hm && (0, tm.jsx)(cm.d, {
                item: hm
              }), !hm && (0, tm.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, tm.jsx)(Lm.d, {
                  name: "hourglass"
                })
              }), (0, tm.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [xm && (0, tm.jsx)("div", {
                  className: Bm()("ShaderPackCardNotice", {
                    Warning: "warning" === xm.tone
                  }),
                  children: xm.text
                }), (0, tm.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: Hm.name
                })]
              })]
            }), hm && (0, tm.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, tm.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, tm.jsx)(Lm.d, {
                  name: "download"
                }), (0, Qm.K)(hm.downloads)]
              }), dm && (0, tm.jsx)(bm.v, {
                onClick: dm.onToggle,
                isLiked: !0 === dm.isFavourite,
                isLoading: null === dm.isFavourite
              })]
            })]
          })
        })
      })
    }
    var Zm = Um(11017);

    function Cm(mm) {
      let {
        results: Hm,
        loading: Um,
        failed: dm,
        onRetry: xm,
        view: Am,
        previewView: Dm
      } = mm;
      const {
        t: Pm
      } = (0, Mm.I)(), Lm = (0, Zm.g)(), Fm = Date.now(), hm = null === Hm ? 0 : "owned" === Hm.kind ? Hm.packs.length : Hm.page.results.length;
      return (0, tm.jsxs)("div", {
        className: Bm()("ShaderPackBrowseResults", {
          Loading: Um && null !== Hm
        }),
        children: [Um && null === Hm && (0, tm.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, tm.jsx)(Km.e, {})
        }), dm && (0, tm.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Pm("shaderPackListing:loadFailed"), (0, tm.jsx)(bm.d, {
            onClick: xm,
            children: Pm("general:tryAgain")
          })]
        }), "listing" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && hm > 0 && (0, tm.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Hm.page.results.map((mm => (0, tm.jsx)(jm, {
            pack: {
              packId: mm.packId,
              name: mm.name,
              live: mm
            },
            view: Dm,
            favourite: {
              isFavourite: Lm.isFavourite(mm.packId),
              onToggle: () => {
                Lm.toggle(mm.packId)
              }
            }
          }, mm.packId)))
        }), "owned" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && hm > 0 && (0, tm.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: Hm.packs.map((mm => {
            var Hm;
            return (0, tm.jsx)(jm, {
              pack: mm,
              view: Dm,
              notice: mm.owner ? (0, qm.L)(mm.owner, !(null === (Hm = mm.live) || void 0 === Hm || !Hm.renderId), Fm, Pm)[0] : void 0
            }, mm.packId)
          }))
        }), null !== Hm && 0 === hm && (0, tm.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Pm(nm(Am))
        })]
      })
    }

    function nm(mm) {
      return "mine" === mm.section ? "shaderPackListing:noOwnPacks" : (0, qm.q)(mm) ? "general:noResults" : "favourites" === mm.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var om = Um(7951),
      zm = Um(11030);
    const Jm = 24,
      um = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Tm() {
      var mm, Hm, Um, Dm;
      const {
        t: Km
      } = (0, Mm.I)(), Qm = (0, Fm.useNavigatePreserveSearch)(), cm = (0, Am.q)(), {
        userContext: Xm,
        isUserContextUpdating: jm
      } = (0, Im.e)(), [nm, Tm] = (0, Zm.e)(), [em, Sm] = (0, Zm.d)(), rm = (0, xm.useRef)(!1), [gm, ym] = (0, hm.n)(), Em = (0, qm.z)(gm), [Vm, Wm] = (0, xm.useState)(null !== (mm = Em.searchQuery) && void 0 !== mm ? mm : ""), Om = (0, xm.useRef)(null), {
        searchQuery: fm
      } = Em;
      (0, xm.useEffect)((() => {
        Wm(null !== fm && void 0 !== fm ? fm : ""), Om.current && (Om.current.value = null !== fm && void 0 !== fm ? fm : "")
      }), [fm]);
      const [Gm, wm] = (0, xm.useState)(null), [Ym, im] = (0, xm.useState)(!1), [mH, HH] = (0, xm.useState)(!1), [UH, dH] = (0, xm.useState)(0), xH = (0, xm.useRef)(0), AH = JSON.stringify(Em), {
        label: DH,
        goBack: BH
      } = (0, om.h)();

      function PH(mm) {
        ym((Hm => {
          (0, qm.cb)(Hm, {
            ...Em,
            pageNumber: 1,
            ...mm
          })
        }))
      }

      function LH() {
        const mm = Vm.trim() || null;
        PH({
          searchQuery: mm,
          ...null !== mm && !rm.current && (0, qm.k)(Em) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, lm.c)(BH), (0, xm.useEffect)((() => {
        if (jm) return;
        const mm = ++xH.current,
          Hm = JSON.parse(AH);
        im(!0), HH(!1), async function(mm) {
          if ("mine" === mm.section) return {
            kind: "owned",
            packs: await Nm.d.getOwnedShaderPacks(Xm)
          };
          const Hm = "favourites" === mm.section,
            Um = Hm && (0, qm.k)(mm),
            dm = await Nm.d.getShaderPacks(Xm, {
              sort: Hm ? qm.d : mm.sort,
              features: Um ? [] : mm.withFeatures,
              withoutFeatures: Um ? [] : mm.withoutFeatures,
              searchQuery: mm.searchQuery,
              pageNumber: mm.pageNumber,
              pageSize: Jm,
              onlyFavourites: Hm,
              banned: (0, qm.n)(Xm) ? (0, qm.c)(mm.banned) : void 0
            });
          return {
            kind: "listing",
            page: dm
          }
        }(Hm).then((Hm => {
          xH.current === mm && wm(Hm)
        })).catch((Hm => {
          xH.current === mm && (console.error("Failed to get shader packs", Hm), wm(null), HH(!0))
        })).finally((() => {
          xH.current === mm && im(!1)
        }))
      }), [AH, Xm, jm, UH]);
      const [FH, hH] = (0, xm.useState)(null), bH = null !== (Um = null === (Dm = ("listing" === (null === Gm || void 0 === Gm ? void 0 : Gm.kind) ? Gm.page.results : (null !== (Hm = null === Gm || void 0 === Gm ? void 0 : Gm.packs) && void 0 !== Hm ? Hm : []).flatMap((mm => mm.live ? [mm.live] : [])))[0]) || void 0 === Dm ? void 0 : Dm.baselineVersion) && void 0 !== Um ? Um : null;
      (0, xm.useEffect)((() => {
        null !== bH && hH(bH)
      }), [bH]);
      const aH = "mine" === Em.section,
        kH = (0, qm.n)(Xm),
        RH = mm => {
          "explore" !== Em.section && (mm.stopPropagation(), mm.preventDefault(), PH({
            section: "explore"
          }))
        };
      return (0, tm.jsxs)("div", {
        className: Bm()("ShaderPackBrowse AnimFadeIn", (0, dm.k)()),
        children: [(0, tm.jsx)(bm.b, {
          onClick: BH,
          children: DH
        }), (0, tm.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, tm.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, tm.jsx)("h1", {
              className: "VisuallyHidden",
              children: Km("shaderPackListing:title")
            }), (0, tm.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, tm.jsx)("div", {
                className: Bm()("ShaderPackBrowseSort", {
                  Active: "explore" === Em.section
                }),
                onMouseDownCapture: RH,
                onTouchEndCapture: RH,
                children: (0, tm.jsx)(am.d, {
                  options: Pm.E.map((mm => ({
                    value: mm,
                    label: Km(qm.V[mm])
                  }))),
                  value: Em.sort,
                  onChange: mm => {
                    PH({
                      section: "explore",
                      sort: mm.value
                    })
                  }
                })
              }), Object.keys(um).map((mm => (0, tm.jsx)(bm.X, {
                active: Em.section === mm,
                onClick: () => {
                  PH({
                    section: mm
                  })
                },
                children: Km(um[mm])
              }, mm)))]
            }), !aH && (0, tm.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !aH && (0, tm.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, tm.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, tm.jsx)(Lm.d, {
                  name: "magnifying-glass"
                })
              }), (0, tm.jsx)(Rm.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Km("shaderPackListing:searchPlaceholder"),
                maxLength: Pm.M,
                defaultValue: Vm,
                domRef: Om,
                onValueChange: Wm,
                onEnter: LH
              }), (0, tm.jsx)(bm.d, {
                onClick: LH,
                children: Km("general:search")
              })]
            }), !aH && (0, tm.jsxs)(bm.X, {
              className: Bm()("ShaderPackBrowseFilterToggle", {
                Open: em
              }),
              pressed: em,
              onClick: () => {
                Sm(!em)
              },
              children: [Km("shaderPackListing:filter"), " ", (0, tm.jsx)(Lm.d, {
                name: em ? "angle-up" : "angle-down"
              })]
            }), (0, tm.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), pm.featureFlags.settings.canUseShaderPacks && (0, tm.jsxs)(bm.h, {
              onClick: () => {
                Qm(qm.R)
              },
              children: [(0, tm.jsx)(Lm.d, {
                name: "upload"
              }), " ", Km("shaderPackListing:publish")]
            })]
          }), !aH && em && (0, tm.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [qm.x.map((mm => {
              const Hm = (0, qm.g)(Em, mm),
                Um = Km(qm.E[mm]);
              return (0, tm.jsx)(bm.X, {
                className: Bm()("ShaderPackBrowseFeature", {
                  Without: "without" === Hm
                }),
                active: "with" === Hm,
                pressed: null !== Hm,
                onClick: () => {
                  rm.current = !0, PH((0, qm.ab)(Em, mm))
                },
                children: (0, tm.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, tm.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, tm.jsx)(Lm.d, {
                      name: "check"
                    }), " ", Um]
                  }), (0, tm.jsxs)("span", {
                    children: [null !== Hm && (0, tm.jsx)(Lm.d, {
                      name: "with" === Hm ? "check" : "xmark"
                    }), " ", Um]
                  })]
                })
              }, mm)
            })), kH && (0, tm.jsx)(bm.X, {
              className: Bm()("ShaderPackBrowseFeature", {
                Without: "without" === Em.banned
              }),
              active: "with" === Em.banned,
              pressed: null !== Em.banned,
              onClick: () => {
                const mm = "without" === Em.banned && !rm.current && (0, qm.k)(Em);
                PH({
                  banned: (0, qm.y)(Em.banned),
                  ...mm && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, tm.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, tm.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, tm.jsx)(Lm.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, tm.jsxs)("span", {
                  children: [null !== Em.banned && (0, tm.jsx)(Lm.d, {
                    name: "with" === Em.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!aH || null !== FH) && (0, tm.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, tm.jsx)(zm.d, {
            selected: nm,
            onSelect: Tm,
            imageUrl: mm => null === FH ? null : (0, Pm.u)(sm.clientSideServerUrls.s3Url, FH, mm, "thumb")
          })
        }), (0, tm.jsx)(Cm, {
          results: Gm,
          loading: Ym,
          failed: mH,
          onRetry: () => {
            dH((mm => mm + 1))
          },
          view: Em,
          previewView: nm
        }), "listing" === (null === Gm || void 0 === Gm ? void 0 : Gm.kind) && (0, tm.jsx)(km.c, {
          className: "ShaderPackBrowsePagination",
          page: Gm.page.pageNumber,
          totalPages: Gm.page.totalPages,
          onSetPage: mm => {
            ym((Hm => {
              (0, hm.l)(Hm, mm)
            }))
          },
          getPageHref: function(mm) {
            const Hm = new URLSearchParams(gm);
            (0, hm.l)(Hm, mm);
            const Um = Hm.toString();
            return Um ? `${cm.pathname}?${Um}` : cm.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);