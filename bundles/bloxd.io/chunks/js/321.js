export const id = 321;
export const ids = [321];
export const modules = {
  42800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(42808),
      yC = zC(5296),
      kC = zC(42804),
      GC = zC(1918),
      vC = zC(1449);
    const pC = new Map;

    function nC(CC) {
      var FC;
      const [zC, wC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (null === CC || pC.has(CC) || !(0, kC.c)(CC)) return;
        let FC = !0;
        return (0, kC.e)(CC).then((zC => {
          null !== zC && (pC.set(CC, zC), FC && wC({
            scope: CC,
            art: zC
          }))
        })), () => {
          FC = !1
        }
      }), [CC]), null === CC ? null : (null === zC || void 0 === zC ? void 0 : zC.scope) === CC ? zC.art : null !== (FC = pC.get(CC)) && void 0 !== FC ? FC : null
    }
    const MC = 128;
    let NC = 0;

    function iC(CC) {
      let {
        src: FC,
        silhouette: zC
      } = CC;
      const [wC] = (0, IC.useState)((() => NC++)), [cC, gC] = (0, IC.useState)(!1);
      if (cC) return null;
      const yC = `AchievementArtOutline${wC}${zC?"Silhouette":""}`;
      return (0, vC.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, vC.jsxs)("filter", {
          id: yC,
          colorInterpolationFilters: "sRGB",
          children: [(0, vC.jsx)("feComponentTransfer", {
            in: zC ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, vC.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, vC.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), zC ? (0, vC.jsxs)(vC.Fragment, {
            children: [(0, vC.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, vC.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, vC.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, vC.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, vC.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, yC), (0, vC.jsx)("image", {
          href: FC,
          width: MC,
          height: MC,
          filter: `url(#${yC})`,
          onError: () => {
            gC(!0)
          }
        })]
      })
    }

    function tC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === (IC = gC.e.getDefinition((0, yC.e)(CC, FC))) || void 0 === IC ? void 0 : IC.category) && void 0 !== zC ? zC : null
    }
    const JC = (0, IC.memo)((function(CC) {
      let {
        scope: FC,
        id: zC,
        locked: IC,
        hidden: wC = !1,
        lockBadge: gC = !0,
        className: yC
      } = CC;
      const kC = nC(wC ? null : FC),
        pC = kC && Object.hasOwn(kC, zC) ? kC[zC] : null,
        MC = wC ? null : tC(FC, zC);
      return (0, vC.jsxs)("span", {
        className: cC()("AchievementIcon", MC && `AchievementTile-${MC}`, yC, {
          AchievementIconLocked: IC
        }),
        "aria-hidden": "true",
        children: [(0, vC.jsxs)("span", {
          className: "AchievementIconFace",
          children: [wC && (0, vC.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== pC && (0, vC.jsx)(iC, {
            src: pC,
            silhouette: IC
          }, pC)]
        }), IC && gC && (0, vC.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, vC.jsx)(GC.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42804: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      e: () => gC
    });
    var IC = zC(5305);
    const wC = new Map([
      [IC.db, () => zC.e(362).then((() => zC(54954))).then((CC => CC.default))]
    ]);

    function cC(CC) {
      return wC.has(CC)
    }
    async function gC(CC) {
      const FC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC).get(CC);
      return FC ? FC().catch((FC => (console.error(`Failed to load achievement art for ${CC}`, FC), null))) : null
    }
  },
  56105: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      FriendsFeedAchievementIcon: () => pC,
      getFriendsFeedAchievementDescription: () => GC,
      getFriendsFeedAchievementTitle: () => kC,
      hasFriendsFeedAchievementIcon: () => vC
    });
    var IC = zC(42808),
      wC = zC(5296),
      cC = zC(42800),
      gC = zC(42804),
      yC = zC(1449);

    function kC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = IC.e.getDefinition(CC)) || void 0 === zC ? void 0 : zC.title) && void 0 !== FC ? FC : null
    }

    function GC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = IC.e.getDefinition(CC)) || void 0 === zC ? void 0 : zC.description) && void 0 !== FC ? FC : null
    }

    function vC(CC) {
      const FC = (0, wC.h)(CC);
      return null !== FC && void 0 !== IC.e.getDefinition(CC) && (0, gC.c)(FC.scope)
    }

    function pC(CC) {
      let {
        achievementKey: FC
      } = CC;
      const zC = (0, wC.h)(FC);
      return zC && IC.e.getDefinition(FC) ? (0, yC.jsx)(cC.b, {
        scope: zC.scope,
        id: zC.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);