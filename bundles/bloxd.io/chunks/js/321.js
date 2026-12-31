export const id = 321;
export const ids = [321];
export const modules = {
  43058: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(43069),
      HU = aU(5320),
      sU = aU(43066),
      hU = aU(1932),
      DU = aU(1455);
    const vU = new Map;

    function AU(UU) {
      var pU;
      const [aU, cU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (null === UU || vU.has(UU) || !(0, sU.b)(UU)) return;
        let pU = !0;
        return (0, sU.e)(UU).then((aU => {
          null !== aU && (vU.set(UU, aU), pU && cU({
            scope: UU,
            art: aU
          }))
        })), () => {
          pU = !1
        }
      }), [UU]), null === UU ? null : (null === aU || void 0 === aU ? void 0 : aU.scope) === UU ? aU.art : null !== (pU = vU.get(UU)) && void 0 !== pU ? pU : null
    }
    const nU = 128;
    let MU = 0;

    function KU(UU) {
      let {
        src: pU,
        silhouette: aU
      } = UU;
      const [cU] = (0, EU.useState)((() => MU++)), [XU, dU] = (0, EU.useState)(!1);
      if (XU) return null;
      const HU = `AchievementArtOutline${cU}${aU?"Silhouette":""}`;
      return (0, DU.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, DU.jsxs)("filter", {
          id: HU,
          colorInterpolationFilters: "sRGB",
          children: [(0, DU.jsx)("feComponentTransfer", {
            in: aU ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, DU.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, DU.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), aU ? (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, DU.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, DU.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, DU.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, DU.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, HU), (0, DU.jsx)("image", {
          href: pU,
          width: nU,
          height: nU,
          filter: `url(#${HU})`,
          onError: () => {
            dU(!0)
          }
        })]
      })
    }

    function VU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === (EU = dU.h.getDefinition((0, HU.g)(UU, pU))) || void 0 === EU ? void 0 : EU.category) && void 0 !== aU ? aU : null
    }
    const bU = (0, EU.memo)((function(UU) {
      let {
        scope: pU,
        id: aU,
        locked: EU,
        hidden: cU = !1,
        lockBadge: dU = !0,
        className: HU
      } = UU;
      const sU = AU(cU ? null : pU),
        vU = sU && Object.hasOwn(sU, aU) ? sU[aU] : null,
        nU = cU ? null : VU(pU, aU);
      return (0, DU.jsxs)("span", {
        className: XU()("AchievementIcon", nU && `AchievementTile-${nU}`, HU, {
          AchievementIconLocked: EU
        }),
        "aria-hidden": "true",
        children: [(0, DU.jsxs)("span", {
          className: "AchievementIconFace",
          children: [cU && (0, DU.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== vU && (0, DU.jsx)(KU, {
            src: vU,
            silhouette: EU
          }, vU)]
        }), EU && dU && (0, DU.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, DU.jsx)(hU.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  43066: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      e: () => dU
    });
    var EU = aU(5324);
    const cU = new Map([
      [EU.fb, () => aU.e(362).then((() => aU(55297))).then((UU => UU.default))]
    ]);

    function XU(UU) {
      return cU.has(UU)
    }
    async function dU(UU) {
      const pU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU).get(UU);
      return pU ? pU().catch((pU => (console.error(`Failed to load achievement art for ${UU}`, pU), null))) : null
    }
  },
  56578: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      FriendsFeedAchievementIcon: () => vU,
      getFriendsFeedAchievementDescription: () => hU,
      getFriendsFeedAchievementTitle: () => sU,
      hasFriendsFeedAchievementIcon: () => DU
    });
    var EU = aU(43069),
      cU = aU(5320),
      XU = aU(43058),
      dU = aU(43066),
      HU = aU(1455);

    function sU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = EU.h.getDefinition(UU)) || void 0 === aU ? void 0 : aU.title) && void 0 !== pU ? pU : null
    }

    function hU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = EU.h.getDefinition(UU)) || void 0 === aU ? void 0 : aU.description) && void 0 !== pU ? pU : null
    }

    function DU(UU) {
      const pU = (0, cU.l)(UU);
      return null !== pU && void 0 !== EU.h.getDefinition(UU) && (0, dU.b)(pU.scope)
    }

    function vU(UU) {
      let {
        achievementKey: pU
      } = UU;
      const aU = (0, cU.l)(pU);
      return aU && EU.h.getDefinition(pU) ? (0, HU.jsx)(XU.d, {
        scope: aU.scope,
        id: aU.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);