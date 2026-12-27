export const id = 196;
export const ids = [196];
export const modules = {
  10780: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => PZ
    });
    var aZ = QZ(7695),
      sZ = QZ(74),
      GZ = QZ(1979),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(10789),
      NZ = QZ(1829),
      gZ = QZ(1970),
      IZ = QZ(7489),
      CZ = QZ(1909),
      KZ = QZ(5697),
      vZ = QZ(7498),
      uZ = QZ(2253),
      qZ = QZ(7483),
      zZ = QZ(1422),
      hZ = QZ(1957),
      oZ = QZ(1514),
      nZ = QZ(116),
      JZ = QZ(1509),
      cZ = QZ(1923),
      bZ = QZ(746),
      AZ = QZ(10787),
      WZ = QZ(10797),
      SZ = QZ(1581),
      LZ = QZ(1395);

    function eZ(ZZ) {
      let {
        pack: fZ,
        view: QZ,
        favourite: aZ,
        notice: sZ
      } = ZZ;
      const {
        width: GZ,
        height: pZ
      } = rZ.u.thumb, {
        live: IZ
      } = fZ;
      return (0, LZ.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, LZ.jsx)(SZ.d, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, LZ.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, LZ.jsxs)(gZ.LinkPreserveSearch, {
              to: (0, AZ.T)(fZ.packId),
              className: "ShaderPackCardLink",
              children: [IZ && (0, LZ.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, rZ.x)(oZ.clientSideServerUrls.s3Url, IZ, QZ, "thumb"),
                width: GZ,
                height: pZ,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), IZ && (0, LZ.jsx)(WZ.d, {
                item: IZ
              }), !IZ && (0, LZ.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, LZ.jsx)(NZ.d, {
                  name: "hourglass"
                })
              }), (0, LZ.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [sZ && (0, LZ.jsx)("div", {
                  className: yZ()("ShaderPackCardNotice", {
                    Warning: "warning" === sZ.tone
                  }),
                  children: sZ.text
                }), (0, LZ.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: fZ.name
                })]
              })]
            }), IZ && (0, LZ.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, LZ.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, LZ.jsx)(NZ.d, {
                  name: "download"
                }), (0, bZ.M)(IZ.downloads)]
              }), aZ && (0, LZ.jsx)(CZ.u, {
                onClick: aZ.onToggle,
                isLiked: !0 === aZ.isFavourite,
                isLoading: null === aZ.isFavourite
              })]
            })]
          })
        })
      })
    }
    var MZ = QZ(10801);

    function XZ(ZZ) {
      let {
        results: fZ,
        loading: QZ,
        failed: aZ,
        onRetry: sZ,
        view: GZ,
        previewView: pZ
      } = ZZ;
      const {
        t: rZ
      } = (0, JZ.J)(), NZ = (0, MZ.j)(), gZ = Date.now(), IZ = null === fZ ? 0 : "owned" === fZ.kind ? fZ.packs.length : fZ.page.results.length;
      return (0, LZ.jsxs)("div", {
        className: yZ()("ShaderPackBrowseResults", {
          Loading: QZ && null !== fZ
        }),
        children: [QZ && null === fZ && (0, LZ.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, LZ.jsx)(cZ.d, {})
        }), aZ && (0, LZ.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [rZ("shaderPackListing:loadFailed"), (0, LZ.jsx)(CZ.d, {
            onClick: sZ,
            children: rZ("general:tryAgain")
          })]
        }), "listing" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && IZ > 0 && (0, LZ.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: fZ.page.results.map((ZZ => (0, LZ.jsx)(eZ, {
            pack: {
              packId: ZZ.packId,
              name: ZZ.name,
              live: ZZ
            },
            view: pZ,
            favourite: {
              isFavourite: NZ.isFavourite(ZZ.packId),
              onToggle: () => {
                NZ.toggle(ZZ.packId)
              }
            }
          }, ZZ.packId)))
        }), "owned" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && IZ > 0 && (0, LZ.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: fZ.packs.map((ZZ => {
            var fZ;
            return (0, LZ.jsx)(eZ, {
              pack: ZZ,
              view: pZ,
              notice: ZZ.owner ? (0, AZ.S)(ZZ.owner, !(null === (fZ = ZZ.live) || void 0 === fZ || !fZ.renderId), gZ, rZ)[0] : void 0
            }, ZZ.packId)
          }))
        }), null !== fZ && 0 === IZ && (0, LZ.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: rZ(dZ(GZ))
        })]
      })
    }

    function dZ(ZZ) {
      return "mine" === ZZ.section ? "shaderPackListing:noOwnPacks" : (0, AZ.u)(ZZ) ? "general:noResults" : "favourites" === ZZ.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var EZ = QZ(7761),
      tZ = QZ(10813);
    const iZ = 24,
      HZ = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function PZ() {
      var ZZ, fZ, QZ, pZ;
      const {
        t: cZ
      } = (0, JZ.J)(), bZ = (0, gZ.useNavigatePreserveSearch)(), WZ = (0, GZ.y)(), {
        userContext: SZ,
        isUserContextUpdating: eZ
      } = (0, zZ.d)(), [dZ, PZ] = (0, MZ.g)(), [UZ, kZ] = (0, MZ.c)(), VZ = (0, sZ.useRef)(!1), [DZ, YZ] = (0, IZ.m)(), OZ = (0, AZ.F)(DZ), [FZ, TZ] = (0, sZ.useState)(null !== (ZZ = OZ.searchQuery) && void 0 !== ZZ ? ZZ : ""), RZ = (0, sZ.useRef)(null), {
        searchQuery: mZ
      } = OZ;
      (0, sZ.useEffect)((() => {
        TZ(null !== mZ && void 0 !== mZ ? mZ : ""), RZ.current && (RZ.current.value = null !== mZ && void 0 !== mZ ? mZ : "")
      }), [mZ]);
      const [lZ, xZ] = (0, sZ.useState)(null), [wZ, jZ] = (0, sZ.useState)(!1), [BZ, Zf] = (0, sZ.useState)(!1), [ff, Qf] = (0, sZ.useState)(0), af = (0, sZ.useRef)(0), sf = JSON.stringify(OZ), {
        label: Gf,
        goBack: pf
      } = (0, EZ.i)();

      function yf(ZZ) {
        YZ((fZ => {
          (0, AZ.cb)(fZ, {
            ...OZ,
            pageNumber: 1,
            ...ZZ
          })
        }))
      }

      function rf() {
        const ZZ = FZ.trim() || null;
        yf({
          searchQuery: ZZ,
          ...null !== ZZ && !VZ.current && (0, AZ.p)(OZ) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, qZ.c)(pf), (0, sZ.useEffect)((() => {
        if (eZ) return;
        const ZZ = ++af.current,
          fZ = JSON.parse(sf);
        jZ(!0), Zf(!1), async function(ZZ) {
          if ("mine" === ZZ.section) return {
            kind: "owned",
            packs: await hZ.c.getOwnedShaderPacks(SZ)
          };
          const fZ = "favourites" === ZZ.section,
            QZ = fZ && (0, AZ.p)(ZZ),
            aZ = await hZ.c.getShaderPacks(SZ, {
              sort: fZ ? AZ.j : ZZ.sort,
              features: QZ ? [] : ZZ.withFeatures,
              withoutFeatures: QZ ? [] : ZZ.withoutFeatures,
              searchQuery: ZZ.searchQuery,
              pageNumber: ZZ.pageNumber,
              pageSize: iZ,
              onlyFavourites: fZ,
              banned: (0, AZ.t)(SZ) ? (0, AZ.g)(ZZ.banned) : void 0
            });
          return {
            kind: "listing",
            page: aZ
          }
        }(fZ).then((fZ => {
          af.current === ZZ && xZ(fZ)
        })).catch((fZ => {
          af.current === ZZ && (console.error("Failed to get shader packs", fZ), xZ(null), Zf(!0))
        })).finally((() => {
          af.current === ZZ && jZ(!1)
        }))
      }), [sf, SZ, eZ, ff]);
      const [Nf, gf] = (0, sZ.useState)(null), If = null !== (QZ = null === (pZ = ("listing" === (null === lZ || void 0 === lZ ? void 0 : lZ.kind) ? lZ.page.results : (null !== (fZ = null === lZ || void 0 === lZ ? void 0 : lZ.packs) && void 0 !== fZ ? fZ : []).flatMap((ZZ => ZZ.live ? [ZZ.live] : [])))[0]) || void 0 === pZ ? void 0 : pZ.baselineVersion) && void 0 !== QZ ? QZ : null;
      (0, sZ.useEffect)((() => {
        null !== If && gf(If)
      }), [If]);
      const Cf = "mine" === OZ.section,
        Kf = (0, AZ.t)(SZ),
        vf = ZZ => {
          "explore" !== OZ.section && (ZZ.stopPropagation(), ZZ.preventDefault(), yf({
            section: "explore"
          }))
        };
      return (0, LZ.jsxs)("div", {
        className: yZ()("ShaderPackBrowse AnimFadeIn", (0, aZ.n)()),
        children: [(0, LZ.jsx)(CZ.b, {
          onClick: pf,
          children: Gf
        }), (0, LZ.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, LZ.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, LZ.jsx)("h1", {
              className: "VisuallyHidden",
              children: cZ("shaderPackListing:title")
            }), (0, LZ.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, LZ.jsx)("div", {
                className: yZ()("ShaderPackBrowseSort", {
                  Active: "explore" === OZ.section
                }),
                onMouseDownCapture: vf,
                onTouchEndCapture: vf,
                children: (0, LZ.jsx)(KZ.c, {
                  options: rZ.z.map((ZZ => ({
                    value: ZZ,
                    label: cZ(AZ.Y[ZZ])
                  }))),
                  value: OZ.sort,
                  onChange: ZZ => {
                    yf({
                      section: "explore",
                      sort: ZZ.value
                    })
                  }
                })
              }), Object.keys(HZ).map((ZZ => (0, LZ.jsx)(CZ.U, {
                active: OZ.section === ZZ,
                onClick: () => {
                  yf({
                    section: ZZ
                  })
                },
                children: cZ(HZ[ZZ])
              }, ZZ)))]
            }), !Cf && (0, LZ.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !Cf && (0, LZ.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, LZ.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, LZ.jsx)(NZ.d, {
                  name: "magnifying-glass"
                })
              }), (0, LZ.jsx)(uZ.e, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: cZ("shaderPackListing:searchPlaceholder"),
                maxLength: rZ.L,
                defaultValue: FZ,
                domRef: RZ,
                onValueChange: TZ,
                onEnter: rf
              }), (0, LZ.jsx)(CZ.d, {
                onClick: rf,
                children: cZ("general:search")
              })]
            }), !Cf && (0, LZ.jsxs)(CZ.U, {
              className: yZ()("ShaderPackBrowseFilterToggle", {
                Open: UZ
              }),
              pressed: UZ,
              onClick: () => {
                kZ(!UZ)
              },
              children: [cZ("shaderPackListing:filter"), " ", (0, LZ.jsx)(NZ.d, {
                name: UZ ? "angle-up" : "angle-down"
              })]
            }), (0, LZ.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), nZ.featureFlags.settings.canUseShaderPacks && (0, LZ.jsxs)(CZ.k, {
              onClick: () => {
                bZ(AZ.W)
              },
              children: [(0, LZ.jsx)(NZ.d, {
                name: "upload"
              }), " ", cZ("shaderPackListing:publish")]
            })]
          }), !Cf && UZ && (0, LZ.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [AZ.z.map((ZZ => {
              const fZ = (0, AZ.m)(OZ, ZZ),
                QZ = cZ(AZ.I[ZZ]);
              return (0, LZ.jsx)(CZ.U, {
                className: yZ()("ShaderPackBrowseFeature", {
                  Without: "without" === fZ
                }),
                active: "with" === fZ,
                pressed: null !== fZ,
                onClick: () => {
                  VZ.current = !0, yf((0, AZ.ab)(OZ, ZZ))
                },
                children: (0, LZ.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, LZ.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, LZ.jsx)(NZ.d, {
                      name: "check"
                    }), " ", QZ]
                  }), (0, LZ.jsxs)("span", {
                    children: [null !== fZ && (0, LZ.jsx)(NZ.d, {
                      name: "with" === fZ ? "check" : "xmark"
                    }), " ", QZ]
                  })]
                })
              }, ZZ)
            })), Kf && (0, LZ.jsx)(CZ.U, {
              className: yZ()("ShaderPackBrowseFeature", {
                Without: "without" === OZ.banned
              }),
              active: "with" === OZ.banned,
              pressed: null !== OZ.banned,
              onClick: () => {
                const ZZ = "without" === OZ.banned && !VZ.current && (0, AZ.p)(OZ);
                yf({
                  banned: (0, AZ.D)(OZ.banned),
                  ...ZZ && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, LZ.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, LZ.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, LZ.jsx)(NZ.d, {
                    name: "check"
                  }), " BANNED"]
                }), (0, LZ.jsxs)("span", {
                  children: [null !== OZ.banned && (0, LZ.jsx)(NZ.d, {
                    name: "with" === OZ.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!Cf || null !== Nf) && (0, LZ.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, LZ.jsx)(tZ.e, {
            selected: dZ,
            onSelect: PZ,
            imageUrl: ZZ => null === Nf ? null : (0, rZ.q)(oZ.clientSideServerUrls.s3Url, Nf, ZZ, "thumb")
          })
        }), (0, LZ.jsx)(XZ, {
          results: lZ,
          loading: wZ,
          failed: BZ,
          onRetry: () => {
            Qf((ZZ => ZZ + 1))
          },
          view: OZ,
          previewView: dZ
        }), "listing" === (null === lZ || void 0 === lZ ? void 0 : lZ.kind) && (0, LZ.jsx)(vZ.c, {
          className: "ShaderPackBrowsePagination",
          page: lZ.page.pageNumber,
          totalPages: lZ.page.totalPages,
          onSetPage: ZZ => {
            YZ((fZ => {
              (0, IZ.l)(fZ, ZZ)
            }))
          },
          getPageHref: function(ZZ) {
            const fZ = new URLSearchParams(DZ);
            (0, IZ.l)(fZ, ZZ);
            const QZ = fZ.toString();
            return QZ ? `${WZ.pathname}?${QZ}` : WZ.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);