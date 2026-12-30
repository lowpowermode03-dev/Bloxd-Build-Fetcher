export const id = 320;
export const ids = [320];
export const modules = {
  42416: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(42432),
      gm = Qm(5261),
      Ym = Qm(42423),
      cm = Qm(1835),
      Km = Qm(1375);
    const ym = new Map;
    const em = 128;
    let Fm = 0;

    function bm(mm) {
      let {
        src: xm,
        silhouette: Qm
      } = mm;
      const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
      if (Om) return null;
      const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
      return (0, Km.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Km.jsxs)("filter", {
          id: gm,
          colorInterpolationFilters: "sRGB",
          children: [(0, Km.jsx)("feComponentTransfer", {
            in: Qm ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Km.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Km.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Qm ? (0, Km.jsxs)(Km.Fragment, {
            children: [(0, Km.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Km.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Km.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Km.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Km.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, gm), (0, Km.jsx)("image", {
          href: xm,
          width: em,
          height: em,
          filter: `url(#${gm})`,
          onError: () => {
            nm(!0)
          }
        })]
      })
    }
    const Vm = (0, am.memo)((function(mm) {
      let {
        scope: xm,
        id: Qm,
        locked: Xm,
        hidden: em = !1,
        lockBadge: Fm = !0,
        className: Vm
      } = mm;
      const Dm = function(mm) {
          var xm;
          const [Qm, Xm] = (0, am.useState)(null);
          return (0, am.useEffect)((() => {
            if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
            let xm = !0;
            return (0, Ym.c)(mm).then((Qm => {
              null !== Qm && (ym.set(mm, Qm), xm && Xm({
                scope: mm,
                art: Qm
              }))
            })), () => {
              xm = !1
            }
          }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
        }(em ? null : xm),
        um = Dm && Object.hasOwn(Dm, Qm) ? Dm[Qm] : null,
        Pm = em ? null : function(mm, xm) {
          var Qm, am;
          return null !== (Qm = null === (am = nm.f.getDefinition((0, gm.h)(mm, xm))) || void 0 === am ? void 0 : am.category) && void 0 !== Qm ? Qm : null
        }(xm, Qm);
      return (0, Km.jsxs)("span", {
        className: Om()("AchievementIcon", Pm && `AchievementTile-${Pm}`, Vm, {
          AchievementIconLocked: Xm
        }),
        "aria-hidden": "true",
        children: [(0, Km.jsxs)("span", {
          className: "AchievementIconFace",
          children: [em && (0, Km.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== um && (0, Km.jsx)(bm, {
            src: um,
            silhouette: Xm
          }, um)]
        }), Xm && Fm && (0, Km.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Km.jsx)(cm.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42423: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      c: () => nm
    });
    var am = Qm(5268);
    const Xm = new Map([
      [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
    ]);

    function Om(mm) {
      return Xm.has(mm)
    }
    async function nm(mm) {
      const xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm).get(mm);
      return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
    }
  },
  55884: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      FriendsFeedAchievementIcon: () => ym,
      getFriendsFeedAchievementDescription: () => cm,
      getFriendsFeedAchievementTitle: () => Ym,
      hasFriendsFeedAchievementIcon: () => Km
    });
    var am = Qm(42432),
      Xm = Qm(5261),
      Om = Qm(42416),
      nm = Qm(42423),
      gm = Qm(1375);

    function Ym(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.title) && void 0 !== xm ? xm : null
    }

    function cm(mm) {
      var xm, Qm;
      return null !== (xm = null === (Qm = am.f.getDefinition(mm)) || void 0 === Qm ? void 0 : Qm.description) && void 0 !== xm ? xm : null
    }

    function Km(mm) {
      const xm = (0, Xm.m)(mm);
      return null !== xm && void 0 !== am.f.getDefinition(mm) && (0, nm.b)(xm.scope)
    }

    function ym(mm) {
      let {
        achievementKey: xm
      } = mm;
      const Qm = (0, Xm.m)(xm);
      return Qm && am.f.getDefinition(xm) ? (0, gm.jsx)(Om.e, {
        scope: Qm.scope,
        id: Qm.name,
        locked: !1
      }) : null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);