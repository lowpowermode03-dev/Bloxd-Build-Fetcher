export const id = 197;
export const ids = [197];
export const modules = {
  10809: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => sh
    });
    var xh = Bh(7724),
      Vh = Bh(52),
      kh = Bh(1986),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(10820),
      Rh = Bh(1835),
      nh = Bh(1974),
      oh = Bh(7534),
      Wh = Bh(1924),
      Th = Bh(5858),
      Hh = Bh(7543),
      th = Bh(2240),
      fh = Bh(7526),
      Xh = Bh(1388),
      Kh = Bh(1965),
      mh = Bh(1473),
      wh = Bh(87),
      lh = Bh(1467),
      Ch = Bh(1937),
      ih = Bh(734),
      Yh = Bh(10815),
      Qh = Bh(10827),
      Lh = Bh(1546),
      ph = Bh(1364);

    function dh(hh) {
      let {
        pack: bh,
        view: Bh,
        favourite: xh,
        notice: Vh
      } = hh;
      const {
        width: kh,
        height: Oh
      } = Zh.o.thumb, {
        live: oh
      } = bh;
      return (0, ph.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, ph.jsx)(Lh.c, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, ph.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, ph.jsxs)(nh.LinkPreserveSearch, {
              to: (0, Yh.Z)(bh.packId),
              className: "ShaderPackCardLink",
              children: [oh && (0, ph.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Zh.r)(mh.clientSideServerUrls.s3Url, oh, Bh, "thumb"),
                width: kh,
                height: Oh,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), oh && (0, ph.jsx)(Qh.c, {
                item: oh
              }), !oh && (0, ph.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, ph.jsx)(Rh.b, {
                  name: "hourglass"
                })
              }), (0, ph.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [Vh && (0, ph.jsx)("div", {
                  className: vh()("ShaderPackCardNotice", {
                    Warning: "warning" === Vh.tone
                  }),
                  children: Vh.text
                }), (0, ph.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: bh.name
                })]
              })]
            }), oh && (0, ph.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, ph.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, ph.jsx)(Rh.b, {
                  name: "download"
                }), (0, ih.B)(oh.downloads)]
              }), xh && (0, ph.jsx)(Wh.y, {
                onClick: xh.onToggle,
                isLiked: !0 === xh.isFavourite,
                isLoading: null === xh.isFavourite
              })]
            })]
          })
        })
      })
    }
    var Ih = Bh(10836);

    function Jh(hh) {
      let {
        results: bh,
        loading: Bh,
        failed: xh,
        onRetry: Vh,
        view: kh,
        previewView: Oh
      } = hh;
      const {
        t: Zh
      } = (0, lh.D)(), Rh = (0, Ih.i)(), nh = Date.now(), oh = null === bh ? 0 : "owned" === bh.kind ? bh.packs.length : bh.page.results.length;
      return (0, ph.jsxs)("div", {
        className: vh()("ShaderPackBrowseResults", {
          Loading: Bh && null !== bh
        }),
        children: [Bh && null === bh && (0, ph.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, ph.jsx)(Ch.c, {})
        }), xh && (0, ph.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Zh("shaderPackListing:loadFailed"), (0, ph.jsx)(Wh.c, {
            onClick: Vh,
            children: Zh("general:tryAgain")
          })]
        }), "listing" === (null === bh || void 0 === bh ? void 0 : bh.kind) && oh > 0 && (0, ph.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: bh.page.results.map((hh => (0, ph.jsx)(dh, {
            pack: {
              packId: hh.packId,
              name: hh.name,
              live: hh
            },
            view: Oh,
            favourite: {
              isFavourite: Rh.isFavourite(hh.packId),
              onToggle: () => {
                Rh.toggle(hh.packId)
              }
            }
          }, hh.packId)))
        }), "owned" === (null === bh || void 0 === bh ? void 0 : bh.kind) && oh > 0 && (0, ph.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: bh.packs.map((hh => {
            var bh;
            return (0, ph.jsx)(dh, {
              pack: hh,
              view: Oh,
              notice: hh.owner ? (0, Yh.V)(hh.owner, !(null === (bh = hh.live) || void 0 === bh || !bh.renderId), nh, Zh)[0] : void 0
            }, hh.packId)
          }))
        }), null !== bh && 0 === oh && (0, ph.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Zh(Sh(kh))
        })]
      })
    }

    function Sh(hh) {
      return "mine" === hh.section ? "shaderPackListing:noOwnPacks" : (0, Yh.v)(hh) ? "general:noResults" : "favourites" === hh.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var ah = Bh(7786),
      Nh = Bh(10846);
    const gh = 24,
      Fh = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function sh() {
      var hh, bh, Bh, Oh;
      const {
        t: Ch
      } = (0, lh.D)(), ih = (0, nh.useNavigatePreserveSearch)(), Qh = (0, kh.q)(), {
        userContext: Lh,
        isUserContextUpdating: dh
      } = (0, Xh.e)(), [Sh, sh] = (0, Ih.f)(), [qh, zh] = (0, Ih.c)(), ch = (0, Vh.useRef)(!1), [Dh, jh] = (0, oh.l)(), eh = (0, Yh.H)(Dh), [Gh, yh] = (0, Vh.useState)(null !== (hh = eh.searchQuery) && void 0 !== hh ? hh : ""), Ph = (0, Vh.useRef)(null), {
        searchQuery: rh
      } = eh;
      (0, Vh.useEffect)((() => {
        yh(null !== rh && void 0 !== rh ? rh : ""), Ph.current && (Ph.current.value = null !== rh && void 0 !== rh ? rh : "")
      }), [rh]);
      const [Uh, Ah] = (0, Vh.useState)(null), [Mh, Eh] = (0, Vh.useState)(!1), [uh, hb] = (0, Vh.useState)(!1), [bb, Bb] = (0, Vh.useState)(0), xb = (0, Vh.useRef)(0), Vb = JSON.stringify(eh), {
        label: kb,
        goBack: Ob
      } = (0, ah.l)();

      function vb(hh) {
        jh((bh => {
          (0, Yh.kb)(bh, {
            ...eh,
            pageNumber: 1,
            ...hh
          })
        }))
      }

      function Zb() {
        const hh = Gh.trim() || null;
        vb({
          searchQuery: hh,
          ...null !== hh && !ch.current && (0, Yh.p)(eh) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, fh.c)(Ob), (0, Vh.useEffect)((() => {
        if (dh) return;
        const hh = ++xb.current,
          bh = JSON.parse(Vb);
        Eh(!0), hb(!1), async function(hh) {
          if ("mine" === hh.section) return {
            kind: "owned",
            packs: await Kh.c.getOwnedShaderPacks(Lh)
          };
          const bh = "favourites" === hh.section,
            Bh = bh && (0, Yh.p)(hh),
            xh = await Kh.c.getShaderPacks(Lh, {
              sort: bh ? Yh.j : hh.sort,
              features: Bh ? [] : hh.withFeatures,
              withoutFeatures: Bh ? [] : hh.withoutFeatures,
              searchQuery: hh.searchQuery,
              pageNumber: hh.pageNumber,
              pageSize: gh,
              onlyFavourites: bh,
              banned: (0, Yh.s)(Lh) ? (0, Yh.g)(hh.banned) : void 0
            });
          return {
            kind: "listing",
            page: xh
          }
        }(bh).then((bh => {
          xb.current === hh && Ah(bh)
        })).catch((bh => {
          xb.current === hh && (console.error("Failed to get shader packs", bh), Ah(null), hb(!0))
        })).finally((() => {
          xb.current === hh && Eh(!1)
        }))
      }), [Vb, Lh, dh, bb]);
      const [Rb, nb] = (0, Vh.useState)(null), ob = null !== (Bh = null === (Oh = ("listing" === (null === Uh || void 0 === Uh ? void 0 : Uh.kind) ? Uh.page.results : (null !== (bh = null === Uh || void 0 === Uh ? void 0 : Uh.packs) && void 0 !== bh ? bh : []).flatMap((hh => hh.live ? [hh.live] : [])))[0]) || void 0 === Oh ? void 0 : Oh.baselineVersion) && void 0 !== Bh ? Bh : null;
      (0, Vh.useEffect)((() => {
        null !== ob && nb(ob)
      }), [ob]);
      const Wb = "mine" === eh.section,
        Tb = (0, Yh.s)(Lh),
        Hb = hh => {
          "explore" !== eh.section && (hh.stopPropagation(), hh.preventDefault(), vb({
            section: "explore"
          }))
        };
      return (0, ph.jsxs)("div", {
        className: vh()("ShaderPackBrowse AnimFadeIn", (0, xh.o)()),
        children: [(0, ph.jsx)(Wh.b, {
          onClick: Ob,
          children: kb
        }), (0, ph.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, ph.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, ph.jsx)("h1", {
              className: "VisuallyHidden",
              children: Ch("shaderPackListing:title")
            }), (0, ph.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, ph.jsx)("div", {
                className: vh()("ShaderPackBrowseSort", {
                  Active: "explore" === eh.section
                }),
                onMouseDownCapture: Hb,
                onTouchEndCapture: Hb,
                children: (0, ph.jsx)(Th.e, {
                  options: Zh.t.map((hh => ({
                    value: hh,
                    label: Ch(Yh.bb[hh])
                  }))),
                  value: eh.sort,
                  onChange: hh => {
                    vb({
                      section: "explore",
                      sort: hh.value
                    })
                  }
                })
              }), Object.keys(Fh).map((hh => (0, ph.jsx)(Wh._, {
                active: eh.section === hh,
                onClick: () => {
                  vb({
                    section: hh
                  })
                },
                children: Ch(Fh[hh])
              }, hh)))]
            }), !Wb && (0, ph.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Wb && (0, ph.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, ph.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, ph.jsx)(Rh.b, {
                  name: "magnifying-glass"
                })
              }), (0, ph.jsx)(th.b, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Ch("shaderPackListing:searchPlaceholder"),
                maxLength: Zh.F,
                defaultValue: Gh,
                domRef: Ph,
                onValueChange: yh,
                onEnter: Zb
              }), (0, ph.jsx)(Wh.c, {
                onClick: Zb,
                children: Ch("general:search")
              })]
            }), !Wb && (0, ph.jsxs)(Wh._, {
              className: vh()("ShaderPackBrowseFilterToggle", {
                Open: qh
              }),
              pressed: qh,
              onClick: () => {
                zh(!qh)
              },
              children: [Ch("shaderPackListing:filter"), " ", (0, ph.jsx)(Rh.b, {
                name: qh ? "angle-up" : "angle-down"
              })]
            }), (0, ph.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), wh.featureFlags.settings.canUseShaderPacks && (0, ph.jsxs)(Wh.l, {
              onClick: () => {
                ih(Yh._)
              },
              children: [(0, ph.jsx)(Rh.b, {
                name: "upload"
              }), " ", Ch("shaderPackListing:publish")]
            })]
          }), !Wb && qh && (0, ph.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [Yh.A.map((hh => {
              const bh = (0, Yh.n)(eh, hh),
                Bh = Ch(Yh.K[hh]);
              return (0, ph.jsx)(Wh._, {
                className: vh()("ShaderPackBrowseFeature", {
                  Without: "without" === bh
                }),
                active: "with" === bh,
                pressed: null !== bh,
                onClick: () => {
                  ch.current = !0, vb((0, Yh.gb)(eh, hh))
                },
                children: (0, ph.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, ph.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, ph.jsx)(Rh.b, {
                      name: "check"
                    }), " ", Bh]
                  }), (0, ph.jsxs)("span", {
                    children: [null !== bh && (0, ph.jsx)(Rh.b, {
                      name: "with" === bh ? "check" : "xmark"
                    }), " ", Bh]
                  })]
                })
              }, hh)
            })), Tb && (0, ph.jsx)(Wh._, {
              className: vh()("ShaderPackBrowseFeature", {
                Without: "without" === eh.banned
              }),
              active: "with" === eh.banned,
              pressed: null !== eh.banned,
              onClick: () => {
                const hh = "without" === eh.banned && !ch.current && (0, Yh.p)(eh);
                vb({
                  banned: (0, Yh.E)(eh.banned),
                  ...hh && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, ph.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, ph.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, ph.jsx)(Rh.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, ph.jsxs)("span", {
                  children: [null !== eh.banned && (0, ph.jsx)(Rh.b, {
                    name: "with" === eh.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Wb || null !== Rb) && (0, ph.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, ph.jsx)(Nh.c, {
            selected: Sh,
            onSelect: sh,
            imageUrl: hh => null === Rb ? null : (0, Zh.m)(mh.clientSideServerUrls.s3Url, Rb, hh, "thumb")
          })
        }), (0, ph.jsx)(Jh, {
          results: Uh,
          loading: Mh,
          failed: uh,
          onRetry: () => {
            Bb((hh => hh + 1))
          },
          view: eh,
          previewView: Sh
        }), "listing" === (null === Uh || void 0 === Uh ? void 0 : Uh.kind) && (0, ph.jsx)(Hh.e, {
          className: "ShaderPackBrowsePagination",
          page: Uh.page.pageNumber,
          totalPages: Uh.page.totalPages,
          onSetPage: hh => {
            jh((bh => {
              (0, oh.k)(bh, hh)
            }))
          },
          getPageHref: function(hh) {
            const bh = new URLSearchParams(Dh);
            (0, oh.k)(bh, hh);
            const Bh = bh.toString();
            return Bh ? `${Qh.pathname}?${Bh}` : Qh.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);