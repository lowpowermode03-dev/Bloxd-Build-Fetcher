export const id = 198;
export const ids = [198];
export const modules = {
  11011: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => XD
    });
    var cD = aD(7929),
      mD = aD(70),
      kD = aD(2092),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(11027),
      sD = aD(1911),
      ID = aD(2079),
      uD = aD(7748),
      yD = aD(2012),
      SD = aD(6082),
      CD = aD(7755),
      FD = aD(2361),
      jD = aD(7739),
      VD = aD(1454),
      eD = aD(2062),
      bD = aD(1530),
      WD = aD(104),
      wD = aD(1522),
      MD = aD(2025),
      AD = aD(715),
      PD = aD(11018),
      ND = aD(11031),
      GD = aD(1583),
      tD = aD(1435);

    function KD(DD) {
      let {
        pack: ED,
        view: aD,
        favourite: cD,
        notice: mD
      } = DD;
      const {
        width: kD,
        height: TD
      } = nD.r.thumb, {
        live: uD
      } = ED;
      return (0, tD.jsx)("div", {
        className: "ShaderPackCard",
        children: (0, tD.jsx)(GD.c, {
          level: 3,
          size: "medium",
          interactive: !0,
          surface: "raised",
          className: "ShaderPackCardTile",
          children: (0, tD.jsxs)("div", {
            className: "ShaderPackCardClip",
            children: [(0, tD.jsxs)(ID.LinkPreserveSearch, {
              to: (0, PD.Q)(ED.packId),
              className: "ShaderPackCardLink",
              children: [uD && (0, tD.jsx)("img", {
                className: "ShaderPackCardImage",
                src: (0, nD.u)(bD.clientSideServerUrls.s3Url, uD, aD, "thumb"),
                width: kD,
                height: TD,
                loading: "lazy",
                alt: "",
                draggable: !1
              }), uD && (0, tD.jsx)(ND.c, {
                item: uD
              }), !uD && (0, tD.jsx)("div", {
                className: "ShaderPackCardImage ShaderPackCardImagePending",
                children: (0, tD.jsx)(sD.e, {
                  name: "hourglass"
                })
              }), (0, tD.jsxs)("div", {
                className: "ShaderPackCardText",
                children: [mD && (0, tD.jsx)("div", {
                  className: vD()("ShaderPackCardNotice", {
                    Warning: "warning" === mD.tone
                  }),
                  children: mD.text
                }), (0, tD.jsx)("div", {
                  className: "ShaderPackCardName SmallTextBold",
                  children: ED.name
                })]
              })]
            }), uD && (0, tD.jsxs)("div", {
              className: "ShaderPackCardStats",
              children: [(0, tD.jsxs)("div", {
                className: "ShaderPackCardUses SmallTextBold",
                children: [(0, tD.jsx)(sD.e, {
                  name: "download"
                }), (0, AD.I)(uD.downloads)]
              }), cD && (0, tD.jsx)(yD.A, {
                onClick: cD.onToggle,
                isLiked: !0 === cD.isFavourite,
                isLoading: null === cD.isFavourite
              })]
            })]
          })
        })
      })
    }
    var HD = aD(11035);

    function QD(DD) {
      let {
        results: ED,
        loading: aD,
        failed: cD,
        onRetry: mD,
        view: kD,
        previewView: TD
      } = DD;
      const {
        t: nD
      } = (0, wD.H)(), sD = (0, HD.e)(), ID = Date.now(), uD = null === ED ? 0 : "owned" === ED.kind ? ED.packs.length : ED.page.results.length;
      return (0, tD.jsxs)("div", {
        className: vD()("ShaderPackBrowseResults", {
          Loading: aD && null !== ED
        }),
        children: [aD && null === ED && (0, tD.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: (0, tD.jsx)(MD.c, {})
        }), cD && (0, tD.jsxs)("div", {
          className: "ShaderPackBrowseMessage",
          children: [nD("shaderPackListing:loadFailed"), (0, tD.jsx)(yD.h, {
            onClick: mD,
            children: nD("general:tryAgain")
          })]
        }), "listing" === (null === ED || void 0 === ED ? void 0 : ED.kind) && uD > 0 && (0, tD.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ED.page.results.map((DD => (0, tD.jsx)(KD, {
            pack: {
              packId: DD.packId,
              name: DD.name,
              live: DD
            },
            view: TD,
            favourite: {
              isFavourite: sD.isFavourite(DD.packId),
              onToggle: () => {
                sD.toggle(DD.packId)
              }
            }
          }, DD.packId)))
        }), "owned" === (null === ED || void 0 === ED ? void 0 : ED.kind) && uD > 0 && (0, tD.jsx)("div", {
          className: "ShaderPackBrowseGrid",
          children: ED.packs.map((DD => {
            var ED;
            return (0, tD.jsx)(KD, {
              pack: DD,
              view: TD,
              notice: DD.owner ? (0, PD.P)(DD.owner, !(null === (ED = DD.live) || void 0 === ED || !ED.renderId), ID, nD)[0] : void 0
            }, DD.packId)
          }))
        }), null !== ED && 0 === uD && (0, tD.jsx)("div", {
          className: "ShaderPackBrowseMessage",
          children: nD(rD(kD))
        })]
      })
    }

    function rD(DD) {
      return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, PD.r)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
    }
    var qD = aD(7976),
      BD = aD(11053);
    const JD = 24,
      RD = {
        favourites: "general:favourites",
        mine: "shaderPackListing:mine"
      };

    function XD() {
      var DD, ED, aD, TD;
      const {
        t: MD
      } = (0, wD.H)(), AD = (0, ID.useNavigatePreserveSearch)(), ND = (0, kD.o)(), {
        userContext: GD,
        isUserContextUpdating: KD
      } = (0, VD.d)(), [rD, XD] = (0, HD.c)(), [oD, LD] = (0, HD.b)(), xD = (0, mD.useRef)(!1), [iD, zD] = (0, uD.m)(), fD = (0, PD.B)(iD), [lD, hD] = (0, mD.useState)(null !== (DD = fD.searchQuery) && void 0 !== DD ? DD : ""), YD = (0, mD.useRef)(null), {
        searchQuery: UD
      } = fD;
      (0, mD.useEffect)((() => {
        hD(null !== UD && void 0 !== UD ? UD : ""), YD.current && (YD.current.value = null !== UD && void 0 !== UD ? UD : "")
      }), [UD]);
      const [pD, gD] = (0, mD.useState)(null), [ZD, OD] = (0, mD.useState)(!1), [dD, DE] = (0, mD.useState)(!1), [EE, aE] = (0, mD.useState)(0), cE = (0, mD.useRef)(0), mE = JSON.stringify(fD), {
        label: kE,
        goBack: TE
      } = (0, qD.n)();

      function vE(DD) {
        zD((ED => {
          (0, PD._)(ED, {
            ...fD,
            pageNumber: 1,
            ...DD
          })
        }))
      }

      function nE() {
        const DD = lD.trim() || null;
        vE({
          searchQuery: DD,
          ...null !== DD && !xD.current && (0, PD.n)(fD) && {
            withFeatures: [],
            withoutFeatures: []
          }
        })
      }(0, jD.b)(TE), (0, mD.useEffect)((() => {
        if (KD) return;
        const DD = ++cE.current,
          ED = JSON.parse(mE);
        OD(!0), DE(!1), async function(DD) {
          if ("mine" === DD.section) return {
            kind: "owned",
            packs: await eD.b.getOwnedShaderPacks(GD)
          };
          const ED = "favourites" === DD.section,
            aD = ED && (0, PD.n)(DD),
            cD = await eD.b.getShaderPacks(GD, {
              sort: ED ? PD.g : DD.sort,
              features: aD ? [] : DD.withFeatures,
              withoutFeatures: aD ? [] : DD.withoutFeatures,
              searchQuery: DD.searchQuery,
              pageNumber: DD.pageNumber,
              pageSize: JD,
              onlyFavourites: ED,
              banned: (0, PD.q)(GD) ? (0, PD.f)(DD.banned) : void 0
            });
          return {
            kind: "listing",
            page: cD
          }
        }(ED).then((ED => {
          cE.current === DD && gD(ED)
        })).catch((ED => {
          cE.current === DD && (console.error("Failed to get shader packs", ED), gD(null), DE(!0))
        })).finally((() => {
          cE.current === DD && OD(!1)
        }))
      }), [mE, GD, KD, EE]);
      const [sE, IE] = (0, mD.useState)(null), uE = null !== (aD = null === (TD = ("listing" === (null === pD || void 0 === pD ? void 0 : pD.kind) ? pD.page.results : (null !== (ED = null === pD || void 0 === pD ? void 0 : pD.packs) && void 0 !== ED ? ED : []).flatMap((DD => DD.live ? [DD.live] : [])))[0]) || void 0 === TD ? void 0 : TD.baselineVersion) && void 0 !== aD ? aD : null;
      (0, mD.useEffect)((() => {
        null !== uE && IE(uE)
      }), [uE]);
      const yE = "mine" === fD.section,
        SE = (0, PD.q)(GD),
        CE = DD => {
          "explore" !== fD.section && (DD.stopPropagation(), DD.preventDefault(), vE({
            section: "explore"
          }))
        };
      return (0, tD.jsxs)("div", {
        className: vD()("ShaderPackBrowse AnimFadeIn", (0, cD.p)()),
        children: [(0, tD.jsx)(yD.d, {
          padBack: !0,
          onClick: TE,
          children: kE
        }), (0, tD.jsxs)("div", {
          className: "ShaderPackBrowseHeader",
          children: [(0, tD.jsxs)("div", {
            className: "ShaderPackBrowseHeaderRow",
            children: [(0, tD.jsx)("h1", {
              className: "VisuallyHidden",
              children: MD("shaderPackListing:title")
            }), (0, tD.jsxs)("div", {
              className: "ShaderPackBrowseTabs",
              children: [(0, tD.jsx)("div", {
                className: vD()("ShaderPackBrowseSort", {
                  Active: "explore" === fD.section
                }),
                onMouseDownCapture: CE,
                onTouchEndCapture: CE,
                children: (0, tD.jsx)(SD.c, {
                  options: nD.v.map((DD => ({
                    value: DD,
                    label: MD(PD.S[DD])
                  }))),
                  value: fD.sort,
                  onChange: DD => {
                    vE({
                      section: "explore",
                      sort: DD.value
                    })
                  }
                })
              }), Object.keys(RD).map((DD => (0, tD.jsx)(yD.Y, {
                active: fD.section === DD,
                onClick: () => {
                  vE({
                    section: DD
                  })
                },
                children: MD(RD[DD])
              }, DD)))]
            }), !yE && (0, tD.jsx)("div", {
              className: "ShaderPackBrowseDivider"
            }), !yE && (0, tD.jsxs)("div", {
              className: "ShaderPackBrowseSearch",
              children: [(0, tD.jsx)("div", {
                className: "ShaderPackBrowseSearchIcon",
                children: (0, tD.jsx)(sD.e, {
                  name: "magnifying-glass"
                })
              }), (0, tD.jsx)(FD.c, {
                className: "ShaderPackBrowseSearchInput",
                placeholderText: MD("shaderPackListing:searchPlaceholder"),
                maxLength: nD.J,
                defaultValue: lD,
                domRef: YD,
                onValueChange: hD,
                onEnter: nE
              }), (0, tD.jsx)(yD.h, {
                onClick: nE,
                children: MD("general:search")
              })]
            }), !yE && (0, tD.jsxs)(yD.Y, {
              className: vD()("ShaderPackBrowseFilterToggle", {
                Open: oD
              }),
              pressed: oD,
              onClick: () => {
                LD(!oD)
              },
              children: [MD("shaderPackListing:filter"), " ", (0, tD.jsx)(sD.e, {
                name: oD ? "angle-up" : "angle-down"
              })]
            }), (0, tD.jsx)("div", {
              className: "ShaderPackBrowseSpace"
            }), WD.featureFlags.settings.canUseShaderPacks && (0, tD.jsxs)(yD.m, {
              onClick: () => {
                AD(PD.R)
              },
              children: [(0, tD.jsx)(sD.e, {
                name: "upload"
              }), " ", MD("shaderPackListing:publish")]
            })]
          }), !yE && oD && (0, tD.jsxs)("div", {
            className: "ShaderPackBrowseFeatures",
            children: [PD.w.map((DD => {
              const ED = (0, PD.k)(fD, DD),
                aD = MD(PD.H[DD]);
              return (0, tD.jsx)(yD.Y, {
                className: vD()("ShaderPackBrowseFeature", {
                  Without: "without" === ED
                }),
                active: "with" === ED,
                pressed: null !== ED,
                onClick: () => {
                  xD.current = !0, vE((0, PD.Z)(fD, DD))
                },
                children: (0, tD.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureLabel",
                  children: [(0, tD.jsxs)("span", {
                    className: "ShaderPackBrowseFeatureReserve",
                    children: [(0, tD.jsx)(sD.e, {
                      name: "check"
                    }), " ", aD]
                  }), (0, tD.jsxs)("span", {
                    children: [null !== ED && (0, tD.jsx)(sD.e, {
                      name: "with" === ED ? "check" : "xmark"
                    }), " ", aD]
                  })]
                })
              }, DD)
            })), SE && (0, tD.jsx)(yD.Y, {
              className: vD()("ShaderPackBrowseFeature", {
                Without: "without" === fD.banned
              }),
              active: "with" === fD.banned,
              pressed: null !== fD.banned,
              onClick: () => {
                const DD = "without" === fD.banned && !xD.current && (0, PD.n)(fD);
                vE({
                  banned: (0, PD.y)(fD.banned),
                  ...DD && {
                    withFeatures: [],
                    withoutFeatures: []
                  }
                })
              },
              children: (0, tD.jsxs)("span", {
                className: "ShaderPackBrowseFeatureLabel",
                children: [(0, tD.jsxs)("span", {
                  className: "ShaderPackBrowseFeatureReserve",
                  children: [(0, tD.jsx)(sD.e, {
                    name: "check"
                  }), " BANNED"]
                }), (0, tD.jsxs)("span", {
                  children: [null !== fD.banned && (0, tD.jsx)(sD.e, {
                    name: "with" === fD.banned ? "check" : "xmark"
                  }), " BANNED"]
                })]
              })
            })]
          })]
        }), (!yE || null !== sE) && (0, tD.jsx)("div", {
          className: "ShaderPackBrowseScenes",
          children: (0, tD.jsx)(BD.e, {
            selected: rD,
            onSelect: XD,
            imageUrl: DD => null === sE ? null : (0, nD.o)(bD.clientSideServerUrls.s3Url, sE, DD, "thumb")
          })
        }), (0, tD.jsx)(QD, {
          results: pD,
          loading: ZD,
          failed: dD,
          onRetry: () => {
            aE((DD => DD + 1))
          },
          view: fD,
          previewView: rD
        }), "listing" === (null === pD || void 0 === pD ? void 0 : pD.kind) && (0, tD.jsx)(CD.e, {
          className: "ShaderPackBrowsePagination",
          page: pD.page.pageNumber,
          totalPages: pD.page.totalPages,
          onSetPage: DD => {
            zD((ED => {
              (0, uD.k)(ED, DD)
            }))
          },
          getPageHref: function(DD) {
            const ED = new URLSearchParams(iD);
            (0, uD.k)(ED, DD);
            const aD = ED.toString();
            return aD ? `${ND.pathname}?${aD}` : ND.pathname
          }
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);