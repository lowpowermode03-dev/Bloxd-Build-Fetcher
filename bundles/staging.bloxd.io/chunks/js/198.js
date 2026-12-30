export const id = 198;
export const ids = [198];
export const modules = {
  11e3: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Im
    });
    var am = Qm(7907),
      Xm = Qm(54),
      Om = Qm(2014),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(11011),
      cm = Qm(1835),
      Km = Qm(2007),
      ym = Qm(7712),
      em = Qm(1934),
      Fm = Qm(6111),
      bm = Qm(7715),
      Vm = Qm(2307),
      Dm = Qm(7705),
      um = Qm(1394),
      Pm = Qm(1994),
      tm = Qm(1485),
      Jm = Qm(89),
      Am = Qm(1469),
      Zm = Qm(1949),
      km = Qm(715),
      om = Qm(11007),
      Sm = Qm(11013),
      Tm = Qm(1523),
      rm = Qm(1375);

    function dm(mm) {
      let {
        pack: xm,
        view: Qm,
        favourite: am,
        notice: Xm
      } = mm;
      const {
        width: Om,
        height: nm
      } = Ym.w.thumb, {
        live: ym
      } = xm;
      return (0, rm.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, rm.jsx)(Tm.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, rm.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, rm.jsxs)(Km.LinkPreserveSearch, {
              to: (0, om.P)(xm.packId),
              className: "ShaderPackCardLink",
              children: [ym && (0, rm.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Ym.z)(tm.clientSideServerUrls.s3Url, ym, Qm, "thumb"),
                width: Om,
                height: nm,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), ym && (0, rm.jsx)(Sm.b, {
                item: ym
              }), !ym && (0, rm.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, rm.jsx)(cm.d, {
                  name: "hourglass"
                })
              }), (0, rm.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Xm && (0, rm.jsx)("div", {
                  className: gm()("ShaderPackCardNotice", {
                    Warning: "warning" === Xm.tone
                  }),
                  children: Xm.text
                }), (0, rm.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: xm.name
                })]
              })]
            }), ym && (0, rm.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, rm.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, rm.jsx)(cm.d, {
                  name: "download"
                }), (0, km.E)(ym.downloads)]
              }), am && (0, rm.jsx)(em.B, {
                onClick: am.onToggle,
                isLiked: !0 === am.isFavourite,
                isLoading: null === am.isFavourite
              })]
            })]
          })
        })
      })
    }
    var sm = Qm(11018);

    function Gm(mm) {
      let {
        results: xm,
        loading: Qm,
        failed: am,
        onRetry: Xm,
        view: Om,
        previewView: nm
      } = mm;
      const {
        t: Ym
      } = (0, Am.A)(), cm = (0, sm.g)(), Km = Date.now(), ym = null === xm ? 0 : "owned" === xm.kind ? xm.packs.length : xm.page.results.length;
      return (0, rm.jsxs)("div", {
        className: gm()("ShaderPackBrowseResults", {
          Loading: Qm && null !== xm
        }),
        children: [Qm && null === xm && (0, rm.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, rm.jsx)(Zm.c, {})
        }), am && (0, rm.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Ym("shaderPackListing:loadFailed"), (0, rm.jsx)(em.f, {
            onClick: Xm,
            children: Ym("general:tryAgain")
          })]
        }), "listing" === (null === xm || void 0 === xm ? void 0 : xm.kind) && ym > 0 && (0, rm.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: xm.page.results.map((mm => (0, rm.jsx)(dm, {
            pack: {
              packId: mm.packId,
              name: mm.name,
              live: mm
            },
            view: nm,
            favourite: {
              isFavourite: cm.isFavourite(mm.packId),
              onToggle: () => {
                cm.toggle(mm.packId)
              }
            }
          }, mm.packId)))
        }), "owned" === (null === xm || void 0 === xm ? void 0 : xm.kind) && ym > 0 && (0, rm.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: xm.packs.map((mm => {
            var xm;
            return (0, rm.jsx)(dm, {
              pack: mm,
              view: nm,
              notice: mm.owner ? (0, om.O)(mm.owner, !(null === (xm = mm.live) || void 0 === xm || !xm.renderId), Km, Ym)[0] : void 0
            }, mm.packId)
          }))
        }), null !== xm && 0 === ym && (0, rm.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Ym(fm(Om))
        })]
      })
    }

    function fm(mm) {
      return "mine" === mm.section ? "shaderPackListing:noOwnPacks" : (0, om.r)(mm) ? "general:noResults" : "favourites" === mm.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var hm = Qm(7966),
      Um = Qm(11025);
    const Nm = 24,
      wm = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Im() {
      var mm, xm, Qm, nm;
      const {
        t: Zm
      } = (0, Am.A)(), km = (0, Km.useNavigatePreserveSearch)(), Sm = (0, Om.s)(), {
        userContext: Tm,
        isUserContextUpdating: dm
      } = (0, um.d)(), [fm, Im] = (0, sm.d)(), [Em, Bm] = (0, sm.c)(), pm = (0, Xm.useRef)(!1), [lm, Mm] = (0, ym.p)(), im = (0, om.A)(lm), [Wm, jm] = (0, Xm.useState)(null !== (mm = im.searchQuery) && void 0 !== mm ? mm : ""), qm = (0, Xm.useRef)(null), {
        searchQuery: zm
      } = im;
      (0, Xm.useEffect)((() => {
        jm(null !== zm && void 0 !== zm ? zm : ""), qm.current && (qm.current.value = null !== zm && void 0 !== zm ? zm : "")
      }), [zm]);
      const [Lm, Cm] = (0, Xm.useState)(null), [Rm, Hm] = (0, Xm.useState)(!1), [mx, xx] = (0, Xm.useState)(!1), [Qx, ax] = (0, Xm.useState)(0), Xx = (0, Xm.useRef)(0), Ox = JSON.stringify(im), {
        label: nx,
        goBack: gx
      } = (0, hm.l)();

      function Yx(mm) {
        Mm((xm => {
          (0, om.ab)(xm, {
            ...im,
            pageNumber: 1,
            ...mm
          })
        }))
      }

      function vx() {
        const mm = Wm.trim() || null;
        Yx({
          searchQuery: mm,
          ...null !== mm && !pm.current && (0, om.k)(im) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Dm.c)(gx), (0, Xm.useEffect)((() => {
        if (dm) return;
        const mm = ++Xx.current,
          xm = JSON.parse(Ox);
        Hm(!0), xx(!1), async function(mm) {
          if ("mine" === mm.section) return {
            kind: "owned",
            packs: await Pm.b.getOwnedShaderPacks(Tm)
          };
          const xm = "favourites" === mm.section,
            Qm = xm && (0, om.k)(mm),
            am = await Pm.b.getShaderPacks(Tm, {
              sort: xm ? om.g : mm.sort,
              features: Qm ? [] : mm.withFeatures,
              withoutFeatures: Qm ? [] : mm.withoutFeatures,
              searchQuery: mm.searchQuery,
              pageNumber: mm.pageNumber,
              pageSize: Nm,
              onlyFavourites: xm,
              banned: (0, om.n)(Tm) ? (0, om.e)(mm.banned) : void 0
            });
          return {
            kind: "listing",
            page: am
          }
        }(xm).then((xm => {
          Xx.current === mm && Cm(xm)
        })).catch((xm => {
          Xx.current === mm && (console.error("Failed to get shader packs", xm), Cm(null), xx(!0))
        })).finally((() => {
          Xx.current === mm && Hm(!1)
        }))
      }), [Ox, Tm, dm, Qx]);
      const [cx, Kx] = (0, Xm.useState)(null), yx = null !== (Qm = null === (nm = ("listing" === (null === Lm || void 0 === Lm ? void 0 : Lm.kind) ? Lm.page.results : (null !== (xm = null === Lm || void 0 === Lm ? void 0 : Lm.packs) && void 0 !== xm ? xm : []).flatMap((mm => mm.live ? [mm.live] : [])))[0]) || void 0 === nm ? void 0 : nm.baselineVersion) && void 0 !== Qm ? Qm : null;
      (0, Xm.useEffect)((() => {
        null !== yx && Kx(yx)
      }), [yx]);
      const ex = "mine" === im.section,
        Fx = (0, om.n)(Tm),
        bx = mm => {
          "explore" !== im.section && (mm.stopPropagation(), mm.preventDefault(), Yx({
            section: "explore"
          }))
        };
      return (0, rm.jsxs)("div", {
        className: gm()("ShaderPackBrowse AnimFadeIn", (0, am.o)()),
        children: [(0, rm.jsx)(em.e, {
          padBack: !0,
          onClick: gx,
          children: nx
        }), (0, rm.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, rm.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, rm.jsx)("h1", {
              className: "VisuallyHidden",
              children: Zm("shaderPackListing:title")
            }), (0, rm.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, rm.jsx)("div", {
                className: gm()("ShaderPackBrowseSort", {
                  Active: "explore" === im.section
                }),
                onMouseDownCapture: bx,
                onTouchEndCapture: bx,
                children: (0, rm.jsx)(Fm.c, {
                  options: Ym.D.map((mm => ({
                    value: mm,
                    label: Zm(om.T[mm])
                  }))),
                  value: im.sort,
                  onChange: mm => {
                    Yx({
                      section: "explore",
                      sort: mm.value
                    })
                  }
                })
              }), Object.keys(wm).map((mm => (0, rm.jsx)(em._, {
                active: im.section === mm,
                onClick: () => {
                  Yx({
                    section: mm
                  })
                },
                children: Zm(wm[mm])
              }, mm)))]
            }), !ex && (0, rm.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !ex && (0, rm.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, rm.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, rm.jsx)(cm.d, {
                  name: "magnifying-glass"
                })
              }), (0, rm.jsx)(Vm.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Zm("shaderPackListing:searchPlaceholder"),
                maxLength: Ym.R,
                defaultValue: Wm,
                domRef: qm,
                onValueChange: jm,
                onEnter: vx
              }), (0, rm.jsx)(em.f, {
                onClick: vx,
                children: Zm("general:search")
              })]
            }), !ex && (0, rm.jsxs)(em._, {
              className: gm()("ShaderPackBrowseFilterToggle", {
                Open: Em
              }),
              pressed: Em,
              onClick: () => {
                Bm(!Em)
              },
              children: [Zm("shaderPackListing:filter"), " ", (0, rm.jsx)(cm.d, {
                name: Em ? "angle-up" : "angle-down"
              })]
            }), (0, rm.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Jm.featureFlags.settings.canUseShaderPacks && (0, rm.jsxs)(em.l, {
              onClick: () => {
                km(om.R)
              },
              children: [(0, rm.jsx)(cm.d, {
                name: "upload"
              }), " ", Zm("shaderPackListing:publish")]
            })]
          }), !ex && Em && (0, rm.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [om.v.map((mm => {
              const xm = (0, om.h)(im, mm),
                Qm = Zm(om.F[mm]);
              return (0, rm.jsx)(em._, {
                className: gm()("ShaderPackBrowseFeature", {
                  Without: "without" === xm
                }),
                active: "with" === xm,
                pressed: null !== xm,
                onClick: () => {
                  pm.current = !0, Yx((0, om.Y)(im, mm))
                },
                children: (0, rm.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, rm.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, rm.jsx)(cm.d, {
                      name: "check"
                    }), " ", Qm]
                  }), (0, rm.jsxs)("span", {
                    children: [null !== xm && (0, rm.jsx)(cm.d, {
                      name: "with" === xm ? "check" : "xmark"
                    }), " ", Qm]
                  })]
                })
              }, mm)
            })), Fx && (0, rm.jsx)(em._, {
              className: gm()("ShaderPackBrowseFeature", {
                Without: "without" === im.banned
              }),
              active: "with" === im.banned,
              pressed: null !== im.banned,
              onClick: () => {
                const mm = "without" === im.banned && !pm.current && (0, om.k)(im);
                Yx({
                  banned: (0, om.x)(im.banned),
                  ...mm && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, rm.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, rm.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, rm.jsx)(cm.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, rm.jsxs)("span", {
                  children: [null !== im.banned && (0, rm.jsx)(cm.d, {
                    name: "with" === im.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!ex || null !== cx) && (0, rm.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, rm.jsx)(Um.b, {
            selected: fm,
            onSelect: Im,
            imageUrl: mm => null === cx ? null : (0, Ym.r)(tm.clientSideServerUrls.s3Url, cx, mm, "thumb")
          })
        }), (0, rm.jsx)(Gm, {
          results: Lm,
          loading: Rm,
          failed: mx,
          onRetry: () => {
            ax((mm => mm + 1))
          },
          view: im,
          previewView: fm
        }), "listing" === (null === Lm || void 0 === Lm ? void 0 : Lm.kind) && (0, rm.jsx)(bm.d, {
          className: "ShaderPackBrowsePagination",
          page: Lm.page.pageNumber,
          totalPages: Lm.page.totalPages,
          onSetPage: mm => {
            Mm((xm => {
              (0, ym.m)(xm, mm)
            }))
          },
          getPageHref: function(mm) {
            const xm = new URLSearchParams(lm);
            (0, ym.m)(xm, mm);
            const Qm = xm.toString();
            return Qm ? `${Sm.pathname}?${Qm}` : Sm.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);