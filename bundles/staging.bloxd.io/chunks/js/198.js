export const id = 198;
export const ids = [198];
export const modules = {
  10560: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Tt
    });
    var kt = Bt(69),
      St = Bt(1989),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(471),
      Yt = Bt(8179),
      Dt = Bt(1815),
      dt = Bt(1977),
      xt = Bt(7181),
      nt = Bt(1902),
      Ut = Bt(5453),
      Mt = Bt(7186),
      it = Bt(2241),
      Wt = Bt(7174),
      ft = Bt(1366),
      Kt = Bt(1316),
      Zt = Bt(1960),
      Xt = Bt(1465),
      Qt = Bt(112),
      wt = Bt(1452),
      ht = Bt(1912),
      Ot = Bt(778),
      jt = Bt(8176),
      Pt = Bt(10562),
      ct = Bt(1540),
      bt = Bt(1338);

    function mt(tt) {
      let {
        pack: rt,
        view: Bt,
        favourite: kt,
        notice: St
      } = tt;
      const {
        width: Nt,
        height: Lt
      } = Yt.w.thumb, {
        live: xt
      } = rt;
      return (0, bt.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, bt.jsx)(ct.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, bt.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, bt.jsxs)(dt.LinkPreserveSearch, {
              to: (0, jt._)(rt.packId),
              className: "ShaderPackCardLink",
              children: [xt && (0, bt.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Yt.z)(Xt.clientSideServerUrls.s3Url, xt, Bt, "thumb"),
                width: Nt,
                height: Lt,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), xt && (0, bt.jsx)(Pt.d, {
                item: xt
              }), !xt && (0, bt.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, bt.jsx)(Dt.b, {
                  name: "hourglass"
                })
              }), (0, bt.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [St && (0, bt.jsx)("div", {
                  className: gt()("ShaderPackCardNotice", {
                    Warning: "warning" === St.tone
                  }),
                  children: St.text
                }), (0, bt.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: rt.name
                })]
              })]
            }), xt && (0, bt.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, bt.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, bt.jsx)(Dt.b, {
                  name: "download"
                }), (0, Ot.J)(xt.downloads)]
              }), kt && (0, bt.jsx)(nt.x, {
                onClick: kt.onToggle,
                isLiked: !0 === kt.isFavourite,
                isLoading: null === kt.isFavourite
              })]
            })]
          })
        })
      })
    }
    var yt = Bt(10569);

    function Ft(tt) {
      let {
        results: rt,
        loading: Bt,
        failed: kt,
        onRetry: St,
        view: Nt,
        previewView: Lt
      } = tt;
      const {
        t: Yt
      } = (0, wt.B)(), Dt = (0, yt.h)(), dt = Date.now(), xt = null === rt ? 0 : "owned" === rt.kind ? rt.packs.length : rt.page.results.length;
      return (0, bt.jsxs)("div", {
        className: gt()("ShaderPackBrowseResults", {
          Loading: Bt && null !== rt
        }),
        children: [Bt && null === rt && (0, bt.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, bt.jsx)(ht.c, {})
        }), kt && (0, bt.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Yt("shaderPackListing:loadFailed"), (0, bt.jsx)(nt.g, {
            onClick: St,
            children: Yt("general:tryAgain")
          })]
        }), "listing" === (null === rt || void 0 === rt ? void 0 : rt.kind) && xt > 0 && (0, bt.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: rt.page.results.map((tt => (0, bt.jsx)(mt, {
            pack: {
              packId: tt.packId,
              name: tt.name,
              live: tt
            },
            view: Lt,
            favourite: {
              isFavourite: Dt.isFavourite(tt.packId),
              onToggle: () => {
                Dt.toggle(tt.packId)
              }
            }
          }, tt.packId)))
        }), "owned" === (null === rt || void 0 === rt ? void 0 : rt.kind) && xt > 0 && (0, bt.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: rt.packs.map((tt => {
            var rt;
            return (0, bt.jsx)(mt, {
              pack: tt,
              view: Lt,
              notice: tt.owner ? (0, jt.Y)(tt.owner, !(null === (rt = tt.live) || void 0 === rt || !rt.renderId), dt, Yt)[0] : void 0
            }, tt.packId)
          }))
        }), null !== rt && 0 === xt && (0, bt.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Yt(pt(Nt))
        })]
      })
    }

    function pt(tt) {
      return "mine" === tt.section ? "shaderPackListing:noOwnPacks" : (0, jt.s)(tt) ? "general:noResults" : "favourites" === tt.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var st = Bt(10581);
    const Ct = 24,
      Vt = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Tt() {
      var tt, rt, Bt, Nt;
      const {
        t: ht
      } = (0, wt.B)(), Ot = (0, dt.useNavigatePreserveSearch)(), Pt = (0, St.q)(), {
        userContext: ct,
        isUserContextUpdating: mt
      } = (0, ft.e)(), [pt, Tt] = (0, yt.e)(), [ut, Jt] = (0, yt.d)(), At = (0, kt.useRef)(!1), [qt, zt] = (0, xt.o)(), lt = (0, jt.C)(qt), [ot, et] = (0, kt.useState)(null !== (tt = lt.searchQuery) && void 0 !== tt ? tt : ""), Ht = (0, kt.useRef)(null), {
        searchQuery: vt
      } = lt;
      (0, kt.useEffect)((() => {
        et(null !== vt && void 0 !== vt ? vt : ""), Ht.current && (Ht.current.value = null !== vt && void 0 !== vt ? vt : "")
      }), [vt]);
      const [It, Gt] = (0, kt.useState)(null), [Rt, Et] = (0, kt.useState)(!1), [tr, rr] = (0, kt.useState)(!1), [Br, kr] = (0, kt.useState)(0), Sr = (0, kt.useRef)(0), Nr = JSON.stringify(lt), gr = (0, jt.m)();

      function Lr() {
        null !== gr ? (Ot(gr.path), gr.onPauseMenu && Kt.g.openEscMenu(), Kt.g.openPage(Lt.j.SETTINGS, {
          openSettingsCategory: "jU"
        })) : Ot("/")
      }

      function Yr(tt) {
        zt((rt => {
          (0, jt.nb)(rt, {
            ...lt,
            pageNumber: 1,
            ...tt
          })
        }))
      }

      function Dr() {
        const tt = ot.trim() || null;
        Yr({
          searchQuery: tt,
          ...null !== tt && !At.current && (0, jt.n)(lt) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Wt.e)(Lr), (0, yt.b)(), (0, kt.useEffect)((() => {
        if (mt) return;
        const tt = ++Sr.current,
          rt = JSON.parse(Nr);
        Et(!0), rr(!1), async function(tt) {
          if ("mine" === tt.section) return {
            kind: "owned",
            packs: await Zt.e.getOwnedShaderPacks(ct)
          };
          const rt = "favourites" === tt.section,
            Bt = rt && (0, jt.n)(tt),
            kt = await Zt.e.getShaderPacks(ct, {
              sort: rt ? jt.h : tt.sort,
              features: Bt ? [] : tt.withFeatures,
              withoutFeatures: Bt ? [] : tt.withoutFeatures,
              searchQuery: tt.searchQuery,
              pageNumber: tt.pageNumber,
              pageSize: Ct,
              onlyFavourites: rt,
              banned: (0, jt.o)(ct) ? (0, jt.f)(tt.banned) : void 0
            });
          return {
            kind: "listing",
            page: kt
          }
        }(rt).then((rt => {
          Sr.current === tt && Gt(rt)
        })).catch((rt => {
          Sr.current === tt && (console.error("Failed to get shader packs", rt), Gt(null), rr(!0))
        })).finally((() => {
          Sr.current === tt && Et(!1)
        }))
      }), [Nr, ct, mt, Br]);
      const [dr, xr] = (0, kt.useState)(null), nr = null !== (Bt = null === (Nt = ("listing" === (null === It || void 0 === It ? void 0 : It.kind) ? It.page.results : (null !== (rt = null === It || void 0 === It ? void 0 : It.packs) && void 0 !== rt ? rt : []).flatMap((tt => tt.live ? [tt.live] : [])))[0]) || void 0 === Nt ? void 0 : Nt.baselineVersion) && void 0 !== Bt ? Bt : null;
      (0, kt.useEffect)((() => {
        null !== nr && xr(nr)
      }), [nr]);
      const Ur = "mine" === lt.section,
        Mr = (0, jt.o)(ct),
        ir = tt => {
          "explore" !== lt.section && (tt.stopPropagation(), tt.preventDefault(), Yr({
            section: "explore"
          }))
        };
      return (0, bt.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, bt.jsx)(nt.e, {
          onClick: Lr,
          children: ht(null === gr ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, bt.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, bt.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, bt.jsx)("h1", {
              className: "VisuallyHidden",
              children: ht("shaderPackListing:title")
            }), (0, bt.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, bt.jsx)("div", {
                className: gt()("ShaderPackBrowseSort", {
                  Active: "explore" === lt.section
                }),
                onMouseDownCapture: ir,
                onTouchEndCapture: ir,
                children: (0, bt.jsx)(Ut.e, {
                  options: Yt.C.map((tt => ({
                    value: tt,
                    label: ht(jt.eb[tt])
                  }))),
                  value: lt.sort,
                  onChange: tt => {
                    Yr({
                      section: "explore",
                      sort: tt.value
                    })
                  }
                })
              }), Object.keys(Vt).map((tt => (0, bt.jsx)(nt.X, {
                active: lt.section === tt,
                onClick: () => {
                  Yr({
                    section: tt
                  })
                },
                children: ht(Vt[tt])
              }, tt)))]
            }), !Ur && (0, bt.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Ur && (0, bt.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, bt.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, bt.jsx)(Dt.b, {
                  name: "magnifying-glass"
                })
              }), (0, bt.jsx)(it.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: ht("shaderPackListing:searchPlaceholder"),
                maxLength: Yt.Q,
                defaultValue: ot,
                domRef: Ht,
                onValueChange: et,
                onEnter: Dr
              }), (0, bt.jsx)(nt.g, {
                onClick: Dr,
                children: ht("general:search")
              })]
            }), !Ur && (0, bt.jsxs)(nt.X, {
              className: gt()("ShaderPackBrowseFilterToggle", {
                Open: ut
              }),
              pressed: ut,
              onClick: () => {
                Jt(!ut)
              },
              children: [ht("shaderPackListing:filter"), " ", (0, bt.jsx)(Dt.b, {
                name: ut ? "angle-up" : "angle-down"
              })]
            }), (0, bt.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Qt.featureFlags.settings.canUseShaderPacks && (0, bt.jsxs)(nt.l, {
              onClick: () => {
                Ot(jt.bb)
              },
              children: [(0, bt.jsx)(Dt.b, {
                name: "upload"
              }), " ", ht("shaderPackListing:publish")]
            })]
          }), !Ur && ut && (0, bt.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [jt.v.map((tt => {
              const rt = (0, jt.j)(lt, tt),
                Bt = ht(jt.L[tt]);
              return (0, bt.jsx)(nt.X, {
                className: gt()("ShaderPackBrowseFeature", {
                  Without: "without" === rt
                }),
                active: "with" === rt,
                pressed: null !== rt,
                onClick: () => {
                  At.current = !0, Yr((0, jt.kb)(lt, tt))
                },
                children: (0, bt.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, bt.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, bt.jsx)(Dt.b, {
                      name: "check"
                    }), " ", Bt]
                  }), (0, bt.jsxs)("span", {
                    children: [null !== rt && (0, bt.jsx)(Dt.b, {
                      name: "with" === rt ? "check" : "xmark"
                    }), " ", Bt]
                  })]
                })
              }, tt)
            })), Mr && (0, bt.jsx)(nt.X, {
              className: gt()("ShaderPackBrowseFeature", {
                Without: "without" === lt.banned
              }),
              active: "with" === lt.banned,
              pressed: null !== lt.banned,
              onClick: () => {
                const tt = "without" === lt.banned && !At.current && (0, jt.n)(lt);
                Yr({
                  banned: (0, jt.y)(lt.banned),
                  ...tt && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, bt.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, bt.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, bt.jsx)(Dt.b, {
                    name: "check"
                  }), " BANNED"]
                }), (0, bt.jsxs)("span", {
                  children: [null !== lt.banned && (0, bt.jsx)(Dt.b, {
                    name: "with" === lt.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Ur || null !== dr) && (0, bt.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, bt.jsx)(st.e, {
            selected: pt,
            onSelect: Tt,
            imageUrl: tt => null === dr ? null : (0, Yt.p)(Xt.clientSideServerUrls.s3Url, dr, tt, "thumb")
          })
        }), (0, bt.jsx)(Ft, {
          results: It,
          loading: Rt,
          failed: tr,
          onRetry: () => {
            kr((tt => tt + 1))
          },
          view: lt,
          previewView: pt
        }), "listing" === (null === It || void 0 === It ? void 0 : It.kind) && (0, bt.jsx)(Mt.b, {
          className: "ShaderPackBrowsePagination",
          page: It.page.pageNumber,
          totalPages: It.page.totalPages,
          onSetPage: tt => {
            zt((rt => {
              (0, xt.m)(rt, tt)
            }))
          },
          getPageHref: function(tt) {
            const rt = new URLSearchParams(qt);
            (0, xt.m)(rt, tt);
            const Bt = rt.toString();
            return Bt ? `${Pt.pathname}?${Bt}` : Pt.pathname
          }
        })]
      })
    }
  },
  10562: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1338);

    function Lt(tt) {
      let {
        item: rt,
        className: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return null === rt.renderId || rt.previewsOutdated ? (0, gt.jsx)("div", {
        className: St()("ShaderPackPreviewsNotice", Bt),
        children: (0, gt.jsx)("span", {
          children: kt(null === rt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10581: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(8179),
      gt = Bt(1452),
      Lt = Bt(8176),
      Yt = Bt(1338);

    function Dt(tt) {
      let {
        selected: rt,
        onSelect: Bt,
        imageUrl: kt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)();
      return (0, Yt.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: Nt.M.map((tt => {
          const Nt = kt(tt);
          return (0, Yt.jsxs)("button", {
            type: "button",
            "aria-pressed": tt === rt,
            className: St()("ShaderPackViewOption", {
              Selected: tt === rt
            }),
            onClick: () => {
              Bt(tt)
            },
            children: [null !== Nt && (0, Yt.jsx)("img", {
              src: Nt,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Yt.jsx)("span", {
              className: "SmallTextBold",
              children: Dt(Lt.gb[tt])
            })]
          }, tt)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);