export const id = 318;
export const ids = [318];
export const modules = {
  42506: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(42516),
      VK = iK(5207),
      rK = iK(42514),
      QK = iK(1884),
      WK = iK(1368);
    const UK = new Map;
    const vK = 128;
    let sK = 0;

    function jK(KK) {
      let {
        src: wK,
        silhouette: iK
      } = KK;
      const [aK] = (0, pK.useState)((() => sK++)), [AK, XK] = (0, pK.useState)(!1);
      if (AK) return null;
      const VK = `AchievementArtOutline${aK}${iK?"Silhouette":""}`;
      return (0, WK.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, WK.jsxs)("filter", {
          id: VK,
          colorInterpolationFilters: "sRGB",
          children: [(0, WK.jsx)("feComponentTransfer", {
            in: iK ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, WK.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, WK.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), iK ? (0, WK.jsxs)(WK.Fragment, {
            children: [(0, WK.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, WK.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, WK.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, WK.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, WK.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, VK), (0, WK.jsx)("image", {
          href: wK,
          width: vK,
          height: vK,
          filter: `url(#${VK})`,
          onError: () => {
            XK(!0)
          }
        })]
      })
    }
    const tK = (0, pK.memo)((function(KK) {
      let {
        scope: wK,
        id: iK,
        locked: aK,
        hidden: vK = !1,
        lockBadge: sK = !0,
        className: tK
      } = KK;
      const RK = function(KK) {
          var wK;
          const [iK, aK] = (0, pK.useState)(null);
          return (0, pK.useEffect)((() => {
            if (null === KK || UK.has(KK) || !(0, rK.c)(KK)) return;
            let wK = !0;
            return (0, rK.d)(KK).then((iK => {
              null !== iK && (UK.set(KK, iK), wK && aK({
                scope: KK,
                art: iK
              }))
            })), () => {
              wK = !1
            }
          }), [KK]), null === KK ? null : (null === iK || void 0 === iK ? void 0 : iK.scope) === KK ? iK.art : null !== (wK = UK.get(KK)) && void 0 !== wK ? wK : null
        }(vK ? null : wK),
        cK = RK && Object.hasOwn(RK, iK) ? RK[iK] : null,
        PK = vK ? null : function(KK, wK) {
          var iK, pK;
          return null !== (iK = null === (pK = XK.e.getDefinition((0, VK.e)(KK, wK))) || void 0 === pK ? void 0 : pK.category) && void 0 !== iK ? iK : null
        }(wK, iK);
      return (0, WK.jsxs)("span", {
        className: AK()("AchievementIcon", PK && `AchievementTile-${PK}`, tK, {
          AchievementIconLocked: aK
        }),
        "aria-hidden": "true",
        children: [(0, WK.jsxs)("span", {
          className: "AchievementIconFace",
          children: [vK && (0, WK.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== cK && (0, WK.jsx)(jK, {
            src: cK,
            silhouette: aK
          }, cK)]
        }), aK && sK && (0, WK.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, WK.jsx)(QK.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42514: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => XK
    });
    var pK = iK(5213);
    const aK = new Map([
      [pK.V, () => iK.e(358).then((() => iK(54878))).then((KK => KK.default))]
    ]);

    function AK(KK) {
      return aK.has(KK)
    }
    async function XK(KK) {
      const wK = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK).get(KK);
      return wK ? wK().catch((wK => (console.error(`Failed to load achievement art for ${KK}`, wK), null))) : null
    }
  },
  56078: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      FriendsFeedAchievementIcon: () => UK,
      getFriendsFeedAchievementDescription: () => QK,
      getFriendsFeedAchievementTitle: () => rK,
      hasFriendsFeedAchievementIcon: () => WK
    });
    var pK = iK(42516),
      aK = iK(5207),
      AK = iK(42506),
      XK = iK(42514),
      VK = iK(1368);

    function rK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = pK.e.getDefinition(KK)) || void 0 === iK ? void 0 : iK.title) && void 0 !== wK ? wK : null
    }

    function QK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = pK.e.getDefinition(KK)) || void 0 === iK ? void 0 : iK.description) && void 0 !== wK ? wK : null
    }

    function WK(KK) {
      const wK = (0, aK.j)(KK);
      return null !== wK && void 0 !== pK.e.getDefinition(KK) && (0, XK.c)(wK.scope)
    }

    function UK(KK) {
      let {
        achievementKey: wK
      } = KK;
      const iK = (0, aK.j)(wK);
      return iK && pK.e.getDefinition(wK) ? (0, VK.jsx)(AK.d, {
        scope: iK.scope,
        id: iK.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);