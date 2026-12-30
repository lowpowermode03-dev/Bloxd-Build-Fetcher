export const id = 320;
export const ids = [320];
export const modules = {
  42823: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(42840),
      vD = aD(5173),
      nD = aD(42832),
      sD = aD(1911),
      ID = aD(1435);
    const uD = new Map;
    const yD = 128;
    let SD = 0;

    function CD(DD) {
      let {
        src: ED,
        silhouette: aD
      } = DD;
      const [mD] = (0, cD.useState)((() => SD++)), [kD, TD] = (0, cD.useState)(!1);
      if (kD) return null;
      const vD = `AchievementArtOutline${mD}${aD?"Silhouette":""}`;
      return (0, ID.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, ID.jsxs)("filter", {
          id: vD,
          colorInterpolationFilters: "sRGB",
          children: [(0, ID.jsx)("feComponentTransfer", {
            in: aD ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, ID.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, ID.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), aD ? (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, ID.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, ID.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, ID.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, ID.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, vD), (0, ID.jsx)("image", {
          href: ED,
          width: yD,
          height: yD,
          filter: `url(#${vD})`,
          onError: () => {
            TD(!0)
          }
        })]
      })
    }
    const FD = (0, cD.memo)((function(DD) {
      let {
        scope: ED,
        id: aD,
        locked: mD,
        hidden: yD = !1,
        lockBadge: SD = !0,
        className: FD
      } = DD;
      const jD = function(DD) {
          var ED;
          const [aD, mD] = (0, cD.useState)(null);
          return (0, cD.useEffect)((() => {
            if (null === DD || uD.has(DD) || !(0, nD.c)(DD)) return;
            let ED = !0;
            return (0, nD.f)(DD).then((aD => {
              null !== aD && (uD.set(DD, aD), ED && mD({
                scope: DD,
                art: aD
              }))
            })), () => {
              ED = !1
            }
          }), [DD]), null === DD ? null : (null === aD || void 0 === aD ? void 0 : aD.scope) === DD ? aD.art : null !== (ED = uD.get(DD)) && void 0 !== ED ? ED : null
        }(yD ? null : ED),
        VD = jD && Object.hasOwn(jD, aD) ? jD[aD] : null,
        eD = yD ? null : function(DD, ED) {
          var aD, cD;
          return null !== (aD = null === (cD = TD.d.getDefinition((0, vD.f)(DD, ED))) || void 0 === cD ? void 0 : cD.category) && void 0 !== aD ? aD : null
        }(ED, aD);
      return (0, ID.jsxs)("span", {
        className: kD()("AchievementIcon", eD && `AchievementTile-${eD}`, FD, {
          AchievementIconLocked: mD
        }),
        "aria-hidden": "true",
        children: [(0, ID.jsxs)("span", {
          className: "AchievementIconFace",
          children: [yD && (0, ID.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== VD && (0, ID.jsx)(CD, {
            src: VD,
            silhouette: mD
          }, VD)]
        }), mD && SD && (0, ID.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, ID.jsx)(sD.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42832: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      f: () => TD
    });
    var cD = aD(5182);
    const mD = new Map([
      [cD.db, () => aD.e(360).then((() => aD(55121))).then((DD => DD.default))]
    ]);

    function kD(DD) {
      return mD.has(DD)
    }
    async function TD(DD) {
      const ED = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD).get(DD);
      return ED ? ED().catch((ED => (console.error(`Failed to load achievement art for ${DD}`, ED), null))) : null
    }
  },
  56283: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      FriendsFeedAchievementIcon: () => uD,
      getFriendsFeedAchievementDescription: () => sD,
      getFriendsFeedAchievementTitle: () => nD,
      hasFriendsFeedAchievementIcon: () => ID
    });
    var cD = aD(42840),
      mD = aD(5173),
      kD = aD(42823),
      TD = aD(42832),
      vD = aD(1435);

    function nD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = cD.d.getDefinition(DD)) || void 0 === aD ? void 0 : aD.title) && void 0 !== ED ? ED : null
    }

    function sD(DD) {
      var ED, aD;
      return null !== (ED = null === (aD = cD.d.getDefinition(DD)) || void 0 === aD ? void 0 : aD.description) && void 0 !== ED ? ED : null
    }

    function ID(DD) {
      const ED = (0, mD.k)(DD);
      return null !== ED && void 0 !== cD.d.getDefinition(DD) && (0, TD.c)(ED.scope)
    }

    function uD(DD) {
      let {
        achievementKey: ED
      } = DD;
      const aD = (0, mD.k)(ED);
      return aD && cD.d.getDefinition(ED) ? (0, vD.jsx)(kD.d, {
        scope: aD.scope,
        id: aD.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);