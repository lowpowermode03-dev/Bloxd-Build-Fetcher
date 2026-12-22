export const id = 313;
export const ids = [313];
export const modules = {
  41934: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(41942),
      SI = eI(4328),
      fI = eI(41937),
      GI = eI(1771),
      uI = eI(1336);
    const yI = new Map;
    const TI = 128;
    let HI = 0;

    function vI(II) {
      let {
        src: LI,
        silhouette: eI
      } = II;
      const [XI] = (0, AI.useState)((() => HI++)), [aI, KI] = (0, AI.useState)(!1);
      if (aI) return null;
      const SI = `AchievementArtOutline${XI}${eI?"Silhouette":""}`;
      return (0, uI.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, uI.jsxs)("filter", {
          id: SI,
          colorInterpolationFilters: "sRGB",
          children: [(0, uI.jsx)("feComponentTransfer", {
            in: eI ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, uI.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, uI.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eI ? (0, uI.jsxs)(uI.Fragment, {
            children: [(0, uI.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, uI.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, uI.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, uI.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, uI.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, SI), (0, uI.jsx)("image", {
          href: LI,
          width: TI,
          height: TI,
          filter: `url(#${SI})`,
          onError: () => {
            KI(!0)
          }
        })]
      })
    }
    const cI = (0, AI.memo)((function(II) {
      let {
        scope: LI,
        id: eI,
        locked: XI,
        hidden: TI = !1,
        lockBadge: HI = !0,
        className: cI
      } = II;
      const JI = function(II) {
          var LI;
          const [eI, XI] = (0, AI.useState)(null);
          return (0, AI.useEffect)((() => {
            if (null === II || yI.has(II) || !(0, fI.d)(II)) return;
            let LI = !0;
            return (0, fI.g)(II).then((eI => {
              null !== eI && (yI.set(II, eI), LI && XI({
                scope: II,
                art: eI
              }))
            })), () => {
              LI = !1
            }
          }), [II]), null === II ? null : (null === eI || void 0 === eI ? void 0 : eI.scope) === II ? eI.art : null !== (LI = yI.get(II)) && void 0 !== LI ? LI : null
        }(TI ? null : LI),
        BI = JI && Object.hasOwn(JI, eI) ? JI[eI] : null,
        hI = TI ? null : function(II, LI) {
          var eI, AI;
          return null !== (eI = null === (AI = KI.d.getDefinition((0, SI.g)(II, LI))) || void 0 === AI ? void 0 : AI.category) && void 0 !== eI ? eI : null
        }(LI, eI);
      return (0, uI.jsxs)("span", {
        className: aI()("AchievementIcon", hI && `AchievementTile-${hI}`, cI, {
          AchievementIconLocked: XI
        }),
        "aria-hidden": "true",
        children: [(0, uI.jsxs)("span", {
          className: "AchievementIconFace",
          children: [TI && (0, uI.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BI && (0, uI.jsx)(vI, {
            src: BI,
            silhouette: XI
          }, BI)]
        }), XI && HI && (0, uI.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, uI.jsx)(GI.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  41937: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      g: () => KI
    });
    var AI = eI(4335);
    const XI = new Map([
      [AI.eb, () => eI.e(354).then((() => eI(54278))).then((II => II.default))]
    ]);

    function aI(II) {
      return XI.has(II)
    }
    async function KI(II) {
      const LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI).get(II);
      return LI ? LI().catch((LI => (console.error(`Failed to load achievement art for ${II}`, LI), null))) : null
    }
  },
  55444: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      FriendsFeedAchievementIcon: () => yI,
      getFriendsFeedAchievementDescription: () => GI,
      getFriendsFeedAchievementTitle: () => fI,
      hasFriendsFeedAchievementIcon: () => uI
    });
    var AI = eI(41942),
      XI = eI(4328),
      aI = eI(41934),
      KI = eI(41937),
      SI = eI(1336);

    function fI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = AI.d.getDefinition(II)) || void 0 === eI ? void 0 : eI.title) && void 0 !== LI ? LI : null
    }

    function GI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = AI.d.getDefinition(II)) || void 0 === eI ? void 0 : eI.description) && void 0 !== LI ? LI : null
    }

    function uI(II) {
      const LI = (0, XI.l)(II);
      return null !== LI && void 0 !== AI.d.getDefinition(II) && (0, KI.d)(LI.scope)
    }

    function yI(II) {
      let {
        achievementKey: LI
      } = II;
      const eI = (0, XI.l)(LI);
      return eI && AI.d.getDefinition(LI) ? (0, SI.jsx)(aI.d, {
        scope: eI.scope,
        id: eI.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);