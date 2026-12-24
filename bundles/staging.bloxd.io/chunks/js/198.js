export const id = 198;
export const ids = [198];
export const modules = {
  10546: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Ki
    });
    var ei = Ui(80),
      Ri = Ui(2020),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(476),
      Gi = Ui(8217),
      Ii = Ui(1845),
      vi = Ui(2013),
      Si = Ui(7320),
      Pi = Ui(1939),
      Di = Ui(5583),
      Zi = Ui(7322),
      Xi = Ui(2304),
      Qi = Ui(7315),
      zi = Ui(1397),
      Yi = Ui(1329),
      di = Ui(1996),
      si = Ui(1478),
      Oi = Ui(121),
      ti = Ui(1470),
      Ti = Ui(1956),
      qi = Ui(764),
      gi = Ui(8208),
      ri = Ui(10550),
      ki = Ui(1557),
      ji = Ui(1366);

    function ni(ii) {
      let {
        pack: ui,
        view: Ui,
        favourite: ei,
        notice: Ri
      } = ii;
      const {
        width: Wi,
        height: li
      } = Gi.C.thumb, {
        live: Si
      } = ui;
      return (0, ji.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, ji.jsx)(ki.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, ji.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, ji.jsxs)(vi.LinkPreserveSearch, {
              to: (0, gi.cb)(ui.packId),
              className: "ShaderPackCardLink",
              children: [Si && (0, ji.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Gi.G)(si.clientSideServerUrls.s3Url, Si, Ui, "thumb"),
                width: Wi,
                height: li,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), Si && (0, ji.jsx)(ri.b, {
                item: Si
              }), !Si && (0, ji.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, ji.jsx)(Ii.e, {
                  name: "hourglass"
                })
              }), (0, ji.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Ri && (0, ji.jsx)("div", {
                  className: mi()("ShaderPackCardNotice", {
                    Warning: "warning" === Ri.tone
                  }),
                  children: Ri.text
                }), (0, ji.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: ui.name
                })]
              })]
            }), Si && (0, ji.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, ji.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, ji.jsx)(Ii.e, {
                  name: "download"
                }), (0, qi.Q)(Si.downloads)]
              }), ei && (0, ji.jsx)(Pi.x, {
                onClick: ei.onToggle,
                isLiked: !0 === ei.isFavourite,
                isLoading: null === ei.isFavourite
              })]
            })]
          })
        })
      })
    }
    var Vi = Ui(10554);

    function Hi(ii) {
      let {
        results: ui,
        loading: Ui,
        failed: ei,
        onRetry: Ri,
        view: Wi,
        previewView: li
      } = ii;
      const {
        t: Gi
      } = (0, ti.H)(), Ii = (0, Vi.h)(), vi = Date.now(), Si = null === ui ? 0 : "owned" === ui.kind ? ui.packs.length : ui.page.results.length;
      return (0, ji.jsxs)("div", {
        className: mi()("ShaderPackBrowseResults", {
          Loading: Ui && null !== ui
        }),
        children: [Ui && null === ui && (0, ji.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, ji.jsx)(Ti.e, {})
        }), ei && (0, ji.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Gi("shaderPackListing:loadFailed"), (0, ji.jsx)(Pi.e, {
            onClick: Ri,
            children: Gi("general:tryAgain")
          })]
        }), "listing" === (null === ui || void 0 === ui ? void 0 : ui.kind) && Si > 0 && (0, ji.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ui.page.results.map((ii => (0, ji.jsx)(ni, {
            pack: {
              packId: ii.packId,
              name: ii.name,
              live: ii
            },
            view: li,
            favourite: {
              isFavourite: Ii.isFavourite(ii.packId),
              onToggle: () => {
                Ii.toggle(ii.packId)
              }
            }
          }, ii.packId)))
        }), "owned" === (null === ui || void 0 === ui ? void 0 : ui.kind) && Si > 0 && (0, ji.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ui.packs.map((ii => {
            var ui;
            return (0, ji.jsx)(ni, {
              pack: ii,
              view: li,
              notice: ii.owner ? (0, gi._)(ii.owner, !(null === (ui = ii.live) || void 0 === ui || !ui.renderId), vi, Gi)[0] : void 0
            }, ii.packId)
          }))
        }), null !== ui && 0 === Si && (0, ji.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Gi(Ei(Wi))
        })]
      })
    }

    function Ei(ii) {
      return "mine" === ii.section ? "shaderPackListing:noOwnPacks" : (0, gi.u)(ii) ? "general:noResults" : "favourites" === ii.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var fi = Ui(10571);
    const Ni = 24,
      yi = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ki() {
      var ii, ui, Ui, Wi;
      const {
        t: Ti
      } = (0, ti.H)(), qi = (0, vi.useNavigatePreserveSearch)(), ri = (0, Ri.x)(), {
        userContext: ki,
        isUserContextUpdating: ni
      } = (0, zi.d)(), [Ei, Ki] = (0, Vi.g)(), [ci, oi] = (0, Vi.f)(), Fi = (0, ei.useRef)(!1), [xi, ai] = (0, Si.m)(), Ai = (0, gi.E)(xi), [Mi, bi] = (0, ei.useState)(null !== (ii = Ai.searchQuery) && void 0 !== ii ? ii : ""), Ji = (0, ei.useRef)(null), {
        searchQuery: wi
      } = Ai;
      (0, ei.useEffect)((() => {
        bi(null !== wi && void 0 !== wi ? wi : ""), Ji.current && (Ji.current.value = null !== wi && void 0 !== wi ? wi : "")
      }), [wi]);
      const [Bi, Li] = (0, ei.useState)(null), [Ci, iu] = (0, ei.useState)(!1), [uu, Uu] = (0, ei.useState)(!1), [eu, Ru] = (0, ei.useState)(0), Wu = (0, ei.useRef)(0), mu = JSON.stringify(Ai), lu = (0, gi.m)();

      function Gu() {
        null !== lu ? (qi(lu.path), lu.onPauseMenu && Yi.h.openEscMenu(), Yi.h.openPage(li.r.SETTINGS, {
          openSettingsCategory: "DD"
        })) : qi("/")
      }

      function Iu(ii) {
        ai((ui => {
          (0, gi.qb)(ui, {
            ...Ai,
            pageNumber: 1,
            ...ii
          })
        }))
      }

      function vu() {
        const ii = Mi.trim() || null;
        Iu({
          searchQuery: ii,
          ...null !== ii && !Fi.current && (0, gi.p)(Ai) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Qi.d)(Gu), (0, Vi.d)(), (0, ei.useEffect)((() => {
        if (ni) return;
        const ii = ++Wu.current,
          ui = JSON.parse(mu);
        iu(!0), Uu(!1), async function(ii) {
          if ("mine" === ii.section) return {
            kind: "owned",
            packs: await di.d.getOwnedShaderPacks(ki)
          };
          const ui = "favourites" === ii.section,
            Ui = ui && (0, gi.p)(ii),
            ei = await di.d.getShaderPacks(ki, {
              sort: ui ? gi.g : ii.sort,
              features: Ui ? [] : ii.withFeatures,
              withoutFeatures: Ui ? [] : ii.withoutFeatures,
              searchQuery: ii.searchQuery,
              pageNumber: ii.pageNumber,
              pageSize: Ni,
              onlyFavourites: ui,
              banned: (0, gi.r)(ki) ? (0, gi.e)(ii.banned) : void 0
            });
          return {
            kind: "listing",
            page: ei
          }
        }(ui).then((ui => {
          Wu.current === ii && Li(ui)
        })).catch((ui => {
          Wu.current === ii && (console.error("Failed to get shader packs", ui), Li(null), Uu(!0))
        })).finally((() => {
          Wu.current === ii && iu(!1)
        }))
      }), [mu, ki, ni, eu]);
      const [Su, Pu] = (0, ei.useState)(null), Du = null !== (Ui = null === (Wi = ("listing" === (null === Bi || void 0 === Bi ? void 0 : Bi.kind) ? Bi.page.results : (null !== (ui = null === Bi || void 0 === Bi ? void 0 : Bi.packs) && void 0 !== ui ? ui : []).flatMap((ii => ii.live ? [ii.live] : [])))[0]) || void 0 === Wi ? void 0 : Wi.baselineVersion) && void 0 !== Ui ? Ui : null;
      (0, ei.useEffect)((() => {
        null !== Du && Pu(Du)
      }), [Du]);
      const Zu = "mine" === Ai.section,
        Xu = (0, gi.r)(ki),
        Qu = ii => {
          "explore" !== Ai.section && (ii.stopPropagation(), ii.preventDefault(), Iu({
            section: "explore"
          }))
        };
      return (0, ji.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, ji.jsx)(Pi.b, {
          onClick: Gu,
          children: Ti(null === lu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, ji.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, ji.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, ji.jsx)("h1", {
              className: "VisuallyHidden",
              children: Ti("shaderPackListing:title")
            }), (0, ji.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, ji.jsx)("div", {
                className: mi()("ShaderPackBrowseSort", {
                  Active: "explore" === Ai.section
                }),
                onMouseDownCapture: Qu,
                onTouchEndCapture: Qu,
                children: (0, ji.jsx)(Di.e, {
                  options: Gi.K.map((ii => ({
                    value: ii,
                    label: Ti(gi.fb[ii])
                  }))),
                  value: Ai.sort,
                  onChange: ii => {
                    Iu({
                      section: "explore",
                      sort: ii.value
                    })
                  }
                })
              }), Object.keys(yi).map((ii => (0, ji.jsx)(Pi.U, {
                active: Ai.section === ii,
                onClick: () => {
                  Iu({
                    section: ii
                  })
                },
                children: Ti(yi[ii])
              }, ii)))]
            }), !Zu && (0, ji.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Zu && (0, ji.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, ji.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, ji.jsx)(Ii.e, {
                  name: "magnifying-glass"
                })
              }), (0, ji.jsx)(Xi.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Ti("shaderPackListing:searchPlaceholder"),
                maxLength: Gi.U,
                defaultValue: Mi,
                domRef: Ji,
                onValueChange: bi,
                onEnter: vu
              }), (0, ji.jsx)(Pi.e, {
                onClick: vu,
                children: Ti("general:search")
              })]
            }), !Zu && (0, ji.jsxs)(Pi.U, {
              className: mi()("ShaderPackBrowseFilterToggle", {
                Open: ci
              }),
              pressed: ci,
              onClick: () => {
                oi(!ci)
              },
              children: [Ti("shaderPackListing:filter"), " ", (0, ji.jsx)(Ii.e, {
                name: ci ? "angle-up" : "angle-down"
              })]
            }), (0, ji.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Oi.featureFlags.settings.canUseShaderPacks && (0, ji.jsxs)(Pi.j, {
              onClick: () => {
                qi(gi.eb)
              },
              children: [(0, ji.jsx)(Ii.e, {
                name: "upload"
              }), " ", Ti("shaderPackListing:publish")]
            })]
          }), !Zu && ci && (0, ji.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [gi.z.map((ii => {
              const ui = (0, gi.i)(Ai, ii),
                Ui = Ti(gi.N[ii]);
              return (0, ji.jsx)(Pi.U, {
                className: mi()("ShaderPackBrowseFeature", {
                  Without: "without" === ui
                }),
                active: "with" === ui,
                pressed: null !== ui,
                onClick: () => {
                  Fi.current = !0, Iu((0, gi.nb)(Ai, ii))
                },
                children: (0, ji.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, ji.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, ji.jsx)(Ii.e, {
                      name: "check"
                    }), " ", Ui]
                  }), (0, ji.jsxs)("span", {
                    children: [null !== ui && (0, ji.jsx)(Ii.e, {
                      name: "with" === ui ? "check" : "xmark"
                    }), " ", Ui]
                  })]
                })
              }, ii)
            })), Xu && (0, ji.jsx)(Pi.U, {
              className: mi()("ShaderPackBrowseFeature", {
                Without: "without" === Ai.banned
              }),
              active: "with" === Ai.banned,
              pressed: null !== Ai.banned,
              onClick: () => {
                const ii = "without" === Ai.banned && !Fi.current && (0, gi.p)(Ai);
                Iu({
                  banned: (0, gi.D)(Ai.banned),
                  ...ii && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, ji.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, ji.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, ji.jsx)(Ii.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, ji.jsxs)("span", {
                  children: [null !== Ai.banned && (0, ji.jsx)(Ii.e, {
                    name: "with" === Ai.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Zu || null !== Su) && (0, ji.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, ji.jsx)(fi.c, {
            selected: Ei,
            onSelect: Ki,
            imageUrl: ii => null === Su ? null : (0, Gi.v)(si.clientSideServerUrls.s3Url, Su, ii, "thumb")
          })
        }), (0, ji.jsx)(Hi, {
          results: Bi,
          loading: Ci,
          failed: uu,
          onRetry: () => {
            Ru((ii => ii + 1))
          },
          view: Ai,
          previewView: Ei
        }), "listing" === (null === Bi || void 0 === Bi ? void 0 : Bi.kind) && (0, ji.jsx)(Zi.b, {
          className: "ShaderPackBrowsePagination",
          page: Bi.page.pageNumber,
          totalPages: Bi.page.totalPages,
          onSetPage: ii => {
            ai((ui => {
              (0, Si.i)(ui, ii)
            }))
          },
          getPageHref: function(ii) {
            const ui = new URLSearchParams(xi);
            (0, Si.i)(ui, ii);
            const Ui = ui.toString();
            return Ui ? `${ri.pathname}?${Ui}` : ri.pathname
          }
        })]
      })
    }
  },
  10550: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1366);

    function li(ii) {
      let {
        item: ui,
        className: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
        className: Ri()("ShaderPackPreviewsNotice", Ui),
        children: (0, mi.jsx)("span", {
          children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10571: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(8217),
      mi = Ui(1470),
      li = Ui(8208),
      Gi = Ui(1366);

    function Ii(ii) {
      let {
        selected: ui,
        onSelect: Ui,
        imageUrl: ei
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)();
      return (0, Gi.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Wi.Q.map((ii => {
          const Wi = ei(ii);
          return (0, Gi.jsxs)("button", {
            type: "button",
            "aria-pressed": ii === ui,
            className: Ri()("ShaderPackViewOption", {
              Selected: ii === ui
            }),
            onClick: () => {
              Ui(ii)
            },
            children: [null !== Wi && (0, Gi.jsx)("img", {
              src: Wi,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Gi.jsx)("span", {
              className: "SmallTextBold",
              children: Ii(li.jb[ii])
            })]
          }, ii)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);