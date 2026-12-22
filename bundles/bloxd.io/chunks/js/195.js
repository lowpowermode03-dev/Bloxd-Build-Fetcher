export const id = 195;
export const ids = [195];
export const modules = {
  10291: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Ok
    });
    var Qk = Gk(68),
      hk = Gk(1991),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(439),
      Jk = Gk(7872),
      dk = Gk(1807),
      Zk = Gk(1976),
      jk = Gk(6992),
      Mk = Gk(1913),
      nk = Gk(5296),
      ek = Gk(6999),
      Xk = Gk(2214),
      Uk = Gk(6983),
      gk = Gk(1355),
      lk = Gk(1298),
      pk = Gk(1958),
      qk = Gk(1439),
      Ck = Gk(110),
      Rk = Gk(1424),
      Pk = Gk(1922),
      Lk = Gk(434),
      ik = Gk(7863),
      Ik = Gk(10297),
      Tk = Gk(1500),
      vk = Gk(1322);

    function Sk(kk) {
      let {
        pack: mk,
        view: Gk,
        favourite: Qk,
        notice: hk
      } = kk;
      const {
        width: ck,
        height: Hk
      } = Jk.A.thumb, {
        live: jk
      } = mk;
      return (0, vk.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, vk.jsx)(Tk.c, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, vk.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, vk.jsxs)(Zk.LinkPreserveSearch, {
              to: (0, ik.$)(mk.packId),
              className: "ShaderPackCardLink",
              children: [jk && (0, vk.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, Jk.E)(qk.clientSideServerUrls.s3Url, jk, Gk, "thumb"),
                width: ck,
                height: Hk,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), jk && (0, vk.jsx)(Ik.d, {
                item: jk
              }), !jk && (0, vk.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, vk.jsx)(dk.c, {
                  name: "hourglass"
                })
              }), (0, vk.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [hk && (0, vk.jsx)("div", {
                  className: xk()("ShaderPackCardNotice", {
                    Warning: "warning" === hk.tone
                  }),
                  children: hk.text
                }), (0, vk.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: mk.name
                })]
              })]
            }), jk && (0, vk.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, vk.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, vk.jsx)(dk.c, {
                  name: "download"
                }), (0, Lk.x)(jk.downloads)]
              }), Qk && (0, vk.jsx)(Mk.w, {
                onClick: Qk.onToggle,
                isLiked: !0 === Qk.isFavourite,
                isLoading: null === Qk.isFavourite
              })]
            })]
          })
        })
      })
    }
    var uk = Gk(10299);

    function Dk(kk) {
      let {
        results: mk,
        loading: Gk,
        failed: Qk,
        onRetry: hk,
        view: ck,
        previewView: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Rk.F)(), dk = (0, uk.k)(), Zk = Date.now(), jk = null === mk ? 0 : "owned" === mk.kind ? mk.packs.length : mk.page.results.length;
      return (0, vk.jsxs)("div", {
        className: xk()("ShaderPackBrowseResults", {
          Loading: Gk && null !== mk
        }),
        children: [Gk && null === mk && (0, vk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, vk.jsx)(Pk.b, {})
        }), Qk && (0, vk.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [Jk("shaderPackListing:loadFailed"), (0, vk.jsx)(Mk.d, {
            onClick: hk,
            children: Jk("general:tryAgain")
          })]
        }), "listing" === (null === mk || void 0 === mk ? void 0 : mk.kind) && jk > 0 && (0, vk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: mk.page.results.map((kk => (0, vk.jsx)(Sk, {
            pack: {
              packId: kk.packId,
              name: kk.name,
              live: kk
            },
            view: Hk,
            favourite: {
              isFavourite: dk.isFavourite(kk.packId),
              onToggle: () => {
                dk.toggle(kk.packId)
              }
            }
          }, kk.packId)))
        }), "owned" === (null === mk || void 0 === mk ? void 0 : mk.kind) && jk > 0 && (0, vk.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: mk.packs.map((kk => {
            var mk;
            return (0, vk.jsx)(Sk, {
              pack: kk,
              view: Hk,
              notice: kk.owner ? (0, ik._)(kk.owner, !(null === (mk = kk.live) || void 0 === mk || !mk.renderId), Zk, Jk)[0] : void 0
            }, kk.packId)
          }))
        }), null !== mk && 0 === jk && (0, vk.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: Jk(ak(ck))
        })]
      })
    }

    function ak(kk) {
      return "mine" === kk.section ? "shaderPackListing:noOwnPacks" : (0, ik.w)(kk) ? "general:noResults" : "favourites" === kk.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var wk = Gk(10310);
    const Ek = 24,
      Yk = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function Ok() {
      var kk, mk, Gk, ck;
      const {
        t: Pk
      } = (0, Rk.F)(), Lk = (0, Zk.useNavigatePreserveSearch)(), Ik = (0, hk.n)(), {
        userContext: Tk,
        isUserContextUpdating: Sk
      } = (0, gk.b)(), [ak, Ok] = (0, uk.g)(), [Kk, bk] = (0, uk.e)(), tk = (0, Qk.useRef)(!1), [Bk, Nk] = (0, jk.m)(), Wk = (0, ik.E)(Bk), [Vk, zk] = (0, Qk.useState)(null !== (kk = Wk.searchQuery) && void 0 !== kk ? kk : ""), Ak = (0, Qk.useRef)(null), {
        searchQuery: yk
      } = Wk;
      (0, Qk.useEffect)((() => {
        zk(null !== yk && void 0 !== yk ? yk : ""), Ak.current && (Ak.current.value = null !== yk && void 0 !== yk ? yk : "")
      }), [yk]);
      const [Fk, fk] = (0, Qk.useState)(null), [rk, sk] = (0, Qk.useState)(!1), [km, mm] = (0, Qk.useState)(!1), [Gm, Qm] = (0, Qk.useState)(0), hm = (0, Qk.useRef)(0), cm = JSON.stringify(Wk), xm = (0, ik.p)();

      function Hm() {
        null !== xm ? (Lk(xm.path), xm.onPauseMenu && lk.f.openEscMenu(), lk.f.openPage(Hk.p.SETTINGS, {
          openSettingsCategory: "un"
        })) : Lk("/")
      }

      function Jm(kk) {
        Nk((mk => {
          (0, ik.jb)(mk, {
            ...Wk,
            pageNumber: 1,
            ...kk
          })
        }))
      }

      function dm() {
        const kk = Vk.trim() || null;
        Jm({
          searchQuery: kk,
          ...null !== kk && !tk.current && (0, ik.t)(Wk) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, Uk.c)(Hm), (0, uk.d)(), (0, Qk.useEffect)((() => {
        if (Sk) return;
        const kk = ++hm.current,
          mk = JSON.parse(cm);
        sk(!0), mm(!1), async function(kk) {
          if ("mine" === kk.section) return {
            kind: "owned",
            packs: await pk.b.getOwnedShaderPacks(Tk)
          };
          const mk = "favourites" === kk.section,
            Gk = mk && (0, ik.t)(kk),
            Qk = await pk.b.getShaderPacks(Tk, {
              sort: mk ? ik.h : kk.sort,
              features: Gk ? [] : kk.withFeatures,
              withoutFeatures: Gk ? [] : kk.withoutFeatures,
              searchQuery: kk.searchQuery,
              pageNumber: kk.pageNumber,
              pageSize: Ek,
              onlyFavourites: mk,
              banned: (0, ik.u)(Tk) ? (0, ik.f)(kk.banned) : void 0
            });
          return {
            kind: "listing",
            page: Qk
          }
        }(mk).then((mk => {
          hm.current === kk && fk(mk)
        })).catch((mk => {
          hm.current === kk && (console.error("Failed to get shader packs", mk), fk(null), mm(!0))
        })).finally((() => {
          hm.current === kk && sk(!1)
        }))
      }), [cm, Tk, Sk, Gm]);
      const [Zm, jm] = (0, Qk.useState)(null), Mm = null !== (Gk = null === (ck = ("listing" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind) ? Fk.page.results : (null !== (mk = null === Fk || void 0 === Fk ? void 0 : Fk.packs) && void 0 !== mk ? mk : []).flatMap((kk => kk.live ? [kk.live] : [])))[0]) || void 0 === ck ? void 0 : ck.baselineVersion) && void 0 !== Gk ? Gk : null;
      (0, Qk.useEffect)((() => {
        null !== Mm && jm(Mm)
      }), [Mm]);
      const nm = "mine" === Wk.section,
        em = (0, ik.u)(Tk),
        Xm = kk => {
          "explore" !== Wk.section && (kk.stopPropagation(), kk.preventDefault(), Jm({
            section: "explore"
          }))
        };
      return (0, vk.jsxs)("div", {
        className: "ShaderPackBrowse AnimFadeIn",
        children: [(0, vk.jsx)(Mk.b, {
          onClick: Hm,
          children: Pk(null === xm ? "homePage:backToGames" : "shaderPackListing:backToSettings")
        }), (0, vk.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, vk.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, vk.jsx)("h1", {
              className: "VisuallyHidden",
              children: Pk("shaderPackListing:title")
            }), (0, vk.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, vk.jsx)("div", {
                className: xk()("ShaderPackBrowseSort", {
                  Active: "explore" === Wk.section
                }),
                onMouseDownCapture: Xm,
                onTouchEndCapture: Xm,
                children: (0, vk.jsx)(nk.b, {
                  options: Jk.H.map((kk => ({
                    value: kk,
                    label: Pk(ik.eb[kk])
                  }))),
                  value: Wk.sort,
                  onChange: kk => {
                    Jm({
                      section: "explore",
                      sort: kk.value
                    })
                  }
                })
              }), Object.keys(Yk).map((kk => (0, vk.jsx)(Mk.ab, {
                active: Wk.section === kk,
                onClick: () => {
                  Jm({
                    section: kk
                  })
                },
                children: Pk(Yk[kk])
              }, kk)))]
            }), !nm && (0, vk.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !nm && (0, vk.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, vk.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, vk.jsx)(dk.c, {
                  name: "magnifying-glass"
                })
              }), (0, vk.jsx)(Xk.d, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: Pk("shaderPackListing:searchPlaceholder"),
                maxLength: Jk.T,
                defaultValue: Vk,
                domRef: Ak,
                onValueChange: zk,
                onEnter: dm
              }), (0, vk.jsx)(Mk.d, {
                onClick: dm,
                children: Pk("general:search")
              })]
            }), !nm && (0, vk.jsxs)(Mk.ab, {
              className: xk()("ShaderPackBrowseFilterToggle", {
                Open: Kk
              }),
              pressed: Kk,
              onClick: () => {
                bk(!Kk)
              },
              children: [Pk("shaderPackListing:filter"), " ", (0, vk.jsx)(dk.c, {
                name: Kk ? "angle-up" : "angle-down"
              })]
            }), (0, vk.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), Ck.featureFlags.settings.canUseShaderPacks && (0, vk.jsxs)(Mk.k, {
              onClick: () => {
                Lk(ik.db)
              },
              children: [(0, vk.jsx)(dk.c, {
                name: "upload"
              }), " ", Pk("shaderPackListing:publish")]
            })]
          }), !nm && Kk && (0, vk.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [ik.B.map((kk => {
              const mk = (0, ik.i)(Wk, kk),
                Gk = Pk(ik.O[kk]);
              return (0, vk.jsx)(Mk.ab, {
                className: xk()("ShaderPackBrowseFeature", {
                  Without: "without" === mk
                }),
                active: "with" === mk,
                pressed: null !== mk,
                onClick: () => {
                  tk.current = !0, Jm((0, ik.ib)(Wk, kk))
                },
                children: (0, vk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, vk.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, vk.jsx)(dk.c, {
                      name: "check"
                    }), " ", Gk]
                  }), (0, vk.jsxs)("span", {
                    children: [null !== mk && (0, vk.jsx)(dk.c, {
                      name: "with" === mk ? "check" : "xmark"
                    }), " ", Gk]
                  })]
                })
              }, kk)
            })), em && (0, vk.jsx)(Mk.ab, {
              className: xk()("ShaderPackBrowseFeature", {
                Without: "without" === Wk.banned
              }),
              active: "with" === Wk.banned,
              pressed: null !== Wk.banned,
              onClick: () => {
                const kk = "without" === Wk.banned && !tk.current && (0, ik.t)(Wk);
                Jm({
                  banned: (0, ik.D)(Wk.banned),
                  ...kk && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, vk.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, vk.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, vk.jsx)(dk.c, {
                    name: "check"
                  }), " BANNED"]
                }), (0, vk.jsxs)("span", {
                  children: [null !== Wk.banned && (0, vk.jsx)(dk.c, {
                    name: "with" === Wk.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!nm || null !== Zm) && (0, vk.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, vk.jsx)(wk.b, {
            selected: ak,
            onSelect: Ok,
            imageUrl: kk => null === Zm ? null : (0, Jk.s)(qk.clientSideServerUrls.s3Url, Zm, kk, "thumb")
          })
        }), (0, vk.jsx)(Dk, {
          results: Fk,
          loading: rk,
          failed: km,
          onRetry: () => {
            Qm((kk => kk + 1))
          },
          view: Wk,
          previewView: ak
        }), "listing" === (null === Fk || void 0 === Fk ? void 0 : Fk.kind) && (0, vk.jsx)(ek.e, {
          className: "ShaderPackBrowsePagination",
          page: Fk.page.pageNumber,
          totalPages: Fk.page.totalPages,
          onSetPage: kk => {
            Nk((mk => {
              (0, jk.j)(mk, kk)
            }))
          },
          getPageHref: function(kk) {
            const mk = new URLSearchParams(Bk);
            (0, jk.j)(mk, kk);
            const Gk = mk.toString();
            return Gk ? `${Ik.pathname}?${Gk}` : Ik.pathname
          }
        })]
      })
    }
  },
  10297: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1322);

    function Hk(kk) {
      let {
        item: mk,
        className: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)();
      return null === mk.renderId || mk.previewsOutdated ? (0, xk.jsx)("div", {
        className: hk()("ShaderPackPreviewsNotice", Gk),
        children: (0, xk.jsx)("span", {
          children: Qk(null === mk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
        })
      }) : null
    }
  },
  10310: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7872),
      xk = Gk(1424),
      Hk = Gk(7863),
      Jk = Gk(1322);

    function dk(kk) {
      let {
        selected: mk,
        onSelect: Gk,
        imageUrl: Qk
      } = kk;
      const {
        t: dk
      } = (0, xk.F)();
      return (0, Jk.jsx)("div", {
        className: "ShaderPackViewPicker",
        children: ck.Q.map((kk => {
          const ck = Qk(kk);
          return (0, Jk.jsxs)("button", {
            type: "button",
            "aria-pressed": kk === mk,
            className: hk()("ShaderPackViewOption", {
              Selected: kk === mk
            }),
            onClick: () => {
              Gk(kk)
            },
            children: [null !== ck && (0, Jk.jsx)("img", {
              src: ck,
              alt: "",
              loading: "lazy",
              draggable: !1
            }), (0, Jk.jsx)("span", {
              className: "SmallTextBold",
              children: dk(Hk.hb[kk])
            })]
          }, kk)
        }))
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);