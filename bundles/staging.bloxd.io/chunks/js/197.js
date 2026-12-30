export const id = 197;
export const ids = [197];
export const modules = {
  10926: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => uw
    });
    var sw = xw(7883),
      Kw = xw(66),
      ow = xw(2138),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(10936),
      Sw = xw(1943),
      Cw = xw(2125),
      Hw = xw(7659),
      bw = xw(2053),
      mw = xw(5981),
      Dw = xw(7667),
      Yw = xw(2456),
      tw = xw(7656),
      Mw = xw(1473),
      nw = xw(2100),
      Vw = xw(1584),
      Iw = xw(106),
      Nw = xw(1567),
      Pw = xw(2059),
      yw = xw(801),
      Ew = xw(10930),
      fw = xw(10941),
      Jw = xw(1649),
      pw = xw(1446);

    function Tw(ww) {
      let {
        pack: dw,
        view: xw,
        favourite: sw,
        notice: Kw
      } = ww;
      const {
        width: ow,
        height: vw
      } = Ww.v.thumb, {
        live: Hw
      } = dw;
      return (0, pw.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, pw.jsx)(Jw.e, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, pw.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, pw.jsxs)(Cw.LinkPreserveSearch, {
              to: (0, Ew.S)(dw.packId),
              className: "ShaderPackCardLink",
              children: [Hw && (0, pw.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Ww.y)(Vw.clientSideServerUrls.s3Url, Hw, xw, "thumb"),
                width: ow,
                height: vw,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), Hw && (0, pw.jsx)(fw.d, {
                item: Hw
              }), !Hw && (0, pw.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, pw.jsx)(Sw.b, {
                  name: "hourglass"
                })
              }), (0, pw.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Kw && (0, pw.jsx)("div", {
                  className: Ow()("ShaderPackCardNotice", {
                    Warning: "warning" === Kw.tone
                  }),
                  children: Kw.text
                }), (0, pw.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: dw.name
                })]
              })]
            }), Hw && (0, pw.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, pw.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, pw.jsx)(Sw.b, {
                  name: "download"
                }), (0, yw.J)(Hw.downloads)]
              }), sw && (0, pw.jsx)(bw.v, {
                onClick: sw.onToggle,
                isLiked: !0 === sw.isFavourite,
                isLoading: null === sw.isFavourite
              })]
            })]
          })
        })
      })
    }
    var Uw = xw(10943);

    function iw(ww) {
      let {
        results: dw,
        loading: xw,
        failed: sw,
        onRetry: Kw,
        view: ow,
        previewView: vw
      } = ww;
      const {
        t: Ww
      } = (0, Nw.I)(), Sw = (0, Uw.j)(), Cw = Date.now(), Hw = null === dw ? 0 : "owned" === dw.kind ? dw.packs.length : dw.page.results.length;
      return (0, pw.jsxs)("div", {
        className: Ow()("ShaderPackBrowseResults", {
          Loading: xw && null !== dw
        }),
        children: [xw && null === dw && (0, pw.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, pw.jsx)(Pw.b, {})
        }), sw && (0, pw.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Ww("shaderPackListing:loadFailed"), (0, pw.jsx)(bw.f, {
            onClick: Kw,
            children: Ww("general:tryAgain")
          })]
        }), "listing" === (null === dw || void 0 === dw ? void 0 : dw.kind) && Hw > 0 && (0, pw.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: dw.page.results.map((ww => (0, pw.jsx)(Tw, {
            pack: {
              packId: ww.packId,
              name: ww.name,
              live: ww
            },
            view: vw,
            favourite: {
              isFavourite: Sw.isFavourite(ww.packId),
              onToggle: () => {
                Sw.toggle(ww.packId)
              }
            }
          }, ww.packId)))
        }), "owned" === (null === dw || void 0 === dw ? void 0 : dw.kind) && Hw > 0 && (0, pw.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: dw.packs.map((ww => {
            var dw;
            return (0, pw.jsx)(Tw, {
              pack: ww,
              view: vw,
              notice: ww.owner ? (0, Ew.R)(ww.owner, !(null === (dw = ww.live) || void 0 === dw || !dw.renderId), Cw, Ww)[0] : void 0
            }, ww.packId)
          }))
        }), null !== dw && 0 === Hw && (0, pw.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Ww(aw(ow))
        })]
      })
    }

    function aw(ww) {
      return "mine" === ww.section ? "shaderPackListing:noOwnPacks" : (0, Ew.u)(ww) ? "general:noResults" : "favourites" === ww.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var Aw = xw(7937),
      jw = xw(10948);
    const hw = 24,
      qw = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function uw() {
      var ww, dw, xw, vw;
      const {
        t: Pw
      } = (0, Nw.I)(), yw = (0, Cw.useNavigatePreserveSearch)(), fw = (0, ow.s)(), {
        userContext: Jw,
        isUserContextUpdating: Tw
      } = (0, Mw.b)(), [aw, uw] = (0, Uw.f)(), [rw, lw] = (0, Uw.b)(), kw = (0, Kw.useRef)(!1), [Qw, Rw] = (0, Hw.o)(), zw = (0, Ew.D)(Qw), [ew, Gw] = (0, Kw.useState)(null !== (ww = zw.searchQuery) && void 0 !== ww ? ww : ""), Fw = (0, Kw.useRef)(null), {
        searchQuery: Zw
      } = zw;
      (0, Kw.useEffect)((() => {
        Gw(null !== Zw && void 0 !== Zw ? Zw : ""), Fw.current && (Fw.current.value = null !== Zw && void 0 !== Zw ? Zw : "")
      }), [Zw]);
      const [Xw, Bw] = (0, Kw.useState)(null), [Lw, gw] = (0, Kw.useState)(!1), [wd, dd] = (0, Kw.useState)(!1), [xd, sd] = (0, Kw.useState)(0), Kd = (0, Kw.useRef)(0), od = JSON.stringify(zw), {
        label: vd,
        goBack: Od
      } = (0, Aw.k)();

      function Wd(ww) {
        Rw((dw => {
          (0, Ew.eb)(dw, {
            ...zw,
            pageNumber: 1,
            ...ww
          })
        }))
      }

      function Sd() {
        const ww = ew.trim() || null;
        Wd({
          searchQuery: ww,
          ...null !== ww && !kw.current && (0, Ew.n)(zw) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, tw.e)(Od), (0, Kw.useEffect)((() => {
        if (Tw) return;
        const ww = ++Kd.current,
          dw = JSON.parse(od);
        gw(!0), dd(!1), async function(ww) {
          if ("mine" === ww.section) return {
            kind: "owned",
            packs: await nw.d.getOwnedShaderPacks(Jw)
          };
          const dw = "favourites" === ww.section,
            xw = dw && (0, Ew.n)(ww),
            sw = await nw.d.getShaderPacks(Jw, {
              sort: dw ? Ew.h : ww.sort,
              features: xw ? [] : ww.withFeatures,
              withoutFeatures: xw ? [] : ww.withoutFeatures,
              searchQuery: ww.searchQuery,
              pageNumber: ww.pageNumber,
              pageSize: hw,
              onlyFavourites: dw,
              banned: (0, Ew.q)(Jw) ? (0, Ew.g)(ww.banned) : void 0
            });
          return {
            kind: "listing",
            page: sw
          }
        }(dw).then((dw => {
          Kd.current === ww && Bw(dw)
        })).catch((dw => {
          Kd.current === ww && (console.error("Failed to get shader packs", dw), Bw(null), dd(!0))
        })).finally((() => {
          Kd.current === ww && gw(!1)
        }))
      }), [od, Jw, Tw, xd]);
      const [Cd, Hd] = (0, Kw.useState)(null), bd = null !== (xw = null === (vw = ("listing" === (null === Xw || void 0 === Xw ? void 0 : Xw.kind) ? Xw.page.results : (null !== (dw = null === Xw || void 0 === Xw ? void 0 : Xw.packs) && void 0 !== dw ? dw : []).flatMap((ww => ww.live ? [ww.live] : [])))[0]) || void 0 === vw ? void 0 : vw.baselineVersion) && void 0 !== xw ? xw : null;
      (0, Kw.useEffect)((() => {
        null !== bd && Hd(bd)
      }), [bd]);
      const md = "mine" === zw.section,
        Dd = (0, Ew.q)(Jw),
        Yd = ww => {
          "explore" !== zw.section && (ww.stopPropagation(), ww.preventDefault(), Wd({
            section: "explore"
          }))
        };
      return (0, pw.jsxs)("div", {
        className: Ow()("ShaderPackBrowse AnimFadeIn", (0, sw.j)()),
        children: [(0, pw.jsx)(bw.c, {
          onClick: Od,
          children: vd
        }), (0, pw.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, pw.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, pw.jsx)("h1", {
              className: "VisuallyHidden",
              children: Pw("shaderPackListing:title")
            }), (0, pw.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, pw.jsx)("div", {
                className: Ow()("ShaderPackBrowseSort", {
                  Active: "explore" === zw.section
                }),
                onMouseDownCapture: Yd,
                onTouchEndCapture: Yd,
                children: (0, pw.jsx)(mw.c, {
                  options: Ww.z.map((ww => ({
                    value: ww,
                    label: Pw(Ew.X[ww])
                  }))),
                  value: zw.sort,
                  onChange: ww => {
                    Wd({
                      section: "explore",
                      sort: ww.value
                    })
                  }
                })
              }), Object.keys(qw).map((ww => (0, pw.jsx)(bw.Y, {
                active: zw.section === ww,
                onClick: () => {
                  Wd({
                    section: ww
                  })
                },
                children: Pw(qw[ww])
              }, ww)))]
            }), !md && (0, pw.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !md && (0, pw.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, pw.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, pw.jsx)(Sw.b, {
                  name: "magnifying-glass"
                })
              }), (0, pw.jsx)(Yw.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Pw("shaderPackListing:searchPlaceholder"),
                maxLength: Ww.M,
                defaultValue: ew,
                domRef: Fw,
                onValueChange: Gw,
                onEnter: Sd
              }), (0, pw.jsx)(bw.f, {
                onClick: Sd,
                children: Pw("general:search")
              })]
            }), !md && (0, pw.jsxs)(bw.Y, {
              className: Ow()("ShaderPackBrowseFilterToggle", {
                Open: rw
              }),
              pressed: rw,
              onClick: () => {
                lw(!rw)
              },
              children: [Pw("shaderPackListing:filter"), " ", (0, pw.jsx)(Sw.b, {
                name: rw ? "angle-up" : "angle-down"
              })]
            }), (0, pw.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Iw.featureFlags.settings.canUseShaderPacks && (0, pw.jsxs)(bw.m, {
              onClick: () => {
                yw(Ew.W)
              },
              children: [(0, pw.jsx)(Sw.b, {
                name: "upload"
              }), " ", Pw("shaderPackListing:publish")]
            })]
          }), !md && rw && (0, pw.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Ew.A.map((ww => {
              const dw = (0, Ew.k)(zw, ww),
                xw = Pw(Ew.J[ww]);
              return (0, pw.jsx)(bw.Y, {
                className: Ow()("ShaderPackBrowseFeature", {
                  Without: "without" === dw
                }),
                active: "with" === dw,
                pressed: null !== dw,
                onClick: () => {
                  kw.current = !0, Wd((0, Ew.bb)(zw, ww))
                },
                children: (0, pw.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, pw.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, pw.jsx)(Sw.b, {
                      name: "check"
                    }), " ", xw]
                  }), (0, pw.jsxs)("span", {
                    children: [null !== dw && (0, pw.jsx)(Sw.b, {
                      name: "with" === dw ? "check" : "xmark"
                    }), " ", xw]
                  })]
                })
              }, ww)
            })), Dd && (0, pw.jsx)(bw.Y, {
              className: Ow()("ShaderPackBrowseFeature", {
                Without: "without" === zw.banned
              }),
              active: "with" === zw.banned,
              pressed: null !== zw.banned,
              onClick: () => {
                const ww = "without" === zw.banned && !kw.current && (0, Ew.n)(zw);
                Wd({
                  banned: (0, Ew.B)(zw.banned),
                  ...ww && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, pw.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, pw.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, pw.jsx)(Sw.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, pw.jsxs)("span", {
                  children: [null !== zw.banned && (0, pw.jsx)(Sw.b, {
                    name: "with" === zw.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!md || null !== Cd) && (0, pw.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, pw.jsx)(jw.e, {
            selected: aw,
            onSelect: uw,
            imageUrl: ww => null === Cd ? null : (0, Ww.o)(Vw.clientSideServerUrls.s3Url, Cd, ww, "thumb")
          })
        }), (0, pw.jsx)(iw, {
          results: Xw,
          loading: Lw,
          failed: wd,
          onRetry: () => {
            sd((ww => ww + 1))
          },
          view: zw,
          previewView: aw
        }), "listing" === (null === Xw || void 0 === Xw ? void 0 : Xw.kind) && (0, pw.jsx)(Dw.c, {
          className: "ShaderPackBrowsePagination",
          page: Xw.page.pageNumber,
          totalPages: Xw.page.totalPages,
          onSetPage: ww => {
            Rw((dw => {
              (0, Hw.l)(dw, ww)
            }))
          },
          getPageHref: function(ww) {
            const dw = new URLSearchParams(Qw);
            (0, Hw.l)(dw, ww);
            const xw = dw.toString();
            return xw ? `${fw.pathname}?${xw}` : fw.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);